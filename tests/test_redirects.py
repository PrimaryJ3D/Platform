"""HTTP regression checks against the running preview: python3 -m unittest discover -s tests."""
import os
import re
import subprocess
import unittest
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import HTTPRedirectHandler, Request, build_opener


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


class RedirectTests(unittest.TestCase):
    def get(self, path, host=None):
        base = os.environ.get("TEST_BASE_URL", "http://localhost:8080")
        request = Request(base + path, headers={"Host": host} if host else {})
        try:
            return build_opener(NoRedirect).open(request, timeout=20)
        except HTTPError as response:
            return response

    def assert_redirect(self, path, target, host=None):
        with self.get(path, host) as response:
            self.assertEqual(response.status, 301)
            self.assertEqual(response.headers.get("Location"), target)

    def test_existing_table_redirects_preserve_query(self):
        source = Path("src/lib/public-pages.ts").read_text()
        table = source.split("export const REDIRECTS:", 1)[1].split("};", 1)[0]
        for path, target in re.findall(r'"([^"]+)": "([^"]+)"', table):
            if path == "/index.html":
                continue  # Vite serves its own index.html before the application.
            with self.subTest(path=path):
                self.assert_redirect(path + "?id=HoC-DEMO26", target + "?id=HoC-DEMO26")

    def test_requested_aliases_case_and_trailing_slash(self):
        aliases = {
            "/davos": "/hoc", "/davos-house-of-collaboration": "/hoc",
            "/davos-2026": "/hoc", "/hoc-2027": "/hoc",
            "/tickets": "/hoc", "/venue": "/hoc", "/en": "/hoc",
            "/davos-foresight-paper": "/media",
            "/blog": "/media", "/news": "/media",
            "/home": "/", "/index.html": "/",
        }
        for path, target in aliases.items():
            with self.subTest(path=path):
                self.assert_redirect(path.upper() + "/?id=123", target + "?id=123")

    def test_prefix_redirects(self):
        for path, target in [("/EN/nested/page/", "/hoc"), ("/BLOG/nested/post/", "/media")]:
            with self.subTest(path=path):
                self.assert_redirect(path + "?id=123", target + "?id=123")

    def test_legacy_legal_addresses(self):
        paths = {
            "/privacy": "/legal/privacy", "/privacypolicy": "/legal/privacy",
            "/privacy-and-policy": "/legal/privacy", "/privacy-policy": "/legal/privacy",
            "/terms": "/legal/terms", "/terms-and-conditions": "/legal/terms",
            "/imprint": "/legal/imprint", "/cancellation": "/legal/cancellation",
            "/legal": "/legal/imprint",
        }
        for path, destination in paths.items():
            with self.subTest(path=path):
                with self.get(path + "?legacy=1") as response:
                    self.assertEqual(response.status, 301)
                base = os.environ.get("TEST_BASE_URL", "http://localhost:8080")
                with build_opener().open(base + path + "?legacy=1", timeout=20) as response:
                    self.assertEqual(response.status, 200)
                    self.assertEqual(response.url, base + destination + "?legacy=1")

    def test_legacy_hashes_before_paint_and_on_hashchange(self):
        from playwright.sync_api import sync_playwright
        base = os.environ.get("TEST_BASE_URL", "http://localhost:8080")
        hashes = {
            "privacy-policy": "/legal/privacy", "terms-and-conditions": "/legal/terms",
            "imprint": "/legal/imprint", "cancellation": "/legal/cancellation",
        }
        with self.get("/") as response:
            html = response.read().decode()
        self.assertLess(html.index('id="legacy-hash-safety"'), html.index("<body"))
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            page = browser.new_page()
            for fragment, destination in hashes.items():
                with self.subTest(fragment=fragment):
                    page.goto(base + "/?legacy=1#" + fragment)
                    page.wait_for_url(base + destination + "?legacy=1")
                    self.assertEqual(page.locator("h1").count(), 1)
                    page.goto(base + "/")
                    history_length = page.evaluate("history.length")
                    with page.expect_navigation(wait_until="domcontentloaded"):
                        page.evaluate("hash => { history.replaceState(history.state, '', '/#' + hash); window.dispatchEvent(new HashChangeEvent('hashchange')); }", fragment)
                    page.wait_for_url(base + destination)
                    page.locator("h1").wait_for(state="visible")
                    self.assertEqual(page.evaluate("history.length"), history_length)
            page.goto(base + "/#contact")
            self.assertEqual(page.url, base + "/#contact")
            self.assertEqual(page.locator("#contact").count(), 1)
            page.goto(base + "/#what-we-do")
            self.assertEqual(page.url, base + "/#what-we-do")
            page.goto(base + "/hoc#privacy-policy")
            self.assertEqual(page.url, base + "/hoc#privacy-policy")
            browser.close()

    def test_public_internal_and_application_links(self):
        from bs4 import BeautifulSoup
        from urllib.parse import urljoin, urlsplit
        base = os.environ.get("TEST_BASE_URL", "http://localhost:8080")
        with self.get("/sitemap.xml") as response:
            root = ET.fromstring(response.read())
        paths = [urlsplit(node.text).path for node in root.findall("{*}url/{*}loc") if node.text]
        pages = {}
        external = set()
        for path in paths:
            with build_opener().open(base + path, timeout=20) as response:
                self.assertEqual(response.status, 200)
                pages[path] = BeautifulSoup(response.read(), "html.parser")
                self.assertIsNotNone(pages[path].find("h1"))
        checked = set()
        for path, soup in pages.items():
            for anchor in soup.find_all("a", href=True):
                href = anchor["href"]
                url = urlsplit(urljoin("https://j3d.ai" + path, href))
                if url.scheme not in ("http", "https"):
                    continue
                if url.hostname not in ("j3d.ai", "www.j3d.ai"):
                    external.add(href)
                    continue
                target = url.path + ("?" + url.query if url.query else "")
                if (target, url.fragment) in checked:
                    continue
                checked.add((target, url.fragment))
                with self.subTest(source=path, href=href):
                    with build_opener().open(base + target, timeout=20) as response:
                        self.assertEqual(response.status, 200)
                        destination = BeautifulSoup(response.read(), "html.parser")
                        self.assertIsNotNone(destination.find("h1"))
                        if url.fragment and url.fragment != "cookie-settings":  # opens the consent banner
                            self.assertIsNotNone(destination.find(id=url.fragment))
        self.assertEqual({url for url in external if "airtable.com" in url}, {
            "https://airtable.com/app1PFygdKIVq22Sc/pagKpwlgJmumn1Uwq/form",
            "https://airtable.com/app1PFygdKIVq22Sc/pagn7SumhphcO9Lyv/form",
        })
        self.assertEqual({url for url in external if "calendly.com" in url}, {
            "https://calendly.com/j3d-ai/hoc",
        })

    def test_new_hoc_aliases_are_permanent(self):
        aliases = {
            "/residency": "/hoc/join",
            "/delegate": "/hoc/join",
            "/apply": "/hoc/join",
            "/hoc/access": "/hoc/join",
            "/hoc/participants": "/hoc/the-room",
            "/hoc/about": "/hoc/why",
            "/hoc/speakers": "/hoc/the-room",
            "/hoc/apply": "/hoc/join",
            "/hoc/agenda": "/hoc/join",
            "/hoc/programme": "/hoc/join",
            "/hoc/sessions": "/hoc/join",
            "/hoc/verify": "/hoc",
        }
        for path, target in aliases.items():
            with self.subTest(path=path):
                self.assert_redirect(path.upper() + "/?id=123", target + "?id=123")

    def test_requested_dead_addresses_resolve_to_content(self):
        paths = {
            "/residency": "/hoc/join", "/delegate": "/hoc/join",
            "/apply": "/hoc/join", "/hoc/access": "/hoc/join",
            "/hoc/apply": "/hoc/join", "/hoc/agenda": "/hoc/join",
            "/hoc/programme": "/hoc/join", "/hoc/sessions": "/hoc/join",
            "/hoc/participants": "/hoc/the-room", "/hoc/speakers": "/hoc/the-room",
            "/hoc/about": "/hoc/why", "/davos": "/hoc", "/hoc/verify": "/hoc",
        }
        for path, target in paths.items():
            with self.subTest(path=path):
                self.assert_redirect(path, target)
                with self.get(target) as response:
                    self.assertEqual(response.status, 200)
                    self.assertRegex(response.read(), rb"<h1(?:\s[^>]*)?>")

    def test_davos_host_redirects_every_path(self):
        # Vite blocks custom Host headers before dispatch, so exercise the entry directly.
        result = subprocess.run(["bun", "--eval", '''
            import server from "./src/server.ts";
            for (const path of ["/", "/press", "/verify", "/unknown", "/sitemap.xml"]) {
                const response = await server.fetch(new Request("https://davos.j3d.ai" + path + "?id=123", {
                    headers: { Host: "davos.j3d.ai" }
                }), {}, {});
                if (response.status !== 301 || response.headers.get("Location") !== "https://j3d.ai/hoc?id=123")
                    throw new Error("Host redirect failed for " + path);
            }
        '''], capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stderr)

    def test_index_html_redirect_before_route_dispatch(self):
        result = subprocess.run(["bun", "--eval", '''
            import server from "./src/server.ts";
            for (const path of ["/index.html", "/INDEX.HTML/"]) {
                const response = await server.fetch(new Request("https://j3d.ai" + path + "?id=123"), {}, {});
                if (response.status !== 301 || response.headers.get("Location") !== "https://j3d.ai/?id=123")
                    throw new Error("Index redirect failed");
            }
        '''], capture_output=True, text=True)
        self.assertEqual(result.returncode, 0, result.stderr)

    def test_press_remains_a_real_page(self):
        with self.get("/press") as response:
            self.assertEqual(response.status, 200)

    def test_sitemap_contains_only_canonical_200_pages(self):
        with self.get("/sitemap.xml") as response:
            self.assertEqual(response.status, 200)
            root = ET.fromstring(response.read())
        ns = {"s": "http://www.sitemaps.org/schemas/sitemap/0.9"}
        urls = [node.text for node in root.findall("s:url/s:loc", ns)]
        source = Path("src/lib/public-pages.ts").read_text()
        pages = source.split("export const PAGES:", 1)[1].split("\n};", 1)[0]
        paths = re.findall(r'^\s*"([^"]+)":\s*\{', pages, re.MULTILINE)
        self.assertGreater(len(paths), 0)
        for path in paths:
            with self.subTest(page=path):
                self.assertIn("https://j3d.ai" + path, urls)
        self.assertIn("https://j3d.ai/legal/cancellation", urls)
        self.assertIn("https://j3d.ai/press", urls)
        self.assertNotIn("https://j3d.ai/residency", urls)
        self.assertNotIn("https://j3d.ai/members", urls)
        self.assertEqual(root.findall("s:url/s:lastmod", ns), [])
        for url in urls:
            self.assertIsNotNone(url)
            if url is None:
                continue
            self.assertTrue(url.startswith("https://j3d.ai/"))
            with self.subTest(url=url), self.get(url.removeprefix("https://j3d.ai")) as response:
                self.assertEqual(response.status, 200)

    def test_unknown_paths_stay_404(self):
        for path in ["/unknown-redirect-check", "/english/not-a-prefix", "/blogger/not-a-prefix"]:
            with self.subTest(path=path), self.get(path) as response:
                self.assertEqual(response.status, 404)


if __name__ == "__main__":
    unittest.main()
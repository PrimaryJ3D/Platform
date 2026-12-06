import {useEffect} from "react";
import {createFileRoute} from "@tanstack/react-router";
import {pageHead} from "@/lib/public-pages";
export const Route = createFileRoute("/press")({head: () => pageHead("/press"), component: PressPage});
function PressPage() {
useEffect(() => { window.location.replace("https://airtable.com/app1PFygdKIVq22Sc/pagn7SumhphcO9Lyv/form"); }, []);
return <>
<div className="holding"><h1>Media Accreditation - House of Collaboration 2027</h1><p>Redirecting you to the HoC 2027 media accreditation form...</p><p><a href="https://airtable.com/app1PFygdKIVq22Sc/pagn7SumhphcO9Lyv/form">Continue to the form</a></p></div>
</>;
}

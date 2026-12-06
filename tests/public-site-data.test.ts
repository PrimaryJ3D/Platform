import { describe, expect, it } from "vitest";
import { publicSpeakers, publicOrganisations, publicAgenda } from "../src/lib/public-site-data";

describe("public site data rules", () => {
  it("keeps the specified speaker order across all editions", () => {
    expect(publicSpeakers.map((speaker) => speaker.name)).toEqual([
      "Paul Polman", "H.E. Sviatlana Tsikhanouskaya", "Andrew Feldman", "Dr Mario Nava",
      "H.E. Jessica Rosencrantz", "H.E. Ville Tavio", "H.E. Erkki Keldo", "H.E. Le Anh Tuan",
      "H.E. Paulius Petrauskas", "Dr Michiel Scheffer", "Anna Sophie Herken", "Nivruti Rai",
      "Shashwat Goenka", "Khaled Al Huraimel", "Dr Eva-Maria Hempe", "Dr Sean Kask",
      "Leanne Todd", "Marco Santos", "Dev Pragad", "Ali Niknam", "Prof. Dr Peter Sarlin",
      "Dr Fabio Violante", "Ashish Ipe Koshy", "Dr Ralph Chami",
    ]);
  });
  it("keeps governments at the ten specified countries", () => {
    expect(publicOrganisations.filter((org) => org.edition === "2026" && org.group === "Governments").map((org) => org.name)).toEqual([
      "Estonia", "Finland", "Sweden", "Denmark", "Botswana", "Liechtenstein", "Moldova", "Ukraine", "Viet Nam", "India",
    ]);
  });
  it("keeps e-Residency and ITL in the remaining nine-institution group", () => {
    const institutions = publicOrganisations.filter((org) => org.edition === "2026" && org.group === "Media, academia and institutions");
    expect(institutions).toHaveLength(9);
    expect(institutions.map((org) => org.name)).toContain("e-Residency");
    expect(institutions.map((org) => org.name)).toContain("ITL");
    expect(publicOrganisations.filter((org) => org.group === "Estonian public sector")).toHaveLength(0);
  });
  it("excludes the university dropped by the owner", () => {
    expect(publicOrganisations.some((org) => /jindal/i.test(org.name))).toBe(false);
  });
  it("keeps the multilateral group at eight until two more are supplied", () => {
    expect(publicOrganisations.filter((org) => org.edition === "2026" && org.group === "UN, EU and multilateral")).toHaveLength(8);
  });
  it("keeps each summit on its specified date and timed sessions", () => {
    expect(publicAgenda.map((day) => day.date)).toEqual(["2027-01-17", "2027-01-18", "2027-01-19", "2027-01-20", "2027-01-21"]);
    expect(publicAgenda[0]?.sessions.map((session) => session.time)).toEqual(["10:00-15:30"]);
    for (const day of publicAgenda.slice(1)) {
      expect(day.sessions.map((session) => session.time)).toEqual(["10:00-11:30", "12:00-13:30", "14:00-15:30"]);
    }
  });
});
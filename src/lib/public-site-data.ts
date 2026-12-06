import room from "./room-data.json";
import organisations from "./organisations-data.json";
import agenda from "./sessions-data.json";

// Archival seed fixtures used only by regression tests. Live routes read database tables.
export const publicSpeakers = room.speakers.filter((speaker) => speaker.visibility === "public");
export const publicOrganisations = organisations.organisations.filter((organisation) => organisation.visibility === "public");
export const publicAgenda = agenda.days;

import room from "./room-data.json";
import organisations from "./organisations-data.json";
import agenda from "./sessions-data.json";

function escape(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

export const publicSpeakers = room.speakers.filter((speaker) => speaker.visibility === "public");
export const publicOrganisations = organisations.organisations.filter((organisation) => organisation.visibility === "public");
export const publicAgenda = agenda.days;

function picture(url: string, webp: string, alt: string, className = ""): string {
  return `<picture>${webp ? `<source type="image/webp" srcset="${escape(webp)}">` : ""}<img src="${escape(url)}" alt="${escape(alt)}" class="${className}" width="300" height="300" loading="lazy" decoding="async"></picture>`;
}

export function renderSpeakers(): string {
  return publicSpeakers.map((speaker) => {
    const initials = speaker.name.replace(/^(H\.E\.|Prof\. Dr|Dr)\s*/, "").split(" ").filter(Boolean).map((part) => part[0] ?? "").slice(0, 2).join("");
    const portrait = speaker.photo
      ? picture(speaker.photo, speaker.photoWebp, speaker.altText, "person-photo")
      : `<div class="person-placeholder" role="img" aria-label="${escape(`Portrait unavailable for ${speaker.name}`)}">${escape(initials)}</div>`;
    return `<article class="person">${portrait}<h3>${escape(speaker.name)}</h3><p>${escape(speaker.title)}<br>${escape(speaker.organisation)}</p><p class="person-biography">${escape(speaker.biography)}</p></article>`;
  }).join("");
}

function renderLogo(organisation: typeof publicOrganisations[number]): string {
  return `<div class="logo-tile">${organisation.logo ? picture(organisation.logo, organisation.logoWebp, organisation.altText) : `<span>${escape(organisation.name)}</span>`}</div>`;
}

export function renderPartners(): string {
  return `<div class="logo-grid">${publicOrganisations.filter((organisation) => organisation.edition === "2027").map(renderLogo).join("")}</div>`;
}

export function renderRoomOrganisations(): string {
  const groups = ["Corporates and technology", "Governments", "Media, academia and institutions", "UN, EU and multilateral"];
  return groups.map((group) => `<div><h3>${escape(group)}</h3><div class="logo-grid">${publicOrganisations.filter((organisation) => organisation.edition === "2026" && organisation.group === group).map(renderLogo).join("")}</div></div>`).join("");
}

export function renderAgenda(): string {
  return publicAgenda.map((day) => `<details><summary><small>${escape(day.day)}</small>${escape(day.theme)}</summary><ul class="session-list">${day.sessions.map((session) => `<li><time>${escape(session.time)}</time><span>${escape(session.title)}</span></li>`).join("")}</ul><p>${escape(day.invitation)}</p></details>`).join("");
}
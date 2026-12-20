const ICS_FILENAME = "xv-maria-jose-meza-solis.ics";

function buildInvitationIcsContent(): string {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//XV Anos Maria Jose Meza Solis//Invitacion Digital//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VTIMEZONE",
    "TZID:America/Mexico_City",
    "BEGIN:STANDARD",
    "DTSTART:19700101T000000",
    "TZOFFSETFROM:-0600",
    "TZOFFSETTO:-0600",
    "TZNAME:CST",
    "END:STANDARD",
    "END:VTIMEZONE",
    "BEGIN:VEVENT",
    "UID:xv-maria-jose-meza-solis-20270116@invitacion",
    "DTSTAMP:20261220T000000Z",
    "DTSTART;TZID=America/Mexico_City:20270116T120000",
    "DTEND;TZID=America/Mexico_City:20270116T220000",
    "SUMMARY:XV Años de María José Meza Solís",
    "LOCATION:San Mateo Ayecac\\, Tlaxcala",
    "DESCRIPTION:Ceremonia Religiosa (12:00 PM): San Mateo Ayecac\\, C. Buenos Aires 16\\, San Mateo Ayecac\\, Tlax. Fiesta: Calle Domingo Arenas esq. Calle Hidalgo\\, San Mateo Ayecac\\, Tlax.",
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return `${lines.join("\r\n")}\r\n`;
}

export function downloadInvitationCalendar(): void {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  const content = buildInvitationIcsContent();
  const blob = new Blob([content], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = ICS_FILENAME;
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1500);
}

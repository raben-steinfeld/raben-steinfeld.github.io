// Alle Termine als abonnierbarer Kalender (RFC 5545).
import { getCollection } from 'astro:content';

const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const day = (d: Date) => stamp(d).slice(0, 8);
const esc = (s = '') => s.replace(/\\/g, '\\\\').replace(/[,;]/g, (m) => '\\' + m).replace(/\n/g, '\\n');

export async function GET() {
  const termine = await getCollection('termine');
  const now = stamp(new Date());
  const events = termine.map((t) => {
    const d = t.data;
    const when = d.ganztags
      ? [`DTSTART;VALUE=DATE:${day(d.start)}`]
      : [`DTSTART:${stamp(d.start)}`, `DTEND:${stamp(d.ende ?? new Date(d.start.valueOf() + 2 * 3600e3))}`];
    return ['BEGIN:VEVENT', `UID:${t.id}@raben-steinfeld.de`, `DTSTAMP:${now}`, ...when,
      `SUMMARY:${esc(d.title)}`, d.ort && `LOCATION:${esc(d.ort)}`, d.kurz && `DESCRIPTION:${esc(d.kurz)}`, 'END:VEVENT']
      .filter(Boolean).join('\r\n');
  });
  const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Raben Steinfeld//Termine//DE', 'X-WR-CALNAME:Raben Steinfeld',
    'X-WR-TIMEZONE:Europe/Berlin', ...events, 'END:VCALENDAR'].join('\r\n') + '\r\n';
  return new Response(body, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
}

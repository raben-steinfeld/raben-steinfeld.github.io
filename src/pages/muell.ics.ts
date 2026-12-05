// Abfuhrtermine Raben Steinfeld als abonnierbarer Kalender. Wird nachts mit den Daten der ALP neu gebaut.
import { termine, arten, gleich } from '../data/muell';

const esc = (s = '') => s.replace(/\\/g, '\\\\').replace(/[,;]/g, (m) => '\\' + m);
const tag = (d: string) => d.replaceAll('-', '');
const folgetag = (d: string) => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + 1); return x.toISOString().slice(0, 10).replaceAll('-', ''); };

export function GET() {
  const now = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const liste = [
    ...termine.oberdorf.map((t) => ({ ...t, teil: t.art === 'schadstoff' || !gleich ? 'Oberdorf' : '' })),
    ...termine.unterdorf.filter((t) => t.art === 'schadstoff' || !gleich).map((t) => ({ ...t, teil: 'Unterdorf' })),
  ];
  const events = liste.map((t, i) => {
    const name = arten[t.art].de + (t.teil ? ` (${t.teil})` : '');
    const wann = t.zeit
      ? [`DTSTART;TZID=Europe/Berlin:${tag(t.datum)}T${t.zeit.replace(':', '')}00`]
      : [`DTSTART;VALUE=DATE:${tag(t.datum)}`, `DTEND;VALUE=DATE:${folgetag(t.datum)}`];
    return ['BEGIN:VEVENT', `UID:muell-${tag(t.datum)}-${t.art}-${t.teil || 'ort'}-${i}@raben-steinfeld.de`, `DTSTAMP:${now}`, ...wann,
      `SUMMARY:${esc(name)}`, 'TRANSP:TRANSPARENT', 'END:VEVENT'].join('\r\n');
  });
  const body = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Raben Steinfeld//Muellplan//DE', 'X-WR-CALNAME:Müllabfuhr Raben Steinfeld',
    'X-WR-TIMEZONE:Europe/Berlin', 'REFRESH-INTERVAL;VALUE=DURATION:P1D', ...events, 'END:VCALENDAR'].join('\r\n') + '\r\n';
  return new Response(body, { headers: { 'Content-Type': 'text/calendar; charset=utf-8' } });
}

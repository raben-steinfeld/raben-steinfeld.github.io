// Zeitleiste der Dorfgeschichte (Seite Geschichte). Eine Quelle für beide Sprachen.
// seite: deutsche Seiten-ID für den Link „mehr“; bild: optionales Foto aus public/fotos.
export type Eintrag = { jahr: { de: string; en: string }; de: string; en: string; seite?: string; bild?: string };

export const zeitleiste: Eintrag[] = [
  { jahr: { de: 'um 1160', en: 'c. 1160' }, de: 'Eine deutsche Burg steht am Ort.', en: 'A German castle stands here.' },
  { jahr: { de: '1410', en: '1410' }, de: 'Erste urkundliche Erwähnung am 11. Januar.', en: 'First recorded mention on 11 January.' },
  { jahr: { de: '1648', en: '1648' }, de: 'Nach dem Dreißigjährigen Krieg kommt der Ort zu Mecklenburg, das Gut geht in herzoglichen Besitz über.', en: 'After the Thirty Years’ War the village passes to Mecklenburg and the estate to the dukes.' },
  { jahr: { de: '1847', en: '1847' }, de: 'Hausgut der Großherzöge von Mecklenburg-Schwerin. 1849 Mustergut.', en: 'Family estate of the Grand Dukes of Mecklenburg-Schwerin. Model farm from 1849.' },
  { jahr: { de: '1851', en: '1851' }, de: 'Hofgärtner Theodor Klett legt den Landschaftspark an.', en: 'Court gardener Theodor Klett lays out the landscape park.', seite: 'landschaftspark', bild: '/fotos/schloss1.jpg' },
  { jahr: { de: '1863–1869', en: '1863–1869' }, de: 'Bau der zwölf Gestütswärterhäuser nach Plänen von Hermann Willebrand.', en: 'The twelve stud keepers’ cottages are built to designs by Hermann Willebrand.', seite: 'gestuetswaerterhaeuser', bild: '/fotos/gestuet.jpg' },
  { jahr: { de: '1881', en: '1881' }, de: 'Das großherzogliche Gestüt öffnet.', en: 'The grand-ducal stud opens.' },
  { jahr: { de: '1886/87', en: '1886/87' }, de: 'Das Jagdschloss wird Sommerresidenz, später Witwensitz.', en: 'The hunting lodge becomes a summer residence, later a dower house.', seite: 'schloss', bild: '/fotos/schloss4.jpg' },
  { jahr: { de: '1901', en: '1901' }, de: 'Herzog Heinrich, aufgewachsen auf dem Schloss, heiratet Königin Wilhelmina und wird Prinz der Niederlande.', en: 'Duke Heinrich, who grew up at the palace, marries Queen Wilhelmina and becomes Prince of the Netherlands.', seite: 'wilhelmina', bild: '/fotos/wilhelmina-hendrik-1901.jpg' },
  { jahr: { de: '1941', en: '1941' }, de: 'Das Schloss wird Lazarett.', en: 'The palace becomes a military hospital.' },
  { jahr: { de: '1945', en: '1945' }, de: 'Am 2. Mai endet an der Stör der Todesmarsch aus dem KZ Sachsenhausen. Am 3. Mai besetzen Rote Armee und US-Soldaten den Ort kampflos.', en: 'On 2 May the death march from Sachsenhausen concentration camp ends at the Stör. On 3 May Red Army and US soldiers occupy the village without a fight.', seite: 'gedenken', bild: '/fotos/historie.jpg' },
  { jahr: { de: '1946', en: '1946' }, de: 'Gründung der Ingenieurschule für Forstwirtschaft, ab 1947 im Schloss.', en: 'The forestry engineering school is founded, in the palace from 1947.' },
  { jahr: { de: '1949', en: '1949' }, de: 'Gedenkstein an der Störbrücke.', en: 'Memorial stone at the Stör bridge.' },
  { jahr: { de: '1973', en: '1973' }, de: 'Mahn- und Gedenkstätte mit der Plastik „Die Mutter“.', en: 'Memorial site with the sculpture “The Mother”.' },
  { jahr: { de: '1982', en: '1982' }, de: '34 Alteichen werden Naturdenkmal.', en: '34 ancient oaks become natural monuments.', seite: 'eichen', bild: '/fotos/eiche.jpg' },
  { jahr: { de: '1995', en: '1995' }, de: 'Die Forstschule schließt.', en: 'The forestry school closes.' },
  { jahr: { de: '2000', en: '2000' }, de: 'Die Gemeinde erhält ihr Wappen.', en: 'The municipality receives its coat of arms.' },
  { jahr: { de: '2004', en: '2004' }, de: 'Das Geologische Museum öffnet im Unterdorf.', en: 'The Geological Museum opens in the lower village.' },
  { jahr: { de: '2009', en: '2009' }, de: 'Der Findlingsgarten öffnet zur Bundesgartenschau.', en: 'The boulder garden opens for the Federal Garden Show.', seite: 'findlingsgarten', bild: '/fotos/findlinge.jpg' },
  { jahr: { de: '2013', en: '2013' }, de: 'Das Land verkauft das leerstehende Schloss per Losverfahren an eine Schweizer Immobilienfirma.', en: 'The state sells the empty palace by drawing lots to a Swiss property company.' },
  { jahr: { de: '2019', en: '2019' }, de: 'Die Gemeinde kauft das Schloss zurück.', en: 'The municipality buys back the palace.', seite: 'schloss' },
];

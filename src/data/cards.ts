import type { Card } from './types'

export const BUILTIN_CARDS: Card[] = [
  // ---------------------------------------------------------------------
  // Clash Royale
  // ---------------------------------------------------------------------
  {
    id: 'cr-hog-rider',
    gameId: 'clash-royale',
    name: 'Hog Rider',
    description: 'Schneller Solo-Tank, der direkt auf einen Turm zurennt.',
    category: 'Win-Condition',
    counters: [
      { name: 'Kanone / Tesla', note: 'Zieht den Hog sofort weg vom Turm, bevor er Schaden macht.', strength: 1 },
      { name: 'Skelett-Armee', note: 'Günstiger Swarm, tötet den Hog schnell, wenn er am Turm steht.', strength: 2 },
      { name: 'Tornado + Verteidiger', note: 'Zieht den Hog von der Turm-Aggro weg und lässt Einheiten ihn verprügeln.', strength: 2 },
    ],
  },
  {
    id: 'cr-balloon',
    gameId: 'clash-royale',
    name: 'Ballon',
    description: 'Fliegende Win-Condition mit hohem Schaden, wenn er den Turm erreicht.',
    category: 'Win-Condition',
    counters: [
      { name: 'Musketierin', note: 'Reichweite und DPS reichen, um den Ballon vor dem Turm zu töten.', strength: 1 },
      { name: 'Mega-Minion', note: 'Fliegende Einheit mit gutem Schaden gegen Ballon.', strength: 1 },
      { name: 'Inferno-Turm', note: 'Steigender Schaden schmilzt den Ballon sehr schnell weg.', strength: 1 },
    ],
  },
  {
    id: 'cr-pekka',
    gameId: 'clash-royale',
    name: 'P.E.K.K.A',
    description: 'Sehr hoher Einzelziel-Schaden, aber langsam.',
    category: 'Tank-Killer',
    counters: [
      { name: 'Skelett-Armee', note: 'Viele kleine Ziele gleichzeitig überfordern die Einzelziel-P.E.K.K.A.', strength: 1 },
      { name: 'Minion-Horde', note: 'Fliegende Schwarm-Einheit, die die P.E.K.K.A nicht treffen kann, wenn sie am Boden bleibt.', strength: 2 },
      { name: 'Zap / Log zum Reset', note: 'Setzt den Angriffstimer zurück und verschafft Zeit, Schwarmeinheiten nachzuziehen.', strength: 3 },
    ],
  },
  {
    id: 'cr-golem',
    gameId: 'clash-royale',
    name: 'Golem',
    description: 'Extrem tanky Win-Condition, spaltet sich beim Tod in zwei Golemites.',
    category: 'Tank',
    counters: [
      { name: 'Inferno-Turm / Inferno-Drache', note: 'Steigender Schaden ist die effizienteste Antwort auf die hohe HP.', strength: 1 },
      { name: 'Mini-P.E.K.K.A', note: 'Hoher Einzelschaden räumt Golem und Golemites zügig weg.', strength: 2 },
      { name: 'Gebäude als Ablenkung', note: 'Zieht den Golem vom Turm weg, während du Gegenangriff aufbaust.', strength: 2 },
    ],
  },
  {
    id: 'cr-giant',
    gameId: 'clash-royale',
    name: 'Riese',
    description: 'Robuster Tank, der nur Gebäude angreift.',
    category: 'Tank',
    counters: [
      { name: 'Inferno-Turm', note: 'Härteste Antwort auf hohe HP-Tanks.', strength: 1 },
      { name: 'Mini-P.E.K.K.A + Schwarm', note: 'Tötet den Riesen schnell, während Schwarm die Support-Karten dahinter bindet.', strength: 2 },
      { name: 'P.E.K.K.A', note: 'Übertrifft den Riesen im 1-gegen-1-Schaden deutlich.', strength: 1 },
    ],
  },
  {
    id: 'cr-xbow',
    gameId: 'clash-royale',
    name: 'X-Bow',
    description: 'Gebäude mit sehr hoher Reichweite, das den Turm direkt beschießt.',
    category: 'Siege',
    counters: [
      { name: 'Rakete', note: 'Ein Spell reicht oft, um das X-Bow direkt zu zerstören.', strength: 1 },
      { name: 'Ritter / Mini-P.E.K.K.A zum Tanken', note: 'Nimmt Treffer, während Bogenschützen o.Ä. das X-Bow abbauen.', strength: 2 },
    ],
  },
  {
    id: 'cr-miner',
    gameId: 'clash-royale',
    name: 'Minenarbeiter (Miner)',
    description: 'Gräbt sich unter der Erde durch und taucht überall auf dem Feld auf.',
    category: 'Win-Condition',
    counters: [
      { name: 'Kleiner Schwarm (Skelette/Gobos)', note: 'Günstig genug, um den Chip-Schaden nicht ins Elixier-Negative laufen zu lassen.', strength: 2 },
      { name: 'Tesla', note: 'Kann direkt neben dem Turm platziert werden und tötet den Miner passiv.', strength: 1 },
    ],
  },
  {
    id: 'cr-graveyard',
    gameId: 'clash-royale',
    name: 'Friedhof (Graveyard)',
    description: 'Spell, der über Zeit Skelette direkt am Turm spawnt.',
    category: 'Spell / Win-Condition',
    counters: [
      { name: 'Valkyrie', note: 'Flächenschaden räumt die nachkommenden Skelette dauerhaft ab.', strength: 1 },
      { name: 'Gift (Poison)', note: 'Tötet die Skelette laufend, solange der Spell aktiv ist.', strength: 2 },
    ],
  },
  {
    id: 'cr-lava-hound',
    gameId: 'clash-royale',
    name: 'Lava-Hund',
    description: 'Fliegender Tank, der beim Tod in mehrere Lava-Welpen zerfällt.',
    category: 'Tank',
    counters: [
      { name: 'Inferno-Drache', note: 'Steigender Schaden gegen Luft ist die stärkste Antwort.', strength: 1 },
      { name: 'Musketierin + Mega-Minion', note: 'Zusammen genug DPS, um Hund und Welpen zu tragen.', strength: 2 },
    ],
  },
  {
    id: 'cr-sparky',
    gameId: 'clash-royale',
    name: 'Sparky',
    description: 'Extrem hoher Flächenschaden nach langer Aufladezeit.',
    category: 'Splash',
    counters: [
      { name: 'Zap / Log (Reset)', note: 'Setzt die Aufladung kurz vorm Schuss zurück – der klassische harte Konter.', strength: 1 },
      { name: 'Skelett-Armee', note: 'Wenn Sparky feuert, verliert sie nur eine Einheit anstatt eines teuren Verteidigers.', strength: 2 },
    ],
  },
  {
    id: 'cr-royal-giant',
    gameId: 'clash-royale',
    name: 'Königlicher Riese',
    description: 'Fernkampf-Tank, der Gebäude aus Distanz angreift.',
    category: 'Tank',
    counters: [
      { name: 'Inferno-Turm', note: 'Ignoriert seine Reichweite, weil der Turm selbst die HP wegschmilzt.', strength: 1 },
      { name: 'Mini-P.E.K.K.A', note: 'Muss zwar an ihn heranlaufen, tötet ihn dann aber sehr schnell.', strength: 2 },
    ],
  },
  {
    id: 'cr-three-musketeers',
    gameId: 'clash-royale',
    name: 'Drei Musketiere',
    description: 'Drei Fernkampf-Einheiten mit hohem Gesamtschaden, teuer im Elixier.',
    category: 'Swarm',
    counters: [
      { name: 'Feuerball', note: 'Ein Spell trifft alle drei gleichzeitig und macht die Verteidigung günstig.', strength: 1 },
      { name: 'Baby-Drache / Zauberer', note: 'Flächenschaden räumt mehrere Musketiere gleichzeitig ab.', strength: 2 },
    ],
  },
  {
    id: 'cr-skeleton-army',
    gameId: 'clash-royale',
    name: 'Skelett-Armee',
    description: 'Viele billige Einheiten, die im Schwarm angreifen.',
    category: 'Swarm',
    counters: [
      { name: 'Zap / Pfeile / Log', note: 'Ein einziger Flächenspell tötet die ganze Armee auf einmal.', strength: 1 },
    ],
  },
  {
    id: 'cr-minion-horde',
    gameId: 'clash-royale',
    name: 'Minion-Horde',
    description: 'Vier fliegende Einheiten mit hohem Gesamtschaden.',
    category: 'Swarm',
    counters: [
      { name: 'Pfeile', note: 'Trifft alle vier gleichzeitig und tötet sie meist komplett.', strength: 1 },
      { name: 'Zap', note: 'Reicht oft ebenfalls, besonders in Kombination mit Turmschaden.', strength: 2 },
      { name: 'Baby-Drache', note: 'Fliegender Flächenschaden räumt die Horde zuverlässig ab.', strength: 1 },
    ],
  },
  {
    id: 'cr-mega-knight',
    gameId: 'clash-royale',
    name: 'Mega Knight',
    description: 'Springt bei Einsatz in der Fläche und macht danach Flächenschaden.',
    category: 'Tank',
    counters: [
      { name: 'Gebäude zum Ablenken', note: 'Verhindert, dass sein Sprung mehrere Einheiten gleichzeitig trifft.', strength: 2 },
      { name: 'Fernkampf-Einheiten nach dem Sprung', note: 'Nach dem Sprung ist sein Angriffstempo langsam – aus Distanz gut zu bestrafen.', strength: 2 },
      { name: 'Inferno-Turm', note: 'Hohe HP wird durch steigenden Schaden effizient abgebaut.', strength: 1 },
    ],
  },
  {
    id: 'cr-goblin-barrel',
    gameId: 'clash-royale',
    name: 'Goblin-Fass (Barrel)',
    description: 'Spell, der zwei Kobolde direkt am Turm absetzt.',
    category: 'Spell',
    counters: [
      { name: 'Log / Pfeile / Zap direkt nach dem Aufprall', note: 'Timing ist entscheidend: erst wenn die Kobolde landen, sonst spielt der Gegner das Fass später gegen den leeren Spell.', strength: 1 },
    ],
  },
  {
    id: 'cr-wall-breakers',
    gameId: 'clash-royale',
    name: 'Wallbreakers',
    description: 'Zwei kleine Einheiten, die sich in Gebäude/Turm sprengen.',
    category: 'Win-Condition',
    counters: [
      { name: 'Beliebige Einzelziel-Einheit', note: 'Fast jede Truppe tötet sie, bevor sie explodieren, wenn sie früh genug reagiert.', strength: 1 },
      { name: 'Log', note: 'Rollt beide gleichzeitig weg, bevor sie den Turm erreichen.', strength: 1 },
    ],
  },
  {
    id: 'cr-prince',
    gameId: 'clash-royale',
    name: 'Prinz',
    description: 'Ladet einen starken Sturmangriff auf, wenn er Platz zum Anlaufen hat.',
    category: 'Win-Condition',
    counters: [
      { name: 'Skelett-Armee', note: 'Sein Sturmangriff trifft nur ein Ziel – Schwarm übersteht das gut.', strength: 1 },
      { name: 'Gebäude', note: 'Zieht ihn vom Turm weg, bevor er anlaufen kann.', strength: 2 },
    ],
  },
  {
    id: 'cr-electro-wizard',
    gameId: 'clash-royale',
    name: 'Elektro-Zauberer',
    description: 'Setzt beim Einsatz einen Reset/Stun um sich herum frei.',
    category: 'Support',
    counters: [
      { name: 'Vorsichtig bespielen / bait', note: 'Ihn zuerst mit günstigen Einheiten aus der Reset-Reichweite locken, dann Haupteinheit nachziehen.', strength: 3 },
      { name: 'Feuerball / Poison', note: 'Tötet ihn meist direkt, bevor sein Reset relevant wird.', strength: 2 },
    ],
  },
  {
    id: 'cr-ram-rider',
    gameId: 'clash-royale',
    name: 'Ram Rider',
    description: 'Tank-Einheit mit Fernkampf-Begleiter, die per Seil verbunden sind.',
    category: 'Win-Condition',
    counters: [
      { name: 'Log auf den Begleiter', note: 'Trennt die Verbindung und schwächt den Angriff erheblich.', strength: 2 },
      { name: 'Gebäude', note: 'Zieht den Ram weg vom Turm.', strength: 1 },
    ],
  },

  // ---------------------------------------------------------------------
  // Street Fighter 6 (allgemeine, charakterunabhängige Konzepte)
  // ---------------------------------------------------------------------
  {
    id: 'sf6-fireball',
    gameId: 'street-fighter-6',
    name: 'Fireball / Projektil aus der Distanz',
    description: 'Gegner spammt Projektile, um dich auf Abstand zu halten.',
    category: 'Zoning',
    counters: [
      { name: 'Drive Rush durch/über den Fireball', note: 'Drive Rush erlaubt es, den Fireball zu durchqueren und sofort Druck aufzubauen.', strength: 1 },
      { name: 'Springen / Jump-in', note: 'Klassische Antwort, solange der Gegner keinen Anti-Air bereit hält.', strength: 2 },
      { name: 'Perfect Parry', note: 'Bei gutem Timing neutralisiert die Parry den Fireball komplett und lässt Punish-Zeit.', strength: 2 },
    ],
  },
  {
    id: 'sf6-drive-rush-pressure',
    gameId: 'street-fighter-6',
    name: 'Drive-Rush-Pressure am Boden',
    description: 'Gegner rennt mit Drive Rush heran und presst dich mit schnellen Angriffen.',
    category: 'Pressure',
    counters: [
      { name: 'Drive Impact', note: 'Bricht durch viele Angriffe und bestraft Overextension hart, wenn richtig getimt.', strength: 1 },
      { name: 'Backdash', note: 'Schafft Abstand, kostet aber selbst Drive Gauge / Risiko bei Read.', strength: 3 },
      { name: 'Block + Punish auf Lücke', note: 'Sicher blocken und die erste unsichere Lücke im Pressure-String bestrafen.', strength: 2 },
    ],
  },
  {
    id: 'sf6-jump-in',
    gameId: 'street-fighter-6',
    name: 'Jump-in-Angriff',
    description: 'Gegner springt an, um von oben anzugreifen.',
    category: 'Offense',
    counters: [
      { name: 'Anti-Air (Dragon Punch / Anti-Air-Normal)', note: 'Sauberer Anti-Air bestraft Sprünge meistens mit vollem Combo-Punish.', strength: 1 },
      { name: 'Anti-Air-Grab', note: 'Gute Alternative gegen Charaktere ohne starken Reversal-Anti-Air.', strength: 2 },
    ],
  },
  {
    id: 'sf6-throw',
    gameId: 'street-fighter-6',
    name: 'Wurf (Throw) im Nahkampf',
    description: 'Gegner geht in der Blockrunde auf Wurf, statt weiter zu schlagen.',
    category: 'Mixup',
    counters: [
      { name: 'Wurf-Tech (Wurf drücken)', note: 'Im richtigen Frame gedrückt neutralisiert es den gegnerischen Wurf.', strength: 1 },
      { name: 'Schneller Normal (Mash)', note: 'Unterbricht den Wurfversuch, ist aber riskant gegen Schlag-Optionen.', strength: 3 },
    ],
  },
  {
    id: 'sf6-drive-impact',
    gameId: 'street-fighter-6',
    name: 'Drive Impact',
    description: 'Gegner setzt Drive Impact ein, um durchzubrechen oder zu punishen.',
    category: 'Offense',
    counters: [
      { name: 'Perfect Parry', note: 'Perfekt getimt neutralisiert und bestraft Drive Impact besonders hart.', strength: 1 },
      { name: 'Weglaufen (Wakeup Distance halten)', note: 'Drive Impact hat begrenzte Reichweite – Abstand macht es unwirksam.', strength: 2 },
      { name: 'Eigener schneller Drive Impact / Sweep', note: 'Kann als Trade oder Read funktionieren, ist aber riskant.', strength: 3 },
    ],
  },
]

// Dati del minigioco "⚔️ Palestra" (lotte stile Pokémon seconda generazione).
// Tutto qui è segnaposto: creature, allenatori e dialoghi si cambiano in questo file.
// L'admin copia la palestra scelta dentro la domanda (quindi finisce cifrata online):
// dopo aver modificato questo file basta ri-esportare dall'admin.
//
// SPRITE: ogni sprite è una griglia w×h (disegnata a 2× sullo schermo) fatta di forme:
//   ['e', cx, cy, rx, ry, colore, {rot, ol, shade}]  ellisse (rot in radianti)
//   ['r', x, y, w, h, colore]                         rettangolo
//   ['p', [[x,y], ...], colore]                       poligono
//   ['l', x1, y1, x2, y2, colore]                     linea di 1 pixel
//   ['px', x, y, colore]                              singolo pixel
// Colori (4 come sul Game Boy Color): 'a' chiaro e 'b' scuro della palette, 'w' bianco, 'k' nero.
// Se servono, altri colori si aggiungono alla palette con una lettera qualsiasi (es. s: pelle).
// Le forme 'a' prendono da sole l'ombra 'b' in basso a destra (shade:false per toglierla),
// ol:true disegna il bordo nero della forma, il contorno esterno si fa da solo.
// In alternativa: { img: 'sprites/nome.png' } (pixel art 28×28 o 56×56, sfondo trasparente).

const PK_TYPES = ['NORMALE', 'FUOCO', 'ACQUA', 'ERBA', 'ELETTRO', 'VOLANTE', 'ACCIAIO'];

// Efficacia: attaccante → difensore (quello che manca vale 1)
const PK_CHART = {
  NORMALE: { ACCIAIO: 0.5 },
  FUOCO:   { ERBA: 2, ACCIAIO: 2, FUOCO: 0.5, ACQUA: 0.5 },
  ACQUA:   { FUOCO: 2, ACQUA: 0.5, ERBA: 0.5 },
  ERBA:    { ACQUA: 2, FUOCO: 0.5, ERBA: 0.5, VOLANTE: 0.5, ACCIAIO: 0.5 },
  ELETTRO: { ACQUA: 2, VOLANTE: 2, ERBA: 0.5, ELETTRO: 0.5 },
  VOLANTE: { ERBA: 2, ELETTRO: 0.5, ACCIAIO: 0.5 },
  ACCIAIO: { FUOCO: 0.5, ACQUA: 0.5, ELETTRO: 0.5, ACCIAIO: 0.5 },
};

// power 0 = mossa di stato. effect: { target: 'self'|'foe', stat: 'atk'|'def', stages }
// drain: frazione del danno recuperata
const PK_MOVES = {
  azione:       { name: 'AZIONE',       type: 'NORMALE', power: 35, acc: 95,  pp: 35 },
  graffio:      { name: 'GRAFFIO',      type: 'NORMALE', power: 40, acc: 100, pp: 35 },
  ruggito:      { name: 'RUGGITO',      type: 'NORMALE', power: 0,  acc: 100, pp: 40, effect: { target: 'foe',  stat: 'atk', stages: -1 } },
  fulmisguardo: { name: 'FULMISGUARDO', type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'foe',  stat: 'def', stages: -1 } },
  rafforzatore: { name: 'RAFFORZATORE', type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'self', stat: 'def', stages: 1 } },
  crescita:     { name: 'CRESCITA',     type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'self', stat: 'atk', stages: 1 } },
  braciere:     { name: 'BRACIERE',     type: 'FUOCO',   power: 40, acc: 100, pp: 25 },
  ruotafuoco:   { name: 'RUOTAFUOCO',   type: 'FUOCO',   power: 60, acc: 100, pp: 25 },
  pistolacqua:  { name: 'PISTOLACQUA',  type: 'ACQUA',   power: 40, acc: 100, pp: 25 },
  bollaraggio:  { name: 'BOLLARAGGIO',  type: 'ACQUA',   power: 65, acc: 100, pp: 20 },
  foglielama:   { name: 'FOGLIELAMA',   type: 'ERBA',    power: 55, acc: 95,  pp: 25 },
  assorbimento: { name: 'ASSORBIMENTO', type: 'ERBA',    power: 35, acc: 100, pp: 20, drain: 0.5 },
  tuonoshock:   { name: 'TUONOSHOCK',   type: 'ELETTRO', power: 40, acc: 100, pp: 30 },
  scintilla:    { name: 'SCINTILLA',    type: 'ELETTRO', power: 65, acc: 100, pp: 20 },
  tuonopugno:   { name: 'TUONOPUGNO',   type: 'ELETTRO', power: 75, acc: 100, pp: 15 },
  raffica:      { name: 'RAFFICA',      type: 'VOLANTE', power: 40, acc: 100, pp: 35 },
  // ── Mosse delle creature di JERRY ──
  travata:      { name: 'TRAVATA',      type: 'ACCIAIO', power: 50, acc: 95,  pp: 25 },
  saldatura:    { name: 'SALDATURA',    type: 'FUOCO',   power: 40, acc: 100, pp: 25 },
  imbullona:    { name: 'IMBULLONA',    type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'self', stat: 'def', stages: 1 } },
  spruzzolime:  { name: 'SPRUZZOLIME',  type: 'ACQUA',   power: 40, acc: 100, pp: 25 },
  pestamenta:   { name: 'PESTAMENTA',   type: 'ERBA',    power: 35, acc: 100, pp: 20, drain: 0.5 },
  happyhour:    { name: 'HAPPY HOUR',   type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'self', stat: 'atk', stages: 1 } },
  assegno:      { name: 'ASSEGNO',      type: 'NORMALE', power: 40, acc: 100, pp: 35 },
  attesainps:   { name: 'ATTESA INPS',  type: 'NORMALE', power: 0,  acc: 100, pp: 40, effect: { target: 'foe',  stat: 'atk', stages: -1 } },
  divanata:     { name: 'DIVANATA',     type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'self', stat: 'def', stages: 1 } },
  clickday:     { name: 'CLICK DAY',    type: 'ELETTRO', power: 45, acc: 90,  pp: 20 },
  fulmine:      { name: 'FULMINE',      type: 'ELETTRO', power: 50, acc: 100, pp: 20 },
  bustina:      { name: 'BUSTINA',      type: 'NORMALE', power: 60, acc: 100, pp: 20, recoil: 0.25 }, // aprire buste costa caro
  tappaterre:   { name: 'TAPPATERRE',   type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'self', stat: 'atk', stages: 1 } },
  contromagia:  { name: 'CONTROMAGIA',  type: 'NORMALE', power: 0,  acc: 100, pp: 20, effect: { target: 'foe',  stat: 'atk', stages: -1 } },
  // ── Mosse delle creature del MERLO ──
  schiumata:    { name: 'SCHIUMATA',    type: 'ACQUA',   power: 40, acc: 100, pp: 30 },
  rutto:        { name: 'RUTTO',        type: 'NORMALE', power: 55, acc: 85,  pp: 15 },
  brindisi:     { name: 'BRINDISI',     type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'self', stat: 'atk', stages: 1 } },
  beccata:      { name: 'BECCATA',      type: 'VOLANTE', power: 35, acc: 100, pp: 35 },
  fischietto:   { name: 'FISCHIETTO',   type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'foe',  stat: 'def', stages: -1 } },
  giornimerla:  { name: 'GIORNI MERLA', type: 'NORMALE', power: 55, acc: 90,  pp: 15 }, // fa un freddo cane
  solarraggio:  { name: 'SOLARRAGGIO',  type: 'ERBA',    power: 60, acc: 90,  pp: 10 },
  superbonus:   { name: 'SUPERBONUS',   type: 'NORMALE', power: 0,  acc: 100, pp: 10, effect: { target: 'self', stat: 'atk', stages: 2 } }, // 110%
  accelerata:   { name: 'ACCELERATA',   type: 'NORMALE', power: 50, acc: 95,  pp: 25 },
  colonnina:    { name: 'COLONNINA',    type: 'ELETTRO', power: 45, acc: 100, pp: 20 },
  clacson:      { name: 'CLACSON',      type: 'NORMALE', power: 0,  acc: 100, pp: 40, effect: { target: 'foe',  stat: 'atk', stages: -1 } },
  // ── Mosse dei vini del DOTT. MARCHI ──
  terroir:      { name: 'TERROIR',      type: 'ERBA',    power: 55, acc: 100, pp: 20 },
  scontrino:    { name: 'SCONTRINO',    type: 'NORMALE', power: 65, acc: 85,  pp: 15 }, // il conto fa male
  decantazione: { name: 'DECANTAZIONE', type: 'NORMALE', power: 0,  acc: 100, pp: 20, effect: { target: 'self', stat: 'atk', stages: 1 } },
  merlot:       { name: 'MERLOT',       type: 'NORMALE', power: 50, acc: 100, pp: 30 }, // Petrus è 100% merlot
  barrique:     { name: 'BARRIQUE',     type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'self', stat: 'def', stages: 1 } },
  chiavicielo:  { name: 'CHIAVI CIELO', type: 'NORMALE', power: 60, acc: 90,  pp: 15 },
  nebbiolo:     { name: 'NEBBIOLO',     type: 'ACQUA',   power: 50, acc: 100, pp: 20 },
  gradazione:   { name: 'GRADAZIONE',   type: 'FUOCO',   power: 60, acc: 95,  pp: 15 },
  redeivini:    { name: 'RE DEI VINI',  type: 'NORMALE', power: 0,  acc: 100, pp: 20, effect: { target: 'self', stat: 'atk', stages: 1 } },
  tappo:        { name: 'TAPPO',        type: 'NORMALE', power: 60, acc: 90,  pp: 20 },
  bollicine:    { name: 'BOLLICINE',    type: 'ACQUA',   power: 45, acc: 100, pp: 25 },
  brut:         { name: 'BRUT',         type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'foe',  stat: 'def', stages: -1 } },
  // FRA
  trapunto:     { name: 'TRAPUNTO',     type: 'ACCIAIO', power: 45, acc: 100, pp: 25 },
  zigzag:       { name: 'ZIGZAG',       type: 'NORMALE', power: 55, acc: 90,  pp: 20 },
  orlo:         { name: 'ORLO',         type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'self', stat: 'def', stages: 1 } },
  massaggio:    { name: 'MASSAGGIO',    type: 'NORMALE', power: 35, acc: 100, pp: 25, drain: 0.5 },
  tecar:        { name: 'TECAR',        type: 'FUOCO',   power: 50, acc: 100, pp: 20 }, // la tecarterapia scalda
  scrocchio:    { name: 'SCROCCHIO',    type: 'NORMALE', power: 60, acc: 85,  pp: 15 },
  kinesio:      { name: 'KINESIO',      type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'self', stat: 'def', stages: 1 } },
  quattromotion:{ name: '4MOTION',      type: 'NORMALE', power: 50, acc: 100, pp: 25 },
  dieselgate:   { name: 'DIESELGATE',   type: 'FUOCO',   power: 60, acc: 90,  pp: 15, recoil: 0.25 },
  fendinebbia:  { name: 'FENDINEBBIA',  type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'foe',  stat: 'atk', stages: -1 } },
  // La squadra di FIAMMI
  aria:         { name: 'ARIA',         type: 'VOLANTE', power: 55, acc: 100, pp: 20 }, // l'aria d'opera
  fortissimo:   { name: 'FORTISSIMO',   type: 'NORMALE', power: 65, acc: 90,  pp: 15 },
  crescendo:    { name: 'CRESCENDO',    type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'self', stat: 'atk', stages: 1 } },
  pianissimo:   { name: 'PIANISSIMO',   type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'foe',  stat: 'atk', stages: -1 } },
  nevefresca:   { name: 'NEVE FRESCA',  type: 'ACQUA',   power: 55, acc: 100, pp: 20 },
  slalom:       { name: 'SLALOM',       type: 'NORMALE', power: 50, acc: 100, pp: 25 },
  lamina:       { name: 'LAMINA',       type: 'ACCIAIO', power: 45, acc: 100, pp: 25 },
  spazzaneve:   { name: 'SPAZZANEVE',   type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'self', stat: 'def', stages: 1 } },
  tagliocarta:  { name: 'TAGLIOCARTA',  type: 'ERBA',    power: 55, acc: 100, pp: 20 },
  mattone:      { name: 'MATTONE',      type: 'NORMALE', power: 65, acc: 85,  pp: 15 }, // un libro mattone
  rilegatura:   { name: 'RILEGATURA',   type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'self', stat: 'def', stages: 1 } },
  spoiler:      { name: 'SPOILER',      type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'foe',  stat: 'atk', stages: -1 } },
  flambe:       { name: 'FLAMBÉ',       type: 'FUOCO',   power: 60, acc: 100, pp: 20 },
  trestelle:    { name: 'TRE STELLE',   type: 'NORMALE', power: 65, acc: 90,  pp: 15 },
  impiatto:     { name: 'IMPIATTO',     type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'self', stat: 'atk', stages: 1 } },
  porzioncina:  { name: 'PORZIONCINA',  type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'foe',  stat: 'atk', stages: -1 } }, // resti a stomaco vuoto

  // ── Mosse della tappa 5: il BANDITO (curva sud), la DOTT. GALVAN, ENRICO ──
  forcone:      { name: 'FORCONE',      type: 'FUOCO',   power: 50, acc: 100, pp: 25 },
  sfotto:       { name: 'SFOTTÒ',       type: 'NORMALE', power: 45, acc: 100, pp: 30 },
  curvasud:     { name: 'CURVA SUD',    type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'self', stat: 'atk', stages: 1 } },
  nuberossa:    { name: 'NUBE ROSSA',   type: 'VOLANTE', power: 50, acc: 100, pp: 25 },
  bengala:      { name: 'BENGALA',      type: 'FUOCO',   power: 55, acc: 90,  pp: 15 },
  cortina:      { name: 'CORTINA',      type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'foe',  stat: 'atk', stages: -1 } },
  abbraccio:    { name: 'ABBRACCIO',    type: 'NORMALE', power: 40, acc: 100, pp: 25, drain: 0.5 },
  sventolio:    { name: 'SVENTOLÌO',    type: 'VOLANTE', power: 45, acc: 100, pp: 30 },
  tifo:         { name: 'TIFO',         type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'self', stat: 'def', stages: 1 } },
  vogata:       { name: 'VOGATA',       type: 'ACQUA',   power: 55, acc: 100, pp: 20 },
  colpodiremo:  { name: 'COLPO DI REMO',type: 'NORMALE', power: 50, acc: 95,  pp: 25 },
  ritmo:        { name: 'RITMO',        type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'self', stat: 'atk', stages: 1 } },
  macchia:      { name: 'MACCHIA',      type: 'NORMALE', power: 55, acc: 95,  pp: 20 }, // cosa ci vedi?
  sinapsi:      { name: 'SINAPSI',      type: 'ELETTRO', power: 50, acc: 100, pp: 20 },
  transfert:    { name: 'TRANSFERT',    type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'foe',  stat: 'def', stages: -1 } },
  panico:       { name: 'PANICO',       type: 'FUOCO',   power: 60, acc: 90,  pp: 15 },
  overthinking: { name: 'OVERTHINKING', type: 'NORMALE', power: 50, acc: 100, pp: 25 },
  rimuginio:    { name: 'RIMUGINIO',    type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'self', stat: 'atk', stages: 1 } },
  bolter:       { name: 'BOLTER',       type: 'ACCIAIO', power: 55, acc: 100, pp: 20 },
  pennellino:   { name: 'PENNELLINO',   type: 'NORMALE', power: 45, acc: 100, pp: 30 },
  armatura:     { name: 'ARMATURA',     type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'self', stat: 'def', stages: 1 } },
  raid:         { name: 'RAID',         type: 'NORMALE', power: 60, acc: 90,  pp: 15 },
  asciata:      { name: 'ASCIATA',      type: 'ACCIAIO', power: 50, acc: 100, pp: 25 },
  farming:      { name: 'FARMING',      type: 'ERBA',    power: 50, acc: 100, pp: 20, drain: 0.5 },
  gridoguerra:  { name: 'GRIDO GUERRA', type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'self', stat: 'atk', stages: 1 } },
  fusione:      { name: 'FUSIONE',      type: 'FUOCO',   power: 65, acc: 90,  pp: 15, recoil: 0.25 }, // il connettore che si scioglie
  raytracing:   { name: 'RAY TRACING',  type: 'ELETTRO', power: 55, acc: 100, pp: 20 },
  dlss:         { name: 'DLSS',         type: 'NORMALE', power: 0,  acc: 100, pp: 20, effect: { target: 'self', stat: 'atk', stages: 1 } },
  scalper:      { name: 'SCALPER',      type: 'NORMALE', power: 60, acc: 85,  pp: 15 }, // il prezzo fa male
  rgb:          { name: 'RGB',          type: 'ELETTRO', power: 55, acc: 100, pp: 20 },
  macro:        { name: 'MACRO',        type: 'NORMALE', power: 50, acc: 100, pp: 25 },
  clickclack:   { name: 'CLICK CLACK',  type: 'NORMALE', power: 0,  acc: 100, pp: 30, effect: { target: 'foe',  stat: 'def', stages: -1 } },
  ragequit:     { name: 'RAGE QUIT',    type: 'NORMALE', power: 65, acc: 85,  pp: 10, recoil: 0.25 },
};

// Strumenti dello zaino (heal: PS recuperati)
const PK_ITEMS = {
  pozione:      { name: 'POZIONE',      heal: 20 },
  superpozione: { name: 'SUPERPOZIONE', heal: 50 },
};

const PK_SPECIES = {
  // ── Squadra di FIAMMI ──
  // La bacchetta del direttore d'orchestra, col manico di sughero e le note che volano
  bacchetta: {
    name: 'BACCHETTA', types: ['VOLANTE'], base: { hp: 45, atk: 60, def: 45, spd: 70 },
    moves: ['aria', 'fortissimo', 'crescendo', 'pianissimo'],
    sprite: { w: 28, h: 28, pal: { a: '#d8a868', b: '#9a6a38', s: '#c0c0c8', n: '#5060c0' }, shapes: [
      ['p', [[11, 14], [23, 2], [25, 4], [13, 16]], 'w'],
      ['p', [[10, 13], [12, 11], [16, 15], [14, 17]], 's'],
      ['e', 9.5, 19.5, 6.5, 7.5, 'a', { rot: -0.785 }],
      ['r', 7, 17, 2, 2, 'k'], ['r', 11, 17, 2, 2, 'k'], ['px', 7, 17, 'w'], ['px', 11, 17, 'w'],
      ['l', 8, 21, 11, 21, 'k'], ['px', 7, 20, 'k'], ['px', 12, 20, 'k'],
      ['e', 20, 21, 1.6, 1.2, 'n', { shade: false }], ['l', 21, 21, 21, 15, 'n'], ['l', 21, 15, 23, 16, 'n'],
      ['e', 24.5, 12, 1.4, 1.1, 'n', { shade: false }], ['l', 25, 12, 25, 8, 'n'],
    ] },
  },
  // Gli sci da slalom VÖLKL RACETIGER SL: giallo fluo, logo nero in punta, SL rosso
  volkl: {
    name: 'VÖLKL SL', types: ['ACQUA'], base: { hp: 50, atk: 60, def: 45, spd: 65 },
    moves: ['nevefresca', 'slalom', 'lamina', 'spazzaneve'],
    sprite: { w: 28, h: 28, pal: { a: '#d8f020', b: '#a0b414', o: '#76862c', g: '#404048', r: '#e83020', c: '#eef4fc' }, shapes: [
      ['e', 14, 25.5, 12, 2.5, 'c', { shade: false }],
      ['r', 7, 4, 5, 22, 'a'], ['e', 9.5, 4, 2.5, 3, 'a'],
      ['r', 16, 4, 5, 22, 'a'], ['e', 18.5, 4, 2.5, 3, 'a'],
      ['r', 7, 21, 5, 5, 'o'], ['r', 16, 21, 5, 5, 'o'],
      ['l', 8, 2, 10, 4, 'k'], ['l', 10, 2, 8, 4, 'k'], ['l', 17, 2, 19, 4, 'k'], ['l', 19, 2, 17, 4, 'k'],
      ['r', 8, 6, 3, 3, 'w'], ['r', 17, 6, 3, 3, 'w'],
      ['r', 9, 7, 2, 2, 'k'], ['r', 18, 7, 2, 2, 'k'],
      ['l', 9, 10, 10, 10, 'k'], ['l', 18, 10, 19, 10, 'k'],
      ['r', 6, 12, 7, 3, 'g'], ['r', 15, 12, 7, 3, 'g'],
      ['r', 9, 16, 2, 1, 'k'], ['r', 9, 18, 2, 1, 'k'], ['r', 9, 20, 2, 1, 'k'], ['r', 9, 22, 2, 1, 'k'],
      ['r', 18, 16, 2, 1, 'k'], ['r', 18, 18, 2, 1, 'k'], ['r', 18, 20, 2, 1, 'k'], ['r', 18, 22, 2, 1, 'k'],
      ['r', 7, 18, 1, 2, 'r'], ['r', 16, 18, 1, 2, 'r'],
    ] },
  },
  // Una libreria piena di libri
  libraccio: {
    name: 'LIBRERIA', types: ['ERBA'], base: { hp: 65, atk: 50, def: 65, spd: 35 },
    moves: ['tagliocarta', 'mattone', 'rilegatura', 'spoiler'],
    sprite: { w: 28, h: 28, pal: { a: '#a06a3a', b: '#6a4220', f: '#c88a50', r: '#d83040', u: '#3a6ad0', v: '#3aa050', y: '#e8c030', p: '#9050c0', c: '#f0e8d0' }, shapes: [
      ['r', 4, 1, 20, 25, 'a'],
      ['r', 6, 8, 16, 16, 'b', { shade: false }],
      ['r', 10, 3, 2, 2, 'k'], ['r', 16, 3, 2, 2, 'k'], ['px', 10, 3, 'w'], ['px', 16, 3, 'w'],
      ['l', 12, 6, 15, 6, 'k'], ['px', 11, 5, 'k'], ['px', 16, 5, 'k'],
      ['r', 6, 9, 2, 4, 'r'], ['r', 8, 10, 2, 3, 'u'], ['r', 10, 9, 2, 4, 'y'], ['r', 12, 9, 1, 4, 'v'], ['r', 13, 10, 2, 3, 'p'], ['r', 15, 9, 2, 4, 'r'],
      ['p', [[17, 12], [19, 9], [20, 10], [18, 12]], 'u'],
      ['r', 6, 13, 16, 1, 'f'],
      ['r', 6, 14, 3, 4, 'v'], ['r', 9, 15, 2, 3, 'r'], ['r', 11, 14, 2, 4, 'u'], ['r', 13, 14, 2, 4, 'c'], ['r', 15, 15, 2, 3, 'y'], ['r', 17, 14, 3, 4, 'p'], ['r', 20, 14, 2, 4, 'r'],
      ['r', 6, 18, 16, 1, 'f'],
      ['r', 6, 19, 2, 5, 'u'], ['r', 8, 20, 2, 4, 'y'], ['r', 10, 19, 3, 5, 'r'], ['r', 13, 20, 2, 4, 'v'], ['r', 15, 19, 2, 5, 'p'],
      ['r', 17, 21, 5, 3, 'c'], ['l', 17, 22, 21, 22, 'r'],
      ['r', 4, 26, 3, 1, 'b'], ['r', 21, 26, 3, 1, 'b'],
    ] },
  },
  // Il ristorante stellato: la cloche d'argento con le tre stelle
  stellato: {
    name: 'STELLATO', types: ['FUOCO'], base: { hp: 55, atk: 65, def: 50, spd: 45 },
    moves: ['flambe', 'trestelle', 'impiatto', 'porzioncina'],
    sprite: { w: 28, h: 28, pal: { a: '#d0d4dc', b: '#8890a0', y: '#f0c020', c: '#e4e4ec' }, shapes: [
      ['p', [[3, 21], [4, 15], [7, 10.5], [11, 8.5], [14, 8], [17, 8.5], [21, 10.5], [24, 15], [25, 21]], 'a'],
      ['e', 14, 7, 2, 1.5, 'b'],
      ['r', 2, 20, 24, 2, 'b'],
      ['e', 14, 24, 13, 2.5, 'w'], ['e', 14, 24, 10, 1.4, 'c', { shade: false }],
      ['l', 6, 16, 8, 12, 'w'],
      ['r', 10, 13, 2, 2, 'k'], ['r', 16, 13, 2, 2, 'k'], ['px', 10, 13, 'w'], ['px', 16, 13, 'w'],
      ['l', 12, 17, 15, 17, 'k'], ['px', 11, 16, 'k'], ['px', 16, 16, 'k'],
      ['px', 6, 5, 'y'], ['px', 5, 5, 'y'], ['px', 7, 5, 'y'], ['px', 6, 4, 'y'], ['px', 6, 6, 'y'],
      ['px', 14, 2, 'y'], ['px', 13, 2, 'y'], ['px', 15, 2, 'y'], ['px', 14, 1, 'y'], ['px', 14, 3, 'y'],
      ['px', 22, 5, 'y'], ['px', 21, 5, 'y'], ['px', 23, 5, 'y'], ['px', 22, 4, 'y'], ['px', 22, 6, 'y'],
    ] },
  },
  // ── Vecchia squadra (non più usata) ──
  ranella: {
    name: 'RANELLA', types: ['ACQUA'], base: { hp: 55, atk: 50, def: 55, spd: 50 },
    moves: ['bollaraggio', 'azione', 'ruggito', 'rafforzatore'],
    sprite: { w: 28, h: 28, pal: { a: '#78c850', b: '#3a7a34' }, shapes: [
      ['e', 7, 23.5, 5, 3, 'a'], ['e', 21, 23.5, 5, 3, 'a'],
      ['e', 14, 17, 11.5, 7.5, 'a'],
      ['e', 14, 20.5, 6.5, 3.8, 'w'],
      ['e', 8, 9, 5, 4.5, 'a'], ['e', 20, 9, 5, 4.5, 'a'],
      ['e', 8, 9, 3, 3, 'w', { ol: true }], ['e', 20, 9, 3, 3, 'w', { ol: true }],
      ['r', 8, 8, 2, 2, 'k'], ['r', 18, 8, 2, 2, 'k'],
      ['l', 6, 14, 8, 16, 'k'], ['l', 9, 16, 18, 16, 'k'], ['l', 19, 16, 21, 14, 'k'],
      ['px', 5, 15, 'b'], ['px', 22, 15, 'b'],
    ] },
  },
  fiammino: {
    name: 'FIAMMINO', types: ['FUOCO'], base: { hp: 45, atk: 60, def: 45, spd: 65 },
    moves: ['ruotafuoco', 'graffio', 'fulmisguardo', 'braciere'],
    sprite: { w: 28, h: 28, pal: { a: '#f8a838', b: '#d83818' }, shapes: [
      ['p', [[14, 1.5], [16.5, 6], [19.5, 4.5], [19, 11], [9, 11], [8.5, 4.5], [11.5, 6]], 'b'],
      ['p', [[14, 5], [16.2, 9.5], [14, 11], [11.8, 9.5]], 'a', { shade: false }],
      ['e', 4.5, 18, 2.5, 3, 'a'], ['e', 23.5, 18, 2.5, 3, 'a'],
      ['e', 9.5, 25, 3, 1.6, 'b'], ['e', 18.5, 25, 3, 1.6, 'b'],
      ['e', 14, 17.5, 9, 8, 'a'],
      ['e', 14, 21.8, 5, 3.4, 'w'],
      ['e', 10.5, 15, 1.6, 2.4, 'k'], ['e', 17.5, 15, 1.6, 2.4, 'k'],
      ['px', 10, 14, 'w'], ['px', 17, 14, 'w'],
      ['l', 12, 18, 16, 18, 'k'], ['px', 11, 17, 'k'], ['px', 17, 17, 'k'],
    ] },
  },
  ciuffetto: {
    name: 'CIUFFETTO', types: ['ERBA'], base: { hp: 60, atk: 50, def: 60, spd: 40 },
    moves: ['foglielama', 'assorbimento', 'crescita', 'azione'],
    sprite: { w: 28, h: 28, pal: { a: '#a0d858', b: '#4a7c22' }, shapes: [
      ['r', 13, 7, 2, 4, 'b'],
      ['e', 9, 6.5, 2.8, 5.5, 'b', { rot: -0.7 }], ['e', 19, 6.5, 2.8, 5.5, 'b', { rot: 0.7 }],
      ['e', 9, 25.2, 3, 1.6, 'b'], ['e', 19, 25.2, 3, 1.6, 'b'],
      ['e', 14, 17.5, 10.5, 8.2, 'a'],
      ['e', 10, 16, 2.4, 2.8, 'w', { ol: true }], ['e', 18, 16, 2.4, 2.8, 'w', { ol: true }],
      ['r', 10, 16, 1, 2, 'k'], ['r', 17, 16, 1, 2, 'k'],
      ['l', 12, 21, 15, 21, 'k'], ['px', 11, 20, 'k'], ['px', 16, 20, 'k'],
    ] },
  },

  // ── Palestra Scintilla ──
  spinotto: {
    name: 'SPINOTTO', types: ['ELETTRO'], base: { hp: 40, atk: 55, def: 40, spd: 80 },
    moves: ['tuonoshock', 'azione', 'ruggito'],
    sprite: { w: 28, h: 28, pal: { a: '#8cd4f4', b: '#3a7ab8' }, shapes: [
      ['l', 21, 21, 24, 21, 'k'], ['l', 24, 21, 25, 18, 'k'], ['l', 25, 18, 25, 14, 'k'],
      ['r', 23, 11, 5, 4, 'w', { ol: true }], ['r', 24, 8, 1, 3, 'k'], ['r', 26, 8, 1, 3, 'k'],
      ['e', 6.5, 7, 4, 4, 'a'], ['e', 21.5, 7, 4, 4, 'a'],
      ['e', 6.5, 7, 2, 2, 'b', { shade: false }], ['e', 21.5, 7, 2, 2, 'b', { shade: false }],
      ['e', 10, 24.5, 2.8, 1.6, 'b'], ['e', 18, 24.5, 2.8, 1.6, 'b'],
      ['e', 14, 16, 9, 8.5, 'a'],
      ['e', 14, 19.5, 5, 3.5, 'w'],
      ['r', 11, 5, 2, 4, 'w', { ol: true }], ['r', 15, 5, 2, 4, 'w', { ol: true }],
      ['e', 10.5, 14, 1.5, 2.2, 'k'], ['e', 17.5, 14, 1.5, 2.2, 'k'],
      ['px', 10, 13, 'w'], ['px', 17, 13, 'w'],
      ['px', 13, 18, 'k'], ['px', 14, 18, 'k'],
    ] },

  },
  nuvolotto: {
    name: 'NUVOLOTTO', types: ['ELETTRO', 'VOLANTE'], base: { hp: 50, atk: 50, def: 50, spd: 60 },
    moves: ['tuonoshock', 'raffica', 'fulmisguardo'],
    sprite: { w: 28, h: 28, pal: { a: '#e4ecf8', b: '#8890c0' }, shapes: [
      ['p', [[13.5, 16], [18, 16], [16, 20], [19, 20], [12, 26.5], [14, 21.5], [10.5, 21.5]], 'w', { ol: true }],
      ['e', 3.8, 10.5, 1.8, 3.2, 'w', { rot: 0.5, ol: true }], ['e', 24.2, 10.5, 1.8, 3.2, 'w', { rot: -0.5, ol: true }],
      ['e', 8, 13, 5.5, 5, 'a'], ['e', 20, 13, 5.5, 5, 'a'],
      ['e', 14, 9.5, 6.5, 6, 'a'], ['e', 14, 15, 10, 4.5, 'a'],
      ['e', 11, 12, 1.3, 2, 'k'], ['e', 17, 12, 1.3, 2, 'k'],
      ['l', 13, 15, 15, 15, 'k'],
    ] },
  },
  bulbolux: {
    name: 'BULBOLUX', types: ['ELETTRO'], base: { hp: 60, atk: 60, def: 55, spd: 55 },
    moves: ['scintilla', 'tuonopugno', 'rafforzatore', 'azione'],
    sprite: { w: 28, h: 28, pal: { a: '#f8f080', b: '#a8a090' }, shapes: [
      ['e', 14, 11, 9, 8.5, 'a', { shade: false }],
      ['e', 10.5, 7, 2, 1.5, 'w'],
      ['r', 9, 18, 10, 2, 'a', { shade: false }],
      ['r', 9, 20, 10, 6, 'b', { shade: false }],
      ['l', 9, 22, 18, 22, 'k'], ['l', 9, 24, 18, 24, 'k'],
      ['r', 12, 26, 4, 1, 'k'],
      ['l', 11, 7, 12, 4, 'b'], ['l', 12, 4, 14, 7, 'b'], ['l', 14, 7, 16, 4, 'b'], ['l', 16, 4, 17, 7, 'b'],
      ['e', 10.5, 11.5, 1.3, 2, 'k'], ['e', 17.5, 11.5, 1.3, 2, 'k'],
      ['l', 12, 15, 16, 15, 'k'], ['px', 11, 14, 'k'], ['px', 17, 14, 'k'],
      ['px', 2, 5, 'b'], ['px', 3, 6, 'b'], ['px', 25, 5, 'b'], ['px', 24, 6, 'b'], ['px', 2, 14, 'b'], ['px', 25, 14, 'b'],
    ] },
  },

  // ── Le creature di JERRY ──
  // Trave d'acciaio col caschetto: costruisce ponti, non amicizie
  cimolai: {
    name: 'CIMOLAI', types: ['ACCIAIO'], base: { hp: 55, atk: 55, def: 75, spd: 25 },
    moves: ['travata', 'saldatura', 'imbullona'],
    sprite: { w: 28, h: 28, pal: { a: '#a8b4c0', b: '#5c6874', y: '#f8c820', z: '#c08a10' }, shapes: [
      ['l', 9, 18, 4, 15, 'k'], ['l', 18, 18, 23, 15, 'k'],
      ['r', 9, 13, 10, 10, 'a'],
      ['r', 4, 11, 20, 3, 'a'], ['r', 4, 22, 20, 4, 'a'],
      ['px', 6, 12, 'b'], ['px', 21, 12, 'b'], ['px', 6, 23, 'b'], ['px', 21, 23, 'b'], ['px', 6, 24, 'b'], ['px', 21, 24, 'b'],
      ['e', 14, 6.8, 6.5, 4, 'y'], ['r', 6, 9, 16, 2, 'y', { ol: true }], ['l', 14, 3, 14, 8, 'z'],
      ['l', 10, 15, 12, 16, 'k'], ['l', 17, 15, 15, 16, 'k'],
      ['r', 11, 17, 2, 2, 'k'], ['r', 15, 17, 2, 2, 'k'],
      ['l', 12, 21, 15, 21, 'k'],
    ] },
  },
  // Bicchiere di mojito con menta, lime e cannuccia (un po' alticcio)
  mojito: {
    name: 'MOJITO', types: ['ACQUA', 'ERBA'], base: { hp: 50, atk: 50, def: 45, spd: 55 },
    moves: ['spruzzolime', 'pestamenta', 'happyhour'],
    sprite: { w: 28, h: 28, pal: { a: '#c4ecac', b: '#78b85a', g: '#e4f6f0', m: '#2c9a3c', r: '#e83860', y: '#a8d830', c: '#eef8b0', p: '#f490a8' }, shapes: [
      ['l', 17, 12, 21, 1, 'r'], ['l', 18, 12, 22, 1, 'r'],
      ['p', [[6, 8], [22, 8], [20, 26], [8, 26]], 'g'],
      ['p', [[7, 11], [21, 11], [19.5, 25], [8.5, 25]], 'a'],
      ['r', 9, 12, 3, 2, 'g'], ['r', 16, 12, 3, 2, 'g'], ['px', 9, 12, 'w'], ['px', 16, 12, 'w'],
      ['e', 22, 8.5, 3.5, 3.5, 'y'], ['e', 22, 8.5, 2.2, 2.2, 'c'],
      ['e', 10, 8, 3.2, 1.6, 'm', { rot: -0.5 }], ['e', 14.5, 7, 3.2, 1.6, 'm', { rot: 0.4 }],
      ['l', 10, 17, 12, 19, 'k'], ['l', 12, 17, 10, 19, 'k'],
      ['r', 15, 17, 2, 3, 'k'], ['px', 15, 17, 'w'],
      ['l', 12, 22, 16, 22, 'k'], ['px', 11, 21, 'k'], ['px', 17, 21, 'k'],
      ['px', 10, 21, 'p'], ['px', 18, 21, 'p'],
    ] },
  },
  // Il modulo dell'INPS, sempre in attesa e un po' triste
  naspi: {
    name: 'NASPI', types: ['NORMALE'], base: { hp: 75, atk: 40, def: 50, spd: 30 },
    moves: ['assegno', 'attesainps', 'divanata', 'clickday'],
    sprite: { w: 28, h: 28, pal: { a: '#f4f4ea', b: '#b8b8a6', i: '#2a62b8', g: '#9a9a9a', c: '#8cd0f8', y: '#f0c838' }, shapes: [
      ['l', 7, 16, 4, 18, 'k'],
      ['e', 3.5, 20, 2.2, 2.2, 'y', { ol: true }],
      ['p', [[7, 3], [18, 3], [22, 7], [22, 25], [7, 25]], 'a'],
      ['p', [[18, 3], [18, 7], [22, 7]], 'b', { ol: true }],
      ['l', 9, 5, 15, 5, 'i'], ['l', 9, 7, 14, 7, 'g'],
      ['l', 10, 11, 12, 10, 'k'], ['l', 16, 10, 18, 11, 'k'],
      ['e', 11, 13, 1.2, 1.8, 'k'], ['e', 17, 13, 1.2, 1.8, 'k'],
      ['e', 10, 16.5, 0.9, 1.4, 'c'],
      ['l', 12, 17, 16, 17, 'k'], ['px', 11, 18, 'k'], ['px', 17, 18, 'k'],
      ['l', 9, 21, 14, 21, 'g'], ['l', 9, 23, 13, 23, 'g'],
      ['e', 18.5, 21.5, 2.8, 2.8, 'i'], ['e', 18.5, 21.5, 1.5, 1.5, 'a', { shade: false }],
    ] },
  },
  // Il retro di una carta di Magic, coi cinque colori del mana
  cartamagic: {
    name: 'CARTA MAGIC', types: ['NORMALE'], base: { hp: 45, atk: 62, def: 40, spd: 70 },
    moves: ['fulmine', 'bustina', 'tappaterre', 'contromagia'],
    sprite: { w: 28, h: 28, pal: { a: '#9a6434', b: '#5e3818', o: '#d88a30', u: '#2e4a9c', q: '#f6eec4', l: '#3a8ad8', r: '#d83020', v: '#30a040' }, shapes: [
      ['l', 6, 15, 2, 13, 'k'], ['l', 21, 15, 25, 13, 'k'],
      ['r', 6, 2, 16, 24, 'a'],
      ['e', 14, 14, 6.2, 9.5, 'o', { shade: false }],
      ['e', 14, 14, 5, 8.3, 'u', { shade: false }],
      ['e', 11.5, 11.5, 1.8, 2.2, 'w'], ['e', 16.5, 11.5, 1.8, 2.2, 'w'],
      ['r', 12, 11, 1, 2, 'k'], ['r', 16, 11, 1, 2, 'k'],
      ['l', 11, 16, 17, 16, 'w'], ['px', 10, 15, 'w'], ['px', 18, 15, 'w'],
      ['px', 10, 20, 'q'], ['px', 12, 20, 'l'], ['px', 14, 20, 'k'], ['px', 16, 20, 'r'], ['px', 18, 20, 'v'],
    ] },
  },

  // ── Creature selvatiche della grotta (segnaposto) ──
  squitto: {
    name: 'SQUITTO', types: ['VOLANTE'], base: { hp: 40, atk: 45, def: 35, spd: 60 },
    moves: ['raffica', 'graffio', 'ruggito'],
    sprite: { w: 28, h: 28, pal: { a: '#8870b8', b: '#584088', p: '#f090b0' }, shapes: [
      ['p', [[13, 13], [2, 6], [3, 11], [1, 14], [4, 16], [3, 20], [11, 18]], 'b', { shade: false }],
      ['p', [[15, 13], [26, 6], [25, 11], [27, 14], [24, 16], [25, 20], [17, 18]], 'b', { shade: false }],
      ['e', 14, 15, 5.5, 6, 'a'],
      ['p', [[10, 11], [9, 5], [13, 9]], 'a'], ['p', [[18, 11], [19, 5], [15, 9]], 'a'],
      ['e', 11.5, 14, 1.3, 1.6, 'k'], ['e', 16.5, 14, 1.3, 1.6, 'k'], ['px', 11, 13, 'w'], ['px', 16, 13, 'w'],
      ['px', 12, 18, 'w'], ['px', 15, 18, 'w'], ['l', 12, 17, 15, 17, 'k'],
      ['l', 12, 21, 12, 23, 'k'], ['l', 16, 21, 16, 23, 'k'],
    ] },
  },
  grottino: {
    name: 'GROTTINO', types: ['ACCIAIO'], base: { hp: 50, atk: 55, def: 70, spd: 20 },
    moves: ['azione', 'rafforzatore', 'travata'],
    sprite: { w: 28, h: 28, pal: { a: '#a8a090', b: '#6c6458', g: '#8a8274' }, shapes: [
      ['e', 4, 17, 3, 2.5, 'a'], ['e', 24, 17, 3, 2.5, 'a'],
      ['p', [[6, 24], [5, 15], [8, 9], [14, 6], [20, 8], [23, 14], [22, 24]], 'a'],
      ['l', 9, 11, 11, 10, 'g'], ['l', 17, 20, 19, 19, 'g'], ['px', 8, 20, 'g'], ['px', 18, 10, 'g'],
      ['l', 9, 14, 12, 15, 'k'], ['l', 19, 14, 16, 15, 'k'],
      ['r', 10, 16, 2, 2, 'k'], ['r', 16, 16, 2, 2, 'k'],
      ['l', 12, 20, 16, 20, 'k'],
    ] },
  },

  // ── Le creature del MERLO ──
  // Boccale di birra con la schiuma, già allegro
  birra: {
    name: 'BIRRA', types: ['ACQUA'], base: { hp: 60, atk: 55, def: 45, spd: 40 },
    moves: ['schiumata', 'rutto', 'brindisi'],
    sprite: { w: 28, h: 28, pal: { a: '#f0b030', b: '#c07818', g: '#e8e4d0', c: '#f8e078', p: '#f08870' }, shapes: [
      ['r', 17, 11, 8, 11, 'g', { ol: true }], ['r', 19, 13, 4, 7, 'w', { ol: true }],
      ['r', 5, 9, 14, 16, 'a'],
      ['r', 5, 24, 14, 2, 'g', { ol: true }],
      ['px', 7, 21, 'c'], ['px', 16, 18, 'c'], ['px', 15, 22, 'c'],
      ['e', 7.5, 8.5, 3.5, 3, 'w'], ['e', 12, 7, 4, 3.5, 'w'], ['e', 16.5, 8.5, 3, 3, 'w'], ['e', 5.5, 11, 1.2, 2, 'w'],
      ['l', 7, 15, 8, 14, 'k'], ['l', 8, 14, 9, 15, 'k'], ['l', 14, 15, 15, 14, 'k'], ['l', 15, 14, 16, 15, 'k'],
      ['px', 6, 17, 'p'], ['px', 17, 17, 'p'],
      ['e', 11.5, 19, 1.6, 1.4, 'k'],
    ] },
  },
  // Un merlo, quello vero: nero col becco arancione
  merlo: {
    name: 'MERLO', types: ['VOLANTE'], base: { hp: 45, atk: 55, def: 40, spd: 75 },
    moves: ['beccata', 'fischietto', 'giornimerla'],
    sprite: { w: 28, h: 28, pal: { a: '#4c4c5c', b: '#26262e', o: '#f8a020' }, shapes: [
      ['l', 12, 23, 12, 26, 'o'], ['l', 16, 23, 16, 26, 'o'], ['l', 11, 26, 13, 26, 'o'], ['l', 15, 26, 17, 26, 'o'],
      ['p', [[19, 15], [26, 11], [26.5, 15], [21, 20]], 'a'],
      ['e', 15, 17, 8, 6.5, 'a'],
      ['e', 17, 16, 5.5, 3.5, 'b', { rot: 0.3, shade: false }],
      ['e', 10.5, 10, 5.5, 5, 'a'],
      ['p', [[5.5, 8.5], [1, 10.5], [5.5, 12]], 'o'],
      ['e', 9, 9, 1.8, 1.8, 'o', { shade: false }], ['r', 8, 8, 2, 2, 'k'], ['px', 8, 8, 'w'],
    ] },
  },
  // Pannello fotovoltaico sul suo cavalletto, abbronzato
  pannello: {
    name: 'PANNELLO', types: ['ELETTRO'], base: { hp: 55, atk: 50, def: 60, spd: 35 },
    moves: ['solarraggio', 'tuonoshock', 'superbonus'],
    sprite: { w: 28, h: 28, pal: { a: '#3a5cc0', b: '#1e3274', g: '#9cb8f0', y: '#f8d830' }, shapes: [
      ['l', 8, 18, 7, 26, 'k'], ['l', 20, 18, 21, 26, 'k'], ['l', 5, 26, 23, 26, 'k'],
      ['p', [[4, 6], [22, 6], [25, 19], [2, 19]], 'a', { ol: true }],
      ['l', 4, 10, 23, 10, 'g'], ['l', 3, 14, 24, 14, 'g'],
      ['l', 10, 6, 9, 19, 'g'], ['l', 16, 6, 17, 19, 'g'],
      ['px', 6, 7, 'w'], ['px', 5, 8, 'w'],
      ['r', 11, 11, 2, 2, 'w'], ['r', 18, 11, 2, 2, 'w'], ['px', 12, 12, 'k'], ['px', 19, 12, 'k'],
      ['l', 12, 16, 17, 16, 'w'], ['px', 11, 15, 'w'], ['px', 18, 15, 'w'],
      ['e', 24, 3.5, 2.5, 2.5, 'y', { shade: false }], ['px', 20, 3, 'y'], ['px', 24, 0, 'y'], ['px', 27, 6, 'y'],
    ] },
  },
  // BYD Dolphin giallo fluorescente, elettrica e silenziosa
  dolphin: {
    name: 'BYD DOLPHIN', types: ['ELETTRO'], base: { hp: 55, atk: 60, def: 50, spd: 70 },
    moves: ['accelerata', 'colonnina', 'clacson'],
    sprite: { w: 28, h: 28, pal: { a: '#dcf020', b: '#94a610', u: '#3a4a5c', g: '#a0a0a8' }, shapes: [
      ['p', [[1.5, 21], [2, 16], [8, 14.5], [11.5, 9.5], [20, 9.5], [24.5, 14], [26.5, 16], [26.5, 21]], 'a'],
      ['p', [[9, 14.5], [12.5, 10.8], [16, 10.8], [16, 14.5]], 'u'],
      ['p', [[17, 10.8], [19.5, 10.8], [23, 14.5], [17, 14.5]], 'u'],
      ['e', 13.5, 12.8, 1.5, 1.6, 'w'], ['e', 19.5, 12.8, 1.5, 1.6, 'w'], ['px', 14, 13, 'k'], ['px', 20, 13, 'k'],
      ['r', 24, 16, 2, 1, 'w'], ['l', 22, 19, 26, 19, 'k'],
      ['p', [[11, 16], [13, 16], [12, 17.5], [13.5, 17.5], [10.5, 20], [11.3, 18.3], [10, 18.3]], 'w', { shade: false }],
      ['e', 7.5, 21, 3, 3, 'k'], ['e', 21, 21, 3, 3, 'k'],
      ['e', 7.5, 21, 1.4, 1.4, 'g'], ['e', 21, 21, 1.4, 1.4, 'g'],
    ] },
  },

  // ── I vini del DOTT. MARCHI ──
  // Il re dei vini, con la corona
  barolo: {
    name: 'BAROLO', types: ['FUOCO'], base: { hp: 65, atk: 70, def: 60, spd: 45 },
    moves: ['gradazione', 'nebbiolo', 'redeivini'],
    sprite: { w: 28, h: 28, pal: { a: '#8a2a2e', b: '#561618', c: '#efe2c0', y: '#f0c030' }, shapes: [
      ['p', [[12, 8], [16, 8], [16, 10], [20, 12], [20, 26], [8, 26], [8, 12], [12, 10]], 'a'],
      ['r', 12, 5, 4, 4, 'b'],
      ['p', [[10, 5.5], [10, 1], [12, 3], [14, 0.5], [16, 3], [18, 1], [18, 5.5]], 'y', { ol: true }],
      ['r', 9, 14, 10, 10, 'c', { ol: true }],
      ['l', 10, 16, 12, 17, 'k'], ['l', 17, 16, 15, 17, 'k'],
      ['r', 11, 18, 2, 2, 'k'], ['r', 15, 18, 2, 2, 'k'],
      ['l', 11, 21, 16, 21, 'k'], ['px', 10, 20, 'k'], ['px', 17, 20, 'k'],
      ['l', 10, 23, 17, 23, 'b'],
    ] },
  },
  // Pomerol santo: aureola e chiavi di San Pietro
  petrus: {
    name: 'PETRUS', types: ['NORMALE'], base: { hp: 75, atk: 60, def: 65, spd: 40 },
    moves: ['merlot', 'chiavicielo', 'barrique'],
    sprite: { w: 28, h: 28, pal: { a: '#4a3a5a', b: '#2a2036', r: '#8a1020', c: '#f8f4ec', y: '#f0d040' }, shapes: [
      ['e', 14, 2.5, 5.5, 2, 'y', { shade: false }], ['e', 14, 2.5, 3.2, 0.9, 'w'],
      ['p', [[12, 8], [16, 8], [16, 10], [20, 12], [20, 26], [8, 26], [8, 12], [12, 10]], 'a'],
      ['r', 12, 5, 4, 4, 'r'],
      ['r', 9, 14, 10, 8, 'c', { ol: true }],
      ['r', 11, 16, 2, 2, 'k'], ['r', 15, 16, 2, 2, 'k'], ['px', 11, 16, 'w'], ['px', 15, 16, 'w'],
      ['l', 12, 20, 15, 20, 'k'], ['px', 11, 19, 'k'], ['px', 16, 19, 'k'],
      ['l', 10, 24, 14, 24, 'y'], ['r', 15, 23, 3, 3, 'y'], ['px', 10, 25, 'y'], ['px', 12, 25, 'y'],
    ] },
  },
  // Champagne con la stagnola d'oro e il tappo che salta
  krug: {
    name: 'KRUG', types: ['ACQUA'], base: { hp: 55, atk: 65, def: 50, spd: 75 },
    moves: ['tappo', 'bollicine', 'brut'],
    sprite: { w: 28, h: 28, pal: { a: '#2e5a3a', b: '#173222', y: '#e8c040', z: '#b08a20', c: '#f4ecd4', p: '#a8d8f0' }, shapes: [
      ['p', [[12, 9], [16, 9], [19.5, 15], [20, 26], [8, 26], [8.5, 15]], 'a'],
      ['r', 12, 5, 4, 7, 'y'], ['l', 12, 10, 15, 10, 'z'],
      ['e', 14, 1.8, 2, 1.6, 'z'],
      ['r', 8, 3, 2, 2, 'p'], ['r', 19, 2, 2, 2, 'p'], ['px', 21, 7, 'p'], ['px', 7, 8, 'p'], ['px', 9, 6, 'p'],
      ['e', 14, 20, 5.2, 4, 'c', { ol: true }],
      ['r', 11, 18, 2, 2, 'k'], ['r', 15, 18, 2, 2, 'k'], ['px', 11, 18, 'w'], ['px', 15, 18, 'w'],
      ['e', 14, 22, 1.3, 1, 'k'],
    ] },
  },
  // Il borgognone da collezione, col monocolo
  romanee: {
    name: 'ROMANÉE', types: ['ERBA'], base: { hp: 60, atk: 65, def: 55, spd: 55 },
    moves: ['terroir', 'scontrino', 'decantazione'],
    sprite: { w: 28, h: 28, pal: { a: '#4e7a3a', b: '#2c4a20', r: '#a01830', c: '#f2ead0', y: '#e0b030' }, shapes: [
      ['p', [[12, 6], [16, 6], [16, 8], [20, 14], [20, 26], [8, 26], [8, 14], [12, 8]], 'a'],
      ['r', 12, 1, 4, 6, 'r'],
      ['r', 9, 15, 10, 9, 'c', { ol: true }],
      ['l', 10, 17, 12, 17, 'k'], ['r', 11, 18, 2, 1, 'k'],
      ['e', 15.5, 18, 2.3, 2.3, 'y', { shade: false }], ['e', 15.5, 18, 1.3, 1.3, 'c', { shade: false }], ['r', 15, 18, 1, 1, 'k'],
      ['l', 17, 20, 19, 25, 'y'],
      ['l', 11, 22, 14, 22, 'k'],
    ] },
  },

  // ── Le creature di FRA ──
  // Macchina da cucire con rocchetto di filo rosso
  sartina: {
    name: 'SARTINA', types: ['ACCIAIO'], base: { hp: 45, atk: 55, def: 60, spd: 55 },
    moves: ['trapunto', 'zigzag', 'orlo'],
    sprite: { w: 28, h: 28, pal: { a: '#9cd8c8', b: '#5a9a8a', r: '#d83040', f: '#c89a60', p: '#f490a8' }, shapes: [
      ['r', 2, 21, 24, 5, 'a'],
      ['r', 17, 8, 7, 14, 'a'],
      ['r', 4, 6, 20, 8, 'a'],
      ['r', 4, 6, 6, 11, 'a'],
      ['r', 3, 20, 10, 1, 'p'],
      ['l', 7, 17, 7, 19, 'k'], ['r', 5, 19, 4, 1, 'k'],
      ['e', 24.5, 10, 2.3, 3.5, 'b', { ol: true }], ['px', 24, 10, 'k'],
      ['r', 13, 2, 4, 4, 'r'], ['l', 12, 2, 17, 2, 'f'], ['l', 12, 5, 17, 5, 'f'],
      ['l', 12, 4, 8, 7, 'r'], ['l', 8, 7, 7, 16, 'r'],
      ['r', 12, 8, 2, 2, 'k'], ['r', 18, 8, 2, 2, 'k'], ['px', 12, 8, 'w'], ['px', 18, 8, 'w'],
      ['l', 14, 11, 17, 11, 'k'], ['px', 13, 10, 'k'], ['px', 18, 10, 'k'],
      ['l', 4, 23, 24, 23, 'b'],
    ] },
  },
  // Il lettino del fisioterapista, con asciugamano e kinesio tape
  lettino: {
    name: 'LETTINO', types: ['NORMALE'], base: { hp: 70, atk: 45, def: 60, spd: 30 },
    moves: ['massaggio', 'tecar', 'scrocchio', 'kinesio'],
    sprite: { w: 28, h: 28, pal: { a: '#5a8ad0', b: '#2e5a9c', s: '#b0b4bc', o: '#f06090' }, shapes: [
      ['r', 5, 16, 2, 10, 's'], ['r', 21, 16, 2, 10, 's'], ['l', 6, 22, 22, 22, 's'],
      ['r', 4, 25, 4, 1, 'k'], ['r', 20, 25, 4, 1, 'k'],
      ['r', 2, 10, 24, 7, 'a'],
      ['e', 5.5, 10.5, 2, 0.9, 'b', { shade: false }],
      ['r', 17, 7, 8, 3, 'w', { ol: true }], ['l', 18, 8, 24, 8, 's'],
      ['l', 3, 15, 7, 11, 'o'], ['l', 4, 16, 8, 12, 'o'],
      ['r', 10, 12, 2, 2, 'k'], ['r', 16, 12, 2, 2, 'k'], ['px', 10, 12, 'w'], ['px', 16, 12, 'w'],
      ['l', 12, 15, 15, 15, 'k'], ['px', 11, 14, 'k'], ['px', 16, 14, 'k'],
    ] },
  },
  // Il SUV di FRA, visto di fronte
  tiguan: {
    name: 'TIGUAN', types: ['ACCIAIO'], base: { hp: 60, atk: 60, def: 65, spd: 50 },
    moves: ['quattromotion', 'dieselgate', 'fendinebbia', 'clacson'],
    sprite: { w: 28, h: 28, pal: { a: '#b8c0c8', b: '#7c8690', g: '#3a4048', y: '#f8f0b0' }, shapes: [
      ['r', 3, 21, 5, 5, 'k'], ['r', 20, 21, 5, 5, 'k'],
      ['p', [[6, 5], [22, 5], [25, 13], [3, 13]], 'a'],
      ['r', 2, 13, 24, 9, 'a'],
      ['r', 0, 11, 3, 2, 'a', { ol: true }], ['r', 25, 11, 3, 2, 'a', { ol: true }],
      ['p', [[7.5, 6.5], [20.5, 6.5], [23, 12], [5, 12]], 'g', { shade: false }],
      ['e', 11, 9.5, 1.8, 2, 'w', { shade: false }], ['e', 17, 9.5, 1.8, 2, 'w', { shade: false }],
      ['r', 11, 9, 1, 2, 'k'], ['r', 17, 9, 1, 2, 'k'],
      ['r', 3, 14, 6, 2, 'y', { shade: false }], ['r', 19, 14, 6, 2, 'y', { shade: false }],
      ['r', 10, 14, 8, 3, 'g'], ['e', 14, 15.5, 1.6, 1.6, 'w', { shade: false }], ['px', 14, 15, 'g'],
      ['l', 10, 19, 18, 19, 'k'], ['px', 9, 18, 'k'], ['px', 19, 18, 'k'],
      ['r', 11, 20, 6, 2, 'w', { ol: true }],
    ] },
  },

  // ── Tappa 5 ──
  // Il diavoletto rossonero della curva, col forcone
  diavoletto: {
    name: 'DIAVOLETTO', types: ['FUOCO'], base: { hp: 50, atk: 65, def: 45, spd: 70 },
    moves: ['forcone', 'sfotto', 'curvasud'],
    sprite: { w: 28, h: 28, pal: { a: '#d82028', b: '#901018', y: '#f8d040' }, shapes: [
      ['l', 19, 23, 23, 21, 'b'], ['l', 23, 21, 25, 16, 'b'], ['p', [[23, 15], [27, 15], [25, 11]], 'b'],
      ['l', 4, 7, 4, 26, 'y'], ['l', 2, 4, 2, 8, 'y'], ['l', 6, 4, 6, 8, 'y'], ['l', 2, 8, 6, 8, 'y'], ['l', 4, 3, 4, 7, 'y'],
      ['e', 14, 20, 6.5, 6, 'a'],
      ['r', 11, 15, 2, 10, 'k', { shade: false }], ['r', 16, 15, 2, 10, 'k', { shade: false }],
      ['r', 9, 25, 4, 2, 'b'], ['r', 15, 25, 4, 2, 'b'],
      ['l', 8, 18, 5, 15, 'a'],
      ['e', 14, 10, 7, 6.5, 'a'],
      ['p', [[8, 6], [7, 0], [11, 4]], 'y'], ['p', [[20, 6], [21, 0], [17, 4]], 'y'],
      ['r', 10, 8, 3, 2, 'w'], ['r', 16, 8, 3, 2, 'w'], ['px', 11, 9, 'k'], ['px', 17, 9, 'k'],
      ['l', 9, 7, 12, 8, 'k'], ['l', 19, 7, 16, 8, 'k'],
      ['l', 10, 13, 18, 13, 'k'], ['px', 9, 12, 'k'], ['px', 19, 12, 'k'], ['px', 11, 14, 'w'], ['px', 17, 14, 'w'],
    ] },
  },
  // Il fumogeno da stadio, con la sua nube rossa
  fumogeno: {
    name: 'FUMOGENO', types: ['VOLANTE'], base: { hp: 45, atk: 60, def: 50, spd: 70 },
    moves: ['nuberossa', 'bengala', 'cortina'],
    sprite: { w: 28, h: 28, pal: { a: '#e83838', b: '#a81c1c', c: '#f89090', g: '#505058', y: '#f0d040' }, shapes: [
      ['e', 14, 10, 10, 7, 'a'], ['e', 6, 13, 5, 4, 'a'], ['e', 22, 13, 5, 4, 'a'], ['e', 14, 4, 6, 4, 'a'],
      ['e', 10, 6, 3, 2, 'c', { shade: false }], ['e', 20, 9, 2, 1.5, 'c', { shade: false }],
      ['r', 10, 17, 8, 10, 'g'], ['r', 10, 20, 8, 2, 'y'], ['r', 11, 16, 6, 2, 'k'],
      ['r', 10, 9, 3, 3, 'w'], ['r', 16, 9, 3, 3, 'w'], ['r', 11, 10, 2, 2, 'k'], ['r', 16, 10, 2, 2, 'k'],
      ['l', 11, 14, 17, 13, 'k'],
    ] },
  },
  // La sciarpa rossonera, che ti si avvolge addosso
  sciarpata: {
    name: 'SCIARPATA', types: ['NORMALE'], base: { hp: 65, atk: 55, def: 60, spd: 45 },
    moves: ['abbraccio', 'sventolio', 'tifo'],
    sprite: { w: 28, h: 28, pal: { a: '#d01c24', b: '#901018', y: '#f0f0f0' }, shapes: [
      ['p', [[3, 23], [3, 17], [16, 13], [16, 10], [6, 8], [7, 2], [23, 4], [24, 14], [10, 19], [10, 23]], 'a'],
      ['l', 3, 20, 10, 20, 'k'], ['l', 6, 16, 12, 15, 'k'], ['l', 13, 14, 18, 12, 'k'], ['l', 17, 11, 22, 11, 'k'], ['l', 9, 7, 14, 9, 'k'],
      ['r', 13, 4, 3, 3, 'w'], ['r', 18, 4, 3, 3, 'w'], ['r', 14, 5, 2, 2, 'k'], ['r', 18, 5, 2, 2, 'k'],
      ['l', 14, 9, 19, 9, 'k'],
      ['l', 3, 24, 3, 27, 'y'], ['l', 5, 24, 5, 27, 'y'], ['l', 7, 24, 7, 27, 'y'], ['l', 9, 24, 9, 27, 'y'],
    ] },
  },
  // Il canottaggio della DOTT. GALVAN: un singolo con la rematrice
  rematore: {
    name: 'REMATRICE', types: ['ACQUA'], base: { hp: 60, atk: 60, def: 55, spd: 60 },
    moves: ['vogata', 'colpodiremo', 'ritmo'],
    sprite: { w: 28, h: 28, pal: { a: '#f4f4f4', b: '#b8c0c8', r: '#2a4ab0', s: '#f4c8a8', u: '#4890e8', y: '#e8c040', h: '#b07a40' }, shapes: [
      ['l', 1, 9, 27, 23, 'y'], ['l', 27, 9, 1, 23, 'y'],
      ['e', 2, 9, 2.2, 1.4, 'r'], ['e', 26, 9, 2.2, 1.4, 'r'],
      ['r', 10, 11, 8, 8, 'r'],
      ['e', 14, 7, 4, 4, 's'], ['e', 14, 4.5, 4.5, 2.5, 'h'], ['l', 10, 6, 9, 11, 'h'], ['l', 18, 6, 19, 11, 'h'],
      ['px', 12, 8, 'k'], ['px', 16, 8, 'k'], ['l', 13, 10, 15, 10, 'k'],
      ['p', [[0, 19], [28, 19], [23, 24], [5, 24]], 'a'], ['l', 4, 21, 24, 21, 'r'],
      ['l', 1, 26, 7, 26, 'u'], ['l', 11, 27, 17, 27, 'u'], ['l', 21, 26, 27, 26, 'u'],
    ] },
  },
  // La macchia del test di Rorschach: tu cosa ci vedi?
  rorschach: {
    name: 'RORSCHACH', types: ['NORMALE'], base: { hp: 60, atk: 65, def: 55, spd: 50 },
    moves: ['macchia', 'sinapsi', 'transfert'],
    sprite: { w: 28, h: 28, pal: { a: '#24242c', c: '#f2eee2', b: '#c8c0b0' }, shapes: [
      ['r', 1, 2, 26, 24, 'c'], ['l', 2, 25, 26, 25, 'b'],
      ['e', 14, 14, 3.5, 9, 'a'], ['e', 9, 9, 4.5, 3, 'a'], ['e', 19, 9, 4.5, 3, 'a'],
      ['e', 8, 16, 4, 4, 'a'], ['e', 20, 16, 4, 4, 'a'], ['e', 4, 12, 2, 2, 'a'], ['e', 24, 12, 2, 2, 'a'],
      ['e', 10, 22, 2.5, 2, 'a'], ['e', 18, 22, 2.5, 2, 'a'], ['px', 5, 20, 'a'], ['px', 22, 20, 'a'], ['px', 7, 5, 'a'], ['px', 20, 5, 'a'],
      ['r', 8, 9, 4, 4, 'w', { ol: true }], ['r', 16, 9, 4, 4, 'w', { ol: true }], ['r', 10, 10, 2, 2, 'k'], ['r', 16, 10, 2, 2, 'k'],
    ] },
  },
  // ANSIA, arancione, coi capelli dritti e il sorriso tirato
  ansia: {
    name: 'ANSIA', types: ['FUOCO'], base: { hp: 55, atk: 70, def: 45, spd: 70 },
    moves: ['panico', 'overthinking', 'rimuginio'],
    sprite: { w: 28, h: 28, pal: { a: '#f08a34', b: '#c05c18', h: '#6a3a20', g: '#3c2010', e: '#3aa848', u: '#78c8f8' }, shapes: [
      ['l', 9, 21, 6, 27, 'a'], ['l', 19, 21, 22, 27, 'a'],
      ['e', 14, 20, 5, 5, 'a'],
      ['l', 9, 18, 3, 15, 'a'], ['l', 19, 18, 25, 15, 'a'],
      ['e', 14, 8, 11, 6, 'h'],
      ['l', 4, 6, 1, 1, 'h'], ['l', 8, 4, 6, 0, 'h'], ['l', 13, 3, 13, 0, 'h'], ['l', 18, 4, 21, 0, 'h'], ['l', 23, 6, 27, 2, 'h'],
      ['l', 6, 8, 9, 4, 'g'], ['l', 17, 4, 20, 8, 'g'],
      ['e', 14, 13, 8, 6, 'a'],
      ['e', 10, 11, 3, 3.5, 'w'], ['e', 18, 11, 3, 3.5, 'w'], ['r', 9, 11, 2, 2, 'e'], ['r', 18, 11, 2, 2, 'e'], ['px', 9, 11, 'k'], ['px', 19, 11, 'k'],
      ['r', 8, 15, 12, 3, 'w'], ['l', 8, 15, 19, 15, 'k'], ['l', 8, 18, 19, 18, 'k'], ['l', 11, 15, 11, 18, 'k'], ['l', 14, 15, 14, 18, 'k'], ['l', 17, 15, 17, 18, 'k'],
      ['e', 24, 9, 1.3, 2, 'u', { shade: false }],
    ] },
  },
  // La statuina di Warhammer, ancora da finire di dipingere
  miniatura: {
    name: 'MINIATURA', types: ['ACCIAIO'], base: { hp: 60, atk: 65, def: 70, spd: 40 },
    moves: ['bolter', 'pennellino', 'armatura'],
    sprite: { w: 28, h: 28, pal: { a: '#3058b8', b: '#1c3878', y: '#e0b030', r: '#e03030', g: '#707078', c: '#b8b8c0' }, shapes: [
      ['e', 14, 25, 11, 2.5, 'g'],
      ['r', 9, 17, 4, 7, 'a'], ['r', 15, 17, 4, 7, 'a'],
      ['r', 8, 9, 12, 9, 'a'],
      ['e', 6, 10, 4, 3.5, 'a'], ['e', 22, 10, 4, 3.5, 'a'], ['l', 3, 12, 9, 12, 'y'], ['l', 19, 12, 25, 12, 'y'],
      ['e', 14, 6, 4.5, 4.5, 'a'], ['r', 11, 5, 6, 2, 'r'], ['l', 12, 8, 16, 8, 'b'],
      ['px', 14, 12, 'y'], ['l', 12, 13, 16, 13, 'y'], ['l', 12, 15, 16, 15, 'c'],
      ['r', 17, 14, 9, 3, 'g'], ['r', 24, 13, 2, 2, 'k'],
      ['r', 9, 20, 4, 4, 'c', { shade: false }],
    ] },
  },
  // L'orchetto di World of Warcraft, con le zanne e il codino
  orchetto: {
    name: 'ORCHETTO', types: ['ERBA'], base: { hp: 70, atk: 70, def: 55, spd: 45 },
    moves: ['raid', 'asciata', 'farming', 'gridoguerra'],
    sprite: { w: 28, h: 28, pal: { a: '#5aa840', b: '#3a7028', h: '#202024', y: '#f2eee0', m: '#8a5a30', s: '#a8a8b0', r: '#e02020' }, shapes: [
      ['r', 3, 23, 22, 5, 'm'], ['p', [[4, 23], [6, 18], [8, 23]], 's'], ['p', [[20, 23], [22, 18], [24, 23]], 's'],
      ['e', 14, 14, 9.5, 9.5, 'a'],
      ['p', [[5, 12], [0, 7], [6, 15]], 'a'], ['p', [[23, 12], [28, 7], [22, 15]], 'a'],
      ['r', 8, 4, 12, 3, 'h'], ['e', 14, 2.5, 3.5, 2.5, 'h'],
      ['l', 8, 10, 12, 12, 'k'], ['l', 20, 10, 16, 12, 'k'],
      ['r', 9, 12, 3, 2, 'r'], ['r', 16, 12, 3, 2, 'r'],
      ['r', 13, 14, 2, 3, 'b'],
      ['l', 9, 20, 19, 20, 'k'], ['p', [[9, 20], [10, 16], [12, 20]], 'y'], ['p', [[16, 20], [18, 16], [19, 20]], 'y'],
    ] },
  },
  // La scheda video RTX 5090: le ventole fanno da occhi, il connettore fuma
  rtx5090: {
    name: 'RTX 5090', types: ['FUOCO'], base: { hp: 60, atk: 75, def: 55, spd: 60 },
    moves: ['fusione', 'raytracing', 'dlss', 'scalper'],
    sprite: { w: 28, h: 28, pal: { a: '#34343c', b: '#18181c', s: '#c0c4cc', g: '#76b900', r: '#f06020', y: '#e8c040', c: '#d0d0d8' }, shapes: [
      ['e', 24, 3, 2.5, 2, 'c', { shade: false }], ['e', 21, 1.5, 1.5, 1.2, 'c', { shade: false }],
      ['r', 21, 6, 5, 4, 'r'],
      ['r', 1, 9, 26, 13, 'a'], ['l', 1, 9, 27, 9, 's'], ['l', 2, 21, 26, 21, 'b'],
      ['r', 4, 22, 14, 2, 'y'], ['l', 6, 22, 6, 23, 'a'], ['l', 10, 22, 10, 23, 'a'], ['l', 14, 22, 14, 23, 'a'],
      ['e', 8, 15.5, 4.8, 4.8, 'b'], ['e', 20, 15.5, 4.8, 4.8, 'b'],
      ['l', 5, 13, 11, 18, 's'], ['l', 5, 18, 11, 13, 's'], ['l', 17, 13, 23, 18, 's'], ['l', 17, 18, 23, 13, 's'],
      ['r', 7, 14, 3, 3, 'w'], ['r', 19, 14, 3, 3, 'w'], ['r', 8, 15, 2, 2, 'k'], ['r', 19, 15, 2, 2, 'k'],
      ['l', 12, 11, 16, 11, 'g'], ['l', 12, 19, 16, 19, 'k'], ['px', 11, 18, 'k'], ['px', 17, 18, 'k'],
    ] },
  },
  // La tastiera meccanica RGB, coi tasti arcobaleno
  tastiera: {
    name: 'TASTIERA RGB', types: ['ELETTRO'], base: { hp: 55, atk: 65, def: 60, spd: 60 },
    moves: ['rgb', 'macro', 'clickclack', 'ragequit'],
    sprite: { w: 28, h: 28, pal: { a: '#2a2a32', b: '#18181c', r: '#f04848', o: '#f0a030', y: '#f0e040', g: '#40d060', u: '#40a0f0', p: '#b060f0' }, shapes: [
      ['l', 14, 11, 15, 6, 'k'], ['l', 15, 6, 12, 3, 'k'], ['l', 12, 3, 16, 1, 'k'],
      ['p', [[1, 15], [27, 10], [27, 21], [1, 26]], 'a'],
      ['r', 3, 16, 2, 2, 'r'], ['r', 7, 15, 2, 2, 'o'], ['r', 11, 14, 2, 2, 'y'], ['r', 15, 13, 2, 2, 'g'], ['r', 19, 12, 2, 2, 'u'], ['r', 23, 12, 2, 2, 'p'],
      ['r', 3, 20, 2, 2, 'o'], ['r', 15, 17, 2, 2, 'u'], ['r', 19, 16, 2, 2, 'p'], ['r', 23, 15, 2, 2, 'r'],
      ['r', 3, 23, 2, 1, 'y'], ['r', 7, 22, 12, 1, 'w'], ['r', 23, 18, 2, 2, 'o'],
      ['r', 6, 18, 3, 3, 'w'], ['r', 10, 17, 3, 3, 'w'], ['r', 7, 19, 2, 2, 'k'], ['r', 10, 18, 2, 2, 'k'],
    ] },
  },
};

// Sprite degli allenatori (palette per allenatore: a = pelle, b = vestiti)
const PK_SPRITES = {
  trainer: { w: 28, h: 28, pal: { a: '#f8c8a0', b: '#4878d0' }, shapes: [
    ['p', [[6, 28], [8, 17], [11, 15.5], [17, 15.5], [20, 17], [22, 28]], 'b'],
    ['p', [[11.5, 15.5], [14, 19], [16.5, 15.5]], 'w'],
    ['e', 14, 9.5, 5, 5.5, 'a', { shade: false }],
    ['e', 14, 6, 5.6, 3.4, 'b'],
    ['r', 13, 6, 9, 2, 'b', { shade: false }],
    ['r', 12, 10, 1, 2, 'k'], ['r', 16, 10, 1, 2, 'k'],
    ['l', 13, 13, 15, 13, 'k'],
  ] },
  leader: { w: 28, h: 28, pal: { a: '#f8c8a0', b: '#7040a0' }, shapes: [
    ['p', [[3, 28], [7, 16], [21, 16], [25, 28]], 'b'],
    ['r', 9, 17, 10, 11, 'w'],
    ['p', [[14, 18], [16.5, 18], [15, 21], [17.5, 21], [12.5, 27], [14, 22.5], [11.5, 22.5]], 'b', { shade: false }],
    ['e', 14, 10, 5, 5.5, 'a', { shade: false }],
    ['p', [[8.5, 10], [7, 4], [10, 6], [11, 1.5], [14, 4.5], [17, 1.5], [18, 6], [21, 4], [19.5, 10], [18, 7], [10, 7]], 'k'],
    ['r', 12, 11, 1, 2, 'k'], ['r', 16, 11, 1, 2, 'k'],
    ['l', 13, 14, 16, 13, 'k'],
  ] },
  // JERRY (dalle foto in sprites/foto): occhiali tondi neri, barbetta, cappellino crema e fucsia.
  // 56×56: gli allenatori, come in Cristallo, sono a risoluzione piena
  jerry: { w: 56, h: 56, pal: { a: '#f2c230', b: '#c8941a', s: '#f6caa8', t: '#eebe9e', u: '#c89078', c: '#f4f0c4', m: '#d8287c' }, shapes: [
    ['p', [[5, 56], [8, 45], [18, 39.5], [38, 39.5], [48, 45], [51, 56]], 'a'],
    ['l', 15, 42, 13, 56, 'b'], ['l', 41, 42, 43, 56, 'b'],
    ['e', 28, 39.6, 7.6, 3.3, 'b', { shade: false }],
    ['e', 16.5, 25.5, 2.4, 3.6, 's'], ['e', 39.5, 25.5, 2.4, 3.6, 's'],
    ['px', 16, 25, 't'], ['px', 40, 25, 't'],
    ['r', 23, 33, 10, 8, 's'],
    ['e', 28, 25, 10.8, 12.5, 's'],
    ['e', 28, 33, 8.2, 4.4, 't'],
    ['px', 23, 33, 'u'], ['px', 26, 35, 'u'], ['px', 30, 35, 'u'], ['px', 33, 33, 'u'], ['px', 28, 36, 'u'],
    ['l', 28, 26, 28, 28, 't'], ['px', 27, 29, 't'], ['px', 29, 29, 't'],
    ['l', 26, 32, 30, 32, 'u'], ['l', 27, 33, 29, 33, 't'],
    ['e', 22.8, 24, 4.9, 4.1, 'k'], ['e', 33.2, 24, 4.9, 4.1, 'k'],
    ['e', 22.8, 24, 3.3, 2.6, 's'], ['e', 33.2, 24, 3.3, 2.6, 's'],
    ['r', 27, 23, 2, 1, 'k'], ['l', 15, 23, 18, 23, 'k'], ['l', 38, 23, 41, 23, 'k'],
    ['r', 21, 24, 4, 2, 'w'], ['r', 31, 24, 4, 2, 'w'],
    ['r', 22, 24, 2, 2, 'k'], ['r', 32, 24, 2, 2, 'k'],
    ['px', 21, 22, 'w'], ['px', 31, 22, 'w'],
    ['e', 28, 39, 6.2, 2.2, 's'],
    ['p', [[16, 18], [16.5, 10], [20, 6], [28, 4.5], [36, 6], [39.5, 10], [40, 18]], 'c'],
    ['p', [[18.5, 8.5], [21, 5.8], [28, 4.8], [35, 5.8], [37.5, 8.5], [28, 10]], 'm'],
    ['p', [[24.5, 13.5], [31.5, 12], [29, 15]], 'm'],
    ['p', [[15, 16.5], [41, 16.5], [43.5, 20], [12.5, 20]], 'c', { ol: true }],
    ['l', 16, 21, 40, 21, 't'],
  ] },
  // JERRY col piumino nero
  jerry_piumino: { w: 56, h: 56, pal: { a: '#3e3e44', b: '#232328', s: '#f6caa8', t: '#eebe9e', u: '#c89078', h: '#c49a62', g: '#8a6a3e' }, shapes: [
    ['p', [[3, 56], [6, 45], [18, 39], [38, 39], [50, 45], [53, 56]], 'a'],
    ['l', 5, 47, 51, 47, 'b'], ['l', 4, 52, 52, 52, 'b'],
    ['l', 14, 42, 12, 56, 'b'], ['l', 42, 42, 44, 56, 'b'],
    ['e', 16.5, 25.5, 2.4, 3.6, 's'], ['e', 39.5, 25.5, 2.4, 3.6, 's'],
    ['px', 16, 25, 't'], ['px', 40, 25, 't'],
    ['r', 23, 33, 10, 8, 's'],
    ['e', 28, 25, 10.8, 12.5, 's'],
    ['e', 28, 33, 8.2, 4.4, 't'],
    ['px', 23, 33, 'u'], ['px', 26, 35, 'u'], ['px', 30, 35, 'u'], ['px', 33, 33, 'u'], ['px', 28, 36, 'u'],
    ['l', 28, 26, 28, 28, 't'], ['px', 27, 29, 't'], ['px', 29, 29, 't'],
    ['l', 26, 32, 30, 32, 'u'], ['l', 27, 33, 29, 33, 't'],
    ['e', 22.8, 24, 4.9, 4.1, 'k'], ['e', 33.2, 24, 4.9, 4.1, 'k'],
    ['e', 22.8, 24, 3.3, 2.6, 's'], ['e', 33.2, 24, 3.3, 2.6, 's'],
    ['r', 27, 23, 2, 1, 'k'], ['l', 15, 23, 18, 23, 'k'], ['l', 38, 23, 41, 23, 'k'],
    ['r', 21, 24, 4, 2, 'w'], ['r', 31, 24, 4, 2, 'w'],
    ['r', 22, 24, 2, 2, 'k'], ['r', 32, 24, 2, 2, 'k'],
    ['px', 21, 22, 'w'], ['px', 31, 22, 'w'],
    ['p', [[18, 43], [19.5, 35.5], [36.5, 35.5], [38, 43], [33, 45], [23, 45]], 'a', { shade: false, ol: true }],
    ['l', 28, 36, 28, 56, 'k'], ['r', 27, 37, 2, 3, 'w'],
    ['p', [[17, 25], [16.5, 16], [19, 11], [24, 8.5], [31, 8], [36, 9.5], [39, 13], [39.8, 19], [39.5, 24], [37, 17.5], [32, 15.5], [26, 16], [21, 17.5], [18.5, 21]], 'h'],
    ['l', 21, 12, 26, 9.5, 'g'], ['l', 29, 10, 35, 11.5, 'g'], ['l', 19, 16, 22, 13, 'g'],
    ['l', 20, 18.5, 25, 18, 'h'], ['l', 31, 18, 36, 18.5, 'h'],
  ] },
  // IL MERLO (dalla foto in sprites/foto): ricci scuri, barba, occhiali rettangolari, piumino blu
  ilmerlo: { w: 56, h: 56, pal: { a: '#2c3c6c', b: '#1a2446', s: '#f2c4a0', t: '#e6b08c', h: '#3c2618', g: '#24160c', r: '#d04030' }, shapes: [
    ['p', [[3, 56], [6, 45], [18, 39], [38, 39], [50, 45], [53, 56]], 'a'],
    ['l', 5, 47, 51, 47, 'b'], ['l', 4, 52, 52, 52, 'b'],
    ['l', 14, 42, 12, 56, 'b'], ['l', 42, 42, 44, 56, 'b'],
    ['e', 13.5, 12, 3, 3, 'h'], ['e', 42.5, 12, 3, 3, 'h'], ['e', 17, 5.5, 3, 3, 'h'], ['e', 39, 5.5, 3, 3, 'h'], ['e', 28, 2.5, 4, 2.5, 'h'],
    ['e', 28, 13, 13.5, 9, 'h'], ['e', 16.5, 18, 5, 7, 'h'], ['e', 39.5, 18, 5, 7, 'h'],
    ['e', 21, 8, 6, 5, 'h'], ['e', 35, 8, 6, 5, 'h'], ['e', 28, 6, 7, 4.5, 'h'],
    ['e', 15.5, 25.5, 2.4, 3.6, 's'], ['e', 40.5, 25.5, 2.4, 3.6, 's'],
    ['r', 23, 33, 10, 8, 's'],
    ['e', 28, 25.5, 10.8, 12.5, 's'],
    ['e', 21.5, 15, 4.5, 3, 'h'], ['e', 28.5, 14, 5, 3, 'h'], ['e', 35, 15, 4, 3, 'h'],
    ['px', 18, 10, 'g'], ['px', 23, 6, 'g'], ['px', 30, 5, 'g'], ['px', 36, 9, 'g'], ['px', 40, 14, 'g'], ['px', 14, 16, 'g'],
    ['l', 20, 13, 23, 12, 'g'], ['l', 27, 12, 30, 11, 'g'], ['l', 33, 13, 36, 12, 'g'], ['l', 15, 20, 15, 23, 'g'], ['l', 41, 20, 41, 23, 'g'],
    ['p', [[17, 27], [18, 33], [22, 37.5], [28, 39.5], [34, 37.5], [38, 33], [39, 27], [36, 30], [32, 31], [24, 31], [20, 30]], 'h'],
    ['e', 28, 30.5, 5.5, 1.8, 'h'],
    ['p', [[23.5, 32], [32.5, 32], [30.5, 35.5], [25.5, 35.5]], 'k'],
    ['r', 24.5, 32, 7, 1.5, 'w'],
    ['l', 28, 26, 28, 28, 't'], ['px', 27, 29, 't'], ['px', 29, 29, 't'],
    ['r', 17, 20, 10, 7, 'k'], ['r', 29, 20, 10, 7, 'k'],
    ['r', 18, 21, 8, 5, 's'], ['r', 30, 21, 8, 5, 's'],
    ['r', 27, 21, 2, 1, 'k'], ['l', 15, 21, 17, 21, 'k'], ['l', 39, 21, 41, 21, 'k'],
    ['l', 20, 24, 23, 23, 'k'], ['l', 23, 23, 24, 24, 'k'], ['l', 32, 24, 33, 23, 'k'], ['l', 33, 23, 36, 24, 'k'],
    ['p', [[18, 43], [19.5, 37], [36.5, 37], [38, 43], [33, 45], [23, 45]], 'a', { shade: false, ol: true }],
    ['p', [[22.5, 38], [33.5, 38], [28, 45]], 'r'],
    ['l', 28, 45, 28, 56, 'k'],
  ] },
  badge_scintilla: { w: 20, h: 20, pal: { a: '#f8d830', b: '#c06010' }, shapes: [
    ['e', 10, 10, 8.5, 8.5, 'a', { ol: true }],
    ['p', [[9.5, 3], [13.5, 3], [11.5, 8], [14.5, 8], [7.5, 17], [9, 11], [6, 11]], 'b', { shade: false, ol: true }],
  ] },
  // DOTT. MARCHI (dalla foto in sprites/foto): capelli lunghi mossi, occhiali dorati, pizzetto, calice in mano
  marchi: { w: 56, h: 56, pal: { a: '#2c2c32', b: '#18181c', s: '#eec0a0', t: '#dcaa88', u: '#bc8a70', h: '#4a3020', g: '#2c1a10', e: '#c8a040', l: '#ecdcc4', r: '#d84030', v: '#8a1838', q: '#eef0f6', f: '#6e4c32' }, shapes: [
    ['p', [[3, 56], [6, 45], [18, 39], [38, 39], [50, 45], [53, 56]], 'a'],
    ['l', 14, 42, 12, 56, 'b'], ['l', 42, 42, 44, 56, 'b'],
    ['e', 28, 22, 14, 17, 'h'],
    ['p', [[14, 22], [13, 36], [16, 41], [19, 38], [18, 26]], 'h'], ['p', [[42, 22], [43, 36], [40, 41], [37, 38], [38, 26]], 'h'],
    ['r', 24, 33, 8, 8, 's'],
    ['e', 28, 25, 9.5, 12, 's'],
    ['p', [[18, 23], [18, 13], [22, 8], [28, 6.5], [34, 8], [38, 13], [38, 23], [35.5, 15], [30, 12.5], [26, 13], [21, 16]], 'h'],
    ['l', 27, 6, 25, 2, 'h'], ['l', 29, 6, 31, 1, 'h'], ['l', 28, 6, 28, 3, 'g'],
    ['l', 22, 10, 19, 20, 'g'], ['l', 34, 10, 37, 20, 'g'], ['l', 16, 28, 15, 36, 'g'], ['l', 40, 28, 41, 36, 'g'], ['l', 30, 9, 33, 13, 'g'],
    ['e', 23, 24, 4.6, 3.6, 'e'], ['e', 33, 24, 4.6, 3.6, 'e'],
    ['e', 23, 24, 3.6, 2.6, 'l'], ['e', 33, 24, 3.6, 2.6, 'l'],
    ['l', 27, 22, 29, 22, 'e'], ['l', 18, 23, 19, 23, 'e'], ['l', 37, 23, 38, 23, 'e'],
    ['r', 22, 24, 2, 1, 'k'], ['r', 32, 24, 2, 1, 'k'], ['l', 21, 22, 24, 22, 'u'], ['l', 32, 22, 35, 22, 'u'],
    ['l', 28, 26, 28, 29, 't'], ['px', 27, 30, 't'], ['px', 29, 30, 't'],
    ['p', [[23.5, 32.5], [28, 31.5], [32.5, 32.5], [31, 33], [25, 33]], 'f'],
    ['l', 25, 34, 30, 34, 'k'], ['px', 31, 33, 'k'],
    ['p', [[25, 35.5], [31, 35.5], [30.5, 37], [28, 38.5], [25.5, 37]], 'f'],
    ['px', 20, 32, 'u'], ['px', 21, 34, 'u'], ['px', 36, 32, 'u'], ['px', 35, 34, 'u'], ['px', 23, 36, 'u'], ['px', 33, 36, 'u'],
    ['p', [[23, 39], [33, 39], [28, 47]], 'r'],
    ['p', [[18, 42], [20, 37], [24, 39], [28, 48], [22, 46]], 'a', { shade: false, ol: true }],
    ['p', [[38, 42], [36, 37], [32, 39], [28, 48], [34, 46]], 'a', { shade: false, ol: true }],
    ['l', 29, 48, 29, 56, 'k'], ['r', 37, 47, 4, 1, 'w'], ['px', 36, 46, 'w'],
    ['p', [[6, 49], [14, 47], [17, 56], [3, 56]], 'a'],
    ['l', 11, 39, 11, 46, 'q'],
    ['e', 11, 33, 5, 6.5, 'q', { ol: true }],
    ['e', 11, 35.5, 4, 3.5, 'v'], ['px', 9, 30, 'w'], ['px', 8, 31, 'w'],
    ['e', 11, 47, 3, 2.5, 's'],
  ] },
  // FIAMMI di schiena (dalla foto in sprites/foto): capelli raccolti con gli occhiali da sole in testa,
  // maglia corallo col nome e il 10
  fiammi_back: { w: 56, h: 56, pal: { a: '#f45464', b: '#c83646', s: '#f0c0a0', h: '#5a3a28', g: '#3c2618', i: '#7c5638', o: '#e8602c', n: '#22408c' }, shapes: [
    ['p', [[5, 44], [11, 45], [10, 56], [4, 56]], 's'], ['p', [[51, 44], [45, 45], [46, 56], [52, 56]], 's'],
    ['p', [[14, 31], [6, 37], [5, 45], [11, 46]], 'a'], ['p', [[42, 31], [50, 37], [51, 45], [45, 46]], 'a'],
    ['p', [[9, 56], [10, 40], [14, 31], [22, 29], [34, 29], [42, 31], [46, 40], [47, 56]], 'a'],
    ['l', 12, 34, 11, 45, 'b'], ['l', 44, 34, 45, 45, 'b'],
    ['r', 24, 23, 8, 7, 's'],
    ['e', 28, 29.5, 5.5, 1.5, 'b'],
    ['e', 17.5, 18, 2, 3, 's'], ['e', 38.5, 18, 2, 3, 's'],
    ['e', 28, 15, 10, 11, 'h'],
    ['p', [[19, 18], [37, 18], [36, 24], [31, 26.5], [25, 26.5], [20, 24]], 'h'],
    ['l', 24, 8, 22, 21, 'g'], ['l', 30, 7, 31, 23, 'g'], ['l', 27, 11, 26, 25, 'g'], ['l', 34, 10, 35, 21, 'g'], ['l', 21, 12, 20, 19, 'g'],
    ['e', 28, 11, 3.5, 2.5, 'g'], ['l', 26, 10, 29, 10, 'i'],
    ['p', [[19, 10], [21, 6], [28, 4], [35, 6], [37, 10], [35, 8], [28, 6], [21, 8]], 'o'],
    ['l', 24, 5, 27, 4.5, 'i'],
    // FIAMMI
    ['r', 17, 33, 1, 5, 'n'], ['r', 18, 33, 2, 1, 'n'], ['px', 18, 35, 'n'],
    ['r', 21, 33, 1, 5, 'n'],
    ['px', 24, 33, 'n'], ['r', 23, 34, 1, 4, 'n'], ['r', 25, 34, 1, 4, 'n'], ['px', 24, 35, 'n'],
    ['r', 27, 33, 1, 5, 'n'], ['r', 31, 33, 1, 5, 'n'], ['px', 28, 34, 'n'], ['px', 29, 35, 'n'], ['px', 30, 34, 'n'],
    ['r', 33, 33, 1, 5, 'n'], ['r', 37, 33, 1, 5, 'n'], ['px', 34, 34, 'n'], ['px', 35, 35, 'n'], ['px', 36, 34, 'n'],
    ['r', 39, 33, 1, 5, 'n'],
    // 10
    ['r', 21, 40, 3, 13, 'n'], ['r', 19, 41, 2, 2, 'n'],
    ['e', 31.5, 46.5, 5, 6.5, 'n'], ['e', 31.5, 46.5, 2.4, 4.2, 'a', { shade: false }],
  ] },
  // FIAMMI di fronte, solo per la presentazione all'inizio dell'avventura (faccia dalla foto,
  // occhiali gialli e capelli corti; stessa maglia corallo di fiammi_back)
  fiammi_front: { w: 56, h: 56, pal: { a: '#f45464', b: '#c83646', s: '#f0c0a0', t: '#e2a888', u: '#c48468', h: '#5a3a28', g: '#3c2618', i: '#8a6040', o: '#e8602c', y: '#f2b42a', c: '#f4a094', r: '#c83040', m: '#f8f8f8' }, shapes: [
    // maglia corallo fluo (davanti niente scritte: nome e 10 sono dietro)
    ['p', [[6, 56], [9, 46], [19, 40], [37, 40], [47, 46], [50, 56]], 'a'],
    ['l', 15, 43, 13, 56, 'b'], ['l', 41, 43, 43, 56, 'b'],
    ['r', 23, 33, 10, 8, 's'],
    ['e', 28, 40.2, 6.5, 2.6, 's', { shade: false }],
    ['l', 21.5, 40, 28, 43, 'k'], ['l', 34.5, 40, 28, 43, 'k'],
    ['p', [[21.5, 39.5], [34.5, 39.5], [28, 43]], 's'],
    // collana corallo
    ['px', 23, 40, 'r'], ['px', 25, 41, 'r'], ['px', 27, 42, 'r'], ['px', 29, 42, 'r'], ['px', 31, 41, 'r'], ['px', 33, 40, 'r'],
    ['r', 37, 47, 3, 2, 'm'],
    // capelli dietro (volume ai lati)
    ['e', 28, 19, 12.5, 11.5, 'h'],
    // orecchie e viso
    ['e', 17.3, 25.5, 2.2, 3.3, 's'], ['e', 38.7, 25.5, 2.2, 3.3, 's'],
    ['e', 28, 25, 10.2, 12, 's'],
    ['e', 28, 33.5, 7, 3.6, 't'],
    ['e', 28, 32.5, 7.6, 3.4, 's'],
    // frangia corta spettinata, di lato
    ['p', [[17, 23], [16.5, 14], [19.5, 8.5], [27, 6], [35, 7], [39.5, 12.5], [39.5, 22], [37.5, 16], [34, 13.5], [30, 15], [25, 16], [21, 17.5], [18.5, 22]], 'h'],
    // ciuffi sopra le orecchie e punte della frangia
    ['p', [[17, 13], [19, 17], [18.5, 25], [16, 27], [15, 20]], 'h'], ['p', [[39, 13], [37, 17], [37.5, 25], [40, 27], [41, 20]], 'h'],
    ['p', [[21, 17], [23, 17], [22, 20]], 'h'], ['p', [[26, 16], [29, 15.5], [27, 19]], 'h'], ['p', [[33, 14], [36, 15], [35, 18.5]], 'h'],
    ['l', 21, 10, 19, 17, 'g'], ['l', 25, 8, 23, 14, 'g'], ['l', 30, 8, 33, 13, 'g'], ['l', 35, 9, 38, 15, 'g'],
    ['l', 27, 7, 31, 7, 'i'], ['l', 22, 9, 24, 8, 'i'],
    // occhiali da sole in testa (come nella foto di schiena)
    ['p', [[19.5, 9.5], [21, 6.5], [28, 5], [35, 6.5], [36.5, 9.5], [35, 8], [28, 7], [21, 8]], 'o'],
    // sopracciglia
    ['l', 20, 20, 24, 19.5, 'g'], ['l', 32, 19.5, 36, 20, 'g'],
    // occhiali gialli
    ['e', 23, 24.5, 4.9, 4, 'k'], ['e', 33, 24.5, 4.9, 4, 'k'],
    ['e', 23, 24.5, 4.1, 3.2, 'y'], ['e', 33, 24.5, 4.1, 3.2, 'y'],
    ['e', 23, 24.5, 2.9, 2.1, 's'], ['e', 33, 24.5, 2.9, 2.1, 's'],
    ['r', 27, 23, 2, 1, 'y'], ['l', 16, 23, 18, 23, 'y'], ['l', 38, 23, 40, 23, 'y'],
    // occhi sorridenti
    ['r', 22, 24, 2, 1, 'k'], ['px', 21, 25, 'k'], ['px', 24, 25, 'k'],
    ['r', 32, 24, 2, 1, 'k'], ['px', 31, 25, 'k'], ['px', 34, 25, 'k'],
    // naso e guance
    ['l', 28, 27, 28, 28, 't'], ['px', 27, 29, 't'], ['px', 29, 29, 't'],
    ['r', 19, 28, 2, 1, 'c'], ['r', 35, 28, 2, 1, 'c'],
    // gran sorriso
    ['p', [[23, 31], [33, 31], [31.5, 34], [28, 35], [24.5, 34]], 'k'],
    ['p', [[24, 31.5], [32, 31.5], [31.3, 32.8], [24.7, 32.8]], 'm'],
    ['l', 26, 34, 30, 34, 'r'],
  ] },
  // FRA (dalla foto): capelli lunghi castani con la riga in mezzo, pile grigio chiaro
  // con le cerniere arancioni e la taschina verde sul braccio
  fra: { w: 56, h: 56, pal: { a: '#d4d8d8', b: '#a4acac', s: '#f0c8a8', t: '#e2b090', u: '#c89070', h: '#4a2c1c', g: '#2c180c', i: '#7a4a2c', n: '#5a7a50', o: '#e8a030', c: '#f0a090', r: '#c86060', m: '#f8f8f8' }, shapes: [
    ['e', 28, 22, 14, 16, 'h'],
    ['p', [[5, 56], [8, 46], [18, 40], [38, 40], [48, 46], [51, 56]], 'a'],
    ['l', 14, 43, 12, 56, 'b'], ['l', 42, 43, 44, 56, 'b'],
    ['r', 43, 47, 6, 8, 'n'], ['l', 46, 48, 46, 54, 'o'],
    ['r', 24, 33, 8, 8, 's'],
    ['p', [[22, 39], [34, 39], [28, 46]], 's'],
    ['l', 21, 39, 28, 47, 'n'], ['l', 35, 39, 28, 47, 'n'],
    ['l', 28, 47, 28, 56, 'n'], ['r', 27, 49, 2, 3, 'o'],
    ['e', 28, 25, 9.5, 12, 's'],
    ['e', 28, 33.5, 6.5, 3.4, 't'],
    ['e', 28, 32.5, 7.2, 3.4, 's'],
    ['p', [[18, 27], [17.5, 14], [21, 8.5], [28, 6.5], [35, 8.5], [38.5, 14], [38, 27], [35.5, 15], [30, 10], [28, 8.5], [26, 10], [20.5, 15]], 'h'],
    ['p', [[18, 20], [15, 32], [13, 44], [16, 52], [20, 48], [19.5, 36], [19.5, 26]], 'h'],
    ['p', [[38, 20], [41, 32], [43, 44], [40, 52], [36, 48], [36.5, 36], [36.5, 26]], 'h'],
    ['l', 17, 28, 15, 44, 'g'], ['l', 39, 28, 41, 44, 'g'],
    ['l', 25, 9, 20, 17, 'g'], ['l', 31, 9, 36, 17, 'g'], ['l', 28, 7, 28, 9, 'g'],
    ['l', 26, 7, 23, 9, 'i'], ['l', 30, 7, 33, 9, 'i'],
    ['l', 20, 20, 24, 19, 'g'], ['l', 32, 19, 36, 20, 'g'], ['l', 21, 19, 23, 19, 'g'], ['l', 33, 19, 35, 19, 'g'],
    ['r', 21, 23, 4, 2, 'w'], ['r', 31, 23, 4, 2, 'w'],
    ['r', 22, 23, 2, 2, 'g'], ['r', 32, 23, 2, 2, 'g'],
    ['l', 20, 22, 25, 22, 'k'], ['l', 31, 22, 36, 22, 'k'],
    ['l', 28, 25, 28, 28, 't'], ['px', 27, 29, 't'], ['px', 29, 29, 't'],
    ['r', 20, 28, 2, 1, 'c'], ['r', 34, 28, 2, 1, 'c'],
    ['p', [[23.5, 31], [32.5, 31], [31, 33.5], [28, 34.5], [25, 33.5]], 'k'],
    ['p', [[24.5, 31.5], [31.5, 31.5], [30.8, 32.6], [25.2, 32.6]], 'm'],
    ['l', 26, 34, 30, 34, 'r'],
  ] },
  badge_calice: { w: 20, h: 20, pal: { a: '#f0d040', b: '#b08020', v: '#a01838' }, shapes: [
    ['e', 10, 10, 8.5, 8.5, 'a', { ol: true }],
    ['p', [[6, 4], [14, 4], [13.5, 8], [10, 11], [6.5, 8]], 'v', { shade: false, ol: true }],
    ['l', 10, 11, 10, 14, 'k'], ['l', 8, 15, 12, 15, 'k'],
  ] },

  // DOTT. GALVAN (dalla foto): ricci lunghi castano chiaro, occhiali tondi dorati, dolcevita blu, perle
  galvan: { w: 56, h: 56, pal: { a: '#2e3654', b: '#1e2440', s: '#f4caa8', t: '#e4b28e', u: '#c8906e', h: '#b07a40', g: '#7a5028', i: '#d8a868', e: '#c8a040', c: '#f0a0a0', r: '#c86060', m: '#f8f8f8', n: '#4a6ab8' }, shapes: [
    ['e', 28, 24, 16, 17, 'h'],
    ['p', [[4, 56], [7, 46], [18, 40], [38, 40], [49, 46], [52, 56]], 'a'],
    ['l', 14, 43, 12, 56, 'b'], ['l', 42, 43, 44, 56, 'b'],
    ['r', 22, 33, 12, 9, 'a'], ['l', 23, 37, 33, 37, 'b'], ['l', 23, 40, 33, 40, 'b'],
    ['e', 28, 25, 9.5, 12, 's'],
    ['e', 28, 33, 6.5, 3.2, 't'], ['e', 28, 32, 7.2, 3.2, 's'],
    ['p', [[18, 26], [17.5, 14], [21, 8.5], [28, 6.5], [35, 8.5], [38.5, 14], [38, 26], [35.5, 15], [30, 10], [28, 9], [26, 10], [20.5, 15]], 'h'],
    ['p', [[18, 18], [13, 26], [12, 34], [9, 42], [12, 50], [17, 54], [21, 47], [19, 38], [20, 28]], 'h'],
    ['p', [[38, 18], [43, 26], [44, 34], [47, 42], [44, 50], [39, 54], [35, 47], [37, 38], [36, 28]], 'h'],
    ['l', 15, 24, 13, 30, 'g'], ['l', 14, 33, 16, 38, 'g'], ['l', 11, 41, 13, 47, 'g'], ['l', 17, 44, 16, 50, 'g'],
    ['l', 41, 24, 43, 30, 'g'], ['l', 42, 33, 40, 38, 'g'], ['l', 45, 41, 43, 47, 'g'], ['l', 39, 44, 40, 50, 'g'],
    ['l', 25, 9, 20, 17, 'g'], ['l', 31, 9, 36, 17, 'g'],
    ['l', 16, 28, 15, 32, 'i'], ['l', 13, 37, 12, 40, 'i'], ['l', 40, 28, 41, 32, 'i'], ['l', 43, 37, 44, 40, 'i'], ['l', 23, 9, 21, 12, 'i'], ['l', 33, 9, 35, 12, 'i'],
    ['l', 20, 19, 25, 19, 'g'], ['l', 31, 19, 36, 19, 'g'],
    ['e', 23, 24, 4.3, 4.1, 'e'], ['e', 33, 24, 4.3, 4.1, 'e'],
    ['e', 23, 24, 3.3, 3.1, 's', { shade: false }], ['e', 33, 24, 3.3, 3.1, 's', { shade: false }],
    ['l', 27, 23, 29, 23, 'e'],
    ['r', 22, 23, 2, 2, 'n'], ['r', 32, 23, 2, 2, 'n'], ['px', 22, 23, 'k'], ['px', 32, 23, 'k'],
    ['l', 28, 27, 28, 28, 't'], ['px', 27, 29, 't'], ['px', 29, 29, 't'],
    ['r', 19, 29, 2, 1, 'c'], ['r', 35, 29, 2, 1, 'c'],
    ['p', [[23, 31], [33, 31], [31.5, 33.5], [28, 34.5], [24.5, 33.5]], 'k'],
    ['p', [[24, 31.5], [32, 31.5], [31.2, 32.6], [24.8, 32.6]], 'm'],
    ['l', 26, 34, 30, 34, 'r'],
    ['px', 18, 31, 'w'], ['px', 38, 31, 'w'],
  ] },
  // ENRICO (dalle foto): pelato a cupola, barba corta curata, sorriso, maglione grigio a trecce col colletto bianco
  enrico: { w: 56, h: 56, pal: { a: '#46464c', b: '#2e2e33', c: '#5a5a61', s: '#f0c8a6', t: '#deb08e', u: '#c08c6c', l: '#fbe4cc', h: '#3e2a1c', g: '#26180e', e: '#6a3c22', q: '#8a4a40', m: '#f2f2f2' }, shapes: [
    ['p', [[2, 56], [5, 45], [15, 40], [41, 40], [51, 45], [54, 56]], 'a'], ['l', 9, 45, 11, 47, 'c'], ['l', 11, 47, 9, 49, 'b'],
    ['l', 13, 45, 11, 47, 'b'], ['l', 11, 47, 13, 49, 'c'], ['l', 9, 49, 11, 51, 'c'], ['l', 11, 51, 9, 53, 'b'], ['l', 13, 49, 11, 51, 'b'],
    ['l', 11, 51, 13, 53, 'c'], ['l', 9, 53, 11, 55, 'c'], ['l', 11, 55, 9, 57, 'b'], ['l', 13, 53, 11, 55, 'b'], ['l', 11, 55, 13, 57, 'c'],
    ['l', 43, 45, 45, 47, 'c'], ['l', 45, 47, 43, 49, 'b'], ['l', 47, 45, 45, 47, 'b'], ['l', 45, 47, 47, 49, 'c'], ['l', 43, 49, 45, 51, 'c'],
    ['l', 45, 51, 43, 53, 'b'], ['l', 47, 49, 45, 51, 'b'], ['l', 45, 51, 47, 53, 'c'], ['l', 43, 53, 45, 55, 'c'], ['l', 45, 55, 43, 57, 'b'],
    ['l', 47, 53, 45, 55, 'b'], ['l', 45, 55, 47, 57, 'c'], ['l', 19, 44, 21, 46, 'c'], ['l', 21, 46, 19, 48, 'b'], ['l', 23, 44, 21, 46, 'b'],
    ['l', 21, 46, 23, 48, 'c'], ['l', 19, 48, 21, 50, 'c'], ['l', 21, 50, 19, 52, 'b'], ['l', 23, 48, 21, 50, 'b'], ['l', 21, 50, 23, 52, 'c'],
    ['l', 19, 52, 21, 54, 'c'], ['l', 21, 54, 19, 56, 'b'], ['l', 23, 52, 21, 54, 'b'], ['l', 21, 54, 23, 56, 'c'], ['l', 33, 44, 35, 46, 'c'],
    ['l', 35, 46, 33, 48, 'b'], ['l', 37, 44, 35, 46, 'b'], ['l', 35, 46, 37, 48, 'c'], ['l', 33, 48, 35, 50, 'c'], ['l', 35, 50, 33, 52, 'b'],
    ['l', 37, 48, 35, 50, 'b'], ['l', 35, 50, 37, 52, 'c'], ['l', 33, 52, 35, 54, 'c'], ['l', 35, 54, 33, 56, 'b'], ['l', 37, 52, 35, 54, 'b'],
    ['l', 35, 54, 37, 56, 'c'], ['r', 22, 34, 12, 6, 't'], ['l', 23, 36, 33, 36, 'u'],
    ['p', [[17, 40], [22, 37.5], [34, 37.5], [39, 40], [36, 43], [20, 43]], 'c'], ['l', 19, 41, 37, 41, 'b'], ['p', [[21, 38], [25, 39], [23, 42]], 'm'],
    ['p', [[35, 38], [31, 39], [33, 42]], 'm'], ['e', 16.5, 23, 2.2, 3.4, 's'], ['e', 39.5, 23, 2.2, 3.4, 's'], ['px', 16, 23, 'u'],
    ['px', 40, 23, 'u'], ['e', 28, 21, 11.5, 14.5, 's'], ['e', 23, 11, 5, 2.6, 'l', {'shade': false}], ['l', 33, 8, 35, 10, 'l'],
    ['p', [[17, 22], [17.6, 28], [20, 32.5], [24, 35], [28, 35.8], [32, 35], [36, 32.5], [38.4, 28], [39, 22], [38, 27], [36, 30], [33, 30.5], [23, 30.5], [20, 30], [18, 27]], 'h'],
    ['p', [[23, 30.2], [25.5, 28.8], [28, 28.6], [30.5, 28.8], [33, 30.2], [30.5, 29.9], [28, 29.8], [25.5, 29.9]], 'h'], ['px', 19, 31, 'g'],
    ['px', 37, 31, 'g'], ['px', 21, 33, 'g'], ['px', 35, 33, 'g'], ['px', 25, 34, 'g'], ['px', 31, 34, 'g'], ['px', 28, 35, 'g'],
    ['px', 18, 25, 'g'], ['px', 38, 25, 'g'], ['l', 25, 30.6, 31, 30.6, 'q'], ['px', 24, 30, 'q'], ['px', 32, 30, 'q'], ['l', 20, 18, 25, 17.5, 'h'], ['l', 20, 19, 25, 18.5, 'h'], ['l', 31, 17.5, 36, 18, 'h'],
    ['l', 31, 18.5, 36, 19, 'h'], ['r', 21, 21, 4, 2, 'w'], ['r', 31, 21, 4, 2, 'w'], ['r', 22, 21, 2, 2, 'e'], ['r', 32, 21, 2, 2, 'e'],
    ['px', 22, 21, 'k'], ['px', 32, 21, 'k'], ['l', 21, 20, 25, 20, 'u'], ['l', 31, 20, 35, 20, 'u'], ['l', 28, 22, 28, 26, 't'],
    ['px', 27, 27, 'u'], ['px', 29, 27, 'u'], ['px', 28, 27, 't'],
  ] },
  // Il BANDITO della curva sud: cappuccio nero, sciarpa rossonera sul naso, bandiera
  ultras: { w: 56, h: 56, pal: { a: '#26262a', b: '#121214', s: '#eec4a4', t: '#d8a888', r: '#d01c24', o: '#44444c', y: '#f0f0f0' }, shapes: [
    ['l', 51, 8, 51, 56, 'y'],
    ['p', [[51, 8], [56, 8], [56, 30], [51, 30]], 'r'], ['r', 53, 8, 2, 22, 'k', { shade: false }],
    ['p', [[2, 56], [6, 44], [16, 38], [40, 38], [50, 44], [54, 56]], 'a'],
    ['l', 14, 42, 12, 56, 'b'], ['l', 28, 40, 28, 56, 'o'],
    ['e', 28, 22, 15, 17, 'a'],
    ['e', 28, 25, 10, 11, 's'],
    ['p', [[14, 24], [17, 11], [28, 7], [39, 11], [42, 24], [37, 15], [28, 12], [19, 15]], 'a'],
    ['p', [[16, 28], [40, 28], [42, 40], [14, 40]], 'r'],
    ['l', 17, 31, 39, 31, 'k'], ['l', 16, 35, 40, 35, 'k'],
    ['p', [[33, 38], [40, 38], [42, 54], [35, 54]], 'r'],
    ['l', 36, 42, 41, 42, 'k'], ['l', 36, 46, 41, 46, 'k'], ['l', 37, 50, 42, 50, 'k'],
    ['l', 35, 55, 42, 55, 'y'],
    ['l', 20, 20, 25, 22, 'k'], ['l', 36, 20, 31, 22, 'k'],
    ['r', 21, 23, 4, 2, 'w'], ['r', 31, 23, 4, 2, 'w'], ['r', 23, 23, 2, 2, 'k'], ['r', 31, 23, 2, 2, 'k'],
    ['p', [[44, 46], [49, 40], [53, 42], [48, 50]], 'a'], ['e', 51, 40, 2.5, 2.5, 's'],
  ] },
  // MEDAGLIA GILDA: lo scudo viola col dado
  badge_gilda: { w: 20, h: 20, pal: { a: '#9050d0', b: '#5a2a90', y: '#f0d040' }, shapes: [
    ['p', [[3, 2], [17, 2], [17, 10], [10, 18], [3, 10]], 'y', { ol: true }],
    ['p', [[5, 4], [15, 4], [15, 10], [10, 15.5], [5, 10]], 'a', { shade: false }],
    ['p', [[10, 5], [13.5, 8], [12, 12], [8, 12], [6.5, 8]], 'w', { shade: false, ol: true }],
    ['l', 10, 5, 10, 12, 'b'], ['l', 6.5, 8, 13.5, 8, 'b'],
  ] },
};

const PK_TRAINERS = {
  jerry: {
    title: 'ALLENATORE', name: 'JERRY', sprite: 'jerry', smart: 0.85, // oppure sprite: 'jerry_piumino'
    intro: 'Ehi! Per arrivare dal capopalestra devi prima passare da me!',
    defeat: 'Pazienza, tanto mi resta la NASPI.',
    team: [{ species: 'cimolai', level: 9 }, { species: 'mojito', level: 9 }, { species: 'naspi', level: 9 }, { species: 'cartamagic', level: 10 }],
  },
  merlo: {
    title: 'ECOLOGISTA', name: 'MERLO', sprite: 'ilmerlo', smart: 0.6,
    intro: 'Ho caricato la macchina col sole e mi sono fatto una birra. Sono carico!',
    defeat: 'Vabbè, ci bevo su. Tanto la birra è a chilometro zero.',
    team: [{ species: 'birra', level: 9 }, { species: 'merlo', level: 9 }, { species: 'pannello', level: 9 }, { species: 'dolphin', level: 10 }],
  },
  // Il vecchio capopalestra segnaposto (non più in palestra)
  volta: {
    title: 'CAPOPALESTRA', name: 'VOLTA', sprite: 'leader', pal: { b: '#7040a0' }, smart: 0.75,
    intro: 'Benvenuta nella PALESTRA SCINTILLA! Io sono VOLTA. Vediamo se reggi il voltaggio!',
    defeat: 'Che energia! Te la sei meritata: ecco la MEDAGLIA SCINTILLA!',
    team: [{ species: 'spinotto', level: 15, moves: ['scintilla', 'azione', 'fulmisguardo'] }, { species: 'bulbolux', level: 16 }],
    items: { superpozione: 1 },
  },
  marchi: {
    title: 'CAPOPALESTRA', name: 'DOTT. MARCHI', sprite: 'marchi', smart: 0.85,
    intro: 'Benvenuta nella mia CANTINA. Io sono il DOTT. MARCHI. Vediamo se hai il palato per una vera degustazione!',
    defeat: 'Notevole. Finale lungo, retrogusto di vittoria. Ti sei meritata la MEDAGLIA CALICE!',
    team: [{ species: 'barolo', level: 12 }, { species: 'petrus', level: 12 }, { species: 'krug', level: 12 }, { species: 'romanee', level: 13 }],
    items: { superpozione: 1 },
  },
  // ── Avventura (versione B) ──
  // Il MERLO capopalestra della PALESTRA SCINTILLA
  merlo_capo: {
    title: 'CAPOPALESTRA', name: 'MERLO', sprite: 'ilmerlo', smart: 0.85,
    intro: 'Benvenuta nella PALESTRA SCINTILLA! Io sono il MERLO: qui l\'energia è tutta rinnovabile. Vediamo se reggi il voltaggio!',
    defeat: 'Vabbè, ci bevo su. Tanto la birra è a chilometro zero. Ecco la MEDAGLIA SCINTILLA!',
    after: 'Torna quando vuoi, ti offro una birra. Spillata col fotovoltaico.',
    team: [{ species: 'birra', level: 12 }, { species: 'merlo', level: 12 }, { species: 'pannello', level: 12 }, { species: 'dolphin', level: 13 }],
    items: { superpozione: 1 },
  },
  // FRA, prima del DOTT. MARCHI nella PALESTRA CANTINA
  fra: {
    title: 'FISIOTERAPISTA', name: 'FRA', sprite: 'fra', smart: 0.85,
    intro: 'Prima del DOTT. MARCHI ci vuole un controllo posturale! Stenditi sul lettino!',
    defeat: 'Ahia, che contrattura! Hai vinto tu.',
    after: 'Il DOTT. MARCHI ti aspetta in fondo. Schiena dritta mentre degusti!',
    team: [{ species: 'sartina', level: 10 }, { species: 'lettino', level: 10 }, { species: 'tiguan', level: 11 }],
  },

  // ── Tappa 5 ──
  // Il BANDITO, nella deviazione del PERCORSO 5: battuto ti dà la TAVOLA DA SURF e il CORO
  bandito: {
    title: 'ULTRAS', name: 'BANDITO', sprite: 'ultras', smart: 0.6,
    intro: 'Ehi tu! Questa è la CURVA SUD! Qui si passa solo se si canta più forte di me!',
    defeat: 'Mamma mia… Sei più calda della curva in un derby!',
    after: 'Vai sull\'isola e fatti sentire! E ricorda: ALÈ ALÈ!',
    team: [{ species: 'diavoletto', level: 12 }, { species: 'fumogeno', level: 12 }, { species: 'sciarpata', level: 13 }],
  },
  // DOTT. GALVAN, prima di ENRICO nella PALESTRA GILDA
  galvan: {
    title: 'NEUROPSICOLOGA', name: 'DOTT. GALVAN', sprite: 'galvan', smart: 0.85,
    intro: 'Accomodati pure. Prima di ENRICO facciamo due chiacchiere… e una lotta. Come ti fa sentire?',
    defeat: 'Interessante. Molto interessante. Ne parliamo la prossima seduta!',
    after: 'Ti vedo serena. Vai pure da ENRICO, è in fondo… dietro al monitor.',
    team: [{ species: 'rematore', level: 13 }, { species: 'rorschach', level: 13 }, { species: 'ansia', level: 14 }],
  },
  // ENRICO, capopalestra della PALESTRA GILDA (l'ultima)
  enrico: {
    title: 'CAPOPALESTRA', name: 'ENRICO', sprite: 'enrico', smart: 0.9,
    intro: 'Benvenuta nella PALESTRA GILDA. Io sono ENRICO: ho appena montato la 5090, gira tutto a 240 FPS. Pronta per il raid finale?',
    defeat: 'GG. Davvero, GG. Te la sei meritata: ecco la MEDAGLIA GILDA!',
    after: 'Ora scusa, ho un raid alle nove. E la statuina non si dipinge da sola.',
    team: [{ species: 'miniatura', level: 14 }, { species: 'orchetto', level: 14 }, { species: 'tastiera', level: 15 }, { species: 'rtx5090', level: 15 }],
    items: { superpozione: 1 },
  },
};

// ─── Avventura (versione B): mappe da esplorare ─────────────────────────────
// Personaggi sulla mappa (16×16, disegnati dal gioco): colori e acconciatura.
// style: 'bun' (capelli raccolti), 'short', 'long', 'curly', 'cap' (cappellino).
const PK_LOOKS = {
  fiammi:      { style: 'bun',   hair: '#5a3a28', skin: '#f0c0a0', shirt: '#f45464', pants: '#2a2a3a', shades: '#e8602c' },
  jerry:       { style: 'cap',   hair: '#c49a62', skin: '#f6caa8', shirt: '#f2c230', pants: '#3a4a7a', cap: '#f4f0c4', capTop: '#d8287c', glasses: true },
  merlo:       { style: 'curly', hair: '#3c2618', skin: '#f2c4a0', shirt: '#2c3c6c', pants: '#2a2a3a', glasses: true, beard: true },
  marchi:      { style: 'long',  hair: '#4a3020', skin: '#eec0a0', shirt: '#2c2c32', pants: '#2a2a3a', glasses: true, beard: true },
  infermiera:  { style: 'long',  hair: '#f088b0', skin: '#f8d0b0', shirt: '#f8f8f8', pants: '#f8f8f8' },
  guida:       { style: 'short', hair: '#303030', skin: '#e8b890', shirt: '#4878d0', pants: '#2a2a3a' },
  cameriere:   { style: 'short', hair: '#202020', skin: '#f0c0a0', shirt: '#f8f8f8', pants: '#202020' },
  fra:         { style: 'long',  hair: '#4a2c1c', skin: '#f0c8a8', shirt: '#d4d8d8', pants: '#2a2a3a' },
  ragazzo:     { style: 'cap',   hair: '#a06030', skin: '#f0c0a0', shirt: '#58a848', pants: '#3a4a7a', cap: '#e04040', capTop: '#e04040' },
  signora:     { style: 'long',  hair: '#c8c8c8', skin: '#f0c8a8', shirt: '#9060c0', pants: '#5a3a80' },
  escursionista: { style: 'short', hair: '#704020', skin: '#e0b088', shirt: '#c07030', pants: '#505a30', beard: true },
  galvan:      { style: 'curly', hair: '#b07a40', skin: '#f4caa8', shirt: '#2e3654', pants: '#2a2a3a', glasses: true },
  enrico:      { style: 'short', hair: '#eec4a4', skin: '#eec4a4', shirt: '#46464c', pants: '#2a2a3a', beard: true, beardColor: '#3e2a1c' },
  ultras:      { style: 'cap',   hair: '#26262a', skin: '#eec4a4', shirt: '#d01c24', pants: '#26262a', cap: '#26262a', capTop: '#26262a' },
  tiziano: { style: 'short', hair: '#ecc860', skin: '#d49a68', shirt: '#30b0c8', pants: '#f08a30' },
  tifoso:      { style: 'short', hair: '#3a2618', skin: '#f0c0a0', shirt: '#d01c24', pants: '#1c1c1c' },
  tifosa:      { style: 'long',  hair: '#202020', skin: '#f0c8a8', shirt: '#1c1c1c', pants: '#d01c24' },
};

// Mappe. Ogni carattere è una casella 16×16:
//   fuori:  T albero  . prato  , sentiero  " erba alta  f fiori  ~ acqua  S cartello  R roccia
//           r tetto del CENTRO  G tetto della palestra  W muro  O finestra  P insegna CENTRO
//           M targa palestra  D porta  E ingresso della grotta
//   dentro: _ pavimento  = muro  C bancone  m tappetino (uscita: giù)  X pianta  H macchina cure
//           K computer  Q statua  V botte
//   grotta: : terra  B roccia  I ghiaccio (si scivola)  k sasso  h buca (si riempie coi massi)  L scala
//           c lastra crepata (regge un passo solo, poi diventa o: buca che non si riempie)
// Stanze rompicapo: retry (B → RIPROVA rimette la stanza com'era all'ingresso), dark (buio finché non si
// prende l'oggetto con light: true), thing: 'barrel' (botti al posto dei massi; sul ghiaccio scivolano),
// crack: { x, y, text } (quando tutte le lastre 'c' sono state calpestate lì compare la scala).
// warps: porte/scale (x, y → mappa "to" in tx, ty, girata verso dir). Un warp con id si può
// chiudere o usare come traguardo dalla tappa (vedi PK_GYMS più sotto).
// npcs: { x, y, dir, look, text } per chi parla, { trainer, sight } per chi sfida con lo sguardo,
// { trainer, leader: true } per il capopalestra, { nurse: true } per l'infermiera del CENTRO.
// encounters: le creature selvatiche sulle caselle "on" (rate = probabilità a passo).
function pkCenterMap(exitTo, tx, ty) {
  return {
    name: 'CENTRO POKéMON', music: 'center', border: ' ',
    rows: [
      '==========',
      '=H______K=',
      '=CCCCCCCC=',
      '__________',
      'X________X',
      '__________',
      '____mm____',
    ],
    warps: [{ x: 4, y: 6, to: exitTo, tx, ty, dir: 'down' }, { x: 5, y: 6, to: exitTo, tx, ty, dir: 'down' }],
    npcs: [
      { x: 4, y: 1, dir: 'down', look: 'infermiera', nurse: true },
      { x: 7, y: 4, dir: 'left', look: 'escursionista', text: 'Lo sai? Questo CENTRO POKéMON fa anche da falò: se la tua squadra va KO, ricominci da qui.' },
    ],
  };
}

// ─── Il CORO DELLA CURVA (percorso 5): cosa si legge mentre suona la musichetta 8-bit ───
// Una riga = un fumetto (se è lunga va a capo da sola su più pagine).
const PK_CORO_CURVA = {
  open: ['{nome} intona il CORO DELLA CURVA!'],
  sing: [
    '♪ Sai, una diffida il mio cuore non fermerà',
    'Perché noi del Milan siam gli ultrà ♪',
    '♪ Se, tutta la vita al tuo fianco resterò',
    'Per il Milan sempre canterò ♪',
    '♪ Un bandito, per la questura io sarò un bandito',
    'E l\'AC Milan il mio amor proibito',
    'Tutta la vita io sarò bandito',
    'Un bandito, lalalalalalala… ♪',
    '♪ Diavolo alè, alè, alè, alè, oh! ♪',
    '♪ Diavolo alè, alè, alè, alè, oh! ♪',
    '♪ Diavolo alè, alè, alè, alè, OOOH! ♪',
  ],
  after: 'Grandissima! Il ponte è tuo… appena finiamo di festeggiare!',
  encore: '♪ Diavolo alè, alè, alè, alè, oh! ♪',
  // il coro VERO (coro.mp3 è già tagliato: 0:26-0:56 dell'originale); il bis (e il giro se legge piano) usa l'ultimo pezzo.
  // Se il file manca o non si carica, suona la versione 8-bit.
  audio: { src: 'coro.mp3', from: 0, to: 30, bis: [22, 30] },
};

const PK_MAPS = {
  percorso1: {
    name: 'PERCORSO 1', music: 'route', border: 'T',
    rows: [
      'TTTTTTTTTTTTTTTT',
      'TTTTTGGGGGGTTTTT',
      'TTTTTGGGGGGTTTTT',
      'TTTTTWOWWOWTTTTT',
      'TTTTTWWDMWWTTTTT',
      'TTTf...,,...fTTT',
      'TTT....,,....TTT',
      'TTT..S.,,....TTT',
      'TTTTTT.,,.TTTTTT',
      'TTT""""""""""TTT',
      'TTT""""""""""TTT',
      'TTT""""""""""TTT',
      'TTTTTT.,,.TTTTTT',
      'TT~~~..,,....TTT',
      'TT~~~..,,..f.TTT',
      'TT~~~..,,....TTT',
      'TTTTT..,,.TTTTTT',
      'TTT"""",,.."".TT',
      'TTT"""",,.."".TT',
      'TTT.f..,,......T',
      'TTT....,,...TTTT',
      'TTT..S.,,....TTT',
      'TTT....,,....TTT',
      'TTTTTTT,,TTTTTTT',
      'TTTTTTT,,TTTTTTT',
    ],
    warps: [{ id: 'palestra', x: 7, y: 4, to: 'palestra1', tx: 4, ty: 11, dir: 'up' }],
    signs: [
      { x: 5, y: 21, text: 'PERCORSO 1\nA nord: PALESTRA SCINTILLA' },
      { x: 5, y: 7, text: 'PALESTRA SCINTILLA\nCapopalestra: MERLO\n«Energia pulita, lotte sporche.»' },
      { x: 8, y: 4, text: 'PALESTRA SCINTILLA' },
    ],
    npcs: [
      { x: 11, y: 14, dir: 'left', look: 'ragazzo', text: 'Le creature selvatiche si nascondono nell\'erba alta. Se non ti va di lottare puoi sempre scappare!' },
    ],
    items: [{ x: 14, y: 19, item: 'pozione' }],
    encounters: { on: '"', rate: 0.12, list: [
      { species: 'spinotto', min: 5, max: 7, w: 3 }, { species: 'nuvolotto', min: 5, max: 7, w: 2 }, { species: 'merlo', min: 5, max: 6, w: 2 },
    ] },
  },
  palestra1: {
    name: 'PALESTRA SCINTILLA', music: 'gym', border: ' ',
    rows: [
      '==========',
      '==========',
      '_X______X_',
      '__________',
      '_XX____XX_',
      '__________',
      '__________',
      '_XX____XX_',
      '__________',
      '__________',
      '_Q______Q_',
      '____mm____',
    ],
    warps: [{ x: 4, y: 11, to: 'percorso1', tx: 7, ty: 5, dir: 'down' }, { x: 5, y: 11, to: 'percorso1', tx: 7, ty: 5, dir: 'down' }],
    signs: [
      { x: 1, y: 10, text: 'PALESTRA SCINTILLA\nCapopalestra: MERLO' },
      { x: 8, y: 10, text: 'PALESTRA SCINTILLA\nCapopalestra: MERLO' },
    ],
    npcs: [
      { x: 2, y: 9, dir: 'right', look: 'guida', text: 'Ciao, futura campionessa! Il MERLO usa creature ELETTRO e VOLANTE, più una BIRRA. LIBRERIA regge bene l\'elettricità, BACCHETTA e VÖLKL SL un po\' meno!' },
      { x: 7, y: 6, dir: 'left', trainer: 'jerry', look: 'jerry', sight: 4 },
      { x: 4, y: 2, dir: 'down', trainer: 'merlo_capo', look: 'merlo', leader: true },
    ],
  },
  centro1: pkCenterMap('percorso2', 3, 11),
  percorso2: {
    name: 'PERCORSO 2', music: 'route', border: 'T',
    rows: [
      'RRRRRRRRRRRRRR',
      'RRRRRRERRRRRRR',
      'RRR...,....RRR',
      'TT....,.....TT',
      'TT.""",.""".TT',
      'TT.""",.""".TT',
      'TT....,.....TT',
      'TTrrrr,.....TT',
      'TTrrrr,..S..TT',
      'TTWOPW,.....TT',
      'TTWDWW,.....TT',
      'TT..,,,..f..TT',
      'TT..........TT',
      'TTTTTTTTTTTTTT',
    ],
    warps: [
      { id: 'centro', x: 3, y: 10, to: 'centro1', tx: 4, ty: 6, dir: 'up' },
      { id: 'grotta', x: 6, y: 1, to: 'grotta1', tx: 6, ty: 13, dir: 'up' },
    ],
    signs: [
      { x: 9, y: 8, text: 'GROTTA GELATA\nAttenzione: ghiaccio scivoloso e massi pesanti!' },
      { x: 4, y: 9, text: 'CENTRO POKéMON' },
    ],
    encounters: { on: '"', rate: 0.12, list: [
      { species: 'spinotto', min: 6, max: 8, w: 2 }, { species: 'nuvolotto', min: 6, max: 8, w: 2 }, { species: 'merlo', min: 6, max: 7, w: 2 },
    ] },
  },
  // Puzzle del ghiaccio (come la Via Gelata): ci si ferma solo contro un ostacolo
  grotta1: {
    name: 'GROTTA GELATA', music: 'cave', border: 'B',
    rows: [
      'BBBBBBBBBBBBB',
      'BBBBBBLBBBBBB',
      'BBBBB:::BBBBB',
      'BIIIIIIIIIIIB',
      'BIIIIIIIIIIIB',
      'BIIIIIIkIIIIB',
      'BkIIkIIIIIIIB',
      'BIIIIkIkkIIIB',
      'BIIIIIIIIIIIB',
      'BIIkIIkIIIIIB',
      'BBBB::::SBBBB',
      'BBBB:::::BBBB',
      'BBBBBB:BBBBBB',
      'BBBBBBEBBBBBB',
    ],
    warps: [
      { x: 6, y: 13, to: 'percorso2', tx: 6, ty: 2, dir: 'down' },
      { x: 6, y: 1, to: 'grotta2', tx: 6, ty: 1, dir: 'down' },
    ],
    signs: [{ x: 8, y: 10, text: 'Il ghiaccio è scivoloso: ci si ferma solo sbattendo contro qualcosa. La scala è in fondo!' }],
    encounters: { on: ':', rate: 0.06, list: [
      { species: 'squitto', min: 8, max: 10, w: 3 }, { species: 'grottino', min: 8, max: 10, w: 2 },
    ] },
  },
  // Puzzle dei massi (come FORZA nei giochi originali): spingili nelle buche
  grotta2: {
    name: 'GROTTA GELATA B1', music: 'cave', border: 'B',
    rows: [
      'BBBBBBBBBBBBB',
      'BBBBBBLBBBBBB',
      'BB:::::::::BB',
      'BB:::::::::BB',
      'BB:::::::::BB',
      'BB::BB:BB::BB',
      'BB:::::::::BB',
      'BBBBBB:BBBBBB',
      'BBBBBBhBBBBBB',
      'BBBBBBhBBBBBB',
      'BBBB:::::BBBB',
      'BBBB:::::BBBB',
      'BBBBBB:BBBBBB',
      'BBBBBBEBBBBBB',
    ],
    boulders: [{ x: 3, y: 4 }, { x: 9, y: 4 }],
    warps: [
      { x: 6, y: 1, to: 'grotta1', tx: 6, ty: 1, dir: 'down' },
      { x: 6, y: 13, to: 'percorso3', tx: 7, ty: 2, dir: 'down' },
    ],
    npcs: [
      { x: 8, y: 2, dir: 'down', look: 'escursionista', text: 'Quelle buche bloccano la strada… Spingi i massi camminandoci contro! Se uno si incastra, risali la scala e ridiscendi: tornano tutti al loro posto.' },
    ],
    items: [{ x: 8, y: 11, item: 'superpozione' }],
    encounters: { on: ':', rate: 0.04, list: [
      { species: 'squitto', min: 8, max: 10, w: 2 }, { species: 'grottino', min: 9, max: 11, w: 3 },
    ] },
  },
  percorso3: {
    name: 'PERCORSO 3', music: 'route', border: 'T',
    rows: [
      'RRRRRRRRRRRRRRRR',
      'RRRRRRRERRRRRRRR',
      'RRT....,....TRRR',
      'TT.....,......TT',
      'TTrrrr.,.GGGGGGT',
      'TTrrrr.,.GGGGGGT',
      'TTWOPW.,.WOWWOWT',
      'TTWDWW.,.WWDMWWT',
      'TT.,,,,,,,,,...T',
      'TT.....,.......T',
      'TT.f...,..S..f.T',
      'TTTTTTTTTTTTTTTT',
    ],
    warps: [
      { id: 'centro', x: 3, y: 7, to: 'centro2', tx: 4, ty: 6, dir: 'up' },
      { id: 'palestra', x: 11, y: 7, to: 'palestra2', tx: 4, ty: 11, dir: 'up' },
    ],
    signs: [
      { x: 7, y: 1, text: 'La grotta è buia e gelata: meglio non tornare indietro.' },
      { x: 10, y: 10, text: 'PALESTRA CANTINA\nCapopalestra: DOTT. MARCHI\n«Si lotta solo dopo il decanter.»' },
      { x: 4, y: 6, text: 'CENTRO POKéMON' },
      { x: 12, y: 7, text: 'PALESTRA CANTINA' },
    ],
  },
  centro2: pkCenterMap('percorso3', 3, 8),
  palestra2: {
    name: 'PALESTRA CANTINA', music: 'gym', border: ' ',
    rows: [
      '==========',
      '==========',
      '_V______V_',
      '_V______V_',
      '__________',
      'VVV____VVV',
      '__________',
      '__________',
      'VVV____VVV',
      '__________',
      '_Q______Q_',
      '____mm____',
    ],
    warps: [{ x: 4, y: 11, to: 'percorso3', tx: 11, ty: 8, dir: 'down' }, { x: 5, y: 11, to: 'percorso3', tx: 11, ty: 8, dir: 'down' }],
    signs: [
      { x: 1, y: 10, text: 'PALESTRA CANTINA\nCapopalestra: DOTT. MARCHI' },
      { x: 8, y: 10, text: 'PALESTRA CANTINA\nCapopalestra: DOTT. MARCHI' },
    ],
    npcs: [
      { x: 7, y: 9, dir: 'left', look: 'guida', text: 'Ehi! Il DOTT. MARCHI ha vini di ogni tipo: FUOCO, ACQUA, ERBA… Porta una squadra varia e qualche pozione!' },
      { x: 2, y: 7, dir: 'right', trainer: 'fra', look: 'fra', sight: 4 },
      { x: 4, y: 2, dir: 'down', trainer: 'marchi', look: 'marchi', leader: true },
    ],
  },

  // ── Tappa segreta: la GHIACCIAIA del DOTT. MARCHI ──
  centro3: pkCenterMap('percorso4', 3, 11),
  percorso4: {
    name: 'PERCORSO 4', music: 'route', border: 'T',
    rows: [
      'RRRRRRRRRRRRRR',
      'RRRRRRERRRRRRR',
      'RRR...,....RRR',
      'TT....,..S..TT',
      'TT.f..,.....TT',
      'TT....,...f.TT',
      'TT....,.....TT',
      'TTrrrr,.....TT',
      'TTrrrr,.....TT',
      'TTWOPW,..f..TT',
      'TTWDWW,.....TT',
      'TT..,,,.....TT',
      'TTTTTTTTTTTTTT',
    ],
    warps: [
      { id: 'centro', x: 3, y: 10, to: 'centro3', tx: 4, ty: 6, dir: 'up' },
      { id: 'ghiacciaia', x: 6, y: 1, to: 'ghiacciaia1', tx: 6, ty: 14, dir: 'up' },
    ],
    signs: [
      { x: 9, y: 3, text: 'GHIACCIAIA DEL DOTT. MARCHI\nVietato l\'ingresso ai non sommelier.' },
      { x: 4, y: 9, text: 'CENTRO POKéMON' },
    ],
    npcs: [
      { x: 8, y: 6, dir: 'left', look: 'escursionista', text: 'Là sotto il DOTT. MARCHI tiene le botti al fresco. Ghiaccio, buio e pavimenti che crollano… Io ci ho rinunciato!' },
    ],
  },
  // Stanza 1, al buio: ghiaccio e botti che scivolano (verificata col risolutore: 48 mosse, 40 con la torcia)
  ghiacciaia1: {
    name: 'GHIACCIAIA', music: 'cave', border: 'B', retry: true, dark: true, thing: 'barrel',
    rows: [
      'BBBBBBBBBBBBB',
      'BBBBBBLBBBBBB',
      'BBBBB:::BBBBB',
      'BBBBBBhBBBBBB',
      'BIIIII:IkIIIB',
      'BIIIIIIII:IIB',
      'BIIIIkIIkIIIB',
      'BIIIIIIIkIIkB',
      'BIIIIIIIIIIIB',
      'BIIIkIIIIIIIB',
      'BIIIIIIkIIIIB',
      'BkkIIIIIIIIIB',
      'BBBB:::::BBBB',
      'BBBBBS:BBBBBB',
      'BBBBBBEBBBBBB',
    ],
    boulders: [{ x: 8, y: 8 }, { x: 8, y: 9 }],
    items: [{ x: 3, y: 4, item: 'torcia', light: true }],
    warps: [
      { x: 6, y: 14, to: 'percorso4', tx: 6, ty: 2, dir: 'down' },
      { x: 6, y: 1, to: 'ghiacciaia2', tx: 6, ty: 13, dir: 'up' },
    ],
    signs: [{ x: 5, y: 13, text: 'Buio, ghiaccio e botti che scivolano. Qualcuno ha perso una TORCIA qui dentro… Se una botte si incastra: B, poi RIPROVA.' }],
  },
  // Stanza 2: due buche da riempire (risolutore: 60 mosse, 11 spinte). Non si torna indietro.
  ghiacciaia2: {
    name: 'GHIACCIAIA B1', music: 'cave', border: 'B', retry: true, thing: 'barrel',
    rows: [
      'BBBBBBBBBBBBB',
      'BBBBBBLBBBBBB',
      'BBBBB:::BBBBB',
      'BBBBBBhBBBBBB',
      'BBBBBBhBBBBBB',
      'BIIIIIIkIIIIB',
      'B:IkIIIIIIIkB',
      'BIIIIIIIkIIIB',
      'BIIIIkIIIIIIB',
      'BIkIIIkIIIIkB',
      'BIIIII:IIIkIB',
      'BIIIIIII:IkIB',
      'BBBB:::::BBBB',
      'BBBBBS:BBBBBB',
      'BBBBBBBBBBBBB',
    ],
    boulders: [{ x: 4, y: 6 }, { x: 7, y: 9 }, { x: 7, y: 7 }],
    warps: [{ x: 6, y: 1, to: 'ghiacciaia3', tx: 5, ty: 10, dir: 'up' }],
    signs: [{ x: 5, y: 13, text: 'Due buche, tre botti. Il DOTT. MARCHI dice che una botte è di troppo… o forse no.' }],
  },
  // Stanza 3: pavimento che si crepa (risolutore: solo 2 percorsi buoni su 36 lastre)
  ghiacciaia3: {
    name: 'GHIACCIAIA B2', music: 'cave', border: 'B', retry: true,
    rows: [
      'BBBBBBBBBBB',
      'BBBBBBBBBBB',
      'BBBB:::BBBB',
      'BBcccBcccBB',
      'BBcccBcccBB',
      'BBBccccccBB',
      'BBccBccccBB',
      'BBcccccBcBB',
      'BBBccccccBB',
      'BBBB:::BBBB',
      'BBBBS:BBBBB',
      'BBBBBBBBBBB',
    ],
    crack: { x: 5, y: 1, text: 'Tutte le lastre sono crollate… e dietro la parete è comparsa una scala!' },
    warps: [{ id: 'uscita', x: 5, y: 1, to: 'percorso4', tx: 6, ty: 2, dir: 'down' }],
    signs: [{ x: 4, y: 10, text: 'Ogni lastra regge un passo solo. Calpestale TUTTE e si apre l\'uscita!' }],
  },

  // ── Tappa 5: il LAGO e la PALESTRA GILDA ──
  centro4: pkCenterMap('percorso5', 16, 28),
  // Tre strade dall'incrocio: a NORD il PONTE occupato dai tifosi, a OVEST il BOSCO DEI CORI (in fondo il
  // CAPO ULTRAS: CORO DELLA CURVA), a EST la SPIAGGIA (dietro gli scogli la PARAFFINA). Oltre il ponte
  // TIZIANO presta la TAVOLA DA SURF in cambio della paraffina; poi surf sul lago fino all'isola della PALESTRA.
  percorso5: {
    name: 'PERCORSO 5', music: 'route', border: 'T',
    rows: [
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
      'TTTTTTTTTTTTGGGGGGTTTTTTTTTTTT',
      'TTTTTTTTTTTTGGGGGGTTTTTTTTTTTT',
      'TTTTTTTTTTTTWOWWOWTTTTTTTTTTTT',
      'TTTTTTTTTTTTWWDMWWTTTTTTTTTTTT',
      'TTTTTTTTTTT...,.....TTTTTTTTTT',
      'TTTTTTTTTTT.f.,...f.TTTTTTTTTT',
      'TTTTTTTTTT~~~~~~~~~~~TTTTTTTTT',
      'TTTTTTTTTTw~~~~w~~~~~TTTTTTTTT',
      'TTTTTTTTTT<<<<<<<<<<~TTTTTTTTT',
      'TTTTTTTTTT~~~~~~w~~~~TTTTTTTTT',
      'TTTTTTTTTT~~w~~~~~~w~TTTTTTTTT',
      'TTTTTTTTTT~~~~~~~~~~~TTTTTTTTT',
      'TTTTTTTTTT,,,,,,,,,,,TTTTTTTTT',
      'TTTTTTTTTTTS..,f..,..TTTTTTTTT',
      'TT,TTTTTTTTTTT,,TTTTTTTTTTTTTT',
      'TT"TTTTTTTTT~~nN~~TT,,,,,,~~TT',
      'TT"""""TTTTT~~nN~~TT,,,,,,~~TT',
      'TTTTTT,TTTTT~~nN~~TT,,yy,,~~TT',
      'TTTTTT,TTTT..,,,,S.T,,,y,,~~TT',
      'TTTTTT,TTST........T,,,yy,~~TT',
      'TT,,,,,,,,,,,,,,,,,,,,,y,,~~TT',
      'TT,TTTTTTTT..S,,...T,,,y,,~~TT',
      'TT,TTTTTTTT..,,,...T,,,y,y~~TT',
      'TT,TTTTTTTTTT,,rrrrT,,,y,,~~TT',
      'TT"""""""TTTT,,rrrrT,,,y,,~~TT',
      'TTTTTTTT,TTTT,,WOPWT,,,yy,~~TT',
      'TTTTTTTT,TTTT,,WDWWT,y,y,,~~TT',
      'T....TTT,TTTT,,,,,ST,,,y,y~~TT',
      'T.f..TTT,TTTTTTTTTTT,,,y,,~~TT',
      'T....,,,,TTTTTTTTTTT,,,y,,~~TT',
      'T.f..TTTTTTTTTTTTTTT,,,y,,~~TT',
      'T....TTTTTTTTTTTTTTTTTTTTTTTTT',
      'TTTTTTTTTTTTTTTTTTTTTTTTTTTTTT',
    ],
    warps: [
      { id: 'centro', x: 16, y: 27, to: 'centro4', tx: 4, ty: 6, dir: 'up' },
      { id: 'palestra', x: 14, y: 4, to: 'palestra3', tx: 4, ty: 11, dir: 'up' },
    ],
    signs: [
      { x: 13, y: 22, text: 'NORD: LAGO GILDA\nOVEST: BOSCO CORI\nEST: SPIAGGIA' },
      { x: 17, y: 19, text: 'PONTE SUL FOSSO\n(Occupato dalla CURVA SUD da tre giorni.)' },
      { x: 9, y: 20, text: 'BOSCO DEI CORI\nSe senti cantare, sei sulla strada giusta.' },
      { x: 11, y: 14, text: 'LAGO DELLA GILDA\nLa PALESTRA è sull\'isola. Attenti alla corrente!' },
      { x: 15, y: 4, text: 'PALESTRA GILDA\nCapopalestra: ENRICO\n«Lag zero, pietà zero.»' },
      { x: 18, y: 28, text: 'CENTRO POKéMON' },
    ],
    items: [
      { x: 2, y: 15, item: 'superpozione' },
      { x: 4, y: 32, item: 'pozione' },
      { x: 20, y: 31, item: 'pozione' },
      { x: 25, y: 31, flag: 'paraffina', name: 'la PARAFFINA', text: 'Profuma di cocco. Chissà di chi è…' },
    ],
    encounters: { on: '"', rate: 0.1, list: [
      { species: 'diavoletto', min: 9, max: 11, w: 2 }, { species: 'fumogeno', min: 9, max: 11, w: 2 }, { species: 'sciarpata', min: 10, max: 11, w: 1 },
    ] },
    npcs: [
      { x: 11, y: 20, dir: 'right', look: 'escursionista', text: 'Il lago a nord, il bosco a ovest, la spiaggia a est… Io ci ho messo una settimana a girarle tutte!' },
      { x: 21, y: 24, dir: 'left', look: 'signora', text: 'Stamattina un ragazzo biondo con una tavola da surf cercava qualcosa qui in spiaggia. Ha guardato dappertutto… tranne dietro gli scogli.' },
      { x: 1, y: 30, dir: 'right', trainer: 'bandito', look: 'ultras', sight: 4,
        reward: { flags: ['coro'], lines: [
          'Hai fegato, ragazza. I ragazzi sul ponte sono dei miei.',
          'Non si spostano per nessuno… tranne per chi canta più forte di loro.',
          '{nome} impara il CORO DELLA CURVA!',
        ] } },
      { x: 17, y: 14, dir: 'left', look: 'tiziano', quest: {
        need: 'paraffina',
        ask: ['Ciao! Sono TIZIANO. Vuoi arrivare alla PALESTRA sull\'isola? Ti presterei la mia TAVOLA DA SURF…', '…ma ho perso la PARAFFINA! Senza cera si scivola giù dalla tavola. L\'ultima volta ero in SPIAGGIA, a est.'],
        give: { flags: ['surf'], lines: [
          'La mia PARAFFINA! Sapevo che era rimasta in spiaggia!',
          '{nome} dà la PARAFFINA a TIZIANO.',
          'Ecco fatto, tavola incerata. È tua, me la riporti dopo la palestra!',
          '{nome} ottiene la TAVOLA DA SURF!',
          'Guarda l\'acqua e premi A per salirci sopra. Occhio alla corrente in mezzo al lago!',
        ] },
        done: 'Buone onde! E se la corrente ti trascina, prova a girarle intorno.' } },
      // la fila davanti parla, le altre quattro si limitano a fare casino
      { x: 14, y: 18, dir: 'down', look: 'tifoso', block: 'coro', text: 'Bella, ma di qui non si passa. Non abbiamo NESSUNA intenzione di muoverci.',
        ...PK_CORO_CURVA },
      { x: 15, y: 18, dir: 'down', look: 'tifosa', block: 'coro',
        text: ['INTER MERDA!', 'JUVE MERDA!', 'NAPOLI MERDA!', 'ROMA MERDA!', 'LAZIO MERDA!', 'ATALANTA MERDA!'],
        ...PK_CORO_CURVA },
      { x: 14, y: 17, dir: 'down', look: 'tifosa', block: 'coro', text: 'ALÈ ALÈ!' },
      { x: 15, y: 17, dir: 'left', look: 'tifoso', block: 'coro', text: 'OOOH OOOH!' },
      { x: 14, y: 16, dir: 'right', look: 'tifoso', block: 'coro', text: 'FORZA!' },
      { x: 15, y: 16, dir: 'down', look: 'tifosa', block: 'coro', text: 'LALALALALA!' },
    ],
  },
  palestra3: {
    name: 'PALESTRA GILDA', music: 'gym', border: ' ',
    rows: [
      '==========',
      '==========',
      '_K______K_',
      '_K______K_',
      '__________',
      'XXX____XXX',
      '__________',
      '__________',
      'KKK____KKK',
      '__________',
      '_Q______Q_',
      '____mm____',
    ],
    warps: [{ x: 4, y: 11, to: 'percorso5', tx: 14, ty: 5, dir: 'down' }, { x: 5, y: 11, to: 'percorso5', tx: 14, ty: 5, dir: 'down' }],
    signs: [
      { x: 1, y: 10, text: 'PALESTRA GILDA\nCapopalestra: ENRICO' },
      { x: 8, y: 10, text: 'PALESTRA GILDA\nCapopalestra: ENRICO' },
      { x: 1, y: 8, text: 'Sul monitor c\'è scritto: «AFK 5 MIN».' },
    ],
    npcs: [
      { x: 7, y: 9, dir: 'left', look: 'guida', text: 'Ultima palestra, campionessa! La DOTT. GALVAN ha ACQUA, FUOCO e un\'ANSIA tremenda. ENRICO usa ACCIAIO, ERBA, ELETTRO… e una 5090 che scotta!' },
      { x: 2, y: 7, dir: 'right', trainer: 'galvan', look: 'galvan', sight: 4 },
      { x: 4, y: 2, dir: 'down', trainer: 'enrico', look: 'enrico', leader: true },
    ],
  },
};

const PK_GYMS = {
  // L'id resta 'scintilla' perché le domande già salvate puntano lì
  scintilla: {
    name: 'PALESTRA CANTINA',
    badge: { name: 'MEDAGLIA CALICE', sprite: 'badge_calice' },
    player: {
      name: 'FIAMMI', sprite: 'fiammi_back', // di schiena, come la giocatrice in Cristallo
      team: [{ species: 'bacchetta', level: 13 }, { species: 'volkl', level: 13 }, { species: 'libraccio', level: 13 }, { species: 'stellato', level: 14 }],
      bag: { pozione: 3, superpozione: 1 },
    },
    trainers: ['jerry', 'merlo', 'marchi'], // in ordine, l'ultimo è il capopalestra
  },

  // ── Avventura (versione B): tre tappe, una per domanda ──
  // Le tappe 2 e 3 cominciano in un CENTRO POKéMON: l'admin accende da solo il falò su quelle domande,
  // così se la squadra va KO si riparte da lì.
  // world.start: dove si comincia; world.end: il warp che chiude la tappa (altrimenti la chiude il
  // capopalestra con la medaglia); world.closed: warp chiusi in questa tappa, col messaggio.
  tappa1: {
    name: 'PERCORSO 1', sub: 'TAPPA 1 DI 3',
    badge: { name: 'MEDAGLIA SCINTILLA', sprite: 'badge_scintilla' },
    player: {
      name: 'FIAMMI', sprite: 'fiammi_back', look: 'fiammi', front: 'fiammi_front',
      team: [{ species: 'bacchetta', level: 13 }, { species: 'volkl', level: 13 }, { species: 'libraccio', level: 13 }, { species: 'stellato', level: 14 }],
      bag: { pozione: 3, superpozione: 1 },
    },
    world: {
      start: { map: 'percorso1', x: 7, y: 22, dir: 'up' },
      prologue: true, // prima di partire: la presentazione come all'inizio dei giochi Pokémon
      intro: 'Eccoti sul PERCORSO 1! In fondo alla strada ti aspetta la PALESTRA SCINTILLA.',
    },
  },
  tappa2: {
    name: 'GROTTA GELATA', sub: 'TAPPA 2 DI 3', bonfire: true,
    player: {
      name: 'FIAMMI', sprite: 'fiammi_back', look: 'fiammi',
      team: [{ species: 'bacchetta', level: 13 }, { species: 'volkl', level: 13 }, { species: 'libraccio', level: 13 }, { species: 'stellato', level: 14 }],
      bag: { pozione: 3, superpozione: 1 },
    },
    world: {
      start: { map: 'centro1', x: 4, y: 5, dir: 'up' },
      intro: 'Le tue creature sono state curate. Per arrivare alla prossima città devi attraversare la GROTTA GELATA!',
      end: { map: 'percorso3', warp: 'centro', text: 'Finalmente un CENTRO POKéMON! La GROTTA GELATA è alle spalle.' },
      closed: { 'percorso3.palestra': 'La PALESTRA è chiusa. Prima riposati al CENTRO POKéMON qui accanto!' },
    },
  },
  tappa3: {
    name: 'PALESTRA CANTINA', sub: 'TAPPA 3 DI 3', bonfire: true,
    badge: { name: 'MEDAGLIA CALICE', sprite: 'badge_calice' },
    player: {
      name: 'FIAMMI', sprite: 'fiammi_back', look: 'fiammi',
      team: [{ species: 'bacchetta', level: 13 }, { species: 'volkl', level: 13 }, { species: 'libraccio', level: 13 }, { species: 'stellato', level: 14 }],
      bag: { pozione: 3, superpozione: 2 },
    },
    world: {
      start: { map: 'centro2', x: 4, y: 5, dir: 'up' },
      intro: 'Squadra in forma smagliante. Qui accanto c\'è l\'ultima palestra: la PALESTRA CANTINA!',
    },
  },
  // Tappa segreta (dopo il DOTT. MARCHI): solo rompicapo, niente lotte
  tappa4: {
    name: 'GHIACCIAIA', sub: 'TAPPA SEGRETA', bonfire: true,
    player: {
      name: 'FIAMMI', sprite: 'fiammi_back', look: 'fiammi',
      team: [{ species: 'bacchetta', level: 14 }, { species: 'volkl', level: 14 }, { species: 'libraccio', level: 14 }, { species: 'stellato', level: 15 }],
      bag: { pozione: 3, superpozione: 2 },
    },
    world: {
      start: { map: 'centro3', x: 4, y: 5, dir: 'up' },
      intro: 'MEDAGLIA CALICE in tasca! Il DOTT. MARCHI ti ha dato le chiavi della sua GHIACCIAIA: nessuno ne è mai uscito…',
      end: { map: 'ghiacciaia3', warp: 'uscita', text: 'Sei uscita dalla GHIACCIAIA! Il DOTT. MARCHI non ci credeva nemmeno lui.' },
    },
  },
  // Tappa 5, la palestra finale: lago in surf, tifosi col coro, DOTT. GALVAN ed ENRICO
  tappa5: {
    name: 'PALESTRA GILDA', sub: 'TAPPA FINALE', bonfire: true,
    badge: { name: 'MEDAGLIA GILDA', sprite: 'badge_gilda' },
    player: {
      name: 'FIAMMI', sprite: 'fiammi_back', look: 'fiammi',
      team: [{ species: 'bacchetta', level: 15 }, { species: 'volkl', level: 15 }, { species: 'libraccio', level: 15 }, { species: 'stellato', level: 16 }],
      bag: { pozione: 3, superpozione: 2 },
    },
    world: {
      start: { map: 'centro4', x: 4, y: 5, dir: 'up' },
      intro: 'Uscita dalla GHIACCIAIA, eccoti all\'ultima palestra: la PALESTRA GILDA, in mezzo al lago!',
    },
  },
};

// Tutto quello che serve a giocare una palestra, in un unico oggetto (finisce nella domanda)
function pkBundle(gymId) {
  const gym = PK_GYMS[gymId];
  if (!gym) return null;
  const b = { id: gymId, gym, trainers: {}, species: {}, moves: {}, items: PK_ITEMS, chart: PK_CHART, sprites: {} };
  const addMon = (m) => {
    const sp = PK_SPECIES[m.species];
    if (!sp) return;
    b.species[m.species] = sp;
    (m.moves || sp.moves).forEach(id => { if (PK_MOVES[id]) b.moves[id] = PK_MOVES[id]; });
  };
  const addTrainer = (id) => {
    const t = PK_TRAINERS[id];
    if (!t) return;
    b.trainers[id] = t;
    t.team.forEach(addMon);
    if (PK_SPRITES[t.sprite]) b.sprites[t.sprite] = PK_SPRITES[t.sprite];
  };
  gym.player.team.forEach(addMon);
  (gym.trainers || []).forEach(addTrainer);

  // Avventura: le mappe raggiungibili dall'inizio della tappa (senza passare da warp chiusi o dal traguardo)
  if (gym.world) {
    const w = gym.world;
    b.maps = {}; b.looks = {};
    const addLook = (id) => { if (PK_LOOKS[id]) b.looks[id] = PK_LOOKS[id]; };
    addLook(gym.player.look);
    const todo = [w.start.map];
    while (todo.length) {
      const id = todo.pop();
      const m = PK_MAPS[id];
      if (!m || b.maps[id]) continue;
      b.maps[id] = m;
      (m.warps || []).forEach(wp => {
        const key = id + '.' + wp.id;
        if (wp.id && ((w.closed && w.closed[key]) || (w.end && w.end.map === id && w.end.warp === wp.id))) return;
        todo.push(wp.to);
      });
      (m.npcs || []).forEach(n => { addLook(n.look); if (n.trainer) addTrainer(n.trainer); });
      ((m.encounters && m.encounters.list) || []).forEach(e => addMon({ species: e.species }));
    }
  }
  if (PK_SPRITES[gym.player.sprite]) b.sprites[gym.player.sprite] = PK_SPRITES[gym.player.sprite];
  if (PK_SPRITES[gym.player.front]) b.sprites[gym.player.front] = PK_SPRITES[gym.player.front];
  if (gym.badge && PK_SPRITES[gym.badge.sprite]) b.sprites[gym.badge.sprite] = PK_SPRITES[gym.badge.sprite];
  return JSON.parse(JSON.stringify(b));
}

// Numbers of the game. The fence is 73 sheets long and 5 high: 365 sheets to a layer, a hundred layers, 36,500 sheets.
export const COLS = 73; export const ROWS = 5; export const SUB = 8; export const PH = 1.5; // one sheet is 1 wide and 1.5 high; heights are kept for every eighth of a sheet's width
export const W = COLS; export const H = ROWS * PH; export const GW = COLS * SUB; export const GH = H * SUB; export const PER = SUB * SUB * PH;
// layers: how many sheets thick; coat: the paint the council put on before this decade began (it lies under the decade's paper)
export const DECADES = [
  { name: '2020s', from: 2021, to: 2026, layers: 3, pay: 1, coat: '#8f9a97', coatName: 'the grey paint of 2020' },
  { name: '2010s', from: 2010, to: 2020, layers: 4, pay: 1.7, coat: '#39484c', coatName: 'the dark paint of 2009' },
  { name: '2000s', from: 2000, to: 2009, layers: 6, pay: 2.6, coat: '#4f7f8c', coatName: 'the blue paint of 1999' },
  { name: '1990s', from: 1990, to: 1999, layers: 9, pay: 3.8, coat: '#a7a092', coatName: 'the paint of 1989' },
  { name: '1980s', from: 1980, to: 1989, layers: 11, pay: 5.4, coat: '#8a4a34', coatName: 'the brown paint of 1979' },
  { name: '1970s', from: 1970, to: 1979, layers: 12, pay: 7.5, coat: '#c9a63c', coatName: 'the yellow paint of 1969' },
  { name: '1960s', from: 1960, to: 1969, layers: 13, pay: 10, coat: '#6f9a86', coatName: 'the mint paint of 1959' },
  { name: '1950s', from: 1950, to: 1959, layers: 13, pay: 14, coat: '#5b6248', coatName: 'the army green of 1949' },
  { name: '1940s', from: 1940, to: 1949, layers: 10, pay: 19, coat: '#7a2f2a', coatName: 'the red lead of 1939' },
  { name: '1930s', from: 1930, to: 1939, layers: 12, pay: 26, coat: '#2f5d4a', coatName: 'the first green coat, 1929' },
  { name: '1920s', from: 1926, to: 1929, layers: 7, pay: 35, coat: '#9b7a52', coatName: 'the first paper of all' },
];
export const LAYERS = DECADES.reduce((a, d) => a + d.layers, 0); export const SHEETS = LAYERS * COLS * ROWS; // 36,500
// What the firm can buy. v: the value at each level, cost: the price of each next level.
export const TOOLS = [
  { id: 'grip', name: 'Grip', unit: (v) => `${v[0]} × ${v[1]}`, say: 'The least you take hold of, in sheets', v: [[1, 1], [2, 1], [2, 2], [3, 2], [3, 3], [4, 3], [5, 3]], cost: [45, 420, 3200, 24000, 130000, 300000], names: ['Two hands', 'Both arms', 'A paint scraper', 'A garden spade', 'A plank with two handles', 'A bed frame'] },
  { id: 'arm', name: 'Strength', unit: (v) => `${v} thick`, say: 'How many layers come off at once, if you start low', v: [1, 2, 3, 4, 5, 6], cost: [130, 1500, 13000, 75000, 230000], names: ['Work gloves', 'Breakfast', 'Good boots', 'A second breakfast', 'A tram conductor on a day off'] },
  { id: 'water', name: 'Warm water', unit: (v) => `${v} a second`, say: 'How fast paper lets go before it tears', v: [6, 7.5, 9, 11, 13.5, 16.5, 20], cost: [70, 600, 4200, 26000, 100000, 280000], names: ['A sponge', 'A kettle', 'Vinegar', 'A steam iron', 'A wallpaper steamer', 'The laundry\'s boiler'] },
  { id: 'back', name: 'Back', unit: (v) => `${Math.round(v * 100)}% left`, say: 'How much paper may still hang on a coat of paint when you pull it down', v: [0.12, 0.15, 0.18, 0.21, 0.24, 0.27], cost: [240, 2600, 20000, 90000, 260000], names: ['A deep breath', 'A rope', 'Two ropes', 'A block and tackle', 'The No. 9 tram'] },
  { id: 'goats', name: 'Goats', unit: (v) => `${v}`, say: 'They eat old paste, and the paper with it', v: [0, 1, 2, 3, 4, 5, 6], cost: [260, 2000, 12000, 50000, 120000, 220000], names: ['Leave the loose board open', 'Say nothing', 'Say nothing again', 'Put out a bucket', 'Give up', 'Hold the board for them'], from: 1 },
  { id: 'crate', name: 'Crates', unit: (v) => `row ${v[0]}, ${v[1]} deep`, say: 'How high goats reach and how deep they bite', v: [[1, 1], [2, 1], [2, 2], [3, 2], [4, 3], [5, 3]], cost: [900, 7000, 38000, 130000, 300000], names: ['Hind legs', 'Radish tops', 'Fruit crates', 'More fruit crates', 'A stepladder'], needs: 'goats' },
  { id: 'dealer', name: 'Paper dealer', unit: (v) => `× ${v}`, say: 'What a sheet of old paper sells for', v: [1, 1.25, 1.55, 1.9, 2.3, 2.8], cost: [420, 4200, 27000, 100000, 280000], names: ['A second-hand bookshop', 'A frame shop', 'A film studio', 'A museum', 'A man in Zurich'] },
  { id: 'bucket', name: 'Bucket', unit: (v) => (v ? `${v} wide` : 'none'), say: 'Soak a patch: there you pull twice as thick and nothing tears', v: [0, 5, 7, 9, 12], cost: [900, 9000, 60000, 220000], names: ['A bucket', 'A bigger bucket', 'A bathtub', 'The fire brigade'], from: 1 },
];
export const TOOL = Object.fromEntries(TOOLS.map((t) => [t.id, t]));
export const SOAK_PULLS = 10; export const RELEASE = 0.68; export const LAG = 2.3; // share of a piece after which the rest lets go; how far the hand may run ahead before it tears
export const STREAK_MAX = 20;

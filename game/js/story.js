// All words of the story: the posters worth keeping, what is pencilled on their backs, the beginning and the end.
// The truth behind them is in docs/STORY.md; tests/playtest.mjs checks years and ages.
import { DECADES } from './data.js';

export const THREADS = [
  { id: 'ground', name: 'Coming soon', about: 'What was going to stand here' },
  { id: 'goat', name: 'Behind the fence', about: 'Noises, mostly' },
  { id: 'nell', name: 'Nell Orchard', about: 'A singer, from the end to the beginning' },
  { id: 'rosa', name: 'Rosa and Tadeo', about: 'Two people and a tram' },
  { id: 'pym', name: 'The Pyms', about: 'Five elections' },
  { id: 'firm', name: 'Quill & Daughter', about: 'Your family. Bills posted since 1926' },
  { id: 'street', name: "Tanner's Row", about: 'The street in front' },
];
// year, size in sheets, template, motif, words on the front; on the back: who wrote it (ines, greta, abel) and what.
const K = (thread, id, year, w, h, t, m, front, by = '', back = '') => ({ thread, id, year, w, h, t, m, ...front, by, back, d: DECADES.findIndex((D) => year >= D.from && year <= D.to) });
export const KEEPERS = [
  // ---------------------------------------------------------------- 2021 to 2026
  K('ground', 'linden', 2026, 4, 3, 'board', 'flats', { name: 'Linden Quarter', p: 0, a: 'LINDEN QUARTER', b: '214 homes. From 2028.', c: 'Claims to this ground: in writing, before the last bill is off the fence.' }, 'ines', 'Did not need us. It came with its own glue.'),
  K('nell', 'hundred', 2025, 2, 2, 'photo', 'singer', { name: 'A hundred years of Nell Orchard', p: 1, a: 'NELL ORCHARD', b: 'would be 100 on Sunday', c: "The Tanner's Row choir sings all of it. Even the bad ones." }, 'ines', 'I held the ladder for the girl who put this up. Force of habit.'),
  K('goat', 'saddle', 2023, 1, 1, 'note', '', { name: 'A note about a saddle', p: 0, a: 'To the owner of the goat', b: 'It ate my bicycle saddle. I am not angry. I would like to know where it lives. No. 14' }, '', ''),
  K('street', 'shop', 2021, 1, 1, 'note', '', { name: 'Ring twice', p: 1, a: 'If you cannot go out', b: 'the shop at no. 9 brings it round. Ring twice and stand back.' }, 'ines', 'She did this for fourteen months.'),
  // ---------------------------------------------------------------- 2010s
  K('firm', 'closing', 2019, 2, 2, 'type', 'brush', { name: 'Closing', p: 0, a: 'QUILL & DAUGHTER', b: 'closes on Saturday, after 93 years.', c: 'Brushes free to anybody who will use them.' }, 'ines', 'Nobody came for the brushes. I have put them in your room.'),
  K('pym', 'dana', 2015, 2, 2, 'vote', 'face', { name: 'Vote Dana Pym', p: 1, a: 'DANA PYM', b: 'This time the fence goes.' }, 'ines', 'She came to see it hung. I asked her what she thinks is behind it. She said she had never asked.'),
  K('ground', 'skyline', 2014, 4, 3, 'board', 'tower', { name: "Skyline Tanner's Row", p: 1, a: "SKYLINE TANNER'S ROW", b: '31 floors. Opening 2017.', c: 'Building starts as soon as the owner of the ground is known.' }, 'ines', 'They paid on time, I will say that for them.'),
  K('rosa', 'bench', 2012, 1, 1, 'note', 'bench', { name: 'Thank you', p: 2, a: 'Tadeo Brandt', b: '1931 to 2012. Thank you all for coming, and for the chairs. The bench stays where it is. Rosa' }, 'ines', 'No charge.'),
  K('goat', 'nogoats', 2011, 2, 2, 'official', '', { name: 'No goats', p: 0, a: 'NOTICE', b: "There are no goats in Tanner's Row. Please stop ringing us about goats.", c: 'City Council, Dept. of Animals' }, 'ines', 'One of them ate the corner off this while I was still up the ladder.'),
  // ---------------------------------------------------------------- 2000s
  K('street', 'piano', 2008, 1, 1, 'tabs', 'piano', { name: 'Free piano', p: 0, a: 'FREE PIANO', b: 'You carry it. Third floor.', c: 'Ask for Imke' }, 'ines', 'Eleven people and a mattress. It is in the bar on the corner now, still flat.'),
  K('ground', 'plaza', 2006, 4, 3, 'board', 'mall', { name: 'Tanner Plaza', p: 0, a: 'TANNER PLAZA', b: '90 shops. 900 parking spaces. Autumn 2008.', c: 'Subject to ownership.' }, 'ines', 'Mum rang when she saw this. "Another one?" That was all she said.'),
  K('rosa', 'fifty', 2004, 2, 2, 'type', 'hearts', { name: 'Fifty years', p: 1, a: 'FIFTY YEARS', b: 'Rosa & Tadeo', c: 'The whole street is asked. Bring a chair.' }, 'ines', 'He played. She danced with the tram driver.'),
  K('nell', 'sitdown', 2003, 2, 2, 'photo', 'singer', { name: 'The last concert', p: 2, a: 'NELL ORCHARD', b: 'One last time.', c: '"I am 78 and I should like to sit down."' }, 'ines', 'Two hours and ten minutes. She did not sit down.'),
  K('goat', 'bread', 2001, 1, 1, 'note', '', { name: 'Not bread', p: 3, a: 'Whoever feeds them at night:', b: 'please, not bread. Hay, or apple peel. They know why.' }, 'ines', 'My handwriting on both sides, I am afraid.'),
  // ---------------------------------------------------------------- 1990s
  K('ground', 'millennium', 1997, 4, 3, 'board', 'dome', { name: 'Millennium Point', p: 0, a: 'MILLENNIUM POINT', b: 'Opens 31.12.1999, 11.59 pm', c: 'Architects\' model. The ground is not included.' }, 'ines', 'I pasted the anniversary over it in January 2000. Nobody noticed.'),
  K('nell', 'moth', 1995, 2, 2, 'xerox', 'moth', { name: 'Moth Season, the remix', p: 0, a: 'MOTH SEASON', b: 'the ORCHARD mix', c: 'She is 70. She said yes. Cellar, Friday, late' }, 'ines', 'She went. She asked me if it was meant to be that loud.'),
  K('goat', 'bleat', 1994, 2, 2, 'xerox', 'goat', { name: 'BLEAT', p: 1, a: 'BLEAT', b: 'all night, behind the tannery', c: 'You will hear it before you see it' }, 'ines', 'They put a microphone through the fence. That is not a synthesizer.'),
  K('pym', 'lottepym', 1992, 2, 2, 'vote', 'face', { name: 'Vote Lotte Pym', p: 0, a: 'LOTTE PYM', b: 'Her father promised. She will do it.' }, 'ines', 'My first election. I hung her upside down once by mistake and she won that street.'),
  K('street', 'fishfound', 1991, 1, 1, 'note', 'fish', { name: 'Found: keys', p: 0, a: 'FOUND', b: 'three keys and a brass fish, under the old tram rails. Ask the road gang.' }, 'ines', 'Under the rails! I ran home to look for the other poster. We had pasted over it, of course.'),
  K('firm', 'ines', 1990, 2, 2, 'type', 'brush', { name: 'Same firm, new daughter', p: 1, a: 'QUILL & DAUGHTER', b: 'Same firm. New daughter.', c: 'Bills posted day and night' }, 'greta', 'She wanted a van. I told her the ladder does not fit in a van. She has bought a longer van.'),
  // ---------------------------------------------------------------- 1980s
  K('ground', 'tradegate', 1988, 4, 3, 'board', 'office', { name: 'Tradegate', p: 0, a: 'TRADEGATE', b: '40,000 square metres of office', c: 'If this is your land, telephone us.' }, 'greta', 'Four men in good shoes looked over the top from a crane. They came down very quiet and never said why.'),
  K('rosa', 'cornetback', 1987, 1, 1, 'note', 'cornet', { name: 'The cornet came back', p: 1, a: "To the person who left my father's cornet on our step", b: 'after 41 years: come in and have a coffee. I will not ask anything. T. Brandt' }, 'greta', 'Nobody has come so far. He has oiled the valves.'),
  K('street', 'ringroad', 1984, 2, 2, 'type', 'fist', { name: 'No ring road', p: 0, a: 'NOT THROUGH HERE', b: 'Six lanes, forty houses. Do the sum.', c: 'Thursday, all of us, town hall steps' }, 'greta', 'I never paste for free. I pasted two hundred of these for free.'),
  K('pym', 'konrad2', 1983, 2, 2, 'vote', 'face', { name: 'Vote Konrad Pym, again', p: 1, a: 'KONRAD PYM', b: 'I have not forgotten the fence.' }, 'greta', 'He has got fat. He held the bucket for me. Not a bad man.'),
  K('goat', 'health', 1982, 2, 2, 'official', '', { name: 'Not a dog', p: 0, a: 'PUBLIC HEALTH', b: 'The noise behind this fence is not a dog. An inspector will call on Monday.', c: 'City Council' }, 'greta', 'He called on Monday. I showed him the ninth board. He comes on Sundays now, with his girls, and has written "drains".'),
  K('nell', 'library', 1980, 1, 1, 'note', 'book', { name: 'Library hours', p: 2, a: 'N. Orchard', b: 'reads to children, Wednesdays at four, in the library. Bring a cushion.' }, 'greta', 'Ines is nearly eighteen and still goes.'),
  // ---------------------------------------------------------------- 1970s
  K('street', 'candles', 1979, 2, 2, 'type', 'candle', { name: 'The lights are off anyway', p: 0, a: 'THE LIGHTS ARE OFF ANYWAY', b: 'Street party, tonight.', c: 'Bring what is melting in your freezer.' }, 'greta', 'Pasted by torch. Somebody handed me up a bowl of ice cream.'),
  K('street', 'apples', 1976, 1, 1, 'note', 'apple', { name: 'Apples', p: 1, a: 'Thank you', b: 'to whoever leaves apples on my step. All through August. In this heat. Mrs. Halloran, no. 22' }, 'greta', 'Father still thinks I do not know it is him.'),
  K('ground', 'carpark', 1973, 4, 3, 'board', 'carpark', { name: 'Car Park 2000', p: 0, a: 'CAR PARK 2000', b: 'Nine floors. A space for everyone.', c: 'Works delayed. Owner of ground sought.' }, 'greta', 'I put it up a bit crooked. On purpose. You can tell her that when I am dead.'),
  K('firm', 'sleep', 1972, 2, 2, 'type', 'moonladder', { name: 'While you sleep', p: 1, a: 'QUILL & DAUGHTER', b: 'Bills posted while you sleep.' }, 'greta', 'A fence that is never bare is a fence nobody looks at. Father taught me that. I put on two coats of paper where one would do.'),
  K('nell', 'comeback', 1971, 3, 3, 'photo', 'singer', { name: 'Nell Orchard and the Night Trams', p: 0, a: 'NELL ORCHARD', b: '& THE NIGHT TRAMS', c: 'Nine years off. Back on Friday.' }, 'greta', 'She rubbed her thumb over her own face to see if the ink was dry.'),
  // ---------------------------------------------------------------- 1960s
  K('street', 'moon', 1969, 2, 2, 'type', 'moon', { name: 'The Moon', p: 0, a: 'THE MOON', b: 'on the big television at Halloran\'s', c: 'Bring your own chair. No talking.' }, 'greta', 'Everybody talked.'),
  K('pym', 'konrad', 1966, 2, 2, 'vote', 'face', { name: 'Vote Konrad Pym', p: 0, a: 'KONRAD PYM', b: 'My father said it. I will do it. The fence goes.' }, 'greta', 'Paste too thin. Half of him blew into the canal.'),
  K('ground', 'heliport', 1964, 4, 3, 'board', 'heli', { name: 'City Heliport', p: 0, a: 'CITY HELIPORT', b: 'Tomorrow lands here. 1970.', c: 'We are still looking for the papers.' }, 'greta', 'The goats would have had something to say about helicopters.'),
  K('street', 'fishlost', 1963, 1, 1, 'note', 'fish', { name: 'Lost: keys', p: 0, a: 'LOST', b: 'three keys on a ring with a brass fish. My mother\'s. Any time, day or night. No. 6' }, 'greta', 'She has asked me to put it up again every week since May.'),
  K('nell', 'cancelled', 1962, 2, 2, 'type', 'none', { name: 'No concert tonight', p: 1, a: 'NO CONCERT TONIGHT', b: 'Nell Orchard is not singing.', c: 'Money back at the door.' }, 'greta', 'She was in the garden until six in the morning. I let her out by the ninth board. I have not told the newspapers and I am not telling this wall.'),
  K('firm', 'ladder', 1961, 2, 2, 'type', 'ladder', { name: 'Down off the ladder', p: 2, a: 'QUILL & DAUGHTER', b: 'Abel Quill has come down off the ladder.', c: 'From Monday it is Greta.' }, 'abel', 'Came down quicker than I meant to. The knee is done for. Greta pastes straighter than I ever did.'),
  // ---------------------------------------------------------------- 1950s
  K('nell', 'sixnights', 1958, 3, 3, 'photo', 'singer', { name: 'Six nights', p: 0, a: 'NELL ORCHARD', b: 'SIX NIGHTS', c: 'All six are sold out. We are only showing off.' }, 'abel', 'Biggest letters I ever hung. The N was heavier than Greta.'),
  K('ground', 'pool', 1955, 4, 3, 'board', 'pool', { name: 'Municipal Swimming Hall', p: 0, a: 'SWIMMING HALL', b: 'Warm water for all. Summer 1957.', c: 'The council asks: who owns this ground?' }, 'abel', 'I would have liked that one, to be honest.'),
  K('rosa', 'yesorno', 1954, 2, 2, 'type', 'none', { name: 'Rosa', p: 1, a: 'ROSA', b: 'YES OR NO?', c: 'T.' }, 'abel', 'He paid for one. I had thirty printed and hung them all the way to her work. By the tram stop somebody had written YES on every single one.'),
  K('rosa', 'glove', 1953, 1, 1, 'note', 'glove', { name: 'A green glove', p: 0, a: 'No. 9 tram, Thursday', b: 'You wore a green coat and left one glove. I have it. I am on the 7.40 every day now, though I start at ten. T.' }, 'abel', 'Third one this month. She reads them. I have seen her stop.'),
  K('goat', 'roof', 1952, 2, 2, 'official', '', { name: 'Fire brigade', p: 0, a: 'FIRE BRIGADE', b: 'To the person who keeps reporting a goat on the bakery roof: we have now seen it too.', c: 'Station 4' }, 'abel', 'That is Marzipan. She gets it from her great-grandmother, who walked the rope.'),
  K('street', 'cup', 1951, 2, 2, 'type', 'ball', { name: 'We won', p: 0, a: 'WE WON', b: 'Tanner Rovers 1, Everybody Else 0', c: 'No school on Monday' }, 'abel', 'I have hung their results for twenty-five years. Had to send out for a letter W.'),
  // ---------------------------------------------------------------- 1940s
  K('ground', 'housing', 1947, 4, 3, 'board', 'house', { name: 'Homes for those who have none', p: 0, a: 'HOMES', b: 'for those who have none. Building begins 1948.', c: 'The deeds burned with the town hall. Has anyone a copy?' }, 'abel', 'This is the only one I would have opened the gate for.'),
  K('rosa', 'cornetlost', 1946, 1, 1, 'note', 'cornet', { name: 'Lost on the No. 9', p: 0, a: 'LEFT ON THE No. 9 TRAM', b: "one cornet in a black case. It is my father's. He is not back yet. T. Brandt, aged 15" }, 'abel', 'I put this one up at the depot too, and at both ends of the line.'),
  K('street', 'lights', 1945, 2, 2, 'type', 'lamp', { name: 'Eight o\'clock', p: 1, a: 'THE LIGHTS GO ON', b: "tonight at eight, all along Tanner's Row", c: 'Come out and look' }, 'abel', 'Greta is nine. She asked what they were.'),
  K('nell', 'canteen', 1944, 1, 1, 'note', 'note', { name: 'Canteen, Thursday', p: 1, a: 'CANTEEN, THURSDAY', b: 'Miss N. Orchard of the packing room will sing at dinner. Do not bang the plates.' }, 'abel', 'They banged the plates. For more.'),
  K('goat', 'cabbages', 1942, 2, 2, 'type', 'cabbage', { name: 'Vegetables, Saturdays', p: 0, a: 'VEGETABLES', b: 'Saturdays. Knock on the ninth board.', c: 'Bring a bag and say nothing.' }, 'abel', 'Forty families off one bomb site that never was one. Beans, leeks, milk. I leave the milk out of it when I am asked.'),
  // ---------------------------------------------------------------- 1930s
  K('ground', 'search', 1938, 2, 2, 'official', '', { name: 'Reward', p: 0, a: 'REWARD', b: 'for a copy of the terms of 1926. The council has mislaid its own.', c: 'Were they not on a notice somewhere?' }, 'abel', 'On a notice! I laughed so much I dropped the brush. Then I thought about it, and stopped laughing.'),
  K('pym', 'august', 1937, 2, 2, 'vote', 'face', { name: 'Vote August Pym', p: 0, a: 'AUGUST PYM', b: 'The fence is an eyesore. The fence goes.' }, 'abel', 'Shook my hand and got paste on his cuff.'),
  K('ground', 'rink', 1935, 4, 3, 'board', 'rink', { name: 'Roller Palace', p: 0, a: 'ROLLER PALACE', b: 'Skating for two thousand. Opens 1936.', c: 'Another splendid plan for the site of the Grand Empire' }, 'abel', 'They took one look at the legal side and went to build it in some other town.'),
  K('nell', 'aged9', 1934, 1, 1, 'note', 'note', { name: 'Talent evening', p: 0, a: 'TALENT EVENING', b: 'A juggler. Two brothers with saws. Nell Orchard, aged 9, will sing. A dog.' }, 'abel', 'The dog won.'),
  K('goat', 'duchess', 1931, 2, 2, 'hero', 'goat', { name: 'Lost: Duchess', p: 0, a: 'DUCHESS', b: 'Lost from Circus Bellandi: a white goat, one black ear. Walks the rope.', c: 'Reward' }, 'abel', 'I know where she is. She is expecting. If they had fed her I would have said something.'),
  // ---------------------------------------------------------------- 1926 to 1929
  K('goat', 'trees', 1929, 1, 1, 'note', 'tree', { name: 'Six apple trees', p: 0, a: 'NURSERY CLOSING', b: 'Six young apple trees, unsold. Free to anybody with ground to put them in.' }, 'abel', 'I have not got ground. But I know some that nobody is using.'),
  K('ground', 'shares', 1927, 2, 2, 'type', 'none', { name: 'Shares', p: 0, a: 'SHARES', b: 'in the Grand Empire Hotel Company bought by weight, as paper.', c: 'Rag and bone yard, Canal Street' }, 'abel', 'Not one brick. Just the fence, and me to keep it covered.'),
  K('firm', 'boy', 1926, 1, 1, 'note', 'ladder', { name: 'Boy wanted', p: 1, a: 'BOY WANTED', b: 'to post bills. Must have own ladder. Ask at the fence.' }, 'abel', 'I am fourteen. I have not got a ladder. I went anyway.'),
  K('ground', 'empire', 1926, 5, 3, 'board', 'hotel', { name: 'The Grand Empire Hotel', p: 0, a: 'THE GRAND EMPIRE HOTEL', b: '300 beds. Opens in the spring of 1927.', c: 'Please excuse this fence. It will only be here for six weeks.' }, 'abel', 'My first one. The boss said take care with it, people will be reading this for weeks.'),
];
for (const t of THREADS) t.all = KEEPERS.filter((k) => k.thread === t.id).map((k) => k.id);
export const BY = { ines: 'Ines Quill, your mother', greta: 'Greta Quill, your grandmother', abel: 'Abel Quill, your great-grandfather' };

export const INTRO = ["The fence on Tanner's Row is coming down. First, every bill on it has to come off, and there are a hundred years of them.", 'Four Quills have pasted bills on this fence. You are the one who takes them down.'];
// The notice on the bare boards.
export const NOTICE = { a: 'NOTICE', year: 1926, lines: ['This fence stands for six weeks.', "Should no hotel stand here after ten years, the ground belongs to the people of Tanner's Row, to use as they see fit, for good.", 'Any later plan is void.'], sign: 'City Council, 1 May 1926' };
export const NOTICE_SAY = "So this is the paper they have all been looking for. The Pyms, the council, four men in good shoes. It was the first thing on the fence, and Abel pasted over it when he was fourteen.";
export const END = ["It has been the street's since 1936.", 'Six apple trees, not young any more. Beans on strings. A bench, a tap, a rope between two posts. About thirty goats, one of them on the shed.', 'There is one sheet of clean paper left, and your mother has brought the brushes.'];
export const LAST_BILL = { a: 'GARDEN', b: 'Open. Come in.', c: 'Mind the goats.' };

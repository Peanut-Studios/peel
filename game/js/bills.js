// The ordinary bills of each decade: size | template | motif | palette | headline | second line | small print. What they look like: posters.js.
const read = (text) => text.trim().split('\n').map((l) => { const [s, t, m, p, a = '', b = '', c = ''] = l.split('|').map((v) => v.trim()); const [w, h] = s.split('x').map(Number); return { w, h, t, m, p: Number(p), a, b, c }; });
export const BILLS = [
  read(`
4x2|modern|phone|0|TYPE LESS|Your fridge knows.|fridgely.app
4x3|modern|bottle|1|OAT.|It is oats.|Now in tall
3x2|modern|sofa|2|SLEEP NOW, PAY IN MARCH|Matto mattresses|
3x3|hero|eye|0|SOMEONE IS CALLING|Only in cinemas|From the people who made the last one
2x2|modern|bowl|1|NOODLES|open till 2|Canal Street 40
2x2|photo|woman|0|MIRA VOSS|Quiet Tour|12 March, old gasworks
2x2|hero|bike|2|WE FIX BIKES|Also saddles|Thursday is free day
2x2|swiss|circle|0|ROOM TO THINK|Shared desks from 9 a day|
2x2|modern|leaf|1|THE PLANT SWAP|Bring one, take one|Sunday, 11
2x1|type|none|1|CASH FOR PHONES|any state|
2x1|type|none|2|CLIMATE MARCH|Friday, noon|Town hall steps
2x1|modern|record|0|LISTENING BAR|no talking on Tuesdays|
1x1|tabs|guitar|1|DRUMMER WANTED|not too loud|Ask for Jo
1x1|note|cat|0|MISSING|Biscuit. Grey, round, will come for cheese. No. 31|
1x1|modern|cup|2|FLAT WHITE|3.40|
1x1|swiss|triangle|1|YOGA|with Pam|Mon Wed
1x1|note||1|Found: one child's shoe|It is on the railing.|
1x1|type|star|0|QUIZ|Thursday 8|
1x1|modern|scooter|0|RIDE|first ride free|
1x1|xerox|eye|0|NOISE|3 bands 5 euros|Cellar
1x1|type|ball|1|ROVERS|0 : 2|Saturday, 3 pm`),
  read(`
4x3|photo|face|0|THE LAST SUMMER BUT ONE|In cinemas in June|
4x2|hero|burger|1|IT IS A BURGER|on a wooden board|Now also in a jar
3x3|hero|whale|0|SAVE THE SEA|It is where the fish live|
3x2|type|none|0|KEEP CALM|and mind the step|
3x2|swiss|circle|1|OPEN DATA NIGHT|Bring a laptop|
2x2|hero|moustache|0|BEARD & SONS|Barbers|Beard oil, coffee, bicycles
2x2|photo|man|1|OTTO & THE OWLS|acoustic|Wear a jumper
2x2|hero|fox|2|THE FOX FAIR|Handmade things|Sat and Sun, tannery yard
2x2|hero|bike|1|CITY RIDE|60 kilometres, 4 cakes|
2x2|swiss|triangle|0|TYPE WALK|Look up at letters|Free
2x2|rays|cup|2|SLOW COFFEE|Eleven minutes a cup|
2x1|type|none|1|POP-UP SHOP|gone by Friday|
2x1|type|none|2|VINYL FAIR|Hall 2, Sunday|
2x1|hero|cat|0|CAT CAFE|please book the cat|
1x1|tabs|guitar|0|UKULELE LESSONS|first one free|Call Ben
1x1|note|parrot|1|LOST PARROT|says "not today, Mabel"|No. 17
1x1|hero|cupcake|1|CUPCAKES||
1x1|rays|star|0|SWING NIGHT|Fridays|
1x1|swiss|circle|2|MARKET|every second Sunday|
1x1|note||0|Whoever took my plant pot|you can keep it. I miss the plant.|
1x1|hero|owl|2|OWL PRINTS|half price|
1x1|type|ball|0|ROVERS|1 : 4|Saturday, 3 pm`),
  read(`
4x3|hero|car|0|MORE CAR|than you will need|From 199 a month
4x2|modern|phone|0|NOW WITH CAMERA|and 12 ringtones|
3x3|photo|face|0|HEARTBREAK HIGHWAY|From Friday|Bring tissues
3x2|stencil|bomb|0|TURN IT OFF|TV is lying down|
3x2|modern|globe|1|FASTER INTERNET|56 times faster|Free modem
2x2|photo|face|1|DJ KESTREL|2 decks, 1 lamp|Cellar, Saturday
2x2|stencil|rat|1|WHO OWNS THE NIGHT|not you|
2x2|modern|disc|2|MEGA HITS 14|41 songs|Two discs
2x2|hero|trainer|1|RUN|or walk quickly|
2x2|stencil|crown|0|KINGS OF NOTHING|live|Old tram shed
2x2|hero|sun|2|BEACH BAR|with real sand|All August
2x1|type|none|0|SALE SALE SALE|everything, really|
2x1|type|none|1|CHEAP CALLS|Home from 2 cents|
2x1|stencil|star|2|STREET JAM|bring lino|
1x1|tabs|key|1|ROOM TO LET|small, honest|No. 28
1x1|note|cat|0|HAVE YOU SEEN|Pixel? Black cat, white tie. No. 11|
1x1|stencil|rat|0|OBEY THE RAT||
1x1|modern|disc|1|LAN PARTY|bring own chair|
1x1|hero|cocktail|2|COCKTAILS|5 to 7, or 9|
1x1|type|none|2|WE BUY GOLD|teeth too|
1x1|swiss|circle|0|TECHNO|Fri 23.00|
1x1|type|ball|1|ROVERS|0 : 0|Abandoned, fog`),
  read(`
4x3|xerox|eye|0|THE HUM|Loud, for the last time|Gasworks, 6 October
4x2|hero|trainer|0|AIR IN THE HEEL|You can see it|
3x3|rave|smiley|0|LIFT OFF|Six rooms, one toilet|Meeting point by phone
3x2|rave|spiral|1|ORBIT 7|until Sunday|
3x2|hero|computer|1|THE WORLD WIDE WEB|Two terminals, 4 an hour|Cafe Modem
2x2|rave|atom|2|HYPERDOME|laser, fog, laser|
2x2|xerox|guitar|1|DISHWATER|+ Moth + The Wrong Bus|3 bands, 4 in cash
2x2|xerox|face|2|GRIN|New record. Same shirt.|
2x2|photo|face|0|SUNSET BAY|The film|Two hours of beach
2x2|rave|smiley|1|AFTER HOURS|Breakfast included|
2x2|hero|bottle|2|BLUE SODA|It is blue|
2x1|type|none|0|VIDEO RENTAL|New films from 3|Be kind, rewind
2x1|xerox|none|0|NO WAR|Saturday, 2 pm|
2x1|type|none|1|FAX & COPY|while you wait|
1x1|xerox|moth|1|MOTH|demo tape out|
1x1|rave|spiral|0|DEEP|Thursdays|
1x1|tabs|guitar|0|BASS PLAYER|own amp, own problems|Ask for Rik
1x1|note|cat|1|GONE SINCE TUESDAY|Kurt. Ginger tom, one ear. No. 3|
1x1|xerox|eye|2|ZINE NO. 5|free, or swap|
1x1|rave|atom|0|WAREHOUSE|you know which|
1x1|hero|roller|1|INLINE SKATES|for hire|
1x1|note||0|To let: garage|Dry, mostly|
1x1|type|ball|2|ROVERS|1 : 3|Saturday, 3 pm`),
  read(`
4x3|grid|car|0|TURBO|There is a button|From Friday at your dealer
4x2|grid|sunset|1|MIDNIGHT DRIVE|He has one night and no map|In stereo
3x3|photo|woman|0|VALERIE NEON|World tour, and here|Ice hall, 9 May
3x2|memphis|tv|0|14 CHANNELS|and a remote control|
3x2|grid|computer|0|A COMPUTER IN YOUR HOME|What for? You will see.|
2x2|memphis|handset|1|TALK IN THE CAR|Telephone, 4 kilos|
2x2|memphis|roller|2|ROLLER DISCO|Wednesdays, lights down|
2x2|grid|triangle|2|LASER SHOW|Planetarium|
2x2|xerox|fist|0|NO MORE ROCKETS|Everybody out. Saturday|
2x2|photo|face|1|THE SHOULDERS|Synthesizers and hair|
2x2|memphis|cocktail|0|BAR FLAMINGO|Happy hour from 5 to 9|
2x2|hero|dancer|1|MOVE IT|Aerobics with Gitta|Bring a headband
2x1|type|none|0|PERM & SET|Salon Yvonne|
2x1|memphis|disc|1|TAPES 3 FOR 10|also blank|
2x1|type|none|2|SQUATTERS STAY|Canal Street 12|
1x1|grid|triangle|0|ARCADE|open late|
1x1|memphis|record|2|RECORD FAIR|Sunday|
1x1|memphis|cup|0|CAFE KNICK|breakfast till 4|
1x1|note|cat|0|LOST|Tiger. She is not a tiger. No. 8|
1x1|tabs|computer|1|HOMEWORK TYPED|1 a page|No. 25
1x1|xerox|eye|1|PUNK IS IN THE CELLAR|come down|
1x1|grid|star|2|CASINO||
1x1|type|ball|0|ROVERS|2 : 5|Saturday, 3 pm`),
  read(`
4x3|stripes|car|0|THE NEW COMET|Orange. Also in brown.|
4x2|stripes|sun|1|FLY SOUTH|14 days, half board|Sunbird Travel
3x3|photo|man|0|DISCO FEVER NIGHTS|The film with the trousers|
3x2|stripes|record|2|HIT PARADE|20 hits by nobody you know|
3x2|psych|flower|0|FREE THE CANAL|Swim-in, noon|
2x2|stripes|roller|0|ROLL ON|Rink open till eleven|
2x2|rings|dancer|0|CLUB SATURN|Glitter at the door|
2x2|photo|man|1|BIG LEROY|and his small band|
2x2|stripes|cup|1|FONDUE EVENING|Bring your own fork|
2x2|psych|eye|1|SOUP|Rock from outer space|
2x2|hero|fist|2|EQUAL PAY|Not next year|
2x2|rings|tv|1|COLOUR TELEVISION|See the lawn in green|
2x1|type|none|0|WALLPAPER SALE|Brown or browner|
2x1|stripes|bike|2|CAR-FREE SUNDAY|Take the motorway on foot|
2x1|type|none|1|NO NUCLEAR|Sun is free|
1x1|rings|star|2|DISCO|Fri Sat|
1x1|stripes|sun|0|SAUNA|mixed|
1x1|psych|flower|2|TEA ROOM|cushions|
1x1|note|cat|0|MISSING|Mungo. Long hair, short temper. No. 19|
1x1|tabs|guitar|0|GUITAR LESSONS|3 chords guaranteed|Ask for Pete
1x1|note||1|Commune seeks someone who cooks.|Urgent.|
1x1|hero|bottle|0|CIDER|cloudy|
1x1|type|ball|1|ROVERS|1 : 2|Saturday, 3 pm`),
  read(`
4x3|psych|face|0|THE PAISLEY FERRY|Two nights in the tram shed|With the Electric Aunts
4x2|swiss|circle|0|LIGHT AND FORM|Museum of the City|1 June to 30 August
3x3|psych|eye|1|OPEN YOUR WINDOW|A happening|Bring nothing
3x2|swiss|train|1|YOU SIT, WE DRIVE|City Railways|
3x2|hero|rocket|0|ROCKET LOLLY|Three colours, one stick|
2x2|photo|man|0|SPY IN A POLO NECK|He knows too much. She knows more.|
2x2|rings|circle|0|OP|Pictures that move|Gallery Six
2x2|psych|flower|2|SUMMER OF|well, everything|Meadow, all week
2x2|swiss|record|2|JAZZ|Trio Lindqvist|Tuesday, 9 pm
2x2|photo|man|1|THE BUTTONS|Four boys, one haircut|
2x2|hero|dancer|1|DO THE WIGGLE|Dance school Marks|
2x2|swiss|triangle|0|CONCRETE IS HONEST|A lecture with slides|
2x1|type|none|0|MINI SKIRTS|yes, that short|
2x1|swiss|circle|1|CHAIRS|by Danes|
2x1|type|none|1|BAN THE BOMB|Easter march|
1x1|rings|circle|1|DISCOTHEQUE|with records!|
1x1|psych|flower|1|INCENSE|and so on|
1x1|swiss|triangle|2|FILM CLUB|with subtitles|
1x1|note|cat|1|LOST|Twist. White cat. Answers to nobody. No. 27|
1x1|hero|cup|2|ESPRESSO|machine from Italy|
1x1|tabs|key|0|ROOM, LADIES ONLY|no visitors after ten|No. 30
1x1|swiss|star|0|PLANETARIUM|new stars|
1x1|type|ball|2|ROVERS|0 : 6|Saturday, 3 pm`),
  read(`
4x3|atomic|car|0|THE FAMILY SALOON|Room for grandma|Fins at no charge
4x2|atomic|fridge|1|COLD, COLDER, KOLDA|Your milk will thank you|
3x3|photo|woman|0|KISS ME IN CAPRI|All in colour|
3x2|atomic|atom|2|THE HOUSE OF TOMORROW|Kitchen show, Hall 1|
3x2|rays|sun|0|THE SEA!|By train, Sundays, back by ten|
2x2|photo|man|1|DANNY DRAKE|and the Handbrakes|Rock and roll, chaperoned
2x2|atomic|bowl|0|JELLY|for guests|
2x2|hero|dancer|1|MAMBO|Eight lessons|You bring the hips
2x2|atomic|record|1|HI-FI|Hear the violins breathe|
2x2|hero|bottle|0|FIZZ|Good with everything|
2x2|rays|star|1|CIRCUS BELLANDI|Thirty horses. No goat.|
2x2|bill|none|0|BOXING|Slow Joe Marsh against the Baker|Ten rounds, town hall
2x1|type|none|0|SOAP FLAKES|whiter than the neighbours|
2x1|atomic|tv|2|TELEVISION|come in and watch|
2x1|type|none|1|HOLIDAY SAVINGS CLUB|a little every Friday|
1x1|atomic|cup|1|MILK BAR|3 flavours|
1x1|atomic|atom|0|PENS|write under water|
1x1|hero|hat|1|HATS|for men who go out|
1x1|note|cat|0|LOST|Admiral. Tabby, large. No. 4|
1x1|bill|none|1|TEA DANCE|Sunday, 3 o'clock|
1x1|rays|sun|2|ORANGES|have arrived|
1x1|type|ball|0|ROVERS|0 : 3|Saturday, 3 pm`),
  read(`
4x3|block|train|0|IS YOUR TRIP NECESSARY?|Trains are for those who must|
4x2|block|spade|1|DIG UP THE LAWN|You cannot eat grass|
3x3|block|plane|0|LOOK UP|Then go down. Shelter: Canal Street school|
3x2|block|bottle|2|SAVE GLASS, SAVE STRING|Save everything|
3x2|block|house|0|WE BUILD IT UP AGAIN|Bring a hammer|
2x2|block|lips|1|LESS TALK|Walls listen. So do buses.|
2x2|block|cabbage|2|SOUP FROM NOTHING|32 recipes|
2x2|photo|face|0|LETTERS FROM HARRY|A film for those who wait|
2x2|bill|none|0|DANCE|tonight, with a band|Blackout curtains checked
2x2|block|needle|0|MEND IT|Evening class, bring the sock|
2x2|block|lamp|1|PUT OUT THAT LIGHT|Yes, yours|
2x1|type|none|0|PAPER IS PRECIOUS|This poster used to be another one|
2x1|type|none|1|BOOTS REPAIRED|Soles from old tyres|
2x1|bill|none|1|BLOOD DONORS|Tuesday, church hall|
1x1|block|spade|0|POTATOES|again|
1x1|block|cup|2|TEA, 1 SPOON|not 2|
1x1|type|none|2|NO COAL TODAY||
1x1|note|cat|0|OUR CAT SMOKY|went out in the alarm. No. 15. He is deaf.|
1x1|block|needle|1|WOOL WANTED|any colour|
1x1|bill|none|2|SWING|Saturday|
1x1|note||1|The Ferrers have moved|to her sister's. No. 9 is no more.|
1x1|type|ball|1|ROVERS|v. Fire Brigade|if there is no alarm`),
  read(`
4x3|deco|ship|0|TO THE SOUTH ATLANTIC|Nineteen days. Two orchestras.|Blue Lion Line
4x2|deco|train|1|THE NIGHT EXPRESS|Asleep here, awake there|
3x3|photo|woman|0|THE COUNTESS WEARS GREY|She talks! She sings!|Alhambra Picture House
3x2|deco|car|2|EIGHT CYLINDERS|and a small vase|
3x2|deco|skyline|0|ELECTRIC CITY|Exhibition, Palace of Light|
2x2|deco|cocktail|1|BAR ALHAMBRA|After the theatre|
2x2|deco|dancer|2|TANGO|Tea at four, tango at five|
2x2|rays|star|0|CIRCUS BELLANDI|The goat that walks the rope!|
2x2|bill|none|0|BOXING|Iron Marsh against the Sailor|Fifteen rounds
2x2|deco|plane|0|FLY THE MAIL|Five minutes in the air, one crown|
2x2|deco|hat|1|FELT IS BACK|Modes Violette|
2x2|deco|bottle|2|TONIC WINE|For nerves, legs, and Sundays|
2x1|type|none|0|WORK WANTED|Any work|
2x1|deco|radio|1|WIRELESS SETS|by weekly payments|
2x1|bill|none|1|SOUP KITCHEN|noon to two, Canal Street|
1x1|deco|star|0|CINEMA|heated|
1x1|bill|none|2|DANCE MARATHON|day 4|
1x1|deco|cocktail|0|GIN||
1x1|note|cat|0|LOST|Duke. Black cat, white boots. No. 21|
1x1|deco|shoe|1|SHOE SHINE|under the bridge|
1x1|hero|bottle|1|HAIR OIL|for men|
1x1|type|none|1|COAL|by the bucket|
1x1|type|ball|0|ROVERS|2 : 7|Saturday, 3 pm`),
  read(`
4x3|rays|horse|0|CIRCUS BELLANDI|Three rings, forty horses, one rope|On the meadow
4x2|bill|none|0|MONSTER AUCTION|of a hotel's worth of bedsteads|Unused
3x3|photo|woman|0|THE SILENT HEART|With orchestra|
3x2|bill|none|1|GRAND EMPIRE BALL|Postponed|
3x2|hero|tram|0|THE NEW No. 9|Now to the canal and back|
2x2|bill|none|2|PROFESSOR MARVO|saws a lady, twice nightly|
2x2|deco|dancer|1|CHARLESTON|taught in one evening|Knees at own risk
2x2|hero|bottle|1|LIVER SALTS|You will feel it|
2x2|bill|none|0|WRESTLING|The Butcher against the Choirmaster|
2x2|hero|hat|0|HATS|Everybody wears one|
2x2|rays|handset|1|THE TELEPHONE|Speak clearly|
2x1|type|none|0|STICK NO BILLS|by order|
2x1|bill|none|1|FRESH ICE|delivered before seven|
2x1|type|none|1|HORSES SHOD|cars also|
1x1|hero|shoe|0|BOOTS|for ever|
1x1|bill|none|2|TEMPERANCE TEA|Tuesday|
1x1|hero|umbrella|1|UMBRELLAS|mended|
1x1|note|cat|0|STRAYED|A cat named Mister. No. 12|
1x1|bill|none|0|PIANO TUNED|by a blind man with perfect ears|
1x1|deco|star|0|PICTURES|with piano|
1x1|type|none|2|MILK|twice daily|
1x1|type|ball|0|ROVERS|founded!|Players wanted`),
];

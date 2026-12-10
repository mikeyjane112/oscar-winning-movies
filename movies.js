const MOVIES=[
[2025,"One Battle After Another","Paul Thomas Anderson","Drama","tt30144839","A former revolutionary is pulled back into the fight when his daughter is taken — Anderson's sprawling, urgent chase film."],
[2024,"Anora","Sean Baker","Drama","tt28607951","A Brooklyn sex worker impulsively marries a Russian oligarch's son; a screwball fairy tale that turns raw and real."],
[2023,"Oppenheimer","Christopher Nolan","Drama","tt15398776","The Manhattan Project and its architect's fall — a portrait of genius, ambition and consequence."],
[2022,"Everything Everywhere All at Once","Daniel Kwan & Daniel Scheinert","Sci-Fi","tt6710474","A laundromat owner becomes the multiverse's last hope in the Daniels' maximalist family drama."],
[2021,"CODA","Sian Heder","Drama","tt10366460","The hearing daughter of a Deaf family is torn between the family fishing business and her love of singing."],
[2020,"Nomadland","Chloé Zhao","Drama","tt9770150","A widow joins America's modern nomads, living out of her van across the West after the Great Recession."],
[2019,"Parasite","Bong Joon Ho","Thriller","tt6751668","A poor family cons its way into a wealthy household — the first non-English-language Best Picture winner."],
[2018,"Green Book","Peter Farrelly","Drama","tt6966692","A bouncer drives pianist Don Shirley through the segregated South; an unlikely friendship forms on the road."],
[2017,"The Shape of Water","Guillermo del Toro","Romance","tt5580390","A mute cleaner falls for an amphibious creature held captive in a Cold War laboratory."],
[2016,"Moonlight","Barry Jenkins","Drama","tt4975722","One boy's life in three chapters — identity, masculinity and first love on Miami's streets."],
[2015,"Spotlight","Tom McCarthy","Drama","tt1895587","The Boston Globe investigation that exposed systemic abuse inside the Catholic Church."],
[2014,"Birdman","Alejandro G. Iñárritu","Drama","tt2562232","A washed-up superhero actor stages a Broadway play to prove he still matters — filmed to look like one continuous take."],
[2013,"12 Years a Slave","Steve McQueen","Drama","tt2024544","Solomon Northup, a free man kidnapped into slavery, fights to survive and find his way home."],
[2012,"Argo","Ben Affleck","Thriller","tt1024648","A CIA operative poses as a film producer to smuggle six Americans out of revolutionary Tehran."],
[2011,"The Artist","Michel Hazanavicius","Romance","tt1655442","A silent-film star fades as the talkies arrive — a modern black-and-white silent film."],
[2010,"The King's Speech","Tom Hooper","Drama","tt1504320","George VI works with an unconventional speech therapist to beat his stammer on the eve of war."],
[2009,"The Hurt Locker","Kathryn Bigelow","War","tt0887912","A bomb-disposal sergeant in Baghdad who has become addicted to the adrenaline of war."],
[2008,"Slumdog Millionaire","Danny Boyle","Drama","tt1010048","A Mumbai teenager's game-show run mirrors the hardships that taught him every answer."],
[2007,"No Country for Old Men","Joel & Ethan Coen","Thriller","tt0477348","A hunter stumbles on two million dollars; a remorseless killer follows the money across Texas."],
[2006,"The Departed","Martin Scorsese","Crime","tt0407887","An undercover cop and a mole inside the police hunt each other through Boston's underworld."],
[2005,"Crash","Paul Haggis","Drama","tt0375679","Interlocking Los Angeles lives collide around race, fear and coincidence over two days."],
[2004,"Million Dollar Baby","Clint Eastwood","Drama","tt0405159","A veteran trainer reluctantly coaches a determined woman boxer — with devastating consequences."],
[2003,"The Lord of the Rings: The Return of the King","Peter Jackson","Fantasy","tt0167260","The War of the Ring ends — and the film won all 11 Oscars it was nominated for."],
[2002,"Chicago","Rob Marshall","Musical","tt0299658","Two murderesses chase fame in 1920s Chicago in this jazz-age musical satire."],
[2001,"A Beautiful Mind","Ron Howard","Drama","tt0268978","Mathematician John Nash's brilliance, and his long struggle with schizophrenia."],
[2000,"Gladiator","Ridley Scott","Action","tt0172495","A betrayed Roman general fights his way through the arena to avenge his family."],
[1999,"American Beauty","Sam Mendes","Drama","tt0169547","A suburban father's midlife unraveling exposes the rot beneath the perfect lawn."],
[1998,"Shakespeare in Love","John Madden","Romance","tt0138097","A young Will Shakespeare finds his muse — and Romeo and Juliet — in a noblewoman in disguise."],
[1997,"Titanic","James Cameron","Romance","tt0120338","A romance across class lines aboard the doomed liner; the defining blockbuster of its era."],
[1996,"The English Patient","Anthony Minghella","Romance","tt0116209","A burned pilot's memories of a wartime affair unfold in a Tuscan villa."],
[1995,"Braveheart","Mel Gibson","War","tt0112573","William Wallace leads Scotland's fight for independence from England."],
[1994,"Forrest Gump","Robert Zemeckis","Drama","tt0109830","A kind-hearted Alabaman drifts through three decades of American history."],
[1993,"Schindler's List","Steven Spielberg","Drama","tt0108052","Oskar Schindler saves more than a thousand Jews by employing them in his factories."],
[1992,"Unforgiven","Clint Eastwood","Western","tt0105695","An aging gunfighter takes one last job in Eastwood's elegy for the Western."],
[1991,"The Silence of the Lambs","Jonathan Demme","Thriller","tt0102926","An FBI trainee turns to Hannibal Lecter to catch another killer — it swept the top five Oscars."],
[1990,"Dances with Wolves","Kevin Costner","Western","tt0099348","A Union soldier befriends the Lakota Sioux and is drawn fully into their world."],
[1989,"Driving Miss Daisy","Bruce Beresford","Drama","tt0097239","A Southern widow and her chauffeur build a friendship across 25 years of change."],
[1988,"Rain Man","Barry Levinson","Drama","tt0095953","A salesman discovers the brother he never knew — an autistic savant who inherited everything."],
[1987,"The Last Emperor","Bernardo Bertolucci","Drama","tt0093389","The life of Pu Yi, China's last emperor, from the Forbidden City throne to a gardener's cottage."],
[1986,"Platoon","Oliver Stone","War","tt0091763","A young recruit is torn between two sergeants in Stone's unsparing Vietnam reckoning."],
[1985,"Out of Africa","Sydney Pollack","Romance","tt0089755","Karen Blixen's memoir of her Kenyan coffee farm and her affair with a big-game hunter."],
[1984,"Amadeus","Milos Forman","Drama","tt0086879","Salieri's jealous confession — the court mediocrity who watched Mozart's genius consume them both."],
[1983,"Terms of Endearment","James L. Brooks","Drama","tt0086425","A mother and daughter spar with, and cling to, each other across thirty years."],
[1982,"Gandhi","Richard Attenborough","Drama","tt0083987","The life of Mohandas Gandhi, from South African lawyer to the leader of India's independence."],
[1981,"Chariots of Fire","Hugh Hudson","Drama","tt0082158","Two British runners — one devout, one defiant — race toward the 1924 Paris Olympics."],
[1980,"Ordinary People","Robert Redford","Drama","tt0081283","A family's grief after a son's death quietly fractures their perfect suburban surface."],
[1979,"Kramer vs. Kramer","Robert Benton","Drama","tt0079417","A father and mother fight for custody of their son while both rebuild their lives."],
[1978,"The Deer Hunter","Michael Cimino","War","tt0077416","Pennsylvania steelworkers are scarred by Vietnam in Cimino's harrowing epic."],
[1977,"Annie Hall","Woody Allen","Comedy","tt0075686","Alvy and Annie's romance, retold and rewound in Allen's most personal comedy."],
[1976,"Rocky","John G. Avildsen","Drama","tt0075148","A small-time Philadelphia boxer gets one improbable shot at the heavyweight title."],
[1975,"One Flew Over the Cuckoo's Nest","Milos Forman","Drama","tt0073486","McMurphy takes on Nurse Ratched's ward — one of only three films to win the top five Oscars."],
[1974,"The Godfather Part II","Francis Ford Coppola","Crime","tt0071562","Michael consolidates power while young Vito rises — the sequel many rank above the original."],
[1973,"The Sting","George Roy Hill","Crime","tt0070735","Two grifters con a mob boss in 1930s Chicago, one ragtime tune at a time."],
[1972,"The Godfather","Francis Ford Coppola","Crime","tt0068646","The Corleone family saga — the defining American crime film, and a permanent fixture atop all-time lists."],
[1971,"The French Connection","William Friedkin","Crime","tt0067116","Popeye Doyle's obsessive hunt for a heroin shipment tears through New York."],
[1970,"Patton","Franklin J. Schaffner","War","tt0066206","George S. Patton's triumphs — and his ego — across the Second World War."],
[1969,"Midnight Cowboy","John Schlesinger","Drama","tt0064665","A Texan hustler and a sickly con man form an unlikely bond in New York — the only X-rated winner."],
[1968,"Oliver!","Carol Reed","Musical","tt0063385","Dickens' orphan sings his way through Victorian London."],
[1967,"In the Heat of the Night","Norman Jewison","Crime","tt0061811","A Black detective from Philadelphia solves a murder in a hostile Southern town."],
[1966,"A Man for All Seasons","Fred Zinnemann","Drama","tt0060665","Thomas More refuses to bend his conscience to Henry VIII — and pays for it."],
[1965,"The Sound of Music","Robert Wise","Musical","tt0059742","Maria brings music back to the von Trapp family as war closes in on Austria."],
[1964,"My Fair Lady","George Cukor","Musical","tt0058385","Professor Higgins bets he can pass a Cockney flower girl off as a lady."],
[1963,"Tom Jones","Tony Richardson","Comedy","tt0057590","A bawdy, breakneck romp through 18th-century England with a foundling hero."],
[1962,"Lawrence of Arabia","David Lean","Adventure","tt0056172","T.E. Lawrence's desert campaigns, shot on an epic scale in 70mm."],
[1961,"West Side Story","Robert Wise & Jerome Robbins","Musical","tt0055614","Romeo and Juliet retold as rival New York street gangs, the Jets and the Sharks."],
[1960,"The Apartment","Billy Wilder","Comedy","tt0053604","A clerk lends his flat to executives for their affairs, hoping it buys him a promotion."],
[1959,"Ben-Hur","William Wyler","Adventure","tt0052618","A prince betrayed into slavery returns for the famous chariot race — it won a record 11 Oscars."],
[1958,"Gigi","Vincente Minnelli","Musical","tt0051658","A Parisian girl groomed for the demimonde decides she wants love instead."],
[1957,"The Bridge on the River Kwai","David Lean","War","tt0050212","British POWs build a bridge for their Japanese captors — while others plot to blow it up."],
[1956,"Around the World in 80 Days","Michael Anderson","Adventure","tt0048960","Phileas Fogg bets his fortune he can circle the globe in eighty days."],
[1955,"Marty","Delbert Mann","Romance","tt0048356","A lonely Bronx butcher and a schoolteacher find each other at a dance hall."],
[1954,"On the Waterfront","Elia Kazan","Crime","tt0047296","An ex-boxer stands up to the corrupt union boss who runs the docks."],
[1953,"From Here to Eternity","Fred Zinnemann","Romance","tt0045793","Soldiers and lovers in Hawaii in the last days before Pearl Harbor."],
[1952,"The Greatest Show on Earth","Cecil B. DeMille","Drama","tt0044672","DeMille's circus spectacle — the rivalries and romances behind the big top."],
[1951,"An American in Paris","Vincente Minnelli","Musical","tt0043278","An ex-GI painter in Paris, built around Gershwin and a 17-minute ballet finale."],
[1950,"All About Eve","Joseph L. Mankiewicz","Drama","tt0042192","An ambitious ingénue schemes her way up Broadway at her idol's expense."],
[1949,"All the King's Men","Robert Rossen","Drama","tt0041113","The rise and corruption of a Southern populist governor in the mold of Huey Long."],
[1948,"Hamlet","Laurence Olivier","Drama","tt0040416","Olivier directs and stars in Shakespeare's tragedy — the first British film to win Best Picture."],
[1947,"Gentleman's Agreement","Elia Kazan","Drama","tt0039416","A journalist poses as Jewish to expose antisemitism in postwar America."],
[1946,"The Best Years of Our Lives","William Wyler","Drama","tt0036868","Three veterans come home from the war and struggle to fit back into civilian life."],
[1945,"The Lost Weekend","Billy Wilder","Drama","tt0037884","Four days in the life of an alcoholic writer — a landmark portrait of addiction."],
[1944,"Going My Way","Leo McCarey","Musical","tt0036872","A young priest with new ideas gradually wins over an old parish."],
[1943,"Casablanca","Michael Curtiz","Romance","tt0034583","Rick, Ilsa and the letters of transit in wartime Morocco — the most quoted film ever made."],
[1942,"Mrs. Miniver","William Wyler","Drama","tt0035093","An English family endures the home front as the war arrives at their door."],
[1941,"How Green Was My Valley","John Ford","Drama","tt0033729","A Welsh mining family's way of life fades along with the pits that sustained it."],
[1940,"Rebecca","Alfred Hitchcock","Thriller","tt0032976","A shy bride is haunted by her husband's first wife at Manderley — Hitchcock's only Best Picture winner."],
[1939,"Gone with the Wind","Victor Fleming","Romance","tt0031381","Scarlett O'Hara schemes, loves and survives through the Civil War and Reconstruction."],
[1938,"You Can't Take It with You","Frank Capra","Comedy","tt0030993","An eccentric family's cheerful chaos collides with a banker's household — Capra's screwball fable."],
[1937,"The Life of Emile Zola","William Dieterle","Drama","tt0029146","Zola's career, and his fight to free the wrongly convicted Captain Dreyfus."],
[1936,"The Great Ziegfeld","Robert Z. Leonard","Musical","tt0027698","A lavish biography of Broadway showman Florenz Ziegfeld and his Follies."],
[1935,"Mutiny on the Bounty","Frank Lloyd","Adventure","tt0026752","Captain Bligh's cruelty drives Fletcher Christian to mutiny on the high seas."],
[1934,"It Happened One Night","Frank Capra","Comedy","tt0025316","A runaway heiress and a reporter fall for each other on a bus trip — the first film to win the top five Oscars."],
[1933,"Cavalcade","Frank Lloyd","Drama","tt0023876","Thirty years of an English family's life, from the Boer War to the 1930s."],
[1932,"Grand Hotel","Edmund Goulding","Drama","tt0022958","Strangers' lives intersect for one night in a Berlin grand hotel — “people come, people go.”"],
[1931,"Cimarron","Wesley Ruggles","Western","tt0021746","The Oklahoma land rush, and the settlers who built a town out of nothing."],
[1930,"All Quiet on the Western Front","Lewis Milestone","War","tt0020629","German schoolboys discover the horror of the trenches in the defining anti-war film."],
[1929,"The Broadway Melody","Harry Beaumont","Musical","tt0019729","Two sisters chase Broadway fame in one of the first movie musicals — the first talkie to win."],
[1927,"Wings","William A. Wellman","War","tt0018578","First World War fighter pilots and the first great aerial spectacle — the only silent-era winner until The Artist in 2011."]
];

/* Poster image URLs (TMDB, w500) keyed by IMDb tt id. Empty until collected;
   posterHTML falls back to the original typographic poster when missing. */
const POSTERS={"tt0018578": "https://image.tmdb.org/t/p/w500/kEl6KCBgdmT1Nex3ka0EIWAOmtm.jpg", "tt0019729": "https://image.tmdb.org/t/p/w500/giq8GJs8YGMzHxeKxNSuwzAdd1c.jpg", "tt0020629": "https://image.tmdb.org/t/p/w500/1wZUB08igw8iLUgF1r4T6aJD65b.jpg", "tt0021746": "https://image.tmdb.org/t/p/w500/cqvfhi9s1VsTgXcV1B7vX0Cb1qA.jpg", "tt0022958": "https://image.tmdb.org/t/p/w500/g8xrpXJWzz91R4jL8ybMKMValB2.jpg", "tt0023876": "https://image.tmdb.org/t/p/w500/a6yld4HmB49b9CP9wmv3wcwk65K.jpg", "tt0025316": "https://image.tmdb.org/t/p/w500/wx4ptyx3vlPBVl5DzBA8KomcJww.jpg", "tt0026752": "https://image.tmdb.org/t/p/w500/GD98ozz6F6tSu8BWGulpseEKhv.jpg", "tt0027698": "https://image.tmdb.org/t/p/w500/rhF6vYFVCaPCs7CgDqg3n4mNod3.jpg", "tt0029146": "https://image.tmdb.org/t/p/w500/gsEa6ZU1zHhjTYneNNBQApzl8Vu.jpg", "tt0030993": "https://image.tmdb.org/t/p/w500/ysTiFXwTowOdDOUu9ikE21LPmdy.jpg", "tt0031381": "https://image.tmdb.org/t/p/w500/lNz2Ow0wGCAvzckW7EOjE03KcYv.jpg", "tt0032976": "https://image.tmdb.org/t/p/w500/1qz3qUOHnVy7dL7M7G8jSErxE4b.jpg", "tt0033729": "https://image.tmdb.org/t/p/w500/8N7OmxBqjRVUrqergUduGgr6exy.jpg", "tt0034583": "https://image.tmdb.org/t/p/w500/lGCEKlJo2CnWydQj7aamY7s1S7Q.jpg", "tt0035093": "https://image.tmdb.org/t/p/w500/fjPjx6FTaoTussbqoLj6OYTtUyi.jpg", "tt0036868": "https://image.tmdb.org/t/p/w500/gd5EoAU4MM57sW3vlWxJ0NMM8cV.jpg", "tt0036872": "https://image.tmdb.org/t/p/w500/838yNJnOk6iZj5YK1MoKiN2n1hw.jpg", "tt0037884": "https://image.tmdb.org/t/p/w500/yL6EJxPeYIcB9TChm56lHqXKzHC.jpg", "tt0039416": "https://image.tmdb.org/t/p/w500/aCCRbcmigPk00f34hpJuWZuvABo.jpg", "tt0040416": "https://image.tmdb.org/t/p/w500/woO9SgU2vTRMZeG0YqOLeoIqlzC.jpg", "tt0041113": "https://image.tmdb.org/t/p/w500/7o8nnvFnkekDAlIYznNUWzxQFM6.jpg", "tt0042192": "https://image.tmdb.org/t/p/w500/blBzZaatPWVuWpXEnPscMA4Xp6m.jpg", "tt0043278": "https://image.tmdb.org/t/p/w500/lyDXkvG53ldz6Cf7dbjJl7TaoP5.jpg", "tt0044672": "https://image.tmdb.org/t/p/w500/cKI0yGPRh1IlvRKKJRoMZruior8.jpg", "tt0045793": "https://image.tmdb.org/t/p/w500/sP3T6hTkTMCksUXb0wzzOgbXIfk.jpg", "tt0047296": "https://image.tmdb.org/t/p/w500/d4S8LpbCyFJsh1tGgwGQSJdGzKm.jpg", "tt0048356": "https://image.tmdb.org/t/p/w500/8tnGO5VoAQII4DbE3hozWKhV4BY.jpg", "tt0048960": "https://image.tmdb.org/t/p/w500/kk6Rrwh0toMz9tjuUHdS4O3v2Rk.jpg", "tt0050212": "https://image.tmdb.org/t/p/w500/7paXMt2e3Tr5dLmEZOGgFEn2Vo7.jpg", "tt0051658": "https://image.tmdb.org/t/p/w500/3GSuecnDr4N5ZaqTrwElSzt6eC2.jpg", "tt0052618": "https://image.tmdb.org/t/p/w500/m4WQ1dBIrEIHZNCoAjdpxwSKWyH.jpg", "tt0053604": "https://image.tmdb.org/t/p/w500/hhSRt1KKfRT0yEhEtRW3qp31JFU.jpg", "tt0055614": "https://image.tmdb.org/t/p/w500/nzCMu6D5q60i2bVrIQ0DxlRSgCZ.jpg", "tt0056172": "https://image.tmdb.org/t/p/w500/AiAm0EtDvyGqNpVoieRw4u65vD1.jpg", "tt0057590": "https://image.tmdb.org/t/p/w500/yKuZKLMhe74PJzaxYLh2s8h4P2P.jpg", "tt0058385": "https://image.tmdb.org/t/p/w500/bTXVc29lGSNclf94VIZ49W4gGKl.jpg", "tt0059742": "https://image.tmdb.org/t/p/w500/5qQTu2iGTiQ2UvyGp0beQAZ2rKx.jpg", "tt0060665": "https://image.tmdb.org/t/p/w500/kcwcqMitcnRO1SySlX1HKVn7yUV.jpg", "tt0061811": "https://image.tmdb.org/t/p/w500/qFpfALhprXmOAbA5upTNupZw8rq.jpg", "tt0063385": "https://image.tmdb.org/t/p/w500/1PdONz8NKpEVRJU9Lkcmg7F8aAQ.jpg", "tt0064665": "https://image.tmdb.org/t/p/w500/ckklq45UxUkwgHve9xItXqXr06r.jpg", "tt0066206": "https://image.tmdb.org/t/p/w500/rLM7jIEPTjj4CF7F1IrzzNjLUCu.jpg", "tt0067116": "https://image.tmdb.org/t/p/w500/pH4saPwMjhnVGwmSH6RkMaHrt3s.jpg", "tt0068646": "https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg", "tt0070735": "https://image.tmdb.org/t/p/w500/ckmYng37zey8INYf6d10cVgIG93.jpg", "tt0071562": "https://image.tmdb.org/t/p/w500/8a1lJs7mFyGhGhZZDT1azJUoQiZ.jpg", "tt0073486": "https://image.tmdb.org/t/p/w500/plsE0GBF4iZbmdnadWiomZLsy87.jpg", "tt0075148": "https://image.tmdb.org/t/p/w500/raayaQ9WTUGolsYHPWc2bGonu58.jpg", "tt0075686": "https://image.tmdb.org/t/p/w500/dEtjPywhDbAXYjoFfhBC4U9unU7.jpg", "tt0077416": "https://image.tmdb.org/t/p/w500/bbGtogDZOg09bm42KIpCXUXICkh.jpg", "tt0079417": "https://image.tmdb.org/t/p/w500/3CUP5V5SWfHSK4qvkZF7lMNyugY.jpg", "tt0081283": "https://image.tmdb.org/t/p/w500/5gQLGRmBV8XoqWgkxuRFwe3jZV7.jpg", "tt0082158": "https://image.tmdb.org/t/p/w500/qnRaum8k0HqGRml2i7OawFqUtEb.jpg", "tt0083987": "https://image.tmdb.org/t/p/w500/rOXftt7SluxskrFrvU7qFJa5zeN.jpg", "tt0086425": "https://image.tmdb.org/t/p/w500/l77DRjJuykqKMtD9GTK4YT7qKHW.jpg", "tt0086879": "https://image.tmdb.org/t/p/w500/gQRfiyfGvr1az0quaYyMram3Aqt.jpg", "tt0089755": "https://image.tmdb.org/t/p/w500/6oMKqh08TfxmvnoFR4mm1wZB67P.jpg", "tt0091763": "https://image.tmdb.org/t/p/w500/m3mmFkPQKvPZq5exmh0bDuXlD9T.jpg", "tt0093389": "https://image.tmdb.org/t/p/w500/7TILJhdeJAaEyDiwvJZMo9SQBoe.jpg", "tt0095953": "https://image.tmdb.org/t/p/w500/iTNHwO896WKkaoPtpMMS74d8VNi.jpg", "tt0097239": "https://image.tmdb.org/t/p/w500/iaCzvcY42HihFxQBTZCTKMpsI0P.jpg", "tt0099348": "https://image.tmdb.org/t/p/w500/hw0ZEHAaTqTxSXGVwUFX7uvanSA.jpg", "tt0102926": "https://image.tmdb.org/t/p/w500/uS9m8OBk1A8eM9I042bx8XXpqAq.jpg", "tt0105695": "https://image.tmdb.org/t/p/w500/54roTwbX9fltg85zjsmrooXAs12.jpg", "tt0108052": "https://image.tmdb.org/t/p/w500/sF1U4EUQS8YHUYjNl3pMGNIQyr0.jpg", "tt0109830": "https://image.tmdb.org/t/p/w500/Cw4hIUIAmSYfK9QfaUW5igp9La.jpg", "tt0112573": "https://image.tmdb.org/t/p/w500/or1gBugydmjToAEq7OZY0owwFk.jpg", "tt0116209": "https://image.tmdb.org/t/p/w500/8eHHqMg8qEYtVw8LQLygsHXSR2q.jpg", "tt0120338": "https://image.tmdb.org/t/p/w500/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg", "tt0138097": "https://image.tmdb.org/t/p/w500/zdW7jdzPi4J9KZR3TyY2jn3Xh5e.jpg", "tt0167260": "https://image.tmdb.org/t/p/w500/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg", "tt0169547": "https://image.tmdb.org/t/p/w500/wby9315QzVKdW9BonAefg8jGTTb.jpg", "tt0172495": "https://image.tmdb.org/t/p/w500/aDb548BOkFfI4nFm0kx8A3Ezh7H.jpg", "tt0268978": "https://image.tmdb.org/t/p/w500/rEIg5yJdNOt9fmX4P8gU9LeNoTQ.jpg", "tt0299658": "https://image.tmdb.org/t/p/w500/3ED8cWCXY9zkx77Sd0N5qMbsdDP.jpg", "tt0375679": "https://image.tmdb.org/t/p/w500/86BdPC6RDX88NC880pLidKn2LCj.jpg", "tt0405159": "https://image.tmdb.org/t/p/w500/jcfEqKdWF1zeyvECPqp3mkWLct2.jpg", "tt0407887": "https://image.tmdb.org/t/p/w500/nT97ifVT2J1yMQmeq20Qblg61T.jpg", "tt0477348": "https://image.tmdb.org/t/p/w500/6d5XOczc226jECq0LIX0siKtgHR.jpg", "tt0887912": "https://image.tmdb.org/t/p/w500/io2dfBJhasvGbgkCX9cCGVOiA99.jpg", "tt1010048": "https://image.tmdb.org/t/p/w500/5leCCi7ZF0CawAfM5Qo2ECKPprc.jpg", "tt1024648": "https://image.tmdb.org/t/p/w500/m5gPWFZFIp4UJFABgWyLkbXv8GX.jpg", "tt10366460": "https://image.tmdb.org/t/p/w500/BzVjmm8l23rPsijLiNLUzuQtyd.jpg", "tt1504320": "https://image.tmdb.org/t/p/w500/pVNKXVQFukBaCz6ML7GH3kiPlQP.jpg", "tt15398776": "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg", "tt1655442": "https://image.tmdb.org/t/p/w500/xYMYV8lMIeQMymuNPBvq3hOnqXw.jpg", "tt1895587": "https://image.tmdb.org/t/p/w500/8DPGG400FgaFWaqcv11n8mRd2NG.jpg", "tt2024544": "https://image.tmdb.org/t/p/w500/xdANQijuNrJaw1HA61rDccME4Tm.jpg", "tt2562232": "https://image.tmdb.org/t/p/w500/rHUg2AuIuLSIYMYFgavVwqt1jtc.jpg", "tt28607951": "https://image.tmdb.org/t/p/w500/cgXk2tNYhJZLXdBDO5DidAVzQ82.jpg", "tt30144839": "https://image.tmdb.org/t/p/w500/lbBWwxBht4JFP5PsuJ5onpMqugW.jpg", "tt4975722": "https://image.tmdb.org/t/p/w500/qLnfEmPrDjJfPyyddLJPkXmshkp.jpg", "tt5580390": "https://image.tmdb.org/t/p/w500/9zfwPffUXpBrEP26yp0q1ckXDcj.jpg", "tt6710474": "https://image.tmdb.org/t/p/w500/u68AjlvlutfEIcpmbYpKcdi09ut.jpg", "tt6751668": "https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg", "tt6966692": "https://image.tmdb.org/t/p/w500/7BsvSuDQuoqhWmU2fL7W2GOcZHU.jpg", "tt9770150": "https://image.tmdb.org/t/p/w500/8Vc5EOUEIF1EUXuX9eLFf7BvN3P.jpg"};

const data=MOVIES.map((m,i)=>({year:m[0],title:m[1],director:m[2],genre:m[3],tt:m[4],note:m[5],ceremony:98-i,poster:(POSTERS[m[4]]||null)}));
const byTt=tt=>data.find(d=>d.tt===tt);
const imdb=m=>"https://www.imdb.com/title/"+m.tt+"/";
const ord=n=>{const s=["th","st","nd","rd"],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0])};
const decadeOf=y=>Math.floor(y/10)*10+"s";
const $=s=>document.querySelector(s);

/* Era poster palettes — [background, ink] pairs per era, flat duotone */
const ERAS=[
 {max:1929,pal:[["#232323","#e8e2d0"],["#2b2620","#ece4cc"]]},
 {max:1939,pal:[["#2e2a24","#ece4cc"],["#3a2f28","#f0e6cf"],["#26262b","#e6dfc9"]]},
 {max:1949,pal:[["#1f2126","#e6dfc9"],["#33302a","#ece4cc"],["#402f24","#f0e6cf"]]},
 {max:1959,pal:[["#31555a","#f0e6cf"],["#6e3b2e","#f4ead2"],["#54503a","#f0e6cf"]]},
 {max:1969,pal:[["#7a4a21","#f4ead2"],["#4a5d23","#f0e6cf"],["#63352b","#f4ead2"]]},
 {max:1979,pal:[["#8a3b1e","#f2e3c2"],["#4e342e","#f0e6cf"],["#715c1f","#f4ead2"]]},
 {max:1989,pal:[["#26355e","#eee5cb"],["#5e2636","#f0e6cf"],["#2f4a44","#eee5cb"]]},
 {max:1999,pal:[["#37473c","#ece4cc"],["#59452c","#f4ead2"],["#3d3a52","#ece4cc"]]},
 {max:2009,pal:[["#3d4852","#e9e2cd"],["#6b4f2a","#f4ead2"],["#472f35","#eee5cb"]]},
 {max:2019,pal:[["#20242a","#eee4c8"],["#7a2e2e","#f4ead2"],["#274435","#ece4cc"]]},
 {max:2029,pal:[["#14161c","#eee4c8"],["#5c4318","#f6ecd2"],["#33231f","#f0e6cf"]]}
];
function palette(m){
  const era=ERAS.find(e=>m.year<=e.max)||ERAS[ERAS.length-1];
  let h=0; for(const c of m.title) h=(h*31+c.charCodeAt(0))>>>0;
  return era.pal[h%era.pal.length];
}
function typoPosterHTML(m){
  const p=palette(m);
  return `<div class="poster" style="--pb:${p[0]};--pc:${p[1]}">
    <div class="p-top">Best Picture &middot; ${ord(m.ceremony)} Academy Awards</div>
    <div class="p-mid"><div class="p-title">${m.title}</div><div class="p-dir">Dir. ${m.director}</div></div>
    <div class="p-year">${m.year}</div>
  </div>`;
}
/* Real poster when we have one, typographic artwork otherwise. */
function posterHTML(m){
  if(m.poster){
    return `<div class="poster poster-img" data-tt="${m.tt}">
      <img src="${m.poster}" alt="${m.title} (${m.year}) movie poster" loading="lazy" decoding="async" onerror="window.__posterFallback(this)"/>
      <div class="poster-img-cap"><span>Best Picture &middot; ${ord(m.ceremony)}</span><span>${m.year}</span></div>
    </div>`;
  }
  return typoPosterHTML(m);
}
window.__posterFallback=function(img){
  const wrap=img.closest(".poster"); if(!wrap)return;
  const m=byTt(wrap.dataset.tt); if(m)wrap.outerHTML=typoPosterHTML(m);
};

const COLLECTIONS=[
 {id:"eleven",title:"The 11-Oscar Club",blurb:"The only three films ever to win 11 Academy Awards — the all-time record haul, still unbroken.",tts:["tt0052618","tt0120338","tt0167260"]},
 {id:"bigfive",title:"The Big Five Sweeps",blurb:"The only three winners to sweep Picture, Director, Actor, Actress and Screenplay in the same night.",tts:["tt0025316","tt0073486","tt0102926"]},
 {id:"firsts",title:"Firsts & Onlys",blurb:"The first winner, the first talkie, the first British film, the only X-rated winner, the first non-English winner — and the silent comeback 84 years later.",tts:["tt0018578","tt0019729","tt0040416","tt0064665","tt6751668","tt1655442"]},
 {id:"repeat",title:"Repeat Winners",blurb:"Every film by a director who won Best Picture more than once — William Wyler's three, plus eleven directors who did it twice.",tts:["tt0035093","tt0036868","tt0052618","tt0105695","tt0405159","tt0073486","tt0086879","tt0068646","tt0071562","tt0045793","tt0060665","tt0055614","tt0059742","tt0050212","tt0056172","tt0037884","tt0053604","tt0043278","tt0051658","tt0039416","tt0047296","tt0025316","tt0030993","tt0023876","tt0026752"]}
];
const ERA_NOTES={
 "2020s":"Streaming-era winners and a return to big theatrical swings.",
 "2010s":"The decade the award went global — and genre-fluid.",
 "2000s":"Epics, musicals and the last of the studio blockbusters.",
 "1990s":"Prestige at its peak: literary adaptations and sweeping epics.",
 "1980s":"Big-canvas biopics and literary dramas dominate.",
 "1970s":"New Hollywood — directors' cinema, morally grey and electric.",
 "1960s":"Musicals and epics share the stage with sharper social dramas.",
 "1950s":"Technicolor spectacle alongside intimate post-war stories.",
 "1940s":"War, homecoming and noir shadows.",
 "1930s":"The studio system finds its voice — screwball, spectacle, prestige.",
 "1920s":"Two winners, two revolutions: the silent epic and the talkie."
};
const CHAPTER_NOTES=Object.assign({}, ERA_NOTES);

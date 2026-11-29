# Les rois un par un (Saül → Sédécias), pour la carte « מסע בני ישראל ».
# Sources : durée de règne et fait marquant d'après le Tanakh (verset cité pour chacun) ;
# dynasties d'Israël et dates de Saül, David, Salomon d'après le cours (שיעור 7). Aucune année inventée.
def L(he, fr, en, ru=None):
    d = {'he': he, 'fr': fr, 'en': en}
    if ru: d['ru'] = ru
    return d
def S(he, ref): return {'t': he, 'url': 'https://www.sefaria.org/' + ref + '?lang=he'}
L7 = {'t': 'שיעור 7 — תקופות ברזל 1-2 (קורס יובל)', 'url': 'https://drive.google.com/file/d/1dToW9bethI92Gc2bpPFlhfZZlKDtr-SS/view'}
def P(he, fr, en, la, lo): return {'name': {'he': he, 'fr': fr, 'en': en}, 'lat': la, 'lon': lo}
JER = P('ירושלים', 'Jérusalem', 'Jerusalem', 31.776, 35.235); SAM = P('שומרון', 'Samarie', 'Samaria', 32.276, 35.19)
TIR = P('תרצה', 'Tirtsa', 'Tirzah', 32.287, 35.338); SHE = P('שכם', 'Sichem', 'Shechem', 32.21, 35.28)
PEN = P('פנואל', 'Penouel', 'Penuel', 32.18, 35.73); DAN = P('דן — עגל הזהב', 'Dan — veau d’or', 'Dan — golden calf', 33.249, 35.652)
BET = P('בית אל — עגל הזהב', 'Béthel — veau d’or', 'Bethel — golden calf', 31.93, 35.22); JEZ = P('יזרעאל', 'Jezreel', 'Jezreel', 32.557, 35.33)
RG = P('רמות גלעד', 'Ramoth de Galaad', 'Ramoth-gilead', 32.43, 35.98); MEG = P('מגידו', 'Megiddo', 'Megiddo', 32.585, 35.185)
LAC = P('לכיש', 'Lakish', 'Lachish', 31.565, 34.85); ELT = P('אילת', 'Eilat', 'Elath', 29.55, 34.97)
RAMA = P('הרמה', 'Rama', 'Ramah', 31.85, 35.23); MIZ = P('המצפה', 'Mitspa', 'Mizpah', 31.885, 35.217)
GIB = P('גבתון', 'Guibbeton', 'Gibbethon', 31.88, 34.86); GATH = P('גת', 'Gat', 'Gath', 31.70, 34.85)
BSH = P('בית שמש', 'Beït-Shémesh', 'Beth-shemesh', 31.75, 34.975); DAM = P('דמשק', 'Damas', 'Damascus', 33.51, 36.29)
HAZ = P('חצור', 'Hatsor', 'Hazor', 33.017, 35.568); KIR = P('קיר חרשת', 'Kir-Hareseth', 'Kir-hareseth', 31.18, 35.70)
JRC = P('יריחו', 'Jéricho', 'Jericho', 31.87, 35.44); EZG = P('עציון גבר', 'Etsion-Guéber', 'Ezion-geber', 29.55, 34.97)
J, I, U = 'judah', 'israel', 'united'
Y = lambda n: L(f'{n} שנים' if n > 1 else 'שנה אחת', f'{n} ans' if n > 1 else '1 an', f'{n} years' if n > 1 else '1 year')
DYN = {'jeroboam': L('בית ירבעם · 928–907 לפנה״ס (לפי הקורס)', 'maison de Jéroboam · 928–907 av. J.-C. (cours)', 'House of Jeroboam · 928–907 BCE (course)'),
       'baasha': L('בית בעשא · 906–882 לפנה״ס (לפי הקורס)', 'maison de Baasha · 906–882 av. J.-C. (cours)', 'House of Baasha · 906–882 BCE (course)'),
       'omri': L('בית עמרי · 882–842 לפנה״ס (לפי הקורס)', 'maison d’Omri · 882–842 av. J.-C. (cours)', 'House of Omri · 882–842 BCE (course)'),
       'jehu': L('בית יהוא · 842–748 לפנה״ס (לפי הקורס)', 'maison de Jéhu · 842–748 av. J.-C. (cours)', 'House of Jehu · 842–748 BCE (course)'),
       'menahem': L('בית מנחם · 747–734 לפנה״ס (לפי הקורס)', 'maison de Menahem · 747–734 av. J.-C. (cours)', 'House of Menahem · 747–734 BCE (course)'),
       'none': L('ללא שושלת', 'sans dynastie', 'no dynasty'), 'david': L('בית דוד', 'maison de David', 'House of David'),
       'omriJ': L('בת בית עמרי — לא מבית דוד', 'de la maison d’Omri, pas de David', 'of the House of Omri, not David')}
def K(id, k, he, fr, en, ru, yrs, yref, state, dyn, places, fhe, ffr, fen, fref):
    return {'id': id, 'k': k, 'name': L(he, fr, en, ru), 'yrs': yrs, 'state': state, 'dyn': DYN[dyn] if dyn else None, 'places': places,
            'fact': L(fhe, ffr, fen), 'src': [S(yref[0], yref[1])] + ([S(fref[0], fref[1])] if fref and fref[1] != yref[1] else [])}
KINGS = [
 K('saul', U, 'שאול', 'Saül', 'Saul', 'Саул', L('1025–1005 לפנה״ס (לפי הקורס)', '1025–1005 av. J.-C. (cours)', '1025–1005 BCE (course)'), ('שמואל א׳ י', 'I_Samuel.10'), 'saul', None, [P('גבעה', 'Guibéa', 'Gibeah', 31.823, 35.232), P('הגלבוע', 'Guilboa', 'Gilboa', 32.45, 35.40)],
   'נמשח במצפה, מושיע את יבש גלעד ונופל בגלבוע.', 'Oint à Mitspa, sauve Yabesh de Galaad, tombe au Guilboa.', 'Anointed at Mizpah, saves Jabesh-gilead, falls on Gilboa.', ('שמואל א׳ לא', 'I_Samuel.31')),
 K('david', U, 'דוד', 'David', 'David', 'Давид', L('1004–965 לפנה״ס (לפי הקורס)', '1004–965 av. J.-C. (cours)', '1004–965 BCE (course)'), ('שמואל ב׳ ה, ד–ה', 'II_Samuel.5.4-5'), 'david', 'david', [P('חברון — 7.5 שנים', 'Hébron — 7 ans ½', 'Hebron — 7½ years', 31.53, 35.10), JER],
   'מלך בחברון שבע וחצי שנים, אחר כך בירושלים — 40 שנה בסך הכול.', 'Règne 7 ans ½ à Hébron puis à Jérusalem — 40 ans en tout.', 'Reigns 7½ years in Hebron, then in Jerusalem — 40 years in all.', None),
 K('solomon', U, 'שלמה', 'Salomon', 'Solomon', 'Соломон', L('970–928 לפנה״ס (לפי הקורס)', '970–928 av. J.-C. (cours)', '970–928 BCE (course)'), ('מלכים א׳ יא, מב', 'I_Kings.11.42'), 'solomon', 'david', [JER, P('גזר', 'Guézer', 'Gezer', 31.859, 34.92), MEG, HAZ, EZG],
   'בונה את המקדש, ובונה את חצור, מגידו וגזר; צי באילת־עציון גבר.', 'Bâtit le Temple, ainsi que Hatsor, Megiddo et Guézer ; flotte à Etsion-Guéber.', 'Builds the Temple and Hazor, Megiddo and Gezer; a fleet at Ezion-geber.', ('מלכים א׳ ט, טו', 'I_Kings.9.15')),
 K('rehoboam', J, 'רחבעם', 'Roboam', 'Rehoboam', 'Ровоам', Y(17), ('מלכים א׳ יד, כא', 'I_Kings.14.21'), 'split', 'david', [JER],
   'הממלכה מתפלגת; בשנה החמישית שלו שישק מלך מצרים עולה על ירושלים.', 'Le royaume se divise ; la 5ᵉ année, Shishak d’Égypte monte contre Jérusalem.', 'The kingdom splits; in his 5th year Shishak of Egypt comes up against Jerusalem.', ('מלכים א׳ יד, כה', 'I_Kings.14.25')),
 K('jeroboam', I, 'ירבעם', 'Jéroboam', 'Jeroboam', 'Иеровоам', Y(22), ('מלכים א׳ יד, כ', 'I_Kings.14.20'), 'split', 'jeroboam', [SHE, PEN, TIR, DAN, BET],
   'מייסד ממלכת ישראל: בונה את שכם ואת פנואל ומעמיד עגלי זהב בדן ובבית אל.', 'Fonde le royaume d’Israël : bâtit Sichem et Penouel, dresse des veaux d’or à Dan et Béthel.', 'Founds the Kingdom of Israel: builds Shechem and Penuel, sets up golden calves at Dan and Bethel.', ('מלכים א׳ יב, כה–כט', 'I_Kings.12.25-29')),
 K('abijam', J, 'אבים', 'Abiyam', 'Abijam', 'Авия', Y(3), ('מלכים א׳ טו, ב', 'I_Kings.15.2'), 'split', 'david', [JER],
   'מלחמה בין אבים לירבעם.', 'Guerre entre Abiyam et Jéroboam.', 'War between Abijam and Jeroboam.', ('מלכים א׳ טו, ז', 'I_Kings.15.7')),
 K('asa', J, 'אסא', 'Asa', 'Asa', 'Аса', Y(41), ('מלכים א׳ טו, י', 'I_Kings.15.10'), 'split', 'david', [JER, RAMA, MIZ],
   'נלחם בבעשא; משחד את בן הדד מלך ארם, ובונה את גבע ואת המצפה מאבני הרמה.', 'Combat Baasha ; achète Ben-Hadad d’Aram et bâtit Guéva et Mitspa avec les pierres de Rama.', 'Fights Baasha; pays off Ben-hadad of Aram and builds Geba and Mizpah with the stones of Ramah.', ('מלכים א׳ טו, טז–כב', 'I_Kings.15.16-22')),
 K('nadab', I, 'נדב', 'Nadab', 'Nadab', 'Надав', Y(2), ('מלכים א׳ טו, כה', 'I_Kings.15.25'), 'split', 'jeroboam', [GIB],
   'נרצח בידי בעשא בגבתון, בזמן מצור על הפלשתים.', 'Tué par Baasha à Guibbeton, pendant le siège contre les Philistins.', 'Killed by Baasha at Gibbethon while besieging the Philistines.', ('מלכים א׳ טו, כז', 'I_Kings.15.27')),
 K('baasha', I, 'בעשא', 'Baasha', 'Baasha', 'Вааса', Y(24), ('מלכים א׳ טו, לג', 'I_Kings.15.33'), 'split', 'baasha', [TIR, RAMA],
   'מושל בתרצה; בונה את הרמה כדי לחסום את יהודה.', 'Règne à Tirtsa ; fortifie Rama pour bloquer Juda.', 'Reigns at Tirzah; fortifies Ramah to block Judah.', ('מלכים א׳ טו, יז', 'I_Kings.15.17')),
 K('elah', I, 'אלה', 'Éla', 'Elah', 'Ила', Y(2), ('מלכים א׳ טז, ח', 'I_Kings.16.8'), 'split', 'baasha', [TIR],
   'נרצח בתרצה בידי זמרי, שר הרכב.', 'Tué à Tirtsa par Zimri, chef des chars.', 'Killed at Tirzah by Zimri, commander of the chariots.', ('מלכים א׳ טז, ט–י', 'I_Kings.16.9-10')),
 K('zimri', I, 'זמרי', 'Zimri', 'Zimri', 'Замврий', L('7 ימים', '7 jours', '7 days'), ('מלכים א׳ טז, טו', 'I_Kings.16.15'), 'split', 'none', [TIR],
   'שורף עליו את ארמון המלך בתרצה.', 'Incendie le palais royal sur lui à Tirtsa.', 'Burns the king’s palace over himself at Tirzah.', ('מלכים א׳ טז, יח', 'I_Kings.16.18')),
 K('omri', I, 'עמרי', 'Omri', 'Omri', 'Амврий', Y(12), ('מלכים א׳ טז, כג', 'I_Kings.16.23'), 'omri', 'omri', [TIR, SAM],
   'קונה את הר שומרון ובונה בו את הבירה החדשה.', 'Achète la colline de Samarie et y bâtit la nouvelle capitale.', 'Buys the hill of Samaria and builds the new capital there.', ('מלכים א׳ טז, כד', 'I_Kings.16.24')),
 K('ahab', I, 'אחאב', 'Achab', 'Ahab', 'Ахав', Y(22), ('מלכים א׳ טז, כט', 'I_Kings.16.29'), 'omri', 'omri', [SAM, JEZ, RG],
   'נשוי לאיזבל; כרם נבות ביזרעאל; נהרג במלחמה ברמות גלעד.', 'Époux de Jézabel ; la vigne de Naboth à Jezreel ; tué au combat à Ramoth de Galaad.', 'Married to Jezebel; Naboth’s vineyard at Jezreel; killed in battle at Ramoth-gilead.', ('מלכים א׳ כב, כט–לז', 'I_Kings.22.29-37')),
 K('jehoshaphat', J, 'יהושפט', 'Josaphat', 'Jehoshaphat', 'Иосафат', Y(25), ('מלכים א׳ כב, מב', 'I_Kings.22.42'), 'omri', 'david', [JER, EZG],
   'משלים עם מלך ישראל; ״אין מלך באדום״; אניותיו נשברות בעציון גבר.', 'Fait la paix avec Israël ; « pas de roi en Édom » ; ses navires se brisent à Etsion-Guéber.', 'Makes peace with Israel; “no king in Edom”; his ships are wrecked at Ezion-geber.', ('מלכים א׳ כב, מה–מט', 'I_Kings.22.45-49')),
 K('ahaziahI', I, 'אחזיה (ישראל)', 'Ahazia (Israël)', 'Ahaziah (Israel)', 'Охозия (Израиль)', Y(2), ('מלכים א׳ כב, נב', 'I_Kings.22.52'), 'omri', 'omri', [SAM],
   'מואב מורד בישראל אחרי מות אחאב; אחזיה נופל מן השבכה בשומרון.', 'Moab se révolte après la mort d’Achab ; Ahazia tombe du treillis à Samarie.', 'Moab rebels after Ahab’s death; Ahaziah falls through the lattice in Samaria.', ('מלכים ב׳ א, א–ב', 'II_Kings.1.1-2')),
 K('jehoramI', I, 'יהורם (ישראל)', 'Joram (Israël)', 'Jehoram (Israel)', 'Иорам (Израиль)', Y(12), ('מלכים ב׳ ג, א', 'II_Kings.3.1'), 'joram', 'omri', [SAM, KIR, JEZ],
   'יוצא עם יהושפט ומלך אדום על מואב, עד קיר חרשת; נהרג בידי יהוא.', 'Part avec Josaphat et le roi d’Édom contre Moab, jusqu’à Kir-Hareseth ; tué par Jéhu.', 'Marches with Jehoshaphat and the king of Edom against Moab, to Kir-hareseth; killed by Jehu.', ('מלכים ב׳ ג', 'II_Kings.3')),
 K('jehoramJ', J, 'יהורם (יהודה)', 'Joram (Juda)', 'Jehoram (Judah)', 'Иорам (Иудея)', Y(8), ('מלכים ב׳ ח, יז', 'II_Kings.8.17'), 'joram', 'david', [JER],
   'נשוי לעתליה בת אחאב; אדום פורק את עול יהודה ומעמיד מלך.', 'Époux d’Athalie, fille d’Achab ; Édom secoue le joug de Juda et se donne un roi.', 'Married to Athaliah, Ahab’s daughter; Edom throws off Judah and sets up a king.', ('מלכים ב׳ ח, כ', 'II_Kings.8.20')),
 K('ahaziahJ', J, 'אחזיהו (יהודה)', 'Ahazia (Juda)', 'Ahaziah (Judah)', 'Охозия (Иудея)', Y(1), ('מלכים ב׳ ח, כו', 'II_Kings.8.26'), 'joram', 'david', [JEZ, MEG],
   'נפגע בידי אנשי יהוא ומת במגידו.', 'Frappé par les hommes de Jéhu, il meurt à Megiddo.', 'Struck by Jehu’s men, he dies at Megiddo.', ('מלכים ב׳ ט, כז', 'II_Kings.9.27')),
 K('jehu', I, 'יהוא', 'Jéhu', 'Jehu', 'Ииуй', Y(28), ('מלכים ב׳ י, לו', 'II_Kings.10.36'), 'hazael', 'jehu', [JEZ, SAM],
   'מהפכה ביזרעאל: הורג את יהורם, את אחזיהו ואת איזבל. חזאל מלך ארם לוקח ממנו את כל הגלעד.', 'Coup d’État à Jezreel : tue Joram, Ahazia et Jézabel. Hazaël d’Aram lui prend tout Galaad.', 'Coup at Jezreel: kills Jehoram, Ahaziah and Jezebel. Hazael of Aram takes all Gilead from him.', ('מלכים ב׳ י, לב–לג', 'II_Kings.10.32-33')),
 K('athaliah', J, 'עתליה', 'Athalie', 'Athaliah', 'Гофолия', Y(6), ('מלכים ב׳ יא, ג', 'II_Kings.11.3'), 'hazael', 'omriJ', [JER],
   'המלכה היחידה: משמידה את זרע הממלכה; יואש התינוק מוסתר במקדש.', 'La seule reine : extermine la lignée royale ; le petit Joas est caché au Temple.', 'The only queen: destroys the royal line; baby Joash is hidden in the Temple.', ('מלכים ב׳ יא, א–ג', 'II_Kings.11.1-3')),
 K('joashJ', J, 'יהואש (יהודה)', 'Joas (Juda)', 'Jehoash (Judah)', 'Иоас (Иудея)', Y(40), ('מלכים ב׳ יב, ב', 'II_Kings.12.2'), 'hazael', 'david', [JER, GATH],
   'מחזק את בדק הבית; חזאל לוכד את גת ויואש משלם לו מאוצרות המקדש.', 'Répare le Temple ; Hazaël prend Gat et Joas le paie avec les trésors du Temple.', 'Repairs the Temple; Hazael takes Gath and Joash pays him from the Temple treasury.', ('מלכים ב׳ יב, יח–יט', 'II_Kings.12.18-19')),
 K('jehoahazI', I, 'יהואחז (ישראל)', 'Joachaz (Israël)', 'Jehoahaz (Israel)', 'Иоахаз (Израиль)', Y(17), ('מלכים ב׳ יג, א', 'II_Kings.13.1'), 'hazael', 'jehu', [SAM],
   'ישראל בידי חזאל ובן הדד; נשארים לו רק 50 פרשים, 10 רכב ו־10,000 רגלי.', 'Israël livré à Hazaël et Ben-Hadad ; il ne lui reste que 50 cavaliers, 10 chars et 10 000 fantassins.', 'Israel is given into Hazael’s and Ben-hadad’s hand; he is left with 50 horsemen, 10 chariots and 10,000 footmen.', ('מלכים ב׳ יג, ג–ז', 'II_Kings.13.3-7')),
 K('joashI', I, 'יהואש (ישראל)', 'Joas (Israël)', 'Jehoash (Israel)', 'Иоас (Израиль)', Y(16), ('מלכים ב׳ יג, י', 'II_Kings.13.10'), 'amaziah', 'jehu', [SAM, BSH],
   'מכה את בן הדד שלוש פעמים ומשיב ערים; מנצח את אמציה בבית שמש ופורץ את חומת ירושלים.', 'Bat Ben-Hadad trois fois et reprend des villes ; vainc Amatsia à Beït-Shémesh et fait une brèche dans le mur de Jérusalem.', 'Defeats Ben-hadad three times and recovers cities; beats Amaziah at Beth-shemesh and breaches Jerusalem’s wall.', ('מלכים ב׳ יד, יא–יג', 'II_Kings.14.11-13')),
 K('amaziah', J, 'אמציה', 'Amatsia', 'Amaziah', 'Амасия', Y(29), ('מלכים ב׳ יד, ב', 'II_Kings.14.2'), 'amaziah', 'david', [JER, BSH, LAC],
   'מכה את אדום בגיא המלח ותופס את הסלע; מובס בבית שמש; נרצח בלכיש.', 'Bat Édom dans la vallée du Sel et prend Séla ; vaincu à Beït-Shémesh ; assassiné à Lakish.', 'Defeats Edom in the Valley of Salt and takes Sela; beaten at Beth-shemesh; murdered at Lachish.', ('מלכים ב׳ יד, ז–יט', 'II_Kings.14.7-19')),
 K('jeroboam2', I, 'ירבעם השני', 'Jéroboam II', 'Jeroboam II', 'Иеровоам II', Y(41), ('מלכים ב׳ יד, כג', 'II_Kings.14.23'), 'jeroboam2', 'jehu', [SAM, DAM, P('חמת', 'Hamath', 'Hamath', 35.13, 36.75)],
   'משיב את גבול ישראל מלבוא חמת עד ים הערבה.', 'Rétablit la frontière d’Israël de Lebo-Hamath à la mer de la Araba.', 'Restores Israel’s border from Lebo-Hamath to the Sea of the Arabah.', ('מלכים ב׳ יד, כה', 'II_Kings.14.25')),
 K('uzziah', J, 'עוזיהו (עזריה)', 'Ozias (Azaria)', 'Uzziah (Azariah)', 'Озия (Азария)', Y(52), ('מלכים ב׳ טו, ב', 'II_Kings.15.2'), 'jeroboam2', 'david', [JER, ELT],
   'בונה את אילת ומשיבה ליהודה; בסוף ימיו מצורע ויותם בנו שופט את העם.', 'Rebâtit Eilat et la rend à Juda ; lépreux à la fin, son fils Yotam gouverne.', 'Rebuilds Elath for Judah; a leper at the end, his son Jotham governs.', ('מלכים ב׳ יד, כב', 'II_Kings.14.22')),
 K('zechariah', I, 'זכריה', 'Zacharie', 'Zechariah', 'Захария', L('6 חודשים', '6 mois', '6 months'), ('מלכים ב׳ טו, ח', 'II_Kings.15.8'), 'jeroboam2', 'jehu', [SAM],
   'נרצח בידי שלום — סוף בית יהוא, ״בני רבעים ישבו לך על כסא ישראל״.', 'Tué par Shalloum — fin de la maison de Jéhu (« tes fils jusqu’à la 4ᵉ génération »).', 'Killed by Shallum — end of the House of Jehu (“your sons to the fourth generation”).', ('מלכים ב׳ טו, י–יב', 'II_Kings.15.10-12')),
 K('shallum', I, 'שלום', 'Shalloum', 'Shallum', 'Селлум', L('חודש ימים', '1 mois', '1 month'), ('מלכים ב׳ טו, יג', 'II_Kings.15.13'), 'jeroboam2', 'none', [SAM, TIR],
   'מנחם עולה מתרצה ורוצח אותו בשומרון.', 'Menahem monte de Tirtsa et le tue à Samarie.', 'Menahem comes up from Tirzah and kills him in Samaria.', ('מלכים ב׳ טו, יד', 'II_Kings.15.14')),
 K('menahem', I, 'מנחם', 'Menahem', 'Menahem', 'Менаим', Y(10), ('מלכים ב׳ טו, יז', 'II_Kings.15.17'), 'jeroboam2', 'menahem', [SAM],
   'פול מלך אשור בא על הארץ; מנחם נותן לו אלף כיכר כסף.', 'Poul, roi d’Assyrie, vient contre le pays ; Menahem lui donne mille talents d’argent.', 'Pul king of Assyria comes against the land; Menahem gives him a thousand talents of silver.', ('מלכים ב׳ טו, יט', 'II_Kings.15.19')),
 K('pekahiah', I, 'פקחיה', 'Peqahia', 'Pekahiah', 'Факия', Y(2), ('מלכים ב׳ טו, כג', 'II_Kings.15.23'), 'jeroboam2', 'menahem', [SAM],
   'נרצח בשומרון בידי פקח בן רמליהו.', 'Tué à Samarie par Péqah fils de Remalia.', 'Killed in Samaria by Pekah son of Remaliah.', ('מלכים ב׳ טו, כה', 'II_Kings.15.25')),
 K('jotham', J, 'יותם', 'Yotam', 'Jotham', 'Иоафам', Y(16), ('מלכים ב׳ טו, לג', 'II_Kings.15.33'), 'jeroboam2', 'david', [JER],
   'בונה את השער העליון של בית ה׳.', 'Bâtit la porte haute de la maison de Dieu.', 'Builds the upper gate of the House of the LORD.', ('מלכים ב׳ טו, לה', 'II_Kings.15.35')),
 K('pekah', I, 'פקח', 'Péqah', 'Pekah', 'Факей', Y(20), ('מלכים ב׳ טו, כז', 'II_Kings.15.27'), 'tiglath', 'none', [SAM, HAZ],
   'תגלת פלאסר לוקח את הגליל, הגלעד וחצור ומגלה את תושביהם לאשור.', 'Teglath-Phalasar prend la Galilée, Galaad et Hatsor et en déporte les habitants.', 'Tiglath-pileser takes Galilee, Gilead and Hazor and deports their people to Assyria.', ('מלכים ב׳ טו, כט', 'II_Kings.15.29')),
 K('ahaz', J, 'אחז', 'Achaz', 'Ahaz', 'Ахаз', Y(16), ('מלכים ב׳ טז, ב', 'II_Kings.16.2'), 'tiglath', 'david', [JER, DAM, ELT],
   'רצין ופקח עולים על ירושלים; אחז קורא לתגלת פלאסר ונפגש עמו בדמשק; אילת אובדת.', 'Retsin et Péqah attaquent Jérusalem ; Achaz appelle Teglath-Phalasar et le rencontre à Damas ; Eilat est perdue.', 'Rezin and Pekah attack Jerusalem; Ahaz calls Tiglath-pileser and meets him in Damascus; Elath is lost.', ('מלכים ב׳ טז, ה–י', 'II_Kings.16.5-10')),
 K('hoshea', I, 'הושע', 'Osée', 'Hoshea', 'Осия', Y(9), ('מלכים ב׳ יז, א', 'II_Kings.17.1'), 'tiglath', 'none', [SAM],
   'המלך האחרון של ישראל: מורד באשור, שומרון נצורה שלוש שנים ונופלת.', 'Dernier roi d’Israël : se révolte contre l’Assyrie, Samarie assiégée trois ans tombe.', 'Last king of Israel: rebels against Assyria; Samaria, besieged three years, falls.', ('מלכים ב׳ יז, ד–ו', 'II_Kings.17.4-6')),
 K('hezekiah', J, 'חזקיהו', 'Ézéchias', 'Hezekiah', 'Езекия', Y(29), ('מלכים ב׳ יח, ב', 'II_Kings.18.2'), 'sennacherib', 'david', [JER, LAC],
   'מורד באשור; עושה את הברכה והתעלה ומביא מים לעיר; סנחריב לוכד את ערי יהודה הבצורות.', 'Se révolte contre l’Assyrie ; fait le bassin et le canal qui amène l’eau en ville ; Sennachérib prend les villes fortes de Juda.', 'Rebels against Assyria; makes the pool and the conduit bringing water into the city; Sennacherib takes Judah’s fortified cities.', ('מלכים ב׳ כ, כ', 'II_Kings.20.20')),
 K('manasseh', J, 'מנשה', 'Manassé', 'Manasseh', 'Манассия', Y(55), ('מלכים ב׳ כא, א', 'II_Kings.21.1'), 'fall', 'david', [JER],
   'המלוכה הארוכה ביותר; מחזיר את הבמות ואת פולחן הבעל.', 'Le plus long règne ; rétablit les hauts lieux et le culte de Baal.', 'The longest reign; restores the high places and Baal worship.', ('מלכים ב׳ כא, ג', 'II_Kings.21.3')),
 K('amon', J, 'אמון', 'Amon', 'Amon', 'Амон', Y(2), ('מלכים ב׳ כא, יט', 'II_Kings.21.19'), 'fall', 'david', [JER],
   'נרצח בביתו בידי עבדיו.', 'Assassiné dans sa maison par ses serviteurs.', 'Murdered in his house by his servants.', ('מלכים ב׳ כא, כג', 'II_Kings.21.23')),
 K('josiah', J, 'יאשיהו', 'Josias', 'Josiah', 'Иосия', Y(31), ('מלכים ב׳ כב, א', 'II_Kings.22.1'), 'fall', 'david', [JER, P('בית אל — המזבח נותץ', 'Béthel — l’autel détruit', 'Bethel — altar torn down', 31.93, 35.22), MEG],
   'ספר התורה נמצא במקדש; רפורמה דתית עד בית אל; נהרג במגידו מול פרעה נכו (609).', 'Le livre de la Torah est retrouvé ; réforme jusqu’à Béthel ; tué à Megiddo face à Pharaon Néko (609).', 'The book of the Torah is found; reform as far as Bethel; killed at Megiddo facing Pharaoh Necho (609).', ('מלכים ב׳ כג, טו–כט', 'II_Kings.23.15-29')),
 K('jehoahazJ', J, 'יהואחז (יהודה)', 'Joachaz (Juda)', 'Jehoahaz (Judah)', 'Иоахаз (Иудея)', L('3 חודשים', '3 mois', '3 months'), ('מלכים ב׳ כג, לא', 'II_Kings.23.31'), 'fall', 'david', [JER],
   'פרעה נכו אוסר אותו ברבלה ומעמיד את אחיו יהויקים.', 'Pharaon Néko l’emprisonne à Ribla et met son frère Joakim à sa place.', 'Pharaoh Necho imprisons him at Riblah and sets up his brother Jehoiakim.', ('מלכים ב׳ כג, לג–לד', 'II_Kings.23.33-34')),
 K('jehoiakim', J, 'יהויקים', 'Joakim', 'Jehoiakim', 'Иоаким', Y(11), ('מלכים ב׳ כג, לו', 'II_Kings.23.36'), 'babylon', 'david', [JER],
   'נבוכדנצר עולה, ויהויקים עבד לו שלוש שנים ואז מורד.', 'Nabuchodonosor monte ; Joakim le sert trois ans puis se révolte.', 'Nebuchadnezzar comes up; Jehoiakim serves him three years, then rebels.', ('מלכים ב׳ כד, א', 'II_Kings.24.1')),
 K('jehoiachin', J, 'יהויכין', 'Joachin', 'Jehoiachin', 'Иехония', L('3 חודשים', '3 mois', '3 months'), ('מלכים ב׳ כד, ח', 'II_Kings.24.8'), 'babylon', 'david', [JER],
   'גולה לבבל עם השרים והאומנים — ״גלות יהויכין״ (597).', 'Exilé à Babylone avec les princes et les artisans — « exil de Joachin » (597).', 'Exiled to Babylon with the officials and craftsmen — the “exile of Jehoiachin” (597).', ('מלכים ב׳ כד, יב–טו', 'II_Kings.24.12-15')),
 K('zedekiah', J, 'צדקיהו', 'Sédécias', 'Zedekiah', 'Седекия', Y(11), ('מלכים ב׳ כד, יח', 'II_Kings.24.18'), 'destruction', 'david', [JER, JRC],
   'מורד בבבל; ירושלים נלכדת, צדקיהו נתפס בערבות יריחו, והמקדש נשרף (586).', 'Se révolte contre Babylone ; Jérusalem est prise, Sédécias capturé dans les plaines de Jéricho, le Temple brûlé (586).', 'Rebels against Babylon; Jerusalem falls, Zedekiah is caught in the plains of Jericho, the Temple is burned (586).', ('מלכים ב׳ כה, ה–ט', 'II_Kings.25.5-9')),
]
for k in KINGS:
    k['yrs'] = k['yrs'] if isinstance(k['yrs'], dict) else k['yrs']

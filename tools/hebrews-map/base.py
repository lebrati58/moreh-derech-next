import json
R = {
 'PHIL':   [(31.92,34.69),(31.82,34.63),(31.67,34.55),(31.52,34.43),(31.25,34.28),(31.25,34.55),(31.45,34.72),(31.62,34.80),(31.78,34.83),(31.95,34.80)],
 'SHARON': [(32.83,34.97),(32.70,34.93),(32.62,34.91),(32.33,34.85),(32.05,34.75),(31.92,34.69),(31.95,34.80),(32.05,34.95),(32.30,35.00),(32.50,35.10),(32.65,35.05)],
 'GALIL':  [(32.65,35.05),(32.83,35.05),(32.92,35.15),(33.08,35.20),(33.25,35.42),(33.28,35.65),(32.90,35.63),(32.71,35.57),(32.50,35.55),(32.50,35.10)],
 'HILLN':  [(32.50,35.10),(32.50,35.55),(32.10,35.53),(31.90,35.45),(31.90,35.02),(32.05,34.95),(32.30,35.00)],
 'BENJ':   [(31.90,35.02),(31.90,35.45),(31.77,35.47),(31.75,35.05)],
 'JUDAH':  [(31.75,35.05),(31.77,35.47),(31.50,35.45),(31.20,35.40),(31.10,35.15),(31.15,34.95),(31.45,34.97),(31.65,34.98)],
 'SHEPH':  [(31.75,35.05),(31.65,34.98),(31.45,34.97),(31.15,34.95),(31.15,34.80),(31.40,34.80),(31.60,34.86),(31.78,34.86),(31.92,34.90),(31.90,35.02)],
 'GILEAD': [(32.70,35.60),(32.70,36.05),(32.10,36.05),(31.90,35.80),(31.80,35.57),(32.10,35.55),(32.45,35.58)],
 'AMMON':  [(32.10,36.05),(32.15,36.35),(31.70,36.35),(31.75,35.85),(31.90,35.80)],
 'MOAB':   [(31.78,35.58),(31.75,35.85),(31.70,36.30),(31.05,36.20),(31.05,35.55),(31.45,35.60)],
 'EDOM':   [(31.05,35.45),(31.05,36.05),(30.30,35.90),(29.60,35.10),(29.55,34.98),(30.40,35.15),(30.95,35.40)],
 'ARAM':   [(32.70,36.05),(32.90,35.66),(33.28,35.68),(33.80,35.95),(33.80,36.70),(32.70,36.60)],
 'PHOEN':  [(32.86,35.07),(32.92,35.07),(33.09,35.10),(33.27,35.19),(33.42,35.27),(33.56,35.37),(33.56,35.52),(33.25,35.40),(33.06,35.18),(32.92,35.14)],
}
def P(*k): return list(k)
def L(he,fr,en,ru): return {'he':he,'fr':fr,'en':en,'ru':ru}
NM = {
 'united': L('ממלכת ישראל המאוחדת','Royaume uni d’Israël','United Kingdom of Israel','Объединённое царство Израиль'),
 'saul':   L('ממלכת שאול','Royaume de Saül','Kingdom of Saul','Царство Саула'),
 'israel': L('ממלכת ישראל','Royaume d’Israël','Kingdom of Israel','Израильское царство'),
 'judah':  L('ממלכת יהודה','Royaume de Juda','Kingdom of Judah','Иудейское царство'),
 'phil':   L('פלשתים','Philistins','Philistines','Филистимляне'),
 'phoen':  L('פיניקים (צור וצידון)','Phéniciens (Tyr et Sidon)','Phoenicians (Tyre and Sidon)','Финикийцы (Тир и Сидон)'),
 'aram':   L('ארם','Aram','Aram','Арам'),
 'ammon':  L('עמון','Ammon','Ammon','Аммон'),
 'moab':   L('מואב','Moab','Moab','Моав'),
 'edom':   L('אדום','Édom','Edom','Эдом'),
 'assyria':L('אשור','Assyrie','Assyria','Ассирия'),
 'babylon':L('בבל','Babylone','Babylon','Вавилон'),
}
C = {'saul':'#9887ef','united':'#9887ef','israel':'#338ced','judah':'#d28e05','phil':'#e76624','phoen':'#00a888','aram':'#e24d8b','ammon':'#8a94b8','moab':'#8a94b8','edom':'#8a94b8','assyria':'#c8333a','babylon':'#c8333a'}
def pol(k, regs, st='own', name=None, sub=None):
    d = {'k':k,'r':regs,'st':st,'c':C[k],'name':name or NM[k]}
    if sub: d['sub']=sub
    return d
VAS = L('כפופה','vassal','vassal','вассал')
CAP = lambda he,fr,en,ru,la,lo: {'name':L(he,fr,en,ru),'lat':la,'lon':lo}
JER = CAP('ירושלים','Jérusalem','Jerusalem','Иерусалим',31.776,35.235)
SAM = CAP('שומרון','Samarie','Samaria','Самария',32.276,35.19)
GIB = CAP('גבעה','Guibéa','Gibeah','Гива',31.823,35.232)
SHE = CAP('שכם / תרצה','Sichem / Tirtsa','Shechem / Tirzah','Сихем / Фирца',32.21,35.28)
LAC = CAP('לכיש','Lakish','Lachish','Лахиш',31.565,34.85)
GIL = CAP('הגלבוע','Guilboa','Gilboa','Гелвуй',32.45,35.40)
L7 = {'t':'שיעור 7 — תקופות ברזל 1-2 (קורס יובל)','url':'https://drive.google.com/file/d/1dToW9bethI92Gc2bpPFlhfZZlKDtr-SS/view'}
SUM = {'t':'תקציר מאורגן — תקופת הברזל / בית ראשון','url':'https://drive.google.com/file/d/1bxuOGBJZXUgFMUo9JKln0d1JatIiTPUs/view'}
def V(he, ref): return {'t':he,'url':'https://www.sefaria.org/'+ref+'?lang=he'}
S = [
 {'id':'saul','year':-1025,'yt':L('1025–1005 לפנה״ס','1025–1005 av. J.-C.','1025–1005 BCE','1025–1005 до н. э.'),
  'title':L('שאול — המלך הראשון','Saül, le premier roi','Saul, the first king','Саул, первый царь'),
  'text':L('שאול, בן שבט בנימין, מלך ראשון על כל השבטים. מושיע את יבש גלעד מבני עמון; נאבק בפלשתים שחודרים לפנים הארץ, ונופל עם בניו בקרב הגלבוע.',
           'Saül, de la tribu de Benjamin, premier roi de toutes les tribus. Il sauve Yabesh de Galaad des Ammonites, combat les Philistins qui pénètrent dans le pays et meurt avec ses fils au mont Guilboa.',
           'Saul of Benjamin, first king over all the tribes. He rescues Jabesh-Gilead from Ammon, fights the Philistines pushing inland, and falls with his sons on Mount Gilboa.',
           'Саул из колена Вениамина — первый царь всех колен. Спасает Иавис Галаадский от аммонитян, воюет с филистимлянами и гибнет с сыновьями на Гелвуе.'),
  'chg':[L('הגלעד, יזרעאל, אפרים ובנימין — מלכות איש בושת אחרי שאול','Galaad, Jezreel, Éphraïm et Benjamin : le royaume d’Ishboshet après Saül','Gilead, Jezreel, Ephraim and Benjamin: Ish-bosheth’s realm after Saul','Галаад, Изреель, Ефрем и Вениамин — царство Иевосфея после Саула'),
         L('הפלשתים במישור החוף ובשפלה (גת, עקרון), מתרכזים באפק','Les Philistins tiennent la côte et la Shéfélah (Gat, Ékron) et se rassemblent à Afek','Philistines hold the coast and Shephelah (Gath, Ekron), massing at Aphek','Филистимляне на побережье и в Шфеле (Гат, Экрон), собираются в Афеке')],
  'pol':[pol('saul',P('HILLN','BENJ','GILEAD','JUDAH')),pol('phil',P('PHIL','SHEPH'),'enemy'),pol('phoen',P('PHOEN'),'other'),pol('ammon',P('AMMON'),'enemy'),pol('moab',P('MOAB'),'other'),pol('edom',P('EDOM'),'other'),pol('aram',P('ARAM'),'other')],
  'caps':[GIB,GIL],'src':[L7,V('שמואל א׳ יא — יבש גלעד','I_Samuel.11'),V('שמואל א׳ לא — הגלבוע','I_Samuel.31'),V('שמואל ב׳ ב, ט — מלכות איש בושת','II_Samuel.2.9')]},
 {'id':'david','year':-1004,'yt':L('1004–965 לפנה״ס','1004–965 av. J.-C.','1004–965 BCE','1004–965 до н. э.'),
  'title':L('דוד — מלך כובש','David, le roi conquérant','David, the conquering king','Давид, царь-завоеватель'),
  'text':L('שבע וחצי שנים מלך על יהודה, אחר כך על כל ישראל. לוכד את מצודת ציון והופך את ירושלים לבירה, ומרחיב את הממלכה צפונה, מזרחה ודרומה: ארם, עמון, מואב, אדום והפלשתים.',
           'Roi de Juda sept ans et demi, puis de tout Israël. Il prend la forteresse de Sion, fait de Jérusalem sa capitale et étend le royaume au nord, à l’est et au sud : Aram, Ammon, Moab, Édom et les Philistins.',
           'King of Judah for seven and a half years, then of all Israel. He takes the stronghold of Zion, makes Jerusalem the capital and extends the kingdom north, east and south: Aram, Ammon, Moab, Edom and the Philistines.',
           'Семь с половиной лет царь Иудеи, затем всего Израиля. Берёт крепость Сион, делает Иерусалим столицей и расширяет царство: Арам, Аммон, Моав, Эдом, филистимляне.'),
  'chg':[L('+ הגליל ומישור החוף; בירה חדשה: ירושלים','+ la Galilée et la plaine côtière ; nouvelle capitale : Jérusalem','+ Galilee and the coastal plain; new capital: Jerusalem','+ Галилея и прибрежная равнина; новая столица — Иерусалим'),
         L('ארם, עמון, מואב, אדום והפלשתים — כפופים לדוד','Aram, Ammon, Moab, Édom et les Philistins deviennent vassaux','Aram, Ammon, Moab, Edom and the Philistines become vassals','Арам, Аммон, Моав, Эдом и филистимляне — вассалы')],
  'pol':[pol('united',P('HILLN','BENJ','JUDAH','SHEPH','GILEAD','GALIL','SHARON')),pol('phil',P('PHIL'),'vassal',sub=VAS),pol('aram',P('ARAM'),'vassal',sub=VAS),pol('ammon',P('AMMON'),'vassal',sub=VAS),pol('moab',P('MOAB'),'vassal',sub=VAS),pol('edom',P('EDOM'),'vassal',sub=VAS),pol('phoen',P('PHOEN'),'other')],
  'caps':[JER],'src':[L7,V('שמואל ב׳ ה — מצודת ציון','II_Samuel.5'),V('שמואל ב׳ ח — מלחמות דוד','II_Samuel.8')]},
 {'id':'solomon','year':-970,'yt':L('970–928 לפנה״ס','970–928 av. J.-C.','970–928 BCE','970–928 до н. э.'),
  'title':L('שלמה — מלך בונה','Salomon, le roi bâtisseur','Solomon, the builder king','Соломон, царь-строитель'),
  'text':L('בונה את בית המקדש ומרחיב את ירושלים אל הר המוריה. גזר ניתנת לו בנישואיו לבת פרעה. מחלק את הארץ ל־12 מחוזות כלכליים שאינם חופפים את נחלות השבטים.',
           'Il bâtit le Temple et étend Jérusalem jusqu’au mont Moriah. Guézer lui est donnée par son mariage avec la fille de Pharaon. Il divise le pays en 12 districts économiques qui ne suivent pas les territoires des tribus.',
           'He builds the Temple and extends Jerusalem to Mount Moriah. Gezer comes to him through his marriage to Pharaoh’s daughter. He divides the land into 12 economic districts that ignore tribal territories.',
           'Строит Храм и расширяет Иерусалим до горы Мориа. Гезер получает как приданое дочери фараона. Делит страну на 12 хозяйственных округов поверх границ колен.'),
  'chg':[L('+ גזר (מתנת פרעה)','+ Guézer (don de Pharaon)','+ Gezer (gift of Pharaoh)','+ Гезер (дар фараона)'),
         L('12 מחוזות במקום נחלות השבטים','12 districts à la place des tribus','12 districts instead of tribal lands','12 округов вместо земель колен')],
  'pol':[pol('united',P('HILLN','BENJ','JUDAH','SHEPH','GILEAD','GALIL','SHARON')),pol('phil',P('PHIL'),'vassal',sub=VAS),pol('aram',P('ARAM'),'vassal',sub=VAS),pol('ammon',P('AMMON'),'vassal',sub=VAS),pol('moab',P('MOAB'),'vassal',sub=VAS),pol('edom',P('EDOM'),'vassal',sub=VAS),pol('phoen',P('PHOEN'),'other')],
  'caps':[JER,CAP('גזר','Guézer','Gezer','Гезер',31.859,34.92)],'src':[L7,V('מלכים א׳ ד, ז — 12 הנציבים','I_Kings.4.7'),V('מלכים א׳ ה, א–ד — מתפסח ועד עזה','I_Kings.5.1-4'),V('מלכים א׳ ט, טז — גזר','I_Kings.9.16')]},
 {'id':'split','year':-928,'yt':L('928 לפנה״ס','928 av. J.-C.','928 BCE','928 до н. э.'),
  'title':L('פילוג הממלכה','Le schisme','The kingdom splits','Раскол царства'),
  'text':L('אחרי מות שלמה ירבעם מורד ברחבעם: בצפון קמה ממלכת ישראל (בירות: שכם, פנואל, תרצה; מקדשים בדן ובבית אל), בדרום ממלכת יהודה של בית דוד וירושלים. ב־925 בערך עולה שישק מלך מצרים על שתיהן.',
           'À la mort de Salomon, Jéroboam se révolte contre Roboam : au nord naît le royaume d’Israël (capitales Sichem, Penouel, Tirtsa ; sanctuaires à Dan et Béthel), au sud le royaume de Juda, de la maison de David, avec Jérusalem. Vers 925, Shishak d’Égypte attaque les deux.',
           'After Solomon dies, Jeroboam rebels against Rehoboam: the Kingdom of Israel rises in the north (capitals Shechem, Penuel, Tirzah; shrines at Dan and Bethel), the Kingdom of Judah of the House of David in the south with Jerusalem. Around 925 Shishak of Egypt attacks both.',
           'После смерти Соломона Иеровоам восстаёт против Ровоама: на севере — Израиль (столицы Сихем, Пенуэл, Фирца; святилища в Дане и Вефиле), на юге — Иудея дома Давида с Иерусалимом. Около 925 г. Шешонк Египетский нападает на оба царства.'),
  'chg':[L('10 שבטים בצפון ← ממלכת ישראל','10 tribus au nord → royaume d’Israël','10 northern tribes → Kingdom of Israel','10 северных колен → Израиль'),
         L('יהודה ובנימין ← ממלכת יהודה','Juda et Benjamin → royaume de Juda','Judah and Benjamin → Kingdom of Judah','Иуда и Вениамин → Иудея'),
         L('העמים הכפופים משתחררים','Les peuples vassaux se libèrent','The vassal peoples break away','Вассалы освобождаются')],
  'pol':[pol('israel',P('HILLN','GALIL','SHARON','GILEAD')),pol('judah',P('BENJ','JUDAH','SHEPH')),pol('phil',P('PHIL'),'other'),pol('aram',P('ARAM'),'other'),pol('ammon',P('AMMON'),'other'),pol('moab',P('MOAB'),'other'),pol('edom',P('EDOM'),'other'),pol('phoen',P('PHOEN'),'other')],
  'caps':[JER,SHE],'src':[L7,SUM,V('מלכים א׳ יב — הפילוג','I_Kings.12')]},
 {'id':'omri','year':-853,'yt':L('882–842 לפנה״ס','882–842 av. J.-C.','882–842 BCE','882–842 до н. э.'),
  'title':L('בית עמרי — שומרון ואחאב','La maison d’Omri : Samarie et Achab','House of Omri: Samaria and Ahab','Дом Амврия: Самария и Ахав'),
  'text':L('עמרי קובע את הבירה בשומרון. אחאב מוביל ב־853 ברית מלכים בקרב קרקר מול שלמנאסר השלישי. מואב כפופה לישראל, עד שמישע מורד — כך מספרת מצבת מישע, שמזכירה את עמרי ובנו.',
           'Omri fixe la capitale à Samarie. En 853, Achab mène une coalition de rois à Qarqar contre Salmanazar III. Moab est soumis à Israël jusqu’à la révolte de Mésha, racontée par la stèle de Mésha qui cite Omri et son fils.',
           'Omri sets the capital at Samaria. In 853 Ahab leads a coalition of kings at Qarqar against Shalmaneser III. Moab is subject to Israel until Mesha rebels, as the Mesha Stele, which names Omri and his son, tells.',
           'Амврий делает столицей Самарию. В 853 г. Ахав возглавляет коалицию царей при Каркаре против Салманасара III. Моав подчинён Израилю до восстания Меши (стела Меши называет Амврия и его сына).'),
  'chg':[L('בירה חדשה לישראל: שומרון','Nouvelle capitale d’Israël : Samarie','New capital of Israel: Samaria','Новая столица Израиля — Самария'),
         L('מואב כפופה לישראל, עד מרד מישע','Moab soumis à Israël, jusqu’à la révolte de Mésha','Moab subject to Israel until Mesha’s revolt','Моав подчинён Израилю до восстания Меши')],
  'pol':[pol('israel',P('HILLN','GALIL','SHARON','GILEAD')),pol('moab',P('MOAB'),'vassal',sub=L('כפופה לישראל','vassal d’Israël','vassal of Israel','вассал Израиля')),pol('judah',P('BENJ','JUDAH','SHEPH')),pol('phil',P('PHIL'),'other'),pol('aram',P('ARAM'),'other'),pol('ammon',P('AMMON'),'other'),pol('edom',P('EDOM'),'other'),pol('phoen',P('PHOEN'),'other')],
  'caps':[JER,SAM],'src':[L7,SUM,V('מלכים א׳ טז, כד — שומרון','I_Kings.16.24'),V('מלכים ב׳ ג, ד–ה — מרד מישע','II_Kings.3.4-5')]},
 {'id':'tiglath','year':-732,'yt':L('732 לפנה״ס','732 av. J.-C.','732 BCE','732 до н. э.'),
  'title':L('תגלת פלאסר השלישי','Teglath-Phalasar III','Tiglath-Pileser III','Тиглатпаласар III'),
  'text':L('מלך אשור כובש את הגליל ואת חוף הכרמל והשרון ומגלה חלק מתושבי ישראל. הרי שומרון נשארים מובלעת — כל מה שנשאר מממלכת ישראל.',
           'Le roi d’Assyrie conquiert la Galilée et la côte du Carmel et du Sharon et déporte une partie des habitants d’Israël. Les monts de Samarie restent une enclave : tout ce qui reste du royaume d’Israël.',
           'The king of Assyria conquers Galilee and the Carmel and Sharon coast and deports part of Israel’s people. The hills of Samaria remain an enclave — all that is left of the Kingdom of Israel.',
           'Ассирийский царь захватывает Галилею и побережье Кармеля и Шарона, угоняет часть израильтян. Горы Самарии остаются анклавом — всё, что осталось от Израиля.'),
  'chg':[L('− הגליל, החוף והגלעד ← אשור','− la Galilée, la côte et Galaad → Assyrie','− Galilee, the coast and Gilead → Assyria','− Галилея, побережье и Галаад → Ассирия'),
         L('ישראל = מובלעת הרי שומרון','Israël = l’enclave des monts de Samarie','Israel = the Samaria hills enclave','Израиль = анклав гор Самарии')],
  'pol':[pol('israel',P('HILLN')),pol('assyria',P('GALIL','SHARON','GILEAD','ARAM'),'empire'),pol('judah',P('BENJ','JUDAH','SHEPH')),pol('phil',P('PHIL'),'other'),pol('ammon',P('AMMON'),'other'),pol('moab',P('MOAB'),'other'),pol('edom',P('EDOM'),'other'),pol('phoen',P('PHOEN'),'other')],
  'caps':[JER,SAM],'src':[SUM,V('מלכים ב׳ טו, כט — גלות הגליל','II_Kings.15.29')]},
 {'id':'fall','year':-722,'yt':L('722 לפנה״ס','722 av. J.-C.','722 BCE','722 до н. э.'),
  'title':L('חורבן ממלכת ישראל','La chute du royaume d’Israël','The fall of the Kingdom of Israel','Падение Израильского царства'),
  'text':L('סרגון מלך אשור כובש את שומרון, מגלה את תושבי ישראל ומביא במקומם עמים אחרים. יהודה נשארת לבדה.',
           'Sargon d’Assyrie prend Samarie, déporte les habitants d’Israël et installe d’autres peuples à leur place. Juda reste seul.',
           'Sargon of Assyria takes Samaria, deports Israel’s people and brings in other peoples. Judah is left alone.',
           'Саргон Ассирийский берёт Самарию, угоняет израильтян и поселяет другие народы. Иудея остаётся одна.'),
  'chg':[L('− ממלכת ישראל נעלמת ← אשור','− le royaume d’Israël disparaît → Assyrie','− the Kingdom of Israel disappears → Assyria','− Израиль исчезает → Ассирия')],
  'pol':[pol('assyria',P('HILLN','GALIL','SHARON','GILEAD','ARAM'),'empire'),pol('judah',P('BENJ','JUDAH','SHEPH')),pol('phil',P('PHIL'),'other'),pol('ammon',P('AMMON'),'other'),pol('moab',P('MOAB'),'other'),pol('edom',P('EDOM'),'other'),pol('phoen',P('PHOEN'),'other')],
  'caps':[JER],'src':[L7,SUM,V('מלכים ב׳ יז, ו','II_Kings.17.6')]},
 {'id':'sennacherib','year':-701,'yt':L('701 לפנה״ס','701 av. J.-C.','701 BCE','701 до н. э.'),
  'title':L('מסע סנחריב','La campagne de Sennachérib','Sennacherib’s campaign','Поход Синаххериба'),
  'text':L('סנחריב מלך אשור מחריב את ערי השפלה, ובהן לכיש (״מנסרת סנחריב״). ירושלים לא נכבשת; חזקיהו משלם מס.',
           'Sennachérib d’Assyrie détruit les villes de la Shéfélah, dont Lakish (le « prisme de Sennachérib »). Jérusalem n’est pas prise ; Ézéchias paie tribut.',
           'Sennacherib of Assyria destroys the cities of the Shephelah, Lachish among them (the “Sennacherib Prism”). Jerusalem is not taken; Hezekiah pays tribute.',
           'Синаххериб разрушает города Шфелы, в том числе Лахиш («призма Синаххериба»). Иерусалим не взят; Езекия платит дань.'),
  'chg':[L('− ערי השפלה חרבות','− les villes de la Shéfélah sont détruites','− the Shephelah cities are destroyed','− города Шфелы разрушены'),
         L('ירושלים עומדת','Jérusalem tient','Jerusalem holds','Иерусалим устоял')],
  'pol':[pol('assyria',P('HILLN','GALIL','SHARON','GILEAD','ARAM'),'empire'),pol('judah',P('BENJ','JUDAH')),pol('judah',P('SHEPH'),'ruined',name=L('השפלה — ערים חרבות','Shéfélah — villes détruites','Shephelah — cities destroyed','Шфела — разрушенные города')),pol('phil',P('PHIL'),'other'),pol('ammon',P('AMMON'),'other'),pol('moab',P('MOAB'),'other'),pol('edom',P('EDOM'),'other'),pol('phoen',P('PHOEN'),'other')],
  'caps':[JER,LAC],'src':[SUM,V('מלכים ב׳ יח, יג–יד','II_Kings.18.13-14')]},
 {'id':'destruction','year':-586,'yt':L('586 לפנה״ס','586 av. J.-C.','586 BCE','586 до н. э.'),
  'title':L('חורבן בית ראשון','La destruction du Premier Temple','Destruction of the First Temple','Разрушение Первого Храма'),
  'text':L('אשור נופלת ובבל עולה. נבוכדנצר מכפיף את האזור (604), מגלה את יהויכין (597), ובמסעו השלישי מחריב את ירושלים ואת בית המקדש ומגלה את צדקיהו.',
           'L’Assyrie tombe, Babylone monte. Nabuchodonosor soumet la région (604), exile Joachin (597), puis lors de sa troisième campagne détruit Jérusalem et le Temple et exile Sédécias.',
           'Assyria falls and Babylon rises. Nebuchadnezzar subdues the region (604), exiles Jehoiachin (597), and on his third campaign destroys Jerusalem and the Temple and exiles Zedekiah.',
           'Ассирия падает, Вавилон возвышается. Навуходоносор подчиняет край (604), уводит Иехонию (597), а в третьем походе разрушает Иерусалим и Храм и уводит Седекию.'),
  'chg':[L('− ממלכת יהודה נעלמת ← בבל','− le royaume de Juda disparaît → Babylone','− the Kingdom of Judah disappears → Babylon','− Иудея исчезает → Вавилон')],
  'pol':[pol('babylon',P('HILLN','GALIL','SHARON','GILEAD','ARAM','BENJ','JUDAH','SHEPH','PHIL','PHOEN'),'empire'),pol('ammon',P('AMMON'),'other'),pol('moab',P('MOAB'),'other'),pol('edom',P('EDOM'),'other')],
  'caps':[JER],'src':[SUM,V('מלכים ב׳ כה','II_Kings.25')]},
]
GEO = {
 'coast':[(31.0,34.15),(31.25,34.28),(31.52,34.43),(31.67,34.55),(31.82,34.63),(31.92,34.69),(32.05,34.75),(32.33,34.85),(32.62,34.91),(32.70,34.93),(32.83,34.97),(32.82,35.02),(32.86,35.07),(32.92,35.07),(33.09,35.10),(33.27,35.19),(33.42,35.27),(33.56,35.37),(33.9,35.48)],
 'kinneret':[(32.89,35.59),(32.88,35.63),(32.80,35.65),(32.72,35.63),(32.71,35.58),(32.78,35.52),(32.85,35.53)],
 'deadsea':[(31.77,35.50),(31.77,35.57),(31.45,35.58),(31.20,35.48),(31.05,35.42),(31.10,35.38),(31.30,35.40),(31.50,35.47)],
 'jordan':[(33.25,35.63),(33.05,35.62),(32.90,35.62),(32.89,35.59)],
 'jordan2':[(32.71,35.57),(32.45,35.56),(32.10,35.52),(31.77,35.55)],
}
out = {'note':'Tracés schématiques : régions approximatives reliant des lieux connus ; les étendues suivent le cours (שיעור 7, תקציר ברזל) et les versets cités. Ne pas lire comme des frontières exactes.',
       'regions':R,'geo':GEO,'steps':S,'colors':C}



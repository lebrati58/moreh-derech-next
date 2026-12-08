# Construit public/kingdoms/hebrews.json (carte « מסע בני ישראל »). Usage : python3 tools/hebrews-map/build.py
import json, runpy, os
g = runpy.run_path(os.path.join(os.path.dirname(os.path.abspath(__file__)),'base.py'))
R, S_KINGS, GEO, C, NM, L, pol, V, CAP, L7, SUM = (g[k] for k in ['R','S','GEO','C','NM','L','pol','V','CAP','L7','SUM'])
BRZ = {'t':'תקציר מאורגן — תקופת הברונזה (״ימי האבות״)','url':'https://docs.google.com/document/d/1cztVGOQtoRe111PzOsJyxcBFhmXjeyOz50JzRO9EUuo/edit'}
TRIBE = {
 'asher':   ('אשר','Asher','Asher','Асир','#00a888',[(32.86,35.07),(33.09,35.10),(33.12,35.24),(32.92,35.25),(32.80,35.13)]),
 'naphtali':('נפתלי','Nephtali','Naphtali','Неффалим','#338ced',[(33.12,35.24),(33.28,35.45),(33.28,35.65),(32.90,35.63),(32.75,35.52),(32.85,35.38),(32.92,35.25)]),
 'zebulun': ('זבולון','Zabulon','Zebulun','Завулон','#d28e05',[(32.80,35.13),(32.92,35.25),(32.85,35.38),(32.70,35.38),(32.62,35.25),(32.68,35.15)]),
 'issachar':('יששכר','Issacar','Issachar','Иссахар','#e24d8b',[(32.70,35.38),(32.85,35.38),(32.75,35.52),(32.71,35.57),(32.50,35.55),(32.52,35.30),(32.62,35.25)]),
 'manasseh':('מנשה','Manassé','Manasseh','Манассия','#9887ef',[(32.68,35.15),(32.62,35.25),(32.52,35.30),(32.50,35.55),(32.20,35.53),(32.15,35.20),(32.25,34.85),(32.62,34.91),(32.70,34.93),(32.83,34.97),(32.80,35.13)]),
 'manassehE':('חצי שבט מנשה','Demi-tribu de Manassé','Half-tribe of Manasseh','Полколена Манассии','#9887ef',[(32.70,35.60),(33.10,35.70),(33.10,36.20),(32.40,36.10),(32.40,35.58)]),
 'ephraim': ('אפרים','Éphraïm','Ephraim','Ефрем','#e76624',[(32.15,35.20),(32.20,35.53),(31.95,35.50),(31.88,35.10),(31.98,34.95),(32.05,34.80),(32.25,34.85)]),
 'dan':     ('דן','Dan','Dan','Дан','#c8333a',[(32.05,34.75),(32.05,34.80),(31.98,34.95),(31.80,35.02),(31.75,34.90),(31.85,34.68),(31.92,34.69)]),
 'benjamin':('בנימין','Benjamin','Benjamin','Вениамин','#0aac23',[(31.88,35.10),(31.95,35.50),(31.77,35.47),(31.78,35.15)]),
 'judah':   ('יהודה','Juda','Judah','Иуда','#d28e05',[(31.78,35.15),(31.77,35.47),(31.50,35.45),(31.20,35.40),(31.10,35.15),(31.20,34.80),(31.45,34.55),(31.75,34.90),(31.80,35.02)]),
 'simeon':  ('שמעון','Siméon','Simeon','Симеон','#8a94b8',[(31.32,34.68),(31.32,35.05),(31.10,35.05),(31.12,34.75)]),
 'reuben':  ('ראובן','Ruben','Reuben','Рувим','#e24d8b',[(31.80,35.58),(31.80,35.90),(31.45,35.90),(31.45,35.60)]),
 'gad':     ('גד','Gad','Gad','Гад','#338ced',[(32.40,35.58),(32.40,35.95),(31.80,35.90),(31.80,35.58),(32.10,35.55)]),
}
for k,(he,fr,en,ru,c,pts) in TRIBE.items(): R['T_'+k]=pts; C['t_'+k]=c; NM['t_'+k]=L(he,fr,en,ru)
def tribes(st='own'):
    return [{'k':'t_'+k,'r':['T_'+k],'st':st,'c':C['t_'+k],'name':NM['t_'+k]} for k in TRIBE]
C['hebrews']='#9887ef'; NM['hebrews']=L('בני ישראל','les Hébreux','the Israelites','израильтяне')
C['egypt']='#e76624'; NM['egypt']=L('מצרים','Égypte','Egypt','Египет')
C['canaan']='#8a94b8'; NM['canaan']=L('כנען','Canaan','Canaan','Ханаан')
R['CANAAN']=[(33.28,35.20),(33.28,35.65),(32.71,35.57),(31.77,35.50),(31.05,35.40),(31.10,34.90),(31.25,34.28),(31.52,34.43),(31.82,34.63),(32.05,34.75),(32.62,34.91),(32.83,34.97),(32.92,35.07),(33.09,35.10)]
R['TRANS']=[(32.70,35.60),(33.10,35.70),(33.10,36.20),(32.40,36.10),(31.45,35.90),(31.45,35.60),(31.80,35.57),(32.10,35.55)]
def P(n,he,fr,en,ru,la,lo): return {'name':L(he,fr,en,ru),'lat':la,'lon':lo}
UR=P('ur','אור כשדים','Ur','Ur','Ур',30.96,46.10); HAR=P('haran','חרן','Harran','Haran','Харран',36.86,39.03)
SHE=P('she','שכם','Sichem','Shechem','Сихем',32.21,35.28); BET=P('bet','בית אל','Béthel','Bethel','Вефиль',31.93,35.22)
HEB=P('heb','חברון','Hébron','Hebron','Хеврон',31.53,35.10); BS=P('bs','באר שבע','Beer-Sheva','Beersheba','Беэр-Шева',31.245,34.84)
EGY=P('egy','מצרים','Égypte','Egypt','Египет',30.85,31.40); PEN=P('pen','פנואל — מעבר יבוק','Penouel, gué du Yabboq','Penuel, ford of the Jabbok','Пенуэл, брод Иавока',32.18,35.73)
SUK=P('suk','סוכות','Soukkot','Succoth','Сокхоф',32.19,35.62); BLH=P('blh','בית לחם — קבר רחל','Bethléem, tombe de Rachel','Bethlehem, Rachel’s tomb','Вифлеем, гробница Рахили',31.72,35.20)
DOT=P('dot','דותן','Dothan','Dothan','Дофан',32.42,35.24); GOS=P('gos','ארץ גושן','Pays de Goshen','Land of Goshen','Земля Гесем',30.58,31.95)
RAM=P('ram','רעמסס','Ramsès','Rameses','Раамсес',30.80,31.83); SUKE=P('suke','סוכות (מצרים)','Soukkot (Égypte)','Succoth (Egypt)','Сокхоф (Египет)',30.55,32.10)
SEA=P('sea','ים סוף — מקום המעבר אינו ידוע','Mer des Joncs — lieu du passage inconnu','Sea of Reeds — crossing site unknown','Чермное море — место перехода неизвестно',30.0,32.58)
SIN=P('sin','הר סיני — לפי המסורת (ג׳בל מוסא)','Mont Sinaï — selon la tradition (Djebel Moussa)','Mount Sinai — by tradition (Jebel Musa)','Гора Синай — по преданию (Джебель-Муса)',28.54,33.97)
KAD=P('kad','קדש ברנע','Qadesh-Barnéa','Kadesh-Barnea','Кадес-Варни',30.65,34.42); EZG=P('ezg','עציון גבר','Etsion-Guéber','Ezion-Geber','Ецион-Гавер',29.55,34.97)
ARN=P('arn','נחל ארנון','Arnon','Arnon','Арнон',31.45,35.78); NEB=P('neb','הר נבו — מות משה','Mont Nébo — mort de Moïse','Mount Nebo — death of Moses','Гора Нево — смерть Моисея',31.77,35.73)
ARV=P('arv','ערבות מואב','Plaines de Moab','Plains of Moab','Равнины Моава',31.83,35.62)
GLG=P('glg','גלגל — מעבר הירדן','Guilgal — passage du Jourdain','Gilgal — crossing the Jordan','Гилгал — переход Иордана',31.85,35.50)
JRC=P('jrc','יריחו','Jéricho','Jericho','Иерихон',31.87,35.44); AI=P('ai','העי','Aï','Ai','Гай',31.92,35.26)
GBN=P('gbn','גבעון','Gabaon','Gibeon','Гаваон',31.85,35.18); LCH=P('lch','לכיש','Lakish','Lachish','Лахиш',31.565,34.85)
MRM=P('mrm','מי מרום','Eaux de Mérom','Waters of Merom','Воды Меромские',33.00,35.43); HZR=P('hzr','חצור','Hatsor','Hazor','Асор',33.017,35.568)
def rt(c, *pts): return {'c':c,'pts':[[p['lat'],p['lon']] for p in pts]}
TR = 'trad'
WIDE=[28.9,29.6,37.4,47.6]; NEAR=[30.75,34.15,33.45,36.5]
ST = [
 {'id':'abraham','era':0,'kind':TR,'year':-1800,'view':WIDE,'yt':L('ימי האבות — הברונזה התיכונה (לפי הקורס)','Temps des patriarches — Bronze moyen (selon le cours)','Age of the patriarchs — Middle Bronze (per the course)','Эпоха праотцев — средняя бронза (по курсу)'),
  'title':L('אברהם — לך לך','Abraham : « Va pour toi »','Abraham: “Go forth”','Авраам: «Пойди»'),
  'text':L('תרח ואברם יוצאים מאור כשדים לחרן; אברם ממשיך לכנען — שכם, בית אל — יורד למצרים בזמן רעב, חוזר ומתיישב בחברון ובבאר שבע.',
           'Térah et Abram quittent Ur pour Harran ; Abram continue vers Canaan (Sichem, Béthel), descend en Égypte lors d’une famine, revient et s’installe à Hébron et Beer-Sheva.',
           'Terah and Abram leave Ur for Haran; Abram goes on to Canaan (Shechem, Bethel), goes down to Egypt in a famine, returns and settles at Hebron and Beersheba.',
           'Фарра и Аврам уходят из Ура в Харран; Аврам идёт в Ханаан (Сихем, Вефиль), в голод спускается в Египет, возвращается и живёт в Хевроне и Беэр-Шеве.'),
  'chg':[L('מסלול: אור ← חרן ← שכם ← בית אל ← מצרים ← חברון ← באר שבע','Parcours : Ur → Harran → Sichem → Béthel → Égypte → Hébron → Beer-Sheva','Route: Ur → Haran → Shechem → Bethel → Egypt → Hebron → Beersheba','Путь: Ур → Харран → Сихем → Вефиль → Египет → Хеврон → Беэр-Шева')],
  'pol':[], 'routes':[rt('#d28e05',UR,HAR,SHE,BET,EGY,BET,HEB,BS)], 'caps':[UR,HAR,SHE,BET,HEB,BS,EGY],
  'src':[BRZ,V('בראשית יא, לא','Genesis.11.31'),V('בראשית יב','Genesis.12'),V('בראשית יג, יח','Genesis.13.18'),V('בראשית כא, לא','Genesis.21.31')]},
 {'id':'jacob','era':0,'kind':TR,'year':-1700,'view':[29.9,33.6,37.4,40.4],'yt':L('ימי האבות','Temps des patriarches','Age of the patriarchs','Эпоха праотцев'),
  'title':L('יעקב — הלוך וחזור לחרן','Jacob : aller-retour à Harran','Jacob: to Haran and back','Иаков: в Харран и обратно'),
  'text':L('יעקב בורח מבאר שבע, חולם בבית אל, ועובד בחרן אצל לבן. בדרך חזרה נאבק במעבר יבוק (פנואל), נפגש עם עשו, עובר בסוכות ובשכם, חוזר לבית אל; רחל נקברת ליד בית לחם, ויעקב מגיע לחברון.',
           'Jacob fuit Beer-Sheva, rêve à Béthel et travaille à Harran chez Laban. Au retour il lutte au gué du Yabboq (Penouel), retrouve Ésaü, passe par Soukkot et Sichem, revient à Béthel ; Rachel est enterrée près de Bethléem et Jacob arrive à Hébron.',
           'Jacob flees Beersheba, dreams at Bethel and works for Laban at Haran. On the way back he wrestles at the Jabbok (Penuel), meets Esau, passes Succoth and Shechem, returns to Bethel; Rachel is buried near Bethlehem and Jacob reaches Hebron.',
           'Иаков бежит из Беэр-Шевы, видит сон в Вефиле, служит у Лавана в Харране. На обратном пути борется у Иавока (Пенуэл), встречает Исава, проходит Сокхоф и Сихем, возвращается в Вефиль; Рахиль погребена у Вифлеема, Иаков приходит в Хеврон.'),
  'chg':[L('הלוך: באר שבע ← בית אל ← חרן','Aller : Beer-Sheva → Béthel → Harran','Out: Beersheba → Bethel → Haran','Туда: Беэр-Шева → Вефиль → Харран'),
         L('חזור: חרן ← פנואל ← סוכות ← שכם ← בית אל ← בית לחם ← חברון','Retour : Harran → Penouel → Soukkot → Sichem → Béthel → Bethléem → Hébron','Back: Haran → Penuel → Succoth → Shechem → Bethel → Bethlehem → Hebron','Обратно: Харран → Пенуэл → Сокхоф → Сихем → Вефиль → Вифлеем → Хеврон')],
  'pol':[], 'routes':[rt('#338ced',BS,BET,HAR),rt('#d28e05',HAR,PEN,SUK,SHE,BET,BLH,HEB)], 'caps':[HAR,BS,BET,PEN,SUK,SHE,BLH,HEB],
  'src':[V('בראשית כח','Genesis.28'),V('בראשית לב','Genesis.32'),V('בראשית לג','Genesis.33'),V('בראשית לה','Genesis.35')]},
 {'id':'joseph','era':0,'kind':TR,'year':-1650,'view':[29.6,30.4,33.0,36.2],'yt':L('ימי האבות','Temps des patriarches','Age of the patriarchs','Эпоха праотцев'),
  'title':L('יוסף והירידה למצרים','Joseph et la descente en Égypte','Joseph and the descent to Egypt','Иосиф и переселение в Египет'),
  'text':L('יוסף נשלח מחברון אל אחיו בשכם, מוצא אותם בדותן ונמכר לשיירה למצרים. בשנות הרעב יעקב ובניו יורדים דרך באר שבע ומתיישבים בארץ גושן.',
           'Joseph, envoyé d’Hébron vers ses frères à Sichem, les trouve à Dotan et est vendu à une caravane pour l’Égypte. Pendant la famine, Jacob et ses fils descendent par Beer-Sheva et s’installent au pays de Goshen.',
           'Sent from Hebron to his brothers at Shechem, Joseph finds them at Dothan and is sold to a caravan bound for Egypt. In the famine Jacob and his sons go down via Beersheba and settle in the land of Goshen.',
           'Иосиф, посланный из Хеврона к братьям в Сихем, находит их в Дофане и продан каравану в Египет. В голод Иаков с сыновьями через Беэр-Шеву переселяются в землю Гесем.'),
  'chg':[L('יוסף: חברון ← שכם ← דותן ← מצרים','Joseph : Hébron → Sichem → Dotan → Égypte','Joseph: Hebron → Shechem → Dothan → Egypt','Иосиф: Хеврон → Сихем → Дофан → Египет'),
         L('יעקב ובניו: חברון ← באר שבע ← גושן','Jacob et ses fils : Hébron → Beer-Sheva → Goshen','Jacob and sons: Hebron → Beersheba → Goshen','Иаков с сыновьями: Хеврон → Беэр-Шева → Гесем')],
  'pol':[], 'routes':[rt('#e24d8b',HEB,SHE,DOT,EGY),rt('#d28e05',HEB,BS,GOS)], 'caps':[HEB,SHE,DOT,BS,GOS],
  'src':[V('בראשית לז','Genesis.37'),V('בראשית מו','Genesis.46')]},
 {'id':'exodus','era':1,'kind':TR,'year':-1250,'view':[27.6,30.8,32.4,36.4],'yt':L('יציאת מצרים','La sortie d’Égypte','The Exodus','Исход'),
  'title':L('יציאת מצרים ומתן תורה','La sortie d’Égypte et le don de la Torah','The Exodus and the giving of the Torah','Исход и дарование Торы'),
  'text':L('בני ישראל יוצאים מרעמסס לסוכות, עוברים בים סוף, ומגיעים להר סיני לקבלת התורה. מקום המעבר בים ומיקום הר סיני אינם ידועים: על המפה — המסורת הנפוצה (ג׳בל מוסא בדרום סיני).',
           'Les Israélites partent de Ramsès vers Soukkot, traversent la mer des Joncs et arrivent au mont Sinaï pour recevoir la Torah. Le lieu du passage et celui du Sinaï sont inconnus : la carte suit la tradition la plus répandue (Djebel Moussa, au sud du Sinaï).',
           'The Israelites set out from Rameses to Succoth, cross the Sea of Reeds and reach Mount Sinai to receive the Torah. The crossing site and Sinai’s location are unknown: the map follows the most common tradition (Jebel Musa in southern Sinai).',
           'Израильтяне выходят из Раамсеса в Сокхоф, переходят Чермное море и приходят к горе Синай за Торой. Место перехода и горы неизвестны: на карте — распространённое предание (Джебель-Муса).'),
  'chg':[L('רעמסס ← סוכות ← ים סוף ← הר סיני','Ramsès → Soukkot → mer des Joncs → Sinaï','Rameses → Succoth → Sea of Reeds → Sinai','Раамсес → Сокхоф → Чермное море → Синай'),
         L('⚠️ המסלול משוער: רוב התחנות אינן מזוהות','⚠️ Itinéraire hypothétique : la plupart des étapes ne sont pas identifiées','⚠️ Route is conjectural: most stations are unidentified','⚠️ Маршрут предположителен: большинство стоянок не опознаны')],
  'pol':[], 'routes':[rt('#9887ef',RAM,SUKE,SEA,SIN)], 'caps':[RAM,SUKE,SEA,SIN],
  'src':[V('שמות יב, לז — מרעמסס סכתה','Exodus.12.37'),V('שמות יד — קריעת ים סוף','Exodus.14'),V('שמות יט — הר סיני','Exodus.19'),V('במדבר לג — מסעי בני ישראל','Numbers.33')]},
 {'id':'desert','era':1,'kind':TR,'year':-1210,'view':[27.6,30.8,32.4,36.4],'yt':L('40 שנה במדבר','40 ans dans le désert','40 years in the desert','40 лет в пустыне'),
  'title':L('ארבעים שנה במדבר','Quarante ans dans le désert','Forty years in the desert','Сорок лет в пустыне'),
  'text':L('מסיני לקדש ברנע, משם יוצאים המרגלים. אחרי 40 שנה: אדום מסרבת לתת מעבר, והעם מקיף את ארץ אדום מעציון גבר, עובר את הארנון ומגיע לערבות מואב. משה רואה את הארץ מהר נבו ומת שם. ראובן, גד וחצי מנשה מקבלים את עבר הירדן.',
           'Du Sinaï à Qadesh-Barnéa, d’où partent les explorateurs. Après 40 ans : Édom refuse le passage ; le peuple contourne Édom depuis Etsion-Guéber, franchit l’Arnon et arrive aux plaines de Moab. Moïse voit le pays depuis le Nébo et y meurt. Ruben, Gad et la demi-tribu de Manassé reçoivent la Transjordanie.',
           'From Sinai to Kadesh-Barnea, where the spies set out. After 40 years Edom refuses passage; the people go around Edom from Ezion-Geber, cross the Arnon and reach the plains of Moab. Moses sees the land from Nebo and dies there. Reuben, Gad and half of Manasseh receive Transjordan.',
           'От Синая к Кадес-Варни, откуда идут разведчики. Через 40 лет Эдом не пропускает; народ обходит Эдом от Ецион-Гавера, переходит Арнон и приходит на равнины Моава. Моисей видит землю с Нево и умирает. Рувим, Гад и пол-Манассии получают Заиорданье.'),
  'chg':[L('סיני ← קדש ברנע ← עציון גבר ← סביב אדום ← ארנון ← ערבות מואב','Sinaï → Qadesh → Etsion-Guéber → autour d’Édom → Arnon → plaines de Moab','Sinai → Kadesh → Ezion-Geber → around Edom → Arnon → plains of Moab','Синай → Кадес → Ецион-Гавер → вокруг Эдома → Арнон → равнины Моава'),
         L('+ עבר הירדן המזרחי: ראובן, גד וחצי מנשה','+ Transjordanie : Ruben, Gad, demi-Manassé','+ Transjordan: Reuben, Gad, half-Manasseh','+ Заиорданье: Рувим, Гад, пол-Манассии')],
  'pol':[{'k':'hebrews','r':['TRANS'],'st':'own','c':C['hebrews'],'name':L('ראובן, גד וחצי מנשה','Ruben, Gad et demi-Manassé','Reuben, Gad and half-Manasseh','Рувим, Гад и пол-Манассии')},pol('edom',['EDOM'],'enemy'),pol('moab',['MOAB'],'other'),pol('ammon',['AMMON'],'other'),{'k':'canaan','r':['CANAAN'],'st':'other','c':C['canaan'],'name':NM['canaan']}],
  'routes':[rt('#9887ef',SIN,KAD,EZG,P('x','','','','',30.30,35.75),ARN,ARV)], 'caps':[SIN,KAD,EZG,ARN,NEB,ARV],
  'src':[V('במדבר יג — המרגלים מקדש','Numbers.13'),V('במדבר כ — אדום מסרבת','Numbers.20.14-21'),V('במדבר כא — סביב ארץ אדום','Numbers.21.4'),V('במדבר לב — ראובן וגד','Numbers.32'),V('במדבר לג','Numbers.33'),V('דברים לד — הר נבו','Deuteronomy.34')]},
 {'id':'conquest','era':2,'kind':TR,'year':-1200,'view':NEAR,'yt':L('ברזל 1 — כיבוש הארץ (לפי הקורס)','Fer I — conquête du pays (selon le cours)','Iron I — conquest (per the course)','Железо I — завоевание (по курсу)'),
  'title':L('כיבוש יהושע','La conquête de Josué','Joshua’s conquest','Завоевание Иисуса Навина'),
  'text':L('בני ישראל חוצים את הירדן לגלגל, כובשים את יריחו ואת העי, נלחמים בגבעון במלכי הדרום ובהמשך בלכיש; בצפון מנצחים במי מרום ושורפים את חצור.',
           'Les Israélites passent le Jourdain à Guilgal, prennent Jéricho et Aï, combattent les rois du sud à Gabaon puis à Lakish ; au nord, ils vainquent aux eaux de Mérom et brûlent Hatsor.',
           'The Israelites cross the Jordan to Gilgal, take Jericho and Ai, fight the southern kings at Gibeon and then Lachish; in the north they win at the waters of Merom and burn Hazor.',
           'Израильтяне переходят Иордан у Гилгала, берут Иерихон и Гай, бьются с южными царями у Гаваона, затем у Лахиша; на севере побеждают у вод Меромских и сжигают Асор.'),
  'chg':[L('מסע מרכז: גלגל ← יריחו ← העי ← גבעון','Centre : Guilgal → Jéricho → Aï → Gabaon','Centre: Gilgal → Jericho → Ai → Gibeon','Центр: Гилгал → Иерихон → Гай → Гаваон'),
         L('מסע דרום: גבעון ← לכיש; מסע צפון: מי מרום ← חצור','Sud : Gabaon → Lakish ; nord : Mérom → Hatsor','South: Gibeon → Lachish; north: Merom → Hazor','Юг: Гаваон → Лахиш; север: Мером → Асор')],
  'pol':[{'k':'hebrews','r':['TRANS'],'st':'own','c':C['hebrews'],'name':L('ראובן, גד וחצי מנשה','Ruben, Gad et demi-Manassé','Reuben, Gad and half-Manasseh','Рувим, Гад и пол-Манассии')},{'k':'canaan','r':['CANAAN'],'st':'other','c':C['canaan'],'name':NM['canaan']}],
  'routes':[rt('#9887ef',ARV,GLG,JRC,AI,GBN,LCH),rt('#e76624',GLG,MRM,HZR)], 'caps':[GLG,JRC,AI,GBN,LCH,MRM,HZR],
  'src':[L7,V('יהושע ג–ו','Joshua.3'),V('יהושע ח — העי','Joshua.8'),V('יהושע י — גבעון','Joshua.10'),V('יהושע יא — חצור','Joshua.11')]},
 {'id':'tribes','era':2,'kind':TR,'year':-1150,'view':NEAR,'yt':L('ברזל 1','Fer I','Iron I','Железо I'),
  'title':L('נחלות השבטים','Les territoires des tribus','The tribal territories','Наделы колен'),
  'text':L('הארץ מתחלקת בין השבטים בגורל. שבט לוי לא מקבל נחלה אלא ערים; שמעון יושב בתוך נחלת יהודה; דן עובר בהמשך צפונה ללַיִשׁ — העיר דן.',
           'Le pays est réparti entre les tribus par tirage au sort. Lévi ne reçoit pas de territoire mais des villes ; Siméon vit à l’intérieur de Juda ; Dan émigre plus tard au nord, à Laïsh, qui devient Dan.',
           'The land is divided among the tribes by lot. Levi receives cities, not territory; Simeon lives inside Judah; Dan later moves north to Laish, which becomes Dan.',
           'Земля делится между коленами по жребию. Левий получает города, а не надел; Симеон живёт внутри Иуды; Дан позже уходит на север, в Лаиш — будущий Дан.'),
  'chg':[L('12 נחלות — סכמטי לפי ספר יהושע','12 territoires — schématique d’après Josué','12 territories — schematic, after Joshua','12 наделов — схематично по Книге Иисуса Навина')],
  'pol':tribes(), 'routes':[rt('#c8333a',P('d','','','','',31.83,34.85),P('ld','לַיִשׁ — דן','Laïsh, future Dan','Laish, later Dan','Лаиш — Дан',33.249,35.652))], 'caps':[P('ld','לַיִשׁ ← דן','Laïsh → Dan','Laish → Dan','Лаиш → Дан',33.249,35.652)],
  'src':[V('יהושע יג–יט — חלוקת הארץ','Joshua.13'),
         V('במדבר כו, נב–נו — חלוקה בגורל','Numbers.26.52-56'),V('במדבר לב — ראובן, גד וחצי מנשה מבקשים את עבר הירדן','Numbers.32'),V('במדבר לד — גבולות הארץ','Numbers.34'),
         V('יהושע יג, טו–כג — ראובן','Joshua.13.15-23'),V('יהושע יג, כד–כח — גד','Joshua.13.24-28'),V('יהושע יג, כט–לא — חצי שבט מנשה','Joshua.13.29-31'),
         V('יהושע יד, א–ה — הנחלות בגורל','Joshua.14.1-5'),V('יהושע טו — יהודה','Joshua.15'),V('יהושע טז, ה–י — אפרים','Joshua.16.5-10'),V('יהושע יז, א–יג — מנשה','Joshua.17.1-13'),
         V('יהושע יח, א–י — הגורל בשילה לשבעת השבטים','Joshua.18.1-10'),V('יהושע יח, יא–כח — בנימין','Joshua.18.11-28'),
         V('יהושע יט, א–ט — שמעון בתוך יהודה','Joshua.19.1-9'),V('יהושע יט, י–טז — זבולון','Joshua.19.10-16'),V('יהושע יט, יז–כג — יששכר','Joshua.19.17-23'),
         V('יהושע יט, כד–לא — אשר','Joshua.19.24-31'),V('יהושע יט, לב–לט — נפתלי','Joshua.19.32-39'),V('יהושע יט, מ–מח — דן','Joshua.19.40-48'),
         V('יהושע יג, לג — לוי: אין נחלה','Joshua.13.33'),V('יהושע כא — ערי הלויים','Joshua.21'),V('שופטים יח — דן ללַיִשׁ','Judges.18')]},
 {'id':'judges','era':2,'kind':TR,'year':-1100,'view':NEAR,'yt':L('1200–1000 לפנה״ס — השופטים','1200–1000 av. J.-C. — les Juges','1200–1000 BCE — the Judges','1200–1000 до н. э. — Судьи'),
  'title':L('תקופת השופטים','L’époque des Juges','The time of the Judges','Эпоха Судей'),
  'text':L('12 שופטים, כל אחד מושיע אזור אחר: עתניאל בדרום, אהוד מול מואב, דבורה וברק בצפון מול יבין מלך חצור, גדעון מול המדיינים, יפתח בגלעד מול עמון, שמשון מול הפלשתים.',
           '12 juges, chacun sauve une région : Otniel au sud, Ehoud face à Moab, Débora et Baraq au nord contre Yabin roi de Hatsor, Gédéon contre les Madianites, Jephté en Galaad contre Ammon, Samson contre les Philistins.',
           '12 judges, each saving a different region: Othniel in the south, Ehud against Moab, Deborah and Barak in the north against Jabin of Hazor, Gideon against Midian, Jephthah in Gilead against Ammon, Samson against the Philistines.',
           '12 судей, каждый спасает свой край: Гофониил на юге, Аод против Моава, Девора и Варак на севере против Иавина Асорского, Гедеон против мадианитян, Иеффай в Галааде против Аммона, Самсон против филистимлян.'),
  'chg':[L('אין שלטון מרכזי: כל שבט נלחם באויב השכן','Pas de pouvoir central : chaque tribu combat son voisin','No central rule: each tribe fights its neighbour','Нет центральной власти: каждое колено воюет с соседом')],
  'pol':tribes('faded')+[pol('phil',['PHIL'],'enemy'),pol('moab',['MOAB'],'enemy'),pol('ammon',['AMMON'],'enemy')],
  'routes':[], 'caps':[P('o','עתניאל','Otniel','Othniel','Гофониил',31.42,34.97),P('e','אהוד ← מואב','Ehoud → Moab','Ehud → Moab','Аод → Моав',31.87,35.44),P('db','דבורה וברק — תבור','Débora et Baraq — Tabor','Deborah and Barak — Tabor','Девора и Варак — Фавор',32.69,35.39),P('gd','גדעון — עין חרוד','Gédéon — Harod','Gideon — Harod','Гедеон — Харод',32.55,35.36),P('yf','יפתח — הגלעד','Jephté — Galaad','Jephthah — Gilead','Иеффай — Галаад',32.30,35.80),P('sm','שמשון — צרעה','Samson — Tsor’a','Samson — Zorah','Самсон — Цора',31.77,34.98)],
  'src':[L7,V('שופטים ג','Judges.3'),V('שופטים ד–ה','Judges.4'),V('שופטים ו–ז','Judges.6'),V('שופטים יא','Judges.11'),V('שופטים יג–טז','Judges.13')]},
]
for s in S_KINGS: s['era']=3; s['kind']='hist'; s['view']=NEAR; s.setdefault('routes',[])
# Jéroboam II et Ozias : l'apogée des deux royaumes (versets), entre Omri et 732
R['HAMATH']=[(34.55,36.25),(35.35,36.40),(35.35,37.15),(34.55,37.00)]
R['ARAMN']=[(33.80,35.95),(34.55,36.25),(34.55,37.00),(33.80,36.70)]
R['PHOEN2']=[(33.56,35.37),(34.10,35.64),(34.55,35.95),(34.55,36.10),(33.80,35.95),(33.56,35.52)]
VIS=L('לפי מל״ב יד, כח','selon 2 R 14,28','per 2 Kgs 14:28','по 4 Цар 14:28')
J2={'id':'jeroboam2','era':3,'kind':'hist','year':-786,'view':[29.45,33.95,35.45,37.45],'routes':[],
 'yt':L('כ־786–746 לפנה״ס','v. 786–746 av. J.-C.','c. 786–746 BCE','ок. 786–746 до н. э.'),
 'title':L('ירבעם השני ועוזיהו — שיא שתי הממלכות','Jéroboam II et Ozias : l’apogée des deux royaumes','Jeroboam II and Uzziah: both kingdoms at their peak','Иеровоам II и Озия: расцвет обоих царств'),
 'text':L('ירבעם השני ״השיב את גבול ישראל מלבוא חמת עד ים הערבה״ והשיב את דמשק ואת חמת. בדרום עוזיהו (עזריה) מלך יהודה בונה את אילת, נלחם בפלשתים ופורץ את חומות גת, יבנה ואשדוד, והעמונים נותנים לו מנחה.',
          'Jéroboam II « rétablit la frontière d’Israël depuis Lebo-Hamath jusqu’à la mer de la Araba » et reprend Damas et Hamath. Au sud, Ozias (Azaria) roi de Juda rebâtit Eilat, combat les Philistins (Gat, Yavné, Ashdod) et reçoit le tribut des Ammonites.',
          'Jeroboam II “restored Israel’s border from Lebo-Hamath to the Sea of the Arabah” and recovered Damascus and Hamath. In the south Uzziah (Azariah) of Judah rebuilds Elath, fights the Philistines (Gath, Jabneh, Ashdod) and receives tribute from Ammon.',
          'Иеровоам II «восстановил пределы Израиля от входа в Емаф до моря пустыни» и вернул Дамаск и Емаф. На юге Озия (Азария) Иудейский отстраивает Елаф, воюет с филистимлянами (Гат, Явне, Ашдод), аммонитяне платят ему дань.'),
 'chg':[L('+ ישראל: מלבוא חמת עד ים הערבה; דמשק וחמת','+ Israël : de Lebo-Hamath à la mer de la Araba ; Damas et Hamath','+ Israel: Lebo-Hamath to the Sea of the Arabah; Damascus and Hamath','+ Израиль: от Емафа до моря Аравы; Дамаск и Емаф'),
        L('+ יהודה: אילת, ערי הפלשתים, מס מעמון','+ Juda : Eilat, villes philistines, tribut d’Ammon','+ Judah: Elath, Philistine cities, tribute from Ammon','+ Иудея: Елаф, филистимские города, дань Аммона'),
        L('⚠️ היקף השליטה בדמשק ובחמת אינו ברור — המפה סכמטית','⚠️ L’étendue du contrôle sur Damas et Hamath est incertaine — carte schématique','⚠️ The extent of control over Damascus and Hamath is unclear — schematic map','⚠️ Степень контроля над Дамаском и Емафом неясна — схема')],
 'pol':[pol('israel',['HILLN','GALIL','SHARON','GILEAD']),pol('aram',['ARAM','ARAMN'],'vassal',sub=VIS),pol('aram',['HAMATH'],'vassal',name=L('חמת','Hamath','Hamath','Емаф'),sub=VIS),
        pol('judah',['BENJ','JUDAH','SHEPH']),pol('edom',['EDOM'],'vassal',sub=L('אילת ליהודה','Eilat à Juda','Elath to Judah','Елаф — Иудее')),pol('phil',['PHIL'],'vassal',sub=L('כפופים ליהודה','soumis à Juda','subject to Judah','подчинены Иудее')),
        pol('ammon',['AMMON'],'vassal',sub=L('מס ליהודה','tribut à Juda','tribute to Judah','дань Иудее')),pol('moab',['MOAB'],'other'),pol('phoen',['PHOEN','PHOEN2'],'other')],
 'caps':[CAP('ירושלים','Jérusalem','Jerusalem','Иерусалим',31.776,35.235),CAP('שומרון','Samarie','Samaria','Самария',32.276,35.19),CAP('דמשק','Damas','Damascus','Дамаск',33.51,36.29),CAP('חמת','Hamath','Hamath','Емаф',35.13,36.75),CAP('אילת','Eilat','Elath','Елаф',29.55,34.97)],
 'src':[V('מלכים ב׳ יד, כה — מלבוא חמת עד ים הערבה','II_Kings.14.25'),V('מלכים ב׳ יד, כב — עזריה בונה את אילת','II_Kings.14.22'),V('מלכים ב׳ יד, כח — דמשק וחמת','II_Kings.14.28'),V('דברי הימים ב׳ כו, ב–ח — עוזיהו','II_Chronicles.26.2-8')]}
S_KINGS.insert([s['id'] for s in S_KINGS].index('tiglath'), J2)
# villes repères sur toutes les cartes des rois (sans doublon avec les lieux de l'étape)
CITIES=[('דן','Dan','Dan','Дан',33.249,35.652),('חצור','Hatsor','Hazor','Асор',33.017,35.568),('מגידו','Megiddo','Megiddo','Мегиддо',32.585,35.185),('בית שאן','Beït-Shéan','Beth-shean','Бет-Шеан',32.50,35.50),
 ('יזרעאל','Jezreel','Jezreel','Изреель',32.557,35.33),('שומרון','Samarie','Samaria','Самария',32.276,35.19),('שכם','Sichem','Shechem','Сихем',32.21,35.28),('בית אל','Béthel','Bethel','Вефиль',31.93,35.22),
 ('ירושלים','Jérusalem','Jerusalem','Иерусалим',31.776,35.235),('חברון','Hébron','Hebron','Хеврон',31.53,35.10),('לכיש','Lakish','Lachish','Лахиш',31.565,34.85),('גזר','Guézer','Gezer','Гезер',31.859,34.92),
 ('ערד','Arad','Arad','Арад',31.28,35.125),('באר שבע','Beer-Sheva','Beersheba','Беэр-Шева',31.245,34.84),('עזה','Gaza','Gaza','Газа',31.50,34.46),('אשדוד','Ashdod','Ashdod','Ашдод',31.80,34.65),
 ('עקרון','Ékron','Ekron','Экрон',31.78,34.85),('יפו','Jaffa','Joppa','Яффа',32.05,34.75),('דור','Dor','Dor','Дор',32.62,34.92),('עכו','Akko','Acco','Акко',32.92,35.08),('צור','Tyr','Tyre','Тир',33.27,35.20),
 ('צידון','Sidon','Sidon','Сидон',33.56,35.37),('דמשק','Damas','Damascus','Дамаск',33.51,36.29),('רבת עמון','Rabbat-Ammon','Rabbah of Ammon','Равва Аммонитская',31.95,35.93),('רמות גלעד','Ramoth de Galaad','Ramoth-gilead','Рамоф Галаадский',32.43,35.98),
 ('דיבון','Dibon','Dibon','Дивон',31.50,35.78),('קיר מואב','Kir-Moab','Kir-moab','Кир-Моав',31.18,35.70)]
CITIES=[{'name':L(a,b,c,d),'lat':la,'lon':lo} for a,b,c,d,la,lo in CITIES]

ERAS=[{'name':L('האבות','Les patriarches','The patriarchs','Праотцы')},{'name':L('יציאת מצרים והמדבר','Sortie d’Égypte et désert','Exodus and desert','Исход и пустыня')},{'name':L('כיבוש והתנחלות','Conquête et installation','Conquest and settlement','Завоевание и поселение')},{'name':L('המלכים','Les rois','The kings','Цари')}]
GEO.update({
 'seaW':[(31.2,29.0),(31.2,29.9),(31.45,30.35),(31.55,31.0),(31.42,31.81),(31.25,32.3),(31.10,33.0),(31.15,33.8),(31.25,34.28)]+GEO['coast'][1:]+[(34.4,35.8),(35.5,35.8),(36.6,36.15),(36.8,35.6),(36.6,34.6),(36.2,32.5),(36.3,29.0)],
 'redsea':[(29.97,32.56),(29.5,32.72),(28.6,33.15),(27.73,34.25),(28.5,34.50),(29.50,34.90),(29.55,35.00),(29.0,34.82),(28.0,34.70),(27.4,35.4),(26.0,36.4),(26.0,34.3),(27.2,33.85),(28.0,33.3),(29.0,32.65),(29.95,32.50)],
 'gulf':[(30.05,47.9),(29.4,48.0),(28.4,48.7),(28.0,50.5),(30.2,50.5),(30.4,49.1)],
 'nile':[(26.0,32.7),(27.0,31.2),(28.5,30.8),(30.05,31.25),(30.6,31.05),(31.45,30.35)],
 'nile2':[(30.6,31.05),(31.42,31.81)],
 'euphrates':[(37.6,38.4),(36.85,38.0),(36.0,38.3),(35.4,39.9),(34.9,40.5),(34.4,41.0),(33.4,43.3),(32.6,44.0),(31.3,45.3),(30.5,47.7)],
 'tigris':[(37.6,42.0),(36.35,43.15),(35.0,43.5),(33.3,44.4),(32.5,45.8),(31.0,47.4),(30.5,47.7)],
})
del GEO['coast']
# rois un par un : chaque roi renvoie à un « état » de la carte (étapes clés + 4 états intermédiaires tirés des versets)
import sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kings import KINGS
STATES = {s['id']: s['pol'] for s in S_KINGS}
base = lambda: [pol('phil',['PHIL'],'other'),pol('phoen',['PHOEN'],'other'),pol('ammon',['AMMON'],'other')]
STATES['joram'] = [pol('israel',['HILLN','GALIL','SHARON','GILEAD']),pol('judah',['BENJ','JUDAH','SHEPH']),pol('moab',['MOAB'],'other',sub=L('מרד בישראל','révolté contre Israël','rebelled against Israel','восстал')),pol('edom',['EDOM'],'other',sub=L('מרד ביהודה','révolté contre Juda','rebelled against Judah','восстал')),pol('aram',['ARAM'],'enemy')]+base()
STATES['hazael'] = [pol('israel',['HILLN','GALIL','SHARON']),pol('aram',['ARAM','GILEAD'],'enemy',sub=L('חזאל לוקח את הגלעד','Hazaël prend Galaad','Hazael takes Gilead','Хазаил берёт Галаад')),pol('judah',['BENJ','JUDAH','SHEPH']),pol('moab',['MOAB'],'other'),pol('edom',['EDOM'],'other')]+base()
STATES['amaziah'] = [pol('israel',['HILLN','GALIL','SHARON','GILEAD']),pol('judah',['BENJ','JUDAH','SHEPH']),pol('edom',['EDOM'],'vassal',sub=L('הסלע נכבשה','Séla prise','Sela taken','Села взята')),pol('moab',['MOAB'],'other'),pol('aram',['ARAM'],'enemy')]+base()
STATES['babylon'] = [pol('judah',['BENJ','JUDAH','SHEPH'],'vassal',sub=L('כפופה לבבל','vassal de Babylone','vassal of Babylon','вассал Вавилона')),pol('babylon',['HILLN','GALIL','SHARON','GILEAD','ARAM','PHIL','PHOEN'],'empire'),pol('ammon',['AMMON'],'other'),pol('moab',['MOAB'],'other'),pol('edom',['EDOM'],'other')]
STATES['jeroboam2'] = J2['pol']
for k in KINGS: assert k['state'] in STATES, k['id']
out={'kings':KINGS,'states':STATES,'cities':CITIES,'note':'Tracés schématiques : régions et parcours approximatifs reliant des lieux connus. Les étapes « trad » suivent le récit biblique (versets cités) ; les étapes des rois suivent le cours (שיעור 7, תקציר ברזל) et les versets cités.',
     'eras':ERAS,'regions':R,'geo':GEO,'steps':ST+S_KINGS,'colors':C}
json.dump(out,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','public','kingdoms','hebrews.json'),'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))
print(len(ST+S_KINGS))
def H(he, ref): return {'t':he,'url':'https://www.sefaria.org/'+ref+'?lang=he'}
HZ = {
 'abraham':[H('בראשית רבה לח, יג — אברם ניצל מכבשן האש באור כשדים','Bereshit_Rabbah.38.13')],
 'jacob':[H('חולין צא ע״ב — ״קפצה לו הארץ״ בדרכו לחרן','Chullin.91b'),H('רש״י בראשית כח, יז — בית אל והר המוריה','Rashi_on_Genesis.28.17')],
 'joseph':[H('רש״י בראשית לז, יד — ״מעמק חברון״: מעצה עמוקה של אברהם הקבור בחברון','Rashi_on_Genesis.37.14')],
 'exodus':[H('משנה אבות ה, ד — עשרה ניסים במצרים ועשרה על הים','Pirkei_Avot.5.4')],
 'desert':[H('רש״י במדבר לג, א — למה נכתבו 42 המסעות','Rashi_on_Numbers.33.1'),H('תענית ט ע״א — הבאר, הענן והמן בזכות מרים, אהרן ומשה','Taanit.9a'),H('תענית כט ע״א — חטא המרגלים ותשעה באב','Taanit.29a'),H('סוטה יד ע״א — ״ולא ידע איש את קבורתו״','Sotah.14a')],
 'conquest':[H('ברכות נד ע״א — ברכה על מעברות הירדן וחומת יריחו','Berakhot.54a'),H('סוטה לד ע״ב — כלב הולך לבדו לחברון לקברי האבות','Sotah.34b')],
 'tribes':[H('בבא בתרא קכב ע״א — חלוקת הארץ בגורל ובאורים ותומים','Bava_Batra.122a'),H('זבחים קיח ע״ב — שבע שנים כבשו ושבע חילקו','Zevachim.118b')],
}
d=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','public','kingdoms','hebrews.json'),encoding='utf8'))
for s in d['steps']:
    if s['id'] in HZ: s['hazal']=HZ[s['id']]
json.dump(d,open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','public','kingdoms','hebrews.json'),'w',encoding='utf8'),ensure_ascii=False,separators=(',',':'))

# Beit Shean — déroulés de guidage « 🎒 להדרכה במקום » (hébreu + français), une entrée par fiche.
# Importé par beitshean.py et par beitshean_more.py (les 21 fiches sont réparties entre ces deux outils) : apply(monuments).
# Règle : chaque fait vient d'une source lue (documents du cours sur le Drive, dépliant RTG, pages citées ci-dessous) ;
# quand deux sources se contredisent, le fait est écarté ou présenté comme tel dans le texte.
# Format : id -> (minutes, [sources], [[titre hébreu (N דקות)., texte], …], [[titre français (N min)., texte], …])
D19 = {"kind": "drive", "label": "סיור 19 — בית שאן (סיכום הקורס)", "url": "https://drive.google.com/file/d/1kyiKzCCWHc1_Y7M0xyO6d81k1B15KSz3/view"}
DBS = {"kind": "drive", "label": "מבית שאן אל סקיטופוליס — מדריך סיור", "url": "https://drive.google.com/file/d/1GcS8nx9JzfBMrEpGTCX9OQ9t23sIw8Vn/view"}
RTG = {"kind": "drive", "label": "רשות הטבע והגנים — עלון גן לאומי בית שאן", "url": "https://drive.google.com/file/d/1_MUPjPqabSJk9HpkO1OG_ub9-3Pk6Fl6/view"}
MAZAR = {"kind": "online", "label": "A. Mazar — Tel Beth-Shean: An Introduction (Hebrew University; after Biblical Archaeologist 60, 1997)", "url": "https://sites.google.com/view/tel-beth-shean/introduction"}
MFA = {"kind": "online", "label": "Archaeology in Israel: Beit She'an — Jewish Virtual Library (לפי משרד החוץ)", "url": "https://www.jewishvirtuallibrary.org/jsource/Archaeology/Beitshean.html"}
PLINY = {"kind": "primary", "label": "פליניוס הזקן, תולדות הטבע 5.74 (תרגום Rackham)", "url": "https://www.attalus.org/pliny/hn5a.html"}
IZT = {"kind": "online", "label": "German-Israeli Tell Iẓṭabba Excavation Project (Universität Münster, Tel Aviv University)", "url": "https://www.uni-muenster.de/Archaeologie/forschen/projekte/german-israelitelliztabbaproject/"}

GUIDES = {
 "bs_tel": (10, [DBS, D19, RTG, MAZAR, MFA], [
   ["איפה עומדים (דקה).", "אנחנו על תל בית שאן, מצפון למרכז העיר הרומית. מראש התל רואים את העיר ואת סביבתה. בערבית: תל אל-חוצן, ״תל המבצר״."],
   ["למה דווקא כאן (2 דקות).", "לפי עלון רשות הטבע והגנים התחיל היישוב כאן באלף החמישי לפנה״ס. התל מתנשא מדרום לנחל חרוד, בלב אזור פורה ושופע מים, בצומת של דרכים ראשיות. בתל נחשפו כעשרים שכבות יישוב."],
   ["מי חפר (2 דקות).", "בשנים 1921–1933 חפרה כאן משלחת אוניברסיטת פנסילבניה, בניהול קלרנס פישר, אלן רואו וג׳רלד פיצג׳רלד. היא ירדה אל שכבות ימי המקרא והסירה שכבות שמעליהן. בשנים 1989–1996 חפרה כאן משלחת האוניברסיטה העברית, בראשות עמיחי מזר."],
   ["מה נמצא (3 דקות).", "חמישה מקדשים כנעניים, זה על זה. בית מושל ומצבות בזלת עם כתובות, מימי השלטון המצרי. ומימי מלכי ישראל: מצודה, בתי מגורים ומבני מנהלה, שחרבו בכיבוש האשורי, בשנת 732 לפנה״ס."],
   ["אחרי ימי המקרא (2 דקות).", "בתקופה ההלניסטית יושב התל מחדש. לפי עלון רשות הטבע והגנים נבנה כאן בתקופה הרומית מקדש לזאוס, ובתקופה הביזנטית כנסייה עגולה: התל היה האקרופוליס של סקיתופוליס. שאלה לקבוצה: למה ירדה העיר הרומית מן התל אל העמק? רמז מסיכום הקורס: המים."]],
  [["Où l’on se tient (1 min).", "Nous sommes sur le tell de Beit Shean, au nord du centre de la ville romaine. Du sommet, on voit la ville et ses environs. En arabe : Tell el-Hosn, « le tell de la forteresse »."],
   ["Pourquoi ici (2 min).", "Selon le dépliant de l’Autorité de la nature et des parcs, on s’installe ici dès le Ve millénaire av. J.-C. Le tell domine la rive sud du Harod, au cœur d’une région fertile et riche en eau, à un carrefour de grandes routes. On y a dégagé une vingtaine de niveaux d’occupation."],
   ["Qui a fouillé (2 min).", "De 1921 à 1933, la mission de l’université de Pennsylvanie fouille ici, dirigée tour à tour par Clarence Fisher, Alan Rowe et Gerald FitzGerald. Elle descend jusqu’aux couches bibliques et enlève des niveaux situés au-dessus. De 1989 à 1996, c’est la mission de l’Université hébraïque, dirigée par Amihai Mazar."],
   ["Ce qu’on a trouvé (3 min).", "Cinq temples cananéens, bâtis l’un sur l’autre. Une résidence de gouverneur et des stèles de basalte inscrites, de l’époque de la domination égyptienne. Et, du temps des rois d’Israël : une citadelle, des maisons et des bâtiments administratifs, détruits lors de la conquête assyrienne, en 732 av. J.-C."],
   ["Après l’époque biblique (2 min).", "À l’époque hellénistique, le tell est réoccupé. Selon le dépliant de l’Autorité de la nature et des parcs, on y bâtit un temple de Zeus à l’époque romaine, puis une église ronde à l’époque byzantine : le tell était l’acropole de Scythopolis. Question au groupe : pourquoi la ville romaine est-elle descendue du tell vers la vallée ? Indice du cours : l’eau."]]),
 "bs_egypt": (7, [D19, RTG, MAZAR, MFA], [
   ["איפה עומדים (דקה).", "אנחנו על ראש התל. לפי עלון רשות הטבע והגנים, בתקופה הכנענית המאוחרת נקבע כאן מושב השלטון המצרי."],
   ["מצרים בכנען (2 דקות).", "לפי הארכאולוג עמיחי מזר הייתה בית שאן מרכז השלטון המצרי בצפון כנען במשך יותר מ-300 שנה: בעיקר חיל מצב ומטה מנהלי. השלטון המצרי הסתיים כאן במאה ה-12 לפנה״ס."],
   ["בית המושל (דקה).", "בחפירות נחשף בית המושל המצרי: מבנה לבנים רבוע מן המאה ה-12 לפנה״ס. לפי מזר, במרכזו אולם שתקרתו נשענה על שני עמודים."],
   ["המצבות (2 דקות).", "נמצאו כאן מצבות בזלת בסגנון מלכותי מצרי: שתיים מימי סתי הראשון ואחת מימי רעמסס השני. אחת מהן מתארת ניצחון על ערים כנעניות שמרדו במצרים. הן התגלו בשימוש חוזר, במקדשים מן המאה ה-11 לפנה״ס. נמצא גם פסל של רעמסס השלישי בגודל טבעי."],
   ["שאלה לקבוצה (דקה).", "בבית הקברות שמצפון לתל נמצאו ארונות קבורה מחרס בדמות אדם. שאלה: מה מלמדות מצבות של פרעונים בבית שאן על מי ששלט אז בארץ?"]],
  [["Où l’on se tient (1 min).", "Nous sommes au sommet du tell. Selon le dépliant de l’Autorité de la nature et des parcs, le pouvoir égyptien y a son siège à l’époque cananéenne récente."],
   ["L’Égypte en Canaan (2 min).", "Selon l’archéologue Amihai Mazar, Beit Shean reste pendant plus de 300 ans le centre du pouvoir égyptien dans le nord de Canaan : surtout une garnison et un quartier général administratif. Ce pouvoir prend fin ici au XIIe siècle av. J.-C."],
   ["La résidence du gouverneur (1 min).", "Les fouilles ont dégagé la résidence du gouverneur égyptien : un bâtiment de briques, de plan carré, du XIIe siècle av. J.-C. Selon Mazar, sa salle centrale avait un plafond porté par deux colonnes."],
   ["Les stèles (2 min).", "On a trouvé ici des stèles de basalte de style royal égyptien : deux du règne de Séthi Ier et une de Ramsès II. L’une décrit une victoire sur des villes cananéennes révoltées contre l’Égypte. Elles étaient remployées dans des temples du XIe siècle av. J.-C. On a aussi trouvé une statue grandeur nature de Ramsès III."],
   ["Question au groupe (1 min).", "Dans le cimetière au nord du tell, on a trouvé des cercueils d’argile à forme humaine. Question : que nous apprennent des stèles de pharaons à Beit Shean sur ceux qui gouvernaient alors le pays ?"]]),
 "bs_saul": (8, [DBS, RTG, MAZAR, MFA], [
   ["איפה עומדים (דקה).", "אנחנו על התל. הר הגלבוע נמצא כ-7 קילומטרים מדרום-מערב לעיר. מקום החומה של ימי שאול אינו ידוע: מספרים את הסיפור מול הנוף."],
   ["הסיפור (2 דקות).", "שמואל א׳, פרק ל״א. אחרי המפלה בגלבוע כרתו הפלשתים את ראשו של שאול. את גופתו ואת גופות בניו תלו על חומת בית שאן, ואת כליו הניחו בבית עשתרות."],
   ["אנשי יבש גלעד (2 דקות).", "אנשי יבש גלעד קמו בלילה, הורידו את הגופות מן החומה והביאו אותן לקבורה. למה דווקא הם? שאול הציל אותם בעבר מיד נחש העמוני. זה סיפור על נאמנות ועל הכרת טובה."],
   ["מה אומרת הארכאולוגיה (2 דקות).", "מן המאה ה-11 לפנה״ס נחשפו בתל שני מקדשים סמוכים, והעיר של אותה מאה חרבה בשרפה. אבל לפי עמיחי מזר לא נמצא בשכבות האלה שום סימן לנוכחות פלשתית בעיר. הוא מציע שהסיפור משקף לכל היותר מסע מלחמה פלשתי, ולא שלטון ממושך באזור."],
   ["שאלה לקבוצה (דקה).", "איך מספרים סיפור מקראי במקום שבו הממצא אינו מאשר את כל פרטיו?"]],
  [["Où l’on se tient (1 min).", "Nous sommes sur le tell. Le mont Guilboa se trouve à environ 7 km au sud-ouest de la ville. On ignore où passait la muraille du temps de Saül : on raconte l’histoire face au paysage."],
   ["Le récit (2 min).", "Premier livre de Samuel, chapitre 31. Après la défaite du Guilboa, les Philistins coupent la tête de Saül. Ils pendent son corps et ceux de ses fils à la muraille de Beth-Shéan et déposent ses armes dans le temple d’Astarté."],
   ["Les gens de Yabesh de Galaad (2 min).", "Les hommes de Yabesh de Galaad se lèvent de nuit, décrochent les corps de la muraille et les emportent pour les enterrer. Pourquoi eux ? Saül les avait autrefois sauvés de Nahash l’Ammonite. C’est une histoire de fidélité et de reconnaissance."],
   ["Ce que dit l’archéologie (2 min).", "Du XIe siècle av. J.-C., on a dégagé sur le tell deux temples voisins, et la ville de ce siècle a fini dans un incendie. Mais selon Amihai Mazar, ces couches ne montrent aucune trace de présence philistine dans la ville. Il propose que le récit reflète tout au plus une campagne militaire philistine, et non une domination durable de la région."],
   ["Question au groupe (1 min).", "Comment raconter un récit biblique là où les fouilles n’en confirment pas tous les détails ?"]]),
 "bs_tel_temple": (5, [D19, RTG, MFA], [
   ["איפה עומדים (דקה).", "אנחנו על ראש התל, האקרופוליס של סקיתופוליס. כאן, מעל מרכז העיר, עמד מקדש."],
   ["מה נמצא (דקה).", "מן המקדש התגלו חוליות עמודים וכותרות קורינתיות גדולות מאוד. למרגלות התל נמצא מזבח ועליו הקדשות לזאוס אקראיוס: מכאן הזיהוי כמקדש זאוס."],
   ["איך עלו לכאן (דקה).", "לפי סקירת משרד החוץ עמד בקצה הצפוני של רחוב פלדיוס שער חגיגי בעל שלושה פתחים, וממנו עלתה דרך קדושה אל ראש התל. סיכום הקורס מתאר מעבר מקורה בעל שלוש קשתות, שעלה ממקדש דיוניסוס אל מקדש זאוס."],
   ["מתי נבנה? (דקה).", "המקורות חלוקים. לפי עלון רשות הטבע והגנים נבנה המקדש בתקופה הרומית. מקור אחר, שמובא בכרטיס הזה, מדבר על מקדש גדול כבר במאה ה-3 לפנה״ס. הציגו זאת לקבוצה כשאלה פתוחה."],
   ["הסוף (דקה).", "בתקופה הביזנטית הוסר המקדש, ובמקומו נבנתה על הפסגה כנסייה שמתארה עגול."]],
  [["Où l’on se tient (1 min).", "Nous sommes au sommet du tell, l’acropole de Scythopolis. Ici, au-dessus du centre-ville, se dressait un temple."],
   ["Ce qu’on a trouvé (1 min).", "Du temple, on a retrouvé des tambours de colonnes et de très grands chapiteaux corinthiens. Au pied du tell, on a trouvé un autel portant des dédicaces à Zeus Akraios : d’où l’identification à un temple de Zeus."],
   ["Comment on montait (1 min).", "Selon la synthèse du ministère des Affaires étrangères, un propylée à trois entrées se dressait à l’extrémité nord de la rue Palladius ; de là, une voie sacrée montait au sommet. Le résumé du cours décrit un passage couvert à trois arches, qui montait du temple de Dionysos au temple de Zeus."],
   ["Bâti quand ? (1 min).", "Les sources divergent. Selon le dépliant de l’Autorité de la nature et des parcs, le temple date de l’époque romaine. Une autre source, citée dans cette fiche, parle d’un grand temple dès le IIIe siècle av. J.-C. Présentez-le au groupe comme une question ouverte."],
   ["La fin (1 min).", "À l’époque byzantine, le temple est retiré ; à sa place, on bâtit au sommet une église de plan rond."]]),
 "bs_iztabba": (6, [DBS, D19, RTG, IZT, PLINY], [
   ["איפה עומדים (דקה).", "מראש התל מסתכלים צפונה, אל מעבר לנחל חרוד. הגבעה שממול היא תל אצטבא: שם התרכזה העיר ההלניסטית."],
   ["מי ייסד (2 דקות).", "לפי משלחת החפירות הגרמנית-ישראלית שחופרת בתל אצטבא, נוסדה סקיתופוליס במאה ה-3 לפנה״ס, בימי תלמי השני, על תל בית שאן עצמו. אחר כך ייסד אנטיוכוס הרביעי את העיר מחדש בתל אצטבא, בשם ניסה: כך עולה ממטבעות ומידיות חתומות של קנקנים מרודוס."],
   ["למה ״עיר הסקיתים״? (דקה).", "שלושה הסברים. מדריך הסיור של הקורס: שכירי חרב סקיתים שיושבו כאן. סיכום הקורס: ״סקיתים״ היה שם נרדף לנוודים. והמסורת שמביא פליניוס הזקן: האל דיוניסוס קבר כאן את מינקתו ניסה, ויישב במקום סקיתים."],
   ["הסוף (דקה).", "בשלהי המאה ה-2 לפנה״ס כבש יוחנן הורקנוס החשמונאי את העיר, החריב אותה והגלה את תושביה. החופרים מצאו בתים הלניסטיים שרופים, חומת ביצור בעובי של כ-2.7 מטרים ואבני קלע רבות לאורכה."],
   ["שאלה לקבוצה (דקה).", "אחרי הכיבוש הרומי, בשנת 63 לפנה״ס, נבנה מרכז העיר מחדש בעמק, מדרום לתל. שאלה: מה הרוויחה העיר מן המעבר אל העמק?"]],
  [["Où l’on se tient (1 min).", "Du sommet du tell, on regarde vers le nord, au-delà du Harod. La colline d’en face est Tel Iztabba : c’est là que se concentrait la ville hellénistique."],
   ["Qui l’a fondée (2 min).", "Selon la mission germano-israélienne qui fouille Tel Iztabba, Scythopolis est fondée au IIIe siècle av. J.-C., sous Ptolémée II, sur le tell de Beit Shean lui-même. Plus tard, Antiochos IV refonde la ville à Tel Iztabba, sous le nom de Nysa : c’est ce qu’indiquent les monnaies et les anses timbrées d’amphores de Rhodes."],
   ["Pourquoi « ville des Scythes » ? (1 min).", "Trois explications. Le guide de la sortie : des mercenaires scythes installés ici. Le résumé du cours : « Scythes » voulait dire nomades. Et la tradition rapportée par Pline l’Ancien : le dieu Dionysos enterre ici sa nourrice Nysa et y installe des Scythes."],
   ["La fin (1 min).", "À la fin du IIe siècle av. J.-C., le Hasmonéen Jean Hyrcan prend la ville, la détruit et exile ses habitants. Les fouilleurs ont trouvé des maisons hellénistiques incendiées, un rempart épais d’environ 2,70 m et, le long de celui-ci, de nombreuses balles de fronde."],
   ["Question au groupe (1 min).", "Après la conquête romaine, en 63 av. J.-C., le centre de la ville est rebâti dans la vallée, au sud du tell. Question : qu’a gagné la ville à descendre dans la vallée ?"]]),
 "bs_theater": (15, [D19, DBS, RTG, MFA], [
   ["איפה עומדים (דקה).", "אנחנו בתיאטרון, בקצה הדרומי של רחוב פלדיוס. מכאן יוצא הרחוב צפונה, אל מרגלות התל."],
   ["מה רואים (3 דקות).", "שלושה גושי מושבים, זה מעל זה. רק התחתון נשמר בשלמותו, ובו 13 שורות. לפי סיכום הקורס נבזז החלק העליון, ואבניו נלקחו לשימוש חוזר. אל התיאטרון נכנסים דרך קמרונות בזלת."],
   ["מי בנה, מתי ולכמה צופים (3 דקות).", "לפי עלון רשות הטבע והגנים נבנה כאן תיאטרון במאה ה-1 לספירה. התיאטרון שרואים היום נבנה בסוף המאה ה-2, ושימש גם בתקופה הביזנטית. כמה צופים? כ-7,000 לפי רשות הטבע והגנים ולפי סיכום הקורס. במקורות אחרים המספר נע בין 6,000 ל-7,500."],
   ["קיר הבמה (3 דקות).", "מאחורי הבמה התרומם קיר תפאורה בגובה של כ-20 מטרים. הוא עוטר בעמודי גרניט ושיש מיובאים, בכותרות, באפריזים ובפסלים. הקיר לא שוחזר במלואו, כדי להשאיר את הנוף אל העיר פתוח. את קו השחזור מסמנים שברי חרס שהוטמעו בקירות."],
   ["האקוסטיקה (3 דקות).", "בין כל שני מעברים יש גומחה. האדריכל הרומי ויטרוביוס מתאר בספרו כדי ברונזה שנתלו בגומחות כאלה, פתחם אל הבמה ובלי שייגעו בקירות: הם הגבירו את קול השחקנים."],
   ["הדגמה ושאלה (2 דקות).", "בקשו ממתנדב לעמוד על הבמה ולשיר, מחלש לחזק: כך שומעת הקבוצה את האקוסטיקה. שאלה: מה הרוויחו המשחזרים, ומה הפסידו, כשהשאירו את קיר הבמה נמוך?"]],
  [["Où l’on se tient (1 min).", "Nous sommes au théâtre, à l’extrémité sud de la rue Palladius. D’ici, la rue part vers le nord, jusqu’au pied du tell."],
   ["Ce que l’on voit (3 min).", "Trois étages de gradins superposés. Seul celui du bas est conservé en entier, avec ses 13 rangées. Selon le résumé du cours, la partie haute a été pillée et ses pierres remployées. On entre dans le théâtre par des voûtes de basalte."],
   ["Qui, quand, pour combien de spectateurs (3 min).", "Selon le dépliant de l’Autorité de la nature et des parcs, un théâtre est bâti ici au Ier siècle. Celui que l’on voit date de la fin du IIe siècle et sert encore à l’époque byzantine. Combien de spectateurs ? Environ 7 000 selon l’Autorité et selon le résumé du cours. D’autres sources vont de 6 000 à 7 500."],
   ["Le mur de scène (3 min).", "Derrière la scène s’élevait un mur de décor haut d’environ 20 m. Il était orné de colonnes de granit et de marbre importés, de chapiteaux, de frises et de statues. On ne l’a pas restitué en entier, pour laisser la vue ouverte sur la ville. Des tessons incrustés dans les murs marquent la limite de la restauration."],
   ["L’acoustique (3 min).", "Entre deux passages, il y a chaque fois une niche. L’architecte romain Vitruve décrit dans son traité des vases de bronze suspendus dans de telles niches, l’ouverture vers la scène et sans toucher les parois : ils amplifiaient la voix des acteurs."],
   ["Démonstration et question (2 min).", "Demandez à un volontaire de monter sur scène et de chanter, de plus en plus fort : le groupe entend l’acoustique. Question : qu’ont gagné, et qu’ont perdu, les restaurateurs en laissant le mur de scène bas ?"]]),
 "bs_palladius": (10, [D19, DBS, RTG, MFA], [
   ["איפה עומדים (דקה).", "אנחנו ברחוב העמודים שיוצא מן התיאטרון צפונה, אל מרגלות התל. אורכו כ-150 מטרים."],
   ["מה רואים (3 דקות).", "הרחוב מרוצף לוחות בזלת, ומתחת לריצוף עוברת תעלת ניקוז. בצד הצפוני-מערבי: סטיו מקורה שרצפתו פסיפס, ומאחוריו שורת חנויות שחזיתן צופתה בשיש. בצד השני: חנויות בשתי קומות, על מסד קדום מן התקופה הרומית. מן הרחוב עלו במדרגות אל בית המרחץ המערבי."],
   ["מתי נבנה (2 דקות).", "הרחוב נבנה בתקופה הרומית ועוצב מחדש בראשית התקופה הביזנטית. הסטיו המקורה נבנה במאה ה-4, ובראשית המאה ה-6 רוצפה המדרכה שלו בלוחות שיש."],
   ["מי היה פלדיוס (2 דקות).", "בפסיפס של הסטיו נקבעה כתובת מן המאה ה-4. היא מספרת שהסטיו נבנה בימי פלדיוס בן פורפיריוס, מושל הפרובינקיה. לפי סיכום הקורס מדגישה הכתובת שהכסף היה שלו, ולא כספי ציבור. ״רחוב פלדיוס״ הוא שם שנתנו החופרים: השם העתיק של הרחוב אינו ידוע לנו מן המקורות האלה."],
   ["זיהוי ושאלה (2 דקות).", "לפי מדריך הסיור של הקורס משולבות ברחובות העיר כותרות משלושת הסדרים הקלאסיים: דורי, יוני וקורינתי. בקשו מהקבוצה למצוא כותרת מכל סדר. שאלה: למה חשוב היה למושל ששמו ייכתב ברחוב הראשי?"]],
  [["Où l’on se tient (1 min).", "Nous sommes dans la rue à colonnes qui part du théâtre vers le nord, jusqu’au pied du tell. Elle mesure environ 150 m."],
   ["Ce que l’on voit (3 min).", "La rue est pavée de dalles de basalte ; dessous passe un égout. Côté nord-ouest : un portique couvert au sol de mosaïque, et derrière lui une rangée de boutiques à façade plaquée de marbre. De l’autre côté : des boutiques sur deux niveaux, posées sur un soubassement romain plus ancien. De la rue, des marches montaient aux thermes occidentaux."],
   ["Bâtie quand (2 min).", "La rue est romaine ; elle est réaménagée au début de l’époque byzantine. Le portique couvert date du IVe siècle ; au début du VIe siècle, son trottoir est pavé de plaques de marbre."],
   ["Qui était Palladius (2 min).", "Une inscription du IVe siècle est insérée dans la mosaïque du portique. Elle dit que le portique a été bâti du temps de Palladius, fils de Porphyrius, gouverneur de la province. Selon le résumé du cours, l’inscription souligne que l’argent était le sien, et non de l’argent public. « Rue Palladius » est un nom donné par les fouilleurs : ces sources ne nous donnent pas le nom antique de la rue."],
   ["Repérage et question (2 min).", "Selon le guide de la sortie, les rues de la ville mêlent des chapiteaux des trois ordres classiques : dorique, ionique et corinthien. Demandez au groupe d’en trouver un de chaque. Question : pourquoi le gouverneur tenait-il à voir son nom écrit dans la rue principale ?"]]),
 "bs_silvanus": (8, [D19, RTG, MFA], [
   ["איפה עומדים (דקה).", "אנחנו ברחוב שלצד התל, מול טור של עמודים גבוהים. חלק מן העמודים שוכבים על רצפת הרחוב, במקום שבו נפלו."],
   ["התקופה הרומית (2 דקות).", "בתקופה הרומית עבר כאן רחוב, ולצדו טור עמודים מונומנטלי שנשא סטיו: 56 מטרים אורך, ועמודים בגובה 7 מטרים. במקביל לרחוב נבנתה בריכת מים רדודה שדפנותיה צופו בשיש. לפי סיכום הקורס השתקפה שורת העמודים במים."],
   ["מי היה סילבנוס (2 דקות).", "בראשית המאה ה-6 נסלל כאן רחוב חדש, ומעל הבריכה נבנה אולם שתקרתו נשענה על עמודי הסטיו. כתובות שנמצאו במקום מזכירות אדם בשם סילבנוס, עורך דין מסקיתופוליס, שהיה מעורב בהקמת האולם. לפי סיכום הקורס קושר אותו ההיסטוריון פרוקופיוס מקיסריה לשומרונים. גם כאן, שם הרחוב הוא שם שנתנו החופרים."],
   ["אחרי הביזנטים (2 דקות).", "בתקופה המוסלמית הקדומה, בימי הח׳ליף הישאם, יצא האולם משימוש. במקומו הוקמו חנויות, ובחזיתן סטיו שנישא על עמודים וקשתות. ברעידת האדמה של שנת 749 נפלו העמודים והמבנים אל הרחוב. קטע מחזית החנויות שוקם; קשתות הסטיו הושארו במפולת, כפי שהתגלו בחפירה."],
   ["שאלה לקבוצה (דקה).", "לפי סיכום הקורס נפלו העמודים משני צדי הרחוב פנימה, אל הרחוב. שאלה: למה השאירו המשחזרים חלק מהם על הרצפה?"]],
  [["Où l’on se tient (1 min).", "Nous sommes dans la rue qui longe le tell, face à une file de hautes colonnes. Certaines sont couchées sur le sol de la rue, là où elles sont tombées."],
   ["L’époque romaine (2 min).", "À l’époque romaine, une rue passait ici, bordée d’une colonnade monumentale portant un portique : 56 m de long, des colonnes hautes de 7 m. Parallèlement à la rue, on avait bâti un bassin peu profond aux parois plaquées de marbre. Selon le résumé du cours, la file de colonnes s’y reflétait."],
   ["Qui était Silvanus (2 min).", "Au début du VIe siècle, on trace ici une nouvelle rue et, au-dessus du bassin, on bâtit une salle dont le plafond s’appuie sur les colonnes du portique. Des inscriptions trouvées sur place nomment un certain Silvanus, avocat de Scythopolis, qui a pris part à la construction de la salle. Selon le résumé du cours, l’historien Procope de Césarée le rattache aux Samaritains. Ici aussi, le nom de la rue vient des fouilleurs."],
   ["Après les Byzantins (2 min).", "Au début de l’époque musulmane, sous le calife Hisham, la salle est abandonnée. À sa place, on installe des boutiques, précédées d’un portique sur colonnes et arcs. Lors du séisme de 749, colonnes et bâtiments tombent dans la rue. Un tronçon de la façade des boutiques a été relevé ; les arcs du portique sont restés dans les décombres, tels qu’on les a trouvés à la fouille."],
   ["Question au groupe (1 min).", "Selon le résumé du cours, les colonnes des deux côtés sont tombées vers l’intérieur, dans la rue. Question : pourquoi les restaurateurs en ont-ils laissé une partie au sol ?"]]),
 "bs_temple": (10, [DBS, D19, RTG, MFA, PLINY], [
   ["איפה עומדים (דקה).", "אנחנו בצומת הרחובות הראשיים, למרגלות התל. המקדש הוקם על במה מוגבהת, מול רחוב הגיא."],
   ["מה רואים (2 דקות).", "מן הרחוב עלו אל המקדש בגרם מדרגות. בחזית הוצבו ארבעה עמודים וכותרות, שנשאו גג גמלוני מעוטר: גובה כולל של כ-15 מטרים. לפי סקירת משרד החוץ שוקל כל עמוד כ-25 טונות. שניים מן העמודים התגלו במפולת של רעידת האדמה משנת 749."],
   ["מתי ולמי (2 דקות).", "המקדש נבנה במאה ה-2 לספירה. על בסיס שעמד לפניו נמצאה כתובת יוונית ובה שמו של הקיסר מרקוס אורליוס. למי הוקדש? כנראה לדיוניסוס, אל העיר. הזיהוי אינו ודאי, ולכן סימן השאלה בשם."],
   ["ניסה ודיוניסוס (3 דקות).", "פליניוס הזקן כותב שסקיתופוליס נקראה בעבר ניסה: האל דיוניסוס קבר כאן את מינקתו ניסה, ויישב במקום סקיתים. כך מספר גם עלון רשות הטבע והגנים. שימו לב: במדריך הסיור של הקורס הסיפור הפוך, וניסה היא שקברה או גידלה את דיוניסוס. הגרסה העתיקה היא של פליניוס."],
   ["הסוף ושאלה (2 דקות).", "המקדש נהרס בתקופה הביזנטית, כשהעיר הייתה לנוצרית. שאלה לקבוצה: מה עושה עיר נוצרית במקדשי האלים הישנים: הורסת, משאירה או משתמשת בהם מחדש?"]],
  [["Où l’on se tient (1 min).", "Nous sommes au carrefour des rues principales, au pied du tell. Le temple se dressait sur une plate-forme surélevée, face à la rue de la Vallée."],
   ["Ce que l’on voit (2 min).", "De la rue, on montait au temple par un escalier. En façade, quatre colonnes et leurs chapiteaux portaient un toit à deux pentes décoré : environ 15 m de haut en tout. Selon la synthèse du ministère des Affaires étrangères, chaque colonne pèse environ 25 tonnes. Deux des colonnes ont été retrouvées dans les décombres du séisme de 749."],
   ["Quand, pour qui (2 min).", "Le temple date du IIe siècle. Sur un piédestal placé devant lui, on a trouvé une inscription grecque au nom de l’empereur Marc Aurèle. À qui était-il dédié ? Sans doute à Dionysos, dieu de la ville. L’identification n’est pas certaine : d’où le point d’interrogation du nom."],
   ["Nysa et Dionysos (3 min).", "Pline l’Ancien écrit que Scythopolis s’appelait autrefois Nysa : le dieu Dionysos y enterre sa nourrice Nysa et y installe des Scythes. Le dépliant de l’Autorité de la nature et des parcs raconte la même chose. Attention : dans le guide de la sortie du cours, l’histoire est inversée, et c’est Nysa qui enterre ou élève Dionysos. La version antique est celle de Pline."],
   ["La fin et une question (2 min).", "Le temple est détruit à l’époque byzantine, quand la ville devient chrétienne. Question au groupe : que fait une ville chrétienne des temples des anciens dieux : elle les détruit, les laisse ou les réutilise ?"]]),
 "bs_nymphaeum": (5, [D19, DBS, RTG], [
   ["איפה עומדים (דקה).", "אנחנו מול הנימפאון, מזרקת המים הציבורית, ליד צומת הרחובות והמקדש."],
   ["מה רואים (2 דקות).", "במרכז גומחה מעוגלת, ולפניה במה מוגבהת. מאחור תמך בה קיר בן שתי קומות, מעוטר בפאר. מי המזרקה גלשו אל בריכה שבחזית, הפונה אל הרחוב. על האבן רואים משקעי טרוורטין שהשאירו המים."],
   ["מתי נבנה (דקה).", "המזרקה נבנתה במאה ה-2 לספירה ועוצבה מחדש במאה ה-4. פריטים מעוטרים שנשמרו אמורים להשתלב בעתיד בשחזור המבנה."],
   ["שאלה לקבוצה (דקה).", "לפי סיכום הקורס היו בעיר שתי רשתות מים נפרדות: מים נקיים וביוב. שאלה: מה מספרת מזרקה מפוארת ברחוב הראשי על מי ששולט בעיר?"]],
  [["Où l’on se tient (1 min).", "Nous sommes devant le nymphée, la fontaine publique, près du carrefour et du temple."],
   ["Ce que l’on voit (2 min).", "Au centre, une niche arrondie précédée d’une estrade surélevée. À l’arrière, elle s’appuyait sur un mur à deux niveaux, richement décoré. L’eau de la fontaine se déversait dans un bassin en façade, côté rue. Sur la pierre, on voit les dépôts de travertin laissés par l’eau."],
   ["Bâti quand (1 min).", "La fontaine date du IIe siècle et a été remaniée au IVe. Les éléments décorés conservés doivent être intégrés plus tard à la restauration du monument."],
   ["Question au groupe (1 min).", "Selon le résumé du cours, la ville avait deux réseaux séparés : eau propre et égouts. Question : que dit une fontaine somptueuse, dans la rue principale, de ceux qui gouvernent la ville ?"]]),
 "bs_amphitheater": (10, [D19, RTG, MFA], [
   ["איפה עומדים (דקה).", "אנחנו כ-200 מטרים מדרום לתיאטרון, על הרמה שמחוץ לעיר העתיקה הצפופה."],
   ["מהיפודרום לאמפיתיאטרון (2 דקות).", "במאה ה-2 לספירה נבנה כאן היפודרום רומי, למרוצי סוסים ומרכבות. לפי עלון רשות הטבע והגנים קוצר ההיפודרום במחצית השנייה של המאה ה-4, ובחלקו המערבי הוקם האמפיתיאטרון שרואים היום."],
   ["מה רואים (3 דקות).", "מבנה סגלגל, 102 על 67 מטרים. הזירה: 82 על 47 מטרים, מוקפת קיר בגובה 3.2 מטרים. מגוש המושבים נשארו רק שלוש שורות. כמה צופים? כ-6,000 לפי רשות הטבע והגנים; מקורות אחרים נותנים 5,000 עד 7,000, ויש גם הערכה גבוהה בהרבה."],
   ["גלדיאטורים? (2 דקות).", "סיכום הקורס מדבר על קרבות גלדיאטורים, וקושר לכאן את ריש לקיש: לפי המסורת היה לודר, כלומר גלדיאטור. עלון רשות הטבע והגנים כותב שבתקופה זו כבר לא התקיימו קרבות גלדיאטורים, ושנערכו כאן מחזות ציד ומופעים אחרים. הציגו לקבוצה את שתי הגרסאות."],
   ["הסוף (2 דקות).", "מתי חדל המקום לפעול? לפי רשות הטבע והגנים במאה ה-5; לפי סקירת משרד החוץ נאסרו המופעים כבר במאה ה-4. אחר כך קמו לידו שכונת מגורים, חנויות ורחוב סלול. בימי הביניים נעקרו המושבים ושימשו לבניית המצודה הצלבנית הסמוכה."]],
  [["Où l’on se tient (1 min).", "Nous sommes à environ 200 m au sud du théâtre, sur le plateau, hors de la ville antique dense."],
   ["De l’hippodrome à l’amphithéâtre (2 min).", "Au IIe siècle, on bâtit ici un hippodrome romain pour les courses de chevaux et de chars. Selon le dépliant de l’Autorité de la nature et des parcs, il est raccourci dans la seconde moitié du IVe siècle, et l’amphithéâtre que l’on voit est élevé dans sa partie ouest."],
   ["Ce que l’on voit (3 min).", "Un édifice ovale de 102 m sur 67. L’arène : 82 m sur 47, entourée d’un mur haut de 3,20 m. Des gradins, il ne reste que trois rangées. Combien de spectateurs ? Environ 6 000 selon l’Autorité de la nature et des parcs ; d’autres sources donnent 5 000 à 7 000, et il existe une estimation bien plus élevée."],
   ["Des gladiateurs ? (2 min).", "Le résumé du cours parle de combats de gladiateurs et y rattache Resh Lakish : selon la tradition, il fut « ludar », c’est-à-dire gladiateur. Le dépliant de l’Autorité de la nature et des parcs écrit qu’à cette époque il n’y avait plus de combats de gladiateurs, et qu’on donnait ici des spectacles de chasse et d’autres représentations. Présentez les deux versions au groupe."],
   ["La fin (2 min).", "Quand le lieu a-t-il cessé de servir ? Au Ve siècle selon l’Autorité de la nature et des parcs ; selon la synthèse du ministère des Affaires étrangères, les spectacles sont interdits dès le IVe siècle. Ensuite, un quartier d’habitation, des boutiques et une rue pavée s’installent à côté. Au Moyen Âge, les gradins sont arrachés pour bâtir la citadelle croisée voisine."]]),
 "bs_bridge": (5, [D19, RTG, MFA], [
   ["איפה עומדים (דקה).", "אנחנו בקצה הצפוני-מזרחי של העיר העתיקה, מעל נחל חרוד. מכאן רואים את שרידי ״הגשר הקטוע״."],
   ["מה רואים (2 דקות).", "גשר אבן באורך 37 מטרים, שנשא את רחוב הגיא מעל הנחל. הרחוב נסלל בתקופה הרומית בתוואי של נחל עמל, והוביל ממרכז העיר אל השער הצפוני-מזרחי."],
   ["השער והשוק (דקה).", "מעבר לגשר נמשך הרחוב עד שער העיר, ולידו היה שוק. לפי סקירת משרד החוץ היה פתח השער ברוחב 7 מטרים, ומעליו קמרון."],
   ["שאלה לקבוצה (דקה).", "בתלמוד משבח רבי יהודה את הרומאים על השווקים, הגשרים והמרחצאות. רבי שמעון בר יוחאי עונה: גשרים בנו כדי לגבות מסים. שאלה: עם מי אתם מסכימים?"]],
  [["Où l’on se tient (1 min).", "Nous sommes à l’extrémité nord-est de la ville antique, au-dessus du Harod. D’ici, on voit les restes du « pont tronqué »."],
   ["Ce que l’on voit (2 min).", "Un pont de pierre long de 37 m, qui faisait passer la rue de la Vallée au-dessus du cours d’eau. La rue a été tracée à l’époque romaine le long du Nahal Amal ; elle menait du centre-ville à la porte nord-est."],
   ["La porte et le marché (1 min).", "Après le pont, la rue continuait jusqu’à la porte de la ville, près de laquelle se tenait un marché. Selon la synthèse du ministère des Affaires étrangères, la porte avait une ouverture large de 7 m, couverte d’une voûte."],
   ["Question au groupe (1 min).", "Dans le Talmud, Rabbi Yehouda loue les Romains pour leurs marchés, leurs ponts et leurs bains. Rabbi Shimon bar Yohaï répond : les ponts, ils les ont bâtis pour percevoir des taxes. Question : avec qui êtes-vous d’accord ?"]]),
 "bs_harod": (5, [DBS, D19, RTG], [
   ["איפה עומדים (דקה).", "אנחנו מעל נחל חרוד, שעובר מצפון לתל."],
   ["פתחו של גן עדן (2 דקות).", "ריש לקיש אמר: ״אם גן עדן בארץ ישראל הוא, בית שאן פתחו״ (תלמוד בבלי, עירובין י״ט ע״א). הכוונה לשפע המעיינות והמים בעמק. בשנת 2007 שינתה המועצה האזורית את שמה ל״עמק המעיינות״."],
   ["מים נקיים, מים מלוכלכים (דקה).", "לפי סיכום הקורס קיבלה העיר הרומית את מימיה מנחל האסי, ולכן נבנתה במקום נמוך. מערכת נפרדת סילקה את מי הביוב אל מחוץ לעיר, אל נחל חרוד."],
   ["שאלה לקבוצה (דקה).", "מצד אחד הגלבוע היבש, ומצד שני עמק שופע מים. שאלה: איך קובעים המים היכן תיבנה עיר?"]],
  [["Où l’on se tient (1 min).", "Nous sommes au-dessus du Harod, qui coule au nord du tell."],
   ["La porte du paradis (2 min).", "Resh Lakish a dit : « Si le jardin d’Éden est en terre d’Israël, Beit Shean en est la porte » (Talmud de Babylone, Érouvin 19a). Il pense à l’abondance des sources et de l’eau dans la vallée. En 2007, le conseil régional a pris le nom de « Vallée des sources »."],
   ["Eau propre, eau sale (1 min).", "Selon le résumé du cours, la ville romaine recevait son eau du Assi : c’est pourquoi on l’a bâtie en contrebas. Un réseau séparé évacuait les eaux usées hors de la ville, vers le Harod."],
   ["Question au groupe (1 min).", "D’un côté le Guilboa sec, de l’autre une vallée gorgée d’eau. Question : comment l’eau décide-t-elle de l’endroit où l’on bâtit une ville ?"]]),
 "bs_bath": (10, [RTG, D19, DBS, MFA], [
   ["איפה עומדים (דקה).", "אנחנו בבית המרחץ המערבי, לצד רחוב פלדיוס. מן הרחוב עלו לכאן במדרגות."],
   ["הגודל (2 דקות).", "בית המרחץ נבנה בסוף המאה ה-4 לספירה, על יסודות אולמות קדומים, ושונה בתקופה הביזנטית. שטחו כ-9 דונם: 100 על 90 מטרים. במרכז שמונה אולמות, שקורו בכיפות ובקמרונות. משלושה צדדים מקיפים אותו סטווים, עם חדרים, אכסדרות, בריכות ומזרקות נוי."],
   ["איך מחממים (3 דקות).", "מתחת לרצפות האולמות החמים והפושרים: היפוקאוסט. הרצפה מונחת על עמודונים מחימר, חומר שמתקשה בחום. בחדר התנורים הסמוך חיממו אוויר והזרימו אותו מתחת לרצפה ובצינורות חרס שבקירות. האולם החם, הקלדריום, היה מקורה בכיפה: האדים התעבו עליה וזלגו לאורך הקירות."],
   ["הפאר (2 דקות).", "הקירות צופו בטיח צבעוני, והרצפות בלוחות שיש ובפסיפסים. מושלי הפרובינקיה מימנו שינויים במבנה והנציחו אותם בכתובות יווניות. לפי סקירת משרד החוץ מספרת אחת הכתובות שבשנת 535 הוחלפו פסיפסים בריצוף שיש."],
   ["שאלה לקבוצה (2 דקות).", "לפי סיכום הקורס היו כאן גם חדרים פרטיים עם אמבטיות, ובאחד מהם ציור קיר וסימן של צלב. בתלמוד משבח רבי יהודה את המרחצאות של הרומאים, ורבי שמעון בר יוחאי עונה: בנו אותם כדי לעדן את עצמם. שאלה: בית מרחץ הוא רק מקום להתנקות, או גם מקום להיפגש?"]],
  [["Où l’on se tient (1 min).", "Nous sommes dans les thermes occidentaux, le long de la rue Palladius. De la rue, on y montait par des marches."],
   ["La taille (2 min).", "Les thermes sont bâtis à la fin du IVe siècle sur les fondations de salles plus anciennes, puis modifiés à l’époque byzantine. Ils couvrent environ 9 dounams : 100 m sur 90. Au centre, huit salles couvertes de coupoles et de voûtes. Sur trois côtés, des portiques avec des pièces, des exèdres, des bassins et des fontaines d’ornement."],
   ["Comment on chauffe (3 min).", "Sous le sol des salles chaudes et tièdes : l’hypocauste. Le sol repose sur des pilettes d’argile, un matériau qui durcit à la chaleur. Dans la chaufferie voisine, on chauffait l’air, qui passait sous le sol et dans des tuyaux de terre cuite logés dans les murs. La salle chaude, le caldarium, était couverte d’une coupole : la vapeur s’y condensait et ruisselait le long des murs."],
   ["Le luxe (2 min).", "Les murs étaient couverts d’un enduit coloré, les sols de plaques de marbre et de mosaïques. Les gouverneurs de la province ont financé des transformations et les ont fait graver en grec. Selon la synthèse du ministère des Affaires étrangères, une inscription dit qu’en 535 des mosaïques ont été remplacées par un dallage de marbre."],
   ["Question au groupe (2 min).", "Selon le résumé du cours, il y avait aussi des pièces privées avec des baignoires ; l’une porte une peinture murale et le signe d’une croix. Dans le Talmud, Rabbi Yehouda loue les bains des Romains, et Rabbi Shimon bar Yohaï répond : ils les ont bâtis pour leur propre plaisir. Question : des thermes, est-ce seulement un endroit où l’on se lave, ou aussi un endroit où l’on se rencontre ?"]]),
 "bs_wall": (6, [D19, DBS, MFA], [
   ["איפה עומדים (דקה).", "את החומה לא רואים במרכז האתר. מדברים עליה מול הדגם של העיר: בדגם חומה ושישה שערים."],
   ["החומה (2 דקות).", "לפי מסמכי הקורס לא הוקפה העיר הרומית חומה: החומה נבנתה בתקופה הביזנטית. לפי סקירת משרד החוץ: במאות ה-4–5, באורך של כ-4.5 קילומטרים ובעובי 2.5 מטרים, עם מגדלים רבועים רבים."],
   ["כתובת רחוב (2 דקות).", "בשנת 1973 נחשפה בבית הכנסת העתיק ברחוב כתובת פסיפס בת 29 שורות. היא עוסקת במצוות התלויות בארץ, שמיטה ומעשרות, ומזכירה שישה משערי בית שאן: למשל ״פילי דה קמפון״, שער המחנה. ״פילי״: שער."],
   ["שאלה לקבוצה (דקה).", "לפי מסמכי הקורס נחשבה סקיתופוליס עצמה עיר של נוכרים, שמצוות התלויות בארץ אינן חלות בה. שאלה: למה חשוב היה לכתוב ברצפת בית כנסת היכן עוברים שערי העיר?"]],
  [["Où l’on se tient (1 min).", "La muraille ne se voit pas au centre du site. On en parle devant la maquette de la ville : elle montre un mur et six portes."],
   ["La muraille (2 min).", "Selon les documents du cours, la ville romaine n’avait pas de muraille : le mur est byzantin. Selon la synthèse du ministère des Affaires étrangères : IVe–Ve siècles, environ 4,5 km de long, 2,50 m d’épaisseur, avec de nombreuses tours carrées."],
   ["L’inscription de Rehov (2 min).", "En 1973, on dégage dans l’ancienne synagogue de Rehov une inscription en mosaïque de 29 lignes. Elle traite des commandements liés à la terre, année sabbatique et dîmes, et cite six portes de Beit Shean : par exemple « Pili de-Kampon », la porte du camp. « Pili » : porte."],
   ["Question au groupe (1 min).", "Selon les documents du cours, Scythopolis elle-même passait pour une ville de non-Juifs, où les commandements liés à la terre ne s’appliquent pas. Question : pourquoi était-il important d’écrire, sur le sol d’une synagogue, où passent les portes de la ville ?"]]),
 "bs_quake": (10, [D19, DBS, RTG], [
   ["איפה עומדים (דקה).", "אנחנו ברחוב סילבנוס, מול העמודים ששוכבים על רצפת הרחוב. כאן הם נפלו."],
   ["מה קרה (2 דקות).", "ב-18 בינואר 749 פגעה באזור רעידת אדמה. קירות, עמודים, כותרות, גגות וקמרונות אבן קרסו: את המפולת מוצאים בכל שטחי החפירה. לפי סיכום הקורס מוערכת עוצמת הרעש ב-7 עד 7.8, והוא החריב ערים נוספות באזור, בהן טבריה."],
   ["איך יודעים את התאריך (3 דקות).", "במקורות היהודיים נקרא האסון ״רעש שביעית״. בגניזה של קהיר נמצאו פיוטי קינה שנכתבו לצום כ״ג בשבט, לזכר הרעש: מכאן היום המדויק. ומה פירוש ״שביעית״? סיכום הקורס מזכיר את שנת השמיטה, אבל מעיר ששנת 749 עצמה לא הייתה שנת שמיטה. זו שאלה פתוחה."],
   ["למה העיר נשמרה (2 דקות).", "הרעש שבר את מערכות המים של העיר. שיטפון של סחף, בעובי של כ-2 מטרים, כיסה את ההריסות ושמר אותן עד החפירות. מדריך הסיור של הקורס מכנה את בית שאן ״פומפיי הישראלית״."],
   ["אחרי הרעש (2 דקות).", "העיר כבר הייתה בירידה: אחרי הכיבוש הערבי התמעטו תושביה, והמרכז השלטוני עבר לטבריה. אחרי הרעש נשכח השם סקיתופוליס, והמקום נקרא ביסאן. שאלה לקבוצה: למה משאירים המשחזרים עמודים שבורים על הקרקע, ולא מקימים את כולם?"]],
  [["Où l’on se tient (1 min).", "Nous sommes rue Silvanus, face aux colonnes couchées sur le sol de la rue. C’est ici qu’elles sont tombées."],
   ["Ce qui s’est passé (2 min).", "Le 18 janvier 749, un séisme frappe la région. Murs, colonnes, chapiteaux, toits et voûtes de pierre s’effondrent : on retrouve ces décombres dans toutes les zones de fouille. Selon le résumé du cours, sa magnitude est estimée entre 7 et 7,8, et il détruit d’autres villes de la région, dont Tibériade."],
   ["Comment connaît-on la date (3 min).", "Les sources juives appellent la catastrophe « le séisme de la septième ». Dans la Gueniza du Caire, on a trouvé des poèmes de lamentation écrits pour le jeûne du 23 Shevat, en souvenir du séisme : d’où le jour exact. Et que veut dire « la septième » ? Le résumé du cours évoque l’année sabbatique, mais note que 749 n’en était pas une. La question reste ouverte."],
   ["Pourquoi la ville s’est conservée (2 min).", "Le séisme a brisé les réseaux d’eau de la ville. Une coulée d’alluvions, épaisse d’environ 2 m, a recouvert les ruines et les a protégées jusqu’aux fouilles. Le guide de la sortie du cours appelle Beit Shean « la Pompéi d’Israël »."],
   ["Après le séisme (2 min).", "La ville déclinait déjà : après la conquête arabe, sa population avait diminué et le centre du pouvoir était passé à Tibériade. Après le séisme, le nom de Scythopolis est oublié et le lieu s’appelle Beisan. Question au groupe : pourquoi les restaurateurs laissent-ils des colonnes brisées au sol, au lieu de les relever toutes ?"]]),
 "bs_latrine": (5, [RTG, D19, DBS], [
   ["איפה עומדים (דקה).", "אנחנו במבנה השירותים הציבורי, לצד בית המרחץ. הוא נבנה לבאי התיאטרון ובית המרחץ."],
   ["מה רואים (2 דקות).", "במרכז חצר מעוטרת בעמודים שנושאים כותרות. זה מרחב משותף: יושבים בין לוחות אבן, ומים זורמים מתחת למושב מסלקים את הפסולת. על הקירות נשאר קרום של טרוורטין מן המים."],
   ["איך מתנקים (דקה).", "לפני המושבים עוברת תעלה שנייה, של מים נקיים. בה טבלו מקל שבקצהו ספוג, והתנקו בו."],
   ["סיפור ושאלה (דקה).", "מדריך הסיור של הקורס מציע לספר כאן על הקיסר אספסיאנוס ועל האמרה ״כסף אינו מסריח״. שאלה: מה מלמד בית שימוש משותף על מושג הפרטיות בעיר רומית?"]],
  [["Où l’on se tient (1 min).", "Nous sommes dans les latrines publiques, à côté des thermes. Elles ont été bâties pour le public du théâtre et des bains."],
   ["Ce que l’on voit (2 min).", "Au centre, une cour ornée de colonnes à chapiteaux. C’est un espace commun : on s’assoit entre des dalles de pierre, et l’eau qui court sous le siège emporte les déchets. Sur les murs reste une croûte de travertin laissée par l’eau."],
   ["Comment on se nettoie (1 min).", "Devant les sièges court une seconde rigole, d’eau propre. On y trempait un bâton terminé par une éponge pour se nettoyer."],
   ["Une histoire et une question (1 min).", "Le guide de la sortie du cours propose de raconter ici l’empereur Vespasien et le mot « l’argent n’a pas d’odeur ». Question : que nous apprennent des toilettes communes sur l’idée d’intimité dans une ville romaine ?"]]),
 "bs_sigma": (10, [RTG, D19, DBS, MFA], [
   ["איפה עומדים (דקה).", "אנחנו ברחבה חצי-עגולה שנפתחת אל רחוב פלדיוס. צורתה כצורת האות היוונית סיגמה, וכתובת שנמצאה במקום אכן מכנה אותה ״סיגמה״."],
   ["מה רואים (2 דקות).", "הרחבה מרוצפת לוחות אבן. סביבה 12 חדרים שנפתחו אליה, ובחזיתם סטיו. בחלק מן החדרים פסיפסים צבעוניים: דגמים גאומטריים וצמחיים, בעלי חיים וכתובות ביוונית."],
   ["מתי ולמה (2 דקות).", "לפי כתובת בפסיפס נבנתה הסיגמה בראשית המאה ה-6. לפי סיכום הקורס היו החדרים חנויות, וכנראה עבדו כאן גם זונות. כאן אפשר לספר על שלושת החכמים: רבי יהודה משבח את השווקים של הרומאים, רבי שמעון בר יוחאי עונה שבנו אותם כדי להושיב בהם זונות, ורבי יוסי שותק."],
   ["טיכה (3 דקות).", "באחד החדרים, בתוך מדליון: טיכה, אלת המזל ואלת העיר. לראשה כתר בצורת חומה עם מגדלים, ובידה קרן שפע. שאלה לקבוצה: העיר כבר נוצרית, אז מה עושה כאן אלה? בסיכום הקורס מוצעת תשובה: כתר החומה הוא סמל של עיר."],
   ["לפני ואחרי (2 דקות).", "ממערב לסיגמה נמצאים שרידי אודאון: תיאטרון קטן ומקורה מן התקופה הרומית. ומה קרה אחר כך? לפי סקירת משרד החוץ, עד המאה ה-8 נחסם רחוב פלדיוס, והרחבה הפכה לבית קברות."]],
  [["Où l’on se tient (1 min).", "Nous sommes sur une place en demi-cercle qui s’ouvre sur la rue Palladius. Elle a la forme de la lettre grecque sigma, et une inscription trouvée sur place l’appelle bien « Sigma »."],
   ["Ce que l’on voit (2 min).", "La place est pavée de dalles de pierre. Autour, 12 pièces ouvraient sur elle, précédées d’un portique. Certaines ont des mosaïques colorées : motifs géométriques et végétaux, animaux, inscriptions grecques."],
   ["Quand, pourquoi (2 min).", "Selon une inscription en mosaïque, la Sigma date du début du VIe siècle. Selon le résumé du cours, les pièces étaient des boutiques, et des prostituées y travaillaient sans doute aussi. C’est l’endroit pour raconter les trois sages : Rabbi Yehouda loue les marchés des Romains, Rabbi Shimon bar Yohaï répond qu’ils les ont bâtis pour y installer des prostituées, et Rabbi Yossi se tait."],
   ["Tyché (3 min).", "Dans l’une des pièces, dans un médaillon : Tyché, déesse de la Fortune et de la ville. Elle porte une couronne en forme de muraille à tours et tient une corne d’abondance. Question au groupe : la ville est déjà chrétienne, alors que fait ici une déesse ? Le résumé du cours propose une réponse : la couronne-muraille est le symbole d’une ville."],
   ["Avant, après (2 min).", "À l’ouest de la Sigma se trouvent les restes d’un odéon : un petit théâtre couvert d’époque romaine. Et ensuite ? Selon la synthèse du ministère des Affaires étrangères, au VIIIe siècle la rue Palladius est barrée et la place devient un cimetière."]]),
 "bs_east_bath": (5, [RTG, MFA], [
   ["איפה עומדים (דקה).", "אנחנו בבית המרחץ המזרחי, ליד רחוב סילבנוס."],
   ["מה רואים (2 דקות).", "במערב המבנה: אולם רבוע, 20 על 20 מטרים. בפינותיו ארבע אומנות מעוטרות בגומחות, שעליהן נשענה כיפת אבן. ברצפתו בריכות של מים קרים: כנראה זה האולם הקר, הפריגידריום. במזרח המבנה: האולם החם, הקלדריום, ומערכת ההיפוקאוסט."],
   ["מתי, ומה נמצא (דקה).", "בית המרחץ נבנה בתקופה הרומית ושופץ בתקופה הביזנטית. בבור נמצאו שברי פסלים: דיוניסוס צעיר בגודל טבעי, אפרודיטה, קיסר בשריון ואתנה."],
   ["שאלה לקבוצה (דקה).", "מי לדעתכם השליך פסלים של אלים ושל קיסר אל בור, ולמה?"]],
  [["Où l’on se tient (1 min).", "Nous sommes dans les thermes orientaux, près de la rue Silvanus."],
   ["Ce que l’on voit (2 min).", "À l’ouest du bâtiment : une salle carrée de 20 m sur 20. À ses angles, quatre piliers ornés de niches portaient une coupole de pierre. Dans son sol, des bassins d’eau froide : sans doute la salle froide, le frigidarium. À l’est du bâtiment : la salle chaude, le caldarium, et l’hypocauste."],
   ["Quand, et ce qu’on a trouvé (1 min).", "Les thermes sont romains et ont été rénovés à l’époque byzantine. Dans une fosse, on a trouvé des fragments de statues : un jeune Dionysos grandeur nature, une Aphrodite, un empereur en cuirasse et une Athéna."],
   ["Question au groupe (1 min).", "Qui, à votre avis, a jeté dans une fosse des statues de dieux et d’un empereur, et pourquoi ?"]]),
 "bs_agora": (5, [RTG, MFA], [
   ["איפה עומדים (דקה).", "אנחנו ברחבה גדולה בלב העיר: האגורה הביזנטית."],
   ["מה רואים (2 דקות).", "רחבה מוקפת סטווים, ששימשה מרכז מסחרי. הסטיו המערבי מרוצף פסיפסים, ובהם מתוארות חיות. חפשו עם הקבוצה את האריה."],
   ["לפני ואחרי (דקה).", "לפי סקירת משרד החוץ עמדה כאן בתקופה הרומית הבזיליקה האזרחית, 70 על 30 מטרים, והאגורה החליפה אותה בתקופה הביזנטית. בתקופה האומיית הוקם ברחבה מרכז גדול לייצור כלי חרס."],
   ["שאלה לקבוצה (דקה).", "מסחר, משפט ומלאכה במקום אחד. שאלה: איפה נמצאת ״האגורה״ של העיר שלכם היום?"]],
  [["Où l’on se tient (1 min).", "Nous sommes sur une grande place au cœur de la ville : l’agora byzantine."],
   ["Ce que l’on voit (2 min).", "Une place entourée de portiques, qui servait de centre commercial. Le portique ouest est pavé de mosaïques où figurent des animaux. Cherchez le lion avec le groupe."],
   ["Avant, après (1 min).", "Selon la synthèse du ministère des Affaires étrangères, la basilique civile romaine se trouvait ici, 70 m sur 30 ; l’agora la remplace à l’époque byzantine. À l’époque omeyyade, un grand atelier de poterie s’installe sur la place."],
   ["Question au groupe (1 min).", "Commerce, justice et artisanat au même endroit. Question : où se trouve aujourd’hui « l’agora » de votre ville ?"]]),
 "bs_cult": (5, [RTG, D19], [
   ["איפה עומדים (דקה).", "אנחנו במתחם הפולחני: מכלול דתי מן המאות ה-1–2 לספירה."],
   ["מה היה כאן (2 דקות).", "מקדש, מזבחות ונימפאון. המקדש נבנה על פודיום מוגבה ומרובע, ועלו אליו במדרגות. על המזבחות נחרתו כתובות."],
   ["הקשר אל התל (דקה).", "סיכום הקורס מספר על מעבר מקורה, בעל שלוש קשתות, שעלה ממקדש דיוניסוס אל מקדש זאוס שבראש התל. לפי אותו סיכום נמצאים היום במוזאון ישראל שני מזבחות, שעמדו בחזית מקדש דיוניסוס."],
   ["שאלה לקבוצה (דקה).", "מה אפשר ללמוד מכתובת שנחרתה על מזבח: מי הקדיש אותו, למי ולמה?"]],
  [["Où l’on se tient (1 min).", "Nous sommes dans le complexe cultuel : un ensemble religieux des Ier–IIe siècles."],
   ["Ce qu’il y avait ici (2 min).", "Un temple, des autels et un nymphée. Le temple était bâti sur un podium carré surélevé, où l’on montait par des marches. Des inscriptions sont gravées sur les autels."],
   ["Le lien avec le tell (1 min).", "Le résumé du cours parle d’un passage couvert à trois arches, qui montait du temple de Dionysos au temple de Zeus, au sommet du tell. Selon ce même résumé, deux autels qui se dressaient devant le temple de Dionysos sont aujourd’hui au musée d’Israël."],
   ["Question au groupe (1 min).", "Que peut nous apprendre une inscription gravée sur un autel : qui l’a offert, à qui et pourquoi ?"]]),
}

def apply(monuments):
    """Pose le déroulé et complète les sources de chaque fiche (sans doublon). Renvoie le nombre de fiches servies."""
    n = 0
    for m in monuments:
        if m["id"] in GUIDES:
            mn, src, he, fr = GUIDES[m["id"]]
            m["guide"] = {"min": mn, "he": he, "fr": fr}
            seen = []
            for s in m["sources"] + src:
                if s not in seen: seen.append(s)
            m["sources"] = seen
            n += 1
    return n

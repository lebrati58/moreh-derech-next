#!/usr/bin/env python3
"""Build the 2026-12-16 snapshot: python3 build.py INPUTDIR OUTPUTDIR
Requires Python 3.9+ and beautifulsoup4. No network or geocoding.
Names are draft UI transcriptions, not evidence for identifying a street.
"""
import csv
import hashlib
import json
import re
import sys
from collections import Counter, defaultdict
from datetime import date
from pathlib import Path
from urllib.parse import urlparse

from bs4 import BeautifulSoup

# Hebrew key | French | English (empty = same spelling) | Russian
TRANSCRIPTIONS = """
זכריה הנביא|Zacharie le prophète|Zechariah the prophet|Пророк Захария
שמואל הנביא|Samuel le prophète|Samuel the prophet|Пророк Самуил
הושע הנביא|Osée|Hosea|Осия
חבקוק הנביא|Habacuc|Habakkuk|Аввакум
עובדיה הנביא|Abdias|Obadiah|Авдий
יחזקאל הנביא|Ézéchiel|Ezekiel|Иезекииль
מלאכי הנביא|Malachie|Malachi|Малахия
חגי הנביא|Aggée|Haggai|Аггей
זכריה בן יהוידע|Zacharie fils de Yehoyada|Zechariah son of Jehoiada|Захария, сын Иодая
משה רבנו|Moïse|Moses|Моисей
מרים הנביאה|Myriam la prophétesse|Miriam the prophetess|Пророчица Мириам
יהושע בן נון|Josué fils de Noun|Joshua son of Nun|Иисус Навин
עלי הכהן|Éli le prêtre|Eli the priest|Священник Илий
אהרן הכהן|Aaron le prêtre|Aaron the priest|Священник Аарон
דוד המלך|Le roi David|King David|Царь Давид
עזרא הסופר|Esdras le scribe|Ezra the scribe|Книжник Ездра
זכריה בן הקצב|Zacharie ben Hakatsav|Zechariah ben HaKatzav|Захария бен ха-Кацав
יהוידע הכהן|Yehoyada le prêtre|Jehoiada the priest|Священник Иодай
נחום הנביא|Nahoum|Nahum|Наум
ירמיהו הנביא|Jérémie|Jeremiah|Иеремия
עמוס הנביא|Amos||Амос
אלישע הנביא|Élisée|Elisha|Елисей
יונה הנביא|Jonas|Jonah|Иона
יואל הנביא|Joël|Joel|Иоиль
דניאל הנביא|Daniel||Даниил
דבורה הנביאה|Déborah|Deborah|Девора
חולדה הנביאה|Houlda|Huldah|Хульда
ישעיהו הנביא|Isaïe|Isaiah|Исайя
מיכה המורשתי|Michée de Morésheth|Micah of Moresheth|Михей Морасфитянин
צפניה הנביא|Sophonie|Zephaniah|Софония
אסתר המלכה|La reine Esther|Queen Esther|Царица Эстер
רמב"ם|Maïmonide|Maimonides|Маймонид
בנימין זאב הרצל|Théodore Herzl|Theodor Herzl|Теодор Герцль
דוד בן-גוריון|David Ben Gourion|David Ben-Gurion|Давид Бен-Гурион
זאב ז'בוטינסקי|Zeev Jabotinsky|Ze'ev Jabotinsky|Зеэв Жаботинский
מנחם בגין|Menahem Begin|Menachem Begin|Менахем Бегин
שלום שבזי|Chalom Chabazi|Shalom Shabazi|Шалом Шабази
חיים ויצמן|Haïm Weizmann|Chaim Weizmann|Хаим Вейцман
חנה סנש|Hannah Szenes|Hannah Senesh|Хана Сенеш
חיים נחמן ביאליק|Haïm Nahman Bialik|Hayim Nahman Bialik|Хаим Нахман Бялик
אברהם יצחק הכהן קוק|Abraham Isaac Kook||Авраам Ицхак Кук
יצחק שדה|Yitzhak Sadeh||Ицхак Саде
רש"י|Rachi|Rashi|Раши
יוסף טרומפלדור|Joseph Trumpeldor||Иосиф Трумпельдор
יצחק רבין|Yitzhak Rabin||Ицхак Рабин
אלי כהן|Eli Cohen||Эли Коэн
משה שרת|Moshe Sharett||Моше Шарет
אחד העם|Ahad Haam|Ahad Ha'am|Ахад ха-Ам
הנרייטה סאלד|Henrietta Szold||Генриетта Сольд
ש"י עגנון|S. Y. Agnon||Шмуэль Йосеф Агнон
נעמי שמר|Naomi Shemer||Наоми Шемер
אהרן דוד גורדון|Aaron David Gordon||Аарон Давид Гордон
אליהו גולומב|Eliyahou Golomb|Eliyahu Golomb|Элияху Голомб
דוד רמז|David Remez||Давид Ремез
יצחק בן-צבי|Yitzhak Ben-Zvi||Ицхак Бен-Цви
דוד רזיאל|David Raziel||Давид Разиэль
דב בר בורוכוב|Dov Ber Borochov||Дов Бер Борохов
חיים ארלוזורוב|Haïm Arlozoroff|Haim Arlosoroff|Хаим Арлозоров
ברל כצנלסון|Berl Katznelson||Берл Кацнельсон
דוד אלעזר|David Elazar||Давид Элазар
יגאל אלון|Yigal Allon||Игаль Алон
לאה גולדברג|Léa Goldberg|Leah Goldberg|Лея Гольдберг
גולדה מאיר|Golda Meir||Голда Меир
יוסף חיים ברנר|Yossef Haïm Brenner|Yosef Haim Brenner|Йосеф Хаим Бреннер
מקס נורדאו|Max Nordau||Макс Нордау
משה דיין|Moshe Dayan||Моше Даян
נחום סוקולוב|Nahum Sokolow||Нахум Соколов
שלום עליכם|Cholem Aleikhem|Sholem Aleichem|Шолом-Алейхем
יצחק שמיר|Yitzhak Shamir||Ицхак Шамир
לוי אשכול|Levi Eshkol||Леви Эшколь
מרדכי אנילביץ'|Mordechai Anielewicz||Мордехай Анелевич
שאול טשרניחובסקי|Shaul Tchernichovsky||Шауль Черниховский
שושנה דמארי|Shoshana Damari||Шошана Дамари
אליעזר בן-יהודה|Éliézer Ben-Yehouda|Eliezer Ben-Yehuda|Элиэзер Бен-Йехуда
זלמן שזר|Zalman Shazar||Залман Шазар
יוסף שפרינצק|Yossef Sprinzak|Yosef Sprinzak|Йосеф Шпринцак
מאיר בר-אילן|Meïr Bar-Ilan|Meir Bar-Ilan|Меир Бар-Илан
רבי עקיבא|Rabbi Akiva||Рабби Акива
אברהם אבן עזרא|Abraham ibn Ezra||Авраам ибн Эзра
בן-ציון מאיר חי עוזיאל|Ben-Zion Meïr Haï Ouziel|Ben-Zion Meir Hai Uziel|Бен-Цион Меир Хай Узиэль
האר"י|Isaac Louria|Isaac Luria|Ицхак Лурия
חיים לסקוב|Haïm Laskov|Haim Laskov|Хаим Ласков
יוסף קארו|Joseph Caro|Joseph Karo|Йосеф Каро
נתן אלתרמן|Nathan Alterman||Натан Альтерман
אדמונד ג'יימס דה רוטשילד|Edmond James de Rothschild||Эдмон Джеймс де Ротшильд
החזון איש|Hazon Ich|Chazon Ish|Хазон Иш
חיים בר-לב|Haïm Bar-Lev|Haim Bar-Lev|Хаим Бар-Лев
יצחק אייזיק הלוי הרצוג|Isaac Herzog|Yitzhak Isaac Herzog|Ицхак Айзик Герцог
עפרה חזה|Ofra Haza||Офра Хаза
שמעון בר יוחאי|Chimon bar Yohaï|Shimon bar Yochai|Шимон бар Йохай
אהוד מנור|Ehud Manor||Эхуд Манор
מנחם אוסישקין|Menahem Oussichkine|Menachem Ussishkin|Менахем Усышкин
עוזי חיטמן|Ouzi Hitman|Uzi Hitman|Узи Хитман
רב סעדיה גאון|Saadia Gaon||Саадия Гаон
רחל המשוררת|Rachel la poétesse|Rachel the poet|Поэтесса Рахель
ארתור ג'יימס בלפור|Arthur James Balfour||Артур Джеймс Бальфур
דב הוז|Dov Hoz||Дов Хоз
משה מונטיפיורי|Moïse Montefiore|Moses Montefiore|Мозес Монтефиоре
נחמיה בן חכליה|Néhémie fils de Hakalia|Nehemiah son of Hacaliah|Неемия, сын Ахалии
עובדיה יוסף|Ovadia Yossef|Ovadia Yosef|Овадия Йосеф
שמואל מוהליבר|Samuel Mohilever||Шмуэль Могилевер
יהודה הלוי|Juda Halévi|Judah Halevi|Иегуда Галеви
אבן סינא|Avicenne|Avicenna|Ибн Сина
אבן ח'לדון|Ibn Khaldoun|Ibn Khaldun|Ибн Хальдун
עלי בן אבי טאלב|Ali ibn Abi Talib||Али ибн Абу Талиб
שאול המלך|Le roi Saül|King Saul|Царь Саул
שלמה המלך|Le roi Salomon|King Solomon|Царь Соломон
צלאח א-דין|Saladin||Саладин
שלמה אבן גבירול|Salomon ibn Gabirol|Solomon ibn Gabirol|Шломо ибн Габироль
אבו בכר|Abou Bakr|Abu Bakr|Абу Бакр
עומר בן אל-ח'טאב|Omar ibn al-Khattab|Umar ibn al-Khattab|Умар ибн аль-Хаттаб
שמעון בר כוכבא|Simon Bar Kokhba||Шимон Бар-Кохба
אבן רושד|Averroès|Averroes|Ибн Рушд
עות'מאן בן עפאן|Othman ibn Affan|Uthman ibn Affan|Усман ибн Аффан
אליעזר קפלן|Éliézer Kaplan|Eliezer Kaplan|Элиэзер Каплан
אל-מותנבי|Al-Moutanabbi|Al-Mutanabbi|Аль-Мутанабби
אל-ראזי|Al-Razi||Ар-Рази
משה הס|Moïse Hess|Moses Hess|Мозес Гесс
"""
NAMES = {}
for line in TRANSCRIPTIONS.strip().splitlines():
    he, fr, en, ru = line.split('|')
    NAMES[he] = dict(he=he, fr=fr, en=en or fr, ru=ru)

SAGES = {
    'זכריה בן הקצב','רמב"ם','שלום שבזי','אברהם יצחק הכהן קוק','רש"י','מאיר בר-אילן',
    'רבי עקיבא','אברהם אבן עזרא','בן-ציון מאיר חי עוזיאל','האר"י','יוסף קארו','החזון איש',
    'יצחק אייזיק הלוי הרצוג','שמעון בר יוחאי','רב סעדיה גאון','עובדיה יוסף','שמואל מוהליבר',
    'יהודה הלוי','שלמה אבן גבירול'
}
ALIASES = {
    'יהוידע הכהן':['יהויada'], 'בנימין זאב הרצל':['Binyamin Zeev Herzl','תאודור הרצל'],
    'יצחק רבין':['Itzhak Rabin','Yitzhak Rabin'], 'זאב ז\'בוטינסקי':['Vladimir Jabotinsky'],
    'אהרן דוד גורדון':['A. D. Gordon','א ד גורדון'], 'שמעון בר יוחאי':['רשב"י','Rashbi'],
    'רמב"ם':['משה בן מימון','Moses ben Maimon'], 'רש"י':['שלמה יצחקי','Shlomo Yitzhaki'],
    'אבן סינא':['Ibn Sina'], 'אבן רושד':['Ibn Rushd'], 'אברהם יצחק הכהן קוק':['Avraham Yitzhak Kook'],
}
CONF = {'élevé':'HIGH','moyen':'MEDIUM','faible':'LOW','—':'UNKNOWN'}
MONTHS = 'tishrei cheshvan kislev tevet shevat adar adar2 nisan iyar sivan tamuz av elul'.split()


def check(ok, message):
    if not ok:
        raise ValueError(message)


def unique(pairs):
    result = dict(pairs)
    check(len(result) == len(pairs), "Duplicate JSON key")
    return result


def load_dates(src):
    def load(name):
        return json.loads((src/f'{name}.json').read_text(encoding='utf8'), object_pairs_hook=unique)
    base, prophets, streets = map(load, ('Rappels-Israel','Neviim','Rues-Israel'))
    check(len(base)==86 and len(prophets)==16 and len(streets)==78, 'Unexpected snapshot size')
    check(base == {**prophets, **streets} == {**streets, **prophets}, 'Date or note disagreement')
    for key, event in base.items():
        check(set(event) == {'d','m','k','note'} and event['k']=='h' and event['m'] in MONTHS
              and type(event['d']) is int and 1 <= event['d'] <= 30 and isinstance(event['note'], str), key)
    return base


def import_person(people, row, biblical, dates):
    cols = row.select('td')
    original = row.bdi.text.strip()
    key = 'יהוידע הכהן' if original=='יהויada' else original
    event = dates.get(key, {})
    check(event.get('m','') == row['data-month'] and str(event.get('d','non trouvé'))==cols[2].text, key)
    initial = CONF[row['data-score']]
    check((initial=='UNKNOWN') == (not event), key)
    if key in people:
        check(people[key]['initialConfidence']==initial, key)
    else:
        category = 'sages' if key in SAGES else 'prophets' if biblical and key!='יהוידע הכהן' else 'history'
        if key in {'חבקוק הנביא','עובדיה הנביא','שמעון בר יוחאי'}:
            kind = 'hiloula'
        elif biblical or key in {'נחמיה בן חכליה','רבי עקיבא','שלום שבזי'}:
            kind = 'tradition'
        else:
            kind = 'death'
        people[key] = dict(
            id='person-'+hashlib.sha256(key.encode()).hexdigest()[:16],
            aliases=list(ALIASES.get(key, [])), names=NAMES[key], translationStatus='draft',
            category=category, kind=kind, place=cols[1].text.strip(),
            initialConfidence=initial, note=event.get('note',''), sources=[])
    item = people[key]
    if event.get('m') == 'adar2':
        item['adar'] = 'adar2'
    elif event.get('m') == 'adar' and event['note'].startswith('Adar I '):
        item['adar'] = 'adar1'
    if cols[4].small:
        item['civil'] = date.fromisoformat(cols[4].small.text.split()[0]).isoformat()
        cols[4].small.decompose()
    note = cols[4].get_text(' ',strip=True)
    if note and not item['note']:
        item['note'] = note
    if note.endswith('Confirmer le personnage pour le prénom seul.'):
        item['streetCaution'] = 'Confirmer le personnage pour le prénom seul.'
    for alias in row.get('data-alias','').split():
        if alias not in item['aliases']:
            item['aliases'].append(alias)
    for link in cols[5].select('a[href]'):
        url = link['href']
        check(urlparse(url).scheme == 'https' and urlparse(url).hostname, url)
        if not any(s['url']==url for s in item['sources']):
            item['sources'].append(dict(url=url, label=link.get_text(' ',strip=True)))


def load_streets(src, tables, people):
    # Only the HTML preserves the 303 group boundaries for rows with an empty identity.
    labels, groups = {}, {}
    for i, table in enumerate(tables[2:]):
        for row in table.select('tbody tr'):
            group = row.bdi.text.strip()
            check(group not in groups, group)
            groups[group] = int(row.summary.text.split()[0])
            for strong in row.select('strong'):
                label, size = re.fullmatch(r'(.+) \((\d+)\)',strong.text).groups()
                check(label not in labels, label)
                labels[label] = (group, group if i < 2 else '', int(size))
    exact, codes = defaultdict(set), defaultdict(set)
    result = []
    with (src/'Rues-localites.csv').open(encoding='utf-8-sig',newline='') as f:
        rows = csv.reader(f)
        next(rows)
        for key, label, code, city, group_size, exact_size, status in rows:
            group, candidate, n = labels[label]
            check(code.isdigit() and city and candidate == key, (label,code,key))
            check(int(group_size) == groups[group] and int(exact_size)==n, label)
            if key:
                check(CONF.get(status,'UNKNOWN')==people[key]['initialConfidence'], key)
            codes[group].add(code)
            exact[label].add(code)
            result.append([key,label,code,city])
    check(len(result)==15450 and len({tuple(x) for x in result})==len(result),'Unexpected rows')
    check(len(groups)==409 and len({x[0] for x in result if x[0]})==106, 'Unexpected groups')
    for group,size in groups.items():
        check(size==len(codes[group]) and size>=20, (group,size,len(codes[group])))
    for label,(_,_,n) in labels.items():
        check(n==len(exact[label]), (label,n,len(exact[label])))
    return result


def build(src, out):
    dates = load_dates(src)
    tables = BeautifulSoup((src/'Hiloulot-Israel.html').read_text(encoding='utf8'),'html.parser').select('table')
    check(len(tables)==5, 'Missing HTML table')
    people = {}
    for i,table in enumerate(tables[:4]):
        for row in table.select('tbody tr'):
            import_person(people,row,i<2,dates)
    check(set(people)==set(NAMES) and dates.keys() <= people.keys(), 'Unexpected people')
    rows = load_streets(src,tables,people)
    out.mkdir(exist_ok=True,parents=True)
    for name,data in [('people',people),('reminders',dates),('streets',rows)]:
        (out/f'{name}.json').write_text(json.dumps(data, ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf8')
    print(len(people), Counter(v['initialConfidence'] for v in people.values()))
    print(len({s['url'] for v in people.values() for s in v['sources']}),'distinct imported links')
    print(len(rows),'rows',len({r[2] for r in rows}),'localities',len({r[2] for r in rows if r[0]}),'with candidates')


if __name__ == '__main__':
    build(Path(sys.argv[1]),Path(sys.argv[2]))

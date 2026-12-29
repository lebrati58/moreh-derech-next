# Fiches רט״ג quotidiennes — journal

Règle fixée par Lionel le 4 décembre 2026 (« une fiche רט״ג par jour »), accélérée par lui le 7 décembre 2026 : **six passages par jour, une seule fiche de lieu par passage**. Le niveau de preuve ne change pas. Une seule branche (`claude/rtg-quotidien`) et une seule PR qui s'allonge ; Lionel la met en ligne en disant « yallah ».

Même format et même niveau de preuve que le lot 14 ([Mamshit et Hérodion](mamshit-herodium-brochures.md)) : cinq repères, un conseil, trois stations, trois exercices ouverts (niveaux 1, 2, 3). Chaque fait porte la page physique du PDF et une citation exacte. Seule la sélection publiée est contrôlée : aucun audit intégral du document (`fullyAudited: false`).

Ordre : la liste de `public/rtg/places.json` (46 lieux du calque רט״ג de la carte). Un lieu est « fait » quand un de ses documents porte `"fx": true`. Depuis le 5e passage du 7 décembre 2026, la carte est épuisée : on continue avec les brochures en hébreu de `content/rtg/national-coverage.json` (voir « Suite »).

## Lieux de la PR #179 (fusionnée le 16 décembre 2026)

| Date | Lieu | Fiche | Source officielle | Pages | SHA-256 du PDF lu |
| --- | --- | --- | --- | --- | --- |
| 9 décembre 2026 (1er passage) | גן לאומי כורזים (pas de lieu du jeu : la fiche n'est pas sur la carte du jeu) | `rtg-sites.html#/s/korazim` · `content/rtg/facts/f5e93e7c2977.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2021/02/%D7%9B%D7%95%D7%A8%D7%96%D7%99%D7%9D-%D7%A2%D7%91%D7%A8%D7%99%D7%AA.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%92%d7%9f-%d7%9c%d7%90%d7%95%d7%9e%d7%99-%d7%9b%d7%95%d7%a8%d7%96%d7%99%d7%9d/) | 1 et 2 (PDF de 2 pages) | `f5e93e7c2977af50b1d07567cbd0da0164384a2548b39986acfe8aebb18d42a3` (595 045 octets) |
| 9 décembre 2026 (2e passage) | גן לאומי תל מגידו (pas de lieu du jeu : la fiche n'est pas sur la carte du jeu) | `rtg-sites.html#/s/megiddo` · `content/rtg/facts/f2c2f399a654.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/04/megido.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%92%d7%9f-%d7%9c%d7%90%d7%95%d7%9e%d7%99-%d7%aa%d7%9c-%d7%9e%d7%92%d7%99%d7%93%d7%95/) | 1 et 2 (PDF de 2 pages) | `f2c2f399a65453e77f62b74a413d779866d6cbe83ec54c8bd94100ffc85293b9` (542 365 octets) |
| 9 décembre 2026 (3e passage) | גן לאומי מעיין חרוד (carte : `exam:valleys:ein_harod`) | `rtg-sites.html#/s/maayan-harod` · `content/rtg/facts/735fdb1dd8a1.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2020/06/maayan-harod_heb.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%92%d7%9f-%d7%9c%d7%90%d7%95%d7%9e%d7%99-%d7%9e%d7%a2%d7%99%d7%99%d7%9f-%d7%97%d7%a8%d7%95%d7%93/) | 2 pour les faits ; 1 pour les conditions de visite (PDF de 2 pages) | `735fdb1dd8a1f3caabdfc40781c7b2d0991b8b354d55b64fce9d91a3ef3fcd55` (500 947 octets) |
| 9 décembre 2026 (4e passage) | גן לאומי עין חמד (pas de lieu du jeu : la fiche n'est pas sur la carte du jeu) | `rtg-sites.html#/s/ein-hemed` · `content/rtg/facts/34c2f675a074.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2017/08/brochure-20.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%92%d7%9f-%d7%9c%d7%90%d7%95%d7%9e%d7%99-%d7%a2%d7%99%d7%9f-%d7%97%d7%9e%d7%93/) | 1 et 2 (PDF de 2 pages) | `34c2f675a074fc0a67a396ccb08f2662180853de6bc19f151122d2cc37cd8970` (1 464 782 octets) |
| 9 décembre 2026 (5e passage) | גן לאומי עין עבדת (pas de lieu du jeu : la fiche n'est pas sur la carte du jeu) | `rtg-sites.html#/s/ein-avdat` · `content/rtg/facts/393d6fabdc5e.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/03/en-Avedat.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%92%d7%9f-%d7%9c%d7%90%d7%95%d7%9e%d7%99-%d7%a2%d7%99%d7%9f-%d7%a2%d7%91%d7%93%d7%aa/) | 2 pour les faits ; 1 pour les bouquetins et les règles de visite (PDF de 2 pages) | `393d6fabdc5e9fbb8f0f8281242582fdc43b1fb4f92586debb7c63bc0976ecf9` (324 748 octets) |
| 9 décembre 2026 (6e passage) | גן לאומי קומראן (carte : `exam:judean_desert:qumran`) | `rtg-sites.html#/s/qumran` · `content/rtg/facts/a5740160b045.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2021/11/Qumran-heb.pdf) · [page du site](https://www.parks.org.il/reserve-park/%D7%A4%D7%90%D7%A8%D7%A7-%D7%92%D7%9F-%D7%9C%D7%90%D7%95%D7%9E%D7%99-%D7%A7%D7%95%D7%9E%D7%A8%D7%90%D7%9F/) | 2 pour les faits ; la page 1 est la couverture (PDF de 2 pages) | `a5740160b045a44731d0e74feb46a8bbcb7d45ca394697b13517caa953a773c7` (310 457 octets) |
| 10 décembre 2026 (1er passage) | גן לאומי שבטה (pas de lieu du jeu : la fiche n'est pas sur la carte du jeu) | `rtg-sites.html#/s/shivta` · `content/rtg/facts/4edafd6a2d48.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/03/Shivtat.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%92%d7%9f-%d7%9c%d7%90%d7%95%d7%9e%d7%99-%d7%a9%d7%91%d7%98%d7%94/) | 1 et 2 (PDF de 2 pages) | `4edafd6a2d48fd21684aa17b771e84820ecea30b2bab69520938864d52f272c0` |
| 10 décembre 2026 (2e passage) | גן לאומי תל חצור (pas de lieu du jeu : la fiche n'est pas sur la carte du jeu) | `rtg-sites.html#/s/tel-hazor` · `content/rtg/facts/bafd94da80bd.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2022/12/chatzor-heb.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%92%d7%9f-%d7%9c%d7%90%d7%95%d7%9e%d7%99-%d7%aa%d7%9c-%d7%97%d7%a6%d7%95%d7%a8/) | 1 et 2 (PDF de 2 pages) | `bafd94da80bd596a0ebd958399ea78a517f655663b7cae798eefc49e4f51eb30` |
| 12 décembre 2026 (1er passage) | גן לאומי תל ערד (carte : `exam:negev:tel_arad_city` et `exam:negev:arad_fortress`) | `rtg-sites.html#/s/tel-arad` · `content/rtg/facts/cee6972fa1b0.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/03/tel-arad.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%92%d7%9f-%d7%9c%d7%90%d7%95%d7%9e%d7%99-%d7%aa%d7%9c-%d7%a2%d7%a8%d7%93/) | 1 et 2 (PDF de 2 pages) | `cee6972fa1b0d82377e4ad50a79cb7650e2cc3eb5ed897f6d391160c9e961e73` (539 605 octets) |
| 12 décembre 2026 (2e passage) | מכתש רמון (pas de lieu du jeu : la fiche n'est pas sur la carte du jeu) | `rtg-sites.html#/s/makhtesh-ramon` · `content/rtg/facts/f5307c696ee8.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/03/ramon.pdf) · [page du site](https://www.parks.org.il/reserve-park/ramon-mm/) | 1 pour les faits ; 2 pour le conseil et les stations (PDF de 2 pages) | `f5307c696ee81d3dff27034b15ea8881733d1002a0a7f986e2ef4447307cef48` (1 100 326 octets) |
| 12 décembre 2026 (3e passage) | מנזר אבתימיוס (ח׳אן אלאחמר) — « מנזר אותימיוס » sur le site de רט״ג (pas de lieu du jeu : la fiche n'est pas sur la carte du jeu) | `rtg-sites.html#/s/euthymius` · `content/rtg/facts/7dc9a6404a54.json` | [Brochure](https://static.parks.org.il/wp-content/uploads/2021/12/%D7%93%D7%A4%D7%93%D7%A4%D7%AA-%D7%9E%D7%A0%D7%96%D7%A8-%D7%90%D7%91%D7%AA%D7%99%D7%9E%D7%99%D7%95%D7%A1.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%9e%d7%a0%d7%96%d7%a8-%d7%90%d7%95%d7%aa%d7%99%d7%9e%d7%99%d7%95%d7%a1/) | 1 pour quatre repères et les stations ; 2 pour le cinquième repère et le conseil (PDF de 2 pages) | `7dc9a6404a54356959e6027c42cf1ce054beafd7415a3961972e33ae0b8b1190` (2 979 554 octets) |
| 12 décembre 2026 (4e passage) | שמורת טבע עין פרת (pas de lieu du jeu : la fiche n'est pas sur la carte du jeu) | `rtg-sites.html#/s/ein-prat` · `content/rtg/facts/ff33a1e19a72.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2020/06/%D7%93%D7%A4%D7%93%D7%A4%D7%AA-%D7%A2%D7%99%D7%9F-%D7%A4%D7%A8%D7%AA-%D7%A2%D7%91%D7%A8%D7%99%D7%AA.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%a9%d7%9e%d7%95%d7%a8%d7%aa-%d7%98%d7%91%d7%a2-%d7%a0%d7%97%d7%9c-%d7%a4%d7%a8%d7%aa-%d7%a2%d7%99%d7%9f-%d7%a4%d7%a8%d7%aa/) | 1 pour quatre repères ; 2 pour le cinquième repère, le conseil et les stations (PDF de 2 pages) | `ff33a1e19a729ee3d23fb30bae4433b06f0334729803a2d014fb3873298e8cb6` (1 929 277 octets) |
| 12 décembre 2026 (5e passage) | שמורת טבע יער יהודיה (pas de lieu du jeu : la fiche n'est pas sur la carte du jeu) | `rtg-sites.html#/s/yehudiya` · `content/rtg/facts/331a9d546a1e.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/03/yahudiya.pdf) · [page du site](https://www.parks.org.il/reserve-park/yahudiya/) | 1 pour trois repères et le conseil ; 2 pour deux repères et les stations (PDF de 2 pages) | `331a9d546a1efba2fb14485cb014c430a15473d6288a4d8fb0daa42d070d0a0b` (917 433 octets) |
| 12 décembre 2026 (6e passage) | גן לאומי כוכב הירדן (carte : `exam:valleys:kokhav_hayarden`) | `rtg-sites.html#/s/kokhav-hayarden` · `content/rtg/facts/0a26bd209faa.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/04/kochav-hyarden.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%92%d7%9f-%d7%9c%d7%90%d7%95%d7%9e%d7%99-%d7%9b%d7%95%d7%9b%d7%91-%d7%94%d7%99%d7%a8%d7%93%d7%9f/) | 1 pour quatre repères, le conseil et deux stations ; 2 pour le cinquième repère et une station (PDF de 2 pages) | `0a26bd209faab5400bff684397863fe01fd2801ec9f0e95be5ec5f4942c7308b` (522 082 octets) |
| 13 décembre 2026 (1er passage) | שמורת טבע נחל מערות — « נחל המערות » sur le site de רט״ג (pas de lieu du jeu : la fiche n'est pas sur la carte du jeu) | `rtg-sites.html#/s/nahal-mearot` · `content/rtg/facts/bcc6e6a0ee55.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/04/mearot.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%a9%d7%9e%d7%95%d7%a8%d7%aa-%d7%98%d7%91%d7%a2-%d7%a0%d7%97%d7%9c-%d7%94%d7%9e%d7%a2%d7%a8%d7%95%d7%aa/) | 1 pour trois repères et le conseil ; 2 pour deux repères (PDF de 2 pages) | `bcc6e6a0ee5576c28eaae504e3958b71bc0d7dbf941f04e28ad42d9e05a74cb8` (828 783 octets) |
| 13 décembre 2026 (2e passage) | שמורת טבע נחל שניר (חצבני) (pas de lieu du jeu : la fiche n'est pas sur la carte du jeu) | `rtg-sites.html#/s/nahal-snir` · `content/rtg/facts/e3d5ccf57917.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/03/snir.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%a9%d7%9e%d7%95%d7%a8%d7%aa-%d7%98%d7%91%d7%a2-%d7%a0%d7%97%d7%9c-%d7%a9%d7%a0%d7%99%d7%a8-%d7%97%d7%a6%d7%91%d7%90%d7%a0%d7%99/) | 1 pour quatre repères ; 2 pour le cinquième repère, le conseil et les stations (PDF de 2 pages) | `e3d5ccf57917deb54dfaef4baed342ac674b54b3c30406582a39db5f008be509` (599 703 octets) |
| 13 décembre 2026 (3e passage) | שמורת טבע עיינות צוקים (עין פשחה) (pas de lieu du jeu : la fiche n'est pas sur la carte du jeu) | `rtg-sites.html#/s/einot-tzukim` · `content/rtg/facts/ecf21b0f48b7.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/03/einot-tzukim.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%a9%d7%9e%d7%95%d7%a8%d7%aa-%d7%98%d7%91%d7%a2-%d7%a2%d7%99%d7%99%d7%a0%d7%95%d7%aa-%d7%a6%d7%95%d7%a7%d7%99%d7%9d-%d7%a2%d7%99%d7%9f-%d7%a4%d7%a9%d7%97%d7%94/) | 1 pour quatre repères ; 2 pour le cinquième repère, le conseil et deux stations (PDF de 2 pages) | `ecf21b0f48b7f16d989c1dd16acc933ad15eb97e3f74dbfcbd521e83afa35ea0` (831 356 octets) |
| 13 décembre 2026 (4e passage) | שמורת טבע נחל אל-על (pas de lieu du jeu : la fiche n'est pas sur la carte du jeu) | `rtg-sites.html#/s/nahal-el-al` · `content/rtg/facts/98746d240150.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2022/07/%D7%A9%D7%9E%D7%95%D7%A8%D7%AA-%D7%98%D7%91%D7%A2-%D7%A0%D7%97%D7%9C-%D7%90%D7%9C-%D7%A2%D7%9C.pdf) · [page du parcours](https://www.parks.org.il/trip/el-al-stream/) | 2 pour tout ; la page 1 (image scannée) n'a pas été vue (PDF de 2 pages) | `98746d240150bf009e2c4dcb11d035eca1d704a7acfca6b267816887128ea06c` (862 979 octets) |
| 13 décembre 2026 (5e passage) | שמורת טבע נחל ג׳ילבון — « שמורת טבע מורדות הגולן » sur le site de רט״ג (pas de lieu du jeu : la fiche n'est pas sur la carte du jeu) | `rtg-sites.html#/s/nahal-gilabun` · `content/rtg/facts/c94d126a79ec.json` | [Feuillet RTG](https://static.parks.org.il/wp-content/uploads/2022/07/%D7%A9%D7%9E%D7%95%D7%A8%D7%AA-%D7%98%D7%91%D7%A2-%D7%A0%D7%97%D7%9C-%D7%92%D7%99%D7%9C%D7%91%D7%95%D7%9F.pdf) · [page du site](https://www.parks.org.il/reserve-park/%D7%A9%D7%9E%D7%95%D7%A8%D7%AA-%D7%98%D7%91%D7%A2-%D7%9E%D7%95%D7%A8%D7%93%D7%95%D7%AA-%D7%94%D7%92%D7%95%D7%9C%D7%9F/) · [page du parcours](https://www.parks.org.il/trip/gilabun/) | 2 pour tout ; la page 1 (carte scannée) n'a pas été vue (PDF de 2 pages) | `c94d126a79ec66e6d48182cdf2045ad469deda2c90087e475ba03a8e5a74b965` (811 991 octets) |
| 13 décembre 2026 (6e passage) | שמורת טבע נחל עיון (התנור) (pas de lieu du jeu : la fiche n'est pas sur la carte du jeu) | `rtg-sites.html#/s/nahal-ayun` · `content/rtg/facts/1773119b64b0.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2022/05/nachal-ayun-heb.pdf) · [page du site](https://www.parks.org.il/reserve-park/%D7%A9%D7%9E%D7%95%D7%A8%D7%AA-%D7%98%D7%91%D7%A2-%D7%A0%D7%97%D7%9C-%D7%A2%D7%99%D7%95%D7%9F-%D7%94%D7%AA%D7%A0%D7%95%D7%A8/) | 1 pour trois repères ; 2 pour deux repères, le conseil et les stations (PDF de 2 pages) | `1773119b64b09e2700558d5251a59a7ef471900fde5c548aef636a0dd63ad0e5` (850 721 octets) |
| 14 décembre 2026 (1er passage) | שמורת טבע עין אפק (pas de lieu du jeu : la fiche n'est pas sur la carte du jeu) | `rtg-sites.html#/s/ein-afek` · `content/rtg/facts/044e46fb0bc3.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2017/08/brochure-1-5.pdf) · [page du site](https://www.parks.org.il/reserve-park/%D7%A9%D7%9E%D7%95%D7%A8%D7%AA-%D7%98%D7%91%D7%A2-%D7%A2%D7%99%D7%9F-%D7%90%D7%A4%D7%A7/) | 1 pour trois repères et le conseil ; 2 pour deux repères (PDF de 2 pages) | `044e46fb0bc336b64307e4518b8aa82664037f67d4a921585923bace7476beb8` (1 194 422 octets) |
| 14 décembre 2026 (2e passage) | שמורת טבע מערת הנטיפים (pas de lieu du jeu : la fiche n'est pas sur la carte du jeu) | `rtg-sites.html#/s/netifim-cave` · `content/rtg/facts/8bcb392094bc.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2017/08/brochure-22.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%a9%d7%9e%d7%95%d7%a8%d7%aa-%d7%98%d7%91%d7%a2-%d7%9e%d7%a2%d7%a8%d7%aa-%d7%94%d7%a0%d7%98%d7%99%d7%a4%d7%99%d7%9d/) | 2 pour quatre repères et le conseil ; 3 pour le cinquième repère et les trois stations (PDF de 3 pages ; la page 1 est le dos de la brochure) | `8bcb392094bcc2649fc06965b1cbd4befde30de1abe1fb75a8961530c68c9695` (643 378 octets) |

## Lieux déjà en ligne (PR #165, fusionnée le 8 décembre 2026)

| Date | Lieu | Fiche | Source officielle | Pages | SHA-256 du PDF lu |
| --- | --- | --- | --- | --- | --- |
| 7 décembre 2026 (5e passage) | אתר ארכיאולוגי תל חברון (תל רומיידה) (pas de lieu propre sur la carte ; la fiche apparaît sous `exam:judea_samaria:machpela` par un lien automatique) | `rtg-sites.html#/s/tel-hebron` · `content/rtg/facts/0be4807f5402.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/03/tel-hebron.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%aa%d7%9c-%d7%97%d7%91%d7%a8%d7%95%d7%9f/) | 1 et 2 (PDF de 2 pages) | `0be4807f54028f0b4e58dc09513d045d8bd492a457fe9d08d5030698dea779b1` (495 266 octets) |
| 8 décembre 2026 (1er passage) | גן לאומי בית שערים (carte : nouveau marqueur `exam:lower_galilee:beit_shearim_necropolis`) | `rtg-sites.html#/s/beit-shearim` · `content/rtg/facts/45c1e3f33344.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2017/08/brochure-2.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%92%d7%9f-%d7%9c%d7%90%d7%95%d7%9e%d7%99-%d7%91%d7%99%d7%aa-%d7%a9%d7%a2%d7%a8%d7%99%d7%9d/) | 1 et 2 (PDF de 2 pages) | `45c1e3f333446772c75034962cbdaf5d44dbf2c1271459594b8b0d6d5dd33d0d` (653 613 octets) |
| 8 décembre 2026 (2e passage) | גן לאומי פארק הבשור (אשכול) (pas de lieu du jeu : la fiche n'est pas sur la carte du jeu) | `rtg-sites.html#/s/eshkol` · `content/rtg/facts/413d75c28ab3.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2021/04/eshkol-heb.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%92%d7%9f-%d7%9c%d7%90%d7%95%d7%9e%d7%99-%d7%94%d7%91%d7%a9%d7%95%d7%a8-%d7%a4%d7%90%d7%a8%d7%a7-%d7%90%d7%a9%d7%9b%d7%95%d7%9c/) | 1 et 2 (PDF de 2 pages) | `413d75c28ab3c9ec2c8f862a864df0816fc73d63508b482f9b0bea42149c43b7` (445 603 octets) |
| 8 décembre 2026 (3e passage) | גן לאומי בית אלפא (carte : nouveau marqueur `exam:valleys:beit_alpha`) | `rtg-sites.html#/s/beit-alpha` · `content/rtg/facts/5b4c68359f9f.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/04/bet-alfa.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%92%d7%9f-%d7%9c%d7%90%d7%95%d7%9e%d7%99-%d7%91%d7%99%d7%aa-%d7%90%d7%9c%d7%a4%d7%90/) | 2 (PDF de 2 pages ; la page 1 est la couverture) | `5b4c68359f9f08e2e98b622c3a75553ae8c04d8236cf95e53d5d578572028e6c` (396 365 octets) |
| 8 décembre 2026 (4e passage) | גן לאומי ושמורת טבע ארבל (pas de lieu du jeu : la fiche n'est pas sur la carte du jeu) | `rtg-sites.html#/s/arbel` · `content/rtg/facts/87008ee28bf6.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/04/arbel.pdf) · [page du site](https://www.parks.org.il/reserve-park/arbel/) | 1 et 2 (PDF de 2 pages) | `87008ee28bf6cb749bcc34bbabe8fec0f1f501a55295157eb72adb43fbeaeeb8` (805 796 octets) |
| 8 décembre 2026 (5e passage) | גן לאומי חורשת טל (pas de lieu du jeu : la fiche n'est pas sur la carte du jeu) | `rtg-sites.html#/s/horshat-tal` · `content/rtg/facts/63795299d22b.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/03/churshat-tal.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%92%d7%9f-%d7%9c%d7%90%d7%95%d7%9e%d7%99-%d7%97%d7%95%d7%a8%d7%a9%d7%aa-%d7%98%d7%9c/) | 1 et 2 (PDF de 2 pages) | `63795299d22b0dd582ab0b6bed679d2c15881804c01527b2395acc372fb3e83d` (547 712 octets) |
| 8 décembre 2026 (6e passage) | גן לאומי ירקון – תל אפק (אנטיפטריס) (pas de lieu du jeu : la fiche n'est pas sur la carte du jeu) | `rtg-sites.html#/s/tel-afek` · `content/rtg/facts/4168d3fc3933.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2017/08/brochure-21.pdf) · [page du site](https://www.parks.org.il/reserve-park/yarkon/) | 2 pour les faits, 1 pour un nom de station (PDF de 2 pages) | `4168d3fc39335fb696c7cb9061a697a900eaa73066c889ed13295062e4488358` (2 444 782 octets) |

## Lieux déjà en ligne (PR #156, fusionnée le 7 décembre 2026)

| Date | Lieu | Fiche | Source officielle | Pages | SHA-256 du PDF lu |
| --- | --- | --- | --- | --- | --- |
| 7 décembre 2026 (4e passage) | גן לאומי מבצר נמרוד (carte : `exam:golan_north:nimrod`) | `rtg-sites.html#/s/nimrod` · `content/rtg/facts/28662b2bb5c6.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/03/nimrod.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%92%d7%9f-%d7%9c%d7%90%d7%95%d7%9e%d7%99-%d7%9e%d7%91%d7%a6%d7%a8-%d7%a0%d7%9e%d7%a8%d7%95%d7%93-%d7%a7%d7%9c%d7%a2%d7%aa-%d7%a0%d7%9e%d7%a8%d7%95%d7%93/) | 1 et 2 (PDF de 2 pages) | `28662b2bb5c68b83f5fc51ed045a91a6277e3a655f7c10c9a7385aef59b346e0` (438 009 octets) |

## Lieux déjà en ligne (PR #152, fusionnée le 7 décembre 2026)

| Date | Lieu | Fiche | Source officielle | Pages | SHA-256 du PDF lu |
| --- | --- | --- | --- | --- | --- |
| 7 décembre 2026 (2e passage) | שמורת טבע עין גדי (carte : `exam:judean_desert:ein_gedi_synagogue`) | `rtg-sites.html#/s/ein-gedi` · `content/rtg/facts/d5f1465bbdfb.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2022/01/en-gedi-heb.pdf) · [page de la réserve](https://www.parks.org.il/reserve-park/%D7%A9%D7%9E%D7%95%D7%A8%D7%AA-%D7%98%D7%91%D7%A2-%D7%A2%D7%99%D7%9F-%D7%92%D7%93%D7%99/) · [page des antiquités](https://www.parks.org.il/reserve-park/engedi/) | 1 et 2 (PDF de 2 pages) | `d5f1465bbdfbc716681554a4abf7884300f433f23b8a5e81330fe1e5ac7c1bec` (1 384 425 octets) |
| 7 décembre 2026 (3e passage) | גן לאומי קיסריה (carte : `exam:coast:caesarea_herod` et `exam:coast:caesarea_palace`) | `rtg-sites.html#/s/caesarea` · `content/rtg/facts/56fe96942b3a.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/09/Caesarea.pdf) · [page du site](https://www.parks.org.il/reserve-park/%D7%92%D7%9F-%D7%9C%D7%90%D7%95%D7%9E%D7%99-%D7%A7%D7%99%D7%A1%D7%A8%D7%99%D7%94/) | 1 et 2 (PDF de 2 pages) | `56fe96942b3aecfdd5b5d8661598e8e79be9f86b8943ed62199b1778434e33e9` (3 987 936 octets) |

## Lieux déjà en ligne (PR #148, fusionnée le 7 décembre 2026)

| Date | Lieu | Fiche | Source officielle | Pages | SHA-256 du PDF lu |
| --- | --- | --- | --- | --- | --- |
| 5 décembre 2026 | שמורת טבע נחל תנינים (carte : `exam:coast:taninim`) | `rtg-sites.html#/s/nahal-taninim` · `content/rtg/facts/7a7765facbe1.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/04/nachal-Taninim.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%a9%d7%9e%d7%95%d7%a8%d7%aa-%d7%98%d7%91%d7%a2-%d7%a0%d7%97%d7%9c-%d7%aa%d7%a0%d7%99%d7%a0%d7%99%d7%9d/) | 1 et 2 (PDF de 2 pages) | `7a7765facbe1d039ac3e29cc96bccd9a49a2e7f38ed47165f563e0388543c7af` (1 135 484 octets) |
| 6 décembre 2026 | פארק (גן לאומי) נבי סמואל (carte : `exam:jerusalem_hills:nebi_samuel`) | `rtg-sites.html#/s/nebi-samuel` · `content/rtg/facts/68a01dbb8966.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/04/nebi-samuel.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%a4%d7%90%d7%a8%d7%a7-%d7%92%d7%9f-%d7%9c%d7%90%d7%95%d7%9e%d7%99-%d7%a0%d7%91%d7%99-%d7%a1%d7%9e%d7%95%d7%90%d7%9c/) | 1 et 2 (PDF de 2 pages) | `68a01dbb89661ee09de5983ca2ca45fac256f9391c4d72897b333033079eb530` (431 831 octets) |
| 7 décembre 2026 | גן לאומי תל באר שבע (carte : `exam:negev:tel_beer_sheva`) | `rtg-sites.html#/s/tel-beer-sheva` · `content/rtg/facts/05006cbba25a.json` | [Brochure RTG](https://static.parks.org.il/wp-content/uploads/2025/03/Tel-BeerSheva.pdf) · [page du site](https://www.parks.org.il/reserve-park/%d7%92%d7%9f-%d7%9c%d7%90%d7%95%d7%9e%d7%99-%d7%aa%d7%9c-%d7%91%d7%90%d7%a8-%d7%a9%d7%91%d7%a2/) | 1 et 2 (PDF de 2 pages) | `05006cbba25a1499f5b4a0e700e195f441cd0c8c780b2685da33d30ebf11b53a` (623 121 octets) |

## 5 décembre 2026 — נחל תנינים

### Comment la source a été lue

- `static.parks.org.il` n'est pas accessible depuis la session (refus du proxy). Le moyen prévu, `rtg-text-out.yml`, ne fonctionne plus : l'artefact `rtg-text` de l'import a expiré (conservation de 14 jours, dernier import le 2 novembre).
- Le PDF lu est donc la **copie de la brochure officielle rangée dans la bibliothèque RTG du Drive** (`דפדפת שמורת הטבע נחל תנינים_7a7765.pdf`). Son empreinte SHA-256 est identique à celle enregistrée par l'import pour ce document officiel (`content/rtg/inventory.json`, `manifestId`). Le fichier n'a **pas** été retéléchargé depuis parks.org.il aujourd'hui.
- Les deux pages ont été rendues en images et lues à l'écran. Le texte a aussi été extrait (`pdftotext`) et un script a vérifié que chaque citation retenue figure telle quelle dans le texte de sa page.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Barrage : mur de pierre de 194 m, large de 4 à 10 m, qui ferme la brèche de נחל עדה et נחל התנינים dans la crête de kourkar | 2 | « באורך 194 מטרים וברוחב שנע בין ארבעה לעשרה מטרים » |
| Nom du ruisseau : les crocodiles des marais de כבארה jusqu'au début du XXe siècle ; Strabon et קרוקודילופוליס | 1 | « שם הנחל נגזר מהתנינים שחיו בביצות כבארה » |
| « האמה הבלתי גמורה » : l'eau n'y a jamais coulé ; dénivelé insuffisant, d'où le barrage et « האמה הנמוכה » (hypothèse des archéologues) | 2 | « לא זרמו בה מים מעולם » |
| Moulins de l'époque byzantine à la fin de l'époque ottomane ; moulins byzantins à roue verticale à aubes | 2 | « הופעלו בכוח גלגל כנפיים אנכי » |
| Plan de drainage de דב קובלנוב : captage des sources, tuyaux de terre cuite enterrés, 50 km | 2 | « תפיסת הנביעות והזרמת מימיהן בצינורות חרס » |
| Conseil : chaussures pour marcher dans l'eau sur le sentier de l'aqueduc, sentier « sec » possible | 2 | « יש להצטייד בנעליים להליכה במים » |

Stations (noms de la brochure, page 2) : תצפית הסכר ; מפעל צינורות החרס, אמת המים הנמוכה והמחצבה ; טחנות קמח ביזנטיות. Les trois exercices s'appuient sur les repères 1, 3 et 5.

### Comparaison avec le cours (Drive)

Deux documents du dossier « סיור 15- קיסריה, נחל תנינים, אפולוניה » ont été lus : `20260820 סיור 15 מערכות מים נחל תנינים.docx` et `נחל תנינים_ג_סר הזרקא-חורחה.docx` (transcription mise en forme). Ils concordent sur la longueur du barrage (environ 194 m), la brèche de la crête de kourkar, les moulins à roue verticale et les tuyaux de terre cuite de Kovlanov. Leurs textes ne sont pas versionnés.

**Faits écartés parce que les documents se contredisent :**

- **Qui a construit le barrage, et quand.** La brochure parle des Romains et d'une construction « pas plus tard que le début du IVe siècle » ; la transcription du cours l'attribue aux Byzantins (IVe–Ve siècles). Rien n'est publié sur ce point. **À trancher par Lionel.**
- **Dates de l'assèchement des marais.** La brochure donne 1922 (et 1926 pour l'ingénieur français) ; la transcription du cours situe l'achat par פיק״א au début des années 1930. Aucune date de l'assèchement n'est publiée.

Non repris non plus : les « 3 000 sources » et la légende des deux frères (anecdotes de la brochure seule), les horaires et tarifs.

### Carte et conditions pratiques

- Point de référence : 32.5475, 34.915 — [Nahal Taninim](https://en.wikipedia.org/wiki/Nahal_Taninim) (lu le 5 décembre 2026 ; identique au point déjà utilisé par la carte du jeu). La source ne dit pas à quel endroit du ruisseau correspond ce point : ce n'est ni l'entrée ni le parking.
- Région : מישור החוף. La brochure situe la réserve « במישור חוף הכרמל » (p. 1) et le jeu range déjà le lieu dans cette région.
- Page RTG consultée le 5 décembre 2026 (à travers l'outil de lecture web, pas dans un navigateur) : on ne peut patauger que dans l'eau de l'aqueduc ; la brochure, elle, écrit « אין להיכנס למים » pour la réserve. La fiche le signale et renvoie à la page officielle pour les horaires, les tarifs et la réservation.

### Vérifications

- Tests רט״ג : 42 sur 42 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Les compteurs fixes des tests passent de 21 à 22 lieux, de 34 à 35 documents associés, de 30 à 31 fichiers de faits et de 235 à 238 exercices.
- `npm test` : 231 réussis, 53 en échec. Les 53 échecs demandent PostgreSQL, absent de la session (`connect ENOENT /var/tmp/.s.PGSQL.5433`) : **ces tests n'ont pas été exécutés ici**, la CI GitHub les lance sur Postgres 17.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglets résumé / guide / entraînement, mini-fiche de la bibliothèque et première question du quiz. Pas de défilement horizontal, aucune erreur JavaScript. **Pas vérifié sur un vrai téléphone.**
- `tests/rtg-browser.mjs` : 24 contrôles réussis, 2 en échec (« lien officiel » et « nouvel onglet » sur la fiche d'un guide). Ces deux échecs existent déjà sur `main` sans ce changement ; ils ne sont pas corrigés ici.
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs` et `coverage.mjs`. `derive.mjs` n'a pas été relancé (il a besoin des textes de l'import). Aucun JS ni CSS modifié, donc pas de changement de version ni de cache. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle : le reste de la brochure (faune, flore, sentier du ruisseau, consignes) n'est pas contrôlé. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 6 décembre 2026 — נבי סמואל

### Comment la source a été lue

- Le matin (exécution automatique), la brochure était illisible : `static.parks.org.il` refusé par le proxy de la session, plus aucun artefact `rtg-text` (expiré), et dans Drive la brochure n'est que dans `RTG_Partie_13_sur_14.zip` (62 Mo ; le connecteur Drive refuse au-delà de 10 Mo). Aucune fiche n'avait été écrite.
- Lionel a ensuite autorisé (« Oui », dans la session) la **réparation de `rtg-text-out.yml`** : si l'artefact `rtg-text` a expiré, `tools/rtg/text_out.py fetch` télécharge le PDF officiel (lien `officialUrl` de l'inventaire, parks.org.il seulement) et **refuse le fichier si son SHA-256 n'est pas celui de l'inventaire**. Usage inchangé : mettre les identifiants dans `tools/rtg/text_out_ids.txt` et pousser.
- [Exécution 47621188550](https://github.com/lebrati58/moreh-derech-next/actions/runs/47621188550) : PDF téléchargé depuis parks.org.il le 6 décembre 2026, 431 831 octets, 2 pages, SHA-256 identique à l'inventaire.
- **Limite de lecture :** seul le texte extrait (PyMuPDF) est arrivé dans la session ; l'artefact contenant le PDF n'est pas téléchargeable d'ici. Les pages n'ont donc **pas été vues en image** (contrairement à נחל תנינים). Méthode notée `manual_read_of_extracted_official_pdf_text`. Un script a vérifié que chaque citation et chaque nom de station figurent tels quels dans le texte de leur page.
- Le document `68a01dbb8966` était classé « other » / « מישור החוף » avec un titre automatique. Corrigé dans `content/rtg/corrections.json` : type « brochure » (la [page des brochures de רט״ג](https://www.parks.org.il/files/%D7%93%D7%A4%D7%93%D7%A4%D7%95%D7%AA/) le liste comme « דפדפת נבי סמואל », sous « דפדפות יוש »), titre, lieu, région. Conséquence : 101 documents prioritaires au lieu de 100 (78 brochures).

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Identifié à מצפה d'après la Bible ; **selon la tradition** à רמה, lieu de sépulture de Samuel ; tombe dans la grotte sous la forteresse | 1 | « לפי המסורת מזוהה נבי סמואל עם רמה, מקום קבורתו של » |
| Quartier d'habitation et rue centrale de l'époque du Second Temple, avec un canal d'évacuation des eaux de pluie ; maisons à deux étages | 1 | « ורחוב מרכזי שמתחתיו תעלה לניקוז מי גשמים » |
| Époque perse : probable centre administratif de la province de Yehud, d'après les empreintes « יהד » sur des anses de jarres | 1 | « היה כאן כנראה מרכז מינהלי של פחוות יהודה » |
| 1099 : les Croisés voient Jérusalem d'ici, d'où « הר השמחה » ; forteresse du XIIe siècle qui domine la route de la Shéphéla à Jérusalem | 1 | « זו, החולשת על הדרך מהשפלה לירושלים » |
| La carrière croisée est aussi un fossé de défense ; pierres taillées sur place pour la forteresse et l'église | 1 | « בהמשך המסלול נראית המחצבה שהיא גם חפיר » |
| Conseil : commencer au panneau d'explication de l'entrée, puis continuer vers l'ouest jusqu'au mur croisé | 1 | « הסיור מתחיל משלט ההסבר הכללי בכניסה » |

Stations (noms de la légende de la carte, page 2) : שרידי יישוב מתקופת בית שני ; החומה הצלבנית ושער הכניסה למבצר ; מחצבה צלבנית. Les trois exercices s'appuient sur les repères 4, 3 et 5.

### Comparaison avec le cours (Drive)

Deux documents du cours ont été lus : `20260813 סיור 14 סובב ירושלים נבי סמואל.docx` et `נבי סמואל.docx`. Ils concordent sur les identifications (מצפה / רמה), les empreintes « יהד », 1099 et « הר השמחה », la carrière qui sert aussi de fossé, la rue avec son canal. Leurs textes ne sont pas versionnés.

**Fait écarté parce que les documents se contredisent :** l'altitude (885 m dans la brochure, 908 m dans les deux documents du cours). **À trancher par Lionel.**

Non repris non plus : les horaires (la brochure, le cours et la page du site ne disent pas la même chose), les dimensions de la tranchée de carrière, le fondateur séleucide de l'agglomération, 1187, 1730 et 1917 (brochure seule, non recoupés).

### Carte et conditions pratiques

- Point de référence : 31.83298, 35.18163 — [Tomb of Samuel](https://en.wikipedia.org/wiki/Tomb_of_Samuel) (lu le 6 décembre 2026 sur une copie de la page datée du 9 novembre 2026). C'est le bâtiment de la tombe, ni l'entrée ni le parking. La carte du jeu garde son propre point (31.8327, 35.1801), à environ 150 m.
- Région : הרי ירושלים וסובב ירושלים. La brochure dit du lieu « שהוא הגבוה ביותר בהרי ירושלים » (p. 1).
- Page RTG consultée le 6 décembre 2026 (outil de lecture web, pas un navigateur) : point de vue du toit fermé les jours de pluie ; pas d'ascenseur vers la tombe souterraine. La fiche renvoie à la page officielle pour les horaires.

### Vérifications

- Tests רט״ג : 43 sur 43, dont un nouveau test pour ce lieu. Compteurs : 23 lieux, 36 documents associés, 32 fichiers de faits, 241 exercices, 101 documents prioritaires.
- `npm test` : 231 réussis, 53 en échec. Les 53 demandent PostgreSQL, absent de la session : **non exécutés ici**.
- Navigateur (Chromium, 390×844) : fiche du lieu et page du document dans la bibliothèque. Pas de défilement horizontal, aucune erreur JavaScript (seuls des chargements réseau externes échouent dans la session). `tests/rtg-browser.mjs` n'a pas été relancé. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle, lue sur le texte extrait et non sur les pages mises en page. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 7 décembre 2026 — תל באר שבע

### Choix du lieu

- Le premier lieu non fait de la liste était **כנסיית הקבר וכנסיית אלכסנדר נבסקי** : écarté (voir « Lieux sans source officielle »).
- Le suivant, **תל באר שבע**, a une brochure officielle (`05006cbba25a`). Les autres brochures rattachées automatiquement à ce lieu (אשכול, מגידו, תל ערד…) ne font que le mentionner : elles ne sont pas des sources de cette fiche et leurs liens n'ont pas été touchés.

### Comment la source a été lue

- PDF lu : la **copie de la brochure officielle rangée dans la bibliothèque RTG du Drive** (`דפדפת גן לאומי תל באר שבע_05006c.pdf`, 623 121 octets). Son SHA-256 est identique à celui de l'inventaire. Le même fichier avait été téléchargé depuis parks.org.il le 6 décembre par `rtg-text-out` ([exécution 47622530250](https://github.com/lebrati58/moreh-derech-next/actions/runs/47622530250), même empreinte). Il n'a pas été retéléchargé aujourd'hui (`static.parks.org.il` reste inaccessible depuis la session).
- Les deux pages ont été rendues en images et **lues à l'écran**. Un script a vérifié que chaque citation et chaque nom de station figurent tels quels dans le texte extrait de leur page.
- La même brochure se trouve aussi dans le dossier du cours (`עלון גן לאומי תל באר שבע.pdf`, même taille ; empreinte non comparée).

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| 2005 : l'UNESCO inscrit les trois tels bibliques (חצור, מגידו, באר שבע), choisis parmi environ 200 tels | 1 | « הכריז אונסקו על שלושת התלים המקראיים » |
| Ville de la couche 2 : plan ovale, mur à casemates, habitations et bâtiments d'administration ; ville des fonctionnaires du Néguev du royaume de Juda | 2 | « העיר נועדה לשמש את פקידי המינהל של אזור הנגב בממלכת » |
| Autel à quatre cornes : copie reconstituée sur l'esplanade, original au Musée d'Israël ; son démontage témoigne d'un changement du culte | 2 | « המזבח המקורי מוצג במוזיאון ישראל » |
| Puits à gauche de la porte, côté extérieur ; pour les habitants et les caravanes ; **« יש המקשרים »** avec le puits d'Abraham et d'Isaac (Genèse) | 2 | « היא נחצבה לעומק רב, ומימיה שימשו את תושבי העיר ואת עוברי » |
| Système d'eau : fait partie des fortifications, pour le temps de siège ; puits à escalier, réservoir de cinq salles, canal qui amène les crues du נחל חברון ; le puits sert au quotidien | 2 | « ונועד להבטיח לתושביה גישה אל מאגר המים בשעת מצור » |
| Conseil : la visite part de l'esplanade de l'autel et finit au système d'eau ; environ une heure | 2 | « הסיור באתר מתחיל ברחבת המזבח, עולה לשער העיר והבאר שלצדו » |

Stations (noms de la liste numérotée de la brochure, page 2) : המזבח (1) ; באר המים (3) ; מפעל המים (15). Les trois exercices s'appuient sur les repères 1, 5 et 3.

### Comparaison avec le cours (Drive)

Deux documents ont été lus : `20260528 סיור 3 נגב צפוני תל באר שבע.docx` (notes du cours) et `1. תל שבע.docx` (exercice d'une élève sur le système d'eau). Ils concordent sur l'UNESCO, la ville administrative, le puits hors de la porte et son lien possible avec le serment d'Abraham, la copie de l'autel à l'entrée, les crues du נחל חברון. Leurs textes ne sont pas versionnés.

**Faits écartés parce que les documents se contredisent :**

- **Où les pierres de l'autel ont été trouvées.** Brochure : dans un mur de בית המחסנים. Notes du cours : dans מבנה המרתפים. Non publié. **À trancher par Lionel.**
- **Date de la réforme religieuse.** Brochure : Ézéchias, fin du VIIIe siècle av. J.-C. Notes du cours : Ézéchias « fin du VIIe » ou « ישעיהו, fin du VIe ». Ni la réforme ni sa date ne sont publiées. **À trancher par Lionel.**
- **Maisons d'habitation.** Brochure : environ 70 maisons et 300 habitants. Cours : « peu de maisons ». Aucun nombre publié.
- **Profondeur du puits à escalier.** La brochure donne elle-même deux chiffres (environ 17 m et environ 20 m). Non publié. Le volume du réservoir (700) n'est pas publié non plus : l'unité diffère dans l'exercice de l'élève.

Non repris non plus : le barrage sur le נחל חברון (cours seul), la profondeur du puits de la porte (69 m), Sennachérib et 701, le séisme d'Amos, les époques tardives et 1917 (brochure seule, non recoupés), les horaires et tarifs.

### Carte et conditions pratiques

- Point de référence : 31.24472, 34.84083 — [Tel Be'er Sheva](https://en.wikipedia.org/wiki/Tel_Be'er_Sheva_National_Park) (lu le 7 décembre 2026 sur une copie de la page datée du 23 novembre 2026 ; identique au point déjà utilisé par la carte du jeu). La source ne dit pas à quel endroit du tel correspond ce point : ce n'est ni l'entrée ni le parking.
- Région : הנגב הצפוני. La brochure situe le parc à l'est de Beer Sheva et identifie la vallée avec le « נגב יהודה » biblique (p. 1). Le classement automatique « חיפה והכרמל » est corrigé dans `content/rtg/corrections.json`.
- Page RTG consultée le 7 décembre 2026 (outil de lecture web, pas un navigateur) : l'inscription à l'avance garantit une place ; mains courantes le long des escaliers, y compris ceux du système d'eau. La fiche renvoie à la page officielle pour les horaires et les tarifs.

### Vérifications

- Tests רט״ג : 44 sur 44, dont un nouveau test pour ce lieu. Compteurs : 24 lieux, 37 documents associés, 33 fichiers de faits, 244 exercices.
- `npm test` : 231 réussis, 53 en échec. Les 53 demandent PostgreSQL, absent de la session : **non exécutés ici**.
- `tests/rtg-browser.mjs` : 24 contrôles réussis, 2 en échec (« lien officiel » et « nouvel onglet » sur la fiche d'un guide), les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu et page du document. Pas de défilement horizontal, aucune erreur JavaScript (seuls des chargements réseau externes échouent dans la session). **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle : l'histoire des couches, les autres stations du parcours et les consignes ne sont pas contrôlées. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 7 décembre 2026, 2e passage — עין גדי

Passage automatique du 7 décembre 2026, vers 9 h UTC (11 h en Israël). La PR #148 ayant été fusionnée, la branche `claude/rtg-quotidien` a été recréée depuis `main`.

### Choix du lieu

- Le premier lieu non fait de la liste était **ראש פינה** : écarté (voir « Lieux sans source officielle »).
- Le suivant, **עין גדי — בית הכנסת העתיק ותולדות היישוב**, a une brochure officielle dont עין גדי est le sujet (`d5f1465bbdfb`, « דפדפת שמורת טבע עין גדי »). Elle traite l'histoire du site, la synagogue antique et ses inscriptions. Les autres documents rattachés automatiquement (articles de magazine, rapport, livret de 16 pages « יוצאים לטיול ») n'ont pas été utilisés et leurs liens n'ont pas été touchés.

### Comment la source a été lue

- `static.parks.org.il` reste refusé par le proxy de la session (essai du jour : 403). La brochure n'est pas dans le Drive en fichier séparé (seulement dans `RTG_Partie_11_sur_14.zip`).
- Le texte lu est celui sorti par `rtg-text-out` le 6 décembre 2026 ([exécution 47622530250](https://github.com/lebrati58/moreh-derech-next/actions/runs/47622530250)) : PDF téléchargé depuis parks.org.il, 1 384 425 octets, 2 pages, SHA-256 identique à l'inventaire. Le texte a été repris aujourd'hui dans les annotations de cette exécution.
- **Limite de lecture :** seul le texte extrait a été lu ; les pages n'ont **pas été vues en image** (méthode `manual_read_of_extracted_official_pdf_text`, comme נבי סמואל). Cette brochure a beaucoup de colonnes et une frise : dans le texte extrait, les lignes de blocs voisins se mélangent et les chiffres sont parfois déplacés. Seules des phrases dont l'ordre est clair ont été retenues, et aucun nombre sauf 1965.
- Un script a vérifié que chaque citation, chaque nom de station et chaque détail des repères figure dans le texte de sa page. Les espaces doubles et les retours à la ligne du texte extrait sont ramenés à un seul espace avant la comparaison ; rien d'autre n'est modifié.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Vestiges les plus anciens : temple de l'époque chalcolithique au-dessus de la source de עין גדי ; culte probablement lié à l'eau ; objets de la grotte du trésor de נחל משמר probablement liés au temple, exposés au Musée d'Israël | 1 | « המקדש הוקם מעל מעיין עין גדי, על כתף » |
| **Selon le récit biblique**, David s'y cache en fuyant Saül ; la brochure précise qu'aucune trouvaille archéologique ne le confirme | 1 | « אך אין כל ממצא ארכאולוגי המאשר זאת » |
| Les rois hasmonéens en font une ville centrale et un domaine royal ; tour-forteresse au sommet de תל גורן ; agriculture irriguée (terrasses, bassins, aqueducs) | 1 | « מתקופה זו נמצאו בפסגת תל גורן שרידים של מצודת מגדל שנועדה להגן על האחוזה » |
| Dattes, mais surtout plantes à parfum et médicinales ; l'identité de l'אפרסמון n'est pas établie avec certitude ; parfum tiré de la résine | 1 | « אך המוניטין המיוחד שלה היה בגידול צמחי בושם ומרפא » |
| IIIe siècle : le village juif est rebâti, synagogue au centre, agrandie au fil du temps ; 1965 : mosaïque découverte lors d'un labour ; inscriptions (générations d'Adam à Japhet, mois et zodiaque, donateurs, malédictions contre qui révèle le secret de « הקריה ») ; le secret est **peut-être** la culture de l'אפרסמון | 1 | « ייתכן שהסוד היה גידול האפרסמון » |
| Conseil : la visite de la synagogue se place au début ou à la fin de n'importe quel autre parcours de la réserve | 2 | « יכול להשתלב בראשיתו או בסופו של כל מסלול אחר בשמורה » |

Stations (noms de la brochure) : בית הכנסת העתיק (p. 2) ; המקדש הכלכוליתי (p. 2) ; תל גורן (p. 1). Les trois exercices s'appuient sur les repères 5, 4 et 5. L'orthographe « כלכוליתית » est celle de la brochure ; le jeu écrit ailleurs « כלקוליתית ».

### Comparaison avec le cours (Drive)

Deux documents ont été lus : `שמורת טבע עין גדי ובית הכנסת העתיק.docx` (résumé de guidage, dossier « סיור 21- עין גדי וסדום ») et `20261019 בית כנסת עתיק עין גדי.docx` (exercice d'un élève). Ils concordent sur le temple et le lien possible avec le trésor de נחל משמר, David, les dattes et l'אפרסמון, la synagogue, ses inscriptions et le « סוד הקריה ». Leurs textes ne sont pas versionnés.

**Faits écartés parce que les documents se contredisent :**

- **Fin du village juif.** Brochure : incendié et abandonné vers le milieu du VIe siècle. Résumé du cours : probablement lié à l'invasion perse de 614. Rien n'est publié. **À trancher par Lionel.**
- **Début de l'habitat à תל גורן.** Brochure : habitat permanent à partir du VIIe siècle av. J.-C. Cours : IXe–VIIe siècles. Non publié. La brochure parle aussi d'un habitat « continu » de plus de mille ans alors que sa propre frise montre des interruptions : non publié.
- **Référence du verset sur David.** Brochure : שמואל א כ״ג ; cours : כ״ד (numérotation différente du même passage). La fiche ne donne pas de numéro de chapitre.

Non repris non plus : la langue des inscriptions (hébreu et araméen dans la brochure, araméen dans le cours), les 429 objets de נחל משמר, le raid de l'an 68, Antoine, Cléopâtre et Hérode, les lettres de Bar Kokhba, 1949 (brochure seule, chiffres mal placés dans le texte extrait), toute la partie nature, le tableau des parcours, les horaires. À noter : la page RTG des antiquités date la synagogue du VIe siècle ; la fiche suit la brochure (village rebâti au IIIe siècle, synagogue modifiée au fil du temps).

### Carte et conditions pratiques

- Point de référence : 31.46667, 35.39389 — [Ein Gedi Nature Reserve](https://en.wikipedia.org/wiki/Ein_Gedi_Nature_Reserve) (lu le 7 décembre 2026 sur une copie de la page datée du 4 septembre 2026). La source ne dit pas à quel endroit de la réserve correspond ce point : ce n'est ni la synagogue, ni l'entrée, ni le parking. La carte du jeu garde son propre point (31.46147, 35.3925).
- Région : מדבר יהודה וים המלח. La brochure situe la réserve « בשוליו המזרחיים של מדבר יהודה, על חוף ים המלח » (p. 1). Le classement automatique « גליל וגולן » est corrigé dans `content/rtg/corrections.json`. C'est le premier lieu de cette région dans la vue des fiches.
- Pages RTG consultées le 7 décembre 2026 (outil de lecture web, pas un navigateur) : pour les antiquités, entrée sur inscription à l'avance, pour chaque site séparément, et chemin en béton de l'entrée à la synagogue ; la réserve est encore en cours de remise en état. La fiche renvoie aux pages officielles pour les horaires, les tarifs et les parcours ouverts.

### Vérifications

- Tests רט״ג : 45 sur 45, dont un nouveau test pour ce lieu. Compteurs : 25 lieux, 38 documents associés, 34 fichiers de faits, 247 exercices ; une seule région reste sans lieu (ירושלים).
- `npm test` : 232 réussis, 53 en échec. Les 53 demandent PostgreSQL, absent de la session : **non exécutés ici**.
- `tests/rtg-browser.mjs` : 24 contrôles réussis, 2 en échec (« lien officiel » et « nouvel onglet » sur la fiche d'un guide), les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu (onglet résumé) et page du document. Pas de défilement horizontal, aucune erreur JavaScript. Les onglets guide et entraînement n'ont pas été ouverts à l'écran. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle, lue sur le texte extrait et non sur les pages mises en page : **à relire par Lionel sur la brochure**, surtout les repères 3 et 5. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 7 décembre 2026, 3e passage — קיסריה

Passage automatique du 7 décembre 2026, vers 12:36 UTC. La PR #152 est ouverte : le lieu y est ajouté.

### Choix du lieu

- Six lieux de la liste ont d'abord été écartés, faute de document officiel de רט״ג dont ils sont le sujet : אגמון החולה, שמורת המסרק, « עולים על כביש 6 », הר גריזים, דליית אל-כרמל, ראש הנקרה (voir « Lieux sans source officielle »).
- Le suivant, **קיסריה של הורדוס**, a une brochure officielle dont קיסריה est le sujet (`56fe96942b3a`, « דפדפת גן לאומי קיסריה »).
- **Une fiche, deux lieux de la carte.** La carte a deux entrées pour le même parc : « קיסריה של הורדוס — תכנון העיר, הנמל ומקדש אוגוסטוס » et « ארמון השונית וההיפוסטדיום בקיסריה ». La même brochure traite les deux, et un document ne peut appartenir qu'à une fiche. La fiche unique « גן לאומי קיסריה » est donc reliée aux deux entrées (comme ציפורי, une fiche pour trois entrées) ; ses repères couvrent le port, l'esplanade du temple, le palais du récif et l'hippodrome. **À confirmer par Lionel** ; s'il préfère deux fiches, il faut le dire.
- Le lien automatique de cette brochure vers נחל תנינים (simple mention) disparaît : la fiche de נחל תנינים garde sa propre brochure.

### Comment la source a été lue

- PDF lu : la **copie de la brochure officielle rangée dans la bibliothèque RTG du Drive** (`דפדפת גן לאומי קיסריה_56fe96.pdf`, 3 987 936 octets). Son SHA-256 est identique à celui de l'inventaire. Il n'a pas été retéléchargé depuis parks.org.il aujourd'hui (`static.parks.org.il` reste inaccessible depuis la session).
- Les deux pages ont été rendues en images et **lues à l'écran** (vue d'ensemble, puis agrandissements des passages retenus). Un script a vérifié que chaque citation et chaque nom de station figurent tels quels dans le texte extrait de leur page.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Hérode a besoin d'un port ; il le bâtit à l'emplacement de la petite station sidonienne מגדל שרשן (סטרטון) ; 12 ans de travaux, inauguration en 10 av. J.-C. ; port nommé סבסטוס, ville nommée קיסריה en signe de fidélité à l'empereur | 2 | « לנמל הוא קרא סבסטוס » |
| Le port : la pelouse marque une partie du bassin intérieur, creusé dans la terre ferme (bassin d'ancrage, quai, entrepôts) ; deuxième bassin dans une brèche de la crête de kourkar ; troisième bassin en pleine mer (brise-lames, jetées) ; ensablé au début de l'époque islamique ; la partie ouest a sombré, aujourd'hui parc archéologique sous-marin | 2 | « האגן נחפר ביבשה והיו בו בריכת עגינה » |
| Esplanade du temple : colline artificielle visible de la mer ; temple en l'honneur d'Auguste, statue et autels ; lieu de culte pendant environ 1 400 ans (église octogonale à la fin du Ve siècle, mosquée à l'époque abbasside, église après la conquête croisée de 1101, trois absides encore visibles) | 2 | « בראש הגבעה נבנה מקדש מפואר לכבודו של הקיסר אוגוסטוס » |
| Palais du récif : palais et bains sur le récif face au théâtre, bassin d'eau douce taillé au centre ; terrasse basse, **« נראה כי »** résidence des gouverneurs romains ; terrasse haute autour d'une cour, aile publique, salle basilicale servant de tribunal (פרטוריום) ; Paul y est amené puis envoyé à Rome | 1 | « המדרגה העליונה של ארמון השונית נבנתה סביב חצר פנימית » |
| Hippodrome (« ou amphithéâtre ») d'Hérode : courses de chevaux, compétitions sportives, combats de gladiateurs ; environ 10 000 places ; jeux internationaux à l'époque d'Hérode | 1 | « למגוון אירועי בידור כגון מירוצי סוסים » |
| Conseil : le parcours conseillé part de la porte du théâtre romain (n° 1 du plan) ; les numéros des sites sont ceux du plan ; le théâtre d'Hérode est, selon la brochure, le premier construit en Terre d'Israël | 1 | « המומלץ נמצאת בשער התיאטרון הרומי » |

Stations (noms de la liste numérotée de la brochure, page 1) : ארמון השונית (5) ; היפודרום (7) ; במת המקדש (12). Les trois exercices s'appuient sur les repères 1, 3 et 4.

### Comparaison avec le cours (Drive)

Deux documents du dossier « סיור 15- קיסריה, נחל תנינים, אפולוניה » ont été lus : `20260820 סיור 15 קיסריה.docx` (notes du cours) et `קיסריה-חורחה.docx` (transcription mise en forme). Ils concordent sur le port artificiel nommé סבסטוס, מגדל שרשן, le temple d'Auguste devenu église, mosquée puis église, les deux niveaux du palais du récif, le prétoire et Paul, les usages multiples de l'hippodrome, la pelouse qui recouvre le port ensablé. Leurs textes ne sont pas versionnés.

**Faits écartés parce que les documents se contredisent :**

- **Langue du nom « סבסטוס ».** Brochure : surnom d'Auguste « en latin ». Transcription du cours : traduction grecque du nom Auguste. La fiche dit seulement « כינויו של הקיסר אוגוסטוס ». **À trancher par Lionel.**
- **Fin de la ville croisée.** Brochure : prise par Baybars en 1265. Transcription du cours : détruite définitivement en 1291. Non publié. **À trancher par Lionel.**
- **Profondeur du port englouti.** Brochure : environ 5 m. Cours : 6 m. Aucun chiffre publié.
- **Hippodrome, côté ouest.** Brochure : pas de gradins à l'ouest, la mer sert de décor. Notes du cours : des sièges « des deux côtés ». Non publié.
- **Aqueduc haut.** Brochure : sources de שוני. Transcription du cours : sources de צברין et עין צור. Les aqueducs ne sont pas dans la fiche.
- **Temple de Mithra.** Brochure : dans une voûte du palais du gouverneur byzantin. Transcription du cours : dans les voûtes du podium, face au port. Non publié.
- **Places du théâtre.** Brochure : 3 700 aujourd'hui. Cours : environ 7 000 à l'époque d'Hérode. Aucun chiffre publié.

À noter : la brochure appelle le monument « היפודרום, או אמפיתיאטרון » ; le cours et la carte du jeu disent « היפוסטדיום ». La fiche garde le nom de la brochure. Non repris non plus : Rabbi Akiva (la brochure dit « לפי התלמוד » et « נראה כי »), 66 et la révolte, les dates de Paul, les 40 000 habitants byzantins, 640, les Bosniaques, toute la ville croisée, la synagogue, le centre des visiteurs, les horaires.

### Carte et conditions pratiques

- Point de référence : 32.5, 34.89167 — [Caesarea Maritima](https://en.wikipedia.org/wiki/Caesarea_Maritima) (lu le 7 décembre 2026 sur une copie de la page datée du 2 novembre 2026 ; identique au point déjà utilisé par la carte du jeu). La source ne dit pas à quel endroit du site correspond ce point : ce n'est ni l'entrée ni le parking.
- Région : מישור החוף, classement **provisoire** (`regionStatus: provisional`) : la brochure ne nomme pas la région ; le jeu range déjà le lieu sur la côte. Le classement automatique du document (« חיפה והכרמל ») n'est ni confirmé ni corrigé.
- Page RTG consultée le 7 décembre 2026 (outil de lecture web, pas un navigateur) : deux entrées et trois ensembles ; l'inscription à l'avance garantit une place ; centre des visiteurs du port selon les places libres ; l'entrée ferme une heure avant la fermeture. La fiche renvoie à la page officielle pour les horaires et les tarifs.

### Vérifications

- Tests רט״ג : 46 sur 46, dont un nouveau test pour ce lieu. Compteurs : 26 lieux, 39 documents associés, 35 fichiers de faits, 250 exercices ; 6 lieux sur la côte.
- `npm test` : 232 réussis, 53 en échec, comme avant ce changement. Les 53 demandent PostgreSQL, absent de la session : **non exécutés ici**.
- `tests/rtg-browser.mjs` : relancé ; les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu (onglets résumé, guide et entraînement) et page du document. Pas de défilement horizontal, aucune erreur JavaScript (des chargements réseau externes échouent dans la session, et un fichier introuvable, non identifié, est signalé par la console). **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle : les aqueducs, la ville croisée, la synagogue, les bains, le palais du gouverneur byzantin et le centre des visiteurs ne sont pas contrôlés. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 7 décembre 2026, 4e passage — מבצר נמרוד

Passage automatique du 7 décembre 2026, vers 17 h UTC. La PR #152 ayant été fusionnée, la branche `claude/rtg-quotidien` a été recréée depuis `main` et une nouvelle PR est ouverte (#156).

### Choix du lieu

- Quatre lieux de la liste ont d'abord été écartés, faute de brochure ou de guide de רט״ג dont ils sont le sujet : חניון גבעתי, חורבת קיאפה, עין קשתות, בת שלמה (voir « Lieux sans source officielle »).
- Le suivant, **מבצר נמרוד (קלעת נמרוד)**, a une brochure officielle dont il est le sujet (`28662b2bb5c6`). Les autres documents rattachés automatiquement à ce lieu (livrets « פקח צעיר » d'autres parcs, rapport annuel, brochure du Hermon…) ne font que le mentionner : ils ne sont pas des sources de cette fiche et leurs liens n'ont pas été touchés.
- Le document était classé « other », avec un titre automatique. Corrigé dans `content/rtg/corrections.json` : type « brochure », titre « דפדפת גן לאומי מבצר נמרוד » (c'est le nom du lien sur la [page des brochures de רט״ג](https://www.parks.org.il/files/%d7%93%d7%a4%d7%93%d7%a4%d7%95%d7%aa/), sous « דפדפות צפון », lue le 7 décembre 2026 par l'outil de lecture web), lieu, région. Conséquence : 102 documents prioritaires au lieu de 101 (79 brochures).

### Comment la source a été lue

- `static.parks.org.il` reste refusé par le proxy de la session (essai du jour : 403). La brochure n'est pas dans le Drive en fichier séparé (seulement dans `RTG_Partie_13_sur_14.zip`, trop gros pour le connecteur).
- Le texte lu est celui sorti par `rtg-text-out` le 6 décembre 2026 ([exécution 47622530250](https://github.com/lebrati58/moreh-derech-next/actions/runs/47622530250)) : PDF téléchargé depuis parks.org.il, 438 009 octets, 2 pages, SHA-256 identique à l'inventaire. Le texte a été repris aujourd'hui dans les annotations de cette exécution.
- **Limite de lecture :** seul le texte extrait a été lu ; les pages n'ont **pas été vues en image** (méthode `manual_read_of_extracted_official_pdf_text`). Dans ce texte, les phrases sont dans l'ordre, mais les chiffres et les traits d'union sont parfois déplacés sur la ligne, et les mots vocalisés sont abîmés. Aucune dimension n'a donc été retenue ; la seule date publiée est 1275, qui revient trois fois dans la brochure.
- Un script a vérifié que chaque citation figure telle quelle dans le texte de sa page (espaces et retours à la ligne ramenés à un seul espace). Les noms de stations « המגדל היפה » et « מגדל העוז » y figurent tels quels ; « כתובת ביברס » y figure une fois les voyelles (ניקוד) retirées.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Une des plus grandes forteresses médiévales conservées au Moyen-Orient ; elle commande la route principale de Tyr à Damas par le nord de la vallée de la Houla et Banias | 1 | « המבצר שלט על נתיב ראשי שהוביל מהעיר צור » |
| Forme étroite et longue, adaptée au relief ; muraille et tours ; trois portes d'origine (deux au sud, une à l'ouest) ; deux parties : מגדל העוז (environ un quart de la surface) et la cour basse | 1 | « שלושה שערים: שניים מדרום ואחד ממערב » |
| Nom arabe קלעת נמרוד ; **« על פי האגדה »**, lié au chasseur Nimrod, puni ici par Allah (le moustique) ; une autre légende : Nimrod y bâtit son palais | 1 | « שהוענש במקום זה בידי אללה, שהחדיר יתוש לראשו » |
| Après la bataille de עין ג׳אלוד, Baybars se fait sultan des Mamelouks et donne la forteresse à son second, ביליכ ; grands travaux, tours semi-circulaires ; inscription de 1275 | 1 | « השליט החדש פתח בפעולות שיקום נרחבות, ואכן הבנייה בימיו הייתה מפוארת » |
| מגדל העוז (donjon) : enceinte fortifiée indépendante qui domine la forteresse, dernier refuge des défenseurs ; quatre tours carrées, salle de cérémonie, bassins ; fossé taillé dans le roc, franchi autrefois par un pont de bois | 2 | « מתחם מבוצר ועצמאי, המתנשא מעל המבצר » |
| Conseil : le parcours conseillé part du parking par la tour nord-ouest (sentier et escaliers) ; « דרך השירות » permet d'entrer sans monter d'escaliers | 2 | « ניתן להגיע לתוך המבצר ללא עלייה במדרגות » |

Stations (noms de la liste numérotée de la brochure, page 2) : כתובת ביברס (2) ; « המגדל היפה » (8) ; מגדל העוז (10). Les trois exercices s'appuient sur les repères 1, 5 et 4.

### Comparaison avec le cours (Drive)

Deux exercices d'écriture d'élèves ont été lus (aucune note de cours sur le lieu n'a été trouvée) : `5. מבצר נמרוד.docx` et `עותק של 31-10-26-מבצר נמרוד.docx`. Ils concordent sur l'agrandissement sous Baybars, la grande inscription à sa gloire et le donjon intérieur. Leurs textes ne sont pas versionnés.

**Faits écartés parce que les documents se contredisent :**

- **Qui a fait bâtir la forteresse, et quand.** Brochure : אל-מועט'ם, souverain de Damas, avec son frère אלעזיז עות'מאן, en 1227. Exercice d'élève : אל-כאמל, en 1228. Rien n'est publié sur la fondation. **À trancher par Lionel.**
- **La forteresse a-t-elle été attaquée, et qu'est-ce qui l'a détruite ?** Brochure : les Croisés tentent de la reprendre en 1253, sans succès, puis l'invasion mongole la détruit ; un séisme de 1759 déplace des pierres. Les deux exercices : personne n'a jamais essayé de la prendre, seuls les séismes l'ont détruite. Rien n'est publié. **À trancher par Lionel.**
- **1230.** Brochure : l'inscription de la porte (1230) appartient à la première phase. Exercice : 1230 est une deuxième construction. Non publié.

Non repris non plus : l'idée, centrale dans les exercices, que la forteresse a longtemps été crue croisée (la brochure n'en parle pas) ; l'autre nom arabe de la forteresse (orthographe vocalisée abîmée dans le texte extrait) ; toutes les dimensions ; חיטין et Saladin, Frédéric II, la prison du XVe siècle, le passage secret, les réservoirs (brochure seule, non recoupés) ; les horaires.

### Carte et conditions pratiques

- Point de référence : 33.25278, 35.71472 — [Nimrod Fortress](https://en.wikipedia.org/wiki/Nimrod_Fortress) (lu le 7 décembre 2026 sur une copie de la page datée du 16 novembre 2026 ; identique au point déjà utilisé par la carte du jeu). La source ne dit pas à quel endroit de la forteresse correspond ce point : ce n'est ni l'entrée ni le parking.
- Région : מרכז וצפון הגולן והחרמון. La brochure dit que le parc « שוכן במורדות החרמון » (p. 2). Le classement automatique « גליל וגולן » est corrigé dans `content/rtg/corrections.json`.
- Page RTG consultée le 7 décembre 2026 (outil de lecture web, pas un navigateur) : l'inscription à l'avance garantit une place ; l'entrée ferme une heure avant la fermeture ; parking, toilettes et coin pique-nique accessibles, mains courantes le long des escaliers, chemin d'accès sinueux et raide. La fiche renvoie à la page officielle pour les horaires et les tarifs.

### Vérifications

- Tests רט״ג : 47 sur 47, dont un nouveau test pour ce lieu. Compteurs : 27 lieux, 40 documents associés, 36 fichiers de faits, 253 exercices, 102 documents prioritaires.
- `npm test` : 233 réussis, 53 en échec. Les 53 demandent PostgreSQL, absent de la session : **non exécutés ici**.
- `tests/rtg-browser.mjs` : relancé ; les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu (onglets résumé et guide), écran d'entraînement et page du document. Pas de défilement horizontal, aucune erreur JavaScript (seuls des chargements réseau externes échouent dans la session). **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle, lue sur le texte extrait et non sur les pages mises en page : **à relire par Lionel sur la brochure**, surtout le repère 4 (Baybars et ביליכ). Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 7 décembre 2026, 5e passage — תל חברון (תל רומיידה)

Passage automatique du 7 décembre 2026, vers 20 h 40 UTC. La PR #156 ayant été fusionnée, la branche `claude/rtg-quotidien` a été recréée depuis `main` et une nouvelle PR est ouverte (#165).

### Choix du lieu

- Les dix derniers lieux de la carte ont été examinés dans l'ordre. Neuf sont écartés (voir « Lieux sans source officielle ») : היכל הספר, שער שכם, החומה הרחבה, טיילת ארמון הנציב, רמת רחל, סטלה מאריס, סוסיתא, זכרון יעקב, מעלה לבונה.
- **מערת המכפלה** : son seul document est la brochure « תל חברון » (`0be4807f5402`). Elle a été lue en entier : son sujet est le tell (תל רומיידה), à l'ouest de la ville ; la grotte n'y est citée que trois fois, en passant. **Aucune fiche n'est écrite sur מערת המכפלה.**
- **La carte est donc épuisée.** Comme prévu par la règle, le passage continue avec une brochure en hébreu de `content/rtg/national-coverage.json`. La brochure de תל חברון venait d'être lue et vérifiée (SHA-256, pages vues en image) : c'est elle qui est traitée, comme fiche du **site de תל חברון**, pas de la grotte. Ce n'est pas la première de la liste (voir « Suite » pour l'ordre des passages suivants).
- Le jeu n'a pas de lieu « תל חברון ». Les liens automatiques de la brochure vers מערת המכפלה et הרודיון (simples mentions, marqués `auto`) n'ont pas été touchés : les retirer aurait vidé le marqueur מערת המכפלה de la carte. Conséquence visible : sous ce marqueur, la carte propose maintenant la fiche « תל חברון ». **À dire par Lionel si ce lien doit être retiré.**

### Comment la source a été lue

- PDF lu : la **copie de la brochure officielle rangée dans la bibliothèque RTG du Drive** (`דפדפת תל חברון_0be480.pdf`, 495 266 octets). Son SHA-256 est identique à celui de l'inventaire. Le fichier n'a pas été retéléchargé depuis parks.org.il aujourd'hui (`static.parks.org.il` reste inaccessible depuis la session).
- Les deux pages ont été rendues en images et **lues à l'écran**. Le texte a aussi été extrait (`pdftotext`) et un script a vérifié que chaque citation et chaque nom de station figurent tels quels dans le texte de leur page (caractères de direction invisibles retirés, espaces ramenés à un seul).

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Nom (sans doute de la racine חב״ר), autres noms bibliques (קריית ארבע, אלוני ממרא) ; **« לפי המסורת המקראית »**, séjour d'Abraham et sépulture des Patriarches ; source מעיין אברהם au pied du tell | 2 | « לפי המסורת המקראית חברון הייתה מקום מושבו של אברהם » |
| Muraille cananéenne (Bronze moyen), dégagée sur environ 70 m, pierres brutes posées sur le rocher, environ 10 m de haut ; « חומת הענקים » : **peut-être**, selon la brochure, celle du récit des explorateurs | 2 | « שהונחו על סלע האם ופולסו בעזרת אבנים קטנות » |
| David : première capitale, sacré à Hébron, sept ans jusqu'à la prise de Jérusalem ; révolte d'Absalom ; ville fortifiée par Roboam | 2 | « דוד קבע בחברון את בירתו הראשונה והומלך בה » |
| Deux bains rituels qui n'ont pas servi en même temps : celui de l'est jusqu'à la Grande Révolte (66–70), l'autre jusqu'à la révolte de Bar Kokhba (132–135) ; ensuite citernes des habitants païens | 2 | « פעלו בעת ובעונה אחת » |
| « החדר השרוף » : réserve de vaisselle d'une maison romaine ; la clé restée dans la serrure, retrouvée au sol après l'incendie de 69 | 1 | « והמפתח נמצא על הרצפה » |
| Conseil : dans la rue en escalier, montrer le canal qui passait sous le dallage et menait l'eau de pluie aux citernes | 2 | « שעברה תחת ריצוף הרחוב » |

Stations (noms de la légende du plan, page 2) : החומה הכנענית (1) ; מקווה מזרחי (5) ; החדר השרוף (13). Les trois exercices s'appuient sur les repères 3, 4 et 5.

### Comparaison avec le cours (Drive)

Le cours n'a pas de document sur le tell lui-même. Deux documents du dossier « סיור 06- סוסיא-חברון-הרודיון » ont été lus : `20260618 סיור 6 הר חברון מערת המכפלה.docx` et `מערת המכפלה-חורחה.docx`. Ils concordent sur l'identification du tell avec l'Hébron biblique, sur les sept ans de règne de David à Hébron et sur la conversion des Édomites par Jean Hyrcan. Leurs textes ne sont pas versionnés.

**Fait écarté parce que les documents se contredisent :**

- **Qui a bâti l'édifice autour de מערת המכפלה.** Brochure : bâti sous le règne d'Hérode. Notes du cours : « אין ידיעות ממשיות מי בנה » (Flavius Josèphe n'en parle pas) ; l'autre document l'attribue à Hérode « ככל הנראה ». Rien n'est publié. **À trancher par Lionel.**

Non repris non plus :

- **Jours d'ouverture.** La brochure dit « ouvert le jeudi et le vendredi seulement » ; la page officielle (7 décembre 2026) dit du dimanche au vendredi. Aucun jour ni horaire n'est publié ; la fiche renvoie à la page officielle.
- Les années du Bronze moyen (2000–1500 av. J.-C. dans la brochure) : non recoupées avec le cours, seule l'époque est publiée.
- Les numéros 7 à 9 des stations : la légende du plan (« 7-8 משטחי גת ובורות אגירה », « 9 בית בד ») et les titres du texte (« 7 משטחי גת », « 9-8 בית בד ובורות אגירה ») ne concordent pas.
- Les dimensions et volumes des bains, la date de la rue en escalier, la tablette cunéiforme, la tradition médiévale de la tombe de Ruth et de Jessé, Judas Maccabée, Siméon Bar-Giora et Vespasien, l'histoire des fouilles (brochure seule, non recoupés).

### Carte et conditions pratiques

- Point de référence : 31.52509, 35.10222 — [תל רומיידה](https://he.wikipedia.org/wiki/%D7%AA%D7%9C_%D7%A8%D7%95%D7%9E%D7%99%D7%99%D7%93%D7%94) (Wikidata Q13577875). **Ce point n'a pas été relu aujourd'hui** : Wikipédia en hébreu n'était pas accessible depuis la session, et la page anglaise « Tel Rumeida » n'affiche pas de coordonnées. La valeur est celle que le dépôt a déjà récupérée le 25 novembre 2026 pour le calque תנ״ך (`public/tanakh/places.json`, lieu « חברון ») ; la fiche porte cette date et le dit. Ce n'est ni l'entrée ni le parking.
- Région : הר חברון והשומרון, classement **provisoire** (`regionStatus: provisional`), comme pour הרודיון. Le classement automatique du document (« ירושלים והרי יהודה ») n'est ni confirmé ni corrigé.
- [Page RTG](https://www.parks.org.il/reserve-park/%d7%aa%d7%9c-%d7%97%d7%91%d7%a8%d7%95%d7%9f/) consultée le 7 décembre 2026 (outil de lecture web, pas un navigateur) : site ouvert, sans droit d'entrée ; l'entrée ferme une heure avant la fermeture ; visites guidées sans réservation. La fiche renvoie à la page officielle pour les jours et les horaires.

### Vérifications

- Tests רט״ג : 48 sur 48, dont un nouveau test pour ce lieu. Compteurs : 28 lieux, 41 documents associés, 37 fichiers de faits, 256 exercices, 102 documents prioritaires ; 2 sélections dans הר חברון והשומרון.
- `npm test` : 249 réussis, 53 en échec. Les 53 demandent PostgreSQL, absent de la session (`connect ENOENT /var/tmp/.s.PGSQL.5433`) : **non exécutés ici**.
- `tests/rtg-browser.mjs` : relancé ; les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu (onglets résumé et guide), écran d'entraînement et page du document. Pas de défilement horizontal, aucune erreur JavaScript (des chargements réseau externes échouent dans la session, et un fichier introuvable, non identifié, est signalé par la console). **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle : les pressoirs, l'huilerie, l'atelier de potier, la muraille israélite et l'histoire des fouilles ne sont pas contrôlés. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen. Le point de la carte n'a pas été relu à sa source aujourd'hui.

## 8 décembre 2026, 1er passage — בית שערים

Passage automatique du 8 décembre 2026, vers 03 h 36 UTC. La PR #165 est ouverte : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments` (voir « Suite »).
- **בטיחה פלאייר** (`523e7810c433`) : lu en entier (texte extrait). C'est une annonce d'une page : la réserve de הבטיחה a été déclarée au printemps 2021, suivie des interdictions (feu, pêche, navigation, nuit) et d'une liste de quatre sentiers en une ligne chacun. Pas d'histoire, pas de stations, pas de quoi écrire cinq repères. **Écarté**, rien n'a été écrit (voir « Lieux sans source officielle »).
- Le suivant, **בית שערים** (`45c1e3f33344`, « דפדפת גן הלאומי בית שערים »), est une brochure de deux pages dont le parc est le sujet.
- **Nouveau marqueur sur la carte.** Le jeu a deux lieux pour בית שערים (« הנקרופוליס » et « גבעת העיר »), mais la brochure n'était reliée à aucun. Elle est maintenant reliée à la main au lieu « בית שערים — הנקרופוליס (עיר המתים) » : le calque רט״ג de la carte passe de 46 à 47 lieux. Le lieu « גבעת העיר » n'est pas relié (la fiche ne traite que les grottes). **À dire par Lionel si ce marqueur ne convient pas.**
- L'édition anglaise (`450d9885d25b`) n'a pas été lue et n'est pas une source de la fiche.

### Comment la source a été lue

- `static.parks.org.il` reste refusé par le proxy de la session (essai du jour : 403). La brochure en hébreu n'est pas dans le Drive en fichier séparé (seulement dans `RTG_Partie_12_sur_14.zip` ; le Drive n'a en fichier séparé que l'édition anglaise).
- Moyen utilisé : `rtg-text-out` ([exécution 47978561852](https://github.com/lebrati58/moreh-derech-next/actions/runs/47978561852), 8 décembre 2026) : PDF téléchargé depuis parks.org.il, 653 613 octets, 2 pages, SHA-256 identique à l'inventaire. La même exécution a sorti les textes de בטיחה, אשכול, בית אלפא et ארבל (SHA-256 identiques à l'inventaire), réutilisables aux prochains passages.
- **Limite de lecture :** seul le texte extrait a été lu ; les pages n'ont **pas été vues en image** (méthode `manual_read_of_extracted_official_pdf_text`). Les phrases sont dans l'ordre, mais les nombres sont déplacés sur leur ligne. Aucune dimension ni aucun décompte n'a donc été retenu ; les seuls nombres publiés sont les IIe–IIIe siècles, 2015 (deux fois dans la brochure) et les numéros des grottes 14 et 20 (confirmés par le cours).
- Un script a vérifié que chaque citation et chaque nom de station figurent tels quels dans le texte de leur page (espaces et retours à la ligne ramenés à un seul espace).

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Nom : deux hypothèses (« היו שסברו » les portes de la muraille, « אחרים שיערו » les champs d'orge) ; centre de Torah grâce à רבי יהודה הנשיא, chef du Sanhédrin (fin IIe – début IIIe siècle) ; il transfère son בית מדרש et le Sanhédrin de שפרעם ; domaines reçus des Romains en métayage, dont un à בית שערים ; **« כנראה »** la raison de son choix d'y être enterré | 1 | « שלו ואת הסנהדרין משפרעם לבית שערים » |
| Après son enterrement, le cimetière devient un lieu saint : proximité de « רבי » et interdiction faite aux Juifs d'être enterrés à Jérusalem ; morts venus de תדמור, de la côte phénicienne, de חמיאר au Yémen ; inscriptions surtout en grec, le reste en hébreu, araméen et palmyrénien ; UNESCO 2015 | 1 | « שהשלטון אסר על יהודים להיקבר בירושלים » |
| Les grottes : cour ouverte, façade d'inspiration classique, portes de pierre sur gonds, salles souterraines (auges, כוכים, « עמוקות », sarcophages) ; symboles juifs gravés (menorah, loulav, étrog, pelle, chofar, arche) | 1 | « קנים, לולב, אתרוג, מחתה, שופר וארון קודש » |
| Grotte 14 : cour, grotte et bâtiment supérieur ; trois ouvertures et trois arcs ; noms רבי שמעון, רבי גמליאל, אנינא ; double tombe creusée dans le sol, sans inscription, conforme à sa volonté d'être enterré en terre ; **« בסבירות רבה »** sa grotte funéraire | 2 | « מעידים בסבירות רבה שזו מערת הקבורה של » |
| Grotte 20 (מערת הארונות) : façade à trois arcs ; vingt sarcophages décorés, surtout d'animaux ; « אם כל המנורות », conservée par רט״ג et רשות העתיקות | 2 | « מעולם החי, ובהם ראשי פרים, עיטים, אריות, ציפורים ודגים » |
| Conseil : la visite part de כיכר המידע, près de la maquette de la bourgade ; y expliquer les numéros et les noms des grottes | 1 | « הסיור מתחיל בכיכר המידע, ליד הדגם של העיירה הקדומה בית שערים » |

Stations (noms du parcours décrit page 2) : מערת רבי יהודה הנשיא (14) ; מערת הארונות (20) ; מערת המוזיאון (28). Les trois exercices s'appuient sur les repères 1, 2 et 4.

### Comparaison avec le cours (Drive)

Deux documents du dossier « סיור 16- בית שערים, ציפורי » ont été lus : `20260827 סיור 16 גליל תחתון בית שערים.docx` (notes du cours) et `בית שערים סיכום.docx` (résumé). Ils concordent sur les deux hypothèses du nom, l'ordre שפרעם → בית שערים du Sanhédrin, l'UNESCO en 2015, les trois noms de la grotte 14, la double tombe creusée dans le sol, les bancs au-dessus, les animaux sur les sarcophages de la grotte 20. Leurs textes ne sont pas versionnés.

**Faits écartés parce que les documents se contredisent :**

- **Où la Mishna a été close.** Brochure : à ציפורי. Résumé du cours : à בית שערים. Rien n'est publié. **À trancher par Lionel.**
- **Comment Alexandre Zaïd a découvert le site.** Brochure : en 1936, par une brèche dans une grotte (מערת הגיהינום). Cours (et fiches du jeu) : en creusant sur la colline, un chapiteau et une plaque de marbre. Non publié. **À trancher par Lionel.**
- **Le meurtrier de Zaïd.** Brochure : pris par le Palmah, jugé par un tribunal de campagne et exécuté. Résumé du cours : éliminé en 1942 par une équipe de la Haganah. Non publié.
- **Date du bloc de verre** (מערת המוזיאון). Brochure : IXe siècle. Résumé du cours : VIIe siècle. Les deux disent « début de l'époque musulmane » ; le bloc n'est pas dans les repères. **À trancher par Lionel.**
- **Fin de בית שערים.** Brochure : détruite et incendiée au milieu du IVe siècle. Cours : deux événements (révolte de Gallus, 352 ou 353 selon le document, puis séisme de 363). Non publié.

Non repris non plus : l'année de la mort de רבי et ses années à ציפורי, le nombre d'inscriptions, de sarcophages et de places, toutes les dimensions (nombres déplacés dans le texte extrait) ; la citation du Talmud ; ברניקי ; l'histoire des fouilles ; מערות המנורה et le « סליק » ; la colline (basilique, statue) ; les heures des visites guidées et les téléphones.

### Carte et conditions pratiques

- Point de référence : 32.70222, 35.12694 — [Beit She'arim necropolis](https://en.wikipedia.org/wiki/Beit_She%27arim_necropolis) (Wikidata Q830805). **Ce point n'a pas été relu aujourd'hui** : l'outil de lecture web n'a pas répondu pendant ce passage automatique. La valeur est celle que le dépôt a récupérée le 26 octobre 2026 pour le modèle 3D (`public/sites3d/beitshearim/geo.json`) ; c'est aussi le point du lieu dans le jeu. La fiche porte cette date. Ce n'est ni l'entrée ni le parking.
- Région : הגליל התחתון, classement **provisoire** (`regionStatus: provisional`) : la brochure situe le lieu entre le Carmel et les collines de Basse-Galilée ; le jeu et le cours le rangent en Basse-Galilée. Le classement automatique du document (« גליל וגולן ») n'est ni confirmé ni corrigé.
- **La page RTG n'a pas été lue à ce passage** (même raison). La fiche le dit, ne donne ni horaire ni tarif, et renvoie à la page officielle. Elle reprend seulement les règles de la brochure (sentiers balisés, citernes ouvertes, risque de glissade) et, « לפי העלון », la visite de מערות המנורה avec guide et sur rendez-vous, à vérifier sur la page officielle.

### Vérifications

- Tests רט״ג : 49 sur 49, dont un nouveau test pour ce lieu. Compteurs : 29 lieux, 42 documents associés, 38 fichiers de faits, 259 exercices, 102 documents prioritaires ; 2 sélections en Basse-Galilée ; 47 lieux dans le calque de la carte.
- `npm test` : 249 réussis, 53 en échec. Les 53 demandent PostgreSQL, absent de la session (`connect ENOENT /var/tmp/.s.PGSQL.5433`) : **non exécutés ici**.
- `tests/rtg-browser.mjs` : relancé ; les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu (onglet résumé, vue en capture) et page du document. Pas de défilement horizontal, aucune erreur JavaScript (des chargements réseau externes échouent dans la session, et un fichier introuvable, non identifié, est signalé par la console). Les onglets guide et entraînement n'ont pas été ouverts à l'écran. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle, lue sur le texte extrait et non sur les pages mises en page : **à relire par Lionel sur la brochure**, surtout le repère 4 (les trois noms de la grotte 14, dont le texte est coupé entre deux colonnes). Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen. Ni le point de la carte ni la page officielle n'ont été relus aujourd'hui.

## 8 décembre 2026, 2e passage — פארק הבשור (אשכול)

Passage automatique du 8 décembre 2026, vers 06 h 25 UTC. La PR #165 est ouverte : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **אשכול – פארק הבשור** (`413d75c28ab3`, « דפדפת גן לאומי אשכול - פארק הבשור ») : une brochure de deux pages dont le parc est le sujet.
- **Pas de lieu du jeu.** Le jeu n'a aucun lieu pour ce parc. La fiche est dans la liste des lieux רט״ג (`rtg-sites.html#/s/eshkol`) mais pas sur la carte du jeu ; le calque reste à 47 lieux.
- **Lien automatique retiré.** La brochure était reliée automatiquement au lieu « תל באר שבע » du jeu, parce qu'elle le cite dans l'encart « אתרים נוספים בקרבת מקום ». Ce lien est retiré (`links: []` dans `content/rtg/corrections.json`, comme pour 18 autres documents) : sinon la fiche du parc serait apparue sous le marqueur de תל באר שבע.

### Comment la source a été lue

- `static.parks.org.il` reste refusé par le proxy de la session. La brochure n'est pas dans le Drive en fichier séparé (seulement dans `RTG_Partie_13_sur_14.zip`, 62 Mo, non téléchargeable par le connecteur). L'artefact `rtg-pdf` du workflow n'est pas téléchargeable non plus depuis la session (hôte refusé par le proxy).
- Moyen utilisé : `rtg-text-out`, [exécution 48002875423](https://github.com/lebrati58/moreh-derech-next/actions/runs/48002875423) du 8 décembre 2026 : PDF téléchargé depuis parks.org.il, 445 603 octets, 2 pages, SHA-256 identique à l'inventaire.
- **Le texte brut ne suffisait pas** : mots coupés lettre par lettre, chiffres déplacés (« 13 באוקטובר » pour 31, « 61 5 » pour 561). `tools/rtg/text_out.py` a donc reçu une lecture en plus (champs `vis` et `rows`, le texte brut reste inchangé) : les caractères sont rangés d'après leur position sur la page, ligne par ligne et de droite à gauche, les chiffres remis de gauche à droite. Le résultat est un texte suivi, avec les nombres à leur place. Le workflow ne commite toujours rien. La même exécution a sorti cette lecture pour בית אלפא et ארבל.
- **Limite de lecture :** c'est toujours du texte extrait ; les pages n'ont **pas été vues en image** (méthode `manual_read_of_extracted_official_pdf_text`). Il reste quelques espaces en trop dans des mots (« נח ל », « ערו ץ »). La date du 31 octobre 1917 et l'année 1917 concordent avec le cours.
- Un script a vérifié que chaque citation figure telle quelle dans le texte rangé par position de sa page. Le nom de station « אתר עין בשור » y a une espace en trop dans le titre (« א תר ») : il a été vérifié dans le texte brut, espaces retirées.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Le parc des deux côtés de נחל בשור, dans les plaines de lœss du Néguev occidental ; le נחל, reste d'un fleuve ancien, a déposé une couche épaisse de galets (« אקוויפר החלוקים ») qui se remplit chaque année des crues ; recouverte de lœss et d'argiles ; l'eau sort là où le lit atteint les galets ; sources saisonnières, sauf עין בשור où la couche est très épaisse | 1 | « לפיכך, עין בשור שופע מים כל השנה » |
| Le nom נחל הבשור dans la Bible (שמואל א׳, ל׳ : David poursuit les Amalécites) ; **« אין ודאות »** que ce soit le נחל d'aujourd'hui, la plupart des chercheurs penchent pour נחל גרר ; le parc s'appelle aussi פארק אשכול, à la mémoire de לוי אשכול, troisième Premier ministre | 1 | « רוב החוקרים נוטים לזהותו עם נחל גרר » |
| Première Guerre mondiale : deux échecs britanniques devant Gaza (mars et avril 1917) ; décision d'attaquer באר שבע ; environ six mois de préparation, ligne de front sur נחל בשור jusqu'à la prise de באר שבע le 31 octobre 1917 ; centre logistique à עין בשור | 1 | « המרכז הלוגיסטי של החזית היה בעין בשור » |
| אתר עין בשור : petit tertre à environ 200 m au sud-ouest de la source ; quatre couches, les trois anciennes du Bronze ancien (village cananéen, relais royal égyptien, village cananéen) ; réoccupé à l'époque hellénistique (IIe siècle av. J.-C.) ; fouillé par l'université de Tel-Aviv (רם גופנא, דן גזית) ; « לפי העלון », présence égyptienne permanente dès נערמר | 2 | « מצרית בכנען כבר בימיו של נערמר » |
| גבעת שלאלה : église byzantine, citerne creusée dans sa cour ; mosaïque découverte par des soldats australiens dans une position de mitrailleuse ottomane ; vigne sortant d'une amphore, neuf rangées de cinq médaillons, deux paons ; inscription dédiée à « גיאורג », datant la mosaïque de 561 ; **« ביקשו להאמין »** (les Britanniques) qu'il s'agit de saint Georges ; emportée en Australie, exposée au mémorial de Canberra | 2 | « שהפסיפס נוצר בשנת 561 » |
| Conseil : monter avec le groupe à גבעת המצפור (environ 15 m au-dessus des alentours) pour présenter le paysage : lit du נחל, תל פרעה (שרוחן), cheminées d'Ashkelon, נתיבות, הר קרן | 2 | « פסגתה מעניקה תצפית יפה על » |

Stations (titres du chapitre « מה רואים? », page 2) : נביעות עין בשור ; אתר עין בשור ; גבעת המצפור (גבעת שלאלה). Les trois exercices s'appuient sur les repères 1, 3 et 5.

### Comparaison avec le cours (Drive)

- Recherche dans le Drive (« פארק אשכול », « שלאלה », « נחל הבשור », « עין הבשור ») : **aucun document du cours sur ce parc** (seulement des captures de cartes de 2019 et le catalogue de la bibliothèque).
- Lu pour comparaison : `20260528 סיור 3 נגב צפוני העיר באר שבע.docx`. Il concorde sur la prise de באר שבע par les Britanniques en 1917 et sur la fin du train vers Rafah en 1927 (la brochure : 31 juillet 1927). Son texte n'est pas versionné.
- **Aucun fait écarté pour contradiction.**

Non repris, par prudence ou parce que ce n'est pas l'essentiel : les chiffres du נחל (longueur, bassin), la surface du parc, le nombre de palmiers, le débit, la salinité et la température de la source ; les fourchettes d'années des âges du Bronze (ordre des deux nombres incertain dans le texte) ; les villes fortifiées du Bronze moyen (le nom « תל גמה » sort abîmé par la vocalisation) ; la bataille de דתין (634) ; l'hypothèse du paludisme (דן גזית) ; le réservoir britannique et l'eau du Nil ; le pont du chemin de fer (1918–1927) ; faune et flore ; דרך הבשור ; la mosaïque de la synagogue de מעון ; le conseil régional cité ; les numéros de routes, le téléphone, les services du camping.

### Carte et conditions pratiques

- Point de référence : 31.30807, 34.4895 — [Eshkol National Park](https://en.wikipedia.org/wiki/Eshkol_National_Park) (31°18′29.05″N 34°29′22.19″E), lu le 8 décembre 2026 sur une **copie de la page datée du 4 septembre 2026**. L'article place la source עין הבשור (עין שלאלה) au centre du parc, comme la brochure. Ce n'est ni l'entrée ni le parking. Wikipédia en hébreu n'a pas répondu.
- Région : הנגב הצפוני, classement **provisoire** (`regionStatus: provisional`) : la brochure dit « הנגב המערבי », région que le jeu n'a pas ; Wikipédia dit « Northern Negev ». Le classement automatique du document (« מישור החוף ») n'est ni confirmé ni corrigé.
- **La page RTG n'a pas été lue** : l'outil de lecture web demande une autorisation que personne ne peut donner pendant un passage automatique. La fiche le dit, ne donne ni horaire ni tarif, et renvoie à la page officielle. Elle reprend seulement des règles de la brochure : risque de crue en hiver et aux intersaisons, ne pas marcher dans les lits par temps couvert, saut dans l'eau interdit, baignade sous la responsabilité du baigneur, feu aux endroits autorisés.

### Vérifications

- Tests רט״ג : 50 sur 50, dont un nouveau test pour ce lieu. Compteurs : 30 lieux, 43 documents associés, 39 fichiers de faits, 262 exercices, 102 documents prioritaires ; 3 sélections dans le Néguev nord ; 47 lieux dans le calque de la carte (inchangé) ; 197 documents reliés au jeu (198 avant le retrait du lien automatique).
- `npm test` : 249 réussis, 53 en échec. Les 53 demandent PostgreSQL, absent de la session (`connect ENOENT /var/tmp/.s.PGSQL.5433`) : **non exécutés ici**.
- `tests/rtg-browser.mjs` : relancé ; les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglets résumé (vu en capture), guide et entraînement (texte relu), et page du document. Pas de défilement horizontal, aucune erreur JavaScript (des chargements réseau externes échouent dans la session, et un fichier introuvable, non identifié, est signalé par la console). **Pas vérifié sur un vrai téléphone.**
- La pastille de date affichait « ב־31 » seul : la phrase du repère 3 a été tournée autrement (« בתאריך 31 באוקטובר 1917 », « של שנת 1917 ») pour que la pastille affiche l'année.
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS du site modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle, lue sur du texte extrait et non sur les pages mises en page : **à relire par Lionel sur la brochure**, surtout les nombres (31 octobre 1917, 561, 200 m, 15 m, neuf rangées de cinq médaillons). Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen. La page officielle n'a pas été lue aujourd'hui.

## 8 décembre 2026, 3e passage — בית אלפא

Passage automatique du 8 décembre 2026, vers 09 h 25 UTC. La PR #165 est ouverte : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **בית אלפא** (`5b4c68359f9f`, « דפדפת גן לאומי בית אלפא ») : une brochure de deux pages (couverture + une page de texte avec le plan de la synagogue) dont le parc est le sujet. Le texte est court, mais il donne l'histoire des fouilles, le bâtiment, la mosaïque et un plan légendé : assez pour cinq repères et trois stations.
- **Nouveau marqueur sur la carte.** Le jeu a un lieu « בית הכנסת העתיק בית אלפא » (`exam:valleys:beit_alpha`), mais la brochure n'y était pas reliée. Elle l'est maintenant, à la main : le calque רט״ג passe de 47 à 48 lieux.
- **Lien automatique retiré.** La brochure était reliée automatiquement au lieu « מעיין חרוד », parce que sa couverture le cite dans « אתרים נוספים בקרבת מקום ». Ce lien disparaît ; le marqueur de מעיין חרוד garde ses six autres documents.
- L'édition anglaise (`8d19bbb9a175`) n'est pas une source de la fiche (voir ci-dessous).

### Comment la source a été lue

- `static.parks.org.il` reste refusé par le proxy de la session. La brochure en hébreu n'est pas dans le Drive en fichier séparé (seulement dans `RTG_Partie_13_sur_14.zip`).
- Moyen utilisé : `rtg-text-out`, [exécution 48002875423](https://github.com/lebrati58/moreh-derech-next/actions/runs/48002875423) du 8 décembre 2026 (lancée au 2e passage) : PDF téléchargé depuis parks.org.il, 396 365 octets, 2 pages, SHA-256 identique à l'inventaire. Le texte brut et la lecture rangée par position ont été repris aujourd'hui dans les annotations de la tâche `emit`.
- **Limite de lecture :** les pages de la brochure en hébreu n'ont **pas été vues en image** (méthode `manual_read_of_extracted_official_pdf_text`). Ici le texte extrait est propre : phrases entières, dans l'ordre, sur une seule colonne.
- **Comparaison en image, édition anglaise.** L'édition anglaise de la brochure est dans le Drive en fichier séparé (`Bet Alpha brochure דפדפת בית אלפא באנגלית_8d19bb.pdf`, SHA-256 identique à l'inventaire). Sa page 2 a été rendue en image et regardée, **pour comparaison seulement** : même plan, même légende (1 à 6), mêmes années 1929 et 1962, même « fin du VIe siècle ». Elle n'a servi à écrire aucun fait.
- Un script a vérifié que chaque citation figure telle quelle dans le texte de sa page (espaces et retours à la ligne ramenés à un seul espace). Les noms de stations figurent dans la légende du plan ; dans le texte extrait leurs parenthèses sont inversées (« )אטריום( »), elles ont été remises à l'endroit pour la comparaison.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Vestiges d'une synagogue du VIe siècle, sur les terres du kibboutz חפצי־בה, au pied du Guilboa ; nom arabe ח׳רבת בית אילפא, **« כנראה »** d'après l'ancienne בית אלפא (nom aussi du kibboutz voisin) ; mosaïque parmi les plus belles et les plus complètes trouvées en Israël | 2 | « רצפת הפסיפס שבמקום היא אחת היפות והשלמות שנתגלו » |
| Fouille complète en 1929 par אליעזר ליפא סוקניק (Université hébraïque) ; sondages de 1962 : la synagogue se trouvait parmi d'autres bâtiments ; רט״ג a restauré le site en partie et couvert la mosaïque | 2 | « האתר נחפר במלואו, בשנת 1929, בידי אליעזר ליפא סוקניק » |
| Le bâtiment : salle rectangulaire, galerie, cour (atrium), vestibule, pièce annexe ; tourné vers Jérusalem ; salle centrale et deux bas-côtés séparés par deux rangées de colonnes ; abside dans le mur sud, où se trouvait **« כנראה »** l'arche ; dessous, petite fosse couverte de dalles (גניזה) avec des monnaies de bronze byzantines ; toit de tuiles | 2 | « אבן, ששימש גניזה של בית-הכנסת » |
| La mosaïque de la nef, en trois parties : en haut, près de l'arche, arche sainte entre lions, oiseaux et chandeliers ; au centre, le zodiaque, Hélios sur son char, quatre femmes pour les saisons ; en bas, la ligature d'Isaac avec des versets en hébreu | 2 | « בחלק התחתון של הפסיפס – תיאור עקדת יצחק » |
| Inscriptions : sol posé par les artisans מריאנוס et son fils חנינא, sous l'empereur Justin (la brochure : Justin Ier) ; **selon la brochure**, le zodiaque est une image païenne présente pour le décor seulement ; synagogue détruite **« כנראה »** par un séisme à la fin du VIe siècle | 2 | « קישוט בלבד, שכן בתקופה האמורה איבדה עבודת האלילים את » |
| Conseil : se servir de la maquette, des panneaux et du film avant de se placer devant la mosaïque | 2 | « הביקור: מודל, לוחות הסבר וסרט שזכה בתחרות של סרטי חינוך » |

Stations (légende du plan, page 2) : חצר (אטריום) (6) ; פרוזדור (נארתקס) (5) ; אפסיס (1). Les trois exercices s'appuient sur les repères 4, 3 et 5.

### Comparaison avec le cours (Drive)

Cinq documents ont été lus : `20260604 סיור 4 עמקים בית כנסת בית אלפא.docx` (notes du cours), `בית אלפא.docx` (transcription mise en forme de la visite), et trois exercices d'écriture d'élèves (`בית אלפא-24-8-26.docx`, `בית אלפא.pdf`, `4. בית הכנסת בבית אלפא.docx`). Ils concordent sur le VIe siècle, le kibboutz חפצי־בה, Sukenik, les trois parties de la mosaïque, l'abside au sud, Marianos et Hanina, l'empereur Justin, et l'explication du zodiaque comme décor. Leurs textes ne sont pas versionnés.

**Faits écartés parce que les documents se contredisent :**

- **Année de la découverte, et par qui.** Brochure : 1928, des membres de חפצי־בה. Transcription du cours et un exercice : 1929, en creusant un canal. Un autre exercice : un membre du kibboutz בית אלפא, en 1928. Édition anglaise : des membres des deux kibboutz. Rien n'est publié sur la découverte. **À trancher par Lionel.**
- **Le char d'Hélios.** Brochure et notes du cours : quatre chevaux. Transcription et deux exercices : « מרכבת שוורים ». La fiche dit seulement « נישא במרכבה ». **À trancher par Lionel** (sans doute une erreur de la transcription).
- **La galerie des femmes.** Brochure : les עזרות נשים étaient « כנראה » dans la galerie. Transcription du cours : aucune preuve d'une séparation dans les synagogues antiques. La fiche parle seulement d'une galerie (יציע) ; la station 3 du plan (« מדרגות לקומה השנייה (עזרות הנשים) ») n'est pas reprise. **À trancher par Lionel.**
- **Langue des noms du zodiaque.** Brochure : hébreu et araméen. Transcription : hébreu. Non publié.
- **Quelle inscription dit quoi.** Brochure en hébreu : une seule inscription nomme les artisans et l'empereur. Transcription et édition anglaise : deux inscriptions (grec pour les artisans, araméen pour l'empereur). La fiche dit « בכתובות הפסיפס », sans préciser.

Non repris non plus :

- **Les années 517–528** que la brochure donne pour Justin Ier (dans les deux éditions). Le cours ne donne pas d'années ; on donne d'habitude 518–527 pour ce règne. Non publié. **À trancher par Lionel.**
- Les siècles des monnaies de la גניזה, la partie est de la mosaïque (mal conservée), les sites voisins, les temps de trajet et le téléphone de la couverture.

### Carte et conditions pratiques

- Point de référence : 32.51899, 35.42697 — [Beth Alpha](https://en.wikipedia.org/wiki/Beth_Alpha) (32°31′08″N 35°25′37″E), lu le 8 décembre 2026 sur une **copie de la page datée du 30 novembre 2026**. La source ne dit pas à quel endroit du site correspond ce point : ce n'est ni l'entrée ni le parking. À noter : le modèle 3D du jeu (`public/sites3d/beitalpha/geo.json`) a un autre point, celui de l'article sur le kibboutz בית אלפא, à environ 450 m ; il n'a pas été touché.
- Région : העמקים, הגלבוע ובית שאן. La brochure situe le lieu « באדמות קיבוץ חפצי-בה שלרגלי הגלבוע » (p. 2). Le classement automatique « גליל וגולן » est corrigé dans `content/rtg/corrections.json`.
- [Page RTG](https://www.parks.org.il/reserve-park/%d7%92%d7%9f-%d7%9c%d7%90%d7%95%d7%9e%d7%99-%d7%91%d7%99%d7%aa-%d7%90%d7%9c%d7%a4%d7%90/) lue le 8 décembre 2026 (outil de lecture web, pas un navigateur) : l'inscription à l'avance garantit une place ; l'entrée ferme une heure avant la fermeture ; visites de groupes sur rendez-vous ; parking, hall d'accueil et esplanade ombragée accessibles. La fiche renvoie à la page officielle pour les horaires et les tarifs.

### Vérifications

- Tests רט״ג : 51 sur 51, dont un nouveau test pour ce lieu. Compteurs : 31 lieux, 44 documents associés, 40 fichiers de faits, 265 exercices, 102 documents prioritaires ; 2 sélections dans les vallées ; 48 lieux dans le calque de la carte ; 197 documents reliés au jeu (inchangé : un lien automatique remplacé par un lien manuel).
- `npm test` : 249 réussis, 53 en échec. Les 53 demandent PostgreSQL, absent de la session (`connect ENOENT /var/tmp/.s.PGSQL.5433`) : **non exécutés ici**.
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis, les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglet résumé (vu en capture) et onglet guide (texte relu) ; page du document ouverte. Pas de défilement horizontal, aucune erreur JavaScript (des chargements réseau externes échouent dans la session). L'onglet entraînement a été ouvert mais son texte n'a pas été relu à l'écran. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle, lue sur du texte extrait et non sur les pages mises en page de l'édition en hébreu : **à relire par Lionel sur la brochure**. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 8 décembre 2026, 4e passage — ארבל

Passage automatique du 8 décembre 2026, vers 12 h 10 UTC. La PR #165 est ouverte : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **ארבל** (`87008ee28bf6`, « דפדפת גן לאומי ושמורת טבע ארבל ») : une brochure de deux pages dont le parc est le sujet (géographie, histoire, faune et flore, synagogue, grottes, forteresse, points de vue, sentiers).
- **Pas de lieu du jeu.** Le jeu n'a aucun lieu pour ארבל. La fiche est dans la liste des lieux רט״ג (`rtg-sites.html#/s/arbel`) mais pas sur la carte du jeu ; le calque reste à 48 lieux. La brochure n'avait aucun lien automatique.
- L'édition anglaise (`9d6f7de93689`) n'a pas été lue et n'est pas une source de la fiche.

### Comment la source a été lue

- `static.parks.org.il` reste refusé par le proxy de la session. La brochure en hébreu n'est pas dans le Drive en fichier séparé (seulement dans `RTG_Partie_12_sur_14.zip`).
- Moyen utilisé : `rtg-text-out`, [exécution 48002875423](https://github.com/lebrati58/moreh-derech-next/actions/runs/48002875423) du 8 décembre 2026 (lancée au 2e passage) : PDF téléchargé depuis parks.org.il, 805 796 octets, 2 pages, SHA-256 identique à l'inventaire. Le texte a été repris aujourd'hui dans les annotations de la tâche `emit`.
- **Limite de lecture :** les pages n'ont **pas été vues en image** (méthode `manual_read_of_extracted_official_pdf_text`). Deux lectures ont servi : les lignes rangées par position sur toute la page (colonnes séparées par « ‖ ») et les mêmes lignes par bloc de texte. Les phrases sont entières et dans l'ordre. Un seul passage sort mélangé (l'encart des règles de la page 1, superposé à un autre texte) : rien n'en est tiré pour les repères.
- Un script a vérifié que chaque citation et chaque nom de station figurent tels quels dans le texte de leur page (espaces ramenés à un seul), et que les nombres publiés (181 m, environ 390 m, 38 av. J.-C., 66–67, 1905, environ 350 grottes, XVIIe siècle, 30 minutes) figurent dans le bloc de texte attendu. Le « 181 מ׳ » figure aussi sur la carte de la page 2.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| רמת ארבל : plateau de basalte qui monte doucement du sud-ouest au nord-est ; ses bords nord et est forment une falaise de calcaire et de dolomie au-dessus de בקעת גינוסר et du lac ; sommet הר ארבל, 181 m, environ 390 m au-dessus du lac ; **selon la brochure**, la falaise est l'œuvre du rift syro-africain et de failles secondaires ; הר ניתאי, dans la réserve, accès interdit | 1 | « המצוק הוא יצירתו של השבר הסורי-אפריקני הגדול ושברי » |
| **Une tradition** de l'époque hasmonéenne place à ארבל le sage ניתאי הארבלי (maxime de מסכת אבות) ; ארבל prise par בכחידס sur la route de Jérusalem (מקבים א׳) ; après la destruction du Temple, une famille de prêtres de משמר ישוע ; toiles de lin solides, à l'inverse de celles, fines, de בית שאן | 1 | « ניתאי הארבלי, ששמו מונצח בהר ניתאי » |
| **Selon la brochure**, Flavius Josèphe est le seul historien à raconter le combat d'Hérode contre les zélotes de Galilée retranchés à ארבל (38 av. J.-C.) : grottes dans des pentes abruptes, sentiers étroits, soldats descendus dans des caisses attachées à des cordes ; aucun ne se rend ; Josèphe, commandant de la Galilée, fortifie les grottes en 66–67 | 1 | « רק לאחר ששלשל את מיטב לוחמיו אל פי המערות בארגזים הקשורים » |
| Synagogue : au centre de l'agglomération antique ; pierres de taille en calcaire, très visible parmi les maisons de basalte ; deux étages, chapiteaux corinthiens dans la salle, ioniques dans la galerie ; styles variés, ce qui **appuie l'hypothèse** de plusieurs phases de construction ; première fouille en 1905 (קוהל et ווצינגר) | 1 | « בית הכנסת נבנה בעיקרו אבני גזית עשויות גיר ועל כן בלט מאוד על » |
| Environ 350 grottes naturelles (karstiques), certaines taillées pour l'habitat ; « מבצר המערות » bâti au XVIIe siècle, **« כנראה »** par עלי בק, fils de l'émir druze פחר א-דין (famille מען) ; murs en assises de basalte noir et de calcaire blanc ; poste militaire qui commande בקעת ארבל ; vestiges romains dans les grottes (monnaies, installations d'eau, bains rituels) | 2 | « מציינים את מקום המבצר שבנה כאן כנראה עלי בק » |
| Conseil : commencer au מצפור החרוב (aller-retour d'environ 30 minutes, en partie accessible) et y présenter le paysage : lac, Golan, Hermon, est de la Haute et de la Basse-Galilée | 2 | « מצפור החרוב – מצפור בראש מצוק הארבל, הצופה אל הכנרת, הגולן, » |

Stations (titres de la brochure) : מצפור החרוב (p. 2) ; מבצר המערות (p. 2) ; בית הכנסת העתיק (p. 1). Les trois exercices s'appuient sur les repères 1, 4 et 3.

### Comparaison avec le cours (Drive)

- Recherche dans le Drive (« ארבל », « הארבל », « ניתאי », « בכחידס », « קלעת ») : **aucun document du cours sur ce parc**.
- Trois documents qui mentionnent le lieu ont été lus pour comparaison : `אזורי_הארץ_מאוחד_RTL_ללא_כפילויות.docx` (en entier), « גאולוגיה וגאומורפולוגיה של ארץ ישראל » et « התקופה הרומית התיכונה והמאוחרת1 120926 » (passages sur ארבל seulement). Ils concordent : רמת ארבל est un plateau de basalte de la Basse-Galilée orientale. Le cours ajoute que ce basalte vient du volcan קרני חיטין (la brochure n'en parle pas : non publié) et range la synagogue de ארבל dans une ancienne classification des synagogues, aujourd'hui abandonnée selon le cours (non publié). Leurs textes ne sont pas versionnés.
- **Aucun fait écarté pour contradiction avec le cours.**

Non repris, par prudence :

- **Les références de la brochure** : « מקבים א, ט 2 » et « קדמוניות יב 421 ». Non recoupées ; le passage de Josèphe sur Hérode et les grottes est d'habitude cité au livre 14 des Antiquités. La fiche dit seulement « לפי ספר מקבים א׳ » et « לפי תיאורו ». **À trancher par Lionel** si une référence doit être donnée.
- **« הקיסר אנטוניוס »** : la brochure donne ce titre à Antoine. Non publié.
- **La forme de la maxime de ניתאי** : la brochure écrit « התרחק משכן רע ואל תחבר לרשע » ; la fiche ne la cite pas mot à mot.
- **Deux fourchettes pour la révolte** : 66–67 (fortification des grottes) et 66–70 (la Grande Révolte). Elles ne se contredisent pas ; seule la première est publiée.
- Le nom arabe de la forteresse (la brochure écrit « קלעת אבו-מען » ; non recoupé) et le récit d'Evliya Çelebi ; le vieillard et ses sept fils ; la tradition de la guerre de la fin des temps ; l'identification de l'ancienne ארבל avec חורבת ורדים ; les dimensions de la synagogue, la date de sa porte, les hypothèses sur le mur sud et la niche (mihrab) ; 1852, 1211, 1987–1989, 2012 ; l'altitude de הר ניתאי, la longueur du נחל, la surface de la réserve ; faune et flore ; les autres points de vue et les deux mémoriaux ; le détail des sentiers de la falaise.

### Carte et conditions pratiques

- Point de référence : 32.82455, 35.49994 — [Mount Arbel](https://en.wikipedia.org/wiki/Mount_Arbel) (32°49′28″N 35°30′00″E), lu le 8 décembre 2026 sur une **copie de la page datée du 4 septembre 2026**. L'article décrit une montagne de Basse-Galilée près de Tibériade, avec une forteresse de grottes et les ruines d'une synagogue antique, comme la brochure. La source ne dit pas à quel endroit de la montagne correspond ce point : ce n'est ni l'entrée ni le parking.
- Région : הגליל התחתון, classement **provisoire** (`regionStatus: provisional`) : la brochure parle de failles « לרוחב הגליל התחתון » et renvoie à la carte « הגליל התחתון, העמקים והגלבוע » ; le cours range רמת ארבל en Basse-Galilée orientale. Le classement automatique du document (« גליל וגולן ») n'est ni confirmé ni corrigé.
- [Page RTG](https://www.parks.org.il/reserve-park/arbel/) lue le 8 décembre 2026 (outil de lecture web, pas un navigateur ; il n'a répondu qu'au second essai) : l'inscription à l'avance garantit une place ; l'entrée ferme une heure avant la fermeture, et trois heures avant pour les sentiers qui descendent la falaise ; la boucle difficile est à sens unique (descente par le noir, montée par le rouge) ; **l'entrée de la synagogue est interdite, à cause d'une fouille archéologique** ; chiens sur les sentiers des points de vue seulement, en laisse et muselés ; chemin en béton jusqu'à la synagogue et au מצפור הר ניתאי. La fiche reprend aussi trois règles de la brochure (sentiers balisés, bord de la falaise, sentiers difficiles interdits par temps de pluie) et renvoie à la page officielle pour les horaires, les tarifs et l'état des sentiers.

### Vérifications

- Tests רט״ג : 52 sur 52, dont un nouveau test pour ce lieu. Compteurs : 32 lieux, 45 documents associés, 41 fichiers de faits, 268 exercices, 102 documents prioritaires ; 3 sélections en Basse-Galilée ; 48 lieux dans le calque de la carte (inchangé) ; 197 documents reliés au jeu (inchangé).
- `npm test` : 249 réussis, 53 en échec. Les 53 demandent PostgreSQL, absent de la session (`connect ENOENT /var/tmp/.s.PGSQL.5433`) : **non exécutés ici**.
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis, les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglet résumé (haut de page vu en capture, texte entier relu) ; page du document ouverte et relue (repères, stations, exercices). Pas de défilement horizontal, aucune erreur JavaScript (des chargements réseau externes échouent dans la session, et un fichier introuvable, non identifié, est signalé par la console). **Les onglets guide et entraînement n'ont pas été ouverts à l'écran.** **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle, lue sur du texte extrait et non sur les pages mises en page : **à relire par Lionel sur la brochure**, surtout les nombres (181 m, 390 m, 38 av. J.-C., 350 grottes, XVIIe siècle, 1905). Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen. Aucun document du cours ne porte sur ce parc.

## 8 décembre 2026, 5e passage — חורשת טל

Passage automatique du 8 décembre 2026, vers 17 h UTC. La PR #165 est ouverte : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **חורשת טל**, qui a deux documents :
  - `63795299d22b` (« churshat-tal.pdf », 2 pages, daté « 8.22 ») : la brochure du parc (eau, chênes, tradition du nom arabe, flore, faune, camping, règles). **C'est la source de la fiche.**
  - `0765cccde748` (« horshat-tal-heb.pdf », 1 page) : le plan du camping. Vu en image (copie Drive, SHA-256 de l'inventaire) : une légende et des numéros de bungalows, aucune phrase. **Écarté**, ce n'est pas une source.
- **Pas de lieu du jeu.** Le jeu n'a aucun lieu pour חורשת טל. La fiche est dans la liste des lieux רט״ג (`rtg-sites.html#/s/horshat-tal`) mais pas sur la carte du jeu ; le calque reste à 48 lieux. La brochure n'avait aucun lien automatique.
- Le titre du document dans la bibliothèque était abîmé par l'import (« … — ובגנים הלאומיים הוא שהעניק… ») : corrigé en « דפדפת גן לאומי חורשת טל » dans `content/rtg/corrections.json`.

### Comment la source a été lue

- `static.parks.org.il` reste refusé par le proxy de la session. La brochure n'est pas dans le Drive en fichier séparé (seulement dans `RTG_Partie_13_sur_14.zip`).
- Moyen utilisé : `rtg-text-out`, [exécution 48117847871](https://github.com/lebrati58/moreh-derech-next/actions/runs/48117847871) du 8 décembre 2026 : PDF téléchargé depuis parks.org.il, 547 712 octets, 2 pages, SHA-256 identique à l'inventaire. Texte repris dans les annotations de la tâche `emit` (147660352536).
- **Limite de lecture :** les pages n'ont **pas été vues en image** (méthode `manual_read_of_extracted_official_pdf_text`). L'artefact `rtg-pdf` de l'exécution existe, mais son téléchargement est refusé par le proxy. Trois lectures du même texte ont servi : texte brut, lignes rangées par position, blocs de texte. Le texte est propre ; seules trois lignes sortent mélangées dans la lecture « lignes » (colonnes voisines superposées), elles sont lisibles dans les blocs.
- **Seconde lecture automatique du même PDF** : l'outil de lecture web a pu ouvrir le PDF officiel (pas la page du parc). Il redonne les mêmes nombres pour « הגן הלאומי » et « חורשת אלונים » (200 dounams, 3 dounams, années 1970, 240 chênes, 15 m, plus de 6 m). C'est une lecture de machine, pas une vue des pages.
- Un script a vérifié que chaque citation et chaque nom de station figurent tels quels dans les blocs de texte de leur page, ainsi que les nombres publiés.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Au pied du Hermon, au nord de la vallée de la Houla, sur la route 99 (קריית שמונה – חרמון), un peu à l'est de הגושרים ; eaux fraîches venues du נחל דן ; **selon la brochure**, « don du Hermon » (pluie et neige qui s'infiltrent et ressortent en sources) ; nom tiré de תהילים קל״ג, 3 ; pelouses de 200 dounams, bassins et canaux sur trois dounams | 1 | « מתנת החרמון: הגשם ומי השלגים מחלחלים לבטן ההר הענק » |
| נחל טל : bras court du נחל דן, naît à l'ouest de דפנה, traverse le parc, rejoint le Dan ; **« ייתכן »** un canal artificiel byzantin (Ve siècle) pour irriguer ; sources qui coulaient jusqu'aux années 1970 et ne coulent plus ; travertin (נטף נחלים), formé du calcaire dissous, quelques centimètres par an | 1 | « ייתכן שנחל טל אינו אלא תעלה » |
| 240 chênes du Thabor ; certains hauts de 15 m, tronc de plus de six mètres de tour ; une grande forêt couvrait une partie de la Houla ; le bosquet a survécu parce que ses arbres étaient tenus pour sacrés ; tombe du cheikh עלי et cimetière local ; מורית גדולה | 1 | « העצים נכרתו ואינם, אך החורשה השתמרה משום שעציה נחשבו » |
| **Tradition locale** : le nom arabe veut dire « חורשת העשרה » ; dix compagnons de Mahomet, leurs bâtons plantés en terre devenus des arbres. Présentée comme une légende (« לפי המסורת המקומית », « כמסורת, לא כעובדה ») | 1 | « המסורת המקומית גורסת כי אותם עשרה שעל שמם » |
| Faune : petit troupeau de daims de Perse (יחמור פרסי) en enclos, réserve pour ceux relâchés depuis חי־בר כרמל ; קטיפנית האלון, fourmi rare qui ne vit en Israël qu'ici et près de בניאס ; une loutre vue autrefois | 2 | « נמלה המתקיים בישראל רק בחורשת טל ובאזור הבניאס » |
| Conseil : en hiver et au printemps, parler de « שמורת הסחלבים », à l'est des chênes : terrain autrefois inondé, travertin, anciens bassins à poissons de דפנה abandonnés dans les années 1970, 13 plantes de la famille des orchidées sur environ 100 dounams (la moitié des espèces de la famille en Israël) | 1 | « הסחלבים. בקטע הקטן הזה, המשתרע על כ-100 דונם, נמצאו » |

Stations (titres de la brochure) : חורשת אלונים (p. 1) ; תעלות הזרימה (p. 2) ; יחמור פרסי (p. 2). Les trois exercices s'appuient sur les repères 1, 3 et 2.

### Comparaison avec le cours (Drive)

- Recherche dans le Drive (« חורשת טל », « נחל טל », « אל-עשרה », « קטיפנית », « טרוורטין », « יחמור » + « החולה ») : **aucun document du cours sur ce parc**. Le résumé du סיור sur la Houla (« חצר תל חי ») a été lu : il ne parle pas de חורשת טל.
- **Aucun fait écarté pour contradiction avec le cours.**

Écarté parce que **deux textes officiels ne s'accordent pas — à trancher par Lionel** :

- **L'âge des chênes.** La brochure : des arbres au gros tronc, coupés pour élargir une route, avaient moins de 200 ans (prof. נילי ליפשיץ, 1997). La page « מסלול » de רט״ג ([parks.org.il/trip/tal](https://www.parks.org.il/trip/tal/), copie du 5 décembre 2026, lue par l'outil de lecture web) : un arbre tombé avait environ 350 ans, et d'autres ont peut-être 400 ans ou plus. **Rien n'est publié sur l'âge.** Cette page dit aussi que son itinéraire n'est plus à jour : elle n'est pas une source de la fiche.

Non repris, par prudence :

- **La surface du parc** : 700 dounams dans la brochure et sur la page « מסלול » ; Wikipédia en anglais parle de 765 dounams déclarés en 1968. Non publié.
- **L'écriture du nom arabe** : « שג׳רת אל־עשרה » dans la brochure, « סג׳רת אל־עשרה » sur la page « מסלול ». La fiche donne seulement le sens, « חורשת העשרה ».
- Les listes d'orchidées et de plantes, les oiseaux, les mesures de la loutre et de la fourmi, les arbres plantés par רט״ג, le camping (places, bungalows, heures d'arrivée), les heures d'ouverture de la brochure (encart de 2022), les téléphones, les temps de trajet vers les sites voisins.

### Carte et conditions pratiques

- Point de référence : 33.22048, 35.62935 — [Hurshat Tal](https://en.wikipedia.org/wiki/Hurshat_Tal) (33°13′13.74″N 35°37′45.65″E), lu le 8 décembre 2026 sur une **copie de la page datée du 4 septembre 2026**. L'article situe le parc sur la route 99, à l'est de קריית שמונה, au nord de la vallée de la Houla, comme la brochure. La source ne dit pas à quel endroit du parc correspond ce point : ce n'est ni l'entrée ni le parking.
- Région : הגליל העליון והחולה, **vérifiée dans la brochure** (`regionStatus: source_checked`) : « בצפון עמק החולה » (page 1). Le classement automatique (« גליל וגולן ») est remplacé par cette région dans la bibliothèque.
- **La page RTG du parc n'a pas été lue** : l'outil de lecture web a demandé deux fois une autorisation que personne ne peut donner pendant un passage automatique. La fiche le dit, ne donne ni horaire ni tarif, et renvoie à la page officielle. Elle reprend seulement des règles de la brochure : bassins naturels profonds, savoir nager, enfants accompagnés, baignade interdite sans maître-nageur, saut interdit, risque de glissade, ni animaux ni bouteilles en verre, feu au barbecue seulement, chemins aménagés.

### Vérifications

- Tests רט״ג : 53 sur 53, dont un nouveau test pour ce lieu. Compteurs : 33 lieux, 46 documents associés, 42 fichiers de faits, 271 exercices, 102 documents prioritaires ; 3 sélections en Haute-Galilée et Houla ; 48 lieux dans le calque de la carte (inchangé) ; 197 documents reliés au jeu (inchangé).
- `npm test` : 249 réussis, 53 en échec. Les 53 demandent PostgreSQL, absent de la session : **non exécutés ici**.
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis, les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglets résumé (haut de page vu en capture, texte entier relu), guide et entraînement (texte relu), et page du document. Pas de défilement horizontal, aucune erreur JavaScript (des chargements réseau externes échouent dans la session). **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle, lue sur du texte extrait et non sur les pages mises en page : **à relire par Lionel sur la brochure**, surtout les nombres (240 chênes, 15 m, six mètres, 200 et 3 dounams, Ve siècle, années 1970, 100 dounams, 13 orchidées). Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen. Aucun document du cours ne porte sur ce parc.

## 8 décembre 2026, 6e passage — תל אפק (אנטיפטריס), dans גן לאומי ירקון

Passage automatique du 8 décembre 2026, vers 20 h UTC. La PR #165 est ouverte : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était la brochure **« דפדפת גן לאומי ירקון »** (`4168d3fc3933`, 2 pages).
- **Est-ce le même lieu que la fiche « מקורות הירקון » ? Non.** La brochure dit que le parc a deux ensembles : תל אפק et מקורות הירקון. La fiche existante (`yarkon-sources`) vient du guide officiel (`40132a61a194`) et ne traite que la nature de מקורות הירקון (נופר, לבנון הירקון) ; elle dit elle-même que son point n'est pas תל אפק. La brochure, elle, consacre sa plus grande partie à תל אפק (מעבר אפק, le tell, la forteresse, l'usine d'eau du Mandat, le lac).
- Décision : **une nouvelle fiche, « גן לאומי ירקון – תל אפק (אנטיפטריס) »**, sur l'ensemble de תל אפק seulement. La fiche de מקורות הירקון n'est pas touchée. **À confirmer par Lionel** ; s'il préfère une seule fiche pour tout le parc, il faut le dire.
- **Pas de lieu du jeu.** La carte du jeu n'a pas de lieu pour תל אפק (le calque תנ״ך a un point « אפק », c'est un autre calque). La fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu ; le calque reste à 48 lieux. La brochure n'avait aucun lien automatique.

### Comment la source a été lue

- `static.parks.org.il` reste refusé par le proxy de la session. La brochure n'est pas dans le Drive en fichier séparé (seulement dans `RTG_Partie_10_sur_14.zip`).
- Moyen utilisé : `rtg-text-out`, [exécution 48117847871](https://github.com/lebrati58/moreh-derech-next/actions/runs/48117847871) du 8 décembre 2026 : PDF téléchargé depuis parks.org.il, 2 444 782 octets, 2 pages, SHA-256 identique à l'inventaire. Texte repris dans les annotations de la tâche `emit` (147660352618).
- **Limite de lecture, plus forte que d'habitude :** les pages n'ont **pas été vues en image**, et la brochure est composée dans une **ancienne police** : le texte extrait ne contient pas de lettres hébraïques normales. Il a été converti par une table fixe (un signe = une lettre, toujours la même ; la lettre נ sort sous un code à part). Deux lectures du même texte ont servi : le texte brut (lignes écrites à l'envers, nombres à l'endroit) et le texte rangé par position des caractères (mots à l'endroit, nombres à l'envers). Le résultat se lit comme de l'hébreu normal, sans mot abîmé dans les passages retenus.
- Un script a vérifié que chaque citation et chaque nom de station figurent tels quels dans le texte de leur page, et que chaque nombre publié (2 km, יהושע י״ב 18, שמואל א׳ ד׳ 1, 363, 1572 et 1574) se retrouve dans les deux lectures.
- L'outil de lecture web n'a pas pu ouvrir le PDF officiel (autorisation demandée, personne pour la donner) : **pas de seconde lecture automatique** cette fois.
- La brochure porte la marque « 01.08 » : c'est une édition ancienne. Ses heures, ses prix et ses téléphones ne sont pas repris.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| מעבר אפק : passage étroit, large d'environ 2 km, entre les pentes de la Samarie (est) et les sources de ראש העין (ouest) ; « דרך הים » y passait (Égypte – Syrie et Mésopotamie) ; le Yarkon et ses marais faisaient obstacle aux caravanes et aux armées ; des localités sont nées à côté, vestiges à תל אפק et à מגדל צדק | 2 | « ומסופוטמיה בצפון, עברה במעבר אפק » |
| Palais dans la partie haute du tell ; il en reste la maison du gouverneur égyptien, en partie reconstituée, témoin du pouvoir égyptien ; trouvailles écrites : tablettes d'argile en sumérien, akkadien et cananéen ; une lettre entière d'Ougarit, écrite en akkadien, langue internationale de l'époque | 2 | « מבין התעודות גם מכתב שלם מאוגרית, שכתוב באכדית » |
| **Selon la Bible** : אפק dans la liste des villes cananéennes conquises (יהושע י״ב, 18) et base des Philistins avant la bataille contre Israël (שמואל א׳ ד׳, 1, verset cité par la brochure) ; d'après les vestiges, une localité philistine puis une localité israélite | 2 | « ויחנו על האבן העזר ופלשתים חנו באפק » |
| Époque hellénistique : ville nommée פגאי (« sources » en grec) ; Hérode agrandit la ville et l'appelle אנטיפטריס, du nom de son père ; de la ville romaine on voit le cardo avec ses boutiques et l'odéon ; un fort séisme en 363 détruit la ville | 2 | « וקרא לה אנטיפטריס, על שם אביו » |
| La forteresse du sommet est ottomane (1572–1574) ; elle gardait מעבר אפק sur le tronçon de « דרך הים » entre le Carmel et Gaza ; on l'appelle **par erreur** « מבצר אנטיפטריס », du nom de la ville romaine | 2 | « תפקידו היה לשמור על מעבר אפק » |
| Conseil : du haut du tell, montrer מגדל צדק, visible d'ici ; à l'époque croisée le lieu est un domaine des chevaliers d'Ibelin, dont la forteresse était à מירבל, aujourd'hui מגדל צדק ; les deux sites montrent des localités nées de l'importance de la route et du passage | 2 | « והוא נצפה מתל אפק » |

Stations (noms de la brochure) : המבנים של מפעל המים המנדטורי (2) et תל אפק (3), titres de la page 2 ; המבצר והקארדו (3), dans la liste des parcours de la page 1. Les trois exercices s'appuient sur les repères 1, 2, puis 5 et 4.

### Comparaison avec le cours (Drive)

- Un document du cours porte sur ce lieu : `20260909 שיעור 23 כתיבת נקודה רחבה.docx` (exemple de « נקודה רחבה » donné à l'entrée de la forteresse). Il concorde avec la fiche sur « דרך הים » et le Yarkon comme obstacle, la bataille de אבן העזר, la ville d'Hérode nommée d'après son père, le cardo, et le nom « מבצר אנטיפטריס » donné par erreur à la forteresse ottomane. Son texte n'est pas versionné.
- Recherche dans le Drive : « אנטיפטריס », titres contenant « אפק » ou « ירקון ». Les autres résultats (leçon sur le לו״ז, leçon sur חנוכה, la révolte) ne font que citer le lieu.

**Faits écartés parce que les documents se contredisent — à trancher par Lionel :**

- **Le nom turc de la forteresse.** Brochure : « בינאר באשי », « ראש המעיינות ». Cours : « מינאר באשי », « ראש המעיין ». Ni le nom ni son sens ne sont publiés. La troisième station porte le nom « המבצר והקארדו », pris dans la liste des parcours, et non le titre « מבצר אנטיפטריס - בינאר באשי ».
- **L'époque du palais égyptien.** Brochure : époque cananéenne récente (bronze récent). Cours : bronze moyen. La fiche parle de la maison du gouverneur égyptien sans donner d'époque. Le cours dit aussi que les trouvailles ont disparu ; la brochure n'en dit rien : non publié.
- **L'époque du cardo.** Brochure : vestiges de la ville romaine tardive. Cours : cardo de la ville d'Hérode. La fiche dit seulement « העיר הרומית ».

Non repris non plus : les dates des couches du tell (chalcolithique, bronze ancien, bronze moyen) ; les textes d'exécration et les annales de Thoutmosis III et d'Amenhotep II ; l'année de l'agrandissement par Hérode (9 av. J.-C.) ; la révolte et Vespasien (68) ; les époques byzantine, omeyyade et croisée (sauf Ibelin et מירבל dans le conseil) ; l'usine d'eau du Mandat et ses dates (la brochure dit que l'usine s'arrête en 1939 : non vérifié, non publié) ; la guerre d'Indépendance ; la surface du parc, la longueur et le débit du Yarkon ; la faune et la flore ; toute la partie מקורות הירקון ; les heures, les prix, les téléphones. La rencontre d'Alexandre et de שמעון הכוהן vient du cours seul : non publiée.

### Carte et conditions pratiques

- Point de référence : 32.105, 34.93042 — [תל אפק (אנטיפטריס)](https://he.wikipedia.org/wiki/%D7%AA%D7%9C_%D7%90%D7%A4%D7%A7_(%D7%90%D7%A0%D7%98%D7%99%D7%A4%D7%98%D7%A8%D7%99%D7%A1)) (Wikidata Q682612). **Ce point n'a pas été relu aujourd'hui** : l'outil de lecture web n'a ouvert aucune page pendant ce passage. La valeur est celle que le dépôt a déjà récupérée le 25 novembre 2026 pour le calque תנ״ך (`public/tanakh/places.json`, lieu « אפק ») ; la fiche porte cette date et le dit (même méthode que pour תל חברון). Ce n'est ni l'entrée ni le parking. Le point de la fiche מקורות הירקון (le moulin אל־מיר) est différent.
- Région : מרכז הארץ, classement **provisoire** (`regionStatus: provisional`) : la brochure ne nomme pas la région ; c'est la région de l'autre ensemble du même parc. Le classement automatique du document (« מישור החוף ») n'est ni confirmé ni corrigé.
- **La page RTG du parc n'a pas été lue** (même raison). La fiche le dit, ne donne ni horaire ni tarif, et renvoie à la page officielle. Elle reprend seulement des règles de la brochure : marcher sur les sentiers balisés, berges raides et risque de noyade, ne pas entrer dans l'eau ni en boire, ne pas grimper sur les vestiges.

### Vérifications

- Tests רט״ג : 54 sur 54, dont un nouveau test pour ce lieu. Compteurs : 34 lieux, 47 documents associés, 43 fichiers de faits, 274 exercices, 102 documents prioritaires ; 3 sélections dans « מרכז הארץ » ; 48 lieux dans le calque de la carte (inchangé) ; 197 documents reliés au jeu (inchangé).
- `npm test` : 249 réussis, 53 en échec. Les 53 demandent PostgreSQL, absent de la session : **non exécutés ici**.
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis, les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglet résumé (haut de page vu en capture, texte entier relu), onglet guide (texte relu), page d'accueil de l'entraînement et page du document. Pas de défilement horizontal, aucune erreur JavaScript (des chargements réseau externes échouent dans la session, et un fichier introuvable est signalé par la console). Les questions de l'entraînement n'ont pas été jouées à l'écran. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle, lue sur du texte extrait **et converti depuis une ancienne police**, sans voir les pages : **à relire par Lionel sur la brochure**, surtout les nombres (2 km, 363, 1572–1574) et les deux références bibliques. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 9 décembre 2026, 1er passage — כורזים

Passage automatique du 9 décembre 2026. La PR #165 a été fusionnée le 8 décembre : la branche `claude/rtg-quotidien` est recréée depuis `main` et une nouvelle PR est ouverte (#179).

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **כורזים**, brochure en hébreu `f5e93e7c2977` (« כורזים-עברית.pdf », 2 pages) : géographie de רמת כורזים, nature, histoire du village, puis sept stations numérotées avec le plan du site. **C'est la source de la fiche.**
- L'édition anglaise (`8737051b869b`) n'a pas été lue et n'est pas une source. Le cahier « פקח צעיר » pour enfants (`2755317780a0`) non plus.
- **Pas de lieu du jeu.** Le jeu n'a aucun lieu pour כורזים. La fiche est dans la liste des lieux רט״ג (`rtg-sites.html#/s/korazim`) mais pas sur la carte du jeu ; le calque reste à 48 lieux.
- La brochure avait deux liens automatiques, vers ראש פינה et vers עין קשתות : de simples mentions (« אזור ראש פינה » dans la description du נחל כורזים ; le mot « קשתות » dans la station « בתי קשתות »). **Retirés** dans `content/rtg/corrections.json`. Les deux lieux gardent leurs autres documents ; 196 documents reliés au jeu au lieu de 197.

### Comment la source a été lue

- `static.parks.org.il` reste refusé par le proxy de la session. La brochure n'est pas dans le Drive en fichier séparé (seulement dans `RTG_Partie_13_sur_14.zip`).
- Moyen utilisé : `rtg-text-out`, [exécution 48117847871](https://github.com/lebrati58/moreh-derech-next/actions/runs/48117847871) du 8 décembre 2026 (texte déjà sorti au passage précédent) : PDF téléchargé depuis parks.org.il, 595 045 octets, 2 pages, SHA-256 identique à l'inventaire. Texte repris dans les annotations de la tâche `emit` (147660352530).
- **Limite de lecture :** les pages n'ont **pas été vues en image** (méthode `manual_read_of_extracted_official_pdf_text`). Trois lectures du même texte : texte brut, lignes rangées par position, blocs de texte. Le texte est propre (police normale).
- Un script a vérifié que chaque citation et chaque nom de station figurent tels quels dans les blocs de texte de leur page. Les nombres publiés ont été contrôlés dans les blocs **et** dans le texte brut (300 m, 100 dounams, IIe, Ve, VIIIe et XIe siècles, Matthieu 11, 20–21, Luc 10, 13, 17×24 m, IVe siècle).

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Au sud de רמת כורזים, entre le Kinneret et la vallée de la Houla ; plateau de basalte au carrefour du Golan, de la Haute-Galilée et du Kinneret ; **selon la brochure**, la coulée a barré le Jourdain, d'où le lac et les marais de la Houla ; « הירדן ההררי » ; עין כורזים à environ 300 m au nord-est de l'entrée, aujourd'hui source saisonnière faible | 1 | « בהתפרצותם גלשו שפכי הבזלת לערוץ הירדן ויצרו סכר טבעי שחסם את » |
| **Selon le Nouveau Testament** (présenté comme tel) : première mention du nom, dans la liste des villes réprimandées par Jésus (Matthieu 11, 20–21 ; Luc 10, 13) ; début de sa prédication à כורזים, בית צידה et כפר נחום | 1 | « כורזים נזכרת בשמה בפעם הראשונה בברית החדשה, ברשימת » |
| Essor au IIe siècle après l'échec de la révolte de Bar Kokhba (réfugiés de Judée vers la Galilée) ; plus de 100 dounams à l'époque de la Mishna et du Talmud, quartiers, bâtiments publics, synagogue ; Ve siècle : quelques milliers d'habitants (estimation), blé, vigne, olivier ; abandon partiel au VIIIe siècle, occupation suivie jusqu'au XIe dans une partie des bâtiments | 1 | « לאחר כישלון מרד בר כוכבא והגירת פליטים מיהודה » |
| « חלונות כורזים » : mur intérieur percé d'ouvertures carrées, qui porte les dalles de basalte du toit et relie les deux ailes de la salle ; vu pour la première fois ici ; « בנייה חורנית » (du Hauran et du sud du Golan) ; réponse au manque de bois de charpente | 2 | « תופעה זו התגלתה בפעם הראשונה בכורזים » |
| Synagogue : 17 × 24 m, sol de dalles de basalte, bancs sur trois murs, colonnes en forme de ח, façade à trois portes, fronton exposé devant, sculpture dans le basalte ; copie de « קתדרא דמשה » avec inscription de dédicace en araméen ; originaux au musée d'Israël | 2 | « גודל המבנה 17X24 מ’ ורצפתו עשויה לוחות מהוקצעים של בזלת » |
| Conseil : dans la synagogue, expliquer la direction de la prière (**selon la recherche citée par la brochure**, à partir du IVe siècle, l'arche sur une estrade fixe dans le mur de façade tourné vers Jérusalem ; on entrait par le sud et on se retournait) ; lieu de prière, d'assemblée et tribunal, salle d'étude attenante | 2 | « שהנכנסים לבית הכנסת מהחזית הדרומית פנו לאחור והתפללו » |

Stations (légende du plan et titres de la page 2) : 1 חלונות כורזים, 4 הגת, 5 בית הכנסת. Les trois exercices s'appuient sur les repères 1, 4, puis 5 et le conseil.

### Comparaison avec le cours (Drive)

- **Aucun document du cours ne porte sur le site de כורזים.** Recherche dans le Drive : « כורזים », « כורזין », « רמת כורזים », « קתדרא דמשה », « חלונות כורזים », « חורנית », « כראזה ». Une trentaine de documents qui citent le lieu ont été lus (un agent de lecture en a rapporté les passages mot pour mot) : fiches du סיור « נצרות סובב כנרת » (כפר נחום, טבחה, מגדלא, הר האושר), « בדרך.docx », résumés de géologie, leçon sur l'époque romaine, « שמורת החולה », « מצפה אופיר », questions d'entraînement. « BeAGuide_Questions.docx » n'a été lu qu'en partie (contenu tronqué par l'outil).
- Ils concordent avec la fiche sur : כורזים, כפר נחום et בית צידה comme lieux de la prédication ; la synagogue ancienne et « קתדרא (כיסא) דמשה » ; le basalte de רמת כורזים qui barre le Jourdain et crée la Houla ; « חלונות כורזין » comme mode de construction (cité à כפר נחום).

**Fait écarté parce que les documents se contredisent — à trancher par Lionel :**

- **L'âge du basalte de רמת כורזים.** Brochure : il y a environ 700 000 ans. Cours : quatre âges différents selon le document — environ 700 000 ans (« אזורי הארץ »), environ 1,2 million d'années (« שמורת החולה »), environ 3 millions (« מצפה אופיר », copie), 5,5 à 3,7 millions (סיור 17, מצפה אופיר). **Aucun âge n'est publié.** La fiche garde seulement le mécanisme (la coulée barre le Jourdain), sur lequel tous s'accordent.

Non repris, par prudence :

- **La fondation du village** : la brochure écrit « בתחילת המאה ה-1 או ה-2 לפנה״ס », formule peu nette ; « בדרך.docx » parle d'un « כפר יהודי מהתקופה הביזנטית ». Non publié.
- **Une date pour la synagogue** : la brochure n'en donne pas ; le cours dit que la datation des synagogues de Galilée est discutée. Rien n'est publié.
- Les dimensions et altitudes du plateau, la longueur du נחל כורזים, la flore et la faune, le sens du nom, Charles Wilson (1869) et les fouilles de זאב ייבין, la tombe du cheikh, le pressoir à vin découvert en 2019, le מקווה, les « בתי קשתות » mamelouks, le pressoir à huile, le texte de l'inscription, les sentiers, les heures, les téléphones.

### Carte et conditions pratiques

- Point de référence : 32.91111, 35.56278 — [Chorazin](https://en.wikipedia.org/wiki/Chorazin) (32°54′40″N 35°33′46″E), lu le 9 décembre 2026 sur une **copie de la page datée du 21 septembre 2026**. L'article situe le lieu sur רמת כורזים, à 4 km de כפר נחום, comme la brochure. La source ne dit pas à quel endroit du site correspond ce point : ce n'est ni l'entrée ni le parking. (Le calque « ברית חדשה » du dépôt a un point voisin, 32.91139, 35.56389, pris sur Wikipédia en hébreu ; la page en hébreu n'a pas pu être ouverte aujourd'hui.)
- Région : הגליל העליון והחולה, classement **provisoire** (`regionStatus: provisional`) : la brochure place le plateau « בצומת הגולן, הגליל העליון והכנרת » sans le ranger dans une région ; le cours rattache רמת כורזים au « גליל עליון מזרחי ». Le classement automatique du document (« גליל וגולן ») n'est ni confirmé ni corrigé.
- **La page RTG du parc a été lue** le 9 décembre 2026 par l'outil de lecture web (lecture de machine) : inscription à l'avance, entrée fermée une heure avant la fermeture, chiens en laisse et muselés (interdits dans la synagogue), feu interdit, accessibilité (parking, caisse, centre de service, toilettes). La fiche reprend ces points et quatre règles de la brochure. **Ni horaire ni tarif** : la ligne des heures rendue par l'outil était incohérente. Le numéro de route donné par l'outil n'est pas publié non plus.

### Vérifications

- Tests רט״ג : 55 sur 55, dont un nouveau test pour ce lieu. Compteurs : 35 lieux, 48 documents associés, 44 fichiers de faits, 277 exercices, 102 documents prioritaires ; 4 sélections en Haute-Galilée et Houla ; 48 lieux dans le calque de la carte (inchangé) ; 196 documents reliés au jeu (197 avant : deux liens automatiques retirés).
- `npm test` : 257 réussis, 53 en échec. Les 53 demandent un serveur PostgreSQL, absent de la session (« connect ENOENT … PGSQL ») : **non exécutés ici**.
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis, les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglet résumé (haut de page vu en capture, texte entier relu), onglet guide (texte relu), page du document. Pas de défilement horizontal, aucune erreur JavaScript (des chargements réseau externes échouent dans la session, et un fichier introuvable est signalé par la console). Les questions de l'entraînement n'ont pas été jouées à l'écran. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle, lue sur du texte extrait et non sur les pages mises en page : **à relire par Lionel sur la brochure**, surtout les nombres (300 m, 100 dounams, les siècles, 17 × 24 m) et les deux références du Nouveau Testament. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen. Aucun document du cours ne porte sur ce site.

## 9 décembre 2026, 2e passage — תל מגידו

Passage automatique du 9 décembre 2026, vers 8 h 30 UTC. La PR #179 est ouverte : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **מגידו**, brochure en hébreu `f2c2f399a654` (« megido.pdf », 2 pages) : le site du patrimoine mondial, l'histoire du tell, puis 21 stations numérotées avec le plan. **C'est la source de la fiche.**
- L'édition anglaise (`95964979d943`) n'a pas été lue et n'est pas une source. Le formulaire « Family Ceremony » (`ca7e460aa97b`) non plus.
- **Pas de lieu du jeu.** Dans la carte d'examen du jeu, מגידו n'est qu'un point d'ancrage de la région des vallées, pas un lieu. La fiche est dans la liste des lieux רט״ג (`rtg-sites.html#/s/megiddo`) mais pas sur la carte du jeu ; le calque reste à 48 lieux.
- La brochure avait un lien automatique vers תל באר שבע : une simple mention (les trois tells bibliques inscrits ensemble à l'UNESCO). **Retiré** dans `content/rtg/corrections.json`. תל באר שבע garde ses autres documents ; 195 documents reliés au jeu au lieu de 196.

### Comment la source a été lue

- `static.parks.org.il` reste refusé par le proxy de la session. Moyen utilisé : **la copie de la brochure dans la bibliothèque RTG du Drive** (`דפדפת גן לאומי מגידו_f2c2f3.pdf`), téléchargée le 9 décembre 2026 : 542 365 octets, 2 pages, **SHA-256 identique à celui de l'inventaire**. Le fichier n'a pas été retéléchargé depuis parks.org.il aujourd'hui.
- **Les deux pages ont été vues en image** (rendu à 200 dpi ; les colonnes d'où viennent les faits ont été agrandies et lues à l'écran). Méthode notée `manual_read_of_rendered_official_pdf`.
- Le texte a aussi été extrait (`pdftotext`, police normale). Un script a vérifié que chaque citation et chaque nom de station figurent tels quels dans le texte de leur page. Les nombres publiés (60 dounams, 60 m, 2005, XVe, XIVe, XIIe, IXe et VIIe siècles, 732, sept mois, 25 m, 70 m) ont été contrôlés sur l'image.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Tell d'environ 60 dounams, environ 60 m au-dessus des alentours ; ville basse au nord-est, sous les bâtiments de l'entrée ; domine la sortie de נחל עירון (ואדי ערה) vers la vallée de Jezréel et « דרך הים » (Égypte – Mésopotamie) ; sources et terres fertiles, d'où les batailles ; écho possible dans le cantique de Débora (שופטים ה׳, י״ט) ; **selon la tradition chrétienne**, Armageddon (חזון יוחנן ט״ז, ט״ז) ; UNESCO 2005 avec חצור et באר שבע | 1 | « ממקומה חלשה על מוצא נחל עירון » |
| Cité-État cananéenne aux IIIe et IIe millénaires, citée dans des documents égyptiens ; Thoutmosis III (XVe siècle) : alliance de villes cananéennes révoltées, bataille dans la vallée (annales), arrivée par le passage étroit de ערונה, siège de sept mois ; lettres d'el-Amarna (XIVe siècle) : le roi de Megiddo écrit à Akhenaton (impôts, plainte contre le roi de Sichem) ; ville détruite dans la seconde moitié du XIIe siècle | 1 | « הקרב צרו המצרים על מגידו שבעה חודשים עד שכבשוה » |
| **Selon la Bible** : ville que Manassé n'a pas pu déposséder ; bâtie par Salomon avec חצור et גזר (מלכים א׳ ט׳, ט״ו) ; **deux avis de chercheurs présentés comme un débat** : palais de Salomon, ou palais du IXe siècle (maison d'Omri) ; 732 : Téglath-Phalasar III, capitale d'une province assyrienne (Galilée et vallées du nord) ; fin du VIIe siècle : le pharaon Néchao, mort de Josias (מלכים ב׳ כ״ג, כ״ט–ל׳) | 1 | « לבירת פחווה אשורית שכללה את הגליל » |
| Écuries du sud : un des deux ensembles ; cinq bâtiments allongés autour d'une cour d'entraînement avec un abreuvoir carré ; trois unités séparées par des rangées de piliers avec des mangeoires ; piliers percés (sans doute pour attacher les chevaux) ; un bâtiment reconstitué ; **des chercheurs pensent que ce ne sont pas des écuries** (entrepôts, marchés ou casernes) | 2 | « הוא כולל חמישה מבני אורך הנפתחים אל חצר אימונים רחבת ידיים » |
| Système d'eau : amener l'eau dans la ville sans sortir des murs ; puits de 25 m ; tunnel horizontal de 70 m jusqu'à la source, dans une grotte hors les murs ; tunnel en pente ; entrée extérieure fermée par un mur de pierre caché sous la terre | 2 | « להביא מים אל תוך העיר מבלי שיהיה צורך לצאת מחוץ לחומות » |
| Conseil : finir par le système d'eau ; beaucoup de marches à la descente et à la sortie ; ceux qui ont du mal retournent à l'entrée ; la sortie donne sur le parking hors du site : prévoir un véhicule, ou revenir à pied par le sentier au pied du tell | 2 | « במפעל המים יגיע בסיום אל רחבת החניה שמחוץ לאתר » |

Stations (légende du plan et titres de la page 2) : 12 התצפית הדרומית, 16 האורוות הדרומיות, 20 מפעל המים. Les trois exercices s'appuient sur les repères 1, 2, puis 5 et le conseil.

### Comparaison avec le cours (Drive)

- Onze documents du cours ont été lus par un agent de lecture, qui en a rapporté les passages mot pour mot : `20260604 סיור 4 עמקים תל מגידו.docx`, `תל מגידו.docx`, `Tel Megiddo Guide Hebrew1.docx` (production automatique d'après un enregistrement), `סיכום קצר עם תמונות מוקטנות- איתי.docx`, `180-08- שער מגידו1.docx`, `180-09- מגידו- אסם התבואה1.docx`, `400-04- שער מגידו2-ארוך.docx`, « תצפית מגידו », `אתרי מורשת עולמית1.docx`, « תקופת הברונזה - סיכום », le résumé de l'âge du fer. Texte seulement : les images de ces documents n'ont pas été vues. Leurs textes ne sont pas versionnés.
- Ils concordent avec la fiche sur : environ 60 dounams ; UNESCO 2005 avec חצור et באר שבע ; « דרך הים » et ואדי ערה ; le cantique de Débora ; Armageddon comme identification chrétienne ; Thoutmosis III au XVe siècle, le passage étroit, le siège de sept mois ; el-Amarna au XIVe siècle et Akhenaton ; le verset sur Salomon ; le débat Salomon / maison d'Omri ; 732 et la capitale de province ; la mort de Josias ; le doute sur les « écuries » ; l'entrée de la source murée et cachée ; finir par le système d'eau et prévoir le véhicule.

**Faits écartés parce que les documents se contredisent — à trancher par Lionel :**

- **Le nombre de marches du système d'eau.** Brochure : 187 à la descente, 77 à la sortie. Cours : 183 ou environ 180 à la descente, 80 à la montée. Aucun nombre n'est publié (« מדרגות רבות »).
- **Le nombre de lettres d'el-Amarna du roi de Megiddo.** Brochure : six. Cours : sept, ou cinq. Pas de nombre ; le nom du roi (בירידיה, écrit autrement dans un document du cours) n'est pas publié non plus.
- **Qui a bâti les écuries, la porte israélite et le système d'eau.** Brochure : Jéroboam II (VIIIe siècle) ou Achab (IXe) pour les écuries, Jéroboam II pour la porte, « les rois d'Israël » pour l'eau. Cours : « écuries de Salomon » ou Achab ; porte de Salomon ou d'Achab ; eau : Salomon ou Achab. Rien n'est publié sur ces attributions. La phrase de la brochure qui place écuries et système d'eau au VIIIe siècle n'est pas reprise.
- **Le nombre de chambres de la porte cananéenne** (brochure : quatre chambres ; cours : une ou trois paires de piliers) et **le nombre de couches du tell** (brochure : plus de vingt villes ; cours : 40, ou environ 30). Non publiés.
- **La brochure se contredit elle-même** sur le grand temple du bronze ancien (« début » puis « fin » du IVe millénaire dans le même paragraphe) : non publié.
- Un document du cours lit le verset de מלכים א׳ ט׳ comme des villes « qui paient l'impôt à Salomon » ; les trois autres et la brochure y lisent la construction par Salomon. La fiche suit le verset cité par la brochure. **À relire par Lionel.**

Non repris non plus : l'année de déclaration du parc et sa surface ; le Mitanni (la brochure) et le roi de Qadesh (le cours) ; le butin de Thoutmosis III ; Shishak ; la mort d'Achazia ; les époques perse et romaine (כפר עותנאי, לגיו) ; Allenby ; l'identification du site et les fouilles ; les palais, les temples et l'autel rond ; « הקבר האגאי » ; le silo et ses mesures ; le sceau « לשמע עבד ירבעם » ; la visite du pape ; le quartier assyrien ; « הגלריה » ; les renvois de numéros entre stations (la brochure se trompe de numéro trois fois) ; le téléphone.

### Carte et conditions pratiques

- Point de référence : 32.58528, 35.18444 — [תל מגידו](https://he.wikipedia.org/wiki/%D7%AA%D7%9C_%D7%9E%D7%92%D7%99%D7%93%D7%95) (Wikidata Q208379). **Ce point n'a pas été relu aujourd'hui** : l'outil de lecture web n'a pas pu ouvrir la page. La valeur est celle que le dépôt a déjà récupérée le 25 novembre 2026 pour le calque תנ״ך (`public/tanakh/places.json`, lieu « מגידו ») ; la fiche porte cette date et le dit (même méthode que pour תל אפק). Ce n'est ni l'entrée ni le parking.
- Région : העמקים, הגלבוע ובית שאן, **vérifiée dans la brochure** (p. 1 : le tell domine la sortie de נחל עירון vers la vallée de Jezréel). Le classement automatique (« חיפה והכרמל ») est corrigé dans `content/rtg/corrections.json`.
- **La page RTG du parc n'a pas été lue** (autorisation demandée par l'outil de lecture web, personne pour la donner). La fiche le dit, ne donne ni horaire ni tarif, et renvoie à la page officielle. Elle reprend de la brochure : le site est accessible et une navette accessible vers le sommet se réserve à l'avance (« à vérifier auprès du parc ») ; la sortie du système d'eau donne sur le parking extérieur ; quatre règles de conduite.

### Vérifications

- Tests רט״ג : 56 sur 56 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Compteurs : 36 lieux, 49 documents associés, 45 fichiers de faits, 280 exercices, 102 documents prioritaires ; 3 sélections dans les vallées ; 48 lieux dans le calque de la carte (inchangé) ; 195 documents reliés au jeu (196 avant : un lien automatique retiré).
- `npm test` : 257 réussis, 53 en échec (52 demandent un serveur PostgreSQL, absent de la session ; le dernier est une suite du même manque) : **non exécutés ici**. `npm test` ne lance pas `tests/rtg-sites.test.mjs` : les tests רט״ג sont comptés à part, ci-dessus.
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis, les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglet résumé (haut de page vu en capture, texte entier relu), onglet guide (texte relu), page du document. Pas de défilement horizontal, aucune erreur JavaScript. Les questions de l'entraînement n'ont pas été jouées à l'écran. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle : le reste de la brochure (les 18 autres stations, les fouilles, les palais et les temples) n'est pas contrôlé. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen. Le point de la carte et la page officielle n'ont pas été relus aujourd'hui.

## 9 décembre 2026, 3e passage — מעיין חרוד

Passage automatique du 9 décembre 2026, vers 9 h 30 UTC. La PR #179 est ouverte : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **מעיין חרוד**, brochure en hébreu `735fdb1dd8a1` (« maayan-harod_heb.pdf », 2 pages) : la source et la grotte de Gédéon, le récit du livre des Juges, la bataille de עין ג'אלוד, le kibboutz עין חרוד et l'achat des terres de la vallée, la maison Hankin. **C'est la source de la fiche.**
- L'édition anglaise (`9af299fd328a`, un autre fichier, daté de 2026 dans son lien) n'a pas été lue et n'est pas une source. Le cahier « פקח צעיר » pour enfants (`e60cb805a743`) non plus.
- **Le lieu existe dans le jeu** : `exam:valleys:ein_harod` (« מעיין חרוד — גדעון, עין ג'אלות ובית חנקין »). La brochure n'avait aucun lien automatique ; elle est reliée à la main à ce lieu dans `content/rtg/corrections.json`. La fiche apparaît donc sur la carte du jeu, sous ce marqueur, en tête de ses documents. Le calque reste à 48 lieux ; 196 documents reliés au jeu au lieu de 195.
- La carte comptait déjà ce lieu comme « fait » à cause du cahier pour enfants (contenu extrait automatiquement) : il n'avait pas encore de fiche relue.

### Comment la source a été lue

- `static.parks.org.il` reste refusé par le proxy de la session. La brochure n'est pas dans le Drive en fichier séparé (seulement dans `RTG_Partie_13_sur_14.zip`).
- Moyen utilisé : `rtg-text-out`, [exécution 48246130718](https://github.com/lebrati58/moreh-derech-next/actions/runs/48246130718) du 9 décembre 2026 (lancée par le passage précédent) : PDF téléchargé depuis parks.org.il, 500 947 octets, 2 pages, SHA-256 identique à l'inventaire. Texte repris dans les annotations de la tâche `emit` (148105147614). L'artefact qui contient le PDF n'est pas téléchargeable depuis la session (essayé).
- **Limite de lecture :** les pages n'ont **pas été vues en image** (méthode `manual_read_of_extracted_official_pdf_text`). Trois lectures du même texte : texte brut, lignes rangées par position, blocs de texte. Le texte est propre (police normale) ; la page 2 est en trois colonnes, bien séparées dans les blocs.
- Un script a vérifié que chaque citation et chaque nom de station figurent tels quels dans les blocs de texte de leur page. Les nombres publiés (1260, 1921, 1920, 1942, 1945, 32 000, 10 000, 70 000) sont dans les blocs **et** dans le texte brut.
- Recoupement : l'outil de lecture web a pu ouvrir le même PDF à l'adresse `www.parks.org.il/wp-content/uploads/2020/06/maayan-harod_heb.pdf` (lien donné par la recherche web) et en a listé les nombres : ce sont les mêmes. C'est une seconde lecture de machine, sans contrôle de l'empreinte, **pas une lecture des pages en image**.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| La source la plus à l'ouest du groupe des grandes sources au pied du Gilboa ; elle sort de la grotte de Gédéon ; eau douce ; jardin autour ; trois récits liés au lieu (Gédéon, 1260, achat des terres et maison Hankin au-dessus de la grotte) | 2 | « מעין חרוד הוא המערבי בקבוצת המעיינות הגדולים הנובעים » |
| **Selon le livre des Juges** (7, 1 ; 7, 5–7, cités par la brochure) : « l'épreuve de l'eau » de Gédéon ; 32 000 combattants, environ 10 000 après un premier tri ; les 300 qui lapent l'eau sont choisis, les autres s'agenouillent ; attaque surprise de nuit contre Madian | 2 | « לשמע קריאתו של גדעון, נקבצו ובאו 32,000 לוחמים, ואחרי מיון » |
| 1260 : bataille de עין ג'אלוד près de la source ; le sultan mamelouk Qutuz bat l'armée mongole ; la victoire arrête l'élan mongol ; Baybars, un des chefs ; **selon la brochure**, un mois après, il tue Qutuz et se fait sultan | 2 | « ניצחון הממלוכים עצר את תנופת הצבא המונגולי » |
| 1921 : גדוד העבודה fonde le kibboutz עין חרוד près de la source ; bosquets plantés ensuite ; Yehoshua Hankin, « גואל האדמות » ; 1920 : environ 70 000 dounams, dont la moitié dans la vallée de Jezréel, continuité de terres jusqu'à la vallée de Beit Shean ; localités nommées par la brochure (עין חרוד, תל יוסף, בית אלפא, גבע, כפר יחזקאל) | 2 | « הקימו אנשי גדוד העבודה את קיבוץ עין חרוד ליד המעיין » |
| Maison Hankin : au-dessus de la grotte de Gédéon ; style international (Bauhaus) ; le couple n'y a pas habité ; Olga meurt en 1942, enterrée dans le tombeau creusé près de la maison ; Yehoshua meurt en 1945 ; la maison devient un musée ; monument et portail de fer de David Palombo | 2 | « יהושע חנקין ורעייתו אולגה לא זכו » |
| Conseil : trois arrêts dans l'ordre du temps — la grotte de Gédéon (lire Juges 7 ; raconter aussi 1260), la maison Hankin (du toit on voyait les terres rachetées), le tombeau et le monument | 2 | « הגג, שממנו ניתן לצפות במפעל גאולת » |

Stations : **la brochure n'a ni plan du site ni stations numérotées.** Les trois noms sont des noms de lieux du texte et des légendes de photos (page 2) : מערת גדעון, בית חנקין, אחוזת הקבר. Les trois exercices s'appuient sur les repères 1 et 2, puis 3, puis 4, 5 et le conseil.

### Comparaison avec le cours (Drive)

- Sept documents du cours lus (texte seulement) : `20260914 סיור 19 עין חרוד.docx` (fiche du סיור), `מעין חרוד.docx` (résumé mis en forme, source faible d'après le dépôt), `20261005 מעיין חרוד.docx` et `20261005 מעיין חרוד מורחב.docx` (deux points de guidage d'un élève), « Copy of גדעון ומעין חרוד », le résumé du סיור « בית שאן – כוכב הירדן – מעיין חרוד » (PDF, texte en hébreu inversé) et `הגלבוע.docx`. Leurs textes ne sont pas versionnés.
- Ils concordent avec la fiche sur : la source qui sort de la grotte de Gédéon, eau douce ; Gédéon, 32 000, 10 000, les 300 qui lapent ; 1260, la victoire mamelouke de Qutuz, l'arrêt des Mongols ; Baybars tue Qutuz et prend le pouvoir ; Hankin a acheté les terres de עין חרוד, תל יוסף, גבע, כפר יחזקאל ; la maison au-dessus de la source, pour voir la vallée ; le couple n'y a jamais habité ; le tombeau creusé pendant la maladie d'Olga ; 1942 et 1945.

**Faits écartés parce que les documents se contredisent — à trancher par Lionel :**

- **Le débit de la source.** Brochure : environ 360 m³ par heure (et une salinité de 283 mg de chlore par litre). Cours (fiche du סיור et résumé du סיור) : la source d'origine est **à sec** depuis la baisse de la nappe, l'eau arrive par un tuyau. Ni débit ni salinité ne sont publiés ; la fiche dit seulement que la source sort de la grotte et que son eau est douce.
- **Le type de source.** Brochure et `הגלבוע.docx` : l'eau sort le long de failles (« מערכות העתקה »). Fiche du סיור : « מעיינות שכבה ». Rien n'est publié sur ce point.
- **Les années de construction de la maison Hankin.** Brochure : 1932 à 1936. `מעין חרוד.docx` : « au début des années 1940 ». Aucune année de construction n'est publiée.
- Un point de guidage d'élève (« Copy of גדעון ומעין חרוד ») écrit que les 300 choisis sont ceux qui se sont agenouillés. C'est l'inverse du verset cité par la brochure et des autres documents du cours (dont le jeu, qui en fait déjà une « erreur à corriger »). La fiche suit le verset. **À relire par Lionel.**
- Les 22 000 qui partent : « ils montent au Galaad en embuscade » (fiche du סיור) ou « ils rentrent chez eux » (résumé) ; la brochure dit seulement qu'il en reste environ 10 000. La fiche ne dit rien de leur sort.

Non repris, par prudence :

- « Les premiers habitants de la vallée de Jezréel » (la brochure, à propos de עין חרוד) et « fondés à l'initiative de גדוד העבודה » pour toutes les localités de la liste : formules trop larges ; la fiche garde la date, le fondateur du kibboutz et la liste des localités.
- Les années de naissance d'Olga et de Yehoshua Hankin et l'âge d'Olga (la brochure écrit « 90 ans » à côté de 1853–1942).
- L'ingénieur et l'architecte, le groupe « חוגים », la station météo de דב אשבל (1936) et la révolte arabe, l'ouvrier gardien, le plan de restauration de 50 sites, l'amphithéâtre et ses 6 000 places, l'auberge de jeunesse, les sites voisins et les temps de trajet, les téléphones.
- La date du 3 septembre, le cri « ואסלאמה » et le détail de la bataille (cours seulement, pas dans la brochure).

### Carte et conditions pratiques

- Point de référence : 32.54861, 35.35583 — [מעיין חרוד](https://he.wikipedia.org/wiki/%D7%9E%D7%A2%D7%99%D7%99%D7%9F_%D7%97%D7%A8%D7%95%D7%93) (Wikidata Q603425). **Ce point n'a pas été relu aujourd'hui** : l'outil de lecture web n'a pas pu ouvrir la page. La valeur est celle que le dépôt a récupérée le 25 novembre 2026 pour le calque תנ״ך (`public/tanakh/places.json`, lieu « עין חרוד ») ; c'est aussi le point du lieu sur la carte du jeu. La fiche porte cette date et le dit. Ce n'est ni l'entrée ni le parking.
- Région : העמקים, הגלבוע ובית שאן, **vérifiée dans la brochure** (p. 2 : les grandes sources au pied du Gilboa ; le kibboutz près de la source, dans la vallée de Jezréel). Le classement automatique (« גליל וגולן ») est corrigé dans `content/rtg/corrections.json`. Nom du site : la brochure écrit « מעין », la page officielle « מעיין » ; la fiche garde « גן לאומי מעיין חרוד ».
- **La page RTG du parc n'a pas été lue** (autorisation demandée par l'outil de lecture web, personne pour la donner). La fiche le dit, ne donne ni horaire ni tarif, et renvoie à la page officielle. Elle reprend de la page 1 de la brochure, « à vérifier auprès du parc » parce que la brochure n'a pas de date : pelouses, ombre, bassin, vestiaire et toilettes ; nuit sur place pour les groupes sur réservation ; **musée Hankin pour les groupes seulement, sur réservation**. Les horaires notés dans la fiche du סיור du cours ne sont pas repris.

### Vérifications

- Tests רט״ג : 57 sur 57 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Compteurs : 37 lieux, 50 documents associés, 46 fichiers de faits, 283 exercices, 102 documents prioritaires ; 4 sélections dans les vallées ; 48 lieux dans le calque de la carte (inchangé) ; 196 documents reliés au jeu (195 avant : un lien ajouté à la main).
- `npm test` : 257 réussis, 53 en échec, qui demandent un serveur PostgreSQL, absent de la session : **non exécutés ici**. `npm test` ne lance pas `tests/rtg-sites.test.mjs` : les tests רט״ג sont comptés à part, ci-dessus.
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis, les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglet résumé (haut de page vu en capture, texte entier relu), onglet guide (texte relu), écran d'accueil du quiz, page du document (le lien vers le lieu du jeu s'affiche). Pas de défilement horizontal, aucune erreur JavaScript. Les questions n'ont pas été jouées à l'écran ; la carte du jeu n'a pas été ouverte. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle, lue sur du texte extrait et non sur les pages mises en page : **à relire par Lionel sur la brochure**, surtout les nombres (1260, 1921, 1920 et 70 000 dounams, 32 000 et 10 000, 1942, 1945). La brochure n'a pas de stations : les trois arrêts sont un choix de la fiche. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen. Le point de la carte et la page officielle n'ont pas été relus aujourd'hui.

## 9 décembre 2026, 4e passage — עין חמד

Passage automatique du 9 décembre 2026, vers 12 h 30 UTC. La PR #179 est ouverte : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **עין חמד**, brochure en hébreu `34c2f675a074` (« brochure-20.pdf », 2 pages) : le vallon et נחל כיסלון, la géologie des sources, les Croisés et אקווה־בלה, la végétation, puis une promenade décrite pas à pas avec le plan illustré. **C'est la source de la fiche.**
- Le cahier « פקח צעיר » pour enfants (`0d7a2ddf46bb`) n'a pas été lu et n'est pas une source.
- **Pas de lieu du jeu.** Le jeu ne cite עין חמד que dans le récit de route vers Jérusalem (« עין חמד היא אקווה בלה ») et dans des questions sur les Croisés ; il n'y a pas de lieu d'examen. La fiche est dans la liste des lieux רט״ג (`rtg-sites.html#/s/ein-hemed`) mais pas sur la carte du jeu ; le calque reste à 48 lieux. La brochure n'avait aucun lien automatique.

### Comment la source a été lue

- `static.parks.org.il` reste refusé par le proxy de la session. Moyen utilisé : **la copie de la brochure dans la bibliothèque RTG du Drive** (`דפדפת גן לאומי עין חמד_34c2f6.pdf`), téléchargée le 9 décembre 2026 : 1 464 782 octets, 2 pages, **SHA-256 identique à celui de l'inventaire**. Le fichier n'a pas été retéléchargé depuis parks.org.il aujourd'hui.
- **Les deux pages ont été vues en image** (rendu à 110 dpi pour l'ensemble, puis à 220 dpi : toutes les colonnes de texte ont été agrandies et lues à l'écran). Méthode notée `manual_read_of_rendered_official_pdf`.
- Le texte a aussi été extrait (`pdftotext`) : il est propre (hébreu normal, malgré la note `quality` 0,33 de l'inventaire). Un script a vérifié que chaque citation figure telle quelle dans le texte de sa page, et chaque nom de station aussi (sans tenir compte des retours à la ligne ni de la forme des guillemets : « המבנה הצלבני / המבוצר » est coupé par une fin de ligne, et la brochure écrit ”עין חמד”).
- Nombres publiés, tous vus sur l'image : environ 600 m, environ 180 m, une dizaine de kilomètres, 1986, 1140–1160, environ deux mètres, quatre déversoirs.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Vallon vert caché dans les monts de Jérusalem ; plusieurs sources, un ruisseau toute l'année ; les deux rives d'un tronçon d'environ 600 m de נחל כיסלון (né près de בית־סוריך et מבשרת ירושלים, il se jette dans נחל שורק près de בית שמש) ; nom croisé אקווה־בלה (« les belles eaux »), nom arabe ח׳ירבת איקבלה ; accès par l'échangeur עין חמד de la route 1, à une dizaine de kilomètres à l'ouest de Jérusalem | 1 | « גן לאומי עין חמד משתרע על שתי גדותיו של » |
| Pourquoi tant de sources : « תצורת שורק », dolomie dure jaunâtre et couches tendres de marne, environ 180 m d'épaisseur, paysage en gradins des terrasses ; au-dessus, תצורת כיסלון (dolomie dure et grise, falaises) ; la marne est imperméable : sources de couche (« מעיינות שכבה ») ; sources peu abondantes, d'où les galeries creusées (נקבות) ; ici, une série de petites sources | 1 | « למעיינות מסוג זה קוראים » |
| D'après des documents, les historiens concluent que le fort et ses terres appartenaient aux Hospitaliers ; origine du nom de l'ordre ; nom arabe דיר אל־בנאת (« le couvent des femmes ») ; relevé de Denys Pringle (1986) ; **selon la brochure**, il date le bâtiment de 1140–1160, comme les forts voisins de בלמונט (צובה) et אמאוס (לטרון) | 2 | « החוקר דניס פרינגל ערך במקום סקר מדוקדק » |
| Le bâtiment : grand rectangle à deux étages, murs d'environ deux mètres ; porte nord en arc, cour centrale dont le sol est le rocher ; salles voûtées ; marques de tailleurs de pierre (« ככל הנראה ») ; escalier vers l'étage en partie détruit ; tour d'angle nord-ouest avec meurtrières, d'où l'on voyait תל צובה (בלמונט), dont le fort dépendait ; restes d'un pressoir à huile dans la salle est | 2 | « לכל סתת אבנים היה סימן מיוחד » |
| Les sources le long du sentier : la source haute dans un bassin naturel barré d'un muret ; la source « עין חמד » derrière un muret au pied de la falaise ; **selon la brochure**, les habitants prêtaient à son eau des vertus merveilleuses ; eau pour la מצה שמורה, coutume du תשליך des Juifs de Jérusalem avant Kippour ; tuyaux souterrains, quatre déversoirs, « הבריכה הגדולה » et sa propre source | 2 | « מעבר לקיר נובע מעיין » |
| Conseil : suivre la promenade de la brochure — parking, sentier accessible, source haute, rive gauche, source עין חמד, grand bassin, rive droite, verger d'oliviers et bâtiment croisé, salle est ; le cimetière musulman est interdit aux visiteurs (on l'explique de l'extérieur) ; retour possible par la passerelle, l'escalier et le point de vue | 2 | « אפשר לשוב לנקודת המוצא כפי שבאנו » |

Stations : **la brochure n'a pas de stations numérotées.** Les trois noms viennent du texte de la promenade « טיול בגן הלאומי » (page 2) : הנביעה העליונה, מעיין ״עין חמד״, המבנה הצלבני המבוצר. Les trois exercices s'appuient sur le repère 1, puis le repère 2, puis les repères 3 et 4.

### Comparaison avec le cours (Drive)

- Le cours n'a pas de document sur le site lui-même. Trois documents le citent en passant, dans le récit de route vers Jérusalem ; ils ont été lus (texte seulement) : `20260722 סיור 11 ירושלים בית ראשון סיפור דרך.docx`, `00000962-סיפור דרך.docx` et `סיפור דרך.docx` (transcription mise en forme). Un quatrième, `סיור ירושלים1- בית ראשון- 1א.docx` (12 Mo), n'a été vu que par l'extrait de la recherche Drive (« מימין אקווה בלה, עין חמד. מנזר נשים צלבני »). Ont aussi été relus les contenus du cours déjà dans le dépôt (récit de route, questions sur les Croisés, leçons de géologie). Leurs textes ne sont pas versionnés.
- Ils concordent avec la fiche sur : עין חמד est אקווה בלה (« אקווה » l'eau, « בלה » belle) ; le bâtiment est croisé ; תל צובה est le fort croisé בלמונט ; dans תצורת שורק alternent des couches qui portent l'eau et une marne imperméable ; une source de couche sort là où la couche imperméable affleure.

**Fait écarté parce que les documents se contredisent — à trancher par Lionel :**

- **À quoi servait le bâtiment.** Brochure : une ferme fortifiée (« נראה כי המבנה שימש כחווה חקלאית ») ; Pringle suppose une maison de convalescence pour les malades de l'ordre ; le nom arabe « couvent des femmes » viendrait « כנראה » d'une tradition locale. Cours (trois documents) : « מנזר נשים צלבני ». La page « המלצה למסלול » de רט״ג dit comme la brochure (« בית חווה מבוצר בעל שתי קומות »). **Rien n'est publié sur ce point** : la fiche dit « המבנה הצלבני המבוצר » ou « המבצר », donne le nom arabe et sa traduction, sans dire à quoi le bâtiment servait.

**Deux détails écartés parce que la brochure semble se tromper elle-même — à relire par Lionel :**

- **Les dimensions du bâtiment.** La brochure imprime « 63X72 מ׳ ». Pour le bâtiment visible sur son propre plan, cela ressemble à « 27×36 » dont les chiffres auraient été inversés à la mise en page (hébreu de droite à gauche). Aucun autre document lu ne donne de dimensions : rien n'est publié.
- **Le roi associé aux dates.** La brochure écrit que le bâtiment date « du temps du roi Foulque d'Anjou, dans les années 1140–1160 ». La fiche garde les années attribuées à Pringle et la comparaison avec בלמונט et אמאוס, mais pas le nom du roi (un seul règne pour vingt ans : à vérifier).

Non repris, par prudence :

- Le discours d'Urbain II, la première croisade (1095, 1096, siège de cinq semaines), « environ deux cents ans », le système féodal : histoire générale, pas le site.
- Les actes de 1163–1169 et le roi hongrois, les « plus de 50 forts » de l'ordre (brochure seule).
- La végétation (chêne, nerprun, salsepareille, platane d'Orient, arbres plantés), la tombe du cheikh עבדאללה, les chênes de plus de 15 m et la réserve naturelle, le détail des vertus prêtées à l'eau.
- Les sites voisins et les temps de trajet, les téléphones.

### Carte et conditions pratiques

- Point de référence : 31.79619, 35.12549 — [עין חמד](https://he.wikipedia.org/wiki/%D7%A2%D7%99%D7%9F_%D7%97%D7%9E%D7%93) (Wikidata Q2914966). **Ce point n'a pas été relu aujourd'hui** : l'outil de lecture web a demandé une autorisation que personne ne pouvait donner. La valeur est celle que le dépôt a récupérée le 7 décembre 2026 pour le calque עתיקות (`public/antiq/antiq.json`, lieu « עין חמד »). La fiche porte cette date et le dit. Ce n'est ni l'entrée ni le parking.
- Région : הרי ירושלים וסובב ירושלים, **vérifiée dans la brochure** (p. 1 : « הנחבא בהרי ירושלים » ; une dizaine de kilomètres à l'ouest de Jérusalem). Le classement automatique (« ירושלים והרי יהודה ») est corrigé dans `content/rtg/corrections.json`.
- **La page du parc sur le site de רט״ג n'a pas été lue** (la recherche web ne l'a pas donnée). Ni horaire ni tarif dans la fiche. La page officielle [« המלצה למסלול בגן לאומי עין חמד »](https://www.parks.org.il/trip/chemed/) a été lue le 9 décembre par l'outil de lecture web (lecture de machine) : entrée seulement avec une réservation faite à l'avance ; activités spéciales à coordonner. La fiche le reprend en le disant.
- De la page 1 de la brochure, « à vérifier auprès du parc » parce que la brochure n'a pas de date : baignade interdite dans le ruisseau, ne pas boire son eau (fontaines d'eau potable), feu interdit et barbecue seulement aux endroits prévus, ne pas grimper sur les murs anciens, les terrasses et les arbres, attention aux glissades près de l'eau ; sentier accessible, tables, toilettes, visites guidées pour groupes.

### Vérifications

- Tests רט״ג : 58 sur 58 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Compteurs : 38 lieux, 51 documents associés, 47 fichiers de faits, 286 exercices, 102 documents prioritaires ; 4 sélections dans les monts de Jérusalem (3 avant) ; 48 lieux dans le calque de la carte (inchangé) ; 196 documents reliés au jeu (inchangé).
- `npm test` : 257 réussis, 53 en échec, qui demandent un serveur PostgreSQL, absent de la session : **non exécutés ici**. `npm test` ne lance pas `tests/rtg-sites.test.mjs` : les tests רט״ג sont comptés à part, ci-dessus.
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis, les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglet résumé (haut de page vu en capture, texte entier relu), onglet guide (texte relu), écran d'accueil du quiz, page du document. Pas de défilement horizontal, aucune erreur JavaScript. Les questions n'ont pas été jouées à l'écran. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase. `tools/rtg/text_out_ids.txt` n'a pas été modifié.

### Limites

Sélection partielle : le reste de la brochure n'est pas contrôlé. Le cours n'a aucun document sur le site lui-même : la comparaison repose sur des mentions d'une ligne. La brochure n'a pas de stations : les trois arrêts sont un choix de la fiche. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen. Le point de la carte et la page du parc n'ont pas été relus aujourd'hui.

## 9 décembre 2026, 5e passage — עין עבדת

Passage automatique du 9 décembre 2026, vers 17 h UTC. La PR #179 est ouverte : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **עין עבדת**, brochure en hébreu `393d6fabdc5e` (« en-Avedat.pdf », 2 pages, marquée « 3.18 ») : le canyon de נחל צין, sa formation, les sources et la végétation, deux itinéraires décrits pas à pas avec des stations numérotées de 1 à 14, puis les bouquetins et les sites voisins. **C'est la source de la fiche.**
- **Ne pas confondre avec עבדת** (la ville nabatéenne, fiche déjà faite, brochure `989314676c9f`) : ce sont deux parcs. La fiche le dit, et un test vérifie que les deux lieux restent séparés.
- Le cahier « פקח צעיר » pour enfants (`28acd5244eb5`) n'a pas été lu et n'est pas une source.
- **Pas de lieu du jeu.** Le jeu ne cite עין עבדת que dans des questions (sources du bassin de נחל צין, bouquetins). La fiche est dans la liste des lieux רט״ג (`rtg-sites.html#/s/ein-avdat`) mais pas sur la carte du jeu ; le calque reste à 48 lieux.
- **Un lien automatique retiré** : la brochure apparaissait sous תל באר שבע (elle ne cite Beer-Sheva que pour la route 40 et pour le nom de l'université). תל באר שבע garde ses autres documents ; 195 documents reliés au jeu au lieu de 196.

### Comment la source a été lue

- `static.parks.org.il` reste refusé par le proxy de la session, et la brochure n'a pas de copie séparée dans le Drive (seulement dans `RTG_Partie_13_sur_14.zip`). Moyen utilisé : **`rtg-text-out.yml`**, [exécution 48246130718](https://github.com/lebrati58/moreh-derech-next/actions/runs/48246130718) du 9 décembre 2026 : PDF téléchargé depuis parks.org.il, 324 748 octets, 2 pages, **SHA-256 identique à celui de l'inventaire** (le fichier aurait été refusé sinon).
- **Limite de lecture : texte extrait seulement, pages non vues en image.** Le plan illustré de la brochure n'a donc pas été vu. Méthode notée `manual_read_of_extracted_official_pdf_text`. Trois formes du texte ont été lues : texte brut, lecture par position (lignes de la page), et la même par blocs.
- Le texte est de l'hébreu normal (malgré la note `quality` 0,33). Un script a vérifié que chaque citation et chaque nom de station figurent tels quels dans le texte brut de leur page et dans les blocs par position. (Dans la lecture « lignes de la page », une ligne de la page 1 sort brouillée parce que deux lignes s'y chevauchent ; la citation des bouquetins est lue dans le texte brut et dans les blocs.)
- Nombres publiés, vérifiés dans les deux lectures et dans une **seconde lecture de machine** du même PDF (outil de lecture web, copie du 8 décembre, sans empreinte) : 400–600 m, environ 20 km, environ 45 000 ans, environ 250 ans, environ 15 m, environ 60 m, 2–3 heures, 1–2 heures, Psaumes 104, 18.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Le parc est dans le lit de נחל צין, au bord nord de רמת עבדת (400–600 m d'altitude, entre les anticlinaux du Néguev central et les monts du Néguev nord) ; sources comme de petites oasis ; chute de עין עבדת (environ 15 m) et grande chute (environ 60 m), qu'on atteint par le sentier du bord de la falaise | 2 | « הגן הלאומי עין עבדת שוכן בערוצו של נחל צין » |
| Formation : avant le fossé de la Arava, le haut de נחל צין coulait vers le nord-ouest et נחל הבשור ; l'affaissement du fossé crée des centaines de mètres de dénivelé ; « התחתרות לאחור » dans les couches tendres ; מצוק הצינים (environ 20 km) ; « שביית נחלים » ; canyons et chutes ; **selon la brochure, on peut estimer** que le canyon a pris sa forme il y a environ 45 000 ans (travertin, sites préhistoriques) | 2 | « תופעה זו ידועה בשם » |
| Des couches argileuses qui portent l'eau alimentent la source haute, עין עבדת et עין מור ; roseaux, joncs, arroche et tamaris ; algues, mousses et fougères (capillaire) ; bosquet de peupliers de l'Euphrate, arbres tropicaux rares au Néguev ; un pistachier de l'Atlas isolé, environ 250 ans selon la brochure, témoin d'un climat plus pluvieux | 2 | « חורשה נאה של צפצפות הפרת מצויה במעלה הנחל » |
| Grottes de la paroi habitées par des moines à l'époque byzantine ; en haut de la falaise, un bâtiment carré, « probablement une tour » (כנראה) des moines, d'où ils descendaient vers les grottes et leurs petites parcelles ; traces d'usure des cordes des Bédouins qui puisaient l'eau du bassin de la source haute | 2 | « ששימשו למגורי נזירים בתקופה הביזנטית » |
| Le bouquetin : falaises et pentes raides près de l'eau, verset des Psaumes cité par la brochure ; boit souvent ; ruminant ; bon grimpeur ; troupeaux séparés de mâles adultes et de femelles avec leurs petits ; cornes des mâles ; rut de septembre à novembre ; un ou deux petits au printemps | 1 | « היעלים חיים רוב ימות השנה בעדרים נפרדים » |
| Conseil : choisir entre le long itinéraire à sens unique (2–3 heures, il faut une voiture au parking du haut) et la courte boucle (1–2 heures) ; dans la falaise on ne fait que monter ; pas de descente vers le ruisseau depuis l'entrée sud | 2 | « ההולכים במסלול הארוך חייבים לדאוג לרכב שימתין להם » |

Stations (numéros du plan de la brochure, cités dans le texte de la page 2) : 4 הבריכות התחתונות ; 7 חורשת צפצפות הפרת ; 10 המצפור. Les trois exercices s'appuient sur le repère 1, puis le repère 2, puis les repères 3 et 4 et le conseil.

### Comparaison avec le cours (Drive)

- **Le cours n'a aucun document sur le site lui-même.** Deux recherches dans le Drive (« עין עבדת », « נחל צין », « מצוק הצינים ») ne donnent que la bibliothèque RTG et des documents sans rapport. Ont été relus les contenus du cours déjà dans le dépôt : la fiche de géologie « רמת עבדת » (`content/ezer/out/out-6.json`, `ez182`) et les questions de l'examen de licence (`content/parta/rishui/`) sur les sources du bassin de נחל צין et sur les bouquetins.
- Ils concordent avec la fiche sur : des ruisseaux s'enfoncent dans רמת עבדת vers נחל צין ; le fossé a changé le sens d'écoulement de ruisseaux de la région ; עין עבדת est une source du bassin de נחל צין ; on y voit des bouquetins.

**Faits écartés parce que les documents se contredisent — à trancher par Lionel :**

- **La roche de רמת עבדת.** Brochure : couches supérieures de calcaire éocène blanc et dur, avec de fins bancs de silex ; couches de base tendres, argiles et marnes. Cours (`ez182`) : à l'Éocène s'est déposée une couche de craie (קירטון) tendre, dans laquelle les ruisseaux s'enfoncent. **Rien n'est publié sur le nom de la roche** : la fiche dit seulement que les ruisseaux ont creusé « les couches tendres » et fait tomber la roche au-dessus.
- **Le nom de la source haute.** Brochure et page du parc : עין מעריף. Cours : « עין עריף » (dans une liste « עין עבדת, עין עריף, עין עקב »). La fiche dit « המעיין העליון », sans nom.

Non repris, par prudence :

- Les heures de visite et les téléphones (encart marqué 3.18), les bornes kilométriques et les distances d'accès.
- La liste des oiseaux et des mammifères, la répartition du bouquetin dans le pays (page 2, début de l'encadré).
- Les sites voisins : la cabane et la tombe de Ben Gourion (1954, 1964), מדרשת שדה בוקר, בור חוורים, עבדת.
- La brochure ne dit pas si « המפל העליון » (vu du belvédère) et « המפל הגדול » (environ 60 m, station 13) sont la même chute : la fiche ne les identifie pas l'une à l'autre.

### Carte et conditions pratiques

- Point de référence : 30.82639, 34.76667 — [Ein Avdat](https://en.wikipedia.org/wiki/Ein_Avdat) (lu le 9 décembre 2026 sur une copie de la page datée du 4 septembre 2026). La page ne dit pas à quel endroit du canyon correspond ce point : ce n'est aucune des deux entrées, ni un parking. La page de Wikipédia en hébreu n'a pas pu être ouverte.
- Région : הנגב הדרומי, la même que le parc voisin de עבדת. Vérifiée dans la brochure (p. 2 : bord nord de רמת עבדת, dans le lit de נחל צין). Le classement automatique (« מישור החוף ») est corrigé dans `content/rtg/corrections.json`.
- [Page du parc](https://www.parks.org.il/reserve-park/%d7%92%d7%9f-%d7%9c%d7%90%d7%95%d7%9e%d7%99-%d7%a2%d7%99%d7%9f-%d7%a2%d7%91%d7%93%d7%aa/) lue le 9 décembre 2026 par l'outil de lecture web (lecture de machine, copie du jour) : inscription à l'avance ; entrée fermée une heure et demie avant la fermeture ; entrée du bas près de la tombe de Ben Gourion, entrée du haut environ 5 km au sud ; le long itinéraire demande une voiture en haut ; chiens interdits, animaux d'assistance compris ; interdit d'entrer dans l'eau et de manger dans le parc ; **le sentier de la grotte des moines est fermé** (sécurité), la montée par les échelles est ouverte. La fiche le reprend, daté. Ni horaire ni tarif dans la fiche.
- De la page 1 de la brochure, en signalant qu'elle est ancienne (3.18) : chapeau et eau, l'eau des sources n'est pas potable ; pas de feu ; baignade interdite ; attention aux glissades ; rester sur les sentiers ; ne pas s'approcher du bord de la falaise ; rappel et escalade interdits ; échelles à la montée seulement ; toilettes près des deux parkings.

### Vérifications

- Tests רט״ג : 59 sur 59 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Compteurs : 39 lieux, 52 documents associés, 48 fichiers de faits, 289 exercices, 102 documents prioritaires ; 2 sélections dans le Néguev sud (1 avant) ; 48 lieux dans le calque de la carte (inchangé) ; 195 documents reliés au jeu (196 avant : le lien automatique vers תל באר שבע est retiré).
- `npm test` : 257 réussis, 53 en échec, qui demandent un serveur PostgreSQL, absent de la session : **non exécutés ici**. `npm test` ne lance pas `tests/rtg-sites.test.mjs` : les tests רט״ג sont comptés à part, ci-dessus.
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis, les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglet résumé (haut de page vu en capture, texte entier relu), onglet guide (texte relu), écran d'accueil du quiz, page du document. Pas de défilement horizontal, aucune erreur JavaScript. Les questions n'ont pas été jouées à l'écran. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase. `tools/rtg/text_out_ids.txt` n'a pas été modifié.

### Limites

Sélection partielle : le reste de la brochure n'est pas contrôlé. Lecture sur texte extrait : les pages et le plan n'ont pas été vus en image. Le cours n'a aucun document sur le site : la comparaison repose sur une fiche de géologie et sur des questions. La brochure est ancienne (3.18) : le sentier de la grotte des moines est aujourd'hui fermé d'après la page du parc. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 9 décembre 2026, 6e passage — קומראן

Passage automatique du 9 décembre 2026, vers 20 h 30 UTC. La PR #179 est ouverte : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **קומראן**, brochure en hébreu `a5740160b045` (« Qumran-heb.pdf », 2 pages) : la page 1 est la couverture (titre, abonnement, trois sites voisins, téléphone) ; la page 2 porte tout le texte (la secte, l'histoire du site, la découverte des rouleaux et les fouilles, la vie de la communauté, la salle d'écriture et les grottes) et le plan du site avec sa légende de 1 à 11. **C'est la source de la fiche.**
- **Lieu du jeu : `exam:judean_desert:qumran`** (« קומראן — האיסיים ומגילות מדבר יהודה »). Ce lieu comptait déjà comme « fait » sur la carte à cause du cahier pour enfants « פקח צעיר » (`03b66af6bd03`, extraction ancienne, non relue) ; il n'avait pas de fiche de lieu. La fiche apparaît maintenant sous ce marqueur, par le lien automatique existant. Le calque reste à 48 lieux.
- **Liens automatiques laissés tels quels.** La brochure est aussi reliée automatiquement à היכל הספר (elle le mentionne en une phrase, page 2) : c'est le seul document de ce marqueur, écarté le 7 décembre. Retirer ce lien ferait disparaître le marqueur du calque : rien n'a été retiré. La fiche de קומראן s'affiche donc aussi sous היכל הספר. **À dire par Lionel s'il faut retirer ce lien.**
- Les éditions en anglais (deux), en italien et en français, et le cahier « פקח צעיר » n'ont pas été lus et ne sont pas des sources de la fiche.

### Comment la source a été lue

- `static.parks.org.il` reste refusé par le proxy de la session. Moyen utilisé : **la copie de la brochure dans la bibliothèque RTG du Drive** (`דפדפת גן לאומי קומראן - עברית_a57401.pdf`), téléchargée le 9 décembre 2026 : 310 457 octets, 2 pages, **SHA-256 identique à celui de l'inventaire**. Le fichier n'a pas été retéléchargé depuis parks.org.il aujourd'hui.
- **Les deux pages ont été vues en image** (rendu à 110 dpi pour l'ensemble, puis page 2 à 220 dpi : les deux moitiés de la colonne de texte et le plan avec sa légende ont été agrandis et lus à l'écran). Méthode notée `manual_read_of_rendered_official_pdf`.
- Le texte a aussi été extrait (`pdftotext`) : il est propre (hébreu normal, malgré la note `quality` 0,31 de l'inventaire). Un script a vérifié que chaque citation et chaque nom de station figurent tels quels dans le texte de la page 2.
- Nombres publiés, tous vus sur l'image : VIIIe siècle av. J.-C., fin du IIe siècle av. J.-C., 31 av. J.-C., 68, 1947, sept rouleaux, 1951, 1956, 1967, les onze numéros de la légende.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Centre d'habitation et d'étude de la secte des rouleaux de la mer Morte ; **la brochure identifie** ses membres aux Esséniens ; la secte a agi dans le désert de Judée et autour de la mer Morte jusqu'à la Grande Révolte ; le parc est au nord-ouest de la mer Morte, à l'ouest de la route קליה–סדום | 2 | « הגן הלאומי קומראן נמצא מצפון-מערב לים המלח » |
| Des Juifs avant la secte : fondation au temps des rois de Juda, VIIIe siècle av. J.-C. ; arrivée de la secte à l'époque hasmonéenne, sous Jean Hyrcan Ier ou Alexandre Jannée (fin du IIe siècle av. J.-C. selon la brochure) ; séisme de 31 av. J.-C., sous Hérode ; prise par les Romains en 68, pendant la Grande Révolte, et abandon | 2 | « בקומראן ישבו יהודים עוד לפני בואם של אנשי הכת » |
| 1947 : des bergers bédouins trouvent sept rouleaux dans une grotte ; fouilles de 1951 à 1956, mission française du père R. de Vaux ; contenu des rouleaux (Bible, « ספרים חיצוניים », livres de la secte) ; une partie est au Sanctuaire du Livre ; après 1967, le site passe à l'Autorité des parcs nationaux | 2 | « גילו רועים בדואים באחת המערות שבע מגילות » |
| Un site bâti pour tous les besoins de la secte ; vie commune et ascétique, immersion et pureté ; salles d'assemblée, salle à manger centrale (repas rituels), cuisine, bains rituels, buanderie, tour de garde, ateliers de poterie, écurie | 2 | « הם חיו במקום חיי שיתוף וסיגוף » |
| Tables d'écriture et encriers de la salle d'écriture, où les scribes ont **probablement** (כנראה) écrit beaucoup des rouleaux ; grottes visibles dans les falaises ; selon la brochure, cachette de la bibliothèque en cas d'urgence | 2 | « לשולחנות הכתיבה ולקסתות הדיו » |
| Conseil : guider avec le plan de la brochure et sa légende de 1 à 11 ; le numéro 3 (bassins) apparaît à plusieurs endroits ; finir en montrant les grottes | 2 | « כניסה לאמת המים » |

Stations (numéros de la légende du plan, page 2) : 3 בריכות ; 4 מגדל ; 5 אולם כתיבה. Les trois exercices s'appuient sur les repères 1 et 3, puis le repère 2, puis les repères 4 et 5.

### Comparaison avec le cours (Drive)

- Lu dans le Drive (texte seulement) : la fiche du סיור, `20260514 סיור 1 צפון מדבר יהודה קומראן.docx`. Relus dans le dépôt : les points de guidage sur קומראן (`content/exam/judean_desert.src.json`), les fiches de révision (`content/fiches/01.json`, `12.json`, `21.json`), les fiches d'aide `ez098` et `ez099` (`content/ezer/out/out-4.json`), les questions du סיור 1 et celles de l'examen de licence (`content/parta/rishui/second-temple.json`).
- Ils concordent avec la fiche sur : le site au nord-ouest de la mer Morte ; le contenu des rouleaux (Bible, livres extérieurs, écrits de la secte) ; les sept premiers rouleaux (trois achetés par Sukenik, quatre par le chef de l'Église syrienne) ; la fouille du père de Vaux au début des années 1950 ; le séisme de 31 av. J.-C. ; la destruction pendant la Grande Révolte ; les bains rituels, la salle à manger, la tour de garde, le matériel d'écriture et l'encre de la salle des scribes ; le Sanctuaire du Livre.

**Faits écartés ou formulés avec prudence parce que les documents se contredisent — à trancher par Lionel :**

- **Qui habitait le site.** La brochure affirme que ce sont les Esséniens et que les découvertes l'ont « confirmé ». Le cours dit que c'est « l'opinion admise (mais pas la seule) », et que l'identification et le lien avec les rouleaux sont discutés (Magen, Hirschfeld). **La fiche écrit seulement « העלון מזהה את אנשי הכת עם האיסיים »** ; la phrase sur la « confirmation » n'est pas publiée. Même prudence pour la salle d'écriture : la fiche garde le « כנראה » de la brochure.
- **Qui a reconstruit le site après le séisme.** Brochure : les habitants sont partis, puis ont reconstruit sous Hérode Archélaos (4 av. J.-C. – 6 apr. J.-C.). Cours (`ez098`) : « שוקמה ע״י הורדוס ». **Rien n'est publié sur la reconstruction.**
- **Où logeaient les membres.** Brochure : aussi dans des cabanes, des tentes et des grottes. Cours : pas de bâtiments d'habitation ; c'est une possibilité parmi deux (logements provisoires, ou habitat ailleurs). **Rien n'est publié sur les logements** ; les grottes ne sont présentées que comme cachette de la bibliothèque, « לפי העלון ».
- **Le cimetière.** Brochure : cimetière central des membres de toute la région. Cours : deux versions sur les personnes enterrées (hommes seulement dans la fiche du סיור ; hommes, femmes et enfants dans un point de guidage). **Le cimetière n'est pas publié.**

Deux phrases de la brochure semblent incohérentes et ne sont pas publiées — à vérifier :

- La secte aurait agi « depuis la fin de l'époque hasmonéenne », alors que la brochure la fait arriver à la fin du IIe siècle av. J.-C. (sous Jean Hyrcan Ier ou Alexandre Jannée). La fiche garde l'arrivée, pas la première formule.
- « Une garnison romaine pendant la révolte de Bar Kokhba (132–135) » : le cours n'en dit rien ; la phrase n'est pas reprise.

Non repris, par prudence : le téléphone et les trois sites voisins de la page 1 (עינות צוקים, אתר הטבילה, השומרוני הטוב, avec des temps de trajet).

### Carte et conditions pratiques

- Point de référence : 31.7419, 35.45994 — Wikipédia en hébreu, « קומראן » (Wikidata Q223399). C'est le point déjà enregistré dans le jeu (`content/exam/geo-cache.json`, au plus tard le 6 décembre 2026), celui du marqueur de la carte d'examen. **La page n'a pas été rouverte aujourd'hui** (l'outil de lecture web demandait une autorisation). Ce n'est ni l'entrée ni le parking.
- Région : מדבר יהודה וים המלח, vérifiée dans la brochure (p. 2). Le classement automatique (« חיפה והכרמל ») est corrigé dans `content/rtg/corrections.json`.
- [Page du parc](https://www.parks.org.il/reserve-park/%D7%A4%D7%90%D7%A8%D7%A7-%D7%92%D7%9F-%D7%9C%D7%90%D7%95%D7%9E%D7%99-%D7%A7%D7%95%D7%9E%D7%A8%D7%90%D7%9F/) lue le 9 décembre 2026 par l'outil de lecture web (lecture de machine) : entrée sur inscription à l'avance seulement ; entrée possible jusqu'à une heure avant la fermeture, musée et film jusqu'à une demi-heure avant ; chiens interdits ; film d'une dizaine de minutes puis petit musée ; sentier en boucle adapté aux fauteuils roulants, abris d'ombre, belvédères ; **le site est en travaux, des changements sont possibles**. La fiche le reprend, daté. Ni horaire ni tarif dans la fiche.

### Vérifications

- Tests רט״ג : 60 sur 60 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Compteurs : 40 lieux, 53 documents associés, 49 fichiers de faits, 292 exercices, 102 documents prioritaires ; 2 sélections dans le désert de Judée (1 avant) ; 48 lieux dans le calque de la carte (inchangé) ; 195 documents reliés au jeu (inchangé).
- `npm test` : 257 réussis, 53 en échec, qui demandent un serveur PostgreSQL, absent de la session : **non exécutés ici**. `npm test` ne lance pas `tests/rtg-sites.test.mjs` : les tests רט״ג sont comptés à part, ci-dessus.
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis, les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglet résumé (haut de page vu en capture, texte entier relu), onglet guide (texte relu), écran d'accueil du quiz, page du document. Pas de défilement horizontal, aucune erreur JavaScript de page (seulement des ressources réseau refusées par le proxy : fonds de carte). Les questions n'ont pas été jouées à l'écran. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase. `tools/rtg/text_out_ids.txt` n'a pas été modifié.

### Limites

Sélection partielle : le reste de la brochure n'est pas contrôlé. La brochure est courte (une page de texte) et plus affirmative que le cours sur l'identité des habitants : la fiche attribue chaque point à la brochure. Le texte du cours lu dans le Drive n'est pas versionné. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 10 décembre 2026, 1er passage — שבטה

Passage automatique du 10 décembre 2026, vers 3 h 30 UTC. La PR #179 est ouverte : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **שבטה**, brochure en hébreu `4edafd6a2d48` (« Shivtat.pdf », 2 pages) : la page 1 porte l'accueil, l'histoire du lieu, l'encadré sur le patrimoine mondial (« דרך הבשמים ») et les stations 1 à 6 du circuit ; la page 2 porte les stations 7 à 14, le verger (הבוסתן) et les pigeonniers. **C'est la source de la fiche.**
- **Pas de lieu du jeu pour שבטה** : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu. La brochure n'avait aucun lien automatique vers un autre lieu ; rien n'a été retiré. Le calque reste à 48 lieux. **À dire par Lionel si un marqueur doit être créé.**
- Aucune autre édition de cette brochure dans la bibliothèque.

### Comment la source a été lue

- `static.parks.org.il` reste refusé par le proxy de la session, et la brochure n'a pas de copie séparée dans le Drive (elle n'est que dans `RTG_Partie_12_sur_14.zip`). Moyen utilisé : **`rtg-text-out.yml`**, [exécution 48272787320](https://github.com/lebrati58/moreh-derech-next/actions/runs/48272787320) du 9 décembre (tâche `emit` 148194891259) : le PDF officiel a été téléchargé depuis parks.org.il, et l'outil ne garde le fichier que si son SHA-256 est celui de l'inventaire. Les annotations ont été relues aujourd'hui ; le workflow n'a pas été relancé et `tools/rtg/text_out_ids.txt` n'a pas été modifié.
- **Limite de lecture :** seul le texte extrait est arrivé dans la session (texte brut, texte rangé par position, blocs). **Les pages n'ont pas été vues en image** ; le plan du site n'a pas été vu. Méthode notée `manual_read_of_extracted_official_pdf_text`.
- Le texte extrait est propre (hébreu normal). Un script a vérifié que chaque citation figure telle quelle dans le texte brut **et** dans les blocs rangés par position de sa page, et que chaque nom de station figure dans le texte de sa page.
- Nombres publiés, tous retrouvés dans les deux formes du texte : 15 juillet 2005, environ 65 km, Ier siècle av. J.-C. – Ier siècle apr. J.-C., IVe et Ve siècles, plus de 2 000 habitants, fin du IXe siècle, 90 dounams, 2000 (relevé Hirschfeld), 170 logements, 360 m², 2 025 m³, octobre 600, environ 10 m, environ 800 m, stations 9 et 14.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Ni source ni puits : les habitants ne comptaient que sur l'eau de pluie ; vignes, arbres fruitiers, blé, orge, troupeaux ; patrimoine mondial (déclaration « דרך הבשמים », 15 juillet 2005 : la route de מואה à עבדת, environ 65 km, et les villes עבדת, חלוצה, שבטה, ממשית) | 1 | « אין כאן מעיין ואף לא באר אחת » |
| Débuts mal connus ; peu de vestiges, une inscription et surtout des tessons nabatéens : première installation nabatéenne à l'époque romaine ancienne ; la plupart des maisons datent des IVe–Ve siècles ; christianisation, agriculture, services aux pèlerins ; plus de 2 000 habitants ; abandon progressif après la conquête musulmane, complet à la fin du IXe siècle | 1 | « ראשיתה של שבטה לוט בערפל » |
| Pas de muraille ni de fortification ; 90 dounams ; les maisons extérieures forment une ligne continue ; les débouchés des rues servent de portes ; rue principale de l'église nord à l'extrémité sud ; relevé Hirschfeld (2000) : 170 logements, 360 m² en moyenne cour comprise | 1 | « משום שהבתים החיצוניים נבנו בקו רצוף, דמוי חומה » |
| Deux grands bassins publics (2 025 m³ à eux deux), alimentés par des canaux ; aqueduc principal venu du nord-est ; citernes privées dans les cours, bassins publics entretenus à tour de rôle ; ostracon de פלאביוס גארמוס, nettoyage en octobre 600, avant les pluies | 1 | « אך הבריכות היו רכוש » |
| Baptistère au nord de l'église sud ; mosquée accolée, mihrab vers le sud ; ses bâtisseurs ont épargné le baptistère, d'où **l'hypothèse de la brochure** (« יש להניח ») que l'église et la mosquée ont fonctionné en même temps ; église nord, la plus grande : murs conservés sur environ 10 m, alpha et oméga sur la porte, cuve baptismale en croix taillée dans une seule pierre | 2 | « הפונה דרומה, למכה, סמוכה מאוד לאגן הטבילה » |
| Conseil : le parking est le départ et l'arrivée ; station 14 (pressoir ouest) près du parking ; s'arrêter au belvédère (station 9) ; pour montrer l'agriculture du désert, continuer jusqu'au verger, environ 800 m au nord, par le sentier bordé de pierres | 2 | « הגת המערבית נמצאת לא הרחק מרחבת החניה » |

Stations (numéros du circuit de la brochure) : 5 כיכר הבריכות (page 1) ; 11 הכנסייה הצפונית et 14 הגת המערבית (page 2). Les trois exercices s'appuient sur le repère 1, puis le repère 4, puis les repères 2, 3 et 5.

### Comparaison avec le cours (Drive)

- Le Drive du cours n'a **aucun document sur שבטה** (recherche par titre : rien). Deux documents qui la mentionnent en une ligne ont été lus (texte seulement) : `תמלול-כל-השקופיות-–-התקופה-הרומית-המאוחרת-מעודכן (1).docx` (« פיתוח חקלאות נבטית-ביזנטית ובניית ערים משגשגות בנגב ») et `09 - תקציר מאורגן - התקופה הביזנטית.docx` (« חקלאות ענפה גם בנגב, כמו בשבטה ועבדת »).
- Relus dans le dépôt : les questions de l'examen de licence (`content/parta/rishui/roman-byzantine.json`, n° 61, 63 à 65), les questions d'architecture (`public/architecture/data.json`, dont « מה מיוחד בשבטה? », marquée hors cours) et la question sur les sites du patrimoine (`content/campus/heritage.json`).
- Ils concordent avec la fiche : fondation nabatéenne ; ville nabatéo-byzantine du Néguev, prospère par l'agriculture ; pas de muraille, les maisons extérieures forment la limite ; cuve baptismale en croix dans l'église nord ; patrimoine mondial en 2005 avec עבדת, חלוצה et ממשית. **Aucune contradiction trouvée.**

**Écarté parce que la brochure semble se tromper — à trancher par Lionel :**

- **La hauteur de la tour de « בית המושל ».** La brochure écrit que la tour est conservée sur presque 8 m et qu'avec trois étages elle montait à « environ 21 m ». Le nombre ressemble à « 12 » aux chiffres inversés à la mise en page (comme à עין חמד). **La tour n'est pas publiée.**

Non repris, par prudence : le passage de Pline l'Ancien sur « סבוטה » (il décrit la route de l'encens en Arabie ; la brochure ne dit pas clairement qu'il s'agit de שבטה) ; l'hypothèse d'un Néguev plus humide à l'époque (« נראה כי ») ; « סיפורי נילוס הקדוש » et les papyrus de ניצנה ; le sens du nom ; la maison de l'expédition Colt et l'incendie ; les détails de l'église sud (page 1) et les peintures vues par Woolley et Lawrence en 1914 ; la place nord, l'église centrale, « בית הקשתות » ; la restauration du verger (Even-Ari, années 1950) et les pigeonniers ; la longueur totale de la route et les critères de l'UNESCO ; les téléphones.

**À relire sur la brochure** (pages non vues en image) : l'aqueduc « venu du nord-est » — à cet endroit le texte extrait est en morceaux autour d'une image ; la lecture retenue est « נכנסה ליישוב מצפון־מזרח ».

### Carte et conditions pratiques

- Point de référence : 30.88137, 34.63082 — Wikipédia en hébreu, « שבטה » (Wikidata Q2037692). C'est le point déjà enregistré dans le jeu pour le calque עתיקות (`public/antiq/antiq.json`, récupéré le 7 décembre 2026). **La page n'a pas pu être rouverte aujourd'hui** (l'outil de lecture web a échoué). Ce n'est ni l'entrée ni le parking.
- Région : **« הנגב הדרומי », provisoire** (comme עבדת et עין עבדת, les voisins les plus proches). La brochure ne dit pas dans quelle partie du Néguev se trouve שבטה : pas de correction de région dans `content/rtg/corrections.json`. **À confirmer par Lionel** (ou « הנגב הצפוני »).
- [Page du parc](https://www.parks.org.il/reserve-park/%d7%92%d7%9f-%d7%9c%d7%90%d7%95%d7%9e%d7%99-%d7%a9%d7%91%d7%98%d7%94/) lue le 10 décembre 2026 par l'outil de lecture web (lecture de machine) : pas de réservation nécessaire ; l'entrée ferme une heure avant la fermeture ; chiens admis en laisse et muselés ; parking, toilettes et coin pique-nique accessibles, mais pas de sentier stabilisé dans les ruines. La fiche le reprend, daté. **Ni horaire ni tarif dans la fiche.** L'itinéraire d'accès n'est pas repris : la page donne deux distances différentes depuis צומת טללים.

### Vérifications

- Tests רט״ג : 61 sur 61 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Compteurs : 41 lieux, 54 documents associés, 50 fichiers de faits, 295 exercices, 102 documents prioritaires ; 3 sélections dans le Néguev du sud (2 avant) ; 48 lieux dans le calque de la carte (inchangé) ; 195 documents reliés au jeu (inchangé).
- `npm test` : 257 réussis, 53 en échec, qui demandent un serveur PostgreSQL, absent de la session : **non exécutés ici**. `npm test` ne lance pas `tests/rtg-sites.test.mjs` : les tests רט״ג sont comptés à part, ci-dessus.
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis, les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglet résumé (haut de page vu en capture, texte entier relu), onglet guide (texte relu), écran d'accueil du quiz (vu en capture). Pas de défilement horizontal, aucune erreur JavaScript de page (seulement des fonds de carte refusés par le proxy). Les questions n'ont pas été jouées à l'écran. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle : le reste de la brochure n'est pas contrôlé. Lecture sur texte extrait seulement. Le cours n'a pas de document sur le lieu : la comparaison porte sur des mentions d'une ligne et sur des questions déjà dans le dépôt. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 10 décembre 2026, 2e passage — תל חצור

Passage automatique du 10 décembre 2026, vers 6 h 30 UTC. La PR #179 est ouverte : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **תל חצור**, brochure en hébreu `bafd94da80bd` (« chatzor-heb.pdf », 2 pages) : la page 1 porte l'accueil, l'histoire de חצור, l'histoire des fouilles, l'encadré sur le patrimoine mondial et les règles de visite ; la page 2 porte le circuit en neuf stations et l'encadré sur le musée. **C'est la source de la fiche.**
- **Pas de lieu du jeu pour תל חצור** : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu. Le calque reste à 48 lieux. **À dire par Lionel si un marqueur doit être créé.**
- **Un lien automatique retiré** : la brochure apparaissait sous תל באר שבע (simple mention des trois tels du patrimoine mondial). Conséquence : 194 documents reliés au jeu (195 avant).
- Les deux éditions en anglais (`1da1fb8fcaff`, `69c3148dde4d`) et le cahier pour enfants « פקח צעיר » (`387415e8c41c`) ne sont pas des sources de la fiche.

### Comment la source a été lue

- `static.parks.org.il` reste refusé par le proxy de la session, et la brochure en hébreu n'a pas de copie séparée dans le Drive (elle n'est que dans `RTG_Partie_13_sur_14.zip`). Moyen utilisé : **`rtg-text-out.yml`**, [exécution 48272787320](https://github.com/lebrati58/moreh-derech-next/actions/runs/48272787320) du 9 décembre (tâche `emit` 148194891371) : le PDF officiel a été téléchargé depuis parks.org.il, et l'outil ne garde le fichier que si son SHA-256 est celui de l'inventaire. Les annotations ont été relues aujourd'hui ; le workflow n'a pas été relancé et `tools/rtg/text_out_ids.txt` n'a pas été modifié.
- **Limite de lecture :** seul le texte extrait est arrivé dans la session (texte brut, texte rangé par position, blocs). **Les pages n'ont pas été vues en image** ; le plan du tel n'a pas été vu. Méthode notée `manual_read_of_extracted_official_pdf_text`.
- Le texte extrait est propre (hébreu normal). Un script a vérifié que chaque citation figure telle quelle dans le texte brut **et** dans les blocs rangés par position de sa page, et que chaque nom de station figure dans le texte de sa page.
- **Recoupement des nombres :** l'édition en anglais de la même brochure (`69c3148dde4d`, copie de la bibliothèque RTG du Drive) a été lue par le connecteur Drive (lecture de machine, sans empreinte). Elle donne les mêmes nombres : environ 40 m, 15 000 habitants, vingt documents de Mari, 100 à 150 ans, XIe, Xe et IXe siècles, 732, puits de 45 m, tunnel de 25 m, XIVe–XIIIe siècles pour le palais. Ce n'est pas une source de la fiche.
- Nombres publiés, tous retrouvés dans les deux formes du texte hébreu : environ 40 m, 2005, XVIIIe, XIVe, XIVe–XIIIe, XIIIe, XIe, Xe et IXe siècles av. J.-C., 15 000 habitants, environ 20 documents, 100 à 150 ans (écrit en lettres dans la fiche), 732 av. J.-C., 45 m, 25 m, cinq volées de marches, neuf stations.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Dans la vallée de la Houla, au pied des monts de Galilée, sur la route ancienne vers le nord-est (Beqaa, Syrie, Babylone) et celle du nord-ouest (Phénicie) ; ville haute (environ 40 m au-dessus du נחל חצור) et ville basse entourée de levées de terre ; la ville cananéenne occupe les deux, la ville israélite seulement la ville haute ; patrimoine mondial en 2005 avec מגידו et באר שבע | 1 | « תל חצור נמצא בעמק החולה, למרגלות הרי הגליל » |
| Première mention dans les « כתבי המארות » égyptiens (XVIIIe siècle av. J.-C.) ; 15 000 habitants **estimés** ; seule ville du pays en lien avec Mari (environ 20 documents) ; lettres d'el-Amarna (XIVe siècle), dont deux du roi de חצור, עבדי־תירשי | 1 | « באותם ימים הייתה חצור העיר היחידה בארץ ישראל » |
| **Selon le récit biblique**, יבין prend la tête d'une alliance contre Josué, la ville est détruite et brûlée ; les fouilles montrent un grand incendie ; **le lien entre le récit et les trouvailles reste discuté par les chercheurs** ; abandon de 100 à 150 ans, retour modeste au XIe siècle dans la ville haute, estrade de culte à l'ouest du tel | 1 | « על מידת הקשר שבין הסיפור המקראי לממצא » |
| Xe siècle : une des villes importantes du royaume uni, **probablement** (כנראה) fortifiée par Salomon ; à partir d'Achab (IXe siècle), la ville double (système d'eau, citadelle, entrepôts) ; détruite par Tiglath-Phalasar III en 732 av. J.-C., habitants exilés ; citadelles assyrienne, perse, hellénistique | 1 | « הכפילה את שטח העיר » |
| Système d'eau, IXe siècle, **« ככל הנראה »** sous Achab : de l'eau en temps de siège sans sortir de la ville ; trois parties (bâtiment d'accès, puits vertical de 45 m, tunnel en pente de 25 m jusqu'à un petit bassin alimenté par la nappe) | 2 | « מסתיימת בבריכת מים קטנה הניזונה ממי התהום » |
| Conseil : commencer au belvédère sur la ville basse (station 1) ; à « שער שלמה » (station 2), montrer les chambres, trois face à trois, et le mur à casemates ; la brochure date la porte du Xe siècle, Yadin la rapproche du verset (מלכים א׳ ט׳, 15) ; palais cananéen sous le toit (station 3), puis système d'eau (station 4) | 2 | « תכנית השער דומה לשערים שהתגלו במגידו ובגזר » |

Stations (numéros du circuit de la brochure, page 2) : 2 « שער שלמה » ; 3 ארמון מלכי חצור הכנענית ; 4 מפעל המים. Les trois exercices s'appuient sur le repère 1, puis le repère 5, puis les repères 2, 3 et 4.

### Comparaison avec le cours (Drive)

- Le Drive n'a **aucun document du cours dont le titre porte sur תל חצור** (recherche par titre : seulement les copies de la bibliothèque RTG). La recherche plein texte donne des mentions (fiche du סיור de מגידו, tableaux de dates) : seuls leurs extraits ont été lus.
- Relus dans le dépôt, contenus tirés du cours : la fiche d'aide `ez174` « תל חצור » (`content/ezer/out/out-6.json`), les questions du campus (`content/campus/bronze.json`, `iron.json`, `heritage.json`), les questions de l'examen de licence (`content/parta/rishui/first-temple.json`), le calque תנ״ך.
- Ils concordent avec la fiche : ville haute et ville basse ; plus grande ville du pays à l'âge du bronze moyen, entourée de levées ; le roi de חצור dans les lettres d'el-Amarna ; Mari pour l'âge du bronze moyen ; couche de destruction du XIIIe siècle que certains relient au récit de Josué ; porte semblable à celles de מגידו et גזר, attribuée à Salomon d'après le verset ; système d'eau du temps d'Achab ; destruction par Tiglath-Phalasar III.

**Écartés ou formulés avec prudence parce que les documents ne disent pas la même chose — à trancher par Lionel :**

- **La surface de חצור.** Brochure : environ 800 dounams (dont environ 100 pour la ville haute). Question du campus : environ 790 dounams. **Aucune surface n'est publiée.**
- **Le nombre de chambres de la porte.** Brochure : six chambres, trois face à trois. Fiche d'aide du cours : « שלוש תאים ». Question du campus : quatre paires de piliers. **La fiche écrit seulement « שלושה מול שלושה »**, formule compatible avec les trois.
- **732.** La fiche d'aide du cours écrit par erreur « 732 לספירה » (déjà signalé dans `content/ezer/report.json`). La fiche garde la date de la brochure, 732 av. J.-C.

Non repris, par prudence : אבני־אדו et la lettre de Mari (dans le texte hébreu, la phrase est coupée ; l'édition anglaise a une phrase de plus à cet endroit) ; les débuts au IIIe millénaire ; le titre « מלך כנען » ; 1 Maccabées et 147 av. J.-C. ; l'histoire des fouilles (Porter, Garstang, Yadin, Ben-Tor) ; les critères de l'UNESCO et les « environ 200 tels » ; les détails du palais (salle du trône, dalles de basalte, poutres de cèdre, tablettes cunéiformes) ; la citadelle israélite et l'estrade de culte, la tour israélite, la maison à quatre espaces et l'entrepôt déplacés, la largeur du mur à casemates, le mur attribué à Achab, le passage entre les deux villes, la réforme de Josias ; les objets du musée ; les téléphones.

**À relire sur la brochure** (pages non vues en image) : rien de particulier ; le texte extrait est en ordre et l'édition anglaise confirme les nombres.

### Carte et conditions pratiques

- Point de référence : 33.01833, 35.56917 — Wikipédia en hébreu, « תל חצור » (Wikidata Q740138). C'est le point déjà enregistré dans le jeu pour le calque תנ״ך (`public/tanakh/places.json`, récupéré le 25 novembre 2026). **La page n'a pas été rouverte aujourd'hui.** Ce n'est ni l'entrée ni le parking.
- Région : הגליל העליון והחולה, vérifiée dans la brochure (p. 1 : « תל חצור נמצא בעמק החולה, למרגלות הרי הגליל »). Correction de région dans `content/rtg/corrections.json`.
- **Page du parc non lue** (l'outil de lecture web demandait une autorisation). Lue à la place, le 10 décembre 2026 (lecture de machine) : la page [« המלצה למסלול »](https://www.parks.org.il/trip/tel-hazor/) de רט״ג. Elle dit que l'inscription à l'avance garantit une place, que **le système d'eau est fermé pour des raisons de sécurité** et que le musée est fermé aux visiteurs ; la date de ces avis n'est pas claire. La fiche le reprend, daté, avec « à vérifier auprès du parc ». La brochure, elle, dit que le musée reçoit les groupes sur rendez-vous. **Ni horaire ni tarif dans la fiche.**

### Vérifications

- Tests רט״ג : 62 sur 62 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Compteurs : 42 lieux, 55 documents associés, 51 fichiers de faits, 298 exercices, 102 documents prioritaires ; 5 sélections dans le Galil supérieur et la Houla (4 avant) ; 48 lieux dans le calque de la carte (inchangé) ; 194 documents reliés au jeu (195 avant : le lien vers תל באר שבע est retiré).
- `npm test` : 257 réussis, 53 en échec, qui demandent un serveur PostgreSQL, absent de la session : **non exécutés ici**. `npm test` ne lance pas `tests/rtg-sites.test.mjs` : les tests רט״ג sont comptés à part, ci-dessus.
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis, les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglet résumé (haut de page vu en capture, texte entier relu), onglet guide (texte relu), écran d'accueil du quiz (texte relu). Pas de défilement horizontal, aucune erreur JavaScript de page (seulement des fonds de carte refusés par le proxy). Les questions n'ont pas été jouées à l'écran. **Pas vérifié sur un vrai téléphone.**
- Après ce contrôle, une phrase a été réécrite (« כמאה עד מאה וחמישים שנים », en lettres) : l'encadré des dates prenait « עד 150 » pour une date. Les tests ont été relancés ; la fiche n'a pas été rouverte à l'écran après cette retouche.
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle : le reste de la brochure n'est pas contrôlé. Lecture sur texte extrait seulement. Le cours n'a pas de document sur le lieu dans le Drive : la comparaison porte sur les contenus du cours déjà dans le dépôt. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 12 décembre 2026, 1er passage — תל ערד

Passage automatique du 12 décembre 2026, vers 3 h UTC. La PR #179 est ouverte : le lieu y est ajouté. (Aucun passage n'a laissé de trace dans la branche entre le 10 décembre, 6 h 30 UTC, et celui-ci.)

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **תל ערד**, brochure en hébreu `cee6972fa1b0` (« tel-arad.pdf », 2 pages) : la page 1 porte l'accueil, ערד dans la Bible et les sources égyptiennes, la ville cananéenne, la forteresse israélite, la suite de l'histoire et les règles de visite ; la page 2 porte le plan du parc, le plan de תל המצודות et le circuit en six points. **C'est la source de la fiche.**
- **La fiche est sur la carte du jeu**, sous les deux lieux du jeu qui portent sur ce site : « תל ערד – העיר » (`exam:negev:tel_arad_city`) et « מצודת ערד » (`exam:negev:arad_fortress`). Liens ajoutés à la main ; le calque passe de 48 à 50 lieux.
- **Un lien automatique retiré** : la brochure apparaissait sous תל באר שבע (simple mention dans « אתרים נוספים בקרבת מקום »). Le nombre de documents reliés au jeu reste 194.
- Aucune autre édition de cette brochure dans la bibliothèque.

### Comment la source a été lue

- `static.parks.org.il` reste refusé par le proxy de la session, et la bibliothèque RTG du Drive n'a pas de copie séparée de cette brochure. Mais **le dossier du סיור dans le Drive du cours contient le même fichier** (« עלון גן לאומי תל ערד.pdf », 539 605 octets, 2 pages) : téléchargé par le connecteur Drive, **son SHA-256 est celui de l'inventaire** pour ce document officiel. **Les deux pages ont été rendues en images et lues à l'écran**, plan du parc et plan de תל המצודות compris.
- Le même PDF avait été téléchargé depuis parks.org.il par `rtg-text-out.yml` ([exécution 48272787320](https://github.com/lebrati58/moreh-derech-next/actions/runs/48272787320), 9 décembre, tâche `emit` 148194891360, même empreinte). Ses annotations, encore lisibles aujourd'hui, ont donné le texte extrait. Le workflow n'a pas été relancé et `tools/rtg/text_out_ids.txt` n'a pas été modifié.
- Un script a vérifié que chaque citation figure telle quelle dans le texte brut **et** dans le texte rangé par position de sa page, et que chaque nom de station figure dans le texte de sa page. Méthode notée `manual_read_of_rendered_official_pdf`.
- Nombres publiés, tous relus sur l'image de la page : environ 40 m, 1962, 925 av. J.-C., 55 m et 50 m, vers 600 av. J.-C., environ 16 m, trois marches, deux autels à encens, dix-sept ostraca, trois sceaux, les numéros des versets, les points 1 à 6.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Dans le Néguev oriental, dans la vallée d'Arad ; deux pôles : la ville cananéenne du bronze ancien et les forteresses des rois de Juda, au coin haut du tel ; la ville est bâtie environ 40 m au-dessus des environs, près d'une grande route vers le Sinaï et la Transjordanie ; la forteresse, une partie de la ville et le puits sont restaurés ; un sentier relie les deux pôles | 1 | « הנגב המזרחי, בסמוך לדרך ראשית שהובילה לסיני ולעבר הירדן » |
| **Selon la Bible**, ערד est une ville forte dont le roi combat Israël (Nombres 21, 1) ; liste des rois vaincus par Josué (Josué 12, 14) ; les Qénites au « נגב ערד » (Juges 1, 16) ; inscription de Karnak : ville prise par Shishak en 925 av. J.-C. ; nom conservé en arabe, « תל עראד » ; **la brochure note qu'il n'y a pas de vestiges de la fin du bronze récent**, époque de la conquête | 1 | « בממצאי החפירות בולט היעדרם של שרידי יישוב משלהי תקופת » |
| Ville cananéenne : occupation clairsemée au chalcolithique, puis un petit village, puis une ville planifiée et fortifiée au bronze ancien ; muraille sur la ligne de crête, quartiers (palais, temples, maisons, marchés) ; eau de pluie des toits et ruissellement des rues vers un grand réservoir au centre ; agriculture sans irrigation, élevage, commerce ; liens avec le sud du Sinaï et commerce du cuivre ; fouilles depuis 1962 (עמירן et אהרוני, puis עמירן jusqu'aux années 1980) | 1 | « אספקת המים התבססה על איסוף מי הגשמים » |
| Arad israélite : à l'âge du fer, dans le royaume de Juda, sur la colline du coin nord-est de la ville en ruine ; un petit habitat, puis une forteresse (55 × 50 m), modifiée plusieurs fois par les rois de Juda ; un temple (« מקדש יהודאי יחיד במינו », mots de la brochure) ; ostraca en hébreu et en araméen ; « בית יהוה » : **peut-être** le Temple de Jérusalem ; Édom : **probablement** une menace édomite ; ensuite relais perse, tour hellénistique, khan après la conquête arabe | 1 | « יהודאי יחיד במינו. המקדש כלל חצר ובה מזבח קורבנות גדול » |
| Le temple, aile nord-ouest : autel carré de terre et de pierres brutes dans la cour ; axe est-ouest, היכל et דביר ; trois marches, deux autels à encens ; ostraca aux noms de deux familles de prêtres (מרמות, פשחור) ; originaux au musée d'Israël, copies sur place ; « בית אלישיב » : archives d'ostraca, dix-sept adressés à אלישיב בן אשיהו, **probablement** commandant de la forteresse vers 600 av. J.-C. ; trois sceaux | 2 | « הדביר עלו בשלוש מדרגות » |
| Conseil : deux pôles reliés par un sentier, deux parkings possibles ; puits (1, environ 16 m, silex au milieu, roche au fond) ; « הבית הערדי » (2) : maison large, porte dans un mur long, une marche à descendre, banquettes ; muraille et tours (3) ; porte ouest (4) ; temples et bâtiment qui a **sans doute** servi de palais (5) ; à תל המצודות (6), monter sur la tour hellénistique pour la vue | 2 | « ולתצפית על המצודה והעיר הכנענית במלוא היקפן » |

Stations (numéros du circuit de la brochure, page 2) : 2 בתי מגורים ; 4 שער מערבי ; 6 תל המצודות. Les trois exercices s'appuient sur le repère 1, puis le repère 3, puis les repères 2, 4 et 5.

### Comparaison avec le cours (Drive)

Deux documents du cours lus dans le Drive (texte seulement) : `20260528 סיור 3 נגב צפוני תל ערד.docx` (fiche du סיור) et `סיור תל ערד1- 28-05-26.docx` (fiche d'étude tirée de la transcription de la visite ; elle dit elle-même qu'elle est à vérifier). Relus aussi, les contenus du cours déjà dans le dépôt (`public/exam/negev.json`, fiches, aide-mémoire, maquette 3D). Trois gros fichiers du dossier (photos) n'ont pas été lus.

Ils concordent avec la fiche : ville fortifiée du bronze ancien et forteresse du Premier Temple ; עמירן pour la ville, אהרוני pour la forteresse ; les trois versets et Shishak en 925 ; aucun vestige du bronze récent ; la maison d'Arad (pièce large, entrée par le mur long, banquettes) ; le commerce avec le Sinaï ; la porte ouest simple et les tours ; le puits de 16 m (silex au milieu, roche au fond) ; la porte de la forteresse et ses deux tours ; les ostraca, la maison d'Élyashiv et la menace d'Édom ; le temple orienté est-ouest avec היכל et דביר ; les forteresses perse, hellénistique et du début de l'islam.

**Écartés ou formulés avec prudence parce que les documents ne disent pas la même chose — à trancher par Lionel :**

- **Largeur de la muraille cananéenne.** Brochure : environ 2,4 m. Fiche du סיור : 1 à 2 m. Fiche d'étude : 1 m à 1,20 m. **Non publiée.**
- **Surface de la ville cananéenne.** Brochure : « כמאה דונם ». Cours : environ 120 dounams. **Aucune surface n'est publiée.**
- **Dates de la ville cananéenne.** Brochure : ville du début du IIIe millénaire, environ 350 ans, jusqu'en 2650 av. J.-C., puis environ 1 500 ans d'abandon. Fiche du סיור : 3600–2000 av. J.-C. La fiche dit seulement « chalcolithique » et « bronze ancien ».
- **Date du puits.** Brochure : creusé à la fin du royaume de Juda, au milieu du réservoir cananéen, refait à l'époque hérodienne. Cours : présenté avec la ville cananéenne ; la fiche d'étude dit que la date reste ouverte. **La fiche ne date pas le puits.**
- **La pierre au milieu de la maison d'Arad.** Brochure : base d'un pilier qui portait le toit. Cours : sans doute une pierre de culte (la fiche d'étude donne les deux avis : עמירן et גוברין). **Non publiée.**
- **Les temples de la ville cananéenne.** Brochure : « שני צמדי מקדשים ». Cours : deux temples jumeaux. La fiche écrit « המקדשים », sans nombre. Le « palais » garde le « ככל הנראה » de la brochure ; dans la fiche d'étude, l'enseignant en doute.
- **Nombre d'ostraca.** Brochure : plus de cent en hébreu, environ quatre-vingt-dix en araméen. Cours : 103 et 80, ou 113 et 65. **Aucun nombre n'est publié.**
- **Phases et date de la forteresse.** Brochure, page 1 : habitat au Xe siècle, forteresse de la seconde moitié du IXe siècle, puis quatre couches ; page 2 : sept couches. Cours : six forteresses, depuis le Xe ou le IXe siècle. La fiche dit seulement « âge du fer » et « plusieurs fois ». Le type de muraille n'est pas publié non plus (page 1 : casemates ; page 2 : la muraille restaurée est « pleine » ; cours : casemates).
- **Citernes de la forteresse.** Brochure : l'eau était montée du puits de la ville basse et versée dans un canal. Fiche du סיור : la citerne recueillait la pluie de la forteresse. **Non publiées.**
- **Stèles du דביר.** Brochure : une stèle. Fiche du סיור : deux (« לאלוהים ואשרתו »). Fiche d'étude : une, « peut-être une seconde ». **La fiche ne parle pas de la stèle.** Les noms des parties du temple varient aussi (brochure p. 1 : cour, salle, cella ; p. 2 : cour intérieure, היכל, דביר ; cours : אולם, היכל, דביר) : la fiche écrit seulement « היכל ודביר ».
- **Place dans la vallée d'Arad.** Brochure : « au nord ». Fiche d'étude : « à l'extrémité est ». La fiche écrit « בבקעת ערד ».

Non repris non plus : la surface du parc, la longueur de la muraille, le diamètre du puits, « מצודת המים », les années de fouille de la forteresse, 586 av. J.-C., le fortin romain et l'annexion du royaume nabatéen, les VIIe et VIIIe siècles, les cinq sceaux hébreux, les entrepôts, l'hébergement, les trois sites voisins, les téléphones.

### Carte et conditions pratiques

- Point de référence : 31.28083, 35.125 — Wikipédia en hébreu, « תל ערד » (Wikidata Q2063578). C'est le point déjà enregistré dans le jeu (calque תנ״ך, récupéré le 25 novembre 2026 ; même point pour les deux lieux du jeu). **La page n'a pas été rouverte aujourd'hui.** Ce n'est ni l'entrée ni le parking.
- **Région provisoire** : « הנגב הצפוני », comme dans le jeu et dans le cours (סיור « נגב צפוני »). La brochure, elle, écrit « בנגב המזרחי » : aucune correction de région n'est enregistrée. À confirmer.
- [Page officielle du parc](https://www.parks.org.il/reserve-park/%d7%92%d7%9f-%d7%9c%d7%90%d7%95%d7%9e%d7%99-%d7%aa%d7%9c-%d7%a2%d7%a8%d7%93/) lue le 12 décembre 2026 par l'outil de lecture web (lecture de machine) : inscription à l'avance, entrée fermée une heure avant la fermeture, chiens admis en laisse et muselés, accessibilité, camping de nuit, accès par la route 31 puis la route 2808. La fiche le reprend, avec les règles de la brochure (sentiers, pas de feu, bord de la falaise, eau). **Ni horaire ni tarif dans la fiche.**

### Vérifications

- Tests רט״ג : 63 sur 63 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Compteurs : 43 lieux, 56 documents associés, 52 fichiers de faits, 301 exercices, 102 documents prioritaires ; 4 sélections dans le Néguev nord (3 avant) ; 50 lieux dans le calque de la carte (48 avant) ; 194 documents reliés au jeu (inchangé).
- `npm test` : 275 réussis, 53 en échec, qui demandent un serveur PostgreSQL, absent de la session : **non exécutés ici**. `npm test` ne lance pas `tests/rtg-sites.test.mjs` : les tests רט״ג sont comptés à part, ci-dessus.
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis, les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglet résumé (haut de page vu en capture, texte entier relu), onglet guide (texte relu), écran d'accueil du quiz (vu en capture). Pas de défilement horizontal, aucune erreur JavaScript de page (seulement des fonds de carte refusés par le proxy). Les questions n'ont pas été jouées à l'écran, et la carte du jeu n'a pas été ouverte. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.
- **`main` fusionné dans la branche** pendant ce passage : la PR était en conflit sur `public/trails/trails.json` (fichier des sentiers, généré par un robot ; la branche en portait une copie plus ancienne). La version de `main` est gardée ; aucune fiche רט״ג n'est touchée. Les tests ci-dessus ont été lancés après cette fusion.

### Limites

Sélection partielle : le reste de la brochure n'est pas contrôlé. Les documents du cours ont été lus en texte seulement. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 12 décembre 2026, 2e passage — מכתש רמון

Passage automatique du 12 décembre 2026, vers 6 h 30 UTC. La PR #179 est ouverte : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **מכתש רמון**, brochure en hébreu `f5307c696ee8` (« ramon.pdf », 2 grandes pages) : la page 1 porte la présentation du makhtesh, les huit étapes de sa formation (conseil géologique : יואב אבני), la flore, la faune, les vestiges du passé et les règles de visite ; la page 2 porte le centre des visiteurs, la grande carte et les sites à visiter. **C'est la source de la fiche.**
- **Pas de lieu du jeu pour מכתש רמון** dans la carte d'examen : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu (le calque reste à 50 lieux). Le makhtesh existe seulement dans le calque de géologie.
- **Un lien automatique retiré** : la brochure apparaissait sous תל באר שבע (simple mention de Beer Sheva dans les routes ouvertes par les Britanniques). 193 documents reliés au jeu (194 avant).
- L'édition anglaise (`9613e8d5d341`, fichier de 2017) n'est pas une source de la fiche et n'a pas été lue.
- Le cours va à מצפה רמון les 16 et 17 décembre (« קמפוס נגב », d'après les tableaux d'organisation du Drive).

### Comment la source a été lue

- `static.parks.org.il` reste refusé par le proxy de la session. PDF lu : la **copie de la brochure officielle rangée dans la bibliothèque RTG du Drive** (`דפדפת מכתש רמון_f5307c.pdf`, 1 100 326 octets, 2 pages), téléchargée par le connecteur Drive ; **son SHA-256 est celui de l'inventaire**. Elle n'a pas été retéléchargée depuis parks.org.il aujourd'hui ; le workflow `rtg-text-out` n'a pas servi et `tools/rtg/text_out_ids.txt` n'a pas été modifié.
- Les deux pages ont été rendues en images. **Lus à l'écran, en agrandissement** : page 1, « מכתש רמון », « שלבים בהתפתחות מכתש רמון », « צומח », « חי » (le passage sur les onagres et le bouquetin), « שרידי העבר » (le passage sur les Nabatéens) ; page 2, « מרכז מבקרים רמון », « המנסרה », « עין סהרונים – חאן סהרונים ». **La grande carte de la page 2 n'a été vue qu'en vue d'ensemble** ; le reste de la page 2 et les règles de visite de la page 1 ont été lus en texte extrait.
- Le texte extrait de cette brochure est de l'hébreu normal. Un script a vérifié que chaque citation figure telle quelle dans le texte brut **et** dans le texte rangé par position de sa page, que chaque nom de station figure dans le texte de la page 2, et que chaque nombre publié figure dans le texte de sa page. Méthode notée `manual_read_of_rendered_official_pdf`.
- Nombres publiés, tous relus sur l'image de la page : 40 km, 9 km, 1 037 m, environ 100 mm, 1983, 14 onagres, 1964, 2003, environ 800 m.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Le plus grand des makhteshim du Néguev, centre de deux réserves (הר הנגב, מצוק הצינים) ; 40 km de long, jusqu'à 9 km de large ; הר רמון (1 037 m), le plus haut sommet du Néguev, au coin sud-ouest ; la crête fait partie de la ligne de partage des eaux : נחל צין, נחל נקרות et נחל פארן drainent plus de 90 % de la crête vers la mer Morte et la Arava, נחל ניצנה et נחל לוץ le reste vers la Méditerranée ; מצפה רמון, seule localité proche | 1 | « הוא מרכזן של שתי שמורות טבע גדולות » |
| Creusé dans un grand anticlinal asymétrique, קמר רמון ; huit étapes selon la brochure, **sans les âges** : grès (« תצורת חתירה ») en milieu continental, calcaires (« חבורת יהודה ») d'une mer peu profonde, plissement le long de la faille de Ramon, sommet de l'anticlinal tronqué après le retrait de la mer, puis soulèvement, inclinaison vers la Arava et érosion du grès tendre | 1 | « יצרה את מכתש רמון כפי שהוא מוכר כיום » |
| La région la plus riche en groupements végétaux de tous les déserts d'Israël ; climat de steppe en haut (hiver froid, parfois de la neige ; environ 100 mm par an), plus chaud et plus sec au fond ; אלה אטלנטית dans נחל אלות et נחל לוץ ; לענת המדבר ; אזובית הרמון, endémique ; שיטה סלילנית dans les oueds du makhtesh | 1 | « אזור הרמון הוא האזור העשיר והמגוון ביותר בחברות צומח » |
| L'onagre (פרא) réintroduit : 14 animaux de חי־בר יטבתה relâchés en 1983 ; premier grand animal rendu aux paysages du pays ; le bouquetin de Nubie sur les falaises, sauvé par la loi de 1964 | 1 | « בחרה רשות שמורות הטבע להשיב אל נופיו בעל חיים שנכחד » |
| Les Nabatéens, décrits comme marchands à partir du IVe siècle av. J.-C. ; une branche de « דרך הבשמים » traverse le makhtesh ; forts (חורבת קצרה, מצד נקרות), ח׳אן שער רמון près de עין סהרונים, tronçon de route avec bornes entre מעלה דקלים et מעלה מחמל, vers עבדת, חלוצה et עזה ; la route est déviée après l'annexion par Rome | 1 | « הדרך העתיקה שאחד מסעיפיה חצה את » |
| Conseil : le centre des visiteurs sert de porte d'entrée (mémorial d'Ilan Ramon, 2003 ; point d'information dans le hall) ; המנסרה : grès « cuit » à haute température, cristallisé en prismes, environ 800 m à l'ouest de la route ; à עין סהרונים, monter d'abord au fort, puis descendre à la source ; baignade interdite | 2 | « כשער כניסה למכתש רמון » |

Stations (noms de la page 2 ; la brochure ne numérote pas de stations) : מרכז המבקרים מכתש רמון ; המנסרה ; עין סהרונים. Les trois exercices s'appuient sur le repère 1, puis le repère 2, puis les repères 3, 4 et 5.

### Comparaison avec le cours (Drive)

Dix documents du cours lus dans le Drive (texte seulement) : la leçon 12 (`20260629 שיעור 12 גאולוגיה הידרולוגיה וטקטוניקה.docx`), deux résumés d'un élève des cours de géologie, le document de notions (`מושגים-גיאולוגיה-ענבר.docx`), le résumé « גאולוגיה וגאומורפולוגיה של ארץ ישראל » (2013, même enseignant), la leçon 10, « אזורי הארץ », la banque de questions de géologie, les leçons 16 et 19 (Nabatéens). Relus aussi, les contenus du cours déjà dans le dépôt (aide-mémoire, géologie, questions). **Non ouverts** : un gros fichier de résumés (29 Mo), deux présentations en anglais, un pptx et le document « סיור במכתשים » lié au résumé de 2013. Aucune fiche de contenu du « קמפוס נגב » n'a été trouvée.

Ils concordent avec la fiche : le plus grand des makhteshim, environ 40 km ; un makhtesh d'érosion dans un anticlinal ; grès tendre sous calcaire dur ; sommet tronqué, grès emporté vers la Arava après la naissance du rift ; המנסרה, grès « cuit » ; ח׳אן סהרונים, עבדת, חלוצה et עזה sur la route de l'encens. Le cours ne dit rien de la flore, des onagres, du bouquetin ni du centre des visiteurs.

**Écartés ou formulés avec prudence parce que les documents ne disent pas la même chose — à trancher par Lionel :**

- **Les âges en millions d'années.** Brochure : grès il y a 110 millions d'années, mer peu profonde 90–100, plissement 80, nouvelle mer 40–50, retrait de la mer 30, grands fleuves 10–20. Leçon 12 : le pays est sous la mer jusqu'à il y a 80 millions d'années, plissement de 85 à 35. Résumé d'élève : plissement à partir de 80. Aide-mémoire du cours : le makhtesh a l'âge du rift, environ cinq millions d'années. **La fiche donne l'ordre des étapes, sans aucun âge.** L'épaisseur des calcaires (500 m) n'est pas publiée non plus.
- **L'âge des roches les plus anciennes.** La brochure écrit 220 millions d'années en page 1 et environ 200 millions en page 2. **Non publié.**
- **Le nom de la crête.** Brochure et leçon 12 : « רכס רמון ». Aide-mémoire du cours : « רכס מחמל ». La fiche écrit « קמר רמון » et « הרכס שבו חתור המכתש ». La longueur de la crête (80 km) n'est pas publiée.
- **Le nom du rift.** La brochure écrit « השבר הסורי־אפריקני » ; le document de notions du cours dit que ce terme n'est pas exact (« טרנספורם ים המלח »). La fiche écrit « הבקע העמוק » et cite les mots de la brochure entre guillemets.
- **La cause de l'asymétrie.** Brochure : anticlinal asymétrique dès le plissement. Résumé de 2013 : les crêtes deviennent asymétriques quand le rift se forme. La fiche décrit l'asymétrie sans cause ; l'angle (environ 10°) n'est pas publié.
- **המנסרה.** Brochure : grès « cuit » à haute température. Cours : le grès est devenu du quartzite, cuit par des dykes magmatiques. La fiche garde les mots de la brochure.
- **Les dates des Nabatéens.** Brochure : route de Gaza « supposée » tracée au Ier siècle av. J.-C. ; mort d'Arétas IV en 40 ; Rabbel II, 71–106. Leçon 19 : « jusqu'au Ier siècle av. J.-C. les Nabatéens dominaient les routes du commerce », fin de l'autonomie en 105. Aide-mémoire : עבדת fondée au IIIe siècle av. J.-C. comme station de la route. **La fiche ne garde que le IVe siècle av. J.-C. et la déviation de la route après l'annexion, sans année.**
- **Le nombre d'onagres.** Dans la brochure, la phrase est coupée (« מגיע עתה כעבור 20 שנה ») ; elle donne ensuite environ 100 pour tout le Néguev. **Non publié.**

Non repris non plus : la préhistoire et ses dates, les âges du bronze, David et Salomon (« השלטון הישראלי בנגב התבסס בימי המלך דוד », affirmation de la brochure seule), l'époque byzantine, la conquête arabe, le Mandat et l'opération עובדה, la liste des animaux par origine, גן לאומי צבעי מכתש רמון, בורות לוץ, בור חמת, קרני רמון, הר גמל, la réserve de ciel étoilé (2017), les campings, les horaires du centre et les téléphones.

### Carte et conditions pratiques

- Point de référence : 30.57861, 34.81778 — [Makhtesh Ramon](https://en.wikipedia.org/wiki/Makhtesh_Ramon), lu le 12 décembre 2026 par l'outil de lecture web sur une copie de la page datée du 9 novembre 2026. C'est aussi le point déjà enregistré dans le jeu (calque de géologie). Le makhtesh est très long : ce point n'est ni le centre des visiteurs, ni une entrée, ni un parking. (La page de Wikipédia en hébreu n'a pas pu être ouverte.)
- Région : « הנגב הדרומי », comme עבדת et עין עבדת (la brochure parle de « הר הנגב »). Le classement automatique « חיפה והכרמל » est corrigé dans `content/rtg/corrections.json`. À dire si Lionel préfère un autre rangement.
- [Page du centre des visiteurs](https://www.parks.org.il/reserve-park/ramon-mm/) lue le 12 décembre 2026 par l'outil de lecture web (lecture de machine, copie du 11 décembre) : visite du centre sur inscription à l'avance, dernier départ une heure avant la fermeture, chiens interdits, accessibilité, accès par la route 40. La fiche le reprend, avec les règles de la brochure (carte, cinq litres d'eau par personne et par jour, crues, sentiers balisés, fossiles, feu et nuit seulement dans les campings autorisés). **Ni horaire ni tarif dans la fiche** (la brochure et la page en donnent).

### Vérifications

- Tests רט״ג : 64 sur 64 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Compteurs : 44 lieux, 57 documents associés, 53 fichiers de faits, 304 exercices, 102 documents prioritaires ; 4 sélections dans le Néguev sud (3 avant) ; 50 lieux dans le calque de la carte (inchangé) ; 193 documents reliés au jeu (194 avant).
- `npm test` : 275 réussis, 53 en échec, qui demandent un serveur PostgreSQL, absent de la session : **non exécutés ici**.
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis, les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglet résumé (haut de page vu en capture, texte relu), onglet guide (texte relu), onglet d'entraînement (écran d'accueil, texte seulement). Pas de défilement horizontal, aucune erreur JavaScript de page (seulement des fonds de carte refusés par le proxy). Une première rédaction (« עד 9 קילומטרים ») était prise pour une date par l'encadré des dates : reformulée (« עד כדי 9 », les mots de la brochure). Les questions n'ont pas été jouées à l'écran. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle : le reste de la brochure n'est pas contrôlé, et la carte de la page 2 n'a pas été lue en détail. Les documents du cours ont été lus en texte seulement, et plusieurs n'ont pas été ouverts. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 12 décembre 2026, 3e passage — מנזר אבתימיוס

Passage automatique du 12 décembre 2026, vers 11 h 30 UTC. La PR #179 est ouverte : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **מנזר אבתימיוס (ח׳אן אלאחמר)**, brochure en hébreu `7dc9a6404a54` (2 pages) : la page 1 porte le plan du monastère avec sa légende (huit numéros), la vie d'אבתימיוס, l'histoire du monastère et la description des vestiges ; la page 2 porte la suite sur l'eau, le chapitre « נזירות מדבר יהודה », les consignes de sécurité et la couverture. **C'est la source de la fiche.**
- **À savoir sur la source.** La brochure est celle que רשות הטבע והגנים donne sur la page officielle du lieu (« מנזר אותימיוס ») ; mais, d'après sa page 2, elle a été **éditée par קצין מטה ארכיאולוגיה (המינהל האזרחי לאזור יהודה ושומרון)**, comme d'autres « דפדפות יו״ש ». Si Lionel ne veut pas de ces brochures comme source, il suffit de le dire.
- Le nom : « אבתימיוס » dans la brochure, « אותימיוס » sur le site de רט״ג et dans la leçon 20 du cours. La fiche garde l'orthographe de la brochure.
- **Pas de lieu du jeu pour ce monastère** dans la carte d'examen : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu (le calque reste à 50 lieux). Le document n'avait aucun lien automatique : 193 documents reliés au jeu, inchangé.
- Aucune autre édition de cette brochure dans la bibliothèque.

### Comment la source a été lue

- `static.parks.org.il` reste refusé par le proxy de la session. PDF lu : la **copie de la brochure rangée dans la bibliothèque RTG du Drive** (`דפדפת מנזר אבתימיוס_7dc9a6.pdf`, 2 979 554 octets, 2 pages), téléchargée par le connecteur Drive ; **son SHA-256 est celui de l'inventaire**. Elle n'a pas été retéléchargée depuis parks.org.il aujourd'hui ; le workflow `rtg-text-out` n'a pas servi et `tools/rtg/text_out_ids.txt` n'a pas été modifié.
- **Le PDF est un scan : il n'a pas de couche de texte.** Les deux pages ont été rendues en images (200 points par pouce) et **tous les blocs de texte ont été lus à l'écran, en agrandissement** : les deux colonnes de la page 1, la légende du plan, les trois colonnes de la page 2. **Le plan du monastère n'a été vu qu'en vue d'ensemble.**
- Pour le contrôle par script, le texte a été tiré des images par reconnaissance de caractères (tesseract, hébreu). Chaque citation figure telle quelle dans ce texte, sur sa page. Deux noms de stations aussi ; le troisième, « שער הכניסה », **n'est contrôlé que sur l'image** (la reconnaissance abîme sa première lettre, collée au numéro cerclé). Méthode notée `manual_read_of_rendered_official_pdf`.
- Nombres publiés, tous relus sur l'image de la page : 377, 405, 428, 473, 7 mai 482, trois ans, 660, 1106–1108, XIIe et XIIIe siècles (écrits « יב׳ » et « יג׳ » dans la brochure), 65 × 54 m, trois voûtes, 4 citernes, six jours, 330, début du Ve siècle, deux voûtes en berceau.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Le monastère porte le nom du moine arménien אבתימיוס, l'un des pères du monachisme du désert de Judée à l'époque byzantine ; né en Arménie en 377, arrivé dans le pays en 405 ; avec d'autres moines, plusieurs monastères, dont un cénobe sur les falaises de נחל אוג (דיר מוכליך) ; en 428, une laure ici, à מישור אדומים ; mort en 473, enterré au monastère | 1 | « כאן, במישור אדומים, מנזר מתבודדים (לאורה) והתגורר במקום יחד עם » |
| Ses disciples : מארטיריוס (monastère à son nom, aujourd'hui au centre de מעלה אדומים) et אליאס (monastère à Jéricho), tous deux plus tard patriarches de Jérusalem ; le 7 mai 482, la laure devient un cénobe ; les os d'אבתימיוס sont transférés dans la crypte ; trois ans de travaux ; « חיי אבתימיוס » de קירילוס מסקיתופוליס ; **selon קירילוס**, des morceaux de « la vraie croix » étaient gardés dans l'église | 1 | « הפך המנזר של אבתימיוס ממנזר מתבודדים » |
| Le monastère continue après la conquête arabe ; **sans doute** touché par un séisme en 660, puis restauré ; actif jusque vers les croisades ; l'higoumène russe Daniel (1106–1108) le dit ruiné et abandonné ; restauré par les Croisés au XIIe siècle ; khan à partir du XIIIe siècle, abandonné à l'époque ottomane | 1 | « המנזר שוקם והמשיך לשמש כמנזר נוצרי פעיל עד סמוך למסעי הצלב » |
| Les vestiges : grand monastère (65 × 54 m) entouré d'un mur, entrée au nord ; cour dallée ; au sud, **sans doute** une hôtellerie de pèlerins ; au sud-est, l'église, bâtie sur trois voûtes ; l'église byzantine n'est pas conservée (dernier état : époques arabe et croisée) ; crypte au centre, où אבתימיוס est **sans doute** enterré ; l'eau, condition de vie des monastères du désert ; 4 citernes géantes | 1 | « שהוקמה על שלושה קמרונות בכדי להגביה » |
| Le monachisme du désert de Judée : le nord du désert, « מדבר ירושלים », devient un centre ; la laure (« שביל » : six jours seul, réunion une fois par semaine, en général le dimanche) et le cénobe (vie commune, discipline) ; חריטון fonde פארן en 330 **selon la brochure** ; au début du Ve siècle, l'arrivée d'אבתימיוס renforce le mouvement | 2 | « מנזר מסוג זה נקרא לאורה (שביל) » |
| Conseil : la plus grande citerne, à l'est (deux voûtes en berceau parallèles ; bassin de décantation et canaux au nord) ; **il semble** qu'une « אנטיליה » (roue tournée par une bête, chaîne de seaux de terre cuite) montait l'eau vers le bassin du sud ; consignes : ne pas abîmer ni graver les vestiges, ne rien ramasser, rester sur les sentiers | 2 | « קמרונות חביתיים המקבילים זה » |

Stations (numéros de la légende du plan, page 1) : 2 שער הכניסה ; 6 הכנסייה ; 8 מאגר המים התת קרקעי. Les trois exercices s'appuient sur le repère 1, puis les repères 2 et 5, puis les repères 3 et 4.

### Comparaison avec le cours (Drive)

Trois documents du cours lus dans le Drive (texte seulement) : la leçon 20 (`20260824 שיעור 20 תקופה רומית מאוחרת ביזנטית.docx`, chapitre « נזירות »), l'enregistrement « נצרות – קהילות נוצריות » (`20261010 …docx`) et le texte de guidage `180-16- נחל פרת.docx`. Relus aussi, les contenus du cours déjà dans le dépôt (questions de רישוי sur le christianisme, questions du campus sur l'époque byzantine, aide-mémoire sur נחל פרת). **Non ouverts** : trois gros documents « התקופה הרומית התיכונה והמאוחרת » (plus d'un Mo chacun), « הר שאול.docx » et un fichier de questions. **Aucun document du cours ne porte sur le monastère lui-même.**

Ils concordent avec la fiche : אותימיוס, l'un des pères du monachisme du désert de Judée, au Ve siècle ; ses vestiges à מישור אדומים, monastère qui n'est plus actif ; מרטיריוס à מעלה אדומים ; la laure (isolement la semaine, prière commune le dimanche) et le cénobe (vie commune) ; חריטון à עין פרת en 330 (« לפי המסורת » dans l'aide-mémoire).

**Écartés parce que la brochure se contredit elle-même — à trancher par Lionel :**

- **Le début des fouilles.** Page 1 : en 1928, par le chercheur צ׳יטי (D. J. Chitty). Page 2 : « בשנות השבעים ». **Aucune date de fouille n'est publiée.**
- **Le siècle des conquêtes.** Page 1 : la conquête arabe « באמצע המאה ה־ז׳ ». Page 2 : la conquête par les Perses puis par les musulmans « בתחילת המאה ה־ו׳ ». La fiche écrit « אחרי הכיבוש הערבי », sans siècle.
- **L'âge d'אבתימיוס.** La brochure écrit qu'il arrive « בן 29 » et meurt « בגיל 97 » ; avec ses propres années (377, 405, 473), on trouve 28 et 96. **La fiche donne les années, pas les âges.**

À savoir aussi : la page de Wikipédia en anglais (d'où vient le point de la carte) date la fondation de la laure de 420 ; la brochure et la carte des antiquités du jeu disent 428. La fiche garde 428, « לפי העלון ».

Non repris non plus : הילאריון et l'année 329 (« les premiers monastères du pays », affirmation de la brochure seule), les ermites et le mot « הרמיטאז׳ », la liste des autres monastères (מר סבא, גראסימוס, סנט ג׳ורג׳), תיאודוסיוס et סבאס, l'impératrice אבדוקיה, Justinien et la lutte contre les Samaritains, les noms des auteurs et de ceux qui ont payé les travaux.

### Carte et conditions pratiques

- Point de référence : 31.79222, 35.33611 — [Monastery of Euthymius](https://en.wikipedia.org/wiki/Monastery_of_Euthymius), lu le 12 décembre 2026 par l'outil de lecture web sur une copie de la page datée du 4 septembre 2026. Le calque des antiquités du jeu a un point tout proche (31.79225, 35.33629, OpenStreetMap). Ce n'est ni l'entrée ni le parking.
- Région : « מדבר יהודה וים המלח » (la brochure range le monastère parmi ceux du désert de Judée, à מישור אדומים). Le classement automatique « כלל ארצי או סיווג לבדיקה » est corrigé dans `content/rtg/corrections.json`.
- [Page officielle du lieu](https://www.parks.org.il/reserve-park/%d7%9e%d7%a0%d7%96%d7%a8-%d7%90%d7%95%d7%aa%d7%99%d7%9e%d7%99%d7%95%d7%a1/) lue le 12 décembre 2026 par l'outil de lecture web (lecture de machine ; la page se dit mise à jour le 22 mars 2026) : ouvert seulement sur rendez-vous, pour des groupes de 30 personnes ou plus, à réserver au moins 48 heures avant ; chiens admis en laisse et muselés ; pas de feu ; accessibilité ; accès par la route 1 (feu de מישור אדומים, vers la zone industrielle). La fiche le reprend, avec les consignes de la brochure. **Ni horaire, ni tarif, ni téléphone dans la fiche.**

### Vérifications

- Tests רט״ג : 65 sur 65 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Compteurs : 45 lieux, 58 documents associés, 54 fichiers de faits, 307 exercices, 102 documents prioritaires ; 3 sélections dans le désert de Judée (2 avant) ; 50 lieux dans le calque de la carte (inchangé) ; 193 documents reliés au jeu (inchangé).
- `npm test` : 275 réussis, 53 en échec, qui demandent un serveur PostgreSQL, absent de la session : **non exécutés ici**.
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis, les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglet résumé (haut de page vu en capture, texte entier relu), onglet guide (texte relu), écran d'accueil de l'entraînement (vu en capture). Pas de défilement horizontal, aucune erreur JavaScript de page (seulement des fonds de carte refusés par le proxy). L'encadré des dates ne prend aucune mesure pour une date. Les questions n'ont pas été jouées à l'écran. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle : le reste de la brochure n'est pas contrôlé, et le plan n'a pas été lu en détail. Le contrôle des citations par script repose sur une reconnaissance de caractères, pas sur un texte d'origine. Les documents du cours ont été lus en texte seulement, et plusieurs n'ont pas été ouverts. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 12 décembre 2026, 4e passage — עין פרת

Passage automatique du 12 décembre 2026, vers 12 h 40 UTC. La PR #179 est ouverte : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **שמורת טבע עין פרת**, brochure en hébreu `ff33a1e19a72` (2 pages, « ברוכים הבאים לשמורת טבע עין פרת ») : la page 1 porte l'introduction, l'eau du נחל, les vestiges, la végétation, les autres sentiers, les règles et les heures ; la page 2 porte les animaux, les monastères, l'accès et les trois parcours. **C'est la source de la fiche.**
- **Pas de lieu du jeu pour עין פרת** dans la carte d'examen : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu (le calque reste à 50 lieux).
- **Un lien automatique retiré.** La brochure était rattachée au lieu « קומראן » de la carte, parce qu'elle cite « פארק (גן לאומי) קומראן » dans sa liste « אתרים נוספים בקרבת מקום ». Ce n'est pas une source sur Qumran : le lien est retiré dans `content/rtg/corrections.json` (192 documents reliés au jeu, 193 avant). La fiche de Qumran n'est pas touchée.
- L'édition anglaise (`75634f93b441`) et le plan de toute la réserve de נחל פרת (`4f493ca84e2d`, page « ואדי קלט » du site) ne sont pas des sources de la fiche.

### Comment la source a été lue

- Aucune copie de la brochure dans le Drive : ni dans la bibliothèque RTG (elle n'est que dans `RTG_Partie_11_sur_14.zip`), ni dans le Drive du cours (recherches par titre : « עין פרת », « נחל פרת », « פרת », « קלט », « ff33a1 »). Moyen utilisé : **le workflow `rtg-text-out`** (`tools/rtg/text_out_ids.txt` = `ff33a1e19a72`, exécution 48973905545). Il a téléchargé le PDF depuis parks.org.il aujourd'hui (1 929 277 octets, 2 pages) et ne l'accepte que si **son SHA-256 est celui de l'inventaire** : c'est le cas.
- **Lu en texte extrait seulement, pas en image.** Le PDF gardé par le workflow n'est pas téléchargeable depuis la session (stockage refusé par le proxy). Trois formes du texte ont été lues : le texte brut, le texte rangé par position des lettres, et ce même texte par blocs. **Le plan de la réserve et les photos n'ont pas été vus.** Le texte est de l'hébreu normal ; seuls les nombres changent de place dans le texte brut. Méthode notée `manual_read_of_extracted_official_pdf_text`.
- Chaque citation figure dans le texte brut de sa page et dans le texte par blocs (contrôle par script), les trois noms de stations aussi. Nombres publiés, tous retrouvés dans les deux formes : 28 km, 770 m, 395 m, environ 1 500 m³ par jour, 1970, IIe siècle avant l'ère commune, 1919, Josué 18, 23, IVe siècle, 330, 614, années 1990, environ 500 m.
- Deux limites de lecture. La phrase sur les moines qui se retrouvent « בימי שבת וראשון » finit en bas d'une colonne, et le mot « לתפילה » ouvre le bloc suivant : le raccord est fait d'après le texte, sans voir la page. Les versets de Jérémie (13, 3–5) en tête de brochure sortent abîmés (voyelles) : la fiche les décrit, elle ne les cite pas.
- La brochure porte la mention « 3.18 » (sans doute mars 2018).

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| עין פרת (עין פארה), la plus grande des trois sources principales, qui coulent toute l'année ; elle donne son nom au נחל ; les deux autres : עין מבוע et עין קלט ; trois tronçons aux noms arabes (ואדי פארה, ואדי פוואר, ואדי אל־קלט) ; le נחל traverse le nord du désert de Judée, de Jérusalem à Jéricho, sur 28 km, de 770 m au-dessus de la mer à 395 m au-dessous ; canyons et falaises dans le calcaire ; les versets de Jérémie 13 en tête de brochure | 1 | « נחל פרת זורם לכל רוחבו של צפון מדבר יהודה, מירושלים ליריחו » |
| Pourquoi les sources sont abondantes : la pluie des monts de Judée s'infiltre et coule vers l'est depuis la ligne de partage des eaux (נווה אילן – רמת רזיאל) ; l'eau sort là où la suite des couches est coupée ; עין פרת jaillit dans un bassin naturel, environ 1 500 m³ par jour ; plus bas, עין מבוע (עין פוואר) et עין קלט ; végétation d'eau, poissons, mollusques | 1 | « עין פרת נובע אל תוך בריכה טבעית בסלע » |
| L'ouvrage d'eau des Britanniques : pompage, bassins de décantation et de filtrage, pompe électrique vers Jérusalem (nord et est de la ville) ; arrêt du pompage en 1970, quand Jérusalem-Est reçoit l'eau des sources du Yarkon ; restes des stations de pompage et du tuyau ; la station centrale, rénovée, abrite les bureaux de la réserve **selon la brochure** ; le bois d'eucalyptus planté par les Britanniques | 1 | « בנו הבריטים. הם שאבו את מי המעיינות, העבירו אותם בסדרה » |
| Les vestiges : aqueduc en éléments de pierre taillée, de l'époque hasmonéenne (IIe siècle avant l'ère commune), vers les « ארמונות החורף » des Hasmonéens près de Jéricho ; utilisé aux époques romaine et byzantine ; au VIIe siècle, un large conduit en tuyaux de terre cuite sur ses fondations ; en 1919, un aqueduc en béton de la famille אל־חוסייני ; le tell חורבת פארה (Bronze ancien : tessons, grande muraille, zone de tombes) ; **il a été proposé** d'y voir « הפרה » de Benjamin (Josué 18, 23) ; moulins à eau | 1 | « אמת מים הבנויה מחוליות אבן מסותתות, שנבנתה בתקופה » |
| Les monastères : ce qui attire les moines (Jérusalem toute proche, grottes près des sources, forteresses abandonnées) ; des ermites isolés à la vie commune ; מנזר פארן, « ראשון המנזרים של מדבר יהודה » ; חריטון, né en Asie Mineure, pèlerin au début du IVe siècle ; **selon la tradition chrétienne**, les brigands, la grotte, le serpent et le vin ; fondé en 330 **selon la brochure** ; réunion le samedi et le dimanche ; les Perses en 614 ; l'Église russe ; abandon dans les années 1980 ; le moine אנופרי dans les années 1990 | 2 | « ייסד אותו הנזיר המפורסם חריטון, שהקים עוד שני מנזרים באזור » |
| Conseil : le parcours court en boucle vers le monastère et la source (environ 500 m, une demi-heure à une heure) : sentier bleu, station de pompage rénovée, escalier du monastère (visite sur rendez-vous), aqueduc de terre cuite et moulin, « מערת השבר », « מערת הענבל », puis עין פרת, source la plus haute, limite ouest de la zone ouverte ; règles : grottes interdites (tiques), ne pas boire l'eau, pêche interdite, sentiers seulement, pas de feu | 2 | « הגענו אל עין פרת, הנביעה העליונה בנחל » |

Stations (parcours court, page 2 ; elles ne sont pas numérotées dans la brochure) : בית המשאבות ; מנזר פארן ; עין פרת. Les trois exercices s'appuient sur le repère 1, puis les repères 2, 3 et 4, puis le repère 5 et le conseil.

### Comparaison avec le cours (Drive)

Lu dans le Drive (texte seulement) : le texte de guidage `180-16- נחל פרת.docx`. Relus aussi, les contenus du cours déjà dans le dépôt : l'aide-mémoire sur עין פארה (`content/ezer/out/out-4.json`, `ez093`), le récit de route du סיור des monts de Judée (`content/exam/jerusalem_hills.src.json`), les questions de רישוי sur le christianisme. **Non rouverts à ce passage** : la leçon 20 (lue au passage précédent pour מנזר אבתימיוס) et les gros documents sur l'époque byzantine.

Ils concordent avec la fiche : les trois sources (עין פארה, עין פואר, עין קלט) ; l'eau qui s'infiltre dans les monts de Judée et ressort ici ; l'aqueduc hasmonéen en éléments de pierre, vers la région de Jéricho ; la station de pompage des Britanniques pour monter l'eau à Jérusalem, aujourd'hui entrée de la réserve ; les restes d'un moulin ; חירבת פארה ; חריטון en 330 (« לפי המסורת » dans l'aide-mémoire) ; la laure de פארן (seuls la semaine, ensemble à la fin de la semaine).

**Écarté parce que les documents du cours ne sont pas d'accord entre eux — à trancher par Lionel :**

- **L'année du début du pompage vers Jérusalem.** La brochure : « משנת 1927 ». Le récit de route du סיור : עין פרת 1927, עין פואר 1931. Le résumé de l'enregistrement du même סיור : 1926–1928 (contradiction déjà notée dans `jerusalem_hills.src.json`). **La fiche dit que les Britanniques ont construit l'ouvrage, sans année de début** ; elle garde 1970 pour l'arrêt.

À savoir aussi :

- Le texte de guidage du cours dit que מנזר פארן fut « המנזר הראשון בעולם » en laure ; la brochure dit « ראשון המנזרים של מדבר יהודה ». La fiche reprend les mots de la brochure.
- La page de Wikipédia en anglais sur Wadi Qelt date la laure de la fin du IIIe siècle ; la brochure, celle de מנזר אבתימיוס et le cours disent 330. La fiche garde 330, « לפי העלון ».
- « במאה השביעית » (le conduit de terre cuite) : la brochure ne précise pas l'ère ; la fiche non plus.

Non repris non plus : l'idée que le lieu soit אפרת, près de la « מצבת קבורת רחל » (« קובור בני איסראיל ») — la phrase de la brochure n'est pas claire, alors que le cours en parle ; le tracé de l'aqueduc de 1919 ; le nombre de moines qui vivent aujourd'hui au monastère, leur mode de vie et la tombe de חריטון (état de 2018, qui peut avoir changé) ; les chapitres sur les plantes et les animaux ; le parcours long vers תל פארה (חורבת אבו־עוס, בריכת התמר, « מתקן פארשל ») ; les autres sentiers ; l'accès ; les heures et les téléphones.

### Carte et conditions pratiques

- Point de référence : 31.83391, 35.30138 — **la source עין פרת dans OpenStreetMap** (nœud 6575574085, avec l'étiquette Wikidata Q66023141), tel qu'il est déjà dans le calque « רחצה » du jeu (`public/swim/swim.json`). Lu dans le fichier du jeu ; la page d'OpenStreetMap n'est pas accessible depuis la session. Les pages de Wikipédia lues aujourd'hui (« Ein Farah », « Wadi Qelt », en anglais) ne donnent pas de coordonnées, et les pages en hébreu n'ont pas pu être ouvertes. **Nouveau : `www.openstreetmap.org` est ajouté à la liste des sources de coordonnées admises dans `tests/rtg-sites.test.mjs`** (elle n'avait que Wikipédia, עמוד ענן et la מועצה de עמק חפר). À dire si Lionel préfère une autre source. Ce n'est ni l'entrée ni le parking : c'est la source, au bout ouest de la zone ouverte.
- Région : « מדבר יהודה וים המלח » (la brochure : le נחל traverse le nord du désert de Judée). Le classement automatique « מישור החוף » est corrigé dans `content/rtg/corrections.json`.
- [Page officielle du lieu](https://www.parks.org.il/reserve-park/%d7%a9%d7%9e%d7%95%d7%a8%d7%aa-%d7%98%d7%91%d7%a2-%d7%a0%d7%97%d7%9c-%d7%a4%d7%a8%d7%aa-%d7%a2%d7%99%d7%9f-%d7%a4%d7%a8%d7%aa/) lue le 12 décembre 2026 par l'outil de lecture web (lecture de machine) : depuis le 1er janvier 2026, entrée sur inscription préalable seulement ; entrée par le village de עלמון (ענתות) ; chiens en laisse et muselés ; ni feu ni barbecue (un réchaud pour l'eau du café, près des bancs du bois seulement) ; baignade des pieds aux endroits permis, pas de maître-nageur à בריכת התמר (1,2 m) ; parcours fermés les jours de forte chaleur ou de risque de crue ; accessibilité ; **des sentiers fermés plus bas dans le נחל (vers עין מבוע et עין קלט) à cause d'une pollution de l'eau** — la fiche renvoie à la page officielle pour le détail ; visite de מנזר פארן sur rendez-vous seulement, tenue correcte. La fiche le reprend, avec les règles de la brochure. **Ni horaire, ni tarif, ni téléphone dans la fiche.**

### Vérifications

- Tests רט״ג : 66 sur 66 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Compteurs : 46 lieux, 59 documents associés, 55 fichiers de faits, 310 exercices, 102 documents prioritaires ; 4 sélections dans le désert de Judée (3 avant) ; 50 lieux dans le calque de la carte (inchangé) ; 192 documents reliés au jeu (193 avant : le lien vers Qumran est retiré).
- `npm test` : 275 réussis, 53 en échec, qui demandent un serveur PostgreSQL, absent de la session : **non exécutés ici**.
- `tests/rtg-browser.mjs` : relancé ; les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main` ; le reste réussit.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglet résumé (haut de page vu en capture, texte entier relu), onglet guide et écran d'entraînement (texte relu). Pas de défilement horizontal, aucune erreur JavaScript de page (seulement des fonds de carte refusés par le proxy). L'encadré des dates ne reconnaît pas « לפסה״נ » : la fiche écrit « לפני הספירה » pour que le IIe siècle ne s'affiche pas sans son ère. Les questions n'ont pas été jouées à l'écran. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle : le reste de la brochure n'est pas contrôlé. **La brochure n'a été lue qu'en texte extrait** : ni la mise en page, ni le plan, ni les photos n'ont été vus. La brochure date sans doute de 2018. Un seul document du cours a été relu dans le Drive à ce passage. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 12 décembre 2026, 5e passage — יער יהודיה

Passage automatique du 12 décembre 2026, vers 17 h 25 UTC. La PR #179 est ouverte : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **שמורת טבע יער יהודיה**, brochure en hébreu `331a9d546a1e` (2 pages) : la page 1 porte le Golan, la réserve, la forêt, les animaux, le pâturage, les נחלים, les antiquités, la protection de la nature et les règles ; la page 2 porte les onze parcours (א à יא). **C'est la source de la fiche.** Le titre « שמורת טבע יער יהודיה » est en page 1 et en tête de la page 2 ; le lieu était « לא זוהה » dans l'inventaire.
- **Pas de lieu du jeu pour יער יהודיה** dans la carte d'examen : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu (le calque reste à 50 lieux). La brochure n'avait aucun lien automatique.
- Les livrets pour enfants (`77617f233e92`, `ce281dd551f4`, `da5fcaea7e5d`) et la brochure anglaise de גמלא (`5f3dda0a6f30`) ne sont pas des sources de la fiche. **גמלא n'a pas de fiche à elle** : la brochure de יער יהודיה en parle (parcours א, entrée payante à part), et la fiche le reprend en trois phrases.

### Comment la source a été lue

- Aucune copie de la brochure dans le Drive : ni dans la bibliothèque RTG (seulement dans `RTG_Partie_12_sur_14.zip`), ni dans le Drive du cours (recherches par titre « יהודיה », « yahudiya », « yehudiya », « 331a9d », et par contenu « זוויתן », « בריכת המשושים », « יער יהודיה »). Moyen utilisé : **le workflow `rtg-text-out`** (`tools/rtg/text_out_ids.txt` = `331a9d546a1e`, exécution 49003562199). Il a téléchargé le PDF depuis parks.org.il aujourd'hui (917 433 octets, 2 pages) et ne l'accepte que si **son SHA-256 est celui de l'inventaire** : c'est le cas.
- **Lu en texte extrait seulement, pas en image.** Trois formes du texte : brut, rangé par position des lettres, et par blocs. **Le plan de la réserve et les photos n'ont pas été vus.** Le texte est de l'hébreu normal (malgré `quality` 0,21 dans l'inventaire) ; seuls les nombres changent de place dans le texte brut. Méthode notée `manual_read_of_extracted_official_pdf_text`.
- Chaque citation et chaque nom de station figure dans le texte brut de sa page et dans le texte par blocs (contrôle par script). Nombres publiés, retrouvés dans les deux formes : 1 000 m, 330 m, 66 km², 10 %, XIXe siècle, 1967, 67, 1968, VIe siècle, 3 à 4 litres.
- La brochure n'est pas datée.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Le Golan : plateau de basalte incliné vers le sud (de 1 000 m au nord à 330 m au sud) ; l'eau part surtout vers l'ouest ; trois parties (nord, sud, et le Golan central où se trouve la réserve) ; ce qui distingue chacune ; les plaines pour l'homme et le pâturage, les lits des נחלים et la forêt pour la réserve, d'où des limites qui suivent les נחלים | 1 | « הגולן ובתווך – הגולן התיכון, שבו שוכנת שמורת יער יהודיה. » |
| La réserve : 66 km² **selon la brochure**, troisième du pays méditerranéen en Israël ; une unité de paysage entière (forêt, נחלים, antiquités) ; la carte comparée à la main gauche (דליות et גמלא, עיט, יהודיה, זוויתן, משושים ; קצרין ; בקעת בית ציידה) ; six נחלים qui coulent toute l'année ; comment naissent les canyons et les cascades ; les dolmens (IIIe millénaire avant l'ère commune) | 1 | « בשמורה שישה נחלים המושכים מים כל ימות השנה » |
| La forêt : אלון התבור, forêt claire (10 % de couvert), « יער־פארק » ; arbres de huit mètres ; les autres arbres ; les coupes de la fin du XIXe siècle pour le gouvernement ottoman ; pourquoi les arbres poussent contre les tas de pierres (glands, humidité, herbes, incendies) | 1 | « תופעה בולטת בנוף היא היצמדותם של העצים לגלי אבנים שנאספו » |
| Les נחלים et les parcours : ברכת המשושים (colonnes de basalte à six côtés) ; נחל יהודיה עליון ; זוויתן haut (« ברכות משושי הזויתן »), bas (עין נטף) et moyen (canyon étroit : nageurs et descente en rappel, en été seulement, inscription obligatoire) ; les floraisons | 2 | « בנחל משושים, עמודי בזלת » |
| Les antiquités : כפר יהודיה (village juif ancien dans un village syrien abandonné ; décors d'un grand bâtiment public, dont une menorah à cinq branches et un linteau au פך שמן, au musée de קצרין) ; גמלא (fin du Second Temple, guerre contre les Romains en 67, détruite et jamais repeuplée, Josèphe, découverte en 1968) ; דיר קרוח (pressoir de l'époque du Talmud, monastère byzantin, église du VIe siècle) | 2 | « כאן יישוב יהודי, כפי שמעידים » |
| Conseil : depuis 1967, beaucoup de promeneurs ont perdu la vie dans les נחלים de la réserve ; les règles à rappeler au groupe (sentiers balisés, ne pas s'asseoir sous les falaises, finir avant la nuit, pas de נחל après une longue pluie, 3 à 4 litres d'eau, ne pas boire l'eau, saut interdit dans les bassins, pas de feu) | 1 | « הרחצה בבריכות על אחריות המטייל. הקפיצה לבריכות אסורה » |

Stations (titres de parcours de la page 2) : כפר יהודיה ; נחל יהודיה עליון ; ברכת המשושים. Les trois exercices s'appuient sur le repère 1, puis les repères 3 et 2, puis les repères 5 et 4 et le conseil.

### Comparaison avec le cours (Drive)

Lu dans le Drive (texte seulement) : le résumé du campus `גולן וחרמון-חורחה.docx` (parties « שמורת טבע גמלא », « מעין קשתות לשמורת גמלא », « יער אודם »). Recherche dans les contenus du cours déjà dans le dépôt (`content/exam`, `content/ezer`, `content/tours`) : rien sur יער יהודיה, זוויתן ou משושים. **Le cours n'a pas de document sur la réserve de יהודיה elle-même.**

Il concorde avec la fiche : גמלא détruite en 67 pendant la Grande Révolte, retrouvée en 1968 ; דיר קרוח, village de l'époque byzantine ; le sol pierreux du centre du Golan, bon pour le pâturage et non pour la culture ; les réservoirs du Golan et l'accord pour laisser couler de l'eau dans les נחלים ; « יער פארק ».

**Écarté parce que la brochure se contredit elle-même — à trancher par Lionel :**

- **La hauteur de מפל גמלא et celle de מפל זוויתן.** La brochure écrit que מפל גמלא est « המפל האיתן הגבוה ביותר בישראל » et qu'il mesure **15 m** ; et que מפל זוויתן « נישא לגובה של **72** מטר ». Les deux nombres ne vont pas ensemble. Les deux formes du texte extrait donnent bien 15 et 72 : ce n'est pas une erreur de lecture d'ici, mais peut-être des chiffres imprimés à l'envers dans la brochure. **La fiche ne donne aucune hauteur de cascade et ne dit pas laquelle est la plus haute.** À vérifier par Lionel.

À savoir aussi :

- **Surface de la réserve.** La brochure : 66 km². La page de Wikipédia en anglais « Yehudiya Forest Nature Reserve » : 134 km² pour la réserve et 66 km² pour la forêt. La fiche garde le nombre de la brochure, avec « לפי העלון ».
- **כפר יהודיה.** La page 1 de la brochure parle de « שרידים של בתי כנסת מתקופת התלמוד », la page 2 de décors « ממבנה ציבורי גדול ». La fiche reprend les mots de la page 2.
- **Chiens.** La brochure les autorise en laisse (sauf à גמלא) ; la page officielle d'aujourd'hui dit « כניסת כלבים אסורה ». La fiche ne reprend pas la règle de la brochure ; l'encadré pratique donne celle de la page officielle.
- Le nom du chef des fouilles de גמלא (« שמריה גוטמן » dans la brochure, « שמריהו גוטמן » dans le résumé du cours) n'est pas dans la fiche.

Non repris non plus : la surface de la forêt (20 et 15 km²) ; les durées, les niveaux de difficulté et les numéros de balisage des parcours (brochure sans date ; plusieurs parcours sont fermés ou modifiés d'après la page officielle) ; les chapitres sur les animaux, le pâturage et les problèmes de protection de la nature ; les heures et les téléphones.

### Carte et conditions pratiques

- Point de référence : 32.93778, 35.70417 — [Yehudiya](https://en.wikipedia.org/wiki/Yehudiya) (Wikipédia en anglais, lu le 12 décembre 2026 par l'outil de lecture web, copie du 23 novembre 2026) : **les ruines du village de יהודיה**, que la brochure place sur un court parcours en boucle au départ de חניון יהודיה. La page « Yehudiya Forest Nature Reserve » ne donne pas de coordonnées. Ce n'est ni le centre de la réserve (elle s'étire le long de plusieurs נחלים), ni l'entrée, ni un parking.
- Région : « מרכז וצפון הגולן והחרמון » (la brochure : la réserve est dans « הגולן התיכון »). Le classement automatique « גליל וגולן » est corrigé dans `content/rtg/corrections.json`.
- [Page officielle du lieu](https://www.parks.org.il/reserve-park/yahudiya/) lue le 12 décembre 2026 par l'outil de lecture web (lecture de machine) : inscription préalable conseillée ; חניון יהודיה, entrée principale ; chaussures fermées ; **parcours du זוויתן ouverts jusqu'à עין נטף, descente vers מפל זוויתן fermée pour raison de sécurité, une partie du canyon fermée après des chutes de rochers** ; נחל יהודיה : marche dans l'eau, savoir nager, à partir de 10 ans ; הנקיק השחור sur rendez-vous, en rappel seulement ; chiens interdits ; feu interdit. La fiche le reprend, avec les règles de la brochure. **Ni horaire, ni tarif, ni téléphone dans la fiche.**

### Vérifications

- Tests רט״ג : 67 sur 67 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Compteurs : 47 lieux, 60 documents associés, 56 fichiers de faits, 313 exercices, 102 documents prioritaires ; 3 sélections dans « מרכז וצפון הגולן והחרמון » (2 avant) ; 50 lieux dans le calque de la carte (inchangé) ; 192 documents reliés au jeu (inchangé).
- `npm test` : 275 réussis, 53 en échec, qui demandent un serveur PostgreSQL, absent de la session : **non exécutés ici**.
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis ; les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglet résumé (haut de page vu en capture, texte entier relu). Pas de défilement horizontal, aucune erreur JavaScript de page (seulement des fonds de carte refusés par le proxy). **Les onglets guide et entraînement n'ont pas été ouverts à l'écran à ce passage.** **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle : le reste de la brochure n'est pas contrôlé. **La brochure n'a été lue qu'en texte extrait** : ni la mise en page, ni le plan, ni les photos n'ont été vus. La brochure n'est pas datée, et l'état des parcours a changé depuis (voir la page officielle). Un seul document du cours parle de ce secteur, et seulement de גמלא. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 12 décembre 2026, 6e passage — כוכב הירדן

Passage automatique du 12 décembre 2026, vers 20 h 25 UTC. La PR #179 est ouverte : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **גן לאומי כוכב הירדן**, brochure en hébreu `0a26bd209faa` (2 pages) : la page 1 porte l'accueil, la géographie, l'histoire, le parcours conseillé et les stations 1 à 4 ; la page 2 porte le plan et les stations 5 à 16. **C'est la source de la fiche.**
- Le titre automatique disait « שמורת הטבע » ; la couverture (page 1) dit « גן לאומי כוכב הירדן ». Titre corrigé dans `content/rtg/corrections.json`.
- **Le lieu existe dans le jeu** : `exam:valleys:kokhav_hayarden`. La fiche y est reliée à la main et passe en tête de ses documents ; le calque reste à 50 lieux. La brochure n'avait aucun lien automatique.
- Les deux livrets déjà rattachés au lieu (« פקח צעיר », `11e710201393` ; le livret du jardin-refuge, `30dc0a371282`) n'ont pas été lus et ne sont pas des sources de la fiche.

### Comment la source a été lue

- Pas de copie séparée dans la bibliothèque RTG du Drive. **La brochure est dans le dossier du סיור du Drive du cours** (« עלון גן לאומי כוכב הירדן.pdf », 522 082 octets, 2 pages) : **son SHA-256 est celui de l'inventaire**. C'est ce fichier qui a été lu.
- **Les deux pages ont été rendues en images et tous les blocs de texte lus à l'écran** ; le plan de la page 2 seulement en vue d'ensemble. Méthode notée `manual_read_of_rendered_official_pdf`.
- Le même PDF a aussi été téléchargé depuis parks.org.il aujourd'hui par le workflow `rtg-text-out` (exécution 49022023215), à la même empreinte. Lancé avant d'avoir trouvé la copie du Drive ; son texte n'a pas servi.
- Chaque citation et chaque nom de station figure dans le texte extrait de sa page (`pdftotext`, contrôle par script). Le texte sort en hébreu normal, malgré `quality` 0,43 dans l'inventaire. Nombres publiés, vérifiés sur l'image : 312 m, environ 550 m, 1168, 1181–1183, 1187, 1189, 1220, 1966–1968, XIIe et XVIIIe siècles, 12 dounams, vingt et un ans, 10 m et 20 m, 40 × 40 m, 22 × 22 m.
- La brochure n'est pas datée (fichier créé en mars 2025 d'après ses métadonnées).

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Le lieu : forteresse croisée près des restes du village juif ancien de כוכב ; au bord est de רמת כוכב, à 312 m, environ 550 m au-dessus de la vallée ; ce qu'on voit du belvédère (כנרת, גולן, חרמון ; בקעת הירדן, הרי גלעד ; גלבוע) ; la maîtrise de la route, des accès de l'est et des passages du Jourdain | 1 | « המבצר מוקם בקצה המזרחי של רמת כוכב » |
| 1168 : les Hospitaliers achètent les terres à une famille noble française (ולוס) et bâtissent la forteresse ; 12 dounams **selon la brochure** ; « בלוואר » ; plus de dix ans sans combat ; Saladin dans les années 1180 ; combats de 1181–1183 | 1 | « קנו אבירי המסדר הצבאי ההוספיטלרי » |
| Après חיטין (1187), les chevaliers tiennent ; 1189, après un an et demi de siège, les murs de l'est sont touchés et ils se rendent ; vingt et un ans d'histoire ; 1220, destruction par le maître de Damas ; village arabe au début du XVIIIe siècle ; fouilles de 1966–1968 | 1 | « לאחר שנה וחצי של מצור כבד על המקום » |
| Forteresse « concentrique » : une forteresse extérieure autour d'une forteresse intérieure ; le fossé (jusqu'à 10 m de profondeur et 20 m de largeur) au nord, au sud et à l'ouest ; à l'est, sans fossé, la tour « ברביקן », aujourd'hui détruite | 1 | « מבצר חיצוני החובק בתוכו מבצר פנימי » |
| La forteresse intérieure (« דונז׳ון ») : carré de 40 × 40 m, quatre tours d'angle, plus haute d'un demi-étage ; cour centrale de 22 × 22 m avec citerne ; voûtes (logement, réserves, repas), cuisine ; à l'étage, l'église de l'ordre en calcaire blanc, marques de tailleurs | 2 | « היווה מצודה עצמאית » |
| Conseil : commencer par le belvédère ; à la porte principale, montrer le « jeu » des pierres (linteau de basalte, arc de calcaire) et les encoches de la barre ; à la sortie, les fragments posés le long du sentier | 1 | « המשקוף בנוי בזלת והקשת » |

Stations (titres numérotés de la brochure) : מצפור (1, page 1) ; שער כניסה ראשי (3, page 1) ; החצר המרכזית (12, page 2). Les trois exercices s'appuient sur le repère 1, puis les repères 4 et 5, puis les repères 2, 3 et 5 et le conseil.

### Comparaison avec le cours (Drive)

Lus dans le Drive (texte seulement) : la fiche du סיור `20260914 סיור 19 כוכב הירדן.docx`, la fiche de guidage `כוכב הירדן.docx` et le résumé `סיור בית שאן כוכב הירדן מעין חרוד 140926 - איתי.pdf` (texte en lettres inversées). Aussi les contenus du cours déjà dans le dépôt (`content/exam/valleys.src.json`).

Ils concordent avec la fiche : 312 m et plus de 500 m au-dessus de la vallée ; achat par les Hospitaliers en 1168 à une famille française ; forteresse concentrique avec donjon ; fossé sec sur trois côtés ; חיטין en 1187, siège d'environ un an et demi, reddition ; la tour de l'est touchée ; destruction en 1220 ; église à l'étage, en calcaire blanc, marques de tailleurs ; « בלוואר » et « כוכב הרוחות » ; village juif ancien dont des pierres sont remployées.

**Écarté parce que les documents se contredisent — à trancher par Lionel :**

- **Où sont partis les chevaliers après la reddition.** Brochure et deux documents du cours : Tyr (צור). Fiche du סיור : Sidon (צידון). Le jeu note déjà ce désaccord. La fiche ne dit pas où ils sont partis.
- **Les passages du Jourdain.** Brochure : la forteresse domine trois passages (צינברי, נהריים, בית שאן). Cours : les Croisés attendaient une traversée à « גשר », à צינברי, à גשר בנות יעקב ou à בניאס. La fiche dit seulement « מעברים חשובים של הירדן ».
- **Le niveau du Jourdain sous la forteresse.** Brochure : 220 m sous le niveau de la mer. Cours : environ 250 m. Non publié.
- **Les citernes.** Brochure : une citerne dans les voûtes extérieures et une « grande » dans la cour centrale. Fiche du סיור : la grande dehors, la petite dedans. La fiche dit « בור מים », sans taille.

À savoir aussi :

- **Le nom de la famille** : « ולוס » dans la brochure et la fiche de guidage, « ולאס » dans la fiche du סיור. La fiche suit la brochure.
- **« קוקט »** : surnom donné par les Croisés d'après la brochure, nom du lieu pour la famille d'après la fiche du סיור. Non publié.
- **Région.** La brochure ne range pas le lieu dans une région. Le lieu du jeu est dans « העמקים, הגלבוע ובית שאן » ; le cours dit « הגליל התחתון המזרחי, רמת יששכר ». La fiche suit le jeu, marquée « סיווג אזורי ראשוני ».

Non repris non plus, par prudence : l'huile bouillante versée au-dessus de la porte intérieure ; « les contreforts sud de la Samarie » dans la vue ; le belvédère à la mémoire de דן שומרון ; mai 1948 ; le nom du chef des fouilles ; le périmètre des murs (480 m), le nombre et la taille des tours, les meurtrières, le bain, la poterne et le pont ; les sites voisins ; les téléphones (la brochure et la fiche du סיור ne donnent pas le même numéro).

### Carte et conditions pratiques

- Point de référence : 32.59556, 35.52139 — celui du lieu dans la carte d'examen du jeu (Wikipédia en hébreu « כוכב הירדן », Wikidata Q1010980, déjà dans `content/exam/geo-cache.json` au 29 octobre 2026). **La page de Wikipédia n'a pas pu être rouverte aujourd'hui.** Ce n'est ni l'entrée ni le parking.
- **Page officielle du parc non lue** (l'outil de lecture web n'a pas pu l'ouvrir pendant le passage automatique) : **ni horaire, ni tarif, ni téléphone dans la fiche**. L'encadré pratique reprend les règles de la brochure (sentiers balisés, ne pas entrer dans les espaces interdits ni grimper, ne pas toucher aux antiquités, pas de feu), marquées « à vérifier ».

### Vérifications

- Tests רט״ג : 68 sur 68 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Compteurs : 48 lieux, 61 documents associés, 57 fichiers de faits, 316 exercices, 102 documents prioritaires ; 5 sélections dans « העמקים, הגלבוע ובית שאן » (4 avant) ; 50 lieux dans le calque de la carte (inchangé) ; 193 documents reliés au jeu (192 avant).
- `npm test` : 275 réussis, 53 en échec, qui demandent un serveur PostgreSQL, absent de la session : **non exécutés ici**.
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis ; les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglets résumé, guide et entraînement (écran d'accueil du quiz). Haut de la fiche vu en capture, textes des trois onglets relus. Pas de défilement horizontal, aucune erreur JavaScript de page (seulement des fonds de carte refusés par le proxy). **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle : le reste de la brochure (stations 2, 4 à 11 et 13 à 16) n'est pas contrôlé. Le plan n'a été vu qu'en vue d'ensemble. La brochure n'est pas datée et la page officielle n'a pas été lue. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 13 décembre 2026, 1er passage — נחל מערות

Passage automatique du 13 décembre 2026, vers 3 h 25 UTC. La PR #179 est ouverte : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **שמורת טבע נחל מערות**, brochure en hébreu `bcc6e6a0ee55` (2 pages) : la page 1 porte l'accueil, le patrimoine mondial, les quatre particularités de la réserve, מערת התנור et ses trois cultures ; la page 2 porte מערת הגמל, מערת הנחל, מערת הגדי, les sentiers et les réserves voisines. **C'est la source de la fiche.**
- La couverture dit « שמורת טבע נחל מערות » (sans ה) ; le site de רט״ג et l'inventaire disent « נחל המערות ». La fiche suit la brochure ; nom corrigé dans `content/rtg/corrections.json`.
- **Pas de lieu du jeu pour נחל מערות** dans la carte d'examen : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu (le calque reste à 50 lieux).
- **Deux liens automatiques retirés** : la brochure était affichée sous « תל באר שבע » (elle cite באר שבע dans la liste des sites du patrimoine mondial, page 1) et sous « נחל תנינים » (réserve voisine citée page 2). Ce sont de simples mentions. Les fiches de ces deux lieux ne changent pas.
- Le livret pour enfants « פקח צעיר » (`202bb5d7c9ed`) n'a pas été lu et n'est pas une source de la fiche.

### Comment la source a été lue

- Aucune copie de la brochure dans le Drive : ni dans la bibliothèque RTG (seulement dans `RTG_Partie_12_sur_14.zip`), ni dans le Drive du cours (recherches par titre « מערות », « mearot », « bcc6e6 », « כרמל », et par contenu « נחל המערות », « מערת תנור », « מערת הגדי »). Moyen utilisé : **le workflow `rtg-text-out`** (`tools/rtg/text_out_ids.txt` = `bcc6e6a0ee55`, [exécution 49061384551](https://github.com/lebrati58/moreh-derech-next/actions/runs/49061384551)). Il a téléchargé le PDF depuis parks.org.il aujourd'hui (828 783 octets, 2 pages) et ne l'accepte que si **son SHA-256 est celui de l'inventaire** : c'est le cas.
- **Lu en texte extrait seulement, pas en image.** Trois formes du texte : brut, rangé par position des lettres, et par blocs. **Le plan de la réserve et les photos n'ont pas été vus.** Le texte est de l'hébreu normal (malgré `quality` 0,34 dans l'inventaire) ; seuls les nombres changent de place dans le texte brut. Méthode notée `manual_read_of_extracted_official_pdf_text`.
- Chaque citation et chaque nom de station figure dans le texte brut de sa page et dans le texte par blocs (contrôle par script). Nombres publiés, retrouvés dans les deux formes : 2012, 4 ans, 500 000 ans, 250 000–50 000 ans, années 1920 et 1960, 25 m, 500 000 et 400 000 ans, 150 000 ans, 250 000 et 200 000 ans, 25–50 personnes, 90 m, 40 000 ans, 15 000 ans, 100 000 ans. « Cent millions d'années » est écrit en lettres dans la brochure.
- La brochure n'est pas datée.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| La réserve : des deux côtés de נחל מערות, dans le Carmel, sur plus de deux kilomètres ; le ruisseau, de דליית אל־כרמל à la mer au sud de נווה־ים ; quatre particularités (grottes habitées environ 500 000 ans ; falaise née d'un ancien récif ; חורש du Carmel, avec le כרוב כריתי ; falaises des damans et des rapaces) | 1 | « שמורת טבע נחל מערות משתרעת משני צדי נחל מערות » |
| 2012 : l'UNESCO déclare le site préhistorique « אתר מורשת עולמית » ; quatre ans de préparation et quatre partenaires ; quatre-vingt-dix ans de recherche dans quatre grottes ; **selon la brochure**, seul site au monde avec des restes de Néandertaliens et de premiers hommes modernes du Paléolithique moyen ; le village natoufien ; critères 3 et 5 | 1 | « אתר מורשת עולמית בעל ערך אוניברסאלי יוצא מן » |
| מערת התנור (הטבון) : fouilles (Dorothy Garrod à la fin des années 1920, mission américaine à la fin des années 1960, université de Haïfa) ; 25 m de couches ; trois cultures (acheuléenne, acheuléo-yabroudienne, moustérienne), leurs dates, leurs outils ; la « cheminée » qui a peut-être servi de piège à daims | 1 | « החוקרים זיהו במערה שלוש תרבויות » |
| מערת הגמל (forme de cloche, grotte karstique, exposition) ; מערת הנחל, la plus longue du Carmel (90 m) ; culture aurignacienne (il y a environ 40 000 ans, premiers outils en os) ; culture natoufienne (il y a environ 15 000 ans) : le village, les premiers habitats permanents, les premiers objets d'art, les cimetières ; le spectacle audiovisuel | 2 | « בתרבות הנטופית נבנו בפעם הראשונה יישובים של קבע » |
| מערת הגדי : cimetière d'hommes modernes d'il y a environ 100 000 ans, l'un des plus anciens témoignages hors d'Afrique **selon la brochure** ; la mâchoire de sanglier, les perles de coquillages, l'ocre ; la question des rapports entre les deux types humains | 2 | « במערה זו התגלה בית קברות של האדם המודרני (הומו סאפיינס) » |
| Conseil : commencer sur la plate-forme d'observation, devant מערת התנור (« מצוק האצבע », le récif fossile d'environ cent millions d'années, les rudistes), puis rappeler les règles de la brochure | 1 | « הסיור בשמורה מתחיל במערת התנור (הטבון), שאליה יש » |

Stations (titres de la brochure) : מערת התנור (page 1) ; מערת הנחל (page 2) ; מערת הגדי (page 2). Les trois exercices s'appuient sur le repère 1, puis les repères 2 et 3, puis le conseil et les repères 4 et 5.

### Comparaison avec le cours (Drive)

Lus dans le Drive (texte seulement) : le résumé de la leçon `אתרי מורשת עולמית1.docx` (10 août 2026) ; l'extrait des réponses de l'examen d'entraînement d'archéologie de juin 2026, tel que la recherche du Drive l'affiche (le fichier n'a pas été ouvert en entier). Aussi les questions du cours déjà dans le dépôt (`content/parta/rishui/`, `content/campus/heritage.json`). **Le cours n'a pas de document sur la réserve elle-même.**

Ils concordent avec la fiche : patrimoine mondial en 2012 ; environ un demi-million d'années de présence humaine ; restes de Néandertaliens et d'hommes modernes anciens ; cultures acheuléenne, yabroudienne, moustérienne et natoufienne ; passage des chasseurs-cueilleurs à l'habitat permanent.

**Écarté parce que la brochure ne s'accorde pas avec elle-même — à trancher par Lionel :**

- **La fin de la culture natoufienne.** Page 1 : objets « בני כ־15,000–10,000 שנה ». Page 2 : la culture commence il y a environ 15 000 ans « ונמשכה כ־4,000 שנה » (donc jusqu'à environ 11 000 ans). La fiche ne donne que le début.
- **La durée de la culture aurignacienne et la coupure de l'occupation de מערת הנחל.** Page 2 : début il y a environ 40 000 ans, durée d'environ 20 000 ans, puis coupure d'« environ huit mille ans » : le compte arrive à 12 000 ans, pas aux 15 000 ans du début natoufien de la même page. La fiche ne donne que le début (40 000 ans) et dit seulement que l'occupation s'est interrompue.

À savoir aussi :

- **Le nom du lieu.** Brochure : « שמורת טבע נחל מערות ». Résumé du cours : « גן לאומי נחל המערות ». Site de רט״ג : « שמורת טבע נחל המערות ». La fiche suit la brochure.
- **נחל נטוף.** La brochure le place « ביהודה ». Non repris (une question en attente du dépôt, tirée de Wikipédia, dit « בשומרון »).
- **La liste des sites du patrimoine mondial** de la brochure s'arrête en 2012 et date la route de l'encens de 2005 ; le résumé du cours écrit 2007. La liste n'est pas dans la fiche.

Non repris non plus, par prudence : « le site le plus au nord atteint par l'Homo sapiens ancien et le plus au sud atteint par le Néandertalien » ; l'apparition de l'homme moderne en Afrique « il y a environ 200 000 ans » ; l'origine des deux types humains ; l'explication des falaises par les vagues de la mer de Téthys ; le sable de quartz et l'ancien niveau de la mer ; les os d'hippopotame, de chameau et de rhinocéros ; les squelettes de la grotte de כבארה ; les niches et le mur de soutènement près de מערת הנחל ; qui a découvert le כרוב כריתי ; les sentiers (géologique, botanique, מצפה עופר, שביל ישראל), leurs durées et leurs couleurs ; les réserves voisines ; les heures, les téléphones et l'adresse électronique.

### Carte et conditions pratiques

- Point de référence : 32.67, 34.9653 — [Nahal Me'arot Nature Reserve](https://en.wikipedia.org/wiki/Nahal_Me%27arot_Nature_Reserve) (Wikipédia en anglais, lu le 13 décembre 2026 par l'outil de lecture web, copie enregistrée). La page nomme les quatre grottes de la brochure. Elle ne dit pas à quel endroit de la réserve correspond le point : ce n'est ni l'entrée, ni le parking, ni l'ouverture d'une grotte.
- Région : « חיפה והכרמל » (la brochure : « נחל מערות שבכרמל »). Le classement automatique « גליל וגולן » est corrigé dans `content/rtg/corrections.json`.
- [Page officielle du lieu](https://www.parks.org.il/reserve-park/%d7%a9%d7%9e%d7%95%d7%a8%d7%aa-%d7%98%d7%91%d7%a2-%d7%a0%d7%97%d7%9c-%d7%94%d7%9e%d7%a2%d7%a8%d7%95%d7%aa/) lue le 13 décembre 2026 par l'outil de lecture web (lecture de machine) : inscription préalable ; réservation à part pour les groupes, deux heures au plus sur place ; entrée fermée une heure avant la fermeture ; en venant du nord, on ne peut pas tourner à gauche vers le site, il faut arriver de גבע כרמל ; chiens interdits ; feu interdit ; piste vers כרם מהר״ל fermée ; chemin en béton accessible dans מערת הנחל. La fiche le reprend, avec les règles de la brochure. **Ni horaire, ni tarif, ni téléphone dans la fiche.**

### Vérifications

- Tests רט״ג : 69 sur 69 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Compteurs : 49 lieux, 62 documents associés, 58 fichiers de faits, 319 exercices, 102 documents prioritaires ; 2 sélections dans « חיפה והכרמל » (1 avant) ; 50 lieux dans le calque de la carte (inchangé) ; 192 documents reliés au jeu (193 avant : les deux liens automatiques de cette brochure sont retirés).
- `npm test` : 275 réussis, 53 en échec, qui demandent un serveur PostgreSQL, absent de la session : **non exécutés ici**.
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis ; les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglets résumé, guide et entraînement (écran d'accueil du quiz). Haut de la fiche vu en capture, textes des trois onglets relus. Pas de défilement horizontal, aucune erreur JavaScript de page (seulement des fonds de carte refusés par le proxy). L'encadré des dates prenait « עד 50 » (dans « 25 עד 50 נפשות ») pour une date : la phrase est réécrite « 25–50 נפשות », l'encadré est correct. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle : le reste de la brochure n'est pas contrôlé. **La brochure n'a été lue qu'en texte extrait** : ni la mise en page, ni le plan, ni les photos n'ont été vus. La brochure n'est pas datée ; certaines de ses affirmations sur la préhistoire (« le seul site au monde », « l'un des plus anciens ») sont données « לפי העלון », sans autre recoupement que le cours. Le cours n'a pas de document sur la réserve. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 13 décembre 2026, 2e passage — נחל שניר

Passage automatique du 13 décembre 2026, vers 6 h 35 UTC. La PR #179 est ouverte : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **שמורת טבע נחל שניר (חצבני)**, brochure en hébreu `e3d5ccf57917` (2 pages) : la page 1 porte l'accueil, l'accès, le ruisseau, la faune, la protection de la nature, les saisons et la flore ; la page 2 porte l'homme dans la région, le plan de la réserve et les cinq sentiers. **C'est la source de la fiche.**
- La couverture dit « שמורת טבע נחל שניר (חצבני) » ; le site de רט״ג écrit « נחל שניר - חצבאני ». La fiche suit la brochure ; nom corrigé dans `content/rtg/corrections.json`.
- **Pas de lieu du jeu pour נחל שניר** dans la carte d'examen : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu (le calque reste à 50 lieux). La brochure n'avait aucun lien automatique.
- Le livret pour enfants « לורי הלוטרה » (`428cbb96965b`) n'a pas été lu et n'est pas une source de la fiche.

### Comment la source a été lue

- Aucune copie de la brochure dans le Drive : ni dans la bibliothèque RTG (seulement dans `RTG_Partie_13_sur_14.zip`), ni dans le Drive du cours (recherche par titre « שניר », « חצבני », « חצבאני », « snir », « e3d5cc » : aucun résultat ; une recherche par contenu). Moyen utilisé : **le workflow `rtg-text-out`** (`tools/rtg/text_out_ids.txt` = `e3d5ccf57917`, [exécution 49076467618](https://github.com/lebrati58/moreh-derech-next/actions/runs/49076467618)). Il a téléchargé le PDF depuis parks.org.il aujourd'hui (599 703 octets, 2 pages) et ne l'accepte que si **son SHA-256 est celui de l'inventaire** : c'est le cas.
- **Lu en texte extrait seulement, pas en image.** Trois formes du texte : brut, rangé par position des lettres, et par blocs. **Le plan de la réserve et les photos n'ont pas été vus** ; du plan, seules les légendes ont été lues. Le texte est de l'hébreu normal (malgré `quality` 0,37 dans l'inventaire) ; dans le texte brut, les morceaux d'une ligne changent parfois de place, les nombres restent à l'endroit. Méthode notée `manual_read_of_extracted_official_pdf_text`.
- Chaque citation et chaque nom de station figure dans le texte brut de sa page et dans le texte par blocs (contrôle par script). Tous les nombres publiés ont été retrouvés dans les deux formes. Trois comptes de la brochure tombent juste : 1 550 − 675 = 875 m ; 35 m sur 1 600 m = 2,2 % ; 25 m sur 4 km = 0,6 %.
- La brochure porte seulement la marque « 7.22 » (sans doute juillet 2022) ; pas de date écrite en clair.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Le ruisseau : נהר אל־חצבני en arabe et au Liban, נחל שניר en Israël ; une des sources principales du Jourdain, longue (environ 60 km), née dans la Bekaa ; bassin étroit (10 km de large en moyenne, 640 km²) ; ruisseau à sec sur 32 km (de 1 550 m à 675 m) ; les sources נבע אל־חצבני sous חצביה (environ 30 millions de m³ par an), à partir desquelles il coule toute l'année | 1 | « שניר הוא אחד ממקורותיו העיקריים של הירדן » |
| עין אל־ווזאני près de ע׳ג׳ר (280 m ; environ 40 à 50 millions de m³ par an ; 2 m³/s en juin, 1,2 en octobre) ; le canyon de basalte ; dans la réserve : rives basses (2 à 6 m) de travertin et de blocs de basalte, 1 600 m de long, 35 m de descente, pente de 2,2 %, pas de chutes ; le sentier aménagé au début des années 1980 | 1 | « כאן בוקע מעיין גדול, עין אל » |
| 130 millions de m³ par an, environ un quart de l'eau du Jourdain (un quart du Banias, la moitié du Dan) ; quatre cents fois plus d'eau en crue qu'en automne de sécheresse ; גשר שניר sur la route 99 ; le rafting au sud ; les rives à pic où nichent שלדגים, שרקרקים et כחלים ; la rencontre des trois sources près de שדה נחמיה | 1 | « שהם כרבע ממי הירדן » |
| Nature : la réserve fait partie de שמורת מקורות הירדן ; nombres d'espèces (10 arbres sauvages, 8 cultivés, 10 arbustes, 3 roseaux, 10 grimpantes) ; דולב et ערבה ; עבקנה de 11,5 m ; חלביב יווני (seulement ici et à נחל חרמון) ; mammifères nocturnes ; la loutre, menacée, et les passages souterrains | 1 | « העצים הבולטים ביותר הם הדולב והערבה » |
| L'homme : préhistoire à חמארה près de מעיין ברוך (150 000 ans et plus, musée) ; site chalcolithique près de הגושרים ; תל דן ; חורבת ממציא et חורבת מדן ; le village de חסאס ; le gué et le canal קנאת אל־אמיר ; les localités sionistes et leurs années **selon la brochure** ; rafting, חניון המעיין, centrale hydroélectrique | 2 | « ההתיישבות הציונית באזור ראשיתה במטולה » |
| Conseil : choisir entre les cinq sentiers (rouge, violet, vert, bleu, שביל ישראל) ; montrer la différence entre l'eau du Dan (17 degrés au plus) et celle du שניר (22 degrés en fin d'été) ; l'entrée dans l'eau est dangereuse au bout du sentier long | 2 | « למבקר בנחל שניר מוצעים חמישה מסלולי טיול » |

Stations (noms de la brochure, page 2) : בריכת השכשוך ; מאגר הטאפליין ; מצפור נחל שניר. Les trois exercices s'appuient sur le repère 1, puis les repères 2 et 3, puis le conseil et les repères 4 et 5.

### Comparaison avec le cours (Drive)

Lus dans le Drive (texte seulement) : `שמורת החולה.docx` et `20261008 סיור 20 חצר תל חי.docx`. Aussi les questions du cours déjà dans le dépôt (`content/parta/rishui/`, `content/exam/`, `content/fiches/20.json`). **Le cours n'a pas de document sur la réserve elle-même.**

Ils concordent avec la fiche : les sources du Jourdain sont le חצבני, le בניאס et le דן ; le nom hébreu du חצבאני est נחל שניר ; le Dan donne environ la moitié de l'eau ; musée de préhistoire à מעיין ברוך ; תל חי fondée en 1918, דפנה et דן en 1939, בית הלל en 1940.

**Écarté parce que les documents se contredisent — à trancher par Lionel :**

- **La date de la frontière du mandat.** La brochure : fixée en 1922 par la commission פולה־ניוקומב. Le résumé du סיור 20 (תל חי) : ligne changée en 1920, fixée en 1924. Une question du cours dans le dépôt : « הסכם הגבול של 1923 ». **Tout le paragraphe de la brochure sur la frontière n'est pas publié** (1922, 1967, 1978, mai 2000, le village de ע׳ג׳ר coupé en deux).

À savoir aussi :

- **Longueur du ruisseau.** La brochure écrit « אורכו כ־60 ק״מ », puis « כ־60 ק״מ בקו אווירי » (plus avec les méandres). La fiche ne donne que la longueur (environ 60 km).
- **Le nom de la fougère** est écrit « שערות שלומית » page 1 et « שערות שולמית » page 2 : non repris.
- **חמארה (1919), מטולה (1896), כפר גלעדי (1916), מעיין ברוך (1947)** : ces quatre années viennent de la brochure seule (rien trouvé dans le cours pour les recouper) ; elles sont écrites « לפי העלון ».
- **Page officielle et brochure.** La page du parc dit que le canyon n'est pas accessible et décrit מצפור נחל שניר comme une vue vers la partie nord de la réserve, « הסגור למטיילים » ; la brochure décrit encore un sentier vert jusqu'au מצפור. La fiche garde le sentier de la brochure et cite la phrase de la page officielle dans « לפני הביקור ».

Non repris non plus, par prudence : le partage de l'eau entre les pays ; la repousse de 10 cm par jour après un incendie ; les libellules et autres invertébrés ; le ricin, la prêle et les autres plantes ; l'altitude du מצפור (160 m) ; le détail de שביל ישראל (« דג על הדן », « גן הצפון ») ; l'accès par bornes kilométriques ; les sites voisins et leurs temps de route ; les téléphones.

### Carte et conditions pratiques

- Point de référence : 33.23135, 35.62398 — l'aire « חניון יום שמורת טבע נחל שניר » d'[OpenStreetMap](https://www.openstreetmap.org/way/1564746251), telle qu'elle est déjà dans le calque des équipements du jeu (`public/field/field.json`). La page OpenStreetMap n'a pas pu être ouverte depuis la session (ni par le shell, ni par l'outil de lecture web). Wikipédia en anglais (« Hasbani River », copie enregistrée) ne donne pas de coordonnées ; les deux pages de Wikipédia en hébreu n'ont pas pu être ouvertes. Le plan de la brochure marque « חניון יום » près de l'entrée. Ce n'est ni la porte d'entrée ni le parking.
- Région : « הגליל העליון והחולה » (la brochure : « המועצה האזורית הגליל העליון », au nord de קריית שמונה). Le classement automatique « גליל וגולן » est corrigé dans `content/rtg/corrections.json`.
- [Page officielle du lieu](https://www.parks.org.il/reserve-park/%d7%a9%d7%9e%d7%95%d7%a8%d7%aa-%d7%98%d7%91%d7%a2-%d7%a0%d7%97%d7%9c-%d7%a9%d7%a0%d7%99%d7%a8-%d7%97%d7%a6%d7%91%d7%90%d7%a0%d7%99/) lue le 13 décembre 2026 par l'outil de lecture web (lecture de machine ; la page se dit modifiée le 27 octobre 2026) : inscription préalable ; entrée fermée une heure avant la fermeture ; chiens interdits ; feu interdit partout, même sur l'aire de pique-nique ; on peut patauger ; en hiver le sentier ferme parfois (fort débit) ; canyon inaccessible pour raison de sécurité. La fiche le reprend, avec les règles de la brochure. **Ni horaire, ni tarif, ni téléphone dans la fiche.**

### Vérifications

- Tests רט״ג : 70 sur 70 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Compteurs : 50 lieux, 63 documents associés, 59 fichiers de faits, 322 exercices, 102 documents prioritaires ; 6 sélections dans « הגליל העליון והחולה » (5 avant) ; 50 lieux dans le calque de la carte (inchangé) ; 192 documents reliés au jeu (inchangé).
- `npm test` : 275 réussis, 53 en échec, qui demandent un serveur PostgreSQL, absent de la session : **non exécutés ici**.
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis ; les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglets résumé, guide et entraînement (écran d'accueil du quiz). Haut de la fiche vu en capture, textes des trois onglets relus. Pas de défilement horizontal, aucune erreur JavaScript de page (seulement des fonds de carte refusés par le proxy). L'encadré des dates prenait « המאה ה־20 » dans « מאמצע המאה ה־20 » : la phrase est réécrite comme la brochure (« מאז אמצע המאה העשרים ») ; l'encadré ne montre plus que « בתחילת המאה ה־20 » (le village de חסאס), ce qui est exact. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle : le reste de la brochure n'est pas contrôlé. **La brochure n'a été lue qu'en texte extrait** : ni la mise en page, ni le plan, ni les photos n'ont été vus. La brochure prévient elle-même que les crues changent les sentiers d'une année à l'autre et que ses descriptions peuvent ne plus être à jour. Les débits et les années de fondation sont donnés « לפי העלון ». Le cours n'a pas de document sur la réserve. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 13 décembre 2026, 3e passage — עיינות צוקים

Passage automatique du 13 décembre 2026, vers 9 h 25 UTC. La PR #179 est ouverte : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **שמורת טבע עיינות צוקים (עין פשחה)**, brochure en hébreu `ecf21b0f48b7` (2 pages) : la page 1 porte l'accueil, la géologie, les sources, le site archéologique, les règles de visite et la « réserve cachée » ; la page 2 porte les sentiers, le plan, la végétation et les animaux. **C'est la source de la fiche.**
- La couverture dit « שמורת טבע עיינות צוקים » ; le texte et le site de רט״ג ajoutent « (עין פשחה) ». Nom fixé dans `content/rtg/corrections.json`.
- **Pas de lieu du jeu pour עיינות צוקים** dans la carte d'examen : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu (le calque reste à 50 lieux). La brochure n'avait aucun lien automatique.
- Le plan en anglais (`101ad2817c8d`) et les deux livrets pour enfants (`68e4f34a6aa9`, `c34e967b9f91`) n'ont pas été lus et ne sont pas des sources de la fiche.

### Comment la source a été lue

- Aucune copie de la brochure dans le Drive (recherche par titre « צוקים », « פשחה », « פשח », « tzukim », « ecf21b » : seul le livret pour enfants en arabe ; deux recherches par contenu). Moyen utilisé : **le workflow `rtg-text-out`** (`tools/rtg/text_out_ids.txt` = `ecf21b0f48b7`, [exécution 49092435117](https://github.com/lebrati58/moreh-derech-next/actions/runs/49092435117)). Il a téléchargé le PDF depuis parks.org.il aujourd'hui (831 356 octets, 2 pages) et ne l'accepte que si **son SHA-256 est celui de l'inventaire** : c'est le cas.
- **Lu en texte extrait seulement, pas en image.** Trois formes du texte : brut, rangé par position des lettres, et par blocs. **Le plan de la réserve, le dessin des quatre ceintures de végétation et les photos n'ont pas été vus** ; seules leurs légendes ont été lues. Le texte est de l'hébreu normal (malgré `quality` 0,26 dans l'inventaire). Méthode notée `manual_read_of_extracted_official_pdf_text`.
- Chaque citation et chaque nom de station figure dans le texte brut de sa page et dans le texte par blocs (contrôle par script). Tous les nombres publiés ont été retrouvés dans les deux formes.
- La brochure ne porte aucune date d'impression.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Le lieu : rive nord-ouest de la mer Morte, au pied de מצוק ההעתקים, 6,5 km de long ; l'oasis עין פשחה et le sens du nom selon la brochure ; « la réserve la plus basse du monde » ; sources de salinité et de température variables ; plus grande source d'eau naturelle d'Israël non exploitée (selon la brochure) | 1 | « זהו נווה מדבר ששמו עין פשחה » |
| Géologie : le rift de la mer Morte, partie du rift syro-africain (de l'Afrique de l'Est au sud de la Turquie) ; les cours d'eau qui allaient vers la Méditerranée ; le lac salé, puis « אגם הלשון » il y a environ 70 000 ans, de la région du Kinneret au nord de la Arava ; restent la mer Morte et le Kinneret | 1 | « אגם שהשתרע מאזור הכנרת של היום ועד צפון הערבה » |
| Les sources : pluies des monts de Judée, aquifère de calcaire et de dolomie, sortie dans les galets à 390 m sous le niveau de la mer, jusqu'à 70 millions de m³ par an ; eau saumâtre (deux raisons, selon les chercheurs) ; la mer Morte recule d'environ un mètre par an ; les sources se déplacent vers le sud ; les « micro-canyons » | 1 | « מי המעיינות הזורמים חותרים בשכבות אלו וכך נוצרים מיקרו » |
| Le site archéologique : fouilles du père רולן דה־וו, puis de יזהר הירשפלד en 2001 ; ferme du Ier siècle avant notre ère au Ier siècle de notre ère ; détruite pendant la révolte de 66–70, abandonnée pendant celle de 132–135 ; la villa, l'enclos, l'installation ; le baume (אפרסמון) **selon Hirschfeld**, vin ou miel de dattes **selon d'autres chercheurs** | 1 | « זוהי חווה חקלאית » |
| Nature : quatre ceintures de végétation d'ouest en est ; le tamaris et le sel ; פתילת המדבר ; צפצפת הפרת, que certains identifient au saule de la Bible (« יש המזהים ») ; poissons propres au lieu, נאווית ים המלח ; limite nord mondiale de הנמלה האורגת ; axe de migration des oiseaux | 2 | « ארבע חגורות הצומח ממערב למזרח » |
| Conseil : le parcours libre (une demi-heure à une heure et demie), le parcours accessible (site archéologique, bassins « תמר » et « קנה », élévateur), la réserve cachée seulement avec un guide, interdiction de passer à l'est du sentier (berges qui s'effondrent) | 2 | « חלקה הפתוח של השמורה מאפשר טיול עצמאי במסלול הכולל » |

Stations (noms de la brochure) : האתר הארכיאולוגי (page 1) ; בריכת תמר (page 2) ; השמורה החבויה (page 2). Les trois exercices s'appuient sur le repère 1, puis les repères 2 et 3, puis le conseil et les repères 4 et 5.

### Comparaison avec le cours (Drive)

**Le cours n'a pas de document sur la réserve elle-même** (deux recherches par contenu dans le Drive : rien d'autre que des mentions). Comparaison faite avec les contenus du cours déjà dans le dépôt : leçons de géologie (`content/campus/`, `content/geology/`), הדרכת הדרך de la route 90, points de guidage sur קומראן et עין גדי, questions de רישוי.

Ils concordent avec la fiche : les sources sortent le long de la ligne de faille ; la mer Morte baisse d'environ un mètre par an (arrêt de l'eau du Jourdain, activité humaine) ; אגם הלשון, du Kinneret à חצבה, à partir d'il y a environ 70 000 ans ; le baume était produit autour de la mer Morte ; la réserve a une partie ouverte et une « réserve cachée » pour groupes guidés.

**Écarté parce que les documents ne s'accordent pas — à trancher par Lionel :**

- **Niveau de la mer Morte.** Brochure : 430 m sous le niveau de la mer, « ונתון לשינויים ». Cours : environ 438 m. Aucun nombre publié.
- **Fin de אגם הלשון.** Brochure : il y a environ 10 000 ans. Cours : il y a 14 000 ans. Seul le début (environ 70 000 ans) est publié.
- **Ouverture du rift.** Brochure : la dépression commence à s'ouvrir il y a 5 millions d'années, la liaison avec la Méditerranée vient « בשלב מסוים » ensuite. Cours : la liaison avec la Méditerranée date d'il y a environ 5 millions d'années. Le nombre n'est pas publié.

À relire aussi :

- **Année de la première fouille.** Brochure : « נחפר לראשונה בשנת 1958 » par le père de Vaux. Wikipédia en anglais (qui n'est pas une source de la fiche) : 1956 et 1958. La fiche donne le nom du fouilleur, pas l'année.
- **Baume ou dattes.** La brochure présente la production de baume comme la conclusion de la recherche, puis cite des chercheurs qui pensent au vin ou au miel de dattes. La fiche écrit « לדעת פרופ׳ הירשפלד » et donne l'autre avis.

Non repris non plus : les années de Pline, les quatre étapes de fabrication du parfum, la liste des mammifères, amphibiens, invertébrés et oiseaux, ברקנית האשל, les ânes de la réserve cachée, les travaux de restauration des bassins, les lignes de rivage de 1969 et 1985 du plan, les sites voisins et leurs temps de route, les horaires de visite et des visites guidées, les téléphones.

### Carte et conditions pratiques

- Point de référence : 31.7144, 35.4533 — article « [Ein Feshkha](https://en.wikipedia.org/wiki/Ein_Feshkha) » de Wikipédia en anglais, lu le 13 décembre 2026 par l'outil de lecture web (lecture de machine d'une copie enregistrée le 4 septembre 2026). Les calques du jeu n'ont pas de point pour la réserve. La source ne dit pas à quel endroit de la réserve correspond ce point : ce n'est ni l'entrée ni le parking.
- Région : « מדבר יהודה וים המלח » (la brochure : rive nord-ouest de la mer Morte, à 5 minutes de קומראן). Le classement automatique « יהודה ושומרון » est corrigé dans `content/rtg/corrections.json`.
- [Page officielle du lieu](https://www.parks.org.il/reserve-park/%d7%a9%d7%9e%d7%95%d7%a8%d7%aa-%d7%98%d7%91%d7%a2-%d7%a2%d7%99%d7%99%d7%a0%d7%95%d7%aa-%d7%a6%d7%95%d7%a7%d7%99%d7%9d-%d7%a2%d7%99%d7%9f-%d7%a4%d7%a9%d7%97%d7%94/) lue le 13 décembre 2026 par l'outil de lecture web (lecture de machine) : entrée sur inscription préalable seulement ; entrée fermée une heure avant la fermeture ; chiens interdits ; baignade seulement en présence d'un maître-nageur, בריכת תמר ouverte seulement en saison ; feu de camp interdit, barbecue seulement dans la zone des visiteurs ; réserve cachée seulement pour groupes avec guide ; rivage inaccessible (dolines). La fiche le reprend, avec les règles de la brochure. **Ni horaire, ni tarif, ni téléphone dans la fiche** (l'encart d'horaires de la brochure n'est pas daté).

### Vérifications

- Tests רט״ג : 71 sur 71 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Compteurs : 51 lieux, 64 documents associés, 60 fichiers de faits, 325 exercices, 102 documents prioritaires ; 5 sélections dans « מדבר יהודה וים המלח » (4 avant) ; 50 lieux dans le calque de la carte (inchangé) ; 192 documents reliés au jeu (inchangé).
- `npm test` : 275 réussis, 53 en échec, qui demandent un serveur PostgreSQL, absent de la session : **non exécutés ici**. Même résultat avant et après le changement.
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis ; les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglets résumé, guide et entraînement (écran d'accueil du quiz). Haut de la fiche vu en capture, textes des trois onglets relus. Pas de défilement horizontal, aucune erreur JavaScript de page (seulement des fonds de carte refusés par le proxy). L'encadré des dates montre : 2001, le Ier siècle avant et après notre ère, 66–70, 132–135 ; c'est exact. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

Sélection partielle : le reste de la brochure n'est pas contrôlé. **La brochure n'a été lue qu'en texte extrait** : ni la mise en page, ni le plan, ni les photos n'ont été vus. La brochure n'est pas datée, et elle dit elle-même que les sources se déplacent avec le recul de la mer : sa description des bassins peut ne plus être à jour. Le débit, l'altitude des sources et le sens du nom sont donnés « לפי העלון ». Le cours n'a pas de document sur la réserve. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 13 décembre 2026, 4e passage — נחל אל־על

Passage automatique du 13 décembre 2026, vers 14 h 25 UTC. La PR #179 est ouverte : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **שמורת טבע נחל אל-על**, feuillet en hébreu `98746d240150` (2 pages). **C'est la source de la fiche.**
- **C'est un feuillet court** : la page 2 porte les données du parcours, une dizaine de lignes de description et les consignes de sécurité. Il y a de quoi écrire cinq repères courts, un conseil et trois stations sans rien ajouter (à la différence du feuillet de בטיחה, écarté le 8 décembre, qui n'avait ni description ni stations). **Presque tout le texte descriptif du feuillet est dans la fiche. À Lionel de dire si une fiche aussi courte vaut d'être gardée.**
- Nom : le feuillet écrit « שמורת טבע נחל אל-על » (pages 1 et 2) ; le site de רט״ג écrit « נחל אל על ». Nom fixé dans `content/rtg/corrections.json`.
- **Pas de lieu du jeu pour נחל אל-על** dans la carte d'examen : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu (le calque reste à 50 lieux). Le feuillet n'avait aucun lien automatique.

### Comment la source a été lue

- Aucune copie du feuillet dans le Drive (recherche par titre « אל-על », « אל על », « אל־על », « el-al », « 98746d » : rien). Moyen utilisé : **le workflow `rtg-text-out`** (`tools/rtg/text_out_ids.txt` = `98746d240150`, [exécution 49109144297](https://github.com/lebrati58/moreh-derech-next/actions/runs/49109144297)). Il a téléchargé le PDF depuis parks.org.il aujourd'hui (862 979 octets, 2 pages) et ne l'accepte que si **son SHA-256 est celui de l'inventaire** : c'est le cas.
- **Lu en texte extrait seulement, pas en image.** L'inventaire note ce PDF `ocr` : **la page 1 est une image scannée**, dont la couche de texte ne porte que le titre « שמורת טבע נחל אל-על ». **Cette image n'a pas été vue ni lue** (l'artefact `rtg-pdf` de l'exécution n'est pas téléchargeable depuis la session) : on ne sait pas ce qu'elle montre (peut-être le plan du parcours). **Toute la fiche vient de la page 2**, qui est du texte normal, lu sous trois formes (brut, rangé par position des lettres, par blocs).
- Chaque citation figure dans le texte brut de la page 2 et dans le texte par blocs (contrôle par script). Les trois nombres publiés (3 000 dounams, 4 km, 3–4 litres) ont été retrouvés dans les deux formes. Le feuillet écrit « למפל הלבן » ; la station s'appelle « המפל הלבן » dans la fiche.
- Le feuillet ne porte aucune date d'impression.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| La réserve : environ 3 000 dounams autour d'un « נחל איתן », le נחל אל-על ; feuillet signé « מרחב גולן » | 2 | « דונם המשתרעים סביב לנחל איתן » |
| Les saisons : en hiver la « robe » verte et les fleurs ; en été le cours d'eau, deux cascades, des bassins, les plantes de berge et d'eau | 2 | « מנחל זורם ובו שני מפלים יפהפיים » |
| À l'extrémité ouest de la réserve, le site ancien appelé « מתחם ברדוויל » (le feuillet n'en dit pas plus, et la fiche le dit) | 2 | « בקצה המערבי של השמורה שוכן האתר הקדום » |
| Les troupeaux de bovins et de moutons sur les hauteurs du נחל : moins d'herbe, moins de risque d'incendie ; sentiers et moyens de sécurité aménagés par רט״ג | 2 | « העדרים מקטינים את כמות העשב ומפחיתים את סכנת » |
| Le parcours : environ 4 km, de חניון אליעד à חניון המפלים (אבני איתן) ; balisage rouge, descente en balisage « שקוף » vers המפל הלבן, retour au rouge ; saison conseillée : printemps et été | 2 | « המסלול מתחיל חניון אליעד ומסתיים בחניון המפלים באבני איתן » |
| Conseil : pas dans le lit après la pluie ; rester sur les sentiers ; ne pas s'asseoir sous les falaises ; chapeau, chaussures, 3–4 litres d'eau ; ne pas boire l'eau ; baignade à ses risques, saut interdit ; rappel, feu et nuit interdits | 2 | « אבנים מדרדרות לעתים מהמצוקים לתחתית הנחל » |

Stations (noms du feuillet) : חניון אליעד ; המפל הלבן ; חניון המפלים (page 2). Les trois exercices s'appuient sur les repères 1 à 3, puis 4 et 5, puis le conseil et l'ensemble.

### Comparaison avec le cours (Drive)

**Le cours n'a pas de document sur la réserve** : une recherche par contenu dans le Drive (rien de pertinent) et une recherche dans les contenus du cours déjà dans le dépôt (rien sur נחל אל-על, les cascades ou מתחם ברדוויל). Il n'y a donc pas eu de comparaison avec le cours.

Le feuillet a été comparé à la page officielle du parcours, « [מהמפל הלבן למפל השחור](https://www.parks.org.il/trip/el-al-stream/) » (site de רט״ג, article du 16 février 2020, lu le 13 décembre 2026 par l'outil de lecture web, lecture de machine). Ils concordent : environ 4 km ; parcours en ligne entre אליעד et אבני איתן ; le נחל coule toute l'année.

**Écarté parce que les deux sources officielles ne s'accordent pas — à trancher par Lionel :**

- **Difficulté du parcours.** Feuillet : « מטיבי לכת ». Page du parcours : « בדרגת קושי בינונית ». Rien n'est publié.
- **Durée.** Feuillet : environ 3 heures. Page du parcours : 3 à 4 heures. Rien n'est publié.

À relire aussi :

- **« נחל איתן – הוא נחל אל-על »** : la fiche reprend ces mots. D'après la page du parcours (« הנחל האיתן הדרומי ביותר בגולן »), c'est le nom commun (cours d'eau permanent), pas un nom de נחל ; un élève peut s'y tromper, à cause de אבני איתן tout proche.
- **Le feuillet ne nomme pas la deuxième cascade** et ne donne aucune hauteur. La fiche ne complète pas (« המפל השחור » n'y figure pas ; les hauteurs lues ailleurs — 14 m sur le site de רט״ג, 20 m et 8 m sur עמוד ענן — ne s'accordent d'ailleurs pas).
- **« סימון שבילים שקוף »** (balisage transparent) et **« עונה מומלצת: קיץ – אביב »** : repris tels quels.

Non repris non plus : les téléphones d'urgence (100, מוקד הסביבה).

### Carte et conditions pratiques

- Point de référence : 32.82467, 35.74957 — page « [שמורת אלי על](https://amudanan.co.il/w/P153030) » de עמוד ענן, lue le 13 décembre 2026 par l'outil de lecture web (lecture de machine ; 32.8246655916 / 35.7495669984, arrondi). Wikipédia en hébreu (« נחל אל על ») ne s'est pas ouverte ; Wikipédia en anglais n'a pas d'article sur la réserve. La source ne dit pas à quel endroit de la réserve correspond ce point : ce n'est ni un parking ni une cascade.
- Région : « דרום רמת הגולן ». Le feuillet dit seulement « מרחב גולן » ; la page du parcours dit « הנחל האיתן הדרומי ביותר בגולן ». Le classement automatique « גליל וגולן » est corrigé dans `content/rtg/corrections.json`.
- **La page officielle de la réserve ne s'est pas ouverte** (l'outil de lecture web demande une autorisation que personne ne peut donner pendant un passage automatique). Les conditions pratiques viennent de la page du parcours (parcours en ligne, départ et arrivée, finir avant la nuit, chiens en laisse s'ils sont admis) et des consignes du feuillet. **Ni horaire, ni tarif, ni téléphone, ni difficulté, ni durée dans la fiche.**

### Vérifications

- Tests רט״ג : 72 sur 72 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Compteurs : 52 lieux, 65 documents associés, 61 fichiers de faits, 328 exercices, 102 documents prioritaires ; 2 lieux dans « דרום רמת הגולן » (1 avant), dont 1 sélection contrôlée (כורסי reste « à relire ») ; 50 lieux dans le calque de la carte (inchangé) ; 192 documents reliés au jeu (inchangé).
- `npm test` : 275 réussis, 53 en échec, qui demandent un serveur PostgreSQL, absent de la session : **non exécutés ici**. Même résultat qu'avant le changement.
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis ; les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglets résumé, guide et entraînement (écran d'accueil du quiz). Haut de la fiche vu en capture, textes des trois onglets relus. Pas de défilement horizontal, aucune erreur JavaScript de page (seulement des fonds de carte refusés par le proxy). Pas d'encadré de dates (la fiche n'a aucune date). **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

**Fiche courte, tirée d'un feuillet d'une page de texte** ; **la page 1 (image scannée) n'a pas été vue**, et la page 2 n'a été lue qu'en texte extrait. Le feuillet n'est pas daté. Aucun document du cours pour recouper. La page officielle de la réserve n'a pas pu être relue aujourd'hui : l'état du sentier (ouvert ou fermé) n'est pas vérifié. Les exercices sont nouveaux, rédigés d'après le feuillet ; ce ne sont pas des questions d'examen.

## 13 décembre 2026, 5e passage — נחל ג׳ילבון

Passage automatique du 13 décembre 2026, vers 17 h 25 UTC. La PR #179 est ouverte : le lieu y est ajouté.

### Avant la fiche : `main` fusionné dans la branche

La PR était en conflit avec `main` sur quatre fichiers de données générées par des robots (`public/coffee/coffee.json`, `public/graves/graves.json`, `public/graves/wiki-template.json`, `public/museums/museums.json`) : rafraîchis sur cette branche le 12 décembre, puis sur `main`. Comme le 12 décembre pour `trails.json`, **les versions de `main` sont gardées**. Aucune fiche רט״ג n'est touchée. Les tests ci-dessous ont été lancés après cette fusion.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **נחל גילבון**, feuillet en hébreu `c94d126a79ec` (2 pages). **C'est la source de la fiche.**
- Le feuillet est du même modèle que celui de נחל אל־על, mais plus riche : données du parcours, description du parcours court et du parcours long avec sept points numérotés, consignes. Il y a de quoi écrire cinq repères, un conseil et trois stations sans rien ajouter.
- Nom : le feuillet écrit « שמורת טבע נחל ג'ילבון » (page 1) et « שמורת טבע ג'ילבון » (page 2). Sur le site de רט״ג, le feuillet est sur la page « שמורת טבע מורדות הגולן » ; c'était le nom automatique. Nom fixé dans `content/rtg/corrections.json` : « שמורת טבע נחל ג׳ילבון ».
- **Pas de lieu du jeu pour נחל ג׳ילבון** dans la carte d'examen : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu (le calque reste à 50 lieux). Le feuillet n'avait aucun lien automatique.

### Comment la source a été lue

- Aucune copie du feuillet dans le Drive (recherche par titre « גילבון », « gilabun », « gilbon », « c94d12 », « ג'לבון » : rien). Moyen utilisé : **le workflow `rtg-text-out`** (`tools/rtg/text_out_ids.txt` = `c94d126a79ec`, [exécution 49140242745](https://github.com/lebrati58/moreh-derech-next/actions/runs/49140242745)). Il a téléchargé le PDF depuis parks.org.il aujourd'hui (811 991 octets, 2 pages) et ne l'accepte que si **son SHA-256 est celui de l'inventaire** : c'est le cas.
- **Lu en texte extrait seulement, pas en image.** La page 1 est une image scannée dont la couche de texte ne porte que deux titres, « מפת שמורת טבע נחל ג'ילבון » et « שמורת טבע נחל ג'ילבון ». D'après ce titre, c'est la carte de la réserve, et les numéros (1) à (7) du texte y renvoient sans doute. **Cette carte n'a pas été vue.** **Toute la fiche vient de la page 2**, qui est du texte normal, lu sous trois formes (brut, rangé par position des lettres, par blocs).
- Chaque citation figure dans le texte brut de la page 2 et dans le texte par blocs (contrôle par script). Les nombres (3 km, 41 m, route 918, 100 m, 3–4 litres) ont été retrouvés à l'identique dans les deux formes ; « 918 » et « 18-19 » sortent à l'endroit dans les deux, donc « 41 » n'est pas un « 14 » inversé. La page du parcours du site de רט״ג dit aussi « environ 41 m ».
- Le feuillet ne porte aucune date d'impression.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Deux parcours, difficulté « מטיבי לכת » ; le court : en boucle, environ 3 km, environ deux heures, le long de l'eau et de bassins profonds ; saison : toute l'année sauf les jours de pluie | 2 | « הכולל הליכה לצד מים ולצד בריכות מים עמוקות » |
| Départ du parking, maisons d'un village syrien abandonné ; un sentier bleu mène aux restes du village arabe דבורה, bâti sur les restes du village juif de l'époque du Talmud (aller-retour, environ une heure de plus) | 2 | « שרידי הישוב היהודי מתקופת התלמוד » |
| מפל דבורה : descente très prudente, avec des poignées, vers le bassin sous la cascade ; eau profonde et froide, il faut savoir nager | 2 | « ידיות אחיזה אל הבריכה הצוננת שמתחת למפל » |
| Le sentier bleu remonte à la fin du parcours court ; avant, environ 100 m vers l'ouest jusqu'au point de vue sur מפל ג׳ילבון : environ 41 m, un bassin à son pied | 2 | « ולמרגלותיו בריכה קרירה ומרעננת » |
| Le parcours long, suite du court : sentier étroit vers le pied de la cascade, puis vers l'ouest et la vallée de la Houla ; בריכת הקצינים של ג׳לבינה, construite par les Syriens ; restes d'un moulin à farine ; fin à גשר הפקק (route 918) | 2 | « הבריכה הוקמה ע"י הסורים » |
| Conseil : zones soupçonnées d'être minées, ne pas quitter le sentier balisé ni franchir les clôtures ; chapeau, chaussures, 3–4 litres d'eau ; ne pas boire l'eau ; baignade à ses risques, saut interdit ; nuit et feu interdits ; parcours long déconseillé par forte chaleur | 2 | « אין לרדת מהשביל המסומן, ואין לחצות גדרות » |

Stations (noms du feuillet) : מפל דבורה ; מפל ג׳ילבון (le feuillet écrit « מפל גילבון ») ; בריכת הקצינים של ג׳לבינה (page 2). Les trois exercices s'appuient sur les repères 1, 2 et 4, puis 3 à 5, puis le conseil et l'ensemble. La fiche écrit « כמאה מטרים » là où le feuillet écrit « כ- 100 מטרים ».

### Comparaison avec le cours (Drive)

Une recherche par contenu dans le Drive et une recherche dans les contenus du cours déjà dans le dépôt. **Le cours n'a qu'une phrase sur le נחל**, dans « גולן וחרמון-חורחה.docx » (téléchargé et lu aujourd'hui) : « נחל ג'ילבון מסמן את קו התפר בין מרכז לצפון הגולן ». Elle ne contredit pas le feuillet ; elle a servi pour la région. Le cours n'a pas de document sur la réserve.

Le feuillet a été comparé à deux pages du site de רט״ג, lues le 13 décembre 2026 par l'outil de lecture web (lecture de machine) : la page du parcours « [נחל ג'ילבון: המסלול הארוך](https://www.parks.org.il/trip/gilabun/) » (article du 4 juin 2020) et la page de la réserve « [שמורת טבע מורדות הגולן](https://www.parks.org.il/reserve-park/%D7%A9%D7%9E%D7%95%D7%A8%D7%AA-%D7%98%D7%91%D7%A2-%D7%9E%D7%95%D7%A8%D7%93%D7%95%D7%AA-%D7%94%D7%92%D7%95%D7%9C%D7%9F/) ». Ils concordent : parcours long pour « מיטיבי לכת », fin à גשר הפקק ; מפל ג׳ילבון d'environ 41 m ; mines, ne pas quitter le sentier ni franchir les clôtures ; restes du village talmudique דבורה ; בריכת הקצינים ; accès par la route 918 entre les bornes 18 et 19.

**Écarté parce que les deux sources officielles ne s'accordent pas — à trancher par Lionel :**

- **Longueur du parcours long.** Feuillet : environ 6 km. Page du parcours : 6,5 km. Rien n'est publié.
- **Durée du parcours long.** Feuillet : environ 5 heures. Page du parcours : 4 h 30 à 5 heures. Rien n'est publié.

À relire aussi :

- **Le parcours court est dit « מעגלי » (deux fois), et pourtant le feuillet conseille d'avancer une voiture « לחניון התחתון ».** La fiche garde « מעגלי » et ne reprend pas ce conseil.
- **Hauteur de מפל דבורה** : le feuillet ne la donne pas, la fiche non plus (page du parcours : environ 10 m).
- **Le village דבורה** : le feuillet n'en dit qu'une phrase (village arabe bâti sur les restes du village juif de l'époque du Talmud). La fiche ne complète pas.
- **Orthographe** : le feuillet écrit « ג'ילבון » pour la réserve et « גילבון » pour la cascade ; la fiche écrit partout « ג׳ילבון ».

Non repris non plus : la borne kilométrique de la route 918 dans les repères (elle est dans la note de comparaison), et la phrase abîmée du feuillet « המשך השביל מוביל לדרך הרכב דרך עד גשר הפקק », rendue par « המסלול מסתיים בגשר הפקק ».

### Carte et conditions pratiques

- Point de référence : 33.04033, 35.6492 — page « [שמורת טבע גלבון](https://amudanan.co.il/w/P572562) » de עמוד ענן, lue le 13 décembre 2026 par l'outil de lecture web (lecture de machine ; 33.0403283229805 / 35.64920201327914, arrondi). Wikipédia en hébreu (« נחל גילבון ») ne s'est pas ouverte. La source ne dit pas à quel endroit de la réserve correspond ce point : ce n'est ni le parking, ni une cascade, ni גשר הפקק.
- Région : « מרכז וצפון הגולן והחרמון » (comme יער יהודיה). Le feuillet dit seulement « מרחב גולן » ; la page de la réserve place l'entrée est sur la route 91 ; le cours met le נחל à la limite entre le centre et le nord du Golan. Le classement automatique « גליל וגולן » est corrigé dans `content/rtg/corrections.json`.
- Conditions pratiques d'après la page de la réserve (chiens interdits, mines, pas de marche sous la pluie, pas de saut, pas de feu, ne pas boire l'eau, entrée est par la route 91, entrée ouest près de גשר הפקק par la route 918), la page du parcours (parcours long en ligne, de חניון מפל דבורה à גשר הפקק) et les consignes du feuillet. **La page de la réserve affiche des horaires ; ils ne sont pas repris** (la lecture de machine les a rendus à l'envers, « 17:00 – 08:00 »). **Ni horaire, ni tarif, ni téléphone dans la fiche ; ni longueur ni durée du parcours long.**

### Vérifications

- Tests רט״ג : 73 sur 73 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Compteurs : 53 lieux, 66 documents associés, 62 fichiers de faits, 331 exercices, 102 documents prioritaires ; 4 lieux dans « מרכז וצפון הגולן והחרמון » (3 avant) ; 50 lieux dans le calque de la carte (inchangé) ; 192 documents reliés au jeu (inchangé).
- `npm test` (après la fusion de `main`) : 290 réussis, 53 en échec, qui demandent un serveur PostgreSQL, absent de la session (52 « connect ENOENT /var/tmp/.s.PGSQL.5433 » et le test qui en dépend) : **non exécutés ici**.
- `tests/rtg-browser.mjs` : relancé ; les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main` ; tout le reste réussit.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglets résumé et guide ; l'onglet d'entraînement ouvre bien l'écran du quiz de ce document. Haut de la fiche vu en capture, textes des deux onglets relus. Pas de défilement horizontal, aucune erreur JavaScript de page (seulement des fonds de carte refusés par le proxy). Pas d'encadré de dates. Les questions n'ont pas été jouées à l'écran. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

**La page 1 (carte scannée) n'a pas été vue**, et la page 2 n'a été lue qu'en texte extrait. Le feuillet n'est pas daté. Le cours n'a qu'une phrase sur le נחל. Les deux pages du site de רט״ג ont été lues par une lecture de machine, qui résume : l'état du sentier (ouvert ou fermé) est à vérifier sur la page officielle. Les exercices sont nouveaux, rédigés d'après le feuillet ; ce ne sont pas des questions d'examen.

## 13 décembre 2026, 6e passage — נחל עיון

Passage automatique du 13 décembre 2026, vers 20 h 32 UTC. La PR #179 est ouverte et sans conflit avec `main` : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **נחל עיון**, brochure en hébreu `1773119b64b0` (2 pages). **C'est la source de la fiche.**
- C'est une vraie brochure de visite : la page 1 décrit le נחל, ses sources, la flore et la faune, les règles ; la page 2 décrit les deux parcours et les cascades.
- Nom : la brochure écrit « ברוכים הבאים לשמורת טבע נחל עיון » (page 1) et, en titre de la page 2, « שמורת טבע נחל עיון ״התנור״ ». Le site de רט״ג écrit « שמורת טבע נחל עיון (התנור) » : c'est le nom fixé dans `content/rtg/corrections.json` (le nom automatique était « שמורת טבע נחל עיון התנור »).
- **Pas de lieu du jeu pour נחל עיון** dans la carte d'examen : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu (le calque reste à 50 lieux). La brochure n'avait aucun lien automatique.

### Comment la source a été lue

- Aucune copie de la brochure dans le Drive (recherche par titre « עיון », « ayun », « 177311 », « התנור », « תנור » : rien d'utile). Moyen utilisé : **le workflow `rtg-text-out`** (`tools/rtg/text_out_ids.txt` = `1773119b64b0`, [exécution 49159351260](https://github.com/lebrati58/moreh-derech-next/actions/runs/49159351260)). Il a téléchargé le PDF depuis parks.org.il aujourd'hui (850 721 octets, 2 pages) et ne l'accepte que si **son SHA-256 est celui de l'inventaire** : c'est le cas.
- **Lu en texte extrait seulement, pas en image** : le plan de la réserve et les photos n'ont pas été vus. Le texte a été lu sous trois formes (brut, rangé par position des lettres, par blocs). Dans le texte brut, les deux colonnes de chaque page sortent mêlées sur une même ligne : chaque citation a été choisie à l'intérieur d'une seule ligne d'une seule colonne.
- Chaque citation et chaque nom de station figure dans le texte brut de sa page et dans le texte par blocs (contrôle par script).
- **Cette brochure imprime au moins deux nombres à l'envers** (voir plus bas : « 04 ס״מ », « 3.0-5.1 »). Chaque nombre publié a donc été recoupé avec une seconde source officielle : la [page de la réserve](https://www.parks.org.il/reserve-park/%D7%A9%D7%9E%D7%95%D7%A8%D7%AA-%D7%98%D7%91%D7%A2-%D7%A0%D7%97%D7%9C-%D7%A2%D7%99%D7%95%D7%9F-%D7%94%D7%AA%D7%A0%D7%95%D7%A8/) (מפל הטחנה 21 m, מפל התנור 30 m) et l'article de רט״ג « [שמורת נחל עיון - 'התנור' שמתרטבים בו](https://www.parks.org.il/article/hatanur/) » (Uzi Paz, 3 mars 2025 : מפל עיון 9,2 m, מפל הטחנה environ 21 m, מפל התנור environ 30 m, ליל הגשרים en juin 1946, pompe jusqu'en 1957, sources à environ sept kilomètres au nord de מטולה). Les deux ont été lues le 13 décembre 2026 par l'outil de lecture web (lecture de machine).
- La brochure ne porte aucune date d'impression.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Au pied de מטולה, un ravin profond aux parois droites, avec au moins quatre cascades ; la plus célèbre, מפל התנור (« ראש וראשון בהם » dans la brochure : la fiche écrit « המפורסם שבהם », car c'est la dernière du parcours), a donné son surnom à la réserve ; le נחל a creusé sa gorge dans le col entre עמק עיון, plus haut, et עמק החולה | 1 | « למרגלות המושבה מטולה בוקע את הסלעים ערוץ עמוק » |
| Le נחל naît dans עמק עיון (מרג׳ עיון), au sud du Liban, à environ sept kilomètres au nord de מטולה ; nom arabe ואדי דרדרה (« הנחל המתופף », selon la brochure) ; en été l'eau des sources sert à l'irrigation, et רט״ג fait couler de l'eau du נחל דן ; en hiver, le débit peut être multiplié par dix et plus | 1 | « הנחל מכונה בפי תושבי העמק הערבים בשם ואדי דרדרה » |
| Dans la littérature talmudique : « נקובתא דעיון » ; l'ancien chemin de עמק החולה à עמק עיון ; la région fait partie des « תחומים שהחזיקו בהם עולי בבל » (מצוות התלויות בארץ) | 1 | « כלומר, חבל ארץ שיושביו היהודים » |
| Le parcours long part du parking haut, au nord-est de מטולה, près de גשר עיון ; le pont a sauté pendant « ליל הגשרים » (juin 1946), a été réparé, puis a sauté de nouveau à la veille de la création de l'État ; מפל עיון : 9,2 m, petit mur de béton et bassin utilisé par les Britanniques dans les années quarante | 2 | « ארץ ישראל לשכנותיה. הגשר שופץ אך פוצץ » |
| מפל הטחנה : environ 21 m, restes du vieux moulin, עין סוכרה, barrage et pompe qui a fourni l'eau potable de מטולה jusqu'en 1957 ; מפל התנור : environ 30 m, sa « cheminée », le nom arabe « תנורה » (la jupe traditionnelle) | 2 | « המפל לאחור ויצר את ארובתו המפורסמת » |
| Conseil : deux parcours ; le court, en boucle depuis le parking bas, environ une demi-heure, avec מצפור גפני et מפל התנור ; le long, en descendant le נחל, environ une heure et demie ; prévoir une voiture au parking bas, sinon il faut remonter à מטולה ; en hiver, les embruns de מפל התנור mouillent ceux qui s'approchent | 2 | « שימתין בחניון התחתון של השמורה, אחרת » |

Stations (noms de la brochure, page 2) : מפל עיון ; מפל הטחנה ; מפל התנור. Les trois exercices s'appuient sur les repères 1, 4 et 5, puis 2, 3 et 5, puis le conseil et les repères 1, 4 et 5.

### Comparaison avec le cours (Drive)

Une recherche par contenu dans le Drive (« נחל עיון », « מפל התנור ») et une recherche dans les contenus du cours déjà dans le dépôt. **Le cours n'a pas de document sur la réserve.** Le résumé du סיור de מבצר נמרוד cite seulement « בקעת עיון – לבנון » dans une vue. La banque de questions de רישוי du jeu a une question : « מפל התנור » se trouve dans נחל עיון ; elle s'accorde avec la brochure. Aucune contradiction avec le cours.

La brochure a été comparée à la page de la réserve et à l'article de רט״ג cités plus haut.

**Écarté parce que les sources officielles ne s'accordent pas — à trancher par Lionel :**

- **Débit du נחל en hiver.** La brochure imprime « 3.0-5.1 מ״ק/שנייה » ; l'article dit entre 0,3 et 1,5 m³ par seconde. Le nombre de la brochure est sans doute imprimé à l'envers. Rien n'est publié.
- **Longueur des poissons חפף.** La brochure imprime « 04 ס״מ » ; l'article dit 40 cm. Rien n'est publié.
- **Longueur du canyon au sud de מפל עיון.** Brochure : 200 m. Article : environ 70 m. Rien n'est publié.
- **Fermeture du parcours long.** Brochure : entrée sur le parcours long jusqu'à environ une heure et demie avant la fermeture. Page de la réserve : le parcours long ferme deux heures avant. Rien n'est publié.

À relire aussi :

- **Longueur du ravin** : la brochure dit « כשני קילומטרים » ; l'article parle d'environ 3 km (sans qu'il soit clair qu'il s'agit du même tronçon). La fiche ne donne pas de longueur.
- **מפלי האשד** (environ 9,5 m et environ 5 m dans la brochure) : aucune seconde source officielle trouvée ; Wikipédia en anglais donne les mêmes nombres, mais ce n'est pas une source de la fiche. Non publié, et מפל האשד n'est pas une station.
- **« עתה משמש הגשר את כוחות צה״ל »** : non repris, la brochure n'est pas datée.
- **Baignade** : la brochure dit « הדיג והרחצה אסורים » ; la page de la réserve dit qu'on peut tremper les pieds (« לשכשך ») aux endroits permis. Les deux phrases sont dans « לפני הביקור », chacune avec sa source.
- **« הנחל המתופף »** pour ואדי דרדרה : sens donné par la brochure seule, écrit « לפי העלון ».
- **La réserve touche la frontière du Liban** : la page officielle n'affichait aucun avis de fermeture le 13 décembre (lecture de machine), mais la fiche demande de vérifier que la réserve et les sentiers sont ouverts.

Non repris non plus, par prudence : la pluie annuelle (1 000 mm, que l'article confirme), les noms des sources et des villes du Liban, les listes de plantes, d'oiseaux et de poissons, les bornes kilométriques de la route 90, les sites voisins et les temps de trajet.

### Carte et conditions pratiques

- Point de référence : 33.26976, 35.58217 — page « [מפל התנור מלמטה](https://amudanan.co.il/w/P897295) » de עמוד ענן, lue le 13 décembre 2026 par l'outil de lecture web (lecture de machine ; 33.26976173 / 35.58217294, arrondi). C'est le pied de מפל התנור, ni l'entrée ni un parking. Le calque « תצפיות » du jeu a un point voisin (« מצפור מפל התנור », 33.26992, 35.58205). Wikipédia en hébreu (« שמורת נחל עיון ») ne s'est pas ouverte ; Wikipédia en anglais (« Ayun Stream ») donne le point de l'embouchure, pas celui de la réserve.
- Région : « הגליל העליון והחולה » (comme נחל שניר et חורשת טל), d'après la brochure (« למרגלות המושבה מטולה », col entre עמק עיון et עמק החולה). Le classement automatique « גליל וגולן » est corrigé dans `content/rtg/corrections.json`.
- Conditions pratiques d'après la page de la réserve (chiens interdits, tremper les pieds seulement aux endroits permis, feu de camp interdit, accès par la route קריית שמונה–מטולה, descendre le נחל du parking nord au parking sud) et les règles de la brochure, page 1 (manger et boire au parking seulement, ne pas quitter les sentiers, silence, pêche et baignade interdites, pas d'animaux). **La brochure et la page affichent des horaires ; ils ne sont pas repris** (brochure sans date ; la lecture de machine rend ceux de la page à l'envers). **Ni horaire, ni tarif, ni téléphone dans la fiche.**

### Vérifications

- Tests רט״ג : 74 sur 74 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Compteurs : 54 lieux, 67 documents associés, 63 fichiers de faits, 334 exercices, 102 documents prioritaires ; 7 lieux dans « הגליל העליון והחולה » (6 avant) ; 50 lieux dans le calque de la carte (inchangé) ; 192 documents reliés au jeu (inchangé).
- `npm test` : 290 réussis, 53 en échec, qui demandent un serveur PostgreSQL, absent de la session (52 « connect ENOENT /var/tmp/.s.PGSQL.5433 » et le test qui en dépend) : **non exécutés ici**.
- `tests/rtg-browser.mjs` : relancé ; les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main` ; tout le reste réussit.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglets résumé et guide. Haut de la fiche vu en capture, textes des deux onglets relus. Pas de défilement horizontal, aucune erreur JavaScript de page (seulement des fonds de carte refusés par le proxy). L'encadré de dates affiche « שנת 1957 ». Les questions n'ont pas été jouées à l'écran. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

**Les pages n'ont été lues qu'en texte extrait** ; le plan et les photos n'ont pas été vus. La brochure n'est pas datée et imprime certains nombres à l'envers : ceux de la fiche ont été recoupés, mais sont à relire sur la brochure (sept kilomètres, juin 1946, 9,2 m, 21 m, 1957, 30 m, une demi-heure, une heure et demie). Le cours n'a pas de document sur la réserve. Les pages du site de רט״ג ont été lues par une lecture de machine, qui résume : l'état de la réserve (ouverte ou fermée) est à vérifier sur la page officielle. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 14 décembre 2026, 1er passage — עין אפק

Passage automatique du 14 décembre 2026, vers 3 h 25 UTC. La PR #179 est ouverte et sans conflit avec `main` : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **עין אפק**, brochure en hébreu `044e46fb0bc3` (2 pages). **C'est la source de la fiche.**
- C'est une vraie brochure de visite : la page 1 présente la réserve, l'eau, les marais, les ג׳מוסים et le début du parcours (le moulin) ; la page 2 continue le parcours (les deux moulins croisés, les bassins, תל אפק) et donne les règles.
- Nom : la brochure écrit « ברוכים הבאים לשמורת טבע עין אפק » (page 1) ; le site de רט״ג aussi. Le nom automatique était déjà le bon.
- **Pas de lieu du jeu pour עין אפק** dans la carte d'examen : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu (le calque reste à 50 lieux).
- **Lien automatique retiré** : la brochure était rangée sous « שמורת החולה » sur la carte du jeu, parce qu'elle dit que les ג׳מוסים viennent de la réserve de la Houla. Ce n'est pas une source sur la Houla : le lien est retiré dans `content/rtg/corrections.json` (191 documents reliés au jeu au lieu de 192).
- Ne pas confondre avec תל אפק (אנטיפטריס), près de ראש העין, qui a déjà sa fiche (`tel-afek`) : ici, c'est תל אפק de עמק עכו (תל כורדאני).

### Comment la source a été lue

- Aucune copie de la brochure dans le Drive (recherche par titre « עין אפק », « אפק », « 044e46 » : seulement le livret pour enfants « פקח צעיר בעין אפק », qui n'est pas la brochure). Moyen utilisé : **le workflow `rtg-text-out`** (`tools/rtg/text_out_ids.txt` = `044e46fb0bc3`, [exécution 49205100959](https://github.com/lebrati58/moreh-derech-next/actions/runs/49205100959)). Il a téléchargé le PDF depuis parks.org.il aujourd'hui (1 194 422 octets, 2 pages) et ne l'accepte que si **son SHA-256 est celui de l'inventaire** : c'est le cas.
- **Lu en texte extrait seulement, pas en image** : le plan de la réserve, le schéma de la nappe et les photos n'ont pas été vus. Le texte sort en hébreu normal (ce n'est pas une ancienne police, malgré la note `quality` 0,33). Il a été lu sous trois formes (brut, rangé par position des lettres, par blocs). Dans le texte brut, les nombres et les traits d'union sont déplacés dans la ligne : chaque nombre publié a été relu dans la forme rangée par position.
- Chaque citation et chaque nom de station figure dans une seule ligne du texte brut de sa page et dans le texte par blocs (contrôle par script).
- Nombres recoupés avec deux pages officielles lues le 14 décembre 2026 par l'outil de lecture web (lecture de machine) : la [page de la réserve](https://www.parks.org.il/reserve-park/%D7%A9%D7%9E%D7%95%D7%A8%D7%AA-%D7%98%D7%91%D7%A2-%D7%A2%D7%99%D7%9F-%D7%90%D7%A4%D7%A7/) (barrage d'environ 625 m ; XVIIIe siècle, דאהר אל-עמר et אחמד אל-ג׳זאר ; armée de Napoléon en 1799) et la page du parcours « [על גשרים וביצות](https://www.parks.org.il/trip/en-afek/) » (Yael Lerner, 26 décembre 2019 : second moulin découvert en 1999 ; Napoléon en 1799 ; le moulin des Hospitaliers est celui qui a été détruit).
- La brochure ne porte aucune date d'impression.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| La réserve est dans עמק עכו ; la plus grande réserve de milieux humides du bassin versant ouest d'Israël ; 660 dounams ; déclarée en 1979 ; le haut du נחל הנעמן et ses sources ; reste des marais (environ vingt mille dounams au sud de עכו) ; site Ramsar en 1996 ; l'eau vient de מעיינות אפק (aquifère du נעמן) ; pompages depuis 1960, les sources s'assèchent parfois | 1 | « בתי גידול לחים באגן הניקוז המערבי בישראל והיא משתרעת » |
| Avant l'assèchement, des troupeaux de ג׳מוסים venus d'Égypte (travail et lait pour les Bédouins ע׳ורנה) ; trois kibboutz fondés en 1937–1939 (עין המפרץ, כפר מסריק, משמר הים, plus tard אפק) ; marais, moustiques et malaria ; canaux creusés vers le נעמן ; en 1991, sept ג׳מוסים amenés de la réserve de la Houla pour garder la prairie ouverte | 1 | « של השמורה יוצרת לחץ רעייה המגביל את התפתחות הצומח » |
| Le moulin croisé : la force de l'eau du נעמן ; fortifié (« טחנת בורג׳ ») ; barrage d'environ 625 m et « אגם הטחנה » ; cinq ouvertures, cinq salles voûtées, roue horizontale ; la farine part à עכו en barque | 1 | « הקמח הטחון הובילו לעיר עכו בסירות על פני נחל הנעמן » |
| Moulins connus depuis l'époque musulmane ancienne ; Hospitaliers et Templiers, un moulin et un barrage chacun ; long conflit, porté jusqu'au pape ; second moulin découvert en 1999 ; **selon la brochure**, le grand moulin est celui des Templiers (« טחנת דוק ») et l'autre celui des Hospitaliers (« טחנת רכורדנא ») ; ד׳אהר אל־עומר et אחמד אל־ג׳זאר au XVIIIe siècle ; Napoléon, 1799 | 2 | « המסדרים על תפעול טחנות הקמח הגיע עד לכס האפיפיור » |
| תל אפק : hauteur, sources, terre fertile, דרך הים (de רפיח à צור) ; « אפק » = אפיק selon la plupart des chercheurs ; on identifie d'habitude אפק avec תל כורדאני, **mais les chercheurs ne sont pas d'accord** ; כתבי המארות d'Égypte ; Josué et Juges : ville cananéenne non conquise, dans le territoire de אשר | 2 | « נהוג לזהות את אפק עם תל כורדאני ליד » |
| Conseil : commencer au moulin croisé ; vue du toit (Galilée et סולם צור au nord, Carmel au sud, les קריות et la mer à l'ouest) ; outils agricoles et spectacle audiovisuel ; court sentier accessible ; si on ne voit pas les ג׳מוסים, ils sont à l'ombre ou dans l'eau | 1 | « מסלול הסיור מתחיל בטחנת הקמח הצלבנית. » |

Stations (titres du parcours dans la brochure) : תצפית מגג טחנת הקמח (page 1) ; חלקת האחו (page 1) ; תל אפק (page 2). Les trois exercices s'appuient sur le repère 1, puis les repères 3 et 4, puis le conseil et les repères 2 à 5.

### Comparaison avec le cours (Drive)

Une recherche par titre et une recherche par contenu dans le Drive (« עין אפק »), et une recherche dans les contenus du cours déjà dans le dépôt. **Le cours n'a pas de document sur la réserve.** La banque de questions de רישוי du jeu a une question qui touche le lieu : « נחל נעמן » se jette dans la Méditerranée ; elle s'accorde avec la brochure. Aucune contradiction avec le cours.

La brochure a été comparée aux deux pages de רט״ג citées plus haut.

**Écarté parce que les textes officiels ne s'accordent pas — à trancher par Lionel :**

- **Début de l'habitat sur תל אפק.** Brochure, page 1 : « החל מתקופת הברונזה התיכונה ». Page du parcours de רט״ג : habitat fondé au Bronze ancien, il y a environ 5 000 ans. La brochure imprime aussi, pour le plus ancien rempart, « מאות 6-10 לפסה״נ », qui ne va pas avec l'époque nommée (sans doute une faute d'impression). Aucune époque ni aucun siècle avant notre ère n'est publié.
- **Identification du tell : sûre ou discutée ?** Brochure, page 1 : « התל מזוהה כיום עם אפק המקראית ». Page 2 : « נהוג לזהות את אפק עם תל כורדאני » et « החוקרים חלוקים לגבי זיהוי המקום ». La fiche garde la formule prudente de la page 2.

À relire aussi :

- **Longueur du barrage** : brochure et page de la réserve, environ 625 m ; page du parcours, environ 600 m. La fiche écrit « כ־625 מטרים ». La hauteur (environ 2,5 m dans la brochure) n'est pas publiée : pas de seconde source.
- **« Haïfa et Acre prises en 1104 »** : la brochure et la page de la réserve l'écrivent ainsi. L'année n'est pas dans la fiche, parce que la phrase mêle les deux villes.
- **Quel moulin à quel ordre** : la fiche le donne « לפי העלון ». La brochure raconte elle-même qu'on attribuait autrefois le grand moulin aux Hospitaliers ; elle change cela depuis la découverte de 1999.
- **Surface** : 660 dounams dans la brochure ; Wikipédia en anglais écrit 366 (ce n'est pas une source de la fiche). Aucune seconde source officielle trouvée pour 660, 1979, 1996 (Ramsar), 1960 (pompages) et 1991 (les sept ג׳מוסים) : ils sont donnés d'après la brochure seule. Wikipédia en anglais donne aussi 1979 et 1996.
- **Région** : la brochure dit « עמק עכו » ; le jeu n'a pas de région pour עמק עכו. La fiche est rangée dans « מישור החוף », avec la mention « provisoire » (« סיווג אזורי ראשוני »). À dire si « חיפה והכרמל » convient mieux.
- **Baignade** : interdite selon la brochure (« הכניסה למים אסורה ») et selon la page de la réserve.

Non repris non plus, par prudence : le débit des sources, la surface du bassin et la pluie annuelle, le nombre de sources, la distance entre les deux moulins (370 m), la hauteur et la surface du tell, les tailles et poids des animaux, l'histoire de זיצר et de ses bassins à poissons, les pompes des raffineries, les listes de plantes et d'animaux, les sites voisins et les temps de trajet.

### Carte et conditions pratiques

- Point de référence : 32.84607, 35.11197 — article « [Ein Afek Nature Reserve](https://en.wikipedia.org/wiki/Ein_Afek_Nature_Reserve) » de Wikipédia en anglais, lu le 14 décembre 2026 par l'outil de lecture web (lecture de machine, copie gardée du 4 septembre 2026 ; 32.846072 / 35.111969, arrondi). La source ne dit pas à quel endroit de la réserve correspond ce point : ce n'est ni l'entrée ni le parking. Le calque « תצפיות » du jeu a deux points voisins (« מצפור תל אפק », 32.84468, 35.11013 ; « תצפית בריכת אשל », 32.84744, 35.11267). Wikipédia en hébreu ne s'est pas ouverte. La page « שמורת אפק » de עמוד ענן donne un autre point (32.84209, 35.11839), sans description du lieu : non retenu.
- Région : « מישור החוף », **provisoire** (voir plus haut). Le classement automatique était « גליל וגולן ».
- Conditions pratiques d'après la page de la réserve (chiens et animaux de compagnie interdits, baignade interdite, feu et barbecue interdits, ce qui est accessible et ce qui ne l'est pas) et les règles de la brochure, page 2 (sentiers balisés seulement, ne pas entrer dans l'eau, attention aux glissades les jours de pluie). **Le chemin d'accès n'est pas repris** : deux pages de רט״ג le décrivent différemment. **La brochure et la page affichent des horaires ; ils ne sont pas repris** (brochure sans date). **Ni horaire, ni tarif, ni téléphone dans la fiche.**

### Vérifications

- Tests רט״ג : 75 sur 75 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Compteurs : 55 lieux, 68 documents associés, 64 fichiers de faits, 337 exercices, 102 documents prioritaires ; 7 lieux dans « מישור החוף » (6 avant) ; 50 lieux dans le calque de la carte (inchangé) ; 191 documents reliés au jeu (192 avant : le lien automatique vers la Houla est retiré).
- `npm test` : 290 réussis, 53 en échec, qui demandent un serveur PostgreSQL, absent de la session (52 « connect ENOENT /var/tmp/.s.PGSQL.5433 » et le test qui en dépend) : **non exécutés ici**. `npm test` ne contient pas les tests רט״ג : ils sont lancés à part (ligne précédente).
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis ; les 2 échecs connus (« lien officiel » et « nouvel onglet » sur la fiche d'un guide) sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglets résumé et guide. Textes des deux onglets relus. Pas de défilement horizontal, aucune erreur JavaScript de page (seulement des fonds de carte refusés par le proxy). L'encadré de dates affiche 1979, 1996, 1960, 1937–1939, 1991, 1999, « המאה ה־18 » et 1799. Les questions n'ont pas été jouées à l'écran. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

**Les pages n'ont été lues qu'en texte extrait** ; le plan, le schéma et les photos n'ont pas été vus. La brochure n'est pas datée. Cinq nombres ne reposent que sur la brochure (660 dounams, 1979, 1996, 1960, 1991). Le cours n'a pas de document sur la réserve. Les pages du site de רט״ג ont été lues par une lecture de machine, qui résume. Sélection partielle : le reste de la brochure n'est pas contrôlé. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 14 décembre 2026, 2e passage — אבטח (écarté) puis מערת הנטיפים

Passage automatique du 14 décembre 2026, vers 8 h 25 UTC. La PR #179 est ouverte et sans conflit avec `main` : le lieu y est ajouté.

### Choix du lieu

- La carte est épuisée ; ce passage suit l'ordre de `priorityDocuments`. Le suivant était **אבטח** (`d3402bbc8f85`, 1 page), comme prévu au passage précédent.
- **אבטח est écarté** (voir « Lieux sans source officielle ») : le document a été lu en entier, c'est une annonce d'une page sur la déclaration d'une **réserve marine**, avec les règles pour les pêcheurs et une légende de carte. Ni histoire, ni parcours, ni stations : pas de quoi écrire cinq repères. Même cas que בטיחה le 8 décembre.
- Dans le même passage, on prend donc le suivant : **שמורת טבע מערת הנטיפים**, brochure `8bcb392094bc` (3 pages). **C'est la source de la fiche.** C'est le document que la note « À vérifier avant de dire que tout est fini » du passage précédent demandait de contrôler : l'import l'avait classée en **anglais** (`lg` = `en`), parce qu'elle est imprimée dans un **ancien gabarit de police hébraïque**. Après conversion, elle est **entièrement en hébreu** ; la langue est corrigée en `he` dans `content/rtg/corrections.json`. מערת הנטיפים n'avait aucune fiche : c'est bien un lieu nouveau.
- C'est une vraie brochure de visite : page 2, accueil, information générale (lieu, déclaration, dimensions, climat), formation d'une grotte à concrétions, recommandations au promeneur et אבשלום שוהם ; page 3, types de נטיפים et זקיפים, protection de la grotte, centre d'animation, services, accessibilité et horaires. La page 1 est le dos de la brochure : règles de conduite et carte nationale des sites.
- Nom : la brochure écrit « ברוכים הבאים לשמורת טבע מערת הנטיפים » (page 2) ; le site de רט״ג aussi.
- **Pas de lieu du jeu** pour מערת הנטיפים dans la carte d'examen : la fiche est dans la liste des lieux רט״ג, pas sur la carte du jeu (le calque reste à 50 lieux). Le document n'avait aucun lien automatique (`ln` absent du catalogue) : rien à retirer.
- Les autres documents de ce lieu dans la bibliothèque (éditions anglaise, arabe et russe, et trois cartes) ne sont **pas** des sources de la fiche.

### Comment la source a été lue

- Aucune copie de la brochure dans le Drive (recherche par titre et par contenu : « אבטח », « נטיפים » ; dans le Drive il n'y a rien sur la grotte). Moyen utilisé : **le workflow `rtg-text-out`** (`tools/rtg/text_out_ids.txt` = `d3402bbc8f85,8bcb392094bc`, [exécution 49227979475](https://github.com/lebrati58/moreh-derech-next/actions/runs/49227979475) ; אבטח aussi en [49226721365](https://github.com/lebrati58/moreh-derech-next/actions/runs/49226721365)). Il a téléchargé les PDF depuis parks.org.il aujourd'hui et ne les accepte que si **leur SHA-256 est celui de l'inventaire** : c'est le cas pour les deux (643 378 octets, 3 pages pour la brochure ; 922 308 octets, 1 page pour אבטח).
- **Lu en texte extrait seulement, pas en image** : la carte d'accès, le schéma de la dissolution et les photos n'ont pas été vus.
- **Ancien gabarit de police** : le texte extrait n'est pas de l'hébreu normal. Conversion utilisée (la même qu'au 6e passage du 8 décembre) : chaque signe est lu comme un octet MacRoman ; les octets E0 à FA sont les lettres א à ת ; U+E0F0 est la lettre נ ; les octets A0 à BF sont les signes ASCII correspondants (octet moins 0x80). Les trois formes de lecture ont été converties : le texte brut (lignes à l'envers, nombres à l'endroit), la lecture par position des lettres (mots à l'endroit, nombres à l'envers) et les blocs de texte de la page.
- **Contrôle par script** : chaque citation et chaque nom de station a été retrouvé dans les **trois** formes — une ligne de la lecture par position, un bloc de texte de la page, et le flux brut de la même page (à l'endroit ou à l'envers). Deux citations choisies d'abord (« חבל זה נקרא קארסט » et « אורכם של נטיפי הגזר… ») n'apparaissaient pas dans le flux brut, parce que cette colonne en sort éclatée lettre par lettre : elles ont été remplacées par deux citations qui passent les trois contrôles. **Chaque nombre publié** a été relu dans le flux brut de sa page, où les nombres sont à l'endroit : 1968, 16.3.1975, 180, 385, 91, 80, 60, 15, 5.5, 4,800, 25,000, 22, 92–100, 4.2.1974, 1.5.
- Comparé à deux documents officiels de רט״ג lus le 14 décembre 2026 par l'outil de lecture web (lecture de machine) : la [page de la réserve](https://www.parks.org.il/reserve-park/%D7%A9%D7%9E%D7%95%D7%A8%D7%AA-%D7%98%D7%91%D7%A2-%D7%9E%D7%A2%D7%A8%D7%AA-%D7%94%D7%A0%D7%98%D7%99%D7%A4%D7%99%D7%9D/) et le dossier pour les enseignants « [מערך הדרכה – מערת הנטיפים](https://static.parks.org.il/wp-content/uploads/2022/06/teachers-Netifim.pdf) ».
- La brochure ne porte aucune date d'impression.

### Sélection publiée

| Élément | Page | Citation qui le prouve |
| --- | --- | --- |
| Découverte : en mai 1968, une explosion dans la carrière הר טוב (qui fournissait du gravier pour la construction) ; différente des centaines d'explosions précédentes, elle a ouvert une petite entrée sur un monde caché ; c'est là que commence le chapitre actuel de la grotte | 2 | « הוא חשף פתח קטן לעולם קסום ומופלא » |
| Lieu et mémoire : versants ouest des הרי יהודה, au sud du נחל שורק (d'où le second nom « מערת שורק »), sur le flanc ouest du הר יעלה ; réserve déclarée le 16.3.1975 ; 180 dounams ; entrée à 385 m ; la réserve est dédiée à la mémoire d'אבשלום שוהם (blessé à סיירת שקד, mort le 4.2.1974) ; famille des premiers ביל״וים, fondateurs de ראשון לציון, גדרה et חדרה ; אבשלום פיינברג de ניל״י | 2 | « המוקדשת לזכרו של אבשלום שוהם » |
| Dimensions et climat : longueur maximale 91 m (moyenne 80), largeur maximale 80 m (moyenne 60), hauteur maximale du plafond 15 m (moyenne ≈ 5,5) ; surface ≈ 4 800 m² ; volume ≈ 25 000 m³ ; température constante toute l'année, 22 °C ; humidité entre 92 et 100 % | 2 | « האוויר במערה קבועה בכל ימות השנה » |
| Formation : couches de dolomie ; l'eau de pluie au contact du gaz carbonique forme un acide faible qui dissout la dolomie ; le gaz vient surtout du sol ; la dissolution « demande » des milliers d'années, le long des fissures ; dans la grotte le processus s'inverse et dépose le calcaire ; le karst, région de l'ex-Yougoslavie — Slovénie aujourd'hui — a donné son nom à ces processus | 2 | « מי הגשם הבאים במגע עם פחמן » |
| Types de concrétions : « מקרונים » tubulaires jusqu'à 1 m ; « נטיפי גזר » coniques, jusqu'à quelques mètres mais le plus souvent bien plus courts ; « בדים » ou « אוזני פיל » jusqu'à 1,5 m ; l'ordre des זקיפים suit celui des fissures du plafond ; נטיף et זקיף se rejoignent en colonne, parfois en cloisons qui divisent la grotte | 3 | « לאחר התנפצותה יושקע החומר המומס בה ויתגבש לזקיף » |
| Conseil : venir surtout en hiver (chaleur de la grotte, bruit du goutte-à-goutte, floraison le long du sentier d'accès) ; regarder aussi le paysage entre le parking et la grotte — par bonne visibilité, une large partie de la שפלת יהודה, parfois jusqu'à אשדוד ; maquis méditerranéen naturel et pins plantés, floraison de novembre à mai ; le centre d'animation de la réserve donne des informations | 2 | « מומלץ להגיע בעיקר בחורף » |

Stations (page 3) : התצפית המרכזית במערה ; שדה ״מקרונים״ ; נטיף וזקיף ״אהבה נכזבת״. **Ce ne sont pas des titres de parcours** : la brochure n'a pas de parcours numéroté. Ce sont trois endroits dont le nom est imprimé dans la brochure — le premier dans le paragraphe d'accessibilité, les deux autres en légendes de photos. Les trois exercices s'appuient sur les repères 2 et 1, puis 4 et 3, puis 5 et le conseil.

### Comparaison avec le cours (Drive)

Recherche par titre et par contenu dans le Drive, et recherche dans les contenus du cours déjà dans le dépôt. **Le cours n'a pas de document sur la grotte.** Aucune contradiction avec le cours.

**À relire (les textes officiels ne donnent pas le même chiffre) :**

- **Altitude de l'entrée** : 385 m dans la brochure ; « environ 400 m » dans le dossier pour les enseignants ; 405 m au point de עמוד ענן. La fiche publie 385 m, d'après la brochure.
- **Température** : 22 °C constants dans la brochure ; 22–23 °C aujourd'hui dans le dossier pour les enseignants, qui explique que la température a monté d'environ 1 °C depuis l'ouverture au public. La fiche publie le chiffre de la brochure.
- **Surface de la réserve** : 180 dounams dans la brochure ; l'article anglais de Wikipédia écrit 67 dounams et d'autres dimensions (83 × 60 m, 5 000 m²). Wikipédia n'est pas une source de la fiche ; les chiffres viennent de la brochure seule. Aucune seconde source officielle trouvée pour 180 dounams, le 16.3.1975, ni pour les dimensions.
- **Façon de visiter** : la brochure écrit « הסיור במערה הוא קבוצתי » ; la page de la réserve décrit aujourd'hui une visite libre avec un film et une réservation obligatoire. Les conditions pratiques de la fiche viennent donc de la page de la réserve, pas de la brochure.
- **Nom d'une concrétion** : la brochure imprime « אהבה נכזבת » ; la page de la réserve appelle « רומיאו ויוליה » le נטיף et le זקיף qui se rejoignent presque.

Non repris, par prudence : le chapitre « שמירת טבע במערת הנטיפים » et le phénomène de « ההתקמחות », le suivi du gaz carbonique, les dix ans écoulés entre la découverte et l'ouverture au public, le centre d'animation et ses activités, les services de la réserve, le détail de l'accessibilité, les horaires, les tarifs, le téléphone et le fax.

### Carte et conditions pratiques

- Point de référence : 31.75602, 35.02270 — le point « מערת הנטיפים / מערת אבשלום » du site עמוד ענן ([P599877](https://amudanan.co.il/w/P599877)), lu le 14 décembre 2026 par l'outil de lecture web (lecture de machine). La source ne dit pas à quel endroit de la réserve correspond ce point : ce n'est ni l'entrée, ni le parking, ni la bouche de la grotte. L'article « Avshalom Cave » de Wikipédia en anglais ne donne pas de point, seulement « à environ 2 km à l'est de בית שמש », ce qui s'accorde. L'article hébreu ne s'est pas ouvert.
- Région : « הרי ירושלים וסובב ירושלים », **provisoire**. La brochure dit « במורדות המערביים של הרי יהודה », et la vue porte sur la שפלת יהודה : le jeu n'a pas de région pour la שפלת יהודה côté Judée. Le classement automatique était « כלל ארצי או סיווג לבדיקה ». À dire si « השפלה » convient mieux.
- Conditions pratiques d'après la page de la réserve (réservation obligatoire, arriver une demi-heure avant, visite libre avec film, environ 164 marches, parcours à sens unique, glissant, partiellement éclairé, interdictions, accessibilité limitée à la première terrasse) et les règles de la brochure, page 1 (sentier seulement, ne pas toucher les concrétions, ni fumer ni manger, pas d'animaux, photo et vidéo seulement aux jours et heures prévus, silence, consignes des gardes). **Ni horaire, ni tarif, ni téléphone dans la fiche** (la brochure n'est pas datée).

### Vérifications

- `npm ci` lancé. Tests רט״ג : 76 sur 76 (`node --test tests/rtg-*.test.mjs`), dont un nouveau test pour ce lieu. Compteurs : 56 lieux, 69 documents associés, 65 fichiers de faits, 340 exercices, 102 documents prioritaires ; 5 lieux dans « הרי ירושלים וסובב ירושלים » (4 avant) ; 50 lieux dans le calque de la carte (inchangé) ; 191 documents reliés au jeu (inchangé).
- `npm test` : 290 réussis, 53 en échec, qui demandent un serveur PostgreSQL, absent de la session (52 « connect ENOENT /var/tmp/.s.PGSQL.5433 » et le test qui en dépend) : **non exécutés ici**. Même état que sur `main`. `npm test` ne contient pas les tests רט״ג : ils sont lancés à part.
- `tests/rtg-browser.mjs` : relancé ; 24 contrôles réussis ; les 2 échecs connus (« lien officiel » et « nouvel onglet ») sont toujours là, les mêmes que sur `main`.
- Navigateur (Chromium, 390×844) : fiche du lieu, onglets résumé et guidage. Textes des deux onglets relus. Pas de défilement horizontal, aucune erreur JavaScript de page (seulement des fonds de carte refusés par le proxy). **Un défaut d'affichage repéré et corrigé sans toucher au JS** : l'encadré de dates lisait « עד 1 » dans « ואורכם מגיע עד 1.5 מטרים » et le présentait comme une date. Les deux formulations ont été ajustées (« מגיע לכדי 1.5 מטרים » ; « בשנת 1968, באחד מימי חודש מאי ») ; l'encadré affiche maintenant « בשנת 1968 ». Les questions n'ont pas été jouées à l'écran. **Pas vérifié sur un vrai téléphone.**
- Fichiers publics régénérés par `build-catalog.mjs`, `build-sites.mjs`, `coverage.mjs`. Aucun JS ni CSS modifié. Aucun SQL, aucun accès à Supabase.

### Limites

**Les pages n'ont été lues qu'en texte extrait, et converties depuis un ancien gabarit de police** ; la carte d'accès, le schéma et les photos n'ont pas été vus. La brochure n'est pas datée, et elle décrit une visite guidée en groupe qui ne correspond plus à la page officielle d'aujourd'hui : elle est donc ancienne. Les dimensions, la surface et la date de déclaration ne reposent que sur elle. Le cours n'a pas de document sur la grotte. Les deux autres documents de רט״ג ont été lus par une lecture de machine, qui résume. Sélection partielle : le reste de la brochure n'est pas contrôlé. Les exercices sont nouveaux, rédigés d'après la brochure ; ce ne sont pas des questions d'examen.

## 17 décembre 2026 — passage sans fiche (déclenchement automatique, vers 5 h 23)

- **Aucune fiche écrite à ce passage.** La carte est épuisée et la liste prioritaire n'a plus de brochure en hébreu sans fiche.
- **Comptes faits dans le dépôt sur `main`** (pas de mémoire) :
  - `public/rtg/places.json` : 50 lieux, dont 30 avec un document `"fx": true`. Les 20 autres sont tous dans « Lieux sans source officielle ».
  - `content/rtg/national-coverage.json` : 102 documents prioritaires, dont 56 avec fiche (`structured: true`) et 46 sans. Ces 46 sont 33 brochures et 13 cartes.
  - Les 46 sans fiche : éditions en anglais, arabe, italien, français ou russe de lieux déjà faits ; cartes ; documents déjà écartés au 14 décembre.
- **Correction de la « Suite » du 14 décembre.** La phrase « toutes de lieux déjà faits ou sans lieu identifié » est inexacte pour **חמת טבריה** : la brochure `e37700b9fa58` (« דפדפת חמת טבריה - באנגלית ») est **en anglais seulement**, le lieu n'est pas sur la carte, il n'a pas été écarté et il n'a pas de fiche. C'est le seul lieu restant de la liste prioritaire. Une fiche tirée d'une brochure anglaise sort de la règle « brochures en hébreu d'abord » : **à trancher par Lionel**.
- Vérifiés, sans fiche à écrire : חי בר כרמל (brochure hébraïque `9b6c301b71c8`, déjà en fiche ; l'édition anglaise et l'arabe ne sont pas de nouveaux lieux), תל דן (brochure hébraïque `08d4706c710e`, déjà en fiche), גמלא (la brochure anglaise `5f3dda0a6f30` n'est pas une source de fiche ; le lieu est traité dans la fiche de יער יהודיה).
- **Aucune source ouverte à ce passage** : pas de PDF téléchargé, pas de workflow `rtg-text-out` lancé. Aucun code ni fichier public modifié, donc aucun test רט״ג relancé. Aucun SQL, aucun changement Supabase.
- Aucune réponse écrite de Lionel sur les trois suites proposées le 14 décembre n'a été trouvée dans le dépôt ni dans la session. Sa seule trace est la fusion de la PR #179 le 16 décembre.
- Lieux restants sur la carte à faire : **0**. Lieux restants de la liste prioritaire sans source hébraïque : **1** (חמת טבריה, en anglais).

## 17 décembre 2026, 8 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage**, pour la même raison que le passage de 5 h 23 : la carte est épuisée et la seule brochure restante sans fiche (חמת טבריה, `e37700b9fa58`, en anglais) attend la décision de Lionel.
- **Recomptes sur `main`** (pas de mémoire) : 50 lieux, dont 30 avec fiche (`"fx": true`), 20 écartés ; 65 fichiers de faits ; 102 documents prioritaires, dont 56 avec fiche. Aucun brouillon de fiche n'attend dans la PR : les fiches déjà en ligne sont passées par la PR #179, fusionnée le 16 décembre.
- **Brochures hébraïques restantes sans fiche** : aucune. Les 3 écartées (בטיחה, le plan du camping de חורשת טל, אבטח) restent écartées.
- **Point à voir dans la PR** : la branche `claude/rtg-quotidien` porte quatre commits `data(...)` qui ne sont pas du travail RTG (`dfd59a1` panorama, `c5d17cb` antiq, `2e382b2` tanakh, `12be715` graves) et modifient des fichiers `public/*.json`. Ils ont été laissés tels quels : ils viennent d'un autre agent ou d'un workflow, à vérifier par Lionel avant la mise en ligne.
- Moyen de lecture : aucun PDF ouvert à ce passage. Aucun code ni fichier public RTG modifié ; aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.

## 17 décembre 2026, 11 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage**, pour la même raison que les passages de 5 h 23 et de 8 h 23 : la carte est épuisée et la seule brochure restante sans fiche (חמת טבריה, `e37700b9fa58`, en anglais seul) attend la décision de Lionel.
- **Recomptes sur `main`** (pas de mémoire) : 50 lieux, dont 30 avec fiche (`"fx": true`) et 20 écartés ; 65 fichiers de faits dans `content/rtg/facts/` ; 102 documents prioritaires, dont 56 avec fiche et 46 sans.
- **Brochures hébraïques restantes sans fiche** : aucune. Ont été revérifiées ce passage : אפולוניה (`c5c6df1c8fef`) et בית גוברין (`7484daa8964e`), toutes deux rattachées à des lieux qui ont déjà une fiche, donc pas de nouveau lieu.
- **Aucune source ouverte** à ce passage : pas de PDF téléchargé, pas de workflow `rtg-text-out` lancé. Aucun code ni fichier public RTG modifié, donc aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- **Blocage relevé dans la PR #212** : elle est en conflit avec `main` (`mergeable_state: dirty`, base `5c293de`). Je ne la réécris pas : elle porte aussi quatre commits `data(...)` d'un autre agent, à résoudre par Lionel ou par cet agent.
- Lieux restants sur la carte à faire : **0**. Lieux restants de la liste prioritaire sans source hébraïque : **1** (חמת טבריה, en anglais).

## 17 décembre 2026, 14 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage**, pour la même raison que les passages de 5 h 23, 8 h 23 et 11 h 23 : la carte est épuisée et la seule brochure restante sans fiche (חמת טבריה, `e37700b9fa58`, en anglais seul) attend la décision de Lionel.
- **Recomptes sur `main`** (pas de mémoire) : 50 lieux, dont 30 avec fiche (`"fx": true`) et 20 écartés ; 102 documents prioritaires, dont 56 avec fiche et 46 sans. Parmi les 46 sans fiche, les brochures hébraïques (`lg` = he dans `public/rtg/catalog.json`) sont 5 : 3 écartées et 2 rattachées à des lieux déjà faits (אפולוניה, בית גוברין). Aucune brochure hébraïque ouverte.
- **Blocage relevé** : la PR #212 est toujours en conflit avec `main` (vérifié par `git merge-tree`). Elle porte les quatre commits `data(...)` d'un autre agent. Non résolu ici, pour ne pas réécrire ce travail.
- **Aucune source ouverte** à ce passage : pas de PDF téléchargé, pas de workflow `rtg-text-out` lancé. Aucun code ni fichier public RTG modifié, donc aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- Lieux restants sur la carte à faire : **0**. Lieux restants de la liste prioritaire sans source hébraïque : **1** (חמת טבריה, en anglais).

## 17 décembre 2026, 19 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage**, pour la même raison que les passages de 5 h 23, 8 h 23, 11 h 23 et 14 h 23 : la carte est épuisée et la seule brochure hébraïque restante sans fiche (חמת טבריה, `e37700b9fa58`, en anglais seul) attend la décision de Lionel.
- **Recomptes sur `origin/main`** (pas de mémoire) : 50 lieux, dont 30 avec fiche (`"fx": true`) et 20 écartés ; 102 documents prioritaires, dont 56 avec fiche (`structured: true`) et 46 sans.
- **Blocage relevé** : la PR #212 est toujours en conflit avec `main` (`mergeable_state: dirty`, base `5c293de`, `main` désormais à `577bd88`). Elle porte les quatre commits `data(...)` d'un autre agent. Non résolu ici, pour ne pas réécrire ce travail.
- **Aucune source ouverte** à ce passage : pas de PDF téléchargé, pas de workflow `rtg-text-out` lancé. Aucun code ni fichier public RTG modifié, donc aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- Lieux restants sur la carte à faire : **0**. Lieux restants de la liste prioritaire sans source hébraïque : **1** (חמת טבריה, en anglais).

## 17 décembre 2026, 22 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage**, pour la même raison que les passages précédents du 17 décembre : la carte est épuisée et la seule brochure restante sans fiche (חמת טבריה, `e37700b9fa58`, en anglais seul) attend la décision de Lionel. Ne pas écrire la fiche sans cette décision.
- **Recomptes sur `origin/main`** (pas de mémoire) : 50 lieux, dont 30 avec fiche (`"fx": true`) et 20 écartés ; 65 fichiers de faits dans `content/rtg/facts`.
- **Blocage relevé** : la PR #212 est toujours en conflit avec `main` (`mergeable_state: dirty`). Elle porte les quatre commits `data(...)` d'un autre agent. Non résolu ici, pour ne pas réécrire ce travail.
- **Aucune source ouverte** à ce passage : pas de PDF téléchargé, pas de workflow `rtg-text-out` lancé. Aucun code ni fichier public RTG modifié, donc aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- Lieux restants sur la carte à faire : **0**. Lieux restants de la liste prioritaire sans source hébraïque : **1** (חמת טבריה, en anglais).

## 18 décembre 2026, 5 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** La seule candidate restante est **חמת טבריה** (`e37700b9fa58`, « דפדפת חמת טבריה - באנגלית », brochure anglaise seule, 2 pages). Ce n'est pas un lieu déjà fait ni écarté, mais la règle de Lionel dit « brochures en hébreu d'abord » : le passage l'a laissée à trancher par Lionel, comme le 17 décembre.
- **Recomptes sur `claude/rtg-quotidien`** (pas de mémoire) : 50 lieux, dont 30 avec une fiche (`"fx": true`) ; 65 fichiers dans `content/rtg/facts/` ; 102 documents prioritaires, dont 56 avec fiche (`structured: true`) et 46 sans.
- **Moyen de lecture tenté** : la brochure est dans l'archive `RTG_Partie_11_sur_14.zip` du Drive (82 Mo). Le connecteur Drive refuse les fichiers de plus de 10 Mo : téléchargement impossible. Le PDF seul n'existe pas dans le Drive ; le document « Hamat Tiberias NP Family Ceremony » (423 Ko) est un autre document, qui n'est pas la source de l'inventaire. Reste le workflow `rtg-text-out` (`tools/rtg/text_out_ids.txt`, secours parks.org.il avec contrôle SHA-256) : il n'a **pas** été lancé, car il faut pousser sur la branche PR déjà en conflit. Aucun PDF n'a donc été vu, ni en image ni en texte.
- **Blocage relevé** : la PR #212 est en conflit avec `main` (`mergeable_state: dirty`) uniquement sur `public/panorama/panorama.json`, dans le commit `data(panorama)` d'un autre agent. Non résolu ici, pour ne pas réécrire ce travail.
- **Aucune source ouverte, aucun code ni fichier public RTG modifié, aucun test רט״ג relancé.** Aucun SQL, aucun accès à Supabase.
- Lieux restants sur la carte à faire : **0**. Lieux restants de la liste prioritaire sans source hébraïque : **1** (חמת טבריה, en anglais).

## 18 décembre 2026, 14 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** La seule candidate restante est toujours **חמת טבריה** (`e37700b9fa58`, brochure anglaise seule). La règle « brochures en hébreu d'abord » et la décision en attente de Lionel (17 décembre) s'appliquent : rien n'est écrit sans sa réponse.
- **Recomptes sur `origin/main` (4e92884)** : 50 lieux, dont 30 avec une fiche (`"fx": true`) et 20 écartés ; 102 documents prioritaires, dont 56 avec fiche et 46 sans.
- **Blocage relevé** : la PR #212 est toujours en conflit avec `main` (`mergeable_state: dirty`, base `5c293de`), uniquement à cause du commit `data(panorama)` d'un autre agent. Non résolu ici.
- **Aucune source ouverte** à ce passage : pas de PDF téléchargé, pas de workflow `rtg-text-out` lancé. Aucun code ni fichier public RTG modifié, donc aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- Lieux restants sur la carte à faire : **0**. Lieux restants de la liste prioritaire sans source hébraïque : **1** (חמת טבריה, en anglais).

## 18 décembre 2026, 19 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** La seule candidate reste **חמת טבריה** (`e37700b9fa58`, « דפדפת חמת טבריה - באנגלית », brochure anglaise seule, 2 pages). Elle n'est ni faite ni écartée ; la règle « brochures en hébreu d'abord » et la décision de Lionel encore attendue (17 décembre) s'appliquent. Rien n'est écrit sans sa réponse.
- **Recomptes sur `origin/main` (4e92884)** (pas de mémoire) : 50 lieux, dont 30 avec une fiche (`"fx": true`) et 20 écartés ; 65 fichiers dans `content/rtg/facts/` ; 102 documents prioritaires, dont 56 avec fiche (`structured: true`) et 46 sans.
- **Blocage relevé** : la PR #212 est toujours en conflit avec `main` (`mergeable_state: dirty`, base `5c293de`). Aucun commentaire ni revue de Lionel sur la PR. Non résolu ici, pour ne pas réécrire le travail d'un autre agent.
- **Aucune source ouverte** à ce passage : pas de PDF téléchargé, pas de workflow `rtg-text-out` lancé. Aucun code ni fichier public RTG modifié, donc aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- Lieux restants sur la carte à faire : **0**. Lieux restants de la liste prioritaire sans source hébraïque : **1** (חמת טבריה, en anglais).

## 18 décembre 2026, 22 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** La seule candidate reste **חמת טבריה** (`e37700b9fa58`, brochure anglaise seule, 2 pages). Elle n'est ni faite ni écartée ; la décision de Lionel (17 décembre) est toujours attendue. Rien n'est écrit sans sa réponse.
- **Recomptes sur `origin/main` (4e92884)** : 50 lieux, dont 30 avec une fiche (`"fx": true`) et 20 écartés ; 102 documents prioritaires, dont 56 avec fiche et 46 sans.
- **Blocage relevé** : la PR #212 est toujours en conflit avec `main`. Non résolu ici, pour ne pas réécrire le travail d'un autre agent.
- **Aucune source ouverte** à ce passage : pas de PDF téléchargé, pas de workflow `rtg-text-out` lancé. Aucun code ni fichier public RTG modifié. Aucun SQL, aucun accès à Supabase.
- Lieux restants sur la carte à faire : **0**. Lieux restants de la liste prioritaire sans source hébraïque : **1** (חמת טבריה, en anglais).

## Lieux sans source officielle

| Date | Lieu | Raison |
| --- | --- | --- |
| 7 décembre 2026 | כנסיית הקבר וכנסיית אלכסנדר נבסקי (`exam:jerusalem:holy_sepulchre`) | Ce n'est pas un site de רשות הטבע והגנים. Le seul document rattaché est un article de magazine sur קאסר אל יהוד (`3ece7cdf5366`), sans rapport avec le lieu ; ni brochure ni guide dans le catalogue. Rien n'a été écrit. |
| 7 décembre 2026 | ראש פינה — מושבת העלייה הראשונה (`exam:upper_galilee:rosh_pina`) | La moshava n'est pas un site de רשות הטבע והגנים. Ses trois documents : la brochure de כורזים (autre lieu), une recommandation d'une page (גיליון 75) et un article de magazine, « פינה יפה בגליל » (גיליון 60, `a4e274aabeaf`), lu dans le Drive : c'est une promenade dans la réserve de נחל ראש פינה, pas une brochure ni un guide, et son texte extrait est en hébreu inversé. Rien n'a été écrit. Si Lionel veut une fiche sur la réserve de נחל ראש פינה à partir de cet article, il faut qu'il le dise. |
| 7 décembre 2026 | אגמון החולה — העגורים והציפורים (`exam:upper_galilee:agamon`) | Ses six documents sont des articles de magazine, des bulletins de recherche et un rapport qui ne font que mentionner la Houla ; ni brochure ni guide sur l'אגמון dans le catalogue. La brochure « שמורת החולה » porte sur la réserve voisine, qui a déjà sa fiche. Rien n'a été écrit. |
| 7 décembre 2026 | שמורת המסרק — יער אורנים טבעי וקבר שייח (`exam:jerusalem_hills:mesrek`) | Un seul document : un article de magazine (גיליון 62) qui mentionne la réserve en page 3. Ni brochure ni guide dans le catalogue. Rien n'a été écrit. |
| 7 décembre 2026 | עולים על כביש 6 (`tour:road67:s13`) | Étape de trajet, pas un site de רשות הטבע והגנים. Ses trois documents (article, texte sur חוף בית ינאי, recueil d'études) n'ont pas ce lieu pour sujet. Rien n'a été écrit. |
| 7 décembre 2026 | הר גריזים — השומרונים והמקדש השומרוני (`exam:judea_samaria:gerizim`) | Le parc est un site de רט״ג, mais la bibliothèque n'a ni brochure ni guide à son sujet : seulement des articles et des rapports qui le mentionnent. Rien n'a été écrit. Si Lionel a la brochure de הר גריזים, il suffit de l'ajouter à la bibliothèque. |
| 7 décembre 2026 | הדרוזים בדליית אל-כרמל — בית יד לבנים (`exam:haifa_carmel:daliyat`) | Ce n'est pas un site de רשות הטבע והגנים. Seul document : un article de magazine (גיליון 65). Rien n'a été écrit. |
| 7 décembre 2026 | ראש הנקרה — הנקרות, המנהרות והגבול (`exam:upper_galilee:rosh_hanikra`) | Les grottes ne sont pas un site de רט״ג. Les documents rattachés portent sur autre chose : la brochure de אכזיב (`f3b3b03d491d`), les réserves marines du nord, le règlement de la réserve marine ראש הנקרה–אכזיב, des articles. Aucun n'a les grottes, les tunnels ou la frontière pour sujet. Rien n'a été écrit. |
| 7 décembre 2026 | חניון גבעתי — חפירות על המדרון המערבי של עיר דוד (`exam:jerusalem:givati`) | Deux documents : un article de magazine sur עיר דוד (גיליון 69) et un numéro de « חדשות בעתיקות » (août 2020). Ni brochure ni guide de רט״ג sur ce lieu dans le catalogue. Rien n'a été écrit. |
| 7 décembre 2026 | חורבת קיאפה (`exam:shfela:qeiyafa`) | Deux documents : un article de magazine de promenades (גיליון 72) et un rapport annuel. Ni brochure ni guide dans le catalogue. Rien n'a été écrit. |
| 7 décembre 2026 | עין קשתות (אום אל-קנאטיר) (`exam:golan_south:ein_keshatot`) | Deux documents : la brochure de כורזים (autre lieu, simple mention) et un article de magazine sur שביל הגולן (גיליון 72). Ni brochure ni guide de רט״ג sur ce lieu. Rien n'a été écrit. |
| 7 décembre 2026 | בת שלמה (`tour:road67:s3`) | Étape de trajet, pas un site de רשות הטבע והגנים. Ses deux documents (le mot du directeur, גיליון 74 ; un permis général) n'ont pas ce lieu pour sujet. Rien n'a été écrit. |
| 7 décembre 2026 | היכל הספר — מגילות קומראן וכתר ארם צובא (`exam:jerusalem:shrine_of_book`) | Musée, pas un site de רשות הטבע והגנים. Seul document : la brochure de קומראן (`a5740160b045`), qui porte sur un autre lieu. Rien n'a été écrit. |
| 7 décembre 2026 | מערת המכפלה (`exam:judea_samaria:machpela`) | Seul document : la brochure « תל חברון » (`0be4807f5402`), lue en entier. Son sujet est le tell ; la grotte n'y est que mentionnée. Aucune fiche sur la grotte. La brochure a servi à la fiche du site de תל חברון (5e passage), qui apparaît sous ce marqueur par un lien automatique non modifié. |
| 7 décembre 2026 | שער שכם (`exam:jerusalem:damascus_gate`) | Seul document : un numéro de « חדשות בעתיקות » (août 2020), qui le mentionne en page 3. Ni brochure ni guide. Rien n'a été écrit. |
| 7 décembre 2026 | החומה הרחבה ברובע היהודי (`exam:jerusalem:broad_wall`) | Seul document : un numéro de « חדשות בעתיקות » (mars 2024), mention en page 13. Ni brochure ni guide. Rien n'a été écrit. |
| 7 décembre 2026 | טיילת ארמון הנציב (`exam:jerusalem:haas_promenade`) | Seul document : un numéro de « חדשות בעתיקות » (septembre 2020). Ni brochure ni guide. Rien n'a été écrit. |
| 7 décembre 2026 | רמת רחל — הקיבוץ והתל (`exam:jerusalem_hills:ramat_rachel`) | Seul document : le même numéro de « חדשות בעתיקות » (septembre 2020), mention en page 2. Ni brochure ni guide. Rien n'a été écrit. |
| 7 décembre 2026 | סטלה מאריס — מנזר הכרמליתים (`exam:haifa_carmel:stella_maris`) | Le monastère n'est pas un site de רט״ג. Seul document : « חוברת ראש כרמל » (38 pages, sur la réserve marine ראש כרמל), qui le mentionne en page 7. Rien n'a été écrit. |
| 7 décembre 2026 | סוסיתא (היפוס) (`exam:golan_south:hippos`) | Le parc est un site de רט״ג, mais la bibliothèque n'a ni brochure ni guide à son sujet. La carte illustrée (`c57830c6b701`, plus de 10 Mo, non téléchargeable par le connecteur Drive) a été lue par l'aperçu texte du Drive : elle ne contient que des noms de lieux (פורום, בזיליקה, אודאון, קתדרלה…), aucune phrase dont tirer un fait. L'autre document (recueil d'études) ne fait que mentionner le lieu. Rien n'a été écrit. Si Lionel a la brochure de סוסיתא, il suffit de l'ajouter à la bibliothèque. |
| 7 décembre 2026 | זכרון יעקב (`tour:road67:s11`) | Étape de trajet, pas un site de רט״ג. Seul document : un plan de cours sur la biodiversité, mention en page 9. Rien n'a été écrit. |
| 7 décembre 2026 | תצפית מעלה לבונה (`exam:judea_samaria:maale_levona`) | Pas un site de רט״ג. Seul document : le recueil d'articles sur נבי סמואל, mention en page 51. Rien n'a été écrit. |
| 14 décembre 2026 | שמורת ים אבטח — הרחבה (hors carte ; `d3402bbc8f85`, « עלון אבטח הרחבה דיגיטלי - מונגש ») | Lu en entier (texte extrait, PDF au SHA-256 de l'inventaire, 1 page). C'est une annonce d'une page sur la déclaration d'une **réserve marine** le 17.11.2024 : but de la déclaration, étendue (entre אשדוד et אשקלון, d'environ 300 m du rivage jusqu'à environ 7 km), règles pour les pêcheurs et les bateaux, et une légende de carte. Ni histoire, ni parcours, ni stations, et le public ne s'y promène pas : pas de quoi écrire cinq repères. Rien n'a été écrit. Même cas que בטיחה. |
| 8 décembre 2026 | שמורת טבע הבטיחה (hors carte ; `523e7810c433`, « בטיחה פלאייר ») | Lu en entier (texte extrait, PDF au SHA-256 de l'inventaire). C'est une annonce d'une page (déclaration de la réserve en 2021, interdictions, quatre sentiers en une ligne chacun), pas une brochure de visite : ni histoire ni stations, pas de quoi écrire cinq repères. Rien n'a été écrit. |
| 8 décembre 2026 | Plan du camping de חורשת טל (hors carte ; `0765cccde748`) | Vu en image (copie Drive, SHA-256 de l'inventaire) : une page, une légende et des numéros de bungalows, aucune phrase. Ce n'est pas une source ; la fiche de חורשת טל vient de la brochure `63795299d22b`. |

## Suite

**La carte est épuisée** : sur 50 lieux (`places.json`), 30 ont leur propre fiche, 20 sont écartés (correction du 21 décembre, 17 h 23 : le compte 24/22 était faux) (dont מערת המכפלה, sous lequel la carte affiche la fiche de תל חברון). Aucun ne reste à examiner.

Les passages suivants prennent, **dans l'ordre de `priorityDocuments` de `content/rtg/national-coverage.json`**, la première brochure en hébreu qui n'a pas encore de fiche (`structured: false`), une par passage ; les éditions en d'autres langues d'un lieu déjà fait ne comptent pas. Faits ou écartés le 8 décembre : בטיחה (écarté), בית שערים (fait), אשכול – פארק הבשור (fait), בית אלפא (fait), ארבל (fait), חורשת טל (fait ; son plan de camping écarté), ירקון (fait : fiche sur תל אפק, distincte de מקורות הירקון). Faits le 9 décembre : כורזים, תל מגידו, מעיין חרוד, עין חמד, עין עבדת, קומראן. Faits le 10 décembre : שבטה, תל חצור. Faits le 12 décembre : תל ערד, מכתש רמון, מנזר אבתימיוס, עין פרת, יער יהודיה, כוכב הירדן. Faits le 13 décembre : נחל מערות, נחל שניר, עיינות צוקים, נחל אל־על, נחל ג׳ילבון, נחל עיון. Le 14 décembre : עין אפק (fait), אבטח (écarté), מערת הנטיפים (fait).

**Il ne reste plus aucun lieu nouveau à faire.** Au 14 décembre 2026, la liste prioritaire compte 102 documents, dont 56 ont leur fiche. Les 46 autres ont été passés en revue à ce passage :

- **10 en hébreu**, aucun exploitable comme lieu nouveau : 3 écartés après lecture (בטיחה `523e7810c433`, le plan du camping de חורשת טל `0765cccde748`, אבטח `d3402bbc8f85`) ; 5 documents de lieux **qui ont déjà leur fiche** (brochures de אפולוניה `c5c6df1c8fef` et de בית גוברין `7484daa8964e`, dépliant-carte de מגדל צדק `5be92ea21a0e`, cartes de נחל פרת `4f493ca84e2d` et de מערת הנטיפים `1904cfac519f`) ; 2 cartes qui ne sont pas des lieux (« מפת המסלול לשימושכם » `287c5f89d080`, « מפת חניוני לילה » `73b2a78b4ccb`).
- **36 en langue étrangère ou indéterminée** : 30 éditions en anglais, 1 en arabe (חי בר כרמל) et 5 cartes sans langue claire, toutes de lieux déjà faits ou sans lieu identifié. Après le cas de מערת הנטיפים, les 5 cartes à langue indéterminée ont été regardées une par une : ce sont des cartes, pas des brochures ; aucune brochure hébraïque ne se cache parmi elles.

**À dire à Lionel** : la tâche quotidienne a fait le tour de la bibliothèque. Trois suites possibles, à son choix — (1) arrêter la tâche ; (2) la faire porter sur les brochures en **langues étrangères** des lieux déjà faits, pour vérifier les fiches existantes ou préparer des versions traduites ; (3) la faire porter sur les documents de la bibliothèque qui ne sont ni brochures ni guides (articles de magazine, « מדריך למדריך » restants, études), avec un niveau de preuve à redéfinir. Sans sa réponse, **les prochains passages n'écriront rien de nouveau** et se contenteront de redire ce point. Correction du 17 décembre : חמת טבריה (brochure anglaise seule) n'est ni faite ni écartée ; voir la section du 17 décembre.

**Notes pour la suite.** Au 2e passage du 14 décembre (מערת הנטיפים) : la brochure est imprimée dans l'ancien gabarit de police ; la conversion MacRoman décrite plus bas marche bien, mais une colonne de la page sort éclatée lettre par lettre dans le flux brut — choisir les citations qui passent les trois formes de lecture (contrôle par script). Les nombres sont à l'endroit dans le flux brut et à l'envers dans la lecture par position. Attention aussi à l'encadré de dates de la fiche (`public/rtg-sheet.js`, `dateSpans`) : il lit « עד 1 » dans « עד 1.5 מטרים » et il ne reconnaît ni « מאי 1968 » seul ni les dates au format 16.3.1975 ; formuler « בשנת ... » quand on veut une puce de date, et éviter « עד » devant un nombre qui n'est pas une année. Au 1er passage du 14 décembre (עין אפק) : un lien automatique faux était à retirer dans `corrections.json` (`"links": []`) : regarder le champ `ln` du document dans `public/rtg/catalog.json` avant d'écrire ; `npm test` ne contient pas les tests רט״ג.

**Brochures en ancienne police** (comme ירקון et מערת הנטיפים, `quality` proche de 0 dans l'inventaire) : le texte extrait n'est pas de l'hébreu normal. Conversion utilisée : chaque signe est lu comme un octet MacRoman ; les octets E0 à FA sont les lettres א à ת ; U+E0F0 est la lettre נ ; les octets A0 à BF sont les signes ASCII correspondants (octet moins 0x80 : chiffres, ponctuation, parenthèses inversées). Le texte brut a ses lignes à l'envers et ses nombres à l'endroit ; la lecture par position (`vis`) a ses mots à l'endroit et ses nombres à l'envers. Vérifier chaque nombre dans les deux. **Un document classé `en` dans l'inventaire peut être une brochure hébraïque** mal détectée à cause de cette police : contrôler avant d'écarter. L'outil de lecture web demande parfois une autorisation que personne ne peut donner pendant un passage automatique : ne pas compter dessus.

## 19 décembre 2026, 8 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** La seule candidate reste **חמת טבריה** (`e37700b9fa58`, « דפדפת חמת טבריה - באנגלית », brochure anglaise seule, 2 pages). Elle n'est ni faite ni écartée ; la décision de Lionel (17 décembre) est toujours attendue. Rien n'est écrit sans sa réponse.
- **Recomptes sur `origin/main` (4e92884)** (pas de mémoire) : 50 lieux, dont 30 avec une fiche (`"fx": true`) et 20 écartés ; 102 documents prioritaires, dont 56 avec fiche et 46 sans. Les 46 sans fiche ont été relues par titre : éditions en anglais, italien, russe, arabe ou français, cartes, et documents déjà écartés ou déjà traités. Aucune brochure en hébreu nouvelle.
- **Blocage relevé** : la PR #212 est toujours en conflit avec `main` (`mergeable_state: dirty`, base `5c293de`), uniquement à cause du commit `data(panorama)` d'un autre agent. Aucun commentaire ni revue de Lionel sur la PR. Non résolu ici, pour ne pas réécrire le travail d'un autre agent.
- **Aucune source ouverte** à ce passage : pas de PDF téléchargé, pas de workflow `rtg-text-out` lancé. Aucun code ni fichier public RTG modifié, donc aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- Lieux restants sur la carte à faire : **0**. Lieux restants de la liste prioritaire sans source hébraïque : **1** (חמת טבריה, en anglais).

## 19 décembre 2026, 11 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** La seule candidate restante est toujours **חמת טבריה** (`e37700b9fa58`, « דפדפת חמת טבריה - באנגלית », brochure anglaise seule, 2 pages). Elle n'est ni faite ni écartée. La règle « brochures en hébreu d'abord » ne tranche pas si une brochure en anglais peut ouvrir un nouveau lieu : c'est la décision de Lionel, toujours attendue depuis le 17 décembre. Rien n'est écrit sans sa réponse.
- **Source non lue** : le PDF officiel (`static.parks.org.il/wp-content/uploads/2022/07/…-אוגוסט-2016.pdf`) est refusé par le proxy de la session (HTTP 403, « connect_rejected ») ; l'archive Drive `RTG_Partie_11_sur_14.zip` fait 82 Mo, au-delà de la limite de 10 Mo du connecteur. Aucune page vue, ni en image ni en texte. Le workflow `rtg-text-out` n'a pas été lancé : il faut pousser sur la branche de la PR, et la décision sur la langue reste à prendre avant tout.
- **Recomptes sur `origin/main` (f935935)** (pas de mémoire) : 50 lieux, dont 30 avec fiche (`"fx": true`) et 20 écartés, 0 restant sur la carte ; 65 fichiers dans `content/rtg/facts/` ; 102 documents prioritaires, dont 56 avec fiche (`structured: true`) et 46 sans. Parmi les 46, aucune brochure en hébreu nouvelle.
- **Blocage relevé** : la PR #212 est en conflit avec `main` (base `5c293de`, `main` désormais à `f935935`). Elle porte les commits `data(...)` d'un autre agent (panorama, antiq, tanakh, graves) : non résolu ici, pour ne pas réécrire ce travail.
- **Aucun code ni fichier public RTG modifié**, donc aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- Lieux restants sur la carte à faire : **0**. Lieux restants de la liste prioritaire sans source hébraïque : **1** (חמת טבריה, en anglais).
- **Question pour Lionel** : (a) une brochure en anglais peut-elle ouvrir un nouveau lieu (חמת טבריה), ou arrête-t-on la tâche ? (b) si oui, lui faut-il une copie du PDF (hébreu ou anglais) déposée dans la bibliothèque du Drive, puisque la source n'est pas joignable depuis la session ? (c) résoudre le conflit de la PR #212 avant la mise en ligne.

## 19 décembre 2026, 14 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** La seule candidate reste **חמת טבריה** (`e37700b9fa58`, « דפדפת חמת טבריה - באנגלית », brochure anglaise seule, 2 pages). Elle n'est ni faite ni écartée. La décision de Lionel (17 décembre : une brochure en anglais peut-elle ouvrir un nouveau lieu ?) est toujours attendue : aucune réponse dans l'issue #80 ni sur la PR #212 à ce passage. Rien n'est écrit sans elle.
- **Source non lue** : même blocage qu'au passage de 11 h 23. Le PDF officiel est refusé par le proxy (403), et l'archive Drive `RTG_Partie_11_sur_14.zip` fait 82 Mo, au-delà de la limite de 10 Mo du connecteur. Le workflow `rtg-text-out` n'a pas été lancé : il faudrait modifier `tools/rtg/text_out_ids.txt` et pousser, ce qui suppose déjà la réponse de Lionel. Aucune page vue, ni en image ni en texte.
- **Recomptes sur `origin/main` (f935935)** (pas de mémoire) : 50 lieux, dont 30 avec fiche et 20 écartés, 0 restant sur la carte ; 102 documents prioritaires, dont 56 avec fiche et 46 sans. Aucune brochure en hébreu nouvelle.
- **Blocage relevé** : la PR #212 reste en conflit avec `main` (`mergeable_state: dirty`, base `5c293de`), à cause du commit `data(panorama)` d'un autre agent. Non résolu ici, pour ne pas réécrire ce travail.
- **Aucun code ni fichier public RTG modifié**, donc aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- Lieux restants sur la carte à faire : **0**. Lieux restants de la liste prioritaire sans source hébraïque : **1** (חמת טבריה, en anglais).

## 19 décembre 2026, 19 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** La seule candidate reste **חמת טבריה** (`e37700b9fa58`, « דפדפת חמת טבריה - באנגלית », brochure anglaise seule). Elle n'est ni faite ni écartée ; la décision de Lionel est toujours attendue.
- **Recomptes sur `origin/main` (f935935)** (pas de mémoire) : 50 lieux, dont 30 avec fiche et 20 écartés, 0 restant sur la carte ; 65 fichiers de faits dans `content/rtg/facts/` ; 102 documents prioritaires, dont 56 avec fiche (`structured: true`) et 46 sans.
- **Blocage relevé** : la PR #212 reste en conflit avec `main` (`mergeable_state: dirty`, vérifié par `git merge-tree`). Le conflit vient du commit `data(panorama)` d'un autre agent. Non résolu ici, pour ne pas réécrire ce travail.
- **Aucune source ouverte** à ce passage : pas de PDF téléchargé, pas de workflow `rtg-text-out` lancé. Aucun code ni fichier public RTG modifié, donc aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- Lieux restants sur la carte à faire : **0**. Lieux restants de la liste prioritaire sans source hébraïque : **1** (חמת טבריה, en anglais).

## 19 décembre 2026, 22 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** La seule candidate reste **חמת טבריה** (`e37700b9fa58`, brochure anglaise seule). Elle n'est ni faite ni écartée ; la décision de Lionel (question du 17 décembre) n'est toujours pas arrivée : ni sur l'issue #80, ni sur la PR #212, ni dans SUIVI.md. Rien n'est écrit sans elle.
- **Recomptes sur `origin/main`** (pas de mémoire) : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant sur la carte ; 65 fichiers dans `content/rtg/facts/` (identique sur la branche) ; aucune fiche en attente dans la PR.
- **Blocage** : la PR #212 reste en conflit avec `main` (`mergeable_state: dirty`), à cause des commits `data(...)` d'un autre agent. Non résolu ici.
- **Aucune source ouverte** à ce passage, aucun code ni fichier public RTG modifié, aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.

## 20 décembre 2026, 5 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** La seule candidate reste **חמת טבריה** (`e37700b9fa58`, brochure anglaise seule). Elle n'est ni faite ni écartée ; la question posée à Lionel le 17 décembre (une brochure en anglais peut-elle ouvrir un nouveau lieu ?) n'a toujours pas de réponse dans le dépôt. Rien n'est écrit sans elle.
- **Recomptes sur `origin/main` (f935935)**, comptés dans le dépôt : 50 lieux, dont 30 avec fiche (`"fx": true`) et 20 écartés, 0 restant sur la carte ; 65 fichiers dans `content/rtg/facts/` ; 102 documents prioritaires, dont 56 avec fiche et 46 sans ; 0 brochure en hébreu nouvelle.
- **Source non lue** : le PDF de חמת טבריה est refusé par le proxy de la session. La voie `rtg-text-out` n'a pas été lancée, car elle suppose la réponse de Lionel sur les brochures en langue étrangère.
- **Blocage 1, PR #212 en conflit avec `main`** (`mergeable_state: dirty`). Le seul fichier en conflit est `public/panorama/panorama.json`. La branche porte le commit `dfd59a1` « data(panorama) », posé par un autre agent ; `main` a déjà sa propre version (`68cf155`, même intitulé). Non résolu ici, pour ne pas réécrire ce travail. Proposition : garder la version de `main` pour ce fichier.
- **Aucun code ni fichier public RTG modifié**, aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- **Questions pour Lionel** : (a) une brochure en anglais peut-elle ouvrir un nouveau lieu (חמת טבריה) ? Si oui, la fiche serait en hébreu avec des citations en anglais : cela s'écarte du niveau de preuve actuel, à valider. (b) Ou arrête-t-on la tâche ? (c) Feu vert pour résoudre le conflit de la PR #212 en gardant la version de `main` pour `panorama.json` ?

## 20 décembre 2026, passage programmé (8 h 23) — aucune fiche

- **Aucune fiche écrite à ce passage.** Aucun lieu de la carte n'est ouvert, et aucune brochure en hébreu nouvelle n'est exploitable (les 46 documents prioritaires sans fiche ont été passés en revue le 14 décembre). Seule candidate restante : חמת טבריה (`e37700b9fa58`, brochure anglaise seule), toujours en attente de la décision de Lionel.
- **Recomptes sur `origin/main` (f935935)** : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant sur la carte ; 65 fichiers dans `content/rtg/facts/` ; 102 documents prioritaires, 56 avec fiche, 46 sans.
- **Blocage** : PR #212 en conflit avec `main` (`mergeable_state: dirty`), non résolu ici.
- Aucune source lue, aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.

## 20 décembre 2026, 11 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : rien de nouveau à ouvrir sur le calque. Aucune brochure en **hébreu** nouvelle : les brochures hébraïques de la liste prioritaire sont soit déjà faites, soit écartées, soit des cartes (vérifié par titre et par lieu sur `origin/main`).
- **Candidates restantes, uniquement en anglais, hors carte** (d'après les titres, non ouvertes à ce passage) : חמת טבריה (`e37700b9fa58`), גמלא (`5f3dda0a6f30`), שמורת תל דן (`26a06883880b`), חי בר כרמל (`ee084bcc4f9d` en anglais, `3fe1375b1177` en arabe). Elles ne sont ni faites ni écartées. La question posée à Lionel le 17 décembre (une brochure en anglais peut-elle ouvrir un nouveau lieu ?) reste sans réponse dans l'issue #80, la PR #212 et SUIVI.md. Rien n'est écrit sans elle.
- **Source non lue à ce passage** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé, pas de nouvelle tentative d'accès au PDF de חמת טבריה (refusé par le proxy aux passages précédents). Aucune page vue, ni en image ni en texte.
- **Recomptes sur `origin/main` (8e5e58c)**, comptés dans le dépôt (pas de mémoire) : 50 lieux sur la carte, dont 30 avec fiche (`"fx": true`) et 20 écartés, 0 restant ; 65 fichiers dans `content/rtg/facts/` ; 102 documents prioritaires, dont 56 avec fiche et 46 sans, tous en brochure ou carte, aucun en hébreu nouveau.
- **Blocage, PR #212 en conflit avec `main`** (`mergeable_state: dirty`, base `5c293de`). Vérifié à ce passage par `git merge-tree` : trois fichiers en conflit, `public/panorama/panorama.json` (commit `dfd59a1`, déjà signalé) et, depuis le commit `data(graves)` de `main` (`12179b3`), `public/graves/graves.json` et `public/graves/wiki-template.json`. Ce sont des données d'autres agents. Non résolu ici, pour ne pas réécrire leur travail.
- Aucun code ni fichier public RTG modifié, aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- **Questions pour Lionel** : (a) une brochure en anglais peut-elle ouvrir un nouveau lieu (חמת טבריה, גמלא, תל דן, חי בר כרמל) ? Si oui, la fiche serait écrite en hébreu avec des citations anglaises : écart au niveau de preuve actuel, à valider. (b) Sinon, arrête-t-on la tâche quotidienne ? (c) Feu vert pour résoudre le conflit de la PR #212 en gardant la version de `main` pour les trois fichiers de données, ou préfères-tu le faire toi-même ?

## 20 décembre 2026, 14 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant. Aucune brochure en **hébreu** nouvelle : les 46 documents prioritaires sans fiche ont été passés en revue le 14 décembre, et recomptés à ce passage.
- **Candidates restantes, uniquement en anglais, hors carte** : חמת טבריה (`e37700b9fa58`), גמלא (`5f3dda0a6f30`), שמורת תל דן (`26a06883880b`), חי בר כרמל (`ee084bcc4f9d` en anglais, `3fe1375b1177` en arabe). Non ouvertes à ce passage. La question posée à Lionel le 17 décembre (une brochure en anglais peut-elle ouvrir un nouveau lieu ?) n'a pas de réponse : ni sur l'issue #80, ni sur la PR #212 (seuls des bots y ont écrit depuis le 17 décembre). Rien n'est écrit sans elle.
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé, aucune nouvelle tentative d'accès (selon le journal, le PDF de חמת טבריה a été refusé par le proxy aux passages précédents).
- **Recomptes sur `origin/main` (73d233c)**, comptés dans le dépôt : 50 lieux, 30 avec fiche, 20 écartés, 0 restant ; 65 fichiers dans `content/rtg/facts/` ; 102 documents prioritaires, dont 56 avec fiche et 46 sans.
- **Blocage, PR #212 en conflit avec `main`** (`mergeable_state: dirty`, base `5c293de`). Non résolu ici, comme aux passages précédents : ce sont des fichiers de données d'autres agents.
- Aucun code ni fichier public RTG modifié, aucun test רט״ג relancé (rien de nouveau à tester). Aucun SQL, aucun accès à Supabase.
- **Prochain lieu** : aucun. La suite dépend de la réponse de Lionel (voir les questions de la PR #212).

## 20 décembre 2026, 19 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (lieu ayant un document `"fx": true`), 20 écartés, 0 restant. Aucune brochure en hébreu nouvelle.
- **Recomptes sur `origin/main` (73d233c)**, comptés dans le dépôt : 50 lieux (`public/rtg/places.json`), 65 fichiers dans `content/rtg/facts/`, 102 documents prioritaires dont 56 avec fiche et 46 sans.
- **Candidate restante, hors carte et en anglais seul** : חמת טבריה (`e37700b9fa58`, « דפדפת חמת טבריה - באנגלית », 2 pages). Non écrite : la question posée à Lionel le 17 décembre (une brochure en anglais peut-elle ouvrir un lieu ?) n'a pas de réponse dans le dépôt.
- **Source non lue** : le PDF officiel (`static.parks.org.il`) est refusé par le proxy de la session (HTTP 403, `connect_rejected`). Copie Drive non ouverte à ce passage. Aucune page vue, ni en image ni en texte.
- **Blocage, PR #212 en conflit avec `main`** (`mergeable: false`, `mergeable_state: dirty`, base `5c293de`). Non résolu ici, pour ne pas réécrire le travail d'un autre agent.
- Aucun code ni fichier public RTG modifié, aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- **Prochain lieu** : aucun. La suite dépend de la réponse de Lionel.

## 20 décembre 2026, 22 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant.
- **Recomptes sur `origin/main` (e4cdbcf)**, comptés dans le dépôt : 50 lieux, 65 fichiers dans `content/rtg/facts/`, 102 documents prioritaires dont 56 avec fiche et 46 sans. `main` a avancé depuis le passage de 19 h 23 (73d233c → e4cdbcf) mais sans changement sur les fichiers רט״ג.
- **Candidates restantes, en anglais seul, hors carte** : חמת טבריה (`e37700b9fa58`), גמלא, תל דן, חי בר כרמל. Aucune n'est écrite : la question posée à Lionel le 17 décembre (une brochure en anglais peut-elle ouvrir un lieu ?) n'a toujours pas de réponse, ni sur l'issue #80 ni sur la PR #212.
- **Source non lue** : aucune nouvelle tentative d'accès au PDF de חמת טבריה (refusé par le proxy aux passages précédents). Aucune page vue.
- **Blocage, PR #212 en conflit avec `main`** : vérifié à ce passage par `git merge-tree`, quatre fichiers en conflit (`public/antiq/antiq.json`, `public/graves/graves.json`, `public/graves/wiki-template.json`, `public/panorama/panorama.json`). Ce sont des données d'autres agents. Non résolu ici.
- Aucun code ni fichier public RTG modifié, aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- **Prochain lieu** : aucun. Questions pour Lionel, dans la PR #212 : (a) une brochure en anglais peut-elle ouvrir un lieu ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit de la PR en gardant la version de `main` pour les fichiers de données ?

## 21 décembre 2026, 5 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant. Aucune brochure en **hébreu** nouvelle : les 46 documents prioritaires sans fiche sont ceux du passage du 14 décembre (10 hébreux traités, 36 en langue étrangère ou indéterminée).
- **Recomptes sur `origin/main` (e4cdbcf)**, comptés dans le dépôt : 50 lieux, 30 avec fiche, 20 écartés ; 102 documents prioritaires, dont 56 avec fiche et 46 sans (33 brochures, 13 cartes).
- **Candidate restante, hors carte, en anglais seul** : חמת טבריה (`e37700b9fa58`, « דפדפת חמת טבריה - באנגלית »). Non écrite. Motif : une fiche tirée d'une brochure anglaise aurait des citations en anglais sur un écran hébreu, ce que `CLAUDE.md` interdit (« jamais deux langues mélangées sur un même écran »). Il faut donc la décision de Lionel sur ce point, qui reste sans réponse (issue #80, PR #212).
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé, aucune nouvelle tentative d'accès au PDF officiel. Aucune page vue, ni en image ni en texte.
- **Cartes non retenues** (rappel, sans les relire) : une carte n'est pas une brochure ou un guide, donc pas une source de fiche au sens de l'étape 1 (carte de Tel Lachish `547ee8eb808f`, Palmachim `3d147944563b`, Ein Tzukim `101ad2817c8d`, Sousita `c57830c6b701`, et les autres cartes sans langue claire).
- **Blocage, PR #212 en conflit avec `main`** (`mergeable: false`, `mergeable_state: dirty`, tête `7018162`). Non résolu ici : ce sont des données d'autres agents (voir passages du 20 décembre).
- Aucun code ni fichier public RTG modifié, aucun test רט״ג relancé (rien de nouveau à tester). Aucun SQL, aucun accès à Supabase.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu. Questions pour Lionel, dans la PR #212 : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit de la PR en gardant la version de `main` pour les fichiers de données ?

## 21 décembre 2026, 8 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant. Aucune brochure en **hébreu** nouvelle dans les 102 documents prioritaires (56 avec fiche, 46 sans).
- **Recomptes sur `origin/main` (e4cdbcf)**, comptés dans le dépôt : 50 lieux, 30 avec fiche ; 65 fichiers dans `content/rtg/facts/` ; 102 documents prioritaires, dont 56 avec fiche et 46 sans.
- **Candidate restante, hors carte, en anglais seul** : חמת טבריה (`e37700b9fa58`, « דפדפת חמת טבריה - באנגלית », brochure de 2016). Non écrite, pour la raison du passage de 5 h 23 : des citations en anglais sur un écran hébreu contreviennent à `CLAUDE.md`. La décision de Lionel reste attendue.
- **Source non lue** : aucune nouvelle tentative d'accès au PDF officiel (refusé par le proxy aux passages précédents). Aucune page vue, ni en image ni en texte.
- **Blocage, PR #212 en conflit avec `main`** (`mergeable: false`, `mergeable_state: dirty`, base `5c293de`, tête `e6bfd1d`). Non résolu ici : ce sont des données d'autres agents.
- Aucun code ni fichier public RTG modifié, aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu (questions (a), (b), (c) ci-dessus, dans la PR #212).

## 21 décembre 2026, 11 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant.
- **Recomptes sur `origin/main` (e63da40)**, comptés dans le dépôt : 50 lieux, 30 avec fiche ; 102 documents prioritaires, dont 56 avec fiche et 46 sans. Les 46 sans fiche sont celles des passages précédents : éditions en anglais, arabe, russe, italien ou français, cartes, et documents déjà traités. Aucune brochure en hébreu nouvelle.
- **Candidate restante, hors carte, en anglais seul** : חמת טבריה (`e37700b9fa58`). Non écrite, pour la même raison que les passages précédents : une fiche tirée d'une brochure anglaise aurait des citations en anglais sur un écran hébreu, ce que `CLAUDE.md` interdit. Décision de Lionel toujours attendue.
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Aucune page vue, ni en image ni en texte.
- **Blocage, PR #212 en conflit avec `main`** (`mergeable: false`, `mergeable_state: dirty`, base `5c293de`). Aucune réponse de Lionel dans la PR (seuls les bots Vercel et Cloudflare y ont commenté). Non résolu ici : ce sont des données d'autres agents.
- Aucun code ni fichier public RTG modifié, aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu. Questions restées ouvertes dans la PR #212 : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit de la PR en gardant la version de `main` pour les fichiers de données ?

## 21 décembre 2026, 17 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant. Recompté sur `origin/main` (e63da40) et sur la branche : identique.
- **Recomptes** : `content/rtg/national-coverage.json` a 102 documents prioritaires, 56 avec fiche et 46 sans. Les 46 sans fiche, par langue (catalogue) : 30 en anglais, 10 en hébreu, 3 mixtes, 2 sans langue, 1 en arabe. Les 10 en hébreu sont ceux des passages précédents : 3 écartés, 5 de lieux déjà faits, 2 cartes.
- **Candidate restante, hors carte, en anglais seul** : חמת טבריה (`e37700b9fa58`, « דפדפת חמת טבריה - באנגלית », 2 pages). Non écrite : même raison qu'aux passages précédents, la décision de Lionel est attendue.
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Aucune page vue.
- **PR #212 toujours en conflit** (`mergeable_state: dirty`, base `5c293de`, `main` à e63da40, 36 commits derrière). Ce qui diffère de `main`, hors journal, ce sont des fichiers de données d'autres agents (`public/antiq`, `public/graves`, `public/panorama`, `public/tanakh`). Non résolu ici.
- **Aucune réponse de Lionel dans la PR** : seuls les bots Vercel et Cloudflare y ont commenté.
- Aucun code ni fichier public RTG modifié, aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (dans la PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données ?
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 21 décembre 2026, 22 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant.
- **Recomptes sur `origin/main` (e63da40)**, comptés dans le dépôt : 50 lieux, 30 avec fiche ; 102 documents prioritaires, dont 56 avec fiche et 46 sans. Aucune brochure en **hébreu** nouvelle.
- **Candidate restante, hors carte, en anglais seul** : חמת טבריה (`e37700b9fa58`). Non écrite : une fiche tirée d'une brochure anglaise aurait des citations en anglais sur un écran hébreu, ce que `CLAUDE.md` interdit. Décision de Lionel toujours attendue.
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Aucune page vue.
- **PR #212 toujours en conflit** (`mergeable_state: dirty`) avec `main`. Non résolu ici : ce sont des données d'autres agents.
- **Aucune réponse de Lionel** dans la PR #212 ni dans l'issue #80.
- Aucun code ni fichier public RTG modifié, aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données ?
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 22 décembre 2026, 5 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant.
- **Recomptes sur `origin/main` (e63da40)**, comptés dans le dépôt : 50 lieux, 30 avec fiche ; 102 documents prioritaires, dont 56 avec fiche et 46 sans. Aucune brochure en **hébreu** nouvelle : les 46 restants sont des éditions en anglais, italien, arabe, des cartes et des lieux déjà faits.
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Aucune page vue, ni en image ni en texte.
- **Candidate restante, hors carte, en anglais seul** : חמת טבריה (`e37700b9fa58`). Non écrite : une fiche tirée d'une brochure anglaise aurait des citations en anglais sur un écran hébreu, ce que `CLAUDE.md` interdit. Décision de Lionel attendue.
- **PR #212 toujours en conflit** (`mergeable_state: dirty`, base `5c293de`, `main` à e63da40). Non résolu ici : ce sont des données d'autres agents. Aucune réponse de Lionel dans la PR.
- Aucun code ni fichier public RTG modifié, aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données ?
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 22 décembre 2026, 8 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant.
- **Recomptes sur `origin/main` (e63da40)** : 50 lieux, 30 avec fiche ; 102 documents prioritaires, dont 56 avec fiche et 46 sans. Aucune brochure en hébreu nouvelle.
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **Candidate restante, hors carte, anglais seul** : חמת טבריה (`e37700b9fa58`). Non écrite, décision de Lionel attendue.
- **PR #212 toujours en conflit** (`mergeable_state: dirty`). Aucune réponse de Lionel dans la PR (seuls les commentaires automatiques Vercel et Cloudflare).
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données ?
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 22 décembre 2026, 11 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant.
- **Recomptes sur `origin/main` (fe47de7 pour la branche, main inchangé depuis e63da40)** : 102 documents prioritaires, 56 avec fiche, 46 sans. Les brochures en hébreu encore ouvertes (אפולוניה, בית גוברין, חורשת טל, אבטח, בטיחה) sont des lieux déjà faits ou des documents écartés (voir passages du 14 décembre). Les autres éditions sont en anglais, italien, russe, arabe ou français.
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé.
- **Candidate restante, hors carte, en anglais seul** : חמת טבריה (`e37700b9fa58`). Non écrite : des citations anglaises sur un écran hébreu, ce que `CLAUDE.md` interdit. Décision de Lionel attendue.
- **PR #212 toujours en conflit avec `main`** (vérifié avec `git merge-tree`). Non résolu ici : ce sont des données d'autres agents, et Lionel a demandé à trancher.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données ?
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 22 décembre 2026, 14 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant.
- **Recomptes sur `origin/main` (f3f7d67)**, comptés dans le dépôt : 50 lieux, 30 avec fiche ; 102 documents prioritaires, dont 56 avec fiche et 46 sans. Aucune brochure en **hébreu** nouvelle. Les brochures hébraïques encore ouvertes (אפולוניה, בית גוברין, חורשת טל, אבטח, בטיחה) ont déjà un lieu fait ou sont écartées ; vérifié dans `public/rtg/places.json`.
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **Candidate restante, hors carte, anglais seul** : חמת טבריה (`e37700b9fa58`). Non écrite : des citations anglaises sur un écran hébreu, ce que `CLAUDE.md` interdit. Décision de Lionel attendue.
- **PR #212 toujours en conflit avec `main`** (`mergeable_state: dirty`, base `5c293de`, tête `35d32ab`). Aucun commentaire ni revue de Lionel dans la PR. Non résolu ici : ce sont des données d'autres agents.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données ?
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 22 décembre 2026, 19 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant.
- **Recomptes sur `origin/main` (f3f7d67)**, comptés dans le dépôt : 50 lieux, 30 avec fiche ; 102 documents prioritaires, dont 56 avec fiche et 46 sans.
- **Brochures hébraïques encore sans fiche, vérifiées dans `content/rtg/site-groups.json`** : אפולוניה (`c5c6df1c8fef`) et בית גוברין (`7484daa8964e`) sont des `site_source` de lieux qui ont déjà leur fiche ; בטיחה, אבטח et le plan de חורשת טל sont écartés. Aucune brochure hébraïque nouvelle.
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **Candidate restante, hors carte, anglais seul** : חמת טבריה (`e37700b9fa58`). Non écrite : des citations anglaises sur un écran hébreu, ce que `CLAUDE.md` interdit. Décision de Lionel attendue.
- **PR #212 toujours en conflit avec `main`** (`mergeable_state: dirty`, base `5c293de`). Aucun commentaire ni revue de Lionel dans la PR depuis le 17 décembre (seuls les bots Vercel et Cloudflare). Non résolu ici : ce sont des données d'autres agents.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données ?
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 22 décembre 2026, 22 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant.
- **Recomptes sur `origin/main` (f3f7d67)**, comptés dans le dépôt : 50 lieux, 30 avec fiche ; 102 documents prioritaires, dont 56 avec fiche et 46 sans.
- **Brochures hébraïques sans fiche** : aucune nouvelle. אפולוניה et בית גוברין sont déjà rattachées à des lieux faits ; בטיחה, אבטח et le plan de חורשת טל sont écartés.
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **Candidate restante, hors carte, anglais seul** : חמת טבריה (`e37700b9fa58`). Non écrite, décision de Lionel attendue (voir le passage de 17 décembre).
- **PR #212 toujours en conflit avec `main`** (`mergeable_state: dirty`). Aucune réponse de Lionel dans la PR (dernier commentaire : bot Vercel du 17 décembre). Non résolu ici : ce sont des données d'autres agents.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données ?
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 23 décembre 2026, 8 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant (`public/rtg/places.json` de `origin/main` f3f7d67).
- **Recomptes sur `origin/main` (f3f7d67)** : `content/rtg/national-coverage.json` compte 102 documents prioritaires, dont 56 avec fiche et 46 sans. Les brochures sans fiche sont des éditions en anglais, en arabe, en italien, en russe ou en français, des cartes, ou des brochures hébraïques déjà rattachées à un lieu fait (אפולוניה, בית גוברין, כורזים, תל חצור) ou écartées (בטיחה, אבטח, plan de חורשת טל).
- **Seule candidate restante** : חמת טבריה (`e37700b9fa58`), brochure en anglais seul, hors carte. Non écrite : la décision de Lionel (question a) est attendue.
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **PR #212 toujours en conflit avec `main`** (`mergeable_state: dirty`). Aucune réponse de Lionel dans la PR. Non résolu ici : ce sont des données d'autres agents, et la résolution attend son feu vert (question c).
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données ?
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 23 décembre 2026, 14 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant.
- **Recomptes sur `origin/main` (f907a57)**, comptés dans le dépôt : `public/rtg/places.json` compte 30 lieux avec fiche sur 50 ; `content/rtg/national-coverage.json` compte 102 documents prioritaires, dont 56 avec fiche et 46 sans. Parmi les 46 sans fiche, aucune brochure en hébreu nouvelle : ce sont des éditions en anglais, en arabe, en italien, en russe ou en français, des cartes, ou des brochures hébraïques déjà rattachées à un lieu fait (אפולוניה, בית גוברין, כורזים, תל חצור) ou écartées (בטיחה, אבטח, plan de חורשת טל).
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte, car il n'y a pas de candidat à lire sans la décision de Lionel.
- **Candidate restante, hors carte, anglais seul** : חמת טבריה (`e37700b9fa58`). Non écrite : des citations anglaises sur un écran hébreu, ce que `CLAUDE.md` interdit. Décision de Lionel attendue.
- **PR #212 toujours en conflit avec `main`** (`mergeable_state: dirty`, base `5c293de`, `main` à `f907a57`). Aucun commentaire ni revue de Lionel dans la PR depuis le 17 décembre (seuls les bots Vercel et Cloudflare). Non résolu ici : ce sont des données d'autres agents.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données ?
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 23 décembre 2026, 19 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant.
- **Recomptes sur `origin/main` (f907a57)**, comptés dans le dépôt : `public/rtg/places.json` compte 30 lieux avec fiche sur 50 ; `content/rtg/national-coverage.json` compte 102 documents prioritaires, dont 56 avec fiche et 46 sans. Pas de brochure en hébreu nouvelle parmi les 46.
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Candidate restante, hors carte, anglais seul : חמת טבריה (`e37700b9fa58`). Non écrite : des citations anglaises sur un écran hébreu, ce que `CLAUDE.md` interdit, et la décision de Lionel est attendue.
- **PR #212 toujours en conflit avec `main`** (`mergeable_state: dirty`, base `5c293de`). Aucun commentaire ni revue de Lionel dans la PR (seuls les bots Vercel et Cloudflare, du 17 décembre). Non résolu ici : ce sont des données d'autres agents.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données ?
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 23 décembre 2026, 22 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant (recompté dans `public/rtg/places.json` de `origin/main` f907a57).
- **Recomptes** : `content/rtg/national-coverage.json` compte 102 documents prioritaires, dont 56 avec fiche et 46 sans. Parmi les 46, aucune brochure hébraïque nouvelle : les brochures hébraïques restantes sont écartées ou rattachées à un lieu déjà fait. La carte hébraïque de תל לכיש (`547ee8eb808f`) n'est pas une brochure ; Lachish a déjà sa sélection de guide (lot 8).
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **Candidate restante, hors carte, anglais seul** : חמת טבריה (`e37700b9fa58`). Non écrite : des citations anglaises sur un écran hébreu, ce que `CLAUDE.md` interdit ; la décision (a) de Lionel est attendue.
- **PR #212** toujours `mergeable_state: dirty` avec `main` (tête `a4d050f` avant ce commit). Aucune revue ni commentaire de Lionel depuis le 17 décembre (seuls les bots Vercel et Cloudflare). Non résolu ici : ce sont des données d'autres agents.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données ?
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 24 décembre 2026, 5 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant (recompté dans `public/rtg/places.json` de `origin/main` f907a57).
- **Recomptes** : `content/rtg/national-coverage.json` compte 102 documents prioritaires, dont 56 avec fiche et 46 sans. Les brochures hébraïques restantes ont été relues par le journal des passages précédents : écartées ou rattachées à un lieu déjà fait. Rien de neuf.
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **Candidate restante, hors carte, anglais seul** : חמת טבריה (`e37700b9fa58`). Non écrite : la décision (a) de Lionel est toujours attendue.
- **PR #212** toujours `mergeable: false` (`dirty`) avec `main`. Non résolu ici : ce sont des données d'autres agents.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données ?
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 24 décembre 2026, 8 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant (recompté dans `public/rtg/places.json` de `origin/main` e54b883).
- **Recomptes** (pas de mémoire) : `content/rtg/national-coverage.json` compte 102 documents prioritaires, dont 56 avec fiche et 46 sans (33 brochures, 13 cartes). Parmi les 46, aucune brochure hébraïque nouvelle.
- **Candidats restants, hors carte, anglais seul** : חמת טבריה (`e37700b9fa58`, brochure anglaise seule) et **גמלא** (`5f3dda0a6f30`, « Gamla brochure דפדפת גמלא באנגלית », sans fiche propre : Gamla n'est citée que dans la fiche de יער יהודיה). Gamla n'était pas relevée dans les passages précédents : ajoutée ici. Rien n'est écrit sans la décision (a) de Lionel.
- **Découverte : les fiches de la PR #212 sont déjà sur `main`.** Les 35 fichiers `content/rtg/facts/*.json` cités dans ce journal existent sur `origin/main` (e54b883), et `public/rtg/sites.json` de `main` liste 56 sites, dont korazim. Ils y sont entrés par le commit `6ce75b6` (« data(panorama) … »), qui n'est pas de cette tâche. La fusion de la PR n'ajouterait donc plus de fiche, seulement le journal et le SUIVI. À prendre en compte avant « yallah ».
- **Conflit** : la PR #212 reste en conflit avec `main`, désormais sur `public/antiq/antiq.json`, `public/graves/graves.json`, `public/graves/wiki-template.json` et `public/panorama/panorama.json` (fichiers de données d'autres agents). Non résolu ici.
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 24 décembre 2026, 11 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant (recompté dans `public/rtg/places.json` de `origin/main` e54b883).
- **Recomptes** (pas de mémoire) : `content/rtg/national-coverage.json` compte 102 documents prioritaires, dont 56 avec fiche et 46 sans. Aucune brochure en hébreu nouvelle.
- **Candidates restantes, hors carte, en anglais seul** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`). Non écrites : la décision (a) de Lionel est toujours attendue, et une fiche hébraïque avec des citations anglaises contreviendrait à la règle « jamais deux langues sur un même écran ».
- **Pas de réponse de Lionel** : ni sur la PR #212 (derniers commentaires : bots Vercel et Cloudflare, 17 décembre), ni sur l'issue #80.
- **Source non lue** : aucune nouvelle tentative d'accès à un PDF, aucun workflow `rtg-text-out` lancé. Aucune page vue, ni en image ni en texte.
- **PR #212** : toujours ouverte. GitHub n'a pas encore calculé son état de fusion à ce passage ; le conflit avec `main` (fichiers de données d'autres agents) avait été relevé aux passages précédents. Non résolu ici.
- Aucun code ni fichier public RTG modifié, aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 24 décembre 2026, 14 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant (recompté dans `public/rtg/places.json` de `origin/main` 4c65a4c).
- **Recomptes** (pas de mémoire) : `content/rtg/national-coverage.json` compte 102 documents prioritaires, dont 56 avec fiche et 46 sans (33 brochures, 13 cartes). Parmi les 46, aucune brochure hébraïque nouvelle.
- **Candidates restantes, hors carte, en anglais seul** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`). Non écrites : la décision (a) de Lionel est toujours attendue, et une fiche hébraïque avec des citations anglaises contreviendrait à la règle « jamais deux langues sur un même écran ».
- **Source non lue** : aucune nouvelle tentative d'accès à un PDF, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **PR #212** : toujours ouverte, `mergeable: false` (`dirty`), base `5c293de`, tête `ed2dda1`. Aucun commentaire ni revue de Lionel depuis le 17 décembre (seuls les bots Vercel et Cloudflare). Non résolu ici : ce sont des données d'autres agents.
- Aucun code ni fichier public RTG modifié, aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 24 décembre 2026, 19 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant (recompté dans `public/rtg/places.json` de `origin/main` 4c65a4c).
- **Recomptes** (pas de mémoire) : `content/rtg/national-coverage.json` compte 102 documents prioritaires, dont 56 avec fiche et 46 sans. Les 46 sans fiche : 33 brochures, 13 cartes. Parmi elles, les seuls documents avec un titre hébreu non marqué d'une autre langue (אפולוניה, בית גוברין, בטיחה, אבטח) ont déjà été lus ou rattachés à un lieu déjà fait : rien de nouveau.
- **Candidats restants, hors carte, en anglais seul** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`). Non écrits : la décision (a) de Lionel est toujours attendue, et une fiche hébraïque avec des citations anglaises contreviendrait à la règle « jamais deux langues sur un même écran ».
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **PR #212** : toujours `mergeable: false` (`dirty`), tête `ad166f9`. Aucun commentaire de Lionel (seuls les bots Vercel et Cloudflare, 17 décembre). Non résolu ici : ce sont des données d'autres agents.
- Aucun code ni fichier public RTG modifié, aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 24 décembre 2026, 22 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant (recompté dans `public/rtg/places.json` de `origin/main` 4c65a4c).
- **Recomptes** (dans le dépôt) : `content/rtg/national-coverage.json` compte 102 documents prioritaires, dont 56 avec fiche et 46 sans. Rien de nouveau en hébreu.
- **Candidats restants, hors carte, en anglais seul** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`). Non écrits : la décision (a) de Lionel est toujours attendue.
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **PR #212** : toujours `mergeable: false` (`dirty`), tête `3dc5ab9`. Aucun commentaire de Lionel depuis le 17 décembre (seuls les bots Vercel et Cloudflare). Non résolu ici.
- Aucun code ni fichier public RTG modifié, aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données ?
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 25 décembre 2026, 5 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte épuisée : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant (recompté dans `public/rtg/places.json` de `origin/main` 4c65a4c).
- **Candidats restants, hors carte, en anglais seul** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`). Non écrits : la décision (a) de Lionel est toujours attendue.
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **PR #212** : toujours en conflit avec `main` (`dirty`), uniquement sur `public/antiq/antiq.json`, `public/graves/*.json` et `public/panorama/panorama.json` (commits `data(...)` d'un autre agent). Aucun commentaire de Lionel depuis le 17 décembre. Non résolu ici.
- Aucun code ni fichier public RTG modifié, aucun test רט״ג relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données ?
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 25 décembre 2026, 8 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant (recompté dans `public/rtg/places.json` de `origin/main` 4c65a4c).
- **Recomptes** : `content/rtg/national-coverage.json` compte 102 documents prioritaires, dont 56 avec fiche et 46 sans. Parmi les 46, les brochures hébraïques restantes sont déjà rattachées à un lieu fait (אפולוניה, בית גוברין) ou écartées (בטיחה, אבטח, plan de חורשת טל) : rien de nouveau.
- **Candidats restants, hors carte, en anglais seul** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`). Non écrits : la décision (a) de Lionel est toujours attendue.
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **PR #212** : `mergeable: false` (`dirty`), tête `ceb8c53`, `main` à `4c65a4c`. Aucun commentaire de Lionel depuis le 17 décembre (seuls les bots Vercel et Cloudflare). Non résolu ici : ce sont des données d'autres agents.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 25 décembre 2026, 11 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant (recompté dans `public/rtg/places.json` de `origin/main` bbfc9b5).
- **Bibliothèque** : `content/rtg/national-coverage.json` compte 102 documents prioritaires, 46 sans fiche. Parmi eux, **aucune brochure en hébreu** : les entrées en hébreu sont des cartes (`ty: map` dans `public/rtg/catalog.json`) : חוף פלמחים (`3d147944563b`), תל לכיש (`547ee8eb808f`), עינות צוקים (`101ad2817c8d`), מגדל צדק (`5be92ea21a0e`), et des liens « לחצו כאן » (`948af1b9d21a`, `c558e27670ec`, `287c5f89d080`) ; une carte n'est pas une source de fiche. Les autres sont des éditions en anglais, arabe, russe, italien ou français, ou des documents déjà écartés (בטיחה, אבטח, plan de חורשת טל).
- **Candidats restants, hors carte, en anglais seul** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`). Non écrits : la décision (a) de Lionel est toujours attendue.
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **PR #212** : `mergeable: false` (`dirty`) avec `main`. Aucun commentaire de Lionel depuis le 17 décembre (seuls les bots Vercel et Cloudflare). Non résolu ici : ce sont des données d'autres agents.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 25 décembre 2026, 19 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant (recompté dans `public/rtg/places.json` de `origin/main`, après `git fetch --unshallow`).
- **Bibliothèque** : `content/rtg/national-coverage.json` compte 102 documents prioritaires, 56 avec fiche et 46 sans. Recompté sur la branche : les 46 sans fiche sont 33 brochures et 13 cartes. Aucune brochure en hébreu n'ouvre un lieu nouveau : les brochures en hébreu restantes (אפולוניה `c5c6df1c8fef`, בית גוברין `7484daa8964e`) sont rattachées à des lieux qui ont déjà leur fiche ; בטיחה (`523e7810c433`), אבטח (`d3402bbc8f85`) et le plan de חורשת טל (`0765cccde748`) sont écartés. Les autres brochures sont des éditions en anglais, arabe, russe, italien ou français.
- **Candidats restants, hors carte, en anglais seul** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`). Non écrits : la décision de Lionel est toujours attendue.
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **PR #212** : `mergeable: false`. Le conflit est réel : `git merge-tree` trouve des conflits avec `main` sur quatre fichiers de données d'autres modules (`public/antiq/antiq.json`, `public/graves/graves.json`, `public/graves/wiki-template.json`, `public/panorama/panorama.json`). Aucun fichier RTG n'est en conflit. Non résolu ici : ce sont des données d'autres agents. Aucun commentaire de Lionel depuis le 17 décembre (seuls les bots Vercel et Cloudflare).
- **Dépôt local** : le clone était peu profond (`shallow`), ce qui cachait l'ancêtre commun ; `git fetch --unshallow` l'a corrigé. Rien d'autre n'a changé.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 25 décembre 2026, 22 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant (recompté dans `public/rtg/places.json` de `origin/main` bbfc9b5).
- **Bibliothèque** : `content/rtg/national-coverage.json` compte 102 documents prioritaires, 56 avec fiche (`structured: true`) et 46 sans. Recompté : parmi les 46 sans fiche, les brochures en hébreu sont déjà rattachées à un lieu fait (אפולוניה `c5c6df1c8fef`, בית גוברין `7484daa8964e`) ou écartées (בטיחה `523e7810c433`, אבטח `d3402bbc8f85`, plan de חורשת טל `0765cccde748`). Les autres sont des éditions en anglais, arabe, russe, italien ou français, ou des cartes.
- **Candidats restants, hors carte, en anglais seul** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`). Non écrits : la décision (a) de Lionel est toujours attendue.
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **PR #212** : `mergeable: false` (`dirty`), tête `05d2de5`. Conflit avec `main` sur des fichiers de données d'autres modules, aucun fichier RTG. Aucun commentaire de Lionel depuis le 17 décembre (seuls les bots Vercel et Cloudflare). Non résolu ici.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 26 décembre 2026, 5 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant (recompté dans `public/rtg/places.json` de `origin/main` bbfc9b5).
- **Bibliothèque** : `content/rtg/national-coverage.json` compte 102 documents prioritaires, 56 avec fiche et 46 sans. Parmi les 46 : 33 brochures et 13 cartes. Les brochures en hébreu restantes sont rattachées à un lieu déjà fait (אפולוניה, בית גוברין, כורזים, תל חצור) ou écartées (בטיחה, אבטח, plan de חורשת טל). Les autres sont des éditions en anglais, arabe, russe, italien ou français.
- **Candidats restants, hors carte, en anglais seul** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`). Non écrits : la décision (a) de Lionel est toujours attendue depuis le 17 décembre.
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **PR #212** : toujours `mergeable: false` (`dirty`), tête `a96d365`, base `5c293de`. Aucun commentaire ni revue de Lionel (seuls les bots Vercel et Cloudflare, 17 décembre). Non résolu ici : ce sont des données d'autres agents.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 26 décembre 2026, 8 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant (recompté dans `public/rtg/places.json` de `origin/main` bbfc9b5).
- **Bibliothèque** (recomptée dans `content/rtg/national-coverage.json`) : 102 documents prioritaires, 56 avec fiche et 46 sans.
- **Brochures en hébreu sans fiche** : aucune nouvelle. Vérifié un par un : בטיחה (`523e7810c433`), אבטח (`d3402bbc8f85`) et le plan de חורשת טל (`0765cccde748`) sont écartés ; אפולוניה (`c5c6df1c8fef`) et בית גוברין (`7484daa8964e`) portent sur des lieux déjà faits (le guide `84ac7ba1e956` et le guide `02311ff968b7`, `fx: true`).
- **Candidats restants, hors carte, en anglais seul** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`). Non écrits : la décision de Lionel est toujours attendue depuis le 17 décembre (points (a), (b), (c) ci-dessous).
- **Source non lue** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte, parce qu'il n'y a pas de candidat à lire sans la décision (a).
- **PR #212** : toujours `mergeable: false` (`dirty`) avec `main` (`bbfc9b5`). Conflit sur des fichiers de données d'autres modules, aucun fichier RTG. Aucun commentaire de Lionel depuis le 17 décembre (seuls les bots Vercel et Cloudflare). Non résolu ici : ce sont des données d'autres agents.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 26 décembre 2026, 11 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant (recompté dans `public/rtg/places.json` de `origin/main` 338aa64).
- **Bibliothèque** (recomptée dans `content/rtg/national-coverage.json`) : 102 documents prioritaires, 56 avec fiche et 46 sans.
- **Candidat en attente** : חמת טבריה (`e37700b9fa58`, « דפדפת חמת טבריה - באנגלית »), brochure **en anglais seul**, 2 pages, sujet « מפה ועלון אתר » (carte et feuillet du site). Dans l'inventaire : sections vides, qualité du texte extrait 0,23, donc une lecture à l'image serait nécessaire. Non lue à ce passage et non écrite : la décision (a) de Lionel est toujours attendue. גמלא (`5f3dda0a6f30`) : même statut.
- **Source non ouverte** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé.
- **PR #212** : aucune réponse de Lionel (dernier commentaire, des bots Vercel et Cloudflare, le 17 décembre). `mergeable` n'est pas encore recalculé par GitHub à ce passage (`null`) ; le conflit signalé avant concernait des fichiers de données d'autres modules. Non résolu ici.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 26 décembre 2026, 14 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant (recompté dans `public/rtg/places.json` de `origin/main` 338aa64).
- **Bibliothèque** (recomptée dans `content/rtg/national-coverage.json`) : 102 documents prioritaires, 56 avec fiche et 46 sans.
- **Candidats en attente** : חמת טבריה (`e37700b9fa58`, brochure **en anglais seul**) et גמלא (`5f3dda0a6f30`, même statut). Statut dans l'inventaire : `structured: false`, `reviewStatus: not_audited`. Non ouverts à ce passage, non écrits : la décision (a) de Lionel est toujours attendue.
- **Source non ouverte** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé.
- **PR #212** : aucune réponse de Lionel (dernier commentaire le 17 décembre, des bots Vercel et Cloudflare).
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 26 décembre 2026, 19 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant (recompté dans `public/rtg/places.json` de `origin/main` 338aa64).
- **Bibliothèque** (recomptée dans `content/rtg/national-coverage.json`) : 102 documents prioritaires, 56 avec fiche et 46 sans.
- **Candidats en attente** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`), brochures **en anglais seul**. Non ouvertes, non écrites : la décision (a) de Lionel est toujours attendue depuis le 17 décembre.
- **Source non ouverte** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé.
- **PR #212** : toujours `mergeable: false` (`dirty`), tête `3a3bed2`, base `5c293de`. Aucune réponse de Lionel : le dernier commentaire date du 17 décembre (bots Vercel et Cloudflare). Conflit non résolu ici, pour ne pas réécrire les données d'autres agents.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 27 décembre 2026, 5 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant (recompté dans `public/rtg/places.json` de `origin/main`, avec un script à ce passage).
- **Bibliothèque** (recomptée dans `content/rtg/national-coverage.json`) : 102 documents prioritaires, 56 avec fiche et 46 sans. Parmi les 33 brochures sans fiche, aucune brochure hébraïque nouvelle : les éditions en anglais, arabe, italien, français et russe ne comptent pas comme nouveaux lieux ; « דפדפת גן לאומי אפולוניה » et « דפדפת גן לאומי בית גוברין - עברית » ont déjà leur fiche (guide et sources rattachés dans `content/rtg/site-groups.json`) ; בטיחה, אבטח et le plan de חורשת טל sont écartés (voir plus haut).
- **Candidats en attente** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`), brochures **en anglais seul**. Rien écrit : la décision (a) de Lionel est toujours attendue. Nouveau depuis le 26 décembre : une PR d'un autre agent existe pour חמת טבריה (**PR #254**, « Fiche רט״ג : חמת טבריה (brochure anglaise) », état `clean`). Elle n'a pas été touchée ici.
- **Source non ouverte** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé.
- **PR #212** : toujours `mergeable: false` (`dirty`), base `main`. Aucune réponse de Lionel sur la PR depuis le 17 décembre. Conflit non résolu ici, pour ne pas réécrire les données d'autres agents.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 27 décembre 2026, 8 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte (recomptée dans `public/rtg/places.json` de `origin/main` 338aa64, avec un script) : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant.
- **Bibliothèque** (`content/rtg/national-coverage.json` de `origin/main`) : 102 documents prioritaires, toujours la même répartition ; aucune brochure hébraïque nouvelle.
- **Candidats en attente** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`), brochures **en anglais seul**. Rien écrit : la décision (a) de Lionel est toujours attendue depuis le 17 décembre.
- **PR #254** (autre agent, `claude/rtg-hamat-tiberias`, état `clean`) porte déjà la fiche de חמת טבריה : ce passage n'y touche pas, pour ne pas doubler son travail.
- **Source non ouverte** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **PR #212** : toujours `mergeable: false` (`dirty`), tête `ecd9975`. Aucune réponse de Lionel : le dernier commentaire date du 17 décembre (bots Vercel et Cloudflare). Conflit non résolu ici, pour ne pas réécrire les données d'autres agents.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 27 décembre 2026, 11 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte, recomptée dans `public/rtg/places.json` de `origin/main` (script) : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant.
- **Bibliothèque** : non recomptée à ce passage ; dernier comptage à 8 h 23 (102 documents prioritaires, 56 avec fiche, 46 sans). Aucune brochure hébraïque nouvelle signalée.
- **Candidats en attente** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`), brochures **en anglais seul**. Rien écrit : la décision (a) de Lionel est toujours attendue. חמת טבריה est déjà traitée dans la PR #254 d'un autre agent (mise à jour le 26 décembre à 20 h 30 UTC) : ce passage n'y touche pas.
- **Source non ouverte** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé.
- **PR #212** : aucun commentaire ni revue de Lionel depuis le 17 décembre (seuls les bots Vercel et Cloudflare). Conflit avec `main` non résolu ici, pour ne pas réécrire les données d'autres agents.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 27 décembre 2026, 14 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte, recomptée dans `public/rtg/places.json` de `origin/main` (1794670, script) : 50 lieux, 30 avec fiche (`"fx": true`), 20 sans fiche et écartés (voir « Lieux sans source officielle »), 0 restant.
- **Bibliothèque**, recomptée dans `content/rtg/national-coverage.json` de `origin/main` : 102 documents prioritaires, 56 avec fiche, 46 sans (33 brochures, 13 cartes). Parmi les brochures sans fiche, aucune brochure en hébreu nouvelle : les deux brochures en hébreu de אפולוניה et de בית גוברין ont déjà leur fiche, בטיחה, אבטח et le plan de חורשת טל sont écartés, et « מסמך גן לאומי כורזים » et « מסמך גן לאומי תל חצור » sont des éditions en anglais de lieux déjà faits.
- **Candidats en attente** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`), brochures **en anglais seul**. Rien écrit : la décision (a) de Lionel est toujours attendue. חמת טבריה est déjà dans la PR #254 d'un autre agent (`claude/rtg-hamat-tiberias`, ouverte, mise à jour le 26 décembre à 20 h 30 UTC) : ce passage n'y touche pas.
- **Source non ouverte** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **PR #212** : toujours ouverte, base `5c293de` (ancienne `main`), tête `32fe98e`. GitHub n'a pas encore recalculé `mergeable` (`unknown`). Aucun commentaire ni revue de Lionel depuis le 17 décembre (seuls les bots Vercel et Cloudflare). Le conflit signalé avant concernait des fichiers de données d'autres modules : non résolu ici, pour ne pas réécrire leur travail.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 27 décembre 2026, 19 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte, recomptée dans `public/rtg/places.json` de `origin/main` (script) : 50 lieux, 30 avec fiche (`"fx": true`), 20 sans fiche et écartés (voir « Lieux sans source officielle »), 0 restant.
- **Bibliothèque**, recomptée dans `content/rtg/national-coverage.json` de `origin/main` : 102 documents prioritaires, 56 avec fiche, 46 sans. Les brochures en hébreu sans fiche (בטיחה, אבטח, le plan de חורשת טל, et les deux brochures d'אפולוניה et de בית גוברין, dont les lieux ont déjà leur fiche) sont toutes écartées ou couvertes : aucune brochure en hébreu nouvelle.
- **Candidats en attente** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`), brochures **en anglais seul**. Rien écrit : la décision (a) de Lionel est toujours attendue. חמת טבריה est dans la PR #254 d'un autre agent (`claude/rtg-hamat-tiberias`) : ce passage n'y touche pas.
- **Source non ouverte** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **PR #212** : toujours ouverte, tête `a9f7833` (passage de 14 h 23), base `5c293de` (ancienne `main`). Aucun commentaire ni revue de Lionel depuis le 17 décembre (seuls les bots Vercel et Cloudflare). Conflit avec `main` non résolu ici, pour ne pas réécrire le travail d'autres modules.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 27 décembre 2026, 22 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte, recomptée dans `public/rtg/places.json` de `origin/main` (script) : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant.
- **Bibliothèque**, recomptée dans `content/rtg/national-coverage.json` de `origin/main` : 102 documents prioritaires, 56 avec fiche, 46 sans. Le schéma n'a pas de champ de langue : le classement hébreu / autres langues vient de l'analyse du 14 décembre, et les titres des 46 documents sans fiche ont été relus (tous ont un titre en hébreu, y compris les éditions anglaises). Aucune brochure hébraïque nouvelle identifiée.
- **Candidats en attente** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`), brochures **en anglais seul**. Rien écrit : la décision (a) de Lionel est toujours attendue. חמת טבריה est dans la PR #254 d'un autre agent : ce passage n'y touche pas.
- **Source non ouverte** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **PR #212** : toujours ouverte, en conflit avec `main` (`mergeable: false`). Aucune réponse de Lionel depuis le 17 décembre (seuls les bots Vercel et Cloudflare). Conflit non résolu ici, pour ne pas réécrire le travail d'autres modules.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 28 décembre 2026, 5 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte, recomptée dans `public/rtg/places.json` de `origin/main` (script) : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant. La branche `claude/rtg-quotidien` donne les mêmes chiffres : aucune fiche nouvelle n'attend dans la PR.
- **Bibliothèque**, recomptée dans `content/rtg/national-coverage.json` de `origin/main` : 102 documents prioritaires, 56 avec fiche, 46 sans. Aucune brochure en hébreu sans fiche et non écartée ; les éditions en langues étrangères ne comptent pas comme nouveaux lieux.
- **Candidats en attente** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`), brochures **en anglais seul**. Rien écrit. La décision (a) de Lionel est toujours attendue depuis le 17 décembre. חמת טבריה est déjà dans la PR #254 d'un autre agent (`claude/rtg-hamat-tiberias`, ouverte, état `unknown`, mise à jour le 26 décembre à 20 h 30 UTC) : ce passage n'y touche pas, pour ne pas doubler son travail.
- **Source non ouverte** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **PR #212** : toujours ouverte, `mergeable: false` (`dirty`), base `5c293de`, tête `1642fdf`. Aucun commentaire ni revue de Lionel depuis le 17 décembre (seuls les bots Vercel et Cloudflare). La branche n'a pas d'ancêtre commun avec `origin/main` : le conflit n'est pas résolu ici, pour ne pas réécrire le travail d'autres modules.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 28 décembre 2026, 8 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte, recomptée dans `public/rtg/places.json` de `origin/main` (script) : 50 lieux, 30 avec fiche, 20 écartés, 0 restant.
- **Bibliothèque**, recomptée dans `content/rtg/national-coverage.json` de `origin/main` (script) : 102 documents prioritaires, 56 avec fiche, 46 sans. Parmi les 46, les titres en hébreu sont des éditions en anglais, arabe, italien, français ou russe, des cartes, des brochures écartées (בטיחה, אבטח, plan du camping de חורשת טל) ou des brochures de lieux qui ont déjà leur fiche (אפולוניה `c5c6df1c8fef`, בית גוברין `7484daa8964e`, présents dans `content/rtg/site-groups.json`). Aucune brochure en hébreu sans fiche et non écartée.
- **Candidats en attente** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`), brochures **en anglais seul**. Rien écrit. La décision de Lionel est toujours attendue depuis le 17 décembre. חמת טבריה est déjà dans la PR #254 d'un autre agent (`claude/rtg-hamat-tiberias`) : ce passage n'y touche pas.
- **Source non ouverte** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **PR #212** : aucun lieu en attente. La branche n'a pas d'ancêtre commun avec `origin/main` et reste en conflit : le conflit n'est pas résolu ici, pour ne pas réécrire le travail d'autres modules.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 28 décembre 2026, 14 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte, recomptée dans `public/rtg/places.json` de `origin/main` (script) : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant.
- **Bibliothèque**, recomptée dans `content/rtg/national-coverage.json` de `origin/main` (script) : 102 documents prioritaires. Aucune brochure en hébreu sans fiche et non écartée ; les éditions en langues étrangères ne comptent pas comme nouveaux lieux.
- **Candidats en attente** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`), brochures **en anglais seul**. Rien écrit : la décision (a) de Lionel est toujours attendue. חמת טבריה est dans la PR #254 d'un autre agent (`claude/rtg-hamat-tiberias`) : ce passage n'y touche pas.
- **Source non ouverte** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **PR #212** : toujours ouverte, `mergeable_state: dirty` (conflit avec `main`), tête `75a38cd`. Aucune réponse de Lionel depuis le 17 décembre. Conflit non résolu ici, pour ne pas réécrire le travail d'autres modules.
- Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 29 décembre 2026, 5 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte, recomptée dans `public/rtg/places.json` de `origin/main` (`2d9ec33`, par script) : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant.
- **Bibliothèque**, recomptée dans `content/rtg/national-coverage.json` de `origin/main` (par script) : 102 documents prioritaires, 56 avec fiche, 46 sans. Les 46 relues une à une par titre : aucune brochure en hébreu sans fiche et non écartée. Les brochures en hébreu sans fiche sont celles de lieux déjà faits (אפולוניה, בית גוברין) ou écartées (בטיחה, אבטח, plan du camping de חורשת טל). Le reste : éditions en anglais, arabe, italien, français ou russe, et cartes.
- **Candidats en attente** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`), brochures **en anglais seul**. Rien écrit : la décision (a) de Lionel est toujours attendue depuis le 17 décembre. חמת טבריה est dans la PR #254 d'un autre agent (`claude/rtg-hamat-tiberias`) : ce passage n'y touche pas.
- **Aucune réponse de Lionel** : ni sur l'issue #80 (dernier commentaire du 10 novembre 2026), ni sur la PR #212 (seuls les bots Vercel et Cloudflare).
- **Source non ouverte** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **PR #212** : toujours ouverte, `mergeable_state: dirty` (conflit avec `main`), tête `4f472ca` avant ce passage. Conflit non résolu ici, pour ne pas réécrire le travail d'autres modules.
- Aucun code ni fichier public RTG modifié, aucun test relancé (commit de documentation seulement). Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 29 décembre 2026, 8 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte, recomptée dans `public/rtg/places.json` de `origin/main` (`2d9ec33`, par script) : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant.
- **Bibliothèque**, recomptée dans `content/rtg/national-coverage.json` de `origin/main` (par script) : 102 documents prioritaires, 56 avec fiche, 46 sans. Aucune brochure en hébreu sans fiche et non écartée.
- **Candidats en attente** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`), brochures **en anglais seul**. Rien écrit : la décision (a) de Lionel est toujours attendue. חמת טבריה est dans la PR #254 d'un autre agent (`claude/rtg-hamat-tiberias`) : ce passage n'y touche pas.
- **Aucune réponse de Lionel** : ni sur l'issue #80 (dernier commentaire du 10 novembre 2026), ni sur la PR #212 (seuls les bots Vercel et Cloudflare, du 17 décembre).
- **Source non ouverte** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **PR #212** : toujours ouverte, `mergeable: false`, `mergeable_state: dirty`. Constat à ce passage : la branche `claude/rtg-quotidien` n'a plus d'ancêtre commun avec `main` (`git merge-base` vide ; 51 commits propres à la branche, 764 propres à `main`). Résoudre cela (rebase, ou fusion en gardant `main` pour les données) demande le feu vert de Lionel : rien n'a été réécrit ici.
- Aucun code ni fichier public RTG modifié, aucun test relancé (commit de documentation seulement). Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 29 décembre 2026, 11 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte, recomptée dans `public/rtg/places.json` de `origin/main` (`5ec0cbb`) : 50 lieux, 30 avec fiche, 20 écartés, 0 restant.
- **Bibliothèque**, recomptée dans `content/rtg/national-coverage.json` de `origin/main` (par script) : 102 documents prioritaires, 56 avec fiche, 46 sans. Aucune brochure en hébreu sans fiche et non écartée.
- **Candidats en attente** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`), brochures **en anglais seul**. Rien écrit : la décision (a) de Lionel est toujours attendue. חמת טבריה est dans la PR #254 d'un autre agent (`claude/rtg-hamat-tiberias`) : ce passage n'y touche pas.
- **Source non ouverte** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé.
- **PR #212** : toujours ouverte. `git merge-base` avec `main` toujours vide (branche sans ancêtre commun). Rien n'a été réécrit : la résolution demande le feu vert de Lionel.
- Commit de documentation seulement. Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 29 décembre 2026, 14 h 23 (déclenchement programmé) — passage sans fiche

- **Aucune fiche écrite à ce passage.** Carte, recomptée dans `public/rtg/places.json` de `origin/main` (`5ec0cbb`, par script) : 50 lieux, 30 avec fiche (`"fx": true`), 20 écartés, 0 restant.
- **Bibliothèque**, recomptée dans `content/rtg/national-coverage.json` de `origin/main` (par script) : 102 documents prioritaires, 56 avec fiche, 46 sans. Aucune brochure en hébreu sans fiche et non écartée.
- **Candidats en attente** : חמת טבריה (`e37700b9fa58`) et גמלא (`5f3dda0a6f30`), brochures **en anglais seul**. Rien écrit : la décision (a) de Lionel est toujours attendue depuis le 17 décembre. חמת טבריה a déjà une fiche proposée dans la PR #254 (`claude/rtg-hamat-tiberias`, ouverte le 26 décembre, par un autre agent) : ce passage n'y touche pas.
- **Aucune réponse de Lionel** : ni sur l'issue #80 (dernier commentaire de Lionel le 10 novembre 2026), ni sur la PR #212 (seuls les bots Vercel et Cloudflare, du 17 décembre).
- **Source non ouverte** : aucun PDF téléchargé, aucun workflow `rtg-text-out` lancé. Rien vu ni en image ni en texte.
- **PR #212** : toujours ouverte, `mergeable: false`, `mergeable_state: dirty`. La branche n'a toujours pas d'ancêtre commun avec `main` (`git merge-base` vide). Rien n'a été réécrit ici : la résolution (rebase ou recréation de branche) demande le feu vert de Lionel.
- Commit de documentation seulement. Aucun code ni fichier public RTG modifié, aucun test relancé. Aucun SQL, aucun accès à Supabase.
- **Points à trancher par Lionel (PR #212), 3, inchangés** : (a) une brochure en anglais peut-elle ouvrir un lieu (חמת טבריה, גמלא) ? (b) sinon, arrête-t-on la tâche quotidienne ? (c) feu vert pour résoudre le conflit en gardant la version de `main` pour les fichiers de données.
- **Prochain lieu** : aucun tant que Lionel n'a pas répondu.

## 29 décembre 2026, 15 h 55 — arrêt de la tâche quotidienne (décision de Lionel)

- Lionel a répondu « Arrete » à la question du passage de 14 h 23 : la tâche quotidienne s'arrête. La tâche planifiée « Fiches רט״ג (6 par jour) » (`trig_0175cQ2CLtVtkNGZENRBuV1n`) est **désactivée** ; les autres tâches planifiées ne sont pas touchées.
- Aucun lieu n'a été ajouté. Les trois points de la PR #212 (brochures en anglais, arrêt, conflit avec `main`) restent sans réponse écrite ; l'arrêt tranche le point (b). Les points (a) et (c) ne sont pas réglés.
- La PR #212 reste ouverte et en conflit avec `main` : rien n'a été fermé ni réécrit. À décider par Lionel.

# FLpad Lab (náhrada za Launchpad Mini)

Odovzdávací systém s AI hodnotením pre výučbu hudobnej produkcie s ovládačom **Novation FLpad** a FL Studiom. Má rovnakú architektúru a rovnaké zabezpečenie ako zabezpečený Insta360 Lab.

## Cvičenia
| # | Cvičenie | Tím |
|---|---|---|
| 1 | **Úvod:** zapojenie FLpadu a príprava FL Studia (raz) a rýchla kontrola pred hodinou; **nehodnotí sa** | – |
| 2 | Mriežka padov a zobrazenia | áno |
| 3 | Krokový sekvencer — beat zo štyroch stôp | áno |
| 4 | Finger drumming s FPC a kvantizácia | áno |
| 5 | Melódia v stupnici (zobrazenie Note, oktávy) | áno |
| 6 | Graph Edit — dynamika a tvarovanie nôt | áno |
| 7 | Patterny a štruktúra skladby | áno (predvolene tím) |
| 8 | Mixpult — hlasitosť, panoráma, mute | áno |
| 9 | Sample slicing — Slicex alebo Fruity Slicer | áno |
| 10 | Kompletný track a živé predvedenie | áno (predvolene tím) |

Do známky sa počítajú cvičenia 2 až 10. Rubrika je rovnaká ako pri Insta360 (tech 35, key 25, flow 20, doc 20), s hudobnými popismi.

## Obsah a stav k 31. 12. 2026
Učebnica `FLpad_Ucebnica.pdf` a obrázky v `img/` sú súčasťou projektu. Údaje o FLpade vychádzajú z návodu Novation k FLpad Mini (rovnaké zobrazenia) a na zariadení ešte neboli overené. Pred prvou hodinou over najmä cvičenia 5, 7, 8 a 9.

## Nahratie na GitHub
Do repozitára nahraj celý obsah balíka vrátane priečinkov `api/` a `img/` (priečinky potiahni myšou celé).

## Súbory
Rovnaké ako pri zabezpečenom Insta360 (pozri tamojší README-ZMENY): `index.html`, `package.json`, `package-lock.json` (knižnica `jpeg-js`) a v `api/`: `_db.js` (projekt `flpad`), `_exercises.js`, `_prompt.js`, `_guard.js`, `_pin.js`, `_similar.js`, `_oral.js`, `evaluate.js`, `teacher.js`, `config.js`. Priečinok `test/` je voliteľný.

## Nasadenie
1. Nový repozitár `FLpad_Lab` a nový projekt vo Verceli (Framework preset **Other**).
2. Premenné vo Verceli: `ANTHROPIC_API_KEY`, `TEACHER_PASSWORD`, `KV_REST_API_URL`, `KV_REST_API_TOKEN`, `PIN_SALT` (rovnaká ako v ostatných projektoch), voliteľne `AUDIT_SALT`, `EVAL_MODEL`, `ANTHROPIC_WORKSPACE_ID`.
3. Použi **tú istú databázu Upstash** ako pri ostatných projektoch. Triedy, kódy a PIN-y sú spoločné, odovzdania sú oddelené (`subs:flpad:…`).
4. Učiteľ: prihlás sa, vytvor PIN-y (ak ešte nie sú), vyskúšaj jedno odovzdanie na skúšobnej triede.
5. Starý Launchpad projekt môžeš ponechať ako archív. Pozor, **zmazanie triedy zmaže odovzdania vo všetkých projektoch** na zdieľanej databáze.

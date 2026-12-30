// api/_exercises.js — zadania a referenčné údaje cvičení FLpad Lab. Žijú LEN na serveri.
// Údaje o FLpade podľa návodu Novation (FLpad Mini, rovnaké zobrazenia); na zariadení ešte neoverené.
export const EXERCISES = {
 "1": {
  "id": 1,
  "title": "Úvod: zapojenie FLpadu a príprava FL Studia (väčšinu stačí raz)",
  "goal": "Čo treba urobiť raz pri prvom zapojení ovládača a čo len rýchlo skontrolovať pred každou hodinou. Úvod sa neodovzdáva a nehodnotí.",
  "goalTeam": "Čo treba urobiť raz pri prvom zapojení ovládača a čo len rýchlo skontrolovať pred každou hodinou. Úvod sa neodovzdáva a nehodnotí.",
  "team": false,
  "roles": [],
  "plan": [],
  "checklist": [],
  "ref": "Údaje vychádzajú z návodu výrobcu. Presné kombinácie tlačidiel od žiaka nevyžaduj, ak nie sú uvedené tu, a nepripisuj mu ich. Úvod sa nehodnotí.",
  "intro": true
 },
 "2": {
  "id": 2,
  "title": "Mriežka padov a zobrazenia",
  "goal": "Zorientuj sa v mriežke padov a prepínaj medzi zobrazeniami Sequencer, Note, Patterns, Channel Rack, Channel Rack Mixer a Graph Edit.",
  "goalTeam": "Zorientuj sa v mriežke padov a prepínaj medzi zobrazeniami Sequencer, Note, Patterns, Channel Rack, Channel Rack Mixer a Graph Edit.",
  "team": true,
  "roles": [
   "Operátor",
   "Zapisovateľ",
   "Screenshoty"
  ],
  "plan": [
   {
    "r": "Operátor",
    "t": "prepína zobrazenia na ovládači"
   },
   {
    "r": "Zapisovateľ",
    "t": "opisuje, čo sa v každom zobrazení deje"
   },
   {
    "r": "Screenshoty",
    "t": "robí snímky FL Studia pri každom zobrazení"
   }
  ],
  "checklist": [
   "Prepnutie do zobrazení Sequencer, Note, Patterns a Channel Rack",
   "Prepnutie do zobrazení Channel Rack Mixer a Graph Edit",
   "Vyskúšané tlačidlá Play/Pause a Undo",
   "V komentári je vysvetlené, na čo slúži mriežka v jednotlivých zobrazeniach"
  ],
  "ref": "Údaje vychádzajú z návodu výrobcu. Presné kombinácie tlačidiel od žiaka nevyžaduj, ak nie sú uvedené tu, a nepripisuj mu ich. FLpad má mriežku 8×8 so 64 podsvietenými RGB padmi a dedikované tlačidlá pre zobrazenia Sequencer, Note, Patterns, Channel Rack, Channel Rack Mixer, Graph Edit a Custom Modes. Ďalej má tlačidlá Shift, Clear, Undo, Play/Pause a Record a štyri navigačné tlačidlá. Funguje s FL Studiom 2026 alebo novším."
 },
 "3": {
  "id": 3,
  "title": "Krokový sekvencer — beat zo štyroch stôp",
  "goal": "Naprogramuj v zobrazení Sequencer 16-krokový beat zo štyroch nástrojov a nastav tempo.",
  "goalTeam": "Naprogramuj v zobrazení Sequencer 16-krokový beat zo štyroch nástrojov a nastav tempo.",
  "team": true,
  "roles": [
   "Producent",
   "Sekvencer",
   "Zvukár"
  ],
  "plan": [
   {
    "r": "Producent",
    "t": "zvolí štýl, tempo a nástroje"
   },
   {
    "r": "Sekvencer",
    "t": "programuje kroky na padoch"
   },
   {
    "r": "Zvukár",
    "t": "kontroluje hlasitosť a vyváženie nástrojov"
   }
  ],
  "checklist": [
   "Naprogramované aspoň štyri nástroje (napr. kick, snare, hi-hat, clap)",
   "Vzor má 16 krokov a je zacyklený",
   "Tempo je nastavené a uvedené v komentári (BPM)",
   "Prehrávanie je overené (Play/Pause)"
  ],
  "ref": "Údaje vychádzajú z návodu výrobcu. Presné kombinácie tlačidiel od žiaka nevyžaduj, ak nie sú uvedené tu, a nepripisuj mu ich. V zobrazení Sequencer sa dá krokovo programovať až štyri nástroje naraz. Zmena tempa je jedna z funkcií pod tlačidlom Shift. Typický vzor má 16 krokov. Tempo sa nastavuje cez Shift + Clear a navigačné tlačidlá."
 },
 "4": {
  "id": 4,
  "title": "Finger drumming s FPC a kvantizácia",
  "goal": "Zahraj beat prstami na padoch, nahraj ho a oprav časovanie kvantizáciou.",
  "goalTeam": "Zahraj beat prstami na padoch, nahraj ho a oprav časovanie kvantizáciou.",
  "team": true,
  "roles": [
   "Operátor",
   "Zapisovateľ",
   "Screenshoty"
  ],
  "plan": [
   {
    "r": "Operátor",
    "t": "ovláda FLpad"
   },
   {
    "r": "Zapisovateľ",
    "t": "zapisuje postup a hodnoty"
   },
   {
    "r": "Screenshoty",
    "t": "robí snímky FL Studia"
   }
  ],
  "checklist": [
   "Bicí nástroj (napr. FPC) je načítaný a hrateľný na padoch",
   "Beat je nahraný tlačidlom Record",
   "Kvantizácia je použitá (funkcia Quantise pod Shift)",
   "V komentári je porovnané časovanie pred a po kvantizácii"
  ],
  "ref": "Údaje vychádzajú z návodu výrobcu. Presné kombinácie tlačidiel od žiaka nevyžaduj, ak nie sú uvedené tu, a nepripisuj mu ich. FLpad je určený na hranie bicích na padoch (napr. nástroj FPC). Nahrávanie sa spúšťa tlačidlom Record. Funkcia Quantise je dostupná pod tlačidlom Shift a zarovná nahrané noty na rytmickú mriežku. Quantise je Shift + Play. FPC sa hrá v zobrazení Note, mapovanie je automatické."
 },
 "5": {
  "id": 5,
  "title": "Melódia v stupnici (zobrazenie Note, oktávy)",
  "goal": "Zahraj melódiu alebo basovú linku v zvolenej stupnici a vyskúšaj zmenu oktávy.",
  "goalTeam": "Zahraj melódiu alebo basovú linku v zvolenej stupnici a vyskúšaj zmenu oktávy.",
  "team": true,
  "roles": [
   "Operátor",
   "Zapisovateľ",
   "Screenshoty"
  ],
  "plan": [
   {
    "r": "Operátor",
    "t": "ovláda FLpad"
   },
   {
    "r": "Zapisovateľ",
    "t": "zapisuje postup a hodnoty"
   },
   {
    "r": "Screenshoty",
    "t": "robí snímky FL Studia"
   }
  ],
  "checklist": [
   "Je zvolená stupnica a uvedená v komentári",
   "Melódia alebo basová linka je nahraná v zobrazení Note",
   "Zmena oktávy (Octave Up/Down pod Shift) je použitá",
   "Nahrané noty sú viditeľné v Piano roll na screenshote"
  ],
  "ref": "Údaje vychádzajú z návodu výrobcu. Presné kombinácie tlačidiel od žiaka nevyžaduj, ak nie sú uvedené tu, a nepripisuj mu ich. Zobrazenie Note umožňuje hrať melodické línie uzamknuté v zvolenej stupnici. Zmena oktávy hore a dole je funkcia pod tlačidlom Shift. Stupnica sa nastavuje cez Shift + Note; oktáva cez Shift + Channel Rack hore/dole. Akordy sú dobrovoľné rozšírenie."
 },
 "6": {
  "id": 6,
  "title": "Graph Edit — dynamika a tvarovanie nôt",
  "goal": "Uprav v zobrazení Graph Edit dynamiku a ďalší parameter nôt, aby hranie znelo živšie.",
  "goalTeam": "Uprav v zobrazení Graph Edit dynamiku a ďalší parameter nôt, aby hranie znelo živšie.",
  "team": true,
  "roles": [
   "Operátor",
   "Zapisovateľ",
   "Screenshoty"
  ],
  "plan": [
   {
    "r": "Operátor",
    "t": "ovláda FLpad"
   },
   {
    "r": "Zapisovateľ",
    "t": "zapisuje postup a hodnoty"
   },
   {
    "r": "Screenshoty",
    "t": "robí snímky FL Studia"
   }
  ],
  "checklist": [
   "Je otvorené zobrazenie Graph Edit",
   "Dynamika nôt (velocity) je upravená",
   "Upravený je aspoň jeden ďalší parameter (napr. panoráma alebo jemné ladenie)",
   "Rozdiel pred a po úprave je opísaný alebo ukázaný"
  ],
  "ref": "Údaje vychádzajú z návodu výrobcu. Presné kombinácie tlačidiel od žiaka nevyžaduj, ak nie sú uvedené tu, a nepripisuj mu ich. Zobrazenie Graph Edit ponúka úpravu parametrov nôt: ladenie nôt, dynamiku, jemné ladenie, panorámu, mod X/Y, posun a opakovanie. Parameter sa vyberá v spodnom rade, krok v radoch 1 až 4, hodnota v radoch 5 až 7."
 },
 "7": {
  "id": 7,
  "title": "Patterny a štruktúra skladby",
  "goal": "Vytvor viac patternov a usporiadaj ich do štruktúry skladby aspoň 16 taktov.",
  "goalTeam": "Vytvorte viac patternov a usporiadajte ich do štruktúry skladby aspoň 16 taktov.",
  "team": true,
  "roles": [
   "Producent",
   "Sekvencer",
   "Mixér"
  ],
  "plan": [
   {
    "r": "Producent",
    "t": "navrhne štruktúru skladby a poradie častí"
   },
   {
    "r": "Sekvencer",
    "t": "vytvára patterny a upravuje ich dĺžku"
   },
   {
    "r": "Mixér",
    "t": "usporiada patterny v Playliste a skontroluje prechody"
   }
  ],
  "checklist": [
   "Aspoň tri rôzne patterny",
   "Použitý Clone Loop alebo Pattern Length (funkcie pod Shift)",
   "Patterny sú v Playliste usporiadané do štruktúry (aspoň 16 taktov)",
   "Štruktúra je opísaná v komentári (napr. intro, hlavná časť, záver)"
  ],
  "ref": "Údaje vychádzajú z návodu výrobcu. Presné kombinácie tlačidiel od žiaka nevyžaduj, ak nie sú uvedené tu, a nepripisuj mu ich. Zobrazenie Patterns slúži na prácu s patternmi. Clone Loop a Pattern Length sú funkcie pod tlačidlom Shift. Clone Loop je Shift + Page vpravo, Pattern Length je Shift + Patterns. FLpad neovláda Playlist a nemá Performance Mode."
 },
 "8": {
  "id": 8,
  "title": "Mixpult — hlasitosť, panoráma, mute",
  "goal": "Vyvaž mix pomocou zobrazenia Channel Rack Mixer, panorámy a vypínania stôp.",
  "goalTeam": "Vyvaž mix pomocou zobrazenia Channel Rack Mixer, panorámy a vypínania stôp.",
  "team": true,
  "roles": [
   "Operátor",
   "Zapisovateľ",
   "Screenshoty"
  ],
  "plan": [
   {
    "r": "Operátor",
    "t": "ovláda FLpad"
   },
   {
    "r": "Zapisovateľ",
    "t": "zapisuje postup a hodnoty"
   },
   {
    "r": "Screenshoty",
    "t": "robí snímky FL Studia"
   }
  ],
  "checklist": [
   "Použité zobrazenie Channel Rack Mixer (pady ako hlasitostné fadery)",
   "Panoráma je nastavená (funkcia Channel Rack Pan pod Shift)",
   "Mute je použitý (funkcia Channel Rack Mutes pod Shift)",
   "Hodnoty alebo poloha fáderov sú opísané v komentári"
  ],
  "ref": "Údaje vychádzajú z návodu výrobcu. Presné kombinácie tlačidiel od žiaka nevyžaduj, ak nie sú uvedené tu, a nepripisuj mu ich. Zobrazenie Channel Rack Mixer premení mriežku na hlasitostné fadery. Channel Rack Mutes a Channel Rack Pan sú funkcie pod tlačidlom Shift. Mute je Shift + Channel Rack, panoráma Shift + Channel Rack Mixer. Mení sa hlasitosť v Channel Racku, nie vo veľkom mixéri; efekt nie je povinný."
 },
 "9": {
  "id": 9,
  "title": "Sample slicing — Slicex alebo Fruity Slicer",
  "goal": "Nasekaj sample na časti a zahraj ho na padoch pomocou nástroja Slicex alebo Fruity Slicer.",
  "goalTeam": "Nasekaj sample na časti a zahraj ho na padoch pomocou nástroja Slicex alebo Fruity Slicer.",
  "team": true,
  "roles": [
   "Operátor",
   "Zapisovateľ",
   "Screenshoty"
  ],
  "plan": [
   {
    "r": "Operátor",
    "t": "ovláda FLpad"
   },
   {
    "r": "Zapisovateľ",
    "t": "zapisuje postup a hodnoty"
   },
   {
    "r": "Screenshoty",
    "t": "robí snímky FL Studia"
   }
  ],
  "checklist": [
   "Sample je vložený do nástroja Slicex alebo Fruity Slicer",
   "Nasekané časti sú namapované na pady",
   "Zo sekaných častí je zahraná krátka sekvencia"
  ],
  "ref": "Údaje vychádzajú z návodu výrobcu. Presné kombinácie tlačidiel od žiaka nevyžaduj, ak nie sú uvedené tu, a nepripisuj mu ich. FLpad je určený aj na prácu so Slicexom a Fruity Slicerom, teda na sekanie samplov a hranie ich častí na padoch. Rezy sa vytvoria po nahratí alebo tlačidlom Auto-slice (Alt+S); hrá sa v zobrazení Note. Zdroj a licencia samplu nie sú podmienkou: nehodnoť ich a za ich chýbanie neodpočítavaj body."
 },
 "10": {
  "id": 10,
  "title": "Kompletný track a živé predvedenie",
  "goal": "Vytvor kompletný track aspoň 32 taktov, v ktorom použiješ sekvencer, hranie na padoch a úpravu v Graph Edit, a predveď ho naživo.",
  "goalTeam": "Vytvorte kompletný track aspoň 32 taktov, v ktorom použijete sekvencer, hranie na padoch a úpravu v Graph Edit, a predveďte ho naživo.",
  "team": true,
  "roles": [
   "Producent",
   "Performer",
   "Mix a mastering"
  ],
  "plan": [
   {
    "r": "Producent",
    "t": "navrhne štruktúru a vedie tím"
   },
   {
    "r": "Performer",
    "t": "hrá na padoch a predvádza track naživo"
   },
   {
    "r": "Mix a mastering",
    "t": "vyvažuje mix a pripraví export"
   }
  ],
  "checklist": [
   "Skladba má aspoň 32 taktov a jasnú štruktúru",
   "Použitý je sekvencer, hranie na padoch a aspoň jedna úprava v Graph Edit",
   "Mix je vyvážený v zobrazení Channel Rack Mixer",
   "Projekt (.flp) a export sú nahrané na Google Drive",
   "V komentári je opísané krátke živé predvedenie na FLpade"
  ],
  "ref": "Údaje vychádzajú z návodu výrobcu. Presné kombinácie tlačidiel od žiaka nevyžaduj, ak nie sú uvedené tu, a nepripisuj mu ich. Finálny projekt spája poznatky z predchádzajúcich cvičení: sekvencer, hranie na padoch, úpravu v Graph Edit, patterny a mix."
 }
};
export const TEAM_CK = "Úlohy v tíme rozdelené podľa rolí a v komentári je uvedené, kto čo urobil";

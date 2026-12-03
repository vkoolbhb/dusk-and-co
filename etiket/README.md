# Etiketten PLNS CHNGD (Plans Changed)

In deze map staan de drukbestanden voor de etiketten van de **Magnesium Spray 100 ml** en de
**Magnesium Bath Flakes 1 kg**. Alles is in het Engels, behalve **Gebruik** en **Waarschuwingen**:
die staan in het Nederlands, Duits en Frans (nodig voor verkoop in Nederland, Duitsland en België).

> Merknaam: **PLNS CHNGD ("Plans Changed")**, besluit eigenaar 2 dec 2026; vervangt de werknaam Dusk & Co.
> Het serif-logo is vervangen door het wordmark; alle verplichte teksten zijn ongewijzigd. Merkcheck (BOIP/TMview) nog doen.
>
> Stijl: **v2 (2 december 2026)**, gelijk aan de nieuwe website (`docs/site.css`): dikke condensed
> hoofdletters (Anton) voor de productnaam, hoog contrast, zwarte tekst op crème, pruim vlakken met
> het logo (wordmark **PLNS CHNGD** in Anton, crème, met eronder klein "Plans Changed" in amber), de productnaam op een witte balk, amber accentlijn.
> De teksten zijn niet veranderd, behalve op de vlokken-voorkant: "Zechstein magnesium chloride" is
> vervangen door **"Magnesium chloride from Dutch soil"** (besluit eigenaar 2 dec 2026). Het woord
> "Zechstein" staat op geen enkel etiket meer.
>
> Status: **concept**. Nog niet laten drukken voordat de punten onder
> "Wat jij nog moet controleren" zijn afgevinkt en de regelgeving-controleur akkoord heeft gegeven.

## Welke bestanden zijn er?

| Bestand | Wat is het? |
|---|---|
| `spray-etiket.pdf` | **Drukbestand** spray-etiket. Dit stuur je naar de drukker. |
| `spray-etiket-preview.png` | Voorbeeld zoals het etiket er na het snijden uitziet (140 × 45 mm, 300 dpi). |
| `spray-etiket-proef.png` | Proef met hulplijnen: roze = snijlijn, blauw gestreept = veilige zone, blauw gestippeld = grens voorkant/infovlak. |
| `vlokken-voorkant.pdf` / `vlokken-achterkant.pdf` | **Drukbestanden** badvlokken, voor- en achterkant (twee losse etiketten). |
| `vlokken-voorkant.png` / `vlokken-achterkant.png` | Voorbeeld na het snijden (100 × 100 mm, 300 dpi). |
| `vlokken-voorkant-proef.png` / `vlokken-achterkant-proef.png` | Proef met snijlijn en veilige zone. |
| `spray-etiket.html`, `vlokken-voorkant.html`, `vlokken-achterkant.html`, `etiket.css` | De bron. Hier pas je teksten aan. |
| `render.mjs`, `pdf-boxen.py` | Maken de pdf's en png's opnieuw en controleren de opmaak. |
| `fonts/` | Lettertypes: Anton (koppen en het wordmark PLNS CHNGD, dezelfde bestanden als de website; SIL OFL, zie `fonts/LICENSE-Anton-OFL.txt`) en Liberation Sans (kleine tekst en "Plans Changed") (SIL OFL, zie `fonts/LICENSE-Liberation-OFL.txt`). Ze worden in de pdf ingebed. Liberation Serif (het oude logo) wordt niet meer gebruikt. |

De hulplijnen staan **alleen** in de proef-png's, nooit in de pdf's.

## Formaat en afloop (bleed)

- **Spray:** eindformaat **140 × 45 mm** (rond-etiket om de amber fles van 100 ml; omtrek ongeveer
  141 mm, dus de linker- en rechterrand komen bijna tegen elkaar).
  Pdf-formaat **146 × 51 mm**.
  Indeling: links de voorkant (40 mm breed: bovenaan een pruim vlak met maan en logo PLNS CHNGD / Plans Changed, daaronder de
  productnaam op een witte balk met zwarte rand, functie, inhoud en "Made in the Netherlands · Fragrance-free"),
  rechts het infovlak (100 mm, met gebruik, waarschuwingen, ingrediënten, PAO-symbool, LOT-vak en adres).
  Let op bij het plakken: de naad komt tussen het infovlak en de linkerkant van de voorkant.
- **Badvlokken:** twee etiketten van elk **100 × 100 mm** eindformaat. Pdf-formaat **106 × 106 mm**.
  Voorkant: pruim bovenvlak met maan en groot logo PLNS CHNGD met eronder "Plans Changed", productnaam op een witte balk over de rand,
  functie en "1 kg ℮" op crème, onderaan een zwarte balk met "Magnesium chloride from Dutch soil ● Fragrance-free".
  Achterkant: pruim kopbalk met logo PLNS CHNGD / Plans Changed en "Magnesium Bath Flakes · 1 kg" op een witte balk, daaronder alle verplichte tekst op crème.
- **Afloop (bleed):** 3 mm rondom. De achtergrondkleur loopt door tot de rand van de pdf, zodat er na
  het snijden geen witte randjes ontstaan. De snijlijn staat als TrimBox in de pdf, zodat de drukker hem
  automatisch ziet.
- **Veilige zone:** alle tekst, het logo, het PAO-symbool en het LOT-vak staan minimaal 3 mm binnen de
  snijlijn. Dit is na het maken automatisch nagemeten (zie hieronder).

## Lettergroottes

| Etiket | Tekst | Grootte |
|---|---|---|
| Spray | Gebruik en waarschuwingen NL/DE/FR, LOT, taalcodes (Anton) | 6 pt |
| Spray | Ingrediënten, adres, vertaling functie, "Made in the Netherlands", "Fragrance-free" | 5,5 pt (minimum dat we aanhouden) |
| Spray | "12M" in het PAO-symbool | ca. 5,6 pt (symbool 7 mm hoog) |
| Spray | "Body spray" (Anton) / "100 ml" (Anton) / productnaam (Anton) / logo PLNS CHNGD (Anton) / "Plans Changed" | 7,5 / 11 / 11,5 / 12 / 5,5 pt; ℮-teken 3 mm hoog |
| Badvlokken achterkant | Gebruik, waarschuwingen, ingrediënten, LOT | 7 pt; taalcodes 8,5 pt (Anton) |
| Badvlokken achterkant | Adres en "Made in the Netherlands" | 6,5 pt; "12M" ca. 7,2 pt (symbool 9 mm); kop: logo PLNS CHNGD 12 pt, "Plans Changed" 6 pt, productnaam 11 pt |
| Badvlokken voorkant | Vertaling functie / onderbalk / "Plans Changed" / "Bath flakes" / productnaam / "1 kg" / logo PLNS CHNGD | 6,5 / 9 / 9 / 11 / 25 / 26 / 30 pt; maan 10 mm; ℮-teken 5 mm hoog |

Eenheden blijven in kleine letters ("ml", "kg"), ook in de Anton-letter: "ML"/"KG" is geen geldige eenheid.

Alle **verplichte** informatie (functie, inhoud, gebruik, waarschuwingen, ingrediënten, PAO, LOT,
verantwoordelijke persoon, adres, e-mail) staat in zwarte tekst (`#16100f`) op een lichte crème
ondergrond (`#f6f0e6`) of op een witte balk. Alleen het logo staat licht op pruim, en op de
vlokken-voorkant de niet-verplichte regel "Magnesium chloride from Dutch soil ● Fragrance-free"
licht op de zwarte onderbalk.

## Papier- en drukadvies

Magnesiumspray is een zoutoplossing en de badvlokken komen in de badkamer. Daarom:

- Kies **waterbestendig vinyl (PP/PE-folie)** met een **permanente lijm**, geen papier.
  Papier wordt slap en de inkt kan uitlopen als er spray of nat zout op komt.
- **Wit vinyl** (aanrader): de crème achtergrond, de witte balken en de kleine tekst blijven goed leesbaar.
- **Transparant vinyl** kan op de amber fles, maar dan zie je het amber door het etiket heen en wordt
  kleine tekst slechter leesbaar. Doe je dat toch, vraag de drukker om een **witte onderdruk** onder
  het hele etiket. Zonder witte onderdruk raden we transparant af (leesbaarheid verplichte tekst).
- Laat het etiket **vernissen of lamineren** (mat past bij de stijl) tegen vocht en krassen.
- Spray: het etiket moet om een ronde fles; vraag de drukker of het materiaal soepel genoeg is
  voor de diameter (ongeveer 45 mm).
- Badvlokken: vraag of het etiket goed blijft plakken op de zak (kraft of crème, nog te bevestigen).
- Vraag de drukker altijd om een **proefdruk**, en controleer of de kleuren (pruim `#38212e`,
  crème `#f6f0e6`, zwart `#16100f`, amber `#d98a2b`, wit) goed uitkomen. De grote pruim en zwarte
  vlakken lopen door in de afloop; vraag om een diep, egaal zwart (rich black) voor de onderbalk. De pdf is in RGB; de drukker zet hem meestal om naar CMYK.

## Wat jij nog moet controleren of invullen

1. **INCI-lijst tegen de PIF.** Spray: `AQUA, MAGNESIUM CHLORIDE`. Badvlokken: `MAGNESIUM CHLORIDE`.
   Klopt dit precies met de PIF (volgorde, spelling)?
2. **Gebruik en waarschuwingen tegen het CPSR.** De spray-teksten komen nu van het bestaande BHB-etiket
   (foto eigenaar, 1 december 2026, zie `kennis/merk.md`): 3–5 sprays, wissel van plek, laat intrekken,
   eventueel na 20 minuten afspoelen; niet op droge huid of wondjes; buiten bereik van kinderen; koel, droog
   en buiten direct zonlicht bewaren. "Dagelijks" staat er bewust niet op.
   De oude website-waarschuwingen **"vermijd contact met de ogen"**, **"pas geschoren huid"** en
   **"lichte tinteling mogelijk / spoel bij ongemak af met water"** zijn van het spray-etiket gehaald, omdat
   ze niet door het CPSR of het bestaande etiket bevestigd zijn. Noemt het CPSR ze wel, dan kunnen (en moeten)
   ze terug op het etiket en de website. Staan in het CPSR andere of extra waarschuwingen, dan moeten díe erop.
   Let op: het infovlak is nu precies vol; extra tekst kan alleen als er elders iets korter wordt.
   Voor de **badvlokken** is dit extra belangrijk: de waarschuwingen zijn overgenomen van de website
   en moeten nog tegen het etiket/CPSR worden gecontroleerd (zie ook `kennis/merk.md`: "nog aanvullen").
3. **Vertalingen** (Duits en Frans) laten nalezen door iemand die de taal goed kent.
   Ook de functie-vertalingen: Lichaamsspray / Körperspray / Spray corporel en
   Badvlokken / Badeflocken / Flocons de bain.
4. **PAO 12M**: klopt "12 maanden na openen" met het CPSR?
5. **℮-teken**: mag alleen als jullie vullen volgens de regels voor voorverpakkingen
   (gemiddelde inhoud, controle). Doen jullie dat niet, haal het ℮-teken weg en zet alleen "100 ml" / "1 kg".
   Het ℮-teken is getekend; vraag de drukker het te vergelijken met het officiële model
   (EU-richtlijn 76/211/EEG) als jullie het houden.
6. **LOT**: het vak (18 × 4 mm) is leeg voor een stempel of sticker met het batchnummer.
   Bevestig hoe jullie het batchnummer aanbrengen (stempel, sticker of later meedrukken).
7. **Recyclinglogo's** (bijv. glas, Triman voor Frankrijk, materiaalcode van de zak): nog niet op het
   etiket. Laat weten welke nodig zijn; er is weinig ruimte op het spray-etiket.
8. **"Made in the Netherlands"**: staat op beide etiketten en is door de eigenaar bevestigd (1 december 2026). Afgevinkt.
9. **Adres**: "De Lelie 4, 0002" staat bij de KvK al aangepast, maar is daar nog niet zichtbaar.
10. **CPNP**: PLNS CHNGD (voorheen werknaam Dusk & Co.) is een nieuw merk; het product heeft waarschijnlijk een **eigen CPNP-melding**
    nodig en het nieuwe etiket hoort in de PIF (zie `kennis/regelgeving.md`).
11. **Kleur zak badvlokken** (kraft of crème) en **materiaal** voor het etiket bevestigen.

## Opnieuw maken na een wijziging

1. Pas de tekst aan in het `.html`-bestand.
2. Draai in de projectmap: `node etiket/render.mjs`
   (Playwright met Chromium nodig, en Python met `pypdf`).
3. Het script maakt de pdf's en png's opnieuw en meldt of er tekst buiten de veilige zone valt,
   over elkaar heen staat of niet past. Er moet "Geen problemen gevonden" staan.
4. Bekijk de proef-png's.

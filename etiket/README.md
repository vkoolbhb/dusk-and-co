# Etiketten Dusk & Co.

In deze map staan de drukbestanden voor de etiketten van de **Magnesium Spray 100 ml** en de
**Magnesium Bath Flakes 1 kg**. Alles is in het Engels, behalve **Gebruik** en **Waarschuwingen**:
die staan in het Nederlands, Duits en Frans (nodig voor verkoop in Nederland, Duitsland en België).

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
| `fonts/` | Lettertypes (Liberation Serif en Liberation Sans, vrije licentie SIL OFL; zie `fonts/LICENSE-Liberation-OFL.txt`). Ze worden in de pdf ingebed. |

De hulplijnen staan **alleen** in de proef-png's, nooit in de pdf's.

## Formaat en afloop (bleed)

- **Spray:** eindformaat **140 × 45 mm** (rond-etiket om de amber fles van 100 ml; omtrek ongeveer
  141 mm, dus de linker- en rechterrand komen bijna tegen elkaar).
  Pdf-formaat **146 × 51 mm**.
  Indeling: links de voorkant (40 mm breed, met maan, logo, productnaam, functie en inhoud),
  rechts het infovlak (100 mm, met gebruik, waarschuwingen, ingrediënten, PAO-symbool, LOT-vak en adres).
  Let op bij het plakken: de naad komt tussen het infovlak en de linkerkant van de voorkant.
- **Badvlokken:** twee etiketten van elk **100 × 100 mm** eindformaat. Pdf-formaat **106 × 106 mm**.
- **Afloop (bleed):** 3 mm rondom. De achtergrondkleur loopt door tot de rand van de pdf, zodat er na
  het snijden geen witte randjes ontstaan. De snijlijn staat als TrimBox in de pdf, zodat de drukker hem
  automatisch ziet.
- **Veilige zone:** alle tekst, het logo, het PAO-symbool en het LOT-vak staan minimaal 3 mm binnen de
  snijlijn. Dit is na het maken automatisch nagemeten (zie hieronder).

## Lettergroottes

| Etiket | Tekst | Grootte |
|---|---|---|
| Spray | Gebruik en waarschuwingen NL/DE/FR, LOT | 6 pt |
| Spray | Ingrediënten, adres, vertaling functie, "Made in the Netherlands · Fragrance-free" | 5,5 pt (wettelijk minimum dat we aanhouden) |
| Spray | "12M" in het PAO-symbool | ca. 5,6 pt (symbool 7 mm hoog) |
| Spray | "Body spray" / "100 ml ℮" / productnaam / logo | 6,5 / 9 / 11 / 14 pt; ℮-teken 3 mm hoog |
| Badvlokken achterkant | Gebruik, waarschuwingen, ingrediënten, LOT | 7 pt |
| Badvlokken achterkant | Adres en "Made in the Netherlands" | 6,5 pt; "12M" ca. 7,2 pt (symbool 9 mm) |
| Badvlokken voorkant | Vertaling functie / extra regel / "Bath flakes" / "1 kg ℮" | 6,5 / 7 / 8 / 15 pt; ℮-teken 4,5 mm hoog |

Alle verplichte informatie staat in donkere tekst (pruim) op een lichte (crème) ondergrond.

## Papier- en drukadvies

Magnesiumspray is een zoutoplossing en de badvlokken komen in de badkamer. Daarom:

- Kies **waterbestendig vinyl (PP/PE-folie)** met een **permanente lijm**, geen papier.
  Papier wordt slap en de inkt kan uitlopen als er spray of nat zout op komt.
- **Wit vinyl** (aanrader): de crème achtergrond en de kleine tekst blijven goed leesbaar.
- **Transparant vinyl** kan op de amber fles, maar dan zie je het amber door het etiket heen en wordt
  kleine tekst slechter leesbaar. Doe je dat toch, vraag de drukker om een **witte onderdruk** onder
  het hele etiket. Zonder witte onderdruk raden we transparant af (leesbaarheid verplichte tekst).
- Laat het etiket **vernissen of lamineren** (mat past bij de stijl) tegen vocht en krassen.
- Spray: het etiket moet om een ronde fles; vraag de drukker of het materiaal soepel genoeg is
  voor de diameter (ongeveer 45 mm).
- Badvlokken: vraag of het etiket goed blijft plakken op de zak (kraft of crème, nog te bevestigen).
- Vraag de drukker altijd om een **proefdruk**, en controleer of de kleuren (pruim `#38212e`,
  crème `#fbf8f3`, amber) goed uitkomen. De pdf is in RGB; de drukker zet hem meestal om naar CMYK.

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
10. **CPNP**: Dusk & Co. is een nieuw merk; het product heeft waarschijnlijk een **eigen CPNP-melding**
    nodig en het nieuwe etiket hoort in de PIF (zie `kennis/regelgeving.md`).
11. **Kleur zak badvlokken** (kraft of crème) en **materiaal** voor het etiket bevestigen.

## Opnieuw maken na een wijziging

1. Pas de tekst aan in het `.html`-bestand.
2. Draai in de projectmap: `node etiket/render.mjs`
   (Playwright met Chromium nodig, en Python met `pypdf`).
3. Het script maakt de pdf's en png's opnieuw en meldt of er tekst buiten de veilige zone valt,
   over elkaar heen staat of niet past. Er moet "Geen problemen gevonden" staan.
4. Bekijk de proef-png's.

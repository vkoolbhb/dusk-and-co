# Launch-aanbod PLNS CHNGD @plnschngd (voorstel)

> Status: **voorstel**, nog niet besloten door de eigenaar en nog niet goedgekeurd door de
> `regelgeving-controleur`. Een gekozen aanbod is een nieuw feit: eerst in `kennis/merk.md` zetten,
> daarna op de site (aankondigingsbalk, verzendkosten in `docs/shop.js`, `docs/legal.html`) en in Shopify.
> Pas daarna in posts en stories gebruiken.

## Uitgangspunten

- **Geen kortingspercentages en geen "van-voor"-prijzen.** Een "van"-prijs moet de laagste prijs van
  de afgelopen 30 dagen zijn. PLNS CHNGD is nieuw, er is dus nog geen prijsgeschiedenis.
  De productprijzen blijven daarom gewoon: Magnesium Spray **€19,95**, Magnesium Bath Flakes **€24,95**.
- We spelen met **verzending** en met **samen kopen**, niet met de productprijs.
- Elke actie heeft een **vaste begin- en einddatum**. Niet verlengen na een "laatste kans"-bericht
  (dat is misleidende urgentie).
- Geen claims in de actie-teksten, ook niet in de vraag van een winactie.

Huidige verzendkosten (uit `merk.md`):

| Land | Verzendkosten | Gratis vanaf | Levertijd |
|---|---|---|---|
| Nederland | €6,95 | €35 | 3–5 werkdagen |
| België en Duitsland | €9,95 | €49,95 | 3–7 werkdagen |

The Evening Set (1 Magnesium Spray + 1 Magnesium Bath Flakes) kost **€39,95** (los €44,90). In Nederland
is dat al gratis verzending (boven €35). Naar België en Duitsland niet (onder €49,95).
Voorwaarde voor optie A en voor de winactie: The Evening Set staat op de site en in Shopify.

---

## Optie A (aanbevolen): gratis verzending vanaf €39,95, ook naar België en Duitsland

**Wat:** tijdens de launch geldt gratis verzending naar Nederland, België en Duitsland vanaf **€39,95**.
Daarmee is The Evening Set (€39,95) in alle drie de landen gratis verzonden. Voor België en Duitsland
gaat de grens tijdelijk van €49,95 naar €39,95. In Nederland blijft de gewone, lagere grens van €35 gelden.

**Looptijd:** maandag 7 december 2026 t/m zondag 20 december 2026, 23:59 uur (Nederlandse tijd).

**Waarom deze:**
- Duwt het tweede product (badvlokken) mee via The Evening Set: past bij het doel "spray eerst, vlokken als tweede".
- Weinig kosten: alleen bij BE/DE-bestellingen vanaf €39,95 en onder €49,95 betaal je de verzending
  zelf (€9,95 per bestelling). Voorbeeld: 20 van zulke bestellingen = €199 aan verzendkosten.
  Nederland kost niets extra (daar was de set al gratis verzonden).
- Eenvoudig te zeggen, geen prijsverlaging op het product.

**Tekst (NL)**
> Launchactie: gratis verzending naar Nederland, België en Duitsland vanaf €39,95, dus ook voor
> The Evening Set (Magnesium Spray + Magnesium Bath Flakes, €39,95). Geldt van 7 t/m 20 december 2026
> (23:59 uur). In Nederland blijft gratis verzending vanaf €35 gelden.

**Tekst (DE)**
> Launch-Aktion: kostenloser Versand nach Deutschland, Belgien und in die Niederlande ab 39,95 €, also
> auch für The Evening Set (Magnesium Spray + Magnesium Bath Flakes, 39,95 €). Gilt vom 7. bis
> einschließlich 20. Dezember 2026 (23:59 Uhr). In den Niederlanden gilt weiterhin kostenloser Versand ab 35 €.

**Laatste kans (zondag 20 december, alleen als de actie echt die dag stopt)**
> NL: Laatste dag: tot vanavond 23:59 uur gratis verzending vanaf €39,95 naar NL, BE en DE, ook voor The Evening Set.
> DE: Letzter Tag: Bis heute 23:59 Uhr kostenloser Versand ab 39,95 € nach NL, BE und DE, auch für The Evening Set.

**Te regelen door de eigenaar / bouwer:**
- Shopify: The Evening Set als product (€39,95) en verzendregel BE/DE tijdelijk gratis vanaf €39,95,
  met einddatum 20 december 2026, 23:59 uur.
- Site: aankondigingsbalk en verzendtekst in `docs/index.html`, `docs/shop.js` (`shippingRates`) en
  `docs/legal.html` tijdelijk aanpassen, en na 20 december terugzetten. Daarna opnieuw laten controleren.
- `kennis/merk.md`: actie met looptijd toevoegen.

---

## Optie B: gratis verzending op alles

**Wat:** gratis verzending naar Nederland, België en Duitsland op **elke** bestelling.

**Looptijd (voorstel):** maandag 7 december 2026 t/m zondag 13 december 2026, 23:59 uur (alleen launchweek).

**Voor- en nadelen:** sterkste boodschap, maar duurder: bij één spray (€19,95) betaal je zelf €6,95 (NL)
of €9,95 (BE/DE) verzending. Daarom korter laten lopen.

**Tekst (NL)**
> Launchweek: gratis verzending naar Nederland, België en Duitsland op elke bestelling,
> van 7 t/m 13 december 2026 (23:59 uur).

**Tekst (DE)**
> Launch-Woche: kostenloser Versand nach Deutschland, Belgien und in die Niederlande für jede Bestellung,
> vom 7. bis einschließlich 13. Dezember 2026 (23:59 Uhr).

Te regelen: zelfde als optie A.

---

## Optie C (aanvulling, optioneel): winactie "Win The Evening Set"

Een winactie is een **promotioneel kansspel**. Daarvoor geldt in Nederland de
**Gedragscode Promotionele Kansspelen** (2014). Hieronder een opzet die daarbinnen blijft.
Dit is geen juridisch advies: laat de voorwaarden bij twijfel nakijken.

**Belangrijkste punten uit de Gedragscode (controleer de actuele tekst):**
- Deelname is **gratis**: geen aankoop nodig, geen inzet.
- **Actievoorwaarden** zijn vooraf beschikbaar en bevatten minstens: organisator met gegevens, looptijd,
  hoe je meedoet, de prijs, hoe en wanneer de winnaar wordt gekozen en bekendgemaakt, en een
  contactadres voor klachten.
- De totale prijswaarde blijft ver onder het maximum van de Gedragscode.
- Minderjarigen: wij kiezen voor **alleen 18 jaar en ouder** (eenvoudigst).
- De prijs wordt echt uitgereikt; de winnaar betaalt niets.
- Kansspelbelasting: de prijs (winkelwaarde €39,95 per prijs, 3 prijzen) ligt ruim onder de
  vrijstellingsgrens; actuele grens checken op belastingdienst.nl.
- Persoonsgegevens alleen gebruiken voor de winactie (AVG).

**Waarom alleen Nederland:** België en Duitsland hebben eigen regels voor winacties. Eerst juridisch
laten checken voordat we die landen meenemen.

**Instagram-regels:** in de post vermelden dat de actie niets met Instagram te maken heeft.

**Opzet (voorstel)**
- **Prijs:** 3x The Evening Set (1 Magnesium Spray 100 ml + 1 Magnesium Bath Flakes 1 kg, winkelwaarde €39,95 per prijs).
- **Looptijd:** maandag 14 december 2026, 20:00 uur t/m vrijdag 18 december 2026, 23:59 uur.
- **Meedoen:** volg @plnschngd en reageer onder de winactie-post op de vraag:
  "Bad of nachtkastje: waar begint jouw avond?"
  (een sfeervraag: lokt geen antwoorden over slapen of gezondheid uit).
- **Trekking:** zaterdag 19 december 2026, willekeurig uit alle geldige reacties.
- **Plaats in de planning:** extra feed-post op maandag 14 december 2026 (naast de carrousel), winnaars
  bekendmaken in de stories van zaterdag 19 december 2026 (alleen met toestemming van de winnaars).
  Beide staan in `week-2.md` als blok **[ALLEEN BIJ WINACTIE]**.
- **Volledige voorwaarden:** moeten via een link bereikbaar zijn (bijv. een extra pagina op de site; dat
  moet de bouwer later toevoegen in `docs/` en de controleur nakijken). Tot dan: voorwaarden als eerste
  reactie onder de post vastzetten.
- **Beeld:** set-foto (zelfde als woensdag 16 december) met tekst in beeld: "Win The Evening Set / Gewinne The Evening Set".

**Caption winactie (NL; DE-regel eronder)**

```
Win The Evening Set.

We geven 3x The Evening Set weg: een Magnesium Spray (100 ml) en een zak Magnesium Bath Flakes (1 kg).

Zo doe je mee:
1. Volg @plnschngd
2. Reageer hieronder: bad of nachtkastje, waar begint jouw avond?

Meedoen kan t/m vrijdag 18 december 2026, 23:59 uur. Alleen voor inwoners van Nederland van 18 jaar en ouder. Deelname is gratis, aankoop is niet nodig. Op zaterdag 19 december kiezen we willekeurig 3 winnaars en sturen we ze een bericht vanaf @plnschngd. Let op: wij vragen nooit om betaalgegevens.
Deze actie staat los van Instagram en wordt niet door Instagram gesponsord of beheerd.
Actievoorwaarden: zie de eerste reactie.

— DE —

Gewinnspiel: Die Teilnahme ist leider nur mit Wohnsitz in den Niederlanden möglich.
```

- **Hashtags:** `#plnschngd #planschanged #avondritueel #abendritual #magnesiumspray #magnesiumflakes`

**Actievoorwaarden winactie "Win The Evening Set" (kort)**

1. **Organisator:** Building Healthy Bodies B.V. (merk PLNS CHNGD, "Plans Changed"), De Lelie 4, 0002, 4322 NP Scharendijke,
   KvK 42028038, vragen@teambhb.nl.
2. **Looptijd:** van maandag 14 december 2026, 20:00 uur t/m vrijdag 18 december 2026, 23:59 uur
   (Nederlandse tijd). Reacties daarna tellen niet mee.
3. **Wie mag meedoen:** inwoners van Nederland van 18 jaar of ouder. Medewerkers van de organisator
   en hun gezinsleden zijn uitgesloten.
4. **Meedoen:** volg @plnschngd en plaats een reactie onder de winactie-post. Meedoen is gratis; een
   aankoop is niet nodig. Eén kans per persoon, ongeacht het aantal reacties.
5. **Prijs:** 3 prijzen, elk The Evening Set: 1 Magnesium Spray (100 ml) en 1 Magnesium Bath Flakes (1 kg),
   winkelwaarde €39,95 per prijs. De prijs is niet in te wisselen voor geld en niet overdraagbaar.
6. **Winnaars:** op zaterdag 19 december 2026 kiezen we willekeurig 3 winnaars uit alle geldige reacties.
   We sturen de winnaars een bericht vanaf het account @plnschngd. Reageert een winnaar niet binnen
   7 dagen, dan kiezen we op dezelfde manier een nieuwe winnaar. We noemen de winnaars alleen met hun
   toestemming in een story.
7. **Verzending:** we sturen de prijs gratis naar een adres in Nederland, binnen 3–5 werkdagen na
   ontvangst van het adres.
8. **Uitsluiting:** reacties die beledigend zijn, of deelnemers die misbruik maken of de voorwaarden
   niet volgen, kunnen we uitsluiten.
9. **Persoonsgegevens:** we gebruiken naam en adres alleen om de prijs te versturen en verwijderen
   ze daarna. Zie ook de privacyverklaring van Building Healthy Bodies B.V.:
   `vkoolbhb.github.io/dusk-and-co/nl/privacy.html` (op de site: `/nl/privacy.html`).
10. **Gedragscode:** deze actie volgt de Gedragscode Promotionele Kansspelen.
11. **Instagram:** deze actie staat los van Instagram en wordt niet door Instagram gesponsord, ondersteund
    of beheerd.
12. **Vragen of klachten:** mail naar vragen@teambhb.nl. We antwoorden binnen 14 dagen.

**Moderatie:** reacties met claims (bijv. "helpt mij bij slapen") niet liken of uitlichten;
zie het standaardantwoord in `strategie.md`. Ze tellen wel gewoon mee voor de trekking.

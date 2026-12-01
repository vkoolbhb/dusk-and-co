# Stappenplan: Shopify-winkel voor Dusk & Co.

Voor de eigenaar. Werk de stappen van boven naar beneden af. Menu-namen in Shopify kunnen
iets anders heten dan hier staat (Shopify past het scherm soms aan); zoek dan op het woord in
de zoekbalk bovenin de Shopify-beheeromgeving.

Alle feiten (prijzen, verzendkosten, bedrijfsgegevens) komen uit `kennis/merk.md`. Verandert
daar iets, pas het dan ook in Shopify aan.

> Dit stappenplan is geen juridisch of fiscaal advies. Laat de algemene voorwaarden, de
> privacyverklaring en de btw-keuzes nakijken door een jurist en je boekhouder.

---

## A. Account en basisinstellingen

1. Ga naar shopify.com en maak een account aan met een e-mailadres van het bedrijf.
2. Kies het abonnement **Basic**. Dat is genoeg voor twee producten, een paar bundels en drie landen.
3. Winkelnaam: **Dusk & Co.**
4. Ga naar **Instellingen → Winkelgegevens** en vul in:
   - Bedrijfsnaam (juridisch): **Building Healthy Bodies B.V.**
   - Adres: **De Lelie 4, 0002, 4322 NP Scharendijke, Nederland**
   - E-mail voor klanten (afzender): **vragen@teambhb.nl**
   - KvK: **42028038** (let op: niet 66212723, dat nummer is fout)
   - Btw-nummer: **NL856445071B01**
5. Valuta van de winkel: **euro (EUR)**.
6. Tijdzone: Amsterdam. Eenheden: metrisch (kg, g).

## B. Markets en talen

7. Ga naar **Instellingen → Markets**.
8. Zet deze landen aan: **Nederland**, **België** en **Duitsland**. Andere landen uit.
9. Valuta in alle drie de landen: **EUR**.
10. Ga naar **Instellingen → Talen** en voeg toe: **Nederlands**, **Duits** en **Engels**.
    Kies per land de standaardtaal:
    - Nederland: Nederlands
    - België: Nederlands (Frans voor Wallonië komt later)
    - Duitsland: Duits
11. Installeer de gratis app **Translate & Adapt** (van Shopify) om productteksten en
    juridische pagina's per taal in te vullen.

## C. Producten

12. Ga naar **Producten → Product toevoegen** en maak deze producten aan:

| Product | Prijs (incl. btw) | SKU (voorstel) | Inhoud |
|---|---|---|---|
| Magnesium Spray | €19,95 | DUSK-SPRAY-100 | 100 ml, amberkleurig glas |
| Magnesium Bath Flakes | €24,95 | DUSK-FLAKES-1000 | 1 kg, hersluitbare zak |
| The Evening Set | €39,95 | DUSK-SET-EVENING | 1× spray + 1× badvlokken |

   De bundels **Bedside Duo** (voorstel €34,95) en **Bath Night Duo** (voorstel €44,95) pas
   aanmaken als je de prijzen hebt bevestigd in `kennis/merk.md`.

13. **Gewicht:** weeg elk product inclusief verpakking en vul dat gewicht in. Het gewicht staat
    nog niet in `merk.md`; zet het daar ook bij. Het gewicht is nodig voor de verzendlabels,
    ook al rekenen we verzendkosten op basis van het bedrag.
14. **Beschrijving:** neem de teksten over uit `docs/shop.js` (het object `stock`):
    - de introductie (`introduction`)
    - de blokken **Ingredients**, **How to use**, **Things to know** / **Care & storage**
    - het blok **Responsible person**: Building Healthy Bodies B.V., De Lelie 4, 0002,
      4322 NP Scharendijke, Nederland
    Voeg geen andere teksten toe. Nieuwe teksten eerst langs de `regelgeving-controleur`.
    Geen woorden als slaap, kramp, spieren, stress, tekort, opname via de huid, dosis of
    gezondheid, ook niet in tags, SEO-titels of alt-teksten.
15. Bij The Evening Set: vermeld "los €44,90" als gewone vergelijking in de tekst. Gebruik
    **niet** het veld "Vergelijkingsprijs" (dat toont een doorgestreepte "van"-prijs, en dat
    mag alleen met de laagste prijs van de afgelopen 30 dagen).
16. Foto's: gebruik de beelden uit `docs/assets/` (spray.webp, flakes.webp) en vul bij elke foto
    een alt-tekst in (staat ook in `docs/shop.js`).
17. Vul met Translate & Adapt de Nederlandse en Duitse teksten in. Laat de vertalingen eerst
    nakijken door de `regelgeving-controleur`.
18. Voorraad: zet "Voorraad bijhouden" aan, zodat je niet meer verkoopt dan je hebt.

## D. Verzending

19. Ga naar **Instellingen → Verzending en bezorging**.
20. Maak twee verzendzones:

    **Zone 1: Nederland**
    - Tarief "Standaard": **€6,95** voor bestellingen van €0 tot €34,99
    - Tarief "Gratis verzending": **€0** voor bestellingen vanaf **€35,00**
    - Levertijd in de omschrijving: **3–5 werkdagen**

    **Zone 2: België en Duitsland**
    - Tarief "Standaard": **€9,95** voor bestellingen van €0 tot €49,94
    - Tarief "Gratis verzending": **€0** voor bestellingen vanaf **€49,95**
    - Levertijd in de omschrijving: **3–7 werkdagen**

21. Stel in dat de voorwaarden kijken naar het **bedrag van de bestelling** (op basis van prijs),
    niet naar gewicht.
22. Verzendadres (vanwaar je verstuurt): het bedrijfsadres in Scharendijke.
23. Doe een proefbestelling per land en controleer of de verzendkosten precies kloppen,
    ook net onder en net boven de grens. Voorbeelden:
    - Nederland: 1× spray (€19,95) → €6,95 verzendkosten; spray + badvlokken (€44,90) → gratis.
    - België/Duitsland: 2× badvlokken (€49,90) → €9,95 verzendkosten (net onder €49,95);
      2× spray + 1× badvlokken (€64,85) → gratis.

## E. Btw

24. Ga naar **Instellingen → Belastingen en heffingen** en kies dat **prijzen inclusief btw**
    worden getoond.
25. Zet in de regio **Europese Unie** het innen van btw aan en vul het btw-nummer in.
26. Uitleg over de grens van **€10.000** (één grens voor alle EU-landen samen):
    - Verkoop je per kalenderjaar **minder dan €10.000** aan particulieren in andere EU-landen
      (België en Duitsland samen), dan mag je **Nederlandse btw** rekenen (21%).
    - Kom je **boven de €10.000**, dan reken je vanaf dat moment de **btw van het land van de
      klant** (bijvoorbeeld België 21%, Duitsland 19%). Je hoeft je dan niet in elk land te
      registreren: je doet één keer per kwartaal aangifte via het **éénloketsysteem (OSS)** bij
      de Belastingdienst.
    - Je mag ook al eerder vrijwillig voor OSS kiezen. Bespreek met je boekhouder wat handiger is.
27. Houd in Shopify bij hoeveel je naar België en Duitsland verkoopt (rapport "Verkopen per
    land"), zodat je ziet wanneer je bij de €10.000 komt.
28. Let op: met prijzen inclusief btw verandert je marge als het btw-tarief per land verschilt.
    In Shopify kun je kiezen of de prijs voor de klant gelijk blijft (je marge verschilt) of
    dat Shopify de prijs aanpast. Advies: houd de prijs overal gelijk (€19,95 / €24,95), dan
    klopt de website ook.

## F. Betalingen

29. Ga naar **Instellingen → Betalingen**.
30. Kies **Shopify Payments** (eenvoudigst; geen extra transactiekosten van Shopify) **of**
    **Mollie** (via de app). Met een andere betaalprovider dan Shopify Payments rekent Shopify
    meestal extra transactiekosten.
31. Zet deze betaalmethoden aan:
    - **iDEAL** (Nederland)
    - **Bancontact** (België)
    - **Creditcard** (Visa, Mastercard)
    - **PayPal** (los koppelen met een PayPal-zakelijk account)
    - **Klarna** (achteraf betalen; vooral belangrijk in Duitsland)
32. Bij het aanmelden vraagt de betaalprovider om bedrijfsgegevens, een bankrekening van de B.V.
    en een identiteitsbewijs. Houd die klaar.

## G. Juridische pagina's

33. Ga naar **Instellingen → Beleid** (Policies). Vul in:
    - **Algemene voorwaarden:** tekst uit `docs/nl/terms.html` (NL), `docs/terms.html` (EN),
      `docs/de/terms.html` (DE)
    - **Privacybeleid:** tekst uit `docs/nl/privacy.html`, `docs/privacy.html`, `docs/de/privacy.html`
    - **Retourbeleid:** 14 dagen bedenktijd, daarna 14 dagen om terug te sturen, retourkosten
      voor de klant behalve bij een verkeerd of beschadigd product (zie `docs/legal.html`)
    - **Verzendbeleid:** de verzendkosten en levertijden uit stap 20
    - **Contactgegevens:** bedrijfsnaam, adres, KvK, btw-nummer en e-mail (zie stap 4)
34. Deze teksten zijn nog een **concept**. Laat ze nakijken door een jurist voordat de winkel
    opengaat, en pas daarna de datum en het versienummer bovenaan aan.
35. De vertalingen (EN en DE) vul je in via Translate & Adapt.

## H. Checkout

36. Ga naar **Instellingen → Checkout**.
37. Klantgegevens: vraag alleen wat nodig is (naam, adres, e-mail). Telefoonnummer: **optioneel**.
38. Marketing: zet het vinkje voor e-mailmarketing **uit**, of laat het standaard **leeg**
    (nooit vooraf aangevinkt). Er is nu geen nieuwsbrief.
39. **Tekst van de bestelknop.** De wet eist dat op de knop duidelijk staat dat de klant
    moet betalen. Pas de tekst aan via **Instellingen → Talen → (taal) → Vertalen**, zoek op
    de knoptekst van de checkout (standaard "Nu betalen" / "Pay now" / "Jetzt bezahlen") en
    vervang door:
    - Nederlands: **Bestelling plaatsen met betalingsverplichting**
    - Engels: **Order with obligation to pay**
    - Duits: **Zahlungspflichtig bestellen**
40. **Voorwaarden-akkoord:** zorg dat vlak boven of onder de knop een zin staat met links naar
    de voorwaarden en de privacyverklaring, bijvoorbeeld:
    - NL: "Door je bestelling te plaatsen ga je akkoord met onze algemene voorwaarden en heb je
      de privacyverklaring gelezen."
    - DE: "Mit Ihrer Bestellung akzeptieren Sie unsere AGB und haben die Datenschutzerklärung
      zur Kenntnis genommen."
    Shopify toont de links naar de beleidspagina's uit stap 33 automatisch onderaan de checkout.
    Controleer dat ze zichtbaar zijn.
41. Orderbevestiging (Instellingen → Meldingen): zorg dat in de bevestigingsmail een link staat
    naar de algemene voorwaarden en het retourbeleid met het modelformulier. Dat is verplicht
    "op een duurzame gegevensdrager".
42. Doe een proefbestelling met de testmodus van de betaalprovider en kijk alle e-mails na.

## I. Domein

43. Koop **duskandco.nl** (is vrij) via Shopify (**Instellingen → Domeinen → Nieuw domein kopen**)
    of bij je eigen domeinregistrar.
44. Heb je het domein elders gekocht: kies **Bestaand domein koppelen** en volg de stappen
    (je zet een A-record en een CNAME-record bij je registrar; Shopify laat zien welke).
45. Stel **duskandco.nl** in als hoofddomein. Shopify regelt het beveiligingscertificaat (https)
    zelf.
46. duskandco.com komt mogelijk begin januari 2027 vrij. Lukt het om die te krijgen, koppel hem
    dan ook en laat hem doorsturen naar het hoofddomein.
47. Stel e-mail in op het nieuwe domein pas als je dat wilt; vragen@teambhb.nl blijft voorlopig
    het officiële adres (zo staat het ook in de voorwaarden).

## J. De bestaande website aan Shopify koppelen

De website staat nu als losse site op GitHub Pages (`docs/`). Er zijn twee routes:

- **Route 1: Shopify Buy Button.** De huidige site blijft op GitHub Pages; per product zet je
  een knop van Shopify in de pagina. Nadeel: twee systemen naast elkaar, de winkelmand van de
  site en die van Shopify moeten samenwerken, en voor drie talen en drie landen wordt dat
  rommelig. Ook domein, privacy en cookies moet je dan op twee plekken regelen.
- **Route 2: het ontwerp overzetten naar een Shopify-thema.** De site wordt een eigen thema in
  Shopify (zelfde kleuren, lettertypes, foto's en teksten). Winkelmand, checkout, talen, landen
  en domein zitten dan op één plek.

**Advies: route 2.** Dat is op de lange duur het eenvoudigst, en het werkt meteen als sjabloon
voor de volgende merken (wasmiddel, lampjes, deo's, tallow). Claude helpt bij het omzetten.

48. Begin met een gratis basisthema (bijvoorbeeld **Dawn**) en maak er een kopie van.
49. Claude zet het ontwerp van `docs/` (kleuren, lettertypes, homepage, productblokken,
    juridische pagina's) om naar dat thema. Daarvoor is toegang nodig tot de thema-code
    (via de Shopify CLI en GitHub-koppeling van het thema).
50. Controleer het thema in de voorbeeldweergave, laat de teksten nakijken door de
    `regelgeving-controleur`, en publiceer pas daarna.
51. Laat de oude GitHub Pages-site daarna doorverwijzen naar duskandco.nl.

## K. Duitsland: extra verplichtingen vóór de eerste verkoop

52. **Verpackungsgesetz / LUCID.** Verkoop je verpakte producten aan particulieren in Duitsland,
    dan moet je **vóór de eerste verkoop**:
    - je registreren in het register **LUCID** van de Zentrale Stelle Verpackungsregister
      (gratis, online, op naam van Building Healthy Bodies B.V.);
    - een contract sluiten met een **duaal systeem** (een Duitse inzamelorganisatie) voor de
      verpakkingen die je naar Duitsland stuurt (doos, vulmateriaal, fles, zak);
    - de hoeveelheden verpakking (in kg per materiaal) melden, zowel bij LUCID als bij het
      duale systeem.
    Zonder registratie mag je niet aan Duitse klanten verkopen, en platforms en verkopers
    kunnen een boete krijgen.
53. **Impressum.** Duitse klanten verwachten (en de Duitse wet eist) een pagina "Impressum" die
    met één klik vanaf elke pagina bereikbaar is. Daarin staan: Building Healthy Bodies B.V.,
    adres, wie de B.V. vertegenwoordigt (naam van de bestuurder), e-mail, KvK-nummer en
    btw-nummer. In Shopify: vul het beleid **Contactgegevens** in (stap 33) en zet een link
    "Impressum" in de footer van de Duitse versie. De naam van de bestuurder staat nog niet in
    `merk.md`; vul die eerst daar in.
54. Zet in de Duitse checkout de knop op **Zahlungspflichtig bestellen** (stap 39).
55. Laat de Duitse Widerrufsbelehrung (herroepingsinformatie in `docs/de/terms.html`) nakijken
    door een jurist met kennis van Duits recht.

## L. Laatste controle vóór de opening

56. Alle prijzen en verzendkosten gelijk aan `kennis/merk.md`.
57. Juridische pagina's nagekeken door een jurist, en "Concept" weggehaald.
58. Proefbestelling gedaan in NL, BE en DE, met de echte betaalmethoden in testmodus.
59. LUCID-registratie en duaal systeem geregeld (Duitsland).
60. CPNP-melding voor het merk Dusk & Co. gedaan en etiket in de PIF (zie `regelgeving.md` §2).
61. Geen tracking (Meta-pixel, Google Analytics) zonder cookiemelding met toestemming.
62. Alle teksten zijn goedgekeurd door de `regelgeving-controleur`.

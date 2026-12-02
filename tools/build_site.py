#!/usr/bin/env python3
"""Generate the Dusk & Co. v2 pages (home, shop, bundles, story) in EN/NL/DE and
swap the shared header/footer into product and legal pages."""
import re, sys
from pathlib import Path

DOCS = Path('/home/user/dusk-and-co/docs')
LANGS = ['en', 'nl', 'de']
IG = 'https://www.instagram.com/duskandcoeu/'

def up(lang):
    return '' if lang == 'en' else '../'

def lang_href(cur, target, page):
    if cur == 'en':
        return page if target == 'en' else f'{target}/{page}'
    if target == cur:
        return page
    if target == 'en':
        return '../' + page
    return f'../{target}/{page}'

T = {
 'en': dict(
  skip='Skip to content', locale_names={'en': 'English', 'nl': 'Nederlands', 'de': 'Deutsch'},
  announce='Free shipping from €35 in the Netherlands · from €49.95 to Belgium &amp; Germany',
  open_nav='Open navigation', main_nav='Main navigation', mobile_nav='Mobile navigation', lang_label='Language',
  home_label='Dusk and Co. home', bag='Bag', bag_label='Open shopping bag',
  nav_shop='Shop all', nav_bundles='Bundles', nav_story='Our story', nav_news='Newsletter',
  spray='Magnesium Spray', flakes='Magnesium Bath Flakes', set='The Evening Set',
  spray_alt='Dusk &amp; Co. Magnesium Spray in amber glass',
  flakes_alt='Dusk &amp; Co. Magnesium Bath Flakes in a resealable pouch',
  tag_spray='For the body', tag_flakes='For the bath', tag_set='Bundle',
  meta_spray='100 ml · Amber glass', meta_flakes='1 kg · Bath or foot soak', meta_set='Spray 100 ml + Bath Flakes 1 kg',
  p_spray='€19.95', p_flakes='€24.95', p_set='€39.95', vat='incl. VAT', compare='Separately €44.90',
  add='Add to bag', add_label='Add {} to bag', details='View details', details_label='See {} details',
  set_intro='The magnesium spray for your bedside and the bath flakes for your bath, together in one set.',
  # home
  title_home='dusk &amp; co. | Magnesium for your evening ritual',
  desc_home='Discover small-batch Dutch magnesium body spray and bath flakes with magnesium chloride from Dutch soil for your evening ritual.',
  hero_alt='An amber Dusk &amp; Co. Magnesium Spray bottle beside a glowing bedside lamp',
  hero_eyebrow='Dutch magnesium care', hero_h1='The art of <em>winding down.</em>',
  hero_desc='A magnesium spray for your bedside. Mineral flakes for your bath. Two little ways to call it a day.',
  hero_cta2='Discover the set',
  facts_label='Product details', fact1='Magnesium chloride from Dutch soil', fact2='Fragrance-free', fact3='Made in the Netherlands',
  coll_eyebrow='The collection', coll_h2='The evening <em>shelf.</em>',
  bund_eyebrow='Bundles', bund_h2='Two rituals, <em>one set.</em>',
  set_contents=['1 × Magnesium Spray, 100 ml', '1 × Magnesium Bath Flakes, 1 kg'],
  manifest='Two ingredients. <em>Nothing more.</em>',
  manifest_note='Magnesium Spray: magnesium chloride from Dutch soil and Dutch spring water. Bath Flakes: magnesium chloride, nothing else.',
  tiles_eyebrow='Pick your evening.', tile_bed='A bedside night', tile_bath='A bath night',
  tile_bed_alt='A hand holding an amber bottle of Dusk &amp; Co. Magnesium Spray',
  tile_bath_alt='Magnesium flakes poured from a ceramic bowl into a warm bath',
  story_eyebrow='Our story', story_h2='From our hands to your <em>nightstand.</em>',
  story_p='Our two evening essentials start with magnesium chloride from Dutch soil. We mix our spray with Dutch spring water and fill each amber bottle by hand in small batches.',
  story_link='Read our story',
  ig_eyebrow='Instagram', ig_h2='Follow <em>@duskandcoeu</em>', ig_p='Our evening rituals, on Instagram.',
  ig_label='View @duskandcoeu on Instagram (opens Instagram)', ig_btn='Follow on Instagram',
  news_eyebrow='Newsletter', news_h2='Newsletter <em>coming soon.</em>', news_p='Until then, you can find us on Instagram.',
  news_btn='Follow @duskandcoeu',
  # ritual (existing approved)
  rit_alt='Hands scattering magnesium flakes over the surface of a warm bath', rit_watch='Watch the bath ritual',
  rit_eyebrow='The ritual', rit_h2='What kind of <br><em>evening is it?</em>', rit_group='Choose an evening ritual',
  rit_bath='A bath night', rit_bed='A bedside night',
  rit_p='Run a warm bath. Scatter the flakes into the water and swirl until they dissolve. Just here for a foot soak? A basin works beautifully, too.',
  rit_link='Explore the bath flakes', film_title='The bath ritual', film_close='Close film', film_label='Dusk &amp; Co. evening ritual film',
  # shop page
  title_shop='Shop all | dusk &amp; co.', desc_shop='Magnesium Spray, Magnesium Bath Flakes and The Evening Set by Dusk &amp; Co.',
  shop_eyebrow='The collection', shop_h1='Shop <em>all.</em>', shop_p='Two evening essentials and one set. Prices include VAT.',
  shop_ship='Free shipping from €35 in the Netherlands, from €49.95 to Belgium &amp; Germany.', shop_ship_link='Shipping &amp; returns',
  # bundles page
  title_bund='Bundles | dusk &amp; co.', desc_bund='The Evening Set: Magnesium Spray and Magnesium Bath Flakes together in one set.',
  bund_page_p='A set is its own product with its own price.',
  inside_h2='What’s <em>inside.</em>', inside_each='Separately',
  # story page
  title_story='Our story | dusk &amp; co.', desc_story='Dusk &amp; Co. by Gia &amp; Virgil: magnesium chloride from Dutch soil, made by hand with Dutch spring water, made in the Netherlands.',
  st_h1='From our hands to your <em>nightstand.</em>',
  st_lead='We are Gia &amp; Virgil. We make evening care in the Netherlands: a magnesium spray for your bedside and mineral flakes for your bath.',
  st_ch=[
   ('The source', 'Our magnesium chloride comes from Dutch soil. We buy it directly from the source.'),
   ('Made by hand', 'We make our spray by hand with Dutch spring water and fill each amber glass bottle ourselves, in small batches. Because so much is done by hand, shipping can sometimes take a little longer.'),
   ('Packed by us', 'Both the spray and the bath flakes are made in the Netherlands. We pack every order ourselves.'),
   ('Our ritual', 'When we call it a day, the spray is part of it: a few sprays on the soles of our feet, gently massaged in. That’s our little evening ritual.'),
  ],
  st_facts=['Magnesium chloride from Dutch soil', 'Dutch spring water in our spray', 'Fragrance-free', 'Made in the Netherlands'],
  st_facts_label='At a glance', founders='Founders, dusk &amp; co.', st_cta='Shop all',
  st_img1_alt='Magnesium flakes poured from a ceramic bowl into a warm bath',
  st_img2_alt='A hand holding an amber bottle of Dusk &amp; Co. Magnesium Spray',
  # footer
  f_tag='Evening care from the Netherlands.', f_shop='Shop', f_brand='Dusk &amp; Co.', f_help='Help', f_legal='Legal',
  f_ship='Shipping &amp; returns', f_contact='Contact', contact_href='legal.html#company', f_legalpage='Legal notice',
  f_terms='Terms &amp; conditions', f_privacy='Privacy policy', f_nav='Footer navigation', f_ig='Instagram',
  f_bottom='Made and sold by Building Healthy Bodies B.V. · De Lelie 4, 0002, 4322 NP Scharendijke · KvK 42028038 · VAT NL856445071B01',
  bc_home='Home', bc_label='Breadcrumb',
 ),
 'nl': dict(
  skip='Naar de inhoud', locale_names={'en': 'English', 'nl': 'Nederlands', 'de': 'Deutsch'},
  announce='Gratis verzending vanaf € 35 in Nederland · vanaf € 49,95 naar België &amp; Duitsland',
  open_nav='Menu openen', main_nav='Hoofdnavigatie', mobile_nav='Mobiele navigatie', lang_label='Taal',
  home_label='Dusk &amp; Co. startpagina', bag='Winkelmand', bag_label='Winkelmand openen',
  nav_shop='Shop alles', nav_bundles='Bundels', nav_story='Ons verhaal', nav_news='Nieuwsbrief',
  spray='Magnesiumspray', flakes='Magnesium-badvlokken', set='The Evening Set',
  spray_alt='Dusk &amp; Co. Magnesiumspray in amberkleurig glas',
  flakes_alt='Dusk &amp; Co. Magnesium-badvlokken in een hersluitbare zak',
  tag_spray='Voor het lichaam', tag_flakes='Voor in bad', tag_set='Bundel',
  meta_spray='100 ml · Amberkleurig glas', meta_flakes='1 kg · Bad of voetenbad', meta_set='Spray 100 ml + badvlokken 1 kg',
  p_spray='€ 19,95', p_flakes='€ 24,95', p_set='€ 39,95', vat='incl. btw', compare='Los € 44,90',
  add='In winkelmand', add_label='{} toevoegen aan winkelmand', details='Bekijk details', details_label='Bekijk de details van {}',
  set_intro='De magnesiumspray voor op je nachtkastje en de badvlokken voor in bad, samen in één set.',
  title_home='dusk &amp; co. | Magnesium voor je avondritueel',
  desc_home='Ontdek magnesium-bodyspray uit kleine Nederlandse batches en badvlokken met magnesiumchloride uit de Nederlandse bodem voor je avondritueel.',
  hero_alt='Een amberkleurige fles Dusk &amp; Co. Magnesiumspray naast een brandend nachtlampje',
  hero_eyebrow='Nederlandse magnesiumverzorging', hero_h1='De kunst van <em>het vertragen.</em>',
  hero_desc='Een magnesiumspray voor op je nachtkastje. Mineraalvlokken voor in bad. Twee kleine manieren om de dag af te sluiten.',
  hero_cta2='Ontdek de set',
  facts_label='Productkenmerken', fact1='Magnesiumchloride uit de Nederlandse bodem', fact2='Parfumvrij', fact3='Gemaakt in Nederland',
  coll_eyebrow='De collectie', coll_h2='Klaar voor de <em>avond.</em>',
  bund_eyebrow='Bundels', bund_h2='Twee rituelen, <em>één set.</em>',
  set_contents=['1 × Magnesiumspray, 100 ml', '1 × Magnesium-badvlokken, 1 kg'],
  manifest='Twee ingrediënten. <em>Meer hoeft niet.</em>',
  manifest_note='Magnesiumspray: magnesiumchloride uit de Nederlandse bodem en Nederlands bronwater. Badvlokken: alleen magnesiumchloride.',
  tiles_eyebrow='Kies je avond.', tile_bed='Een avond aan de bedrand', tile_bath='Een badavond',
  tile_bed_alt='Een hand houdt een amberkleurige fles Dusk &amp; Co. Magnesiumspray vast',
  tile_bath_alt='Magnesiumvlokken worden uit een keramisch schaaltje in een warm bad gestrooid',
  story_eyebrow='Ons verhaal', story_h2='Van onze handen naar jouw <em>nachtkastje.</em>',
  story_p='Onze twee avondessentials beginnen met magnesiumchloride uit de Nederlandse bodem. We mengen onze spray met Nederlands bronwater en vullen elke amberkleurige fles met de hand af, in kleine batches.',
  story_link='Lees ons verhaal',
  ig_eyebrow='Instagram', ig_h2='Volg <em>@duskandcoeu</em>', ig_p='Onze avondrituelen, op Instagram.',
  ig_label='Bekijk @duskandcoeu op Instagram (opent Instagram)', ig_btn='Volg ons op Instagram',
  news_eyebrow='Nieuwsbrief', news_h2='De nieuwsbrief <em>start binnenkort.</em>', news_p='Tot die tijd vind je ons op Instagram.',
  news_btn='Volg @duskandcoeu',
  rit_alt='Handen strooien magnesiumvlokken over het water van een warm bad', rit_watch='Bekijk het badritueel',
  rit_eyebrow='Het ritueel', rit_h2='Wat voor <br><em>avond wordt het?</em>', rit_group='Kies een avondritueel',
  rit_bath='Een badavond', rit_bed='Een avond aan de bedrand',
  rit_p='Laat een warm bad vollopen. Strooi de vlokken in het water en roer tot ze zijn opgelost. Liever alleen een voetenbad? Een teiltje werkt ook prachtig.',
  rit_link='Ontdek de badvlokken', film_title='Het badritueel', film_close='Film sluiten', film_label='Dusk &amp; Co. film over het avondritueel',
  title_shop='Shop alles | dusk &amp; co.', desc_shop='Magnesiumspray, Magnesium-badvlokken en The Evening Set van Dusk &amp; Co.',
  shop_eyebrow='De collectie', shop_h1='Shop <em>alles.</em>', shop_p='Twee avondessentials en één set. Prijzen zijn inclusief btw.',
  shop_ship='Gratis verzending vanaf € 35 in Nederland, vanaf € 49,95 naar België &amp; Duitsland.', shop_ship_link='Verzending &amp; retour',
  title_bund='Bundels | dusk &amp; co.', desc_bund='The Evening Set: Magnesiumspray en Magnesium-badvlokken samen in één set.',
  bund_page_p='Een set is een eigen product met een eigen prijs.',
  inside_h2='Wat zit <em>erin.</em>', inside_each='Los',
  title_story='Ons verhaal | dusk &amp; co.', desc_story='Dusk &amp; Co. van Gia &amp; Virgil: magnesiumchloride uit de Nederlandse bodem, met de hand gemaakt met Nederlands bronwater, gemaakt in Nederland.',
  st_h1='Van onze handen naar jouw <em>nachtkastje.</em>',
  st_lead='Wij zijn Gia &amp; Virgil. We maken avondverzorging in Nederland: een magnesiumspray voor op je nachtkastje en mineraalvlokken voor in bad.',
  st_ch=[
   ('De bron', 'Ons magnesiumchloride komt uit de Nederlandse bodem. We kopen het rechtstreeks in bij de bron.'),
   ('Met de hand gemaakt', 'We maken onze spray met de hand, met Nederlands bronwater, en vullen elke amberkleurige glazen fles zelf af, in kleine batches. Omdat we zoveel met de hand doen, kan verzending soms iets langer duren.'),
   ('Zelf ingepakt', 'De spray en de badvlokken worden allebei in Nederland gemaakt. Elke bestelling pakken we zelf in.'),
   ('Ons ritueel', 'Als we de dag afsluiten, hoort de spray erbij: een paar keer op de voetzolen, even inmasseren. Dat is ons kleine avondritueel.'),
  ],
  st_facts=['Magnesiumchloride uit de Nederlandse bodem', 'Nederlands bronwater in onze spray', 'Parfumvrij', 'Gemaakt in Nederland'],
  st_facts_label='In het kort', founders='Oprichters, dusk &amp; co.', st_cta='Shop alles',
  st_img1_alt='Magnesiumvlokken worden uit een keramisch schaaltje in een warm bad gestrooid',
  st_img2_alt='Een hand houdt een amberkleurige fles Dusk &amp; Co. Magnesiumspray vast',
  f_tag='Avondverzorging uit Nederland.', f_shop='Shop', f_brand='Dusk &amp; Co.', f_help='Hulp', f_legal='Juridisch',
  f_ship='Verzending &amp; retour', f_contact='Contact', contact_href='legal.html#company', f_legalpage='Juridische informatie',
  f_terms='Algemene voorwaarden', f_privacy='Privacybeleid', f_nav='Footernavigatie', f_ig='Instagram',
  f_bottom='Gemaakt en verkocht door Building Healthy Bodies B.V. · De Lelie 4, 0002, 4322 NP Scharendijke · KvK 42028038 · btw NL856445071B01',
  bc_home='Home', bc_label='Kruimelpad',
 ),
 'de': dict(
  skip='Zum Inhalt springen', locale_names={'en': 'English', 'nl': 'Nederlands', 'de': 'Deutsch'},
  announce='Kostenloser Versand ab 35 € in die Niederlande · ab 49,95 € nach Belgien &amp; Deutschland',
  open_nav='Menü öffnen', main_nav='Hauptnavigation', mobile_nav='Mobile Navigation', lang_label='Sprache',
  home_label='Dusk &amp; Co. Startseite', bag='Warenkorb', bag_label='Warenkorb öffnen',
  nav_shop='Alle Produkte', nav_bundles='Sets', nav_story='Unsere Geschichte', nav_news='Newsletter',
  spray='Magnesiumspray', flakes='Magnesium-Badeflocken', set='The Evening Set',
  spray_alt='Dusk &amp; Co. Magnesiumspray in bernsteinfarbenem Glas',
  flakes_alt='Dusk &amp; Co. Magnesium-Badeflocken in einem wiederverschließbaren Beutel',
  tag_spray='Für den Körper', tag_flakes='Für das Bad', tag_set='Set',
  meta_spray='100 ml · Bernsteinfarbenes Glas', meta_flakes='1 kg · Vollbad oder Fußbad', meta_set='Spray 100 ml + Badeflocken 1 kg',
  p_spray='19,95 €', p_flakes='24,95 €', p_set='39,95 €', vat='inkl. MwSt.', compare='Einzeln 44,90 €',
  add='In den Warenkorb', add_label='{} in den Warenkorb legen', details='Details ansehen', details_label='Details zu {} ansehen',
  set_intro='Das Magnesiumspray für deinen Nachttisch und die Badeflocken für dein Bad, zusammen in einem Set.',
  title_home='dusk &amp; co. | Magnesium für dein Abendritual',
  desc_home='Entdecke Magnesium-Körperspray aus kleinen niederländischen Chargen und Badeflocken mit Magnesiumchlorid aus niederländischem Boden für dein Abendritual.',
  hero_alt='Eine bernsteinfarbene Flasche Dusk &amp; Co. Magnesiumspray neben einer leuchtenden Nachttischlampe',
  hero_eyebrow='Magnesiumpflege aus den Niederlanden', hero_h1='Die Kunst, den Tag <em>ausklingen zu lassen.</em>',
  hero_desc='Ein Magnesiumspray für deinen Nachttisch. Mineralflocken für dein Bad. Zwei kleine Rituale für den Feierabend.',
  hero_cta2='Das Set entdecken',
  facts_label='Produktmerkmale', fact1='Magnesiumchlorid aus niederländischem Boden', fact2='Parfümfrei', fact3='Hergestellt in den Niederlanden',
  coll_eyebrow='Die Kollektion', coll_h2='Bereit für den <em>Abend.</em>',
  bund_eyebrow='Sets', bund_h2='Zwei Rituale, <em>ein Set.</em>',
  set_contents=['1 × Magnesiumspray, 100 ml', '1 × Magnesium-Badeflocken, 1 kg'],
  manifest='Zwei Zutaten. <em>Mehr braucht es nicht.</em>',
  manifest_note='Magnesiumspray: Magnesiumchlorid aus niederländischem Boden und niederländisches Quellwasser. Badeflocken: nur Magnesiumchlorid.',
  tiles_eyebrow='Wähle deinen Abend.', tile_bed='Ein Abend am Bett', tile_bath='Ein Badeabend',
  tile_bed_alt='Eine Hand hält eine bernsteinfarbene Flasche Dusk &amp; Co. Magnesiumspray',
  tile_bath_alt='Magnesiumflocken werden aus einer Keramikschale in ein warmes Bad gestreut',
  story_eyebrow='Unsere Geschichte', story_h2='Von unseren Händen auf deinen <em>Nachttisch.</em>',
  story_p='Unsere zwei Abend-Essentials beginnen mit Magnesiumchlorid aus niederländischem Boden. Wir mischen unser Spray mit niederländischem Quellwasser und füllen jede bernsteinfarbene Flasche in kleinen Chargen von Hand ab.',
  story_link='Unsere Geschichte lesen',
  ig_eyebrow='Instagram', ig_h2='Folge <em>@duskandcoeu</em>', ig_p='Unsere Abendrituale, auf Instagram.',
  ig_label='@duskandcoeu auf Instagram ansehen (öffnet Instagram)', ig_btn='Auf Instagram folgen',
  news_eyebrow='Newsletter', news_h2='Der Newsletter <em>startet bald.</em>', news_p='Bis dahin findest du uns auf Instagram.',
  news_btn='@duskandcoeu folgen',
  rit_alt='Hände streuen Magnesiumflocken auf die Oberfläche eines warmen Bades', rit_watch='Badritual ansehen',
  rit_eyebrow='Das Ritual', rit_h2='Was für ein <br><em>Abend wird es?</em>', rit_group='Wähle ein Abendritual',
  rit_bath='Ein Badeabend', rit_bed='Ein Abend am Bett',
  rit_p='Lass dir ein warmes Bad ein. Streue die Flocken ins Wasser und rühre, bis sie sich aufgelöst haben. Lieber nur ein Fußbad? Eine Schüssel tut es auch wunderbar.',
  rit_link='Entdecke die Badeflocken', film_title='Das Badritual', film_close='Film schließen', film_label='Dusk &amp; Co. Film zum Abendritual',
  title_shop='Alle Produkte | dusk &amp; co.', desc_shop='Magnesiumspray, Magnesium-Badeflocken und The Evening Set von Dusk &amp; Co.',
  shop_eyebrow='Die Kollektion', shop_h1='Alle <em>Produkte.</em>', shop_p='Zwei Abend-Essentials und ein Set. Alle Preise inkl. MwSt.',
  shop_ship='Kostenloser Versand ab 35 € in die Niederlande, ab 49,95 € nach Belgien &amp; Deutschland.', shop_ship_link='Versand &amp; Rückgabe',
  title_bund='Sets | dusk &amp; co.', desc_bund='The Evening Set: Magnesiumspray und Magnesium-Badeflocken zusammen in einem Set.',
  bund_page_p='Ein Set ist ein eigenes Produkt mit eigenem Preis.',
  inside_h2='Was <em>drin ist.</em>', inside_each='Einzeln',
  title_story='Unsere Geschichte | dusk &amp; co.', desc_story='Dusk &amp; Co. von Gia &amp; Virgil: Magnesiumchlorid aus niederländischem Boden, von Hand mit niederländischem Quellwasser hergestellt, hergestellt in den Niederlanden.',
  st_h1='Von unseren Händen auf deinen <em>Nachttisch.</em>',
  st_lead='Wir sind Gia &amp; Virgil. Wir stellen Abendpflege in den Niederlanden her: ein Magnesiumspray für deinen Nachttisch und Mineralflocken für dein Bad.',
  st_ch=[
   ('Die Quelle', 'Unser Magnesiumchlorid stammt aus niederländischem Boden. Wir kaufen es direkt an der Quelle ein.'),
   ('Von Hand gemacht', 'Wir stellen unser Spray von Hand mit niederländischem Quellwasser her und füllen jede bernsteinfarbene Glasflasche selbst ab, in kleinen Chargen. Weil so viel von Hand passiert, kann der Versand manchmal etwas länger dauern.'),
   ('Selbst verpackt', 'Spray und Badeflocken werden beide in den Niederlanden hergestellt. Jede Bestellung packen wir selbst.'),
   ('Unser Ritual', 'Wenn wir den Tag ausklingen lassen, gehört das Spray dazu: ein paar Sprühstöße auf die Fußsohlen, sanft einmassiert. Das ist unser kleines Abendritual.'),
  ],
  st_facts=['Magnesiumchlorid aus niederländischem Boden', 'Niederländisches Quellwasser in unserem Spray', 'Parfümfrei', 'Hergestellt in den Niederlanden'],
  st_facts_label='Auf einen Blick', founders='Gründer, dusk &amp; co.', st_cta='Alle Produkte',
  st_img1_alt='Magnesiumflocken werden aus einer Keramikschale in ein warmes Bad gestreut',
  st_img2_alt='Eine Hand hält eine bernsteinfarbene Flasche Dusk &amp; Co. Magnesiumspray',
  f_tag='Abendpflege aus den Niederlanden.', f_shop='Shop', f_brand='Dusk &amp; Co.', f_help='Hilfe', f_legal='Rechtliches',
  f_ship='Versand &amp; Rückgabe', f_contact='Kontakt', contact_href='legal.html#impressum', f_legalpage='Impressum &amp; Rechtliches',
  f_terms='AGB', f_privacy='Datenschutz', f_nav='Fußzeilennavigation', f_ig='Instagram',
  f_bottom='Hergestellt und verkauft von Building Healthy Bodies B.V. · De Lelie 4, 0002, 4322 NP Scharendijke · KvK 42028038 · USt-IdNr. NL856445071B01',
  bc_home='Startseite', bc_label='Brotkrümelnavigation',
 ),
}

SYMBOLS = '''<svg aria-hidden="true" class="symbols" xmlns="http://www.w3.org/2000/svg"><symbol id="i-moon" viewBox="0 0 24 24"><path d="M18.7 15.3A8.4 8.4 0 0 1 9 4a8.6 8.6 0 1 0 9.7 11.3Z"/><path d="M16.9 2.9v3.4m-1.7-1.7h3.4m2.1 4.5v2.4m-1.2-1.2h2.4"/></symbol><symbol id="i-bag" viewBox="0 0 24 24"><path d="M4.6 7.8h14.8l1 13H3.6l1-13Z"/><path d="M8.4 8.2V6a3.6 3.6 0 0 1 7.2 0v2.2"/></symbol><symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol><symbol id="i-drop" viewBox="0 0 24 24"><path d="M12 2.8C10 5.5 5.3 11 5.3 14.5a6.7 6.7 0 0 0 13.4 0c0-3.5-4.7-9-6.7-11.7Z"/><path d="M8.2 14.4c0 2.1 1.4 3.7 3.4 4.1"/></symbol><symbol id="i-box" viewBox="0 0 24 24"><path d="m12 2 9 5v10l-9 5-9-5V7l9-5ZM3.4 7.3l8.6 4.9 8.6-4.9M12 12.2v9.4M7.5 4.6l8.8 5v3.2"/></symbol><symbol id="i-mineral" viewBox="0 0 24 24"><path d="m7.5 5.8 5-4.2 4.5 4.2-.5 12.9-4 3.5-4.2-3.5-.8-12.9ZM7.5 5.8l4.7 2.7 4.8-2.7m-4.8 2.7.3 13.7M7.6 9l-4.7 3.3 1.9 6.4 4.3 1.1m7.6-8.8 4.7 1.9-1.1 5.7-4.1 2.1"/></symbol><symbol id="i-arrow" viewBox="0 0 24 24"><path d="M4 12h15m-5-5 5 5-5 5"/></symbol></svg>'''

IG_ICON = '<svg class="ig-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6"/></svg>'
ARROW = '<svg class="ui-icon arrow" aria-hidden="true"><use href="#i-arrow"/></svg>'


def lang_switch(lang, page, cls, tag='nav', role=''):
    t = T[lang]
    links = []
    for l in LANGS:
        cur = ' aria-current="page"' if l == lang else ''
        links.append(f'<a href="{lang_href(lang, l, page)}" hreflang="{l}" lang="{l}"{cur}>{l.upper()}<span class="sr-only"> ({t["locale_names"][l]})</span></a>')
    sep = '<span class="sep" aria-hidden="true">·</span>'
    attr = f' role="group"' if tag == 'span' else ''
    return f'<{tag} class="lang-switch {cls}"{attr} aria-label="{t["lang_label"]}">' + sep.join(links) + f'</{tag}>'


def nav_links(lang, page):
    t = T[lang]
    news = '#newsletter' if page == 'index.html' else 'index.html#newsletter'
    items = [('shop.html', t['nav_shop']), ('bundles.html', t['nav_bundles']), ('story.html', t['nav_story']), (news, t['nav_news'])]
    out = []
    for href, label in items:
        cur = ' aria-current="page"' if href == page else ''
        out.append(f'<a href="{href}"{cur}>{label}</a>')
    return ''.join(out)


def header(lang, page):
    t = T[lang]
    brand_href = '#top' if page == 'index.html' else 'index.html'
    return (f'<div class="announcement">{t["announce"]}</div>'
            f'<header class="header"><div class="nav-wrap">'
            f'<button class="menu-button" type="button" aria-controls="mobile-nav" aria-expanded="false" aria-label="{t["open_nav"]}"><span></span><span></span></button>'
            f'<nav class="desktop-nav" aria-label="{t["main_nav"]}">{nav_links(lang, page)}</nav>'
            f'<a class="brand" href="{brand_href}" aria-label="{t["home_label"]}">dusk <span>&amp;</span> co.</a>'
            f'<div class="header-end">{lang_switch(lang, page, "header-lang")}'
            f'<button class="bag-button" data-bag type="button" aria-label="{t["bag_label"]}"><svg class="ui-icon" aria-hidden="true"><use href="#i-bag"/></svg><span class="bag-label">{t["bag"]}</span> <span class="bag-count" data-bag-count>0</span></button></div>'
            f'</div><nav class="mobile-nav" id="mobile-nav" hidden aria-label="{t["mobile_nav"]}">{nav_links(lang, page)}{lang_switch(lang, page, "mobile-lang", tag="span")}</nav></header>')


def footer(lang, page):
    t = T[lang]
    news = '#newsletter' if page == 'index.html' else 'index.html#newsletter'
    brand_href = '#top' if page == 'index.html' else 'index.html'
    col = lambda title, links: (f'<div class="footer-col"><h2>{title}</h2><ul>' + ''.join(f'<li><a href="{h}"{x}>{l}</a></li>' for h, l, x in links) + '</ul></div>')
    ext = ' rel="noopener"'
    return (f'<footer class="site-footer"><div class="footer-main">'
            f'<div class="footer-brand"><a class="brand" href="{brand_href}" aria-label="{t["home_label"]}">dusk <span>&amp;</span> co.</a><p>{t["f_tag"]}</p>'
            f'<a class="footer-ig" href="{IG}" rel="noopener">{IG_ICON}<span>@duskandcoeu</span></a></div>'
            f'<nav class="footer-cols" aria-label="{t["f_nav"]}">'
            + col(t['f_shop'], [('shop.html', t['nav_shop'], ''), ('spray.html', t['spray'], ''), ('flakes.html', t['flakes'], ''), ('evening-set.html', t['set'], ''), ('bundles.html', t['nav_bundles'], '')])
            + col(t['f_brand'], [('story.html', t['nav_story'], ''), (news, t['nav_news'], ''), (IG, t['f_ig'], ext)])
            + col(t['f_help'], [('legal.html#shipping', t['f_ship'], ''), (t['contact_href'], t['f_contact'], ''), ('mailto:vragen@teambhb.nl', 'vragen@teambhb.nl', '')])
            + col(t['f_legal'], [('legal.html', t['f_legalpage'], ''), ('terms.html', t['f_terms'], ''), ('privacy.html', t['f_privacy'], '')])
            + f'</nav></div>'
            f'<div class="footer-bottom"><p>{t["f_bottom"]}</p><div class="footer-locale">{lang_switch(lang, page, "footer-lang")}<span aria-hidden="true">·</span> EUR €</div></div></footer>')


def head(lang, page, title, desc, preload=None, extra=''):
    a = up(lang)
    alts = ''.join(f'<link rel="alternate" hreflang="{l}" href="{lang_href(lang, l, page)}">' for l in LANGS)
    alts += f'<link rel="alternate" hreflang="x-default" href="{lang_href(lang, "en", page)}">'
    pre = f'<link rel="preload" href="{a}{preload}" as="image">' if preload else ''
    return (f'<!doctype html>\n<html lang="{lang}">\n<head>\n<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">\n'
            f'<meta name="theme-color" content="#38212e">\n<title>{title}</title>\n<meta name="description" content="{desc}">\n'
            f'<link rel="preload" href="{a}assets/fonts/anton-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="icon" href="{a}assets/moon.svg" type="image/svg+xml">{pre}\n{alts}\n'
            f'<link rel="stylesheet" href="{a}site.css">\n<link rel="stylesheet" href="{a}shop.css">\n'
            f'<script src="{a}site.js" defer></script>\n<script src="{a}shop.js" defer></script>{extra}\n</head>\n')


def page(lang, name, title, desc, main, preload=None, after_main=''):
    t = T[lang]
    return (head(lang, name, title, desc, preload) + f'<body id="top">\n{SYMBOLS}\n<a class="skip" href="#main">{t["skip"]}</a>\n'
            + header(lang, name) + '\n' + main + after_main + '\n' + footer(lang, name) + '\n</body>\n</html>\n')


def card(lang, pid, heading='h3', lazy=True):
    t = T[lang]; a = up(lang)
    href = {'spray': 'spray.html', 'flakes': 'flakes.html', 'set': 'evening-set.html'}[pid]
    name = t[pid]
    ld = ' loading="lazy"' if lazy else ''
    if pid == 'set':
        media = (f'<img src="{a}assets/spray.webp" alt="{t["spray_alt"]}" width="887" height="887"{ld}>'
                 f'<img src="{a}assets/flakes.webp" alt="{t["flakes_alt"]}" width="887" height="887"{ld}>')
        mcls = 'card-media split'
    else:
        media = f'<img src="{a}assets/{pid}.webp" alt="{t[pid + "_alt"]}" width="887" height="887"{ld}>'
        mcls = 'card-media'
    compare = f'<p class="card-compare">{t["compare"]}</p>' if pid == 'set' else ''
    return (f'<article class="card"><a class="{mcls}" href="{href}" aria-label="{t["details_label"].format(name)}">{media}<span class="card-tag">{t["tag_" + pid]}</span></a>'
            f'<div class="card-body"><div class="card-head"><{heading} class="card-title"><a href="{href}">{name}</a></{heading}>'
            f'<p class="card-price">{t["p_" + pid]} <small>{t["vat"]}</small></p></div>'
            f'<p class="card-meta">{t["meta_" + pid]}</p>{compare}'
            f'<div class="card-actions"><a href="{href}">{t["details"]}</a>'
            f'<button type="button" class="card-add" data-add="{pid}" aria-label="{t["add_label"].format(name)}">{t["add"]} <svg class="ui-icon" aria-hidden="true"><use href="#i-plus"/></svg></button></div></div></article>')


def set_feature(lang, eyebrow_html, heading_tag='h3'):
    t = T[lang]; a = up(lang)
    items = ''.join(f'<li>{x}</li>' for x in t['set_contents'])
    return (f'<article class="feature">'
            f'<a class="feature-media" href="evening-set.html" aria-label="{t["details_label"].format(t["set"])}">'
            f'<img class="fm-a" src="{a}assets/spray.webp" alt="{t["spray_alt"]}" width="887" height="887" loading="lazy">'
            f'<img class="fm-b" src="{a}assets/flakes.webp" alt="{t["flakes_alt"]}" width="887" height="887" loading="lazy"></a>'
            f'<div class="feature-body">{eyebrow_html}<{heading_tag} class="feature-title"><a href="evening-set.html">{t["set"]}</a></{heading_tag}>'
            f'<p class="feature-intro">{t["set_intro"]}</p><ul class="feature-list">{items}</ul>'
            f'<p class="feature-price">{t["p_set"]} <small>{t["vat"]}</small></p><p class="card-compare">{t["compare"]}</p>'
            f'<div class="feature-actions"><button type="button" class="button button-dark" data-add="set" aria-label="{t["add_label"].format(t["set"])}">{t["add"]}</button>'
            f'<a class="text-link" href="evening-set.html">{t["details"]} {ARROW}</a></div></div></article>')


def eyebrow(text):
    return f'<p class="eyebrow">{text}</p>'


def ig_grid(lang):
    t = T[lang]; a = up(lang)
    imgs = ['hero.webp', 'still-bath.webp', 'spray.webp', 'ritual.webp', 'still-spray.webp', 'flakes.webp']
    tiles = ''.join(f'<span class="ig-tile"><img src="{a}assets/{i}" alt="" loading="lazy" width="400" height="400"></span>' for i in imgs)
    return f'<a class="ig-grid" href="{IG}" rel="noopener" aria-label="{t["ig_label"]}">{tiles}</a>'


def build_home(lang):
    t = T[lang]; a = up(lang)
    main = f'''<main id="main">
<section class="hero" aria-labelledby="hero-title"><img class="hero-image" src="{a}assets/hero.webp" width="1774" height="887" alt="{t['hero_alt']}" fetchpriority="high">
<div class="hero-inner"><div class="hero-copy"><p class="eyebrow hero-label">{t['hero_eyebrow']}</p><h1 id="hero-title"><span class="bar">{t['hero_h1']}</span></h1><p class="hero-desc">{t['hero_desc']}</p>
<div class="hero-actions"><a class="button button-light" href="shop.html">{t['nav_shop']}</a><a class="text-link light" href="evening-set.html">{t['hero_cta2']} {ARROW}</a></div></div></div></section>
<ul class="facts" aria-label="{t['facts_label']}"><li>{t['fact1']}</li><li>{t['fact2']}</li><li>{t['fact3']}</li></ul>
<section class="section wrap" id="collection" aria-labelledby="collection-title"><div class="section-head"><div>{eyebrow(t['coll_eyebrow'])}<h2 id="collection-title">{t['coll_h2']}</h2></div><a class="text-link" href="shop.html">{t['nav_shop']} {ARROW}</a></div>
<div class="card-grid three">{card(lang, 'spray')}{card(lang, 'flakes')}{card(lang, 'set')}</div></section>
<section class="section band" id="bundles" aria-labelledby="bundles-title"><div class="wrap"><div class="section-head center">{eyebrow(t['bund_eyebrow'])}<h2 id="bundles-title">{t['bund_h2']}</h2></div>
{set_feature(lang, eyebrow(t['tag_set']))}</div></section>
<section class="manifest" aria-label="Manifest"><p class="manifest-line">{t['manifest']}</p><p class="manifest-note">{t['manifest_note']}</p></section>
<section id="ritual" class="ritual-section" aria-labelledby="ritual-title"><div class="ritual-photo"><img src="{a}assets/ritual.webp" width="1200" height="900" loading="lazy" alt="{t['rit_alt']}"><button class="watch-ritual" type="button" aria-haspopup="dialog"><span class="play-symbol" aria-hidden="true"></span><span>{t['rit_watch']}</span></button></div>
<div class="ritual-content"><div class="ritual-interior"><p class="eyebrow">{t['rit_eyebrow']}</p><h2 id="ritual-title">{t['rit_h2']}</h2>
<div class="ritual-switch" aria-label="{t['rit_group']}" role="group"><button type="button" data-ritual="bath" aria-pressed="true">{t['rit_bath']}</button><button type="button" data-ritual="bedside" aria-pressed="false">{t['rit_bed']}</button></div>
<div id="ritual-panel" aria-live="polite"><p>{t['rit_p']}</p><a href="flakes.html">{t['rit_link']}</a></div></div></div></section>
<section class="section wrap" aria-labelledby="tiles-title"><div class="section-head center"><h2 id="tiles-title" class="eyebrow-h">{t['tiles_eyebrow']}</h2></div>
<div class="tiles"><a class="tile" href="spray.html"><img src="{a}assets/still-spray.webp" alt="{t['tile_bed_alt']}" width="720" height="720" loading="lazy"><span class="tile-label"><span class="tile-title bar">{t['tile_bed']}</span><span class="tile-sub">{t['spray']} {ARROW}</span></span></a>
<a class="tile" href="flakes.html"><img src="{a}assets/still-bath.webp" alt="{t['tile_bath_alt']}" width="720" height="720" loading="lazy"><span class="tile-label"><span class="tile-title bar">{t['tile_bath']}</span><span class="tile-sub">{t['flakes']} {ARROW}</span></span></a></div></section>
<section id="story" class="section wrap story-teaser" aria-labelledby="story-title"><div>{eyebrow(t['story_eyebrow'])}<h2 id="story-title">{t['story_h2']}</h2></div>
<div class="story-copy"><p>{t['story_p']}</p><p class="signature">Gia &amp; Virgil <span>{t['founders']}</span></p><a class="text-link" href="story.html">{t['story_link']} {ARROW}</a></div></section>
<section id="instagram" class="section ig" aria-labelledby="ig-title"><div class="wrap"><div class="section-head"><div>{eyebrow(t['ig_eyebrow'])}<h2 id="ig-title">{t['ig_h2']}</h2></div><p class="section-note">{t['ig_p']}</p></div>
{ig_grid(lang)}</div></section>
<section id="newsletter" class="newsletter" aria-labelledby="news-title"><div class="newsletter-inner">{eyebrow(t['news_eyebrow'])}<h2 id="news-title">{t['news_h2']}</h2><p>{t['news_p']}</p>
<a class="button button-light" href="{IG}" rel="noopener">{IG_ICON}{t['news_btn']}</a></div></section>
</main>
<dialog class="film-dialog" aria-labelledby="film-heading"><div class="film-heading"><h2 id="film-heading">{t['film_title']}</h2><button type="button" aria-label="{t['film_close']}">×</button></div><video preload="none" playsinline controls aria-label="{t['film_label']}"></video></dialog>'''
    return page(lang, 'index.html', t['title_home'], t['desc_home'], main, preload='assets/hero.webp')


def page_head(eb, h1, p):
    return f'<header class="page-head wrap">{eyebrow(eb)}<h1>{h1}</h1><p>{p}</p></header>'


def build_shop(lang):
    t = T[lang]
    main = (f'<main id="main">{page_head(t["shop_eyebrow"], t["shop_h1"], t["shop_p"])}'
            f'<section class="section wrap tight" id="collection" aria-label="{t["nav_shop"]}"><div class="card-grid three">{card(lang, "spray", "h2", False)}{card(lang, "flakes", "h2", False)}{card(lang, "set", "h2", False)}</div>'
            f'<p class="ship-note">{t["shop_ship"]} <a href="legal.html#shipping">{t["shop_ship_link"]}</a></p></section>'
            f'<ul class="facts" aria-label="{t["facts_label"]}"><li>{t["fact1"]}</li><li>{t["fact2"]}</li><li>{t["fact3"]}</li></ul></main>')
    return page(lang, 'shop.html', t['title_shop'], t['desc_shop'], main)


def build_bundles(lang):
    t = T[lang]; a = up(lang)
    small = lambda pid, href: (f'<a class="inside-item" href="{href}"><img src="{a}assets/{pid}.webp" alt="{t[pid + "_alt"]}" width="887" height="887" loading="lazy">'
                               f'<span class="inside-name">{t[pid]}</span><span class="inside-meta">{t["meta_" + pid]} · {t["inside_each"]} {t["p_" + pid]}</span></a>')
    main = (f'<main id="main">{page_head(t["nav_bundles"], t["bund_h2"], t["bund_page_p"])}'
            f'<section class="section wrap tight" id="collection" aria-label="{t["set"]}">{set_feature(lang, eyebrow(t["tag_set"]), "h2")}</section>'
            f'<section class="section band" aria-labelledby="inside-title"><div class="wrap"><div class="section-head center"><h2 id="inside-title">{t["inside_h2"]}</h2></div>'
            f'<div class="inside">{small("spray", "spray.html")}<span class="inside-plus" aria-hidden="true">+</span>{small("flakes", "flakes.html")}</div></div></section></main>')
    return page(lang, 'bundles.html', t['title_bund'], t['desc_bund'], main)


def build_story(lang):
    t = T[lang]; a = up(lang)
    chapters = ''.join(f'<li class="chapter"><span class="chapter-no" aria-hidden="true">0{i}</span><h2>{h}</h2><p>{p}</p></li>' for i, (h, p) in enumerate(t['st_ch'], 1))
    facts = ''.join(f'<li>{f}</li>' for f in t['st_facts'])
    main = (f'<main id="main"><header class="story-hero"><div class="wrap story-hero-inner">{eyebrow(t["story_eyebrow"])}<h1><span class="bar">{t["st_h1"]}</span></h1><p class="lead">{t["st_lead"]}</p></div>'
            f'<img class="story-hero-img" src="{a}assets/hero.webp" width="1774" height="887" alt="{t["hero_alt"]}" fetchpriority="high"></header>'
            f'<section class="section wrap story-body" aria-label="{t["story_eyebrow"]}"><ol class="chapters">{chapters}</ol>'
            f'<div class="story-images"><img src="{a}assets/still-bath.webp" alt="{t["st_img1_alt"]}" width="720" height="720" loading="lazy"><img src="{a}assets/still-spray.webp" alt="{t["st_img2_alt"]}" width="720" height="720" loading="lazy"></div></section>'
            f'<section class="section band" aria-labelledby="facts-title"><div class="wrap story-facts"><h2 id="facts-title" class="eyebrow-h">{t["st_facts_label"]}</h2><ul>{facts}</ul>'
            f'<p class="signature">Gia &amp; Virgil <span>{t["founders"]}</span></p><a class="button button-dark" href="shop.html">{t["st_cta"]}</a></div></section></main>')
    return page(lang, 'story.html', t['title_story'], t['desc_story'], main, preload='assets/hero.webp')


def swap_chrome(path, lang, name, with_header=True):
    html = path.read_text()
    if with_header:
        html, n = re.subn(r'<div class="announcement">.*?</header>', lambda m: header(lang, name), html, count=1, flags=re.S)
        assert n == 1, path
    html, n = re.subn(r'<footer[^>]*>.*?</footer>', lambda m: footer(lang, name), html, count=1, flags=re.S)
    assert n == 1, path
    return html


def fix_breadcrumb(html, lang, name):
    t = T[lang]
    if name == 'evening-set.html':
        repl = f'<a href="bundles.html">{t["nav_bundles"]}</a>'
    else:
        repl = f'<a href="shop.html">{t["nav_shop"]}</a>'
    html, n = re.subn(r'<a href="index\.html#(?:collection|bundles)">[^<]*</a>', repl, html, count=1)
    assert n == 1, name
    return html


def main():
    for lang in LANGS:
        d = DOCS if lang == 'en' else DOCS / lang
        (d / 'index.html').write_text(build_home(lang))
        (d / 'shop.html').write_text(build_shop(lang))
        (d / 'bundles.html').write_text(build_bundles(lang))
        (d / 'story.html').write_text(build_story(lang))
        if '--chrome' in sys.argv:
            for name in ['spray.html', 'flakes.html', 'evening-set.html']:
                p = d / name
                html = swap_chrome(p, lang, name)
                html = fix_breadcrumb(html, lang, name)
                p.write_text(html)
            for name in ['legal.html', 'terms.html', 'privacy.html']:
                p = d / name
                p.write_text(swap_chrome(p, lang, name, with_header=False))

main()

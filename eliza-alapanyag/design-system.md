# Eliza Beauty Salon – design system

A főoldalon kialakított arculat az aloldalak alapja. A közös stíluslap az [eliza-beauty-salon.css](../eliza-beauty-salon.css), a fejléc és a lábléc mintája a [főoldal](../index.html), az oldalszerkezetet a [brief](../.webprojekt/brief.md) rögzíti.

## Arculat

Világos, nyugodt és személyes. A meleg krémfelületeket rózsafa kiemelések, finom ívek és visszafogott árnyékok egészítik ki. A fotók természetes fényűek, meleg bőrtónusokkal. A logó világos háttéren a `logo.svg`, sötét háttéren a `logo-feher.svg`. A böngészőfül ikonja a `favicon.svg`. Mindhárom a [logo mappában](logo/) található.

| Szerep | CSS-változó | Szín |
|---|---|---|
| Oldalháttér | `--color-brand-bg` | `#FDF6F2` |
| Púderfelület | `--color-brand-surface` | `#EFDCD7` |
| Gomb, szöveges link, funkcionális ikon | `--color-brand-primary` | `#8A4658` |
| Hover, garanciasáv | `--color-brand-secondary` | `#6E3644` |
| Képkeret és díszítés | `--color-brand-accent` | `#C9A27E` |
| Címsor, lábléc háttere | `--color-brand-text` | `#2E2626` |
| Törzsszöveg, mezőcímke | `--color-brand-muted` | `#6B5F5C` |
| Elválasztó | `--line` | `#DCC3BC` |
| Fejléc és a főoldali nyitókép hátterének pereme | `--hero-edge` | `#F0D8D2` |
| Cím alatti ív | `--hero-outline` | `#9A536A91` |

Világos felületen a homokarany díszítőszín. A szöveges hivatkozás rózsafa, sötét felületen világos szöveget és jól látható fókuszjelzést használunk.

## Tipográfia

| Elem | Betű és súly | Méret |
|---|---|---|
| H1 | Cormorant Garamond 500 | 40–64 px, rugalmas |
| H2 | Cormorant Garamond 500 | 32–44 px, rugalmas |
| H3 | Cormorant Garamond 600 | 28 px alapméret |
| Törzsszöveg | Jost 400 | 18 px, 680 px szélességig 16 px |
| Szakaszcímke (`.eyebrow`) | Jost 500, nagybetű | 13 px, 0.13em betűköz |
| Gombfelirat | Jost 500, nagybetű | 14 px, 0.06em betűköz |

A címsorok alap sormagassága 1.12, a törzsszövegé 1.65. Oldalanként egy H1 jelöli a fő témát. A nyitószöveg rövid és személyes, Eliza egyes szám első személyben, tegezve szól a vendéghez.

## Elrendezés és térköz

- A `.wrap` legfeljebb 1200 px széles, oldalanként 40 px margóval. A margó 900 px-ig 24 px, 680 px-ig 20 px.
- A `.narrow` a folyó szöveghez és a GYIK-hoz használható, legfeljebb 680 px szélességgel.
- A `.section` alap függőleges belső térköze 112 px, 680 px szélességig 64 px oldalanként. Ha két egymás melletti szakasz térköze összeadódik, arányosan csökkenthető, ahogy a főoldali GYIK és az időpontkérés között.
- Szöveg és portré párosítására a főoldali bemutatkozás a minta. 801 px-től balra igazított szöveg és jobbra kép, keskenyebb nézetben egymásra rendezve.

## Közös komponensek

| Elem | Megjelenés és használat |
|---|---|
| Fejléc | Görgetéskor alacsonyabb, áttetsző sáv. 800 px-ig hamburgermenü, szélesebb nézetben teljes navigáció. Az aktuális menüpontot az `aria-current="page"` jelöli. |
| Gomb | `.btn` rózsafa kapszula fehér felirattal, legalább 52 px magas. A `.btn.secondary` áttetsző, rózsafa kerettel. A fejléc időpontkérő felirata egy sorban marad. |
| Szöveges link | `.text-link`, rózsafa felirat finom alsó vonallal. |
| Fotó | `.photo-frame` egy `figure` elemen. Ívelt felső és alsó perem, vékony homokarany kontúr 4 px távolsággal, lágy mályva árnyék. A helyi fotóknál WebP használható, leíró alternatív szöveggel és megadott képmérettel. |
| Szakaszív | A cím alatti rövid ív és a garancia, vélemények vagy lábléc ívelt pereme adja a vizuális ritmust. A címív igazítása kövesse a címet. |
| Ikon | `.design-icon`, vékony vonalvezetés. Az általános méret 24 px, gombban 19 px. A mellette lévő szöveget ismétlő ikon dekoratív. |
| Űrlap | `.form-grid`, látható mezőcímkék, krémszínű mező, 12 px lekerekítés és jól látható billentyűzetfókusz. Az adatkezelési jelölőnégyzet osztálya `.check`. |
| GYIK | Natív `details` és `summary`, vékony elválasztókkal, plusz és mínusz állapotjelzéssel. |
| Lábléc | Sötét kakaó háttér ívelt felső peremmel, világos logóval, navigációval, kapcsolati adatokkal és adatkezelési hivatkozással. |

## Aloldal indítása

1. Az oldal töltse be a főoldalon használt Google Fonts betűkészleteket és az `eliza-beauty-salon.css` stíluslapot. A `body` kapja meg az `eliza-beauty-salon` osztályt, amely a végleges palettát aktiválja.
2. A fejléc és a lábléc szerkezetét a főoldalról vedd át. Az aktuális oldal jelölését és a relatív hivatkozásokat igazítsd az aloldalhoz. A hamburger nyitása és a görgetéskor összecsukódó fejléc a főoldali JavaScriptből emelhető át.
3. A nyitó szakaszt és a tartalmi elrendezést az aloldal célja határozza meg. A főoldali, helyhez kötött kompozíciók helyett a fenti komponenseket és térközöket használd alapként.

import type { Messages } from "./en";

export const sl: Messages = {
  "nav.dashboard": "Pregled",
  "nav.offers": "Ponudbe",
  "nav.promotions": "Promocije",
  "nav.coupons": "Kuponi",
  "nav.connect": "Poveži",
  "nav.billing": "Obračun",
  "nav.support": "Podpora",

  "footer.helpTrust": "Pomoč in zaupanje",
  "footer.support": "Podpora",
  "footer.privacy": "Pravilnik o zasebnosti",

  "common.loading": "Nalaganje",
  "common.save": "Shrani",
  "common.saving": "Shranjevanje…",
  "common.cancel": "Prekliči",
  "common.delete": "Izbriši",
  "common.create": "Ustvari",
  "common.edit": "Uredi",
  "common.dismiss": "Zapri",
  "common.pro": "Pro",
  "common.free": "Brezplačno",
  "common.tryToFix": "Poskusi popraviti",
  "common.fixing": "Popravljanje…",
  "common.manage": "Upravljaj",
  "common.view": "Poglej",
  "common.upgradeToPro": "Nadgradi na Pro",
  "common.deleteAll": "Izbriši vse",
  "common.currentPlan": "Trenutni paket",
  "common.yes": "Da",
  "common.no": "Ne",
  "common.actions": "Dejanja",

  "status.active": "Aktivna",
  "status.draft": "Osnutek",
  "status.paused": "Zaustavljena",
  "status.activeHelpOffer":
    "Ponudba bo aktivna in na voljo strankam.",
  "status.draftHelpOffer":
    "Ponudba je shranjena, popusti pa še niso sinhronizirani.",
  "status.pausedHelpOffer":
    "Ponudba je zaustavljena in popusti bodo odstranjeni.",
  "status.activeHelpPromo":
    "Ponudba je vidna kupcem in se sinhronizira s funkcijo popustov v Shopifyju.",
  "status.draftHelpPromo":
    "Shranjeno v BundleStacku, a kupcem še ni ponujeno.",
  "status.pausedHelpPromo":
    "Skrito pred kupci, dokler je znova ne aktivirate.",
  "status.activeHelpCoupon":
    "Koda je aktivna v Shopifyju in stranke jo lahko unovčijo ob plačilu.",
  "status.draftHelpCoupon":
    "Shranjeno v BundleStacku, a še ni sinhronizirano s Shopifyjem.",
  "status.pausedHelpCoupon":
    "Odstrani kodo za popust v Shopifyju, dokler je znova ne aktivirate.",

  "dashboard.title": "Pregled",
  "dashboard.offerLive": "Vaša ponudba je aktivna",
  "dashboard.customizeOffer": "Prilagodi ponudbo",
  "dashboard.createOffer": "Ustvari ponudbo",
  "dashboard.showOnProductPages": "Prikaži na straneh izdelkov",
  "dashboard.reportingPeriod": "Obdobje poročila: {range}",
  "dashboard.promotionsAndCoupons": "Promocije in kuponi",
  "dashboard.promotionsPaid":
    "Kupi enega, drugi brezplačno, darila, mešaj in kombiniraj, sestavljalniki paketov, pogosto kupljeno skupaj in kode za popust ob plačilu.",
  "dashboard.promotionsFree":
    "Vključeno je kupi enega, drugi brezplačno, darila, mešaj in kombiniraj, pogosto kupljeno skupaj in kode za popust ob plačilu. Kupci izberejo vsak del kombinacije na strani izdelka. Sestavljalniki paketov se odklenejo v paketu Pro.",
  "dashboard.refreshStats": "Osveži statistiko unovčitev",
  "dashboard.planLine": "Trenutni paket: ",
  "dashboard.perMonth": " · ${price}/mes.",
  "dashboard.freeTier": " · Brezplačni paket",
  "dashboard.viewBilling": "Poglej podatke o obračunu",
  "dashboard.systemChecks": "Sistemska preverjanja",

  "metrics.activeOffers": "Aktivne ponudbe",
  "metrics.totalConfigured": "Skupaj nastavljeno: {count}",
  "metrics.discountRedemptions": "Unovčitve popustov",
  "metrics.redemptionsSynced": "Sinhronizirano iz samodejnih popustov v Shopifyju",
  "metrics.redemptionsEmpty": "Posodobi se, ko kupci uporabijo vaše količinske ravni",
  "metrics.storeHealth": "Stanje trgovine",
  "metrics.healthGood": "Dobro",
  "metrics.healthAttention": "Zahteva pozornost",
  "metrics.healthCritical": "Potrebno je ukrepanje",
  "metrics.allOperational": "Vsi sistemi delujejo",
  "metrics.reviewChecks": "Preglejte sistemska preverjanja spodaj",

  "setup.heading": "Prilagodite po svoje",
  "setup.subtitle":
    "Privzeta ponudba že deluje ob plačilu. Najprej spremenite izdelke in odstotke, nato po želji prikažite pripomoček na straneh izdelkov.",
  "setup.changeProductsTitle": "Spremenite izdelke in popuste",
  "setup.changeProductsBody":
    "Plačilo že uporablja Kupite 2 in prihranite 10 % ter Kupite 3 in prihranite 15 % pri vsakem izdelku. Izberite določene izdelke, spremenite odstotke ali preklopite na kupi enega, drugi brezplačno.",
  "setup.showWidgetTitle": "Prikažite to na straneh izdelkov",
  "setup.showWidgetBody":
    "Plačilo že deluje. En Shrani v urejevalniku teme postavi pripomoček nad Dodaj v košarico. Naslov in barve so v nastavitvah bloka.",
  "setup.confirmTitle": "Potrdite na živem izdelku",
  "setup.confirmBodyNamed":
    "Ko shranite temo, odprite {title}. Isti pripomoček bi se moral pojaviti nad Dodaj v košarico.",
  "setup.confirmBody":
    "Ko shranite temo, odprite kateri koli izdelek. Isti pripomoček bi se moral pojaviti nad Dodaj v košarico.",
  "setup.previewLive": "Predogled na živem izdelku",
  "setup.createTitle": "Ustvarite ponudbo",
  "setup.createBody":
    "Nastavite količinske ravni Kupite 2 / Kupite 3 ali ponudbo kupi enega, drugi brezplačno, nato nastavite stanje ponudbe na Aktivna.",
  "setup.showOffersTitle": "Prikažite ponudbe na straneh izdelkov",
  "setup.showOffersBody":
    "Plačilo deluje, ko je ponudba aktivna. En Shrani v urejevalniku teme postavi pripomoček na strani izdelkov.",

  "theme.liveOnProductPages": "Vidno na straneh izdelkov",
  "theme.liveAtCheckout": "Količinski popusti delujejo ob plačilu",
  "theme.embedOn":
    "{name} je aktiven v objavljeni temi. Popusti ob plačilu in pripomoček na strani izdelka so vklopljeni. Izdelke, odstotke ali barve pripomočka lahko kadar koli spremenite.",
  "theme.embedOff":
    "Kupite 2 in prihranite 10 % ter Kupite 3 in prihranite 15 % že veljata ob plačilu pri vsakem izdelku. Kupci ne vnašajo kode. Izdelke ali odstotke lahko kadar koli spremenite.",
  "theme.optionalWidget":
    "Po želji: prikažite isto ponudbo na straneh izdelkov. Vklopite {name} v urejevalniku teme, nastavite naslov in barve, nato kliknite Shrani.",
  "theme.previewNamedOn": "Predogled ponudbe {title} na strani izdelka.",
  "theme.previewLiveWidget": "Predogled živega pripomočka na strani izdelka.",
  "theme.previewNamedCheckout":
    "Predogled ponudbe {title} — to je že popust, ki ga bo plačilo uporabilo.",
  "theme.previewInsideApp":
    "Predogled v aplikaciji. Plačilo že uporablja te ravni.",
  "theme.previewAria": "Primeri količinskih ponudb",
  "theme.openLiveProduct": "Odpri živi izdelek",
  "theme.blockFallback": "Ponudbe BundleStacka",

  "health.activeOffers": "Aktivne ponudbe",
  "health.activeOffersOk": "Nastavljenih aktivnih ponudb: {count}.",
  "health.activeOffersNone":
    "Ni aktivnih ponudb. Ustvarite eno in nastavite stanje na Aktivna.",
  "health.createOffer": "Ustvari ponudbo",
  "health.shopifyDiscounts": "Popusti v Shopifyju",
  "health.discountsOk": "Vse aktivne ponudbe imajo povezana pravila popustov.",
  "health.discountsMissing":
    "Aktivne ponudbe brez sinhroniziranih popustov: {count}.",
  "health.syncDiscounts": "Sinhroniziraj popuste",
  "health.verification": "Preverjanje popustov",
  "health.verificationOk": "Vsa pravila popustov so preverjena v Shopifyju.",
  "health.verificationMissing": "Manjkajoči popusti v Shopifyju: {count}.",
  "health.recreate": "Znova ustvari popuste",
  "health.storefrontApi": "Storefront API",
  "health.storefrontOk": "Posrednik aplikacije je nastavljen na /apps/bundlestack/offers",
  "health.ok": "v redu",
  "health.warning": "opozorilo",
  "health.error": "napaka",

  "offers.title": "Ponudbe",
  "offers.create": "Ustvari ponudbo",
  "offers.intro":
    "Količinske ponudbe in kupi enega, drugi brezplačno spodbujajo kupce k večjim nakupom — samodejno se sinhronizirajo kot popusti v Shopifyju ob plačilu.",
  "offers.emptyHeading": "Še ni ponudb",
  "offers.emptyBody":
    'Ustvarite količinsko ponudbo — npr. „Kupite 2, prihranite 10 %“ — ali ponudbo kupi enega, drugi brezplačno, nato jo dodelite izdelkom ali zbirkam.',
  "offers.count": "{count} ponudba",
  "offers.count_other": "{count} ponudb",
  "offers.deleteAllTitle": "Izbrisati vse ponudbe?",
  "offers.deleteAllA11y": "Potrdite izbris vseh ponudb",
  "offers.deleteAllBody":
    "To bo trajno izbrisalo {count} ponudb in odstranilo vse sinhronizirane popuste v Shopifyju. Tega dejanja ni mogoče razveljaviti.",
  "offers.edit": "Uredi ponudbo",
  "offers.editTitle": "Uredi ponudbo",
  "offers.createTitle": "Ustvari ponudbo",
  "offers.back": "← Nazaj na ponudbe",
  "offers.details": "Podrobnosti ponudbe",
  "offers.name": "Ime ponudbe",
  "offers.namePlaceholder": "Ponudba količinskega popusta",
  "offers.type": "Vrsta ponudbe",
  "offers.typeQuantity": "Količinski popust",
  "offers.typeBogo": "Kupi enega, drugi brezplačno",
  "offers.products": "Izdelki",
  "offers.productsHelp":
    "Uporabite to ponudbo za celoten katalog, določene izdelke ali zbirke. Ponudbe zbirk vključujejo tudi izdelke, dodane pozneje.",
  "offers.allProducts": "Vsi izdelki",
  "offers.allProductsBogo":
    "Kupci prejmejo brezplačni artikel pri vsakem izdelku, ko kupijo zahtevano količino.",
  "offers.allProductsQty":
    "Kupci vidijo ravni Kupite 2 / Kupite 3 na vsaki strani izdelka.",
  "offers.specificProducts": "Določeni izdelki",
  "offers.collections": "Zbirke",
  "offers.collectionsHelp":
    "Kupci vidijo to ponudbo na vsakem izdelku v izbranih zbirkah. Lahko kombinirajo različne izdelke iz teh zbirk, da dosežejo Kupite 2 ali več. Novi izdelki, dodani pozneje, se vključijo samodejno.",
  "offers.browse": "Prebrskaj izdelke",
  "offers.browseCollections": "Prebrskaj zbirke",
  "offers.bogoSection": "Kupi enega, drugi brezplačno",
  "offers.tiersSection": "Količinske ravni",
  "offers.bogoHelp":
    "Najcenejše ujemajoče se enote so brezplačne, ko kupec kupi zahtevano količino istega izdelka.",
  "offers.tiersHelp": "Nastavite količinske ravni in popust, ki naj se uporabi.",
  "offers.buy": "Kupi",
  "offers.getFree": "Prejmi brezplačno",
  "offers.minQty": "Najmanjša količina",
  "offers.discount": "Popust",
  "offers.removeTier": "Odstrani raven {n}",
  "offers.remove": "Odstrani",
  "offers.addTier": "Dodaj raven",
  "offers.summary": "Povzetek",
  "offers.deal": "Ponudba",
  "offers.redemptions": "Unovčitve",
  "offers.discountsSynced": "Popusti sinhronizirani",
  "offers.status": "Stanje",
  "offers.danger": "Nevarno območje",
  "offers.dangerBody":
    "Trajno izbrišite to ponudbo in odstranite njene popuste v Shopifyju.",
  "offers.productCount": "{count} izdelek",
  "offers.productCount_other": "{count} izdelkov",
  "offers.collectionCount": "{count} zbirka",
  "offers.collectionCount_other": "{count} zbirk",
  "offers.tierCount": "{count} raven",
  "offers.tierCount_other": "{count} ravni",
  "offers.tiersRedemptions":
    "{tiers} ravni · {uses} unovčitev",
  "offers.syncedToShopify": " · sinhronizirano s Shopifyjem",
  "offers.buyPlusOff": "Kupite {qty}+ → {off}",
  "offers.buyQty": "Kupite {qty}+",
  "offers.pctOff": "{value} % popusta",
  "offers.amtOff": "${value} popusta",
  "offers.redemptionsCount": "{count} unovčitev",
  "offers.synced": "Sinhronizirano s Shopifyjem",
  "offers.notSynced": "Še ni sinhronizirano",
  "offers.deleteConfirm":
    'Izbrisati „{title}“? Sinhronizirani popusti v Shopifyju bodo odstranjeni.',
  "offers.mixed": "Mešano",
  "offers.percentage": "Odstotek",
  "offers.fixedAmount": "Fiksni znesek",
  "offers.bogo": "Kupi enega, drugi brezplačno",
  "offers.quantityBreak": "Količinska raven",
  "offers.upToPct": "Do {value} % popusta",
  "offers.upToAmt": "Do ${value} popusta",

  "widget.look": "Videz pripomočka",
  "widget.lookHelp":
    "Naslov in barve pripomočka na strani izdelka. Uskladi s temo uporabi gumbe in besedilo vaše trgovine. Popusti ob plačilu ostanejo enaki.",
  "widget.presets": "Pripravljeni videzi",
  "widget.heading": "Naslov",
  "widget.matchTheme": "Uskladi s temo",
  "widget.emerald": "Smaragdna",
  "widget.navy": "Temno modra",
  "widget.liveTheme":
    "Žive strani izdelkov uporabljajo barve gumba Dodaj v košarico in besedila iz vaše teme. Predogled spodaj je primer.",
  "widget.themeNote": "Barve sledijo živi temi.",
  "widget.preview": "Predogled",
  "widget.accent": "Poudarek",
  "widget.background": "Ozadje",
  "widget.text": "Besedilo",
  "widget.selectedRow": "Izbrana vrstica",
  "widget.colorAria": "Barva: {label}",
  "widget.layout": "Postavitev ravni",
  "widget.layoutHelp":
    "Prikažite količinske ravni kot navpični seznam, vodoravno vrstico z ovijanjem ali mrežo enako širokih ravni.",
  "widget.layoutStack": "Navpični seznam",
  "widget.layoutRow": "Vodoravna vrstica",
  "widget.layoutWrap": "Vodoravno ovijanje",
  "widget.previewQty": "Količina",
  "widget.previewAtc": "Dodaj v košarico",
  "widget.placement": "Položaj",
  "widget.placementHelp":
    "Kje pripomoček stoji na strani izdelka. Pod ceno ostane nad izbiro količine in gumbom Dodaj v košarico.",
  "widget.placementTheme": "Položaj iz urejevalnika teme",
  "widget.placementAfterPrice": "Pod ceno, nad Dodaj v košarico",
  "widget.placementBeforeAtc": "Tik nad Dodaj v košarico",
  "billing.switchFree": "Preklopi na Brezplačno",
  "billing.changeInShopify": "Spremeni na {plan} v Shopifyju",
  "billing.upgradeTo": "Nadgradi na {plan}",
  "billing.downgradeTo": "Znižaj na {plan}",
  "billing.perMonth": "/ mesec",
  "billing.cancelPaid": "Prekliči plačljivo naročnino",
  "billing.approvePending":
    "Odobrite paket {plan} ({price}/mes.) v Shopifyju, da se aktivira obračun. Trenutni paket ostane {current}, dokler odobritev ni končana.",
  "billing.approveInShopify": "Odobri {plan} v Shopifyju",
  "billing.testMode":
    "Za to trgovino je vklopljen testni način obračuna — bremenitve se prikažejo kot testne naročnine, dokler aplikacije ne namestite v živi trgovini.",
  "billing.removeTheme": "Odstranite blok teme:",

  "storefront.heading": "Kupite več, prihranite več",
  "storefront.buy": "Kupite {qty}",
  "storefront.buyGetFree": "Kupite {buy}, prejmite {get} brezplačno",
  "storefront.buySave": "Kupite {qty}, prihranite {saving}",
  "storefront.free": "Brezplačno",
  "storefront.savePercent": "Prihranite {value} %",
  "storefront.saveAmount": "Prihranite {value}",
  "storefront.each": "kos",
  "storefront.unitEach": "{price} kos",

  "picker.search": "Išči izdelke",
  "picker.searchCollections": "Išči zbirke",
  "picker.empty":
    "Ni izbranih izdelkov. Kliknite prebrskaj, da izberete izdelke za to ponudbo.",
  "picker.emptyCollections":
    "Ni izbranih zbirk. Kliknite prebrskaj, da izberete zbirke za to ponudbo.",
  "picker.included": "Vključeno v ponudbo",
  "picker.remove": "Odstrani {title}",

  "table.recent": "Nedavne ponudbe",
  "table.empty": "Še ni ponudb. ",
  "table.createFirst": "Ustvarite prvo ponudbo",
  "table.offerName": "Ime ponudbe",
  "table.status": "Stanje",
  "table.products": "Izdelki",
  "table.discountType": "Vrsta popusta",
  "table.created": "Ustvarjeno",
  "table.redemptions": "Unovčitve",
  "table.edit": "Uredi",
  "table.viewAll": "Poglej vse ponudbe",

  "top.title": "Najuspešnejše ponudbe",
  "top.empty": "Ustvarite ponudbo, da tukaj vidite rezultate.",
  "top.uses": "{count} uporab",

  "chart.title": "Unovčitve popustov skozi čas",
  "chart.empty":
    "Število unovčitev se tukaj pojavi, ko kupci uporabijo vaše količinske ravni.",
  "chart.aria": "Unovčitve popustov v zadnjih 30 dneh",

  "promotions.title": "Promocije",
  "promotions.introPaid":
    "Povečajte vrednost naročila onkraj količinskih ravni. Vsaka vrsta se samodejno sinhronizira s plačilom — kupci vidijo ponudbo na strani izdelka, ko shranite vgradnjo teme.",
  "promotions.introFree":
    "Vključeno je kupi enega, drugi brezplačno, darila, mešaj in kombiniraj ter pogosto kupljeno skupaj. Kupci izberejo vsak del kombinacije na strani izdelka. Sestavljalniki paketov se odklenejo v paketu Pro.",
  "promotions.count": "{count} promocija",
  "promotions.count_other": "{count} promocij",
  "promotions.live": "{count} aktivnih",
  "promotions.bogo": "Kupi enega, drugi brezplačno",
  "promotions.bogoShort": "Brezplačno",
  "promotions.bogoDesc":
    "Kupite X, prejmite Y brezplačno ali s popustom — klasična količinska dodatna prodaja.",
  "promotions.bogoExample": "Kupite 1, prejmite 1 brezplačno",
  "promotions.gifts": "Brezplačna darila",
  "promotions.giftsShort": "Darila",
  "promotions.giftsDesc":
    "Nagradite košarice, ki dosežejo prag zneska ali količine, z brezplačnim izdelkom.",
  "promotions.giftsExample": "Darilo nad $50",
  "promotions.mix": "Mešaj in kombiniraj",
  "promotions.mixShort": "Mešaj",
  "promotions.mixDesc":
    "Ko kupci izberejo Kupite 2 ali več, izberejo vsak del iz izbranih izdelkov ali zbirk. Popust se uporabi ob plačilu.",
  "promotions.mixExample": "Kateri koli 3, 15 % popusta",
  "promotions.builder": "Sestavljalnik paketov",
  "promotions.builderShort": "Sestavljalnik",
  "promotions.builderDesc":
    "Večstopenjski kompleti z vodnikom (izberite osnovo, dodatke, ekstra) s ceno paketa.",
  "promotions.builderExample": "Izberite komplet, prihranite 10 %",
  "promotions.fbt": "Pogosto kupljeno skupaj",
  "promotions.fbtShort": "Skupaj",
  "promotions.fbtDesc":
    "Dodatne prodaje na strani izdelka, ki znižajo ceno dopolnilnih artiklov, kupljenih skupaj.",
  "promotions.fbtExample": "Dodatek z 10 % popustom",
  "promotions.locked":
    "Ta vrsta promocije je vključena v paket {plan}. Vaš trenutni paket je {current}.",
  "promotions.deleteConfirm":
    'Izbrisati „{title}“? Tega dejanja ni mogoče razveljaviti.',
  "promotions.synced": " · sinhronizirano ob plačilu",
  "promotions.pending": " · sinhronizacija plačila čaka",
  "promotions.newTitle": "Nova {label}",
  "promotions.details": "Podrobnosti ponudbe",
  "promotions.name": "Ime",
  "promotions.getProducts": "Izdelki za prejem",
  "promotions.giftProducts": "Darilni izdelki",
  "promotions.recommended": "Priporočeni izdelki",
  "promotions.rules": "Pravila",
  "promotions.buyQty": "Količina za nakup",
  "promotions.getQty": "Količina za prejem",
  "promotions.getDiscount": "Popust za prejem",
  "promotions.free": "Brezplačno",
  "promotions.pctOff": "Odstotni popust",
  "promotions.fixedOff": "Popust s fiksnim zneskom",
  "promotions.discountValue": "Vrednost popusta",
  "promotions.sameProduct": "Isti izdelek",
  "promotions.sameYes": "Da (isti izdelek)",
  "promotions.sameNo": "Ne (drugi izdelki za prejem)",
  "promotions.minSubtotal": "Najmanjši vmesni seštevek (USD)",
  "promotions.minQty": "Najmanjša količina",
  "promotions.giftQty": "Količina darila",
  "promotions.autoAdd": "Samodejno dodaj darilo",
  "promotions.autoNo": "Ne — stranka izbere",
  "promotions.autoYes": "Da — dodaj samodejno",
  "promotions.minItems": "Najmanjše število artiklov",
  "promotions.discountType": "Vrsta popusta",
  "promotions.percentage": "Odstotek",
  "promotions.fixedAmount": "Fiksni znesek",
  "promotions.steps": "Koraki",
  "promotions.bundleDiscountType": "Vrsta popusta paketa",
  "promotions.headline": "Naslov",
  "promotions.requireAll": "Zahtevaj vse priporočene",
  "promotions.summaryBuyGet": "Kupite {buy}, prejmite {get} {deal}",
  "promotions.summaryGiftOver": "Darilo nad ${amount}",
  "promotions.summaryGiftAt": "Darilo pri {count}+ artiklih",
  "promotions.summaryGift": "Darilna ponudba",
  "promotions.summaryMix": "Katerih koli {count}+ · {off}",
  "promotions.summaryBuilder": "{count} korakov · {off}",
  "promotions.summaryFbt": "{count} dodatkov · {off}",
  "promotions.back": "← Nazaj",
  "promotions.createTitle": "Ustvari {label}",
  "promotions.editTitle": "Uredi {label}",
  "promotions.dealFree": "brezplačno",
  "promotions.dealPct": "{value} % popusta",
  "promotions.dealAmt": "${value} popusta",
  "promotions.backTo": "← Nazaj na {label}",
  "promotions.allPromotions": "← Vse promocije",
  "promotions.syncHelp":
    "Aktivne ponudbe {label} se sinhronizirajo s Shopifyjem prek funkcije popustov BundleStacka. {description}",
  "promotions.anchorProducts": "Glavni izdelki",
  "promotions.productsHelp": "Izdelki, vključeni v to promocijo.",
  "promotions.mixTargeting": "Artikli za kombiniranje",
  "promotions.mixTargetingHelp":
    "Kupci izberejo vsak del iz določenih izdelkov, katere koli zbirke ali zbirk, ki jih izberete.",
  "promotions.anyCollection": "Katera koli zbirka",
  "promotions.anyCollectionHelp":
    "Kupec izbere zbirko, ki ji ta izdelek pripada, nato izdelke iz te zbirke.",
  "promotions.productsHelpGift":
    "Neobvezni kvalificirajoči izdelki. Pustite prazno, da velja v celotni trgovini, ko so doseženi pragovi.",
  "promotions.productsHelpFbt":
    "Izdelki, kjer naj se prikaže dodatna prodaja pogosto kupljeno skupaj.",
  "promotions.getProductsHelp":
    "Izdelki, ki jih kupec prejme s popustom, ko je izpolnjen pogoj nakupa.",
  "promotions.giftProductsHelp":
    "Izdelki, ki se podelijo, ko košarica doseže prag.",
  "promotions.recommendedHelp":
    "Dopolnilni artikli s popustom ob nakupu z glavnim izdelkom.",
  "promotions.browseGet": "Prebrskaj izdelke za prejem",
  "promotions.browseGift": "Prebrskaj darilne izdelke",
  "promotions.browseRecommended": "Prebrskaj priporočene izdelke",
  "promotions.dangerBody": "Trajno izbrišite to ponudbo {label}.",
  "promotions.deleteOffer": "Izbriši ponudbo",
  "promotions.emptyTitle": "Še ni {label}",
  "promotions.deleteAllTitle": "Izbrisati vse ponudbe {label}?",
  "promotions.deleteAllA11y": "Potrdite izbris vseh ponudb {label}",
  "promotions.deleteAllBody":
    "To bo trajno izbrisalo {count} ponudb.",
  "promotions.defaultSteps":
    'Privzeti koraki: „Izberite osnovo“ in „Dodajte ekstra“. Izbira izdelkov po korakih pride pozneje.',
  "promotions.newName": "Nova {label}",

  "coupons.title": "Kuponi",
  "coupons.locked":
    "Kuponi so vključeni v paket {plan}. Vaš trenutni paket je {current}.",
  "coupons.create": "Ustvari kupon",
  "coupons.intro":
    "Kode ob plačilu za odstotni ali fiksni popust. Kupci vnesejo kodo ob plačilu — to so kode za popust v Shopifyju, ne stanja darilnih kartic.",
  "coupons.emptyTitle": "Ustvarite prvo kodo",
  "coupons.emptyBody":
    "Izberite nekaj, kar si bodo kupci zapomnili, na primer SAVE10 za 10 % popusta, ali fiksni znesek kot kredit ob plačilu.",
  "coupons.noCodes": "Še ni kod",
  "coupons.deleteAllTitle": "Izbrisati vse kupone?",
  "coupons.deleteAllA11y": "Potrdite izbris vseh kuponov",
  "coupons.deleteAllBody":
    "To bo trajno izbrisalo {count} kuponov in odstranilo sinhronizirane kode za popust v Shopifyju.",
  "coupons.deleteConfirm":
    'Izbrisati „{title}“ ({code})? Sinhronizirana koda za popust v Shopifyju bo odstranjena.',
  "coupons.synced": "Sinhronizirano s Shopifyjem",
  "coupons.notSynced": "Še ni sinhronizirano",
  "coupons.details": "Podrobnosti kupona",
  "coupons.name": "Ime",
  "coupons.code": "Koda",
  "coupons.discount": "Popust",
  "coupons.type": "Vrsta",
  "coupons.pctOff": "Odstotni popust",
  "coupons.fixedOff": "Popust s fiksnim zneskom",
  "coupons.limits": "Omejitve in urnik",
  "coupons.usageLimit": "Skupna omejitev uporabe",
  "coupons.oncePer": "Enkrat na stranko",
  "coupons.starts": "Začne se",
  "coupons.ends": "Konča se",
  "coupons.summary": "Povzetek",
  "coupons.usage": "Uporaba",
  "coupons.status": "Stanje",
  "coupons.danger": "Nevarno območje",
  "coupons.back": "← Nazaj na kupone",
  "coupons.createTitle": "Ustvari kupon",
  "coupons.editTitle": "Uredi kupon",
  "coupons.discountHelp":
    "Odstotni kuponi znižajo košarico za odstotek. Kuponi s fiksnim zneskom delujejo kot kredit ob plačilu (sinhronizirani kot koda za popust v Shopifyju — ne kot stanje darilne kartice Shopifyja).",
  "coupons.percent": "Odstotek",
  "coupons.amountUsd": "Znesek (USD)",
  "coupons.unlimited": "Neomejeno",
  "coupons.usageTotal": "Skupaj {count}",
  "coupons.oncePerSuffix": " · enkrat na stranko",
  "coupons.dangerBody":
    "Trajno izbrišite ta kupon in odstranite njegovo kodo za popust v Shopifyju.",
  "coupons.namePlaceholder": "Poletna razprodaja",
  "coupons.defaultTitle": "Popust dobrodošlice",
  "coupons.lockedBanner":
    "Kuponi so vključeni v paket {plan}. Vaš trenutni paket je {current}.",

  "billing.title": "Obračun in odstranitev",
  "billing.hosted":
    "Spremembe paketa uporabljajo gostovano stran paketov Shopifyja. Odprite Podporo spodaj, da odobrite bremenitev $2/mesec v skrbništvu Shopifyja.",
  "billing.intro":
    "Aplikacija je brezplačna. Dodajte podporo strankam za $2/mesec, obračunano prek Shopifyja v 30-dnevnem ciklu. Prekličete lahko kadar koli.",
  "billing.current": "Trenutni paket",
  "billing.plan": "Paket",
  "billing.monthly": "Mesečna cena",
  "billing.redemptions": "Unovčitve popustov",
  "billing.subscription": "Naročnina v Shopifyju",
  "billing.active": "Aktivno: {name}",
  "billing.plans": "Cenovni paketi",
  "billing.plansIntro":
    "Brezplačni paket vključuje količinske popuste, kupi enega drugi brezplačno, darila, mešaj in kombiniraj, dodatne prodaje na strani izdelka in kupone. Paket Pro odklene sestavljalnike paketov in pomoč po e-pošti — odobrite bremenitev $2/mesec v Shopifyju. Na Brezplačno se lahko kadar koli vrnete brez ponovne namestitve.",
  "billing.how": "Kako deluje obračun",
  "billing.howFree":
    "Brezplačni paket vključuje neomejene količinske ponudbe, kupi enega drugi brezplačno in darila, mešaj in kombiniraj, dodatne prodaje na strani izdelka, kupone, pripomoček teme in oznake na fotografijah ter samodejne popuste v Shopifyju",
  "billing.howPro":
    "Pro stane $2/mesec in doda sestavljalnike paketov ter podporo strankam po e-pošti — odobrite bremenitev v Shopifyju (ne obračuna se samodejno)",
  "billing.howReturn": "Na Brezplačno se lahko kadar koli vrnete s te strani",
  "billing.howRedemptions":
    "Unovčitve popustov se štejejo iz sinhroniziranih samodejnih popustov v Shopifyju",
  "billing.howUninstall": "Odstranitev takoj ustavi nove bremenitve",
  "billing.uninstall": "Jamstvo čiste odstranitve",
  "billing.uninstallBody":
    "Ko odstranite BundleStack, samodejno odstranimo vsa pravila popustov, ki jih je ustvarila aplikacija. Nastavitve ponudb se za kratek čas ohranijo za morebitno ponovno namestitev, nato se izbrišejo, ko Shopify pošlje zahtevo za izbris podatkov trgovine (v 48 urah).",
  "billing.deleted": "✓ Vsi samodejni popusti BundleStacka so izbrisani",
  "billing.erased":
    "✓ Podatki o ponudbah se izbrišejo z webhookom shop/redact Shopifyja",
  "billing.openTheme": "Odpri urejevalnik teme",
  "billing.choose": "Izberi {plan}",
  "billing.downgrade": "Vrni se na Brezplačno",
  "billing.currentBadge": "Trenutni paket",
  "billing.freeCap":
    "Količinski popusti, kupi enega drugi brezplačno, darila, mešaj in kombiniraj, dodatne prodaje na strani izdelka in kuponi",
  "billing.proCap":
    "Sestavljalniki paketov in podpora po e-pošti",
  "billing.freeF0": "Neomejene količinske ponudbe, kupi enega drugi brezplačno in darila",
  "billing.freeF1": "Mešaj in kombiniraj z izbiro delov na strani izdelka",
  "billing.freeF2": "Kode za popust ob plačilu (kuponi)",
  "billing.freeF3": "Pripomoček teme na strani izdelka in oznake na fotografijah",
  "billing.freeF4": "Samodejna sinhronizacija popustov v Shopifyju",
  "billing.freeF5": "Nadzor stanja trgovine",
  "billing.proF0": "Vse iz Brezplačnega",
  "billing.proF1":
    "Sestavljalniki paketov",
  "billing.proF2": "Podpora strankam po e-pošti",
  "billing.proF3": "Podpora strankam po e-pošti",

  "support.title": "Podpora",
  "support.thanks":
    "Hvala — vaše sporočilo smo prejeli. Če je potreben odgovor, bomo uporabili e-pošto z vašega računa osebja v Shopifyju.",
  "support.account": "Vaš račun v Shopifyju",
  "support.store": "Trgovina: {shop}",
  "support.signedIn": "Prijavljeni ste kot: {name}",
  "support.replies":
    "Odgovori gredo na e-pošto z vašega računa osebja v Shopifyju — isto, s katero se prijavite v skrbništvo Shopifyja.",
  "support.send": "Pošlji sporočilo",
  "support.subject": "Zadeva",
  "support.subjectPh": "Kratek povzetek težave",
  "support.message": "Sporočilo",
  "support.messagePh":
    "Navedite korake za ponovitev, ime ponudbe in kaj ste pričakovali.",
  "support.privacyNote":
    "Ne vključujte imen strank, e-pošte ali podrobnosti naročil. Za nadaljnji stik uporabljamo vašo e-pošto za prijavo v Shopify — ločen naslov podpore ni potreben.",
  "support.sendBtn": "Pošlji sporočilo",
  "support.locked":
    "Podpora strankam po e-pošti je vključena v paket Pro za $2/mesec skupaj s sestavljalniki paketov. Količinski popusti, kupi enega drugi brezplačno, darila, mešaj in kombiniraj, dodatne prodaje na strani izdelka in kuponi ostanejo v Brezplačnem.",
  "support.faq": "Pogosta vprašanja",
  "support.faqDiscount": "Popust se ne uporabi ob plačilu?",
  "support.faqDiscountBody":
    " Preverite, ali je ponudba Aktivna, ali je izdelek vključen in ali količina v košarici doseže najmanjšo raven.",
  "support.faqWidget": "Manjka pripomoček?",
  "support.faqWidgetBody":
    " Urejevalnik teme → predloga izdelka → dodajte blok BundleStack. Preverite stanje trgovine na Pregledu.",
  "support.faqUninstall": "Odstranjujete?",
  "support.faqUninstallBody":
    " Popusti in podatki o ponudbah se samodejno odstranijo, ko odstranite aplikacijo.",
  "support.required": "Zadeva in sporočilo sta obvezna.",
  "support.proOnly":
    "Podpora strankam je vključena v paket Pro ($2/mesec).",

  "connect.title": "Povežite pomočnike UI",
  "connect.planNote":
    "MCP je vključen v Brezplačno za količinske popuste, kupi enega drugi brezplačno, darila, mešaj in kombiniraj, pogosto kupljeno skupaj in kupone. Sestavljalniki paketov ostanejo v paketu Pro.",
  "connect.urlHeading": "URL strežnika MCP",
  "connect.urlBody":
    "Dodajte ta oddaljeni URL MCP v Claude, ChatGPT ali Cursor. Povezava je omejena na trgovino in uporablja prijavo v Shopify ali žeton s te strani.",
  "connect.shop": "Povezana trgovina: {shop}",
  "connect.tokenHeading": "Žeton povezave",
  "connect.tokenBody":
    "Ustvarite žeton za aplikacije, ki uporabljajo glavo Bearer. Kopirajte ga zdaj — BundleStack shrani samo zgoščeno vrednost.",
  "connect.tokenOnce": "Kopirajte ta žeton zdaj. Ne bo več prikazan.",
  "connect.tokenName": "Ime žetona",
  "connect.tokenNamePlaceholder": "Claude na mojem prenosniku",
  "connect.createToken": "Ustvari žeton",
  "connect.oauthHeading": "Poveži s prijavo v Shopify",
  "connect.oauthBody":
    "Aplikacije, ki podpirajo oddaljeni MCP OAuth, lahko odprejo URL zgoraj in se prijavijo prek Shopifyja. Lepljenje žetona ni potrebno.",
  "connect.stepClaude":
    "Claude: Nastavitve → Povezovalniki → Dodaj povezovalnik po meri → prilepite URL MCP in dokončajte prijavo v Shopify.",
  "connect.stepChatgpt":
    "ChatGPT: Nastavitve → Povezovalniki → dodajte oddaljeni strežnik MCP z URL-jem zgoraj.",
  "connect.stepCursor":
    "Cursor: dodajte strežnik MCP z URL-jem in žetonom Authorization Bearer s te strani.",
  "connect.toolsHeading": "Kaj lahko počnejo pomočniki",
  "connect.toolsBody":
    "Pomočniki lahko pregledujejo in urejajo ponudbe BundleStacka te trgovine. Zapisi, ki spreminjajo žive popuste, najprej zahtevajo potrditev.",
  "connect.toolsRead":
    "Branje: seznam in podrobnosti ponudb, promocij in kuponov; paket; stanje trgovine; stanje sinhronizacije.",
  "connect.toolsWrite":
    "Pisanje: ustvarjanje ali posodabljanje količinskih ponudb, kupi enega drugi brezplačno, mešaj in kombiniraj, daril, pogosto kupljeno skupaj in kuponov; zaustavitev ali aktivacija.",
  "connect.toolsPro": "Orodja sestavljalnika paketov zahtevajo paket Pro.",
  "connect.connectedHeading": "Aktivne povezave",
  "connect.connectedEmpty": "Še ni povezanih pomočnikov UI.",
  "connect.revoke": "Prekliči",
};

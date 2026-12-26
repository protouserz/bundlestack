import type { Messages } from "./en";

export const hr: Messages = {
  "nav.dashboard": "Nadzorna ploča",
  "nav.offers": "Ponude",
  "nav.promotions": "Promocije",
  "nav.coupons": "Kuponi",
  "nav.connect": "Poveži",
  "nav.billing": "Naplata",
  "nav.support": "Podrška",

  "footer.helpTrust": "Pomoć i povjerenje",
  "footer.support": "Podrška",
  "footer.privacy": "Pravila privatnosti",

  "common.loading": "Učitavanje",
  "common.save": "Spremi",
  "common.saving": "Spremanje…",
  "common.cancel": "Odustani",
  "common.delete": "Izbriši",
  "common.create": "Stvori",
  "common.edit": "Uredi",
  "common.dismiss": "Zatvori",
  "common.pro": "Pro",
  "common.free": "Besplatno",
  "common.tryToFix": "Pokušaj popraviti",
  "common.fixing": "Popravljanje…",
  "common.manage": "Upravljaj",
  "common.view": "Pogledaj",
  "common.upgradeToPro": "Prijeđi na Pro",
  "common.deleteAll": "Izbriši sve",
  "common.currentPlan": "Trenutačni plan",
  "common.yes": "Da",
  "common.no": "Ne",
  "common.actions": "Radnje",

  "status.active": "Aktivna",
  "status.draft": "Skica",
  "status.paused": "Pauzirana",
  "status.activeHelpOffer":
    "Ponuda će biti aktivna i dostupna kupcima.",
  "status.draftHelpOffer":
    "Ponuda je spremljena, ali popusti još nisu sinkronizirani.",
  "status.pausedHelpOffer":
    "Ponuda je pauzirana i popusti će biti uklonjeni.",
  "status.activeHelpPromo":
    "Ponuda je vidljiva kupcima i sinkronizira se s funkcijom popusta u Shopifyju.",
  "status.draftHelpPromo":
    "Spremljeno u BundleStacku, ali još se ne nudi kupcima.",
  "status.pausedHelpPromo":
    "Skriveno od kupaca dok je ponovno ne aktivirate.",
  "status.activeHelpCoupon":
    "Kod je aktivan u Shopifyju i kupci ga mogu iskoristiti pri naplati.",
  "status.draftHelpCoupon":
    "Spremljeno u BundleStacku, ali još nije sinkronizirano sa Shopifyjem.",
  "status.pausedHelpCoupon":
    "Uklanja kod za popust u Shopifyju dok ga ponovno ne aktivirate.",

  "dashboard.title": "Nadzorna ploča",
  "dashboard.offerLive": "Vaša ponuda je aktivna",
  "dashboard.customizeOffer": "Prilagodi ponudu",
  "dashboard.createOffer": "Stvori ponudu",
  "dashboard.showOnProductPages": "Prikaži na stranicama proizvoda",
  "dashboard.reportingPeriod": "Razdoblje izvješća: {range}",
  "dashboard.promotionsAndCoupons": "Promocije i kuponi",
  "dashboard.promotionsPaid":
    "Kupi jedan, drugi besplatno, pokloni, miješaj i kombiniraj, sastavljači paketa, često kupovano zajedno i kodovi za popust pri naplati.",
  "dashboard.promotionsFree":
    "Uključeno je kupi jedan, drugi besplatno, pokloni, miješaj i kombiniraj, često kupovano zajedno i kodovi za popust pri naplati. Kupci biraju svaki dio kombinacije na stranici proizvoda. Sastavljači paketa otključavaju se u planu Pro.",
  "dashboard.refreshStats": "Osvježi statistiku iskorištenja",
  "dashboard.planLine": "Trenutačni plan: ",
  "dashboard.perMonth": " · ${price}/mj.",
  "dashboard.freeTier": " · Besplatni plan",
  "dashboard.viewBilling": "Pogledaj podatke o naplati",
  "dashboard.systemChecks": "Provjere sustava",

  "metrics.activeOffers": "Aktivne ponude",
  "metrics.totalConfigured": "Ukupno postavljeno: {count}",
  "metrics.discountRedemptions": "Iskorištenja popusta",
  "metrics.redemptionsSynced": "Sinkronizirano iz automatskih popusta u Shopifyju",
  "metrics.redemptionsEmpty": "Ažurira se kad kupci iskoriste vaše količinske razine",
  "metrics.storeHealth": "Stanje trgovine",
  "metrics.healthGood": "Dobro",
  "metrics.healthAttention": "Zahtijeva pažnju",
  "metrics.healthCritical": "Potrebna je radnja",
  "metrics.allOperational": "Svi sustavi rade",
  "metrics.reviewChecks": "Pregledajte provjere sustava u nastavku",

  "setup.heading": "Prilagodite sebi",
  "setup.subtitle":
    "Zadana ponuda već radi pri naplati. Najprije promijenite proizvode i postotke, a zatim po želji prikažite widget na stranicama proizvoda.",
  "setup.changeProductsTitle": "Promijenite proizvode i popuste",
  "setup.changeProductsBody":
    "Naplata već primjenjuje Kupite 2 i uštedite 10% te Kupite 3 i uštedite 15% na svakom proizvodu. Odaberite određene proizvode, promijenite postotke ili prijeđite na kupi jedan, drugi besplatno.",
  "setup.showWidgetTitle": "Prikažite ovo na stranicama proizvoda",
  "setup.showWidgetBody":
    "Naplata već radi. Jedno Spremi u uređivaču teme stavlja widget iznad Dodaj u košaricu. Naslov i boje nalaze se u postavkama bloka.",
  "setup.confirmTitle": "Potvrdite na živom proizvodu",
  "setup.confirmBodyNamed":
    "Nakon spremanja teme otvorite {title}. Isti widget trebao bi se pojaviti iznad Dodaj u košaricu.",
  "setup.confirmBody":
    "Nakon spremanja teme otvorite bilo koji proizvod. Isti widget trebao bi se pojaviti iznad Dodaj u košaricu.",
  "setup.previewLive": "Pregled na živom proizvodu",
  "setup.createTitle": "Stvorite ponudu",
  "setup.createBody":
    "Postavite količinske razine Kupite 2 / Kupite 3 ili ponudu kupi jedan, drugi besplatno, zatim postavite status ponude na Aktivna.",
  "setup.showOffersTitle": "Prikažite ponude na stranicama proizvoda",
  "setup.showOffersBody":
    "Naplata radi čim je ponuda aktivna. Jedno Spremi u uređivaču teme stavlja widget na stranice proizvoda.",

  "theme.liveOnProductPages": "Vidljivo na stranicama proizvoda",
  "theme.liveAtCheckout": "Količinski popusti rade pri naplati",
  "theme.embedOn":
    "{name} je aktivan u objavljenoj temi. Popusti pri naplati i widget na stranici proizvoda uključeni su. Proizvode, postotke ili boje widgeta možete mijenjati u bilo kojem trenutku.",
  "theme.embedOff":
    "Kupite 2 i uštedite 10% te Kupite 3 i uštedite 15% već se primjenjuju pri naplati na svakom proizvodu. Kupci ne unose kod. Proizvode ili postotke možete mijenjati u bilo kojem trenutku.",
  "theme.optionalWidget":
    "Po želji: prikažite istu ponudu na stranicama proizvoda. Uključite {name} u uređivaču teme, postavite naslov i boje, zatim kliknite Spremi.",
  "theme.previewNamedOn": "Pregled ponude {title} na stranici proizvoda.",
  "theme.previewLiveWidget": "Pregled živog widgeta na stranici proizvoda.",
  "theme.previewNamedCheckout":
    "Pregled ponude {title} — to je već popust koji će naplata primijeniti.",
  "theme.previewInsideApp":
    "Pregled u aplikaciji. Naplata već koristi ove razine.",
  "theme.previewAria": "Primjeri količinskih ponuda",
  "theme.openLiveProduct": "Otvori živi proizvod",
  "theme.blockFallback": "Ponude BundleStacka",

  "health.activeOffers": "Aktivne ponude",
  "health.activeOffersOk": "Postavljeno aktivnih ponuda: {count}.",
  "health.activeOffersNone":
    "Nema aktivnih ponuda. Stvorite jednu i postavite status na Aktivna.",
  "health.createOffer": "Stvori ponudu",
  "health.shopifyDiscounts": "Popusti u Shopifyju",
  "health.discountsOk": "Sve aktivne ponude imaju povezana pravila popusta.",
  "health.discountsMissing":
    "Aktivne ponude bez sinkroniziranih popusta: {count}.",
  "health.syncDiscounts": "Sinkroniziraj popuste",
  "health.verification": "Provjera popusta",
  "health.verificationOk": "Sva pravila popusta provjerena su u Shopifyju.",
  "health.verificationMissing": "Nedostajući popusti u Shopifyju: {count}.",
  "health.recreate": "Ponovno stvori popuste",
  "health.storefrontApi": "Storefront API",
  "health.storefrontOk": "Proxy aplikacije postavljen je na /apps/bundlestack/offers",
  "health.ok": "u redu",
  "health.warning": "upozorenje",
  "health.error": "pogreška",

  "offers.title": "Ponude",
  "offers.create": "Stvori ponudu",
  "offers.intro":
    "Količinske ponude i kupi jedan, drugi besplatno potiču kupce da kupe više — automatski se sinkroniziraju kao popusti u Shopifyju pri naplati.",
  "offers.emptyHeading": "Još nema ponuda",
  "offers.emptyBody":
    'Stvorite količinsku ponudu — npr. „Kupite 2, uštedite 10%“ — ili ponudu kupi jedan, drugi besplatno, zatim je dodijelite proizvodima ili kolekcijama.',
  "offers.count": "{count} ponuda",
  "offers.count_other": "{count} ponuda",
  "offers.deleteAllTitle": "Izbrisati sve ponude?",
  "offers.deleteAllA11y": "Potvrdite brisanje svih ponuda",
  "offers.deleteAllBody":
    "Ovo će trajno izbrisati {count} ponuda i ukloniti sve sinkronizirane popuste u Shopifyju. Ova se radnja ne može poništiti.",
  "offers.edit": "Uredi ponudu",
  "offers.editTitle": "Uredi ponudu",
  "offers.createTitle": "Stvori ponudu",
  "offers.back": "← Natrag na ponude",
  "offers.details": "Pojedinosti ponude",
  "offers.name": "Naziv ponude",
  "offers.namePlaceholder": "Ponuda količinskog popusta",
  "offers.type": "Vrsta ponude",
  "offers.typeQuantity": "Količinski popust",
  "offers.typeBogo": "Kupi jedan, drugi besplatno",
  "offers.products": "Proizvodi",
  "offers.productsHelp":
    "Primijenite ovu ponudu na cijeli katalog, određene proizvode ili kolekcije. Ponude kolekcija uključuju i proizvode dodane kasnije.",
  "offers.allProducts": "Svi proizvodi",
  "offers.allProductsBogo":
    "Kupci dobivaju besplatni artikl na svakom proizvodu kad kupe potrebnu količinu.",
  "offers.allProductsQty":
    "Kupci vide razine Kupite 2 / Kupite 3 na svakoj stranici proizvoda.",
  "offers.specificProducts": "Određeni proizvodi",
  "offers.collections": "Kolekcije",
  "offers.collectionsHelp":
    "Kupci vide ovu ponudu na svakom proizvodu u odabranim kolekcijama. Mogu kombinirati različite proizvode iz tih kolekcija kako bi dosegnuli Kupite 2 ili više. Novi proizvodi dodani kasnije uključuju se automatski.",
  "offers.browse": "Pregledaj proizvode",
  "offers.browseCollections": "Pregledaj kolekcije",
  "offers.bogoSection": "Kupi jedan, drugi besplatno",
  "offers.tiersSection": "Količinske razine",
  "offers.bogoHelp":
    "Najjeftinije odgovarajuće jedinice su besplatne kad kupac kupi potrebnu količinu istog proizvoda.",
  "offers.tiersHelp": "Postavite količinske razine i popust koji će se primijeniti.",
  "offers.buy": "Kupi",
  "offers.getFree": "Dobij besplatno",
  "offers.minQty": "Minimalna količina",
  "offers.discount": "Popust",
  "offers.removeTier": "Ukloni razinu {n}",
  "offers.remove": "Ukloni",
  "offers.addTier": "Dodaj razinu",
  "offers.summary": "Sažetak",
  "offers.deal": "Ponuda",
  "offers.redemptions": "Iskorištenja",
  "offers.discountsSynced": "Popusti sinkronizirani",
  "offers.status": "Status",
  "offers.danger": "Opasna zona",
  "offers.dangerBody":
    "Trajno izbrišite ovu ponudu i uklonite njezine popuste u Shopifyju.",
  "offers.productCount": "{count} proizvod",
  "offers.productCount_other": "{count} proizvoda",
  "offers.collectionCount": "{count} kolekcija",
  "offers.collectionCount_other": "{count} kolekcija",
  "offers.tierCount": "{count} razina",
  "offers.tierCount_other": "{count} razina",
  "offers.tiersRedemptions":
    "{tiers} razina · {uses} iskorištenja",
  "offers.syncedToShopify": " · sinkronizirano sa Shopifyjem",
  "offers.buyPlusOff": "Kupite {qty}+ → {off}",
  "offers.buyQty": "Kupite {qty}+",
  "offers.pctOff": "{value}% popusta",
  "offers.amtOff": "${value} popusta",
  "offers.redemptionsCount": "{count} iskorištenja",
  "offers.synced": "Sinkronizirano sa Shopifyjem",
  "offers.notSynced": "Još nije sinkronizirano",
  "offers.deleteConfirm":
    'Izbrisati „{title}“? Sinkronizirani popusti u Shopifyju bit će uklonjeni.',
  "offers.mixed": "Mješovito",
  "offers.percentage": "Postotak",
  "offers.fixedAmount": "Fiksni iznos",
  "offers.bogo": "Kupi jedan, drugi besplatno",
  "offers.quantityBreak": "Količinska razina",
  "offers.upToPct": "Do {value}% popusta",
  "offers.upToAmt": "Do ${value} popusta",

  "widget.look": "Izgled widgeta",
  "widget.lookHelp":
    "Naslov i boje widgeta na stranici proizvoda. Uskladi s temom koristi gumbe i tekst vaše trgovine. Popusti pri naplati ostaju isti.",
  "widget.presets": "Gotovi izgledi",
  "widget.heading": "Naslov",
  "widget.matchTheme": "Uskladi s temom",
  "widget.emerald": "Smaragdna",
  "widget.navy": "Tamnoplava",
  "widget.liveTheme":
    "Žive stranice proizvoda koriste boje gumba Dodaj u košaricu i teksta iz vaše teme. Pregled u nastavku je primjer.",
  "widget.themeNote": "Boje prate živu temu.",
  "widget.preview": "Pregled",
  "widget.accent": "Naglasak",
  "widget.background": "Pozadina",
  "widget.text": "Tekst",
  "widget.selectedRow": "Odabrani redak",
  "widget.colorAria": "Boja: {label}",
  "widget.layout": "Raspored razina",
  "widget.layoutHelp":
    "Prikažite količinske razine kao okomiti popis, vodoravni redak s prijelomom ili mrežu razina jednake širine.",
  "widget.layoutStack": "Okomiti popis",
  "widget.layoutRow": "Vodoravni redak",
  "widget.layoutWrap": "Vodoravni prijelom",
  "widget.previewQty": "Količina",
  "widget.previewAtc": "Dodaj u košaricu",
  "widget.placement": "Položaj",
  "widget.placementHelp":
    "Gdje widget stoji na stranici proizvoda. Ispod cijene ostaje iznad odabira količine i gumba Dodaj u košaricu.",
  "widget.placementTheme": "Položaj iz uređivača teme",
  "widget.placementAfterPrice": "Ispod cijene, iznad Dodaj u košaricu",
  "widget.placementBeforeAtc": "Odmah iznad Dodaj u košaricu",
  "billing.switchFree": "Prijeđi na Besplatno",
  "billing.changeInShopify": "Promijeni na {plan} u Shopifyju",
  "billing.upgradeTo": "Prijeđi na {plan}",
  "billing.downgradeTo": "Smanji na {plan}",
  "billing.perMonth": "/ mjesec",
  "billing.cancelPaid": "Otkaži plaćenu pretplatu",
  "billing.approvePending":
    "Odobrite plan {plan} ({price}/mj.) u Shopifyju kako bi se aktivirala naplata. Trenutačni plan ostaje {current} dok odobrenje ne završi.",
  "billing.approveInShopify": "Odobri {plan} u Shopifyju",
  "billing.testMode":
    "Za ovu trgovinu uključen je testni način naplate — naplate se prikazuju kao testne pretplate dok ne instalirate aplikaciju u živoj trgovini.",
  "billing.removeTheme": "Uklonite blok teme:",

  "storefront.heading": "Kupite više, uštedite više",
  "storefront.buy": "Kupite {qty}",
  "storefront.buyGetFree": "Kupite {buy}, dobijte {get} besplatno",
  "storefront.buySave": "Kupite {qty}, uštedite {saving}",
  "storefront.free": "Besplatno",
  "storefront.savePercent": "Uštedite {value} %",
  "storefront.saveAmount": "Uštedite {value}",
  "storefront.each": "kom.",
  "storefront.unitEach": "{price} kom.",

  "picker.search": "Pretraži proizvode",
  "picker.searchCollections": "Pretraži kolekcije",
  "picker.empty":
    "Nema odabranih proizvoda. Kliknite pregledaj kako biste odabrali proizvode za ovu ponudu.",
  "picker.emptyCollections":
    "Nema odabranih kolekcija. Kliknite pregledaj kako biste odabrali kolekcije za ovu ponudu.",
  "picker.included": "Uključeno u ponudu",
  "picker.remove": "Ukloni {title}",

  "table.recent": "Nedavne ponude",
  "table.empty": "Još nema ponuda. ",
  "table.createFirst": "Stvorite prvu ponudu",
  "table.offerName": "Naziv ponude",
  "table.status": "Status",
  "table.products": "Proizvodi",
  "table.discountType": "Vrsta popusta",
  "table.created": "Stvoreno",
  "table.redemptions": "Iskorištenja",
  "table.edit": "Uredi",
  "table.viewAll": "Pogledaj sve ponude",

  "top.title": "Najuspješnije ponude",
  "top.empty": "Stvorite ponudu kako biste ovdje vidjeli rezultate.",
  "top.uses": "{count} korištenja",

  "chart.title": "Iskorištenja popusta tijekom vremena",
  "chart.empty":
    "Broj iskorištenja pojavit će se ovdje kad kupci iskoriste vaše količinske razine.",
  "chart.aria": "Iskorištenja popusta u posljednjih 30 dana",

  "promotions.title": "Promocije",
  "promotions.introPaid":
    "Povećajte vrijednost narudžbe izvan količinskih razina. Svaka se vrsta automatski sinkronizira s naplatom — kupci vide ponudu na stranici proizvoda nakon spremanja ugradnje teme.",
  "promotions.introFree":
    "Uključeno je kupi jedan, drugi besplatno, pokloni, miješaj i kombiniraj te često kupovano zajedno. Kupci biraju svaki dio kombinacije na stranici proizvoda. Sastavljači paketa otključavaju se u planu Pro.",
  "promotions.count": "{count} promocija",
  "promotions.count_other": "{count} promocija",
  "promotions.live": "{count} aktivnih",
  "promotions.bogo": "Kupi jedan, drugi besplatno",
  "promotions.bogoShort": "Besplatno",
  "promotions.bogoDesc":
    "Kupite X, dobijte Y besplatno ili s popustom — klasična količinska dodatna prodaja.",
  "promotions.bogoExample": "Kupite 1, dobijte 1 besplatno",
  "promotions.gifts": "Besplatni pokloni",
  "promotions.giftsShort": "Pokloni",
  "promotions.giftsDesc":
    "Nagradite košarice koje dosegnu prag potrošnje ili količine besplatnim proizvodom.",
  "promotions.giftsExample": "Poklon iznad $50",
  "promotions.mix": "Miješaj i kombiniraj",
  "promotions.mixShort": "Miks",
  "promotions.mixDesc":
    "Kad kupci odaberu Kupite 2 ili više, biraju svaki dio iz odabranih proizvoda ili kolekcija. Popust se primjenjuje pri naplati.",
  "promotions.mixExample": "Bilo koja 3, 15% popusta",
  "promotions.builder": "Sastavljač paketa",
  "promotions.builderShort": "Sastavljač",
  "promotions.builderDesc":
    "Višekoračni kompleti s vodičem (odaberite bazu, dodatke, ekstra) s cijenom paketa.",
  "promotions.builderExample": "Odaberite komplet, uštedite 10%",
  "promotions.fbt": "Često kupovano zajedno",
  "promotions.fbtShort": "Zajedno",
  "promotions.fbtDesc":
    "Dodatne prodaje na stranici proizvoda koje snižavaju cijenu dopunskih artikala kupljenih zajedno.",
  "promotions.fbtExample": "Dodatak s 10% popusta",
  "promotions.locked":
    "Ova vrsta promocije uključena je u plan {plan}. Vaš trenutačni plan je {current}.",
  "promotions.deleteConfirm":
    'Izbrisati „{title}“? Ova se radnja ne može poništiti.',
  "promotions.synced": " · sinkronizirano pri naplati",
  "promotions.pending": " · sinkronizacija naplate čeka",
  "promotions.newTitle": "Nova {label}",
  "promotions.details": "Pojedinosti ponude",
  "promotions.name": "Naziv",
  "promotions.getProducts": "Proizvodi za dobivanje",
  "promotions.giftProducts": "Poklon proizvodi",
  "promotions.recommended": "Preporučeni proizvodi",
  "promotions.rules": "Pravila",
  "promotions.buyQty": "Količina za kupnju",
  "promotions.getQty": "Količina za dobivanje",
  "promotions.getDiscount": "Popust za dobivanje",
  "promotions.free": "Besplatno",
  "promotions.pctOff": "Postotni popust",
  "promotions.fixedOff": "Popust fiksnim iznosom",
  "promotions.discountValue": "Vrijednost popusta",
  "promotions.sameProduct": "Isti proizvod",
  "promotions.sameYes": "Da (isti proizvod)",
  "promotions.sameNo": "Ne (drugi proizvodi za dobivanje)",
  "promotions.minSubtotal": "Minimalni međuzbroj (USD)",
  "promotions.minQty": "Minimalna količina",
  "promotions.giftQty": "Količina poklona",
  "promotions.autoAdd": "Automatski dodaj poklon",
  "promotions.autoNo": "Ne — kupac bira",
  "promotions.autoYes": "Da — dodaj automatski",
  "promotions.minItems": "Minimalni broj artikala",
  "promotions.discountType": "Vrsta popusta",
  "promotions.percentage": "Postotak",
  "promotions.fixedAmount": "Fiksni iznos",
  "promotions.steps": "Koraci",
  "promotions.bundleDiscountType": "Vrsta popusta paketa",
  "promotions.headline": "Naslov",
  "promotions.requireAll": "Zahtijevaj sve preporučene",
  "promotions.summaryBuyGet": "Kupite {buy}, dobijte {get} {deal}",
  "promotions.summaryGiftOver": "Poklon iznad ${amount}",
  "promotions.summaryGiftAt": "Poklon pri {count}+ artikala",
  "promotions.summaryGift": "Poklon ponuda",
  "promotions.summaryMix": "Bilo kojih {count}+ · {off}",
  "promotions.summaryBuilder": "{count} koraka · {off}",
  "promotions.summaryFbt": "{count} dodataka · {off}",
  "promotions.back": "← Natrag",
  "promotions.createTitle": "Stvori {label}",
  "promotions.editTitle": "Uredi {label}",
  "promotions.dealFree": "besplatno",
  "promotions.dealPct": "{value}% popusta",
  "promotions.dealAmt": "${value} popusta",
  "promotions.backTo": "← Natrag na {label}",
  "promotions.allPromotions": "← Sve promocije",
  "promotions.syncHelp":
    "Aktivne ponude {label} sinkroniziraju se sa Shopifyjem putem funkcije popusta BundleStacka. {description}",
  "promotions.anchorProducts": "Glavni proizvodi",
  "promotions.productsHelp": "Proizvodi uključeni u ovu promociju.",
  "promotions.mixTargeting": "Artikli za kombiniranje",
  "promotions.mixTargetingHelp":
    "Kupci biraju svaki dio iz određenih proizvoda, bilo koje kolekcije ili kolekcija koje odaberete.",
  "promotions.anyCollection": "Bilo koja kolekcija",
  "promotions.anyCollectionHelp":
    "Kupac odabire kolekciju kojoj ovaj proizvod pripada, zatim proizvode iz te kolekcije.",
  "promotions.productsHelpGift":
    "Neobavezni kvalificirajući proizvodi. Ostavite prazno kako bi se primijenilo u cijeloj trgovini kad se dosegnu pragovi.",
  "promotions.productsHelpFbt":
    "Proizvodi na kojima se treba pojaviti dodatna prodaja često kupovano zajedno.",
  "promotions.getProductsHelp":
    "Proizvodi koje kupac dobiva s popustom kad je ispunjen uvjet kupnje.",
  "promotions.giftProductsHelp":
    "Proizvodi koji se dodjeljuju kad košarica dosegne prag.",
  "promotions.recommendedHelp":
    "Dopunski artikli s popustom pri kupnji s glavnim proizvodom.",
  "promotions.browseGet": "Pregledaj proizvode za dobivanje",
  "promotions.browseGift": "Pregledaj poklon proizvode",
  "promotions.browseRecommended": "Pregledaj preporučene proizvode",
  "promotions.dangerBody": "Trajno izbrišite ovu ponudu {label}.",
  "promotions.deleteOffer": "Izbriši ponudu",
  "promotions.emptyTitle": "Još nema {label}",
  "promotions.deleteAllTitle": "Izbrisati sve ponude {label}?",
  "promotions.deleteAllA11y": "Potvrdite brisanje svih ponuda {label}",
  "promotions.deleteAllBody":
    "Ovo će trajno izbrisati {count} ponuda.",
  "promotions.defaultSteps":
    'Zadani koraci: „Odaberite bazu“ i „Dodajte ekstra“. Odabir proizvoda po koracima stiže kasnije.',
  "promotions.newName": "Nova {label}",

  "coupons.title": "Kuponi",
  "coupons.locked":
    "Kuponi su uključeni u plan {plan}. Vaš trenutačni plan je {current}.",
  "coupons.create": "Stvori kupon",
  "coupons.intro":
    "Kodovi pri naplati za postotni ili fiksni popust. Kupci unose kod pri naplati — to su kodovi za popust u Shopifyju, a ne stanja poklon-kartica.",
  "coupons.emptyTitle": "Stvorite prvi kod",
  "coupons.emptyBody":
    "Odaberite nešto što će kupci zapamtiti, primjerice SAVE10 za 10% popusta, ili fiksni iznos kao kredit pri naplati.",
  "coupons.noCodes": "Još nema kodova",
  "coupons.deleteAllTitle": "Izbrisati sve kupone?",
  "coupons.deleteAllA11y": "Potvrdite brisanje svih kupona",
  "coupons.deleteAllBody":
    "Ovo će trajno izbrisati {count} kupona i ukloniti sinkronizirane kodove za popust u Shopifyju.",
  "coupons.deleteConfirm":
    'Izbrisati „{title}“ ({code})? Sinkronizirani kod za popust u Shopifyju bit će uklonjen.',
  "coupons.synced": "Sinkronizirano sa Shopifyjem",
  "coupons.notSynced": "Još nije sinkronizirano",
  "coupons.details": "Pojedinosti kupona",
  "coupons.name": "Naziv",
  "coupons.code": "Kod",
  "coupons.discount": "Popust",
  "coupons.type": "Vrsta",
  "coupons.pctOff": "Postotni popust",
  "coupons.fixedOff": "Popust fiksnim iznosom",
  "coupons.limits": "Ograničenja i raspored",
  "coupons.usageLimit": "Ukupno ograničenje korištenja",
  "coupons.oncePer": "Jednom po kupcu",
  "coupons.starts": "Počinje",
  "coupons.ends": "Završava",
  "coupons.summary": "Sažetak",
  "coupons.usage": "Korištenje",
  "coupons.status": "Status",
  "coupons.danger": "Opasna zona",
  "coupons.back": "← Natrag na kupone",
  "coupons.createTitle": "Stvori kupon",
  "coupons.editTitle": "Uredi kupon",
  "coupons.discountHelp":
    "Postotni kuponi smanjuju košaricu za postotak. Kuponi s fiksnim iznosom rade kao kredit pri naplati (sinkronizirani kao kod za popust u Shopifyju — ne kao stanje poklon-kartice Shopifyja).",
  "coupons.percent": "Postotak",
  "coupons.amountUsd": "Iznos (USD)",
  "coupons.unlimited": "Neograničeno",
  "coupons.usageTotal": "Ukupno {count}",
  "coupons.oncePerSuffix": " · jednom po kupcu",
  "coupons.dangerBody":
    "Trajno izbrišite ovaj kupon i uklonite njegov kod za popust u Shopifyju.",
  "coupons.namePlaceholder": "Ljetna rasprodaja",
  "coupons.defaultTitle": "Popust dobrodošlice",
  "coupons.lockedBanner":
    "Kuponi su uključeni u plan {plan}. Vaš trenutačni plan je {current}.",

  "billing.title": "Naplata i deinstalacija",
  "billing.hosted":
    "Promjene plana koriste hostiranu stranicu planova Shopifyja. Otvorite Podršku u nastavku kako biste odobrili naknadu od $2/mjesec u administraciji Shopifyja.",
  "billing.intro":
    "Aplikacija je besplatna. Dodajte podršku za kupce za $2/mjesec, naplaćenu putem Shopifyja u 30-dnevnom ciklusu. Otkažite u bilo kojem trenutku.",
  "billing.current": "Trenutačni plan",
  "billing.plan": "Plan",
  "billing.monthly": "Mjesečna cijena",
  "billing.redemptions": "Iskorištenja popusta",
  "billing.subscription": "Pretplata u Shopifyju",
  "billing.active": "Aktivno: {name}",
  "billing.plans": "Cjenovni planovi",
  "billing.plansIntro":
    "Besplatni plan uključuje količinske popuste, kupi jedan drugi besplatno, poklone, miješaj i kombiniraj, dodatne prodaje na stranici proizvoda i kupone. Plan Pro otključava sastavljače paketa i pomoć e-poštom — odobrite naknadu od $2/mjesec u Shopifyju. Na Besplatno se možete vratiti u bilo kojem trenutku bez ponovne instalacije.",
  "billing.how": "Kako radi naplata",
  "billing.howFree":
    "Besplatni plan uključuje neograničene količinske ponude, kupi jedan drugi besplatno i poklone, miješaj i kombiniraj, dodatne prodaje na stranici proizvoda, kupone, widget teme i oznake na fotografijama te automatske popuste u Shopifyju",
  "billing.howPro":
    "Pro košta $2/mjesec i dodaje sastavljače paketa te podršku za kupce e-poštom — odobrite naknadu u Shopifyju (ne naplaćuje se automatski)",
  "billing.howReturn": "Vratite se na Besplatno u bilo kojem trenutku s ove stranice",
  "billing.howRedemptions":
    "Iskorištenja popusta broje se iz sinkroniziranih automatskih popusta u Shopifyju",
  "billing.howUninstall": "Deinstalacija odmah zaustavlja nove naplate",
  "billing.uninstall": "Jamstvo čiste deinstalacije",
  "billing.uninstallBody":
    "Kad deinstalirate BundleStack, automatski uklanjamo sva pravila popusta koja je stvorila aplikacija. Postavke ponuda čuvaju se kratko za moguću ponovnu instalaciju, zatim se brišu kad Shopify pošalje zahtjev za brisanje podataka trgovine (unutar 48 sati).",
  "billing.deleted": "✓ Svi automatski popusti BundleStacka su izbrisani",
  "billing.erased":
    "✓ Podaci o ponudama brišu se webhookom shop/redact Shopifyja",
  "billing.openTheme": "Otvori uređivač teme",
  "billing.choose": "Odaberi {plan}",
  "billing.downgrade": "Vrati se na Besplatno",
  "billing.currentBadge": "Trenutačni plan",
  "billing.freeCap":
    "Količinski popusti, kupi jedan drugi besplatno, pokloni, miješaj i kombiniraj, dodatne prodaje na stranici proizvoda i kuponi",
  "billing.proCap":
    "Sastavljači paketa i podrška e-poštom",
  "billing.freeF0": "Neograničene količinske ponude, kupi jedan drugi besplatno i pokloni",
  "billing.freeF1": "Miješaj i kombiniraj s odabirom dijelova na stranici proizvoda",
  "billing.freeF2": "Kodovi za popust pri naplati (kuponi)",
  "billing.freeF3": "Widget teme na stranici proizvoda i oznake na fotografijama",
  "billing.freeF4": "Automatska sinkronizacija popusta u Shopifyju",
  "billing.freeF5": "Nadzor stanja trgovine",
  "billing.proF0": "Sve iz Besplatnog",
  "billing.proF1":
    "Sastavljači paketa",
  "billing.proF2": "Podrška za kupce e-poštom",
  "billing.proF3": "Podrška za kupce e-poštom",

  "support.title": "Podrška",
  "support.thanks":
    "Hvala — vaša je poruka zaprimljena. Ako je potreban odgovor, koristit ćemo e-poštu s vašeg računa osoblja u Shopifyju.",
  "support.account": "Vaš račun u Shopifyju",
  "support.store": "Trgovina: {shop}",
  "support.signedIn": "Prijavljeni ste kao: {name}",
  "support.replies":
    "Odgovori stižu na e-poštu s vašeg računa osoblja u Shopifyju — istu koju koristite za prijavu u administraciju Shopifyja.",
  "support.send": "Pošalji poruku",
  "support.subject": "Predmet",
  "support.subjectPh": "Kratki sažetak problema",
  "support.message": "Poruka",
  "support.messagePh":
    "Navedite korake za reprodukciju, naziv ponude i što ste očekivali da se dogodi.",
  "support.privacyNote":
    "Ne uključujte imena kupaca, e-poštu ni pojedinosti narudžbi. Za nastavak koristimo vašu e-poštu za prijavu u Shopify — zasebna adresa podrške nije potrebna.",
  "support.sendBtn": "Pošalji poruku",
  "support.locked":
    "Podrška za kupce e-poštom uključena je u plan Pro za $2/mjesec, zajedno sa sastavljačima paketa. Količinski popusti, kupi jedan drugi besplatno, pokloni, miješaj i kombiniraj, dodatne prodaje na stranici proizvoda i kuponi ostaju u Besplatnom.",
  "support.faq": "Česta pitanja",
  "support.faqDiscount": "Popust se ne primjenjuje pri naplati?",
  "support.faqDiscountBody":
    " Provjerite je li ponuda Aktivna, je li proizvod uključen i doseže li količina u košarici minimum razine.",
  "support.faqWidget": "Nedostaje widget?",
  "support.faqWidgetBody":
    " Uređivač teme → predložak proizvoda → dodajte blok BundleStack. Provjerite stanje trgovine na Nadzornoj ploči.",
  "support.faqUninstall": "Deinstalirate?",
  "support.faqUninstallBody":
    " Popusti i podaci o ponudama uklanjaju se automatski kad deinstalirate aplikaciju.",
  "support.required": "Predmet i poruka su obavezni.",
  "support.proOnly":
    "Podrška za kupce uključena je u plan Pro ($2/mjesec).",

  "connect.title": "Povežite AI asistente",
  "connect.planNote":
    "MCP je uključen u Besplatno za količinske popuste, kupi jedan drugi besplatno, poklone, miješaj i kombiniraj, često kupovano zajedno i kupone. Sastavljači paketa ostaju u planu Pro.",
  "connect.urlHeading": "URL MCP poslužitelja",
  "connect.urlBody":
    "Dodajte ovaj udaljeni MCP URL u Claude, ChatGPT ili Cursor. Veza je ograničena na trgovinu i koristi prijavu u Shopify ili token s ove stranice.",
  "connect.shop": "Povezana trgovina: {shop}",
  "connect.tokenHeading": "Token veze",
  "connect.tokenBody":
    "Stvorite token za aplikacije koje koriste zaglavlje Bearer. Kopirajte ga sada — BundleStack sprema samo hash.",
  "connect.tokenOnce": "Kopirajte ovaj token sada. Neće se ponovno prikazati.",
  "connect.tokenName": "Naziv tokena",
  "connect.tokenNamePlaceholder": "Claude na mom prijenosnom računalu",
  "connect.createToken": "Stvori token",
  "connect.oauthHeading": "Poveži prijavom u Shopify",
  "connect.oauthBody":
    "Aplikacije koje podržavaju udaljeni MCP OAuth mogu otvoriti URL iznad, zatim se prijaviti putem Shopifyja. Lijepljenje tokena nije potrebno.",
  "connect.stepClaude":
    "Claude: Postavke → Konektori → Dodaj prilagođeni konektor → zalijepite MCP URL i dovršite prijavu u Shopify.",
  "connect.stepChatgpt":
    "ChatGPT: Postavke → Konektori → dodajte udaljeni MCP poslužitelj s URL-om iznad.",
  "connect.stepCursor":
    "Cursor: dodajte MCP poslužitelj s URL-om i tokenom Authorization Bearer s ove stranice.",
  "connect.toolsHeading": "Što asistenti mogu raditi",
  "connect.toolsBody":
    "Asistenti mogu pregledavati i uređivati ponude BundleStacka ove trgovine. Zapisi koji mijenjaju žive popuste najprije traže potvrdu.",
  "connect.toolsRead":
    "Čitanje: popis i pojedinosti ponuda, promocija i kupona; plan; stanje trgovine; status sinkronizacije.",
  "connect.toolsWrite":
    "Pisanje: stvaranje ili ažuriranje količinskih ponuda, kupi jedan drugi besplatno, miješaj i kombiniraj, poklona, često kupovano zajedno i kupona; pauziranje ili aktiviranje.",
  "connect.toolsPro": "Alati sastavljača paketa zahtijevaju plan Pro.",
  "connect.connectedHeading": "Aktivne veze",
  "connect.connectedEmpty": "Još nema povezanih AI asistenata.",
  "connect.revoke": "Opozovi",
};

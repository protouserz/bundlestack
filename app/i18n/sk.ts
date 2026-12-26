import type { Messages } from "./en";

export const sk: Messages = {
  "nav.dashboard": "Prehľad",
  "nav.offers": "Ponuky",
  "nav.promotions": "Akcie",
  "nav.coupons": "Kupóny",
  "nav.connect": "Pripojiť",
  "nav.billing": "Fakturácia",
  "nav.support": "Podpora",

  "footer.helpTrust": "Pomoc a dôvera",
  "footer.support": "Podpora",
  "footer.privacy": "Zásady ochrany súkromia",

  "common.loading": "Načítava sa",
  "common.save": "Uložiť",
  "common.saving": "Ukladá sa…",
  "common.cancel": "Zrušiť",
  "common.delete": "Odstrániť",
  "common.create": "Vytvoriť",
  "common.edit": "Upraviť",
  "common.dismiss": "Zavrieť",
  "common.pro": "Pro",
  "common.free": "Zadarmo",
  "common.tryToFix": "Skúsiť opraviť",
  "common.fixing": "Opravuje sa…",
  "common.manage": "Spravovať",
  "common.view": "Zobraziť",
  "common.upgradeToPro": "Prejsť na Pro",
  "common.deleteAll": "Odstrániť všetko",
  "common.currentPlan": "Aktuálny plán",
  "common.yes": "Áno",
  "common.no": "Nie",
  "common.actions": "Akcie",

  "status.active": "Aktívna",
  "status.draft": "Koncept",
  "status.paused": "Pozastavená",
  "status.activeHelpOffer":
    "Ponuka bude aktívna a dostupná zákazníkom.",
  "status.draftHelpOffer":
    "Ponuka je uložená, ale zľavy ešte nie sú synchronizované.",
  "status.pausedHelpOffer":
    "Ponuka je pozastavená a zľavy sa odstránia.",
  "status.activeHelpPromo":
    "Ponuka je živá pre nakupujúcich a synchronizuje sa s funkciou zliav Shopify.",
  "status.draftHelpPromo":
    "Uložené v BundleStack, ale zatiaľ sa nenúka nakupujúcim.",
  "status.pausedHelpPromo":
    "Skryté pred nakupujúcimi, kým ju znova neaktivujete.",
  "status.activeHelpCoupon":
    "Kód je aktívny v Shopify a zákazníci ho môžu uplatniť pri pokladni.",
  "status.draftHelpCoupon":
    "Uložené v BundleStack, ale zatiaľ nesynchronizované so Shopify.",
  "status.pausedHelpCoupon":
    "Odstráni zľavový kód Shopify, kým ho znova neaktivujete.",

  "dashboard.title": "Prehľad",
  "dashboard.offerLive": "Vaša ponuka je aktívna",
  "dashboard.customizeOffer": "Upraviť ponuku",
  "dashboard.createOffer": "Vytvoriť ponuku",
  "dashboard.showOnProductPages": "Zobraziť na stránkach produktov",
  "dashboard.reportingPeriod": "Obdobie prehľadu: {range}",
  "dashboard.promotionsAndCoupons": "Akcie a kupóny",
  "dashboard.promotionsPaid":
    "Kúpte jeden, druhý zadarmo, darčeky, mix and match, zostavovače balíkov, často kupované spolu a zľavové kódy pri pokladni.",
  "dashboard.promotionsFree":
    "Zahrnuté je kúpte jeden, druhý zadarmo, darčeky, mix and match, často kupované spolu a zľavové kódy pri pokladni. Nakupujúci vyberajú každý diel mix and match na stránke produktu. Zostavovače balíkov sa odomknú v pláne Pro.",
  "dashboard.refreshStats": "Obnoviť štatistiky uplatnení",
  "dashboard.planLine": "Aktuálny plán: ",
  "dashboard.perMonth": " · ${price}/mes.",
  "dashboard.freeTier": " · Plán zadarmo",
  "dashboard.viewBilling": "Zobraziť fakturáciu",
  "dashboard.systemChecks": "Kontroly systému",

  "metrics.activeOffers": "Aktívne ponuky",
  "metrics.totalConfigured": "Celkom nastavené: {count}",
  "metrics.discountRedemptions": "Uplatnenia zliav",
  "metrics.redemptionsSynced": "Synchronizované z automatických zliav Shopify",
  "metrics.redemptionsEmpty": "Aktualizuje sa, keď nakupujúci použijú vaše množstevné úrovne",
  "metrics.storeHealth": "Stav obchodu",
  "metrics.healthGood": "V poriadku",
  "metrics.healthAttention": "Vyžaduje pozornosť",
  "metrics.healthCritical": "Je potrebný zásah",
  "metrics.allOperational": "Všetky systémy fungujú",
  "metrics.reviewChecks": "Skontrolujte kontroly systému nižšie",

  "setup.heading": "Upravte si to podľa seba",
  "setup.subtitle":
    "Predvolená ponuka už platí pri pokladni. Najprv zmeňte produkty a percentá, potom voliteľne zobrazte widget na stránkach produktov.",
  "setup.changeProductsTitle": "Zmeniť produkty a zľavy",
  "setup.changeProductsBody":
    "Pokladňa už uplatňuje Kúpte 2 a ušetrite 10 % a Kúpte 3 a ušetrite 15 % na každom produkte. Vyberte konkrétne produkty, zmeňte percentá alebo prepnite na kúpte jeden, druhý zadarmo.",
  "setup.showWidgetTitle": "Zobraziť to na stránkach produktov",
  "setup.showWidgetBody":
    "Pokladňa už funguje. Jedno Uložiť v editore témy umiestni widget nad Pridať do košíka. Nadpis a farby sú v nastaveniach bloku.",
  "setup.confirmTitle": "Overiť na živom produkte",
  "setup.confirmBodyNamed":
    "Po uložení témy otvorte {title}. Rovnaký widget by sa mal objaviť nad Pridať do košíka.",
  "setup.confirmBody":
    "Po uložení témy otvorte ľubovoľný produkt. Rovnaký widget by sa mal objaviť nad Pridať do košíka.",
  "setup.previewLive": "Náhľad na živom produkte",
  "setup.createTitle": "Vytvoriť ponuku",
  "setup.createBody":
    "Nastavte množstevné úrovne Kúpte 2 / Kúpte 3 alebo akciu kúpte jeden, druhý zadarmo a potom nastavte ponuku na Aktívna.",
  "setup.showOffersTitle": "Zobraziť ponuky na stránkach produktov",
  "setup.showOffersBody":
    "Pokladňa funguje, keď je ponuka aktívna. Jedno Uložiť v editore témy umiestni widget na stránky produktov.",

  "theme.liveOnProductPages": "Zobrazené na stránkach produktov",
  "theme.liveAtCheckout": "Množstevné zľavy platia pri pokladni",
  "theme.embedOn":
    "{name} je aktívny v publikovanej téme. Zľavy pri pokladni aj widget na stránke produktu sú zapnuté. Produkty, percentá alebo farby widgetu môžete kedykoľvek zmeniť.",
  "theme.embedOff":
    "Kúpte 2 a ušetrite 10 % a Kúpte 3 a ušetrite 15 % už platia pri pokladni na každom produkte. Nakupujúci nezadávajú kód. Produkty alebo percentá môžete kedykoľvek zmeniť.",
  "theme.optionalWidget":
    "Voliteľne: zobrazte rovnakú ponuku na stránkach produktov. Zapnite {name} v editore témy, nastavte nadpis a farby a kliknite na Uložiť.",
  "theme.previewNamedOn": "Náhľad {title} na stránke produktu.",
  "theme.previewLiveWidget": "Náhľad živého widgetu na stránke produktu.",
  "theme.previewNamedCheckout":
    "Náhľad {title} — to už je zľava, ktorú pokladňa uplatní.",
  "theme.previewInsideApp":
    "Náhľad v aplikácii. Pokladňa už tieto úrovne používa.",
  "theme.previewAria": "Ukážkové množstevné ponuky",
  "theme.openLiveProduct": "Otvoriť živý produkt",
  "theme.blockFallback": "Ponuky BundleStack",

  "health.activeOffers": "Aktívne ponuky",
  "health.activeOffersOk": "Nastavených aktívnych ponúk: {count}.",
  "health.activeOffersNone":
    "Žiadne aktívne ponuky. Vytvorte jednu a nastavte stav na Aktívna.",
  "health.createOffer": "Vytvoriť ponuku",
  "health.shopifyDiscounts": "Zľavy Shopify",
  "health.discountsOk": "Všetky aktívne ponuky majú prepojené pravidlá zliav.",
  "health.discountsMissing":
    "Aktívne ponuky bez synchronizovaných zliav: {count}.",
  "health.syncDiscounts": "Synchronizovať zľavy",
  "health.verification": "Overenie zliav",
  "health.verificationOk": "Všetky pravidlá zliav sú overené v Shopify.",
  "health.verificationMissing": "Chýbajúce zľavy v Shopify: {count}.",
  "health.recreate": "Znova vytvoriť zľavy",
  "health.storefrontApi": "Storefront API",
  "health.storefrontOk": "Proxy aplikácie je nastavené na /apps/bundlestack/offers",
  "health.ok": "ok",
  "health.warning": "varovanie",
  "health.error": "chyba",

  "offers.title": "Ponuky",
  "offers.create": "Vytvoriť ponuku",
  "offers.intro":
    "Množstevné ponuky a kúpte jeden, druhý zadarmo motivujú nakupujúcich kúpiť viac — automaticky sa synchronizujú ako zľavy Shopify pri pokladni.",
  "offers.emptyHeading": "Zatiaľ žiadne ponuky",
  "offers.emptyBody":
    'Vytvorte množstevnú ponuku — napr. „Kúpte 2, ušetrite 10 %“ — alebo akciu kúpte jeden, druhý zadarmo a priraďte ju k produktom alebo kolekciám.',
  "offers.count": "{count} ponuka",
  "offers.count_other": "{count} ponúk",
  "offers.deleteAllTitle": "Odstrániť všetky ponuky?",
  "offers.deleteAllA11y": "Potvrdiť odstránenie všetkých ponúk",
  "offers.deleteAllBody":
    "Tým sa natrvalo odstráni {count} ponúk a odstránia sa všetky synchronizované zľavy Shopify. Túto akciu nemožno vrátiť.",
  "offers.edit": "Upraviť ponuku",
  "offers.editTitle": "Upraviť ponuku",
  "offers.createTitle": "Vytvoriť ponuku",
  "offers.back": "← Späť na ponuky",
  "offers.details": "Podrobnosti ponuky",
  "offers.name": "Názov ponuky",
  "offers.namePlaceholder": "Množstevná zľavová ponuka",
  "offers.type": "Typ ponuky",
  "offers.typeQuantity": "Množstevná zľava",
  "offers.typeBogo": "Kúpte jeden, druhý zadarmo",
  "offers.products": "Produkty",
  "offers.productsHelp":
    "Použite túto ponuku na celý katalóg, konkrétne produkty alebo kolekcie. Ponuky kolekcií zahŕňajú aj produkty pridané neskôr.",
  "offers.allProducts": "Všetky produkty",
  "offers.allProductsBogo":
    "Nakupujúci dostanú položku zadarmo pri každom produkte, keď kúpia požadované množstvo.",
  "offers.allProductsQty":
    "Nakupujúci vidia úrovne Kúpte 2 / Kúpte 3 na každej stránke produktu.",
  "offers.specificProducts": "Konkrétne produkty",
  "offers.collections": "Kolekcie",
  "offers.collectionsHelp":
    "Nakupujúci uvidia túto ponuku na každom produkte vo vybraných kolekciách. Môžu kombinovať rôzne produkty z týchto kolekcií, aby dosiahli Kúpte 2 alebo viac. Nové produkty pridané neskôr sa zahrnú automaticky.",
  "offers.browse": "Prehliadať produkty",
  "offers.browseCollections": "Prehliadať kolekcie",
  "offers.bogoSection": "Kúpte jeden, druhý zadarmo",
  "offers.tiersSection": "Množstevné úrovne",
  "offers.bogoHelp":
    "Najlacnejšie zodpovedajúce kusy sú zadarmo, keď nakupujúci kúpi požadované množstvo rovnakého produktu.",
  "offers.tiersHelp": "Nastavte množstevné úrovne a zľavu, ktorá sa má uplatniť.",
  "offers.buy": "Kúpiť",
  "offers.getFree": "Získať zadarmo",
  "offers.minQty": "Minimálne množstvo",
  "offers.discount": "Zľava",
  "offers.removeTier": "Odstrániť úroveň {n}",
  "offers.remove": "Odstrániť",
  "offers.addTier": "Pridať úroveň",
  "offers.summary": "Súhrn",
  "offers.deal": "Ponuka",
  "offers.redemptions": "Uplatnenia",
  "offers.discountsSynced": "Zľavy synchronizované",
  "offers.status": "Stav",
  "offers.danger": "Nebezpečná zóna",
  "offers.dangerBody":
    "Natrvalo odstrániť túto ponuku a jej zľavy Shopify.",
  "offers.productCount": "{count} produkt",
  "offers.productCount_other": "{count} produktov",
  "offers.collectionCount": "{count} kolekcia",
  "offers.collectionCount_other": "{count} kolekcií",
  "offers.tierCount": "{count} úroveň",
  "offers.tierCount_other": "{count} úrovní",
  "offers.tiersRedemptions":
    "{tiers} úrovní · {uses} uplatnení",
  "offers.syncedToShopify": " · synchronizované so Shopify",
  "offers.buyPlusOff": "Kúpte {qty}+ → {off}",
  "offers.buyQty": "Kúpte {qty}+",
  "offers.pctOff": "zľava {value} %",
  "offers.amtOff": "zľava ${value}",
  "offers.redemptionsCount": "{count} uplatnení",
  "offers.synced": "Synchronizované so Shopify",
  "offers.notSynced": "Zatiaľ nesynchronizované",
  "offers.deleteConfirm":
    'Odstrániť „{title}“? Synchronizované zľavy Shopify sa odstránia.',
  "offers.mixed": "Zmiešané",
  "offers.percentage": "Percento",
  "offers.fixedAmount": "Pevná suma",
  "offers.bogo": "Kúpte jeden, druhý zadarmo",
  "offers.quantityBreak": "Množstevná zľava",
  "offers.upToPct": "Až {value} % zľava",
  "offers.upToAmt": "Až ${value} zľava",

  "widget.look": "Vzhľad widgetu",
  "widget.lookHelp":
    "Nadpis a farby widgetu na stránke produktu. Zladiť s témou použije tlačidlá a text vášho obchodu. Zľavy pri pokladni ostanú rovnaké.",
  "widget.presets": "Predvoľby vzhľadu",
  "widget.heading": "Nadpis",
  "widget.matchTheme": "Zladiť s témou",
  "widget.emerald": "Smaragdová",
  "widget.navy": "Námornícka",
  "widget.liveTheme":
    "Živé stránky produktov používajú farby Pridať do košíka a textu z vašej témy. Náhľad nižšie je ukážka.",
  "widget.themeNote": "Farby sa riadia živou témou.",
  "widget.preview": "Náhľad",
  "widget.accent": "Akcent",
  "widget.background": "Pozadie",
  "widget.text": "Text",
  "widget.selectedRow": "Vybraný riadok",
  "widget.colorAria": "Farba: {label}",
  "widget.layout": "Rozloženie úrovní",
  "widget.layoutHelp":
    "Zobraziť množstevné úrovne ako zvislý zoznam, vodorovný riadok so zalamovaním alebo mriežku rovnako širokých úrovní.",
  "widget.layoutStack": "Zvislý zoznam",
  "widget.layoutRow": "Vodorovný riadok",
  "widget.layoutWrap": "Vodorovné zalamovanie",
  "widget.previewQty": "Množstvo",
  "widget.previewAtc": "Pridať do košíka",
  "widget.placement": "Umiestnenie",
  "widget.placementHelp":
    "Kde widget sedí na stránke produktu. Pod cenou ho nechá nad výberom množstva a Pridať do košíka.",
  "widget.placementTheme": "Pozícia z editora témy",
  "widget.placementAfterPrice": "Pod cenou, nad Pridať do košíka",
  "widget.placementBeforeAtc": "Tesne nad Pridať do košíka",
  "billing.switchFree": "Prepnúť na Zadarmo",
  "billing.changeInShopify": "Zmeniť na {plan} v Shopify",
  "billing.upgradeTo": "Prejsť na {plan}",
  "billing.downgradeTo": "Znížiť na {plan}",
  "billing.perMonth": "/ mesiac",
  "billing.cancelPaid": "Zrušiť platené predplatné",
  "billing.approvePending":
    "Schváľte plán {plan} ({price}/mes.) v Shopify, aby sa aktivovala fakturácia. Váš aktuálny plán ostane {current}, kým sa schválenie nedokončí.",
  "billing.approveInShopify": "Schváliť {plan} v Shopify",
  "billing.testMode":
    "Pre tento obchod je zapnutý testovací režim fakturácie — poplatky sa zobrazujú ako testovacie predplatné, kým nenainštalujete aplikáciu v živom obchode.",
  "billing.removeTheme": "Odstrániť blok témy:",

  "storefront.heading": "Kúpte viac, ušetrite viac",
  "storefront.buy": "Kúpte {qty}",
  "storefront.buyGetFree": "Kúpte {buy} a získajte {get} zadarmo",
  "storefront.buySave": "Kúpte {qty}, ušetrite {saving}",
  "storefront.free": "Zadarmo",
  "storefront.savePercent": "Ušetrite {value} %",
  "storefront.saveAmount": "Ušetrite {value}",
  "storefront.each": "ks",
  "storefront.unitEach": "{price} ks",

  "picker.search": "Hľadať produkty",
  "picker.searchCollections": "Hľadať kolekcie",
  "picker.empty":
    "Nie sú vybrané žiadne produkty. Kliknite na prehliadať a vyberte produkty pre túto ponuku.",
  "picker.emptyCollections":
    "Nie sú vybrané žiadne kolekcie. Kliknite na prehliadať a vyberte kolekcie pre túto ponuku.",
  "picker.included": "Zahrnuté v ponuke",
  "picker.remove": "Odstrániť {title}",

  "table.recent": "Nedávne ponuky",
  "table.empty": "Zatiaľ žiadne ponuky. ",
  "table.createFirst": "Vytvorte prvú ponuku",
  "table.offerName": "Názov ponuky",
  "table.status": "Stav",
  "table.products": "Produkty",
  "table.discountType": "Typ zľavy",
  "table.created": "Vytvorené",
  "table.redemptions": "Uplatnenia",
  "table.edit": "Upraviť",
  "table.viewAll": "Zobraziť všetky ponuky",

  "top.title": "Najúspešnejšie ponuky",
  "top.empty": "Vytvorte ponuku, aby ste tu videli výkon.",
  "top.uses": "{count} použití",

  "chart.title": "Uplatnenia zliav v čase",
  "chart.empty":
    "Počty uplatnení sa tu objavia, keď nakupujúci použijú vaše množstevné úrovne.",
  "chart.aria": "Uplatnenia zliav za posledných 30 dní",

  "promotions.title": "Akcie",
  "promotions.introPaid":
    "Zvýšte hodnotu objednávky nad rámec množstevných zliav. Každý typ sa automaticky synchronizuje s pokladňou — nakupujúci uvidia ponuku na stránke produktu po uložení vloženia témy.",
  "promotions.introFree":
    "Zahrnuté je kúpte jeden, druhý zadarmo, darčeky, mix and match a často kupované spolu. Nakupujúci vyberajú každý diel mix and match na stránke produktu. Zostavovače balíkov sa odomknú v pláne Pro.",
  "promotions.count": "{count} akcia",
  "promotions.count_other": "{count} akcií",
  "promotions.live": "{count} aktívnych",
  "promotions.bogo": "Kúpte jeden, druhý zadarmo",
  "promotions.bogoShort": "Zadarmo",
  "promotions.bogoDesc":
    "Kúpte X a získajte Y zadarmo alebo so zľavou — klasický množstevný upsell.",
  "promotions.bogoExample": "Kúpte 1, získajte 1 zadarmo",
  "promotions.gifts": "Darčeky zadarmo",
  "promotions.giftsShort": "Darčeky",
  "promotions.giftsDesc":
    "Odmeňte košíky, ktoré dosiahnu prah útraty alebo množstva, produktom zadarmo.",
  "promotions.giftsExample": "Darček od $50",
  "promotions.mix": "Mix and match",
  "promotions.mixShort": "Mix",
  "promotions.mixDesc":
    "Keď nakupujúci zvolí Kúpte 2 alebo viac, vyberie každý diel z vybraných produktov alebo kolekcií. Zľava sa uplatní pri pokladni.",
  "promotions.mixExample": "Ľubovoľné 3, zľava 15 %",
  "promotions.builder": "Zostavovač balíkov",
  "promotions.builderShort": "Zostavovač",
  "promotions.builderDesc":
    "Viackrokové sady so sprievodcom (vyberte základ, doplnky, extra) s cenou balíka.",
  "promotions.builderExample": "Vyberte sadu, ušetrite 10 %",
  "promotions.fbt": "Často kupované spolu",
  "promotions.fbtShort": "Spolu",
  "promotions.fbtDesc":
    "Upselly na stránke produktu, ktoré zlacnia doplnkové položky kúpené spolu.",
  "promotions.fbtExample": "Doplnok so zľavou 10 %",
  "promotions.locked":
    "Tento typ akcie je súčasťou plánu {plan}. Váš aktuálny plán je {current}.",
  "promotions.deleteConfirm":
    'Odstrániť „{title}“? Túto akciu nemožno vrátiť.',
  "promotions.synced": " · synchronizované pri pokladni",
  "promotions.pending": " · synchronizácia pokladne čaká",
  "promotions.newTitle": "Nová {label}",
  "promotions.details": "Podrobnosti ponuky",
  "promotions.name": "Názov",
  "promotions.getProducts": "Produkty na získanie",
  "promotions.giftProducts": "Darčekové produkty",
  "promotions.recommended": "Odporúčané produkty",
  "promotions.rules": "Pravidlá",
  "promotions.buyQty": "Množstvo na nákup",
  "promotions.getQty": "Množstvo na získanie",
  "promotions.getDiscount": "Zľava na získanie",
  "promotions.free": "Zadarmo",
  "promotions.pctOff": "Percentuálna zľava",
  "promotions.fixedOff": "Zľava pevnou sumou",
  "promotions.discountValue": "Hodnota zľavy",
  "promotions.sameProduct": "Rovnaký produkt",
  "promotions.sameYes": "Áno (rovnaký produkt)",
  "promotions.sameNo": "Nie (iné produkty na získanie)",
  "promotions.minSubtotal": "Minimálny medzisúčet (USD)",
  "promotions.minQty": "Minimálne množstvo",
  "promotions.giftQty": "Množstvo darčeka",
  "promotions.autoAdd": "Automaticky pridať darček",
  "promotions.autoNo": "Nie — zákazník vyberá",
  "promotions.autoYes": "Áno — pridať automaticky",
  "promotions.minItems": "Minimálny počet položiek",
  "promotions.discountType": "Typ zľavy",
  "promotions.percentage": "Percento",
  "promotions.fixedAmount": "Pevná suma",
  "promotions.steps": "Kroky",
  "promotions.bundleDiscountType": "Typ zľavy balíka",
  "promotions.headline": "Titulok",
  "promotions.requireAll": "Vyžadovať všetky odporúčané",
  "promotions.summaryBuyGet": "Kúpte {buy}, získajte {get} {deal}",
  "promotions.summaryGiftOver": "Darček od ${amount}",
  "promotions.summaryGiftAt": "Darček od {count} položiek",
  "promotions.summaryGift": "Darčeková ponuka",
  "promotions.summaryMix": "Ľubovoľné {count}+ · {off}",
  "promotions.summaryBuilder": "{count} krokov · {off}",
  "promotions.summaryFbt": "{count} upsellov · {off}",
  "promotions.back": "← Späť",
  "promotions.createTitle": "Vytvoriť {label}",
  "promotions.editTitle": "Upraviť {label}",
  "promotions.dealFree": "zadarmo",
  "promotions.dealPct": "zľava {value} %",
  "promotions.dealAmt": "zľava ${value}",
  "promotions.backTo": "← Späť na {label}",
  "promotions.allPromotions": "← Všetky akcie",
  "promotions.syncHelp":
    "Aktívne ponuky {label} sa synchronizujú so Shopify cez funkciu zliav BundleStack. {description}",
  "promotions.anchorProducts": "Hlavné produkty",
  "promotions.productsHelp": "Produkty zahrnuté v tejto akcii.",
  "promotions.mixTargeting": "Položky mix and match",
  "promotions.mixTargetingHelp":
    "Nakupujúci vyberajú každý diel z konkrétnych produktov, ľubovoľnej kolekcie alebo kolekcií, ktoré zvolíte.",
  "promotions.anyCollection": "Ľubovoľná kolekcia",
  "promotions.anyCollectionHelp":
    "Nakupujúci vyberie kolekciu, do ktorej tento produkt patrí, a potom produkty z tejto kolekcie.",
  "promotions.productsHelpGift":
    "Voliteľné kvalifikujúce produkty. Nechajte prázdne, aby sa uplatnilo v celom obchode po dosiahnutí prahov.",
  "promotions.productsHelpFbt":
    "Produkty, kde sa má zobraziť upsell často kupované spolu.",
  "promotions.getProductsHelp":
    "Produkty, ktoré nakupujúci získa so zľavou, keď je splnená podmienka nákupu.",
  "promotions.giftProductsHelp":
    "Produkty udelené, keď košík dosiahne prah.",
  "promotions.recommendedHelp":
    "Doplnkové položky so zľavou pri nákupe s hlavným produktom.",
  "promotions.browseGet": "Prehliadať produkty na získanie",
  "promotions.browseGift": "Prehliadať darčekové produkty",
  "promotions.browseRecommended": "Prehliadať odporúčané produkty",
  "promotions.dangerBody": "Natrvalo odstrániť túto ponuku {label}.",
  "promotions.deleteOffer": "Odstrániť ponuku",
  "promotions.emptyTitle": "Zatiaľ žiadne {label}",
  "promotions.deleteAllTitle": "Odstrániť všetky ponuky {label}?",
  "promotions.deleteAllA11y": "Potvrdiť odstránenie všetkých ponúk {label}",
  "promotions.deleteAllBody":
    "Tým sa natrvalo odstráni {count} ponúk.",
  "promotions.defaultSteps":
    'Predvolené kroky: „Vyberte základ“ a „Pridajte extra“. Výber produktov v jednotlivých krokoch príde neskôr.',
  "promotions.newName": "Nová {label}",

  "coupons.title": "Kupóny",
  "coupons.locked":
    "Kupóny sú súčasťou plánu {plan}. Váš aktuálny plán je {current}.",
  "coupons.create": "Vytvoriť kupón",
  "coupons.intro":
    "Kódy pri pokladni na percentuálnu alebo pevnú zľavu. Nakupujúci zadajú kód pri pokladni — ide o zľavové kódy Shopify, nie o zostatky darčekových kariet.",
  "coupons.emptyTitle": "Vytvorte prvý kód",
  "coupons.emptyBody":
    "Skúste niečo, čo si nakupujúci zapamätajú, napríklad SAVE10 na zľavu 10 %, alebo pevnú sumu ako kredit pri pokladni.",
  "coupons.noCodes": "Zatiaľ žiadne kódy",
  "coupons.deleteAllTitle": "Odstrániť všetky kupóny?",
  "coupons.deleteAllA11y": "Potvrdiť odstránenie všetkých kupónov",
  "coupons.deleteAllBody":
    "Tým sa natrvalo odstráni {count} kupónov a odstránia sa synchronizované zľavové kódy Shopify.",
  "coupons.deleteConfirm":
    'Odstrániť „{title}“ ({code})? Synchronizovaný zľavový kód Shopify sa odstráni.',
  "coupons.synced": "Synchronizované so Shopify",
  "coupons.notSynced": "Zatiaľ nesynchronizované",
  "coupons.details": "Podrobnosti kupónu",
  "coupons.name": "Názov",
  "coupons.code": "Kód",
  "coupons.discount": "Zľava",
  "coupons.type": "Typ",
  "coupons.pctOff": "Percentuálna zľava",
  "coupons.fixedOff": "Zľava pevnou sumou",
  "coupons.limits": "Limity a plán",
  "coupons.usageLimit": "Celkový limit použití",
  "coupons.oncePer": "Raz na zákazníka",
  "coupons.starts": "Začína",
  "coupons.ends": "Končí",
  "coupons.summary": "Súhrn",
  "coupons.usage": "Použitie",
  "coupons.status": "Stav",
  "coupons.danger": "Nebezpečná zóna",
  "coupons.back": "← Späť na kupóny",
  "coupons.createTitle": "Vytvoriť kupón",
  "coupons.editTitle": "Upraviť kupón",
  "coupons.discountHelp":
    "Percentuálne kupóny znížia košík o percento. Kupóny s pevnou sumou fungujú ako kredit pri pokladni (synchronizované ako zľavový kód Shopify — nie ako zostatok darčekovej karty Shopify).",
  "coupons.percent": "Percento",
  "coupons.amountUsd": "Suma (USD)",
  "coupons.unlimited": "Neobmedzené",
  "coupons.usageTotal": "Celkom {count}",
  "coupons.oncePerSuffix": " · raz na zákazníka",
  "coupons.dangerBody":
    "Natrvalo odstrániť tento kupón a jeho zľavový kód Shopify.",
  "coupons.namePlaceholder": "Letný výpredaj",
  "coupons.defaultTitle": "Uvítacia zľava",
  "coupons.lockedBanner":
    "Kupóny sú súčasťou plánu {plan}. Váš aktuálny plán je {current}.",

  "billing.title": "Fakturácia a odinštalácia",
  "billing.hosted":
    "Zmeny plánu používajú hostovanú stránku plánov Shopify. Otvorte Podporu nižšie a schváľte poplatok $2/mesiac v administrácii Shopify.",
  "billing.intro":
    "Aplikácia je zadarmo. Pridajte zákaznícku podporu za $2/mesiac, účtovanú cez Shopify v 30-dňovom cykle. Zrušiť môžete kedykoľvek.",
  "billing.current": "Aktuálny plán",
  "billing.plan": "Plán",
  "billing.monthly": "Mesačná cena",
  "billing.redemptions": "Uplatnenia zliav",
  "billing.subscription": "Predplatné Shopify",
  "billing.active": "Aktívne: {name}",
  "billing.plans": "Cenové plány",
  "billing.plansIntro":
    "Zadarmo zahŕňa množstevné zľavy, kúpte jeden druhý zadarmo, darčeky, mix and match, upselly na stránke produktu a kupóny. Plán Pro odomkne zostavovače balíkov a e-mailovú pomoc — schváľte poplatok $2/mesiac v Shopify. Na Zadarmo sa môžete kedykoľvek vrátiť bez novej inštalácie.",
  "billing.how": "Ako funguje fakturácia",
  "billing.howFree":
    "Zadarmo zahŕňa neobmedzené množstevné ponuky, kúpte jeden druhý zadarmo a darčeky, mix and match, upselly na stránke produktu, kupóny, widget témy a štítky na fotkách a automatické zľavy Shopify",
  "billing.howPro":
    "Pro stojí $2/mesiac a pridáva zostavovače balíkov a e-mailovú zákaznícku podporu — schváľte poplatok v Shopify (neúčtuje sa automaticky)",
  "billing.howReturn": "Na Zadarmo sa môžete kedykoľvek vrátiť z tejto stránky",
  "billing.howRedemptions":
    "Uplatnenia zliav sa počítajú zo synchronizovaných automatických zliav Shopify",
  "billing.howUninstall": "Odinštalácia okamžite zastaví nové poplatky",
  "billing.uninstall": "Záruka čistej odinštalácie",
  "billing.uninstallBody":
    "Keď odinštalujete BundleStack, automaticky odstránime všetky pravidlá zliav vytvorené aplikáciou. Nastavenie ponúk sa krátko uchová pre prípadnú novú inštaláciu a potom sa zmaže, keď Shopify odošle požiadavku na výmaz údajov obchodu (do 48 hodín).",
  "billing.deleted": "✓ Všetky automatické zľavy BundleStack sú odstránené",
  "billing.erased":
    "✓ Údaje ponúk sa zmažú webhookom shop/redact od Shopify",
  "billing.openTheme": "Otvoriť editor témy",
  "billing.choose": "Vybrať {plan}",
  "billing.downgrade": "Vrátiť sa na Zadarmo",
  "billing.currentBadge": "Aktuálny plán",
  "billing.freeCap":
    "Množstevné zľavy, kúpte jeden druhý zadarmo, darčeky, mix and match, upselly na stránke produktu a kupóny",
  "billing.proCap":
    "Zostavovače balíkov a e-mailová podpora",
  "billing.freeF0": "Neobmedzené množstevné ponuky, kúpte jeden druhý zadarmo a darčeky",
  "billing.freeF1": "Mix and match s výberom dielov na stránke produktu",
  "billing.freeF2": "Zľavové kódy pri pokladni (kupóny)",
  "billing.freeF3": "Widget témy na stránke produktu a štítky na fotkách",
  "billing.freeF4": "Automatická synchronizácia zliav Shopify",
  "billing.freeF5": "Monitor stavu obchodu",
  "billing.proF0": "Všetko zo Zadarmo",
  "billing.proF1":
    "Zostavovače balíkov",
  "billing.proF2": "E-mailová zákaznícka podpora",
  "billing.proF3": "E-mailová zákaznícka podpora",

  "support.title": "Podpora",
  "support.thanks":
    "Ďakujeme — vašu správu sme prijali. Ak bude treba odpovedať, použijeme e-mail z vášho zamestnaneckého účtu Shopify.",
  "support.account": "Váš účet Shopify",
  "support.store": "Obchod: {shop}",
  "support.signedIn": "Prihlásení ako: {name}",
  "support.replies":
    "Odpovede idú na e-mail z vášho zamestnaneckého účtu Shopify — ten istý, ktorým sa prihlasujete do administrácie Shopify.",
  "support.send": "Odoslať správu",
  "support.subject": "Predmet",
  "support.subjectPh": "Stručný opis problému",
  "support.message": "Správa",
  "support.messagePh":
    "Uveďte kroky na reprodukciu, názov ponuky a čo ste očakávali.",
  "support.privacyNote":
    "Neuvádzajte mená zákazníkov, e-maily ani podrobnosti objednávok. Na ďalšiu komunikáciu používame váš prihlasovací e-mail Shopify — samostatná adresa podpory nie je potrebná.",
  "support.sendBtn": "Odoslať správu",
  "support.locked":
    "E-mailová zákaznícka podpora je súčasťou plánu Pro za $2/mesiac spolu so zostavovačmi balíkov. Množstevné zľavy, kúpte jeden druhý zadarmo, darčeky, mix and match, upselly na stránke produktu a kupóny ostávajú v Zadarmo.",
  "support.faq": "Časté otázky",
  "support.faqDiscount": "Zľava nie je pri pokladni?",
  "support.faqDiscountBody":
    " Overte, že ponuka je Aktívna, produkt je zahrnutý a množstvo v košíku spĺňa minimum úrovne.",
  "support.faqWidget": "Chýba widget?",
  "support.faqWidgetBody":
    " Editor témy → šablóna produktu → pridajte blok BundleStack. Skontrolujte stav obchodu na Prehľade.",
  "support.faqUninstall": "Odinštalovávate?",
  "support.faqUninstallBody":
    " Zľavy a údaje ponúk sa automaticky odstránia, keď aplikáciu odinštalujete.",
  "support.required": "Predmet a správa sú povinné.",
  "support.proOnly":
    "Zákaznícka podpora je súčasťou plánu Pro ($2/mesiac).",

  "connect.title": "Pripojiť AI asistentov",
  "connect.planNote":
    "MCP je v Zadarmo pre množstevné zľavy, kúpte jeden druhý zadarmo, darčeky, mix and match, často kupované spolu a kupóny. Zostavovače balíkov ostávajú v Pro.",
  "connect.urlHeading": "URL servera MCP",
  "connect.urlBody":
    "Pridajte túto vzdialenú URL MCP v Claude, ChatGPT alebo Cursor. Pripojenie je viazané na obchod a používa prihlásenie Shopify alebo token z tejto stránky.",
  "connect.shop": "Pripojený obchod: {shop}",
  "connect.tokenHeading": "Token pripojenia",
  "connect.tokenBody":
    "Vytvorte token pre aplikácie, ktoré používajú hlavičku Bearer. Skopírujte ho teraz — BundleStack ukladá len hash.",
  "connect.tokenOnce": "Skopírujte tento token teraz. Znova sa nezobrazí.",
  "connect.tokenName": "Názov tokenu",
  "connect.tokenNamePlaceholder": "Claude na mojom notebooku",
  "connect.createToken": "Vytvoriť token",
  "connect.oauthHeading": "Pripojiť prihlásením Shopify",
  "connect.oauthBody":
    "Aplikácie, ktoré podporujú vzdialené MCP OAuth, môžu otvoriť URL vyššie a prihlásiť sa cez Shopify. Vkladanie tokenu nie je potrebné.",
  "connect.stepClaude":
    "Claude: Nastavenia → Konektory → Pridať vlastný konektor → vložte URL MCP a dokončite prihlásenie Shopify.",
  "connect.stepChatgpt":
    "ChatGPT: Nastavenia → Konektory → pridajte vzdialený server MCP s URL vyššie.",
  "connect.stepCursor":
    "Cursor: pridajte server MCP s URL a tokenom Authorization Bearer z tejto stránky.",
  "connect.toolsHeading": "Čo môžu asistenti robiť",
  "connect.toolsBody":
    "Asistenti môžu vypisovať a upravovať ponuky BundleStack tohto obchodu. Zápisy, ktoré menia živé zľavy, najprv požiadajú o potvrdenie.",
  "connect.toolsRead":
    "Čítanie: výpis a detail ponúk, akcií a kupónov; plán; stav obchodu; stav synchronizácie.",
  "connect.toolsWrite":
    "Zápis: vytvoriť alebo aktualizovať množstevné ponuky, kúpte jeden druhý zadarmo, mix and match, darčeky, často kupované spolu a kupóny; pozastaviť alebo aktivovať ich.",
  "connect.toolsPro": "Nástroje zostavovača balíkov vyžadujú plán Pro.",
  "connect.connectedHeading": "Aktívne pripojenia",
  "connect.connectedEmpty": "Zatiaľ nie sú pripojení žiadni AI asistenti.",
  "connect.revoke": "Odvolať",
};

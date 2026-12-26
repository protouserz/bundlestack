import type { Messages } from "./en";

export const nl: Messages = {
  "nav.dashboard": "Overzicht",
  "nav.offers": "Aanbiedingen",
  "nav.promotions": "Promoties",
  "nav.coupons": "Coupons",
  "nav.connect": "Verbinden",
  "nav.billing": "Facturering",
  "nav.support": "Ondersteuning",

  "footer.helpTrust": "Help en vertrouwen",
  "footer.support": "Ondersteuning",
  "footer.privacy": "Privacybeleid",

  "common.loading": "Laden",
  "common.save": "Opslaan",
  "common.saving": "Opslaan…",
  "common.cancel": "Annuleren",
  "common.delete": "Verwijderen",
  "common.create": "Maken",
  "common.edit": "Bewerken",
  "common.dismiss": "Sluiten",
  "common.pro": "Pro",
  "common.free": "Gratis",
  "common.tryToFix": "Proberen te herstellen",
  "common.fixing": "Herstellen…",
  "common.manage": "Beheren",
  "common.view": "Bekijken",
  "common.upgradeToPro": "Upgraden naar Pro",
  "common.deleteAll": "Alles verwijderen",
  "common.currentPlan": "Huidig plan",
  "common.yes": "Ja",
  "common.no": "Nee",
  "common.actions": "Acties",

  "status.active": "Actief",
  "status.draft": "Concept",
  "status.paused": "Gepauzeerd",
  "status.activeHelpOffer":
    "De aanbieding is actief en beschikbaar voor klanten.",
  "status.draftHelpOffer":
    "De aanbieding is opgeslagen, maar kortingen zijn nog niet gesynchroniseerd.",
  "status.pausedHelpOffer":
    "De aanbieding is gepauzeerd en kortingen worden verwijderd.",
  "status.activeHelpPromo":
    "De aanbieding is live voor shoppers en synchroniseert met de Shopify Discount Function.",
  "status.draftHelpPromo":
    "Opgeslagen in BundleStack, maar nog niet aangeboden aan shoppers.",
  "status.pausedHelpPromo":
    "Verborgen voor shoppers tot je de aanbieding opnieuw activeert.",
  "status.activeHelpCoupon":
    "De code is live in Shopify en klanten kunnen die bij het afrekenen inwisselen.",
  "status.draftHelpCoupon":
    "Opgeslagen in BundleStack, maar nog niet gesynchroniseerd met Shopify.",
  "status.pausedHelpCoupon":
    "Verwijdert de Shopify-kortingscode tot je die opnieuw activeert.",

  "dashboard.title": "Overzicht",
  "dashboard.offerLive": "Je aanbieding is live",
  "dashboard.customizeOffer": "Aanbieding aanpassen",
  "dashboard.createOffer": "Aanbieding maken",
  "dashboard.showOnProductPages": "Tonen op productpagina’s",
  "dashboard.reportingPeriod": "Rapportageperiode: {range}",
  "dashboard.promotionsAndCoupons": "Promoties en coupons",
  "dashboard.promotionsPaid":
    "BOGO, gratis cadeaus, mix and match, bundelbouwers, vaak samen gekocht en kortingscodes bij het afrekenen.",
  "dashboard.promotionsFree":
    "BOGO, gratis cadeaus, mix and match, vaak samen gekocht en kortingscodes bij het afrekenen zijn inbegrepen. Shoppers kiezen elk mix-and-matchstuk op de productpagina. Bundelbouwers ontgrendel je met Pro.",
  "dashboard.refreshStats": "Inwisselstatistieken vernieuwen",
  "dashboard.planLine": "Huidig plan: ",
  "dashboard.perMonth": " · ${price}/mnd",
  "dashboard.freeTier": " · Gratis plan",
  "dashboard.viewBilling": "Factureringsgegevens bekijken",
  "dashboard.systemChecks": "Systeemcontroles",

  "metrics.activeOffers": "Actieve aanbiedingen",
  "metrics.totalConfigured": "{count} in totaal geconfigureerd",
  "metrics.discountRedemptions": "Kortingsinwisselingen",
  "metrics.redemptionsSynced": "Gesynchroniseerd vanuit automatische Shopify-kortingen",
  "metrics.redemptionsEmpty": "Wordt bijgewerkt wanneer shoppers je staffels gebruiken",
  "metrics.storeHealth": "Winkelstatus",
  "metrics.healthGood": "Goed",
  "metrics.healthAttention": "Aandacht nodig",
  "metrics.healthCritical": "Actie vereist",
  "metrics.allOperational": "Alle systemen werken",
  "metrics.reviewChecks": "Bekijk de systeemcontroles hieronder",

  "setup.heading": "Maak het van jou",
  "setup.subtitle":
    "De standaardaanbieding is al live bij het afrekenen. Wijzig eerst producten en percentages en toon daarna optioneel de widget op productpagina’s.",
  "setup.changeProductsTitle": "Producten en kortingen wijzigen",
  "setup.changeProductsBody":
    "Bij het afrekenen gelden al Koop 2 bespaar 10% en Koop 3 bespaar 15% op elk product. Kies specifieke producten, wijzig de percentages of schakel over naar BOGO.",
  "setup.showWidgetTitle": "Toon dit op productpagina’s",
  "setup.showWidgetBody":
    "Afrekenen werkt al. Eén keer Opslaan in de thema-editor zet de widget boven In winkelwagen. Kop en kleuren staan in de blokinstellingen.",
  "setup.confirmTitle": "Controleren op een live product",
  "setup.confirmBodyNamed":
    "Open {title} nadat je het thema hebt opgeslagen. Dezelfde widget zou boven In winkelwagen moeten verschijnen.",
  "setup.confirmBody":
    "Open een willekeurig product nadat je het thema hebt opgeslagen. Dezelfde widget zou boven In winkelwagen moeten verschijnen.",
  "setup.previewLive": "Voorbeeld op een live product",
  "setup.createTitle": "Een aanbieding maken",
  "setup.createBody":
    "Stel staffels Koop 2 / Koop 3 in of een koop-één-krijg-één-gratisdeal, en zet de aanbieding daarna op Actief.",
  "setup.showOffersTitle": "Aanbiedingen tonen op productpagina’s",
  "setup.showOffersBody":
    "Afrekenen werkt al zodra een aanbieding actief is. Eén keer Opslaan in de thema-editor zet de widget op productpagina’s.",

  "theme.liveOnProductPages": "Live op productpagina’s",
  "theme.liveAtCheckout": "Staffelkortingen zijn live bij het afrekenen",
  "theme.embedOn":
    "{name} is actief in je gepubliceerde thema. Kortingen bij het afrekenen en de widget op de productpagina staan beide aan. Wijzig producten, percentages of widgetkleuren wanneer je wilt.",
  "theme.embedOff":
    "Koop 2 bespaar 10% en Koop 3 bespaar 15% gelden al bij het afrekenen op elk product. Shoppers voeren geen code in. Wijzig producten of percentages wanneer je wilt.",
  "theme.optionalWidget":
    "Optioneel: toon dezelfde aanbieding op productpagina’s. Schakel {name} in de thema-editor in om kop en kleuren in te stellen en klik daarna op Opslaan.",
  "theme.previewNamedOn": "Voorbeeld van {title} op een productpagina.",
  "theme.previewLiveWidget": "Voorbeeld van de live widget op de productpagina.",
  "theme.previewNamedCheckout":
    "Voorbeeld van {title} — dit is al wat het afrekenen kort.",
  "theme.previewInsideApp":
    "Voorbeeld in de app. Het afrekenen gebruikt deze staffels al.",
  "theme.previewAria": "Voorbeeld van hoeveelheidsaanbiedingen",
  "theme.openLiveProduct": "Live product openen",
  "theme.blockFallback": "BundleStack-aanbiedingen",

  "health.activeOffers": "Actieve aanbiedingen",
  "health.activeOffersOk": "{count} actieve aanbieding(en) geconfigureerd.",
  "health.activeOffersNone":
    "Geen actieve aanbiedingen. Maak er een en zet de status op Actief.",
  "health.createOffer": "Aanbieding maken",
  "health.shopifyDiscounts": "Shopify-kortingen",
  "health.discountsOk": "Alle actieve aanbiedingen hebben gekoppelde kortingsregels.",
  "health.discountsMissing":
    "{count} actieve aanbieding(en) missen gesynchroniseerde kortingen.",
  "health.syncDiscounts": "Kortingen synchroniseren",
  "health.verification": "Kortingsverificatie",
  "health.verificationOk": "Alle kortingsregels zijn geverifieerd in Shopify.",
  "health.verificationMissing": "{count} korting(en) ontbreken in Shopify.",
  "health.recreate": "Kortingen opnieuw aanmaken",
  "health.storefrontApi": "Storefront-API",
  "health.storefrontOk": "App-proxy geconfigureerd op /apps/bundlestack/offers",
  "health.ok": "ok",
  "health.warning": "waarschuwing",
  "health.error": "fout",

  "offers.title": "Aanbiedingen",
  "offers.create": "Aanbieding maken",
  "offers.intro":
    "Staffelkortingen en koop-één-krijg-één-aanbiedingen stimuleren shoppers om meer te kopen — automatisch gesynchroniseerd als Shopify-kortingen bij het afrekenen.",
  "offers.emptyHeading": "Nog geen aanbiedingen",
  "offers.emptyBody":
    'Maak een staffelaanbieding — bijv. "Koop 2, bespaar 10%" — of een koop-één-krijg-één-gratisdeal, en wijs die toe aan producten of collecties.',
  "offers.count": "{count} aanbieding",
  "offers.count_other": "{count} aanbiedingen",
  "offers.deleteAllTitle": "Alle aanbiedingen verwijderen?",
  "offers.deleteAllA11y": "Verwijderen van alle aanbiedingen bevestigen",
  "offers.deleteAllBody":
    "Dit verwijdert {count} aanbieding(en) permanent en haalt alle gesynchroniseerde Shopify-kortingen weg. Deze actie kan niet ongedaan worden gemaakt.",
  "offers.edit": "Aanbieding bewerken",
  "offers.editTitle": "Aanbieding bewerken",
  "offers.createTitle": "Aanbieding maken",
  "offers.back": "← Terug naar aanbiedingen",
  "offers.details": "Aanbiedingsdetails",
  "offers.name": "Naam van de aanbieding",
  "offers.namePlaceholder": "Volumekortingsaanbieding",
  "offers.type": "Type aanbieding",
  "offers.typeQuantity": "Hoeveelheidskorting",
  "offers.typeBogo": "Koop één, krijg één gratis",
  "offers.products": "Producten",
  "offers.productsHelp":
    "Pas deze aanbieding toe op de hele catalogus, specifieke producten of collecties. Collectieaanbiedingen omvatten later toegevoegde producten.",
  "offers.allProducts": "Alle producten",
  "offers.allProductsBogo":
    "Shoppers krijgen het gratis artikel bij elk product wanneer ze de vereiste hoeveelheid kopen.",
  "offers.allProductsQty":
    "Shoppers zien de staffels Koop 2 / Koop 3 op elke productpagina.",
  "offers.specificProducts": "Specifieke producten",
  "offers.collections": "Collecties",
  "offers.collectionsHelp":
    "Shoppers zien deze aanbieding op elk product in de geselecteerde collecties. Ze kunnen verschillende producten uit die collecties mixen om Koop 2 of hoger te bereiken. Nieuwe producten die later worden toegevoegd, worden automatisch meegenomen.",
  "offers.browse": "Producten bekijken",
  "offers.browseCollections": "Collecties bekijken",
  "offers.bogoSection": "Koop één, krijg één",
  "offers.tiersSection": "Hoeveelheidsstaffels",
  "offers.bogoHelp":
    "De goedkoopste overeenkomende eenheden zijn gratis zodra de shopper de vereiste hoeveelheid van hetzelfde product koopt.",
  "offers.tiersHelp": "Stel de hoeveelheidsstaffels en de toe te passen korting in.",
  "offers.buy": "Koop",
  "offers.getFree": "Krijg gratis",
  "offers.minQty": "Minimumhoeveelheid",
  "offers.discount": "Korting",
  "offers.removeTier": "Staffel {n} verwijderen",
  "offers.remove": "Verwijderen",
  "offers.addTier": "Staffel toevoegen",
  "offers.summary": "Samenvatting",
  "offers.deal": "Deal",
  "offers.redemptions": "Inwisselingen",
  "offers.discountsSynced": "Kortingen gesynchroniseerd",
  "offers.status": "Status",
  "offers.danger": "Gevarenzone",
  "offers.dangerBody":
    "Verwijder deze aanbieding permanent en haal de Shopify-kortingen weg.",
  "offers.productCount": "{count} product",
  "offers.productCount_other": "{count} producten",
  "offers.collectionCount": "{count} collectie",
  "offers.collectionCount_other": "{count} collecties",
  "offers.tierCount": "{count} staffel",
  "offers.tierCount_other": "{count} staffels",
  "offers.tiersRedemptions":
    "{tiers} staffel(s) · {uses} inwisselingen",
  "offers.syncedToShopify": " · gesynchroniseerd met Shopify",
  "offers.buyPlusOff": "Koop {qty}+ → {off}",
  "offers.buyQty": "Koop {qty}+",
  "offers.pctOff": "{value}% korting",
  "offers.amtOff": "${value} korting",
  "offers.redemptionsCount": "{count} inwisselingen",
  "offers.synced": "Gesynchroniseerd met Shopify",
  "offers.notSynced": "Nog niet gesynchroniseerd",
  "offers.deleteConfirm":
    '"{title}" verwijderen? De gesynchroniseerde Shopify-kortingen worden verwijderd.',
  "offers.mixed": "Gemengd",
  "offers.percentage": "Percentage",
  "offers.fixedAmount": "Vast bedrag",
  "offers.bogo": "BOGO",
  "offers.quantityBreak": "Staffelkorting",
  "offers.upToPct": "Tot {value}% korting",
  "offers.upToAmt": "Tot ${value} korting",

  "widget.look": "Uiterlijk van de widget",
  "widget.lookHelp":
    "Kop en kleuren voor de widget op de productpagina. Thema volgen gebruikt de knoppen en tekst van je winkel. Kortingen bij het afrekenen blijven hetzelfde.",
  "widget.presets": "Uiterlijkvoorinstellingen",
  "widget.heading": "Kop",
  "widget.matchTheme": "Thema volgen",
  "widget.emerald": "Smaragd",
  "widget.navy": "Marineblauw",
  "widget.liveTheme":
    "Live productpagina’s gebruiken de kleuren van In winkelwagen en de tekst uit je thema. Het voorbeeld hieronder is een illustratie.",
  "widget.themeNote": "Kleuren volgen je live thema.",
  "widget.preview": "Voorbeeld",
  "widget.accent": "Accent",
  "widget.background": "Achtergrond",
  "widget.text": "Tekst",
  "widget.selectedRow": "Geselecteerde rij",
  "widget.colorAria": "Kleur {label}",
  "widget.layout": "Staffelindeling",
  "widget.layoutHelp":
    "Toon staffels als verticale lijst, een horizontale rij die afbreekt, of een afbrekend raster van even brede staffels.",
  "widget.layoutStack": "Verticale lijst",
  "widget.layoutRow": "Horizontale rij",
  "widget.layoutWrap": "Horizontaal afbreken",
  "widget.previewQty": "Aantal",
  "widget.previewAtc": "In winkelwagen",
  "widget.placement": "Plaatsing",
  "widget.placementHelp":
    "Waar de widget op de productpagina staat. Onder de prijs houdt hem boven de hoeveelheidskiezer en In winkelwagen.",
  "widget.placementTheme": "Positie in de thema-editor",
  "widget.placementAfterPrice": "Onder de prijs, boven In winkelwagen",
  "widget.placementBeforeAtc": "Direct boven In winkelwagen",
  "billing.switchFree": "Overschakelen naar Gratis",
  "billing.changeInShopify": "Wijzigen naar {plan} in Shopify",
  "billing.upgradeTo": "Upgraden naar {plan}",
  "billing.downgradeTo": "Downgraden naar {plan}",
  "billing.perMonth": "/ maand",
  "billing.cancelPaid": "Betaald abonnement opzeggen",
  "billing.approvePending":
    "Keur het plan {plan} ({price}/mnd) goed in Shopify om facturering te activeren. Je huidige plan blijft {current} tot de goedkeuring is voltooid.",
  "billing.approveInShopify": "{plan} goedkeuren in Shopify",
  "billing.testMode":
    "Testfacturering staat aan voor deze winkel — kosten verschijnen als testabonnementen tot je de app in een live winkel installeert.",
  "billing.removeTheme": "Themablok verwijderen:",

  "storefront.heading": "Koop meer, bespaar meer",
  "storefront.buy": "Koop {qty}",
  "storefront.buyGetFree": "Koop {buy}, krijg {get} gratis",
  "storefront.buySave": "Koop {qty}, bespaar {saving}",
  "storefront.free": "Gratis",
  "storefront.savePercent": "Bespaar {value}%",
  "storefront.saveAmount": "Bespaar {value}",
  "storefront.each": "per stuk",
  "storefront.unitEach": "{price} per stuk",

  "picker.search": "Producten zoeken",
  "picker.searchCollections": "Collecties zoeken",
  "picker.empty":
    "Geen producten geselecteerd. Klik op bekijken om producten voor deze aanbieding te kiezen.",
  "picker.emptyCollections":
    "Geen collecties geselecteerd. Klik op bekijken om collecties voor deze aanbieding te kiezen.",
  "picker.included": "Inbegrepen in aanbieding",
  "picker.remove": "{title} verwijderen",

  "table.recent": "Recente aanbiedingen",
  "table.empty": "Nog geen aanbiedingen. ",
  "table.createFirst": "Maak je eerste aanbieding",
  "table.offerName": "Naam van de aanbieding",
  "table.status": "Status",
  "table.products": "Producten",
  "table.discountType": "Kortingstype",
  "table.created": "Aangemaakt",
  "table.redemptions": "Inwisselingen",
  "table.edit": "Bewerken",
  "table.viewAll": "Alle aanbiedingen bekijken",

  "top.title": "Best presterende aanbiedingen",
  "top.empty": "Maak een aanbieding om hier de prestaties te zien.",
  "top.uses": "{count} keer gebruikt",

  "chart.title": "Kortingsinwisselingen in de tijd",
  "chart.empty":
    "Inwisselaantallen verschijnen hier zodra shoppers je staffels gebruiken.",
  "chart.aria": "Kortingsinwisselingen van de afgelopen 30 dagen",

  "promotions.title": "Promoties",
  "promotions.introPaid":
    "Verhoog de orderwaarde verder dan staffelkortingen. Elk type synchroniseert automatisch met het afrekenen — shoppers zien de deal op de productpagina nadat je de thema-inbedding hebt opgeslagen.",
  "promotions.introFree":
    "BOGO, gratis cadeaus, mix and match en vaak samen gekocht zijn inbegrepen. Shoppers kiezen elk mix-and-matchstuk op de productpagina. Bundelbouwers ontgrendel je met Pro.",
  "promotions.count": "{count} promotie",
  "promotions.count_other": "{count} promoties",
  "promotions.live": "{count} live",
  "promotions.bogo": "BOGO",
  "promotions.bogoShort": "BOGO",
  "promotions.bogoDesc":
    "Koop X, krijg Y gratis of met korting — klassieke volume-upsell.",
  "promotions.bogoExample": "Koop 1, krijg 1 gratis",
  "promotions.gifts": "Gratis cadeaus",
  "promotions.giftsShort": "Cadeaus",
  "promotions.giftsDesc":
    "Beloon winkelwagens die een bestedings- of hoeveelheidsdrempel halen met een gratis product.",
  "promotions.giftsExample": "Gratis cadeau vanaf $50",
  "promotions.mix": "Mix & match",
  "promotions.mixShort": "Mix",
  "promotions.mixDesc":
    "Nadat shoppers Koop 2 of meer kiezen, kiezen ze elk stuk uit de geselecteerde producten of collecties. De korting geldt bij het afrekenen.",
  "promotions.mixExample": "Willekeurige 3, 15% korting",
  "promotions.builder": "Bundelbouwer",
  "promotions.builderShort": "Bouwer",
  "promotions.builderDesc":
    "Begeleide kits in meerdere stappen (kies basis, add-ons, extra’s) met een bundelprijs.",
  "promotions.builderExample": "Kies een kit, bespaar 10%",
  "promotions.fbt": "Vaak samen gekocht",
  "promotions.fbtShort": "FBT",
  "promotions.fbtDesc":
    "Upsells op de productpagina die aanvullende artikelen korting geven als ze samen worden gekocht.",
  "promotions.fbtExample": "Add-on 10% korting",
  "promotions.locked":
    "Dit promotietype is inbegrepen in het plan {plan}. Je huidige plan is {current}.",
  "promotions.deleteConfirm":
    '"{title}" verwijderen? Dit kan niet ongedaan worden gemaakt.',
  "promotions.synced": " · gesynchroniseerd bij afrekenen",
  "promotions.pending": " · synchronisatie bij afrekenen in behandeling",
  "promotions.newTitle": "Nieuwe {label}",
  "promotions.details": "Aanbiedingsdetails",
  "promotions.name": "Naam",
  "promotions.getProducts": "Te ontvangen producten",
  "promotions.giftProducts": "Cadeauproducten",
  "promotions.recommended": "Aanbevolen producten",
  "promotions.rules": "Regels",
  "promotions.buyQty": "Koopaantal",
  "promotions.getQty": "Te ontvangen aantal",
  "promotions.getDiscount": "Te ontvangen korting",
  "promotions.free": "Gratis",
  "promotions.pctOff": "Percentage korting",
  "promotions.fixedOff": "Vast kortingsbedrag",
  "promotions.discountValue": "Kortingswaarde",
  "promotions.sameProduct": "Hetzelfde product",
  "promotions.sameYes": "Ja (hetzelfde product)",
  "promotions.sameNo": "Nee (andere te ontvangen producten)",
  "promotions.minSubtotal": "Min. subtotaal (USD)",
  "promotions.minQty": "Min. hoeveelheid",
  "promotions.giftQty": "Cadeauaantal",
  "promotions.autoAdd": "Cadeau automatisch toevoegen",
  "promotions.autoNo": "Nee — de klant kiest",
  "promotions.autoYes": "Ja — automatisch toevoegen",
  "promotions.minItems": "Minimumaantal artikelen",
  "promotions.discountType": "Kortingstype",
  "promotions.percentage": "Percentage",
  "promotions.fixedAmount": "Vast bedrag",
  "promotions.steps": "Stappen",
  "promotions.bundleDiscountType": "Bundelkortingstype",
  "promotions.headline": "Koptekst",
  "promotions.requireAll": "Alle aanbevolen vereisen",
  "promotions.summaryBuyGet": "Koop {buy}, krijg {get} {deal}",
  "promotions.summaryGiftOver": "Gratis cadeau vanaf ${amount}",
  "promotions.summaryGiftAt": "Gratis cadeau vanaf {count} artikelen",
  "promotions.summaryGift": "Gratis cadeauaanbieding",
  "promotions.summaryMix": "Willekeurige {count}+ · {off}",
  "promotions.summaryBuilder": "{count} stappen · {off}",
  "promotions.summaryFbt": "{count} upsell(s) · {off}",
  "promotions.back": "← Terug",
  "promotions.createTitle": "{label} maken",
  "promotions.editTitle": "{label} bewerken",
  "promotions.dealFree": "gratis",
  "promotions.dealPct": "{value}% korting",
  "promotions.dealAmt": "${value} korting",
  "promotions.backTo": "← Terug naar {label}",
  "promotions.allPromotions": "← Alle promoties",
  "promotions.syncHelp":
    "Actieve {label}-aanbiedingen synchroniseren met Shopify via de BundleStack Discount Function. {description}",
  "promotions.anchorProducts": "Ankerproducten",
  "promotions.productsHelp": "Producten die in deze promotie zijn opgenomen.",
  "promotions.mixTargeting": "Mix-and-matchartikelen",
  "promotions.mixTargetingHelp":
    "Shoppers kiezen elk stuk uit specifieke producten, een willekeurige collectie of de collecties die jij selecteert.",
  "promotions.anyCollection": "Willekeurige collectie",
  "promotions.anyCollectionHelp":
    "Shoppers kiezen een collectie waartoe dit product behoort en daarna producten uit die collectie.",
  "promotions.productsHelpGift":
    "Optionele kwalificerende producten. Laat leeg om winkelbreed te gelden wanneer drempels zijn gehaald.",
  "promotions.productsHelpFbt":
    "Producten waarop de upsell vaak-samen-gekocht moet verschijnen.",
  "promotions.getProductsHelp":
    "Producten die de shopper met korting ontvangt wanneer aan de koopvoorwaarde is voldaan.",
  "promotions.giftProductsHelp":
    "Producten die worden toegekend wanneer de winkelwagen de drempel haalt.",
  "promotions.recommendedHelp":
    "Aanvullende artikelen met korting wanneer ze samen met een ankerproduct worden gekocht.",
  "promotions.browseGet": "Te ontvangen producten bekijken",
  "promotions.browseGift": "Cadeauproducten bekijken",
  "promotions.browseRecommended": "Aanbevolen producten bekijken",
  "promotions.dangerBody": "Verwijder deze {label}-aanbieding permanent.",
  "promotions.deleteOffer": "Aanbieding verwijderen",
  "promotions.emptyTitle": "Nog geen {label}",
  "promotions.deleteAllTitle": "Alle {label}-aanbiedingen verwijderen?",
  "promotions.deleteAllA11y": "Verwijderen van alle {label}-aanbiedingen bevestigen",
  "promotions.deleteAllBody":
    "Dit verwijdert {count} aanbieding(en) permanent.",
  "promotions.defaultSteps":
    'Standaardstappen: "Kies je basis" en "Voeg extra’s toe". Productkiezers per stap volgen later.',
  "promotions.newName": "Nieuwe {label}",

  "coupons.title": "Coupons",
  "coupons.locked":
    "Coupons zijn inbegrepen in het plan {plan}. Je huidige plan is {current}.",
  "coupons.create": "Coupon maken",
  "coupons.intro":
    "Afrekencodes voor een percentage of een vast bedrag korting. Shoppers voeren de code in bij het afrekenen — dit zijn Shopify-kortingscodes, geen cadeaubonsaldi.",
  "coupons.emptyTitle": "Maak je eerste code",
  "coupons.emptyBody":
    "Probeer iets wat shoppers onthouden, zoals SAVE10 voor 10% korting, of een vast bedrag als cadeauachtig tegoed bij het afrekenen.",
  "coupons.noCodes": "Nog geen codes",
  "coupons.deleteAllTitle": "Alle coupons verwijderen?",
  "coupons.deleteAllA11y": "Verwijderen van alle coupons bevestigen",
  "coupons.deleteAllBody":
    "Dit verwijdert {count} coupon(s) permanent en haalt gesynchroniseerde Shopify-kortingscodes weg.",
  "coupons.deleteConfirm":
    '"{title}" ({code}) verwijderen? De gesynchroniseerde Shopify-kortingscode wordt verwijderd.',
  "coupons.synced": "Gesynchroniseerd met Shopify",
  "coupons.notSynced": "Nog niet gesynchroniseerd",
  "coupons.details": "Coupondetails",
  "coupons.name": "Naam",
  "coupons.code": "Code",
  "coupons.discount": "Korting",
  "coupons.type": "Type",
  "coupons.pctOff": "Percentage korting",
  "coupons.fixedOff": "Vast kortingsbedrag",
  "coupons.limits": "Limieten en planning",
  "coupons.usageLimit": "Totaal gebruikslimiet",
  "coupons.oncePer": "Eén keer per klant",
  "coupons.starts": "Begint op",
  "coupons.ends": "Eindigt op",
  "coupons.summary": "Samenvatting",
  "coupons.usage": "Gebruik",
  "coupons.status": "Status",
  "coupons.danger": "Gevarenzone",
  "coupons.back": "← Terug naar coupons",
  "coupons.createTitle": "Coupon maken",
  "coupons.editTitle": "Coupon bewerken",
  "coupons.discountHelp":
    "Percentagecoupons verlagen de winkelwagen met een percentage. Coupons met een vast bedrag werken als cadeauachtig afrekentegoed (gesynchroniseerd als Shopify-kortingscode — geen Shopify-cadeaubonsaldo).",
  "coupons.percent": "Percentage",
  "coupons.amountUsd": "Bedrag (USD)",
  "coupons.unlimited": "Onbeperkt",
  "coupons.usageTotal": "{count} in totaal",
  "coupons.oncePerSuffix": " · één keer per klant",
  "coupons.dangerBody":
    "Verwijder deze coupon permanent en haal de Shopify-kortingscode weg.",
  "coupons.namePlaceholder": "Zomeruitverkoop",
  "coupons.defaultTitle": "Welkomstkorting",
  "coupons.lockedBanner":
    "Coupons zijn inbegrepen in het plan {plan}. Je huidige plan is {current}.",

  "billing.title": "Facturering en de-installatie",
  "billing.hosted":
    "Planwijzigingen gebruiken de gehoste planpagina van Shopify. Open Ondersteuning hieronder om de kosten van $2/maand goed te keuren in Shopify-admin.",
  "billing.intro":
    "De app is gratis. Voeg klantenservice toe voor $2/maand, gefactureerd via Shopify in een cyclus van 30 dagen. Op elk moment opzegbaar.",
  "billing.current": "Huidig plan",
  "billing.plan": "Plan",
  "billing.monthly": "Maandprijs",
  "billing.redemptions": "Kortingsinwisselingen",
  "billing.subscription": "Shopify-abonnement",
  "billing.active": "Actief: {name}",
  "billing.plans": "Prijsplannen",
  "billing.plansIntro":
    "Gratis omvat staffelkortingen, BOGO, gratis cadeaus, mix & match, upsells op de productpagina en coupons. Het Pro-plan ontgrendelt bouwers en e-mailhulp — keur de kosten van $2/maand goed in Shopify. Je kunt altijd terug naar Gratis zonder opnieuw te installeren.",
  "billing.how": "Hoe facturering werkt",
  "billing.howFree":
    "Gratis omvat onbeperkte staffel-, BOGO- en gratis cadeauaanbiedingen, mix & match, upsells op de productpagina, coupons, de themawidget en fototags, en automatische Shopify-kortingen",
  "billing.howPro":
    "Pro kost $2/maand en voegt bundelbouwers en e-mailklantenservice toe — keur de kosten goed in Shopify (niet automatisch gefactureerd)",
  "billing.howReturn": "Ga op elk moment vanaf deze pagina terug naar Gratis",
  "billing.howRedemptions":
    "Kortingsinwisselingen worden geteld vanuit je gesynchroniseerde automatische Shopify-kortingen",
  "billing.howUninstall": "De-installeren stopt nieuwe kosten onmiddellijk",
  "billing.uninstall": "Garantie op schone de-installatie",
  "billing.uninstallBody":
    "Wanneer je BundleStack de-installeert, verwijderen we automatisch alle kortingsregels die de app heeft gemaakt. Aanbiedingsconfiguratie blijft kort bewaard voor een mogelijke herinstallatie en wordt daarna verwijderd wanneer Shopify het verzoek tot wissen van winkelgegevens stuurt (binnen 48 uur).",
  "billing.deleted": "✓ Alle automatische BundleStack-kortingen worden verwijderd",
  "billing.erased":
    "✓ Aanbiedingsgegevens worden gewist via de shop/redact-webhook van Shopify",
  "billing.openTheme": "Thema-editor openen",
  "billing.choose": "{plan} kiezen",
  "billing.downgrade": "Terug naar Gratis",
  "billing.currentBadge": "Huidig plan",
  "billing.freeCap":
    "Staffelkortingen, BOGO, gratis cadeaus, mix & match, upsells op de productpagina en coupons",
  "billing.proCap":
    "Bundelbouwers en e-mailondersteuning",
  "billing.freeF0": "Onbeperkte staffel-, BOGO- en gratis cadeauaanbiedingen",
  "billing.freeF1": "Mix & match met een stukkiezer op de productpagina",
  "billing.freeF2": "Kortingscodes bij het afrekenen (coupons)",
  "billing.freeF3": "Themawidget op de productpagina en fototags",
  "billing.freeF4": "Automatische synchronisatie van Shopify-kortingen",
  "billing.freeF5": "Monitor voor winkelstatus",
  "billing.proF0": "Alles van Gratis",
  "billing.proF1":
    "Bundelbouwers",
  "billing.proF2": "E-mailklantenservice",
  "billing.proF3": "E-mailklantenservice",

  "support.title": "Ondersteuning",
  "support.thanks":
    "Bedankt — je bericht is ontvangen. Als een antwoord nodig is, gebruiken we het e-mailadres van je Shopify-medewerkersaccount.",
  "support.account": "Je Shopify-account",
  "support.store": "Winkel: {shop}",
  "support.signedIn": "Aangemeld als: {name}",
  "support.replies":
    "Antwoorden gaan naar het e-mailadres van je Shopify-medewerkersaccount — hetzelfde waarmee je inlogt bij Shopify-admin.",
  "support.send": "Een bericht sturen",
  "support.subject": "Onderwerp",
  "support.subjectPh": "Korte samenvatting van je probleem",
  "support.message": "Bericht",
  "support.messagePh":
    "Vermeld stappen om het te reproduceren, de naam van de aanbieding en wat je verwachtte dat er zou gebeuren.",
  "support.privacyNote":
    "Vermeld geen klantnamen, e-mailadressen of bestelgegevens. We gebruiken je Shopify-inlog-e-mail voor opvolging — een apart ondersteuningsadres is niet nodig.",
  "support.sendBtn": "Bericht versturen",
  "support.locked":
    "E-mailklantenservice is inbegrepen bij het Pro-plan voor $2/maand, samen met bundelbouwers. Staffelkortingen, BOGO, gratis cadeaus, mix & match, upsells op de productpagina en coupons blijven bij Gratis.",
  "support.faq": "Veelgestelde vragen",
  "support.faqDiscount": "Korting ontbreekt bij het afrekenen?",
  "support.faqDiscountBody":
    " Controleer of de aanbieding Actief is, het product is opgenomen en de winkelwagenhoeveelheid het staffelminimum haalt.",
  "support.faqWidget": "Widget ontbreekt?",
  "support.faqWidgetBody":
    " Thema-editor → productsjabloon → voeg het BundleStack-blok toe. Controleer Winkelstatus op het Overzicht.",
  "support.faqUninstall": "De-installeren?",
  "support.faqUninstallBody":
    " Kortingen en aanbiedingsgegevens worden automatisch verwijderd wanneer je de app de-installeert.",
  "support.required": "Onderwerp en bericht zijn verplicht.",
  "support.proOnly":
    "Klantenservice is inbegrepen bij het Pro-plan ($2/maand).",

  "connect.title": "AI-assistenten verbinden",
  "connect.planNote":
    "MCP is inbegrepen bij Gratis voor staffelkortingen, BOGO, gratis cadeaus, mix & match, FBT en coupons. Bundelbouwers blijven bij Pro.",
  "connect.urlHeading": "MCP-server-URL",
  "connect.urlBody":
    "Voeg deze externe MCP-URL toe in Claude, ChatGPT of Cursor. De verbinding is winkelgebonden en gebruikt Shopify-login of een token van deze pagina.",
  "connect.shop": "Verbonden winkel: {shop}",
  "connect.tokenHeading": "Verbindingstoken",
  "connect.tokenBody":
    "Maak een token voor apps die een Bearer-header gebruiken. Kopieer het nu — BundleStack slaat alleen een hash op.",
  "connect.tokenOnce": "Kopieer dit token nu. Het wordt niet opnieuw getoond.",
  "connect.tokenName": "Tokennaam",
  "connect.tokenNamePlaceholder": "Claude op mijn laptop",
  "connect.createToken": "Token maken",
  "connect.oauthHeading": "Verbinden met Shopify-login",
  "connect.oauthBody":
    "Apps die externe MCP-OAuth ondersteunen, kunnen de URL hierboven openen en daarna inloggen met Shopify. Een token plakken is niet nodig.",
  "connect.stepClaude":
    "Claude: Instellingen → Connectors → Aangepaste connector toevoegen → plak de MCP-URL en voltooi de Shopify-login.",
  "connect.stepChatgpt":
    "ChatGPT: Instellingen → Connectors → voeg een externe MCP-server toe met de URL hierboven.",
  "connect.stepCursor":
    "Cursor: voeg een MCP-server toe met de URL en het Authorization Bearer-token van deze pagina.",
  "connect.toolsHeading": "Wat assistenten kunnen doen",
  "connect.toolsBody":
    "Assistenten kunnen de BundleStack-aanbiedingen van deze winkel opsommen en bewerken. Schrijfacties die live kortingen wijzigen, vragen eerst om bevestiging.",
  "connect.toolsRead":
    "Lezen: aanbiedingen, promoties en coupons opsommen en ophalen; plan; winkelstatus; synchronisatiestatus.",
  "connect.toolsWrite":
    "Schrijven: hoeveelheidsaanbiedingen, BOGO, mix & match, gratis cadeaus, FBT en coupons maken of bijwerken; pauzeren of activeren.",
  "connect.toolsPro": "Tools voor bundelbouwers vereisen het Pro-plan.",
  "connect.connectedHeading": "Actieve verbindingen",
  "connect.connectedEmpty": "Er zijn nog geen AI-assistenten verbonden.",
  "connect.revoke": "Intrekken",
};

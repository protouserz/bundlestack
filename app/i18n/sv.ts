import type { Messages } from "./en";

export const sv: Messages = {
  "nav.dashboard": "Översikt",
  "nav.offers": "Erbjudanden",
  "nav.promotions": "Kampanjer",
  "nav.coupons": "Kuponger",
  "nav.connect": "Anslut",
  "nav.billing": "Fakturering",
  "nav.support": "Support",

  "footer.helpTrust": "Hjälp och förtroende",
  "footer.support": "Support",
  "footer.privacy": "Integritetspolicy",

  "common.loading": "Laddar",
  "common.save": "Spara",
  "common.saving": "Sparar…",
  "common.cancel": "Avbryt",
  "common.delete": "Ta bort",
  "common.create": "Skapa",
  "common.edit": "Redigera",
  "common.dismiss": "Stäng",
  "common.pro": "Pro",
  "common.free": "Gratis",
  "common.tryToFix": "Försök åtgärda",
  "common.fixing": "Åtgärdar…",
  "common.manage": "Hantera",
  "common.view": "Visa",
  "common.upgradeToPro": "Uppgradera till Pro",
  "common.deleteAll": "Ta bort alla",
  "common.currentPlan": "Nuvarande plan",
  "common.yes": "Ja",
  "common.no": "Nej",
  "common.actions": "Åtgärder",

  "status.active": "Aktiv",
  "status.draft": "Utkast",
  "status.paused": "Pausad",
  "status.activeHelpOffer":
    "Erbjudandet är aktivt och tillgängligt för kunder.",
  "status.draftHelpOffer":
    "Erbjudandet är sparat, men rabatter är ännu inte synkroniserade.",
  "status.pausedHelpOffer":
    "Erbjudandet är pausat och rabatterna tas bort.",
  "status.activeHelpPromo":
    "Erbjudandet är live för shoppare och synkas till Shopify Discount Function.",
  "status.draftHelpPromo":
    "Sparat i BundleStack men ännu inte erbjudet till shoppare.",
  "status.pausedHelpPromo":
    "Dolt för shoppare tills du aktiverar det igen.",
  "status.activeHelpCoupon":
    "Koden är live i Shopify och kunder kan lösa in den i kassan.",
  "status.draftHelpCoupon":
    "Sparat i BundleStack men ännu inte synkat till Shopify.",
  "status.pausedHelpCoupon":
    "Tar bort Shopify-rabattkoden tills du aktiverar den igen.",

  "dashboard.title": "Översikt",
  "dashboard.offerLive": "Ditt erbjudande är live",
  "dashboard.customizeOffer": "Anpassa erbjudande",
  "dashboard.createOffer": "Skapa erbjudande",
  "dashboard.showOnProductPages": "Visa på produktsidor",
  "dashboard.reportingPeriod": "Rapportperiod: {range}",
  "dashboard.promotionsAndCoupons": "Kampanjer och kuponger",
  "dashboard.promotionsPaid":
    "BOGO, gratisgåvor, mix and match, paketbyggare, köps ofta tillsammans och rabattkoder i kassan.",
  "dashboard.promotionsFree":
    "BOGO, gratisgåvor, mix and match, köps ofta tillsammans och rabattkoder i kassan ingår. Shoppare väljer varje mix-and-match-del på produktsidan. Paketbyggare låses upp med Pro.",
  "dashboard.refreshStats": "Uppdatera inlösningsstatistik",
  "dashboard.planLine": "Nuvarande plan: ",
  "dashboard.perMonth": " · ${price}/mån",
  "dashboard.freeTier": " · Gratisplan",
  "dashboard.viewBilling": "Visa faktureringsuppgifter",
  "dashboard.systemChecks": "Systemkontroller",

  "metrics.activeOffers": "Aktiva erbjudanden",
  "metrics.totalConfigured": "{count} konfigurerade totalt",
  "metrics.discountRedemptions": "Rabattinlösen",
  "metrics.redemptionsSynced": "Synkat från automatiska Shopify-rabatter",
  "metrics.redemptionsEmpty": "Uppdateras när shoppare använder dina mängdsteg",
  "metrics.storeHealth": "Butiksstatus",
  "metrics.healthGood": "Bra",
  "metrics.healthAttention": "Behöver uppmärksamhet",
  "metrics.healthCritical": "Åtgärd krävs",
  "metrics.allOperational": "Alla system fungerar",
  "metrics.reviewChecks": "Granska systemkontrollerna nedan",

  "setup.heading": "Gör det till ditt",
  "setup.subtitle":
    "Standarderbjudandet är redan live i kassan. Ändra först produkter och procent och visa sedan valfritt widgeten på produktsidor.",
  "setup.changeProductsTitle": "Ändra produkter och rabatter",
  "setup.changeProductsBody":
    "Kassan kör redan Köp 2 spara 10 % och Köp 3 spara 15 % på varje produkt. Välj specifika produkter, ändra procenten eller byt till BOGO.",
  "setup.showWidgetTitle": "Visa detta på produktsidor",
  "setup.showWidgetBody":
    "Kassan fungerar redan. Ett Spara i temaredigeraren placerar widgeten ovanför Lägg i varukorgen. Rubrik och färger finns i blockinställningarna.",
  "setup.confirmTitle": "Bekräfta på en liveprodukt",
  "setup.confirmBodyNamed":
    "När du har sparat temat, öppna {title}. Samma widget bör visas ovanför Lägg i varukorgen.",
  "setup.confirmBody":
    "När du har sparat temat, öppna valfri produkt. Samma widget bör visas ovanför Lägg i varukorgen.",
  "setup.previewLive": "Förhandsvisa på en liveprodukt",
  "setup.createTitle": "Skapa ett erbjudande",
  "setup.createBody":
    "Ställ in mängdsteg för Köp 2 / Köp 3 eller ett köp-en-få-en-gratis-erbjudande och sätt sedan erbjudandet till Aktiv.",
  "setup.showOffersTitle": "Visa erbjudanden på produktsidor",
  "setup.showOffersBody":
    "Kassan fungerar redan när ett erbjudande är aktivt. Ett Spara i temaredigeraren placerar widgeten på produktsidor.",

  "theme.liveOnProductPages": "Live på produktsidor",
  "theme.liveAtCheckout": "Mängdsteg är live i kassan",
  "theme.embedOn":
    "{name} är aktivt i ditt publicerade tema. Kassarabatter och produktsidewidgeten är båda på. Ändra produkter, procent eller widgetfärger när du vill.",
  "theme.embedOff":
    "Köp 2 spara 10 % och Köp 3 spara 15 % gäller redan i kassan på varje produkt. Shoppare anger ingen kod. Ändra produkter eller procent när du vill.",
  "theme.optionalWidget":
    "Valfritt: visa samma erbjudande på produktsidor. Aktivera {name} i temaredigeraren för att ställa in rubrik och färger och klicka sedan på Spara.",
  "theme.previewNamedOn": "Förhandsvisning av {title} på en produktsida.",
  "theme.previewLiveWidget": "Förhandsvisning av den live produktsidewidgeten.",
  "theme.previewNamedCheckout":
    "Förhandsvisning av {title} — det här är redan vad kassan kommer att rabattera.",
  "theme.previewInsideApp":
    "Förhandsvisning i appen. Kassan använder redan dessa steg.",
  "theme.previewAria": "Exempel på mängderbjudanden",
  "theme.openLiveProduct": "Öppna liveprodukt",
  "theme.blockFallback": "BundleStack-erbjudanden",

  "health.activeOffers": "Aktiva erbjudanden",
  "health.activeOffersOk": "{count} aktivt/aktiva erbjudande(n) konfigurerade.",
  "health.activeOffersNone":
    "Inga aktiva erbjudanden. Skapa ett och sätt status till Aktiv.",
  "health.createOffer": "Skapa erbjudande",
  "health.shopifyDiscounts": "Shopify-rabatter",
  "health.discountsOk": "Alla aktiva erbjudanden har kopplade rabattregler.",
  "health.discountsMissing":
    "{count} aktivt/aktiva erbjudande(n) saknar synkade rabatter.",
  "health.syncDiscounts": "Synka rabatter",
  "health.verification": "Rabattverifiering",
  "health.verificationOk": "Alla rabattregler är verifierade i Shopify.",
  "health.verificationMissing": "{count} rabatt(er) saknas i Shopify.",
  "health.recreate": "Återskapa rabatter",
  "health.storefrontApi": "Storefront-API",
  "health.storefrontOk": "App-proxy konfigurerad på /apps/bundlestack/offers",
  "health.ok": "ok",
  "health.warning": "varning",
  "health.error": "fel",

  "offers.title": "Erbjudanden",
  "offers.create": "Skapa erbjudande",
  "offers.intro":
    "Mängdsteg och köp-en-få-en-erbjudanden får shoppare att köpa mer — synkas automatiskt som Shopify-rabatter i kassan.",
  "offers.emptyHeading": "Inga erbjudanden ännu",
  "offers.emptyBody":
    'Skapa ett mängderbjudande — t.ex. "Köp 2, spara 10 %" — eller ett köp-en-få-en-gratis-erbjudande och tilldela det till produkter eller kollektioner.',
  "offers.count": "{count} erbjudande",
  "offers.count_other": "{count} erbjudanden",
  "offers.deleteAllTitle": "Ta bort alla erbjudanden?",
  "offers.deleteAllA11y": "Bekräfta borttagning av alla erbjudanden",
  "offers.deleteAllBody":
    "Detta tar bort {count} erbjudande(n) permanent och tar bort alla synkade Shopify-rabatter. Åtgärden kan inte ångras.",
  "offers.edit": "Redigera erbjudande",
  "offers.editTitle": "Redigera erbjudande",
  "offers.createTitle": "Skapa erbjudande",
  "offers.back": "← Tillbaka till erbjudanden",
  "offers.details": "Erbjudandedetaljer",
  "offers.name": "Erbjudandenamn",
  "offers.namePlaceholder": "Mängdrabatterbjudande",
  "offers.type": "Erbjudandetyp",
  "offers.typeQuantity": "Mängdrabatt",
  "offers.typeBogo": "Köp en, få en gratis",
  "offers.products": "Produkter",
  "offers.productsHelp":
    "Tillämpa det här erbjudandet på hela katalogen, specifika produkter eller kollektioner. Kollektionserbjudanden inkluderar produkter som läggs till senare.",
  "offers.allProducts": "Alla produkter",
  "offers.allProductsBogo":
    "Shoppare får den gratis varan på varje produkt när de köper den mängd som krävs.",
  "offers.allProductsQty":
    "Shoppare ser stegen Köp 2 / Köp 3 på varje produktsida.",
  "offers.specificProducts": "Specifika produkter",
  "offers.collections": "Kollektioner",
  "offers.collectionsHelp":
    "Shoppare ser det här erbjudandet på varje produkt i de valda kollektionerna. De kan blanda olika produkter från de kollektionerna för att nå Köp 2 eller mer. Nya produkter som läggs till senare inkluderas automatiskt.",
  "offers.browse": "Bläddra bland produkter",
  "offers.browseCollections": "Bläddra bland kollektioner",
  "offers.bogoSection": "Köp en, få en",
  "offers.tiersSection": "Mängdsteg",
  "offers.bogoHelp":
    "De billigaste matchande enheterna är gratis när shopparen köper den mängd som krävs av samma produkt.",
  "offers.tiersHelp": "Ställ in mängdstegen och den rabatt som ska tillämpas.",
  "offers.buy": "Köp",
  "offers.getFree": "Få gratis",
  "offers.minQty": "Minsta antal",
  "offers.discount": "Rabatt",
  "offers.removeTier": "Ta bort steg {n}",
  "offers.remove": "Ta bort",
  "offers.addTier": "Lägg till steg",
  "offers.summary": "Sammanfattning",
  "offers.deal": "Deal",
  "offers.redemptions": "Inlösen",
  "offers.discountsSynced": "Rabatter synkade",
  "offers.status": "Status",
  "offers.danger": "Farozon",
  "offers.dangerBody":
    "Ta bort det här erbjudandet permanent och ta bort dess Shopify-rabatter.",
  "offers.productCount": "{count} produkt",
  "offers.productCount_other": "{count} produkter",
  "offers.collectionCount": "{count} kollektion",
  "offers.collectionCount_other": "{count} kollektioner",
  "offers.tierCount": "{count} steg",
  "offers.tierCount_other": "{count} steg",
  "offers.tiersRedemptions":
    "{tiers} steg · {uses} inlösen",
  "offers.syncedToShopify": " · synkat till Shopify",
  "offers.buyPlusOff": "Köp {qty}+ → {off}",
  "offers.buyQty": "Köp {qty}+",
  "offers.pctOff": "{value} % rabatt",
  "offers.amtOff": "${value} rabatt",
  "offers.redemptionsCount": "{count} inlösen",
  "offers.synced": "Synkat till Shopify",
  "offers.notSynced": "Inte synkat ännu",
  "offers.deleteConfirm":
    'Ta bort "{title}"? De synkade Shopify-rabatterna tas bort.',
  "offers.mixed": "Blandat",
  "offers.percentage": "Procent",
  "offers.fixedAmount": "Fast belopp",
  "offers.bogo": "BOGO",
  "offers.quantityBreak": "Mängdsteg",
  "offers.upToPct": "Upp till {value} % rabatt",
  "offers.upToAmt": "Upp till ${value} rabatt",

  "widget.look": "Widgetutseende",
  "widget.lookHelp":
    "Rubrik och färger för produktsidewidgeten. Matcha tema använder butikens knappar och text. Kassarabatter förblir desamma.",
  "widget.presets": "Utseendeförval",
  "widget.heading": "Rubrik",
  "widget.matchTheme": "Matcha tema",
  "widget.emerald": "Smaragd",
  "widget.navy": "Marinblå",
  "widget.liveTheme":
    "Liveproduktsidor använder färgerna för Lägg i varukorgen och text från ditt tema. Förhandsvisningen nedan är ett exempel.",
  "widget.themeNote": "Färgerna följer ditt live-tema.",
  "widget.preview": "Förhandsvisning",
  "widget.accent": "Accent",
  "widget.background": "Bakgrund",
  "widget.text": "Text",
  "widget.selectedRow": "Vald rad",
  "widget.colorAria": "Färg för {label}",
  "widget.layout": "Steglayout",
  "widget.layoutHelp":
    "Visa mängdsteg som en vertikal lista, en horisontell rad som radbryts eller ett radbrytande rutnät med steg i samma bredd.",
  "widget.layoutStack": "Vertikal lista",
  "widget.layoutRow": "Horisontell rad",
  "widget.layoutWrap": "Horisontell radbrytning",
  "widget.previewQty": "Antal",
  "widget.previewAtc": "Lägg i varukorgen",
  "widget.placement": "Placering",
  "widget.placementHelp":
    "Var widgeten sitter på produktsidan. Under priset håller den ovanför antalsväljaren och Lägg i varukorgen.",
  "widget.placementTheme": "Position i temaredigeraren",
  "widget.placementAfterPrice": "Under priset, ovanför Lägg i varukorgen",
  "widget.placementBeforeAtc": "Precis ovanför Lägg i varukorgen",
  "billing.switchFree": "Byt till Gratis",
  "billing.changeInShopify": "Byt till {plan} i Shopify",
  "billing.upgradeTo": "Uppgradera till {plan}",
  "billing.downgradeTo": "Nedgradera till {plan}",
  "billing.perMonth": "/ månad",
  "billing.cancelPaid": "Avsluta betald prenumeration",
  "billing.approvePending":
    "Godkänn planen {plan} ({price}/mån) i Shopify för att aktivera fakturering. Din nuvarande plan förblir {current} tills godkännandet är klart.",
  "billing.approveInShopify": "Godkänn {plan} i Shopify",
  "billing.testMode":
    "Testfakturering är på för den här butiken — avgifter visas som testprenumerationer tills du installerar i en livebutik.",
  "billing.removeTheme": "Ta bort temablocket:",

  "storefront.heading": "Köp mer, spara mer",
  "storefront.buy": "Köp {qty}",
  "storefront.buyGetFree": "Köp {buy}, få {get} gratis",
  "storefront.buySave": "Köp {qty}, spara {saving}",
  "storefront.free": "Gratis",
  "storefront.savePercent": "Spara {value} %",
  "storefront.saveAmount": "Spara {value}",
  "storefront.each": "st",
  "storefront.unitEach": "{price} st",

  "picker.search": "Sök produkter",
  "picker.searchCollections": "Sök kollektioner",
  "picker.empty":
    "Inga produkter valda. Klicka på bläddra för att välja produkter till det här erbjudandet.",
  "picker.emptyCollections":
    "Inga kollektioner valda. Klicka på bläddra för att välja kollektioner till det här erbjudandet.",
  "picker.included": "Ingår i erbjudandet",
  "picker.remove": "Ta bort {title}",

  "table.recent": "Senaste erbjudanden",
  "table.empty": "Inga erbjudanden ännu. ",
  "table.createFirst": "Skapa ditt första erbjudande",
  "table.offerName": "Erbjudandenamn",
  "table.status": "Status",
  "table.products": "Produkter",
  "table.discountType": "Rabatttyp",
  "table.created": "Skapad",
  "table.redemptions": "Inlösen",
  "table.edit": "Redigera",
  "table.viewAll": "Visa alla erbjudanden",

  "top.title": "Bäst presterande erbjudanden",
  "top.empty": "Skapa ett erbjudande för att se resultat här.",
  "top.uses": "{count} användningar",

  "chart.title": "Rabattinlösen över tid",
  "chart.empty":
    "Inlösningsantal visas här när shoppare använder dina mängdsteg.",
  "chart.aria": "Rabattinlösen de senaste 30 dagarna",

  "promotions.title": "Kampanjer",
  "promotions.introPaid":
    "Öka ordervärdet bortom mängdsteg. Varje typ synkas automatiskt till kassan — shoppare ser dealen på produktsidan efter att du sparat temainbäddningen.",
  "promotions.introFree":
    "BOGO, gratisgåvor, mix and match och köps ofta tillsammans ingår. Shoppare väljer varje mix-and-match-del på produktsidan. Paketbyggare låses upp med Pro.",
  "promotions.count": "{count} kampanj",
  "promotions.count_other": "{count} kampanjer",
  "promotions.live": "{count} live",
  "promotions.bogo": "BOGO",
  "promotions.bogoShort": "BOGO",
  "promotions.bogoDesc":
    "Köp X, få Y gratis eller med rabatt — klassisk mängd-upsell.",
  "promotions.bogoExample": "Köp 1, få 1 gratis",
  "promotions.gifts": "Gratisgåvor",
  "promotions.giftsShort": "Gåvor",
  "promotions.giftsDesc":
    "Belöna varukorgar som når en belopps- eller mängdgräns med en gratisprodukt.",
  "promotions.giftsExample": "Gratisgåva över $50",
  "promotions.mix": "Mix & match",
  "promotions.mixShort": "Mix",
  "promotions.mixDesc":
    "När shoppare väljer Köp 2 eller mer väljer de varje del från de valda produkterna eller kollektionerna. Rabatten gäller i kassan.",
  "promotions.mixExample": "Valfria 3, 15 % rabatt",
  "promotions.builder": "Paketbyggare",
  "promotions.builderShort": "Byggare",
  "promotions.builderDesc":
    "Guidad kit i flera steg (välj bas, tillägg, extra) med ett paketpris.",
  "promotions.builderExample": "Välj ett kit, spara 10 %",
  "promotions.fbt": "Köps ofta tillsammans",
  "promotions.fbtShort": "FBT",
  "promotions.fbtDesc":
    "Upsells på produktsidan som rabatterar kompletterande varor som köps tillsammans.",
  "promotions.fbtExample": "Tillägg 10 % rabatt",
  "promotions.locked":
    "Den här kampanjtypen ingår i planen {plan}. Din nuvarande plan är {current}.",
  "promotions.deleteConfirm":
    'Ta bort "{title}"? Det här kan inte ångras.',
  "promotions.synced": " · synkat i kassan",
  "promotions.pending": " · kassasynk väntar",
  "promotions.newTitle": "Ny {label}",
  "promotions.details": "Erbjudandedetaljer",
  "promotions.name": "Namn",
  "promotions.getProducts": "Produkter som ges",
  "promotions.giftProducts": "Gåvoprodukter",
  "promotions.recommended": "Rekommenderade produkter",
  "promotions.rules": "Regler",
  "promotions.buyQty": "Köpantal",
  "promotions.getQty": "Antal som ges",
  "promotions.getDiscount": "Rabatt som ges",
  "promotions.free": "Gratis",
  "promotions.pctOff": "Procentrabatt",
  "promotions.fixedOff": "Fast rabattbelopp",
  "promotions.discountValue": "Rabattvärde",
  "promotions.sameProduct": "Samma produkt",
  "promotions.sameYes": "Ja (samma produkt)",
  "promotions.sameNo": "Nej (andra produkter som ges)",
  "promotions.minSubtotal": "Minsta delsumma (USD)",
  "promotions.minQty": "Minsta antal",
  "promotions.giftQty": "Gåvoantal",
  "promotions.autoAdd": "Lägg till gåva automatiskt",
  "promotions.autoNo": "Nej — kunden väljer",
  "promotions.autoYes": "Ja — lägg till automatiskt",
  "promotions.minItems": "Minsta antal varor",
  "promotions.discountType": "Rabatttyp",
  "promotions.percentage": "Procent",
  "promotions.fixedAmount": "Fast belopp",
  "promotions.steps": "Steg",
  "promotions.bundleDiscountType": "Paketrabatttyp",
  "promotions.headline": "Rubrik",
  "promotions.requireAll": "Kräv alla rekommenderade",
  "promotions.summaryBuyGet": "Köp {buy}, få {get} {deal}",
  "promotions.summaryGiftOver": "Gratisgåva över ${amount}",
  "promotions.summaryGiftAt": "Gratisgåva vid {count}+ varor",
  "promotions.summaryGift": "Gratisgåvoerbjudande",
  "promotions.summaryMix": "Valfria {count}+ · {off}",
  "promotions.summaryBuilder": "{count} steg · {off}",
  "promotions.summaryFbt": "{count} upsell(s) · {off}",
  "promotions.back": "← Tillbaka",
  "promotions.createTitle": "Skapa {label}",
  "promotions.editTitle": "Redigera {label}",
  "promotions.dealFree": "gratis",
  "promotions.dealPct": "{value} % rabatt",
  "promotions.dealAmt": "${value} rabatt",
  "promotions.backTo": "← Tillbaka till {label}",
  "promotions.allPromotions": "← Alla kampanjer",
  "promotions.syncHelp":
    "Aktiva {label}-erbjudanden synkas till Shopify via BundleStack Discount Function. {description}",
  "promotions.anchorProducts": "Ankarprodukter",
  "promotions.productsHelp": "Produkter som ingår i den här kampanjen.",
  "promotions.mixTargeting": "Mix-and-match-varor",
  "promotions.mixTargetingHelp":
    "Shoppare väljer varje del från specifika produkter, valfri kollektion eller de kollektioner du väljer.",
  "promotions.anyCollection": "Valfri kollektion",
  "promotions.anyCollectionHelp":
    "Shoppare väljer en kollektion som den här produkten tillhör och sedan produkter från den kollektionen.",
  "promotions.productsHelpGift":
    "Valfria kvalificerande produkter. Lämna tomt för att gälla i hela butiken när gränserna nås.",
  "promotions.productsHelpFbt":
    "Produkter där upsell för köps ofta tillsammans ska visas.",
  "promotions.getProductsHelp":
    "Produkter som shopparen får med rabatt när köpvillkoret är uppfyllt.",
  "promotions.giftProductsHelp":
    "Produkter som tilldelas när varukorgen når gränsen.",
  "promotions.recommendedHelp":
    "Kompletterande varor med rabatt när de köps tillsammans med en ankarprodukt.",
  "promotions.browseGet": "Bläddra bland produkter som ges",
  "promotions.browseGift": "Bläddra bland gåvoprodukter",
  "promotions.browseRecommended": "Bläddra bland rekommenderade produkter",
  "promotions.dangerBody": "Ta bort det här {label}-erbjudandet permanent.",
  "promotions.deleteOffer": "Ta bort erbjudande",
  "promotions.emptyTitle": "Inga {label} ännu",
  "promotions.deleteAllTitle": "Ta bort alla {label}-erbjudanden?",
  "promotions.deleteAllA11y": "Bekräfta borttagning av alla {label}-erbjudanden",
  "promotions.deleteAllBody":
    "Detta tar bort {count} erbjudande(n) permanent.",
  "promotions.defaultSteps":
    'Standardsteg: "Välj din bas" och "Lägg till extra". Produktväljare per steg kommer i en senare uppdatering.',
  "promotions.newName": "Ny {label}",

  "coupons.title": "Kuponger",
  "coupons.locked":
    "Kuponger ingår i planen {plan}. Din nuvarande plan är {current}.",
  "coupons.create": "Skapa kupong",
  "coupons.intro":
    "Kassakoder för en procent eller ett fast belopp i rabatt. Shoppare anger koden i kassan — det här är Shopify-rabattkoder, inte presentkortssaldon.",
  "coupons.emptyTitle": "Skapa din första kod",
  "coupons.emptyBody":
    "Prova något som shoppare kommer ihåg, till exempel SAVE10 för 10 % rabatt, eller ett fast belopp som presentliknande kredit i kassan.",
  "coupons.noCodes": "Inga koder ännu",
  "coupons.deleteAllTitle": "Ta bort alla kuponger?",
  "coupons.deleteAllA11y": "Bekräfta borttagning av alla kuponger",
  "coupons.deleteAllBody":
    "Detta tar bort {count} kupong(er) permanent och tar bort synkade Shopify-rabattkoder.",
  "coupons.deleteConfirm":
    'Ta bort "{title}" ({code})? Den synkade Shopify-rabattkoden tas bort.',
  "coupons.synced": "Synkat till Shopify",
  "coupons.notSynced": "Inte synkat ännu",
  "coupons.details": "Kupongdetaljer",
  "coupons.name": "Namn",
  "coupons.code": "Kod",
  "coupons.discount": "Rabatt",
  "coupons.type": "Typ",
  "coupons.pctOff": "Procentrabatt",
  "coupons.fixedOff": "Fast rabattbelopp",
  "coupons.limits": "Gränser och schema",
  "coupons.usageLimit": "Total användningsgräns",
  "coupons.oncePer": "En gång per kund",
  "coupons.starts": "Börjar",
  "coupons.ends": "Slutar",
  "coupons.summary": "Sammanfattning",
  "coupons.usage": "Användning",
  "coupons.status": "Status",
  "coupons.danger": "Farozon",
  "coupons.back": "← Tillbaka till kuponger",
  "coupons.createTitle": "Skapa kupong",
  "coupons.editTitle": "Redigera kupong",
  "coupons.discountHelp":
    "Procentkuponger minskar varukorgen med en procent. Kuponger med fast belopp fungerar som presentliknande kassakredit (synkas som Shopify-rabattkod — inte ett Shopify-presentkortssaldo).",
  "coupons.percent": "Procent",
  "coupons.amountUsd": "Belopp (USD)",
  "coupons.unlimited": "Obegränsat",
  "coupons.usageTotal": "{count} totalt",
  "coupons.oncePerSuffix": " · en gång per kund",
  "coupons.dangerBody":
    "Ta bort den här kupongen permanent och ta bort dess Shopify-rabattkod.",
  "coupons.namePlaceholder": "Sommarrea",
  "coupons.defaultTitle": "Välkomstrabatt",
  "coupons.lockedBanner":
    "Kuponger ingår i planen {plan}. Din nuvarande plan är {current}.",

  "billing.title": "Fakturering och avinstallation",
  "billing.hosted":
    "Planändringar använder Shopifys värdbaserade plansida. Öppna Support nedan för att godkänna avgiften på $2/månad i Shopify-admin.",
  "billing.intro":
    "Appen är gratis. Lägg till kundsupport för $2/månad, fakturerat via Shopify i en 30-dagarscykel. Avsluta när som helst.",
  "billing.current": "Nuvarande plan",
  "billing.plan": "Plan",
  "billing.monthly": "Månadspris",
  "billing.redemptions": "Rabattinlösen",
  "billing.subscription": "Shopify-prenumeration",
  "billing.active": "Aktiv: {name}",
  "billing.plans": "Prisplaner",
  "billing.plansIntro":
    "Gratis inkluderar mängdsteg, BOGO, gratisgåvor, mix & match, upsells på produktsidan och kuponger. Pro-planen låser upp byggare och e-posthjälp — godkänn avgiften på $2/månad i Shopify. Du kan återgå till Gratis när som helst utan att installera om.",
  "billing.how": "Så fungerar fakturering",
  "billing.howFree":
    "Gratis inkluderar obegränsade mängdstegs-, BOGO- och gratisgåvoerbjudanden, mix & match, upsells på produktsidan, kuponger, temawidgeten och fototaggar samt automatiska Shopify-rabatter",
  "billing.howPro":
    "Pro kostar $2/månad och lägger till paketbyggare och e-postkundsupport — godkänn avgiften i Shopify (faktureras inte automatiskt)",
  "billing.howReturn": "Återgå till Gratis när som helst från den här sidan",
  "billing.howRedemptions":
    "Rabattinlösen räknas från dina synkade automatiska Shopify-rabatter",
  "billing.howUninstall": "Avinstallation stoppar nya avgifter omedelbart",
  "billing.uninstall": "Garanti för ren avinstallation",
  "billing.uninstallBody":
    "När du avinstallerar BundleStack tar vi automatiskt bort alla rabattregler som appen skapat. Erbjudandekonfigurationen sparas kort för en möjlig ominstallation och raderas sedan när Shopify skickar begäran om radering av butiksdata (inom 48 timmar).",
  "billing.deleted": "✓ Alla automatiska BundleStack-rabatter raderas",
  "billing.erased":
    "✓ Erbjudandedata raderas via Shopifys shop/redact-webhook",
  "billing.openTheme": "Öppna temaredigeraren",
  "billing.choose": "Välj {plan}",
  "billing.downgrade": "Återgå till Gratis",
  "billing.currentBadge": "Nuvarande plan",
  "billing.freeCap":
    "Mängdsteg, BOGO, gratisgåvor, mix & match, upsells på produktsidan och kuponger",
  "billing.proCap":
    "Paketbyggare och e-postsupport",
  "billing.freeF0": "Obegränsade mängdstegs-, BOGO- och gratisgåvoerbjudanden",
  "billing.freeF1": "Mix & match med delväljare på produktsidan",
  "billing.freeF2": "Rabattkoder i kassan (kuponger)",
  "billing.freeF3": "Temawidget på produktsidan och fototaggar",
  "billing.freeF4": "Automatisk synk av Shopify-rabatter",
  "billing.freeF5": "Övervakning av butiksstatus",
  "billing.proF0": "Allt i Gratis",
  "billing.proF1":
    "Paketbyggare",
  "billing.proF2": "E-postkundsupport",
  "billing.proF3": "E-postkundsupport",

  "support.title": "Support",
  "support.thanks":
    "Tack — ditt meddelande har tagits emot. Om ett svar behövs använder vi e-postadressen på ditt Shopify-personalkonto.",
  "support.account": "Ditt Shopify-konto",
  "support.store": "Butik: {shop}",
  "support.signedIn": "Inloggad som: {name}",
  "support.replies":
    "Svar skickas till e-postadressen på ditt Shopify-personalkonto — samma som du använder för att logga in i Shopify-admin.",
  "support.send": "Skicka ett meddelande",
  "support.subject": "Ämne",
  "support.subjectPh": "Kort sammanfattning av ditt problem",
  "support.message": "Meddelande",
  "support.messagePh":
    "Inkludera steg för att återskapa, erbjudandenamn och vad du förväntade dig skulle hända.",
  "support.privacyNote":
    "Inkludera inte kundnamn, e-postadresser eller orderdetaljer. Vi använder din Shopify-inloggningsmejl för uppföljning — ingen separat supportadress behövs.",
  "support.sendBtn": "Skicka meddelande",
  "support.locked":
    "E-postkundsupport ingår i Pro-planen för $2/månad, tillsammans med paketbyggare. Mängdsteg, BOGO, gratisgåvor, mix & match, upsells på produktsidan och kuponger stannar på Gratis.",
  "support.faq": "Vanliga frågor",
  "support.faqDiscount": "Saknas rabatten i kassan?",
  "support.faqDiscountBody":
    " Bekräfta att erbjudandet är Aktivt, att produkten ingår och att varukorgens antal når stegets minimum.",
  "support.faqWidget": "Saknas widgeten?",
  "support.faqWidgetBody":
    " Temaredigerare → produktmall → lägg till BundleStack-blocket. Kontrollera Butiksstatus på Översikt.",
  "support.faqUninstall": "Avinstallerar du?",
  "support.faqUninstallBody":
    " Rabatter och erbjudandedata tas bort automatiskt när du avinstallerar appen.",
  "support.required": "Ämne och meddelande krävs.",
  "support.proOnly":
    "Kundsupport ingår i Pro-planen ($2/månad).",

  "connect.title": "Anslut AI-assistenter",
  "connect.planNote":
    "MCP ingår i Gratis för mängdsteg, BOGO, gratisgåvor, mix & match, FBT och kuponger. Paketbyggare stannar på Pro.",
  "connect.urlHeading": "MCP-server-URL",
  "connect.urlBody":
    "Lägg till den här fjärr-MCP-URL:en i Claude, ChatGPT eller Cursor. Anslutningen är butiksspecifik och använder Shopify-inloggning eller en token från den här sidan.",
  "connect.shop": "Ansluten butik: {shop}",
  "connect.tokenHeading": "Anslutningstoken",
  "connect.tokenBody":
    "Skapa en token för appar som använder en Bearer-header. Kopiera den nu — BundleStack sparar bara en hash.",
  "connect.tokenOnce": "Kopiera den här tokenen nu. Den visas inte igen.",
  "connect.tokenName": "Tokennamn",
  "connect.tokenNamePlaceholder": "Claude på min laptop",
  "connect.createToken": "Skapa token",
  "connect.oauthHeading": "Anslut med Shopify-inloggning",
  "connect.oauthBody":
    "Appar som stöder fjärr-MCP-OAuth kan öppna URL:en ovan och sedan logga in med Shopify. Ingen token behöver klistras in.",
  "connect.stepClaude":
    "Claude: Inställningar → Connectors → Lägg till anpassad connector → klistra in MCP-URL:en och slutför Shopify-inloggningen.",
  "connect.stepChatgpt":
    "ChatGPT: Inställningar → Connectors → lägg till en fjärr-MCP-server med URL:en ovan.",
  "connect.stepCursor":
    "Cursor: lägg till en MCP-server med URL:en och Authorization Bearer-tokenen från den här sidan.",
  "connect.toolsHeading": "Vad assistenter kan göra",
  "connect.toolsBody":
    "Assistenter kan lista och redigera den här butikens BundleStack-erbjudanden. Skrivningar som ändrar live-rabatter ber först om bekräftelse.",
  "connect.toolsRead":
    "Läs: lista och hämta erbjudanden, kampanjer och kuponger; plan; butiksstatus; synkstatus.",
  "connect.toolsWrite":
    "Skriv: skapa eller uppdatera mängderbjudanden, BOGO, mix & match, gratisgåvor, FBT och kuponger; pausa eller aktivera dem.",
  "connect.toolsPro": "Verktyg för paketbyggare kräver Pro-planen.",
  "connect.connectedHeading": "Aktiva anslutningar",
  "connect.connectedEmpty": "Inga AI-assistenter är anslutna ännu.",
  "connect.revoke": "Återkalla",
};

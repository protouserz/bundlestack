import type { Messages } from "./en";

export const da: Messages = {
  "nav.dashboard": "Oversigt",
  "nav.offers": "Tilbud",
  "nav.promotions": "Kampagner",
  "nav.coupons": "Kuponer",
  "nav.connect": "Forbind",
  "nav.billing": "Fakturering",
  "nav.support": "Support",

  "footer.helpTrust": "Hjælp og tillid",
  "footer.support": "Support",
  "footer.privacy": "Privatlivspolitik",

  "common.loading": "Indlæser",
  "common.save": "Gem",
  "common.saving": "Gemmer…",
  "common.cancel": "Annuller",
  "common.delete": "Slet",
  "common.create": "Opret",
  "common.edit": "Rediger",
  "common.dismiss": "Luk",
  "common.pro": "Pro",
  "common.free": "Gratis",
  "common.tryToFix": "Prøv at rette",
  "common.fixing": "Retter…",
  "common.manage": "Administrer",
  "common.view": "Vis",
  "common.upgradeToPro": "Opgrader til Pro",
  "common.deleteAll": "Slet alle",
  "common.currentPlan": "Nuværende plan",
  "common.yes": "Ja",
  "common.no": "Nej",
  "common.actions": "Handlinger",

  "status.active": "Aktiv",
  "status.draft": "Kladde",
  "status.paused": "Sat på pause",
  "status.activeHelpOffer":
    "Tilbuddet er aktivt og tilgængeligt for kunder.",
  "status.draftHelpOffer":
    "Tilbuddet er gemt, men rabatter er endnu ikke synkroniseret.",
  "status.pausedHelpOffer":
    "Tilbuddet er sat på pause, og rabatter fjernes.",
  "status.activeHelpPromo":
    "Tilbuddet er live for shoppere og synkroniseres til Shopify Discount Function.",
  "status.draftHelpPromo":
    "Gemt i BundleStack, men endnu ikke tilbudt shoppere.",
  "status.pausedHelpPromo":
    "Skjult for shoppere, indtil du aktiverer det igen.",
  "status.activeHelpCoupon":
    "Koden er live i Shopify, og kunder kan indløse den ved checkout.",
  "status.draftHelpCoupon":
    "Gemt i BundleStack, men endnu ikke synkroniseret til Shopify.",
  "status.pausedHelpCoupon":
    "Fjerner Shopify-rabatkoden, indtil du aktiverer den igen.",

  "dashboard.title": "Oversigt",
  "dashboard.offerLive": "Dit tilbud er live",
  "dashboard.customizeOffer": "Tilpas tilbud",
  "dashboard.createOffer": "Opret tilbud",
  "dashboard.showOnProductPages": "Vis på produktsider",
  "dashboard.reportingPeriod": "Rapportperiode: {range}",
  "dashboard.promotionsAndCoupons": "Kampagner og kuponer",
  "dashboard.promotionsPaid":
    "BOGO, gratis gaver, mix and match, bundle-byggere, ofte købt sammen og rabatkoder ved checkout.",
  "dashboard.promotionsFree":
    "BOGO, gratis gaver, mix and match, ofte købt sammen og rabatkoder ved checkout er inkluderet. Shopperne vælger hvert mix-and-match-stykke på produktsiden. Bundle-byggere låses op med Pro.",
  "dashboard.refreshStats": "Opdater indløsningsstatistik",
  "dashboard.planLine": "Nuværende plan: ",
  "dashboard.perMonth": " · ${price}/md.",
  "dashboard.freeTier": " · Gratis plan",
  "dashboard.viewBilling": "Se faktureringsoplysninger",
  "dashboard.systemChecks": "Systemtjek",

  "metrics.activeOffers": "Aktive tilbud",
  "metrics.totalConfigured": "{count} konfigureret i alt",
  "metrics.discountRedemptions": "Rabatindløsninger",
  "metrics.redemptionsSynced": "Synkroniseret fra automatiske Shopify-rabatter",
  "metrics.redemptionsEmpty": "Opdateres, når shoppere bruger dine mængdetrin",
  "metrics.storeHealth": "Butiksstatus",
  "metrics.healthGood": "God",
  "metrics.healthAttention": "Kræver opmærksomhed",
  "metrics.healthCritical": "Handling påkrævet",
  "metrics.allOperational": "Alle systemer kører",
  "metrics.reviewChecks": "Gennemgå systemtjek nedenfor",

  "setup.heading": "Gør det til dit",
  "setup.subtitle":
    "Standardtilbuddet er allerede live ved checkout. Skift først produkter og procenter, og vis derefter eventuelt widgetten på produktsider.",
  "setup.changeProductsTitle": "Skift produkter og rabatter",
  "setup.changeProductsBody":
    "Checkout kører allerede Køb 2 spar 10 % og Køb 3 spar 15 % på hvert produkt. Vælg bestemte produkter, skift procenterne, eller skift til BOGO.",
  "setup.showWidgetTitle": "Vis dette på produktsider",
  "setup.showWidgetBody":
    "Checkout virker allerede. Ét Gem i temaeditoren placerer widgetten over Læg i kurv. Overskrift og farver findes i blokindstillingerne.",
  "setup.confirmTitle": "Bekræft på et live produkt",
  "setup.confirmBodyNamed":
    "Når du har gemt temaet, skal du åbne {title}. Den samme widget bør vises over Læg i kurv.",
  "setup.confirmBody":
    "Når du har gemt temaet, skal du åbne et vilkårligt produkt. Den samme widget bør vises over Læg i kurv.",
  "setup.previewLive": "Forhåndsvis på et live produkt",
  "setup.createTitle": "Opret et tilbud",
  "setup.createBody":
    "Angiv mængdetrin for Køb 2 / Køb 3 eller et køb-én-få-én-gratis-tilbud, og sæt derefter tilbuddet til Aktiv.",
  "setup.showOffersTitle": "Vis tilbud på produktsider",
  "setup.showOffersBody":
    "Checkout virker allerede, når et tilbud er aktivt. Ét Gem i temaeditoren placerer widgetten på produktsider.",

  "theme.liveOnProductPages": "Live på produktsider",
  "theme.liveAtCheckout": "Mængdetrin er live ved checkout",
  "theme.embedOn":
    "{name} er aktivt i dit publicerede tema. Checkout-rabatter og produktside-widgetten er begge slået til. Skift produkter, procenter eller widgetfarver når som helst.",
  "theme.embedOff":
    "Køb 2 spar 10 % og Køb 3 spar 15 % gælder allerede ved checkout på hvert produkt. Shopperne indtaster ikke en kode. Skift produkter eller procenter når som helst.",
  "theme.optionalWidget":
    "Valgfrit: vis det samme tilbud på produktsider. Aktivér {name} i temaeditoren for at angive overskrift og farver, og klik derefter på Gem.",
  "theme.previewNamedOn": "Forhåndsvisning af {title} på en produktside.",
  "theme.previewLiveWidget": "Forhåndsvisning af den live produktside-widget.",
  "theme.previewNamedCheckout":
    "Forhåndsvisning af {title} — det er allerede det, checkout vil give rabat på.",
  "theme.previewInsideApp":
    "Forhåndsvisning i appen. Checkout bruger allerede disse trin.",
  "theme.previewAria": "Eksempel på mængdetilbud",
  "theme.openLiveProduct": "Åbn live produkt",
  "theme.blockFallback": "BundleStack-tilbud",

  "health.activeOffers": "Aktive tilbud",
  "health.activeOffersOk": "{count} aktivt/aktive tilbud konfigureret.",
  "health.activeOffersNone":
    "Ingen aktive tilbud. Opret et, og sæt status til Aktiv.",
  "health.createOffer": "Opret tilbud",
  "health.shopifyDiscounts": "Shopify-rabatter",
  "health.discountsOk": "Alle aktive tilbud har tilknyttede rabatregler.",
  "health.discountsMissing":
    "{count} aktivt/aktive tilbud mangler synkroniserede rabatter.",
  "health.syncDiscounts": "Synkroniser rabatter",
  "health.verification": "Rabatverifikation",
  "health.verificationOk": "Alle rabatregler er verificeret i Shopify.",
  "health.verificationMissing": "{count} rabat(ter) mangler i Shopify.",
  "health.recreate": "Genskab rabatter",
  "health.storefrontApi": "Storefront-API",
  "health.storefrontOk": "App-proxy konfigureret på /apps/bundlestack/offers",
  "health.ok": "ok",
  "health.warning": "advarsel",
  "health.error": "fejl",

  "offers.title": "Tilbud",
  "offers.create": "Opret tilbud",
  "offers.intro":
    "Mængdetrin og køb-én-få-én-tilbud får shoppere til at købe mere — synkroniseres automatisk som Shopify-rabatter ved checkout.",
  "offers.emptyHeading": "Ingen tilbud endnu",
  "offers.emptyBody":
    'Opret et mængdetilbud — f.eks. "Køb 2, spar 10 %" — eller et køb-én-få-én-gratis-tilbud, og tildel det til produkter eller kollektioner.',
  "offers.count": "{count} tilbud",
  "offers.count_other": "{count} tilbud",
  "offers.deleteAllTitle": "Slet alle tilbud?",
  "offers.deleteAllA11y": "Bekræft sletning af alle tilbud",
  "offers.deleteAllBody":
    "Dette sletter {count} tilbud permanent og fjerner alle synkroniserede Shopify-rabatter. Handlingen kan ikke fortrydes.",
  "offers.edit": "Rediger tilbud",
  "offers.editTitle": "Rediger tilbud",
  "offers.createTitle": "Opret tilbud",
  "offers.back": "← Tilbage til tilbud",
  "offers.details": "Tilbudsdetaljer",
  "offers.name": "Tilbudsnavn",
  "offers.namePlaceholder": "Mængderabat-tilbud",
  "offers.type": "Tilbudstype",
  "offers.typeQuantity": "Mængderabat",
  "offers.typeBogo": "Køb én, få én gratis",
  "offers.products": "Produkter",
  "offers.productsHelp":
    "Anvend dette tilbud på hele kataloget, bestemte produkter eller kollektioner. Kollektionstilbud omfatter produkter, der tilføjes senere.",
  "offers.allProducts": "Alle produkter",
  "offers.allProductsBogo":
    "Shopperne får den gratis vare på hvert produkt, når de køber den krævede mængde.",
  "offers.allProductsQty":
    "Shopperne ser trinene Køb 2 / Køb 3 på hver produktside.",
  "offers.specificProducts": "Bestemte produkter",
  "offers.collections": "Kollektioner",
  "offers.collectionsHelp":
    "Shopperne ser dette tilbud på hvert produkt i de valgte kollektioner. De kan blande forskellige produkter fra disse kollektioner for at nå Køb 2 eller mere. Nye produkter, der tilføjes senere, medtages automatisk.",
  "offers.browse": "Gennemse produkter",
  "offers.browseCollections": "Gennemse kollektioner",
  "offers.bogoSection": "Køb én, få én",
  "offers.tiersSection": "Mængdetrin",
  "offers.bogoHelp":
    "De billigste matchende enheder er gratis, når shopperen køber den krævede mængde af det samme produkt.",
  "offers.tiersHelp": "Angiv mængdetrin og den rabat, der skal anvendes.",
  "offers.buy": "Køb",
  "offers.getFree": "Få gratis",
  "offers.minQty": "Minimumsmængde",
  "offers.discount": "Rabat",
  "offers.removeTier": "Fjern trin {n}",
  "offers.remove": "Fjern",
  "offers.addTier": "Tilføj trin",
  "offers.summary": "Oversigt",
  "offers.deal": "Deal",
  "offers.redemptions": "Indløsninger",
  "offers.discountsSynced": "Rabatter synkroniseret",
  "offers.status": "Status",
  "offers.danger": "Farezone",
  "offers.dangerBody":
    "Slet dette tilbud permanent, og fjern dets Shopify-rabatter.",
  "offers.productCount": "{count} produkt",
  "offers.productCount_other": "{count} produkter",
  "offers.collectionCount": "{count} kollektion",
  "offers.collectionCount_other": "{count} kollektioner",
  "offers.tierCount": "{count} trin",
  "offers.tierCount_other": "{count} trin",
  "offers.tiersRedemptions":
    "{tiers} trin · {uses} indløsninger",
  "offers.syncedToShopify": " · synkroniseret til Shopify",
  "offers.buyPlusOff": "Køb {qty}+ → {off}",
  "offers.buyQty": "Køb {qty}+",
  "offers.pctOff": "{value} % rabat",
  "offers.amtOff": "${value} rabat",
  "offers.redemptionsCount": "{count} indløsninger",
  "offers.synced": "Synkroniseret til Shopify",
  "offers.notSynced": "Ikke synkroniseret endnu",
  "offers.deleteConfirm":
    'Slet "{title}"? De synkroniserede Shopify-rabatter fjernes.',
  "offers.mixed": "Blandet",
  "offers.percentage": "Procent",
  "offers.fixedAmount": "Fast beløb",
  "offers.bogo": "BOGO",
  "offers.quantityBreak": "Mængdetrin",
  "offers.upToPct": "Op til {value} % rabat",
  "offers.upToAmt": "Op til ${value} rabat",

  "widget.look": "Widget-udseende",
  "widget.lookHelp":
    "Overskrift og farver til produktside-widgetten. Match tema bruger din butiks knapper og tekst. Checkout-rabatter forbliver de samme.",
  "widget.presets": "Udseendeforudindstillinger",
  "widget.heading": "Overskrift",
  "widget.matchTheme": "Match tema",
  "widget.emerald": "Smaragd",
  "widget.navy": "Marineblå",
  "widget.liveTheme":
    "Live produktsider bruger farverne for Læg i kurv og tekst fra dit tema. Forhåndsvisningen nedenfor er et eksempel.",
  "widget.themeNote": "Farverne følger dit live tema.",
  "widget.preview": "Forhåndsvisning",
  "widget.accent": "Accent",
  "widget.background": "Baggrund",
  "widget.text": "Tekst",
  "widget.selectedRow": "Valgt række",
  "widget.colorAria": "Farve for {label}",
  "widget.layout": "Trinlayout",
  "widget.layoutHelp":
    "Vis mængdetrin som en lodret liste, en vandret række der ombrydes, eller et ombrydende gitter med trin i samme bredde.",
  "widget.layoutStack": "Lodret liste",
  "widget.layoutRow": "Vandret række",
  "widget.layoutWrap": "Vandret ombrydning",
  "widget.previewQty": "Antal",
  "widget.previewAtc": "Læg i kurv",
  "widget.placement": "Placering",
  "widget.placementHelp":
    "Hvor widgetten sidder på produktsiden. Under prisen holder den over mængdevælgeren og Læg i kurv.",
  "widget.placementTheme": "Position i temaeditoren",
  "widget.placementAfterPrice": "Under prisen, over Læg i kurv",
  "widget.placementBeforeAtc": "Lige over Læg i kurv",
  "billing.switchFree": "Skift til Gratis",
  "billing.changeInShopify": "Skift til {plan} i Shopify",
  "billing.upgradeTo": "Opgrader til {plan}",
  "billing.downgradeTo": "Nedgrader til {plan}",
  "billing.perMonth": "/ måned",
  "billing.cancelPaid": "Opsig betalt abonnement",
  "billing.approvePending":
    "Godkend planen {plan} ({price}/md.) i Shopify for at aktivere fakturering. Din nuværende plan forbliver {current}, indtil godkendelsen er fuldført.",
  "billing.approveInShopify": "Godkend {plan} i Shopify",
  "billing.testMode":
    "Testfakturering er slået til for denne butik — gebyrer vises som testabonnementer, indtil du installerer på en live butik.",
  "billing.removeTheme": "Fjern temablokken:",

  "storefront.heading": "Køb mere, spar mere",
  "storefront.buy": "Køb {qty}",
  "storefront.buyGetFree": "Køb {buy} og få {get} gratis",
  "storefront.buySave": "Køb {qty}, spar {saving}",
  "storefront.free": "Gratis",
  "storefront.savePercent": "Spar {value}%",
  "storefront.saveAmount": "Spar {value}",
  "storefront.each": "stk.",
  "storefront.unitEach": "{price} stk.",

  "picker.search": "Søg produkter",
  "picker.searchCollections": "Søg kollektioner",
  "picker.empty":
    "Ingen produkter valgt. Klik på gennemse for at vælge produkter til dette tilbud.",
  "picker.emptyCollections":
    "Ingen kollektioner valgt. Klik på gennemse for at vælge kollektioner til dette tilbud.",
  "picker.included": "Inkluderet i tilbuddet",
  "picker.remove": "Fjern {title}",

  "table.recent": "Seneste tilbud",
  "table.empty": "Ingen tilbud endnu. ",
  "table.createFirst": "Opret dit første tilbud",
  "table.offerName": "Tilbudsnavn",
  "table.status": "Status",
  "table.products": "Produkter",
  "table.discountType": "Rabattype",
  "table.created": "Oprettet",
  "table.redemptions": "Indløsninger",
  "table.edit": "Rediger",
  "table.viewAll": "Se alle tilbud",

  "top.title": "Bedst ydende tilbud",
  "top.empty": "Opret et tilbud for at se ydeevne her.",
  "top.uses": "{count} anvendelser",

  "chart.title": "Rabatindløsninger over tid",
  "chart.empty":
    "Indløsningstal vises her, når shoppere bruger dine mængdetrin.",
  "chart.aria": "Rabatindløsninger de seneste 30 dage",

  "promotions.title": "Kampagner",
  "promotions.introPaid":
    "Øg ordreværdien ud over mængdetrin. Hver type synkroniseres automatisk til checkout — shopperne ser dealen på produktsiden, når du har gemt tema-indlejringen.",
  "promotions.introFree":
    "BOGO, gratis gaver, mix and match og ofte købt sammen er inkluderet. Shopperne vælger hvert mix-and-match-stykke på produktsiden. Bundle-byggere låses op med Pro.",
  "promotions.count": "{count} kampagne",
  "promotions.count_other": "{count} kampagner",
  "promotions.live": "{count} live",
  "promotions.bogo": "BOGO",
  "promotions.bogoShort": "BOGO",
  "promotions.bogoDesc":
    "Køb X, få Y gratis eller med rabat — klassisk mængde-upsell.",
  "promotions.bogoExample": "Køb 1, få 1 gratis",
  "promotions.gifts": "Gratis gaver",
  "promotions.giftsShort": "Gaver",
  "promotions.giftsDesc":
    "Beløn kurve, der når en beløbs- eller mængdegrænse, med et gratis produkt.",
  "promotions.giftsExample": "Gratis gave over $50",
  "promotions.mix": "Mix & match",
  "promotions.mixShort": "Mix",
  "promotions.mixDesc":
    "Når shopperne vælger Køb 2 eller mere, vælger de hvert stykke fra de valgte produkter eller kollektioner. Rabatten gælder ved checkout.",
  "promotions.mixExample": "Vilkårlige 3, 15 % rabat",
  "promotions.builder": "Bundle-bygger",
  "promotions.builderShort": "Bygger",
  "promotions.builderDesc":
    "Guidede kits i flere trin (vælg base, tilbehør, ekstra) med en bundlepris.",
  "promotions.builderExample": "Vælg et kit, spar 10 %",
  "promotions.fbt": "Ofte købt sammen",
  "promotions.fbtShort": "FBT",
  "promotions.fbtDesc":
    "Upsells på produktsiden, der giver rabat på komplementære varer, der købes sammen.",
  "promotions.fbtExample": "Tilbehør 10 % rabat",
  "promotions.locked":
    "Denne kampagnetype er inkluderet i planen {plan}. Din nuværende plan er {current}.",
  "promotions.deleteConfirm":
    'Slet "{title}"? Dette kan ikke fortrydes.',
  "promotions.synced": " · synkroniseret ved checkout",
  "promotions.pending": " · checkout-synkronisering afventer",
  "promotions.newTitle": "Ny {label}",
  "promotions.details": "Tilbudsdetaljer",
  "promotions.name": "Navn",
  "promotions.getProducts": "Produkter der gives",
  "promotions.giftProducts": "Gaveprodukter",
  "promotions.recommended": "Anbefalede produkter",
  "promotions.rules": "Regler",
  "promotions.buyQty": "Købsmængde",
  "promotions.getQty": "Mængde der gives",
  "promotions.getDiscount": "Rabat der gives",
  "promotions.free": "Gratis",
  "promotions.pctOff": "Procentrabat",
  "promotions.fixedOff": "Fast rabatbeløb",
  "promotions.discountValue": "Rabatværdi",
  "promotions.sameProduct": "Samme produkt",
  "promotions.sameYes": "Ja (samme produkt)",
  "promotions.sameNo": "Nej (andre produkter der gives)",
  "promotions.minSubtotal": "Min. subtotal (USD)",
  "promotions.minQty": "Min. mængde",
  "promotions.giftQty": "Gavemængde",
  "promotions.autoAdd": "Tilføj gave automatisk",
  "promotions.autoNo": "Nej — kunden vælger",
  "promotions.autoYes": "Ja — tilføj automatisk",
  "promotions.minItems": "Minimum antal varer",
  "promotions.discountType": "Rabattype",
  "promotions.percentage": "Procent",
  "promotions.fixedAmount": "Fast beløb",
  "promotions.steps": "Trin",
  "promotions.bundleDiscountType": "Bundle-rabattype",
  "promotions.headline": "Overskrift",
  "promotions.requireAll": "Kræv alle anbefalede",
  "promotions.summaryBuyGet": "Køb {buy}, få {get} {deal}",
  "promotions.summaryGiftOver": "Gratis gave over ${amount}",
  "promotions.summaryGiftAt": "Gratis gave ved {count}+ varer",
  "promotions.summaryGift": "Gratis gavetilbud",
  "promotions.summaryMix": "Vilkårlige {count}+ · {off}",
  "promotions.summaryBuilder": "{count} trin · {off}",
  "promotions.summaryFbt": "{count} upsell(s) · {off}",
  "promotions.back": "← Tilbage",
  "promotions.createTitle": "Opret {label}",
  "promotions.editTitle": "Rediger {label}",
  "promotions.dealFree": "gratis",
  "promotions.dealPct": "{value} % rabat",
  "promotions.dealAmt": "${value} rabat",
  "promotions.backTo": "← Tilbage til {label}",
  "promotions.allPromotions": "← Alle kampagner",
  "promotions.syncHelp":
    "Aktive {label}-tilbud synkroniseres til Shopify via BundleStack Discount Function. {description}",
  "promotions.anchorProducts": "Ankerprodukter",
  "promotions.productsHelp": "Produkter, der er inkluderet i denne kampagne.",
  "promotions.mixTargeting": "Mix-and-match-varer",
  "promotions.mixTargetingHelp":
    "Shopperne vælger hvert stykke fra bestemte produkter, en vilkårlig kollektion eller de kollektioner, du vælger.",
  "promotions.anyCollection": "Vilkårlig kollektion",
  "promotions.anyCollectionHelp":
    "Shopperne vælger en kollektion, som dette produkt tilhører, og derefter produkter fra den kollektion.",
  "promotions.productsHelpGift":
    "Valgfrie kvalificerende produkter. Lad feltet være tomt for at gælde i hele butikken, når grænserne er nået.",
  "promotions.productsHelpFbt":
    "Produkter, hvor upsell for ofte købt sammen skal vises.",
  "promotions.getProductsHelp":
    "Produkter, som shopperen får med rabat, når købsbetingelsen er opfyldt.",
  "promotions.giftProductsHelp":
    "Produkter, der tildeles, når kurven når grænsen.",
  "promotions.recommendedHelp":
    "Komplementære varer med rabat, når de købes sammen med et ankerprodukt.",
  "promotions.browseGet": "Gennemse produkter der gives",
  "promotions.browseGift": "Gennemse gaveprodukter",
  "promotions.browseRecommended": "Gennemse anbefalede produkter",
  "promotions.dangerBody": "Slet dette {label}-tilbud permanent.",
  "promotions.deleteOffer": "Slet tilbud",
  "promotions.emptyTitle": "Ingen {label} endnu",
  "promotions.deleteAllTitle": "Slet alle {label}-tilbud?",
  "promotions.deleteAllA11y": "Bekræft sletning af alle {label}-tilbud",
  "promotions.deleteAllBody":
    "Dette sletter {count} tilbud permanent.",
  "promotions.defaultSteps":
    'Standardtrin: "Vælg din base" og "Tilføj ekstra". Produktvælgere pr. trin kommer i en senere opdatering.',
  "promotions.newName": "Ny {label}",

  "coupons.title": "Kuponer",
  "coupons.locked":
    "Kuponer er inkluderet i planen {plan}. Din nuværende plan er {current}.",
  "coupons.create": "Opret kupon",
  "coupons.intro":
    "Checkout-koder til en procent eller et fast beløb i rabat. Shopperne indtaster koden ved checkout — det er Shopify-rabatkoder, ikke gavekortsaldi.",
  "coupons.emptyTitle": "Opret din første kode",
  "coupons.emptyBody":
    "Prøv noget, shopperne husker, f.eks. SAVE10 for 10 % rabat, eller et fast beløb som gaveagtig kredit ved checkout.",
  "coupons.noCodes": "Ingen koder endnu",
  "coupons.deleteAllTitle": "Slet alle kuponer?",
  "coupons.deleteAllA11y": "Bekræft sletning af alle kuponer",
  "coupons.deleteAllBody":
    "Dette sletter {count} kupon(er) permanent og fjerner synkroniserede Shopify-rabatkoder.",
  "coupons.deleteConfirm":
    'Slet "{title}" ({code})? Den synkroniserede Shopify-rabatkode fjernes.',
  "coupons.synced": "Synkroniseret til Shopify",
  "coupons.notSynced": "Ikke synkroniseret endnu",
  "coupons.details": "Kupondetaljer",
  "coupons.name": "Navn",
  "coupons.code": "Kode",
  "coupons.discount": "Rabat",
  "coupons.type": "Type",
  "coupons.pctOff": "Procentrabat",
  "coupons.fixedOff": "Fast rabatbeløb",
  "coupons.limits": "Grænser og tidsplan",
  "coupons.usageLimit": "Samlet brugsgrænse",
  "coupons.oncePer": "Én gang pr. kunde",
  "coupons.starts": "Starter",
  "coupons.ends": "Slutter",
  "coupons.summary": "Oversigt",
  "coupons.usage": "Brug",
  "coupons.status": "Status",
  "coupons.danger": "Farezone",
  "coupons.back": "← Tilbage til kuponer",
  "coupons.createTitle": "Opret kupon",
  "coupons.editTitle": "Rediger kupon",
  "coupons.discountHelp":
    "Procentkuponer reducerer kurven med en procent. Kuponer med fast beløb virker som gaveagtig checkout-kredit (synkroniseret som Shopify-rabatkode — ikke et Shopify-gavekortsaldo).",
  "coupons.percent": "Procent",
  "coupons.amountUsd": "Beløb (USD)",
  "coupons.unlimited": "Ubegrænset",
  "coupons.usageTotal": "{count} i alt",
  "coupons.oncePerSuffix": " · én gang pr. kunde",
  "coupons.dangerBody":
    "Slet denne kupon permanent, og fjern dens Shopify-rabatkode.",
  "coupons.namePlaceholder": "Sommerudsalg",
  "coupons.defaultTitle": "Velkomstrabat",
  "coupons.lockedBanner":
    "Kuponer er inkluderet i planen {plan}. Din nuværende plan er {current}.",

  "billing.title": "Fakturering og afinstallation",
  "billing.hosted":
    "Planændringer bruger Shopifys hostede planside. Åbn Support nedenfor for at godkende gebyret på $2/måned i Shopify-admin.",
  "billing.intro":
    "Appen er gratis. Tilføj kundesupport for $2/måned, faktureret via Shopify i en 30-dages cyklus. Opsig når som helst.",
  "billing.current": "Nuværende plan",
  "billing.plan": "Plan",
  "billing.monthly": "Månedlig pris",
  "billing.redemptions": "Rabatindløsninger",
  "billing.subscription": "Shopify-abonnement",
  "billing.active": "Aktiv: {name}",
  "billing.plans": "Prisplaner",
  "billing.plansIntro":
    "Gratis omfatter mængdetrin, BOGO, gratis gaver, mix & match, upsells på produktsiden og kuponer. Pro-planen låser byggere og e-mailhjælp op — godkend gebyret på $2/måned i Shopify. Du kan vende tilbage til Gratis når som helst uden at geninstallere.",
  "billing.how": "Sådan fungerer fakturering",
  "billing.howFree":
    "Gratis omfatter ubegrænsede mængdetrin-, BOGO- og gratis gavetilbud, mix & match, upsells på produktsiden, kuponer, temawidgetten og fototags samt automatiske Shopify-rabatter",
  "billing.howPro":
    "Pro koster $2/måned og tilføjer bundle-byggere og e-mailkundesupport — godkend gebyret i Shopify (faktureres ikke automatisk)",
  "billing.howReturn": "Vend tilbage til Gratis når som helst fra denne side",
  "billing.howRedemptions":
    "Rabatindløsninger tælles fra dine synkroniserede automatiske Shopify-rabatter",
  "billing.howUninstall": "Afinstallation stopper nye gebyrer med det samme",
  "billing.uninstall": "Garanti for ren afinstallation",
  "billing.uninstallBody":
    "Når du afinstallerer BundleStack, fjerner vi automatisk alle rabatregler, som appen har oprettet. Tilbudskonfigurationen gemmes kortvarigt til en mulig geninstallation og slettes derefter, når Shopify sender anmodningen om sletning af butiksdata (inden for 48 timer).",
  "billing.deleted": "✓ Alle automatiske BundleStack-rabatter slettes",
  "billing.erased":
    "✓ Tilbudsdata slettes via Shopifys shop/redact-webhook",
  "billing.openTheme": "Åbn temaeditor",
  "billing.choose": "Vælg {plan}",
  "billing.downgrade": "Tilbage til Gratis",
  "billing.currentBadge": "Nuværende plan",
  "billing.freeCap":
    "Mængdetrin, BOGO, gratis gaver, mix & match, upsells på produktsiden og kuponer",
  "billing.proCap":
    "Bundle-byggere og e-mailsupport",
  "billing.freeF0": "Ubegrænsede mængdetrin-, BOGO- og gratis gavetilbud",
  "billing.freeF1": "Mix & match med stykvælger på produktsiden",
  "billing.freeF2": "Rabatkoder ved checkout (kuponer)",
  "billing.freeF3": "Temawidget på produktsiden og fototags",
  "billing.freeF4": "Automatisk synkronisering af Shopify-rabatter",
  "billing.freeF5": "Overvågning af butiksstatus",
  "billing.proF0": "Alt i Gratis",
  "billing.proF1":
    "Bundle-byggere",
  "billing.proF2": "E-mailkundesupport",
  "billing.proF3": "E-mailkundesupport",

  "support.title": "Support",
  "support.thanks":
    "Tak — din besked er modtaget. Hvis der skal svares, bruger vi e-mailen på din Shopify-medarbejderkonto.",
  "support.account": "Din Shopify-konto",
  "support.store": "Butik: {shop}",
  "support.signedIn": "Logget ind som: {name}",
  "support.replies":
    "Svar sendes til e-mailen på din Shopify-medarbejderkonto — den samme, du bruger til at logge ind i Shopify-admin.",
  "support.send": "Send en besked",
  "support.subject": "Emne",
  "support.subjectPh": "Kort resumé af dit problem",
  "support.message": "Besked",
  "support.messagePh":
    "Medtag trin til at genskabe problemet, tilbudsnavn og hvad du forventede skulle ske.",
  "support.privacyNote":
    "Medtag ikke kundenavne, e-mails eller ordredetaljer. Vi bruger din Shopify-login-e-mail til opfølgning — en separat supportadresse er ikke nødvendig.",
  "support.sendBtn": "Send besked",
  "support.locked":
    "E-mailkundesupport er inkluderet i Pro-planen for $2/måned sammen med bundle-byggere. Mængdetrin, BOGO, gratis gaver, mix & match, upsells på produktsiden og kuponer forbliver på Gratis.",
  "support.faq": "Ofte stillede spørgsmål",
  "support.faqDiscount": "Mangler rabatten ved checkout?",
  "support.faqDiscountBody":
    " Bekræft, at tilbuddet er Aktivt, at produktet er inkluderet, og at kurvens mængde når trinnets minimum.",
  "support.faqWidget": "Mangler widgetten?",
  "support.faqWidgetBody":
    " Temaeditor → produktskabelon → tilføj BundleStack-blokken. Tjek Butiksstatus på Oversigt.",
  "support.faqUninstall": "Afinstallerer du?",
  "support.faqUninstallBody":
    " Rabatter og tilbudsdata fjernes automatisk, når du afinstallerer appen.",
  "support.required": "Emne og besked er påkrævet.",
  "support.proOnly":
    "Kundesupport er inkluderet i Pro-planen ($2/måned).",

  "connect.title": "Forbind AI-assistenter",
  "connect.planNote":
    "MCP er inkluderet på Gratis til mængdetrin, BOGO, gratis gaver, mix & match, FBT og kuponer. Bundle-byggere forbliver på Pro.",
  "connect.urlHeading": "MCP-server-URL",
  "connect.urlBody":
    "Tilføj denne eksterne MCP-URL i Claude, ChatGPT eller Cursor. Forbindelsen er butiksspecifik og bruger Shopify-login eller et token fra denne side.",
  "connect.shop": "Forbundet butik: {shop}",
  "connect.tokenHeading": "Forbindelsestoken",
  "connect.tokenBody":
    "Opret et token til apps, der bruger en Bearer-header. Kopiér det nu — BundleStack gemmer kun et hash.",
  "connect.tokenOnce": "Kopiér dette token nu. Det vises ikke igen.",
  "connect.tokenName": "Tokennavn",
  "connect.tokenNamePlaceholder": "Claude på min bærbare",
  "connect.createToken": "Opret token",
  "connect.oauthHeading": "Forbind med Shopify-login",
  "connect.oauthBody":
    "Apps, der understøtter ekstern MCP-OAuth, kan åbne URL’en ovenfor og derefter logge ind med Shopify. Det er ikke nødvendigt at indsætte et token.",
  "connect.stepClaude":
    "Claude: Indstillinger → Connectors → Tilføj brugerdefineret connector → indsæt MCP-URL’en og fuldfør Shopify-login.",
  "connect.stepChatgpt":
    "ChatGPT: Indstillinger → Connectors → tilføj en ekstern MCP-server med URL’en ovenfor.",
  "connect.stepCursor":
    "Cursor: tilføj en MCP-server med URL’en og Authorization Bearer-tokenet fra denne side.",
  "connect.toolsHeading": "Hvad assistenter kan gøre",
  "connect.toolsBody":
    "Assistenter kan liste og redigere denne butiks BundleStack-tilbud. Skrivninger, der ændrer live rabatter, beder først om bekræftelse.",
  "connect.toolsRead":
    "Læs: list og hent tilbud, kampagner og kuponer; plan; butiksstatus; synkroniseringsstatus.",
  "connect.toolsWrite":
    "Skriv: opret eller opdater mængdetilbud, BOGO, mix & match, gratis gaver, FBT og kuponer; sæt dem på pause eller aktivér dem.",
  "connect.toolsPro": "Bundle-bygger-værktøjer kræver Pro-planen.",
  "connect.connectedHeading": "Aktive forbindelser",
  "connect.connectedEmpty": "Ingen AI-assistenter er forbundet endnu.",
  "connect.revoke": "Tilbagekald",
};

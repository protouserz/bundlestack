import type { Messages } from "./en";

export const nb: Messages = {
  "nav.dashboard": "Oversikt",
  "nav.offers": "Tilbud",
  "nav.promotions": "Kampanjer",
  "nav.coupons": "Kuponger",
  "nav.connect": "Koble til",
  "nav.billing": "Fakturering",
  "nav.support": "Support",

  "footer.helpTrust": "Hjelp og tillit",
  "footer.support": "Support",
  "footer.privacy": "Personvernerklæring",

  "common.loading": "Laster",
  "common.save": "Lagre",
  "common.saving": "Lagrer…",
  "common.cancel": "Avbryt",
  "common.delete": "Slett",
  "common.create": "Opprett",
  "common.edit": "Rediger",
  "common.dismiss": "Lukk",
  "common.pro": "Pro",
  "common.free": "Gratis",
  "common.tryToFix": "Prøv å rette",
  "common.fixing": "Retter…",
  "common.manage": "Administrer",
  "common.view": "Vis",
  "common.upgradeToPro": "Oppgrader til Pro",
  "common.deleteAll": "Slett alle",
  "common.currentPlan": "Nåværende plan",
  "common.yes": "Ja",
  "common.no": "Nei",
  "common.actions": "Handlinger",

  "status.active": "Aktiv",
  "status.draft": "Utkast",
  "status.paused": "Satt på pause",
  "status.activeHelpOffer":
    "Tilbudet er aktivt og tilgjengelig for kunder.",
  "status.draftHelpOffer":
    "Tilbudet er lagret, men rabattene er ikke synkronisert ennå.",
  "status.pausedHelpOffer":
    "Tilbudet er satt på pause, og rabattene fjernes.",
  "status.activeHelpPromo":
    "Tilbudet er live for kunder og synkroniseres til Shopify Discount Function.",
  "status.draftHelpPromo":
    "Lagret i BundleStack, men ikke tilbudt kundene ennå.",
  "status.pausedHelpPromo":
    "Skjult for kunder til du aktiverer det igjen.",
  "status.activeHelpCoupon":
    "Koden er live i Shopify, og kunder kan løse den inn i kassen.",
  "status.draftHelpCoupon":
    "Lagret i BundleStack, men ikke synkronisert til Shopify ennå.",
  "status.pausedHelpCoupon":
    "Fjerner Shopify-rabattkoden til du aktiverer den igjen.",

  "dashboard.title": "Oversikt",
  "dashboard.offerLive": "Tilbudet ditt er live",
  "dashboard.customizeOffer": "Tilpass tilbud",
  "dashboard.createOffer": "Opprett tilbud",
  "dashboard.showOnProductPages": "Vis på produktsider",
  "dashboard.reportingPeriod": "Rapportperiode: {range}",
  "dashboard.promotionsAndCoupons": "Kampanjer og kuponger",
  "dashboard.promotionsPaid":
    "BOGO, gratisgaver, mix and match, pakkebyggere, ofte kjøpt sammen og rabattkoder i kassen.",
  "dashboard.promotionsFree":
    "BOGO, gratisgaver, mix and match, ofte kjøpt sammen og rabattkoder i kassen er inkludert. Kundene velger hver mix-and-match-del på produktsiden. Pakkebyggere låses opp med Pro.",
  "dashboard.refreshStats": "Oppdater innløsningsstatistikk",
  "dashboard.planLine": "Nåværende plan: ",
  "dashboard.perMonth": " · ${price}/mnd.",
  "dashboard.freeTier": " · Gratisplan",
  "dashboard.viewBilling": "Se faktureringsdetaljer",
  "dashboard.systemChecks": "Systemsjekker",

  "metrics.activeOffers": "Aktive tilbud",
  "metrics.totalConfigured": "{count} konfigurert totalt",
  "metrics.discountRedemptions": "Rabattinnløsninger",
  "metrics.redemptionsSynced": "Synkronisert fra automatiske Shopify-rabatter",
  "metrics.redemptionsEmpty": "Oppdateres når kunder bruker mengdetrappene dine",
  "metrics.storeHealth": "Butikkstatus",
  "metrics.healthGood": "God",
  "metrics.healthAttention": "Trenger oppmerksomhet",
  "metrics.healthCritical": "Handling kreves",
  "metrics.allOperational": "Alle systemer fungerer",
  "metrics.reviewChecks": "Gå gjennom systemsjekkene nedenfor",

  "setup.heading": "Gjør det til ditt",
  "setup.subtitle":
    "Standardtilbudet er allerede live i kassen. Endre først produkter og prosenter, og vis deretter eventuelt widgeten på produktsider.",
  "setup.changeProductsTitle": "Endre produkter og rabatter",
  "setup.changeProductsBody":
    "Kassen kjører allerede Kjøp 2 spar 10 % og Kjøp 3 spar 15 % på hvert produkt. Velg bestemte produkter, endre prosentene, eller bytt til BOGO.",
  "setup.showWidgetTitle": "Vis dette på produktsider",
  "setup.showWidgetBody":
    "Kassen fungerer allerede. Ett Lagre i temaredigereren plasserer widgeten over Legg i handlekurven. Overskrift og farger finnes i blokkinnstillingene.",
  "setup.confirmTitle": "Bekreft på et live produkt",
  "setup.confirmBodyNamed":
    "Når du har lagret temaet, åpne {title}. Den samme widgeten skal vises over Legg i handlekurven.",
  "setup.confirmBody":
    "Når du har lagret temaet, åpne et hvilket som helst produkt. Den samme widgeten skal vises over Legg i handlekurven.",
  "setup.previewLive": "Forhåndsvis på et live produkt",
  "setup.createTitle": "Opprett et tilbud",
  "setup.createBody":
    "Angi mengdetrapper for Kjøp 2 / Kjøp 3 eller et kjøp-én-få-én-gratis-tilbud, og sett deretter tilbudet til Aktiv.",
  "setup.showOffersTitle": "Vis tilbud på produktsider",
  "setup.showOffersBody":
    "Kassen fungerer allerede når et tilbud er aktivt. Ett Lagre i temaredigereren plasserer widgeten på produktsider.",

  "theme.liveOnProductPages": "Live på produktsider",
  "theme.liveAtCheckout": "Mengdetrapper er live i kassen",
  "theme.embedOn":
    "{name} er aktivt i det publiserte temaet ditt. Kasserabatter og produktsidewidgeten er begge slått på. Endre produkter, prosenter eller widgetfarger når som helst.",
  "theme.embedOff":
    "Kjøp 2 spar 10 % og Kjøp 3 spar 15 % gjelder allerede i kassen på hvert produkt. Kundene skriver ikke inn en kode. Endre produkter eller prosenter når som helst.",
  "theme.optionalWidget":
    "Valgfritt: vis det samme tilbudet på produktsider. Aktiver {name} i temaredigereren for å angi overskrift og farger, og klikk deretter på Lagre.",
  "theme.previewNamedOn": "Forhåndsvisning av {title} på en produktside.",
  "theme.previewLiveWidget": "Forhåndsvisning av den live produktsidewidgeten.",
  "theme.previewNamedCheckout":
    "Forhåndsvisning av {title} — dette er allerede det kassen vil gi rabatt på.",
  "theme.previewInsideApp":
    "Forhåndsvisning i appen. Kassen bruker allerede disse trappene.",
  "theme.previewAria": "Eksempel på mengdetilbud",
  "theme.openLiveProduct": "Åpne live produkt",
  "theme.blockFallback": "BundleStack-tilbud",

  "health.activeOffers": "Aktive tilbud",
  "health.activeOffersOk": "{count} aktivt/aktive tilbud konfigurert.",
  "health.activeOffersNone":
    "Ingen aktive tilbud. Opprett ett, og sett status til Aktiv.",
  "health.createOffer": "Opprett tilbud",
  "health.shopifyDiscounts": "Shopify-rabatter",
  "health.discountsOk": "Alle aktive tilbud har tilknyttede rabattregler.",
  "health.discountsMissing":
    "{count} aktivt/aktive tilbud mangler synkroniserte rabatter.",
  "health.syncDiscounts": "Synkroniser rabatter",
  "health.verification": "Rabattverifisering",
  "health.verificationOk": "Alle rabattregler er verifisert i Shopify.",
  "health.verificationMissing": "{count} rabatt(er) mangler i Shopify.",
  "health.recreate": "Opprett rabatter på nytt",
  "health.storefrontApi": "Storefront-API",
  "health.storefrontOk": "App-proxy konfigurert på /apps/bundlestack/offers",
  "health.ok": "ok",
  "health.warning": "advarsel",
  "health.error": "feil",

  "offers.title": "Tilbud",
  "offers.create": "Opprett tilbud",
  "offers.intro":
    "Mengdetrapper og kjøp-én-få-én-tilbud får kunder til å kjøpe mer — synkroniseres automatisk som Shopify-rabatter i kassen.",
  "offers.emptyHeading": "Ingen tilbud ennå",
  "offers.emptyBody":
    'Opprett et mengdetilbud — f.eks. "Kjøp 2, spar 10 %" — eller et kjøp-én-få-én-gratis-tilbud, og tildel det til produkter eller samlinger.',
  "offers.count": "{count} tilbud",
  "offers.count_other": "{count} tilbud",
  "offers.deleteAllTitle": "Slette alle tilbud?",
  "offers.deleteAllA11y": "Bekreft sletting av alle tilbud",
  "offers.deleteAllBody":
    "Dette sletter {count} tilbud permanent og fjerner alle synkroniserte Shopify-rabatter. Handlingen kan ikke angres.",
  "offers.edit": "Rediger tilbud",
  "offers.editTitle": "Rediger tilbud",
  "offers.createTitle": "Opprett tilbud",
  "offers.back": "← Tilbake til tilbud",
  "offers.details": "Tilbudsdetaljer",
  "offers.name": "Tilbudsnavn",
  "offers.namePlaceholder": "Mengderabattilbud",
  "offers.type": "Tilbudstype",
  "offers.typeQuantity": "Mengderabatt",
  "offers.typeBogo": "Kjøp én, få én gratis",
  "offers.products": "Produkter",
  "offers.productsHelp":
    "Bruk dette tilbudet på hele katalogen, bestemte produkter eller samlinger. Samlingstilbud omfatter produkter som legges til senere.",
  "offers.allProducts": "Alle produkter",
  "offers.allProductsBogo":
    "Kundene får den gratis varen på hvert produkt når de kjøper den påkrevde mengden.",
  "offers.allProductsQty":
    "Kundene ser trappene Kjøp 2 / Kjøp 3 på hver produktside.",
  "offers.specificProducts": "Bestemte produkter",
  "offers.collections": "Samlinger",
  "offers.collectionsHelp":
    "Kundene ser dette tilbudet på hvert produkt i de valgte samlingene. De kan blande ulike produkter fra disse samlingene for å nå Kjøp 2 eller mer. Nye produkter som legges til senere, tas med automatisk.",
  "offers.browse": "Bla gjennom produkter",
  "offers.browseCollections": "Bla gjennom samlinger",
  "offers.bogoSection": "Kjøp én, få én",
  "offers.tiersSection": "Mengdetrapper",
  "offers.bogoHelp":
    "De billigste matchende enhetene er gratis når kunden kjøper den påkrevde mengden av samme produkt.",
  "offers.tiersHelp": "Angi mengdetrappene og rabatten som skal brukes.",
  "offers.buy": "Kjøp",
  "offers.getFree": "Få gratis",
  "offers.minQty": "Minimumsmengde",
  "offers.discount": "Rabatt",
  "offers.removeTier": "Fjern trapp {n}",
  "offers.remove": "Fjern",
  "offers.addTier": "Legg til trapp",
  "offers.summary": "Sammendrag",
  "offers.deal": "Deal",
  "offers.redemptions": "Innløsninger",
  "offers.discountsSynced": "Rabatter synkronisert",
  "offers.status": "Status",
  "offers.danger": "Faresone",
  "offers.dangerBody":
    "Slett dette tilbudet permanent, og fjern Shopify-rabattene.",
  "offers.productCount": "{count} produkt",
  "offers.productCount_other": "{count} produkter",
  "offers.collectionCount": "{count} samling",
  "offers.collectionCount_other": "{count} samlinger",
  "offers.tierCount": "{count} trapp",
  "offers.tierCount_other": "{count} trapper",
  "offers.tiersRedemptions":
    "{tiers} trapp(er) · {uses} innløsninger",
  "offers.syncedToShopify": " · synkronisert til Shopify",
  "offers.buyPlusOff": "Kjøp {qty}+ → {off}",
  "offers.buyQty": "Kjøp {qty}+",
  "offers.pctOff": "{value} % rabatt",
  "offers.amtOff": "${value} rabatt",
  "offers.redemptionsCount": "{count} innløsninger",
  "offers.synced": "Synkronisert til Shopify",
  "offers.notSynced": "Ikke synkronisert ennå",
  "offers.deleteConfirm":
    'Slette "{title}"? De synkroniserte Shopify-rabattene fjernes.',
  "offers.mixed": "Blandet",
  "offers.percentage": "Prosent",
  "offers.fixedAmount": "Fast beløp",
  "offers.bogo": "BOGO",
  "offers.quantityBreak": "Mengdetrapp",
  "offers.upToPct": "Opptil {value} % rabatt",
  "offers.upToAmt": "Opptil ${value} rabatt",

  "widget.look": "Widgetutseende",
  "widget.lookHelp":
    "Overskrift og farger for produktsidewidgeten. Match tema bruker butikkens knapper og tekst. Kasserabattene forblir de samme.",
  "widget.presets": "Utseendeforvalg",
  "widget.heading": "Overskrift",
  "widget.matchTheme": "Match tema",
  "widget.emerald": "Smaragd",
  "widget.navy": "Marineblå",
  "widget.liveTheme":
    "Live produktsider bruker fargene for Legg i handlekurven og tekst fra temaet ditt. Forhåndsvisningen nedenfor er et eksempel.",
  "widget.themeNote": "Fargene følger det live temaet ditt.",
  "widget.preview": "Forhåndsvisning",
  "widget.accent": "Aksent",
  "widget.background": "Bakgrunn",
  "widget.text": "Tekst",
  "widget.selectedRow": "Valgt rad",
  "widget.colorAria": "Farge for {label}",
  "widget.layout": "Trapplayout",
  "widget.layoutHelp":
    "Vis mengdetrapper som en loddrett liste, en vannrett rad som brytes, eller et brytende rutenett med trapper i samme bredde.",
  "widget.layoutStack": "Loddrett liste",
  "widget.layoutRow": "Vannrett rad",
  "widget.layoutWrap": "Vannrett linjebryting",
  "widget.previewQty": "Antall",
  "widget.previewAtc": "Legg i handlekurven",
  "widget.placement": "Plassering",
  "widget.placementHelp":
    "Hvor widgeten sitter på produktsiden. Under prisen holder den over antallsvelgeren og Legg i handlekurven.",
  "widget.placementTheme": "Posisjon i temaredigereren",
  "widget.placementAfterPrice": "Under prisen, over Legg i handlekurven",
  "widget.placementBeforeAtc": "Rett over Legg i handlekurven",
  "billing.switchFree": "Bytt til Gratis",
  "billing.changeInShopify": "Bytt til {plan} i Shopify",
  "billing.upgradeTo": "Oppgrader til {plan}",
  "billing.downgradeTo": "Nedgrader til {plan}",
  "billing.perMonth": "/ måned",
  "billing.cancelPaid": "Si opp betalt abonnement",
  "billing.approvePending":
    "Godkjenn planen {plan} ({price}/mnd.) i Shopify for å aktivere fakturering. Den nåværende planen din forblir {current} til godkjenningen er fullført.",
  "billing.approveInShopify": "Godkjenn {plan} i Shopify",
  "billing.testMode":
    "Testfakturering er slått på for denne butikken — gebyrer vises som testabonnementer til du installerer i en live butikk.",
  "billing.removeTheme": "Fjern temablokken:",

  "storefront.heading": "Kjøp mer, spar mer",
  "storefront.buy": "Kjøp {qty}",
  "storefront.buyGetFree": "Kjøp {buy}, få {get} gratis",
  "storefront.buySave": "Kjøp {qty}, spar {saving}",
  "storefront.free": "Gratis",
  "storefront.savePercent": "Spar {value}%",
  "storefront.saveAmount": "Spar {value}",
  "storefront.each": "stk.",
  "storefront.unitEach": "{price} stk.",

  "picker.search": "Søk etter produkter",
  "picker.searchCollections": "Søk etter samlinger",
  "picker.empty":
    "Ingen produkter valgt. Klikk på bla gjennom for å velge produkter til dette tilbudet.",
  "picker.emptyCollections":
    "Ingen samlinger valgt. Klikk på bla gjennom for å velge samlinger til dette tilbudet.",
  "picker.included": "Inkludert i tilbudet",
  "picker.remove": "Fjern {title}",

  "table.recent": "Siste tilbud",
  "table.empty": "Ingen tilbud ennå. ",
  "table.createFirst": "Opprett ditt første tilbud",
  "table.offerName": "Tilbudsnavn",
  "table.status": "Status",
  "table.products": "Produkter",
  "table.discountType": "Rabattype",
  "table.created": "Opprettet",
  "table.redemptions": "Innløsninger",
  "table.edit": "Rediger",
  "table.viewAll": "Se alle tilbud",

  "top.title": "Best presterende tilbud",
  "top.empty": "Opprett et tilbud for å se ytelse her.",
  "top.uses": "{count} bruk",

  "chart.title": "Rabattinnløsninger over tid",
  "chart.empty":
    "Innløsningstall vises her når kunder bruker mengdetrappene dine.",
  "chart.aria": "Rabattinnløsninger de siste 30 dagene",

  "promotions.title": "Kampanjer",
  "promotions.introPaid":
    "Øk ordreverdien utover mengdetrapper. Hver type synkroniseres automatisk til kassen — kundene ser dealen på produktsiden etter at du har lagret temainnbyggingen.",
  "promotions.introFree":
    "BOGO, gratisgaver, mix and match og ofte kjøpt sammen er inkludert. Kundene velger hver mix-and-match-del på produktsiden. Pakkebyggere låses opp med Pro.",
  "promotions.count": "{count} kampanje",
  "promotions.count_other": "{count} kampanjer",
  "promotions.live": "{count} live",
  "promotions.bogo": "BOGO",
  "promotions.bogoShort": "BOGO",
  "promotions.bogoDesc":
    "Kjøp X, få Y gratis eller med rabatt — klassisk mengde-upsell.",
  "promotions.bogoExample": "Kjøp 1, få 1 gratis",
  "promotions.gifts": "Gratisgaver",
  "promotions.giftsShort": "Gaver",
  "promotions.giftsDesc":
    "Belønn handlekurver som når en beløps- eller mengdegrense, med et gratis produkt.",
  "promotions.giftsExample": "Gratisgave over $50",
  "promotions.mix": "Mix & match",
  "promotions.mixShort": "Mix",
  "promotions.mixDesc":
    "Når kundene velger Kjøp 2 eller mer, velger de hver del fra de valgte produktene eller samlingene. Rabatten gjelder i kassen.",
  "promotions.mixExample": "Hvilke som helst 3, 15 % rabatt",
  "promotions.builder": "Pakkebygger",
  "promotions.builderShort": "Bygger",
  "promotions.builderDesc":
    "Veiledede sett i flere trinn (velg base, tillegg, ekstra) med en pakkepris.",
  "promotions.builderExample": "Velg et sett, spar 10 %",
  "promotions.fbt": "Ofte kjøpt sammen",
  "promotions.fbtShort": "FBT",
  "promotions.fbtDesc":
    "Upsells på produktsiden som gir rabatt på komplementære varer som kjøpes sammen.",
  "promotions.fbtExample": "Tillegg 10 % rabatt",
  "promotions.locked":
    "Denne kampanjetypen er inkludert i planen {plan}. Den nåværende planen din er {current}.",
  "promotions.deleteConfirm":
    'Slette "{title}"? Dette kan ikke angres.',
  "promotions.synced": " · synkronisert i kassen",
  "promotions.pending": " · kassesynkronisering venter",
  "promotions.newTitle": "Ny {label}",
  "promotions.details": "Tilbudsdetaljer",
  "promotions.name": "Navn",
  "promotions.getProducts": "Produkter som gis",
  "promotions.giftProducts": "Gaveprodukter",
  "promotions.recommended": "Anbefalte produkter",
  "promotions.rules": "Regler",
  "promotions.buyQty": "Kjøpsmengde",
  "promotions.getQty": "Mengde som gis",
  "promotions.getDiscount": "Rabatt som gis",
  "promotions.free": "Gratis",
  "promotions.pctOff": "Prosentrabatt",
  "promotions.fixedOff": "Fast rabattbeløp",
  "promotions.discountValue": "Rabattverdi",
  "promotions.sameProduct": "Samme produkt",
  "promotions.sameYes": "Ja (samme produkt)",
  "promotions.sameNo": "Nei (andre produkter som gis)",
  "promotions.minSubtotal": "Min. delsum (USD)",
  "promotions.minQty": "Min. mengde",
  "promotions.giftQty": "Gavemengde",
  "promotions.autoAdd": "Legg til gave automatisk",
  "promotions.autoNo": "Nei — kunden velger",
  "promotions.autoYes": "Ja — legg til automatisk",
  "promotions.minItems": "Minimum antall varer",
  "promotions.discountType": "Rabattype",
  "promotions.percentage": "Prosent",
  "promotions.fixedAmount": "Fast beløp",
  "promotions.steps": "Trinn",
  "promotions.bundleDiscountType": "Pakkerabattype",
  "promotions.headline": "Overskrift",
  "promotions.requireAll": "Krev alle anbefalte",
  "promotions.summaryBuyGet": "Kjøp {buy}, få {get} {deal}",
  "promotions.summaryGiftOver": "Gratisgave over ${amount}",
  "promotions.summaryGiftAt": "Gratisgave ved {count}+ varer",
  "promotions.summaryGift": "Gratisgavetilbud",
  "promotions.summaryMix": "Hvilke som helst {count}+ · {off}",
  "promotions.summaryBuilder": "{count} trinn · {off}",
  "promotions.summaryFbt": "{count} upsell(s) · {off}",
  "promotions.back": "← Tilbake",
  "promotions.createTitle": "Opprett {label}",
  "promotions.editTitle": "Rediger {label}",
  "promotions.dealFree": "gratis",
  "promotions.dealPct": "{value} % rabatt",
  "promotions.dealAmt": "${value} rabatt",
  "promotions.backTo": "← Tilbake til {label}",
  "promotions.allPromotions": "← Alle kampanjer",
  "promotions.syncHelp":
    "Aktive {label}-tilbud synkroniseres til Shopify via BundleStack Discount Function. {description}",
  "promotions.anchorProducts": "Ankerprodukter",
  "promotions.productsHelp": "Produkter som er inkludert i denne kampanjen.",
  "promotions.mixTargeting": "Mix-and-match-varer",
  "promotions.mixTargetingHelp":
    "Kundene velger hver del fra bestemte produkter, en hvilken som helst samling eller samlingene du velger.",
  "promotions.anyCollection": "Hvilken som helst samling",
  "promotions.anyCollectionHelp":
    "Kundene velger en samling som dette produktet tilhører, og deretter produkter fra den samlingen.",
  "promotions.productsHelpGift":
    "Valgfrie kvalifiserende produkter. La feltet stå tomt for å gjelde i hele butikken når grensene er nådd.",
  "promotions.productsHelpFbt":
    "Produkter der upsell for ofte kjøpt sammen skal vises.",
  "promotions.getProductsHelp":
    "Produkter kunden får med rabatt når kjøpsvilkåret er oppfylt.",
  "promotions.giftProductsHelp":
    "Produkter som tildeles når handlekurven når grensen.",
  "promotions.recommendedHelp":
    "Komplementære varer med rabatt når de kjøpes sammen med et ankerprodukt.",
  "promotions.browseGet": "Bla gjennom produkter som gis",
  "promotions.browseGift": "Bla gjennom gaveprodukter",
  "promotions.browseRecommended": "Bla gjennom anbefalte produkter",
  "promotions.dangerBody": "Slett dette {label}-tilbudet permanent.",
  "promotions.deleteOffer": "Slett tilbud",
  "promotions.emptyTitle": "Ingen {label} ennå",
  "promotions.deleteAllTitle": "Slette alle {label}-tilbud?",
  "promotions.deleteAllA11y": "Bekreft sletting av alle {label}-tilbud",
  "promotions.deleteAllBody":
    "Dette sletter {count} tilbud permanent.",
  "promotions.defaultSteps":
    'Standardtrinn: "Velg basen din" og "Legg til ekstra". Produktvelgere per trinn kommer i en senere oppdatering.',
  "promotions.newName": "Ny {label}",

  "coupons.title": "Kuponger",
  "coupons.locked":
    "Kuponger er inkludert i planen {plan}. Den nåværende planen din er {current}.",
  "coupons.create": "Opprett kupong",
  "coupons.intro":
    "Kassekoder for en prosent eller et fast beløp i rabatt. Kundene skriver inn koden i kassen — dette er Shopify-rabattkoder, ikke gavekortsaldoer.",
  "coupons.emptyTitle": "Opprett din første kode",
  "coupons.emptyBody":
    "Prøv noe kundene husker, for eksempel SAVE10 for 10 % rabatt, eller et fast beløp som gaveaktig kreditt i kassen.",
  "coupons.noCodes": "Ingen koder ennå",
  "coupons.deleteAllTitle": "Slette alle kuponger?",
  "coupons.deleteAllA11y": "Bekreft sletting av alle kuponger",
  "coupons.deleteAllBody":
    "Dette sletter {count} kupong(er) permanent og fjerner synkroniserte Shopify-rabattkoder.",
  "coupons.deleteConfirm":
    'Slette "{title}" ({code})? Den synkroniserte Shopify-rabattkoden fjernes.',
  "coupons.synced": "Synkronisert til Shopify",
  "coupons.notSynced": "Ikke synkronisert ennå",
  "coupons.details": "Kupongdetaljer",
  "coupons.name": "Navn",
  "coupons.code": "Kode",
  "coupons.discount": "Rabatt",
  "coupons.type": "Type",
  "coupons.pctOff": "Prosentrabatt",
  "coupons.fixedOff": "Fast rabattbeløp",
  "coupons.limits": "Grenser og tidsplan",
  "coupons.usageLimit": "Samlet bruksgrense",
  "coupons.oncePer": "Én gang per kunde",
  "coupons.starts": "Starter",
  "coupons.ends": "Slutter",
  "coupons.summary": "Sammendrag",
  "coupons.usage": "Bruk",
  "coupons.status": "Status",
  "coupons.danger": "Faresone",
  "coupons.back": "← Tilbake til kuponger",
  "coupons.createTitle": "Opprett kupong",
  "coupons.editTitle": "Rediger kupong",
  "coupons.discountHelp":
    "Prosentkuponger reduserer handlekurven med en prosent. Kuponger med fast beløp fungerer som gaveaktig kassekreditt (synkronisert som Shopify-rabattkode — ikke et Shopify-gavekortsaldo).",
  "coupons.percent": "Prosent",
  "coupons.amountUsd": "Beløp (USD)",
  "coupons.unlimited": "Ubegrenset",
  "coupons.usageTotal": "{count} totalt",
  "coupons.oncePerSuffix": " · én gang per kunde",
  "coupons.dangerBody":
    "Slett denne kupongen permanent, og fjern Shopify-rabattkoden.",
  "coupons.namePlaceholder": "Sommersalg",
  "coupons.defaultTitle": "Velkomstrabatt",
  "coupons.lockedBanner":
    "Kuponger er inkludert i planen {plan}. Den nåværende planen din er {current}.",

  "billing.title": "Fakturering og avinstallering",
  "billing.hosted":
    "Planendringer bruker Shopifys vertsbaserte planside. Åpne Support nedenfor for å godkjenne gebyret på $2/måned i Shopify-admin.",
  "billing.intro":
    "Appen er gratis. Legg til kundestøtte for $2/måned, fakturert via Shopify i en 30-dagers syklus. Si opp når som helst.",
  "billing.current": "Nåværende plan",
  "billing.plan": "Plan",
  "billing.monthly": "Månedspris",
  "billing.redemptions": "Rabattinnløsninger",
  "billing.subscription": "Shopify-abonnement",
  "billing.active": "Aktiv: {name}",
  "billing.plans": "Prisplaner",
  "billing.plansIntro":
    "Gratis omfatter mengdetrapper, BOGO, gratisgaver, mix & match, upsells på produktsiden og kuponger. Pro-planen låser opp byggere og e-posthjelp — godkjenn gebyret på $2/måned i Shopify. Du kan gå tilbake til Gratis når som helst uten å installere på nytt.",
  "billing.how": "Slik fungerer fakturering",
  "billing.howFree":
    "Gratis omfatter ubegrensede mengdetrapp-, BOGO- og gratisgavetilbud, mix & match, upsells på produktsiden, kuponger, temawidgeten og fototagger samt automatiske Shopify-rabatter",
  "billing.howPro":
    "Pro koster $2/måned og legger til pakkebyggere og e-postkundestøtte — godkjenn gebyret i Shopify (faktureres ikke automatisk)",
  "billing.howReturn": "Gå tilbake til Gratis når som helst fra denne siden",
  "billing.howRedemptions":
    "Rabattinnløsninger telles fra de synkroniserte automatiske Shopify-rabattene dine",
  "billing.howUninstall": "Avinstallering stopper nye gebyrer umiddelbart",
  "billing.uninstall": "Garanti for ren avinstallering",
  "billing.uninstallBody":
    "Når du avinstallerer BundleStack, fjerner vi automatisk alle rabattregler som appen har opprettet. Tilbudskonfigurasjonen lagres kort for en mulig nyinstallering og slettes deretter når Shopify sender forespørselen om sletting av butikkdata (innen 48 timer).",
  "billing.deleted": "✓ Alle automatiske BundleStack-rabatter slettes",
  "billing.erased":
    "✓ Tilbudsdata slettes via Shopifys shop/redact-webhook",
  "billing.openTheme": "Åpne temaredigereren",
  "billing.choose": "Velg {plan}",
  "billing.downgrade": "Tilbake til Gratis",
  "billing.currentBadge": "Nåværende plan",
  "billing.freeCap":
    "Mengdetrapper, BOGO, gratisgaver, mix & match, upsells på produktsiden og kuponger",
  "billing.proCap":
    "Pakkebyggere og e-poststøtte",
  "billing.freeF0": "Ubegrensede mengdetrapp-, BOGO- og gratisgavetilbud",
  "billing.freeF1": "Mix & match med delvelger på produktsiden",
  "billing.freeF2": "Rabattkoder i kassen (kuponger)",
  "billing.freeF3": "Temawidget på produktsiden og fototagger",
  "billing.freeF4": "Automatisk synkronisering av Shopify-rabatter",
  "billing.freeF5": "Overvåking av butikkstatus",
  "billing.proF0": "Alt i Gratis",
  "billing.proF1":
    "Pakkebyggere",
  "billing.proF2": "E-postkundestøtte",
  "billing.proF3": "E-postkundestøtte",

  "support.title": "Support",
  "support.thanks":
    "Takk — meldingen din er mottatt. Hvis det trengs et svar, bruker vi e-posten på Shopify-medarbeiderkontoen din.",
  "support.account": "Shopify-kontoen din",
  "support.store": "Butikk: {shop}",
  "support.signedIn": "Logget inn som: {name}",
  "support.replies":
    "Svar sendes til e-posten på Shopify-medarbeiderkontoen din — den samme du bruker for å logge inn i Shopify-admin.",
  "support.send": "Send en melding",
  "support.subject": "Emne",
  "support.subjectPh": "Kort sammendrag av problemet ditt",
  "support.message": "Melding",
  "support.messagePh":
    "Ta med trinn for å gjenskape problemet, tilbudsnavn og hva du forventet skulle skje.",
  "support.privacyNote":
    "Ikke ta med kundenavn, e-poster eller ordredetaljer. Vi bruker Shopify-innloggings-e-posten din til oppfølging — en egen supportadresse er ikke nødvendig.",
  "support.sendBtn": "Send melding",
  "support.locked":
    "E-postkundestøtte er inkludert i Pro-planen for $2/måned, sammen med pakkebyggere. Mengdetrapper, BOGO, gratisgaver, mix & match, upsells på produktsiden og kuponger forblir på Gratis.",
  "support.faq": "Vanlige spørsmål",
  "support.faqDiscount": "Mangler rabatten i kassen?",
  "support.faqDiscountBody":
    " Bekreft at tilbudet er Aktivt, at produktet er inkludert, og at handlekurvens mengde når trappens minimum.",
  "support.faqWidget": "Mangler widgeten?",
  "support.faqWidgetBody":
    " Temaredigerer → produktmal → legg til BundleStack-blokken. Sjekk Butikkstatus på Oversikt.",
  "support.faqUninstall": "Avinstallerer du?",
  "support.faqUninstallBody":
    " Rabatter og tilbudsdata fjernes automatisk når du avinstallerer appen.",
  "support.required": "Emne og melding er påkrevd.",
  "support.proOnly":
    "Kundestøtte er inkludert i Pro-planen ($2/måned).",

  "connect.title": "Koble til AI-assistenter",
  "connect.planNote":
    "MCP er inkludert på Gratis for mengdetrapper, BOGO, gratisgaver, mix & match, FBT og kuponger. Pakkebyggere forblir på Pro.",
  "connect.urlHeading": "MCP-server-URL",
  "connect.urlBody":
    "Legg til denne eksterne MCP-URL-en i Claude, ChatGPT eller Cursor. Tilkoblingen er butikkspesifikk og bruker Shopify-innlogging eller et token fra denne siden.",
  "connect.shop": "Tilkoblet butikk: {shop}",
  "connect.tokenHeading": "Tilkoblingstoken",
  "connect.tokenBody":
    "Opprett et token for apper som bruker en Bearer-header. Kopier det nå — BundleStack lagrer bare en hash.",
  "connect.tokenOnce": "Kopier dette tokenet nå. Det vises ikke igjen.",
  "connect.tokenName": "Tokennavn",
  "connect.tokenNamePlaceholder": "Claude på den bærbare PC-en min",
  "connect.createToken": "Opprett token",
  "connect.oauthHeading": "Koble til med Shopify-innlogging",
  "connect.oauthBody":
    "Apper som støtter ekstern MCP-OAuth, kan åpne URL-en ovenfor og deretter logge inn med Shopify. Det er ikke nødvendig å lime inn et token.",
  "connect.stepClaude":
    "Claude: Innstillinger → Connectors → Legg til egendefinert connector → lim inn MCP-URL-en og fullfør Shopify-innloggingen.",
  "connect.stepChatgpt":
    "ChatGPT: Innstillinger → Connectors → legg til en ekstern MCP-server med URL-en ovenfor.",
  "connect.stepCursor":
    "Cursor: legg til en MCP-server med URL-en og Authorization Bearer-tokenet fra denne siden.",
  "connect.toolsHeading": "Hva assistenter kan gjøre",
  "connect.toolsBody":
    "Assistenter kan liste og redigere denne butikkens BundleStack-tilbud. Skrivinger som endrer live rabatter, ber først om bekreftelse.",
  "connect.toolsRead":
    "Les: list og hent tilbud, kampanjer og kuponger; plan; butikkstatus; synkroniseringsstatus.",
  "connect.toolsWrite":
    "Skriv: opprett eller oppdater mengdetilbud, BOGO, mix & match, gratisgaver, FBT og kuponger; sett dem på pause eller aktiver dem.",
  "connect.toolsPro": "Pakkebyggerverktøy krever Pro-planen.",
  "connect.connectedHeading": "Aktive tilkoblinger",
  "connect.connectedEmpty": "Ingen AI-assistenter er koblet til ennå.",
  "connect.revoke": "Tilbakekall",
};

import type { Messages } from "./en";

export const ro: Messages = {
  "nav.dashboard": "Panou",
  "nav.offers": "Oferte",
  "nav.promotions": "Promoții",
  "nav.coupons": "Cupoane",
  "nav.connect": "Conectare",
  "nav.billing": "Facturare",
  "nav.support": "Asistență",

  "footer.helpTrust": "Ajutor și încredere",
  "footer.support": "Asistență",
  "footer.privacy": "Politica de confidențialitate",

  "common.loading": "Se încarcă",
  "common.save": "Salvează",
  "common.saving": "Se salvează…",
  "common.cancel": "Anulează",
  "common.delete": "Șterge",
  "common.create": "Creează",
  "common.edit": "Editează",
  "common.dismiss": "Închide",
  "common.pro": "Pro",
  "common.free": "Gratuit",
  "common.tryToFix": "Încearcă să repari",
  "common.fixing": "Se repară…",
  "common.manage": "Gestionează",
  "common.view": "Vezi",
  "common.upgradeToPro": "Treci la Pro",
  "common.deleteAll": "Șterge tot",
  "common.currentPlan": "Planul actual",
  "common.yes": "Da",
  "common.no": "Nu",
  "common.actions": "Acțiuni",

  "status.active": "Activă",
  "status.draft": "Ciornă",
  "status.paused": "În pauză",
  "status.activeHelpOffer":
    "Oferta va fi activă și disponibilă pentru clienți.",
  "status.draftHelpOffer":
    "Oferta este salvată, dar reducerile nu sunt încă sincronizate.",
  "status.pausedHelpOffer":
    "Oferta este în pauză, iar reducerile vor fi eliminate.",
  "status.activeHelpPromo":
    "Oferta este vizibilă pentru cumpărători și se sincronizează cu funcția de reduceri Shopify.",
  "status.draftHelpPromo":
    "Salvată în BundleStack, dar încă nu este oferită cumpărătorilor.",
  "status.pausedHelpPromo":
    "Ascunsă pentru cumpărători până o activezi din nou.",
  "status.activeHelpCoupon":
    "Codul este activ în Shopify, iar clienții îl pot folosi la finalizarea comenzii.",
  "status.draftHelpCoupon":
    "Salvat în BundleStack, dar încă nesincronizat cu Shopify.",
  "status.pausedHelpCoupon":
    "Elimină codul de reducere Shopify până îl activezi din nou.",

  "dashboard.title": "Panou",
  "dashboard.offerLive": "Oferta ta este activă",
  "dashboard.customizeOffer": "Personalizează oferta",
  "dashboard.createOffer": "Creează ofertă",
  "dashboard.showOnProductPages": "Afișează pe paginile de produs",
  "dashboard.reportingPeriod": "Perioada raportului: {range}",
  "dashboard.promotionsAndCoupons": "Promoții și cupoane",
  "dashboard.promotionsPaid":
    "1+1, cadouri, mix and match, constructori de pachete, cumpărate împreună și coduri de reducere la finalizarea comenzii.",
  "dashboard.promotionsFree":
    "1+1, cadouri, mix and match, cumpărate împreună și coduri de reducere la finalizarea comenzii sunt incluse. Cumpărătorii aleg fiecare piesă din mix and match pe pagina de produs. Constructorii de pachete se deblochează pe Pro.",
  "dashboard.refreshStats": "Actualizează utilizările",
  "dashboard.planLine": "Planul actual: ",
  "dashboard.perMonth": " · ${price}/lună",
  "dashboard.freeTier": " · Plan gratuit",
  "dashboard.viewBilling": "Vezi detaliile de facturare",
  "dashboard.systemChecks": "Verificări de sistem",

  "metrics.activeOffers": "Oferte active",
  "metrics.totalConfigured": "{count} configurate în total",
  "metrics.discountRedemptions": "Utilizări de reduceri",
  "metrics.redemptionsSynced": "Sincronizate din reducerile automate Shopify",
  "metrics.redemptionsEmpty": "Se actualizează când cumpărătorii folosesc pragurile tale",
  "metrics.storeHealth": "Starea magazinului",
  "metrics.healthGood": "Bună",
  "metrics.healthAttention": "Necesită atenție",
  "metrics.healthCritical": "Acțiune necesară",
  "metrics.allOperational": "Toate sistemele funcționează",
  "metrics.reviewChecks": "Verifică controalele de sistem de mai jos",

  "setup.heading": "Fă-o a ta",
  "setup.subtitle":
    "Oferta implicită este deja activă la finalizarea comenzii. Schimbă mai întâi produsele și procentele, apoi poți afișa widgetul pe paginile de produs.",
  "setup.changeProductsTitle": "Schimbă produsele și reducerile",
  "setup.changeProductsBody":
    "Finalizarea comenzii aplică deja Cumpără 2, economisește 10% și Cumpără 3, economisește 15% pe fiecare produs. Alege produse anume, schimbă procentele sau treci la 1+1.",
  "setup.showWidgetTitle": "Afișează asta pe paginile de produs",
  "setup.showWidgetBody":
    "Finalizarea comenzii funcționează deja. Un Salvează în editorul de temă pune widgetul deasupra butonului Adaugă în coș. Titlul și culorile sunt în setările blocului.",
  "setup.confirmTitle": "Confirmă pe un produs live",
  "setup.confirmBodyNamed":
    "După ce salvezi tema, deschide {title}. Același widget ar trebui să apară deasupra butonului Adaugă în coș.",
  "setup.confirmBody":
    "După ce salvezi tema, deschide orice produs. Același widget ar trebui să apară deasupra butonului Adaugă în coș.",
  "setup.previewLive": "Previzualizare pe un produs live",
  "setup.createTitle": "Creează o ofertă",
  "setup.createBody":
    "Setează praguri Cumpără 2 / Cumpără 3 sau o ofertă 1+1, apoi pune oferta pe Activă.",
  "setup.showOffersTitle": "Afișează ofertele pe paginile de produs",
  "setup.showOffersBody":
    "Finalizarea comenzii funcționează deja când o ofertă este activă. Un Salvează în editorul de temă pune widgetul pe paginile de produs.",

  "theme.liveOnProductPages": "Vizibil pe paginile de produs",
  "theme.liveAtCheckout": "Reducerile pe cantitate sunt active la finalizarea comenzii",
  "theme.embedOn":
    "{name} este activ pe tema publicată. Reducerile la finalizarea comenzii și widgetul de pe pagina de produs sunt ambele pornite. Schimbă produsele, procentele sau culorile widgetului oricând.",
  "theme.embedOff":
    "Cumpără 2, economisește 10% și Cumpără 3, economisește 15% se aplică deja la finalizarea comenzii pe fiecare produs. Cumpărătorii nu introduc un cod. Schimbă produsele sau procentele oricând.",
  "theme.optionalWidget":
    "Opțional: afișează aceeași ofertă pe paginile de produs. Activează {name} în editorul de temă pentru titlu și culori, apoi apasă Salvează.",
  "theme.previewNamedOn": "Previzualizare {title} pe o pagină de produs.",
  "theme.previewLiveWidget": "Previzualizare a widgetului live de pe pagina de produs.",
  "theme.previewNamedCheckout":
    "Previzualizare {title} — aceasta este deja reducerea pe care o va aplica finalizarea comenzii.",
  "theme.previewInsideApp":
    "Previzualizare în aplicație. Finalizarea comenzii folosește deja aceste praguri.",
  "theme.previewAria": "Exemplu de oferte pe cantitate",
  "theme.openLiveProduct": "Deschide produsul live",
  "theme.blockFallback": "Oferte BundleStack",

  "health.activeOffers": "Oferte active",
  "health.activeOffersOk": "{count} ofertă/oferte activă/active configurată/configurate.",
  "health.activeOffersNone":
    "Nicio ofertă activă. Creează una și setează starea pe Activă.",
  "health.createOffer": "Creează ofertă",
  "health.shopifyDiscounts": "Reduceri Shopify",
  "health.discountsOk": "Toate ofertele active au reguli de reducere asociate.",
  "health.discountsMissing":
    "{count} ofertă/oferte activă/active fără reduceri sincronizate.",
  "health.syncDiscounts": "Sincronizează reducerile",
  "health.verification": "Verificarea reducerilor",
  "health.verificationOk": "Toate regulile de reducere sunt verificate în Shopify.",
  "health.verificationMissing": "{count} reducere/reduceri lipsă în Shopify.",
  "health.recreate": "Recreează reducerile",
  "health.storefrontApi": "API magazin",
  "health.storefrontOk": "Proxy-ul aplicației este configurat la /apps/bundlestack/offers",
  "health.ok": "ok",
  "health.warning": "avertisment",
  "health.error": "eroare",

  "offers.title": "Oferte",
  "offers.create": "Creează ofertă",
  "offers.intro":
    "Ofertele pe cantitate și 1+1 încurajează cumpărătorii să cumpere mai mult — se sincronizează automat ca reduceri Shopify la finalizarea comenzii.",
  "offers.emptyHeading": "Încă nu există oferte",
  "offers.emptyBody":
    "Creează o ofertă pe cantitate — de ex. „Cumpără 2, economisește 10%” — sau o ofertă 1+1, apoi atribuie-o produselor sau colecțiilor.",
  "offers.count": "{count} ofertă",
  "offers.count_other": "{count} oferte",
  "offers.deleteAllTitle": "Ștergi toate ofertele?",
  "offers.deleteAllA11y": "Confirmă ștergerea tuturor ofertelor",
  "offers.deleteAllBody":
    "Aceasta va șterge definitiv {count} ofertă/oferte și va elimina toate reducerile Shopify sincronizate. Acțiunea nu poate fi anulată.",
  "offers.edit": "Editează oferta",
  "offers.editTitle": "Editează oferta",
  "offers.createTitle": "Creează ofertă",
  "offers.back": "← Înapoi la oferte",
  "offers.details": "Detalii ofertă",
  "offers.name": "Numele ofertei",
  "offers.namePlaceholder": "Ofertă de reducere pe volum",
  "offers.type": "Tipul ofertei",
  "offers.typeQuantity": "Reducere pe cantitate",
  "offers.typeBogo": "Cumperi unul, primești unul gratuit",
  "offers.products": "Produse",
  "offers.productsHelp":
    "Aplică această ofertă întregului catalog, unor produse anume sau colecțiilor. Ofertele pe colecție includ produsele adăugate ulterior.",
  "offers.allProducts": "Toate produsele",
  "offers.allProductsBogo":
    "Cumpărătorii primesc articolul gratuit pe fiecare produs când cumpără cantitatea cerută.",
  "offers.allProductsQty":
    "Cumpărătorii văd pragurile Cumpără 2 / Cumpără 3 pe fiecare pagină de produs.",
  "offers.specificProducts": "Produse anume",
  "offers.collections": "Colecții",
  "offers.collectionsHelp":
    "Cumpărătorii văd această ofertă pe fiecare produs din colecțiile selectate. Pot combina produse diferite din acele colecții pentru a ajunge la Cumpără 2 sau mai mult. Produsele noi adăugate ulterior sunt incluse automat.",
  "offers.browse": "Răsfoiește produsele",
  "offers.browseCollections": "Răsfoiește colecțiile",
  "offers.bogoSection": "Cumperi unul, primești unul",
  "offers.tiersSection": "Praguri de cantitate",
  "offers.bogoHelp":
    "Unitățile potrivite cele mai ieftine sunt gratuite când cumpărătorul cumpără cantitatea cerută din același produs.",
  "offers.tiersHelp": "Setează pragurile de cantitate și reducerea de aplicat.",
  "offers.buy": "Cumpără",
  "offers.getFree": "Primești gratuit",
  "offers.minQty": "Cantitate minimă",
  "offers.discount": "Reducere",
  "offers.removeTier": "Elimină pragul {n}",
  "offers.remove": "Elimină",
  "offers.addTier": "Adaugă prag",
  "offers.summary": "Rezumat",
  "offers.deal": "Ofertă",
  "offers.redemptions": "Utilizări",
  "offers.discountsSynced": "Reduceri sincronizate",
  "offers.status": "Stare",
  "offers.danger": "Zonă periculoasă",
  "offers.dangerBody":
    "Șterge definitiv această ofertă și elimină reducerile Shopify asociate.",
  "offers.productCount": "{count} produs",
  "offers.productCount_other": "{count} produse",
  "offers.collectionCount": "{count} colecție",
  "offers.collectionCount_other": "{count} colecții",
  "offers.tierCount": "{count} prag",
  "offers.tierCount_other": "{count} praguri",
  "offers.tiersRedemptions":
    "{tiers} prag(uri) · {uses} utilizări",
  "offers.syncedToShopify": " · sincronizat cu Shopify",
  "offers.buyPlusOff": "Cumpără {qty}+ → {off}",
  "offers.buyQty": "Cumpără {qty}+",
  "offers.pctOff": "{value}% reducere",
  "offers.amtOff": "${value} reducere",
  "offers.redemptionsCount": "{count} utilizări",
  "offers.synced": "Sincronizat cu Shopify",
  "offers.notSynced": "Încă nesincronizat",
  "offers.deleteConfirm":
    "Ștergi „{title}”? Reducerile Shopify sincronizate vor fi eliminate.",
  "offers.mixed": "Mixt",
  "offers.percentage": "Procent",
  "offers.fixedAmount": "Sumă fixă",
  "offers.bogo": "1+1",
  "offers.quantityBreak": "Reducere pe cantitate",
  "offers.upToPct": "Până la {value}% reducere",
  "offers.upToAmt": "Până la ${value} reducere",

  "widget.look": "Aspectul widgetului",
  "widget.lookHelp":
    "Titlul și culorile widgetului de pe pagina de produs. Potrivește tema folosește butoanele și textul magazinului. Reducerile la finalizarea comenzii rămân aceleași.",
  "widget.presets": "Stiluri predefinite",
  "widget.heading": "Titlu",
  "widget.matchTheme": "Potrivește tema",
  "widget.emerald": "Smarald",
  "widget.navy": "Bleumarin",
  "widget.liveTheme":
    "Paginile de produs live folosesc culorile pentru Adaugă în coș și text din tema ta. Previzualizarea de mai jos este un exemplu.",
  "widget.themeNote": "Culorile urmează tema live.",
  "widget.preview": "Previzualizare",
  "widget.accent": "Accent",
  "widget.background": "Fundal",
  "widget.text": "Text",
  "widget.selectedRow": "Rând selectat",
  "widget.colorAria": "Culoare {label}",
  "widget.layout": "Aspectul pragurilor",
  "widget.layoutHelp":
    "Afișează pragurile de cantitate ca listă verticală, rând orizontal care trece pe linia următoare sau grilă de praguri cu aceeași lățime.",
  "widget.layoutStack": "Listă verticală",
  "widget.layoutRow": "Rând orizontal",
  "widget.layoutWrap": "Înfășurare orizontală",
  "widget.previewQty": "Cantitate",
  "widget.previewAtc": "Adaugă în coș",
  "widget.placement": "Poziție",
  "widget.placementHelp":
    "Unde stă widgetul pe pagina de produs. Sub preț îl ține deasupra selectorului de cantitate și a butonului Adaugă în coș.",
  "widget.placementTheme": "Poziția din editorul de temă",
  "widget.placementAfterPrice": "Sub preț, deasupra butonului Adaugă în coș",
  "widget.placementBeforeAtc": "Chiar deasupra butonului Adaugă în coș",
  "billing.switchFree": "Treci la Gratuit",
  "billing.changeInShopify": "Schimbă la {plan} în Shopify",
  "billing.upgradeTo": "Treci la {plan}",
  "billing.downgradeTo": "Coboară la {plan}",
  "billing.perMonth": "/ lună",
  "billing.cancelPaid": "Anulează abonamentul plătit",
  "billing.approvePending":
    "Aprobă planul {plan} ({price}/lună) în Shopify pentru a activa facturarea. Planul actual rămâne {current} până se finalizează aprobarea.",
  "billing.approveInShopify": "Aprobă {plan} în Shopify",
  "billing.testMode":
    "Modul de facturare de test este activ pentru acest magazin — taxele apar ca abonamente de test până instalezi pe un magazin live.",
  "billing.removeTheme": "Elimină blocul din temă:",

  "storefront.heading": "Cumpără mai mult, economisește mai mult",
  "storefront.buy": "Cumpără {qty}",
  "storefront.buyGetFree": "Cumpără {buy}, primești {get} gratuit",
  "storefront.buySave": "Cumpără {qty}, economisește {saving}",
  "storefront.free": "Gratuit",
  "storefront.savePercent": "Economisește {value}%",
  "storefront.saveAmount": "Economisește {value}",
  "storefront.each": "buc.",
  "storefront.unitEach": "{price} buc.",

  "picker.search": "Caută produse",
  "picker.searchCollections": "Caută colecții",
  "picker.empty":
    "Niciun produs selectat. Apasă răsfoiește pentru a alege produsele acestei oferte.",
  "picker.emptyCollections":
    "Nicio colecție selectată. Apasă răsfoiește pentru a alege colecțiile acestei oferte.",
  "picker.included": "Inclus în ofertă",
  "picker.remove": "Elimină {title}",

  "table.recent": "Oferte recente",
  "table.empty": "Încă nu există oferte. ",
  "table.createFirst": "Creează prima ta ofertă",
  "table.offerName": "Numele ofertei",
  "table.status": "Stare",
  "table.products": "Produse",
  "table.discountType": "Tip de reducere",
  "table.created": "Creată",
  "table.redemptions": "Utilizări",
  "table.edit": "Editează",
  "table.viewAll": "Vezi toate ofertele",

  "top.title": "Ofertele cu cele mai bune rezultate",
  "top.empty": "Creează o ofertă pentru a vedea performanța aici.",
  "top.uses": "{count} utilizări",

  "chart.title": "Utilizări de reduceri în timp",
  "chart.empty":
    "Utilizările apar aici când cumpărătorii folosesc pragurile tale.",
  "chart.aria": "Utilizări de reduceri în ultimele 30 de zile",

  "promotions.title": "Promoții",
  "promotions.introPaid":
    "Crește valoarea comenzii dincolo de reducerile pe cantitate. Fiecare tip se sincronizează automat la finalizarea comenzii — cumpărătorii văd oferta pe pagina de produs după ce salvezi blocul din temă.",
  "promotions.introFree":
    "1+1, cadouri, mix and match și cumpărate împreună sunt incluse. Cumpărătorii aleg fiecare piesă din mix and match pe pagina de produs. Constructorii de pachete se deblochează pe Pro.",
  "promotions.count": "{count} promoție",
  "promotions.count_other": "{count} promoții",
  "promotions.live": "{count} active",
  "promotions.bogo": "1+1",
  "promotions.bogoShort": "1+1",
  "promotions.bogoDesc":
    "Cumpără X și primești Y gratuit sau cu reducere — un upsell clasic pe volum.",
  "promotions.bogoExample": "Cumpără 1, primești 1 gratuit",
  "promotions.gifts": "Cadouri",
  "promotions.giftsShort": "Cadouri",
  "promotions.giftsDesc":
    "Recompensează coșurile care ating un prag de cheltuială sau cantitate cu un produs gratuit.",
  "promotions.giftsExample": "Cadou peste 50 $",
  "promotions.mix": "Mix and match",
  "promotions.mixShort": "Mix",
  "promotions.mixDesc":
    "Când cumpărătorul alege Cumpără 2 sau mai mult, selectează fiecare piesă dintre produsele sau colecțiile alese. Reducerea se aplică la finalizarea comenzii.",
  "promotions.mixExample": "Oricare 3, 15% reducere",
  "promotions.builder": "Constructor de pachete",
  "promotions.builderShort": "Pachete",
  "promotions.builderDesc":
    "Kituri ghidate în mai mulți pași (alege baza, extraurile și complementarele) cu un preț de pachet.",
  "promotions.builderExample": "Alege un kit, economisește 10%",
  "promotions.fbt": "Cumpărate frecvent împreună",
  "promotions.fbtShort": "Împreună",
  "promotions.fbtDesc":
    "Upsell-uri pe pagina de produs care reduc articolele complementare cumpărate împreună.",
  "promotions.fbtExample": "Complementar cu 10% reducere",
  "promotions.locked":
    "Acest tip de promoție este inclus în planul {plan}. Planul actual este {current}.",
  "promotions.deleteConfirm":
    "Ștergi „{title}”? Această acțiune nu poate fi anulată.",
  "promotions.synced": " · sincronizat la finalizarea comenzii",
  "promotions.pending": " · sincronizare la finalizarea comenzii în așteptare",
  "promotions.newTitle": "Nou: {label}",
  "promotions.details": "Detalii ofertă",
  "promotions.name": "Nume",
  "promotions.getProducts": "Produse de primit",
  "promotions.giftProducts": "Produse cadou",
  "promotions.recommended": "Produse recomandate",
  "promotions.rules": "Reguli",
  "promotions.buyQty": "Cantitate de cumpărat",
  "promotions.getQty": "Cantitate de primit",
  "promotions.getDiscount": "Reducere de primit",
  "promotions.free": "Gratuit",
  "promotions.pctOff": "Procent de reducere",
  "promotions.fixedOff": "Sumă fixă de reducere",
  "promotions.discountValue": "Valoarea reducerii",
  "promotions.sameProduct": "Același produs",
  "promotions.sameYes": "Da (același produs)",
  "promotions.sameNo": "Nu (alte produse de primit)",
  "promotions.minSubtotal": "Subtotal min. (USD)",
  "promotions.minQty": "Cantitate min.",
  "promotions.giftQty": "Cantitate cadou",
  "promotions.autoAdd": "Adaugă cadoul automat",
  "promotions.autoNo": "Nu — clientul alege",
  "promotions.autoYes": "Da — adaugă automat",
  "promotions.minItems": "Articole minime",
  "promotions.discountType": "Tip de reducere",
  "promotions.percentage": "Procent",
  "promotions.fixedAmount": "Sumă fixă",
  "promotions.steps": "Pași",
  "promotions.bundleDiscountType": "Tipul reducerii pachetului",
  "promotions.headline": "Titlu principal",
  "promotions.requireAll": "Cere toate produsele recomandate",
  "promotions.summaryBuyGet": "Cumpără {buy}, primești {get} {deal}",
  "promotions.summaryGiftOver": "Cadou peste ${amount}",
  "promotions.summaryGiftAt": "Cadou de la {count}+ articole",
  "promotions.summaryGift": "Ofertă cadou",
  "promotions.summaryMix": "Oricare {count}+ · {off}",
  "promotions.summaryBuilder": "{count} pași · {off}",
  "promotions.summaryFbt": "{count} upsell(uri) · {off}",
  "promotions.back": "← Înapoi",
  "promotions.createTitle": "Creează {label}",
  "promotions.editTitle": "Editează {label}",
  "promotions.dealFree": "gratuit",
  "promotions.dealPct": "{value}% reducere",
  "promotions.dealAmt": "${value} reducere",
  "promotions.backTo": "← Înapoi la {label}",
  "promotions.allPromotions": "← Toate promoțiile",
  "promotions.syncHelp":
    "Ofertele {label} active se sincronizează cu Shopify prin funcția de reduceri BundleStack. {description}",
  "promotions.anchorProducts": "Produse principale",
  "promotions.productsHelp": "Produse incluse în această promoție.",
  "promotions.mixTargeting": "Articole de combinat",
  "promotions.mixTargetingHelp":
    "Cumpărătorii aleg fiecare piesă dintre produse anume, orice colecție sau colecțiile pe care le selectezi.",
  "promotions.anyCollection": "Orice colecție",
  "promotions.anyCollectionHelp":
    "Cumpărătorul alege o colecție din care face parte acest produs, apoi produse din acea colecție.",
  "promotions.productsHelpGift":
    "Produse eligibile opționale. Lasă gol pentru a aplica în tot magazinul când pragurile sunt atinse.",
  "promotions.productsHelpFbt":
    "Produse unde trebuie să apară upsell-ul cumpărate împreună.",
  "promotions.getProductsHelp":
    "Produse pe care cumpărătorul le primește cu reducere când condiția de cumpărare este îndeplinită.",
  "promotions.giftProductsHelp":
    "Produse acordate când coșul atinge pragul.",
  "promotions.recommendedHelp":
    "Articole complementare reduse când sunt cumpărate cu un produs principal.",
  "promotions.browseGet": "Răsfoiește produsele de primit",
  "promotions.browseGift": "Răsfoiește produsele cadou",
  "promotions.browseRecommended": "Răsfoiește produsele recomandate",
  "promotions.dangerBody": "Șterge definitiv această ofertă {label}.",
  "promotions.deleteOffer": "Șterge oferta",
  "promotions.emptyTitle": "Încă nu există {label}",
  "promotions.deleteAllTitle": "Ștergi toate ofertele {label}?",
  "promotions.deleteAllA11y": "Confirmă ștergerea tuturor ofertelor {label}",
  "promotions.deleteAllBody":
    "Aceasta va șterge definitiv {count} ofertă/oferte.",
  "promotions.defaultSteps":
    "Pași impliciți: „Alege baza” și „Adaugă extrauri”. Selectoarele de produs pe pas vin într-o actualizare ulterioară.",
  "promotions.newName": "Nou: {label}",

  "coupons.title": "Cupoane",
  "coupons.locked":
    "Cupoanele sunt incluse în planul {plan}. Planul actual este {current}.",
  "coupons.create": "Creează cupon",
  "coupons.intro":
    "Coduri la finalizarea comenzii pentru un procent sau o sumă fixă de reducere. Cumpărătorii introduc codul la finalizarea comenzii — sunt coduri de reducere Shopify, nu solduri de card cadou.",
  "coupons.emptyTitle": "Creează primul tău cod",
  "coupons.emptyBody":
    "Încearcă ceva ușor de ținut minte, precum SAVE10 pentru 10% reducere, sau o sumă fixă ca credit la finalizarea comenzii.",
  "coupons.noCodes": "Încă nu există coduri",
  "coupons.deleteAllTitle": "Ștergi toate cupoanele?",
  "coupons.deleteAllA11y": "Confirmă ștergerea tuturor cupoanelor",
  "coupons.deleteAllBody":
    "Aceasta va șterge definitiv {count} cupon/cupoane și va elimina codurile de reducere Shopify sincronizate.",
  "coupons.deleteConfirm":
    "Ștergi „{title}” ({code})? Codul de reducere Shopify sincronizat va fi eliminat.",
  "coupons.synced": "Sincronizat cu Shopify",
  "coupons.notSynced": "Încă nesincronizat",
  "coupons.details": "Detalii cupon",
  "coupons.name": "Nume",
  "coupons.code": "Cod",
  "coupons.discount": "Reducere",
  "coupons.type": "Tip",
  "coupons.pctOff": "Procent de reducere",
  "coupons.fixedOff": "Sumă fixă de reducere",
  "coupons.limits": "Limite și program",
  "coupons.usageLimit": "Limită totală de utilizări",
  "coupons.oncePer": "O dată per client",
  "coupons.starts": "Începe la",
  "coupons.ends": "Se încheie la",
  "coupons.summary": "Rezumat",
  "coupons.usage": "Utilizare",
  "coupons.status": "Stare",
  "coupons.danger": "Zonă periculoasă",
  "coupons.back": "← Înapoi la cupoane",
  "coupons.createTitle": "Creează cupon",
  "coupons.editTitle": "Editează cuponul",
  "coupons.discountHelp":
    "Cupoanele procentuale reduc coșul cu un procent. Cupoanele cu sumă fixă funcționează ca un credit la finalizarea comenzii (sincronizate ca cod de reducere Shopify — nu ca sold de card cadou Shopify).",
  "coupons.percent": "Procent",
  "coupons.amountUsd": "Sumă (USD)",
  "coupons.unlimited": "Nelimitat",
  "coupons.usageTotal": "{count} în total",
  "coupons.oncePerSuffix": " · o dată per client",
  "coupons.dangerBody":
    "Șterge definitiv acest cupon și elimină codul de reducere Shopify asociat.",
  "coupons.namePlaceholder": "Reduceri de vară",
  "coupons.defaultTitle": "Reducere de bun venit",
  "coupons.lockedBanner":
    "Cupoanele sunt incluse în planul {plan}. Planul actual este {current}.",

  "billing.title": "Facturare și dezinstalare",
  "billing.hosted":
    "Schimbările de plan folosesc pagina de planuri găzduită de Shopify. Deschide Asistență mai jos pentru a aproba taxa de 2 $/lună în adminul Shopify.",
  "billing.intro":
    "Aplicația este gratuită. Adaugă asistență pentru clienți cu 2 $/lună, facturată prin Shopify pe un ciclu de 30 de zile. Anulează oricând.",
  "billing.current": "Planul actual",
  "billing.plan": "Plan",
  "billing.monthly": "Preț lunar",
  "billing.redemptions": "Utilizări de reduceri",
  "billing.subscription": "Abonament Shopify",
  "billing.active": "Activ: {name}",
  "billing.plans": "Planuri de preț",
  "billing.plansIntro":
    "Gratuit include reduceri pe cantitate, 1+1, cadouri, mix and match, upsell-uri pe pagina de produs și cupoane. Planul Pro deblochează constructorii de pachete și ajutorul pe e-mail — aprobă taxa de 2 $/lună în Shopify. Poți reveni la Gratuit oricând fără reinstalare.",
  "billing.how": "Cum funcționează facturarea",
  "billing.howFree":
    "Gratuit include oferte nelimitate de reducere pe cantitate, 1+1 și cadouri, mix and match, upsell-uri pe pagina de produs, cupoane, widgetul de temă și etichetele foto, plus reducerile automate Shopify",
  "billing.howPro":
    "Pro costă 2 $/lună și adaugă constructori de pachete și asistență pentru clienți pe e-mail — aprobă taxa în Shopify (nu se facturează automat)",
  "billing.howReturn": "Revino la Gratuit oricând din această pagină",
  "billing.howRedemptions":
    "Utilizările de reduceri sunt numărate din reducerile automate Shopify sincronizate",
  "billing.howUninstall": "Dezinstalarea oprește imediat noile taxe",
  "billing.uninstall": "Garanție de dezinstalare curată",
  "billing.uninstallBody":
    "Când dezinstalezi BundleStack, eliminăm automat toate regulile de reducere create de aplicație. Configurația ofertelor este păstrată scurt timp pentru o eventuală reinstalare, apoi ștearsă când Shopify trimite cererea de ștergere a datelor magazinului (în 48 de ore).",
  "billing.deleted": "✓ Toate reducerile automate BundleStack sunt șterse",
  "billing.erased":
    "✓ Datele ofertelor sunt șterse la webhook-ul shop/redact al Shopify",
  "billing.openTheme": "Deschide editorul de temă",
  "billing.choose": "Alege {plan}",
  "billing.downgrade": "Revino la Gratuit",
  "billing.currentBadge": "Planul actual",
  "billing.freeCap":
    "Reduceri pe cantitate, 1+1, cadouri, mix and match, upsell-uri pe pagina de produs și cupoane",
  "billing.proCap":
    "Constructori de pachete și asistență pe e-mail",
  "billing.freeF0": "Oferte nelimitate de reducere pe cantitate, 1+1 și cadouri",
  "billing.freeF1": "Mix and match cu selector de piese pe pagina de produs",
  "billing.freeF2": "Coduri de reducere la finalizarea comenzii (cupoane)",
  "billing.freeF3": "Widget de temă pe pagina de produs și etichete foto",
  "billing.freeF4": "Sincronizare automată a reducerilor Shopify",
  "billing.freeF5": "Monitorizarea stării magazinului",
  "billing.proF0": "Tot ce e în Gratuit",
  "billing.proF1":
    "Constructori de pachete",
  "billing.proF2": "Asistență pentru clienți pe e-mail",
  "billing.proF3": "Asistență pentru clienți pe e-mail",

  "support.title": "Asistență",
  "support.thanks":
    "Mulțumim — am primit mesajul tău. Dacă e nevoie de un răspuns, vom folosi e-mailul contului tău de personal Shopify.",
  "support.account": "Contul tău Shopify",
  "support.store": "Magazin: {shop}",
  "support.signedIn": "Conectat ca: {name}",
  "support.replies":
    "Răspunsurile merg la e-mailul contului tău de personal Shopify — același pe care îl folosești pentru a te conecta în adminul Shopify.",
  "support.send": "Trimite un mesaj",
  "support.subject": "Subiect",
  "support.subjectPh": "Rezumat scurt al problemei",
  "support.message": "Mesaj",
  "support.messagePh":
    "Include pașii de reproducere, numele ofertei și ce te așteptai să se întâmple.",
  "support.privacyNote":
    "Nu include nume, e-mailuri sau detalii de comandă ale clienților. Folosim e-mailul tău de autentificare Shopify pentru urmărire — nu e nevoie de o adresă de asistență separată.",
  "support.sendBtn": "Trimite mesajul",
  "support.locked":
    "Asistența pentru clienți pe e-mail este inclusă în planul Pro la 2 $/lună, împreună cu constructorii de pachete. Reducerile pe cantitate, 1+1, cadourile, mix and match, upsell-urile pe pagina de produs și cupoanele rămân pe Gratuit.",
  "support.faq": "Întrebări frecvente",
  "support.faqDiscount": "Reducerea nu apare la finalizarea comenzii?",
  "support.faqDiscountBody":
    " Confirmă că oferta este Activă, că produsul este inclus și că cantitatea din coș atinge minimul pragului.",
  "support.faqWidget": "Lipsește widgetul?",
  "support.faqWidgetBody":
    " Editor de temă → șablon de produs → adaugă blocul BundleStack. Verifică starea magazinului pe Panou.",
  "support.faqUninstall": "Dezinstalezi?",
  "support.faqUninstallBody":
    " Reducerile și datele ofertelor sunt eliminate automat când dezinstalezi aplicația.",
  "support.required": "Subiectul și mesajul sunt obligatorii.",
  "support.proOnly":
    "Asistența pentru clienți este inclusă în planul Pro (2 $/lună).",

  "connect.title": "Conectează asistenți IA",
  "connect.planNote":
    "MCP este inclus pe Gratuit pentru reduceri pe cantitate, 1+1, cadouri, mix and match, cumpărate împreună și cupoane. Constructorii de pachete rămân pe Pro.",
  "connect.urlHeading": "URL server MCP",
  "connect.urlBody":
    "Adaugă acest URL MCP la distanță în Claude, ChatGPT sau Cursor. Conexiunea este limitată la acest magazin și folosește autentificarea Shopify sau un token de pe această pagină.",
  "connect.shop": "Magazin conectat: {shop}",
  "connect.tokenHeading": "Token de conexiune",
  "connect.tokenBody":
    "Creează un token pentru aplicațiile care folosesc un antet Bearer. Copiază-l acum — BundleStack păstrează doar un hash.",
  "connect.tokenOnce": "Copiază acest token acum. Nu va mai fi afișat.",
  "connect.tokenName": "Numele tokenului",
  "connect.tokenNamePlaceholder": "Claude pe laptopul meu",
  "connect.createToken": "Creează token",
  "connect.oauthHeading": "Conectează-te cu autentificarea Shopify",
  "connect.oauthBody":
    "Aplicațiile care suportă OAuth MCP la distanță pot deschide URL-ul de mai sus, apoi se pot autentifica cu Shopify. Nu e nevoie să lipești un token.",
  "connect.stepClaude":
    "Claude: Setări → Conectori → Adaugă conector personalizat → lipește URL-ul MCP și finalizează autentificarea Shopify.",
  "connect.stepChatgpt":
    "ChatGPT: Setări → Conectori → adaugă un server MCP la distanță cu URL-ul de mai sus.",
  "connect.stepCursor":
    "Cursor: adaugă un server MCP cu URL-ul și tokenul Authorization Bearer de pe această pagină.",
  "connect.toolsHeading": "Ce pot face asistenții",
  "connect.toolsBody":
    "Asistenții pot lista și edita ofertele BundleStack ale acestui magazin. Scrierile care schimbă reduceri live cer mai întâi confirmare.",
  "connect.toolsRead":
    "Citire: listare și vizualizare oferte, promoții și cupoane; plan; starea magazinului; starea sincronizării.",
  "connect.toolsWrite":
    "Scriere: creare sau actualizare oferte pe cantitate, 1+1, mix and match, cadouri, cumpărate împreună și cupoane; pauză sau activare.",
  "connect.toolsPro": "Instrumentele constructorului de pachete necesită planul Pro.",
  "connect.connectedHeading": "Conexiuni active",
  "connect.connectedEmpty": "Niciun asistent IA nu este conectat încă.",
  "connect.revoke": "Revocă",
};

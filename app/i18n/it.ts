import type { Messages } from "./en";

export const it: Messages = {
  "nav.dashboard": "Dashboard",
  "nav.offers": "Offerte",
  "nav.promotions": "Promozioni",
  "nav.coupons": "Coupon",
  "nav.connect": "Collega",
  "nav.billing": "Fatturazione",
  "nav.support": "Supporto",

  "footer.helpTrust": "Aiuto e fiducia",
  "footer.support": "Supporto",
  "footer.privacy": "Informativa sulla privacy",

  "common.loading": "Caricamento",
  "common.save": "Salva",
  "common.saving": "Salvataggio…",
  "common.cancel": "Annulla",
  "common.delete": "Elimina",
  "common.create": "Crea",
  "common.edit": "Modifica",
  "common.dismiss": "Ignora",
  "common.pro": "Pro",
  "common.free": "Gratis",
  "common.tryToFix": "Prova a correggere",
  "common.fixing": "Correzione…",
  "common.manage": "Gestisci",
  "common.view": "Visualizza",
  "common.upgradeToPro": "Passa a Pro",
  "common.deleteAll": "Elimina tutto",
  "common.currentPlan": "Piano attuale",
  "common.yes": "Sì",
  "common.no": "No",
  "common.actions": "Azioni",

  "status.active": "Attiva",
  "status.draft": "Bozza",
  "status.paused": "In pausa",
  "status.activeHelpOffer":
    "L’offerta sarà attiva e disponibile per i clienti.",
  "status.draftHelpOffer":
    "L’offerta è salvata, ma gli sconti non sono ancora sincronizzati.",
  "status.pausedHelpOffer":
    "L’offerta è in pausa e gli sconti verranno rimossi.",
  "status.activeHelpPromo":
    "L’offerta è visibile agli acquirenti e si sincronizza con la funzione sconti di Shopify.",
  "status.draftHelpPromo":
    "Salvata in BundleStack, ma non ancora proposta agli acquirenti.",
  "status.pausedHelpPromo":
    "Nascosta agli acquirenti finché non la riattivi.",
  "status.activeHelpCoupon":
    "Il codice è attivo in Shopify e i clienti possono usarlo al checkout.",
  "status.draftHelpCoupon":
    "Salvato in BundleStack, ma non ancora sincronizzato con Shopify.",
  "status.pausedHelpCoupon":
    "Rimuove il codice sconto Shopify finché non lo riattivi.",

  "dashboard.title": "Dashboard",
  "dashboard.offerLive": "La tua offerta è attiva",
  "dashboard.customizeOffer": "Personalizza offerta",
  "dashboard.createOffer": "Crea offerta",
  "dashboard.showOnProductPages": "Mostra nelle pagine prodotto",
  "dashboard.reportingPeriod": "Periodo del report: {range}",
  "dashboard.promotionsAndCoupons": "Promozioni e coupon",
  "dashboard.promotionsPaid":
    "1+1, omaggi, mix and match, creatori di bundle, acquistati spesso insieme e codici sconto al checkout.",
  "dashboard.promotionsFree":
    "1+1, omaggi, mix and match, acquistati spesso insieme e codici sconto al checkout sono inclusi. Gli acquirenti scelgono ogni pezzo del mix and match nella pagina prodotto. I creatori di bundle si sbloccano con Pro.",
  "dashboard.refreshStats": "Aggiorna utilizzi",
  "dashboard.planLine": "Piano attuale: ",
  "dashboard.perMonth": " · ${price}/mese",
  "dashboard.freeTier": " · Piano gratuito",
  "dashboard.viewBilling": "Vedi fatturazione",
  "dashboard.systemChecks": "Controlli di sistema",

  "metrics.activeOffers": "Offerte attive",
  "metrics.totalConfigured": "{count} configurate in totale",
  "metrics.discountRedemptions": "Utilizzi degli sconti",
  "metrics.redemptionsSynced": "Sincronizzati dagli sconti automatici di Shopify",
  "metrics.redemptionsEmpty": "Si aggiorna quando gli acquirenti usano i tuoi scaglioni",
  "metrics.storeHealth": "Stato del negozio",
  "metrics.healthGood": "Buono",
  "metrics.healthAttention": "Richiede attenzione",
  "metrics.healthCritical": "Azione richiesta",
  "metrics.allOperational": "Tutti i sistemi funzionano",
  "metrics.reviewChecks": "Controlla i controlli di sistema qui sotto",

  "setup.heading": "Rendila tua",
  "setup.subtitle":
    "L’offerta predefinita è già attiva al checkout. Cambia prima prodotti e percentuali, poi se vuoi mostra il widget nelle pagine prodotto.",
  "setup.changeProductsTitle": "Cambia prodotti e sconti",
  "setup.changeProductsBody":
    "Il checkout applica già Compra 2 risparmia 10% e Compra 3 risparmia 15% su ogni prodotto. Scegli prodotti specifici, cambia le percentuali o passa a 1+1.",
  "setup.showWidgetTitle": "Mostra questo nelle pagine prodotto",
  "setup.showWidgetBody":
    "Il checkout funziona già. Un Salva nell’editor del tema mette il widget sopra Aggiungi al carrello. Titolo e colori sono nelle impostazioni del blocco.",
  "setup.confirmTitle": "Conferma su un prodotto live",
  "setup.confirmBodyNamed":
    "Dopo aver salvato il tema, apri {title}. Lo stesso widget dovrebbe comparire sopra Aggiungi al carrello.",
  "setup.confirmBody":
    "Dopo aver salvato il tema, apri un prodotto qualsiasi. Lo stesso widget dovrebbe comparire sopra Aggiungi al carrello.",
  "setup.previewLive": "Anteprima su un prodotto live",
  "setup.createTitle": "Crea un’offerta",
  "setup.createBody":
    "Imposta scaglioni Compra 2 / Compra 3 o un’offerta 1+1, poi imposta l’offerta su Attiva.",
  "setup.showOffersTitle": "Mostra le offerte nelle pagine prodotto",
  "setup.showOffersBody":
    "Il checkout funziona già quando un’offerta è attiva. Un Salva nell’editor del tema mette il widget nelle pagine prodotto.",

  "theme.liveOnProductPages": "Visibile nelle pagine prodotto",
  "theme.liveAtCheckout": "Gli sconti per quantità sono attivi al checkout",
  "theme.embedOn":
    "{name} è attivo sul tema pubblicato. Gli sconti al checkout e il widget della pagina prodotto sono entrambi attivi. Cambia prodotti, percentuali o colori del widget quando vuoi.",
  "theme.embedOff":
    "Compra 2 risparmia 10% e Compra 3 risparmia 15% si applicano già al checkout su ogni prodotto. Gli acquirenti non inseriscono un codice. Cambia prodotti o percentuali quando vuoi.",
  "theme.optionalWidget":
    "Facoltativo: mostra la stessa offerta nelle pagine prodotto. Attiva {name} nell’editor del tema per impostare titolo e colori, poi fai clic su Salva.",
  "theme.previewNamedOn": "Anteprima di {title} in una pagina prodotto.",
  "theme.previewLiveWidget": "Anteprima del widget live della pagina prodotto.",
  "theme.previewNamedCheckout":
    "Anteprima di {title} — è già ciò che il checkout sconta.",
  "theme.previewInsideApp":
    "Anteprima nell’app. Il checkout usa già questi scaglioni.",
  "theme.previewAria": "Esempio di offerte per quantità",
  "theme.openLiveProduct": "Apri prodotto live",
  "theme.blockFallback": "Offerte BundleStack",

  "health.activeOffers": "Offerte attive",
  "health.activeOffersOk": "{count} offerta/e attiva/e configurata/e.",
  "health.activeOffersNone":
    "Nessuna offerta attiva. Creane una e imposta lo stato su Attiva.",
  "health.createOffer": "Crea offerta",
  "health.shopifyDiscounts": "Sconti Shopify",
  "health.discountsOk": "Tutte le offerte attive hanno regole di sconto collegate.",
  "health.discountsMissing":
    "{count} offerta/e attiva/e senza sconti sincronizzati.",
  "health.syncDiscounts": "Sincronizza sconti",
  "health.verification": "Verifica degli sconti",
  "health.verificationOk": "Tutte le regole di sconto sono verificate in Shopify.",
  "health.verificationMissing": "{count} sconto/i mancante/i in Shopify.",
  "health.recreate": "Ricrea sconti",
  "health.storefrontApi": "API della vetrina",
  "health.storefrontOk": "Proxy dell’app configurato su /apps/bundlestack/offers",
  "health.ok": "ok",
  "health.warning": "avviso",
  "health.error": "errore",

  "offers.title": "Offerte",
  "offers.create": "Crea offerta",
  "offers.intro":
    "Le offerte per quantità e 1+1 incoraggiano ad acquistare di più — si sincronizzano automaticamente come sconti Shopify al checkout.",
  "offers.emptyHeading": "Nessuna offerta ancora",
  "offers.emptyBody":
    "Crea un’offerta per quantità — ad es. «Compra 2, risparmia 10%» — o un’offerta 1+1, poi assegnala a prodotti o collezioni.",
  "offers.count": "{count} offerta",
  "offers.count_other": "{count} offerte",
  "offers.deleteAllTitle": "Eliminare tutte le offerte?",
  "offers.deleteAllA11y": "Conferma l’eliminazione di tutte le offerte",
  "offers.deleteAllBody":
    "Questa azione eliminerà in modo permanente {count} offerta/e e rimuoverà tutti gli sconti Shopify sincronizzati. Non si può annullare.",
  "offers.edit": "Modifica offerta",
  "offers.editTitle": "Modifica offerta",
  "offers.createTitle": "Crea offerta",
  "offers.back": "← Torna alle offerte",
  "offers.details": "Dettagli dell’offerta",
  "offers.name": "Nome dell’offerta",
  "offers.namePlaceholder": "Offerta sconto volume",
  "offers.type": "Tipo di offerta",
  "offers.typeQuantity": "Sconto per quantità",
  "offers.typeBogo": "Compra uno, prendi uno gratis",
  "offers.products": "Prodotti",
  "offers.productsHelp":
    "Applica questa offerta a tutto il catalogo, a prodotti specifici o a collezioni. Le offerte di collezione includono i prodotti aggiunti in seguito.",
  "offers.allProducts": "Tutti i prodotti",
  "offers.allProductsBogo":
    "Gli acquirenti ricevono l’articolo omaggio su ogni prodotto quando acquistano la quantità richiesta.",
  "offers.allProductsQty":
    "Gli acquirenti vedono gli scaglioni Compra 2 / Compra 3 in ogni pagina prodotto.",
  "offers.specificProducts": "Prodotti specifici",
  "offers.collections": "Collezioni",
  "offers.collectionsHelp":
    "Gli acquirenti vedono questa offerta su ogni prodotto delle collezioni selezionate. Possono combinare prodotti diversi di quelle collezioni per arrivare a Compra 2 o più. I nuovi prodotti aggiunti in seguito sono inclusi automaticamente.",
  "offers.browse": "Sfoglia prodotti",
  "offers.browseCollections": "Sfoglia collezioni",
  "offers.bogoSection": "Compra uno, prendi uno",
  "offers.tiersSection": "Scaglioni di quantità",
  "offers.bogoHelp":
    "Le unità corrispondenti più economiche sono omaggio quando l’acquirente compra la quantità richiesta dello stesso prodotto.",
  "offers.tiersHelp": "Imposta gli scaglioni di quantità e lo sconto da applicare.",
  "offers.buy": "Compra",
  "offers.getFree": "Ricevi gratis",
  "offers.minQty": "Quantità minima",
  "offers.discount": "Sconto",
  "offers.removeTier": "Rimuovi scaglione {n}",
  "offers.remove": "Rimuovi",
  "offers.addTier": "Aggiungi scaglione",
  "offers.summary": "Riepilogo",
  "offers.deal": "Offerta",
  "offers.redemptions": "Utilizzi",
  "offers.discountsSynced": "Sconti sincronizzati",
  "offers.status": "Stato",
  "offers.danger": "Zona pericolosa",
  "offers.dangerBody":
    "Elimina in modo permanente questa offerta e rimuovi i suoi sconti Shopify.",
  "offers.productCount": "{count} prodotto",
  "offers.productCount_other": "{count} prodotti",
  "offers.collectionCount": "{count} collezione",
  "offers.collectionCount_other": "{count} collezioni",
  "offers.tierCount": "{count} scaglione",
  "offers.tierCount_other": "{count} scaglioni",
  "offers.tiersRedemptions":
    "{tiers} scaglione/i · {uses} utilizzi",
  "offers.syncedToShopify": " · sincronizzato con Shopify",
  "offers.buyPlusOff": "Compra {qty}+ → {off}",
  "offers.buyQty": "Compra {qty}+",
  "offers.pctOff": "{value}% di sconto",
  "offers.amtOff": "${value} di sconto",
  "offers.redemptionsCount": "{count} utilizzi",
  "offers.synced": "Sincronizzato con Shopify",
  "offers.notSynced": "Non ancora sincronizzato",
  "offers.deleteConfirm":
    "Eliminare \"{title}\"? Gli sconti Shopify sincronizzati verranno rimossi.",
  "offers.mixed": "Misto",
  "offers.percentage": "Percentuale",
  "offers.fixedAmount": "Importo fisso",
  "offers.bogo": "1+1",
  "offers.quantityBreak": "Sconto per quantità",
  "offers.upToPct": "Fino al {value}% di sconto",
  "offers.upToAmt": "Fino a ${value} di sconto",

  "widget.look": "Aspetto del widget",
  "widget.lookHelp":
    "Titolo e colori del widget della pagina prodotto. Abbina al tema usa i pulsanti e il testo del negozio. Gli sconti al checkout restano invariati.",
  "widget.presets": "Stili predefiniti",
  "widget.heading": "Titolo",
  "widget.matchTheme": "Abbina al tema",
  "widget.emerald": "Smeraldo",
  "widget.navy": "Blu navy",
  "widget.liveTheme":
    "Le pagine prodotto live usano i colori di Aggiungi al carrello e del testo del tema. L’anteprima sotto è un esempio.",
  "widget.themeNote": "I colori seguono il tema live.",
  "widget.preview": "Anteprima",
  "widget.accent": "Accento",
  "widget.background": "Sfondo",
  "widget.text": "Testo",
  "widget.selectedRow": "Riga selezionata",
  "widget.colorAria": "Colore {label}",
  "widget.layout": "Layout degli scaglioni",
  "widget.layoutHelp":
    "Mostra gli scaglioni di quantità come elenco verticale, riga orizzontale che va a capo o griglia di scaglioni della stessa larghezza.",
  "widget.layoutStack": "Elenco verticale",
  "widget.layoutRow": "Riga orizzontale",
  "widget.layoutWrap": "A capo orizzontale",
  "widget.previewQty": "Quantità",
  "widget.previewAtc": "Aggiungi al carrello",
  "widget.placement": "Posizione",
  "widget.placementHelp":
    "Dove si trova il widget nella pagina prodotto. Sotto il prezzo lo tiene sopra il selettore di quantità e Aggiungi al carrello.",
  "widget.placementTheme": "Posizione dell’editor del tema",
  "widget.placementAfterPrice": "Sotto il prezzo, sopra Aggiungi al carrello",
  "widget.placementBeforeAtc": "Appena sopra Aggiungi al carrello",
  "billing.switchFree": "Passa a Gratis",
  "billing.changeInShopify": "Passa a {plan} in Shopify",
  "billing.upgradeTo": "Passa a {plan}",
  "billing.downgradeTo": "Passa a {plan} inferiore",
  "billing.perMonth": "/ mese",
  "billing.cancelPaid": "Annulla abbonamento a pagamento",
  "billing.approvePending":
    "Approva il piano {plan} ({price}/mese) in Shopify per attivare la fatturazione. Il piano attuale resta {current} finché l’approvazione non è completata.",
  "billing.approveInShopify": "Approva {plan} in Shopify",
  "billing.testMode":
    "La modalità di fatturazione di prova è attiva per questo negozio — gli addebiti appaiono come abbonamenti di prova finché non installi su un negozio live.",
  "billing.removeTheme": "Rimuovi il blocco del tema:",

  "storefront.heading": "Compra di più, risparmia di più",
  "storefront.buy": "Compra {qty}",
  "storefront.buyGetFree": "Compra {buy}, ricevi {get} omaggio",
  "storefront.buySave": "Compra {qty}, risparmia {saving}",
  "storefront.free": "Omaggio",
  "storefront.savePercent": "Risparmia {value}%",
  "storefront.saveAmount": "Risparmia {value}",
  "storefront.each": "cad.",
  "storefront.unitEach": "{price} cad.",

  "picker.search": "Cerca prodotti",
  "picker.searchCollections": "Cerca collezioni",
  "picker.empty":
    "Nessun prodotto selezionato. Fai clic su sfoglia per scegliere i prodotti di questa offerta.",
  "picker.emptyCollections":
    "Nessuna collezione selezionata. Fai clic su sfoglia per scegliere le collezioni di questa offerta.",
  "picker.included": "Incluso nell’offerta",
  "picker.remove": "Rimuovi {title}",

  "table.recent": "Offerte recenti",
  "table.empty": "Nessuna offerta ancora. ",
  "table.createFirst": "Crea la tua prima offerta",
  "table.offerName": "Nome dell’offerta",
  "table.status": "Stato",
  "table.products": "Prodotti",
  "table.discountType": "Tipo di sconto",
  "table.created": "Creata",
  "table.redemptions": "Utilizzi",
  "table.edit": "Modifica",
  "table.viewAll": "Vedi tutte le offerte",

  "top.title": "Offerte con le migliori prestazioni",
  "top.empty": "Crea un’offerta per vedere le prestazioni qui.",
  "top.uses": "{count} utilizzi",

  "chart.title": "Utilizzi degli sconti nel tempo",
  "chart.empty":
    "Gli utilizzi compaiono qui quando gli acquirenti usano i tuoi scaglioni.",
  "chart.aria": "Utilizzi degli sconti negli ultimi 30 giorni",

  "promotions.title": "Promozioni",
  "promotions.introPaid":
    "Aumenta il valore dell’ordine oltre gli sconti per quantità. Ogni tipo si sincronizza automaticamente al checkout — gli acquirenti vedono l’offerta nella pagina prodotto dopo aver salvato il blocco del tema.",
  "promotions.introFree":
    "1+1, omaggi, mix and match e acquistati spesso insieme sono inclusi. Gli acquirenti scelgono ogni pezzo del mix and match nella pagina prodotto. I creatori di bundle si sbloccano con Pro.",
  "promotions.count": "{count} promozione",
  "promotions.count_other": "{count} promozioni",
  "promotions.live": "{count} attive",
  "promotions.bogo": "1+1",
  "promotions.bogoShort": "1+1",
  "promotions.bogoDesc":
    "Compra X e ricevi Y gratis o scontato — un upsell classico per volume.",
  "promotions.bogoExample": "Compra 1, ricevi 1 omaggio",
  "promotions.gifts": "Omaggi",
  "promotions.giftsShort": "Omaggi",
  "promotions.giftsDesc":
    "Premia i carrelli che raggiungono una soglia di spesa o quantità con un prodotto omaggio.",
  "promotions.giftsExample": "Omaggio oltre 50 $",
  "promotions.mix": "Mix and match",
  "promotions.mixShort": "Mix",
  "promotions.mixDesc":
    "Quando l’acquirente sceglie Compra 2 o più, seleziona ogni pezzo tra i prodotti o le collezioni scelti. Lo sconto si applica al checkout.",
  "promotions.mixExample": "Qualsiasi 3, 15% di sconto",
  "promotions.builder": "Creatore di bundle",
  "promotions.builderShort": "Bundle",
  "promotions.builderDesc":
    "Kit guidati in più passaggi (scegli base, extra e complementi) con un prezzo bundle.",
  "promotions.builderExample": "Scegli un kit, risparmia 10%",
  "promotions.fbt": "Acquistati spesso insieme",
  "promotions.fbtShort": "Insieme",
  "promotions.fbtDesc":
    "Upsell nella pagina prodotto che scontano articoli complementari acquistati insieme.",
  "promotions.fbtExample": "Extra con 10% di sconto",
  "promotions.locked":
    "Questo tipo di promozione è incluso nel piano {plan}. Il piano attuale è {current}.",
  "promotions.deleteConfirm":
    "Eliminare \"{title}\"? Questa azione non si può annullare.",
  "promotions.synced": " · sincronizzato al checkout",
  "promotions.pending": " · sincronizzazione checkout in sospeso",
  "promotions.newTitle": "Nuova {label}",
  "promotions.details": "Dettagli dell’offerta",
  "promotions.name": "Nome",
  "promotions.getProducts": "Prodotti da ricevere",
  "promotions.giftProducts": "Prodotti omaggio",
  "promotions.recommended": "Prodotti consigliati",
  "promotions.rules": "Regole",
  "promotions.buyQty": "Quantità da acquistare",
  "promotions.getQty": "Quantità da ricevere",
  "promotions.getDiscount": "Sconto da ricevere",
  "promotions.free": "Omaggio",
  "promotions.pctOff": "Percentuale di sconto",
  "promotions.fixedOff": "Importo fisso di sconto",
  "promotions.discountValue": "Valore dello sconto",
  "promotions.sameProduct": "Stesso prodotto",
  "promotions.sameYes": "Sì (stesso prodotto)",
  "promotions.sameNo": "No (altri prodotti da ricevere)",
  "promotions.minSubtotal": "Subtotale min. (USD)",
  "promotions.minQty": "Quantità min.",
  "promotions.giftQty": "Quantità omaggio",
  "promotions.autoAdd": "Aggiungi omaggio automaticamente",
  "promotions.autoNo": "No — il cliente sceglie",
  "promotions.autoYes": "Sì — aggiungi automaticamente",
  "promotions.minItems": "Articoli minimi",
  "promotions.discountType": "Tipo di sconto",
  "promotions.percentage": "Percentuale",
  "promotions.fixedAmount": "Importo fisso",
  "promotions.steps": "Passaggi",
  "promotions.bundleDiscountType": "Tipo di sconto del bundle",
  "promotions.headline": "Titolo",
  "promotions.requireAll": "Richiedi tutti i consigliati",
  "promotions.summaryBuyGet": "Compra {buy}, ricevi {get} {deal}",
  "promotions.summaryGiftOver": "Omaggio oltre ${amount}",
  "promotions.summaryGiftAt": "Omaggio da {count}+ articoli",
  "promotions.summaryGift": "Offerta omaggio",
  "promotions.summaryMix": "Qualsiasi {count}+ · {off}",
  "promotions.summaryBuilder": "{count} passaggi · {off}",
  "promotions.summaryFbt": "{count} upsell · {off}",
  "promotions.back": "← Indietro",
  "promotions.createTitle": "Crea {label}",
  "promotions.editTitle": "Modifica {label}",
  "promotions.dealFree": "omaggio",
  "promotions.dealPct": "{value}% di sconto",
  "promotions.dealAmt": "${value} di sconto",
  "promotions.backTo": "← Torna a {label}",
  "promotions.allPromotions": "← Tutte le promozioni",
  "promotions.syncHelp":
    "Le offerte {label} attive si sincronizzano con Shopify tramite la funzione sconti di BundleStack. {description}",
  "promotions.anchorProducts": "Prodotti principali",
  "promotions.productsHelp": "Prodotti inclusi in questa promozione.",
  "promotions.mixTargeting": "Articoli da combinare",
  "promotions.mixTargetingHelp":
    "Gli acquirenti scelgono ogni pezzo tra prodotti specifici, qualsiasi collezione o le collezioni che selezioni.",
  "promotions.anyCollection": "Qualsiasi collezione",
  "promotions.anyCollectionHelp":
    "L’acquirente sceglie una collezione a cui appartiene questo prodotto, poi i prodotti di quella collezione.",
  "promotions.productsHelpGift":
    "Prodotti idonei facoltativi. Lascia vuoto per applicare a tutto il negozio quando si raggiungono le soglie.",
  "promotions.productsHelpFbt":
    "Prodotti in cui deve comparire l’upsell acquistati spesso insieme.",
  "promotions.getProductsHelp":
    "Prodotti che l’acquirente riceve scontati quando è soddisfatta la condizione di acquisto.",
  "promotions.giftProductsHelp":
    "Prodotti assegnati quando il carrello raggiunge la soglia.",
  "promotions.recommendedHelp":
    "Articoli complementari scontati quando acquistati con un prodotto principale.",
  "promotions.browseGet": "Sfoglia prodotti da ricevere",
  "promotions.browseGift": "Sfoglia prodotti omaggio",
  "promotions.browseRecommended": "Sfoglia prodotti consigliati",
  "promotions.dangerBody": "Elimina in modo permanente questa offerta {label}.",
  "promotions.deleteOffer": "Elimina offerta",
  "promotions.emptyTitle": "Nessuna {label} ancora",
  "promotions.deleteAllTitle": "Eliminare tutte le offerte {label}?",
  "promotions.deleteAllA11y": "Conferma l’eliminazione di tutte le offerte {label}",
  "promotions.deleteAllBody":
    "Questa azione eliminerà in modo permanente {count} offerta/e.",
  "promotions.defaultSteps":
    "Passaggi predefiniti: \"Scegli la base\" e \"Aggiungi extra\". I selettori di prodotto per passaggio arriveranno in un secondo momento.",
  "promotions.newName": "Nuova {label}",

  "coupons.title": "Coupon",
  "coupons.locked":
    "I coupon sono inclusi nel piano {plan}. Il piano attuale è {current}.",
  "coupons.create": "Crea coupon",
  "coupons.intro":
    "Codici al checkout per una percentuale o un importo fisso di sconto. Gli acquirenti inseriscono il codice al checkout — sono codici sconto Shopify, non saldi di gift card.",
  "coupons.emptyTitle": "Crea il tuo primo codice",
  "coupons.emptyBody":
    "Prova qualcosa di facile da ricordare, come SAVE10 per il 10% di sconto, o un importo fisso come credito al checkout.",
  "coupons.noCodes": "Nessun codice ancora",
  "coupons.deleteAllTitle": "Eliminare tutti i coupon?",
  "coupons.deleteAllA11y": "Conferma l’eliminazione di tutti i coupon",
  "coupons.deleteAllBody":
    "Questa azione eliminerà in modo permanente {count} coupon e rimuoverà i codici sconto Shopify sincronizzati.",
  "coupons.deleteConfirm":
    "Eliminare \"{title}\" ({code})? Il codice sconto Shopify sincronizzato verrà rimosso.",
  "coupons.synced": "Sincronizzato con Shopify",
  "coupons.notSynced": "Non ancora sincronizzato",
  "coupons.details": "Dettagli del coupon",
  "coupons.name": "Nome",
  "coupons.code": "Codice",
  "coupons.discount": "Sconto",
  "coupons.type": "Tipo",
  "coupons.pctOff": "Percentuale di sconto",
  "coupons.fixedOff": "Importo fisso di sconto",
  "coupons.limits": "Limiti e calendario",
  "coupons.usageLimit": "Limite totale di utilizzi",
  "coupons.oncePer": "Una volta per cliente",
  "coupons.starts": "Inizia il",
  "coupons.ends": "Termina il",
  "coupons.summary": "Riepilogo",
  "coupons.usage": "Utilizzo",
  "coupons.status": "Stato",
  "coupons.danger": "Zona pericolosa",
  "coupons.back": "← Torna ai coupon",
  "coupons.createTitle": "Crea coupon",
  "coupons.editTitle": "Modifica coupon",
  "coupons.discountHelp":
    "I coupon in percentuale riducono il carrello di una percentuale. I coupon a importo fisso funzionano come un credito al checkout (sincronizzati come codice sconto Shopify — non come saldo di gift card Shopify).",
  "coupons.percent": "Percentuale",
  "coupons.amountUsd": "Importo (USD)",
  "coupons.unlimited": "Illimitato",
  "coupons.usageTotal": "{count} in totale",
  "coupons.oncePerSuffix": " · una volta per cliente",
  "coupons.dangerBody":
    "Elimina in modo permanente questo coupon e rimuovi il suo codice sconto Shopify.",
  "coupons.namePlaceholder": "Saldi estivi",
  "coupons.defaultTitle": "Sconto di benvenuto",
  "coupons.lockedBanner":
    "I coupon sono inclusi nel piano {plan}. Il piano attuale è {current}.",

  "billing.title": "Fatturazione e disinstallazione",
  "billing.hosted":
    "I cambi di piano usano la pagina piani ospitata da Shopify. Apri Supporto qui sotto per approvare l’addebito di 2 $/mese nell’admin Shopify.",
  "billing.intro":
    "L’app è gratuita. Aggiungi l’assistenza clienti per 2 $/mese, fatturati tramite Shopify su un ciclo di 30 giorni. Annulla quando vuoi.",
  "billing.current": "Piano attuale",
  "billing.plan": "Piano",
  "billing.monthly": "Prezzo mensile",
  "billing.redemptions": "Utilizzi degli sconti",
  "billing.subscription": "Abbonamento Shopify",
  "billing.active": "Attivo: {name}",
  "billing.plans": "Piani tariffari",
  "billing.plansIntro":
    "Gratis include sconti per quantità, 1+1, omaggi, mix and match, upsell nella pagina prodotto e coupon. Il piano Pro sblocca i creatori di bundle e l’aiuto via email — approva l’addebito di 2 $/mese in Shopify. Puoi tornare a Gratis quando vuoi senza reinstallare.",
  "billing.how": "Come funziona la fatturazione",
  "billing.howFree":
    "Gratis include offerte illimitate di sconto per quantità, 1+1 e omaggi, mix and match, upsell nella pagina prodotto, coupon, il widget del tema e i tag sulle foto, e sconti automatici Shopify",
  "billing.howPro":
    "Pro costa 2 $/mese e aggiunge creatori di bundle e assistenza clienti via email — approva l’addebito in Shopify (non viene addebitato automaticamente)",
  "billing.howReturn": "Torna a Gratis quando vuoi da questa pagina",
  "billing.howRedemptions":
    "Gli utilizzi degli sconti sono conteggiati dagli sconti automatici Shopify sincronizzati",
  "billing.howUninstall": "La disinstallazione interrompe subito i nuovi addebiti",
  "billing.uninstall": "Garanzia di disinstallazione pulita",
  "billing.uninstallBody":
    "Quando disinstalli BundleStack, rimuoviamo automaticamente tutte le regole di sconto create dall’app. La configurazione delle offerte viene conservata per un breve periodo in caso di reinstallazione, poi eliminata quando Shopify invia la richiesta di cancellazione dei dati del negozio (entro 48 ore).",
  "billing.deleted": "✓ Tutti gli sconti automatici BundleStack sono eliminati",
  "billing.erased":
    "✓ I dati delle offerte vengono cancellati con il webhook shop/redact di Shopify",
  "billing.openTheme": "Apri editor del tema",
  "billing.choose": "Scegli {plan}",
  "billing.downgrade": "Torna a Gratis",
  "billing.currentBadge": "Piano attuale",
  "billing.freeCap":
    "Sconti per quantità, 1+1, omaggi, mix and match, upsell nella pagina prodotto e coupon",
  "billing.proCap":
    "Creatori di bundle e assistenza via email",
  "billing.freeF0": "Offerte illimitate di sconto per quantità, 1+1 e omaggi",
  "billing.freeF1": "Mix and match con selettore di pezzi nella pagina prodotto",
  "billing.freeF2": "Codici sconto al checkout (coupon)",
  "billing.freeF3": "Widget del tema nella pagina prodotto e tag sulle foto",
  "billing.freeF4": "Sincronizzazione automatica degli sconti Shopify",
  "billing.freeF5": "Monitoraggio dello stato del negozio",
  "billing.proF0": "Tutto ciò che è in Gratis",
  "billing.proF1":
    "Creatori di bundle",
  "billing.proF2": "Assistenza clienti via email",
  "billing.proF3": "Assistenza clienti via email",

  "support.title": "Supporto",
  "support.thanks":
    "Grazie — abbiamo ricevuto il tuo messaggio. Se serve una risposta, useremo l’email del tuo account staff Shopify.",
  "support.account": "Il tuo account Shopify",
  "support.store": "Negozio: {shop}",
  "support.signedIn": "Accesso come: {name}",
  "support.replies":
    "Le risposte vanno all’email del tuo account staff Shopify — la stessa che usi per accedere all’admin Shopify.",
  "support.send": "Invia un messaggio",
  "support.subject": "Oggetto",
  "support.subjectPh": "Breve riepilogo del problema",
  "support.message": "Messaggio",
  "support.messagePh":
    "Includi i passaggi per riprodurlo, il nome dell’offerta e cosa ti aspettavi che succedesse.",
  "support.privacyNote":
    "Non includere nomi, email o dettagli degli ordini dei clienti. Usiamo la tua email di accesso Shopify per il seguito — non serve un indirizzo di supporto separato.",
  "support.sendBtn": "Invia messaggio",
  "support.locked":
    "L’assistenza clienti via email è inclusa nel piano Pro a 2 $/mese, insieme ai creatori di bundle. Sconti per quantità, 1+1, omaggi, mix and match, upsell nella pagina prodotto e coupon restano su Gratis.",
  "support.faq": "Domande frequenti",
  "support.faqDiscount": "Lo sconto non compare al checkout?",
  "support.faqDiscountBody":
    " Verifica che l’offerta sia Attiva, che il prodotto sia incluso e che la quantità nel carrello raggiunga il minimo dello scaglione.",
  "support.faqWidget": "Manca il widget?",
  "support.faqWidgetBody":
    " Editor del tema → modello prodotto → aggiungi il blocco BundleStack. Controlla lo stato del negozio nella Dashboard.",
  "support.faqUninstall": "Stai disinstallando?",
  "support.faqUninstallBody":
    " Sconti e dati delle offerte vengono rimossi automaticamente quando disinstalli l’app.",
  "support.required": "Oggetto e messaggio sono obbligatori.",
  "support.proOnly":
    "L’assistenza clienti è inclusa nel piano Pro (2 $/mese).",

  "connect.title": "Collega assistenti IA",
  "connect.planNote":
    "MCP è incluso in Gratis per sconti per quantità, 1+1, omaggi, mix and match, acquistati spesso insieme e coupon. I creatori di bundle restano su Pro.",
  "connect.urlHeading": "URL del server MCP",
  "connect.urlBody":
    "Aggiungi questo URL MCP remoto in Claude, ChatGPT o Cursor. La connessione è limitata a questo negozio e usa l’accesso Shopify o un token di questa pagina.",
  "connect.shop": "Negozio collegato: {shop}",
  "connect.tokenHeading": "Token di connessione",
  "connect.tokenBody":
    "Crea un token per le app che usano un’intestazione Bearer. Copialo ora — BundleStack conserva solo un hash.",
  "connect.tokenOnce": "Copia questo token ora. Non verrà mostrato di nuovo.",
  "connect.tokenName": "Nome del token",
  "connect.tokenNamePlaceholder": "Claude sul mio portatile",
  "connect.createToken": "Crea token",
  "connect.oauthHeading": "Collega con l’accesso Shopify",
  "connect.oauthBody":
    "Le app che supportano OAuth MCP remoto possono aprire l’URL sopra e accedere con Shopify. Non serve incollare un token.",
  "connect.stepClaude":
    "Claude: Impostazioni → Connettori → Aggiungi connettore personalizzato → incolla l’URL MCP e completa l’accesso Shopify.",
  "connect.stepChatgpt":
    "ChatGPT: Impostazioni → Connettori → aggiungi un server MCP remoto con l’URL sopra.",
  "connect.stepCursor":
    "Cursor: aggiungi un server MCP con l’URL e il token Authorization Bearer di questa pagina.",
  "connect.toolsHeading": "Cosa possono fare gli assistenti",
  "connect.toolsBody":
    "Gli assistenti possono elencare e modificare le offerte BundleStack di questo negozio. Le scritture che cambiano sconti live chiedono prima una conferma.",
  "connect.toolsRead":
    "Lettura: elencare e vedere offerte, promozioni e coupon; piano; stato del negozio; stato di sincronizzazione.",
  "connect.toolsWrite":
    "Scrittura: creare o aggiornare offerte per quantità, 1+1, mix and match, omaggi, acquistati spesso insieme e coupon; metterle in pausa o attivarle.",
  "connect.toolsPro": "Gli strumenti del creatore di bundle richiedono il piano Pro.",
  "connect.connectedHeading": "Connessioni attive",
  "connect.connectedEmpty": "Nessun assistente IA è ancora collegato.",
  "connect.revoke": "Revoca",
};

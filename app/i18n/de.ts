import type { Messages } from "./en";

export const de: Messages = {
  "nav.dashboard": "Übersicht",
  "nav.offers": "Angebote",
  "nav.promotions": "Aktionen",
  "nav.coupons": "Gutscheine",
  "nav.connect": "Verbinden",
  "nav.billing": "Abrechnung",
  "nav.support": "Support",

  "footer.helpTrust": "Hilfe & Vertrauen",
  "footer.support": "Support",
  "footer.privacy": "Datenschutz",

  "common.loading": "Wird geladen",
  "common.save": "Speichern",
  "common.saving": "Speichern…",
  "common.cancel": "Abbrechen",
  "common.delete": "Löschen",
  "common.create": "Erstellen",
  "common.edit": "Bearbeiten",
  "common.dismiss": "Schließen",
  "common.pro": "Pro",
  "common.free": "Kostenlos",
  "common.tryToFix": "Reparatur versuchen",
  "common.fixing": "Wird repariert…",
  "common.manage": "Verwalten",
  "common.view": "Ansehen",
  "common.upgradeToPro": "Auf Pro upgraden",
  "common.deleteAll": "Alle löschen",
  "common.currentPlan": "Aktueller Plan",
  "common.yes": "Ja",
  "common.no": "Nein",
  "common.actions": "Aktionen",

  "status.active": "Aktiv",
  "status.draft": "Entwurf",
  "status.paused": "Pausiert",
  "status.activeHelpOffer":
    "Das Angebot ist aktiv und für Kunden verfügbar.",
  "status.draftHelpOffer":
    "Das Angebot ist gespeichert, die Rabatte sind aber noch nicht synchronisiert.",
  "status.pausedHelpOffer":
    "Das Angebot ist pausiert und die Rabatte werden entfernt.",
  "status.activeHelpPromo":
    "Das Angebot ist für Käufer live und wird mit der Shopify Discount Function synchronisiert.",
  "status.draftHelpPromo":
    "In BundleStack gespeichert, aber noch nicht für Käufer sichtbar.",
  "status.pausedHelpPromo":
    "Für Käufer ausgeblendet, bis Sie es wieder aktivieren.",
  "status.activeHelpCoupon":
    "Der Code ist in Shopify live und Kunden können ihn an der Kasse einlösen.",
  "status.draftHelpCoupon":
    "In BundleStack gespeichert, aber noch nicht mit Shopify synchronisiert.",
  "status.pausedHelpCoupon":
    "Entfernt den Shopify-Rabattcode, bis Sie ihn wieder aktivieren.",

  "dashboard.title": "Übersicht",
  "dashboard.offerLive": "Ihr Angebot ist aktiv",
  "dashboard.customizeOffer": "Angebot anpassen",
  "dashboard.createOffer": "Angebot erstellen",
  "dashboard.showOnProductPages": "Auf Produktseiten zeigen",
  "dashboard.reportingPeriod": "Berichtszeitraum: {range}",
  "dashboard.promotionsAndCoupons": "Aktionen und Gutscheine",
  "dashboard.promotionsPaid":
    "BOGO, Gratisgeschenke, Mix & Match, Bundle-Builder, häufig zusammen gekauft und Rabattcodes an der Kasse.",
  "dashboard.promotionsFree":
    "BOGO, Gratisgeschenke, Mix & Match, häufig zusammen gekauft und Rabattcodes an der Kasse sind enthalten. Käufer wählen jedes Mix-&-Match-Stück auf der Produktseite. Bundle-Builder werden mit Pro freigeschaltet.",
  "dashboard.refreshStats": "Einlösestatistik aktualisieren",
  "dashboard.planLine": "Aktueller Plan: ",
  "dashboard.perMonth": " · ${price}/Monat",
  "dashboard.freeTier": " · Kostenloser Plan",
  "dashboard.viewBilling": "Abrechnungsdetails ansehen",
  "dashboard.systemChecks": "Systemprüfungen",

  "metrics.activeOffers": "Aktive Angebote",
  "metrics.totalConfigured": "{count} insgesamt konfiguriert",
  "metrics.discountRedemptions": "Rabatteinlösungen",
  "metrics.redemptionsSynced": "Synchronisiert aus automatischen Shopify-Rabatten",
  "metrics.redemptionsEmpty": "Aktualisiert sich, wenn Käufer Ihre Mengenstaffeln nutzen",
  "metrics.storeHealth": "Shop-Status",
  "metrics.healthGood": "Gut",
  "metrics.healthAttention": "Aufmerksamkeit nötig",
  "metrics.healthCritical": "Handlungsbedarf",
  "metrics.allOperational": "Alle Systeme betriebsbereit",
  "metrics.reviewChecks": "Prüfen Sie die Systemprüfungen unten",

  "setup.heading": "Machen Sie es zu Ihrem",
  "setup.subtitle":
    "Das Standardangebot ist an der Kasse bereits aktiv. Ändern Sie zuerst Produkte und Prozentsätze und zeigen Sie das Widget optional auf Produktseiten.",
  "setup.changeProductsTitle": "Produkte und Rabatte ändern",
  "setup.changeProductsBody":
    "An der Kasse gelten bereits „Kaufe 2, spare 10 %“ und „Kaufe 3, spare 15 %“ für jedes Produkt. Wählen Sie bestimmte Produkte, ändern Sie die Prozentsätze oder wechseln Sie zu BOGO.",
  "setup.showWidgetTitle": "Auf Produktseiten anzeigen",
  "setup.showWidgetBody":
    "Die Kasse funktioniert bereits. Ein Speichern im Theme-Editor setzt das Widget über „In den Warenkorb“. Überschrift und Farben finden Sie in den Blockeinstellungen.",
  "setup.confirmTitle": "An einem Live-Produkt prüfen",
  "setup.confirmBodyNamed":
    "Öffnen Sie nach dem Speichern des Themes {title}. Dasselbe Widget sollte über „In den Warenkorb“ erscheinen.",
  "setup.confirmBody":
    "Öffnen Sie nach dem Speichern des Themes ein beliebiges Produkt. Dasselbe Widget sollte über „In den Warenkorb“ erscheinen.",
  "setup.previewLive": "Vorschau auf einem Live-Produkt",
  "setup.createTitle": "Angebot erstellen",
  "setup.createBody":
    "Legen Sie Mengenstaffeln für Kaufe 2 / Kaufe 3 oder ein 1+1-gratis-Angebot fest und setzen Sie das Angebot auf Aktiv.",
  "setup.showOffersTitle": "Angebote auf Produktseiten zeigen",
  "setup.showOffersBody":
    "Die Kasse funktioniert, sobald ein Angebot aktiv ist. Ein Speichern im Theme-Editor setzt das Widget auf Produktseiten.",

  "theme.liveOnProductPages": "Live auf Produktseiten",
  "theme.liveAtCheckout": "Mengenstaffeln sind an der Kasse aktiv",
  "theme.embedOn":
    "{name} ist in Ihrem veröffentlichten Theme aktiv. Kassenrabatte und das Produktseiten-Widget sind beide an. Ändern Sie Produkte, Prozentsätze oder Widget-Farben jederzeit.",
  "theme.embedOff":
    "„Kaufe 2, spare 10 %“ und „Kaufe 3, spare 15 %“ gelten an der Kasse bereits für jedes Produkt. Käufer geben keinen Code ein. Ändern Sie Produkte oder Prozentsätze jederzeit.",
  "theme.optionalWidget":
    "Optional: dasselbe Angebot auf Produktseiten zeigen. Aktivieren Sie {name} im Theme-Editor, um Überschrift und Farben festzulegen, und klicken Sie auf Speichern.",
  "theme.previewNamedOn": "Vorschau von {title} auf einer Produktseite.",
  "theme.previewLiveWidget": "Vorschau des Live-Widgets auf der Produktseite.",
  "theme.previewNamedCheckout":
    "Vorschau von {title} — genau das wird an der Kasse bereits rabattiert.",
  "theme.previewInsideApp":
    "Vorschau in der App. Die Kasse nutzt diese Staffeln bereits.",
  "theme.previewAria": "Beispiel für Mengenangebote",
  "theme.openLiveProduct": "Live-Produkt öffnen",
  "theme.blockFallback": "BundleStack-Angebote",

  "health.activeOffers": "Aktive Angebote",
  "health.activeOffersOk": "{count} aktive(s) Angebot(e) konfiguriert.",
  "health.activeOffersNone":
    "Keine aktiven Angebote. Erstellen Sie eines und setzen Sie den Status auf Aktiv.",
  "health.createOffer": "Angebot erstellen",
  "health.shopifyDiscounts": "Shopify-Rabatte",
  "health.discountsOk": "Alle aktiven Angebote haben verknüpfte Rabattregeln.",
  "health.discountsMissing":
    "{count} aktive(s) Angebot(e) ohne synchronisierte Rabatte.",
  "health.syncDiscounts": "Rabatte synchronisieren",
  "health.verification": "Rabattprüfung",
  "health.verificationOk": "Alle Rabattregeln in Shopify geprüft.",
  "health.verificationMissing": "{count} Rabatt(e) fehlen in Shopify.",
  "health.recreate": "Rabatte neu erstellen",
  "health.storefrontApi": "Storefront-API",
  "health.storefrontOk": "App-Proxy konfiguriert unter /apps/bundlestack/offers",
  "health.ok": "ok",
  "health.warning": "Warnung",
  "health.error": "Fehler",

  "offers.title": "Angebote",
  "offers.create": "Angebot erstellen",
  "offers.intro":
    "Mengenstaffeln und 1+1-Angebote regen Käufer zum Mehrkauf an — automatisch als Shopify-Rabatte an der Kasse synchronisiert.",
  "offers.emptyHeading": "Noch keine Angebote",
  "offers.emptyBody":
    'Erstellen Sie ein Mengenangebot — z. B. „Kaufe 2, spare 10 %“ — oder ein 1+1-gratis-Angebot und weisen Sie es Produkten oder Kollektionen zu.',
  "offers.count": "{count} Angebot",
  "offers.count_other": "{count} Angebote",
  "offers.deleteAllTitle": "Alle Angebote löschen?",
  "offers.deleteAllA11y": "Löschen aller Angebote bestätigen",
  "offers.deleteAllBody":
    "Dadurch werden {count} Angebot(e) dauerhaft gelöscht und alle synchronisierten Shopify-Rabatte entfernt. Diese Aktion kann nicht rückgängig gemacht werden.",
  "offers.edit": "Angebot bearbeiten",
  "offers.editTitle": "Angebot bearbeiten",
  "offers.createTitle": "Angebot erstellen",
  "offers.back": "← Zurück zu Angeboten",
  "offers.details": "Angebotsdetails",
  "offers.name": "Angebotsname",
  "offers.namePlaceholder": "Mengenrabatt-Angebot",
  "offers.type": "Angebotstyp",
  "offers.typeQuantity": "Mengenrabatt",
  "offers.typeBogo": "Kaufe eins, erhalte eins gratis",
  "offers.products": "Produkte",
  "offers.productsHelp":
    "Wenden Sie dieses Angebot auf den gesamten Katalog, bestimmte Produkte oder Kollektionen an. Kollektionsangebote schließen später hinzugefügte Produkte ein.",
  "offers.allProducts": "Alle Produkte",
  "offers.allProductsBogo":
    "Käufer erhalten den Gratisartikel bei jedem Produkt, wenn sie die erforderliche Menge kaufen.",
  "offers.allProductsQty":
    "Käufer sehen die Staffeln Kaufe 2 / Kaufe 3 auf jeder Produktseite.",
  "offers.specificProducts": "Bestimmte Produkte",
  "offers.collections": "Kollektionen",
  "offers.collectionsHelp":
    "Käufer sehen dieses Angebot auf jedem Produkt in den ausgewählten Kollektionen. Sie können verschiedene Produkte aus diesen Kollektionen mischen, um Kaufe 2 oder mehr zu erreichen. Später hinzugefügte Produkte werden automatisch einbezogen.",
  "offers.browse": "Produkte durchsuchen",
  "offers.browseCollections": "Kollektionen durchsuchen",
  "offers.bogoSection": "Kaufe eins, erhalte eins",
  "offers.tiersSection": "Mengenstaffeln",
  "offers.bogoHelp":
    "Die günstigsten passenden Einheiten sind gratis, sobald der Käufer die erforderliche Menge desselben Produkts kauft.",
  "offers.tiersHelp": "Legen Sie die Mengenstaffeln und den anzuwendenden Rabatt fest.",
  "offers.buy": "Kaufen",
  "offers.getFree": "Gratis erhalten",
  "offers.minQty": "Mindestmenge",
  "offers.discount": "Rabatt",
  "offers.removeTier": "Staffel {n} entfernen",
  "offers.remove": "Entfernen",
  "offers.addTier": "Staffel hinzufügen",
  "offers.summary": "Zusammenfassung",
  "offers.deal": "Deal",
  "offers.redemptions": "Einlösungen",
  "offers.discountsSynced": "Rabatte synchronisiert",
  "offers.status": "Status",
  "offers.danger": "Gefahrenzone",
  "offers.dangerBody":
    "Dieses Angebot dauerhaft löschen und seine Shopify-Rabatte entfernen.",
  "offers.productCount": "{count} Produkt",
  "offers.productCount_other": "{count} Produkte",
  "offers.collectionCount": "{count} Kollektion",
  "offers.collectionCount_other": "{count} Kollektionen",
  "offers.tierCount": "{count} Staffel",
  "offers.tierCount_other": "{count} Staffeln",
  "offers.tiersRedemptions":
    "{tiers} Staffel(n) · {uses} Einlösungen",
  "offers.syncedToShopify": " · mit Shopify synchronisiert",
  "offers.buyPlusOff": "Kaufe {qty}+ → {off}",
  "offers.buyQty": "Kaufe {qty}+",
  "offers.pctOff": "{value} % Rabatt",
  "offers.amtOff": "${value} Rabatt",
  "offers.redemptionsCount": "{count} Einlösungen",
  "offers.synced": "Mit Shopify synchronisiert",
  "offers.notSynced": "Noch nicht synchronisiert",
  "offers.deleteConfirm":
    '"{title}" löschen? Die synchronisierten Shopify-Rabatte werden entfernt.',
  "offers.mixed": "Gemischt",
  "offers.percentage": "Prozentsatz",
  "offers.fixedAmount": "Fester Betrag",
  "offers.bogo": "BOGO",
  "offers.quantityBreak": "Mengenstaffel",
  "offers.upToPct": "Bis zu {value} % Rabatt",
  "offers.upToAmt": "Bis zu ${value} Rabatt",

  "widget.look": "Widget-Look",
  "widget.lookHelp":
    "Überschrift und Farben für das Produktseiten-Widget. Theme übernehmen nutzt die Schaltflächen und den Text Ihres Shops. Kassenrabatte bleiben gleich.",
  "widget.presets": "Look-Vorlagen",
  "widget.heading": "Überschrift",
  "widget.matchTheme": "Theme übernehmen",
  "widget.emerald": "Smaragd",
  "widget.navy": "Marineblau",
  "widget.liveTheme":
    "Live-Produktseiten nutzen die Farben von „In den Warenkorb“ und den Text aus Ihrem Theme. Die Vorschau unten ist ein Beispiel.",
  "widget.themeNote": "Die Farben folgen Ihrem Live-Theme.",
  "widget.preview": "Vorschau",
  "widget.accent": "Akzent",
  "widget.background": "Hintergrund",
  "widget.text": "Text",
  "widget.selectedRow": "Ausgewählte Zeile",
  "widget.colorAria": "Farbe {label}",
  "widget.layout": "Staffel-Layout",
  "widget.layoutHelp":
    "Mengenstaffeln als vertikale Liste, umbrechende horizontale Zeile oder umbrechendes Raster gleich breiter Staffeln anzeigen.",
  "widget.layoutStack": "Vertikale Liste",
  "widget.layoutRow": "Horizontale Zeile",
  "widget.layoutWrap": "Horizontaler Umbruch",
  "widget.previewQty": "Menge",
  "widget.previewAtc": "In den Warenkorb",
  "widget.placement": "Platzierung",
  "widget.placementHelp":
    "Wo das Widget auf der Produktseite sitzt. Unter dem Preis bleibt es über der Mengenauswahl und „In den Warenkorb“.",
  "widget.placementTheme": "Position im Theme-Editor",
  "widget.placementAfterPrice": "Unter dem Preis, über „In den Warenkorb“",
  "widget.placementBeforeAtc": "Direkt über „In den Warenkorb“",
  "billing.switchFree": "Zu Kostenlos wechseln",
  "billing.changeInShopify": "In Shopify zu {plan} wechseln",
  "billing.upgradeTo": "Upgrade auf {plan}",
  "billing.downgradeTo": "Downgrade auf {plan}",
  "billing.perMonth": "/ Monat",
  "billing.cancelPaid": "Kostenpflichtiges Abo kündigen",
  "billing.approvePending":
    "Genehmigen Sie den Plan {plan} ({price}/Monat) in Shopify, um die Abrechnung zu aktivieren. Ihr aktueller Plan bleibt {current}, bis die Genehmigung abgeschlossen ist.",
  "billing.approveInShopify": "{plan} in Shopify genehmigen",
  "billing.testMode":
    "Der Testabrechnungsmodus ist für diesen Shop aktiv — Gebühren erscheinen als Testabos, bis Sie die App in einem Live-Shop installieren.",
  "billing.removeTheme": "Theme-Block entfernen:",

  "storefront.heading": "Mehr kaufen, mehr sparen",
  "storefront.buy": "Kaufe {qty}",
  "storefront.buyGetFree": "Kaufe {buy}, erhalte {get} gratis",
  "storefront.buySave": "Kaufe {qty}, spare {saving}",
  "storefront.free": "Gratis",
  "storefront.savePercent": "Spare {value}%",
  "storefront.saveAmount": "Spare {value}",
  "storefront.each": "pro Stück",
  "storefront.unitEach": "{price} pro Stück",

  "picker.search": "Produkte suchen",
  "picker.searchCollections": "Kollektionen suchen",
  "picker.empty":
    "Keine Produkte ausgewählt. Klicken Sie auf Durchsuchen, um Produkte für dieses Angebot zu wählen.",
  "picker.emptyCollections":
    "Keine Kollektionen ausgewählt. Klicken Sie auf Durchsuchen, um Kollektionen für dieses Angebot zu wählen.",
  "picker.included": "Im Angebot enthalten",
  "picker.remove": "{title} entfernen",

  "table.recent": "Aktuelle Angebote",
  "table.empty": "Noch keine Angebote. ",
  "table.createFirst": "Erstes Angebot erstellen",
  "table.offerName": "Angebotsname",
  "table.status": "Status",
  "table.products": "Produkte",
  "table.discountType": "Rabatttyp",
  "table.created": "Erstellt",
  "table.redemptions": "Einlösungen",
  "table.edit": "Bearbeiten",
  "table.viewAll": "Alle Angebote ansehen",

  "top.title": "Leistungsstärkste Angebote",
  "top.empty": "Erstellen Sie ein Angebot, um hier die Leistung zu sehen.",
  "top.uses": "{count} Nutzungen",

  "chart.title": "Rabatteinlösungen im Zeitverlauf",
  "chart.empty":
    "Einlösungszahlen erscheinen hier, sobald Käufer Ihre Mengenstaffeln nutzen.",
  "chart.aria": "Rabatteinlösungen der letzten 30 Tage",

  "promotions.title": "Aktionen",
  "promotions.introPaid":
    "Steigern Sie den Bestellwert über Mengenstaffeln hinaus. Jeder Typ wird automatisch mit der Kasse synchronisiert — Käufer sehen den Deal auf der Produktseite, nachdem Sie die Theme-Einbettung gespeichert haben.",
  "promotions.introFree":
    "BOGO, Gratisgeschenke, Mix & Match und häufig zusammen gekauft sind enthalten. Käufer wählen jedes Mix-&-Match-Stück auf der Produktseite. Bundle-Builder werden mit Pro freigeschaltet.",
  "promotions.count": "{count} Aktion",
  "promotions.count_other": "{count} Aktionen",
  "promotions.live": "{count} live",
  "promotions.bogo": "BOGO",
  "promotions.bogoShort": "BOGO",
  "promotions.bogoDesc":
    "Kaufe X, erhalte Y gratis oder rabattiert — klassischer Mengen-Upsell.",
  "promotions.bogoExample": "Kaufe 1, erhalte 1 gratis",
  "promotions.gifts": "Gratisgeschenke",
  "promotions.giftsShort": "Geschenke",
  "promotions.giftsDesc":
    "Belohnen Sie Warenkörbe, die eine Ausgaben- oder Mengenschwelle erreichen, mit einem Gratisprodukt.",
  "promotions.giftsExample": "Gratisgeschenk ab $50",
  "promotions.mix": "Mix & Match",
  "promotions.mixShort": "Mix",
  "promotions.mixDesc":
    "Nachdem Käufer Kaufe 2 oder mehr wählen, picken sie jedes Stück aus den ausgewählten Produkten oder Kollektionen. Der Rabatt gilt an der Kasse.",
  "promotions.mixExample": "Beliebige 3, 15 % Rabatt",
  "promotions.builder": "Bundle-Builder",
  "promotions.builderShort": "Builder",
  "promotions.builderDesc":
    "Geführte mehrstufige Kits (Basis wählen, Add-ons, Extras) mit einem Bundle-Preis.",
  "promotions.builderExample": "Kit wählen, 10 % sparen",
  "promotions.fbt": "Häufig zusammen gekauft",
  "promotions.fbtShort": "FBT",
  "promotions.fbtDesc":
    "Upsells auf der Produktseite, die ergänzende Artikel beim gemeinsamen Kauf rabattieren.",
  "promotions.fbtExample": "Add-on 10 % Rabatt",
  "promotions.locked":
    "Dieser Aktionstyp ist im Plan {plan} enthalten. Ihr aktueller Plan ist {current}.",
  "promotions.deleteConfirm":
    '"{title}" löschen? Das kann nicht rückgängig gemacht werden.',
  "promotions.synced": " · an der Kasse synchronisiert",
  "promotions.pending": " · Kassensynchronisierung ausstehend",
  "promotions.newTitle": "Neue {label}",
  "promotions.details": "Angebotsdetails",
  "promotions.name": "Name",
  "promotions.getProducts": "Gratis-/Rabattprodukte",
  "promotions.giftProducts": "Geschenkprodukte",
  "promotions.recommended": "Empfohlene Produkte",
  "promotions.rules": "Regeln",
  "promotions.buyQty": "Kaufmenge",
  "promotions.getQty": "Erhaltene Menge",
  "promotions.getDiscount": "Erhaltener Rabatt",
  "promotions.free": "Gratis",
  "promotions.pctOff": "Prozentualer Rabatt",
  "promotions.fixedOff": "Fester Rabattbetrag",
  "promotions.discountValue": "Rabattwert",
  "promotions.sameProduct": "Dasselbe Produkt",
  "promotions.sameYes": "Ja (dasselbe Produkt)",
  "promotions.sameNo": "Nein (andere Produkte erhalten)",
  "promotions.minSubtotal": "Mindestzwischensumme (USD)",
  "promotions.minQty": "Mindestmenge",
  "promotions.giftQty": "Geschenkmenge",
  "promotions.autoAdd": "Geschenk automatisch hinzufügen",
  "promotions.autoNo": "Nein — der Kunde wählt",
  "promotions.autoYes": "Ja — automatisch hinzufügen",
  "promotions.minItems": "Mindestartikel",
  "promotions.discountType": "Rabatttyp",
  "promotions.percentage": "Prozentsatz",
  "promotions.fixedAmount": "Fester Betrag",
  "promotions.steps": "Schritte",
  "promotions.bundleDiscountType": "Bundle-Rabatttyp",
  "promotions.headline": "Überschrift",
  "promotions.requireAll": "Alle empfohlenen verlangen",
  "promotions.summaryBuyGet": "Kaufe {buy}, erhalte {get} {deal}",
  "promotions.summaryGiftOver": "Gratisgeschenk ab ${amount}",
  "promotions.summaryGiftAt": "Gratisgeschenk ab {count} Artikeln",
  "promotions.summaryGift": "Gratisgeschenk-Angebot",
  "promotions.summaryMix": "Beliebige {count}+ · {off}",
  "promotions.summaryBuilder": "{count} Schritte · {off}",
  "promotions.summaryFbt": "{count} Upsell(s) · {off}",
  "promotions.back": "← Zurück",
  "promotions.createTitle": "{label} erstellen",
  "promotions.editTitle": "{label} bearbeiten",
  "promotions.dealFree": "gratis",
  "promotions.dealPct": "{value} % Rabatt",
  "promotions.dealAmt": "${value} Rabatt",
  "promotions.backTo": "← Zurück zu {label}",
  "promotions.allPromotions": "← Alle Aktionen",
  "promotions.syncHelp":
    "Aktive {label}-Angebote werden über die BundleStack Discount Function mit Shopify synchronisiert. {description}",
  "promotions.anchorProducts": "Ankerprodukte",
  "promotions.productsHelp": "Produkte, die in dieser Aktion enthalten sind.",
  "promotions.mixTargeting": "Mix-&-Match-Artikel",
  "promotions.mixTargetingHelp":
    "Käufer wählen jedes Stück aus bestimmten Produkten, einer beliebigen Kollektion oder den von Ihnen gewählten Kollektionen.",
  "promotions.anyCollection": "Beliebige Kollektion",
  "promotions.anyCollectionHelp":
    "Käufer wählen eine Kollektion, zu der dieses Produkt gehört, und dann Produkte aus dieser Kollektion.",
  "promotions.productsHelpGift":
    "Optionale qualifizierende Produkte. Leer lassen, um shopweit zu gelten, wenn die Schwellen erreicht sind.",
  "promotions.productsHelpFbt":
    "Produkte, auf denen der Upsell „Häufig zusammen gekauft“ erscheinen soll.",
  "promotions.getProductsHelp":
    "Produkte, die der Käufer rabattiert erhält, wenn die Kaufbedingung erfüllt ist.",
  "promotions.giftProductsHelp":
    "Produkte, die vergeben werden, wenn der Warenkorb die Schwelle erreicht.",
  "promotions.recommendedHelp":
    "Ergänzende Artikel, die rabattiert werden, wenn sie mit einem Ankerprodukt gekauft werden.",
  "promotions.browseGet": "Gratis-/Rabattprodukte durchsuchen",
  "promotions.browseGift": "Geschenkprodukte durchsuchen",
  "promotions.browseRecommended": "Empfohlene Produkte durchsuchen",
  "promotions.dangerBody": "Dieses {label}-Angebot dauerhaft löschen.",
  "promotions.deleteOffer": "Angebot löschen",
  "promotions.emptyTitle": "Noch keine {label}",
  "promotions.deleteAllTitle": "Alle {label}-Angebote löschen?",
  "promotions.deleteAllA11y": "Löschen aller {label}-Angebote bestätigen",
  "promotions.deleteAllBody":
    "Dadurch werden {count} Angebot(e) dauerhaft gelöscht.",
  "promotions.defaultSteps":
    'Standardschritte: „Wählen Sie Ihre Basis“ und „Extras hinzufügen“. Produktauswahl pro Schritt folgt in einem späteren Update.',
  "promotions.newName": "Neue {label}",

  "coupons.title": "Gutscheine",
  "coupons.locked":
    "Gutscheine sind im Plan {plan} enthalten. Ihr aktueller Plan ist {current}.",
  "coupons.create": "Gutschein erstellen",
  "coupons.intro":
    "Kassencodes für einen prozentualen oder festen Rabatt. Käufer geben den Code an der Kasse ein — das sind Shopify-Rabattcodes, keine Geschenkkartensalden.",
  "coupons.emptyTitle": "Ersten Code erstellen",
  "coupons.emptyBody":
    "Nutzen Sie etwas, das Käufer sich merken, etwa SAVE10 für 10 % Rabatt, oder einen festen Betrag als geschenkartiges Guthaben an der Kasse.",
  "coupons.noCodes": "Noch keine Codes",
  "coupons.deleteAllTitle": "Alle Gutscheine löschen?",
  "coupons.deleteAllA11y": "Löschen aller Gutscheine bestätigen",
  "coupons.deleteAllBody":
    "Dadurch werden {count} Gutschein(e) dauerhaft gelöscht und synchronisierte Shopify-Rabattcodes entfernt.",
  "coupons.deleteConfirm":
    '"{title}" ({code}) löschen? Der synchronisierte Shopify-Rabattcode wird entfernt.',
  "coupons.synced": "Mit Shopify synchronisiert",
  "coupons.notSynced": "Noch nicht synchronisiert",
  "coupons.details": "Gutscheindetails",
  "coupons.name": "Name",
  "coupons.code": "Code",
  "coupons.discount": "Rabatt",
  "coupons.type": "Typ",
  "coupons.pctOff": "Prozentualer Rabatt",
  "coupons.fixedOff": "Fester Rabattbetrag",
  "coupons.limits": "Limits und Zeitplan",
  "coupons.usageLimit": "Gesamtes Nutzungslimit",
  "coupons.oncePer": "Einmal pro Kunde",
  "coupons.starts": "Beginnt am",
  "coupons.ends": "Endet am",
  "coupons.summary": "Zusammenfassung",
  "coupons.usage": "Nutzung",
  "coupons.status": "Status",
  "coupons.danger": "Gefahrenzone",
  "coupons.back": "← Zurück zu Gutscheinen",
  "coupons.createTitle": "Gutschein erstellen",
  "coupons.editTitle": "Gutschein bearbeiten",
  "coupons.discountHelp":
    "Prozent-Gutscheine reduzieren den Warenkorb um einen Prozentsatz. Gutscheine mit festem Betrag wirken wie ein geschenkartiges Kassenguthaben (synchronisiert als Shopify-Rabattcode — kein Shopify-Geschenkkartensaldo).",
  "coupons.percent": "Prozent",
  "coupons.amountUsd": "Betrag (USD)",
  "coupons.unlimited": "Unbegrenzt",
  "coupons.usageTotal": "{count} insgesamt",
  "coupons.oncePerSuffix": " · einmal pro Kunde",
  "coupons.dangerBody":
    "Diesen Gutschein dauerhaft löschen und seinen Shopify-Rabattcode entfernen.",
  "coupons.namePlaceholder": "Sommeraktion",
  "coupons.defaultTitle": "Willkommensrabatt",
  "coupons.lockedBanner":
    "Gutscheine sind im Plan {plan} enthalten. Ihr aktueller Plan ist {current}.",

  "billing.title": "Abrechnung & Deinstallation",
  "billing.hosted":
    "Planwechsel nutzen die gehostete Planseite von Shopify. Öffnen Sie unten Support, um die Gebühr von $2/Monat im Shopify-Admin zu genehmigen.",
  "billing.intro":
    "Die App ist kostenlos. Kundensupport kostet $2/Monat, abgerechnet über Shopify in einem 30-Tage-Zyklus. Jederzeit kündbar.",
  "billing.current": "Aktueller Plan",
  "billing.plan": "Plan",
  "billing.monthly": "Monatspreis",
  "billing.redemptions": "Rabatteinlösungen",
  "billing.subscription": "Shopify-Abo",
  "billing.active": "Aktiv: {name}",
  "billing.plans": "Preispläne",
  "billing.plansIntro":
    "Kostenlos umfasst Mengenstaffeln, BOGO, Gratisgeschenke, Mix & Match, Upsells auf der Produktseite und Gutscheine. Der Pro-Plan schaltet Builder und E-Mail-Hilfe frei — genehmigen Sie die Gebühr von $2/Monat in Shopify. Sie können jederzeit zu Kostenlos zurückkehren, ohne neu zu installieren.",
  "billing.how": "So funktioniert die Abrechnung",
  "billing.howFree":
    "Kostenlos umfasst unbegrenzte Mengenstaffel-, BOGO- und Gratisgeschenk-Angebote, Mix & Match, Upsells auf der Produktseite, Gutscheine, das Theme-Widget und Foto-Tags sowie automatische Shopify-Rabatte",
  "billing.howPro":
    "Pro kostet $2/Monat und ergänzt Bundle-Builder und E-Mail-Kundensupport — genehmigen Sie die Gebühr in Shopify (wird nicht automatisch abgebucht)",
  "billing.howReturn": "Kehren Sie jederzeit von dieser Seite zu Kostenlos zurück",
  "billing.howRedemptions":
    "Rabatteinlösungen werden aus Ihren synchronisierten automatischen Shopify-Rabatten gezählt",
  "billing.howUninstall": "Beim Deinstallieren enden neue Gebühren sofort",
  "billing.uninstall": "Garantie für saubere Deinstallation",
  "billing.uninstallBody":
    "Wenn Sie BundleStack deinstallieren, entfernen wir automatisch alle von der App erstellten Rabattregeln. Die Angebotskonfiguration bleibt kurz für eine mögliche Neuinstallation erhalten und wird gelöscht, wenn Shopify die Anfrage zur Löschung der Shopdaten sendet (innerhalb von 48 Stunden).",
  "billing.deleted": "✓ Alle automatischen BundleStack-Rabatte werden gelöscht",
  "billing.erased":
    "✓ Angebotsdaten werden über den shop/redact-Webhook von Shopify gelöscht",
  "billing.openTheme": "Theme-Editor öffnen",
  "billing.choose": "{plan} wählen",
  "billing.downgrade": "Zurück zu Kostenlos",
  "billing.currentBadge": "Aktueller Plan",
  "billing.freeCap":
    "Mengenstaffeln, BOGO, Gratisgeschenke, Mix & Match, Upsells auf der Produktseite und Gutscheine",
  "billing.proCap":
    "Bundle-Builder und E-Mail-Support",
  "billing.freeF0": "Unbegrenzte Mengenstaffel-, BOGO- und Gratisgeschenk-Angebote",
  "billing.freeF1": "Mix & Match mit Stückauswahl auf der Produktseite",
  "billing.freeF2": "Rabattcodes an der Kasse (Gutscheine)",
  "billing.freeF3": "Theme-Widget auf der Produktseite und Foto-Tags",
  "billing.freeF4": "Automatische Synchronisierung von Shopify-Rabatten",
  "billing.freeF5": "Shop-Statusüberwachung",
  "billing.proF0": "Alles aus Kostenlos",
  "billing.proF1":
    "Bundle-Builder",
  "billing.proF2": "E-Mail-Kundensupport",
  "billing.proF3": "E-Mail-Kundensupport",

  "support.title": "Support",
  "support.thanks":
    "Danke — Ihre Nachricht ist eingegangen. Falls eine Antwort nötig ist, nutzen wir die E-Mail Ihres Shopify-Mitarbeiterkontos.",
  "support.account": "Ihr Shopify-Konto",
  "support.store": "Shop: {shop}",
  "support.signedIn": "Angemeldet als: {name}",
  "support.replies":
    "Antworten gehen an die E-Mail Ihres Shopify-Mitarbeiterkontos — dieselbe, mit der Sie sich im Shopify-Admin anmelden.",
  "support.send": "Nachricht senden",
  "support.subject": "Betreff",
  "support.subjectPh": "Kurze Zusammenfassung Ihres Problems",
  "support.message": "Nachricht",
  "support.messagePh":
    "Geben Sie Schritte zur Reproduktion, den Angebotsnamen und das erwartete Verhalten an.",
  "support.privacyNote":
    "Geben Sie keine Kundennamen, E-Mails oder Bestelldetails an. Für Rückfragen nutzen wir Ihre Shopify-Anmelde-E-Mail — eine separate Support-Adresse ist nicht nötig.",
  "support.sendBtn": "Nachricht senden",
  "support.locked":
    "E-Mail-Kundensupport ist im Pro-Plan für $2/Monat enthalten, zusammen mit Bundle-Buildern. Mengenstaffeln, BOGO, Gratisgeschenke, Mix & Match, Upsells auf der Produktseite und Gutscheine bleiben bei Kostenlos.",
  "support.faq": "Häufige Fragen",
  "support.faqDiscount": "Rabatt fehlt an der Kasse?",
  "support.faqDiscountBody":
    " Prüfen Sie, ob das Angebot Aktiv ist, das Produkt enthalten ist und die Warenkorbmenge das Staffelminimum erreicht.",
  "support.faqWidget": "Widget fehlt?",
  "support.faqWidgetBody":
    " Theme-Editor → Produktvorlage → BundleStack-Block hinzufügen. Prüfen Sie den Shop-Status in der Übersicht.",
  "support.faqUninstall": "Deinstallieren?",
  "support.faqUninstallBody":
    " Rabatte und Angebotsdaten werden beim Deinstallieren der App automatisch entfernt.",
  "support.required": "Betreff und Nachricht sind erforderlich.",
  "support.proOnly":
    "Kundensupport ist im Pro-Plan enthalten ($2/Monat).",

  "connect.title": "KI-Assistenten verbinden",
  "connect.planNote":
    "MCP ist bei Kostenlos für Mengenstaffeln, BOGO, Gratisgeschenke, Mix & Match, FBT und Gutscheine enthalten. Bundle-Builder bleiben bei Pro.",
  "connect.urlHeading": "MCP-Server-URL",
  "connect.urlBody":
    "Fügen Sie diese Remote-MCP-URL in Claude, ChatGPT oder Cursor hinzu. Die Verbindung ist shopbezogen und nutzt die Shopify-Anmeldung oder ein Token von dieser Seite.",
  "connect.shop": "Verbundener Shop: {shop}",
  "connect.tokenHeading": "Verbindungstoken",
  "connect.tokenBody":
    "Erstellen Sie ein Token für Apps, die einen Bearer-Header nutzen. Kopieren Sie es jetzt — BundleStack speichert nur einen Hash.",
  "connect.tokenOnce": "Kopieren Sie dieses Token jetzt. Es wird nicht erneut angezeigt.",
  "connect.tokenName": "Token-Name",
  "connect.tokenNamePlaceholder": "Claude auf meinem Laptop",
  "connect.createToken": "Token erstellen",
  "connect.oauthHeading": "Mit Shopify-Anmeldung verbinden",
  "connect.oauthBody":
    "Apps, die Remote-MCP-OAuth unterstützen, können die URL oben öffnen und sich dann mit Shopify anmelden. Ein Token muss nicht eingefügt werden.",
  "connect.stepClaude":
    "Claude: Einstellungen → Connectors → Benutzerdefinierten Connector hinzufügen → MCP-URL einfügen und Shopify-Anmeldung abschließen.",
  "connect.stepChatgpt":
    "ChatGPT: Einstellungen → Connectors → einen Remote-MCP-Server mit der URL oben hinzufügen.",
  "connect.stepCursor":
    "Cursor: einen MCP-Server mit der URL und dem Authorization-Bearer-Token von dieser Seite hinzufügen.",
  "connect.toolsHeading": "Was Assistenten tun können",
  "connect.toolsBody":
    "Assistenten können die BundleStack-Angebote dieses Shops auflisten und bearbeiten. Schreibvorgänge, die Live-Rabatte ändern, fragen zuerst nach Bestätigung.",
  "connect.toolsRead":
    "Lesen: Angebote, Aktionen und Gutscheine auflisten und abrufen; Plan; Shop-Status; Synchronisierungsstatus.",
  "connect.toolsWrite":
    "Schreiben: Mengenangebote, BOGO, Mix & Match, Gratisgeschenke, FBT und Gutscheine erstellen oder aktualisieren; pausieren oder aktivieren.",
  "connect.toolsPro": "Bundle-Builder-Tools erfordern den Pro-Plan.",
  "connect.connectedHeading": "Aktive Verbindungen",
  "connect.connectedEmpty": "Noch keine KI-Assistenten verbunden.",
  "connect.revoke": "Widerrufen",
};

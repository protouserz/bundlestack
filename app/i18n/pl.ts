import type { Messages } from "./en";

export const pl: Messages = {
  "nav.dashboard": "Panel",
  "nav.offers": "Oferty",
  "nav.promotions": "Promocje",
  "nav.coupons": "Kupony",
  "nav.connect": "Połącz",
  "nav.billing": "Płatności",
  "nav.support": "Pomoc",

  "footer.helpTrust": "Pomoc i zaufanie",
  "footer.support": "Pomoc",
  "footer.privacy": "Polityka prywatności",

  "common.loading": "Ładowanie",
  "common.save": "Zapisz",
  "common.saving": "Zapisywanie…",
  "common.cancel": "Anuluj",
  "common.delete": "Usuń",
  "common.create": "Utwórz",
  "common.edit": "Edytuj",
  "common.dismiss": "Zamknij",
  "common.pro": "Pro",
  "common.free": "Bezpłatny",
  "common.tryToFix": "Spróbuj naprawić",
  "common.fixing": "Naprawianie…",
  "common.manage": "Zarządzaj",
  "common.view": "Zobacz",
  "common.upgradeToPro": "Przejdź na Pro",
  "common.deleteAll": "Usuń wszystkie",
  "common.currentPlan": "Obecny plan",
  "common.yes": "Tak",
  "common.no": "Nie",
  "common.actions": "Działania",

  "status.active": "Aktywna",
  "status.draft": "Szkic",
  "status.paused": "Wstrzymana",
  "status.activeHelpOffer":
    "Oferta będzie aktywna i dostępna dla klientów.",
  "status.draftHelpOffer":
    "Oferta jest zapisana, ale rabaty nie zostały jeszcze zsynchronizowane.",
  "status.pausedHelpOffer":
    "Oferta jest wstrzymana, a rabaty zostaną usunięte.",
  "status.activeHelpPromo":
    "Oferta jest widoczna dla klientów i synchronizuje się z funkcją rabatów Shopify.",
  "status.draftHelpPromo":
    "Zapisana w BundleStack, ale jeszcze nieoferowana klientom.",
  "status.pausedHelpPromo":
    "Ukryta przed klientami, dopóki ponownie jej nie aktywujesz.",
  "status.activeHelpCoupon":
    "Kod jest aktywny w Shopify i klienci mogą go użyć przy kasie.",
  "status.draftHelpCoupon":
    "Zapisany w BundleStack, ale jeszcze niezsynchronizowany z Shopify.",
  "status.pausedHelpCoupon":
    "Usuwa kod rabatowy Shopify, dopóki ponownie go nie aktywujesz.",

  "dashboard.title": "Panel",
  "dashboard.offerLive": "Twoja oferta jest aktywna",
  "dashboard.customizeOffer": "Dostosuj ofertę",
  "dashboard.createOffer": "Utwórz ofertę",
  "dashboard.showOnProductPages": "Pokaż na stronach produktów",
  "dashboard.reportingPeriod": "Okres raportu: {range}",
  "dashboard.promotionsAndCoupons": "Promocje i kupony",
  "dashboard.promotionsPaid":
    "Kup jeden, drugi gratis, prezenty, mieszaj i łącz, kreatory zestawów, często kupowane razem oraz kody rabatowe przy kasie.",
  "dashboard.promotionsFree":
    "W zestawie są: kup jeden, drugi gratis, prezenty, mieszaj i łącz, często kupowane razem oraz kody rabatowe przy kasie. Klienci wybierają każdy element mieszania na stronie produktu. Kreatory zestawów odblokowują się w planie Pro.",
  "dashboard.refreshStats": "Odśwież statystyki wykorzystań",
  "dashboard.planLine": "Obecny plan: ",
  "dashboard.perMonth": " · ${price}/mies.",
  "dashboard.freeTier": " · Plan bezpłatny",
  "dashboard.viewBilling": "Zobacz szczegóły płatności",
  "dashboard.systemChecks": "Kontrole systemu",

  "metrics.activeOffers": "Aktywne oferty",
  "metrics.totalConfigured": "Łącznie skonfigurowano: {count}",
  "metrics.discountRedemptions": "Wykorzystania rabatów",
  "metrics.redemptionsSynced": "Zsynchronizowane z automatycznymi rabatami Shopify",
  "metrics.redemptionsEmpty": "Aktualizuje się, gdy klienci korzystają z progów zestawu",
  "metrics.storeHealth": "Stan sklepu",
  "metrics.healthGood": "Dobry",
  "metrics.healthAttention": "Wymaga uwagi",
  "metrics.healthCritical": "Wymagane działanie",
  "metrics.allOperational": "Wszystkie systemy działają",
  "metrics.reviewChecks": "Sprawdź kontrole systemu poniżej",

  "setup.heading": "Dostosuj do siebie",
  "setup.subtitle":
    "Domyślna oferta już działa przy kasie. Najpierw zmień produkty i procenty, a potem opcjonalnie pokaż widget na stronach produktów.",
  "setup.changeProductsTitle": "Zmień produkty i rabaty",
  "setup.changeProductsBody":
    "Kasa już stosuje Kup 2 i oszczędź 10% oraz Kup 3 i oszczędź 15% na każdym produkcie. Wybierz konkretne produkty, zmień procenty albo przełącz na kup jeden, drugi gratis.",
  "setup.showWidgetTitle": "Pokaż to na stronach produktów",
  "setup.showWidgetBody":
    "Kasa już działa. Jedno Zapisanie w edytorze motywu umieszcza widget nad przyciskiem Dodaj do koszyka. Nagłówek i kolory są w ustawieniach bloku.",
  "setup.confirmTitle": "Potwierdź na żywym produkcie",
  "setup.confirmBodyNamed":
    "Po zapisaniu motywu otwórz {title}. Ten sam widget powinien pojawić się nad przyciskiem Dodaj do koszyka.",
  "setup.confirmBody":
    "Po zapisaniu motywu otwórz dowolny produkt. Ten sam widget powinien pojawić się nad przyciskiem Dodaj do koszyka.",
  "setup.previewLive": "Podgląd na żywym produkcie",
  "setup.createTitle": "Utwórz ofertę",
  "setup.createBody":
    "Ustaw progi Kup 2 / Kup 3 albo ofertę kup jeden, drugi gratis, a potem ustaw status oferty na Aktywna.",
  "setup.showOffersTitle": "Pokaż oferty na stronach produktów",
  "setup.showOffersBody":
    "Kasa działa, gdy oferta jest aktywna. Jedno Zapisanie w edytorze motywu umieszcza widget na stronach produktów.",

  "theme.liveOnProductPages": "Widoczne na stronach produktów",
  "theme.liveAtCheckout": "Progi ilościowe działają przy kasie",
  "theme.embedOn":
    "{name} jest aktywny w opublikowanym motywie. Rabaty przy kasie i widget na stronie produktu są włączone. Produkty, procenty i kolory widgetu możesz zmieniać w każdej chwili.",
  "theme.embedOff":
    "Kup 2 i oszczędź 10% oraz Kup 3 i oszczędź 15% już obowiązują przy kasie na każdym produkcie. Klienci nie wpisują kodu. Produkty i procenty możesz zmieniać w każdej chwili.",
  "theme.optionalWidget":
    "Opcjonalnie: pokaż tę samą ofertę na stronach produktów. Włącz {name} w edytorze motywu, ustaw nagłówek i kolory, a potem kliknij Zapisz.",
  "theme.previewNamedOn": "Podgląd {title} na stronie produktu.",
  "theme.previewLiveWidget": "Podgląd aktywnego widgetu na stronie produktu.",
  "theme.previewNamedCheckout":
    "Podgląd {title} — to już jest rabat, który zastosuje kasa.",
  "theme.previewInsideApp":
    "Podgląd w aplikacji. Kasa już korzysta z tych progów.",
  "theme.previewAria": "Przykładowe oferty ilościowe",
  "theme.openLiveProduct": "Otwórz żywy produkt",
  "theme.blockFallback": "Oferty BundleStack",

  "health.activeOffers": "Aktywne oferty",
  "health.activeOffersOk": "Skonfigurowano aktywne oferty: {count}.",
  "health.activeOffersNone":
    "Brak aktywnych ofert. Utwórz jedną i ustaw status na Aktywna.",
  "health.createOffer": "Utwórz ofertę",
  "health.shopifyDiscounts": "Rabaty Shopify",
  "health.discountsOk": "Wszystkie aktywne oferty mają powiązane reguły rabatowe.",
  "health.discountsMissing":
    "Aktywne oferty bez zsynchronizowanych rabatów: {count}.",
  "health.syncDiscounts": "Synchronizuj rabaty",
  "health.verification": "Weryfikacja rabatów",
  "health.verificationOk": "Wszystkie reguły rabatowe zweryfikowano w Shopify.",
  "health.verificationMissing": "Brakujące rabaty w Shopify: {count}.",
  "health.recreate": "Utwórz rabaty ponownie",
  "health.storefrontApi": "API witryny sklepu",
  "health.storefrontOk": "Proxy aplikacji skonfigurowane pod /apps/bundlestack/offers",
  "health.ok": "ok",
  "health.warning": "ostrzeżenie",
  "health.error": "błąd",

  "offers.title": "Oferty",
  "offers.create": "Utwórz ofertę",
  "offers.intro":
    "Oferty progów ilościowych i kup jeden, drugi gratis zachęcają klientów do większych zakupów — synchronizują się automatycznie jako rabaty Shopify przy kasie.",
  "offers.emptyHeading": "Nie ma jeszcze ofert",
  "offers.emptyBody":
    'Utwórz ofertę progu ilościowego — np. „Kup 2, zaoszczędź 10%” — albo ofertę kup jeden, drugi gratis, a potem przypisz ją do produktów lub kolekcji.',
  "offers.count": "{count} oferta",
  "offers.count_other": "{count} ofert",
  "offers.deleteAllTitle": "Usunąć wszystkie oferty?",
  "offers.deleteAllA11y": "Potwierdź usunięcie wszystkich ofert",
  "offers.deleteAllBody":
    "To trwale usunie {count} ofert(y) i wszystkie zsynchronizowane rabaty Shopify. Tej operacji nie można cofnąć.",
  "offers.edit": "Edytuj ofertę",
  "offers.editTitle": "Edytuj ofertę",
  "offers.createTitle": "Utwórz ofertę",
  "offers.back": "← Wróć do ofert",
  "offers.details": "Szczegóły oferty",
  "offers.name": "Nazwa oferty",
  "offers.namePlaceholder": "Oferta rabatu ilościowego",
  "offers.type": "Typ oferty",
  "offers.typeQuantity": "Rabat ilościowy",
  "offers.typeBogo": "Kup jeden, drugi gratis",
  "offers.products": "Produkty",
  "offers.productsHelp":
    "Zastosuj tę ofertę do całego katalogu, konkretnych produktów albo kolekcji. Oferty kolekcji obejmują produkty dodane później.",
  "offers.allProducts": "Wszystkie produkty",
  "offers.allProductsBogo":
    "Klienci otrzymują darmowy produkt przy każdym produkcie, gdy kupią wymaganą ilość.",
  "offers.allProductsQty":
    "Klienci widzą progi Kup 2 / Kup 3 na każdej stronie produktu.",
  "offers.specificProducts": "Konkretne produkty",
  "offers.collections": "Kolekcje",
  "offers.collectionsHelp":
    "Klienci widzą tę ofertę na każdym produkcie w wybranych kolekcjach. Mogą łączyć różne produkty z tych kolekcji, aby osiągnąć Kup 2 lub więcej. Nowe produkty dodane później są uwzględniane automatycznie.",
  "offers.browse": "Przeglądaj produkty",
  "offers.browseCollections": "Przeglądaj kolekcje",
  "offers.bogoSection": "Kup jeden, drugi gratis",
  "offers.tiersSection": "Progi ilościowe",
  "offers.bogoHelp":
    "Najtańsze pasujące sztuki są darmowe, gdy klient kupi wymaganą ilość tego samego produktu.",
  "offers.tiersHelp": "Ustaw progi ilościowe i rabat do zastosowania.",
  "offers.buy": "Kup",
  "offers.getFree": "Otrzymaj gratis",
  "offers.minQty": "Minimalna ilość",
  "offers.discount": "Rabat",
  "offers.removeTier": "Usuń próg {n}",
  "offers.remove": "Usuń",
  "offers.addTier": "Dodaj próg",
  "offers.summary": "Podsumowanie",
  "offers.deal": "Oferta",
  "offers.redemptions": "Wykorzystania",
  "offers.discountsSynced": "Rabaty zsynchronizowane",
  "offers.status": "Status",
  "offers.danger": "Strefa zagrożenia",
  "offers.dangerBody":
    "Trwale usuń tę ofertę i jej rabaty Shopify.",
  "offers.productCount": "{count} produkt",
  "offers.productCount_other": "{count} produktów",
  "offers.collectionCount": "{count} kolekcja",
  "offers.collectionCount_other": "{count} kolekcji",
  "offers.tierCount": "{count} próg",
  "offers.tierCount_other": "{count} progów",
  "offers.tiersRedemptions":
    "{tiers} próg(ów) · {uses} wykorzystań",
  "offers.syncedToShopify": " · zsynchronizowano z Shopify",
  "offers.buyPlusOff": "Kup {qty}+ → {off}",
  "offers.buyQty": "Kup {qty}+",
  "offers.pctOff": "{value}% taniej",
  "offers.amtOff": "${value} taniej",
  "offers.redemptionsCount": "{count} wykorzystań",
  "offers.synced": "Zsynchronizowano z Shopify",
  "offers.notSynced": "Jeszcze nie zsynchronizowano",
  "offers.deleteConfirm":
    'Usunąć „{title}”? Zsynchronizowane rabaty Shopify zostaną usunięte.',
  "offers.mixed": "Mieszane",
  "offers.percentage": "Procent",
  "offers.fixedAmount": "Kwota stała",
  "offers.bogo": "Kup jeden, drugi gratis",
  "offers.quantityBreak": "Próg ilościowy",
  "offers.upToPct": "Do {value}% taniej",
  "offers.upToAmt": "Do ${value} taniej",

  "widget.look": "Wygląd widgetu",
  "widget.lookHelp":
    "Nagłówek i kolory widgetu na stronie produktu. Dopasuj do motywu używa przycisków i tekstu sklepu. Rabaty przy kasie pozostają bez zmian.",
  "widget.presets": "Gotowe style",
  "widget.heading": "Nagłówek",
  "widget.matchTheme": "Dopasuj do motywu",
  "widget.emerald": "Szmaragd",
  "widget.navy": "Granat",
  "widget.liveTheme":
    "Żywe strony produktów używają kolorów przycisku Dodaj do koszyka i tekstu z motywu. Podgląd poniżej jest przykładem.",
  "widget.themeNote": "Kolory wynikają z aktywnego motywu.",
  "widget.preview": "Podgląd",
  "widget.accent": "Akcent",
  "widget.background": "Tło",
  "widget.text": "Tekst",
  "widget.selectedRow": "Zaznaczony wiersz",
  "widget.colorAria": "Kolor: {label}",
  "widget.layout": "Układ progów",
  "widget.layoutHelp":
    "Pokaż progi ilościowe jako listę pionową, poziomy rząd z zawijaniem albo siatkę równej szerokości.",
  "widget.layoutStack": "Lista pionowa",
  "widget.layoutRow": "Rząd poziomy",
  "widget.layoutWrap": "Zawijanie poziome",
  "widget.previewQty": "Ilość",
  "widget.previewAtc": "Dodaj do koszyka",
  "widget.placement": "Położenie",
  "widget.placementHelp":
    "Gdzie widget pojawia się na stronie produktu. Pod ceną zostaje nad wyborem ilości i przyciskiem Dodaj do koszyka.",
  "widget.placementTheme": "Pozycja z edytora motywu",
  "widget.placementAfterPrice": "Pod ceną, nad Dodaj do koszyka",
  "widget.placementBeforeAtc": "Tuż nad Dodaj do koszyka",
  "billing.switchFree": "Przejdź na plan bezpłatny",
  "billing.changeInShopify": "Zmień na {plan} w Shopify",
  "billing.upgradeTo": "Ulepsz do {plan}",
  "billing.downgradeTo": "Obniż do {plan}",
  "billing.perMonth": "/ miesiąc",
  "billing.cancelPaid": "Anuluj płatną subskrypcję",
  "billing.approvePending":
    "Zatwierdź plan {plan} ({price}/mies.) w Shopify, aby aktywować płatności. Obecny plan pozostaje {current}, dopóki zatwierdzenie się nie zakończy.",
  "billing.approveInShopify": "Zatwierdź {plan} w Shopify",
  "billing.testMode":
    "W tym sklepie włączony jest testowy tryb płatności — opłaty pojawiają się jako subskrypcje testowe, dopóki nie zainstalujesz aplikacji w sklepie produkcyjnym.",
  "billing.removeTheme": "Usuń blok motywu:",

  "storefront.heading": "Kup więcej, zaoszczędź więcej",
  "storefront.buy": "Kup {qty}",
  "storefront.buyGetFree": "Kup {buy}, weź {get} gratis",
  "storefront.buySave": "Kup {qty}, zaoszczędź {saving}",
  "storefront.free": "Gratis",
  "storefront.savePercent": "Oszczędź {value}%",
  "storefront.saveAmount": "Oszczędź {value}",
  "storefront.each": "szt.",
  "storefront.unitEach": "{price} szt.",

  "picker.search": "Szukaj produktów",
  "picker.searchCollections": "Szukaj kolekcji",
  "picker.empty":
    "Nie wybrano produktów. Kliknij przeglądaj, aby wybrać produkty do tej oferty.",
  "picker.emptyCollections":
    "Nie wybrano kolekcji. Kliknij przeglądaj, aby wybrać kolekcje do tej oferty.",
  "picker.included": "Uwzględnione w ofercie",
  "picker.remove": "Usuń {title}",

  "table.recent": "Ostatnie oferty",
  "table.empty": "Nie ma jeszcze ofert. ",
  "table.createFirst": "Utwórz pierwszą ofertę",
  "table.offerName": "Nazwa oferty",
  "table.status": "Status",
  "table.products": "Produkty",
  "table.discountType": "Typ rabatu",
  "table.created": "Utworzono",
  "table.redemptions": "Wykorzystania",
  "table.edit": "Edytuj",
  "table.viewAll": "Zobacz wszystkie oferty",

  "top.title": "Najlepiej działające oferty",
  "top.empty": "Utwórz ofertę, aby zobaczyć tutaj wyniki.",
  "top.uses": "{count} użyć",

  "chart.title": "Wykorzystania rabatów w czasie",
  "chart.empty":
    "Liczba wykorzystań pojawi się tutaj, gdy klienci skorzystają z progów zestawu.",
  "chart.aria": "Wykorzystania rabatów z ostatnich 30 dni",

  "promotions.title": "Promocje",
  "promotions.introPaid":
    "Zwiększ wartość zamówienia poza progami ilościowymi. Każdy typ synchronizuje się automatycznie z kasą — klienci widzą ofertę na stronie produktu po zapisaniu osadzenia motywu.",
  "promotions.introFree":
    "W zestawie są: kup jeden, drugi gratis, prezenty, mieszaj i łącz oraz często kupowane razem. Klienci wybierają każdy element mieszania na stronie produktu. Kreatory zestawów odblokowują się w planie Pro.",
  "promotions.count": "{count} promocja",
  "promotions.count_other": "{count} promocji",
  "promotions.live": "{count} aktywnych",
  "promotions.bogo": "Kup jeden, drugi gratis",
  "promotions.bogoShort": "Gratis",
  "promotions.bogoDesc":
    "Kup X, otrzymaj Y gratis lub z rabatem — klasyczna sprzedaż ilościowa.",
  "promotions.bogoExample": "Kup 1, weź 1 gratis",
  "promotions.gifts": "Prezenty",
  "promotions.giftsShort": "Prezenty",
  "promotions.giftsDesc":
    "Nagradzaj koszyki, które osiągną próg kwoty lub ilości, darmowym produktem.",
  "promotions.giftsExample": "Prezent od $50",
  "promotions.mix": "Mieszaj i łącz",
  "promotions.mixShort": "Mieszaj",
  "promotions.mixDesc":
    "Gdy klient wybierze Kup 2 lub więcej, wybiera każdy element spośród wybranych produktów lub kolekcji. Rabat stosuje się przy kasie.",
  "promotions.mixExample": "Dowolne 3, 15% taniej",
  "promotions.builder": "Kreator zestawów",
  "promotions.builderShort": "Kreator",
  "promotions.builderDesc":
    "Wielostopniowe zestawy z przewodnikiem (wybierz bazę, dodatki, ekstra) z ceną zestawu.",
  "promotions.builderExample": "Wybierz zestaw, zaoszczędź 10%",
  "promotions.fbt": "Często kupowane razem",
  "promotions.fbtShort": "Razem",
  "promotions.fbtDesc":
    "Dodatki na stronie produktu, które rabatują uzupełniające produkty kupowane razem.",
  "promotions.fbtExample": "Dodatek 10% taniej",
  "promotions.locked":
    "Ten typ promocji jest dostępny w planie {plan}. Twój obecny plan to {current}.",
  "promotions.deleteConfirm":
    'Usunąć „{title}”? Tej operacji nie można cofnąć.',
  "promotions.synced": " · zsynchronizowano przy kasie",
  "promotions.pending": " · synchronizacja kasy oczekuje",
  "promotions.newTitle": "Nowa {label}",
  "promotions.details": "Szczegóły oferty",
  "promotions.name": "Nazwa",
  "promotions.getProducts": "Produkty do otrzymania",
  "promotions.giftProducts": "Produkty prezentowe",
  "promotions.recommended": "Polecane produkty",
  "promotions.rules": "Reguły",
  "promotions.buyQty": "Ilość do kupienia",
  "promotions.getQty": "Ilość do otrzymania",
  "promotions.getDiscount": "Rabat do otrzymania",
  "promotions.free": "Gratis",
  "promotions.pctOff": "Rabat procentowy",
  "promotions.fixedOff": "Rabat kwotowy",
  "promotions.discountValue": "Wartość rabatu",
  "promotions.sameProduct": "Ten sam produkt",
  "promotions.sameYes": "Tak (ten sam produkt)",
  "promotions.sameNo": "Nie (inne produkty do otrzymania)",
  "promotions.minSubtotal": "Minimalna suma częściowa (USD)",
  "promotions.minQty": "Minimalna ilość",
  "promotions.giftQty": "Ilość prezentu",
  "promotions.autoAdd": "Automatycznie dodaj prezent",
  "promotions.autoNo": "Nie — klient wybiera",
  "promotions.autoYes": "Tak — dodaj automatycznie",
  "promotions.minItems": "Minimalna liczba sztuk",
  "promotions.discountType": "Typ rabatu",
  "promotions.percentage": "Procent",
  "promotions.fixedAmount": "Kwota stała",
  "promotions.steps": "Kroki",
  "promotions.bundleDiscountType": "Typ rabatu zestawu",
  "promotions.headline": "Nagłówek",
  "promotions.requireAll": "Wymagaj wszystkich polecanych",
  "promotions.summaryBuyGet": "Kup {buy}, otrzymaj {get} {deal}",
  "promotions.summaryGiftOver": "Prezent od ${amount}",
  "promotions.summaryGiftAt": "Prezent od {count} szt.",
  "promotions.summaryGift": "Oferta prezentowa",
  "promotions.summaryMix": "Dowolne {count}+ · {off}",
  "promotions.summaryBuilder": "{count} kroków · {off}",
  "promotions.summaryFbt": "{count} dodatków · {off}",
  "promotions.back": "← Wróć",
  "promotions.createTitle": "Utwórz {label}",
  "promotions.editTitle": "Edytuj {label}",
  "promotions.dealFree": "gratis",
  "promotions.dealPct": "{value}% taniej",
  "promotions.dealAmt": "${value} taniej",
  "promotions.backTo": "← Wróć do {label}",
  "promotions.allPromotions": "← Wszystkie promocje",
  "promotions.syncHelp":
    "Aktywne oferty {label} synchronizują się z Shopify przez funkcję rabatów BundleStack. {description}",
  "promotions.anchorProducts": "Produkty główne",
  "promotions.productsHelp": "Produkty uwzględnione w tej promocji.",
  "promotions.mixTargeting": "Produkty do mieszania",
  "promotions.mixTargetingHelp":
    "Klienci wybierają każdy element spośród konkretnych produktów, dowolnej kolekcji albo kolekcji, które wybierzesz.",
  "promotions.anyCollection": "Dowolna kolekcja",
  "promotions.anyCollectionHelp":
    "Klient wybiera kolekcję, do której należy ten produkt, a potem produkty z tej kolekcji.",
  "promotions.productsHelpGift":
    "Opcjonalne produkty kwalifikujące. Zostaw puste, aby zastosować w całym sklepie po osiągnięciu progów.",
  "promotions.productsHelpFbt":
    "Produkty, na których ma się pojawić dodatek często kupowane razem.",
  "promotions.getProductsHelp":
    "Produkty, które klient otrzymuje z rabatem po spełnieniu warunku zakupu.",
  "promotions.giftProductsHelp":
    "Produkty przyznawane, gdy koszyk osiągnie próg.",
  "promotions.recommendedHelp":
    "Uzupełniające produkty z rabatem przy zakupie z produktem głównym.",
  "promotions.browseGet": "Przeglądaj produkty do otrzymania",
  "promotions.browseGift": "Przeglądaj produkty prezentowe",
  "promotions.browseRecommended": "Przeglądaj polecane produkty",
  "promotions.dangerBody": "Trwale usuń tę ofertę {label}.",
  "promotions.deleteOffer": "Usuń ofertę",
  "promotions.emptyTitle": "Nie ma jeszcze {label}",
  "promotions.deleteAllTitle": "Usunąć wszystkie oferty {label}?",
  "promotions.deleteAllA11y": "Potwierdź usunięcie wszystkich ofert {label}",
  "promotions.deleteAllBody":
    "To trwale usunie {count} ofert(y).",
  "promotions.defaultSteps":
    'Domyślne kroki: „Wybierz bazę” i „Dodaj ekstra”. Wybór produktów w każdym kroku pojawi się później.',
  "promotions.newName": "Nowa {label}",

  "coupons.title": "Kupony",
  "coupons.locked":
    "Kupony są dostępne w planie {plan}. Twój obecny plan to {current}.",
  "coupons.create": "Utwórz kupon",
  "coupons.intro":
    "Kody przy kasie na rabat procentowy lub kwotowy. Klienci wpisują kod przy kasie — to kody rabatowe Shopify, a nie salda kart podarunkowych.",
  "coupons.emptyTitle": "Utwórz pierwszy kod",
  "coupons.emptyBody":
    "Wybierz coś, co klienci zapamiętają, np. SAVE10 na 10% taniej, albo kwotę stałą jako kredyt przy kasie.",
  "coupons.noCodes": "Nie ma jeszcze kodów",
  "coupons.deleteAllTitle": "Usunąć wszystkie kupony?",
  "coupons.deleteAllA11y": "Potwierdź usunięcie wszystkich kuponów",
  "coupons.deleteAllBody":
    "To trwale usunie {count} kupon(ów) i zsynchronizowane kody rabatowe Shopify.",
  "coupons.deleteConfirm":
    'Usunąć „{title}” ({code})? Zsynchronizowany kod rabatowy Shopify zostanie usunięty.',
  "coupons.synced": "Zsynchronizowano z Shopify",
  "coupons.notSynced": "Jeszcze nie zsynchronizowano",
  "coupons.details": "Szczegóły kuponu",
  "coupons.name": "Nazwa",
  "coupons.code": "Kod",
  "coupons.discount": "Rabat",
  "coupons.type": "Typ",
  "coupons.pctOff": "Rabat procentowy",
  "coupons.fixedOff": "Rabat kwotowy",
  "coupons.limits": "Limity i harmonogram",
  "coupons.usageLimit": "Łączny limit użyć",
  "coupons.oncePer": "Raz na klienta",
  "coupons.starts": "Zaczyna się",
  "coupons.ends": "Kończy się",
  "coupons.summary": "Podsumowanie",
  "coupons.usage": "Użycie",
  "coupons.status": "Status",
  "coupons.danger": "Strefa zagrożenia",
  "coupons.back": "← Wróć do kuponów",
  "coupons.createTitle": "Utwórz kupon",
  "coupons.editTitle": "Edytuj kupon",
  "coupons.discountHelp":
    "Kupony procentowe obniżają koszyk o procent. Kupony kwotowe działają jak kredyt przy kasie (synchronizowane jako kod rabatowy Shopify — nie jako saldo karty podarunkowej Shopify).",
  "coupons.percent": "Procent",
  "coupons.amountUsd": "Kwota (USD)",
  "coupons.unlimited": "Bez limitu",
  "coupons.usageTotal": "Łącznie {count}",
  "coupons.oncePerSuffix": " · raz na klienta",
  "coupons.dangerBody":
    "Trwale usuń ten kupon i jego kod rabatowy Shopify.",
  "coupons.namePlaceholder": "Letnia wyprzedaż",
  "coupons.defaultTitle": "Rabat powitalny",
  "coupons.lockedBanner":
    "Kupony są dostępne w planie {plan}. Twój obecny plan to {current}.",

  "billing.title": "Płatności i odinstalowanie",
  "billing.hosted":
    "Zmiany planu korzystają z hostowanej strony planów Shopify. Otwórz Pomoc poniżej, aby zatwierdzić opłatę $2/miesiąc w panelu Shopify.",
  "billing.intro":
    "Aplikacja jest bezpłatna. Dodaj obsługę klienta za $2/miesiąc, rozliczane przez Shopify w cyklu 30 dni. Anuluj w każdej chwili.",
  "billing.current": "Obecny plan",
  "billing.plan": "Plan",
  "billing.monthly": "Cena miesięczna",
  "billing.redemptions": "Wykorzystania rabatów",
  "billing.subscription": "Subskrypcja Shopify",
  "billing.active": "Aktywna: {name}",
  "billing.plans": "Plany cenowe",
  "billing.plansIntro":
    "Plan bezpłatny obejmuje progi ilościowe, kup jeden drugi gratis, prezenty, mieszaj i łącz, dodatki na stronie produktu oraz kupony. Plan Pro odblokowuje kreatory zestawów i pomoc e-mail — zatwierdź opłatę $2/miesiąc w Shopify. Możesz wrócić do planu bezpłatnego w każdej chwili bez ponownej instalacji.",
  "billing.how": "Jak działają płatności",
  "billing.howFree":
    "Plan bezpłatny obejmuje nielimitowane oferty progów ilościowych, kup jeden drugi gratis i prezenty, mieszaj i łącz, dodatki na stronie produktu, kupony, widget motywu i tagi na zdjęciach oraz automatyczne rabaty Shopify",
  "billing.howPro":
    "Pro kosztuje $2/miesiąc i dodaje kreatory zestawów oraz e-mailową obsługę klienta — zatwierdź opłatę w Shopify (nie jest pobierana automatycznie)",
  "billing.howReturn": "Wróć do planu bezpłatnego w każdej chwili z tej strony",
  "billing.howRedemptions":
    "Wykorzystania rabatów są liczone z zsynchronizowanych automatycznych rabatów Shopify",
  "billing.howUninstall": "Odinstalowanie natychmiast zatrzymuje nowe opłaty",
  "billing.uninstall": "Gwarancja czystego odinstalowania",
  "billing.uninstallBody":
    "Gdy odinstalujesz BundleStack, automatycznie usuwamy wszystkie reguły rabatowe utworzone przez aplikację. Konfiguracja ofert jest przechowywana krótko na wypadek ponownej instalacji, a potem usuwana, gdy Shopify wyśle żądanie usunięcia danych sklepu (w ciągu 48 godzin).",
  "billing.deleted": "✓ Wszystkie automatyczne rabaty BundleStack są usuwane",
  "billing.erased":
    "✓ Dane ofert są usuwane przez webhook shop/redact Shopify",
  "billing.openTheme": "Otwórz edytor motywu",
  "billing.choose": "Wybierz {plan}",
  "billing.downgrade": "Wróć do planu bezpłatnego",
  "billing.currentBadge": "Obecny plan",
  "billing.freeCap":
    "Progi ilościowe, kup jeden drugi gratis, prezenty, mieszaj i łącz, dodatki na stronie produktu i kupony",
  "billing.proCap":
    "Kreatory zestawów i pomoc e-mail",
  "billing.freeF0": "Nielimitowane oferty progów ilościowych, kup jeden drugi gratis i prezentów",
  "billing.freeF1": "Mieszaj i łącz z wyborem elementów na stronie produktu",
  "billing.freeF2": "Kody rabatowe przy kasie (kupony)",
  "billing.freeF3": "Widget motywu na stronie produktu i tagi na zdjęciach",
  "billing.freeF4": "Automatyczna synchronizacja rabatów Shopify",
  "billing.freeF5": "Monitor stanu sklepu",
  "billing.proF0": "Wszystko z planu bezpłatnego",
  "billing.proF1":
    "Kreatory zestawów",
  "billing.proF2": "E-mailowa obsługa klienta",
  "billing.proF3": "E-mailowa obsługa klienta",

  "support.title": "Pomoc",
  "support.thanks":
    "Dziękujemy — otrzymaliśmy Twoją wiadomość. Jeśli potrzebna będzie odpowiedź, użyjemy e-maila z konta pracownika Shopify.",
  "support.account": "Twoje konto Shopify",
  "support.store": "Sklep: {shop}",
  "support.signedIn": "Zalogowano jako: {name}",
  "support.replies":
    "Odpowiedzi trafiają na e-mail z konta pracownika Shopify — ten sam, którego używasz do logowania w panelu Shopify.",
  "support.send": "Wyślij wiadomość",
  "support.subject": "Temat",
  "support.subjectPh": "Krótki opis problemu",
  "support.message": "Wiadomość",
  "support.messagePh":
    "Podaj kroki odtworzenia, nazwę oferty i czego oczekiwałeś.",
  "support.privacyNote":
    "Nie podawaj imion klientów, e-maili ani szczegółów zamówień. Do dalszego kontaktu używamy e-maila logowania Shopify — osobny adres pomocy nie jest potrzebny.",
  "support.sendBtn": "Wyślij wiadomość",
  "support.locked":
    "E-mailowa obsługa klienta jest w planie Pro za $2/miesiąc, razem z kreatorami zestawów. Progi ilościowe, kup jeden drugi gratis, prezenty, mieszaj i łącz, dodatki na stronie produktu i kupony pozostają w planie bezpłatnym.",
  "support.faq": "Częste pytania",
  "support.faqDiscount": "Brak rabatu przy kasie?",
  "support.faqDiscountBody":
    " Sprawdź, czy oferta jest Aktywna, produkt jest uwzględniony, a ilość w koszyku spełnia minimum progu.",
  "support.faqWidget": "Brakuje widgetu?",
  "support.faqWidgetBody":
    " Edytor motywu → szablon produktu → dodaj blok BundleStack. Sprawdź stan sklepu na Panelu.",
  "support.faqUninstall": "Odinstalowujesz?",
  "support.faqUninstallBody":
    " Rabaty i dane ofert są usuwane automatycznie po odinstalowaniu aplikacji.",
  "support.required": "Temat i wiadomość są wymagane.",
  "support.proOnly":
    "Obsługa klienta jest dostępna w planie Pro ($2/miesiąc).",

  "connect.title": "Połącz asystentów AI",
  "connect.planNote":
    "MCP jest w planie bezpłatnym dla progów ilościowych, kup jeden drugi gratis, prezentów, mieszaj i łącz, często kupowanych razem i kuponów. Kreatory zestawów pozostają w Pro.",
  "connect.urlHeading": "Adres URL serwera MCP",
  "connect.urlBody":
    "Dodaj ten zdalny adres MCP w Claude, ChatGPT lub Cursor. Połączenie jest ograniczone do sklepu i używa logowania Shopify albo tokenu z tej strony.",
  "connect.shop": "Połączony sklep: {shop}",
  "connect.tokenHeading": "Token połączenia",
  "connect.tokenBody":
    "Utwórz token dla aplikacji, które używają nagłówka Bearer. Skopiuj go teraz — BundleStack przechowuje tylko hash.",
  "connect.tokenOnce": "Skopiuj ten token teraz. Nie zostanie pokazany ponownie.",
  "connect.tokenName": "Nazwa tokenu",
  "connect.tokenNamePlaceholder": "Claude na moim laptopie",
  "connect.createToken": "Utwórz token",
  "connect.oauthHeading": "Połącz logowaniem Shopify",
  "connect.oauthBody":
    "Aplikacje obsługujące zdalne OAuth MCP mogą otworzyć powyższy adres, a potem zalogować się przez Shopify. Wklejanie tokenu nie jest wymagane.",
  "connect.stepClaude":
    "Claude: Ustawienia → Łączniki → Dodaj niestandardowy łącznik → wklej adres MCP i dokończ logowanie Shopify.",
  "connect.stepChatgpt":
    "ChatGPT: Ustawienia → Łączniki → dodaj zdalny serwer MCP z powyższym adresem.",
  "connect.stepCursor":
    "Cursor: dodaj serwer MCP z adresem i tokenem Authorization Bearer z tej strony.",
  "connect.toolsHeading": "Co mogą robić asystenci",
  "connect.toolsBody":
    "Asystenci mogą wyświetlać i edytować oferty BundleStack tego sklepu. Zapisy zmieniające aktywne rabaty najpierw proszą o potwierdzenie.",
  "connect.toolsRead":
    "Odczyt: lista i szczegóły ofert, promocji i kuponów; plan; stan sklepu; status synchronizacji.",
  "connect.toolsWrite":
    "Zapis: tworzenie lub aktualizacja ofert ilościowych, kup jeden drugi gratis, mieszaj i łącz, prezentów, często kupowanych razem i kuponów; wstrzymywanie lub aktywowanie.",
  "connect.toolsPro": "Narzędzia kreatora zestawów wymagają planu Pro.",
  "connect.connectedHeading": "Aktywne połączenia",
  "connect.connectedEmpty": "Żaden asystent AI nie jest jeszcze połączony.",
  "connect.revoke": "Odwołaj",
};

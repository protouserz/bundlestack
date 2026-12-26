import type { Messages } from "./en";

export const fi: Messages = {
  "nav.dashboard": "Koontinäyttö",
  "nav.offers": "Tarjoukset",
  "nav.promotions": "Kampanjat",
  "nav.coupons": "Kupongit",
  "nav.connect": "Yhdistä",
  "nav.billing": "Laskutus",
  "nav.support": "Tuki",

  "footer.helpTrust": "Ohje ja luottamus",
  "footer.support": "Tuki",
  "footer.privacy": "Tietosuojakäytäntö",

  "common.loading": "Ladataan",
  "common.save": "Tallenna",
  "common.saving": "Tallennetaan…",
  "common.cancel": "Peruuta",
  "common.delete": "Poista",
  "common.create": "Luo",
  "common.edit": "Muokkaa",
  "common.dismiss": "Sulje",
  "common.pro": "Pro",
  "common.free": "Ilmainen",
  "common.tryToFix": "Yritä korjata",
  "common.fixing": "Korjataan…",
  "common.manage": "Hallitse",
  "common.view": "Näytä",
  "common.upgradeToPro": "Päivitä Pro-tasolle",
  "common.deleteAll": "Poista kaikki",
  "common.currentPlan": "Nykyinen tilaus",
  "common.yes": "Kyllä",
  "common.no": "Ei",
  "common.actions": "Toiminnot",

  "status.active": "Aktiivinen",
  "status.draft": "Luonnos",
  "status.paused": "Keskeytetty",
  "status.activeHelpOffer": "Tarjous on aktiivinen ja asiakkaiden käytettävissä.",
  "status.draftHelpOffer":
    "Tarjous on tallennettu, mutta alennuksia ei ole vielä synkronoitu.",
  "status.pausedHelpOffer": "Tarjous on keskeytetty ja alennukset poistetaan.",
  "status.activeHelpPromo":
    "Tarjous on ostajien käytössä ja synkronoituu Shopify Discount Functioniin.",
  "status.draftHelpPromo":
    "Tallennettu BundleStackiin, mutta ei vielä tarjolla ostajille.",
  "status.pausedHelpPromo": "Piilotettu ostajilta, kunnes aktivoit sen uudelleen.",
  "status.activeHelpCoupon":
    "Koodi on käytössä Shopifyssa, ja asiakkaat voivat lunastaa sen kassalla.",
  "status.draftHelpCoupon":
    "Tallennettu BundleStackiin, mutta ei vielä synkronoitu Shopifyhin.",
  "status.pausedHelpCoupon":
    "Poistaa Shopify-alennuskoodin, kunnes aktivoit sen uudelleen.",

  "dashboard.title": "Koontinäyttö",
  "dashboard.offerLive": "Tarjouksesi on käytössä",
  "dashboard.customizeOffer": "Muokkaa tarjousta",
  "dashboard.createOffer": "Luo tarjous",
  "dashboard.showOnProductPages": "Näytä tuotesivuilla",
  "dashboard.reportingPeriod": "Raportointijakso: {range}",
  "dashboard.promotionsAndCoupons": "Kampanjat ja kupongit",
  "dashboard.promotionsPaid":
    "BOGO, ilmaiset lahjat, mix and match, pakettien rakentajat, usein yhdessä ostetut ja kassan alennuskoodit.",
  "dashboard.promotionsFree":
    "BOGO, ilmaiset lahjat, mix and match, usein yhdessä ostetut ja kassan alennuskoodit sisältyvät. Ostajat valitsevat jokaisen mix-and-match-osan tuotesivulla. Pakettien rakentajat avautuvat Pro-tilauksessa.",
  "dashboard.refreshStats": "Päivitä lunastustilastot",
  "dashboard.planLine": "Nykyinen tilaus: ",
  "dashboard.perMonth": " · ${price}/kk",
  "dashboard.freeTier": " · Ilmainen taso",
  "dashboard.viewBilling": "Näytä laskutustiedot",
  "dashboard.systemChecks": "Järjestelmätarkistukset",

  "metrics.activeOffers": "Aktiiviset tarjoukset",
  "metrics.totalConfigured": "{count} määritetty yhteensä",
  "metrics.discountRedemptions": "Alennusten lunastukset",
  "metrics.redemptionsSynced": "Synkronoitu Shopifyn automaattisista alennuksista",
  "metrics.redemptionsEmpty": "Päivittyy, kun ostajat käyttävät pakettitasojasi",
  "metrics.storeHealth": "Kaupan kunto",
  "metrics.healthGood": "Hyvä",
  "metrics.healthAttention": "Vaatii huomiota",
  "metrics.healthCritical": "Toimenpide tarvitaan",
  "metrics.allOperational": "Kaikki järjestelmät toimivat",
  "metrics.reviewChecks": "Tarkista alla olevat järjestelmätarkistukset",

  "setup.heading": "Tee siitä omasi",
  "setup.subtitle":
    "Oletustarjous on jo käytössä kassalla. Vaihda ensin tuotteet ja prosentit, ja näytä sitten halutessasi widget tuotesivuilla.",
  "setup.changeProductsTitle": "Vaihda tuotteet ja alennukset",
  "setup.changeProductsBody":
    "Kassa käyttää jo Osta 2, säästä 10 % ja Osta 3, säästä 15 % jokaisessa tuotteessa. Valitse tietyt tuotteet, muuta prosentteja tai vaihda BOGO-tarjoukseen.",
  "setup.showWidgetTitle": "Näytä tämä tuotesivuilla",
  "setup.showWidgetBody":
    "Kassa toimii jo. Yksi Tallennus teemaeditorissa sijoittaa widgetin Lisää ostoskoriin -painikkeen yläpuolelle. Otsikko ja värit ovat lohkon asetuksissa.",
  "setup.confirmTitle": "Vahvista live-tuotteella",
  "setup.confirmBodyNamed":
    "Kun olet tallentanut teeman, avaa {title}. Saman widgetin pitäisi näkyä Lisää ostoskoriin -painikkeen yläpuolella.",
  "setup.confirmBody":
    "Kun olet tallentanut teeman, avaa mikä tahansa tuote. Saman widgetin pitäisi näkyä Lisää ostoskoriin -painikkeen yläpuolella.",
  "setup.previewLive": "Esikatsele live-tuotteella",
  "setup.createTitle": "Luo tarjous",
  "setup.createBody":
    "Aseta Osta 2 / Osta 3 -määräportaat tai osta yksi, saat yhden ilmaiseksi -tarjous, ja aseta tarjous sitten Aktiiviseksi.",
  "setup.showOffersTitle": "Näytä tarjoukset tuotesivuilla",
  "setup.showOffersBody":
    "Kassa toimii jo, kun tarjous on aktiivinen. Yksi Tallennus teemaeditorissa sijoittaa widgetin tuotesivuille.",

  "theme.liveOnProductPages": "Käytössä tuotesivuilla",
  "theme.liveAtCheckout": "Määräportaat ovat käytössä kassalla",
  "theme.embedOn":
    "{name} on aktiivinen julkaistussa teemassasi. Kassan alennukset ja tuotesivun widget ovat molemmat päällä. Vaihda tuotteita, prosentteja tai widgetin värejä milloin tahansa.",
  "theme.embedOff":
    "Osta 2, säästä 10 % ja Osta 3, säästä 15 % ovat jo voimassa kassalla jokaisessa tuotteessa. Ostajien ei tarvitse syöttää koodia. Vaihda tuotteita tai prosentteja milloin tahansa.",
  "theme.optionalWidget":
    "Valinnainen: näytä sama tarjous tuotesivuilla. Ota {name} käyttöön teemaeditorissa asettaaksesi otsikon ja värit, ja napsauta sitten Tallenna.",
  "theme.previewNamedOn": "Esikatselu tuotteesta {title} tuotesivulla.",
  "theme.previewLiveWidget": "Esikatselu live-tuotesivun widgetistä.",
  "theme.previewNamedCheckout":
    "Esikatselu tuotteesta {title} — tämä on jo se, minkä kassa alentaa.",
  "theme.previewInsideApp": "Esikatselu sovelluksessa. Kassa käyttää jo näitä tasoja.",
  "theme.previewAria": "Esimerkki määrä tarjouksista",
  "theme.openLiveProduct": "Avaa live-tuote",
  "theme.blockFallback": "BundleStack-tarjoukset",

  "health.activeOffers": "Aktiiviset tarjoukset",
  "health.activeOffersOk": "{count} aktiivista tarjousta määritetty.",
  "health.activeOffersNone":
    "Ei aktiivisia tarjouksia. Luo yksi ja aseta tilaksi Aktiivinen.",
  "health.createOffer": "Luo tarjous",
  "health.shopifyDiscounts": "Shopify-alennukset",
  "health.discountsOk":
    "Kaikilla aktiivisilla tarjouksilla on linkitetyt alennussäännöt.",
  "health.discountsMissing":
    "{count} aktiiviselta tarjoukselta puuttuu synkronoidut alennukset.",
  "health.syncDiscounts": "Synkronoi alennukset",
  "health.verification": "Alennusten vahvistus",
  "health.verificationOk": "Kaikki alennussäännöt on vahvistettu Shopifyssa.",
  "health.verificationMissing": "{count} alennusta puuttuu Shopifysta.",
  "health.recreate": "Luo alennukset uudelleen",
  "health.storefrontApi": "Storefront API",
  "health.storefrontOk":
    "Sovellusproxy määritetty osoitteeseen /apps/bundlestack/offers",
  "health.ok": "ok",
  "health.warning": "varoitus",
  "health.error": "virhe",

  "offers.title": "Tarjoukset",
  "offers.create": "Luo tarjous",
  "offers.intro":
    "Määräporras- ja osta yksi, saat yhden -tarjoukset kannustavat ostajia ostamaan enemmän — synkronoituvat automaattisesti Shopify-alennuksina kassalla.",
  "offers.emptyHeading": "Ei vielä tarjouksia",
  "offers.emptyBody":
    "Luo määräporrastarjous — esim. \"Osta 2, säästä 10 %\" — tai osta yksi, saat yhden ilmaiseksi -tarjous, ja määritä se tuotteille tai kokoelmille.",
  "offers.count": "{count} tarjous",
  "offers.count_other": "{count} tarjousta",
  "offers.deleteAllTitle": "Poistetaanko kaikki tarjoukset?",
  "offers.deleteAllA11y": "Vahvista kaikkien tarjousten poisto",
  "offers.deleteAllBody":
    "Tämä poistaa pysyvästi {count} tarjousta ja poistaa kaikki synkronoidut Shopify-alennukset. Toimintoa ei voi perua.",
  "offers.edit": "Muokkaa tarjousta",
  "offers.editTitle": "Muokkaa tarjousta",
  "offers.createTitle": "Luo tarjous",
  "offers.back": "← Takaisin tarjouksiin",
  "offers.details": "Tarjouksen tiedot",
  "offers.name": "Tarjouksen nimi",
  "offers.namePlaceholder": "Määräalennustarjous",
  "offers.type": "Tarjouksen tyyppi",
  "offers.typeQuantity": "Määräalennus",
  "offers.typeBogo": "Osta yksi, saat yhden ilmaiseksi",
  "offers.products": "Tuotteet",
  "offers.productsHelp":
    "Käytä tätä tarjousta koko katalogiin, tiettyihin tuotteisiin tai kokoelmiin. Kokoelmatarjoukset sisältävät myöhemmin lisätyt tuotteet.",
  "offers.allProducts": "Kaikki tuotteet",
  "offers.allProductsBogo":
    "Ostajat saavat ilmaisen tuotteen jokaisesta tuotteesta, kun he ostavat vaaditun määrän.",
  "offers.allProductsQty":
    "Ostajat näkevät Osta 2 / Osta 3 -tasot jokaisella tuotesivulla.",
  "offers.specificProducts": "Tietyt tuotteet",
  "offers.collections": "Kokoelmat",
  "offers.collectionsHelp":
    "Ostajat näkevät tämän tarjouksen jokaisessa valittujen kokoelmien tuotteessa. He voivat yhdistellä eri tuotteita niistä kokoelmista saavuttaakseen Osta 2 tai enemmän. Myöhemmin lisätyt uudet tuotteet sisältyvät automaattisesti.",
  "offers.browse": "Selaa tuotteita",
  "offers.browseCollections": "Selaa kokoelmia",
  "offers.bogoSection": "Osta yksi, saat yhden",
  "offers.tiersSection": "Määrätasot",
  "offers.bogoHelp":
    "Halvimmat vastaavat yksiköt ovat ilmaisia, kun ostaja ostaa saman tuotteen vaaditun määrän.",
  "offers.tiersHelp": "Aseta määräportaat ja käytettävä alennus.",
  "offers.buy": "Osta",
  "offers.getFree": "Saat ilmaiseksi",
  "offers.minQty": "Vähimmäismäärä",
  "offers.discount": "Alennus",
  "offers.removeTier": "Poista taso {n}",
  "offers.remove": "Poista",
  "offers.addTier": "Lisää taso",
  "offers.summary": "Yhteenveto",
  "offers.deal": "Tarjous",
  "offers.redemptions": "Lunastukset",
  "offers.discountsSynced": "Alennukset synkronoitu",
  "offers.status": "Tila",
  "offers.danger": "Vaaravyöhyke",
  "offers.dangerBody":
    "Poista tämä tarjous pysyvästi ja poista sen Shopify-alennukset.",
  "offers.productCount": "{count} tuote",
  "offers.productCount_other": "{count} tuotetta",
  "offers.collectionCount": "{count} kokoelma",
  "offers.collectionCount_other": "{count} kokoelmaa",
  "offers.tierCount": "{count} taso",
  "offers.tierCount_other": "{count} tasoa",
  "offers.tiersRedemptions": "{tiers} tasoa · {uses} lunastusta",
  "offers.syncedToShopify": " · synkronoitu Shopifyhin",
  "offers.buyPlusOff": "Osta {qty}+ → {off}",
  "offers.buyQty": "Osta {qty}+",
  "offers.pctOff": "{value} % alennus",
  "offers.amtOff": "${value} alennus",
  "offers.redemptionsCount": "{count} lunastusta",
  "offers.synced": "Synkronoitu Shopifyhin",
  "offers.notSynced": "Ei vielä synkronoitu",
  "offers.deleteConfirm":
    "Poistetaanko \"{title}\"? Synkronoidut Shopify-alennukset poistetaan.",
  "offers.mixed": "Sekoitettu",
  "offers.percentage": "Prosentti",
  "offers.fixedAmount": "Kiinteä summa",
  "offers.bogo": "BOGO",
  "offers.quantityBreak": "Määräporras",
  "offers.upToPct": "Jopa {value} % alennus",
  "offers.upToAmt": "Jopa ${value} alennus",

  "widget.look": "Widgetin ulkoasu",
  "widget.lookHelp":
    "Otsikko ja värit tuotesivun widgetille. Vastaa teemaa käyttää kauppasi painikkeita ja tekstiä. Kassan alennukset pysyvät samoina.",
  "widget.presets": "Ulkoasun esiasetukset",
  "widget.heading": "Otsikko",
  "widget.matchTheme": "Vastaa teemaa",
  "widget.emerald": "Smaragdi",
  "widget.navy": "Laivastonsininen",
  "widget.liveTheme":
    "Live-tuotesivut käyttävät teemasi Lisää ostoskoriin- ja tekstivärejä. Alla oleva esikatselu on esimerkki.",
  "widget.themeNote": "Värit seuraavat live-teemaasi.",
  "widget.preview": "Esikatselu",
  "widget.accent": "Korostus",
  "widget.background": "Tausta",
  "widget.text": "Teksti",
  "widget.selectedRow": "Valittu rivi",
  "widget.colorAria": "{label}-väri",
  "widget.layout": "Tasojen asettelu",
  "widget.layoutHelp":
    "Näytä määräportaat pystyluettelona, rivittyvänä vaakasuorana rivinä tai tasalevyisten tasojen rivittyvänä ruudukkona.",
  "widget.layoutStack": "Pystyluettelo",
  "widget.layoutRow": "Vaakasuora rivi",
  "widget.layoutWrap": "Vaakasuora rivitys",
  "widget.previewQty": "Määrä",
  "widget.previewAtc": "Lisää ostoskoriin",
  "widget.placement": "Sijoittelu",
  "widget.placementHelp":
    "Missä widget sijaitsee tuotesivulla. Hinnan alapuolella se on määrävalitsimen ja Lisää ostoskoriin -painikkeen yläpuolella.",
  "widget.placementTheme": "Teemaeditorin sijainti",
  "widget.placementAfterPrice":
    "Hinnan alapuolella, Lisää ostoskoriin -painikkeen yläpuolella",
  "widget.placementBeforeAtc": "Heti Lisää ostoskoriin -painikkeen yläpuolella",
  "billing.switchFree": "Vaihda ilmaiseen",
  "billing.changeInShopify": "Vaihda tilaukseen {plan} Shopifyssa",
  "billing.upgradeTo": "Päivitä tilaukseen {plan}",
  "billing.downgradeTo": "Alenna tilaukseen {plan}",
  "billing.perMonth": "/ kuukausi",
  "billing.cancelPaid": "Peruuta maksullinen tilaus",
  "billing.approvePending":
    "Hyväksy {plan}-tilaus ({price}/kk) Shopifyssa laskutuksen aktivoimiseksi. Nykyinen tilauksesi pysyy {current}, kunnes hyväksyntä on valmis.",
  "billing.approveInShopify": "Hyväksy {plan} Shopifyssa",
  "billing.testMode":
    "Testilaskutustila on päällä tässä kaupassa — maksut näkyvät testitilauksina, kunnes asennat live-kauppaan.",
  "billing.removeTheme": "Poista teemalohko:",

  "storefront.heading": "Osta enemmän, säästä enemmän",
  "storefront.buy": "Osta {qty}",
  "storefront.buyGetFree": "Osta {buy}, saat {get} ilmaiseksi",
  "storefront.buySave": "Osta {qty}, säästä {saving}",
  "storefront.free": "Ilmainen",
  "storefront.savePercent": "Säästä {value} %",
  "storefront.saveAmount": "Säästä {value}",
  "storefront.each": "kpl",
  "storefront.unitEach": "{price} / kpl",

  "picker.search": "Hae tuotteita",
  "picker.searchCollections": "Hae kokoelmia",
  "picker.empty":
    "Tuotteita ei ole valittu. Napsauta selaa valitaksesi tuotteet tälle tarjoukselle.",
  "picker.emptyCollections":
    "Kokoelmia ei ole valittu. Napsauta selaa valitaksesi kokoelmat tälle tarjoukselle.",
  "picker.included": "Sisältyy tarjoukseen",
  "picker.remove": "Poista {title}",

  "table.recent": "Viimeisimmät tarjoukset",
  "table.empty": "Ei vielä tarjouksia. ",
  "table.createFirst": "Luo ensimmäinen tarjouksesi",
  "table.offerName": "Tarjouksen nimi",
  "table.status": "Tila",
  "table.products": "Tuotteet",
  "table.discountType": "Alennustyyppi",
  "table.created": "Luotu",
  "table.redemptions": "Lunastukset",
  "table.edit": "Muokkaa",
  "table.viewAll": "Näytä kaikki tarjoukset",

  "top.title": "Parhaiten menestyvät tarjoukset",
  "top.empty": "Luo tarjous nähdäksesi suorituskyvyn täällä.",
  "top.uses": "{count} käyttöä",

  "chart.title": "Alennusten lunastukset ajan mittaan",
  "chart.empty":
    "Lunastusmäärät näkyvät täällä, kun ostajat käyttävät pakettitasojasi.",
  "chart.aria": "Alennusten lunastukset viimeisen 30 päivän aikana",

  "promotions.title": "Kampanjat",
  "promotions.introPaid":
    "Kasvata tilausarvoa määräportaiden yli. Jokainen tyyppi synkronoituu kassalle automaattisesti — ostajat näkevät tarjouksen tuotesivulla, kun tallennat teeman upotuksen.",
  "promotions.introFree":
    "BOGO, ilmaiset lahjat, mix and match ja usein yhdessä ostetut sisältyvät. Ostajat valitsevat jokaisen mix-and-match-osan tuotesivulla. Pakettien rakentajat avautuvat Pro-tilauksessa.",
  "promotions.count": "{count} kampanja",
  "promotions.count_other": "{count} kampanjaa",
  "promotions.live": "{count} käytössä",
  "promotions.bogo": "BOGO",
  "promotions.bogoShort": "BOGO",
  "promotions.bogoDesc":
    "Osta X, saat Y ilmaiseksi tai alennettuna — klassinen määrämyynti.",
  "promotions.bogoExample": "Osta 1, saat 1 ilmaiseksi",
  "promotions.gifts": "Ilmaiset lahjat",
  "promotions.giftsShort": "Lahjat",
  "promotions.giftsDesc":
    "Palkitse ostoskorit, jotka saavuttavat kulutus- tai määrärajan, ilmaisella tuotteella.",
  "promotions.giftsExample": "Ilmainen lahja yli $50",
  "promotions.mix": "Mix & match",
  "promotions.mixShort": "Mix",
  "promotions.mixDesc":
    "Kun ostajat valitsevat Osta 2 tai enemmän, he valitsevat jokaisen osan valituista tuotteista tai kokoelmista. Alennus tulee voimaan kassalla.",
  "promotions.mixExample": "Mitkä tahansa 3, 15 % alennus",
  "promotions.builder": "Paketin rakentaja",
  "promotions.builderShort": "Rakentaja",
  "promotions.builderDesc":
    "Ohjatut monivaiheiset paketit (valitse pohja, lisäosat, eksträt) pakettihinnalla.",
  "promotions.builderExample": "Valitse paketti, säästä 10 %",
  "promotions.fbt": "Usein yhdessä ostetut",
  "promotions.fbtShort": "FBT",
  "promotions.fbtDesc":
    "Tuotesivun lisämyynnit, jotka alentavat yhdessä ostettuja täydentäviä tuotteita.",
  "promotions.fbtExample": "Lisäosa 10 % alennuksella",
  "promotions.locked":
    "Tämä kampanjatyyppi sisältyy {plan}-tilaukseen. Nykyinen tilauksesi on {current}.",
  "promotions.deleteConfirm": "Poistetaanko \"{title}\"? Tätä ei voi perua.",
  "promotions.synced": " · synkronoitu kassalla",
  "promotions.pending": " · kassan synkronointi odottaa",
  "promotions.newTitle": "Uusi {label}",
  "promotions.details": "Tarjouksen tiedot",
  "promotions.name": "Nimi",
  "promotions.getProducts": "Saatavat tuotteet",
  "promotions.giftProducts": "Lahjatuotteet",
  "promotions.recommended": "Suositellut tuotteet",
  "promotions.rules": "Säännöt",
  "promotions.buyQty": "Ostomäärä",
  "promotions.getQty": "Saatava määrä",
  "promotions.getDiscount": "Saatava alennus",
  "promotions.free": "Ilmainen",
  "promotions.pctOff": "Prosenttialennus",
  "promotions.fixedOff": "Kiinteä alennus",
  "promotions.discountValue": "Alennuksen arvo",
  "promotions.sameProduct": "Sama tuote",
  "promotions.sameYes": "Kyllä (sama tuote)",
  "promotions.sameNo": "Ei (eri saatavat tuotteet)",
  "promotions.minSubtotal": "Vähimmäisvälisumma (USD)",
  "promotions.minQty": "Vähimmäismäärä",
  "promotions.giftQty": "Lahjan määrä",
  "promotions.autoAdd": "Lisää lahja automaattisesti",
  "promotions.autoNo": "Ei — asiakas valitsee",
  "promotions.autoYes": "Kyllä — lisää automaattisesti",
  "promotions.minItems": "Vähimmäistuotteet",
  "promotions.discountType": "Alennustyyppi",
  "promotions.percentage": "Prosentti",
  "promotions.fixedAmount": "Kiinteä summa",
  "promotions.steps": "Vaiheet",
  "promotions.bundleDiscountType": "Pakettialennuksen tyyppi",
  "promotions.headline": "Otsikko",
  "promotions.requireAll": "Vaadi kaikki suositellut",
  "promotions.summaryBuyGet": "Osta {buy}, saat {get} {deal}",
  "promotions.summaryGiftOver": "Ilmainen lahja yli ${amount}",
  "promotions.summaryGiftAt": "Ilmainen lahja {count}+ tuotteella",
  "promotions.summaryGift": "Ilmaisen lahjan tarjous",
  "promotions.summaryMix": "Mitkä tahansa {count}+ · {off}",
  "promotions.summaryBuilder": "{count} vaihetta · {off}",
  "promotions.summaryFbt": "{count} lisämyyntiä · {off}",
  "promotions.back": "← Takaisin",
  "promotions.createTitle": "Luo {label}",
  "promotions.editTitle": "Muokkaa {label}",
  "promotions.dealFree": "ilmaiseksi",
  "promotions.dealPct": "{value} % alennus",
  "promotions.dealAmt": "${value} alennus",
  "promotions.backTo": "← Takaisin: {label}",
  "promotions.allPromotions": "← Kaikki kampanjat",
  "promotions.syncHelp":
    "Aktiiviset {label}-tarjoukset synkronoituvat Shopifyhin BundleStack Discount Functionin kautta. {description}",
  "promotions.anchorProducts": "Ankkurituotteet",
  "promotions.productsHelp": "Tähän kampanjaan sisältyvät tuotteet.",
  "promotions.mixTargeting": "Mix and match -tuotteet",
  "promotions.mixTargetingHelp":
    "Ostajat valitsevat jokaisen osan tietyistä tuotteista, mistä tahansa kokoelmasta tai valitsemistasi kokoelmista.",
  "promotions.anyCollection": "Mikä tahansa kokoelma",
  "promotions.anyCollectionHelp":
    "Ostajat valitsevat kokoelman, johon tämä tuote kuuluu, ja valitsevat sitten tuotteita siitä kokoelmasta.",
  "promotions.productsHelpGift":
    "Valinnaiset kelpoisuustuotteet. Jätä tyhjäksi, jotta tarjous koskee koko kauppaa, kun rajat täyttyvät.",
  "promotions.productsHelpFbt":
    "Tuotteet, joissa usein yhdessä ostettujen lisämyynnin pitäisi näkyä.",
  "promotions.getProductsHelp":
    "Tuotteet, jotka ostaja saa alennettuna, kun ostoehto täyttyy.",
  "promotions.giftProductsHelp":
    "Tuotteet, jotka annetaan, kun ostoskori täyttää rajan.",
  "promotions.recommendedHelp":
    "Täydentävät tuotteet, jotka alennetaan, kun ne ostetaan ankkurituotteen kanssa.",
  "promotions.browseGet": "Selaa saatavia tuotteita",
  "promotions.browseGift": "Selaa lahjatuotteita",
  "promotions.browseRecommended": "Selaa suositeltuja tuotteita",
  "promotions.dangerBody": "Poista tämä {label}-tarjous pysyvästi.",
  "promotions.deleteOffer": "Poista tarjous",
  "promotions.emptyTitle": "Ei vielä {label}",
  "promotions.deleteAllTitle": "Poistetaanko kaikki {label}-tarjoukset?",
  "promotions.deleteAllA11y": "Vahvista kaikkien {label}-tarjousten poisto",
  "promotions.deleteAllBody": "Tämä poistaa pysyvästi {count} tarjousta.",
  "promotions.defaultSteps":
    "Oletusvaiheet: \"Valitse pohja\" ja \"Lisää eksträt\". Vaihekohtaiset tuotevalitsimet tulevat myöhemmässä päivityksessä.",
  "promotions.newName": "Uusi {label}",

  "coupons.title": "Kupongit",
  "coupons.locked":
    "Kupongit sisältyvät {plan}-tilaukseen. Nykyinen tilauksesi on {current}.",
  "coupons.create": "Luo kuponki",
  "coupons.intro":
    "Kassakoodit prosentti- tai kiinteään alennukseen. Ostajat syöttävät koodin kassalla — nämä ovat Shopify-alennuskoodeja, eivät lahjakorttisaldoja.",
  "coupons.emptyTitle": "Luo ensimmäinen koodisi",
  "coupons.emptyBody":
    "Kokeile jotain, jonka ostajat muistavat, kuten SAVE10 10 % alennukseen, tai kiinteää summaa lahjatyylisenä kassahyvityksenä.",
  "coupons.noCodes": "Ei vielä koodeja",
  "coupons.deleteAllTitle": "Poistetaanko kaikki kupongit?",
  "coupons.deleteAllA11y": "Vahvista kaikkien kuponkien poisto",
  "coupons.deleteAllBody":
    "Tämä poistaa pysyvästi {count} kuponkia ja poistaa synkronoidut Shopify-alennuskoodit.",
  "coupons.deleteConfirm":
    "Poistetaanko \"{title}\" ({code})? Synkronoitu Shopify-alennuskoodi poistetaan.",
  "coupons.synced": "Synkronoitu Shopifyhin",
  "coupons.notSynced": "Ei vielä synkronoitu",
  "coupons.details": "Kupongin tiedot",
  "coupons.name": "Nimi",
  "coupons.code": "Koodi",
  "coupons.discount": "Alennus",
  "coupons.type": "Tyyppi",
  "coupons.pctOff": "Prosenttialennus",
  "coupons.fixedOff": "Kiinteä alennus",
  "coupons.limits": "Rajat ja aikataulu",
  "coupons.usageLimit": "Kokonaiskäyttöraja",
  "coupons.oncePer": "Kerran asiakasta kohden",
  "coupons.starts": "Alkaa",
  "coupons.ends": "Päättyy",
  "coupons.summary": "Yhteenveto",
  "coupons.usage": "Käyttö",
  "coupons.status": "Tila",
  "coupons.danger": "Vaaravyöhyke",
  "coupons.back": "← Takaisin kuponkeihin",
  "coupons.createTitle": "Luo kuponki",
  "coupons.editTitle": "Muokkaa kuponkia",
  "coupons.discountHelp":
    "Prosenttikupongit vähentävät ostoskoria prosentilla. Kiinteän summan kupongit toimivat lahjakorttityylisenä kassahyvityksenä (synkronoitu Shopify-alennuskoodina — ei Shopify Gift Card -saldo).",
  "coupons.percent": "Prosentti",
  "coupons.amountUsd": "Summa (USD)",
  "coupons.unlimited": "Rajoittamaton",
  "coupons.usageTotal": "{count} yhteensä",
  "coupons.oncePerSuffix": " · kerran asiakasta kohden",
  "coupons.dangerBody":
    "Poista tämä kuponki pysyvästi ja poista sen Shopify-alennuskoodi.",
  "coupons.namePlaceholder": "Kesäale",
  "coupons.defaultTitle": "Tervetuloalennus",
  "coupons.lockedBanner":
    "Kupongit sisältyvät {plan}-tilaukseen. Nykyinen tilauksesi on {current}.",

  "billing.title": "Laskutus ja asennuksen poisto",
  "billing.hosted":
    "Tilausmuutokset käyttävät Shopifyn isännöimää tilaussivua. Avaa Tuki alta hyväksyäksesi $2/kk-maksun Shopifyn hallinnassa.",
  "billing.intro":
    "Sovellus on ilmainen. Lisää asiakastuki hintaan $2/kk, laskutetaan Shopifyn kautta 30 päivän jaksossa. Peru milloin tahansa.",
  "billing.current": "Nykyinen tilaus",
  "billing.plan": "Tilaus",
  "billing.monthly": "Kuukausihinta",
  "billing.redemptions": "Alennusten lunastukset",
  "billing.subscription": "Shopify-tilaus",
  "billing.active": "Aktiivinen: {name}",
  "billing.plans": "Hinnoittelutilaukset",
  "billing.plansIntro":
    "Ilmainen sisältää määräportaat, BOGO:n, ilmaiset lahjat, mix & matchin, tuotesivun lisämyynnit ja kupongit. Pro-tilaus avaa rakentajat ja sähköpostituen — hyväksy $2/kk-maksu Shopifyssa. Voit palata ilmaiseen milloin tahansa ilman uudelleenasennusta.",
  "billing.how": "Miten laskutus toimii",
  "billing.howFree":
    "Ilmainen sisältää rajoittamattomat määräporras-, BOGO- ja ilmaiset lahjatarjoukset, mix & matchin, tuotesivun lisämyynnit, kupongit, teemawidgetin ja kuvatunnisteet sekä automaattiset Shopify-alennukset",
  "billing.howPro":
    "Pro maksaa $2/kk ja lisää pakettien rakentajat sekä sähköpostiasiakastuen — hyväksy maksu Shopifyssa (ei laskuteta automaattisesti)",
  "billing.howReturn": "Palaa ilmaiseen milloin tahansa tältä sivulta",
  "billing.howRedemptions":
    "Alennusten lunastukset lasketaan synkronoiduista Shopifyn automaattisista alennuksista",
  "billing.howUninstall": "Asennuksen poisto lopettaa uudet maksut heti",
  "billing.uninstall": "Puhtaan asennuksen poiston takuu",
  "billing.uninstallBody":
    "Kun poistat BundleStackin asennuksen, poistamme automaattisesti kaikki sovelluksen luomat alennussäännöt. Tarjousasetukset säilytetään hetken mahdollista uudelleenasennusta varten, ja ne poistetaan, kun Shopify lähettää kaupan tietojen poistopyynnön (48 tunnin kuluessa).",
  "billing.deleted": "✓ Kaikki BundleStackin automaattiset alennukset on poistettu",
  "billing.erased": "✓ Tarjoustiedot poistetaan Shopifyn shop/redact-webhookissa",
  "billing.openTheme": "Avaa teemaeditori",
  "billing.choose": "Valitse {plan}",
  "billing.downgrade": "Palaa ilmaiseen",
  "billing.currentBadge": "Nykyinen tilaus",
  "billing.freeCap":
    "Määräportaat, BOGO, ilmaiset lahjat, mix & match, tuotesivun lisämyynnit ja kupongit",
  "billing.proCap": "Pakettien rakentajat ja sähköpostituki",
  "billing.freeF0": "Rajoittamattomat määräporras-, BOGO- ja ilmaiset lahjatarjoukset",
  "billing.freeF1": "Mix & match tuotesivun osavalitsimella",
  "billing.freeF2": "Kassan alennuskoodit (kupongit)",
  "billing.freeF3": "Tuotesivun teemawidget ja kuvatunnisteet",
  "billing.freeF4": "Automaattinen Shopify-alennusten synkronointi",
  "billing.freeF5": "Kaupan kunnon seuranta",
  "billing.proF0": "Kaikki ilmaisesta",
  "billing.proF1": "Pakettien rakentajat",
  "billing.proF2": "Sähköpostiasiakastuki",
  "billing.proF3": "Sähköpostiasiakastuki",

  "support.title": "Tuki",
  "support.thanks":
    "Kiitos — viestisi on vastaanotettu. Jos vastausta tarvitaan, käytämme Shopify-henkilöstötilisi sähköpostia.",
  "support.account": "Shopify-tilisi",
  "support.store": "Kauppa: {shop}",
  "support.signedIn": "Kirjautuneena: {name}",
  "support.replies":
    "Vastaukset lähetetään Shopify-henkilöstötilisi sähköpostiin — samaan, jolla kirjaudut Shopifyn hallintaan.",
  "support.send": "Lähetä viesti",
  "support.subject": "Aihe",
  "support.subjectPh": "Lyhyt yhteenveto ongelmastasi",
  "support.message": "Viesti",
  "support.messagePh":
    "Sisällytä toistovaiheet, tarjouksen nimi ja mitä odotit tapahtuvan.",
  "support.privacyNote":
    "Älä sisällytä asiakkaiden nimiä, sähköposteja tai tilaustietoja. Käytämme Shopify-kirjautumissähköpostiasi seurantaan — erillistä tukiosoitetta ei tarvita.",
  "support.sendBtn": "Lähetä viesti",
  "support.locked":
    "Sähköpostiasiakastuki sisältyy Pro-tilaukseen hintaan $2/kk yhdessä pakettien rakentajien kanssa. Määräportaat, BOGO, ilmaiset lahjat, mix & match, tuotesivun lisämyynnit ja kupongit pysyvät ilmaisessa.",
  "support.faq": "Usein kysytyt",
  "support.faqDiscount": "Alennus ei näy kassalla?",
  "support.faqDiscountBody":
    " Varmista, että tarjous on Aktiivinen, tuote sisältyy ja ostoskorin määrä täyttää tason minimin.",
  "support.faqWidget": "Widget puuttuu?",
  "support.faqWidgetBody":
    " Teemaeditori → tuotemalli → lisää BundleStack-lohko. Tarkista Kaupan kunto koontinäytöltä.",
  "support.faqUninstall": "Poistatko asennuksen?",
  "support.faqUninstallBody":
    " Alennukset ja tarjoustiedot poistetaan automaattisesti, kun poistat sovelluksen asennuksen.",
  "support.required": "Aihe ja viesti ovat pakollisia.",
  "support.proOnly": "Asiakastuki sisältyy Pro-tilaukseen ($2/kk).",

  "connect.title": "Yhdistä tekoälyavustajat",
  "connect.planNote":
    "MCP sisältyy ilmaiseen määräportaille, BOGO:lle, ilmaisille lahjoille, mix & matchille, FBT:lle ja kupongeille. Pakettien rakentajat pysyvät Prossa.",
  "connect.urlHeading": "MCP-palvelimen URL",
  "connect.urlBody":
    "Lisää tämä etä-MCP-URL Claudeen, ChatGPT:hen tai Cursoriin. Yhteys on kaupakohtainen ja käyttää Shopify-kirjautumista tai tämän sivun tokenia.",
  "connect.shop": "Yhdistetty kauppa: {shop}",
  "connect.tokenHeading": "Yhteystoken",
  "connect.tokenBody":
    "Luo token sovelluksille, jotka käyttävät Bearer-otsaketta. Kopioi se nyt — BundleStack tallentaa vain tiivisteen.",
  "connect.tokenOnce": "Kopioi tämä token nyt. Sitä ei näytetä uudelleen.",
  "connect.tokenName": "Tokenin nimi",
  "connect.tokenNamePlaceholder": "Claude kannettavallani",
  "connect.createToken": "Luo token",
  "connect.oauthHeading": "Yhdistä Shopify-kirjautumisella",
  "connect.oauthBody":
    "Sovellukset, jotka tukevat etä-MCP OAuthia, voivat avata yllä olevan URL:n ja kirjautua sitten Shopifyn kautta. Tokenia ei tarvitse liittää.",
  "connect.stepClaude":
    "Claude: Asetukset → Liittimet → Lisää mukautettu liitin → liitä MCP-URL ja viimeistele Shopify-kirjautuminen.",
  "connect.stepChatgpt":
    "ChatGPT: Asetukset → Liittimet → lisää etä-MCP-palvelin yllä olevalla URL:lla.",
  "connect.stepCursor":
    "Cursor: lisää MCP-palvelin URL:lla ja tämän sivun Authorization Bearer -tokenilla.",
  "connect.toolsHeading": "Mitä avustajat voivat tehdä",
  "connect.toolsBody":
    "Avustajat voivat listata ja muokata tämän kaupan BundleStack-tarjouksia. Live-alennuksia muuttavat kirjoitukset pyytävät ensin vahvistusta.",
  "connect.toolsRead":
    "Luku: listaa ja hae tarjoukset, kampanjat ja kupongit; tilaus; kaupan kunto; synkronointitila.",
  "connect.toolsWrite":
    "Kirjoitus: luo tai päivitä määrä tarjoukset, BOGO, mix & match, ilmaiset lahjat, FBT ja kupongit; keskeytä tai aktivoi ne.",
  "connect.toolsPro": "Paketin rakentajan työkalut vaativat Pro-tilauksen.",
  "connect.connectedHeading": "Aktiiviset yhteydet",
  "connect.connectedEmpty": "Tekoälyavustajia ei ole vielä yhdistetty.",
  "connect.revoke": "Peruuta",
};

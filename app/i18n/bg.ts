import type { Messages } from "./en";

export const bg: Messages = {
  "nav.dashboard": "Табло",
  "nav.offers": "Оферти",
  "nav.promotions": "Промоции",
  "nav.coupons": "Купони",
  "nav.connect": "Свързване",
  "nav.billing": "Плащане",
  "nav.support": "Поддръжка",

  "footer.helpTrust": "Помощ и доверие",
  "footer.support": "Поддръжка",
  "footer.privacy": "Политика за поверителност",

  "common.loading": "Зареждане",
  "common.save": "Запази",
  "common.saving": "Запазване…",
  "common.cancel": "Отказ",
  "common.delete": "Изтрий",
  "common.create": "Създай",
  "common.edit": "Редактирай",
  "common.dismiss": "Затвори",
  "common.pro": "Pro",
  "common.free": "Безплатен",
  "common.tryToFix": "Опитай да поправиш",
  "common.fixing": "Поправяне…",
  "common.manage": "Управлявай",
  "common.view": "Преглед",
  "common.upgradeToPro": "Премини към Pro",
  "common.deleteAll": "Изтрий всички",
  "common.currentPlan": "Текущ план",
  "common.yes": "Да",
  "common.no": "Не",
  "common.actions": "Действия",

  "status.active": "Активна",
  "status.draft": "Чернова",
  "status.paused": "На пауза",
  "status.activeHelpOffer":
    "Офертата ще бъде активна и достъпна за клиентите.",
  "status.draftHelpOffer":
    "Офертата е запазена, но отстъпките още не са синхронизирани.",
  "status.pausedHelpOffer":
    "Офертата е на пауза и отстъпките ще бъдат премахнати.",
  "status.activeHelpPromo":
    "Офертата е видима за купувачите и се синхронизира с функцията за отстъпки на Shopify.",
  "status.draftHelpPromo":
    "Запазена в BundleStack, но още не се предлага на купувачите.",
  "status.pausedHelpPromo":
    "Скрита от купувачите, докато не я активирате отново.",
  "status.activeHelpCoupon":
    "Кодът е активен в Shopify и клиентите могат да го използват при плащане.",
  "status.draftHelpCoupon":
    "Запазен в BundleStack, но още не е синхронизиран с Shopify.",
  "status.pausedHelpCoupon":
    "Премахва кода за отстъпка в Shopify, докато не го активирате отново.",

  "dashboard.title": "Табло",
  "dashboard.offerLive": "Офертата ви е активна",
  "dashboard.customizeOffer": "Персонализиране",
  "dashboard.createOffer": "Създай оферта",
  "dashboard.showOnProductPages": "Покажи на страниците на продуктите",
  "dashboard.reportingPeriod": "Отчетен период: {range}",
  "dashboard.promotionsAndCoupons": "Промоции и купони",
  "dashboard.promotionsPaid":
    "Купи едно, вземи едно безплатно, подаръци, комбинирай, конструктори на пакети, често купувани заедно и кодове за отстъпка при плащане.",
  "dashboard.promotionsFree":
    "Включени са купи едно, вземи едно безплатно, подаръци, комбинирай, често купувани заедно и кодове за отстъпка при плащане. Купувачите избират всяка част от комбинацията на страницата на продукта. Конструкторите на пакети се отключват в плана Pro.",
  "dashboard.refreshStats": "Обнови статистиката за използвания",
  "dashboard.planLine": "Текущ план: ",
  "dashboard.perMonth": " · ${price}/мес.",
  "dashboard.freeTier": " · Безплатен план",
  "dashboard.viewBilling": "Виж данните за фактуриране",
  "dashboard.systemChecks": "Системни проверки",

  "metrics.activeOffers": "Активни оферти",
  "metrics.totalConfigured": "Общо настроени: {count}",
  "metrics.discountRedemptions": "Използвания на отстъпки",
  "metrics.redemptionsSynced": "Синхронизирано от автоматичните отстъпки на Shopify",
  "metrics.redemptionsEmpty": "Обновява се, когато купувачите използват вашите количествени нива",
  "metrics.storeHealth": "Състояние на магазина",
  "metrics.healthGood": "Добро",
  "metrics.healthAttention": "Изисква внимание",
  "metrics.healthCritical": "Нужно е действие",
  "metrics.allOperational": "Всички системи работят",
  "metrics.reviewChecks": "Прегледайте системните проверки по-долу",

  "setup.heading": "Направете го свое",
  "setup.subtitle":
    "Офертата по подразбиране вече работи при плащане. Първо сменете продуктите и процентите, после по желание покажете уиджета на страниците на продуктите.",
  "setup.changeProductsTitle": "Сменете продуктите и отстъпките",
  "setup.changeProductsBody":
    "Плащането вече прилага Купете 2 и спестете 10% и Купете 3 и спестете 15% за всеки продукт. Изберете конкретни продукти, сменете процентите или преминете към купи едно, вземи едно безплатно.",
  "setup.showWidgetTitle": "Покажете това на страниците на продуктите",
  "setup.showWidgetBody":
    "Плащането вече работи. Едно Запази в редактора на темата поставя уиджета над Добави в количката. Заглавието и цветовете са в настройките на блока.",
  "setup.confirmTitle": "Потвърдете на жив продукт",
  "setup.confirmBodyNamed":
    "След като запазите темата, отворете {title}. Същият уиджет трябва да се появи над Добави в количката.",
  "setup.confirmBody":
    "След като запазите темата, отворете който и да е продукт. Същият уиджет трябва да се появи над Добави в количката.",
  "setup.previewLive": "Преглед на жив продукт",
  "setup.createTitle": "Създайте оферта",
  "setup.createBody":
    "Задайте количествени нива Купете 2 / Купете 3 или оферта купи едно, вземи едно безплатно, след което задайте статус Активна.",
  "setup.showOffersTitle": "Покажете офертите на страниците на продуктите",
  "setup.showOffersBody":
    "Плащането работи, щом офертата е активна. Едно Запази в редактора на темата поставя уиджета на страниците на продуктите.",

  "theme.liveOnProductPages": "Видимо на страниците на продуктите",
  "theme.liveAtCheckout": "Количествените отстъпки работят при плащане",
  "theme.embedOn":
    "{name} е активен в публикуваната ви тема. Отстъпките при плащане и уиджетът на страницата на продукта са включени. Можете да сменяте продукти, проценти или цветове на уиджета по всяко време.",
  "theme.embedOff":
    "Купете 2 и спестете 10% и Купете 3 и спестете 15% вече се прилагат при плащане за всеки продукт. Купувачите не въвеждат код. Можете да сменяте продукти или проценти по всяко време.",
  "theme.optionalWidget":
    "По желание: покажете същата оферта на страниците на продуктите. Включете {name} в редактора на темата, задайте заглавие и цветове, после натиснете Запази.",
  "theme.previewNamedOn": "Преглед на {title} на страницата на продукта.",
  "theme.previewLiveWidget": "Преглед на живия уиджет на страницата на продукта.",
  "theme.previewNamedCheckout":
    "Преглед на {title} — това вече е отстъпката, която плащането ще приложи.",
  "theme.previewInsideApp":
    "Преглед в приложението. Плащането вече използва тези нива.",
  "theme.previewAria": "Примерни количествени оферти",
  "theme.openLiveProduct": "Отвори жив продукт",
  "theme.blockFallback": "Оферти на BundleStack",

  "health.activeOffers": "Активни оферти",
  "health.activeOffersOk": "Настроени активни оферти: {count}.",
  "health.activeOffersNone":
    "Няма активни оферти. Създайте една и задайте статус Активна.",
  "health.createOffer": "Създай оферта",
  "health.shopifyDiscounts": "Отстъпки в Shopify",
  "health.discountsOk": "Всички активни оферти имат свързани правила за отстъпки.",
  "health.discountsMissing":
    "Активни оферти без синхронизирани отстъпки: {count}.",
  "health.syncDiscounts": "Синхронизирай отстъпките",
  "health.verification": "Проверка на отстъпките",
  "health.verificationOk": "Всички правила за отстъпки са проверени в Shopify.",
  "health.verificationMissing": "Липсващи отстъпки в Shopify: {count}.",
  "health.recreate": "Създай отстъпките отново",
  "health.storefrontApi": "Storefront API",
  "health.storefrontOk": "Проксито на приложението е настроено на /apps/bundlestack/offers",
  "health.ok": "ок",
  "health.warning": "предупреждение",
  "health.error": "грешка",

  "offers.title": "Оферти",
  "offers.create": "Създай оферта",
  "offers.intro":
    "Количествените оферти и купи едно, вземи едно безплатно насърчават купувачите да купуват повече — синхронизират се автоматично като отстъпки в Shopify при плащане.",
  "offers.emptyHeading": "Все още няма оферти",
  "offers.emptyBody":
    'Създайте количествена оферта — напр. „Купете 2, спестете 10%“ — или оферта купи едно, вземи едно безплатно, после я задайте към продукти или колекции.',
  "offers.count": "{count} оферта",
  "offers.count_other": "{count} оферти",
  "offers.deleteAllTitle": "Да се изтрият ли всички оферти?",
  "offers.deleteAllA11y": "Потвърдете изтриването на всички оферти",
  "offers.deleteAllBody":
    "Това ще изтрие окончателно {count} оферти и ще премахне всички синхронизирани отстъпки в Shopify. Действието не може да се отмени.",
  "offers.edit": "Редактирай офертата",
  "offers.editTitle": "Редактирай офертата",
  "offers.createTitle": "Създай оферта",
  "offers.back": "← Назад към офертите",
  "offers.details": "Данни за офертата",
  "offers.name": "Име на офертата",
  "offers.namePlaceholder": "Оферта за количествена отстъпка",
  "offers.type": "Тип оферта",
  "offers.typeQuantity": "Количествена отстъпка",
  "offers.typeBogo": "Купи едно, вземи едно безплатно",
  "offers.products": "Продукти",
  "offers.productsHelp":
    "Приложете тази оферта към целия каталог, конкретни продукти или колекции. Офертите за колекции включват и продукти, добавени по-късно.",
  "offers.allProducts": "Всички продукти",
  "offers.allProductsBogo":
    "Купувачите получават безплатния артикул при всеки продукт, когато купят нужното количество.",
  "offers.allProductsQty":
    "Купувачите виждат нивата Купете 2 / Купете 3 на всяка страница на продукт.",
  "offers.specificProducts": "Конкретни продукти",
  "offers.collections": "Колекции",
  "offers.collectionsHelp":
    "Купувачите виждат тази оферта на всеки продукт в избраните колекции. Могат да комбинират различни продукти от тези колекции, за да достигнат Купете 2 или повече. Нови продукти, добавени по-късно, се включват автоматично.",
  "offers.browse": "Прегледай продукти",
  "offers.browseCollections": "Прегледай колекции",
  "offers.bogoSection": "Купи едно, вземи едно",
  "offers.tiersSection": "Количествени нива",
  "offers.bogoHelp":
    "Най-евтините съответстващи бройки са безплатни, когато купувачът купи нужното количество от същия продукт.",
  "offers.tiersHelp": "Задайте количествените нива и отстъпката, която да се приложи.",
  "offers.buy": "Купи",
  "offers.getFree": "Вземи безплатно",
  "offers.minQty": "Минимално количество",
  "offers.discount": "Отстъпка",
  "offers.removeTier": "Премахни ниво {n}",
  "offers.remove": "Премахни",
  "offers.addTier": "Добави ниво",
  "offers.summary": "Обобщение",
  "offers.deal": "Оферта",
  "offers.redemptions": "Използвания",
  "offers.discountsSynced": "Отстъпките са синхронизирани",
  "offers.status": "Статус",
  "offers.danger": "Опасна зона",
  "offers.dangerBody":
    "Изтрийте окончателно тази оферта и премахнете отстъпките ѝ в Shopify.",
  "offers.productCount": "{count} продукт",
  "offers.productCount_other": "{count} продукта",
  "offers.collectionCount": "{count} колекция",
  "offers.collectionCount_other": "{count} колекции",
  "offers.tierCount": "{count} ниво",
  "offers.tierCount_other": "{count} нива",
  "offers.tiersRedemptions":
    "{tiers} нива · {uses} използвания",
  "offers.syncedToShopify": " · синхронизирано с Shopify",
  "offers.buyPlusOff": "Купете {qty}+ → {off}",
  "offers.buyQty": "Купете {qty}+",
  "offers.pctOff": "{value}% отстъпка",
  "offers.amtOff": "${value} отстъпка",
  "offers.redemptionsCount": "{count} използвания",
  "offers.synced": "Синхронизирано с Shopify",
  "offers.notSynced": "Още не е синхронизирано",
  "offers.deleteConfirm":
    'Да се изтрие ли „{title}“? Синхронизираните отстъпки в Shopify ще бъдат премахнати.',
  "offers.mixed": "Смесено",
  "offers.percentage": "Процент",
  "offers.fixedAmount": "Фиксирана сума",
  "offers.bogo": "Купи едно, вземи едно",
  "offers.quantityBreak": "Количествено ниво",
  "offers.upToPct": "До {value}% отстъпка",
  "offers.upToAmt": "До ${value} отстъпка",

  "widget.look": "Външен вид на уиджета",
  "widget.lookHelp":
    "Заглавие и цветове на уиджета на страницата на продукта. Съобрази с темата използва бутоните и текста на магазина. Отстъпките при плащане остават същите.",
  "widget.presets": "Готови стилове",
  "widget.heading": "Заглавие",
  "widget.matchTheme": "Съобрази с темата",
  "widget.emerald": "Изумруд",
  "widget.navy": "Тъмносиньо",
  "widget.liveTheme":
    "Живите страници на продуктите използват цветовете на Добави в количката и текста от вашата тема. Прегледът по-долу е пример.",
  "widget.themeNote": "Цветовете следват живата тема.",
  "widget.preview": "Преглед",
  "widget.accent": "Акцент",
  "widget.background": "Фон",
  "widget.text": "Текст",
  "widget.selectedRow": "Избран ред",
  "widget.colorAria": "Цвят: {label}",
  "widget.layout": "Подредба на нивата",
  "widget.layoutHelp":
    "Показвайте количествените нива като вертикален списък, хоризонтален ред с пренасяне или мрежа от нива с еднаква ширина.",
  "widget.layoutStack": "Вертикален списък",
  "widget.layoutRow": "Хоризонтален ред",
  "widget.layoutWrap": "Хоризонтално пренасяне",
  "widget.previewQty": "Количество",
  "widget.previewAtc": "Добави в количката",
  "widget.placement": "Разположение",
  "widget.placementHelp":
    "Къде стои уиджетът на страницата на продукта. Под цената го оставя над избора на количество и Добави в количката.",
  "widget.placementTheme": "Позиция от редактора на темата",
  "widget.placementAfterPrice": "Под цената, над Добави в количката",
  "widget.placementBeforeAtc": "Точно над Добави в количката",
  "billing.switchFree": "Премини към Безплатен",
  "billing.changeInShopify": "Смени на {plan} в Shopify",
  "billing.upgradeTo": "Премини към {plan}",
  "billing.downgradeTo": "Понижи до {plan}",
  "billing.perMonth": "/ месец",
  "billing.cancelPaid": "Отмени платения абонамент",
  "billing.approvePending":
    "Одобрете плана {plan} ({price}/мес.) в Shopify, за да се активира фактурирането. Текущият ви план остава {current}, докато одобрението не приключи.",
  "billing.approveInShopify": "Одобри {plan} в Shopify",
  "billing.testMode":
    "За този магазин е включен тестов режим на фактуриране — таксите се показват като тестови абонаменти, докато не инсталирате приложението в жив магазин.",
  "billing.removeTheme": "Премахнете блока на темата:",

  "storefront.heading": "Купете повече, спестете повече",
  "storefront.buy": "Купете {qty}",
  "storefront.buyGetFree": "Купете {buy}, вземете {get} безплатно",
  "storefront.buySave": "Купете {qty}, спестете {saving}",
  "storefront.free": "Безплатно",
  "storefront.savePercent": "Спестете {value}%",
  "storefront.saveAmount": "Спестете {value}",
  "storefront.each": "бр.",
  "storefront.unitEach": "{price} бр.",

  "picker.search": "Търсене на продукти",
  "picker.searchCollections": "Търсене на колекции",
  "picker.empty":
    "Няма избрани продукти. Натиснете прегледай, за да изберете продукти за тази оферта.",
  "picker.emptyCollections":
    "Няма избрани колекции. Натиснете прегледай, за да изберете колекции за тази оферта.",
  "picker.included": "Включено в офертата",
  "picker.remove": "Премахни {title}",

  "table.recent": "Скорошни оферти",
  "table.empty": "Все още няма оферти. ",
  "table.createFirst": "Създайте първата си оферта",
  "table.offerName": "Име на офертата",
  "table.status": "Статус",
  "table.products": "Продукти",
  "table.discountType": "Тип отстъпка",
  "table.created": "Създадена",
  "table.redemptions": "Използвания",
  "table.edit": "Редактирай",
  "table.viewAll": "Виж всички оферти",

  "top.title": "Най-успешни оферти",
  "top.empty": "Създайте оферта, за да видите резултатите тук.",
  "top.uses": "{count} използвания",

  "chart.title": "Използвания на отстъпки във времето",
  "chart.empty":
    "Броят използвания ще се появи тук, когато купувачите използват вашите количествени нива.",
  "chart.aria": "Използвания на отстъпки за последните 30 дни",

  "promotions.title": "Промоции",
  "promotions.introPaid":
    "Увеличете стойността на поръчката отвъд количествените нива. Всеки тип се синхронизира автоматично с плащането — купувачите виждат офертата на страницата на продукта, след като запазите вграждането в темата.",
  "promotions.introFree":
    "Включени са купи едно, вземи едно безплатно, подаръци, комбинирай и често купувани заедно. Купувачите избират всяка част от комбинацията на страницата на продукта. Конструкторите на пакети се отключват в плана Pro.",
  "promotions.count": "{count} промоция",
  "promotions.count_other": "{count} промоции",
  "promotions.live": "{count} активни",
  "promotions.bogo": "Купи едно, вземи едно",
  "promotions.bogoShort": "Безплатно",
  "promotions.bogoDesc":
    "Купете X, вземете Y безплатно или с отстъпка — класическа количествена допълнителна продажба.",
  "promotions.bogoExample": "Купете 1, вземете 1 безплатно",
  "promotions.gifts": "Безплатни подаръци",
  "promotions.giftsShort": "Подаръци",
  "promotions.giftsDesc":
    "Наградете колички, които достигнат праг на сума или количество, с безплатен продукт.",
  "promotions.giftsExample": "Подарък над $50",
  "promotions.mix": "Комбинирай",
  "promotions.mixShort": "Микс",
  "promotions.mixDesc":
    "Когато купувачите изберат Купете 2 или повече, избират всяка част от избраните продукти или колекции. Отстъпката се прилага при плащане.",
  "promotions.mixExample": "Които и да е 3, 15% отстъпка",
  "promotions.builder": "Конструктор на пакети",
  "promotions.builderShort": "Конструктор",
  "promotions.builderDesc":
    "Многостъпкови комплекти с насоки (изберете основа, допълнения, екстри) с цена на пакета.",
  "promotions.builderExample": "Изберете комплект, спестете 10%",
  "promotions.fbt": "Често купувани заедно",
  "promotions.fbtShort": "Заедно",
  "promotions.fbtDesc":
    "Допълнителни продажби на страницата на продукта, които намаляват цената на допълващи артикули, купени заедно.",
  "promotions.fbtExample": "Допълнение с 10% отстъпка",
  "promotions.locked":
    "Този тип промоция е включен в плана {plan}. Текущият ви план е {current}.",
  "promotions.deleteConfirm":
    'Да се изтрие ли „{title}“? Действието не може да се отмени.',
  "promotions.synced": " · синхронизирано при плащане",
  "promotions.pending": " · синхронизацията с плащането чака",
  "promotions.newTitle": "Нова {label}",
  "promotions.details": "Данни за офертата",
  "promotions.name": "Име",
  "promotions.getProducts": "Продукти за получаване",
  "promotions.giftProducts": "Подаръчни продукти",
  "promotions.recommended": "Препоръчани продукти",
  "promotions.rules": "Правила",
  "promotions.buyQty": "Количество за покупка",
  "promotions.getQty": "Количество за получаване",
  "promotions.getDiscount": "Отстъпка за получаване",
  "promotions.free": "Безплатно",
  "promotions.pctOff": "Процентна отстъпка",
  "promotions.fixedOff": "Отстъпка с фиксирана сума",
  "promotions.discountValue": "Стойност на отстъпката",
  "promotions.sameProduct": "Същият продукт",
  "promotions.sameYes": "Да (същият продукт)",
  "promotions.sameNo": "Не (други продукти за получаване)",
  "promotions.minSubtotal": "Минимална междинна сума (USD)",
  "promotions.minQty": "Минимално количество",
  "promotions.giftQty": "Количество на подаръка",
  "promotions.autoAdd": "Автоматично добавяне на подарък",
  "promotions.autoNo": "Не — клиентът избира",
  "promotions.autoYes": "Да — добави автоматично",
  "promotions.minItems": "Минимален брой артикули",
  "promotions.discountType": "Тип отстъпка",
  "promotions.percentage": "Процент",
  "promotions.fixedAmount": "Фиксирана сума",
  "promotions.steps": "Стъпки",
  "promotions.bundleDiscountType": "Тип отстъпка на пакета",
  "promotions.headline": "Заглавие",
  "promotions.requireAll": "Изисквай всички препоръчани",
  "promotions.summaryBuyGet": "Купете {buy}, вземете {get} {deal}",
  "promotions.summaryGiftOver": "Подарък над ${amount}",
  "promotions.summaryGiftAt": "Подарък при {count}+ артикула",
  "promotions.summaryGift": "Подаръчна оферта",
  "promotions.summaryMix": "Които и да е {count}+ · {off}",
  "promotions.summaryBuilder": "{count} стъпки · {off}",
  "promotions.summaryFbt": "{count} допълнения · {off}",
  "promotions.back": "← Назад",
  "promotions.createTitle": "Създай {label}",
  "promotions.editTitle": "Редактирай {label}",
  "promotions.dealFree": "безплатно",
  "promotions.dealPct": "{value}% отстъпка",
  "promotions.dealAmt": "${value} отстъпка",
  "promotions.backTo": "← Назад към {label}",
  "promotions.allPromotions": "← Всички промоции",
  "promotions.syncHelp":
    "Активните оферти {label} се синхронизират с Shopify чрез функцията за отстъпки на BundleStack. {description}",
  "promotions.anchorProducts": "Основни продукти",
  "promotions.productsHelp": "Продукти, включени в тази промоция.",
  "promotions.mixTargeting": "Артикули за комбиниране",
  "promotions.mixTargetingHelp":
    "Купувачите избират всяка част от конкретни продукти, която и да е колекция или колекциите, които посочите.",
  "promotions.anyCollection": "Която и да е колекция",
  "promotions.anyCollectionHelp":
    "Купувачът избира колекция, към която принадлежи този продукт, после избира продукти от тази колекция.",
  "promotions.productsHelpGift":
    "Незадължителни квалифициращи продукти. Оставете празно, за да се прилага в целия магазин при достигане на праговете.",
  "promotions.productsHelpFbt":
    "Продукти, на които трябва да се появи допълнителната продажба често купувани заедно.",
  "promotions.getProductsHelp":
    "Продукти, които купувачът получава с отстъпка, когато е изпълнено условието за покупка.",
  "promotions.giftProductsHelp":
    "Продукти, които се дават, когато количката достигне прага.",
  "promotions.recommendedHelp":
    "Допълващи артикули с отстъпка при покупка с основен продукт.",
  "promotions.browseGet": "Прегледай продукти за получаване",
  "promotions.browseGift": "Прегледай подаръчни продукти",
  "promotions.browseRecommended": "Прегледай препоръчани продукти",
  "promotions.dangerBody": "Изтрийте окончателно тази оферта {label}.",
  "promotions.deleteOffer": "Изтрий офертата",
  "promotions.emptyTitle": "Все още няма {label}",
  "promotions.deleteAllTitle": "Да се изтрият ли всички оферти {label}?",
  "promotions.deleteAllA11y": "Потвърдете изтриването на всички оферти {label}",
  "promotions.deleteAllBody":
    "Това ще изтрие окончателно {count} оферти.",
  "promotions.defaultSteps":
    'Стъпки по подразбиране: „Изберете основа“ и „Добавете екстри“. Изборът на продукти за всяка стъпка ще се появи по-късно.',
  "promotions.newName": "Нова {label}",

  "coupons.title": "Купони",
  "coupons.locked":
    "Купоните са включени в плана {plan}. Текущият ви план е {current}.",
  "coupons.create": "Създай купон",
  "coupons.intro":
    "Кодове при плащане за процентна или фиксирана отстъпка. Купувачите въвеждат кода при плащане — това са кодове за отстъпка в Shopify, а не салда по подаръчни карти.",
  "coupons.emptyTitle": "Създайте първия си код",
  "coupons.emptyBody":
    "Изберете нещо, което купувачите ще запомнят, например SAVE10 за 10% отстъпка, или фиксирана сума като кредит при плащане.",
  "coupons.noCodes": "Все още няма кодове",
  "coupons.deleteAllTitle": "Да се изтрият ли всички купони?",
  "coupons.deleteAllA11y": "Потвърдете изтриването на всички купони",
  "coupons.deleteAllBody":
    "Това ще изтрие окончателно {count} купона и ще премахне синхронизираните кодове за отстъпка в Shopify.",
  "coupons.deleteConfirm":
    'Да се изтрие ли „{title}“ ({code})? Синхронизираният код за отстъпка в Shopify ще бъде премахнат.',
  "coupons.synced": "Синхронизирано с Shopify",
  "coupons.notSynced": "Още не е синхронизирано",
  "coupons.details": "Данни за купона",
  "coupons.name": "Име",
  "coupons.code": "Код",
  "coupons.discount": "Отстъпка",
  "coupons.type": "Тип",
  "coupons.pctOff": "Процентна отстъпка",
  "coupons.fixedOff": "Отстъпка с фиксирана сума",
  "coupons.limits": "Лимити и график",
  "coupons.usageLimit": "Общ лимит на използвания",
  "coupons.oncePer": "Веднъж на клиент",
  "coupons.starts": "Започва",
  "coupons.ends": "Приключва",
  "coupons.summary": "Обобщение",
  "coupons.usage": "Използване",
  "coupons.status": "Статус",
  "coupons.danger": "Опасна зона",
  "coupons.back": "← Назад към купоните",
  "coupons.createTitle": "Създай купон",
  "coupons.editTitle": "Редактирай купон",
  "coupons.discountHelp":
    "Процентните купони намаляват количката с процент. Купоните с фиксирана сума работят като кредит при плащане (синхронизирани като код за отстъпка в Shopify — не като салдо по подаръчна карта на Shopify).",
  "coupons.percent": "Процент",
  "coupons.amountUsd": "Сума (USD)",
  "coupons.unlimited": "Без ограничение",
  "coupons.usageTotal": "Общо {count}",
  "coupons.oncePerSuffix": " · веднъж на клиент",
  "coupons.dangerBody":
    "Изтрийте окончателно този купон и премахнете кода му за отстъпка в Shopify.",
  "coupons.namePlaceholder": "Лятна разпродажба",
  "coupons.defaultTitle": "Отстъпка за добре дошли",
  "coupons.lockedBanner":
    "Купоните са включени в плана {plan}. Текущият ви план е {current}.",

  "billing.title": "Фактуриране и деинсталиране",
  "billing.hosted":
    "Смяната на плана използва хостваната страница с планове на Shopify. Отворете Поддръжка по-долу, за да одобрите таксата от $2/месец в администрацията на Shopify.",
  "billing.intro":
    "Приложението е безплатно. Добавете поддръжка за клиенти за $2/месец, таксувана през Shopify на 30-дневен цикъл. Можете да откажете по всяко време.",
  "billing.current": "Текущ план",
  "billing.plan": "План",
  "billing.monthly": "Месечна цена",
  "billing.redemptions": "Използвания на отстъпки",
  "billing.subscription": "Абонамент в Shopify",
  "billing.active": "Активен: {name}",
  "billing.plans": "Ценови планове",
  "billing.plansIntro":
    "Безплатният план включва количествени отстъпки, купи едно вземи едно безплатно, подаръци, комбинирай, допълнителни продажби на страницата на продукта и купони. Планът Pro отключва конструктори на пакети и помощ по имейл — одобрете таксата от $2/месец в Shopify. Можете да се върнете към Безплатен по всяко време без повторна инсталация.",
  "billing.how": "Как работи фактурирането",
  "billing.howFree":
    "Безплатният план включва неограничени количествени оферти, купи едно вземи едно безплатно и подаръци, комбинирай, допълнителни продажби на страницата на продукта, купони, уиджет на темата и етикети на снимки, както и автоматични отстъпки в Shopify",
  "billing.howPro":
    "Pro струва $2/месец и добавя конструктори на пакети и поддръжка за клиенти по имейл — одобрете таксата в Shopify (не се таксува автоматично)",
  "billing.howReturn": "Върнете се към Безплатен по всяко време от тази страница",
  "billing.howRedemptions":
    "Използванията на отстъпки се броят от синхронизираните автоматични отстъпки в Shopify",
  "billing.howUninstall": "Деинсталирането спира новите такси веднага",
  "billing.uninstall": "Гаранция за чисто деинсталиране",
  "billing.uninstallBody":
    "Когато деинсталирате BundleStack, автоматично премахваме всички правила за отстъпки, създадени от приложението. Настройките на офертите се пазят за кратко при евентуална повторна инсталация, после се изтриват, когато Shopify изпрати заявка за изтриване на данните на магазина (в рамките на 48 часа).",
  "billing.deleted": "✓ Всички автоматични отстъпки на BundleStack са изтрити",
  "billing.erased":
    "✓ Данните за офертите се изтриват чрез webhook shop/redact на Shopify",
  "billing.openTheme": "Отвори редактора на темата",
  "billing.choose": "Избери {plan}",
  "billing.downgrade": "Върни се към Безплатен",
  "billing.currentBadge": "Текущ план",
  "billing.freeCap":
    "Количествени отстъпки, купи едно вземи едно безплатно, подаръци, комбинирай, допълнителни продажби на страницата на продукта и купони",
  "billing.proCap":
    "Конструктори на пакети и поддръжка по имейл",
  "billing.freeF0": "Неограничени количествени оферти, купи едно вземи едно безплатно и подаръци",
  "billing.freeF1": "Комбинирай с избор на части на страницата на продукта",
  "billing.freeF2": "Кодове за отстъпка при плащане (купони)",
  "billing.freeF3": "Уиджет на темата на страницата на продукта и етикети на снимки",
  "billing.freeF4": "Автоматична синхронизация на отстъпките в Shopify",
  "billing.freeF5": "Монитор на състоянието на магазина",
  "billing.proF0": "Всичко от Безплатен",
  "billing.proF1":
    "Конструктори на пакети",
  "billing.proF2": "Поддръжка за клиенти по имейл",
  "billing.proF3": "Поддръжка за клиенти по имейл",

  "support.title": "Поддръжка",
  "support.thanks":
    "Благодарим — съобщението ви е получено. Ако е нужен отговор, ще използваме имейла от вашия служебен акаунт в Shopify.",
  "support.account": "Вашият акаунт в Shopify",
  "support.store": "Магазин: {shop}",
  "support.signedIn": "Влезли сте като: {name}",
  "support.replies":
    "Отговорите отиват на имейла от вашия служебен акаунт в Shopify — същият, с който влизате в администрацията на Shopify.",
  "support.send": "Изпрати съобщение",
  "support.subject": "Тема",
  "support.subjectPh": "Кратко описание на проблема",
  "support.message": "Съобщение",
  "support.messagePh":
    "Посочете стъпки за възпроизвеждане, име на офертата и какво сте очаквали да се случи.",
  "support.privacyNote":
    "Не включвайте имена на клиенти, имейли или данни за поръчки. За последваща връзка използваме вашия имейл за вход в Shopify — отделен адрес за поддръжка не е нужен.",
  "support.sendBtn": "Изпрати съобщение",
  "support.locked":
    "Поддръжката за клиенти по имейл е включена в плана Pro за $2/месец заедно с конструкторите на пакети. Количествените отстъпки, купи едно вземи едно безплатно, подаръци, комбинирай, допълнителни продажби на страницата на продукта и купони остават в Безплатен.",
  "support.faq": "Чести въпроси",
  "support.faqDiscount": "Отстъпката не се прилага при плащане?",
  "support.faqDiscountBody":
    " Проверете дали офертата е Активна, продуктът е включен и количеството в количката достига минимума на нивото.",
  "support.faqWidget": "Липсва уиджетът?",
  "support.faqWidgetBody":
    " Редактор на темата → шаблон на продукта → добавете блока BundleStack. Проверете състоянието на магазина на Таблото.",
  "support.faqUninstall": "Деинсталирате?",
  "support.faqUninstallBody":
    " Отстъпките и данните за офертите се премахват автоматично, когато деинсталирате приложението.",
  "support.required": "Темата и съобщението са задължителни.",
  "support.proOnly":
    "Поддръжката за клиенти е включена в плана Pro ($2/месец).",

  "connect.title": "Свържете AI асистенти",
  "connect.planNote":
    "MCP е включен в Безплатен за количествени отстъпки, купи едно вземи едно безплатно, подаръци, комбинирай, често купувани заедно и купони. Конструкторите на пакети остават в Pro.",
  "connect.urlHeading": "URL на MCP сървъра",
  "connect.urlBody":
    "Добавете този отдалечен MCP URL в Claude, ChatGPT или Cursor. Връзката е ограничена до магазина и използва вход в Shopify или токен от тази страница.",
  "connect.shop": "Свързан магазин: {shop}",
  "connect.tokenHeading": "Токен за връзка",
  "connect.tokenBody":
    "Създайте токен за приложения, които използват заглавка Bearer. Копирайте го сега — BundleStack пази само хеш.",
  "connect.tokenOnce": "Копирайте този токен сега. Няма да бъде показан отново.",
  "connect.tokenName": "Име на токена",
  "connect.tokenNamePlaceholder": "Claude на моя лаптоп",
  "connect.createToken": "Създай токен",
  "connect.oauthHeading": "Свързване с вход в Shopify",
  "connect.oauthBody":
    "Приложения, които поддържат отдалечен MCP OAuth, могат да отворят URL адреса по-горе и да влязат чрез Shopify. Поставяне на токен не е нужно.",
  "connect.stepClaude":
    "Claude: Настройки → Конектори → Добави собствен конектор → поставете MCP URL и завършете входа в Shopify.",
  "connect.stepChatgpt":
    "ChatGPT: Настройки → Конектори → добавете отдалечен MCP сървър с URL адреса по-горе.",
  "connect.stepCursor":
    "Cursor: добавете MCP сървър с URL адреса и токена Authorization Bearer от тази страница.",
  "connect.toolsHeading": "Какво могат да правят асистентите",
  "connect.toolsBody":
    "Асистентите могат да преглеждат и редактират офертите на BundleStack в този магазин. Записите, които променят живи отстъпки, първо искат потвърждение.",
  "connect.toolsRead":
    "Четене: списък и детайли за оферти, промоции и купони; план; състояние на магазина; статус на синхронизация.",
  "connect.toolsWrite":
    "Запис: създаване или обновяване на количествени оферти, купи едно вземи едно безплатно, комбинирай, подаръци, често купувани заедно и купони; пауза или активиране.",
  "connect.toolsPro": "Инструментите на конструктора на пакети изискват плана Pro.",
  "connect.connectedHeading": "Активни връзки",
  "connect.connectedEmpty": "Все още няма свързани AI асистенти.",
  "connect.revoke": "Отмени",
};

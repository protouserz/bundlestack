import type { Messages } from "./en";

export const ru: Messages = {
  "nav.dashboard": "Панель",
  "nav.offers": "Предложения",
  "nav.promotions": "Акции",
  "nav.coupons": "Купоны",
  "nav.connect": "Подключить",
  "nav.billing": "Оплата",
  "nav.support": "Поддержка",

  "footer.helpTrust": "Помощь и доверие",
  "footer.support": "Поддержка",
  "footer.privacy": "Политика конфиденциальности",

  "common.loading": "Загрузка",
  "common.save": "Сохранить",
  "common.saving": "Сохранение…",
  "common.cancel": "Отмена",
  "common.delete": "Удалить",
  "common.create": "Создать",
  "common.edit": "Изменить",
  "common.dismiss": "Закрыть",
  "common.pro": "Pro",
  "common.free": "Бесплатный",
  "common.tryToFix": "Попробовать исправить",
  "common.fixing": "Исправление…",
  "common.manage": "Управлять",
  "common.view": "Просмотр",
  "common.upgradeToPro": "Перейти на Pro",
  "common.deleteAll": "Удалить все",
  "common.currentPlan": "Текущий план",
  "common.yes": "Да",
  "common.no": "Нет",
  "common.actions": "Действия",

  "status.active": "Активно",
  "status.draft": "Черновик",
  "status.paused": "Приостановлено",
  "status.activeHelpOffer":
    "Предложение будет активно и доступно покупателям.",
  "status.draftHelpOffer":
    "Предложение сохранено, но скидки ещё не синхронизированы.",
  "status.pausedHelpOffer":
    "Предложение приостановлено, скидки будут удалены.",
  "status.activeHelpPromo":
    "Предложение доступно покупателям и синхронизируется с функцией скидок Shopify.",
  "status.draftHelpPromo":
    "Сохранено в BundleStack, но ещё не предлагается покупателям.",
  "status.pausedHelpPromo":
    "Скрыто от покупателей, пока вы снова его не активируете.",
  "status.activeHelpCoupon":
    "Код активен в Shopify, покупатели могут применить его при оформлении заказа.",
  "status.draftHelpCoupon":
    "Сохранено в BundleStack, но ещё не синхронизировано с Shopify.",
  "status.pausedHelpCoupon":
    "Удаляет код скидки Shopify, пока вы снова его не активируете.",

  "dashboard.title": "Панель",
  "dashboard.offerLive": "Ваше предложение уже действует",
  "dashboard.customizeOffer": "Настроить предложение",
  "dashboard.createOffer": "Создать предложение",
  "dashboard.showOnProductPages": "Показывать на страницах товаров",
  "dashboard.reportingPeriod": "Отчётный период: {range}",
  "dashboard.promotionsAndCoupons": "Акции и купоны",
  "dashboard.promotionsPaid":
    "Купи один — второй бесплатно, подарки, микс и матч, конструкторы наборов, часто покупают вместе и коды скидок при оформлении заказа.",
  "dashboard.promotionsFree":
    "Включены купи один — второй бесплатно, подарки, микс и матч, часто покупают вместе и коды скидок при оформлении заказа. Покупатели выбирают каждую часть микс и матч на странице товара. Конструкторы наборов открываются в плане Pro.",
  "dashboard.refreshStats": "Обновить статистику применений",
  "dashboard.planLine": "Текущий план: ",
  "dashboard.perMonth": " · ${price}/мес.",
  "dashboard.freeTier": " · Бесплатный план",
  "dashboard.viewBilling": "Смотреть оплату",
  "dashboard.systemChecks": "Проверки системы",

  "metrics.activeOffers": "Активные предложения",
  "metrics.totalConfigured": "Всего настроено: {count}",
  "metrics.discountRedemptions": "Применения скидок",
  "metrics.redemptionsSynced": "Синхронизировано из автоматических скидок Shopify",
  "metrics.redemptionsEmpty": "Обновляется, когда покупатели используют ваши уровни набора",
  "metrics.storeHealth": "Состояние магазина",
  "metrics.healthGood": "Хорошо",
  "metrics.healthAttention": "Требует внимания",
  "metrics.healthCritical": "Нужно действие",
  "metrics.allOperational": "Все системы работают",
  "metrics.reviewChecks": "Проверьте проверки системы ниже",

  "setup.heading": "Настройте под себя",
  "setup.subtitle":
    "Предложение по умолчанию уже действует при оформлении заказа. Сначала измените товары и проценты, затем при желании покажите виджет на страницах товаров.",
  "setup.changeProductsTitle": "Изменить товары и скидки",
  "setup.changeProductsBody":
    "Оформление заказа уже применяет Купите 2 и сэкономьте 10% и Купите 3 и сэкономьте 15% на каждом товаре. Выберите конкретные товары, измените проценты или переключитесь на купи один — второй бесплатно.",
  "setup.showWidgetTitle": "Показать это на страницах товаров",
  "setup.showWidgetBody":
    "Оформление заказа уже работает. Одно Сохранить в редакторе темы ставит виджет над кнопкой В корзину. Заголовок и цвета — в настройках блока.",
  "setup.confirmTitle": "Проверить на живом товаре",
  "setup.confirmBodyNamed":
    "После сохранения темы откройте {title}. Тот же виджет должен появиться над кнопкой В корзину.",
  "setup.confirmBody":
    "После сохранения темы откройте любой товар. Тот же виджет должен появиться над кнопкой В корзину.",
  "setup.previewLive": "Предпросмотр на живом товаре",
  "setup.createTitle": "Создать предложение",
  "setup.createBody":
    "Задайте уровни Купите 2 / Купите 3 или акцию купи один — второй бесплатно, затем установите статус предложения Активно.",
  "setup.showOffersTitle": "Показать предложения на страницах товаров",
  "setup.showOffersBody":
    "Оформление заказа работает, когда предложение активно. Одно Сохранить в редакторе темы ставит виджет на страницы товаров.",

  "theme.liveOnProductPages": "Показывается на страницах товаров",
  "theme.liveAtCheckout": "Количественные скидки действуют при оформлении заказа",
  "theme.embedOn":
    "{name} активен в опубликованной теме. Скидки при оформлении заказа и виджет на странице товара включены. Товары, проценты и цвета виджета можно менять в любой момент.",
  "theme.embedOff":
    "Купите 2 и сэкономьте 10% и Купите 3 и сэкономьте 15% уже применяются при оформлении заказа на каждом товаре. Покупатели не вводят код. Товары или проценты можно менять в любой момент.",
  "theme.optionalWidget":
    "По желанию: покажите то же предложение на страницах товаров. Включите {name} в редакторе темы, задайте заголовок и цвета, затем нажмите Сохранить.",
  "theme.previewNamedOn": "Предпросмотр {title} на странице товара.",
  "theme.previewLiveWidget": "Предпросмотр живого виджета на странице товара.",
  "theme.previewNamedCheckout":
    "Предпросмотр {title} — это уже скидка, которую применит оформление заказа.",
  "theme.previewInsideApp":
    "Предпросмотр в приложении. Оформление заказа уже использует эти уровни.",
  "theme.previewAria": "Примеры количественных предложений",
  "theme.openLiveProduct": "Открыть живой товар",
  "theme.blockFallback": "Предложения BundleStack",

  "health.activeOffers": "Активные предложения",
  "health.activeOffersOk": "Настроено активных предложений: {count}.",
  "health.activeOffersNone":
    "Нет активных предложений. Создайте одно и установите статус Активно.",
  "health.createOffer": "Создать предложение",
  "health.shopifyDiscounts": "Скидки Shopify",
  "health.discountsOk": "У всех активных предложений есть связанные правила скидок.",
  "health.discountsMissing":
    "Активных предложений без синхронизированных скидок: {count}.",
  "health.syncDiscounts": "Синхронизировать скидки",
  "health.verification": "Проверка скидок",
  "health.verificationOk": "Все правила скидок проверены в Shopify.",
  "health.verificationMissing": "Отсутствующих скидок в Shopify: {count}.",
  "health.recreate": "Создать скидки заново",
  "health.storefrontApi": "Storefront API",
  "health.storefrontOk": "Прокси приложения настроен на /apps/bundlestack/offers",
  "health.ok": "ок",
  "health.warning": "предупреждение",
  "health.error": "ошибка",

  "offers.title": "Предложения",
  "offers.create": "Создать предложение",
  "offers.intro":
    "Количественные предложения и купи один — второй бесплатно побуждают покупателей брать больше — они автоматически синхронизируются как скидки Shopify при оформлении заказа.",
  "offers.emptyHeading": "Пока нет предложений",
  "offers.emptyBody":
    'Создайте количественное предложение — например «Купите 2, сэкономьте 10%» — или акцию купи один — второй бесплатно, затем назначьте его товарам или коллекциям.',
  "offers.count": "{count} предложение",
  "offers.count_other": "{count} предложений",
  "offers.deleteAllTitle": "Удалить все предложения?",
  "offers.deleteAllA11y": "Подтвердить удаление всех предложений",
  "offers.deleteAllBody":
    "Это навсегда удалит {count} предложений и все синхронизированные скидки Shopify. Это действие нельзя отменить.",
  "offers.edit": "Изменить предложение",
  "offers.editTitle": "Изменить предложение",
  "offers.createTitle": "Создать предложение",
  "offers.back": "← Назад к предложениям",
  "offers.details": "Сведения о предложении",
  "offers.name": "Название предложения",
  "offers.namePlaceholder": "Предложение количественной скидки",
  "offers.type": "Тип предложения",
  "offers.typeQuantity": "Количественная скидка",
  "offers.typeBogo": "Купи один — второй бесплатно",
  "offers.products": "Товары",
  "offers.productsHelp":
    "Примените это предложение ко всему каталогу, конкретным товарам или коллекциям. Предложения коллекций включают товары, добавленные позже.",
  "offers.allProducts": "Все товары",
  "offers.allProductsBogo":
    "Покупатели получают бесплатный товар на каждом товаре, когда покупают нужное количество.",
  "offers.allProductsQty":
    "Покупатели видят уровни Купите 2 / Купите 3 на каждой странице товара.",
  "offers.specificProducts": "Конкретные товары",
  "offers.collections": "Коллекции",
  "offers.collectionsHelp":
    "Покупатели видят это предложение на каждом товаре в выбранных коллекциях. Они могут смешивать разные товары из этих коллекций, чтобы набрать Купите 2 или больше. Новые товары, добавленные позже, включаются автоматически.",
  "offers.browse": "Обзор товаров",
  "offers.browseCollections": "Обзор коллекций",
  "offers.bogoSection": "Купи один — второй бесплатно",
  "offers.tiersSection": "Количественные уровни",
  "offers.bogoHelp":
    "Самые дешёвые подходящие единицы бесплатны, когда покупатель берёт нужное количество того же товара.",
  "offers.tiersHelp": "Задайте количественные уровни и скидку, которую нужно применить.",
  "offers.buy": "Купить",
  "offers.getFree": "Получить бесплатно",
  "offers.minQty": "Минимальное количество",
  "offers.discount": "Скидка",
  "offers.removeTier": "Удалить уровень {n}",
  "offers.remove": "Удалить",
  "offers.addTier": "Добавить уровень",
  "offers.summary": "Сводка",
  "offers.deal": "Предложение",
  "offers.redemptions": "Применения",
  "offers.discountsSynced": "Скидки синхронизированы",
  "offers.status": "Статус",
  "offers.danger": "Опасная зона",
  "offers.dangerBody":
    "Навсегда удалить это предложение и его скидки Shopify.",
  "offers.productCount": "{count} товар",
  "offers.productCount_other": "{count} товаров",
  "offers.collectionCount": "{count} коллекция",
  "offers.collectionCount_other": "{count} коллекций",
  "offers.tierCount": "{count} уровень",
  "offers.tierCount_other": "{count} уровней",
  "offers.tiersRedemptions":
    "{tiers} ур. · {uses} применений",
  "offers.syncedToShopify": " · синхронизировано с Shopify",
  "offers.buyPlusOff": "Купите {qty}+ → {off}",
  "offers.buyQty": "Купите {qty}+",
  "offers.pctOff": "скидка {value}%",
  "offers.amtOff": "скидка ${value}",
  "offers.redemptionsCount": "{count} применений",
  "offers.synced": "Синхронизировано с Shopify",
  "offers.notSynced": "Ещё не синхронизировано",
  "offers.deleteConfirm":
    'Удалить «{title}»? Синхронизированные скидки Shopify будут удалены.',
  "offers.mixed": "Смешанный",
  "offers.percentage": "Процент",
  "offers.fixedAmount": "Фиксированная сумма",
  "offers.bogo": "Купи один — второй бесплатно",
  "offers.quantityBreak": "Количественная скидка",
  "offers.upToPct": "До {value}% скидки",
  "offers.upToAmt": "До ${value} скидки",

  "widget.look": "Внешний вид виджета",
  "widget.lookHelp":
    "Заголовок и цвета виджета на странице товара. Сопоставить с темой использует кнопки и текст вашего магазина. Скидки при оформлении заказа остаются прежними.",
  "widget.presets": "Готовые стили",
  "widget.heading": "Заголовок",
  "widget.matchTheme": "Сопоставить с темой",
  "widget.emerald": "Изумрудный",
  "widget.navy": "Тёмно-синий",
  "widget.liveTheme":
    "Живые страницы товаров используют цвета кнопки В корзину и текста из вашей темы. Предпросмотр ниже — пример.",
  "widget.themeNote": "Цвета следуют живой теме.",
  "widget.preview": "Предпросмотр",
  "widget.accent": "Акцент",
  "widget.background": "Фон",
  "widget.text": "Текст",
  "widget.selectedRow": "Выбранная строка",
  "widget.colorAria": "Цвет: {label}",
  "widget.layout": "Макет уровней",
  "widget.layoutHelp":
    "Показывать количественные уровни вертикальным списком, горизонтальным рядом с переносом или сеткой равной ширины.",
  "widget.layoutStack": "Вертикальный список",
  "widget.layoutRow": "Горизонтальный ряд",
  "widget.layoutWrap": "Горизонтальный перенос",
  "widget.previewQty": "Количество",
  "widget.previewAtc": "В корзину",
  "widget.placement": "Расположение",
  "widget.placementHelp":
    "Где виджет стоит на странице товара. Под ценой он остаётся над выбором количества и кнопкой В корзину.",
  "widget.placementTheme": "Позиция из редактора темы",
  "widget.placementAfterPrice": "Под ценой, над В корзину",
  "widget.placementBeforeAtc": "Сразу над В корзину",
  "billing.switchFree": "Перейти на бесплатный",
  "billing.changeInShopify": "Сменить на {plan} в Shopify",
  "billing.upgradeTo": "Перейти на {plan}",
  "billing.downgradeTo": "Понизить до {plan}",
  "billing.perMonth": "/ месяц",
  "billing.cancelPaid": "Отменить платную подписку",
  "billing.approvePending":
    "Одобрите план {plan} ({price}/мес.) в Shopify, чтобы активировать оплату. Текущий план остаётся {current}, пока одобрение не завершится.",
  "billing.approveInShopify": "Одобрить {plan} в Shopify",
  "billing.testMode":
    "Для этого магазина включён тестовый режим оплаты — списания отображаются как тестовые подписки, пока вы не установите приложение в живом магазине.",
  "billing.removeTheme": "Удалить блок темы:",

  "storefront.heading": "Покупайте больше — экономьте больше",
  "storefront.buy": "Купите {qty}",
  "storefront.buyGetFree": "Купите {buy}, получите {get} бесплатно",
  "storefront.buySave": "Купите {qty}, сэкономьте {saving}",
  "storefront.free": "Бесплатно",
  "storefront.savePercent": "Скидка {value}%",
  "storefront.saveAmount": "Сэкономьте {value}",
  "storefront.each": "шт.",
  "storefront.unitEach": "{price} шт.",

  "picker.search": "Поиск товаров",
  "picker.searchCollections": "Поиск коллекций",
  "picker.empty":
    "Товары не выбраны. Нажмите обзор, чтобы выбрать товары для этого предложения.",
  "picker.emptyCollections":
    "Коллекции не выбраны. Нажмите обзор, чтобы выбрать коллекции для этого предложения.",
  "picker.included": "Включено в предложение",
  "picker.remove": "Удалить {title}",

  "table.recent": "Недавние предложения",
  "table.empty": "Пока нет предложений. ",
  "table.createFirst": "Создайте первое предложение",
  "table.offerName": "Название предложения",
  "table.status": "Статус",
  "table.products": "Товары",
  "table.discountType": "Тип скидки",
  "table.created": "Создано",
  "table.redemptions": "Применения",
  "table.edit": "Изменить",
  "table.viewAll": "Смотреть все предложения",

  "top.title": "Самые эффективные предложения",
  "top.empty": "Создайте предложение, чтобы увидеть здесь результаты.",
  "top.uses": "{count} использований",

  "chart.title": "Применения скидок во времени",
  "chart.empty":
    "Число применений появится здесь, когда покупатели используют ваши уровни набора.",
  "chart.aria": "Применения скидок за последние 30 дней",

  "promotions.title": "Акции",
  "promotions.introPaid":
    "Увеличьте сумму заказа сверх количественных скидок. Каждый тип автоматически синхронизируется с оформлением заказа — покупатели видят предложение на странице товара после сохранения встраивания темы.",
  "promotions.introFree":
    "Включены купи один — второй бесплатно, подарки, микс и матч и часто покупают вместе. Покупатели выбирают каждую часть микс и матч на странице товара. Конструкторы наборов открываются в плане Pro.",
  "promotions.count": "{count} акция",
  "promotions.count_other": "{count} акций",
  "promotions.live": "{count} активных",
  "promotions.bogo": "Купи один — второй бесплатно",
  "promotions.bogoShort": "Бесплатно",
  "promotions.bogoDesc":
    "Купите X, получите Y бесплатно или со скидкой — классический количественный апселл.",
  "promotions.bogoExample": "Купите 1, получите 1 бесплатно",
  "promotions.gifts": "Подарки",
  "promotions.giftsShort": "Подарки",
  "promotions.giftsDesc":
    "Награждайте корзины, достигшие порога суммы или количества, бесплатным товаром.",
  "promotions.giftsExample": "Подарок от $50",
  "promotions.mix": "Микс и матч",
  "promotions.mixShort": "Микс",
  "promotions.mixDesc":
    "Когда покупатель выбирает Купите 2 или больше, он выбирает каждую часть из выбранных товаров или коллекций. Скидка применяется при оформлении заказа.",
  "promotions.mixExample": "Любые 3, скидка 15%",
  "promotions.builder": "Конструктор наборов",
  "promotions.builderShort": "Конструктор",
  "promotions.builderDesc":
    "Пошаговые комплекты с подсказками (выберите основу, дополнения, доп. позиции) с ценой набора.",
  "promotions.builderExample": "Выберите комплект, сэкономьте 10%",
  "promotions.fbt": "Часто покупают вместе",
  "promotions.fbtShort": "Вместе",
  "promotions.fbtDesc":
    "Апселлы на странице товара, которые дают скидку на дополняющие товары, купленные вместе.",
  "promotions.fbtExample": "Дополнение со скидкой 10%",
  "promotions.locked":
    "Этот тип акции входит в план {plan}. Ваш текущий план — {current}.",
  "promotions.deleteConfirm":
    'Удалить «{title}»? Это действие нельзя отменить.',
  "promotions.synced": " · синхронизировано при оформлении заказа",
  "promotions.pending": " · синхронизация оформления заказа ожидается",
  "promotions.newTitle": "Новая {label}",
  "promotions.details": "Сведения о предложении",
  "promotions.name": "Название",
  "promotions.getProducts": "Товары к получению",
  "promotions.giftProducts": "Подарочные товары",
  "promotions.recommended": "Рекомендуемые товары",
  "promotions.rules": "Правила",
  "promotions.buyQty": "Количество к покупке",
  "promotions.getQty": "Количество к получению",
  "promotions.getDiscount": "Скидка к получению",
  "promotions.free": "Бесплатно",
  "promotions.pctOff": "Процентная скидка",
  "promotions.fixedOff": "Скидка фиксированной суммой",
  "promotions.discountValue": "Размер скидки",
  "promotions.sameProduct": "Тот же товар",
  "promotions.sameYes": "Да (тот же товар)",
  "promotions.sameNo": "Нет (другие товары к получению)",
  "promotions.minSubtotal": "Минимальная промежуточная сумма (USD)",
  "promotions.minQty": "Минимальное количество",
  "promotions.giftQty": "Количество подарка",
  "promotions.autoAdd": "Автоматически добавить подарок",
  "promotions.autoNo": "Нет — покупатель выбирает",
  "promotions.autoYes": "Да — добавить автоматически",
  "promotions.minItems": "Минимум позиций",
  "promotions.discountType": "Тип скидки",
  "promotions.percentage": "Процент",
  "promotions.fixedAmount": "Фиксированная сумма",
  "promotions.steps": "Шаги",
  "promotions.bundleDiscountType": "Тип скидки набора",
  "promotions.headline": "Заголовок",
  "promotions.requireAll": "Требовать все рекомендуемые",
  "promotions.summaryBuyGet": "Купите {buy}, получите {get} {deal}",
  "promotions.summaryGiftOver": "Подарок от ${amount}",
  "promotions.summaryGiftAt": "Подарок от {count} позиций",
  "promotions.summaryGift": "Подарочное предложение",
  "promotions.summaryMix": "Любые {count}+ · {off}",
  "promotions.summaryBuilder": "{count} шагов · {off}",
  "promotions.summaryFbt": "{count} апселлов · {off}",
  "promotions.back": "← Назад",
  "promotions.createTitle": "Создать {label}",
  "promotions.editTitle": "Изменить {label}",
  "promotions.dealFree": "бесплатно",
  "promotions.dealPct": "скидка {value}%",
  "promotions.dealAmt": "скидка ${value}",
  "promotions.backTo": "← Назад к {label}",
  "promotions.allPromotions": "← Все акции",
  "promotions.syncHelp":
    "Активные предложения {label} синхронизируются с Shopify через функцию скидок BundleStack. {description}",
  "promotions.anchorProducts": "Основные товары",
  "promotions.productsHelp": "Товары, включённые в эту акцию.",
  "promotions.mixTargeting": "Товары для микс и матч",
  "promotions.mixTargetingHelp":
    "Покупатели выбирают каждую часть из конкретных товаров, любой коллекции или коллекций, которые вы укажете.",
  "promotions.anyCollection": "Любая коллекция",
  "promotions.anyCollectionHelp":
    "Покупатель выбирает коллекцию, к которой относится этот товар, затем товары из этой коллекции.",
  "promotions.productsHelpGift":
    "Необязательные квалифицирующие товары. Оставьте пустым, чтобы применять ко всему магазину при достижении порогов.",
  "promotions.productsHelpFbt":
    "Товары, где должен появиться апселл часто покупают вместе.",
  "promotions.getProductsHelp":
    "Товары, которые покупатель получает со скидкой, когда выполнено условие покупки.",
  "promotions.giftProductsHelp":
    "Товары, которые выдаются, когда корзина достигает порога.",
  "promotions.recommendedHelp":
    "Дополняющие товары со скидкой при покупке с основным товаром.",
  "promotions.browseGet": "Обзор товаров к получению",
  "promotions.browseGift": "Обзор подарочных товаров",
  "promotions.browseRecommended": "Обзор рекомендуемых товаров",
  "promotions.dangerBody": "Навсегда удалить это предложение {label}.",
  "promotions.deleteOffer": "Удалить предложение",
  "promotions.emptyTitle": "Пока нет {label}",
  "promotions.deleteAllTitle": "Удалить все предложения {label}?",
  "promotions.deleteAllA11y": "Подтвердить удаление всех предложений {label}",
  "promotions.deleteAllBody":
    "Это навсегда удалит {count} предложений.",
  "promotions.defaultSteps":
    'Шаги по умолчанию: «Выберите основу» и «Добавьте доп. позиции». Выбор товаров на каждом шаге появится позже.',
  "promotions.newName": "Новая {label}",

  "coupons.title": "Купоны",
  "coupons.locked":
    "Купоны входят в план {plan}. Ваш текущий план — {current}.",
  "coupons.create": "Создать купон",
  "coupons.intro":
    "Коды при оформлении заказа на процентную или фиксированную скидку. Покупатели вводят код при оформлении — это коды скидок Shopify, а не остатки подарочных карт.",
  "coupons.emptyTitle": "Создайте первый код",
  "coupons.emptyBody":
    "Выберите то, что покупатели запомнят, например SAVE10 на скидку 10%, или фиксированную сумму как кредит при оформлении заказа.",
  "coupons.noCodes": "Пока нет кодов",
  "coupons.deleteAllTitle": "Удалить все купоны?",
  "coupons.deleteAllA11y": "Подтвердить удаление всех купонов",
  "coupons.deleteAllBody":
    "Это навсегда удалит {count} купонов и синхронизированные коды скидок Shopify.",
  "coupons.deleteConfirm":
    'Удалить «{title}» ({code})? Синхронизированный код скидки Shopify будет удалён.',
  "coupons.synced": "Синхронизировано с Shopify",
  "coupons.notSynced": "Ещё не синхронизировано",
  "coupons.details": "Сведения о купоне",
  "coupons.name": "Название",
  "coupons.code": "Код",
  "coupons.discount": "Скидка",
  "coupons.type": "Тип",
  "coupons.pctOff": "Процентная скидка",
  "coupons.fixedOff": "Скидка фиксированной суммой",
  "coupons.limits": "Лимиты и расписание",
  "coupons.usageLimit": "Общий лимит использований",
  "coupons.oncePer": "Один раз на покупателя",
  "coupons.starts": "Начинается",
  "coupons.ends": "Заканчивается",
  "coupons.summary": "Сводка",
  "coupons.usage": "Использование",
  "coupons.status": "Статус",
  "coupons.danger": "Опасная зона",
  "coupons.back": "← Назад к купонам",
  "coupons.createTitle": "Создать купон",
  "coupons.editTitle": "Изменить купон",
  "coupons.discountHelp":
    "Процентные купоны уменьшают корзину на процент. Купоны с фиксированной суммой работают как кредит при оформлении заказа (синхронизируются как код скидки Shopify — не как остаток подарочной карты Shopify).",
  "coupons.percent": "Процент",
  "coupons.amountUsd": "Сумма (USD)",
  "coupons.unlimited": "Без ограничений",
  "coupons.usageTotal": "Всего {count}",
  "coupons.oncePerSuffix": " · один раз на покупателя",
  "coupons.dangerBody":
    "Навсегда удалить этот купон и его код скидки Shopify.",
  "coupons.namePlaceholder": "Летняя распродажа",
  "coupons.defaultTitle": "Приветственная скидка",
  "coupons.lockedBanner":
    "Купоны входят в план {plan}. Ваш текущий план — {current}.",

  "billing.title": "Оплата и удаление",
  "billing.hosted":
    "Смена плана использует размещённую страницу планов Shopify. Откройте Поддержку ниже, чтобы одобрить списание $2/месяц в админке Shopify.",
  "billing.intro":
    "Приложение бесплатное. Добавьте поддержку клиентов за $2/месяц, списываемую через Shopify циклом 30 дней. Отменить можно в любой момент.",
  "billing.current": "Текущий план",
  "billing.plan": "План",
  "billing.monthly": "Месячная цена",
  "billing.redemptions": "Применения скидок",
  "billing.subscription": "Подписка Shopify",
  "billing.active": "Активна: {name}",
  "billing.plans": "Тарифные планы",
  "billing.plansIntro":
    "Бесплатный план включает количественные скидки, купи один — второй бесплатно, подарки, микс и матч, апселлы на странице товара и купоны. План Pro открывает конструкторы наборов и помощь по email — одобрите списание $2/месяц в Shopify. Вернуться на бесплатный план можно в любой момент без переустановки.",
  "billing.how": "Как работает оплата",
  "billing.howFree":
    "Бесплатный план включает неограниченные количественные предложения, купи один — второй бесплатно и подарки, микс и матч, апселлы на странице товара, купоны, виджет темы и метки на фото, а также автоматические скидки Shopify",
  "billing.howPro":
    "Pro стоит $2/месяц и добавляет конструкторы наборов и поддержку клиентов по email — одобрите списание в Shopify (автоматически не списывается)",
  "billing.howReturn": "Вернуться на бесплатный план можно в любой момент с этой страницы",
  "billing.howRedemptions":
    "Применения скидок считаются по синхронизированным автоматическим скидкам Shopify",
  "billing.howUninstall": "Удаление сразу останавливает новые списания",
  "billing.uninstall": "Гарантия чистого удаления",
  "billing.uninstallBody":
    "Когда вы удаляете BundleStack, мы автоматически снимаем все правила скидок, созданные приложением. Настройки предложений хранятся недолго на случай повторной установки, затем удаляются, когда Shopify отправляет запрос на стирание данных магазина (в течение 48 часов).",
  "billing.deleted": "✓ Все автоматические скидки BundleStack удалены",
  "billing.erased":
    "✓ Данные предложений стираются вебхуком shop/redact Shopify",
  "billing.openTheme": "Открыть редактор темы",
  "billing.choose": "Выбрать {plan}",
  "billing.downgrade": "Вернуться на бесплатный",
  "billing.currentBadge": "Текущий план",
  "billing.freeCap":
    "Количественные скидки, купи один — второй бесплатно, подарки, микс и матч, апселлы на странице товара и купоны",
  "billing.proCap":
    "Конструкторы наборов и поддержка по email",
  "billing.freeF0": "Неограниченные количественные предложения, купи один — второй бесплатно и подарки",
  "billing.freeF1": "Микс и матч с выбором частей на странице товара",
  "billing.freeF2": "Коды скидок при оформлении заказа (купоны)",
  "billing.freeF3": "Виджет темы на странице товара и метки на фото",
  "billing.freeF4": "Автоматическая синхронизация скидок Shopify",
  "billing.freeF5": "Монитор состояния магазина",
  "billing.proF0": "Всё из бесплатного плана",
  "billing.proF1":
    "Конструкторы наборов",
  "billing.proF2": "Поддержка клиентов по email",
  "billing.proF3": "Поддержка клиентов по email",

  "support.title": "Поддержка",
  "support.thanks":
    "Спасибо — ваше сообщение получено. Если нужен ответ, мы используем email из вашей учётной записи сотрудника Shopify.",
  "support.account": "Ваша учётная запись Shopify",
  "support.store": "Магазин: {shop}",
  "support.signedIn": "Вы вошли как: {name}",
  "support.replies":
    "Ответы приходят на email из вашей учётной записи сотрудника Shopify — тот же, которым вы входите в админку Shopify.",
  "support.send": "Отправить сообщение",
  "support.subject": "Тема",
  "support.subjectPh": "Краткое описание проблемы",
  "support.message": "Сообщение",
  "support.messagePh":
    "Укажите шаги воспроизведения, название предложения и что вы ожидали.",
  "support.privacyNote":
    "Не указывайте имена покупателей, email или детали заказов. Для связи мы используем ваш email входа в Shopify — отдельный адрес поддержки не нужен.",
  "support.sendBtn": "Отправить сообщение",
  "support.locked":
    "Поддержка клиентов по email входит в план Pro за $2/месяц вместе с конструкторами наборов. Количественные скидки, купи один — второй бесплатно, подарки, микс и матч, апселлы на странице товара и купоны остаются в бесплатном плане.",
  "support.faq": "Частые вопросы",
  "support.faqDiscount": "Скидка не применяется при оформлении заказа?",
  "support.faqDiscountBody":
    " Проверьте, что предложение Активно, товар включён, а количество в корзине достигает минимума уровня.",
  "support.faqWidget": "Нет виджета?",
  "support.faqWidgetBody":
    " Редактор темы → шаблон товара → добавьте блок BundleStack. Проверьте состояние магазина на Панели.",
  "support.faqUninstall": "Удаляете приложение?",
  "support.faqUninstallBody":
    " Скидки и данные предложений удаляются автоматически при удалении приложения.",
  "support.required": "Тема и сообщение обязательны.",
  "support.proOnly":
    "Поддержка клиентов входит в план Pro ($2/месяц).",

  "connect.title": "Подключить ИИ-ассистентов",
  "connect.planNote":
    "MCP входит в бесплатный план для количественных скидок, купи один — второй бесплатно, подарков, микс и матч, часто покупают вместе и купонов. Конструкторы наборов остаются в Pro.",
  "connect.urlHeading": "URL сервера MCP",
  "connect.urlBody":
    "Добавьте этот удалённый URL MCP в Claude, ChatGPT или Cursor. Подключение привязано к магазину и использует вход Shopify или токен с этой страницы.",
  "connect.shop": "Подключённый магазин: {shop}",
  "connect.tokenHeading": "Токен подключения",
  "connect.tokenBody":
    "Создайте токен для приложений, которые используют заголовок Bearer. Скопируйте его сейчас — BundleStack хранит только хеш.",
  "connect.tokenOnce": "Скопируйте этот токен сейчас. Он больше не будет показан.",
  "connect.tokenName": "Название токена",
  "connect.tokenNamePlaceholder": "Claude на моём ноутбуке",
  "connect.createToken": "Создать токен",
  "connect.oauthHeading": "Подключить входом Shopify",
  "connect.oauthBody":
    "Приложения с поддержкой удалённого MCP OAuth могут открыть URL выше и войти через Shopify. Вставлять токен не нужно.",
  "connect.stepClaude":
    "Claude: Настройки → Коннекторы → Добавить свой коннектор → вставьте URL MCP и завершите вход Shopify.",
  "connect.stepChatgpt":
    "ChatGPT: Настройки → Коннекторы → добавьте удалённый сервер MCP с URL выше.",
  "connect.stepCursor":
    "Cursor: добавьте сервер MCP с URL и токеном Authorization Bearer с этой страницы.",
  "connect.toolsHeading": "Что могут делать ассистенты",
  "connect.toolsBody":
    "Ассистенты могут просматривать и редактировать предложения BundleStack этого магазина. Записи, меняющие живые скидки, сначала запрашивают подтверждение.",
  "connect.toolsRead":
    "Чтение: список и детали предложений, акций и купонов; план; состояние магазина; статус синхронизации.",
  "connect.toolsWrite":
    "Запись: создать или обновить количественные предложения, купи один — второй бесплатно, микс и матч, подарки, часто покупают вместе и купоны; приостановить или активировать их.",
  "connect.toolsPro": "Инструменты конструктора наборов требуют план Pro.",
  "connect.connectedHeading": "Активные подключения",
  "connect.connectedEmpty": "Пока нет подключённых ИИ-ассистентов.",
  "connect.revoke": "Отозвать",
};

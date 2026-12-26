import type { Messages } from "./en";

export const fr: Messages = {
  "nav.dashboard": "Tableau de bord",
  "nav.offers": "Offres",
  "nav.promotions": "Promotions",
  "nav.coupons": "Coupons",
  "nav.connect": "Connecter",
  "nav.billing": "Facturation",
  "nav.support": "Assistance",

  "footer.helpTrust": "Aide et confiance",
  "footer.support": "Assistance",
  "footer.privacy": "Politique de confidentialité",

  "common.loading": "Chargement",
  "common.save": "Enregistrer",
  "common.saving": "Enregistrement…",
  "common.cancel": "Annuler",
  "common.delete": "Supprimer",
  "common.create": "Créer",
  "common.edit": "Modifier",
  "common.dismiss": "Ignorer",
  "common.pro": "Pro",
  "common.free": "Gratuit",
  "common.tryToFix": "Essayer de corriger",
  "common.fixing": "Correction…",
  "common.manage": "Gérer",
  "common.view": "Voir",
  "common.upgradeToPro": "Passer à Pro",
  "common.deleteAll": "Tout supprimer",
  "common.currentPlan": "Formule actuelle",
  "common.yes": "Oui",
  "common.no": "Non",
  "common.actions": "Actions",

  "status.active": "Active",
  "status.draft": "Brouillon",
  "status.paused": "En pause",
  "status.activeHelpOffer":
    "L’offre sera active et disponible pour les clients.",
  "status.draftHelpOffer":
    "L’offre est enregistrée, mais les remises ne sont pas encore synchronisées.",
  "status.pausedHelpOffer":
    "L’offre est en pause et les remises seront retirées.",
  "status.activeHelpPromo":
    "L’offre est visible pour les acheteurs et se synchronise avec la fonction de remise Shopify.",
  "status.draftHelpPromo":
    "Enregistrée dans BundleStack, mais pas encore proposée aux acheteurs.",
  "status.pausedHelpPromo":
    "Masquée pour les acheteurs jusqu’à ce que vous la réactiviez.",
  "status.activeHelpCoupon":
    "Le code est actif dans Shopify et les clients peuvent l’utiliser au paiement.",
  "status.draftHelpCoupon":
    "Enregistré dans BundleStack, mais pas encore synchronisé avec Shopify.",
  "status.pausedHelpCoupon":
    "Retire le code de remise Shopify jusqu’à ce que vous le réactiviez.",

  "dashboard.title": "Tableau de bord",
  "dashboard.offerLive": "Votre offre est en ligne",
  "dashboard.customizeOffer": "Personnaliser l’offre",
  "dashboard.createOffer": "Créer une offre",
  "dashboard.showOnProductPages": "Afficher sur les pages produit",
  "dashboard.reportingPeriod": "Période du rapport : {range}",
  "dashboard.promotionsAndCoupons": "Promotions et coupons",
  "dashboard.promotionsPaid":
    "1 acheté = 1 offert, cadeaux, mix and match, créateurs de lots, souvent achetés ensemble et codes de remise au paiement.",
  "dashboard.promotionsFree":
    "1 acheté = 1 offert, cadeaux, mix and match, souvent achetés ensemble et codes de remise au paiement sont inclus. Les acheteurs choisissent chaque pièce du mix and match sur la page produit. Les créateurs de lots se débloquent avec Pro.",
  "dashboard.refreshStats": "Actualiser les utilisations",
  "dashboard.planLine": "Formule actuelle : ",
  "dashboard.perMonth": " · ${price}/mois",
  "dashboard.freeTier": " · Formule gratuite",
  "dashboard.viewBilling": "Voir la facturation",
  "dashboard.systemChecks": "Contrôles système",

  "metrics.activeOffers": "Offres actives",
  "metrics.totalConfigured": "{count} configurée(s) au total",
  "metrics.discountRedemptions": "Utilisations de remise",
  "metrics.redemptionsSynced": "Synchronisées depuis les remises automatiques Shopify",
  "metrics.redemptionsEmpty": "Se met à jour lorsque les acheteurs utilisent vos paliers",
  "metrics.storeHealth": "Santé de la boutique",
  "metrics.healthGood": "Bon",
  "metrics.healthAttention": "À surveiller",
  "metrics.healthCritical": "Action requise",
  "metrics.allOperational": "Tous les systèmes fonctionnent",
  "metrics.reviewChecks": "Consultez les contrôles ci-dessous",

  "setup.heading": "Faites-la vôtre",
  "setup.subtitle":
    "L’offre par défaut s’applique déjà au paiement. Modifiez d’abord les produits et les pourcentages, puis affichez éventuellement le widget sur les pages produit.",
  "setup.changeProductsTitle": "Modifier les produits et les remises",
  "setup.changeProductsBody":
    "Le paiement applique déjà Achetez 2, économisez 10 % et Achetez 3, économisez 15 % sur chaque produit. Choisissez des produits, changez les pourcentages ou passez à 1 acheté = 1 offert.",
  "setup.showWidgetTitle": "Afficher ceci sur les pages produit",
  "setup.showWidgetBody":
    "Le paiement fonctionne déjà. Un Enregistrer dans l’éditeur de thème place le widget au-dessus de Ajouter au panier. Le titre et les couleurs se trouvent dans les paramètres du bloc.",
  "setup.confirmTitle": "Vérifier sur un produit en ligne",
  "setup.confirmBodyNamed":
    "Après avoir enregistré le thème, ouvrez {title}. Le même widget devrait apparaître au-dessus de Ajouter au panier.",
  "setup.confirmBody":
    "Après avoir enregistré le thème, ouvrez n’importe quel produit. Le même widget devrait apparaître au-dessus de Ajouter au panier.",
  "setup.previewLive": "Aperçu sur un produit en ligne",
  "setup.createTitle": "Créer une offre",
  "setup.createBody":
    "Définissez des paliers Achetez 2 / Achetez 3 ou une offre 1 acheté = 1 offert, puis passez l’offre en Active.",
  "setup.showOffersTitle": "Afficher les offres sur les pages produit",
  "setup.showOffersBody":
    "Le paiement fonctionne dès qu’une offre est active. Un Enregistrer dans l’éditeur de thème place le widget sur les pages produit.",

  "theme.liveOnProductPages": "Visible sur les pages produit",
  "theme.liveAtCheckout": "Les paliers de quantité s’appliquent au paiement",
  "theme.embedOn":
    "{name} est actif sur votre thème publié. Les remises au paiement et le widget de page produit sont tous deux activés. Modifiez les produits, les pourcentages ou les couleurs du widget à tout moment.",
  "theme.embedOff":
    "Achetez 2, économisez 10 % et Achetez 3, économisez 15 % s’appliquent déjà au paiement sur chaque produit. Les acheteurs n’ont pas à saisir de code. Modifiez les produits ou les pourcentages à tout moment.",
  "theme.optionalWidget":
    "Facultatif : affichez la même offre sur les pages produit. Activez {name} dans l’éditeur de thème pour définir le titre et les couleurs, puis cliquez sur Enregistrer.",
  "theme.previewNamedOn": "Aperçu de {title} sur une page produit.",
  "theme.previewLiveWidget": "Aperçu du widget de page produit en ligne.",
  "theme.previewNamedCheckout":
    "Aperçu de {title} — c’est déjà ce que le paiement appliquera.",
  "theme.previewInsideApp":
    "Aperçu dans l’application. Le paiement utilise déjà ces paliers.",
  "theme.previewAria": "Exemple d’offres par quantité",
  "theme.openLiveProduct": "Ouvrir le produit en ligne",
  "theme.blockFallback": "Offres BundleStack",

  "health.activeOffers": "Offres actives",
  "health.activeOffersOk": "{count} offre(s) active(s) configurée(s).",
  "health.activeOffersNone":
    "Aucune offre active. Créez-en une et définissez le statut sur Active.",
  "health.createOffer": "Créer une offre",
  "health.shopifyDiscounts": "Remises Shopify",
  "health.discountsOk": "Toutes les offres actives ont des règles de remise liées.",
  "health.discountsMissing":
    "{count} offre(s) active(s) sans remises synchronisées.",
  "health.syncDiscounts": "Synchroniser les remises",
  "health.verification": "Vérification des remises",
  "health.verificationOk": "Toutes les règles de remise sont vérifiées dans Shopify.",
  "health.verificationMissing": "{count} remise(s) manquante(s) dans Shopify.",
  "health.recreate": "Recréer les remises",
  "health.storefrontApi": "API de la boutique",
  "health.storefrontOk": "Proxy d’application configuré sur /apps/bundlestack/offers",
  "health.ok": "ok",
  "health.warning": "avertissement",
  "health.error": "erreur",

  "offers.title": "Offres",
  "offers.create": "Créer une offre",
  "offers.intro":
    "Les offres par quantité et 1 acheté = 1 offert incitent à acheter davantage — elles se synchronisent automatiquement comme remises Shopify au paiement.",
  "offers.emptyHeading": "Aucune offre pour le moment",
  "offers.emptyBody":
    "Créez une offre par quantité — par ex. « Achetez 2, économisez 10 % » — ou une offre 1 acheté = 1 offert, puis attribuez-la à des produits ou des collections.",
  "offers.count": "{count} offre",
  "offers.count_other": "{count} offres",
  "offers.deleteAllTitle": "Supprimer toutes les offres ?",
  "offers.deleteAllA11y": "Confirmer la suppression de toutes les offres",
  "offers.deleteAllBody":
    "Cette action supprimera définitivement {count} offre(s) et retirera toutes les remises Shopify synchronisées. Elle est irréversible.",
  "offers.edit": "Modifier l’offre",
  "offers.editTitle": "Modifier l’offre",
  "offers.createTitle": "Créer une offre",
  "offers.back": "← Retour aux offres",
  "offers.details": "Détails de l’offre",
  "offers.name": "Nom de l’offre",
  "offers.namePlaceholder": "Offre de remise par volume",
  "offers.type": "Type d’offre",
  "offers.typeQuantity": "Remise par quantité",
  "offers.typeBogo": "1 acheté = 1 offert",
  "offers.products": "Produits",
  "offers.productsHelp":
    "Appliquez cette offre à tout le catalogue, à des produits précis ou à des collections. Les offres de collection incluent les produits ajoutés plus tard.",
  "offers.allProducts": "Tous les produits",
  "offers.allProductsBogo":
    "Les acheteurs reçoivent l’article offert sur chaque produit lorsqu’ils achètent la quantité requise.",
  "offers.allProductsQty":
    "Les acheteurs voient les paliers Achetez 2 / Achetez 3 sur chaque page produit.",
  "offers.specificProducts": "Produits précis",
  "offers.collections": "Collections",
  "offers.collectionsHelp":
    "Les acheteurs voient cette offre sur chaque produit des collections sélectionnées. Ils peuvent mixer différents produits de ces collections pour atteindre Achetez 2 ou plus. Les nouveaux produits ajoutés plus tard sont inclus automatiquement.",
  "offers.browse": "Parcourir les produits",
  "offers.browseCollections": "Parcourir les collections",
  "offers.bogoSection": "1 acheté = 1 offert",
  "offers.tiersSection": "Paliers de quantité",
  "offers.bogoHelp":
    "Les unités correspondantes les moins chères sont offertes dès que l’acheteur atteint la quantité requise du même produit.",
  "offers.tiersHelp": "Définissez les paliers de quantité et la remise à appliquer.",
  "offers.buy": "Achetez",
  "offers.getFree": "Recevez gratuitement",
  "offers.minQty": "Quantité minimale",
  "offers.discount": "Remise",
  "offers.removeTier": "Retirer le palier {n}",
  "offers.remove": "Retirer",
  "offers.addTier": "Ajouter un palier",
  "offers.summary": "Résumé",
  "offers.deal": "Offre",
  "offers.redemptions": "Utilisations",
  "offers.discountsSynced": "Remises synchronisées",
  "offers.status": "Statut",
  "offers.danger": "Zone de danger",
  "offers.dangerBody":
    "Supprimez définitivement cette offre et retirez ses remises Shopify.",
  "offers.productCount": "{count} produit",
  "offers.productCount_other": "{count} produits",
  "offers.collectionCount": "{count} collection",
  "offers.collectionCount_other": "{count} collections",
  "offers.tierCount": "{count} palier",
  "offers.tierCount_other": "{count} paliers",
  "offers.tiersRedemptions":
    "{tiers} palier(s) · {uses} utilisations",
  "offers.syncedToShopify": " · synchronisé avec Shopify",
  "offers.buyPlusOff": "Achetez {qty}+ → {off}",
  "offers.buyQty": "Achetez {qty}+",
  "offers.pctOff": "{value} % de remise",
  "offers.amtOff": "${value} de remise",
  "offers.redemptionsCount": "{count} utilisations",
  "offers.synced": "Synchronisé avec Shopify",
  "offers.notSynced": "Pas encore synchronisé",
  "offers.deleteConfirm":
    "Supprimer « {title} » ? Les remises Shopify synchronisées seront retirées.",
  "offers.mixed": "Mixte",
  "offers.percentage": "Pourcentage",
  "offers.fixedAmount": "Montant fixe",
  "offers.bogo": "1+1",
  "offers.quantityBreak": "Palier de quantité",
  "offers.upToPct": "Jusqu’à {value} % de remise",
  "offers.upToAmt": "Jusqu’à ${value} de remise",

  "widget.look": "Apparence du widget",
  "widget.lookHelp":
    "Titre et couleurs du widget de page produit. Suivre le thème reprend les boutons et le texte de votre boutique. Les remises au paiement restent identiques.",
  "widget.presets": "Styles prédéfinis",
  "widget.heading": "Titre",
  "widget.matchTheme": "Suivre le thème",
  "widget.emerald": "Émeraude",
  "widget.navy": "Bleu marine",
  "widget.liveTheme":
    "Les pages produit en ligne utilisent les couleurs Ajouter au panier et le texte de votre thème. L’aperçu ci-dessous est un exemple.",
  "widget.themeNote": "Les couleurs suivent votre thème en ligne.",
  "widget.preview": "Aperçu",
  "widget.accent": "Accent",
  "widget.background": "Arrière-plan",
  "widget.text": "Texte",
  "widget.selectedRow": "Ligne sélectionnée",
  "widget.colorAria": "Couleur {label}",
  "widget.layout": "Disposition des paliers",
  "widget.layoutHelp":
    "Affichez les paliers de quantité en liste verticale, en rangée horizontale qui passe à la ligne, ou en grille de paliers de même largeur.",
  "widget.layoutStack": "Liste verticale",
  "widget.layoutRow": "Rangée horizontale",
  "widget.layoutWrap": "Retour à la ligne horizontal",
  "widget.previewQty": "Quantité",
  "widget.previewAtc": "Ajouter au panier",
  "widget.placement": "Emplacement",
  "widget.placementHelp":
    "Où le widget apparaît sur la page produit. Sous le prix le place au-dessus du sélecteur de quantité et de Ajouter au panier.",
  "widget.placementTheme": "Position de l’éditeur de thème",
  "widget.placementAfterPrice": "Sous le prix, au-dessus de Ajouter au panier",
  "widget.placementBeforeAtc": "Juste au-dessus de Ajouter au panier",
  "billing.switchFree": "Passer à Gratuit",
  "billing.changeInShopify": "Passer à {plan} dans Shopify",
  "billing.upgradeTo": "Passer à {plan}",
  "billing.downgradeTo": "Rétrograder vers {plan}",
  "billing.perMonth": "/ mois",
  "billing.cancelPaid": "Annuler l’abonnement payant",
  "billing.approvePending":
    "Approuvez la formule {plan} ({price}/mois) dans Shopify pour activer la facturation. Votre formule actuelle reste {current} jusqu’à la fin de l’approbation.",
  "billing.approveInShopify": "Approuver {plan} dans Shopify",
  "billing.testMode":
    "Le mode de facturation test est activé pour cette boutique — les frais apparaissent comme des abonnements test jusqu’à l’installation sur une boutique en production.",
  "billing.removeTheme": "Retirer le bloc du thème :",

  "storefront.heading": "Achetez plus, économisez plus",
  "storefront.buy": "Achetez {qty}",
  "storefront.buyGetFree": "Achetez {buy}, recevez {get} gratuit",
  "storefront.buySave": "Achetez {qty}, économisez {saving}",
  "storefront.free": "Gratuit",
  "storefront.savePercent": "Économisez {value} %",
  "storefront.saveAmount": "Économisez {value}",
  "storefront.each": "pièce",
  "storefront.unitEach": "{price} pièce",

  "picker.search": "Rechercher des produits",
  "picker.searchCollections": "Rechercher des collections",
  "picker.empty":
    "Aucun produit sélectionné. Cliquez sur parcourir pour choisir les produits de cette offre.",
  "picker.emptyCollections":
    "Aucune collection sélectionnée. Cliquez sur parcourir pour choisir les collections de cette offre.",
  "picker.included": "Inclus dans l’offre",
  "picker.remove": "Retirer {title}",

  "table.recent": "Offres récentes",
  "table.empty": "Aucune offre pour le moment. ",
  "table.createFirst": "Créez votre première offre",
  "table.offerName": "Nom de l’offre",
  "table.status": "Statut",
  "table.products": "Produits",
  "table.discountType": "Type de remise",
  "table.created": "Créée",
  "table.redemptions": "Utilisations",
  "table.edit": "Modifier",
  "table.viewAll": "Voir toutes les offres",

  "top.title": "Offres les plus performantes",
  "top.empty": "Créez une offre pour voir les performances ici.",
  "top.uses": "{count} utilisations",

  "chart.title": "Utilisations de remise dans le temps",
  "chart.empty":
    "Les utilisations apparaissent ici dès que les acheteurs utilisent vos paliers.",
  "chart.aria": "Utilisations de remise sur les 30 derniers jours",

  "promotions.title": "Promotions",
  "promotions.introPaid":
    "Augmentez le panier au-delà des paliers de quantité. Chaque type se synchronise automatiquement au paiement — les acheteurs voient l’offre sur la page produit après l’enregistrement du bloc de thème.",
  "promotions.introFree":
    "1 acheté = 1 offert, cadeaux, mix and match et souvent achetés ensemble sont inclus. Les acheteurs choisissent chaque pièce du mix and match sur la page produit. Les créateurs de lots se débloquent avec Pro.",
  "promotions.count": "{count} promotion",
  "promotions.count_other": "{count} promotions",
  "promotions.live": "{count} en ligne",
  "promotions.bogo": "1 acheté = 1 offert",
  "promotions.bogoShort": "1+1",
  "promotions.bogoDesc":
    "Achetez X, recevez Y gratuit ou à prix réduit — une vente additionnelle classique par volume.",
  "promotions.bogoExample": "Achetez 1, recevez 1 gratuit",
  "promotions.gifts": "Cadeaux",
  "promotions.giftsShort": "Cadeaux",
  "promotions.giftsDesc":
    "Récompensez les paniers qui atteignent un seuil de dépense ou de quantité avec un produit offert.",
  "promotions.giftsExample": "Cadeau dès 50 $",
  "promotions.mix": "Mix and match",
  "promotions.mixShort": "Mix",
  "promotions.mixDesc":
    "Lorsque l’acheteur choisit Achetez 2 ou plus, il sélectionne chaque pièce parmi les produits ou collections choisis. La remise s’applique au paiement.",
  "promotions.mixExample": "3 au choix, 15 % de remise",
  "promotions.builder": "Créateur de lots",
  "promotions.builderShort": "Lots",
  "promotions.builderDesc":
    "Kits guidés en plusieurs étapes (choisir la base, les options, les extras) avec un prix de lot.",
  "promotions.builderExample": "Choisissez un kit, économisez 10 %",
  "promotions.fbt": "Souvent achetés ensemble",
  "promotions.fbtShort": "Ensemble",
  "promotions.fbtDesc":
    "Ventes additionnelles sur la page produit qui remisent les articles complémentaires achetés ensemble.",
  "promotions.fbtExample": "Option à 10 % de remise",
  "promotions.locked":
    "Ce type de promotion est inclus dans la formule {plan}. Votre formule actuelle est {current}.",
  "promotions.deleteConfirm":
    "Supprimer « {title} » ? Cette action est irréversible.",
  "promotions.synced": " · synchronisé au paiement",
  "promotions.pending": " · synchronisation du paiement en attente",
  "promotions.newTitle": "Nouvelle {label}",
  "promotions.details": "Détails de l’offre",
  "promotions.name": "Nom",
  "promotions.getProducts": "Produits à recevoir",
  "promotions.giftProducts": "Produits cadeaux",
  "promotions.recommended": "Produits recommandés",
  "promotions.rules": "Règles",
  "promotions.buyQty": "Quantité à acheter",
  "promotions.getQty": "Quantité à recevoir",
  "promotions.getDiscount": "Remise à recevoir",
  "promotions.free": "Gratuit",
  "promotions.pctOff": "Pourcentage de remise",
  "promotions.fixedOff": "Montant fixe de remise",
  "promotions.discountValue": "Valeur de la remise",
  "promotions.sameProduct": "Même produit",
  "promotions.sameYes": "Oui (même produit)",
  "promotions.sameNo": "Non (autres produits à recevoir)",
  "promotions.minSubtotal": "Sous-total min. (USD)",
  "promotions.minQty": "Quantité min.",
  "promotions.giftQty": "Quantité cadeau",
  "promotions.autoAdd": "Ajouter le cadeau automatiquement",
  "promotions.autoNo": "Non — le client choisit",
  "promotions.autoYes": "Oui — ajouter automatiquement",
  "promotions.minItems": "Articles minimum",
  "promotions.discountType": "Type de remise",
  "promotions.percentage": "Pourcentage",
  "promotions.fixedAmount": "Montant fixe",
  "promotions.steps": "Étapes",
  "promotions.bundleDiscountType": "Type de remise du lot",
  "promotions.headline": "Titre d’accroche",
  "promotions.requireAll": "Exiger tous les produits recommandés",
  "promotions.summaryBuyGet": "Achetez {buy}, recevez {get} {deal}",
  "promotions.summaryGiftOver": "Cadeau dès ${amount}",
  "promotions.summaryGiftAt": "Cadeau à partir de {count} articles",
  "promotions.summaryGift": "Offre cadeau",
  "promotions.summaryMix": "N’importe lesquels {count}+ · {off}",
  "promotions.summaryBuilder": "{count} étapes · {off}",
  "promotions.summaryFbt": "{count} vente(s) additionnelle(s) · {off}",
  "promotions.back": "← Retour",
  "promotions.createTitle": "Créer {label}",
  "promotions.editTitle": "Modifier {label}",
  "promotions.dealFree": "gratuit",
  "promotions.dealPct": "{value} % de remise",
  "promotions.dealAmt": "${value} de remise",
  "promotions.backTo": "← Retour à {label}",
  "promotions.allPromotions": "← Toutes les promotions",
  "promotions.syncHelp":
    "Les offres {label} actives se synchronisent avec Shopify via la fonction de remise BundleStack. {description}",
  "promotions.anchorProducts": "Produits principaux",
  "promotions.productsHelp": "Produits inclus dans cette promotion.",
  "promotions.mixTargeting": "Articles à mixer",
  "promotions.mixTargetingHelp":
    "Les acheteurs choisissent chaque pièce parmi des produits précis, n’importe quelle collection ou les collections que vous sélectionnez.",
  "promotions.anyCollection": "N’importe quelle collection",
  "promotions.anyCollectionHelp":
    "L’acheteur choisit une collection à laquelle ce produit appartient, puis des produits de cette collection.",
  "promotions.productsHelpGift":
    "Produits éligibles facultatifs. Laissez vide pour appliquer à toute la boutique lorsque les seuils sont atteints.",
  "promotions.productsHelpFbt":
    "Produits où la vente additionnelle souvent achetés ensemble doit apparaître.",
  "promotions.getProductsHelp":
    "Produits que l’acheteur reçoit à prix réduit lorsque la condition d’achat est remplie.",
  "promotions.giftProductsHelp":
    "Produits offerts lorsque le panier atteint le seuil.",
  "promotions.recommendedHelp":
    "Articles complémentaires remisés lorsqu’ils sont achetés avec un produit principal.",
  "promotions.browseGet": "Parcourir les produits à recevoir",
  "promotions.browseGift": "Parcourir les produits cadeaux",
  "promotions.browseRecommended": "Parcourir les produits recommandés",
  "promotions.dangerBody": "Supprimez définitivement cette offre {label}.",
  "promotions.deleteOffer": "Supprimer l’offre",
  "promotions.emptyTitle": "Aucune {label} pour le moment",
  "promotions.deleteAllTitle": "Supprimer toutes les offres {label} ?",
  "promotions.deleteAllA11y": "Confirmer la suppression de toutes les offres {label}",
  "promotions.deleteAllBody":
    "Cette action supprimera définitivement {count} offre(s).",
  "promotions.defaultSteps":
    "Étapes par défaut : « Choisissez votre base » et « Ajoutez des extras ». Les sélecteurs de produits par étape arriveront ensuite.",
  "promotions.newName": "Nouvelle {label}",

  "coupons.title": "Coupons",
  "coupons.locked":
    "Les coupons sont inclus dans la formule {plan}. Votre formule actuelle est {current}.",
  "coupons.create": "Créer un coupon",
  "coupons.intro":
    "Codes de paiement pour un pourcentage ou un montant fixe de remise. Les acheteurs saisissent le code au paiement — ce sont des codes de remise Shopify, pas des soldes de carte cadeau.",
  "coupons.emptyTitle": "Créez votre premier code",
  "coupons.emptyBody":
    "Choisissez quelque chose de mémorable, comme SAVE10 pour 10 % de remise, ou un montant fixe comme crédit au paiement.",
  "coupons.noCodes": "Aucun code pour le moment",
  "coupons.deleteAllTitle": "Supprimer tous les coupons ?",
  "coupons.deleteAllA11y": "Confirmer la suppression de tous les coupons",
  "coupons.deleteAllBody":
    "Cette action supprimera définitivement {count} coupon(s) et retirera les codes de remise Shopify synchronisés.",
  "coupons.deleteConfirm":
    "Supprimer « {title} » ({code}) ? Le code de remise Shopify synchronisé sera retiré.",
  "coupons.synced": "Synchronisé avec Shopify",
  "coupons.notSynced": "Pas encore synchronisé",
  "coupons.details": "Détails du coupon",
  "coupons.name": "Nom",
  "coupons.code": "Code",
  "coupons.discount": "Remise",
  "coupons.type": "Type",
  "coupons.pctOff": "Pourcentage de remise",
  "coupons.fixedOff": "Montant fixe de remise",
  "coupons.limits": "Limites et calendrier",
  "coupons.usageLimit": "Limite d’utilisation totale",
  "coupons.oncePer": "Une fois par client",
  "coupons.starts": "Commence le",
  "coupons.ends": "Se termine le",
  "coupons.summary": "Résumé",
  "coupons.usage": "Utilisation",
  "coupons.status": "Statut",
  "coupons.danger": "Zone de danger",
  "coupons.back": "← Retour aux coupons",
  "coupons.createTitle": "Créer un coupon",
  "coupons.editTitle": "Modifier le coupon",
  "coupons.discountHelp":
    "Les coupons en pourcentage réduisent le panier d’un pourcentage. Les coupons à montant fixe fonctionnent comme un crédit au paiement (synchronisés comme code de remise Shopify — pas comme solde de carte cadeau Shopify).",
  "coupons.percent": "Pourcentage",
  "coupons.amountUsd": "Montant (USD)",
  "coupons.unlimited": "Illimité",
  "coupons.usageTotal": "{count} au total",
  "coupons.oncePerSuffix": " · une fois par client",
  "coupons.dangerBody":
    "Supprimez définitivement ce coupon et retirez son code de remise Shopify.",
  "coupons.namePlaceholder": "Soldes d’été",
  "coupons.defaultTitle": "Remise de bienvenue",
  "coupons.lockedBanner":
    "Les coupons sont inclus dans la formule {plan}. Votre formule actuelle est {current}.",

  "billing.title": "Facturation et désinstallation",
  "billing.hosted":
    "Les changements de formule utilisent la page de formules hébergée par Shopify. Ouvrez Assistance ci-dessous pour approuver les 2 $/mois dans l’admin Shopify.",
  "billing.intro":
    "L’application est gratuite. Ajoutez l’assistance client pour 2 $/mois, facturés via Shopify sur un cycle de 30 jours. Annulez à tout moment.",
  "billing.current": "Formule actuelle",
  "billing.plan": "Formule",
  "billing.monthly": "Prix mensuel",
  "billing.redemptions": "Utilisations de remise",
  "billing.subscription": "Abonnement Shopify",
  "billing.active": "Actif : {name}",
  "billing.plans": "Formules tarifaires",
  "billing.plansIntro":
    "Gratuit inclut les paliers de quantité, 1 acheté = 1 offert, les cadeaux, le mix and match, les ventes additionnelles sur la page produit et les coupons. La formule Pro débloque les créateurs de lots et l’aide par e-mail — approuvez les 2 $/mois dans Shopify. Vous pouvez revenir à Gratuit à tout moment sans réinstaller.",
  "billing.how": "Fonctionnement de la facturation",
  "billing.howFree":
    "Gratuit inclut des offres illimitées de paliers de quantité, 1 acheté = 1 offert et cadeaux, le mix and match, les ventes additionnelles sur la page produit, les coupons, le widget de thème et les étiquettes photo, ainsi que les remises automatiques Shopify",
  "billing.howPro":
    "Pro coûte 2 $/mois et ajoute les créateurs de lots et l’assistance client par e-mail — approuvez les frais dans Shopify (pas de facturation automatique)",
  "billing.howReturn": "Revenez à Gratuit à tout moment depuis cette page",
  "billing.howRedemptions":
    "Les utilisations de remise sont comptées à partir de vos remises automatiques Shopify synchronisées",
  "billing.howUninstall": "La désinstallation arrête immédiatement les nouveaux frais",
  "billing.uninstall": "Garantie de désinstallation propre",
  "billing.uninstallBody":
    "Lorsque vous désinstallez BundleStack, nous retirons automatiquement toutes les règles de remise créées par l’application. La configuration des offres est conservée brièvement en cas de réinstallation, puis supprimée lorsque Shopify envoie la demande d’effacement des données de la boutique (sous 48 heures).",
  "billing.deleted": "✓ Toutes les remises automatiques BundleStack sont supprimées",
  "billing.erased":
    "✓ Les données d’offre sont effacées via le webhook shop/redact de Shopify",
  "billing.openTheme": "Ouvrir l’éditeur de thème",
  "billing.choose": "Choisir {plan}",
  "billing.downgrade": "Revenir à Gratuit",
  "billing.currentBadge": "Formule actuelle",
  "billing.freeCap":
    "Paliers de quantité, 1 acheté = 1 offert, cadeaux, mix and match, ventes additionnelles sur la page produit et coupons",
  "billing.proCap":
    "Créateurs de lots et assistance par e-mail",
  "billing.freeF0": "Offres illimitées de paliers de quantité, 1 acheté = 1 offert et cadeaux",
  "billing.freeF1": "Mix and match avec sélecteur de pièces sur la page produit",
  "billing.freeF2": "Codes de remise au paiement (coupons)",
  "billing.freeF3": "Widget de thème sur la page produit et étiquettes photo",
  "billing.freeF4": "Synchronisation automatique des remises Shopify",
  "billing.freeF5": "Suivi de la santé de la boutique",
  "billing.proF0": "Tout ce qui est inclus dans Gratuit",
  "billing.proF1":
    "Créateurs de lots",
  "billing.proF2": "Assistance client par e-mail",
  "billing.proF3": "Assistance client par e-mail",

  "support.title": "Assistance",
  "support.thanks":
    "Merci — votre message a bien été reçu. Si une réponse est nécessaire, nous utiliserons l’e-mail de votre compte personnel Shopify.",
  "support.account": "Votre compte Shopify",
  "support.store": "Boutique : {shop}",
  "support.signedIn": "Connecté en tant que : {name}",
  "support.replies":
    "Les réponses sont envoyées à l’e-mail de votre compte personnel Shopify — le même que celui utilisé pour vous connecter à l’admin Shopify.",
  "support.send": "Envoyer un message",
  "support.subject": "Objet",
  "support.subjectPh": "Résumé bref de votre problème",
  "support.message": "Message",
  "support.messagePh":
    "Indiquez les étapes pour reproduire le problème, le nom de l’offre et ce que vous attendiez.",
  "support.privacyNote":
    "N’incluez pas de noms, d’e-mails ni de détails de commande de clients. Nous utilisons votre e-mail de connexion Shopify pour le suivi — aucune adresse d’assistance distincte n’est nécessaire.",
  "support.sendBtn": "Envoyer le message",
  "support.locked":
    "L’assistance client par e-mail est incluse dans la formule Pro pour 2 $/mois, avec les créateurs de lots. Les paliers de quantité, 1 acheté = 1 offert, les cadeaux, le mix and match, les ventes additionnelles sur la page produit et les coupons restent sur Gratuit.",
  "support.faq": "Questions fréquentes",
  "support.faqDiscount": "La remise n’apparaît pas au paiement ?",
  "support.faqDiscountBody":
    " Vérifiez que l’offre est Active, que le produit est inclus et que la quantité du panier atteint le minimum du palier.",
  "support.faqWidget": "Le widget est absent ?",
  "support.faqWidgetBody":
    " Éditeur de thème → modèle de produit → ajoutez le bloc BundleStack. Consultez la santé de la boutique sur le Tableau de bord.",
  "support.faqUninstall": "Vous désinstallez ?",
  "support.faqUninstallBody":
    " Les remises et les données d’offre sont retirées automatiquement lorsque vous désinstallez l’application.",
  "support.required": "L’objet et le message sont obligatoires.",
  "support.proOnly":
    "L’assistance client est incluse dans la formule Pro (2 $/mois).",

  "connect.title": "Connecter des assistants IA",
  "connect.planNote":
    "MCP est inclus dans Gratuit pour les paliers de quantité, 1 acheté = 1 offert, les cadeaux, le mix and match, souvent achetés ensemble et les coupons. Les créateurs de lots restent sur Pro.",
  "connect.urlHeading": "URL du serveur MCP",
  "connect.urlBody":
    "Ajoutez cette URL MCP distante dans Claude, ChatGPT ou Cursor. La connexion est limitée à cette boutique et utilise la connexion Shopify ou un jeton de cette page.",
  "connect.shop": "Boutique connectée : {shop}",
  "connect.tokenHeading": "Jeton de connexion",
  "connect.tokenBody":
    "Créez un jeton pour les applications qui utilisent un en-tête Bearer. Copiez-le maintenant — BundleStack ne conserve qu’un hash.",
  "connect.tokenOnce": "Copiez ce jeton maintenant. Il ne sera plus affiché.",
  "connect.tokenName": "Nom du jeton",
  "connect.tokenNamePlaceholder": "Claude sur mon ordinateur",
  "connect.createToken": "Créer un jeton",
  "connect.oauthHeading": "Connecter avec la connexion Shopify",
  "connect.oauthBody":
    "Les applications qui prennent en charge OAuth MCP distant peuvent ouvrir l’URL ci-dessus, puis se connecter avec Shopify. Aucun jeton à coller.",
  "connect.stepClaude":
    "Claude : Paramètres → Connecteurs → Ajouter un connecteur personnalisé → collez l’URL MCP et terminez la connexion Shopify.",
  "connect.stepChatgpt":
    "ChatGPT : Paramètres → Connecteurs → ajoutez un serveur MCP distant avec l’URL ci-dessus.",
  "connect.stepCursor":
    "Cursor : ajoutez un serveur MCP avec l’URL et le jeton Authorization Bearer de cette page.",
  "connect.toolsHeading": "Ce que les assistants peuvent faire",
  "connect.toolsBody":
    "Les assistants peuvent lister et modifier les offres BundleStack de cette boutique. Les écritures qui changent des remises en ligne demandent d’abord une confirmation.",
  "connect.toolsRead":
    "Lecture : lister et consulter les offres, promotions et coupons ; formule ; santé de la boutique ; statut de synchronisation.",
  "connect.toolsWrite":
    "Écriture : créer ou mettre à jour des offres par quantité, 1 acheté = 1 offert, mix and match, cadeaux, souvent achetés ensemble et coupons ; les mettre en pause ou les activer.",
  "connect.toolsPro": "Les outils de créateur de lots nécessitent la formule Pro.",
  "connect.connectedHeading": "Connexions actives",
  "connect.connectedEmpty": "Aucun assistant IA n’est encore connecté.",
  "connect.revoke": "Révoquer",
};

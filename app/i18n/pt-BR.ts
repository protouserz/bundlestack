import type { Messages } from "./en";

export const ptBR: Messages = {
  "nav.dashboard": "Painel",
  "nav.offers": "Ofertas",
  "nav.promotions": "Promoções",
  "nav.coupons": "Cupons",
  "nav.connect": "Conectar",
  "nav.billing": "Cobrança",
  "nav.support": "Suporte",

  "footer.helpTrust": "Ajuda e confiança",
  "footer.support": "Suporte",
  "footer.privacy": "Política de privacidade",

  "common.loading": "Carregando",
  "common.save": "Salvar",
  "common.saving": "Salvando…",
  "common.cancel": "Cancelar",
  "common.delete": "Excluir",
  "common.create": "Criar",
  "common.edit": "Editar",
  "common.dismiss": "Dispensar",
  "common.pro": "Pro",
  "common.free": "Grátis",
  "common.tryToFix": "Tentar corrigir",
  "common.fixing": "Corrigindo…",
  "common.manage": "Gerenciar",
  "common.view": "Ver",
  "common.upgradeToPro": "Fazer upgrade para Pro",
  "common.deleteAll": "Excluir tudo",
  "common.currentPlan": "Plano atual",
  "common.yes": "Sim",
  "common.no": "Não",
  "common.actions": "Ações",

  "status.active": "Ativa",
  "status.draft": "Rascunho",
  "status.paused": "Pausada",
  "status.activeHelpOffer":
    "A oferta ficará ativa e disponível para os clientes.",
  "status.draftHelpOffer":
    "A oferta está salva, mas os descontos ainda não foram sincronizados.",
  "status.pausedHelpOffer":
    "A oferta está pausada e os descontos serão removidos.",
  "status.activeHelpPromo":
    "A oferta está no ar para os compradores e sincroniza com a função de desconto da Shopify.",
  "status.draftHelpPromo":
    "Salva no BundleStack, mas ainda não oferecida aos compradores.",
  "status.pausedHelpPromo":
    "Oculta para os compradores até você ativá-la de novo.",
  "status.activeHelpCoupon":
    "O código está ativo na Shopify e os clientes podem usá-lo no checkout.",
  "status.draftHelpCoupon":
    "Salvo no BundleStack, mas ainda não sincronizado com a Shopify.",
  "status.pausedHelpCoupon":
    "Remove o código de desconto da Shopify até você ativá-lo de novo.",

  "dashboard.title": "Painel",
  "dashboard.offerLive": "Sua oferta está no ar",
  "dashboard.customizeOffer": "Personalizar oferta",
  "dashboard.createOffer": "Criar oferta",
  "dashboard.showOnProductPages": "Mostrar nas páginas de produto",
  "dashboard.reportingPeriod": "Período do relatório: {range}",
  "dashboard.promotionsAndCoupons": "Promoções e cupons",
  "dashboard.promotionsPaid":
    "Leve 2 pague 1, brindes, mix and match, montadores de kits, comprados juntos e códigos de desconto no checkout.",
  "dashboard.promotionsFree":
    "Leve 2 pague 1, brindes, mix and match, comprados juntos e códigos de desconto no checkout estão incluídos. Os compradores escolhem cada peça do mix and match na página do produto. Os montadores de kits são liberados no Pro.",
  "dashboard.refreshStats": "Atualizar usos",
  "dashboard.planLine": "Plano atual: ",
  "dashboard.perMonth": " · ${price}/mês",
  "dashboard.freeTier": " · Plano gratuito",
  "dashboard.viewBilling": "Ver detalhes da cobrança",
  "dashboard.systemChecks": "Verificações do sistema",

  "metrics.activeOffers": "Ofertas ativas",
  "metrics.totalConfigured": "{count} configuradas no total",
  "metrics.discountRedemptions": "Usos de desconto",
  "metrics.redemptionsSynced": "Sincronizados a partir dos descontos automáticos da Shopify",
  "metrics.redemptionsEmpty": "Atualiza quando os compradores usam seus níveis",
  "metrics.storeHealth": "Saúde da loja",
  "metrics.healthGood": "Boa",
  "metrics.healthAttention": "Precisa de atenção",
  "metrics.healthCritical": "Ação necessária",
  "metrics.allOperational": "Todos os sistemas operando",
  "metrics.reviewChecks": "Revise as verificações abaixo",

  "setup.heading": "Deixe do seu jeito",
  "setup.subtitle":
    "A oferta padrão já está no ar no checkout. Altere produtos e percentuais primeiro e, se quiser, mostre o widget nas páginas de produto.",
  "setup.changeProductsTitle": "Alterar produtos e descontos",
  "setup.changeProductsBody":
    "O checkout já aplica Compre 2 e economize 10% e Compre 3 e economize 15% em cada produto. Escolha produtos específicos, altere os percentuais ou mude para leve 2 pague 1.",
  "setup.showWidgetTitle": "Mostrar isto nas páginas de produto",
  "setup.showWidgetBody":
    "O checkout já funciona. Um Salvar no editor de temas coloca o widget acima de Adicionar ao carrinho. Título e cores ficam nas configurações do bloco.",
  "setup.confirmTitle": "Confirmar em um produto no ar",
  "setup.confirmBodyNamed":
    "Depois de salvar o tema, abra {title}. O mesmo widget deve aparecer acima de Adicionar ao carrinho.",
  "setup.confirmBody":
    "Depois de salvar o tema, abra qualquer produto. O mesmo widget deve aparecer acima de Adicionar ao carrinho.",
  "setup.previewLive": "Pré-visualizar em um produto no ar",
  "setup.createTitle": "Criar uma oferta",
  "setup.createBody":
    "Defina níveis Compre 2 / Compre 3 ou uma oferta leve 2 pague 1 e coloque a oferta em Ativa.",
  "setup.showOffersTitle": "Mostrar ofertas nas páginas de produto",
  "setup.showOffersBody":
    "O checkout já funciona quando uma oferta está ativa. Um Salvar no editor de temas coloca o widget nas páginas de produto.",

  "theme.liveOnProductPages": "No ar nas páginas de produto",
  "theme.liveAtCheckout": "Os descontos por quantidade estão no ar no checkout",
  "theme.embedOn":
    "{name} está ativo no tema publicado. Os descontos no checkout e o widget da página de produto estão ligados. Altere produtos, percentuais ou cores do widget quando quiser.",
  "theme.embedOff":
    "Compre 2 e economize 10% e Compre 3 e economize 15% já se aplicam no checkout em cada produto. Os compradores não digitam um código. Altere produtos ou percentuais quando quiser.",
  "theme.optionalWidget":
    "Opcional: mostre a mesma oferta nas páginas de produto. Ative {name} no editor de temas para definir título e cores e clique em Salvar.",
  "theme.previewNamedOn": "Pré-visualização de {title} em uma página de produto.",
  "theme.previewLiveWidget": "Pré-visualização do widget da página de produto no ar.",
  "theme.previewNamedCheckout":
    "Pré-visualização de {title} — isto já é o que o checkout vai descontar.",
  "theme.previewInsideApp":
    "Pré-visualização dentro do app. O checkout já usa estes níveis.",
  "theme.previewAria": "Exemplo de ofertas por quantidade",
  "theme.openLiveProduct": "Abrir produto no ar",
  "theme.blockFallback": "Ofertas BundleStack",

  "health.activeOffers": "Ofertas ativas",
  "health.activeOffersOk": "{count} oferta(s) ativa(s) configurada(s).",
  "health.activeOffersNone":
    "Nenhuma oferta ativa. Crie uma e defina o status como Ativa.",
  "health.createOffer": "Criar oferta",
  "health.shopifyDiscounts": "Descontos da Shopify",
  "health.discountsOk": "Todas as ofertas ativas têm regras de desconto vinculadas.",
  "health.discountsMissing":
    "{count} oferta(s) ativa(s) sem descontos sincronizados.",
  "health.syncDiscounts": "Sincronizar descontos",
  "health.verification": "Verificação de descontos",
  "health.verificationOk": "Todas as regras de desconto foram verificadas na Shopify.",
  "health.verificationMissing": "{count} desconto(s) ausente(s) na Shopify.",
  "health.recreate": "Recriar descontos",
  "health.storefrontApi": "API da vitrine",
  "health.storefrontOk": "Proxy do app configurado em /apps/bundlestack/offers",
  "health.ok": "ok",
  "health.warning": "aviso",
  "health.error": "erro",

  "offers.title": "Ofertas",
  "offers.create": "Criar oferta",
  "offers.intro":
    "Ofertas por quantidade e leve 2 pague 1 incentivam a comprar mais — sincronizadas automaticamente como descontos da Shopify no checkout.",
  "offers.emptyHeading": "Ainda não há ofertas",
  "offers.emptyBody":
    "Crie uma oferta por quantidade — por ex. \"Compre 2, economize 10%\" — ou uma oferta leve 2 pague 1 e atribua a produtos ou coleções.",
  "offers.count": "{count} oferta",
  "offers.count_other": "{count} ofertas",
  "offers.deleteAllTitle": "Excluir todas as ofertas?",
  "offers.deleteAllA11y": "Confirmar a exclusão de todas as ofertas",
  "offers.deleteAllBody":
    "Isso excluirá permanentemente {count} oferta(s) e removerá todos os descontos sincronizados da Shopify. Esta ação não pode ser desfeita.",
  "offers.edit": "Editar oferta",
  "offers.editTitle": "Editar oferta",
  "offers.createTitle": "Criar oferta",
  "offers.back": "← Voltar às ofertas",
  "offers.details": "Detalhes da oferta",
  "offers.name": "Nome da oferta",
  "offers.namePlaceholder": "Oferta de desconto por volume",
  "offers.type": "Tipo de oferta",
  "offers.typeQuantity": "Desconto por quantidade",
  "offers.typeBogo": "Leve 2, pague 1",
  "offers.products": "Produtos",
  "offers.productsHelp":
    "Aplique esta oferta a todo o catálogo, a produtos específicos ou a coleções. Ofertas de coleção incluem produtos adicionados depois.",
  "offers.allProducts": "Todos os produtos",
  "offers.allProductsBogo":
    "Os compradores recebem o item grátis em cada produto quando compram a quantidade exigida.",
  "offers.allProductsQty":
    "Os compradores veem os níveis Compre 2 / Compre 3 em cada página de produto.",
  "offers.specificProducts": "Produtos específicos",
  "offers.collections": "Coleções",
  "offers.collectionsHelp":
    "Os compradores veem esta oferta em cada produto das coleções selecionadas. Eles podem misturar produtos diferentes dessas coleções para chegar a Compre 2 ou mais. Novos produtos adicionados depois entram automaticamente.",
  "offers.browse": "Procurar produtos",
  "offers.browseCollections": "Procurar coleções",
  "offers.bogoSection": "Leve 2, pague 1",
  "offers.tiersSection": "Níveis de quantidade",
  "offers.bogoHelp":
    "As unidades correspondentes mais baratas saem de graça quando o comprador compra a quantidade exigida do mesmo produto.",
  "offers.tiersHelp": "Defina os níveis de quantidade e o desconto a aplicar.",
  "offers.buy": "Compre",
  "offers.getFree": "Ganhe grátis",
  "offers.minQty": "Quantidade mínima",
  "offers.discount": "Desconto",
  "offers.removeTier": "Remover nível {n}",
  "offers.remove": "Remover",
  "offers.addTier": "Adicionar nível",
  "offers.summary": "Resumo",
  "offers.deal": "Oferta",
  "offers.redemptions": "Usos",
  "offers.discountsSynced": "Descontos sincronizados",
  "offers.status": "Status",
  "offers.danger": "Zona de perigo",
  "offers.dangerBody":
    "Exclua esta oferta permanentemente e remova os descontos da Shopify.",
  "offers.productCount": "{count} produto",
  "offers.productCount_other": "{count} produtos",
  "offers.collectionCount": "{count} coleção",
  "offers.collectionCount_other": "{count} coleções",
  "offers.tierCount": "{count} nível",
  "offers.tierCount_other": "{count} níveis",
  "offers.tiersRedemptions":
    "{tiers} nível(is) · {uses} usos",
  "offers.syncedToShopify": " · sincronizado com a Shopify",
  "offers.buyPlusOff": "Compre {qty}+ → {off}",
  "offers.buyQty": "Compre {qty}+",
  "offers.pctOff": "{value}% de desconto",
  "offers.amtOff": "${value} de desconto",
  "offers.redemptionsCount": "{count} usos",
  "offers.synced": "Sincronizado com a Shopify",
  "offers.notSynced": "Ainda não sincronizado",
  "offers.deleteConfirm":
    "Excluir \"{title}\"? Os descontos sincronizados da Shopify serão removidos.",
  "offers.mixed": "Misto",
  "offers.percentage": "Percentual",
  "offers.fixedAmount": "Valor fixo",
  "offers.bogo": "Leve 2 pague 1",
  "offers.quantityBreak": "Desconto por quantidade",
  "offers.upToPct": "Até {value}% de desconto",
  "offers.upToAmt": "Até ${value} de desconto",

  "widget.look": "Aparência do widget",
  "widget.lookHelp":
    "Título e cores do widget da página de produto. Combinar com o tema usa os botões e o texto da sua loja. Os descontos no checkout permanecem iguais.",
  "widget.presets": "Estilos predefinidos",
  "widget.heading": "Título",
  "widget.matchTheme": "Combinar com o tema",
  "widget.emerald": "Esmeralda",
  "widget.navy": "Azul-marinho",
  "widget.liveTheme":
    "As páginas de produto no ar usam as cores de Adicionar ao carrinho e do texto do seu tema. A pré-visualização abaixo é um exemplo.",
  "widget.themeNote": "As cores seguem o tema no ar.",
  "widget.preview": "Pré-visualização",
  "widget.accent": "Destaque",
  "widget.background": "Fundo",
  "widget.text": "Texto",
  "widget.selectedRow": "Linha selecionada",
  "widget.colorAria": "Cor de {label}",
  "widget.layout": "Layout dos níveis",
  "widget.layoutHelp":
    "Mostre os níveis de quantidade como lista vertical, linha horizontal que quebra ou grade de níveis da mesma largura.",
  "widget.layoutStack": "Lista vertical",
  "widget.layoutRow": "Linha horizontal",
  "widget.layoutWrap": "Quebra horizontal",
  "widget.previewQty": "Quantidade",
  "widget.previewAtc": "Adicionar ao carrinho",
  "widget.placement": "Posição",
  "widget.placementHelp":
    "Onde o widget fica na página de produto. Abaixo do preço o deixa acima do seletor de quantidade e de Adicionar ao carrinho.",
  "widget.placementTheme": "Posição do editor de temas",
  "widget.placementAfterPrice": "Abaixo do preço, acima de Adicionar ao carrinho",
  "widget.placementBeforeAtc": "Logo acima de Adicionar ao carrinho",
  "billing.switchFree": "Mudar para Grátis",
  "billing.changeInShopify": "Mudar para {plan} na Shopify",
  "billing.upgradeTo": "Fazer upgrade para {plan}",
  "billing.downgradeTo": "Fazer downgrade para {plan}",
  "billing.perMonth": "/ mês",
  "billing.cancelPaid": "Cancelar assinatura paga",
  "billing.approvePending":
    "Aprove o plano {plan} ({price}/mês) na Shopify para ativar a cobrança. Seu plano atual continua {current} até a aprovação ser concluída.",
  "billing.approveInShopify": "Aprovar {plan} na Shopify",
  "billing.testMode":
    "O modo de cobrança de teste está ativo nesta loja — as cobranças aparecem como assinaturas de teste até você instalar em uma loja no ar.",
  "billing.removeTheme": "Remover o bloco do tema:",

  "storefront.heading": "Compre mais, economize mais",
  "storefront.buy": "Compre {qty}",
  "storefront.buyGetFree": "Compre {buy} e ganhe {get} grátis",
  "storefront.buySave": "Compre {qty}, economize {saving}",
  "storefront.free": "Grátis",
  "storefront.savePercent": "Economize {value}%",
  "storefront.saveAmount": "Economize {value}",
  "storefront.each": "cada",
  "storefront.unitEach": "{price} cada",

  "picker.search": "Buscar produtos",
  "picker.searchCollections": "Buscar coleções",
  "picker.empty":
    "Nenhum produto selecionado. Clique em procurar para escolher produtos desta oferta.",
  "picker.emptyCollections":
    "Nenhuma coleção selecionada. Clique em procurar para escolher coleções desta oferta.",
  "picker.included": "Incluído na oferta",
  "picker.remove": "Remover {title}",

  "table.recent": "Ofertas recentes",
  "table.empty": "Ainda não há ofertas. ",
  "table.createFirst": "Crie sua primeira oferta",
  "table.offerName": "Nome da oferta",
  "table.status": "Status",
  "table.products": "Produtos",
  "table.discountType": "Tipo de desconto",
  "table.created": "Criada",
  "table.redemptions": "Usos",
  "table.edit": "Editar",
  "table.viewAll": "Ver todas as ofertas",

  "top.title": "Ofertas com melhor desempenho",
  "top.empty": "Crie uma oferta para ver o desempenho aqui.",
  "top.uses": "{count} usos",

  "chart.title": "Usos de desconto ao longo do tempo",
  "chart.empty":
    "Os usos aparecem aqui quando os compradores usam seus níveis.",
  "chart.aria": "Usos de desconto nos últimos 30 dias",

  "promotions.title": "Promoções",
  "promotions.introPaid":
    "Aumente o valor do pedido além dos descontos por quantidade. Cada tipo sincroniza automaticamente com o checkout — os compradores veem a oferta na página do produto depois que você salva o bloco do tema.",
  "promotions.introFree":
    "Leve 2 pague 1, brindes, mix and match e comprados juntos estão incluídos. Os compradores escolhem cada peça do mix and match na página do produto. Os montadores de kits são liberados no Pro.",
  "promotions.count": "{count} promoção",
  "promotions.count_other": "{count} promoções",
  "promotions.live": "{count} no ar",
  "promotions.bogo": "Leve 2 pague 1",
  "promotions.bogoShort": "Leve 2",
  "promotions.bogoDesc":
    "Compre X e ganhe Y grátis ou com desconto — um upsell clássico por volume.",
  "promotions.bogoExample": "Compre 1, ganhe 1 grátis",
  "promotions.gifts": "Brindes",
  "promotions.giftsShort": "Brindes",
  "promotions.giftsDesc":
    "Recompense carrinhos que atingem um limite de gasto ou quantidade com um produto grátis.",
  "promotions.giftsExample": "Brinde acima de $50",
  "promotions.mix": "Mix and match",
  "promotions.mixShort": "Mix",
  "promotions.mixDesc":
    "Quando o comprador escolhe Compre 2 ou mais, ele seleciona cada peça entre os produtos ou coleções escolhidos. O desconto se aplica no checkout.",
  "promotions.mixExample": "Qualquer 3, 15% de desconto",
  "promotions.builder": "Montador de kits",
  "promotions.builderShort": "Kits",
  "promotions.builderDesc":
    "Kits guiados em várias etapas (escolha a base, extras e complementos) com um preço de kit.",
  "promotions.builderExample": "Escolha um kit, economize 10%",
  "promotions.fbt": "Comprados juntos com frequência",
  "promotions.fbtShort": "Juntos",
  "promotions.fbtDesc":
    "Upsells na página do produto que descontam itens complementares comprados juntos.",
  "promotions.fbtExample": "Complemento com 10% de desconto",
  "promotions.locked":
    "Este tipo de promoção está incluído no plano {plan}. Seu plano atual é {current}.",
  "promotions.deleteConfirm":
    "Excluir \"{title}\"? Esta ação não pode ser desfeita.",
  "promotions.synced": " · sincronizado no checkout",
  "promotions.pending": " · sincronização do checkout pendente",
  "promotions.newTitle": "Nova {label}",
  "promotions.details": "Detalhes da oferta",
  "promotions.name": "Nome",
  "promotions.getProducts": "Produtos a receber",
  "promotions.giftProducts": "Produtos de brinde",
  "promotions.recommended": "Produtos recomendados",
  "promotions.rules": "Regras",
  "promotions.buyQty": "Quantidade a comprar",
  "promotions.getQty": "Quantidade a receber",
  "promotions.getDiscount": "Desconto a receber",
  "promotions.free": "Grátis",
  "promotions.pctOff": "Percentual de desconto",
  "promotions.fixedOff": "Valor fixo de desconto",
  "promotions.discountValue": "Valor do desconto",
  "promotions.sameProduct": "Mesmo produto",
  "promotions.sameYes": "Sim (mesmo produto)",
  "promotions.sameNo": "Não (outros produtos a receber)",
  "promotions.minSubtotal": "Subtotal mín. (USD)",
  "promotions.minQty": "Quantidade mín.",
  "promotions.giftQty": "Quantidade de brinde",
  "promotions.autoAdd": "Adicionar brinde automaticamente",
  "promotions.autoNo": "Não — o cliente escolhe",
  "promotions.autoYes": "Sim — adicionar automaticamente",
  "promotions.minItems": "Itens mínimos",
  "promotions.discountType": "Tipo de desconto",
  "promotions.percentage": "Percentual",
  "promotions.fixedAmount": "Valor fixo",
  "promotions.steps": "Etapas",
  "promotions.bundleDiscountType": "Tipo de desconto do kit",
  "promotions.headline": "Título de destaque",
  "promotions.requireAll": "Exigir todos os recomendados",
  "promotions.summaryBuyGet": "Compre {buy}, ganhe {get} {deal}",
  "promotions.summaryGiftOver": "Brinde acima de ${amount}",
  "promotions.summaryGiftAt": "Brinde a partir de {count} itens",
  "promotions.summaryGift": "Oferta de brinde",
  "promotions.summaryMix": "Qualquer {count}+ · {off}",
  "promotions.summaryBuilder": "{count} etapas · {off}",
  "promotions.summaryFbt": "{count} upsell(s) · {off}",
  "promotions.back": "← Voltar",
  "promotions.createTitle": "Criar {label}",
  "promotions.editTitle": "Editar {label}",
  "promotions.dealFree": "grátis",
  "promotions.dealPct": "{value}% de desconto",
  "promotions.dealAmt": "${value} de desconto",
  "promotions.backTo": "← Voltar para {label}",
  "promotions.allPromotions": "← Todas as promoções",
  "promotions.syncHelp":
    "Ofertas ativas de {label} sincronizam com a Shopify pela função de desconto do BundleStack. {description}",
  "promotions.anchorProducts": "Produtos âncora",
  "promotions.productsHelp": "Produtos incluídos nesta promoção.",
  "promotions.mixTargeting": "Itens para misturar",
  "promotions.mixTargetingHelp":
    "Os compradores escolhem cada peça entre produtos específicos, qualquer coleção ou as coleções que você selecionar.",
  "promotions.anyCollection": "Qualquer coleção",
  "promotions.anyCollectionHelp":
    "O comprador escolhe uma coleção à qual este produto pertence e depois produtos dessa coleção.",
  "promotions.productsHelpGift":
    "Produtos qualificadores opcionais. Deixe vazio para aplicar em toda a loja quando os limites forem atingidos.",
  "promotions.productsHelpFbt":
    "Produtos em que o upsell de comprados juntos deve aparecer.",
  "promotions.getProductsHelp":
    "Produtos que o comprador recebe com desconto quando a condição de compra é atendida.",
  "promotions.giftProductsHelp":
    "Produtos concedidos quando o carrinho atinge o limite.",
  "promotions.recommendedHelp":
    "Itens complementares com desconto quando comprados com um produto âncora.",
  "promotions.browseGet": "Procurar produtos a receber",
  "promotions.browseGift": "Procurar produtos de brinde",
  "promotions.browseRecommended": "Procurar produtos recomendados",
  "promotions.dangerBody": "Exclua permanentemente esta oferta de {label}.",
  "promotions.deleteOffer": "Excluir oferta",
  "promotions.emptyTitle": "Ainda não há {label}",
  "promotions.deleteAllTitle": "Excluir todas as ofertas de {label}?",
  "promotions.deleteAllA11y": "Confirmar a exclusão de todas as ofertas de {label}",
  "promotions.deleteAllBody":
    "Isso excluirá permanentemente {count} oferta(s).",
  "promotions.defaultSteps":
    "Etapas padrão: \"Escolha sua base\" e \"Adicione extras\". Os seletores de produto por etapa chegam em uma atualização seguinte.",
  "promotions.newName": "Nova {label}",

  "coupons.title": "Cupons",
  "coupons.locked":
    "Os cupons estão incluídos no plano {plan}. Seu plano atual é {current}.",
  "coupons.create": "Criar cupom",
  "coupons.intro":
    "Códigos de checkout com um percentual ou um valor fixo de desconto. Os compradores digitam o código no checkout — são códigos de desconto da Shopify, não saldos de vale-presente.",
  "coupons.emptyTitle": "Crie seu primeiro código",
  "coupons.emptyBody":
    "Tente algo fácil de lembrar, como SAVE10 para 10% de desconto, ou um valor fixo como crédito no checkout.",
  "coupons.noCodes": "Ainda não há códigos",
  "coupons.deleteAllTitle": "Excluir todos os cupons?",
  "coupons.deleteAllA11y": "Confirmar a exclusão de todos os cupons",
  "coupons.deleteAllBody":
    "Isso excluirá permanentemente {count} cupom(ns) e removerá os códigos de desconto sincronizados da Shopify.",
  "coupons.deleteConfirm":
    "Excluir \"{title}\" ({code})? O código de desconto sincronizado da Shopify será removido.",
  "coupons.synced": "Sincronizado com a Shopify",
  "coupons.notSynced": "Ainda não sincronizado",
  "coupons.details": "Detalhes do cupom",
  "coupons.name": "Nome",
  "coupons.code": "Código",
  "coupons.discount": "Desconto",
  "coupons.type": "Tipo",
  "coupons.pctOff": "Percentual de desconto",
  "coupons.fixedOff": "Valor fixo de desconto",
  "coupons.limits": "Limites e agenda",
  "coupons.usageLimit": "Limite total de usos",
  "coupons.oncePer": "Uma vez por cliente",
  "coupons.starts": "Começa em",
  "coupons.ends": "Termina em",
  "coupons.summary": "Resumo",
  "coupons.usage": "Uso",
  "coupons.status": "Status",
  "coupons.danger": "Zona de perigo",
  "coupons.back": "← Voltar aos cupons",
  "coupons.createTitle": "Criar cupom",
  "coupons.editTitle": "Editar cupom",
  "coupons.discountHelp":
    "Cupons percentuais reduzem o carrinho em um percentual. Cupons de valor fixo funcionam como um crédito no checkout (sincronizados como código de desconto da Shopify — não como saldo de vale-presente da Shopify).",
  "coupons.percent": "Percentual",
  "coupons.amountUsd": "Valor (USD)",
  "coupons.unlimited": "Ilimitado",
  "coupons.usageTotal": "{count} no total",
  "coupons.oncePerSuffix": " · uma vez por cliente",
  "coupons.dangerBody":
    "Exclua este cupom permanentemente e remova o código de desconto da Shopify.",
  "coupons.namePlaceholder": "Promoção de verão",
  "coupons.defaultTitle": "Desconto de boas-vindas",
  "coupons.lockedBanner":
    "Os cupons estão incluídos no plano {plan}. Seu plano atual é {current}.",

  "billing.title": "Cobrança e desinstalação",
  "billing.hosted":
    "As mudanças de plano usam a página de planos hospedada pela Shopify. Abra Suporte abaixo para aprovar a cobrança de US$ 2/mês no admin da Shopify.",
  "billing.intro":
    "O app é grátis. Adicione suporte ao cliente por US$ 2/mês, cobrado pela Shopify em um ciclo de 30 dias. Cancele quando quiser.",
  "billing.current": "Plano atual",
  "billing.plan": "Plano",
  "billing.monthly": "Preço mensal",
  "billing.redemptions": "Usos de desconto",
  "billing.subscription": "Assinatura da Shopify",
  "billing.active": "Ativa: {name}",
  "billing.plans": "Planos de preço",
  "billing.plansIntro":
    "Grátis inclui descontos por quantidade, leve 2 pague 1, brindes, mix and match, upsells na página do produto e cupons. O plano Pro libera montadores de kits e ajuda por e-mail — aprove a cobrança de US$ 2/mês na Shopify. Você pode voltar para Grátis quando quiser sem reinstalar.",
  "billing.how": "Como funciona a cobrança",
  "billing.howFree":
    "Grátis inclui ofertas ilimitadas de desconto por quantidade, leve 2 pague 1 e brindes, mix and match, upsells na página do produto, cupons, o widget do tema e tags nas fotos, e descontos automáticos da Shopify",
  "billing.howPro":
    "Pro custa US$ 2/mês e adiciona montadores de kits e suporte ao cliente por e-mail — aprove a cobrança na Shopify (não é cobrado automaticamente)",
  "billing.howReturn": "Volte para Grátis quando quiser nesta página",
  "billing.howRedemptions":
    "Os usos de desconto são contados a partir dos descontos automáticos sincronizados da Shopify",
  "billing.howUninstall": "A desinstalação interrompe novas cobranças imediatamente",
  "billing.uninstall": "Garantia de desinstalação limpa",
  "billing.uninstallBody":
    "Quando você desinstala o BundleStack, removemos automaticamente todas as regras de desconto criadas pelo app. A configuração das ofertas é mantida por um curto período caso você reinstale e depois é excluída quando a Shopify envia o pedido de exclusão dos dados da loja (em até 48 horas).",
  "billing.deleted": "✓ Todos os descontos automáticos do BundleStack são excluídos",
  "billing.erased":
    "✓ Os dados das ofertas são apagados no webhook shop/redact da Shopify",
  "billing.openTheme": "Abrir editor de temas",
  "billing.choose": "Escolher {plan}",
  "billing.downgrade": "Voltar para Grátis",
  "billing.currentBadge": "Plano atual",
  "billing.freeCap":
    "Descontos por quantidade, leve 2 pague 1, brindes, mix and match, upsells na página do produto e cupons",
  "billing.proCap":
    "Montadores de kits e suporte por e-mail",
  "billing.freeF0": "Ofertas ilimitadas de desconto por quantidade, leve 2 pague 1 e brindes",
  "billing.freeF1": "Mix and match com seletor de peças na página do produto",
  "billing.freeF2": "Códigos de desconto no checkout (cupons)",
  "billing.freeF3": "Widget do tema na página do produto e tags nas fotos",
  "billing.freeF4": "Sincronização automática de descontos da Shopify",
  "billing.freeF5": "Monitor de saúde da loja",
  "billing.proF0": "Tudo do Grátis",
  "billing.proF1":
    "Montadores de kits",
  "billing.proF2": "Suporte ao cliente por e-mail",
  "billing.proF3": "Suporte ao cliente por e-mail",

  "support.title": "Suporte",
  "support.thanks":
    "Obrigado — recebemos sua mensagem. Se for preciso responder, usaremos o e-mail da sua conta de equipe da Shopify.",
  "support.account": "Sua conta da Shopify",
  "support.store": "Loja: {shop}",
  "support.signedIn": "Conectado como: {name}",
  "support.replies":
    "As respostas vão para o e-mail da sua conta de equipe da Shopify — o mesmo que você usa para entrar no admin da Shopify.",
  "support.send": "Enviar uma mensagem",
  "support.subject": "Assunto",
  "support.subjectPh": "Resumo breve do seu problema",
  "support.message": "Mensagem",
  "support.messagePh":
    "Inclua os passos para reproduzir, o nome da oferta e o que você esperava que acontecesse.",
  "support.privacyNote":
    "Não inclua nomes, e-mails ou detalhes de pedidos de clientes. Usamos o e-mail de login da Shopify para o acompanhamento — não é preciso um endereço de suporte separado.",
  "support.sendBtn": "Enviar mensagem",
  "support.locked":
    "O suporte ao cliente por e-mail está incluído no plano Pro por US$ 2/mês, junto com os montadores de kits. Descontos por quantidade, leve 2 pague 1, brindes, mix and match, upsells na página do produto e cupons continuam no Grátis.",
  "support.faq": "Perguntas frequentes",
  "support.faqDiscount": "O desconto não aparece no checkout?",
  "support.faqDiscountBody":
    " Confirme que a oferta está Ativa, que o produto está incluído e que a quantidade no carrinho atinge o mínimo do nível.",
  "support.faqWidget": "O widget está faltando?",
  "support.faqWidgetBody":
    " Editor de temas → modelo de produto → adicione o bloco BundleStack. Confira a saúde da loja no Painel.",
  "support.faqUninstall": "Vai desinstalar?",
  "support.faqUninstallBody":
    " Descontos e dados das ofertas são removidos automaticamente quando você desinstala o app.",
  "support.required": "Assunto e mensagem são obrigatórios.",
  "support.proOnly":
    "O suporte ao cliente está incluído no plano Pro (US$ 2/mês).",

  "connect.title": "Conectar assistentes de IA",
  "connect.planNote":
    "O MCP está incluído no Grátis para descontos por quantidade, leve 2 pague 1, brindes, mix and match, comprados juntos e cupons. Os montadores de kits continuam no Pro.",
  "connect.urlHeading": "URL do servidor MCP",
  "connect.urlBody":
    "Adicione esta URL MCP remota no Claude, ChatGPT ou Cursor. A conexão fica limitada a esta loja e usa o login da Shopify ou um token desta página.",
  "connect.shop": "Loja conectada: {shop}",
  "connect.tokenHeading": "Token de conexão",
  "connect.tokenBody":
    "Crie um token para apps que usam um cabeçalho Bearer. Copie agora — o BundleStack guarda apenas um hash.",
  "connect.tokenOnce": "Copie este token agora. Ele não será mostrado de novo.",
  "connect.tokenName": "Nome do token",
  "connect.tokenNamePlaceholder": "Claude no meu notebook",
  "connect.createToken": "Criar token",
  "connect.oauthHeading": "Conectar com o login da Shopify",
  "connect.oauthBody":
    "Apps que suportam OAuth de MCP remoto podem abrir a URL acima e entrar com a Shopify. Não é preciso colar um token.",
  "connect.stepClaude":
    "Claude: Configurações → Conectores → Adicionar conector personalizado → cole a URL MCP e conclua o login da Shopify.",
  "connect.stepChatgpt":
    "ChatGPT: Configurações → Conectores → adicione um servidor MCP remoto com a URL acima.",
  "connect.stepCursor":
    "Cursor: adicione um servidor MCP com a URL e o token Authorization Bearer desta página.",
  "connect.toolsHeading": "O que os assistentes podem fazer",
  "connect.toolsBody":
    "Os assistentes podem listar e editar as ofertas BundleStack desta loja. Gravações que alteram descontos no ar pedem confirmação primeiro.",
  "connect.toolsRead":
    "Leitura: listar e ver ofertas, promoções e cupons; plano; saúde da loja; status de sincronização.",
  "connect.toolsWrite":
    "Gravação: criar ou atualizar ofertas por quantidade, leve 2 pague 1, mix and match, brindes, comprados juntos e cupons; pausá-las ou ativá-las.",
  "connect.toolsPro": "As ferramentas de montador de kits exigem o plano Pro.",
  "connect.connectedHeading": "Conexões ativas",
  "connect.connectedEmpty": "Nenhum assistente de IA está conectado ainda.",
  "connect.revoke": "Revogar",
};

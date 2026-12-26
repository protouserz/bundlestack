import type { Messages } from "./en";

export const ptPT: Messages = {
  "nav.dashboard": "Painel",
  "nav.offers": "Ofertas",
  "nav.promotions": "Promoções",
  "nav.coupons": "Cupões",
  "nav.connect": "Ligar",
  "nav.billing": "Faturação",
  "nav.support": "Suporte",

  "footer.helpTrust": "Ajuda e confiança",
  "footer.support": "Suporte",
  "footer.privacy": "Política de privacidade",

  "common.loading": "A carregar",
  "common.save": "Guardar",
  "common.saving": "A guardar…",
  "common.cancel": "Cancelar",
  "common.delete": "Eliminar",
  "common.create": "Criar",
  "common.edit": "Editar",
  "common.dismiss": "Dispensar",
  "common.pro": "Pro",
  "common.free": "Grátis",
  "common.tryToFix": "Tentar corrigir",
  "common.fixing": "A corrigir…",
  "common.manage": "Gerir",
  "common.view": "Ver",
  "common.upgradeToPro": "Passar para Pro",
  "common.deleteAll": "Eliminar tudo",
  "common.currentPlan": "Plano atual",
  "common.yes": "Sim",
  "common.no": "Não",
  "common.actions": "Ações",

  "status.active": "Ativa",
  "status.draft": "Rascunho",
  "status.paused": "Em pausa",
  "status.activeHelpOffer":
    "A oferta ficará ativa e disponível para os clientes.",
  "status.draftHelpOffer":
    "A oferta está guardada, mas os descontos ainda não foram sincronizados.",
  "status.pausedHelpOffer":
    "A oferta está em pausa e os descontos serão removidos.",
  "status.activeHelpPromo":
    "A oferta está ativa para os compradores e sincroniza com a função de desconto da Shopify.",
  "status.draftHelpPromo":
    "Guardada no BundleStack, mas ainda não oferecida aos compradores.",
  "status.pausedHelpPromo":
    "Oculta para os compradores até a ativar novamente.",
  "status.activeHelpCoupon":
    "O código está ativo na Shopify e os clientes podem utilizá-lo no pagamento.",
  "status.draftHelpCoupon":
    "Guardado no BundleStack, mas ainda não sincronizado com a Shopify.",
  "status.pausedHelpCoupon":
    "Remove o código de desconto da Shopify até o ativar novamente.",

  "dashboard.title": "Painel",
  "dashboard.offerLive": "A sua oferta está ativa",
  "dashboard.customizeOffer": "Personalizar oferta",
  "dashboard.createOffer": "Criar oferta",
  "dashboard.showOnProductPages": "Mostrar nas páginas de produto",
  "dashboard.reportingPeriod": "Período do relatório: {range}",
  "dashboard.promotionsAndCoupons": "Promoções e cupões",
  "dashboard.promotionsPaid":
    "Compre 1, leve 1, ofertas, mix and match, construtores de packs, comprados em conjunto e códigos de desconto no pagamento.",
  "dashboard.promotionsFree":
    "Compre 1, leve 1, ofertas, mix and match, comprados em conjunto e códigos de desconto no pagamento estão incluídos. Os compradores escolhem cada peça do mix and match na página de produto. Os construtores de packs desbloqueiam-se no Pro.",
  "dashboard.refreshStats": "Atualizar utilizações",
  "dashboard.planLine": "Plano atual: ",
  "dashboard.perMonth": " · ${price}/mês",
  "dashboard.freeTier": " · Plano gratuito",
  "dashboard.viewBilling": "Ver detalhes da faturação",
  "dashboard.systemChecks": "Verificações do sistema",

  "metrics.activeOffers": "Ofertas ativas",
  "metrics.totalConfigured": "{count} configuradas no total",
  "metrics.discountRedemptions": "Utilizações de desconto",
  "metrics.redemptionsSynced": "Sincronizadas a partir dos descontos automáticos da Shopify",
  "metrics.redemptionsEmpty": "Atualiza quando os compradores usam os seus escalões",
  "metrics.storeHealth": "Estado da loja",
  "metrics.healthGood": "Bom",
  "metrics.healthAttention": "Precisa de atenção",
  "metrics.healthCritical": "Ação necessária",
  "metrics.allOperational": "Todos os sistemas a funcionar",
  "metrics.reviewChecks": "Reveja as verificações abaixo",

  "setup.heading": "Torne-a sua",
  "setup.subtitle":
    "A oferta predefinida já está ativa no pagamento. Altere primeiro produtos e percentagens e, se quiser, mostre o widget nas páginas de produto.",
  "setup.changeProductsTitle": "Alterar produtos e descontos",
  "setup.changeProductsBody":
    "O pagamento já aplica Compre 2 e poupe 10% e Compre 3 e poupe 15% em cada produto. Escolha produtos específicos, altere as percentagens ou passe para compre 1, leve 1.",
  "setup.showWidgetTitle": "Mostrar isto nas páginas de produto",
  "setup.showWidgetBody":
    "O pagamento já funciona. Um Guardar no editor de temas coloca o widget acima de Adicionar ao carrinho. O título e as cores estão nas definições do bloco.",
  "setup.confirmTitle": "Confirmar num produto ativo",
  "setup.confirmBodyNamed":
    "Depois de guardar o tema, abra {title}. O mesmo widget deve aparecer acima de Adicionar ao carrinho.",
  "setup.confirmBody":
    "Depois de guardar o tema, abra qualquer produto. O mesmo widget deve aparecer acima de Adicionar ao carrinho.",
  "setup.previewLive": "Pré-visualizar num produto ativo",
  "setup.createTitle": "Criar uma oferta",
  "setup.createBody":
    "Defina escalões Compre 2 / Compre 3 ou uma oferta compre 1, leve 1 e coloque a oferta em Ativa.",
  "setup.showOffersTitle": "Mostrar ofertas nas páginas de produto",
  "setup.showOffersBody":
    "O pagamento já funciona quando uma oferta está ativa. Um Guardar no editor de temas coloca o widget nas páginas de produto.",

  "theme.liveOnProductPages": "Visível nas páginas de produto",
  "theme.liveAtCheckout": "Os descontos por quantidade estão ativos no pagamento",
  "theme.embedOn":
    "{name} está ativo no tema publicado. Os descontos no pagamento e o widget da página de produto estão ambos ligados. Altere produtos, percentagens ou cores do widget quando quiser.",
  "theme.embedOff":
    "Compre 2 e poupe 10% e Compre 3 e poupe 15% já se aplicam no pagamento em cada produto. Os compradores não introduzem um código. Altere produtos ou percentagens quando quiser.",
  "theme.optionalWidget":
    "Opcional: mostre a mesma oferta nas páginas de produto. Ative {name} no editor de temas para definir o título e as cores e clique em Guardar.",
  "theme.previewNamedOn": "Pré-visualização de {title} numa página de produto.",
  "theme.previewLiveWidget": "Pré-visualização do widget ativo da página de produto.",
  "theme.previewNamedCheckout":
    "Pré-visualização de {title} — isto já é o que o pagamento vai descontar.",
  "theme.previewInsideApp":
    "Pré-visualização dentro da aplicação. O pagamento já usa estes escalões.",
  "theme.previewAria": "Exemplo de ofertas por quantidade",
  "theme.openLiveProduct": "Abrir produto ativo",
  "theme.blockFallback": "Ofertas BundleStack",

  "health.activeOffers": "Ofertas ativas",
  "health.activeOffersOk": "{count} oferta(s) ativa(s) configurada(s).",
  "health.activeOffersNone":
    "Nenhuma oferta ativa. Crie uma e defina o estado como Ativa.",
  "health.createOffer": "Criar oferta",
  "health.shopifyDiscounts": "Descontos da Shopify",
  "health.discountsOk": "Todas as ofertas ativas têm regras de desconto associadas.",
  "health.discountsMissing":
    "{count} oferta(s) ativa(s) sem descontos sincronizados.",
  "health.syncDiscounts": "Sincronizar descontos",
  "health.verification": "Verificação de descontos",
  "health.verificationOk": "Todas as regras de desconto foram verificadas na Shopify.",
  "health.verificationMissing": "{count} desconto(s) em falta na Shopify.",
  "health.recreate": "Recriar descontos",
  "health.storefrontApi": "API da montra",
  "health.storefrontOk": "Proxy da aplicação configurado em /apps/bundlestack/offers",
  "health.ok": "ok",
  "health.warning": "aviso",
  "health.error": "erro",

  "offers.title": "Ofertas",
  "offers.create": "Criar oferta",
  "offers.intro":
    "As ofertas por quantidade e compre 1, leve 1 incentivam a comprar mais — sincronizadas automaticamente como descontos da Shopify no pagamento.",
  "offers.emptyHeading": "Ainda não há ofertas",
  "offers.emptyBody":
    "Crie uma oferta por quantidade — p. ex. \"Compre 2, poupe 10%\" — ou uma oferta compre 1, leve 1 e atribua-a a produtos ou coleções.",
  "offers.count": "{count} oferta",
  "offers.count_other": "{count} ofertas",
  "offers.deleteAllTitle": "Eliminar todas as ofertas?",
  "offers.deleteAllA11y": "Confirmar a eliminação de todas as ofertas",
  "offers.deleteAllBody":
    "Isto eliminará permanentemente {count} oferta(s) e removerá todos os descontos sincronizados da Shopify. Esta ação não pode ser anulada.",
  "offers.edit": "Editar oferta",
  "offers.editTitle": "Editar oferta",
  "offers.createTitle": "Criar oferta",
  "offers.back": "← Voltar às ofertas",
  "offers.details": "Detalhes da oferta",
  "offers.name": "Nome da oferta",
  "offers.namePlaceholder": "Oferta de desconto por volume",
  "offers.type": "Tipo de oferta",
  "offers.typeQuantity": "Desconto por quantidade",
  "offers.typeBogo": "Compre um, leve outro grátis",
  "offers.products": "Produtos",
  "offers.productsHelp":
    "Aplique esta oferta a todo o catálogo, a produtos específicos ou a coleções. As ofertas de coleção incluem produtos adicionados mais tarde.",
  "offers.allProducts": "Todos os produtos",
  "offers.allProductsBogo":
    "Os compradores recebem o artigo grátis em cada produto quando compram a quantidade exigida.",
  "offers.allProductsQty":
    "Os compradores veem os escalões Compre 2 / Compre 3 em cada página de produto.",
  "offers.specificProducts": "Produtos específicos",
  "offers.collections": "Coleções",
  "offers.collectionsHelp":
    "Os compradores veem esta oferta em cada produto das coleções selecionadas. Podem misturar produtos diferentes dessas coleções para chegar a Compre 2 ou mais. Os novos produtos adicionados mais tarde são incluídos automaticamente.",
  "offers.browse": "Procurar produtos",
  "offers.browseCollections": "Procurar coleções",
  "offers.bogoSection": "Compre um, leve outro",
  "offers.tiersSection": "Escalões de quantidade",
  "offers.bogoHelp":
    "As unidades correspondentes mais baratas saem grátis quando o comprador compra a quantidade exigida do mesmo produto.",
  "offers.tiersHelp": "Defina os escalões de quantidade e o desconto a aplicar.",
  "offers.buy": "Compre",
  "offers.getFree": "Receba grátis",
  "offers.minQty": "Quantidade mínima",
  "offers.discount": "Desconto",
  "offers.removeTier": "Remover escalão {n}",
  "offers.remove": "Remover",
  "offers.addTier": "Adicionar escalão",
  "offers.summary": "Resumo",
  "offers.deal": "Oferta",
  "offers.redemptions": "Utilizações",
  "offers.discountsSynced": "Descontos sincronizados",
  "offers.status": "Estado",
  "offers.danger": "Zona de perigo",
  "offers.dangerBody":
    "Elimine esta oferta permanentemente e remova os respetivos descontos da Shopify.",
  "offers.productCount": "{count} produto",
  "offers.productCount_other": "{count} produtos",
  "offers.collectionCount": "{count} coleção",
  "offers.collectionCount_other": "{count} coleções",
  "offers.tierCount": "{count} escalão",
  "offers.tierCount_other": "{count} escalões",
  "offers.tiersRedemptions":
    "{tiers} escalão(ões) · {uses} utilizações",
  "offers.syncedToShopify": " · sincronizado com a Shopify",
  "offers.buyPlusOff": "Compre {qty}+ → {off}",
  "offers.buyQty": "Compre {qty}+",
  "offers.pctOff": "{value}% de desconto",
  "offers.amtOff": "${value} de desconto",
  "offers.redemptionsCount": "{count} utilizações",
  "offers.synced": "Sincronizado com a Shopify",
  "offers.notSynced": "Ainda não sincronizado",
  "offers.deleteConfirm":
    "Eliminar \"{title}\"? Os descontos sincronizados da Shopify serão removidos.",
  "offers.mixed": "Misto",
  "offers.percentage": "Percentagem",
  "offers.fixedAmount": "Montante fixo",
  "offers.bogo": "Compre 1, leve 1",
  "offers.quantityBreak": "Desconto por quantidade",
  "offers.upToPct": "Até {value}% de desconto",
  "offers.upToAmt": "Até ${value} de desconto",

  "widget.look": "Aspeto do widget",
  "widget.lookHelp":
    "Título e cores do widget da página de produto. Combinar com o tema usa os botões e o texto da sua loja. Os descontos no pagamento mantêm-se iguais.",
  "widget.presets": "Estilos predefinidos",
  "widget.heading": "Título",
  "widget.matchTheme": "Combinar com o tema",
  "widget.emerald": "Esmeralda",
  "widget.navy": "Azul-marinho",
  "widget.liveTheme":
    "As páginas de produto ativas usam as cores de Adicionar ao carrinho e do texto do seu tema. A pré-visualização abaixo é um exemplo.",
  "widget.themeNote": "As cores seguem o tema ativo.",
  "widget.preview": "Pré-visualização",
  "widget.accent": "Destaque",
  "widget.background": "Fundo",
  "widget.text": "Texto",
  "widget.selectedRow": "Linha selecionada",
  "widget.colorAria": "Cor de {label}",
  "widget.layout": "Disposição dos escalões",
  "widget.layoutHelp":
    "Mostre os escalões de quantidade como lista vertical, linha horizontal que muda de linha ou grelha de escalões com a mesma largura.",
  "widget.layoutStack": "Lista vertical",
  "widget.layoutRow": "Linha horizontal",
  "widget.layoutWrap": "Mudança de linha horizontal",
  "widget.previewQty": "Quantidade",
  "widget.previewAtc": "Adicionar ao carrinho",
  "widget.placement": "Posição",
  "widget.placementHelp":
    "Onde o widget fica na página de produto. Abaixo do preço deixa-o acima do seletor de quantidade e de Adicionar ao carrinho.",
  "widget.placementTheme": "Posição do editor de temas",
  "widget.placementAfterPrice": "Abaixo do preço, acima de Adicionar ao carrinho",
  "widget.placementBeforeAtc": "Logo acima de Adicionar ao carrinho",
  "billing.switchFree": "Mudar para Grátis",
  "billing.changeInShopify": "Mudar para {plan} na Shopify",
  "billing.upgradeTo": "Passar para {plan}",
  "billing.downgradeTo": "Descer para {plan}",
  "billing.perMonth": "/ mês",
  "billing.cancelPaid": "Cancelar subscrição paga",
  "billing.approvePending":
    "Aprove o plano {plan} ({price}/mês) na Shopify para ativar a faturação. O seu plano atual continua a ser {current} até a aprovação estar concluída.",
  "billing.approveInShopify": "Aprovar {plan} na Shopify",
  "billing.testMode":
    "O modo de faturação de teste está ativo nesta loja — as cobranças aparecem como subscrições de teste até instalar numa loja ativa.",
  "billing.removeTheme": "Remover o bloco do tema:",

  "storefront.heading": "Compre mais, poupe mais",
  "storefront.buy": "Compre {qty}",
  "storefront.buyGetFree": "Compre {buy} e receba {get} grátis",
  "storefront.buySave": "Compre {qty}, poupe {saving}",
  "storefront.free": "Grátis",
  "storefront.savePercent": "Poupe {value}%",
  "storefront.saveAmount": "Poupe {value}",
  "storefront.each": "unid.",
  "storefront.unitEach": "{price} unid.",

  "picker.search": "Pesquisar produtos",
  "picker.searchCollections": "Pesquisar coleções",
  "picker.empty":
    "Nenhum produto selecionado. Clique em procurar para escolher produtos desta oferta.",
  "picker.emptyCollections":
    "Nenhuma coleção selecionada. Clique em procurar para escolher coleções desta oferta.",
  "picker.included": "Incluído na oferta",
  "picker.remove": "Remover {title}",

  "table.recent": "Ofertas recentes",
  "table.empty": "Ainda não há ofertas. ",
  "table.createFirst": "Crie a sua primeira oferta",
  "table.offerName": "Nome da oferta",
  "table.status": "Estado",
  "table.products": "Produtos",
  "table.discountType": "Tipo de desconto",
  "table.created": "Criada",
  "table.redemptions": "Utilizações",
  "table.edit": "Editar",
  "table.viewAll": "Ver todas as ofertas",

  "top.title": "Ofertas com melhor desempenho",
  "top.empty": "Crie uma oferta para ver o desempenho aqui.",
  "top.uses": "{count} utilizações",

  "chart.title": "Utilizações de desconto ao longo do tempo",
  "chart.empty":
    "As utilizações aparecem aqui quando os compradores usam os seus escalões.",
  "chart.aria": "Utilizações de desconto nos últimos 30 dias",

  "promotions.title": "Promoções",
  "promotions.introPaid":
    "Aumente o valor da encomenda para além dos descontos por quantidade. Cada tipo sincroniza automaticamente com o pagamento — os compradores veem a oferta na página de produto depois de guardar o bloco do tema.",
  "promotions.introFree":
    "Compre 1, leve 1, ofertas, mix and match e comprados em conjunto estão incluídos. Os compradores escolhem cada peça do mix and match na página de produto. Os construtores de packs desbloqueiam-se no Pro.",
  "promotions.count": "{count} promoção",
  "promotions.count_other": "{count} promoções",
  "promotions.live": "{count} ativas",
  "promotions.bogo": "Compre 1, leve 1",
  "promotions.bogoShort": "1+1",
  "promotions.bogoDesc":
    "Compre X e receba Y grátis ou com desconto — um upsell clássico por volume.",
  "promotions.bogoExample": "Compre 1, receba 1 grátis",
  "promotions.gifts": "Ofertas",
  "promotions.giftsShort": "Ofertas",
  "promotions.giftsDesc":
    "Recompense carrinhos que atingem um limiar de gasto ou quantidade com um produto grátis.",
  "promotions.giftsExample": "Oferta acima de 50 $",
  "promotions.mix": "Mix and match",
  "promotions.mixShort": "Mix",
  "promotions.mixDesc":
    "Quando o comprador escolhe Compre 2 ou mais, seleciona cada peça entre os produtos ou coleções escolhidos. O desconto aplica-se no pagamento.",
  "promotions.mixExample": "Quaisquer 3, 15% de desconto",
  "promotions.builder": "Construtor de packs",
  "promotions.builderShort": "Packs",
  "promotions.builderDesc":
    "Kits guiados em vários passos (escolha a base, extras e complementos) com um preço de pack.",
  "promotions.builderExample": "Escolha um kit, poupe 10%",
  "promotions.fbt": "Comprados frequentemente em conjunto",
  "promotions.fbtShort": "Conjunto",
  "promotions.fbtDesc":
    "Upsells na página de produto que descontam artigos complementares comprados em conjunto.",
  "promotions.fbtExample": "Complemento com 10% de desconto",
  "promotions.locked":
    "Este tipo de promoção está incluído no plano {plan}. O seu plano atual é {current}.",
  "promotions.deleteConfirm":
    "Eliminar \"{title}\"? Esta ação não pode ser anulada.",
  "promotions.synced": " · sincronizado no pagamento",
  "promotions.pending": " · sincronização do pagamento pendente",
  "promotions.newTitle": "Nova {label}",
  "promotions.details": "Detalhes da oferta",
  "promotions.name": "Nome",
  "promotions.getProducts": "Produtos a receber",
  "promotions.giftProducts": "Produtos de oferta",
  "promotions.recommended": "Produtos recomendados",
  "promotions.rules": "Regras",
  "promotions.buyQty": "Quantidade a comprar",
  "promotions.getQty": "Quantidade a receber",
  "promotions.getDiscount": "Desconto a receber",
  "promotions.free": "Grátis",
  "promotions.pctOff": "Percentagem de desconto",
  "promotions.fixedOff": "Montante fixo de desconto",
  "promotions.discountValue": "Valor do desconto",
  "promotions.sameProduct": "Mesmo produto",
  "promotions.sameYes": "Sim (mesmo produto)",
  "promotions.sameNo": "Não (outros produtos a receber)",
  "promotions.minSubtotal": "Subtotal mín. (USD)",
  "promotions.minQty": "Quantidade mín.",
  "promotions.giftQty": "Quantidade de oferta",
  "promotions.autoAdd": "Adicionar oferta automaticamente",
  "promotions.autoNo": "Não — o cliente escolhe",
  "promotions.autoYes": "Sim — adicionar automaticamente",
  "promotions.minItems": "Artigos mínimos",
  "promotions.discountType": "Tipo de desconto",
  "promotions.percentage": "Percentagem",
  "promotions.fixedAmount": "Montante fixo",
  "promotions.steps": "Passos",
  "promotions.bundleDiscountType": "Tipo de desconto do pack",
  "promotions.headline": "Título de destaque",
  "promotions.requireAll": "Exigir todos os recomendados",
  "promotions.summaryBuyGet": "Compre {buy}, receba {get} {deal}",
  "promotions.summaryGiftOver": "Oferta acima de ${amount}",
  "promotions.summaryGiftAt": "Oferta a partir de {count} artigos",
  "promotions.summaryGift": "Oferta de brinde",
  "promotions.summaryMix": "Quaisquer {count}+ · {off}",
  "promotions.summaryBuilder": "{count} passos · {off}",
  "promotions.summaryFbt": "{count} upsell(s) · {off}",
  "promotions.back": "← Voltar",
  "promotions.createTitle": "Criar {label}",
  "promotions.editTitle": "Editar {label}",
  "promotions.dealFree": "grátis",
  "promotions.dealPct": "{value}% de desconto",
  "promotions.dealAmt": "${value} de desconto",
  "promotions.backTo": "← Voltar a {label}",
  "promotions.allPromotions": "← Todas as promoções",
  "promotions.syncHelp":
    "As ofertas ativas de {label} sincronizam com a Shopify através da função de desconto do BundleStack. {description}",
  "promotions.anchorProducts": "Produtos âncora",
  "promotions.productsHelp": "Produtos incluídos nesta promoção.",
  "promotions.mixTargeting": "Artigos para misturar",
  "promotions.mixTargetingHelp":
    "Os compradores escolhem cada peça entre produtos específicos, qualquer coleção ou as coleções que selecionar.",
  "promotions.anyCollection": "Qualquer coleção",
  "promotions.anyCollectionHelp":
    "O comprador escolhe uma coleção a que este produto pertence e depois produtos dessa coleção.",
  "promotions.productsHelpGift":
    "Produtos qualificadores opcionais. Deixe vazio para aplicar em toda a loja quando os limiares forem atingidos.",
  "promotions.productsHelpFbt":
    "Produtos onde o upsell de comprados em conjunto deve aparecer.",
  "promotions.getProductsHelp":
    "Produtos que o comprador recebe com desconto quando a condição de compra é cumprida.",
  "promotions.giftProductsHelp":
    "Produtos atribuídos quando o carrinho atinge o limiar.",
  "promotions.recommendedHelp":
    "Artigos complementares com desconto quando comprados com um produto âncora.",
  "promotions.browseGet": "Procurar produtos a receber",
  "promotions.browseGift": "Procurar produtos de oferta",
  "promotions.browseRecommended": "Procurar produtos recomendados",
  "promotions.dangerBody": "Elimine permanentemente esta oferta de {label}.",
  "promotions.deleteOffer": "Eliminar oferta",
  "promotions.emptyTitle": "Ainda não há {label}",
  "promotions.deleteAllTitle": "Eliminar todas as ofertas de {label}?",
  "promotions.deleteAllA11y": "Confirmar a eliminação de todas as ofertas de {label}",
  "promotions.deleteAllBody":
    "Isto eliminará permanentemente {count} oferta(s).",
  "promotions.defaultSteps":
    "Passos predefinidos: \"Escolha a sua base\" e \"Adicione extras\". Os seletores de produto por passo chegam numa atualização seguinte.",
  "promotions.newName": "Nova {label}",

  "coupons.title": "Cupões",
  "coupons.locked":
    "Os cupões estão incluídos no plano {plan}. O seu plano atual é {current}.",
  "coupons.create": "Criar cupão",
  "coupons.intro":
    "Códigos de pagamento com uma percentagem ou um montante fixo de desconto. Os compradores introduzem o código no pagamento — são códigos de desconto da Shopify, não saldos de cartão-oferta.",
  "coupons.emptyTitle": "Crie o seu primeiro código",
  "coupons.emptyBody":
    "Experimente algo fácil de lembrar, como SAVE10 para 10% de desconto, ou um montante fixo como crédito no pagamento.",
  "coupons.noCodes": "Ainda não há códigos",
  "coupons.deleteAllTitle": "Eliminar todos os cupões?",
  "coupons.deleteAllA11y": "Confirmar a eliminação de todos os cupões",
  "coupons.deleteAllBody":
    "Isto eliminará permanentemente {count} cupão(ões) e removerá os códigos de desconto sincronizados da Shopify.",
  "coupons.deleteConfirm":
    "Eliminar \"{title}\" ({code})? O código de desconto sincronizado da Shopify será removido.",
  "coupons.synced": "Sincronizado com a Shopify",
  "coupons.notSynced": "Ainda não sincronizado",
  "coupons.details": "Detalhes do cupão",
  "coupons.name": "Nome",
  "coupons.code": "Código",
  "coupons.discount": "Desconto",
  "coupons.type": "Tipo",
  "coupons.pctOff": "Percentagem de desconto",
  "coupons.fixedOff": "Montante fixo de desconto",
  "coupons.limits": "Limites e calendário",
  "coupons.usageLimit": "Limite total de utilizações",
  "coupons.oncePer": "Uma vez por cliente",
  "coupons.starts": "Começa em",
  "coupons.ends": "Termina em",
  "coupons.summary": "Resumo",
  "coupons.usage": "Utilização",
  "coupons.status": "Estado",
  "coupons.danger": "Zona de perigo",
  "coupons.back": "← Voltar aos cupões",
  "coupons.createTitle": "Criar cupão",
  "coupons.editTitle": "Editar cupão",
  "coupons.discountHelp":
    "Os cupões percentuais reduzem o carrinho numa percentagem. Os cupões de montante fixo funcionam como um crédito no pagamento (sincronizados como código de desconto da Shopify — não como saldo de cartão-oferta da Shopify).",
  "coupons.percent": "Percentagem",
  "coupons.amountUsd": "Montante (USD)",
  "coupons.unlimited": "Ilimitado",
  "coupons.usageTotal": "{count} no total",
  "coupons.oncePerSuffix": " · uma vez por cliente",
  "coupons.dangerBody":
    "Elimine este cupão permanentemente e remova o respetivo código de desconto da Shopify.",
  "coupons.namePlaceholder": "Saldos de verão",
  "coupons.defaultTitle": "Desconto de boas-vindas",
  "coupons.lockedBanner":
    "Os cupões estão incluídos no plano {plan}. O seu plano atual é {current}.",

  "billing.title": "Faturação e desinstalação",
  "billing.hosted":
    "As alterações de plano usam a página de planos alojada pela Shopify. Abra Suporte abaixo para aprovar a cobrança de 2 $/mês no admin da Shopify.",
  "billing.intro":
    "A aplicação é grátis. Adicione apoio ao cliente por 2 $/mês, faturado através da Shopify num ciclo de 30 dias. Cancele quando quiser.",
  "billing.current": "Plano atual",
  "billing.plan": "Plano",
  "billing.monthly": "Preço mensal",
  "billing.redemptions": "Utilizações de desconto",
  "billing.subscription": "Subscrição da Shopify",
  "billing.active": "Ativa: {name}",
  "billing.plans": "Planos de preços",
  "billing.plansIntro":
    "Grátis inclui descontos por quantidade, compre 1, leve 1, ofertas, mix and match, upsells na página de produto e cupões. O plano Pro desbloqueia construtores de packs e ajuda por e-mail — aprove a cobrança de 2 $/mês na Shopify. Pode voltar a Grátis quando quiser sem reinstalar.",
  "billing.how": "Como funciona a faturação",
  "billing.howFree":
    "Grátis inclui ofertas ilimitadas de desconto por quantidade, compre 1, leve 1 e ofertas, mix and match, upsells na página de produto, cupões, o widget do tema e etiquetas nas fotografias, e descontos automáticos da Shopify",
  "billing.howPro":
    "O Pro custa 2 $/mês e acrescenta construtores de packs e apoio ao cliente por e-mail — aprove a cobrança na Shopify (não é cobrado automaticamente)",
  "billing.howReturn": "Volte a Grátis quando quiser a partir desta página",
  "billing.howRedemptions":
    "As utilizações de desconto são contadas a partir dos descontos automáticos sincronizados da Shopify",
  "billing.howUninstall": "A desinstalação interrompe de imediato novas cobranças",
  "billing.uninstall": "Garantia de desinstalação limpa",
  "billing.uninstallBody":
    "Quando desinstala o BundleStack, removemos automaticamente todas as regras de desconto criadas pela aplicação. A configuração das ofertas é mantida por um curto período caso reinstale e depois é eliminada quando a Shopify envia o pedido de apagamento dos dados da loja (no prazo de 48 horas).",
  "billing.deleted": "✓ Todos os descontos automáticos do BundleStack são eliminados",
  "billing.erased":
    "✓ Os dados das ofertas são apagados no webhook shop/redact da Shopify",
  "billing.openTheme": "Abrir editor de temas",
  "billing.choose": "Escolher {plan}",
  "billing.downgrade": "Voltar a Grátis",
  "billing.currentBadge": "Plano atual",
  "billing.freeCap":
    "Descontos por quantidade, compre 1, leve 1, ofertas, mix and match, upsells na página de produto e cupões",
  "billing.proCap":
    "Construtores de packs e apoio por e-mail",
  "billing.freeF0": "Ofertas ilimitadas de desconto por quantidade, compre 1, leve 1 e ofertas",
  "billing.freeF1": "Mix and match com seletor de peças na página de produto",
  "billing.freeF2": "Códigos de desconto no pagamento (cupões)",
  "billing.freeF3": "Widget do tema na página de produto e etiquetas nas fotografias",
  "billing.freeF4": "Sincronização automática de descontos da Shopify",
  "billing.freeF5": "Monitor do estado da loja",
  "billing.proF0": "Tudo o que está no Grátis",
  "billing.proF1":
    "Construtores de packs",
  "billing.proF2": "Apoio ao cliente por e-mail",
  "billing.proF3": "Apoio ao cliente por e-mail",

  "support.title": "Suporte",
  "support.thanks":
    "Obrigado — recebemos a sua mensagem. Se for necessária uma resposta, usaremos o e-mail da sua conta de equipa da Shopify.",
  "support.account": "A sua conta da Shopify",
  "support.store": "Loja: {shop}",
  "support.signedIn": "Sessão iniciada como: {name}",
  "support.replies":
    "As respostas vão para o e-mail da sua conta de equipa da Shopify — o mesmo que usa para iniciar sessão no admin da Shopify.",
  "support.send": "Enviar uma mensagem",
  "support.subject": "Assunto",
  "support.subjectPh": "Resumo breve do seu problema",
  "support.message": "Mensagem",
  "support.messagePh":
    "Inclua os passos para reproduzir, o nome da oferta e o que esperava que acontecesse.",
  "support.privacyNote":
    "Não inclua nomes, e-mails nem detalhes de encomendas de clientes. Usamos o seu e-mail de início de sessão da Shopify para o acompanhamento — não é necessário um endereço de suporte separado.",
  "support.sendBtn": "Enviar mensagem",
  "support.locked":
    "O apoio ao cliente por e-mail está incluído no plano Pro por 2 $/mês, juntamente com os construtores de packs. Descontos por quantidade, compre 1, leve 1, ofertas, mix and match, upsells na página de produto e cupões continuam no Grátis.",
  "support.faq": "Perguntas frequentes",
  "support.faqDiscount": "O desconto não aparece no pagamento?",
  "support.faqDiscountBody":
    " Confirme que a oferta está Ativa, que o produto está incluído e que a quantidade no carrinho atinge o mínimo do escalão.",
  "support.faqWidget": "Falta o widget?",
  "support.faqWidgetBody":
    " Editor de temas → modelo de produto → adicione o bloco BundleStack. Verifique o estado da loja no Painel.",
  "support.faqUninstall": "Vai desinstalar?",
  "support.faqUninstallBody":
    " Os descontos e os dados das ofertas são removidos automaticamente quando desinstala a aplicação.",
  "support.required": "O assunto e a mensagem são obrigatórios.",
  "support.proOnly":
    "O apoio ao cliente está incluído no plano Pro (2 $/mês).",

  "connect.title": "Ligar assistentes de IA",
  "connect.planNote":
    "O MCP está incluído no Grátis para descontos por quantidade, compre 1, leve 1, ofertas, mix and match, comprados em conjunto e cupões. Os construtores de packs continuam no Pro.",
  "connect.urlHeading": "URL do servidor MCP",
  "connect.urlBody":
    "Adicione este URL MCP remoto no Claude, ChatGPT ou Cursor. A ligação fica limitada a esta loja e usa o início de sessão da Shopify ou um token desta página.",
  "connect.shop": "Loja ligada: {shop}",
  "connect.tokenHeading": "Token de ligação",
  "connect.tokenBody":
    "Crie um token para aplicações que usam um cabeçalho Bearer. Copie-o agora — o BundleStack guarda apenas um hash.",
  "connect.tokenOnce": "Copie este token agora. Não voltará a ser mostrado.",
  "connect.tokenName": "Nome do token",
  "connect.tokenNamePlaceholder": "Claude no meu portátil",
  "connect.createToken": "Criar token",
  "connect.oauthHeading": "Ligar com o início de sessão da Shopify",
  "connect.oauthBody":
    "As aplicações que suportam OAuth de MCP remoto podem abrir o URL acima e iniciar sessão com a Shopify. Não é preciso colar um token.",
  "connect.stepClaude":
    "Claude: Definições → Conectores → Adicionar conector personalizado → cole o URL MCP e conclua o início de sessão da Shopify.",
  "connect.stepChatgpt":
    "ChatGPT: Definições → Conectores → adicione um servidor MCP remoto com o URL acima.",
  "connect.stepCursor":
    "Cursor: adicione um servidor MCP com o URL e o token Authorization Bearer desta página.",
  "connect.toolsHeading": "O que os assistentes podem fazer",
  "connect.toolsBody":
    "Os assistentes podem listar e editar as ofertas BundleStack desta loja. As escritas que alteram descontos ativos pedem confirmação primeiro.",
  "connect.toolsRead":
    "Leitura: listar e ver ofertas, promoções e cupões; plano; estado da loja; estado de sincronização.",
  "connect.toolsWrite":
    "Escrita: criar ou atualizar ofertas por quantidade, compre 1, leve 1, mix and match, ofertas, comprados em conjunto e cupões; pausá-las ou ativá-las.",
  "connect.toolsPro": "As ferramentas de construtor de packs exigem o plano Pro.",
  "connect.connectedHeading": "Ligações ativas",
  "connect.connectedEmpty": "Ainda não há assistentes de IA ligados.",
  "connect.revoke": "Revogar",
};

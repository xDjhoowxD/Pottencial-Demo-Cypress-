class HomePage {

  // Element Mapping

  logo() {
    return cy.get('#new-main-header div.MenuLeft div.logo button img')
  }

  menuIcon() {
    return cy.get('#new-main-header button.menu-toggler img')
  }

  menuText() {
    return cy.get('#new-main-header button.menu-toggler span')
  }

  mainCTA() {
    return cy.get('#page-new-home a.css-iurbfy')
  }

  productsTitle() {
    return cy.get('#section-products h1.css-1gnaljv')
  }

  sectionWtsTitle() {
    return cy.get('#page-new-home section.SectionWTS h1.css-1gnaljv')
  }

  garantiaTitle() {
    return cy.get('#section-products div:nth-child(1) > div.BoxList > div.css-0 > h4.css-1o739tu')
  }

  garantiaDescription() {
    return cy.get('#section-products div:nth-child(1) > div.BoxList > div.css-0 > p.css-797zfy')
  }

  garantiaButton() {
    return cy.get('#section-products a[href="/seguro-garantia"]')
  }

  garantiaJudicialTitle() {
    return cy.get('#section-products div:nth-child(2) > div.BoxList > div.css-0 > h4.css-1o739tu')
  }

  garantiaJudicialDescription() {
    return cy.get('#section-products div:nth-child(2) > div.BoxList > div.css-0 > p.css-797zfy')
  }

  garantiaJudicialButton() {
    return cy.get('#section-products a[href="/seguro-garantia-judicial"]')
  }

  mobileMenu() {
    return cy.get('#mobile-menu')
  }

  mobileMenuItem(index) {
    return cy.get(`#mobile-menu li:nth-child(${index}) div.content`)
  }

  mobileMenuLastItem() {
    return cy.get('#mobile-menu li.last div.content')
  }

  loginButton() {
    return cy.get('#mobile-menu button.buttonLogin')
  }

  registerButton() {
    return cy.get('#mobile-menu a.buttonRegister')
  }

  productPageTitle() {
    return cy.get('#page-product h1')
  }

  productDescriptionTitle() {
    return cy.get('#page-product section.section-description h2:nth-child(1)')
  }

  productDescriptionText() {
    return cy.get('#page-product div.headline-description p:nth-child(1)')
  }

  // Methods

  accessHomePage() {
    cy.visit('https://pottencial.com.br')
  }

  validateHomeLoaded() {
    this.logo().should('be.visible')
    this.menuIcon().should('be.visible')
    this.menuText().should('be.visible')

    this.mainCTA().should('be.visible')

    this.productsTitle()
      .should('have.text', 'Qual Pottencial você precisa?')

    this.garantiaTitle()
      .should('have.text', 'Garantia')

    this.garantiaButton()
      .should('have.text', 'Saiba mais')

    this.sectionWtsTitle()
      .should('be.visible')
  }

  validateMainMenu() {
    this.menuText()
      .should('have.text', 'MENU')

    this.menuIcon().click()

    this.mobileMenuItem(1)
      .should('contain.text', 'PARA VOCÊ')

    this.mobileMenuItem(2)
      .should('contain.text', 'PARA SUA EMPRESA')

    this.mobileMenuItem(3)
      .should('contain.text', 'SOBRE NÓS')

    this.mobileMenuLastItem()
      .should('contain.text', 'SINISTROS')

    this.mobileMenuItem(5)
      .should('contain.text', 'CONSULTAR APÓLICE')

    this.mobileMenuItem(6)
      .should('contain.text', 'AGENDA ESG')

    this.mobileMenuItem(7)
      .should('contain.text', 'AJUDA')

    this.loginButton()
      .should('contain.text', 'FAZER LOGIN')

    this.registerButton()
      .should('contain.text', 'CADASTRE-SE')
  }

  validateGarantiaCard() {
    this.garantiaTitle()
      .should('have.text', 'Garantia')

    this.garantiaDescription()
      .should(
        'have.text',
        'Garanta o cumprimento de uma obrigação contratual. Substitua outras formas de caução.'
      )
  }

  accessGarantiaPage() {
    this.garantiaButton().click()
  }

  validateGarantiaPage() {
    this.productPageTitle()
      .should('have.text', 'Seguro Garantia')

    this.productDescriptionTitle()
      .should(
        'have.text',
        'O que é o seguro Pottencial Garantia?'
      )

    this.productDescriptionText()
      .should(
        'have.text',
        'O seguro Pottencial Garantia é uma solução para empresas dos setores públicos e privados que precisam garantir o cumprimento das obrigações contratuais de uma parte. A Pottencial oferece todas as modalidades do Seguro Garantia, confira cada uma delas no decorrer da página.'
      )
  }

  validateGarantiaJudicialCard() {
    this.garantiaJudicialTitle()
      .should('have.text', 'Garantia Judicial')

    this.garantiaJudicialDescription()
      .should(
        'have.text',
        'Dê continuidade às obrigações judiciais sem a descapitalizar o patrimônio das empresas.'
      )
  }

  accessGarantiaJudicialPage() {
    this.garantiaJudicialButton().click()
  }

  validateGarantiaJudicialPage() {
    this.productPageTitle()
      .should('have.text', 'Seguro Garantia Judicial')

    this.productDescriptionTitle()
      .should(
        'have.text',
        'O que é o seguro Pottencial Garantia Judicial?'
      )

    this.productDescriptionText()
      .should(
        'have.text',
        'Com o seguro Pottencial Garantia Judicial é possível dar continuidade às obrigações judiciais sem a necessidade de descapitalizar o patrimônio das empresas, otimizando custos e melhorando o fluxo de caixa, em substituição dos depósitos judiciais em dinheiro, penhora de bens e fianças bancárias.'
      )
  }

}

export default HomePage
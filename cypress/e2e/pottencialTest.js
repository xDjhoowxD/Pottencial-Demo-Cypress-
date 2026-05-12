describe('Pottencial - Home', () => {
  beforeEach(() => { 
    cy.visit('/')
  })

  it('CT001 - Validar carregamento da Home', () => {
    cy.get('#new-main-header div.MenuLeft div.logo button img').should('be.visible');
    cy.get('#new-main-header button.menu-toggler img').should('be.visible');
    cy.get('#new-main-header button.menu-toggler span').should('be.visible');
    cy.get('#page-new-home a.css-iurbfy').should('be.visible');
    cy.get('#section-products h1.css-1gnaljv').should('have.text', 'Qual Pottencial você precisa?');
    cy.get('#section-products div:nth-child(1) > div.BoxList > div.css-0 > h4.css-1o739tu').should('have.text', 'Garantia');
    cy.get('#section-products a[href="/seguro-garantia"]').should('have.text', 'Saiba mais');
    cy.get('#page-new-home section.SectionWTS h1.css-1gnaljv').should('be.visible');
  })

  it('CT002 - Validar menu principal', () => {
    cy.get('#new-main-header button.menu-toggler span').should('have.text', 'MENU');
    cy.get('#new-main-header button.menu-toggler img').click();
    cy.get('#mobile-menu li:nth-child(1) button div.content').should('have.text', 'PARA VOCÊ');
    cy.get('#mobile-menu li:nth-child(2) div.content').should('have.text', 'PARA SUA EMPRESA');
    cy.get('#mobile-menu li:nth-child(3) div.content').should('have.text', 'SOBRE NÓS');
    cy.get('#mobile-menu li.last div.content').should('have.text', 'SINISTROS');
    cy.get('#mobile-menu li:nth-child(5) div.content').should('have.text', 'CONSULTAR APÓLICE');
    cy.get('#mobile-menu li:nth-child(6) div.content').should('have.text', 'AGENDA ESG');
    cy.get('#mobile-menu li:nth-child(7) div.content').should('have.text', 'AJUDA');
    cy.get('#mobile-menu button.buttonLogin').should('have.text', 'FAZER LOGIN');
    cy.get('#mobile-menu a.buttonRegister').should('have.text', 'CADASTRE-SE');
  })

  it('CT003 - Validar seguro Garantia', () => {
    cy.get('#section-products div:nth-child(1) > div.BoxList > div.css-0 > h4.css-1o739tu').should('have.text', 'Garantia');
    cy.get('#section-products div:nth-child(1) > div.BoxList > div.css-0 > p.css-797zfy').should('have.text', 'Garanta o cumprimento de uma obrigação contratual. Substitua outras formas de caução.');
    cy.get('#section-products a[href="/seguro-garantia"]').click();
    cy.get('#page-product h1.css-1kui7sx').should('have.text', 'Seguro Garantia');
    cy.get('#page-product section.section-description h2:nth-child(1)').should('have.text', 'O que é o seguro Pottencial Garantia?');
    cy.get('#page-product div.headline-description p:nth-child(1)').should('have.text', 'O seguro Pottencial Garantia é uma solução para empresas dos setores públicos e privados que precisam garantir o cumprimento das obrigações contratuais de uma parte. A Pottencial oferece todas as modalidades do Seguro Garantia, confira cada uma delas no decorrer da página.');
  })

  it('CT004 - Validar seguro Garantia Judicial', () => {
    cy.get('#section-products div:nth-child(2) > div.BoxList > div.css-0 > h4.css-1o739tu').should('have.text', 'Garantia Judicial');
    cy.get('#section-products div:nth-child(2) > div.BoxList > div.css-0 > p.css-797zfy').should('have.text', 'Dê continuidade às obrigações judiciais sem a descapitalizar o patrimônio das empresas.');
    cy.get('#section-products a[href="/seguro-garantia-judicial"]').click();
    cy.get('#page-product h1.css-1gnaljv').should('have.text', 'Seguro Garantia Judicial');
    cy.get('#page-product section.section-description h2:nth-child(1)').should('have.text', 'O que é o seguro Pottencial Garantia Judicial?');
    cy.get('#page-product div.headline-description p:nth-child(1)').should('have.text', 'Com o seguro Pottencial Garantia Judicial é possível dar continuidade às obrigações judiciais sem a necessidade de descapitalizar o patrimônio das empresas, otimizando custos e melhorando o fluxo de caixa, em substituição dos depósitos judiciais em dinheiro, penhora de bens e fianças bancárias.');
  })

})
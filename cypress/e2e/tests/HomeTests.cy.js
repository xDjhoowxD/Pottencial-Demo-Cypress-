import HomePage from '../pages/HomePage'

const homePage = new HomePage()

describe('Pottencial - Home', () => {

  beforeEach(() => {
    homePage.accessHomePage()
  })

  it('CT001 - Validar carregamento da Home', () => {
    homePage.validateHomeLoaded()
  })

  it('CT002 - Validar menu principal', () => {
    homePage.validateMainMenu()
  })

  it('CT003 - Validar seguro Garantia', () => {
    homePage.validateGarantiaCard()
    homePage.accessGarantiaPage()
    homePage.validateGarantiaPage()
  })

  it('CT004 - Validar seguro Garantia Judicial', () => {
    homePage.validateGarantiaJudicialCard()
    homePage.accessGarantiaJudicialPage()
    homePage.validateGarantiaJudicialPage()
  })

})
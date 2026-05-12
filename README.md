# Pottencial - Cypress Test Automation

Projeto de automação de testes end-to-end desenvolvido para o site da Pottencial utilizando Cypress.

O projeto segue o padrão Page Object Model (POM), promovendo organização, reutilização de código e melhor manutenção da suíte de testes automatizados.

---

# Tecnologias utilizadas

- Node.js
- Cypress
- JavaScript

---

# Padrões utilizados

- Page Object Model (POM)
- Estrutura modular
- Separação entre testes e páginas
- HTML Reports
- Evidências automáticas
- Testes independentes

---

# Estrutura do projeto

```txt
project-root/
│
├── cypress/
│   │
│   ├── e2e/
│   │   └── pottencial-home.cy.js
│   │
│   ├── pages/
│   │   └── HomePage.js
│   │
│   ├── reports/
│   │   └── html/
│   │
│   ├── fixtures/
│   │
│   └── support/
│       ├── commands.js
│       └── e2e.js
│
├── cypress.config.js
├── package.json
└── README.md
```

---

# Instalação do projeto

## Clone o repositório

```bash
git clone <repository-url>
```

---

## Acesse a pasta do projeto

```bash
cd project-name
```

---

## Instale as dependências

```bash
npm install
```

---

# Executando os testes

## Abrir Cypress em modo visual

```bash
npx cypress open
```

---

## Executar testes em modo headless

```bash
npx cypress run
```

---

## Executar um arquivo específico

```bash
npx cypress run --spec "cypress/e2e/pottencial-home.cy.js"
```

---

# Relatórios HTML

O projeto possui geração de relatório HTML automatizado.

Após a execução dos testes, o relatório pode ser encontrado em:

```txt
cypress/reports/html
```

---

# Upload de reports no GitHub Actions

Exemplo de upload automático do report HTML:

```yaml
- name: Upload Cypress HTML Report
  uses: actions/upload-artifact@v4
  if: always()
  with:
    name: cypress-html-report
    path: cypress/reports/html
    retention-days: 30
```

---

# Cenários automatizados

| ID | Cenário |
|---|---|
| CT001 | Validar carregamento da Home |
| CT002 | Validar menu principal |
| CT003 | Validar seguro Garantia |
| CT004 | Validar seguro Garantia Judicial |

---

# Exemplo de teste

```js
import HomePage from '../pages/HomePage'

const homePage = new HomePage()

describe('Pottencial - Home', () => {

  beforeEach(() => {
    homePage.accessHomePage()
  })

  it('CT001 - Validar carregamento da Home', () => {
    homePage.validateHomeLoaded()
  })

})
```

---

# Exemplo Page Object

```js
class HomePage {

  garantiaButton() {
    return cy.get('#section-products a[href="/seguro-garantia"]')
  }

  accessGarantiaPage() {
    this.garantiaButton().click()
  }

}

export default HomePage
```

---

# Boas práticas utilizadas

- Separação entre páginas e testes
- Reutilização de métodos
- Assertions organizadas
- Uso de Page Objects
- Testes independentes
- Estrutura escalável
- Relatórios automatizados

---

# Melhorias futuras

- Integração CI/CD
- Cross-browser testing
- Testes de acessibilidade
- Visual testing
- Integração com Allure Reports
- Integração com Cypress Cloud
- Testes de API
- Fixtures dinâmicas

---

# Autor

Jhonatan da Silva Pereira

QA Engineer | Test Automation | Cypress | Playwright | API Testing | Mobile Testing

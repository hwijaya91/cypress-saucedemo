/// <reference types="cypress" />

describe('Sauce Demo', () => {
  beforeEach(() => {
    cy.visit('https://saucedemo.com')
  })

  it('TC1 - Login page UI', () => {
    cy.get('.login_logo').should('have.text', 'Swag Labs')
    cy.get('#user-name').should('have.attr', 'placeholder', 'Username')
    cy.get('#password').should('have.attr', 'placeholder', 'Password')
    cy.get('#login-button').should('be.visible')
  })

  it('TC2 - Login with valid credentials standard_user', () => {
    cy.login('standard_user','secret_sauce')
    cy.url().should('include', '/inventory.html')
    cy.get('.title').should('have.text', 'Products')
  })

  it('TC3 - Login with invalid credentials', () => {
    cy.login('standard_user','invalid_password')
    cy.get('[data-test="error"]').should('be.visible')
      .and('have.text', 'Epic sadface: Username and password do not match any user in this service')
  })

  it('TC4 - Logout Function', () => {
    cy.login('standard_user','secret_sauce')
    cy.get('#react-burger-menu-btn').click()
    cy.get('#logout_sidebar_link').click()
    cy.url().should('eq', 'https://www.saucedemo.com/')
  })

  it('TC5 - Homepage UI after login', () => {
    cy.login('standard_user','secret_sauce')
    cy.get('.app_logo').should('have.text', 'Swag Labs')
    cy.get('.shopping_cart_link').should('be.visible')
    cy.get('.inventory_list').should('be.visible')
    cy.get('.title').should('have.text', 'Products')
  })

  it('TC6 - Sort products by Price (low to high)', () => {
    cy.login('standard_user','secret_sauce')
    cy.get('.product_sort_container').select('Price (low to high)')
    cy.get('.inventory_item').first().should('contain', 'Sauce Labs Onesie')
    cy.get('.inventory_item_price').eq(0).invoke('text').then((firstPrice) => {
      cy.get('.inventory_item_price').eq(1).invoke('text').then((secondPrice) => {
        const price1 = parseFloat(firstPrice.replace('$', ''))
        const price2 = parseFloat(secondPrice.replace('$', ''))
        expect(price1).to.be.lessThan(price2)
      })
    })
  })

  it('TC7 - Sort products by Name (Z to A)', () => {
    cy.login('standard_user','secret_sauce')
    cy.get('.product_sort_container').select('Name (Z to A)')
    cy.get('.inventory_item').first().should('contain', 'T-Shirt (Red)')
  })

  it('TC8 - Add to cart function', () => {
    cy.login('standard_user','secret_sauce')
    cy.get('.inventory_item').first().within(() => {
      cy.get('button').contains('Add to cart').click()
    })
    cy.get('.shopping_cart_badge').should('have.text', '1')
    cy.get('.inventory_item').eq(1).within(() => {
      cy.get('button').contains('Add to cart').click()
    })
    cy.get('.shopping_cart_badge').should('have.text', '2')
  })

  it('TC9 - Remove from cart function', () => {
    cy.login('standard_user','secret_sauce')
    cy.get('.inventory_item').first().within(() => {
      cy.get('button').contains('Add to cart').click()
    })
    cy.get('.shopping_cart_badge').should('have.text', '1')
    cy.get('.inventory_item').eq(1).within(() => {
      cy.get('button').contains('Add to cart').click()
    })
    cy.get('.shopping_cart_badge').should('have.text', '2')
    cy.get('.inventory_item').first().within(() => {
      cy.get('button').contains('Remove').click()
    })
    cy.get('.shopping_cart_badge').should('have.text', '1')
  })

  it('TC10 - Checkout process', () => {
    cy.login('standard_user','secret_sauce')
    cy.get('.inventory_item').first().within(() => {
      cy.get('button').contains('Add to cart').click()
    })
    cy.get('.shopping_cart_link').click()
    cy.get('#checkout').click()
    cy.get('#first-name').type('Handi')
    cy.get('#last-name').type('Wijaya')
    cy.get('#postal-code').type('12345')
    cy.get('#continue').click()
    cy.get('.summary_info').should('be.visible')
    cy.get('#finish').click()
    cy.get('.complete-header').should('have.text', 'Thank you for your order!')
  })


})//describe
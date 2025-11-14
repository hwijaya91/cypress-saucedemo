# Sauce Demo - Cypress Test

## Overview
This is a simple automated testing project using **Cypress** to test the Sauce Demo web application. This project is designed to **showcase my Cypress skills** through test automation. Sauce Demo is a sample e-commerce website commonly used for practicing test automation.

## Test Application
**Sauce Demo** is a web-based shopping application located at `https://saucedemo.com`. It provides:
- User authentication (login/logout)
- Product inventory with sorting and filtering capabilities
- Shopping cart functionality
- Checkout and order completion process

## Project Structure
```
Cypress Saucedemo/
├── cypress/
│   └── e2e/
│       └── spec.cy.js (Main test file)
├── README.md
└── cypress.config.js
```

## Test Cases

| TC # | Test Name | Description | Steps | Expected Result |
|------|-----------|-------------|-------|-----------------|
| TC1 | Login page UI | Verify login page elements | Visit login page | Page displays Swag Labs logo, username placeholder, password placeholder, and login button |
| TC2 | Login with valid credentials | Login with standard_user account | Enter valid credentials and click login | User navigates to /inventory.html and sees "Products" title |
| TC3 | Login with invalid credentials | Attempt login with wrong password | Enter invalid password and click login | Error message displays: "Epic sadface: Username and password do not match any user in this service" |
| TC4 | Logout Function | Verify logout functionality | Login, click menu, click logout | User returns to login page (https://www.saucedemo.com/) |
| TC5 | Homepage UI after login | Verify inventory page UI elements | Login successfully | Page shows Swag Labs logo, shopping cart link, inventory list, and Products title |
| TC6 | Sort products by Price (low to high) | Sort products by ascending price | Login, select "Price (low to high)" filter | First product is "Sauce Labs Onesie" and its price is lower than the second product |
| TC7 | Sort products by Name (Z to A) | Sort products by name in reverse order | Login, select "Name (Z to A)" filter | First product is "T-Shirt (Red)" |
| TC8 | Add to cart function | Add two products to cart | Login, add first product, add second product | Cart badge shows "1" after first add, then shows "2" after second add |
| TC9 | Remove from cart function | Add and remove products from cart | Login, add 2 products, remove first product | Cart badge updates from "2" to "1" |
| TC10 | Checkout process | Complete full checkout | Add product, go to cart, fill checkout info, finish order | Order confirmation page displays "Thank you for your order!" |

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Tests**
   ```bash
   npx cypress open
   ```
   or for headless mode:
   ```bash
   npx cypress run
   ```

## Key Features
- ✅ Login/Logout functionality
- ✅ Product sorting (Price, Name)
- ✅ Add/Remove from cart
- ✅ Checkout process

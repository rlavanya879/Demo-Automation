# SauceDemo Automation (Playwright + JavaScript)
 
End-to-end UI and API tests for https://www.saucedemo.com.
 
## Features
- Page Object Model with a shared BasePage
- Custom fixtures that inject page objects into tests
- Login once via a setup project and reuse the saved session
- Test data in JSON, environment config in .env
- Cross-browser runs (Chromium, Firefox)
- Tags (@smoke, @regression) to run subsets
- HTML report, screenshots, video and traces on failure
- GitHub Actions pipeline
 
## Setup
npm install
npx playwright install
 
## Run
npm test                 all tests
npm run test:smoke       smoke tests only
npm run test:ui          Playwright UI mode
npm run report           open the HTML report
 
## Structure
pages/       page objects
fixtures/    custom test fixtures
test-data/   JSON test data
tests/ui     UI specs
tests/api    API specs

# Meesho Seller — Add Catalog in Bulk (Automation Flow)

આ પ્રોજેક્ટ **Meesho Supplier Panel** પર **Add Catalog in Bulk** માટે **WebdriverIO + Cucumber BDD** E2E automation છે. **Selectors અલગ ફાઇલોમાં**, business logic **Page Objects** માં, અને scenarios **Gherkin `.feature`** ફાઇલોમાં છે.

---

## 1. Meesho Supplier Panel — Manual Flow (શું થાય છે)

આ automation શું કરશે તે સમજવા પહેલા Meesho પર seller નો સામાન્ય bulk upload flow:

| Step | Action | Notes |
|------|--------|--------|
| 1 | **Login** | `supplier.meesho.com` (અથવા panel URL) પર email/mobile + password |
| 2 | **Catalog / Listings** | Side menu અથવા dashboard થી catalog / product listing વિભાગ |
| 3 | **Add Catalog in Bulk** | "Bulk upload", "Add bulk catalog", અથવા સમાન લેબલ વાળો વિકલ્પ |
| 4 | **Category select** | Product category dropdown/search — ખોટી category = template reject |
| 5 | **Download Excel template** | Selected category માટે official `.xlsx` template download |
| 6 | **Fill template** | Instructions tab + product details tab; mandatory (લાલ) fields ભરવા |
| 7 | **Images (optional path)** | કેટલાક categories માટે Images Bulk Upload → links template માં paste |
| 8 | **Upload filled Excel** | Same screen પર file input / drag-drop થી completed sheet upload |
| 9 | **Submit / Validate** | Server validation → success message અથવા error report (row-wise errors) |
| 10 | **Status** | Catalog processing / approval queue માં જોઈ શકાય |

> **મહત્વપૂર્ણ:** Meesho UI selectors અને screen labels સમય સાથે બદલાઈ શકે. Automation માં selectors અલગ file માં રાખવા (Page Object) જેથી UI change થાય ત્યારે ફક્ત એક જગ્યા update કરવી પડે.

---

## 2. Automation Scope (આ project શું cover કરે છે)

### In scope (WDIO test)

1. **Login** — `.env` માંથી URL, email, password
2. **Bulk Catalog Upload** page ખોલવું
3. **Your Category** — તમારી એક category પર click
4. **Upload Template** — `upload-files/` ફોલ્ડરમાંથી Excel select & upload
5. **Submit** — Upload/Submit બટન (જો દેખાય)
6. **Result** — success / validation message wait

### Out of scope (પહેલા phase માં નહીં)

- OTP / CAPTCHA bypass (જો login પર આવે તો manual intervention અથવા test account without OTP)
- Image bulk upload pipeline (અલગ test suite તરીકે add કરી શકાય)
- Payment, orders, returns — ફક્ત catalog bulk upload

---

## 3. Environment Variables (`.env`)

પ્રોજેક્ટ root પર `.env` બનાવો (Git માં commit **ન કરો**). `.env.example` commit કરી શકાય.

```env
# Meesho Supplier Panel
MEESHO_BASE_URL=https://supplier.meesho.com
MEESHO_LOGIN_URL=https://supplier.meesho.com/panel/v3/new/login

# Credentials (test / staging account recommended)
MEESHO_EMAIL=your-seller-email@example.com
MEESHO_PASSWORD=your-password

# Optional — timeouts (ms)
WDIO_TIMEOUT=30000
IMPLICIT_WAIT=10000

# Excel upload folder — તમારી ફાઇલ અહીં મૂકો
UPLOAD_FOLDER=./upload-files
# UPLOAD_FILE_NAME=my-catalog.xlsx

# Optional: "Your Category" માં category નામ (એક જ હોય તો ખાલી પણ ચાલે)
# BULK_CATEGORY_NAME=

# Optional: bulk page direct URL
# MEESHO_BULK_UPLOAD_URL=
```

| Variable | Purpose |
|----------|---------|
| `MEESHO_BASE_URL` | Panel home / base domain |
| `MEESHO_LOGIN_URL` | Login page URL |
| `MEESHO_EMAIL` / `MEESHO_PASSWORD` | Seller login |
| `UPLOAD_FOLDER` | Excel મૂકવાનો ફોલ્ડર (default: `upload-files/`) |
| `UPLOAD_FILE_NAME` | ચોક્કસ ફાઇલ નામ (optional) |
| `BULK_CATEGORY_NAME` | Your Category click માટે નામ (optional) |
| `MEESHO_BULK_UPLOAD_URL` | Bulk page direct link (optional) |

**Security:** `.gitignore` માં `.env`, `downloads/*`, screenshots રાખો.

---

## 4. WebdriverIO — High-Level Test Flow (E2E)

આ diagram automation ના logical steps દર્શાવે છે:

```mermaid
flowchart TD
    A[Start WDIO] --> B[Load .env via dotenv]
    B --> C[Launch Browser]
    C --> D[Open MEESHO_LOGIN_URL]
    D --> E[Enter email + password]
    E --> F{Login success?}
    F -->|No| G[Fail: screenshot + log]
    F -->|Yes| H[Navigate to Catalog / Listings]
    H --> I[Click Add Catalog in Bulk]
    I --> J[Click Your Category tile]
    J --> K[Upload file from upload-files/]
    K --> L[Click Submit / Upload]
    L --> M{Validation result}
    M -->|Success| N[Assert success message]
    M -->|Errors| O[Assert error list / download error sheet]
    N --> P[End]
    O --> P
```

### Detailed automation steps (test spec level)

```
before:
  - dotenv.config()
  - validate required env vars present
  - ensure upload-files/ has .xlsx

test "should login to Meesho supplier panel":
  - browser.url(process.env.MEESHO_LOGIN_URL)
  - fill email / mobile input
  - fill password input
  - click login button
  - wait for dashboard / catalog menu visible
  - assert URL does not contain "login" (or assert user menu visible)

test "bulk catalog upload":
  - open bulk upload page
  - click Your Category (single category)
  - pick newest .xlsx from upload-files/
  - browser.uploadFile + file input setValue
  - click Upload/Submit if visible
  - wait for success/validation text

after:
  - screenshot on failure → ./screenshots/
  - optional: logout
```

---

## 5. Project Structure (Cucumber + Selectors)

```
bulk-upload-meesho/
├── .env
├── .env.example
├── package.json
├── wdio.conf.js
├── upload-files/                    ← Excel અહીં મૂકો
├── test/
│   ├── features/
│   │   └── bulk-catalog-upload.feature   ← Gherkin scenarios
│   ├── step-definitions/
│   │   ├── hooks.steps.js
│   │   ├── login.steps.js
│   │   └── bulk-catalog.steps.js
│   ├── selectors/                   ← ફક્ત locators (UI બદલાય ત્યાં edit)
│   │   ├── common.selectors.js
│   │   ├── login.selectors.js
│   │   ├── bulk-catalog.selectors.js
│   │   └── index.js
│   ├── pageobjects/                 ← actions (click, upload, wait)
│   │   ├── base.page.js
│   │   ├── login.page.js
│   │   └── bulk-catalog.page.js
│   └── support/
│       ├── element.helper.js
│       └── utils/
│           ├── env.js
│           ├── file-picker.js
│           └── pause.js
└── screenshots/
```

| Layer | Responsibility |
|-------|----------------|
| **selectors/** | CSS/XPath strings only |
| **pageobjects/** | Reusable page actions |
| **features/** | Business-readable scenarios |
| **step-definitions/** | Glue between Gherkin & pages |

---

## 6. Excel ફાઇલો — Sequential loop (10 files)

1. Meesho template ભરી `.xlsx` તૈયાર કરો
2. બધી ફાઇલો **`upload-files/`** માં મૂકો (દા.ત. `01-saree.xlsx` … `10-saree.xlsx`)
3. `npm run test:bulk` ચલાવો

**Loop logic:**

```
File 1 → upload → success message wait → File 2 → upload → success wait → … → File 10
```

બીજી ફાઇલ **ત્યારે જ** શરૂ થાય જ્યારે પહેલાની માટે success message દેખાય.

| Setting | Purpose |
|---------|---------|
| `UPLOAD_SORT_ORDER=name_asc` | 01, 02, 03 … ક્રમ |
| `UPLOAD_SUCCESS_TIMEOUT_MS` | દરેક ફાઇલ માટે success wait (default 3 min) |
| `STOP_ON_UPLOAD_FAILURE=true` | 1 fail = બાકી skip |
| `UPLOAD_FILE_NAME` | ફક્ત 1 ફાઇલ (loop off) |
| `UPLOAD_SUCCESS_KEYWORDS` | Meesho success text (comma-separated) |

---

## 7. Prerequisites

| Tool | Version (suggested) |
|------|---------------------|
| Node.js | 18+ |
| npm / yarn | latest |
| Chrome / Edge | installed |
| Meesho seller account | active, bulk upload permission |
| Excel file | category-matched template |

---

## 8. Setup & Run

```powershell
cd e:\bulk-upload-meesho
npm install

copy .env.example .env
# .env માં MEESHO_EMAIL, MEESHO_PASSWORD ભરો

# Excel: upload-files\my-catalog.xlsx

npm run test:bulk      # બધી upload-files/*.xlsx loop માં
npm run test:smoke
npm test
```

Fail પર `screenshots/` માં PNG save થશે.

---

## 9. Assertions & Failure Handling

| Scenario | Expected behavior |
|----------|-------------------|
| Wrong password | Login error message; test fail with screenshot |
| Wrong category | Template mismatch / upload rejected |
| Missing mandatory columns | Row/column errors on screen or error Excel download |
| Network slow | Increase `WDIO_TIMEOUT`; explicit wait on loader |
| Session expired | Re-login hook in `before` hook |

---

## 10. Risks & Limitations

1. **UI changes** — Meesho panel update થાય તો selectors break; Page Objects update જરૂરી.
2. **OTP / 2FA** — automation અટકી શકે; dedicated test account વગર manual step.
3. **Rate limits** — વારંવાર upload test production account પર risk; test data ઓછી રાખો.
4. **Headless** — કેટલીક file upload flows headless માં અલગ વર્તે; પહેલા headed mode થી verify.

---

## 11. Selectors update (XPath only — સરળ)

બધા selectors **સીધા XPath string** — complex helper નથી.

| File | Example |
|------|---------|
| `login.selectors.js` | `'//button[normalize-space(text())="Log in"]'` |
| `bulk-catalog.selectors.js` | `'//*[normalize-space(text())="Your Category"]'` |

DevTools → Copy XPath → selector file માં paste કરો.

---

## 12. References

- [Meesho Learning Hub — Bulk catalog uploads](https://supplier.meesho.com/learning-hub/lessons/how-to-list-your-catalogs-using-bulk-uploads)
- [WebdriverIO Docs](https://webdriver.io/docs/gettingstarted)

---

**સારાંશ:** Login → Bulk Catalog Upload → **Your Category** click → `upload-files/` માંથી Excel upload. Credentials `.env` માં; Excel `upload-files/` માં.

# Meesho Supplier Panel
MEESHO_BASE_URL=https://supplier.meesho.com
MEESHO_LOGIN_URL=https://supplier.meesho.com/panel/v3/new/root/login

# firm name
MEESHO_BULK_UPLOAD_URL=URL/bulk

MEESHO_EMAIL=abc@gmail.com

MEESHO_PASSWORD=abc123@

# Upload folder — તમારી Excel અહીં મૂકો
UPLOAD_FOLDER=./upload-files

BULK_CATEGORY_NAME=Kurti With Bottomwear

WDIO_TIMEOUT=30000
TEST_TIMEOUT=300000

SLOW_MODE=true
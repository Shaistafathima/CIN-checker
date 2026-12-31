# CIN & LLPIN Checker

A web-based application that validates Corporate Identification Numbers (CIN) and Limited Liability Partnership Identification Numbers (LLPIN) in bulk. It automatically identifies the input type and displays the validation results with relevant details.

## Live Demo

**[Open CIN & LLPIN Checker](https://cinchecker-eta.vercel.app/)**

## Features

- **Bulk Validation:** Validate multiple CINs and LLPINs by entering one identifier per line.
- **Automatic Detection:** Automatically identifies whether an input is a CIN, LLPIN, or unrecognised entry.
- **CIN Validation:** Checks the CIN format and extracts available company information.
- **LLPIN Validation:** Checks the requested LLPIN format (`AAA-1234`).
- **Duplicate Detection:** Identifies repeated entries, including entries with different letter casing.
- **Input Normalisation:** Converts lowercase input to uppercase.
- **Future Year Validation:** Rejects CINs containing incorporation years later than the current year.
- **Detailed Results:** Displays validation status, error reasons, and available company information.
- **Expandable Result Cards:** View additional details for individual entries.
- **Responsive Design:** Works on desktop and mobile devices.

## Technologies Used

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Type-safe application logic |
| Vite | Development server and build tool |
| CSS | Styling and responsive layout |
| Vitest | Unit testing |
| Git & GitHub | Version control |
| Vercel | Deployment |

## How to Run Locally

### Prerequisites

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Shaistafathima/CIN-checker.git
   ```

2. Navigate to the project directory:

   ```bash
   cd CIN-checker
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal, usually:

   `http://localhost:5173/`

## Running Tests

Run the unit tests:

```bash
npm run test
```

Build the application:

```bash
npm run build
```

## Example Input

```text
L17110MH1973PLC019786
AAA-1234
INVALID123
```

The application processes each entry separately and displays its detected type and validation result.

## Project Structure

```text
CIN-checker/
├── src/
│   ├── tests/
│   │   ├── cinParser.test.ts
│   │   ├── llpinValidator.test.ts
│   │   └── identifierUtils.test.ts
│   ├── utils/
│   │   ├── cinParser.ts
│   │   ├── llpinValidator.ts
│   │   └── identifierUtils.ts
│   ├── App.tsx
│   ├── App.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Validation Notes

- CIN validation checks the identifier's structure and extracts information encoded in its format.
- LLPIN validation checks the requested `AAA-1234` format.
- The application performs format validation; it does not verify registration status or company details against the official Ministry of Corporate Affairs (MCA) database.

## Disclaimer

This project is an independent validation tool and is not affiliated with or endorsed by the Ministry of Corporate Affairs (MCA), Government of India. Validation results do not constitute official confirmation of company or LLP registration.

## Author

**Shaistafathima**

GitHub: [Shaistafathima](https://github.com/Shaistafathima)

---

If you find this project useful, consider giving the repository a ⭐ on GitHub.

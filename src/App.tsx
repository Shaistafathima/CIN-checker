
import { useState } from "react";
import {
  ShieldCheck,
  Search,
  Building2,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
} from "lucide-react";

import { validateCIN } from "./utils/cinParser";
import { validateLLPIN } from "./utils/llpinValidator";
import "./App.css";

type IdentifierType = "CIN" | "LLPIN";

type ValidationResult =
  | ReturnType<typeof validateCIN>
  | ReturnType<typeof validateLLPIN>;

function App() {
  const [type, setType] = useState<IdentifierType>("CIN");
  const [input, setInput] = useState("");
  const [result, setResult] = useState<ValidationResult | null>(null);
  const [copied, setCopied] = useState(false);

  function handleCheck(event?: React.FormEvent<HTMLFormElement>) {
    event?.preventDefault();

    const validation =
      type === "CIN"
        ? validateCIN(input)
        : validateLLPIN(input);

    setResult(validation);
    setCopied(false);
  }

  function handleTypeChange(newType: IdentifierType) {
    setType(newType);
    setInput("");
    setResult(null);
    setCopied(false);
  }

  function handleClear() {
    setInput("");
    setResult(null);
    setCopied(false);
  }

  function handleExample() {
    setInput(
      type === "CIN"
        ? "L17110MH1973PLC019786"
        : "AAA-1234"
    );
    setResult(null);
    setCopied(false);
  }

  
async function handleCopy() {
  if (!result) return;

  const identifier =
    type === "CIN"
      ? (result as ReturnType<typeof validateCIN>).cin
      : (result as ReturnType<typeof validateLLPIN>).llpin;

  try {
    await navigator.clipboard.writeText(
      `${type}: ${identifier}\n${result.message}`
    );
    setCopied(true);
  } catch {
    setCopied(false);
  }
}


  return (
    <div className="app">
      {/* Navigation */}
      <header className="header">
        <a href="/" className="brand">
          <span className="brand-icon">
            <ShieldCheck size={25} />
          </span>
          <span>FileSure</span>
        </a>

        <div className="header-right">
          <span className="header-tag">
            CORPORATE IDENTIFIER VALIDATOR
          </span>
          <span className="secure-label">
            <ShieldCheck size={14} />
            Format Checker
          </span>
        </div>
      </header>

      {/* Main content */}
      <main className="main">
        <section className="hero">
          <div className="hero-icon">
            <Building2 size={29} />
          </div>

          <p className="eyebrow">
            INDIA CORPORATE IDENTIFIER CHECKER
          </p>

          <h1>
            Verify your corporate
            <br />
            <span>identity numbers.</span>
          </h1>

          <p className="subtitle">
            Check the structure of Company Identification Numbers
            and Limited Liability Partnership Identification Numbers
            with a simple and reliable format checker.
          </p>
        </section>

        {/* Checker */}
        <section className="checker">
          <div className="checker-heading">
            <div>
              <h2>Identifier Checker</h2>
              <p>Select an identifier and enter its number below.</p>
            </div>

            <div className="checker-icon">
              <ShieldCheck size={22} />
            </div>
          </div>

          {/* Identifier tabs */}
          <div className="tabs">
            <button
              type="button"
              className={type === "CIN" ? "tab active" : "tab"}
              onClick={() => handleTypeChange("CIN")}
            >
              Company CIN
            </button>

            <button
              type="button"
              className={type === "LLPIN" ? "tab active" : "tab"}
              onClick={() => handleTypeChange("LLPIN")}
            >
              LLPIN
            </button>
          </div>

          {/* Input form */}
          <form onSubmit={handleCheck}>
            <label htmlFor="identifier">
              Enter {type}
            </label>

            <div className="input-wrapper">
              <input
                id="identifier"
                type="text"
                value={input}
                onChange={(event) => {
                  setInput(event.target.value);
                  setResult(null);
                  setCopied(false);
                }}
                placeholder={
                  type === "CIN"
                    ? "e.g. L17110MH1973PLC019786"
                    : "e.g. AAA-1234"
                }
                maxLength={type === "CIN" ? 21 : 8}
                autoComplete="off"
                spellCheck={false}
              />

              <button
                type="submit"
                className="check-button"
              >
                <Search size={18} />
                Check
              </button>
            </div>

            <p className="hint">
              {type === "CIN"
                ? "21 characters • Example: L17110MH1973PLC019786"
                : "3 letters, hyphen, 4 digits • Example: AAA-1234"}
            </p>

            {/* Quick actions */}
            <div className="utility-actions">
              <button
                type="button"
                className="example-button"
                onClick={handleExample}
              >
                <CheckCircle2 size={15} />
                Try example
              </button>

              <button
                type="button"
                className="clear-button"
                onClick={handleClear}
              >
                <RotateCcw size={15} />
                Clear input
              </button>
            </div>
          </form>

          {/* Validation result */}
          {result && (
            <div
              className={
                result.isValid
                  ? "result success"
                  : "result error"
              }
              role="status"
              aria-live="polite"
            >
              <div className="result-heading">
                <div className="result-status">
                  {result.isValid ? (
                    <CheckCircle2 size={23} />
                  ) : (
                    <AlertCircle size={23} />
                  )}

                  <div>
                    <h3>
                      {result.isValid
                        ? "Valid format"
                        : "Invalid format"}
                    </h3>

                    <p>{result.message}</p>
                  </div>
                </div>

                <button
                  type="button"
                  className="copy-button"
                  onClick={handleCopy}
                  title="Copy result"
                >
                  {copied ? (
                    <Check size={17} />
                  ) : (
                    <Copy size={17} />
                  )}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>

              {result.isValid &&
                type === "CIN" &&
                "industryCode" in result && (
                  <div className="details">
                    <h4>Extracted CIN Information</h4>

                    <div className="details-grid">
                      <div className="detail-item">
                        <span>Listing status</span>
                        <strong>{result.listingStatus}</strong>
                      </div>

                      <div className="detail-item">
                        <span>Industry code</span>
                        <strong>{result.industryCode}</strong>
                      </div>

                      <div className="detail-item">
                        <span>State code</span>
                        <strong>{result.stateCode}</strong>
                      </div>

                      <div className="detail-item">
                        <span>Incorporation year</span>
                        <strong>{result.incorporationYear}</strong>
                      </div>

                      <div className="detail-item">
                        <span>Company type code</span>
                        <strong>{result.companyType}</strong>
                      </div>

                      <div className="detail-item">
                        <span>Registration number</span>
                        <strong>{result.registrationNumber}</strong>
                      </div>
                    </div>
                  </div>
                )}

              <div className="verification-note">
                <ShieldCheck size={16} />
                <span>
                  Format checked only. Official MCA registration
                  has not been verified.
                </span>
              </div>
            </div>
          )}

          {!result && (
            <div className="empty-state">
              <ShieldCheck size={19} />
              <span>
                Your validation result will appear here.
              </span>
            </div>
          )}
        </section>

        {/* Information section */}
        <section className="info-section">
          <div className="info-card">
            <div className="info-icon">
              <Search size={21} />
            </div>
            <h3>Easy validation</h3>
            <p>
              Enter a CIN or LLPIN and check its expected
              character structure.
            </p>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <Building2 size={21} />
            </div>
            <h3>Detailed breakdown</h3>
            <p>
              View the individual components extracted from
              a structurally valid CIN.
            </p>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <ShieldCheck size={21} />
            </div>
            <h3>Transparent results</h3>
            <p>
              Clearly distinguish format validation from
              official registration verification.
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-brand">
          <ShieldCheck size={18} />
          <strong>FileSure</strong>
        </div>

        <p>
          Corporate Identifier Checker
        </p>

        <p className="footer-note">
          This application checks identifier formats only.
          It does not provide official MCA verification.
        </p>

        <span>© 2026 FileSure. All rights reserved.</span>
      </footer>
    </div>
  );
}

export default App;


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
  ChevronDown,
} from "lucide-react";

import { validateCIN } from "./utils/cinParser";
import { validateLLPIN } from "./utils/llpinValidator";
import "./App.css";

type IdentifierType = "CIN" | "LLPIN";

type ValidationResult =
  | ReturnType<typeof validateCIN>
  | ReturnType<typeof validateLLPIN>;

interface BatchResult {
  number: string;
  type: IdentifierType;
  result: ValidationResult;
}

function App() {
  const [type, setType] = useState<IdentifierType>("CIN");
  const [input, setInput] = useState("");
  const [results, setResults] = useState<BatchResult[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  function handleCheck(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const lines = input
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    const validationResults = lines.map((number) => ({
      number,
      type,
      result:
        type === "CIN"
          ? validateCIN(number)
          : validateLLPIN(number),
    }));

    setResults(validationResults);
    setCopiedIndex(null);
  }

  function handleTypeChange(newType: IdentifierType) {
    setType(newType);
    setInput("");
    setResults([]);
    setCopiedIndex(null);
  }

  function handleClear() {
    setInput("");
    setResults([]);
    setCopiedIndex(null);
  }

  function handleExample() {
    setInput(
      type === "CIN"
        ? [
            "L17110MH1973PLC019786",
            "U74999DL2020PTC123456",
            "INVALID123",
          ].join("\n")
        : ["AAA1234", "AAB1234", "INVALID"].join("\n")
    );
    setResults([]);
  }

  async function handleCopy(item: BatchResult, index: number) {
    const resultText = [
      `${item.type}: ${item.number}`,
      `Status: ${item.result.isValid ? "Valid" : "Invalid"}`,
      `Reason: ${item.result.message}`,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(resultText);
      setCopiedIndex(index);
    } catch {
      setCopiedIndex(null);
    }
  }

  const total = results.length;
  const valid = results.filter((item) => item.result.isValid).length;
  const invalid = total - valid;

  return (
    <div className="app">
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
            Validate multiple Company Identification Numbers
            and Limited Liability Partnership Identification
            Numbers at once.
          </p>
        </section>

        <section className="checker">
          <div className="checker-heading">
            <div>
              <h2>Identifier Checker</h2>
              <p>Enter one identifier per line.</p>
            </div>

            <div className="checker-icon">
              <ShieldCheck size={22} />
            </div>
          </div>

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

          <form onSubmit={handleCheck}>
            <label htmlFor="identifier">
              Enter multiple {type}s
            </label>

            <textarea
              id="identifier"
              className="identifier-textarea"
              value={input}
              onChange={(event) => {
                setInput(event.target.value);
                setResults([]);
                setCopiedIndex(null);
              }}
              placeholder={
                type === "CIN"
                  ? "L17110MH1973PLC019786\nU74999DL2020PTC123456"
                  : "AAA1234\nAAB1234"
              }
              rows={5}
              spellCheck={false}
              autoComplete="off"
            />

            <p className="hint">
              One {type} per line. Empty lines are ignored.
            </p>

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

            <button
              type="submit"
              className="check-button batch-check-button"
              disabled={!input.trim()}
            >
              <Search size={18} />
              Validate all
            </button>
          </form>

          {results.length > 0 && (
            <section className="batch-results" aria-live="polite">
              <div className="summary-heading">
                <h3>Validation Summary</h3>
                <span>{total} identifiers processed</span>
              </div>

              <div className="summary-grid">
                <div className="summary-card">
                  <span>Total</span>
                  <strong>{total}</strong>
                </div>

                <div className="summary-card valid-summary">
                  <span>Valid</span>
                  <strong>{valid}</strong>
                </div>

                <div className="summary-card invalid-summary">
                  <span>Invalid</span>
                  <strong>{invalid}</strong>
                </div>
              </div>

              <div className="results-heading">
                <h3>Individual Results</h3>
                <span>Expand a card for details</span>
              </div>

              <div className="result-list">
                {results.map((item, index) => {
                  const cinResult =
  item.type === "CIN"
    ? (item.result as ReturnType<typeof validateCIN>)
    : null;

const llpinResult =
  item.type === "LLPIN"
    ? (item.result as ReturnType<typeof validateLLPIN>)
    : null;

                  return (
                    <details
                      className={`result-card ${
                        item.result.isValid ? "success" : "error"
                      }`}
                      key={`${index}-${item.number}`}
                    >
                      <summary className="result-summary">
                        <span className="result-indicator">
                          {item.result.isValid ? (
                            <CheckCircle2 size={21} />
                          ) : (
                            <AlertCircle size={21} />
                          )}
                        </span>

                        <span className="result-number">
                          <strong>{item.number}</strong>
                          <small>{item.type}</small>
                        </span>

                        <span
                          className={`status-badge ${
                            item.result.isValid ? "valid" : "invalid"
                          }`}
                        >
                          {item.result.isValid ? "Valid" : "Invalid"}
                        </span>

                        <ChevronDown
                          size={19}
                          className="expand-icon"
                        />
                      </summary>

                      <div className="result-content">
                        <p className="reason-text">
                          <strong>Validation reason:</strong>{" "}
                          {item.result.message}
                        </p>

                        {item.result.isValid && cinResult && (
                          <div className="details">
                            <h4>Extracted CIN Information</h4>

                            <div className="details-grid">
                              <div className="detail-item">
                                <span>Entity type</span>
                                <strong>Company</strong>
                              </div>

                              <div className="detail-item">
                                <span>Listing status</span>
                                <strong>{cinResult.listingStatus}</strong>
                              </div>

                              <div className="detail-item">
                                <span>State</span>
                                <strong>
                                  {cinResult.stateName ?? "Not verified"}
                                </strong>
                              </div>

                              <div className="detail-item">
                                <span>Incorporation year</span>
                                <strong>
                                  {cinResult.incorporationYear}
                                </strong>
                              </div>

                              <div className="detail-item">
                                <span>Company type</span>
                                <strong>
                                  {cinResult.companyTypeName}
                                </strong>
                              </div>

                              <div className="detail-item">
                                <span>Company type code</span>
                                <strong>{cinResult.companyType}</strong>
                              </div>

                              <div className="detail-item">
                                <span>Industry code</span>
                                <strong>{cinResult.industryCode}</strong>
                              </div>

                              <div className="detail-item">
                                <span>Registration number</span>
                                <strong>
                                  {cinResult.registrationNumber}
                                </strong>
                              </div>
                            </div>
                          </div>
                        )}

                        {item.result.isValid && llpinResult && (
                          <div className="details">
                            <h4>LLPIN Information</h4>

                            <div className="detail-item">
                              <span>Entity type</span>
                              <strong>Limited Liability Partnership</strong>
                            </div>

                            <div className="unavailable-details">
                              <strong>
                                Details not contained in the assumed
                                LLPIN format:
                              </strong>

                              <ul>
                                {llpinResult.unavailableDetails.map(
                                  (detail) => (
                                    <li key={detail}>{detail}</li>
                                  )
                                )}
                              </ul>
                            </div>
                          </div>
                        )}

                        <div className="verification-note">
                          <ShieldCheck size={16} />
                          <span>
                            Format validation only. Official MCA
                            registration has not been verified.
                          </span>
                        </div>

                        <button
                          type="button"
                          className="copy-button"
                          onClick={() => handleCopy(item, index)}
                        >
                          {copiedIndex === index ? (
                            <Check size={16} />
                          ) : (
                            <Copy size={16} />
                          )}
                          {copiedIndex === index ? "Copied" : "Copy result"}
                        </button>
                      </div>
                    </details>
                  );
                })}
              </div>
            </section>
          )}

          {results.length === 0 && (
            <div className="empty-state">
              <ShieldCheck size={19} />
              <span>
                Your validation summary and results will appear here.
              </span>
            </div>
          )}
        </section>

        <section className="info-section">
          <div className="info-card">
            <div className="info-icon">
              <Search size={21} />
            </div>
            <h3>Bulk validation</h3>
            <p>
              Validate multiple identifiers together,
              one number per line.
            </p>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <Building2 size={21} />
            </div>
            <h3>Detailed breakdown</h3>
            <p>
              View available information extracted from
              structurally valid identifiers.
            </p>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <ShieldCheck size={21} />
            </div>
            <h3>Transparent results</h3>
            <p>
              Unavailable information is clearly identified
              instead of being guessed.
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <ShieldCheck size={18} />
          <strong>FileSure</strong>
        </div>

        <p>Corporate Identifier Checker</p>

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

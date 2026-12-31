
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
import {
  detectIdentifierType,
  findDuplicateIndexes,
  normalizeIdentifier,
  getCollapsedErrorReason,
  type IdentifierType,
} from "./utils/identifierUtils";
import "./App.css";

type ValidationResult =
  | ReturnType<typeof validateCIN>
  | ReturnType<typeof validateLLPIN>
  | {
      isValid: false;
      message: string;
    };

interface BatchResult {
  number: string;
  type: IdentifierType;
  result: ValidationResult;
  duplicate: boolean;
}

function App() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState<BatchResult[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  function handleCheck(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const lines = input
      .split(/\r?\n/)
      .map((line) => normalizeIdentifier(line))
      .filter((line) => line.length > 0);

    const duplicateIndexes = new Set(findDuplicateIndexes(lines));

    const validationResults: BatchResult[] = lines.map(
      (number, index) => {
        const type = detectIdentifierType(number);

        let result: ValidationResult;

        if (type === "CIN") {
          result = validateCIN(number);
        } else if (type === "LLPIN") {
          result = validateLLPIN(number);
        } else {
          result = {
            isValid: false,
            message:
              "Unrecognised input. Expected a 21-character CIN or an LLPIN in AAA-1234 format.",
          };
        }

        return {
          number,
          type,
          result,
          duplicate: duplicateIndexes.has(index),
        };
      }
    );

    setResults(validationResults);
    setCopiedIndex(null);
  }

  function handleClear() {
    setInput("");
    setResults([]);
    setCopiedIndex(null);
  }

  function handleExample() {
    setInput(
      [
        "L17110MH1973PLC019786",
        "AAA-1234",
        "INVALID123",
      ].join("\n")
    );

    setResults([]);
    setCopiedIndex(null);
  }

  async function handleCopy(item: BatchResult, index: number) {
    const resultText = [
      `${item.type}: ${item.number}`,
      `Status: ${item.result.isValid ? "Valid" : "Invalid"}`,
      `Reason: ${item.result.message}`,
      item.duplicate ? "Duplicate: Yes" : "Duplicate: No",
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

  const cinResultFor = (item: BatchResult) =>
    item.type === "CIN" && item.result.isValid
      ? (item.result as ReturnType<typeof validateCIN>)
      : null;

  const llpinResultFor = (item: BatchResult) =>
    item.type === "LLPIN" && item.result.isValid
      ? (item.result as ReturnType<typeof validateLLPIN>)
      : null;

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
            CIN &amp; LLPIN
            <br />
            <span>Checker</span>
          </h1>

          <p className="subtitle">
            Validate multiple Company Identification Numbers
            and Limited Liability Partnership Identification
            Numbers together. Each line is detected automatically.
          </p>
        </section>

        <section className="checker">
          <div className="checker-heading">
            <div>
              <h2>Identifier Checker</h2>
              <p>Enter CINs and LLPINs together, one per line.</p>
            </div>

            <div className="checker-icon">
              <ShieldCheck size={22} />
            </div>
          </div>

          <form onSubmit={handleCheck}>
            <label htmlFor="identifier">
              Enter your identifiers
            </label>

            <textarea
              id="identifier"
              className="identifier-textarea"
              value={input}
              onChange={(event) => {
                setInput(event.target.value.toUpperCase());
                setResults([]);
                setCopiedIndex(null);
              }}
              placeholder={
                "L17110MH1973PLC019786\nAAA-1234\nINVALID123"
              }
              rows={6}
              spellCheck={false}
              autoComplete="off"
            />

            <p className="hint">
              One identifier per line. CINs and LLPINs are detected
              automatically. Empty lines are ignored.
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

          <p className="mca-disclaimer">
            <ShieldCheck size={16} />
            Format validation only. This application does not verify
            official MCA registration or the current legal status
            of a company or LLP.
          </p>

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
                  const cinResult = cinResultFor(item);
                  const llpinResult = llpinResultFor(item);

                  const collapsedReason = getCollapsedErrorReason(
                    item.result.isValid,
                    item.result.message
                  );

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
                          {collapsedReason && (
                            <small className="collapsed-error">
                              {collapsedReason}
                            </small>
                          )}
                          {item.duplicate && (
                            <small className="duplicate-warning">
                              Duplicate entry
                            </small>
                          )}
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

                        {item.duplicate && (
                          <p className="duplicate-warning">
                            This identifier has appeared earlier in
                            the submitted list.
                          </p>
                        )}

                        {cinResult && (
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
                                <strong>{cinResult.stateName}</strong>
                              </div>

                              <div className="detail-item">
                                <span>Incorporation year</span>
                                <strong>{cinResult.incorporationYear}</strong>
                              </div>

                              <div className="detail-item">
                                <span>Company type</span>
                                <strong>{cinResult.companyTypeName}</strong>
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
                                <strong>{cinResult.registrationNumber}</strong>
                              </div>
                            </div>
                          </div>
                        )}

                        {llpinResult && (
                          <div className="details">
                            <h4>LLPIN Information</h4>

                            <div className="details-grid">
                              <div className="detail-item">
                                <span>Entity type</span>
                                <strong>
                                  Limited Liability Partnership
                                </strong>
                              </div>

                              <div className="detail-item">
                                <span>Identifier format</span>
                                <strong>AAA-1234</strong>
                              </div>
                            </div>

                            <div className="unavailable-details">
                              <strong>
                                Details not contained in this LLPIN format:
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
              Validate CINs and LLPINs together, one number per line.
            </p>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <Building2 size={21} />
            </div>
            <h3>Detailed breakdown</h3>
            <p>
              View available information extracted from valid formats.
            </p>
          </div>

          <div className="info-card">
            <div className="info-icon">
              <ShieldCheck size={21} />
            </div>
            <h3>Transparent results</h3>
            <p>
              Unavailable information is identified instead of guessed.
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <ShieldCheck size={18} />
          <strong>FileSure</strong>
        </div>

        <p>CIN &amp; LLPIN Checker</p>
        <span>© 2026 FileSure. All rights reserved.</span>
      </footer>
    </div>
  );
}

export default App;

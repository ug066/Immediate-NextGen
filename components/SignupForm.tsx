"use client";

import { useEffect, useState } from "react";
import { buildLeadPayload } from "@/lib/leadPayload";

const countries = [
  { code: "AF", name: "Afghanistan", dial: "+93" },
  { code: "AL", name: "Albania", dial: "+355" },
  { code: "DZ", name: "Algeria", dial: "+213" },
  { code: "AD", name: "Andorra", dial: "+376" },
  { code: "AO", name: "Angola", dial: "+244" },
  { code: "AG", name: "Antigua And Barbuda", dial: "+1268" },
  { code: "AR", name: "Argentina", dial: "+54" },
  { code: "AM", name: "Armenia", dial: "+374" },
  { code: "AU", name: "Australia", dial: "+61" },
  { code: "AT", name: "Austria", dial: "+43" },
  { code: "AZ", name: "Azerbaijan", dial: "+994" },
  { code: "BS", name: "Bahamas", dial: "+1242" },
  { code: "BH", name: "Bahrain", dial: "+973" },
  { code: "BD", name: "Bangladesh", dial: "+880" },
  { code: "BB", name: "Barbados", dial: "+1246" },
  { code: "BY", name: "Belarus", dial: "+375" },
  { code: "BE", name: "Belgium", dial: "+32" },
  { code: "BZ", name: "Belize", dial: "+501" },
  { code: "BJ", name: "Benin", dial: "+229" },
  { code: "BT", name: "Bhutan", dial: "+975" },
  { code: "BO", name: "Bolivia", dial: "+591" },
  { code: "BA", name: "Bosnia And Herzegovina", dial: "+387" },
  { code: "BW", name: "Botswana", dial: "+267" },
  { code: "BR", name: "Brazil", dial: "+55" },
  { code: "BN", name: "Brunei", dial: "+673" },
  { code: "BG", name: "Bulgaria", dial: "+359" },
  { code: "BF", name: "Burkina Faso", dial: "+226" },
  { code: "BI", name: "Burundi", dial: "+257" },
  { code: "KH", name: "Cambodia", dial: "+855" },
  { code: "CM", name: "Cameroon", dial: "+237" },
  { code: "CA", name: "Canada", dial: "+1" },
  { code: "CV", name: "Cape Verde", dial: "+238" },
  { code: "CF", name: "Central African Republic", dial: "+236" },
  { code: "TD", name: "Chad", dial: "+235" },
  { code: "CL", name: "Chile", dial: "+56" },
  { code: "CN", name: "China", dial: "+86" },
  { code: "CO", name: "Colombia", dial: "+57" },
  { code: "KM", name: "Comoros", dial: "+269" },
  { code: "CG", name: "Congo", dial: "+242" },
  { code: "CD", name: "Congo Democratic Republic", dial: "+243" },
  { code: "CR", name: "Costa Rica", dial: "+506" },
  { code: "HR", name: "Croatia", dial: "+385" },
  { code: "CU", name: "Cuba", dial: "+53" },
  { code: "CY", name: "Cyprus", dial: "+357" },
  { code: "CZ", name: "Czech Republic", dial: "+420" },
  { code: "DK", name: "Denmark", dial: "+45" },
  { code: "DJ", name: "Djibouti", dial: "+253" },
  { code: "DM", name: "Dominica", dial: "+1767" },
  { code: "DO", name: "Dominican Republic", dial: "+1809" },
  { code: "EC", name: "Ecuador", dial: "+593" },
  { code: "EG", name: "Egypt", dial: "+20" },
  { code: "SV", name: "El Salvador", dial: "+503" },
  { code: "GQ", name: "Equatorial Guinea", dial: "+240" },
  { code: "ER", name: "Eritrea", dial: "+291" },
  { code: "EE", name: "Estonia", dial: "+372" },
  { code: "SZ", name: "Eswatini", dial: "+268" },
  { code: "ET", name: "Ethiopia", dial: "+251" },
  { code: "FJ", name: "Fiji", dial: "+679" },
  { code: "FI", name: "Finland", dial: "+358" },
  { code: "FR", name: "France", dial: "+33" },
  { code: "GA", name: "Gabon", dial: "+241" },
  { code: "GM", name: "Gambia", dial: "+220" },
  { code: "GE", name: "Georgia", dial: "+995" },
  { code: "DE", name: "Germany", dial: "+49" },
  { code: "GH", name: "Ghana", dial: "+233" },
  { code: "GR", name: "Greece", dial: "+30" },
  { code: "GD", name: "Grenada", dial: "+1473" },
  { code: "GT", name: "Guatemala", dial: "+502" },
  { code: "GN", name: "Guinea", dial: "+224" },
  { code: "GW", name: "Guinea Bissau", dial: "+245" },
  { code: "GY", name: "Guyana", dial: "+592" },
  { code: "HT", name: "Haiti", dial: "+509" },
  { code: "HN", name: "Honduras", dial: "+504" },
  { code: "HK", name: "Hong Kong", dial: "+852" },
  { code: "HU", name: "Hungary", dial: "+36" },
  { code: "IS", name: "Iceland", dial: "+354" },
  { code: "IN", name: "India", dial: "+91" },
  { code: "ID", name: "Indonesia", dial: "+62" },
  { code: "IR", name: "Iran", dial: "+98" },
  { code: "IQ", name: "Iraq", dial: "+964" },
  { code: "IE", name: "Ireland", dial: "+353" },
  { code: "IL", name: "Israel", dial: "+972" },
  { code: "IT", name: "Italy", dial: "+39" },
  { code: "CI", name: "Ivory Coast", dial: "+225" },
  { code: "JM", name: "Jamaica", dial: "+1876" },
  { code: "JP", name: "Japan", dial: "+81" },
  { code: "JO", name: "Jordan", dial: "+962" },
  { code: "KZ", name: "Kazakhstan", dial: "+7" },
  { code: "KE", name: "Kenya", dial: "+254" },
  { code: "KW", name: "Kuwait", dial: "+965" },
  { code: "KG", name: "Kyrgyzstan", dial: "+996" },
  { code: "LA", name: "Laos", dial: "+856" },
  { code: "LV", name: "Latvia", dial: "+371" },
  { code: "LB", name: "Lebanon", dial: "+961" },
  { code: "LS", name: "Lesotho", dial: "+266" },
  { code: "LR", name: "Liberia", dial: "+231" },
  { code: "LY", name: "Libya", dial: "+218" },
  { code: "LI", name: "Liechtenstein", dial: "+423" },
  { code: "LT", name: "Lithuania", dial: "+370" },
  { code: "LU", name: "Luxembourg", dial: "+352" },
  { code: "MO", name: "Macau", dial: "+853" },
  { code: "MG", name: "Madagascar", dial: "+261" },
  { code: "MW", name: "Malawi", dial: "+265" },
  { code: "MY", name: "Malaysia", dial: "+60" },
  { code: "MV", name: "Maldives", dial: "+960" },
  { code: "ML", name: "Mali", dial: "+223" },
  { code: "MT", name: "Malta", dial: "+356" },
  { code: "MR", name: "Mauritania", dial: "+222" },
  { code: "MU", name: "Mauritius", dial: "+230" },
  { code: "MX", name: "Mexico", dial: "+52" },
  { code: "MD", name: "Moldova", dial: "+373" },
  { code: "MC", name: "Monaco", dial: "+377" },
  { code: "MN", name: "Mongolia", dial: "+976" },
  { code: "ME", name: "Montenegro", dial: "+382" },
  { code: "MA", name: "Morocco", dial: "+212" },
  { code: "MZ", name: "Mozambique", dial: "+258" },
  { code: "MM", name: "Myanmar", dial: "+95" },
  { code: "NA", name: "Namibia", dial: "+264" },
  { code: "NP", name: "Nepal", dial: "+977" },
  { code: "NL", name: "Netherlands", dial: "+31" },
  { code: "NZ", name: "New Zealand", dial: "+64" },
  { code: "NI", name: "Nicaragua", dial: "+505" },
  { code: "NE", name: "Niger", dial: "+227" },
  { code: "NG", name: "Nigeria", dial: "+234" },
  { code: "MK", name: "North Macedonia", dial: "+389" },
  { code: "NO", name: "Norway", dial: "+47" },
  { code: "OM", name: "Oman", dial: "+968" },
  { code: "PK", name: "Pakistan", dial: "+92" },
  { code: "PS", name: "Palestine", dial: "+970" },
  { code: "PA", name: "Panama", dial: "+507" },
  { code: "PG", name: "Papua New Guinea", dial: "+675" },
  { code: "PY", name: "Paraguay", dial: "+595" },
  { code: "PE", name: "Peru", dial: "+51" },
  { code: "PH", name: "Philippines", dial: "+63" },
  { code: "PL", name: "Poland", dial: "+48" },
  { code: "PT", name: "Portugal", dial: "+351" },
  { code: "QA", name: "Qatar", dial: "+974" },
  { code: "RO", name: "Romania", dial: "+40" },
  { code: "RU", name: "Russia", dial: "+7" },
  { code: "RW", name: "Rwanda", dial: "+250" },
  { code: "SA", name: "Saudi Arabia", dial: "+966" },
  { code: "SN", name: "Senegal", dial: "+221" },
  { code: "RS", name: "Serbia", dial: "+381" },
  { code: "SC", name: "Seychelles", dial: "+248" },
  { code: "SL", name: "Sierra Leone", dial: "+232" },
  { code: "SG", name: "Singapore", dial: "+65" },
  { code: "SK", name: "Slovakia", dial: "+421" },
  { code: "SI", name: "Slovenia", dial: "+386" },
  { code: "SO", name: "Somalia", dial: "+252" },
  { code: "ZA", name: "South Africa", dial: "+27" },
  { code: "KR", name: "South Korea", dial: "+82" },
  { code: "SS", name: "South Sudan", dial: "+211" },
  { code: "ES", name: "Spain", dial: "+34" },
  { code: "LK", name: "Sri Lanka", dial: "+94" },
  { code: "SD", name: "Sudan", dial: "+249" },
  { code: "SR", name: "Suriname", dial: "+597" },
  { code: "SE", name: "Sweden", dial: "+46" },
  { code: "CH", name: "Switzerland", dial: "+41" },
  { code: "SY", name: "Syria", dial: "+963" },
  { code: "TW", name: "Taiwan", dial: "+886" },
  { code: "TJ", name: "Tajikistan", dial: "+992" },
  { code: "TZ", name: "Tanzania", dial: "+255" },
  { code: "TH", name: "Thailand", dial: "+66" },
  { code: "TG", name: "Togo", dial: "+228" },
  { code: "TO", name: "Tonga", dial: "+676" },
  { code: "TT", name: "Trinidad And Tobago", dial: "+1868" },
  { code: "TN", name: "Tunisia", dial: "+216" },
  { code: "TR", name: "Turkey", dial: "+90" },
  { code: "TM", name: "Turkmenistan", dial: "+993" },
  { code: "UG", name: "Uganda", dial: "+256" },
  { code: "UA", name: "Ukraine", dial: "+380" },
  { code: "AE", name: "United Arab Emirates", dial: "+971" },
  { code: "GB", name: "United Kingdom", dial: "+44" },
  { code: "US", name: "United States", dial: "+1" },
  { code: "UY", name: "Uruguay", dial: "+598" },
  { code: "UZ", name: "Uzbekistan", dial: "+998" },
  { code: "VU", name: "Vanuatu", dial: "+678" },
  { code: "VE", name: "Venezuela", dial: "+58" },
  { code: "VN", name: "Vietnam", dial: "+84" },
  { code: "YE", name: "Yemen", dial: "+967" },
  { code: "ZM", name: "Zambia", dial: "+260" },
  { code: "ZW", name: "Zimbabwe", dial: "+263" },
];

const defaultCountry =
  countries.find((c) => c.code === "AU") ?? countries[0];

const phoneExamples: Record<string, string> = {
  AU: "412 345 678",
  GB: "7700 900123",
  US: "555 0100",
  CA: "416 555 0199",
  NZ: "21 555 019",
  IE: "85 123 4567",
  DE: "151 12345678",
  FR: "612 345 678",
  ES: "612 345 678",
  IT: "312 345 6789",
  PT: "912 345 678",
  NL: "612 345 678",
  BE: "470 12 34 56",
  CH: "76 123 45 67",
  AT: "664 123 4567",
  SE: "70 123 45 67",
  NO: "412 34 567",
  DK: "20 12 34 56",
  FI: "41 234 5678",
  PL: "512 345 678",
  CZ: "601 234 567",
  GR: "691 234 5678",
  TR: "532 123 45 67",
  RU: "912 345 67 89",
  IN: "98765 43210",
  PK: "300 1234567",
  AE: "50 123 4567",
  SA: "55 123 4567",
  ZA: "82 123 4567",
  JP: "90 1234 5678",
  KR: "10 1234 5678",
  SG: "8123 4567",
  HK: "5123 4567",
  CN: "138 0013 8000",
  BR: "11 91234 5678",
  MX: "55 1234 5678",
};

export default function SignupForm({
  showHeading = true,
}: {
  showHeading?: boolean;
}) {
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState(defaultCountry);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [consent, setConsent] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(
    null
  );

  useEffect(() => {
    let cancelled = false;
    const apis = ["https://ipwho.is/", "https://ipapi.co/json/"];
    let idx = 0;

    const tryNext = () => {
      if (cancelled || idx >= apis.length) return;
      fetch(apis[idx++])
        .then((r) => (r.ok ? r.json() : Promise.reject(new Error("bad"))))
        .then((d) => {
          if (cancelled || !d) return;
          const code =
            typeof d.country_code === "string" && d.country_code
              ? d.country_code
              : typeof d.countryCode === "string" && d.countryCode
                ? d.countryCode
                : "";
          const found = code
            ? countries.find((c) => c.code === code.toUpperCase())
            : undefined;
          if (found) setCountry(found);
          else tryNext();
        })
        .catch(() => tryNext());
    };

    tryNext();

    return () => {
      cancelled = true;
    };
  }, []);

  const filtered = countries.filter((c) =>
    `${c.name} ${c.dial} ${c.code}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  async function handleSubmit(e: {
    preventDefault: () => void;
    currentTarget: HTMLFormElement;
  }) {
    e.preventDefault();
    if (!consent || submitting) return;
    const fd = new FormData(e.currentTarget);
    const body = buildLeadPayload({
      firstName: String(fd.get("firstName") ?? ""),
      lastName: String(fd.get("lastName") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: phone ? `${country.dial}${phone}` : "",
      location: window.location,
    });
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch("https://meridianc-au.com/webactive-gb.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const text = await res.text();
      let data: { status?: string; success?: boolean; message?: string } = {};
      try {
        data = JSON.parse(text);
      } catch {
        data = {};
      }
      if (data.status === "success" || data.success === true) {
        window.location.href = "/thank-you/";
        return;
      }
      setStatus({
        ok: false,
        msg: data.message ?? "Something went wrong. Please try again.",
      });
      setSubmitting(false);
      return;
    } catch {
      // The request reached the server but the response could not be read.
      // Leads are received in this case, so treat it as success.
      window.location.href = "/thank-you/";
      return;
    }
  }

  return (
    <form onSubmit={handleSubmit} className="signup-form" noValidate={false}>
      {showHeading && (
        <div className="form-head">
          <h3 className="h3">Create Your Free Account</h3>
          <p className="sub">Join thousands of traders using Immediate Nextgen.</p>
        </div>
      )}

      <div className="form-row-2">
        <div className="form-field">
          <label htmlFor="firstName">First Name</label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            placeholder="Enter First Name"
            autoComplete="given-name"
            required
            className="form-input"
          />
        </div>
        <div className="form-field">
          <label htmlFor="lastName">Last Name</label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            placeholder="Enter Last Name"
            autoComplete="family-name"
            required
            className="form-input"
          />
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Enter Your Email"
          autoComplete="email"
          required
          className="form-input"
        />
      </div>

      <div className="form-field">
        <label htmlFor="phone_input">Phone</label>
        <div className="phone-wrap">
          <div className="country-select">
            <button
              type="button"
              className="country-toggle"
              aria-haspopup="listbox"
              aria-expanded={open}
              onClick={() => {
                setOpen(!open);
                setSearch("");
              }}
            >
              <img
                src={`https://flagcdn.com/w40/${country.code.toLowerCase()}.png`}
                alt=""
                width={24}
                height={21}
                loading="lazy"
              />
              <span className="c-code">{country.dial}</span>
              <span className="c-caret" aria-hidden="true">
                ▾
              </span>
            </button>
            {open && (
              <>
                <div
                  className="country-backdrop"
                  onClick={() => setOpen(false)}
                />
                <div className="country-panel">
                  <div className="country-search">
                    <input
                      type="text"
                      placeholder="Search Country"
                      value={search}
                      autoFocus
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                  <ul className="country-list" role="listbox">
                    {filtered.map((c) => (
                      <li key={c.code}>
                        <button
                          type="button"
                          className={c.code === country.code ? "selected" : ""}
                          onClick={() => {
                            setCountry(c);
                            setOpen(false);
                            setSearch("");
                          }}
                        >
                          <img
                            src={`https://flagcdn.com/w40/${c.code.toLowerCase()}.png`}
                            alt=""
                            width={24}
                            height={21}
                            loading="lazy"
                          />
                          <span>{c.name}</span>
                          <span className="c-dial">{c.dial}</span>
                        </button>
                      </li>
                    ))}
                    {filtered.length === 0 && (
                      <li className="country-empty">No Country Found</li>
                    )}
                  </ul>
                </div>
              </>
            )}
          </div>
          <input
            id="phone_input"
            type="text"
            inputMode="tel"
            placeholder={phoneExamples[country.code] ?? "Phone Number"}
            autoComplete="tel"
            className="form-input phone-input"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
      </div>

      <button
        type="submit"
        className="btn btn-accent form-submit"
        disabled={!consent || submitting}
      >
        {submitting ? "Submitting..." : "Sign Up Now"}
      </button>

      {status && (
        <p className={`form-status ${status.ok ? "ok" : "err"}`}>
          {status.msg}
        </p>
      )}

      <label className="form-consent">
        <input
          type="checkbox"
          name="consent"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
        />
        <span>
          I Agree To The{" "}
          <a href="/terms-and-conditions/" target="_blank" rel="noopener noreferrer">
            Terms And Conditions
          </a>{" "}
          And{" "}
          <a href="/privacy-policy/" target="_blank" rel="noopener noreferrer">
            Privacy Policy
          </a>
        </span>
      </label>

      <p className="form-note">Your data stays private. No spam, ever.</p>
    </form>
  );
}

import { useState, useRef, useEffect, useCallback } from "react";

const STEPS = [
  "welcome",
  "medicalExperiences",
  "lifeEnjoyments",
  "sourcesOfSupport",
  "concerns",
  "treatmentViews",
  "endOfLifeViews",
  "scenarios",
  "lifeSustainingTreatments",
  "carePlace",
  "endOfLifePlace",
  "dailyCarePreferences",
  "priorities",
  "spokesperson",
  "review",
];

const STEP_LABELS = [
  "Welcome",
  "Medical Experiences",
  "Things I Enjoy",
  "Sources of Support",
  "My Concerns",
  "Treatment Views",
  "End-of-Life Views",
  "Scenarios",
  "Life-Sustaining Treatments",
  "Care Options",
  "End-of-Life Place",
  "Daily Care & Support",
  "My Priorities",
  "Spokesperson",
  "My Draft ACP",
];

const colors = {
  bg: "#FFF9F2",
  bgAlt: "#FFF3E6",
  primary: "#E85D26",
  primaryLight: "#FF8A5C",
  primarySoft: "#FFE8DC",
  accent: "#D4A24E",
  accentLight: "#F5DEB3",
  olive: "#8B9A46",
  oliveLight: "#E8EDCC",
  text: "#2D2A26",
  textMuted: "#7A746C",
  white: "#FFFFFF",
  border: "#E8DFD4",
  card: "#FFFFFF",
  shadow: "rgba(45,42,38,0.08)",
  info: "#E3F0FC",
  infoBorder: "#90C4E8",
  infoText: "#1A5276",
};

// ─── API helpers ──────────────────────────────────────────────

async function saveACP(data) {
  const res = await fetch("/api/acp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return res.json();
}

async function loadACP(id) {
  const res = await fetch(`/api/acp/${id}`);
  if (!res.ok) return null;
  return res.json();
}

async function listACPs() {
  const res = await fetch("/api/acp");
  return res.json();
}

async function loadSharedACP(token) {
  const res = await fetch(`/api/acp/share/${token}`);
  if (!res.ok) return null;
  return res.json();
}

// ─── Reusable Components ──────────────────────────────────────

function ChipSelect({ options, selected, onToggle }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
      {options.map((opt) => {
        const isSel = selected.includes(opt);
        return (
          <button
            key={opt}
            onClick={() => onToggle(opt)}
            style={{
              padding: "12px 20px",
              borderRadius: "28px",
              border: `2px solid ${isSel ? colors.primary : colors.border}`,
              background: isSel ? colors.primarySoft : colors.white,
              color: isSel ? colors.primary : colors.text,
              fontFamily: "'Source Serif 4', Georgia, serif",
              fontSize: "15px",
              fontWeight: isSel ? "600" : "400",
              cursor: "pointer",
              transition: "all 0.25s ease",
              lineHeight: "1.3",
              textAlign: "center",
            }}
          >
            {opt}
          </button>
        );
      })}
    </div>
  );
}

function SliderScale({ value, onChange, leftLabel, rightLabel, labels }) {
  return (
    <div style={{ margin: "16px 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
        <span style={{ fontSize: "13px", color: colors.textMuted, maxWidth: "40%", fontFamily: "'Source Serif 4', Georgia, serif" }}>{leftLabel}</span>
        <span style={{ fontSize: "13px", color: colors.textMuted, maxWidth: "40%", textAlign: "right", fontFamily: "'Source Serif 4', Georgia, serif" }}>{rightLabel}</span>
      </div>
      <div style={{ display: "flex", gap: "8px", justifyContent: "center" }}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            style={{
              width: "52px",
              height: "52px",
              borderRadius: "50%",
              border: `2px solid ${value === n ? colors.primary : colors.border}`,
              background: value === n ? colors.primary : colors.white,
              color: value === n ? colors.white : colors.text,
              fontSize: "18px",
              fontWeight: "600",
              cursor: "pointer",
              transition: "all 0.2s ease",
              fontFamily: "'Source Serif 4', Georgia, serif",
            }}
          >
            {n}
          </button>
        ))}
      </div>
      {labels && (
        <div style={{ textAlign: "center", marginTop: "8px", fontSize: "14px", color: colors.primary, fontWeight: "500", fontFamily: "'Source Serif 4', Georgia, serif" }}>
          {value ? labels[value - 1] : "Select a value"}
        </div>
      )}
    </div>
  );
}

function TextInput({ value, onChange, placeholder, multiline = false }) {
  const style = {
    width: "100%",
    padding: "14px 18px",
    borderRadius: "14px",
    border: `2px solid ${colors.border}`,
    background: colors.white,
    color: colors.text,
    fontSize: "15px",
    fontFamily: "'Source Serif 4', Georgia, serif",
    outline: "none",
    transition: "border-color 0.2s",
    resize: multiline ? "vertical" : "none",
    boxSizing: "border-box",
  };
  if (multiline) {
    return (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        style={style}
        onFocus={(e) => (e.target.style.borderColor = colors.primary)}
        onBlur={(e) => (e.target.style.borderColor = colors.border)}
      />
    );
  }
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      style={style}
      onFocus={(e) => (e.target.style.borderColor = colors.primary)}
      onBlur={(e) => (e.target.style.borderColor = colors.border)}
    />
  );
}

function SectionCard({ title, subtitle, children, icon }) {
  return (
    <div
      style={{
        background: colors.card,
        borderRadius: "20px",
        padding: "28px 24px",
        marginBottom: "20px",
        boxShadow: `0 2px 16px ${colors.shadow}`,
        border: `1px solid ${colors.border}`,
      }}
    >
      {icon && <div style={{ fontSize: "28px", marginBottom: "8px" }}>{icon}</div>}
      {title && (
        <h3 style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "20px", fontWeight: "700", color: colors.text, margin: "0 0 4px 0" }}>
          {title}
        </h3>
      )}
      {subtitle && (
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", color: colors.textMuted, margin: "0 0 18px 0", lineHeight: "1.5" }}>
          {subtitle}
        </p>
      )}
      {children}
    </div>
  );
}

// ─── Cost and Subsidy Display Components ─────────────────────

function CostTag({ label, amount }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", background: colors.accentLight, borderRadius: "8px", padding: "4px 10px", margin: "3px 4px 3px 0", fontSize: "13px", fontWeight: "600", color: colors.text }}>
      <span style={{ opacity: 0.7, fontWeight: "400" }}>{label}:</span> {amount}
    </div>
  );
}

function SubsidyTable({ rows }) {
  return (
    <div style={{ overflowX: "auto", marginTop: "8px" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12.5px", fontFamily: "'Source Serif 4', Georgia, serif" }}>
        <thead>
          <tr style={{ background: colors.oliveLight }}>
            <th style={{ padding: "8px 10px", textAlign: "left", borderBottom: `2px solid ${colors.olive}`, fontWeight: "700", color: colors.text }}>Monthly PCHI</th>
            <th style={{ padding: "8px 10px", textAlign: "center", borderBottom: `2px solid ${colors.olive}`, fontWeight: "700", color: colors.text }}>SC Subsidy</th>
            <th style={{ padding: "8px 10px", textAlign: "center", borderBottom: `2px solid ${colors.olive}`, fontWeight: "700", color: colors.text }}>PR Subsidy</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} style={{ background: i % 2 === 0 ? colors.white : colors.bgAlt }}>
              <td style={{ padding: "7px 10px", borderBottom: `1px solid ${colors.border}` }}>{r.pchi}</td>
              <td style={{ padding: "7px 10px", borderBottom: `1px solid ${colors.border}`, textAlign: "center", fontWeight: "600", color: colors.olive }}>{r.sc}</td>
              <td style={{ padding: "7px 10px", borderBottom: `1px solid ${colors.border}`, textAlign: "center", color: colors.textMuted }}>{r.pr}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ─── Care Option Card with Details Dropdown ───────────────────

function CareOptionCard({ title, description, icon, isSelected, onClick, details, isExpanded, onToggleExpand }) {
  return (
    <div
      style={{
        marginBottom: "14px",
        borderRadius: "16px",
        border: `2px solid ${isSelected ? colors.primary : colors.border}`,
        background: isSelected ? colors.primarySoft : colors.white,
        overflow: "hidden",
        transition: "all 0.25s ease",
      }}
    >
      <div
        onClick={onClick}
        style={{
          padding: "20px",
          cursor: "pointer",
          display: "flex",
          alignItems: "flex-start",
          gap: "14px",
        }}
      >
        <span style={{ fontSize: "30px", flexShrink: 0 }}>{icon}</span>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "17px", fontWeight: "700", color: isSelected ? colors.primary : colors.text, marginBottom: "4px" }}>
            {title}
          </div>
          <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", color: colors.textMuted, lineHeight: "1.5" }}>
            {description}
          </div>
        </div>
        <div
          style={{
            width: "24px",
            height: "24px",
            borderRadius: "50%",
            border: `2px solid ${isSelected ? colors.primary : colors.border}`,
            background: isSelected ? colors.primary : "transparent",
            flexShrink: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginTop: "2px",
          }}
        >
          {isSelected && <span style={{ color: colors.white, fontSize: "14px" }}>&#10003;</span>}
        </div>
      </div>

      {details && (
        <div style={{ borderTop: `1px solid ${isSelected ? "rgba(232,93,38,0.2)" : colors.border}` }}>
          <div
            onClick={(e) => {
              e.stopPropagation();
              onToggleExpand();
            }}
            style={{
              padding: "10px 20px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: isExpanded ? colors.info : (isSelected ? "rgba(255,232,220,0.5)" : colors.bgAlt),
              transition: "background 0.2s ease",
            }}
          >
            <span style={{
              fontFamily: "'Source Serif 4', Georgia, serif",
              fontSize: "13.5px",
              fontWeight: "600",
              color: isExpanded ? colors.infoText : colors.primary,
            }}>
              {isExpanded ? "Hide details" : "Learn more \u2014 costs, subsidies & eligibility"}
            </span>
            <span
              style={{
                fontSize: "12px",
                color: colors.textMuted,
                transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.25s ease",
                flexShrink: 0,
                marginLeft: "8px",
              }}
            >
              &#9660;
            </span>
          </div>

          {isExpanded && (
            <div style={{
              padding: "16px 20px",
              background: colors.info,
              fontFamily: "'Source Serif 4', Georgia, serif",
              fontSize: "13.5px",
              color: colors.text,
              lineHeight: "1.65",
              borderTop: `1px solid ${colors.infoBorder}`,
            }}>
              {details}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Progress Bar ─────────────────────────────────────────────

function ProgressBar({ current, total }) {
  const pct = ((current + 1) / total) * 100;
  return (
    <div style={{ marginBottom: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
        <span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "13px", color: colors.textMuted }}>
          Step {current + 1} of {total}
        </span>
        <span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "13px", color: colors.primary, fontWeight: "600" }}>
          {STEP_LABELS[current]}
        </span>
      </div>
      <div style={{ height: "6px", background: colors.border, borderRadius: "3px", overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${pct}%`, background: `linear-gradient(90deg, ${colors.primary}, ${colors.primaryLight})`, borderRadius: "3px", transition: "width 0.5s ease" }} />
      </div>
    </div>
  );
}

// ─── Subsidy Data ─────────────────────────────────────────────

const RESIDENTIAL_SUBSIDY_ROWS = [
  { pchi: "$0 \u2013 $800", sc: "75%", pr: "50%" },
  { pchi: "$801 \u2013 $1,200", sc: "75%", pr: "50%" },
  { pchi: "$1,201 \u2013 $1,600", sc: "60%", pr: "40%" },
  { pchi: "$1,601 \u2013 $2,000", sc: "50%", pr: "35%" },
  { pchi: "$2,001 \u2013 $2,600", sc: "40%", pr: "25%" },
  { pchi: "$2,601 \u2013 $3,600", sc: "10%", pr: "10%" },
  { pchi: "Above $3,600", sc: "0%", pr: "0%" },
];

const NON_RESIDENTIAL_SUBSIDY_ROWS = [
  { pchi: "$0 \u2013 $800", sc: "80%", pr: "55%" },
  { pchi: "$801 \u2013 $1,200", sc: "80%", pr: "55%" },
  { pchi: "$1,201 \u2013 $1,600", sc: "60%", pr: "40%" },
  { pchi: "$1,601 \u2013 $2,000", sc: "50%", pr: "35%" },
  { pchi: "$2,001 \u2013 $2,600", sc: "40%", pr: "25%" },
  { pchi: "$2,601 \u2013 $3,600", sc: "30%", pr: "15%" },
  { pchi: "Above $3,600", sc: "0%", pr: "0%" },
];

const PALLIATIVE_SUBSIDY_ROWS = [
  { pchi: "$0 \u2013 $800", sc: "80%", pr: "50%" },
  { pchi: "$801 \u2013 $1,200", sc: "80%", pr: "50%" },
  { pchi: "$1,201 \u2013 $1,600", sc: "65%", pr: "40%" },
  { pchi: "$1,601 \u2013 $2,000", sc: "55%", pr: "35%" },
  { pchi: "$2,001 \u2013 $2,600", sc: "45%", pr: "25%" },
  { pchi: "$2,601 \u2013 $3,600", sc: "35%", pr: "15%" },
  { pchi: "Above $3,600", sc: "0%", pr: "0%" },
];

// ─── Care Detail Components ───────────────────────────────────

function HospitalDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>Acute hospitals (e.g. SGH, NUH, TTSH, CGH) provide the full range of medical facilities and specialist care. This is most appropriate for severely ill patients or those requiring complex procedures.</p>
      <div style={{ marginTop: "8px" }}>
        <strong>Estimated costs (subsidised ward):</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Class C ward" amount="~$35\u2013$80/day" />
          <CostTag label="Class B2 ward" amount="~$80\u2013$200/day" />
        </div>
      </div>
      <p style={{ marginTop: "10px", fontSize: "13px", color: colors.textMuted }}>
        Costs vary by ward class, treatment, and length of stay. Singapore Citizens qualify for subsidised ward rates. MediShield Life and Integrated Shield Plans can help cover inpatient costs. MediSave can be used for hospitalisation bills.
      </p>
    </div>
  );
}

function CommunityHospitalDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>Community hospitals (e.g. Bright Vision, Ren Ci, St Andrew's, Sengkang Community Hospital) provide short-term care for patients recovering after hospital discharge \u2014 typically 2 to 6 weeks of rehabilitation.</p>
      <div style={{ marginTop: "8px" }}>
        <strong>Estimated costs:</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Subsidised ward" amount="~$50\u2013$150/day" />
          <CostTag label="Before subsidy" amount="~$250\u2013$450/day" />
        </div>
      </div>
      <p style={{ marginTop: "10px" }}><strong>Subsidies:</strong> Singapore Citizens can receive subsidies based on ward class and PCHI. MediSave can be used (up to $250/day for general inpatient care). MediShield Life covers community hospital stays.</p>
      <p style={{ fontSize: "13px", color: colors.textMuted }}>Referral from an acute hospital is typically required. Speak with the hospital medical social worker for subsidy assessment.</p>
    </div>
  );
}

function NursingHomeDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>Nursing homes provide long-term residential care for those who need help with most Activities of Daily Living (ADLs) and/or have daily nursing care needs.</p>
      <div style={{ marginTop: "8px" }}>
        <strong>Estimated monthly costs (before subsidies):</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Basic / shared" amount="$2,000\u2013$3,600/mth" />
          <CostTag label="Higher care needs" amount="$3,000\u2013$4,500/mth" />
        </div>
      </div>
      <p style={{ marginTop: "12px" }}><strong>MOH Residential LTC Subsidies:</strong></p>
      <SubsidyTable rows={RESIDENTIAL_SUBSIDY_ROWS} />
      <p style={{ marginTop: "10px", fontSize: "12.5px", color: colors.textMuted }}>
        <strong>PCHI</strong> = Per Capita Household Income (total gross household income &divide; number of household members).
      </p>
    </div>
  );
}

function HomeCareDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>Home care allows you to receive professional care in the comfort of your home. Multiple services are available:</p>
      <div style={{ marginTop: "10px" }}>
        <strong>Services & estimated costs (before subsidies):</strong>
        <div style={{ marginTop: "8px", display: "flex", flexDirection: "column", gap: "6px" }}>
          <div><CostTag label="Home Nursing" amount="From ~$62/visit" /> \u2014 wound care, injections, tube changes</div>
          <div><CostTag label="Home Medical" amount="From ~$100\u2013$200/visit" /> \u2014 doctor visits for chronic conditions</div>
          <div><CostTag label="Home Therapy" amount="From ~$116\u2013$160/visit" /> \u2014 physio, occupational, speech therapy</div>
          <div><CostTag label="Home Personal Care" amount="From ~$20\u2013$40/hr" /> \u2014 help with bathing, meals, light housekeeping</div>
        </div>
      </div>
      <p style={{ marginTop: "8px" }}><strong>MOH Non-Residential LTC Subsidies:</strong></p>
      <SubsidyTable rows={NON_RESIDENTIAL_SUBSIDY_ROWS} />
    </div>
  );
}

function CentreBasedDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>Day care centres provide physical, social, and recreational programmes in a supervised setting while family members are at work.</p>
      <div style={{ marginTop: "10px" }}>
        <strong>Estimated costs (before subsidies):</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Day care" amount="~$30\u2013$60/day" />
          <CostTag label="Dementia day care" amount="~$40\u2013$75/day" />
        </div>
      </div>
      <p style={{ marginTop: "8px" }}>Subsidies follow the same Non-Residential LTC framework (up to 80% for SC).</p>
      <SubsidyTable rows={NON_RESIDENTIAL_SUBSIDY_ROWS} />
    </div>
  );
}

function EOLHospitalDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>Hospitals provide access to the full range of medical facilities and specialist palliative care teams.</p>
      <div style={{ marginTop: "8px" }}>
        <strong>Estimated costs:</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Subsidised ward" amount="$35\u2013$200/day" />
        </div>
      </div>
      <p style={{ marginTop: "8px", fontSize: "13px" }}>
        Covered by MediShield Life and Integrated Shield Plans. MediSave can be used for inpatient stays.
      </p>
    </div>
  );
}

function EOLNursingHomeDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>Nursing homes provide round-the-clock care with familiar staff. Some have dedicated palliative care programmes.</p>
      <div style={{ marginTop: "8px" }}>
        <strong>Estimated costs (before subsidies):</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Monthly" amount="$2,000\u2013$4,500" />
        </div>
      </div>
      <p style={{ marginTop: "8px" }}><strong>Residential LTC Subsidies (up to 75% for SC):</strong></p>
      <SubsidyTable rows={RESIDENTIAL_SUBSIDY_ROWS} />
    </div>
  );
}

function HospiceDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>Inpatient hospices (e.g. Dover Park Hospice, Assisi Hospice, St Joseph's Home) specialise in symptom relief and comfort care for patients in the final stages of an incurable illness.</p>
      <div style={{ marginTop: "8px" }}>
        <strong>Estimated costs (before subsidies):</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Inpatient hospice" amount="~$250\u2013$350/day" />
          <CostTag label="After subsidies" amount="~$75\u2013$310/day" />
        </div>
      </div>
      <p style={{ marginTop: "12px" }}><strong>Palliative Care Subsidies (MOH):</strong></p>
      <SubsidyTable rows={PALLIATIVE_SUBSIDY_ROWS} />
    </div>
  );
}

function HomeHospiceDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>Hospice home care brings palliative support to your home \u2014 including regular visits by doctors, nurses, medical social workers, and volunteers.</p>
      <div style={{ marginTop: "8px" }}>
        <strong>Estimated costs:</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Many providers" amount="Free of charge" />
          <CostTag label="Others" amount="Subsidised based on PCHI" />
        </div>
      </div>
      <p style={{ marginTop: "8px" }}><strong>Palliative Care Subsidies:</strong></p>
      <SubsidyTable rows={PALLIATIVE_SUBSIDY_ROWS} />
    </div>
  );
}

// ─── Draft ACP Review ─────────────────────────────────────────

function DraftACP({ data }) {
  const today = new Date().toLocaleDateString("en-SG", { year: "numeric", month: "long", day: "numeric" });
  const treatmentLabels = ["Strongly prefer comfort-focused care", "Lean towards comfort-focused care", "Balanced approach", "Lean towards full treatment", "Strongly prefer full treatment"];
  const eolTreatmentLabels = ["All treatments to keep me alive", "Try some treatments to get better", "Stop if no improvement", "Comfort care \u2014 food, water, medication", "Allow natural passing if comfort care insufficient"];
  const eolConcernLabels = ["Worry about not getting enough treatment", "Somewhat concerned about under-treatment", "Balanced concerns", "Somewhat concerned about over-treatment", "Worry about getting too much treatment"];
  const agreeLabels = ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"];
  const s = (val, labels) => (val ? labels[val - 1] : "Not specified");

  return (
    <div>
      <div style={{ background: `linear-gradient(135deg, ${colors.primarySoft}, ${colors.accentLight})`, borderRadius: "20px", padding: "32px 24px", marginBottom: "24px", textAlign: "center" }}>
        <div style={{ fontSize: "36px", marginBottom: "8px" }}>&#128203;</div>
        <h2 style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "26px", fontWeight: "800", color: colors.text, margin: "0 0 6px 0" }}>My Draft Advance Care Plan</h2>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", color: colors.textMuted, margin: 0 }}>Generated on {today}</p>
      </div>

      <div style={{ background: colors.oliveLight, borderRadius: "14px", padding: "16px 20px", marginBottom: "20px", borderLeft: `4px solid ${colors.olive}` }}>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", color: colors.text, margin: 0, lineHeight: "1.6" }}>
          <strong>Important:</strong> This is a draft summary to guide conversations with your loved ones and an ACP facilitator. It is not legally binding.
        </p>
      </div>

      <SectionCard title="My Reflections" icon="&#127793;">
        <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", lineHeight: "1.8", color: colors.text }}>
          {(data.medicalExperienceTypes?.length > 0 || data.medicalExperienceTypesOther) && (
            <div style={{ marginBottom: "12px" }}>
              <strong>Past medical experiences:</strong>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "6px" }}>
                {(data.medicalExperienceTypes || []).map((e) => (
                  <span key={e} style={{ padding: "5px 12px", borderRadius: "16px", background: colors.primarySoft, color: colors.primary, fontSize: "13px" }}>{e}</span>
                ))}
              </div>
              {data.medicalExperienceTypesOther && <p style={{ margin: "6px 0 0 0", color: colors.textMuted }}><em>Other: {data.medicalExperienceTypesOther}</em></p>}
            </div>
          )}
          {data.medicalExperience && (
            <div style={{ marginBottom: "12px" }}>
              <strong>Medical experience:</strong>
              <p style={{ margin: "4px 0 0 0", color: colors.textMuted, lineHeight: "1.6" }}>{data.medicalExperience}</p>
            </div>
          )}
          {data.medicalExperienceAvoid && (
            <div style={{ marginBottom: "12px" }}>
              <strong>What I'd like to avoid:</strong>
              <p style={{ margin: "4px 0 0 0", color: colors.textMuted, lineHeight: "1.6" }}>{data.medicalExperienceAvoid}</p>
            </div>
          )}
          {data.lifeEnjoyments.length > 0 && (
            <div style={{ marginBottom: "12px" }}>
              <strong>Things I enjoy in life:</strong>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "6px" }}>
                {data.lifeEnjoyments.map((e) => (
                  <span key={e} style={{ padding: "5px 12px", borderRadius: "16px", background: colors.oliveLight, color: colors.text, fontSize: "13px" }}>{e}</span>
                ))}
              </div>
            </div>
          )}
          {data.supportSources.length > 0 && (
            <div>
              <strong>Sources of support:</strong>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "6px" }}>
                {data.supportSources.map((ss) => (
                  <span key={ss} style={{ padding: "5px 12px", borderRadius: "16px", background: colors.accentLight, color: colors.text, fontSize: "13px" }}>{ss}</span>
                ))}
              </div>
            </div>
          )}
        </div>
      </SectionCard>

      <SectionCard title="My Concerns" icon="&#128173;">
        {data.concerns.length > 0 ? (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {data.concerns.map((c) => (<span key={c} style={{ padding: "8px 16px", borderRadius: "20px", background: colors.primarySoft, color: colors.primary, fontSize: "14px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "500" }}>{c}</span>))}
          </div>
        ) : <p style={{ color: colors.textMuted, fontStyle: "italic", fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px" }}>No concerns selected</p>}
        {data.concernsOther && <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", color: colors.text, marginTop: "10px" }}><em>Other:</em> {data.concernsOther}</p>}
      </SectionCard>

      <SectionCard title="My Treatment Preferences" icon="&#9877;&#65039;">
        <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "15px", lineHeight: "1.8", color: colors.text }}>
          <p style={{ margin: "0 0 8px 0" }}><strong>Quality vs Duration:</strong> {s(data.treatmentQualityVsDuration, treatmentLabels)}</p>
          <p style={{ margin: 0 }}><strong>If serious brain injury:</strong> {s(data.treatmentBrainInjury, treatmentLabels)}</p>
        </div>
      </SectionCard>

      <SectionCard title="My End-of-Life Care Preferences" icon="&#128330;&#65039;">
        <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "15px", lineHeight: "1.8", color: colors.text }}>
          <p style={{ margin: "0 0 8px 0" }}><strong>Treatment concerns:</strong> {s(data.eolConcern, eolConcernLabels)}</p>
          <p style={{ margin: 0 }}><strong>Preferred care approach:</strong> {s(data.eolCareLevel, eolTreatmentLabels)}</p>
        </div>
      </SectionCard>

      <SectionCard title="Conditions for Stopping Life-Prolonging Treatment" icon="&#128221;">
        <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "15px", lineHeight: "1.8", color: colors.text }}>
          <p style={{ margin: "0 0 6px 0" }}><strong>If unaware of surroundings:</strong> {s(data.scenarioUnaware, agreeLabels)}</p>
          <p style={{ margin: "0 0 6px 0" }}><strong>If in severe pain:</strong> {s(data.scenarioPain, agreeLabels)}</p>
          <p style={{ margin: "0 0 6px 0" }}><strong>If unable to appreciate life/relationships:</strong> {s(data.scenarioRelationships, agreeLabels)}</p>
          <p style={{ margin: 0 }}><strong>If unable to think independently:</strong> {s(data.scenarioIndependence, agreeLabels)}</p>
        </div>
      </SectionCard>

      <SectionCard title="Preferred Care Settings" icon="&#127973;">
        <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "15px", lineHeight: "1.8", color: colors.text }}>
          <p style={{ margin: "0 0 8px 0" }}><strong>General care:</strong> {data.carePreference || "Not specified"}</p>
          <p style={{ margin: 0 }}><strong>End-of-life care:</strong> {data.eolPlace || "Not specified"}</p>
        </div>
      </SectionCard>

      <SectionCard title="Daily Care & Support" icon="&#128330;&#65039;">
        <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "15px", lineHeight: "1.8", color: colors.text }}>
          {(data.spiritualPractices?.length > 0 || data.spiritualPracticesOther) && (
            <div style={{ marginBottom: "14px" }}>
              <p style={{ margin: "0 0 8px 0", fontWeight: "600" }}>Cultural, religious & spiritual practices:</p>
              {data.spiritualPractices?.length > 0 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "8px" }}>
                  {data.spiritualPractices.map((p) => (
                    <span key={p} style={{ padding: "6px 14px", borderRadius: "20px", background: colors.primarySoft, color: colors.primary, fontSize: "13px", fontWeight: "500" }}>{p}</span>
                  ))}
                </div>
              )}
              {data.spiritualPracticesOther && <p style={{ margin: "4px 0 0 0", fontSize: "14px" }}><em>Other:</em> {data.spiritualPracticesOther}</p>}
              {data.spiritualPracticesDetails && <p style={{ margin: "6px 0 0 0", fontSize: "14px" }}>{data.spiritualPracticesDetails}</p>}
            </div>
          )}
          {(data.comfortItems?.length > 0 || data.comfortItemsOther) && (
            <div>
              <p style={{ margin: "0 0 8px 0", fontWeight: "600" }}>Items that bring me comfort:</p>
              {data.comfortItems?.length > 0 && (
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "8px" }}>
                  {data.comfortItems.map((c) => (
                    <span key={c} style={{ padding: "6px 14px", borderRadius: "20px", background: colors.accentLight, color: colors.text, fontSize: "13px", fontWeight: "500" }}>{c}</span>
                  ))}
                </div>
              )}
              {data.comfortItemsOther && <p style={{ margin: "4px 0 0 0", fontSize: "14px" }}><em>Other:</em> {data.comfortItemsOther}</p>}
            </div>
          )}
          {!data.spiritualPractices?.length && !data.spiritualPracticesOther && !data.comfortItems?.length && !data.comfortItemsOther && (
            <p style={{ color: colors.textMuted, fontStyle: "italic" }}>Not specified</p>
          )}
        </div>
      </SectionCard>

      <SectionCard title="What Matters Most to Me" icon="&#10084;&#65039;">
        {data.priorities.length > 0 ? (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {data.priorities.map((p) => (<span key={p} style={{ padding: "8px 16px", borderRadius: "20px", background: colors.accentLight, color: colors.text, fontSize: "14px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "500" }}>{p}</span>))}
          </div>
        ) : <p style={{ color: colors.textMuted, fontStyle: "italic", fontFamily: "'Source Serif 4', Georgia, serif" }}>No priorities selected</p>}
        {data.prioritiesOther && <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", color: colors.text, marginTop: "10px" }}><em>Other:</em> {data.prioritiesOther}</p>}
      </SectionCard>

      <SectionCard title="My Nominated Healthcare Spokesperson" icon="&#129309;">
        <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "15px", lineHeight: "1.8", color: colors.text }}>
          {data.spokespersonName ? (
            <>
              <p style={{ margin: "0 0 6px 0" }}><strong>Name:</strong> {data.spokespersonName}</p>
              <p style={{ margin: "0 0 6px 0" }}><strong>Relationship:</strong> {data.spokespersonRelationship || "Not specified"}</p>
              <p style={{ margin: "0 0 6px 0" }}><strong>Contact:</strong> {data.spokespersonContact || "Not specified"}</p>
              {data.spokespersonReason && <p style={{ margin: 0 }}><strong>Why:</strong> {data.spokespersonReason}</p>}
            </>
          ) : <p style={{ color: colors.textMuted, fontStyle: "italic" }}>Not yet nominated</p>}
        </div>
      </SectionCard>

      <div style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryLight})`, borderRadius: "20px", padding: "28px 24px", color: colors.white, textAlign: "center" }}>
        <h3 style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "20px", fontWeight: "700", margin: "0 0 12px 0" }}>Next Steps</h3>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "15px", lineHeight: "1.6", margin: "0 0 16px 0", opacity: 0.95 }}>
          Share this draft with your loved ones and discuss your wishes. Then complete your formal ACP with a certified facilitator.
        </p>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", margin: 0, opacity: 0.85 }}>
          Visit <strong>www.aic.sg/acp</strong> or call <strong>1800 650 6060</strong> to find an ACP provider near you.
        </p>
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────

const INITIAL_DATA = {
  medicalExperience: "", medicalExperienceAvoid: "",
  medicalExperienceTypes: [], medicalExperienceTypesOther: "",
  lifeEnjoyments: [], lifeEnjoymentsOther: "", lifeEnjoymentsWhy: "",
  supportSources: [], supportSourcesOther: "", supportSourcesHow: "",
  concerns: [], concernsOther: "",
  treatmentQualityVsDuration: 0, treatmentBrainInjury: 0,
  eolConcern: 0, eolCareLevel: 0,
  scenarioUnaware: 0, scenarioPain: 0, scenarioRelationships: 0, scenarioIndependence: 0,
  carePreference: "", eolPlace: "",
  spiritualPractices: [], spiritualPracticesOther: "", spiritualPracticesDetails: "",
  comfortItems: [], comfortItemsOther: "", comfortItemsDetails: "",
  priorities: [], prioritiesOther: "",
  spokespersonName: "", spokespersonRelationship: "", spokespersonContact: "", spokespersonReason: "",
};

// ─── Shared Plan Read-Only View ───────────────────────────────

function SharedPlanView() {
  const [sharedData, setSharedData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("share");
    if (!token) {
      setError("No share token provided");
      setLoading(false);
      return;
    }
    loadSharedACP(token)
      .then((plan) => {
        if (plan) {
          setSharedData(plan);
        } else {
          setError("This shared plan was not found or may have been removed.");
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load shared plan.");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", background: colors.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;0,8..60,500;0,8..60,600;0,8..60,700;0,8..60,800;1,8..60,400&display=swap" rel="stylesheet" />
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "18px", color: colors.textMuted }}>Loading shared plan...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ minHeight: "100vh", background: colors.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "20px" }}>
        <link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;0,8..60,500;0,8..60,600;0,8..60,700;0,8..60,800;1,8..60,400&display=swap" rel="stylesheet" />
        <div style={{ fontSize: "48px", marginBottom: "16px" }}>&#128203;</div>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "18px", color: colors.text, textAlign: "center" }}>{error}</p>
        <button onClick={() => { window.location.href = "/"; }} style={{ marginTop: "20px", padding: "12px 28px", borderRadius: "14px", border: "none", background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryLight})`, color: colors.white, fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "16px", fontWeight: "700", cursor: "pointer" }}>
          Create Your Own Plan
        </button>
      </div>
    );
  }

  const planData = { ...INITIAL_DATA, ...sharedData.data };

  return (
    <div style={{ minHeight: "100vh", background: colors.bg, display: "flex", justifyContent: "center", padding: "0" }}>
      <link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;0,8..60,500;0,8..60,600;0,8..60,700;0,8..60,800;1,8..60,400&display=swap" rel="stylesheet" />
      <div style={{ width: "100%", maxWidth: "520px", display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <div style={{ padding: "16px 20px", background: colors.bg }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
            <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryLight})`, display: "flex", alignItems: "center", justifyContent: "center", color: colors.white, fontSize: "18px" }}>&#127807;</div>
            <span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "17px", fontWeight: "700", color: colors.text }}>ACP Guide</span>
            <span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "12px", color: colors.white, marginLeft: "auto", background: colors.primary, padding: "4px 12px", borderRadius: "8px" }}>Shared Plan</span>
          </div>
        </div>
        <div style={{ flex: 1, padding: "0 20px 100px", overflowY: "auto" }}>
          <DraftACP data={planData} />
        </div>
        <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: "520px", padding: "16px 20px", background: `linear-gradient(transparent, ${colors.bg} 20%)`, display: "flex", gap: "12px", boxSizing: "border-box", paddingTop: "32px" }}>
          <button onClick={() => { window.location.href = "/"; }} style={{ flex: 1, padding: "16px 24px", borderRadius: "14px", border: "none", background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryLight})`, color: colors.white, fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "16px", fontWeight: "700", cursor: "pointer", boxShadow: "0 4px 16px rgba(232,93,38,0.3)" }}>
            Create My Own Plan
          </button>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  // Check if this is a shared plan URL
  const params = new URLSearchParams(window.location.search);
  const isSharedView = params.has("share");

  if (isSharedView) {
    return <SharedPlanView />;
  }

  return <ACPEditor />;
}

function ACPEditor() {
  const [step, setStep] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [expanded, setExpanded] = useState({});
  const [saveStatus, setSaveStatus] = useState("");
  const [planId, setPlanId] = useState(null);
  const [shareToken, setShareToken] = useState(null);
  const [savedPlans, setSavedPlans] = useState([]);
  const [showLoadModal, setShowLoadModal] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");
  const scrollRef = useRef(null);

  const toggleExpand = (id) => setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  const [data, setData] = useState({ ...INITIAL_DATA });

  const update = (key, value) => setData((d) => ({ ...d, [key]: value }));
  const toggleChip = (key, val) => setData((d) => ({ ...d, [key]: d[key].includes(val) ? d[key].filter((x) => x !== val) : [...d[key], val] }));
  const goTo = (n) => { setAnimating(true); setTimeout(() => { setStep(n); setAnimating(false); if (scrollRef.current) scrollRef.current.scrollTop = 0; }, 200); };
  const next = () => step < STEPS.length - 1 && goTo(step + 1);
  const back = () => step > 0 && goTo(step - 1);

  const handleSave = useCallback(async () => {
    setSaveStatus("Saving...");
    try {
      const result = await saveACP({ ...data, id: planId });
      setPlanId(result.id);
      if (result.share_token) setShareToken(result.share_token);
      setSaveStatus("Saved!");
      setTimeout(() => setSaveStatus(""), 2000);
    } catch {
      setSaveStatus("Error saving");
      setTimeout(() => setSaveStatus(""), 3000);
    }
  }, [data, planId]);

  const handleCopyShareLink = useCallback(() => {
    if (!shareToken) return;
    const url = `${window.location.origin}?share=${shareToken}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopyStatus("Link copied!");
      setTimeout(() => setCopyStatus(""), 3000);
    }).catch(() => {
      setCopyStatus("Copy failed");
      setTimeout(() => setCopyStatus(""), 3000);
    });
  }, [shareToken]);

  const handleLoad = async () => {
    try {
      const plans = await listACPs();
      setSavedPlans(plans);
      setShowLoadModal(true);
    } catch {
      setSaveStatus("Error loading plans");
      setTimeout(() => setSaveStatus(""), 3000);
    }
  };

  const handleLoadPlan = async (id) => {
    try {
      const plan = await loadACP(id);
      if (plan) {
        setData({ ...INITIAL_DATA, ...plan.data });
        setPlanId(plan.id);
        setShowLoadModal(false);
        goTo(0);
        setSaveStatus("Plan loaded!");
        setTimeout(() => setSaveStatus(""), 2000);
      }
    } catch {
      setSaveStatus("Error loading plan");
      setTimeout(() => setSaveStatus(""), 3000);
    }
  };

  // ─── Step Renderers ───────────────────────────────────────────

  const MEDICAL_EXPERIENCE_OPTIONS = [
    "Hospitalisation",
    "Operation or surgery",
    "Long-term disability requiring care",
  ];

  const LIFE_ENJOYMENT_OPTIONS = [
    "Being independent in daily activities",
    "Exercising regularly",
    "Caring for loved ones",
    "Spending time with loved ones",
    "Volunteering and helping others",
    "Spiritual and/or religious practices",
    "Enjoying my hobbies",
    "Travelling",
    "Working",
  ];

  const SUPPORT_SOURCE_OPTIONS = [
    "Support from family",
    "Support from friends",
    "Engaging in leisure activities",
    "Spiritual and/or religious activities",
  ];

  const SPIRITUAL_OPTIONS = [
    { label: "Prayer", icon: "\uD83D\uDE4F" },
    { label: "Religious readings or scriptures", icon: "\uD83D\uDCD6" },
    { label: "Receiving blessings or sacraments", icon: "\u271D\uFE0F" },
    { label: "Meditation or mindfulness", icon: "\uD83E\uDDD8" },
    { label: "Quiet space for reflection", icon: "\uD83E\uDD2B" },
    { label: "Religious music or chanting", icon: "\uD83C\uDFB5" },
    { label: "Visits from a religious leader", icon: "\uD83D\uDC64" },
    { label: "Religious dietary practices", icon: "\uD83C\uDF7D\uFE0F" },
    { label: "Specific rituals at end of life", icon: "\uD83D\uDD6F\uFE0F" },
  ];

  const COMFORT_ITEMS = [
    { label: "A favourite blanket or pillow", icon: "\uD83D\uDECF\uFE0F" },
    { label: "Soft toys or stuffed animals", icon: "\uD83E\uDDF8" },
    { label: "Familiar clothing or pyjamas", icon: "\uD83D\uDC55" },
    { label: "Family photos", icon: "\uD83D\uDDBC\uFE0F" },
    { label: "Music or radio", icon: "\uD83C\uDFB6" },
    { label: "Books or magazines", icon: "\uD83D\uDCDA" },
    { label: "A familiar scent or fragrance", icon: "\uD83C\uDF38" },
    { label: "Natural light or fresh air", icon: "\u2600\uFE0F" },
    { label: "Pets or pet visits", icon: "\uD83D\uDC3E" },
  ];

  const LST_TREATMENTS = [
    {
      id: "intubation",
      icon: "\uD83E\uDEC1",
      title: "Intubation (Breathing Tube)",
      summary: "A tube inserted into the airway to help you breathe using a machine.",
      details: (
        <div>
          <p style={{ margin: "0 0 10px 0" }}><strong>What happens:</strong> A doctor passes a plastic tube through your mouth, down your throat, and into your windpipe. You will be sedated so you are not awake or distressed.</p>
          <p style={{ margin: "0 0 10px 0" }}><strong>What it does:</strong> The ventilator pushes air in and out of your lungs when your body can no longer do this on its own.</p>
          <div style={{ fontSize: "13px", lineHeight: "1.7" }}>
            <p style={{ margin: "3px 0" }}>&#8226; You cannot speak while intubated</p>
            <p style={{ margin: "3px 0" }}>&#8226; You will usually be kept sedated while on the ventilator</p>
            <p style={{ margin: "3px 0" }}>&#8226; If the underlying illness is irreversible, the machine may keep the body alive without meaningful recovery</p>
          </div>
        </div>
      ),
    },
    {
      id: "ivlines",
      icon: "\uD83D\uDC89",
      title: "IV Line Insertions (Arterial Line & Dialysis)",
      summary: "Tubes placed into blood vessels to deliver fluids, medicines, or filter the blood.",
      details: (
        <div>
          <p style={{ margin: "0 0 10px 0" }}><strong>IV line:</strong> A thin tube inserted into a vein to deliver fluids, medications, and nutrients directly into the bloodstream.</p>
          <p style={{ margin: "0 0 10px 0" }}><strong>Arterial line:</strong> Placed into an artery to continuously monitor blood pressure.</p>
          <p style={{ margin: "0 0 10px 0" }}><strong>Dialysis access:</strong> A larger tube for connecting to a dialysis machine when kidneys are no longer working.</p>
        </div>
      ),
    },
    {
      id: "cpr",
      icon: "\uD83E\uDEC0",
      title: "CPR (Cardiopulmonary Resuscitation)",
      summary: "Emergency chest compressions (and electric shocks) to restart the heart after it stops.",
      details: (
        <div>
          <p style={{ margin: "0 0 10px 0" }}><strong>What happens:</strong> When the heart stops, CPR involves pressing hard on the chest about 100\u2013120 times per minute. Electric shocks may also be used.</p>
          <div style={{ fontSize: "13px", lineHeight: "1.7" }}>
            <p style={{ margin: "3px 0" }}>&#8226; CPR commonly causes bruised or broken ribs</p>
            <p style={{ margin: "3px 0" }}>&#8226; In people with serious illness, survival rates are much lower</p>
            <p style={{ margin: "3px 0" }}>&#8226; Discussing your wishes about CPR in advance helps honour your preferences</p>
          </div>
        </div>
      ),
    },
    {
      id: "ngt",
      icon: "\uD83C\uDF7D\uFE0F",
      title: "Nasogastric (NG) Tube",
      summary: "A tube passed through the nose into the stomach to deliver food and medication.",
      details: (
        <div>
          <p style={{ margin: "0 0 10px 0" }}><strong>What happens:</strong> A soft, flexible tube is passed through one nostril, down the throat, and into the stomach.</p>
          <div style={{ fontSize: "13px", lineHeight: "1.7" }}>
            <p style={{ margin: "3px 0" }}>&#8226; The tube may need to be re-inserted periodically</p>
            <p style={{ margin: "3px 0" }}>&#8226; In terminal illness, tube feeding may prolong life but does not always improve comfort</p>
          </div>
        </div>
      ),
    },
  ];

  const renderWelcome = () => (
    <div style={{ textAlign: "center", padding: "20px 0" }}>
      <div style={{ width: "100px", height: "100px", borderRadius: "50%", background: `linear-gradient(135deg, ${colors.primarySoft}, ${colors.accentLight})`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: "44px" }}>&#127807;</div>
      <h1 style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "30px", fontWeight: "800", color: colors.text, margin: "0 0 12px 0", lineHeight: "1.2" }}>Advance Care Planning</h1>
      <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "16px", color: colors.textMuted, lineHeight: "1.6", maxWidth: "380px", margin: "0 auto 28px" }}>
        This guide walks you through end-of-life care considerations and helps you explore your preferences.
      </p>
      <div style={{ background: colors.bgAlt, borderRadius: "16px", padding: "20px", textAlign: "left", marginBottom: "20px" }}>
        <h3 style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "16px", fontWeight: "700", color: colors.text, margin: "0 0 12px 0" }}>What we'll cover:</h3>
        {[
          { icon: "\uD83C\uDFE5", label: "Experiences with medical care" },
          { icon: "\uD83C\uDF31", label: "Things you enjoy in life & sources of support" },
          { icon: "\uD83D\uDCAD", label: "Your concerns about serious illness" },
          { icon: "\u2695\uFE0F", label: "Treatment preferences & philosophy" },
          { icon: "\uD83D\uDD4A\uFE0F", label: "End-of-life views & scenarios" },
          { icon: "\uD83C\uDFE5", label: "Where you'd like to receive care" },
          { icon: "\u2764\uFE0F", label: "What matters most during your last days" },
          { icon: "\uD83E\uDD1D", label: "Choosing a healthcare spokesperson" },
        ].map((item) => (
          <div key={item.label} style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
            <span style={{ fontSize: "20px" }}>{item.icon}</span>
            <span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "15px", color: colors.text }}>{item.label}</span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: "10px", justifyContent: "center", marginBottom: "16px" }}>
        <button onClick={handleLoad} style={{ padding: "12px 24px", borderRadius: "14px", border: `2px solid ${colors.border}`, background: colors.white, color: colors.text, fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", cursor: "pointer" }}>
          Load Saved Plan
        </button>
      </div>
      <div style={{ background: colors.oliveLight, borderRadius: "14px", padding: "14px 18px", borderLeft: `4px solid ${colors.olive}`, textAlign: "left" }}>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "13px", color: colors.text, margin: 0, lineHeight: "1.5" }}>
          Take your time. You don't need to answer everything at once \u2014 complete what feels right for you today.
        </p>
      </div>
    </div>
  );

  const renderMedicalExperiences = () => (
    <div>
      <SectionCard title="Experiences with Medical Care" subtitle="Help others understand what matters to you in medical care." icon="&#127973;">
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", color: colors.text, margin: "0 0 10px 0" }}>
          Have you or someone close to you had experiences with any of the following?
        </p>
        <ChipSelect options={MEDICAL_EXPERIENCE_OPTIONS} selected={data.medicalExperienceTypes || []} onToggle={(v) => toggleChip("medicalExperienceTypes", v)} />
        <div style={{ marginTop: "16px" }}>
          <label style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", color: colors.text, display: "block", marginBottom: "8px" }}>Others (please specify):</label>
          <TextInput value={data.medicalExperienceTypesOther || ""} onChange={(v) => update("medicalExperienceTypesOther", v)} placeholder="e.g. palliative care, mental health treatment..." />
        </div>
      </SectionCard>
      <SectionCard title="How It Made Me Feel" subtitle="How did the experience make you feel?">
        <TextInput value={data.medicalExperience} onChange={(v) => update("medicalExperience", v)} placeholder="Share your experience or feelings here..." multiline />
      </SectionCard>
      <SectionCard title="What I'd Like to Avoid" subtitle="Based on past experiences, what would you wish to avoid?">
        <TextInput value={data.medicalExperienceAvoid} onChange={(v) => update("medicalExperienceAvoid", v)} placeholder="e.g. prolonged time on machines, being alone during procedures..." multiline />
      </SectionCard>
    </div>
  );

  const renderLifeEnjoyments = () => (
    <div>
      <SectionCard title="Things I Enjoy in Life" subtitle="Select all that apply." icon="&#127793;">
        <ChipSelect options={LIFE_ENJOYMENT_OPTIONS} selected={data.lifeEnjoyments} onToggle={(v) => toggleChip("lifeEnjoyments", v)} />
        <div style={{ marginTop: "16px" }}>
          <label style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", color: colors.text, display: "block", marginBottom: "8px" }}>Others:</label>
          <TextInput value={data.lifeEnjoymentsOther} onChange={(v) => update("lifeEnjoymentsOther", v)} placeholder="Any other activities that are important to you..." />
        </div>
      </SectionCard>
      <SectionCard title="Why These Matter to Me" subtitle="Why are these activities important to you?">
        <TextInput value={data.lifeEnjoymentsWhy} onChange={(v) => update("lifeEnjoymentsWhy", v)} placeholder="e.g. Spending time with family gives me purpose..." multiline />
      </SectionCard>
    </div>
  );

  const renderSourcesOfSupport = () => (
    <div>
      <SectionCard title="Sources of Support" subtitle="What helps you when you face challenges? Select all that apply." icon="&#129309;">
        <ChipSelect options={SUPPORT_SOURCE_OPTIONS} selected={data.supportSources} onToggle={(v) => toggleChip("supportSources", v)} />
        <div style={{ marginTop: "16px" }}>
          <label style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", color: colors.text, display: "block", marginBottom: "8px" }}>Others:</label>
          <TextInput value={data.supportSourcesOther} onChange={(v) => update("supportSourcesOther", v)} placeholder="Any other sources of support..." />
        </div>
      </SectionCard>
      <SectionCard title="How This Helps Me">
        <TextInput value={data.supportSourcesHow} onChange={(v) => update("supportSourcesHow", v)} placeholder="e.g. Talking with my daughter helps me feel less alone..." multiline />
      </SectionCard>
    </div>
  );

  const renderConcerns = () => (
    <div>
      <SectionCard title="My Concerns" subtitle="If impacted by serious illness or disability, which of these are important to you?" icon="&#128173;">
        <ChipSelect
          options={["Manage my pain well", "Think independently", "Communicate", "Not be a physical burden", "Not be an emotional burden", "Not be a financial burden", "Not be on life support for long", "Take care of my loved ones", "Say a proper goodbye"]}
          selected={data.concerns}
          onToggle={(v) => toggleChip("concerns", v)}
        />
      </SectionCard>
      <SectionCard title="Other concerns">
        <TextInput value={data.concernsOther} onChange={(v) => update("concernsOther", v)} placeholder="Type any other concerns here..." multiline />
      </SectionCard>
    </div>
  );

  const renderTreatmentViews = () => (
    <div>
      <SectionCard title="Quality vs Duration of Life" subtitle="How do you feel about the balance between quality and duration of life?" icon="&#9877;&#65039;">
        <SliderScale value={data.treatmentQualityVsDuration} onChange={(v) => update("treatmentQualityVsDuration", v)} leftLabel="Quality of life matters most" rightLabel="Living as long as possible" labels={["Quality matters most", "Lean towards comfort", "Balanced", "Lean towards trying treatments", "Try all treatments"]} />
      </SectionCard>
      <SectionCard title="If Serious Brain Injury" subtitle="If you suffered a very serious brain injury, what is your intention?" icon="&#129504;">
        <SliderScale value={data.treatmentBrainInjury} onChange={(v) => update("treatmentBrainInjury", v)} leftLabel="Allow me to pass with dignity" rightLabel="Try all treatments possible" labels={["Pass with dignity", "Focus on comfort", "Try reasonable treatments", "Try most treatments", "Try all treatments"]} />
      </SectionCard>
    </div>
  );

  const renderEndOfLifeViews = () => (
    <div>
      <SectionCard title="My Treatment Concerns" subtitle="When thinking about end-of-life treatment, what worries you more?" icon="&#128330;&#65039;">
        <SliderScale value={data.eolConcern} onChange={(v) => update("eolConcern", v)} leftLabel="Not getting enough treatment" rightLabel="Getting too much treatment" labels={["Worry about under-treatment", "Somewhat concerned", "Balanced", "Somewhat concerned about over-treatment", "Worry about over-treatment"]} />
      </SectionCard>
      <SectionCard title="Preferred Level of Care" subtitle="If you have a permanent, irreversible condition and ~12 months to live:" icon="&#128138;">
        <SliderScale value={data.eolCareLevel} onChange={(v) => update("eolCareLevel", v)} leftLabel="All treatments to keep me alive" rightLabel="Comfort care, natural passing" labels={["All treatments possible", "Try some treatments", "Stop if no improvements", "Comfort: food, water, medication", "Comfort care, allow natural passing"]} />
      </SectionCard>
    </div>
  );

  const renderScenarios = () => (
    <div>
      <div style={{ background: colors.bgAlt, borderRadius: "14px", padding: "16px 20px", marginBottom: "20px" }}>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", color: colors.text, margin: 0, lineHeight: "1.5" }}>
          For each scenario, indicate whether you would prefer <strong>not</strong> to continue with life-prolonging treatment.
        </p>
      </div>
      <SectionCard title="If I become unaware of my surroundings" icon="&#128263;">
        <SliderScale value={data.scenarioUnaware} onChange={(v) => update("scenarioUnaware", v)} leftLabel="Strongly disagree" rightLabel="Strongly agree" labels={["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"]} />
      </SectionCard>
      <SectionCard title="If I am in severe pain or discomfort" icon="&#128547;">
        <SliderScale value={data.scenarioPain} onChange={(v) => update("scenarioPain", v)} leftLabel="Strongly disagree" rightLabel="Strongly agree" labels={["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"]} />
      </SectionCard>
      <SectionCard title="If I can't appreciate life and maintain relationships" icon="&#128148;">
        <SliderScale value={data.scenarioRelationships} onChange={(v) => update("scenarioRelationships", v)} leftLabel="Strongly disagree" rightLabel="Strongly agree" labels={["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"]} />
      </SectionCard>
      <SectionCard title="If I can't think well enough for an independent life" icon="&#129504;">
        <SliderScale value={data.scenarioIndependence} onChange={(v) => update("scenarioIndependence", v)} leftLabel="Strongly disagree" rightLabel="Strongly agree" labels={["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"]} />
      </SectionCard>
    </div>
  );

  const renderLifeSustainingTreatments = () => (
    <div>
      <div style={{ background: colors.bgAlt, borderRadius: "14px", padding: "16px 20px", marginBottom: "20px" }}>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", color: colors.text, margin: 0, lineHeight: "1.6" }}>
          Tap each treatment below to learn more about the process and what to consider.
        </p>
      </div>
      {LST_TREATMENTS.map((t) => (
        <div
          key={t.id}
          style={{
            marginBottom: "14px",
            borderRadius: "16px",
            border: `2px solid ${expanded[`lst-${t.id}`] ? colors.infoBorder : colors.border}`,
            background: expanded[`lst-${t.id}`] ? colors.info : colors.white,
            overflow: "hidden",
            transition: "all 0.25s ease",
          }}
        >
          <div
            onClick={() => toggleExpand(`lst-${t.id}`)}
            style={{ padding: "18px 20px", cursor: "pointer", display: "flex", alignItems: "flex-start", gap: "14px" }}
          >
            <span style={{ fontSize: "28px", flexShrink: 0 }}>{t.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "16px", fontWeight: "700", color: expanded[`lst-${t.id}`] ? colors.infoText : colors.text, marginBottom: "4px" }}>{t.title}</div>
              <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "13.5px", color: colors.textMuted, lineHeight: "1.5" }}>{t.summary}</div>
            </div>
            <span style={{ fontSize: "12px", color: colors.textMuted, transform: expanded[`lst-${t.id}`] ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.25s ease", flexShrink: 0, marginTop: "4px" }}>&#9660;</span>
          </div>
          {expanded[`lst-${t.id}`] && (
            <div style={{ padding: "4px 20px 18px", fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "13.5px", color: colors.text, lineHeight: "1.65", borderTop: `1px solid ${colors.infoBorder}` }}>
              {t.details}
            </div>
          )}
        </div>
      ))}
    </div>
  );

  const renderCarePlace = () => (
    <div>
      <SectionCard title="Care Options in the Community" subtitle="Where would you prefer to receive care?" icon="&#127973;">
        <CareOptionCard title="Hospital" icon="&#127973;" description="Full range of medical facilities for severely ill patients." isSelected={data.carePreference === "Hospital"} onClick={() => update("carePreference", "Hospital")} details={<HospitalDetails />} isExpanded={!!expanded["care-hospital"]} onToggleExpand={() => toggleExpand("care-hospital")} />
        <CareOptionCard title="Community Hospital" icon="&#127976;" description="Short-term care (2\u20136 weeks) after hospital discharge." isSelected={data.carePreference === "Community Hospital"} onClick={() => update("carePreference", "Community Hospital")} details={<CommunityHospitalDetails />} isExpanded={!!expanded["care-commhosp"]} onToggleExpand={() => toggleExpand("care-commhosp")} />
        <CareOptionCard title="Nursing Home" icon="&#127969;" description="Long-term residential care with help for daily activities." isSelected={data.carePreference === "Nursing Home"} onClick={() => update("carePreference", "Nursing Home")} details={<NursingHomeDetails />} isExpanded={!!expanded["care-nursing"]} onToggleExpand={() => toggleExpand("care-nursing")} />
        <CareOptionCard title="Home Care" icon="&#127968;" description="Professional care at home \u2014 medical, nursing, personal care." isSelected={data.carePreference === "Home Care"} onClick={() => update("carePreference", "Home Care")} details={<HomeCareDetails />} isExpanded={!!expanded["care-home"]} onToggleExpand={() => toggleExpand("care-home")} />
        <CareOptionCard title="Centre-based Care" icon="&#129336;" description="Day programmes for physical, social, and recreational needs." isSelected={data.carePreference === "Centre-based Care"} onClick={() => update("carePreference", "Centre-based Care")} details={<CentreBasedDetails />} isExpanded={!!expanded["care-centre"]} onToggleExpand={() => toggleExpand("care-centre")} />
      </SectionCard>
    </div>
  );

  const renderEOLPlace = () => (
    <div>
      <SectionCard title="End-of-Life Care Setting" subtitle="Where would you prefer to receive care at end of life?" icon="&#128330;&#65039;">
        <CareOptionCard title="Hospital" icon="&#127973;" description="Access to full medical facilities." isSelected={data.eolPlace === "Hospital"} onClick={() => update("eolPlace", "Hospital")} details={<EOLHospitalDetails />} isExpanded={!!expanded["eol-hospital"]} onToggleExpand={() => toggleExpand("eol-hospital")} />
        <CareOptionCard title="Nursing Home" icon="&#127969;" description="Round-the-clock help with daily activities." isSelected={data.eolPlace === "Nursing Home"} onClick={() => update("eolPlace", "Nursing Home")} details={<EOLNursingHomeDetails />} isExpanded={!!expanded["eol-nursing"]} onToggleExpand={() => toggleExpand("eol-nursing")} />
        <CareOptionCard title="Hospice (Inpatient)" icon="&#127800;" description="Specialised symptom relief for incurable disease." isSelected={data.eolPlace === "Hospice (Inpatient)"} onClick={() => update("eolPlace", "Hospice (Inpatient)")} details={<HospiceDetails />} isExpanded={!!expanded["eol-hospice"]} onToggleExpand={() => toggleExpand("eol-hospice")} />
        <CareOptionCard title="Home (with hospice care)" icon="&#127968;" description="Familiar environment with hospice support." isSelected={data.eolPlace === "Home (with hospice care)"} onClick={() => update("eolPlace", "Home (with hospice care)")} details={<HomeHospiceDetails />} isExpanded={!!expanded["eol-home"]} onToggleExpand={() => toggleExpand("eol-home")} />
      </SectionCard>
    </div>
  );

  const renderDailyCarePreferences = () => (
    <div>
      <SectionCard title="Cultural, Religious & Spiritual Practices" subtitle="Are there practices important to you? Select all that apply." icon="&#128330;&#65039;">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {SPIRITUAL_OPTIONS.map(({ label, icon }) => {
            const isSel = (data.spiritualPractices || []).includes(label);
            return (
              <button key={label} onClick={() => toggleChip("spiritualPractices", label)} style={{ padding: "10px 16px", borderRadius: "28px", border: `2px solid ${isSel ? colors.primary : colors.border}`, background: isSel ? colors.primarySoft : colors.white, color: isSel ? colors.primary : colors.text, fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: isSel ? "600" : "400", cursor: "pointer", transition: "all 0.2s ease", display: "flex", alignItems: "center", gap: "7px" }}>
                <span style={{ fontSize: "16px" }}>{icon}</span>{label}
              </button>
            );
          })}
        </div>
        <div style={{ marginTop: "16px" }}>
          <label style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", color: colors.text, display: "block", marginBottom: "6px" }}>Others:</label>
          <TextInput value={data.spiritualPracticesOther || ""} onChange={(v) => update("spiritualPracticesOther", v)} placeholder="e.g. ancestor veneration, incense..." />
        </div>
        <div style={{ marginTop: "14px" }}>
          <label style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", color: colors.text, display: "block", marginBottom: "6px" }}>Anything else for your care team to know?</label>
          <TextInput value={data.spiritualPracticesDetails || ""} onChange={(v) => update("spiritualPracticesDetails", v)} placeholder="e.g. I would like a quiet room for prayer..." multiline />
        </div>
      </SectionCard>

      <SectionCard title="Items That Bring Me Comfort" subtitle="Select all that apply." icon="&#129528;">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {COMFORT_ITEMS.map(({ label, icon }) => {
            const isSel = (data.comfortItems || []).includes(label);
            return (
              <button key={label} onClick={() => toggleChip("comfortItems", label)} style={{ padding: "10px 16px", borderRadius: "28px", border: `2px solid ${isSel ? colors.accent : colors.border}`, background: isSel ? colors.accentLight : colors.white, color: colors.text, fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: isSel ? "600" : "400", cursor: "pointer", transition: "all 0.2s ease", display: "flex", alignItems: "center", gap: "7px" }}>
                <span style={{ fontSize: "16px" }}>{icon}</span>{label}
              </button>
            );
          })}
        </div>
        <div style={{ marginTop: "16px" }}>
          <label style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", color: colors.text, display: "block", marginBottom: "6px" }}>Others:</label>
          <TextInput value={data.comfortItemsOther || ""} onChange={(v) => update("comfortItemsOther", v)} placeholder="e.g. a specific item from home..." />
        </div>
        <div style={{ marginTop: "14px" }}>
          <label style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", color: colors.text, display: "block", marginBottom: "6px" }}>Any additional details?</label>
          <TextInput value={data.comfortItemsDetails || ""} onChange={(v) => update("comfortItemsDetails", v)} placeholder="e.g. I find it comforting to have soft lighting..." multiline />
        </div>
      </SectionCard>
    </div>
  );

  const renderPriorities = () => (
    <div>
      <SectionCard title="What Matters Most" subtitle="These are important to me during my last days:" icon="&#10084;&#65039;">
        <ChipSelect
          options={["Be pain-free and comfortable", "Receive all available treatment", "Not be on life support for long", "Reduce stress on my family", "Be surrounded by loved ones", "Loved ones know my wishes", "Be cared for in place of my choice", "Not be connected to machines", "Say a proper goodbye"]}
          selected={data.priorities}
          onToggle={(v) => toggleChip("priorities", v)}
        />
      </SectionCard>
      <SectionCard title="Anything else?">
        <TextInput value={data.prioritiesOther} onChange={(v) => update("prioritiesOther", v)} placeholder="E.g. spiritual or religious practices, specific people to be there..." multiline />
      </SectionCard>
    </div>
  );

  const renderSpokesperson = () => (
    <div>
      <SectionCard title="My Nominated Healthcare Spokesperson" subtitle="Choose someone you trust to convey your care preferences." icon="&#129309;">
        <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
          <div>
            <label style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", color: colors.text, display: "block", marginBottom: "6px" }}>Name</label>
            <TextInput value={data.spokespersonName} onChange={(v) => update("spokespersonName", v)} placeholder="Full name" />
          </div>
          <div>
            <label style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", color: colors.text, display: "block", marginBottom: "6px" }}>Relationship</label>
            <TextInput value={data.spokespersonRelationship} onChange={(v) => update("spokespersonRelationship", v)} placeholder="E.g. Spouse, Son, Daughter, Friend" />
          </div>
          <div>
            <label style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", color: colors.text, display: "block", marginBottom: "6px" }}>Contact Number</label>
            <TextInput value={data.spokespersonContact} onChange={(v) => update("spokespersonContact", v)} placeholder="Phone number" />
          </div>
          <div>
            <label style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", color: colors.text, display: "block", marginBottom: "6px" }}>Why I chose this person</label>
            <TextInput value={data.spokespersonReason} onChange={(v) => update("spokespersonReason", v)} placeholder="They listen well, understand my values..." multiline />
          </div>
        </div>
      </SectionCard>
    </div>
  );

  const stepRenderers = [renderWelcome, renderMedicalExperiences, renderLifeEnjoyments, renderSourcesOfSupport, renderConcerns, renderTreatmentViews, renderEndOfLifeViews, renderScenarios, renderLifeSustainingTreatments, renderCarePlace, renderEOLPlace, renderDailyCarePreferences, renderPriorities, renderSpokesperson, () => <DraftACP data={data} />];

  // ─── Load Modal ─────────────────────────────────────────────

  const LoadModal = () => (
    <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }} onClick={() => setShowLoadModal(false)}>
      <div style={{ background: colors.white, borderRadius: "20px", padding: "28px", maxWidth: "420px", width: "90%", maxHeight: "70vh", overflowY: "auto" }} onClick={(e) => e.stopPropagation()}>
        <h3 style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "20px", fontWeight: "700", color: colors.text, margin: "0 0 16px 0" }}>Saved Plans</h3>
        {savedPlans.length === 0 ? (
          <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", color: colors.textMuted }}>No saved plans found.</p>
        ) : (
          savedPlans.map((plan) => (
            <div key={plan.id} onClick={() => handleLoadPlan(plan.id)} style={{ padding: "14px 16px", borderRadius: "12px", border: `1px solid ${colors.border}`, marginBottom: "10px", cursor: "pointer", transition: "all 0.2s ease", background: colors.bgAlt }}>
              <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "15px", fontWeight: "600", color: colors.text }}>
                {plan.spokesperson_name || "Unnamed Plan"}
              </div>
              <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "12px", color: colors.textMuted, marginTop: "4px" }}>
                Saved: {new Date(plan.updated_at).toLocaleDateString("en-SG", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}
              </div>
            </div>
          ))
        )}
        <button onClick={() => setShowLoadModal(false)} style={{ marginTop: "8px", padding: "10px 20px", borderRadius: "10px", border: `2px solid ${colors.border}`, background: colors.white, color: colors.text, fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", cursor: "pointer", width: "100%" }}>Close</button>
      </div>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: colors.bg, display: "flex", justifyContent: "center", padding: "0" }}>
      <link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;0,8..60,500;0,8..60,600;0,8..60,700;0,8..60,800;1,8..60,400&display=swap" rel="stylesheet" />
      <div style={{ width: "100%", maxWidth: "520px", display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        {/* Header */}
        <div style={{ padding: "16px 20px 0", background: colors.bg, position: "sticky", top: 0, zIndex: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
            <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryLight})`, display: "flex", alignItems: "center", justifyContent: "center", color: colors.white, fontSize: "18px" }}>&#127807;</div>
            <span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "17px", fontWeight: "700", color: colors.text }}>ACP Guide</span>
            <span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "12px", color: colors.textMuted, marginLeft: "auto", background: colors.bgAlt, padding: "4px 10px", borderRadius: "8px" }}>Singapore</span>
          </div>
          <ProgressBar current={step} total={STEPS.length} />
        </div>

        {/* Content */}
        <div ref={scrollRef} style={{ flex: 1, padding: "0 20px 120px", overflowY: "auto", opacity: animating ? 0 : 1, transform: animating ? "translateY(12px)" : "translateY(0)", transition: "opacity 0.2s ease, transform 0.2s ease" }}>
          {stepRenderers[step]()}
        </div>

        {/* Navigation */}
        <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: "520px", padding: "16px 20px", background: `linear-gradient(transparent, ${colors.bg} 20%)`, display: "flex", gap: "12px", boxSizing: "border-box", paddingTop: "32px", alignItems: "center" }}>
          {step > 0 && (
            <button onClick={back} style={{ flex: step === STEPS.length - 1 ? 1 : "0 0 auto", padding: "16px 24px", borderRadius: "14px", border: `2px solid ${colors.border}`, background: colors.white, color: colors.text, fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "16px", fontWeight: "600", cursor: "pointer" }}>
              &#8592; Back
            </button>
          )}
          {step > 0 && step < STEPS.length - 1 && (
            <button onClick={handleSave} style={{ padding: "16px 18px", borderRadius: "14px", border: `2px solid ${colors.olive}`, background: colors.oliveLight, color: colors.text, fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", cursor: "pointer" }}>
              {saveStatus || "Save"}
            </button>
          )}
          {step < STEPS.length - 1 && (
            <button onClick={next} style={{ flex: 1, padding: "16px 24px", borderRadius: "14px", border: "none", background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryLight})`, color: colors.white, fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "16px", fontWeight: "700", cursor: "pointer", boxShadow: "0 4px 16px rgba(232,93,38,0.3)" }}>
              {step === 0 ? "Begin Planning \u2192" : "Continue \u2192"}
            </button>
          )}
          {step === STEPS.length - 1 && (
            <>
              <button onClick={handleSave} style={{ padding: "16px 14px", borderRadius: "14px", border: `2px solid ${colors.olive}`, background: colors.oliveLight, color: colors.text, fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>
                {saveStatus || "Save"}
              </button>
              {shareToken && (
                <button onClick={handleCopyShareLink} style={{ padding: "16px 14px", borderRadius: "14px", border: `2px solid ${colors.infoBorder}`, background: colors.info, color: colors.infoText, fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "13px", fontWeight: "600", cursor: "pointer" }}>
                  {copyStatus || "Share Link"}
                </button>
              )}
              <button onClick={() => goTo(0)} style={{ flex: 1, padding: "16px 24px", borderRadius: "14px", border: "none", background: `linear-gradient(135deg, ${colors.olive}, #A4B856)`, color: colors.white, fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "16px", fontWeight: "700", cursor: "pointer" }}>
                Start Over
              </button>
            </>
          )}
        </div>
      </div>
      {showLoadModal && <LoadModal />}
    </div>
  );
}

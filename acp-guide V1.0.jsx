import { useState, useRef } from "react";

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
      {/* Selection area */}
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
          {isSelected && <span style={{ color: colors.white, fontSize: "14px" }}>✓</span>}
        </div>
      </div>

      {/* Learn More toggle button */}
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
              ℹ️ {isExpanded ? "Hide details" : "Learn more — costs, subsidies & eligibility"}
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
              ▼
            </span>
          </div>

          {/* Expanded content */}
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

// ─── Community Care Details ───────────────────────────────────

const RESIDENTIAL_SUBSIDY_ROWS = [
  { pchi: "$0 – $800", sc: "75%", pr: "50%" },
  { pchi: "$801 – $1,200", sc: "75%", pr: "50%" },
  { pchi: "$1,201 – $1,600", sc: "60%", pr: "40%" },
  { pchi: "$1,601 – $2,000", sc: "50%", pr: "35%" },
  { pchi: "$2,001 – $2,600", sc: "40%", pr: "25%" },
  { pchi: "$2,601 – $3,600", sc: "10%", pr: "10%" },
  { pchi: "Above $3,600", sc: "0%", pr: "0%" },
];

const NON_RESIDENTIAL_SUBSIDY_ROWS = [
  { pchi: "$0 – $800", sc: "80%", pr: "55%" },
  { pchi: "$801 – $1,200", sc: "80%", pr: "55%" },
  { pchi: "$1,201 – $1,600", sc: "60%", pr: "40%" },
  { pchi: "$1,601 – $2,000", sc: "50%", pr: "35%" },
  { pchi: "$2,001 – $2,600", sc: "40%", pr: "25%" },
  { pchi: "$2,601 – $3,600", sc: "30%", pr: "15%" },
  { pchi: "Above $3,600", sc: "0%", pr: "0%" },
];

const PALLIATIVE_SUBSIDY_ROWS = [
  { pchi: "$0 – $800", sc: "80%", pr: "50%" },
  { pchi: "$801 – $1,200", sc: "80%", pr: "50%" },
  { pchi: "$1,201 – $1,600", sc: "65%", pr: "40%" },
  { pchi: "$1,601 – $2,000", sc: "55%", pr: "35%" },
  { pchi: "$2,001 – $2,600", sc: "45%", pr: "25%" },
  { pchi: "$2,601 – $3,600", sc: "35%", pr: "15%" },
  { pchi: "Above $3,600", sc: "0%", pr: "0%" },
];

function HospitalDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>Acute hospitals (e.g. SGH, NUH, TTSH, CGH) provide the full range of medical facilities and specialist care. This is most appropriate for severely ill patients or those requiring complex procedures.</p>
      <div style={{ marginTop: "8px" }}>
        <strong>Estimated costs (subsidised ward):</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Class C ward" amount="~$35–$80/day" />
          <CostTag label="Class B2 ward" amount="~$80–$200/day" />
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
      <p style={{ margin: "0 0 8px 0" }}>Community hospitals (e.g. Bright Vision, Ren Ci, St Andrew's, Sengkang Community Hospital) provide short-term care for patients recovering after hospital discharge — typically 2 to 6 weeks of rehabilitation.</p>
      <div style={{ marginTop: "8px" }}>
        <strong>Estimated costs:</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Subsidised ward" amount="~$50–$150/day" />
          <CostTag label="Before subsidy" amount="~$250–$450/day" />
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
      <p style={{ margin: "0 0 8px 0" }}>Nursing homes provide long-term residential care for those who need help with most Activities of Daily Living (ADLs) and/or have daily nursing care needs. Residents receive help with bathing, eating, toileting, wound care, tube-feeding, and rehabilitation.</p>
      <div style={{ marginTop: "8px" }}>
        <strong>Estimated monthly costs (before subsidies):</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Basic / shared" amount="$2,000–$3,600/mth" />
          <CostTag label="Higher care needs" amount="$3,000–$4,500/mth" />
        </div>
      </div>
      <p style={{ marginTop: "12px" }}><strong>MOH Residential LTC Subsidies:</strong></p>
      <SubsidyTable rows={RESIDENTIAL_SUBSIDY_ROWS} />
      <p style={{ marginTop: "10px", fontSize: "12.5px", color: colors.textMuted }}>
        <strong>PCHI</strong> = Per Capita Household Income (total gross household income ÷ number of household members). For households with no income, the Annual Value of the residence is used instead.
      </p>
      <div style={{ marginTop: "10px", padding: "10px 12px", background: "rgba(139,154,70,0.15)", borderRadius: "8px", fontSize: "13px" }}>
        <strong>💡 Budget 2025 update:</strong> From July 2026, subsidies will be enhanced and the PCHI threshold will be raised from $3,600 to $4,800. Seniors born in 1969 or earlier will receive an additional 5% subsidy for residential LTC. One-off rebates are available from July 2025 to June 2026.
      </div>
      <p style={{ marginTop: "10px", fontSize: "13px" }}>
        <strong>Other financial support:</strong> MediFund (safety net for those who still can't afford bills), CareShield Life payouts (~$662/mth for eligible claims), ElderShield.
      </p>
      <p style={{ fontSize: "13px", color: colors.textMuted }}>
        To apply, get a referral from a hospital, polyclinic, or GP. AIC can also help: call 1800 650 6060.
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
          <div><CostTag label="Home Nursing" amount="From ~$62/visit" /> — wound care, injections, tube changes</div>
          <div><CostTag label="Home Medical" amount="From ~$100–$200/visit" /> — doctor visits for chronic conditions</div>
          <div><CostTag label="Home Therapy" amount="From ~$116–$160/visit" /> — physio, occupational, speech therapy</div>
          <div><CostTag label="Home Personal Care" amount="From ~$20–$40/hr" /> — help with bathing, meals, light housekeeping</div>
          <div><CostTag label="Meals-on-Wheels" amount="From ~$3.50/meal" /> — delivered meals for homebound seniors</div>
        </div>
      </div>
      <p style={{ marginTop: "12px" }}><strong>With subsidies, costs can be significantly lower.</strong> E.g. NTUC Health home nursing starts from just $1.80/visit at the highest subsidy tier.</p>
      <p style={{ marginTop: "8px" }}><strong>MOH Non-Residential LTC Subsidies:</strong></p>
      <SubsidyTable rows={NON_RESIDENTIAL_SUBSIDY_ROWS} />
      <div style={{ marginTop: "10px", padding: "10px 12px", background: "rgba(139,154,70,0.15)", borderRadius: "8px", fontSize: "13px" }}>
        <strong>💡 Additional support:</strong>
        <br />• <strong>Home Caregiving Grant (HCG):</strong> Up to $400/mth (rising to $600/mth from Apr 2026) for families caring for someone needing help with ≥3 ADLs. PCHI threshold expanding to $4,800.
        <br />• <strong>Seniors' Mobility & Enabling Fund (SMF):</strong> Up to 90% subsidy on assistive devices and up to 80% on home healthcare items (for SC aged 60+, PCHI ≤$4,800).
        <br />• <strong>Foreign Domestic Worker Levy Concession:</strong> Reduced levy of $60/mth (from $300) if caring for an elderly family member.
      </div>
      <p style={{ fontSize: "13px", color: colors.textMuted, marginTop: "8px" }}>
        Must be SC or PR receiving care from MOH-funded providers. Get a referral from a hospital, polyclinic, or GP. Visit AIC Link or call 1800 650 6060.
      </p>
    </div>
  );
}

function CentreBasedDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>Day care centres provide physical, social, and recreational programmes in a supervised setting while family members are at work. Services include:</p>
      <div style={{ marginTop: "8px", fontSize: "13.5px" }}>
        <p style={{ margin: "4px 0" }}>• <strong>Maintenance Day Care:</strong> Activities, meals, personal care support, and social interaction</p>
        <p style={{ margin: "4px 0" }}>• <strong>Day Rehabilitation:</strong> Physiotherapy and occupational therapy to regain strength and function</p>
        <p style={{ margin: "4px 0" }}>• <strong>Dementia Day Care:</strong> Specialised programmes to stimulate mind and body for persons living with dementia</p>
      </div>
      <div style={{ marginTop: "10px" }}>
        <strong>Estimated costs (before subsidies):</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Day care" amount="~$30–$60/day" />
          <CostTag label="Dementia day care" amount="~$40–$75/day" />
        </div>
      </div>
      <p style={{ marginTop: "8px" }}>Subsidies follow the same Non-Residential LTC framework (up to 80% for SC). Transport may be provided or subsidised.</p>
      <SubsidyTable rows={NON_RESIDENTIAL_SUBSIDY_ROWS} />
      <p style={{ fontSize: "13px", color: colors.textMuted, marginTop: "8px" }}>
        Referral from hospital, polyclinic, or GP required. Contact AIC at 1800 650 6060 for nearest centres.
      </p>
    </div>
  );
}

// ─── End-of-Life Care Details ─────────────────────────────────

function EOLHospitalDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>Hospitals provide access to the full range of medical facilities and specialist palliative care teams. Appropriate if care needs are complex or require close monitoring. Most public hospitals have palliative care units or consult teams.</p>
      <div style={{ marginTop: "8px" }}>
        <strong>Estimated costs:</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Subsidised ward" amount="$35–$200/day" />
        </div>
      </div>
      <p style={{ marginTop: "8px", fontSize: "13px" }}>
        Covered by MediShield Life and Integrated Shield Plans. MediSave can be used for inpatient stays. Ward class subsidies apply for SC and PR.
      </p>
    </div>
  );
}

function EOLNursingHomeDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>Nursing homes provide round-the-clock care with familiar staff. Some nursing homes have dedicated palliative care programmes and can coordinate with hospice services for symptom management.</p>
      <div style={{ marginTop: "8px" }}>
        <strong>Estimated costs (before subsidies):</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Monthly" amount="$2,000–$4,500" />
        </div>
      </div>
      <p style={{ marginTop: "8px" }}><strong>Residential LTC Subsidies (up to 75% for SC):</strong></p>
      <SubsidyTable rows={RESIDENTIAL_SUBSIDY_ROWS} />
      <p style={{ fontSize: "13px", color: colors.textMuted, marginTop: "8px" }}>
        CareShield Life payouts (~$662/mth) and MediFund can supplement. Contact AIC or a medical social worker for subsidy application.
      </p>
    </div>
  );
}

function HospiceDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>Inpatient hospices (e.g. Dover Park Hospice, Assisi Hospice, St Joseph's Home) specialise in symptom relief and comfort care for patients in the final stages of an incurable illness. Services include pain management, emotional and spiritual support, and family counselling.</p>
      <div style={{ marginTop: "8px" }}>
        <strong>Estimated costs (before subsidies):</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Inpatient hospice" amount="~$250–$350/day" />
          <CostTag label="After subsidies" amount="~$75–$310/day" />
          <CostTag label="Monthly estimate" amount="~$7,000 before subsidy" />
        </div>
      </div>
      <p style={{ marginTop: "12px" }}><strong>Palliative Care Subsidies (MOH):</strong></p>
      <SubsidyTable rows={PALLIATIVE_SUBSIDY_ROWS} />
      <div style={{ marginTop: "10px", padding: "10px 12px", background: "rgba(139,154,70,0.15)", borderRadius: "8px", fontSize: "13px" }}>
        <strong>💡 MediSave for hospice care:</strong> Patients can use their own MediSave up to $250–$350/day depending on the level of palliative care. Family members' MediSave can also be used (lifetime limit of $2,500 per patient for home palliative and day hospice).
      </div>
      <p style={{ marginTop: "8px", fontSize: "13px" }}>
        <strong>Note:</strong> Some hospices like HCA Hospice provide services at no charge to patients, regardless of financial status. Dover Park Hospice's Day Care Service is fully funded.
      </p>
      <p style={{ fontSize: "13px", color: colors.textMuted, marginTop: "6px" }}>
        Referral from a hospital physician or GP is required. MediFund is available as a final safety net.
      </p>
    </div>
  );
}

function HomeHospiceDetails() {
  return (
    <div>
      <p style={{ margin: "0 0 8px 0" }}>Hospice home care brings palliative support to your home — including regular visits by doctors, nurses, medical social workers, and volunteers. Covers pain management, symptom control, emotional support, and caregiver training.</p>
      <p style={{ marginTop: "6px" }}>Providers include HCA Hospice, Assisi Hospice, Dover Park Hospice, and others.</p>
      <div style={{ marginTop: "8px" }}>
        <strong>Estimated costs:</strong>
        <div style={{ marginTop: "6px", display: "flex", flexWrap: "wrap" }}>
          <CostTag label="Many providers" amount="Free of charge" />
          <CostTag label="Others" amount="Subsidised based on PCHI" />
        </div>
      </div>
      <p style={{ marginTop: "8px", fontSize: "13px" }}>
        <strong>HCA Hospice</strong> provides all home hospice, day hospice, and Star PALS services at no charge to patients — regardless of financial status. MOH subsidies still apply for the provider's funding.
      </p>
      <p style={{ marginTop: "8px" }}><strong>Palliative Care Subsidies:</strong></p>
      <SubsidyTable rows={PALLIATIVE_SUBSIDY_ROWS} />
      <div style={{ marginTop: "10px", padding: "10px 12px", background: "rgba(139,154,70,0.15)", borderRadius: "8px", fontSize: "13px" }}>
        <strong>💡 Additional support at home:</strong>
        <br />• <strong>Home Caregiving Grant:</strong> Up to $400/mth (rising to $600 from Apr 2026)
        <br />• <strong>MediSave:</strong> No withdrawal limit for home palliative care from patient's own account
        <br />• <strong>CareShield Life:</strong> ~$662/mth payouts if severely disabled (≥3 ADLs)
        <br />• <strong>FDW Levy Concession:</strong> $60/mth reduced levy for domestic helper caring for elderly
      </div>
      <p style={{ fontSize: "13px", color: colors.textMuted, marginTop: "8px" }}>
        Referral from primary physician (hospital or GP) required. Contact AIC at 1800 650 6060 or visit www.aic.sg/acp.
      </p>
    </div>
  );
}

// ─── Draft ACP Review ─────────────────────────────────────────

function DraftACP({ data }) {
  const today = new Date().toLocaleDateString("en-SG", { year: "numeric", month: "long", day: "numeric" });
  const treatmentLabels = ["Strongly prefer comfort-focused care", "Lean towards comfort-focused care", "Balanced approach", "Lean towards full treatment", "Strongly prefer full treatment"];
  const eolTreatmentLabels = ["All treatments to keep me alive", "Try some treatments to get better", "Stop if no improvement", "Comfort care — food, water, medication", "Allow natural passing if comfort care insufficient"];
  const eolConcernLabels = ["Worry about not getting enough treatment", "Somewhat concerned about under-treatment", "Balanced concerns", "Somewhat concerned about over-treatment", "Worry about getting too much treatment"];
  const agreeLabels = ["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"];
  const s = (val, labels) => (val ? labels[val - 1] : "Not specified");

  return (
    <div>
      <div style={{ background: `linear-gradient(135deg, ${colors.primarySoft}, ${colors.accentLight})`, borderRadius: "20px", padding: "32px 24px", marginBottom: "24px", textAlign: "center" }}>
        <div style={{ fontSize: "36px", marginBottom: "8px" }}>📋</div>
        <h2 style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "26px", fontWeight: "800", color: colors.text, margin: "0 0 6px 0" }}>My Draft Advance Care Plan</h2>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", color: colors.textMuted, margin: 0 }}>Generated on {today}</p>
      </div>

      <div style={{ background: colors.oliveLight, borderRadius: "14px", padding: "16px 20px", marginBottom: "20px", borderLeft: `4px solid ${colors.olive}` }}>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", color: colors.text, margin: 0, lineHeight: "1.6" }}>
          <strong>Important:</strong> This is a draft summary to guide conversations with your loved ones and an ACP facilitator. It is not legally binding. Please complete your formal ACP with a certified facilitator.
        </p>
      </div>

      <SectionCard title="My Reflections" icon="🌱">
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
              {data.lifeEnjoymentsOther && <p style={{ margin: "6px 0 0 0", color: colors.textMuted }}><em>Other: {data.lifeEnjoymentsOther}</em></p>}
              {data.lifeEnjoymentsWhy && <p style={{ margin: "6px 0 0 0", color: colors.textMuted }}><em>Why they matter: {data.lifeEnjoymentsWhy}</em></p>}
            </div>
          )}
          {data.supportSources.length > 0 && (
            <div>
              <strong>Sources of support:</strong>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "6px" }}>
                {data.supportSources.map((s) => (
                  <span key={s} style={{ padding: "5px 12px", borderRadius: "16px", background: colors.accentLight, color: colors.text, fontSize: "13px" }}>{s}</span>
                ))}
              </div>
              {data.supportSourcesOther && <p style={{ margin: "6px 0 0 0", color: colors.textMuted }}><em>Other: {data.supportSourcesOther}</em></p>}
              {data.supportSourcesHow && <p style={{ margin: "6px 0 0 0", color: colors.textMuted }}><em>How they help: {data.supportSourcesHow}</em></p>}
            </div>
          )}
          {!data.medicalExperience && !data.medicalExperienceAvoid && !data.medicalExperienceTypes?.length && !data.medicalExperienceTypesOther && !data.lifeEnjoyments.length && !data.supportSources.length && (
            <p style={{ color: colors.textMuted, fontStyle: "italic" }}>No reflections recorded</p>
          )}
        </div>
      </SectionCard>

      <SectionCard title="My Concerns" icon="💭">
        {data.concerns.length > 0 ? (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {data.concerns.map((c) => (<span key={c} style={{ padding: "8px 16px", borderRadius: "20px", background: colors.primarySoft, color: colors.primary, fontSize: "14px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "500" }}>{c}</span>))}
          </div>
        ) : <p style={{ color: colors.textMuted, fontStyle: "italic", fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px" }}>No concerns selected</p>}
        {data.concernsOther && <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", color: colors.text, marginTop: "10px" }}><em>Other:</em> {data.concernsOther}</p>}
      </SectionCard>

      <SectionCard title="My Treatment Preferences" icon="⚕️">
        <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "15px", lineHeight: "1.8", color: colors.text }}>
          <p style={{ margin: "0 0 8px 0" }}><strong>Quality vs Duration:</strong> {s(data.treatmentQualityVsDuration, treatmentLabels)}</p>
          <p style={{ margin: 0 }}><strong>If serious brain injury:</strong> {s(data.treatmentBrainInjury, treatmentLabels)}</p>
        </div>
      </SectionCard>

      <SectionCard title="My End-of-Life Care Preferences" icon="🕊️">
        <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "15px", lineHeight: "1.8", color: colors.text }}>
          <p style={{ margin: "0 0 8px 0" }}><strong>Treatment concerns:</strong> {s(data.eolConcern, eolConcernLabels)}</p>
          <p style={{ margin: 0 }}><strong>Preferred care approach:</strong> {s(data.eolCareLevel, eolTreatmentLabels)}</p>
        </div>
      </SectionCard>

      <SectionCard title="Conditions for Stopping Life-Prolonging Treatment" icon="📝">
        <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "15px", lineHeight: "1.8", color: colors.text }}>
          <p style={{ margin: "0 0 6px 0" }}><strong>If unaware of surroundings:</strong> {s(data.scenarioUnaware, agreeLabels)}</p>
          <p style={{ margin: "0 0 6px 0" }}><strong>If in severe pain:</strong> {s(data.scenarioPain, agreeLabels)}</p>
          <p style={{ margin: "0 0 6px 0" }}><strong>If unable to appreciate life/relationships:</strong> {s(data.scenarioRelationships, agreeLabels)}</p>
          <p style={{ margin: 0 }}><strong>If unable to think independently:</strong> {s(data.scenarioIndependence, agreeLabels)}</p>
        </div>
      </SectionCard>

      <SectionCard title="Preferred Care Settings" icon="🏥">
        <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "15px", lineHeight: "1.8", color: colors.text }}>
          <p style={{ margin: "0 0 8px 0" }}><strong>General care:</strong> {data.carePreference || "Not specified"}</p>
          <p style={{ margin: 0 }}><strong>End-of-life care:</strong> {data.eolPlace || "Not specified"}</p>
        </div>
      </SectionCard>

      <SectionCard title="Daily Care & Support" icon="🕊️">
        <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "15px", lineHeight: "1.8", color: colors.text }}>
          {(data.spiritualPractices?.length > 0 || data.spiritualPracticesOther || data.spiritualPracticesDetails) ? (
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
          ) : null}
          {(data.comfortItems?.length > 0 || data.comfortItemsOther || data.comfortItemsDetails) ? (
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
              {data.comfortItemsDetails && <p style={{ margin: "6px 0 0 0", fontSize: "14px" }}>{data.comfortItemsDetails}</p>}
            </div>
          ) : null}
          {!data.spiritualPractices?.length && !data.spiritualPracticesOther && !data.comfortItems?.length && !data.comfortItemsOther && (
            <p style={{ color: colors.textMuted, fontStyle: "italic" }}>Not specified</p>
          )}
        </div>
      </SectionCard>

      <SectionCard title="What Matters Most to Me" icon="❤️">
        {data.priorities.length > 0 ? (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {data.priorities.map((p) => (<span key={p} style={{ padding: "8px 16px", borderRadius: "20px", background: colors.accentLight, color: colors.text, fontSize: "14px", fontFamily: "'Source Serif 4', Georgia, serif", fontWeight: "500" }}>{p}</span>))}
          </div>
        ) : <p style={{ color: colors.textMuted, fontStyle: "italic", fontFamily: "'Source Serif 4', Georgia, serif" }}>No priorities selected</p>}
        {data.prioritiesOther && <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", color: colors.text, marginTop: "10px" }}><em>Other:</em> {data.prioritiesOther}</p>}
      </SectionCard>

      <SectionCard title="My Nominated Healthcare Spokesperson" icon="🤝">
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
          Share this draft with your loved ones and discuss your wishes. Then complete your formal ACP with a certified facilitator — your plan will be stored on the National Electronic Healthcare Record (NEHR).
        </p>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", margin: 0, opacity: 0.85 }}>
          Visit <strong>www.aic.sg/acp</strong> or call <strong>1800 650 6060</strong> to find an ACP provider near you.
        </p>
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────

export default function ACPGuide() {
  const [step, setStep] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [expanded, setExpanded] = useState({});
  const scrollRef = useRef(null);

  const toggleExpand = (id) => setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  const [data, setData] = useState({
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
  });

  const update = (key, value) => setData((d) => ({ ...d, [key]: value }));
  const toggleChip = (key, val) => setData((d) => ({ ...d, [key]: d[key].includes(val) ? d[key].filter((x) => x !== val) : [...d[key], val] }));
  const goTo = (n) => { setAnimating(true); setTimeout(() => { setStep(n); setAnimating(false); if (scrollRef.current) scrollRef.current.scrollTop = 0; }, 200); };
  const next = () => step < STEPS.length - 1 && goTo(step + 1);
  const back = () => step > 0 && goTo(step - 1);

  // Step renderers
  const renderWelcome = () => (
    <div style={{ textAlign: "center", padding: "20px 0" }}>
      <div style={{ width: "100px", height: "100px", borderRadius: "50%", background: `linear-gradient(135deg, ${colors.primarySoft}, ${colors.accentLight})`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontSize: "44px" }}>🌿</div>
      <h1 style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "30px", fontWeight: "800", color: colors.text, margin: "0 0 12px 0", lineHeight: "1.2" }}>Advance Care Planning</h1>
      <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "16px", color: colors.textMuted, lineHeight: "1.6", maxWidth: "380px", margin: "0 auto 28px" }}>
        This guide walks you through end-of-life care considerations and helps you explore your preferences. At the end, you'll receive a draft care plan to share with your loved ones.
      </p>
      <div style={{ background: colors.bgAlt, borderRadius: "16px", padding: "20px", textAlign: "left", marginBottom: "20px" }}>
        <h3 style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "16px", fontWeight: "700", color: colors.text, margin: "0 0 12px 0" }}>What we'll cover:</h3>
        {[
          { icon: "🏥", label: "Experiences with medical care" },
          { icon: "🌱", label: "Things you enjoy in life & sources of support" },
          { icon: "💭", label: "Your concerns about serious illness" },
          { icon: "⚕️", label: "Treatment preferences & philosophy" },
          { icon: "🕊️", label: "End-of-life views & scenarios" },
          { icon: "🏥", label: "Where you'd like to receive care (with Singapore costs & subsidies)" },
          { icon: "❤️", label: "What matters most during your last days" },
          { icon: "🤝", label: "Choosing a healthcare spokesperson" },
        ].map((item) => (
          <div key={item.label} style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "10px" }}>
            <span style={{ fontSize: "20px" }}>{item.icon}</span>
            <span style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "15px", color: colors.text }}>{item.label}</span>
          </div>
        ))}
      </div>
      <div style={{ background: colors.oliveLight, borderRadius: "14px", padding: "14px 18px", borderLeft: `4px solid ${colors.olive}`, textAlign: "left" }}>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "13px", color: colors.text, margin: 0, lineHeight: "1.5" }}>
          Take your time. You don't need to answer everything at once — complete what feels right for you today.
        </p>
      </div>
    </div>
  );

  const renderConcerns = () => (
    <div>
      <SectionCard title="My Concerns" subtitle="If you are impacted by a serious illness or permanent disability, which of these are important to you?" icon="💭">
        <ChipSelect
          options={["Manage my pain well", "Think independently", "Communicate", "Not be a physical burden", "Not be an emotional burden", "Not be a financial burden", "Not be on life support for long", "Take care of my loved ones", "Say a proper goodbye"]}
          selected={data.concerns}
          onToggle={(v) => toggleChip("concerns", v)}
        />
      </SectionCard>
      <SectionCard title="Other concerns" subtitle="Is there anything else important to you?">
        <TextInput value={data.concernsOther} onChange={(v) => update("concernsOther", v)} placeholder="Type any other concerns here..." multiline />
      </SectionCard>
    </div>
  );

  const renderTreatmentViews = () => (
    <div>
      <SectionCard title="Quality vs Duration of Life" subtitle="How do you feel about the balance between quality and duration of life?" icon="⚕️">
        <SliderScale value={data.treatmentQualityVsDuration} onChange={(v) => update("treatmentQualityVsDuration", v)} leftLabel="Quality of life matters most" rightLabel="Living as long as possible" labels={["Quality matters most", "Lean towards comfort", "Balanced", "Lean towards trying treatments", "Try all treatments"]} />
      </SectionCard>
      <SectionCard title="If Serious Brain Injury" subtitle="If you suffered a very serious brain injury (e.g. stroke or traffic accident), what is your intention?" icon="🧠">
        <SliderScale value={data.treatmentBrainInjury} onChange={(v) => update("treatmentBrainInjury", v)} leftLabel="Allow me to pass with dignity" rightLabel="Try all treatments possible" labels={["Pass with dignity if little hope", "Focus on comfort", "Try reasonable treatments", "Try most treatments", "Try all treatments"]} />
      </SectionCard>
      <div style={{ background: colors.bgAlt, borderRadius: "14px", padding: "16px 20px", marginTop: "4px" }}>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "13px", color: colors.textMuted, margin: 0, lineHeight: "1.6" }}>
          <strong>Comfort-focused treatment</strong> may include painkillers, food & water if safe, and oxygen — aiming to avoid machines and hospitalisation.<br /><br />
          <strong>Full treatment</strong> may include CPR, breathing tubes, feeding tubes, and medication to sustain body function.
        </p>
      </div>
      <div style={{ background: colors.info, borderRadius: "14px", padding: "16px 20px", marginTop: "12px", borderLeft: `4px solid ${colors.infoBorder}` }}>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "13px", color: colors.infoText, margin: "0 0 10px 0", lineHeight: "1.65" }}>
          <strong>ℹ️ About comfort-focused care:</strong> Choosing comfort-focused care does <strong>not</strong> mean giving up on treatment altogether. Your care team will still actively investigate and treat potentially reversible or curable conditions — for example, an infection that can be cleared with antibiotics, or a fracture that can be managed to reduce pain. Comfort-focused care means that the <em>goal</em> of treatment shifts towards your quality of life and wellbeing, rather than pursuing aggressive interventions that are unlikely to help at your stage of illness.
        </p>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "13px", color: colors.infoText, margin: 0, lineHeight: "1.65" }}>
          <strong>ℹ️ About all necessary life-sustaining treatment:</strong> This refers to interventions currently available to address <em>acute</em> threats to life — such as cardiac resuscitation, mechanical ventilation, or dialysis. These measures can sustain vital functions, but are often unlikely to reverse or cure the underlying process of a terminal illness. They may extend the period of dying rather than restore meaningful recovery. Discussing this with your care team helps ensure your wishes are clearly understood.
        </p>
      </div>
    </div>
  );

  const renderEndOfLifeViews = () => (
    <div>
      <SectionCard title="My Treatment Concerns" subtitle="When thinking about end-of-life treatment, what worries you more?" icon="🕊️">
        <SliderScale value={data.eolConcern} onChange={(v) => update("eolConcern", v)} leftLabel="Not getting enough treatment" rightLabel="Getting too much treatment" labels={["Worry about under-treatment", "Somewhat concerned", "Balanced", "Somewhat concerned about over-treatment", "Worry about over-treatment"]} />
      </SectionCard>
      <SectionCard title="Preferred Level of Care" subtitle="If you have a permanent, irreversible condition and approximately 12 months to live:" icon="💊">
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
      <SectionCard title="If I become unaware of my surroundings" icon="🔇">
        <SliderScale value={data.scenarioUnaware} onChange={(v) => update("scenarioUnaware", v)} leftLabel="Strongly disagree" rightLabel="Strongly agree" labels={["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"]} />
      </SectionCard>
      <SectionCard title="If I am in severe pain or discomfort" icon="😣">
        <SliderScale value={data.scenarioPain} onChange={(v) => update("scenarioPain", v)} leftLabel="Strongly disagree" rightLabel="Strongly agree" labels={["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"]} />
      </SectionCard>
      <SectionCard title="If I can't appreciate life and maintain relationships" icon="💔">
        <SliderScale value={data.scenarioRelationships} onChange={(v) => update("scenarioRelationships", v)} leftLabel="Strongly disagree" rightLabel="Strongly agree" labels={["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"]} />
      </SectionCard>
      <SectionCard title="If I can't think well enough for an independent life" icon="🧠">
        <SliderScale value={data.scenarioIndependence} onChange={(v) => update("scenarioIndependence", v)} leftLabel="Strongly disagree" rightLabel="Strongly agree" labels={["Strongly disagree", "Disagree", "Neutral", "Agree", "Strongly agree"]} />
      </SectionCard>
    </div>
  );

  const LST_TREATMENTS = [
    {
      id: "intubation",
      icon: "🫁",
      title: "Intubation (Breathing Tube)",
      summary: "A tube inserted into the airway to help you breathe using a machine.",
      details: (
        <div>
          <p style={{ margin: "0 0 10px 0" }}><strong>What happens:</strong> A doctor passes a plastic tube through your mouth, down your throat, and into your windpipe (trachea). You will be sedated so you are not awake or distressed during the procedure. The tube is then connected to a ventilator — a machine that breathes for you.</p>
          <p style={{ margin: "0 0 10px 0" }}><strong>What it does:</strong> The ventilator pushes air (with oxygen) in and out of your lungs when your body can no longer do this on its own. It is used when breathing has stopped or is dangerously weak — for example, after a major operation, a severe stroke, or during a serious infection.</p>
          <p style={{ margin: "0 0 10px 0" }}><strong>Things to know:</strong></p>
          <div style={{ fontSize: "13px", lineHeight: "1.7" }}>
            <p style={{ margin: "3px 0" }}>• You cannot speak while intubated, as the tube passes through your voice box.</p>
            <p style={{ margin: "3px 0" }}>• You will usually be kept sedated (in a medically induced sleep) while on the ventilator.</p>
            <p style={{ margin: "3px 0" }}>• Once the underlying cause improves, doctors will attempt to remove the tube — a process called <em>extubation</em>.</p>
            <p style={{ margin: "3px 0" }}>• If the underlying illness is irreversible, the machine may keep the body alive without the possibility of meaningful recovery.</p>
          </div>
        </div>
      ),
    },
    {
      id: "ivlines",
      icon: "💉",
      title: "IV Line Insertions (Arterial Line & Dialysis)",
      summary: "Tubes placed into blood vessels to deliver fluids, medicines, or filter the blood.",
      details: (
        <div>
          <p style={{ margin: "0 0 10px 0" }}><strong>Intravenous (IV) line:</strong> A thin tube inserted into a vein (usually in the arm or hand) to deliver fluids, medications, and nutrients directly into the bloodstream. This is very common in hospital care and allows rapid delivery of treatment.</p>
          <p style={{ margin: "0 0 10px 0" }}><strong>Arterial line:</strong> A tube placed into an artery (usually at the wrist) to continuously monitor blood pressure and take regular blood samples without repeated needle pricks. Used when close monitoring is needed in intensive care.</p>
          <p style={{ margin: "0 0 10px 0" }}><strong>Dialysis access (central line):</strong> A larger tube inserted into a major vein in the neck, chest, or groin. It is used to connect you to a dialysis machine, which cleans your blood when your kidneys are no longer working. Dialysis sessions typically last 3–4 hours and may be needed multiple times a week.</p>
          <p style={{ margin: "0 0 10px 0" }}><strong>Things to know:</strong></p>
          <div style={{ fontSize: "13px", lineHeight: "1.7" }}>
            <p style={{ margin: "3px 0" }}>• Insertion can cause some discomfort or bruising, but local anaesthetic is usually used.</p>
            <p style={{ margin: "3px 0" }}>• Dialysis does not treat the cause of kidney failure — it replaces one function of the kidneys.</p>
            <p style={{ margin: "3px 0" }}>• In terminal illness, dialysis may extend life but can also mean more time in hospital and more procedures.</p>
          </div>
        </div>
      ),
    },
    {
      id: "cpr",
      icon: "🫀",
      title: "CPR (Cardiopulmonary Resuscitation)",
      summary: "Emergency chest compressions (and electric shocks) to restart the heart after it stops.",
      details: (
        <div>
          <p style={{ margin: "0 0 10px 0" }}><strong>What happens:</strong> When the heart stops beating (cardiac arrest), CPR is performed immediately. This involves pressing down hard and fast on the chest — about 100–120 times per minute — to manually pump blood to the brain and vital organs. Electric shocks (defibrillation) may also be used to try to restore a normal heart rhythm.</p>
          <p style={{ margin: "0 0 10px 0" }}><strong>What it does:</strong> CPR buys time — it keeps blood flowing to the brain while the heart is restarted. If successful, the person may survive and recover, particularly if cardiac arrest was caused by an otherwise treatable condition (e.g. a heart attack in a previously healthy person).</p>
          <p style={{ margin: "0 0 10px 0" }}><strong>Things to know:</strong></p>
          <div style={{ fontSize: "13px", lineHeight: "1.7" }}>
            <p style={{ margin: "3px 0" }}>• CPR can be physically forceful — it commonly causes bruised or broken ribs.</p>
            <p style={{ margin: "3px 0" }}>• In people with serious underlying illness, CPR is unlikely to result in meaningful recovery. Survival rates are much lower when the heart stops as a result of advanced disease.</p>
            <p style={{ margin: "3px 0" }}>• If CPR is successful but the person remains unconscious, they will typically be intubated and placed on a ventilator.</p>
            <p style={{ margin: "3px 0" }}>• Discussing your wishes about CPR in advance helps your family and doctors honour your preferences.</p>
          </div>
        </div>
      ),
    },
    {
      id: "ngt",
      icon: "🍽️",
      title: "Nasogastric (NG) Tube",
      summary: "A tube passed through the nose into the stomach to deliver food and medication.",
      details: (
        <div>
          <p style={{ margin: "0 0 10px 0" }}><strong>What happens:</strong> A soft, flexible tube is passed through one nostril, down the throat, and into the stomach. This is done while the person is awake — it can feel uncomfortable and may cause gagging during insertion, but it is not usually painful once in place.</p>
          <p style={{ margin: "0 0 10px 0" }}><strong>What it does:</strong> The NG tube allows liquid nutrition, fluids, and medications to be delivered directly to the stomach when a person is unable to swallow safely — for example, after a stroke, or when weakness makes eating too difficult or risky.</p>
          <p style={{ margin: "0 0 10px 0" }}><strong>Things to know:</strong></p>
          <div style={{ fontSize: "13px", lineHeight: "1.7" }}>
            <p style={{ margin: "3px 0" }}>• The tube may need to be re-inserted periodically or if it is accidentally pulled out.</p>
            <p style={{ margin: "3px 0" }}>• Some people find the tube distressing or uncomfortable when it is in place.</p>
            <p style={{ margin: "3px 0" }}>• For longer-term feeding needs, a PEG (percutaneous endoscopic gastrostomy) tube — inserted directly through the abdomen into the stomach — may be considered instead.</p>
            <p style={{ margin: "3px 0" }}>• In the context of terminal illness, tube feeding may prolong life but does not always improve comfort or quality of life.</p>
          </div>
        </div>
      ),
    },
  ];

  const renderLifeSustainingTreatments = () => (
    <div>
      <div style={{ background: colors.bgAlt, borderRadius: "14px", padding: "16px 20px", marginBottom: "20px" }}>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", color: colors.text, margin: "0 0 8px 0", lineHeight: "1.6" }}>
          Before making decisions about your care, it helps to understand what common life-sustaining treatments actually involve.
        </p>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "13px", color: colors.textMuted, margin: 0, lineHeight: "1.5" }}>
          Tap each treatment below to learn more about the process, what it does, and what to consider.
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
          {/* Header — always visible */}
          <div
            onClick={() => toggleExpand(`lst-${t.id}`)}
            style={{
              padding: "18px 20px",
              cursor: "pointer",
              display: "flex",
              alignItems: "flex-start",
              gap: "14px",
            }}
          >
            <span style={{ fontSize: "28px", flexShrink: 0 }}>{t.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "16px", fontWeight: "700", color: expanded[`lst-${t.id}`] ? colors.infoText : colors.text, marginBottom: "4px" }}>
                {t.title}
              </div>
              <div style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "13.5px", color: colors.textMuted, lineHeight: "1.5" }}>
                {t.summary}
              </div>
            </div>
            <span style={{
              fontSize: "12px",
              color: colors.textMuted,
              transform: expanded[`lst-${t.id}`] ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.25s ease",
              flexShrink: 0,
              marginTop: "4px",
            }}>▼</span>
          </div>

          {/* Expandable detail */}
          {expanded[`lst-${t.id}`] && (
            <div style={{
              padding: "4px 20px 18px",
              fontFamily: "'Source Serif 4', Georgia, serif",
              fontSize: "13.5px",
              color: colors.text,
              lineHeight: "1.65",
              borderTop: `1px solid ${colors.infoBorder}`,
            }}>
              {t.details}
            </div>
          )}
        </div>
      ))}
      <div style={{ background: colors.oliveLight, borderRadius: "14px", padding: "14px 18px", borderLeft: `4px solid ${colors.olive}`, marginTop: "8px" }}>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "13px", color: colors.text, margin: 0, lineHeight: "1.5" }}>
          <strong>Remember:</strong> These treatments address <em>acute</em> threats to life. In the context of a serious or terminal illness, they may extend the dying process rather than restore recovery. Understanding them helps you make informed decisions about your care goals.
        </p>
      </div>
    </div>
  );

  const renderCarePlace = () => (
    <div>
      <SectionCard title="Care Options in the Community" subtitle="Where would you prefer to receive care? Tap 'Learn more' on each option for Singapore-specific costs and subsidies." icon="🏥">
        <CareOptionCard
          title="Hospital" icon="🏥"
          description="Full range of medical facilities for severely ill patients or complex care needs."
          isSelected={data.carePreference === "Hospital"}
          onClick={() => update("carePreference", "Hospital")}
          details={<HospitalDetails />}
          isExpanded={!!expanded["care-hospital"]}
          onToggleExpand={() => toggleExpand("care-hospital")}
        />
        <CareOptionCard
          title="Community Hospital" icon="🏨"
          description="Short-term care (2–6 weeks) after hospital discharge to support recovery."
          isSelected={data.carePreference === "Community Hospital"}
          onClick={() => update("carePreference", "Community Hospital")}
          details={<CommunityHospitalDetails />}
          isExpanded={!!expanded["care-commhosp"]}
          onToggleExpand={() => toggleExpand("care-commhosp")}
        />
        <CareOptionCard
          title="Nursing Home" icon="🏡"
          description="Long-term residential care with help for daily activities and nursing needs."
          isSelected={data.carePreference === "Nursing Home"}
          onClick={() => update("carePreference", "Nursing Home")}
          details={<NursingHomeDetails />}
          isExpanded={!!expanded["care-nursing"]}
          onToggleExpand={() => toggleExpand("care-nursing")}
        />
        <CareOptionCard
          title="Home Care" icon="🏠"
          description="Professional care at home — medical, nursing, personal care, therapy, or meals."
          isSelected={data.carePreference === "Home Care"}
          onClick={() => update("carePreference", "Home Care")}
          details={<HomeCareDetails />}
          isExpanded={!!expanded["care-home"]}
          onToggleExpand={() => toggleExpand("care-home")}
        />
        <CareOptionCard
          title="Centre-based Care" icon="🤸"
          description="Day programmes for physical, social, and recreational needs including rehab and dementia day care."
          isSelected={data.carePreference === "Centre-based Care"}
          onClick={() => update("carePreference", "Centre-based Care")}
          details={<CentreBasedDetails />}
          isExpanded={!!expanded["care-centre"]}
          onToggleExpand={() => toggleExpand("care-centre")}
        />
      </SectionCard>
    </div>
  );

  const renderEOLPlace = () => (
    <div>
      <SectionCard title="End-of-Life Care Setting" subtitle="Where would you prefer to receive care at end of life? Tap 'Learn more' for costs, subsidies, and eligibility in Singapore." icon="🕊️">
        <CareOptionCard
          title="Hospital" icon="🏥"
          description="Access to full medical facilities. Appropriate for complex care needs or close supervision."
          isSelected={data.eolPlace === "Hospital"}
          onClick={() => update("eolPlace", "Hospital")}
          details={<EOLHospitalDetails />}
          isExpanded={!!expanded["eol-hospital"]}
          onToggleExpand={() => toggleExpand("eol-hospital")}
        />
        <CareOptionCard
          title="Nursing Home" icon="🏡"
          description="Round-the-clock help with daily activities. Focus on quality and frequency of care."
          isSelected={data.eolPlace === "Nursing Home"}
          onClick={() => update("eolPlace", "Nursing Home")}
          details={<EOLNursingHomeDetails />}
          isExpanded={!!expanded["eol-nursing"]}
          onToggleExpand={() => toggleExpand("eol-nursing")}
        />
        <CareOptionCard
          title="Hospice (Inpatient)" icon="🌸"
          description="Specialised symptom relief for incurable disease. Focus on comfort for remaining time."
          isSelected={data.eolPlace === "Hospice (Inpatient)"}
          onClick={() => update("eolPlace", "Hospice (Inpatient)")}
          details={<HospiceDetails />}
          isExpanded={!!expanded["eol-hospice"]}
          onToggleExpand={() => toggleExpand("eol-hospice")}
        />
        <CareOptionCard
          title="Home (with hospice care)" icon="🏠"
          description="Familiar environment with hospice support — physical, emotional, and mental care at home."
          isSelected={data.eolPlace === "Home (with hospice care)"}
          onClick={() => update("eolPlace", "Home (with hospice care)")}
          details={<HomeHospiceDetails />}
          isExpanded={!!expanded["eol-home"]}
          onToggleExpand={() => toggleExpand("eol-home")}
        />
      </SectionCard>
    </div>
  );

  const SPIRITUAL_OPTIONS = [
    { label: "Prayer", icon: "🙏" },
    { label: "Religious readings or scriptures", icon: "📖" },
    { label: "Receiving blessings or sacraments", icon: "✝️" },
    { label: "Meditation or mindfulness", icon: "🧘" },
    { label: "Quiet space for reflection", icon: "🤫" },
    { label: "Religious music or chanting", icon: "🎵" },
    { label: "Visits from a religious leader", icon: "👤" },
    { label: "Religious dietary practices", icon: "🍽️" },
    { label: "Specific rituals at end of life", icon: "🕯️" },
  ];

  const COMFORT_ITEMS = [
    { label: "A favourite blanket or pillow", icon: "🛏️" },
    { label: "Soft toys or stuffed animals", icon: "🧸" },
    { label: "Familiar clothing or pyjamas", icon: "👕" },
    { label: "Family photos", icon: "🖼️" },
    { label: "Music or radio", icon: "🎶" },
    { label: "Books or magazines", icon: "📚" },
    { label: "A familiar scent or fragrance", icon: "🌸" },
    { label: "Natural light or fresh air", icon: "☀️" },
    { label: "Pets or pet visits", icon: "🐾" },
  ];

  const renderDailyCarePreferences = () => (
    <div>
      <div style={{ background: colors.bgAlt, borderRadius: "14px", padding: "16px 20px", marginBottom: "20px" }}>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", color: colors.text, margin: 0, lineHeight: "1.6" }}>
          Knowing what brings you comfort and what matters to you day-to-day helps your care team and family support you in a way that feels right for you.
        </p>
      </div>

      {/* Section 1 — Spiritual & Religious Practices */}
      <SectionCard title="Cultural, Religious & Spiritual Practices" subtitle="Are there practices that are important to you? Select all that apply." icon="🕊️">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {SPIRITUAL_OPTIONS.map(({ label, icon }) => {
            const isSel = (data.spiritualPractices || []).includes(label);
            return (
              <button
                key={label}
                onClick={() => toggleChip("spiritualPractices", label)}
                style={{
                  padding: "10px 16px",
                  borderRadius: "28px",
                  border: `2px solid ${isSel ? colors.primary : colors.border}`,
                  background: isSel ? colors.primarySoft : colors.white,
                  color: isSel ? colors.primary : colors.text,
                  fontFamily: "'Source Serif 4', Georgia, serif",
                  fontSize: "14px",
                  fontWeight: isSel ? "600" : "400",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  display: "flex",
                  alignItems: "center",
                  gap: "7px",
                }}
              >
                <span style={{ fontSize: "16px" }}>{icon}</span>
                {label}
              </button>
            );
          })}
        </div>
        <div style={{ marginTop: "16px" }}>
          <label style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", color: colors.text, display: "block", marginBottom: "6px" }}>
            Others (please specify):
          </label>
          <TextInput
            value={data.spiritualPracticesOther || ""}
            onChange={(v) => update("spiritualPracticesOther", v)}
            placeholder="e.g. ancestor veneration, incense, specific prayers..."
          />
        </div>
        <div style={{ marginTop: "14px" }}>
          <label style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", color: colors.text, display: "block", marginBottom: "6px" }}>
            Anything else you'd like your care team to know?
          </label>
          <TextInput
            value={data.spiritualPracticesDetails || ""}
            onChange={(v) => update("spiritualPracticesDetails", v)}
            placeholder="e.g. I would like a quiet room for prayer at specific times of day..."
            multiline
          />
        </div>
      </SectionCard>

      {/* Section 2 — Comfort Items */}
      <SectionCard title="Items That Bring Me Comfort" subtitle="Are there personal items that help you feel safe, calm, or at home? Select all that apply." icon="🧸">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          {COMFORT_ITEMS.map(({ label, icon }) => {
            const isSel = (data.comfortItems || []).includes(label);
            return (
              <button
                key={label}
                onClick={() => toggleChip("comfortItems", label)}
                style={{
                  padding: "10px 16px",
                  borderRadius: "28px",
                  border: `2px solid ${isSel ? colors.accent : colors.border}`,
                  background: isSel ? colors.accentLight : colors.white,
                  color: isSel ? colors.text : colors.text,
                  fontFamily: "'Source Serif 4', Georgia, serif",
                  fontSize: "14px",
                  fontWeight: isSel ? "600" : "400",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                  display: "flex",
                  alignItems: "center",
                  gap: "7px",
                }}
              >
                <span style={{ fontSize: "16px" }}>{icon}</span>
                {label}
              </button>
            );
          })}
        </div>
        <div style={{ marginTop: "16px" }}>
          <label style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", color: colors.text, display: "block", marginBottom: "6px" }}>
            Others (please specify):
          </label>
          <TextInput
            value={data.comfortItemsOther || ""}
            onChange={(v) => update("comfortItemsOther", v)}
            placeholder="e.g. a specific item from home, favourite food..."
          />
        </div>
        <div style={{ marginTop: "14px" }}>
          <label style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", color: colors.text, display: "block", marginBottom: "6px" }}>
            Any additional details?
          </label>
          <TextInput
            value={data.comfortItemsDetails || ""}
            onChange={(v) => update("comfortItemsDetails", v)}
            placeholder="e.g. I find it comforting to have soft lighting and familiar music playing..."
            multiline
          />
        </div>
      </SectionCard>

      <div style={{ background: colors.oliveLight, borderRadius: "14px", padding: "14px 18px", borderLeft: `4px solid ${colors.olive}` }}>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "13px", color: colors.text, margin: 0, lineHeight: "1.5" }}>
          <strong>Tip:</strong> Sharing these details with your care team means they can honour what matters to you — even if you are no longer able to tell them yourself.
        </p>
      </div>
    </div>
  );

  const renderPriorities = () => (
    <div>
      <SectionCard title="What Matters Most" subtitle="These are important to me during my last days:" icon="❤️">
        <ChipSelect
          options={["Be pain-free and comfortable", "Receive all available treatment", "Not be on life support for long", "Reduce stress on my family", "Be surrounded by loved ones", "Loved ones know my wishes", "Be cared for in place of my choice", "Not be connected to machines", "Say a proper goodbye"]}
          selected={data.priorities}
          onToggle={(v) => toggleChip("priorities", v)}
        />
      </SectionCard>
      <SectionCard title="Anything else?" subtitle="Other things that matter to you during your last days:">
        <TextInput value={data.prioritiesOther} onChange={(v) => update("prioritiesOther", v)} placeholder="E.g. spiritual or religious practices, specific people to be there..." multiline />
      </SectionCard>
    </div>
  );

  const renderSpokesperson = () => (
    <div>
      <SectionCard title="My Nominated Healthcare Spokesperson" subtitle="Choose someone you trust to convey your care preferences if you can no longer do so." icon="🤝">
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
      <div style={{ background: colors.oliveLight, borderRadius: "14px", padding: "16px 20px", borderLeft: `4px solid ${colors.olive}` }}>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "13px", color: colors.text, margin: 0, lineHeight: "1.6" }}>
          <strong>Tip:</strong> You may appoint up to two persons. If you're also making a Lasting Power of Attorney (LPA), consider making your spokesperson and LPA donee the same person.
        </p>
      </div>
    </div>
  );

  const MEDICAL_EXPERIENCE_OPTIONS = [
    "Hospitalisation",
    "Operation or surgery",
    "Long-term disability requiring care",
  ];

  const renderMedicalExperiences = () => (
    <div>
      <SectionCard
        title="Experiences with Medical Care"
        subtitle="Help others understand what matters to you in medical care."
        icon="🏥"
      >
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", color: colors.text, margin: "0 0 10px 0", lineHeight: "1.6" }}>
          Have you or someone close to you had experiences with any of the following?
        </p>
        <ChipSelect
          options={MEDICAL_EXPERIENCE_OPTIONS}
          selected={data.medicalExperienceTypes || []}
          onToggle={(v) => toggleChip("medicalExperienceTypes", v)}
        />
        <div style={{ marginTop: "16px" }}>
          <label style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", color: colors.text, display: "block", marginBottom: "8px" }}>
            Others (please specify):
          </label>
          <TextInput
            value={data.medicalExperienceTypesOther || ""}
            onChange={(v) => update("medicalExperienceTypesOther", v)}
            placeholder="e.g. palliative care, mental health treatment..."
          />
        </div>
      </SectionCard>
      <SectionCard
        title="How It Made Me Feel"
        subtitle="How did the experience make you feel? What would you wish to experience — or avoid — in your future care?"
      >
        <TextInput
          value={data.medicalExperience}
          onChange={(v) => update("medicalExperience", v)}
          placeholder="Share your experience or feelings here..."
          multiline
        />
      </SectionCard>
      <SectionCard
        title="What I'd Like to Avoid"
        subtitle="Based on past experiences, what would you wish to avoid in your future care?"
      >
        <TextInput
          value={data.medicalExperienceAvoid}
          onChange={(v) => update("medicalExperienceAvoid", v)}
          placeholder="e.g. prolonged time on machines, being alone during procedures..."
          multiline
        />
      </SectionCard>
      <div style={{ background: colors.oliveLight, borderRadius: "14px", padding: "14px 18px", borderLeft: `4px solid ${colors.olive}` }}>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "13px", color: colors.text, margin: 0, lineHeight: "1.5" }}>
          <strong>Tip:</strong> You don't need to share anything you're not comfortable with. Even a few words help your care team and family understand what matters to you.
        </p>
      </div>
    </div>
  );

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

  const renderLifeEnjoyments = () => (
    <div>
      <SectionCard
        title="Things I Enjoy in Life"
        subtitle="Tailor treatment to align with your preferences. Select all that apply."
        icon="🌱"
      >
        <ChipSelect
          options={LIFE_ENJOYMENT_OPTIONS}
          selected={data.lifeEnjoyments}
          onToggle={(v) => toggleChip("lifeEnjoyments", v)}
        />
        <div style={{ marginTop: "16px" }}>
          <label style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", color: colors.text, display: "block", marginBottom: "8px" }}>
            Others (please specify):
          </label>
          <TextInput
            value={data.lifeEnjoymentsOther}
            onChange={(v) => update("lifeEnjoymentsOther", v)}
            placeholder="Any other activities that are important to you..."
          />
        </div>
      </SectionCard>
      <SectionCard
        title="Why These Matter to Me"
        subtitle="These activities reflect what gives your life meaning. Why are they important to you?"
      >
        <TextInput
          value={data.lifeEnjoymentsWhy}
          onChange={(v) => update("lifeEnjoymentsWhy", v)}
          placeholder="e.g. Spending time with family gives me a sense of purpose and connection. My faith keeps me grounded..."
          multiline
        />
      </SectionCard>
      <div style={{ background: colors.info, borderRadius: "14px", padding: "14px 18px", borderLeft: `4px solid ${colors.infoBorder}` }}>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "13px", color: colors.infoText, margin: 0, lineHeight: "1.5" }}>
          <strong>ℹ️ Why this matters:</strong> Knowing what brings you joy helps your healthcare team tailor treatment goals to what matters most to you, not just your medical condition.
        </p>
      </div>
    </div>
  );

  const SUPPORT_SOURCE_OPTIONS = [
    "Support from family",
    "Support from friends",
    "Engaging in leisure activities",
    "Spiritual and/or religious activities",
  ];

  const renderSourcesOfSupport = () => (
    <div>
      <SectionCard
        title="Sources of Support"
        subtitle="Identify the people and activities that support you during challenging times."
        icon="🤝"
      >
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", color: colors.text, margin: "0 0 12px 0" }}>
          What helps you when you face challenges in life? Select all that apply.
        </p>
        <ChipSelect
          options={SUPPORT_SOURCE_OPTIONS}
          selected={data.supportSources}
          onToggle={(v) => toggleChip("supportSources", v)}
        />
        <div style={{ marginTop: "16px" }}>
          <label style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "14px", fontWeight: "600", color: colors.text, display: "block", marginBottom: "8px" }}>
            Others (please specify):
          </label>
          <TextInput
            value={data.supportSourcesOther}
            onChange={(v) => update("supportSourcesOther", v)}
            placeholder="Any other sources of support..."
          />
        </div>
      </SectionCard>
      <SectionCard
        title="How This Helps Me"
        subtitle="You may share how these sources of support help you get through difficult times."
      >
        <TextInput
          value={data.supportSourcesHow}
          onChange={(v) => update("supportSourcesHow", v)}
          placeholder="e.g. Talking with my daughter helps me feel less alone. Prayer gives me peace of mind..."
          multiline
        />
      </SectionCard>
      <div style={{ background: colors.oliveLight, borderRadius: "14px", padding: "14px 18px", borderLeft: `4px solid ${colors.olive}` }}>
        <p style={{ fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "13px", color: colors.text, margin: 0, lineHeight: "1.5" }}>
          <strong>Tip:</strong> Sharing what helps you emotionally and spiritually allows your care team to provide support that feels whole — not just medical, but personal.
        </p>
      </div>
    </div>
  );

  const stepRenderers = [renderWelcome, renderMedicalExperiences, renderLifeEnjoyments, renderSourcesOfSupport, renderConcerns, renderTreatmentViews, renderEndOfLifeViews, renderScenarios, renderLifeSustainingTreatments, renderCarePlace, renderEOLPlace, renderDailyCarePreferences, renderPriorities, renderSpokesperson, () => <DraftACP data={data} />];

  return (
    <div style={{ minHeight: "100vh", background: colors.bg, display: "flex", justifyContent: "center", padding: "0" }}>
      <link href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght@0,8..60,300;0,8..60,400;0,8..60,500;0,8..60,600;0,8..60,700;0,8..60,800;1,8..60,400&display=swap" rel="stylesheet" />
      <div style={{ width: "100%", maxWidth: "520px", display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        {/* Header */}
        <div style={{ padding: "16px 20px 0", background: colors.bg, position: "sticky", top: 0, zIndex: 10 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
            <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryLight})`, display: "flex", alignItems: "center", justifyContent: "center", color: colors.white, fontSize: "18px" }}>🌿</div>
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
        <div style={{ position: "fixed", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "100%", maxWidth: "520px", padding: "16px 20px", background: `linear-gradient(transparent, ${colors.bg} 20%)`, display: "flex", gap: "12px", boxSizing: "border-box", paddingTop: "32px" }}>
          {step > 0 && (
            <button onClick={back} style={{ flex: step === STEPS.length - 1 ? 1 : "0 0 auto", padding: "16px 24px", borderRadius: "14px", border: `2px solid ${colors.border}`, background: colors.white, color: colors.text, fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "16px", fontWeight: "600", cursor: "pointer" }}>
              ← Back
            </button>
          )}
          {step < STEPS.length - 1 && (
            <button onClick={next} style={{ flex: 1, padding: "16px 24px", borderRadius: "14px", border: "none", background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryLight})`, color: colors.white, fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "16px", fontWeight: "700", cursor: "pointer", boxShadow: "0 4px 16px rgba(232,93,38,0.3)" }}>
              {step === 0 ? "Begin Planning →" : "Continue →"}
            </button>
          )}
          {step === STEPS.length - 1 && (
            <button onClick={() => goTo(0)} style={{ flex: 1, padding: "16px 24px", borderRadius: "14px", border: "none", background: `linear-gradient(135deg, ${colors.olive}, #A4B856)`, color: colors.white, fontFamily: "'Source Serif 4', Georgia, serif", fontSize: "16px", fontWeight: "700", cursor: "pointer" }}>
              Start Over
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

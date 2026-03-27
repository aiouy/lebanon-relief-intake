const form = document.getElementById("intake-form");
const sourceValue = document.getElementById("source-value");
const errorBox = document.getElementById("form-error");
const resultPanel = document.getElementById("result-panel");
const resultOutput = document.getElementById("result-output");
const copyButton = document.getElementById("copy-button");
const downloadButton = document.getElementById("download-button");
const copyStatus = document.getElementById("copy-status");

const params = new URLSearchParams(window.location.search);
const referralSource = sanitizeInline(params.get("source")) || "general-private-outreach";

sourceValue.textContent = referralSource;

let latestSummary = "";
let latestReference = "";

form.addEventListener("submit", (event) => {
  event.preventDefault();
  errorBox.hidden = true;
  copyStatus.textContent = "";

  const data = new FormData(form);
  const values = {
    fullName: sanitizeInline(data.get("fullName")),
    cityRegion: sanitizeInline(data.get("cityRegion")),
    contactMethod: sanitizeInline(data.get("contactMethod")),
    contactValue: sanitizeInline(data.get("contactValue")),
    householdSize: sanitizeInline(data.get("householdSize")),
    needCategory: sanitizeInline(data.get("needCategory")),
    needNarrative: sanitizeBlock(data.get("needNarrative")),
    urgencyDetails: sanitizeBlock(data.get("urgencyDetails")),
    consent: data.get("consent") === "on",
  };

  if (!isValid(values)) {
    errorBox.textContent = "Please complete all required fields and confirm consent.";
    errorBox.hidden = false;
    return;
  }

  latestReference = buildReference();
  latestSummary = [
    "LEBANON RELIEF INTAKE",
    `Reference: ${latestReference}`,
    `Submitted at: ${new Date().toISOString()}`,
    `Referral source: ${referralSource}`,
    "",
    `Full name: ${values.fullName}`,
    `City or region: ${values.cityRegion}`,
    `Preferred contact method: ${values.contactMethod}`,
    `Contact detail: ${values.contactValue}`,
    `Household size: ${values.householdSize}`,
    `Main need: ${values.needCategory}`,
    "",
    "Need summary:",
    values.needNarrative,
    "",
    "Urgency in next 72 hours:",
    values.urgencyDetails || "None stated.",
    "",
    "Consent:",
    "Applicant agreed that the details may be reviewed privately for follow-up support.",
    "",
    "Next step:",
    "Send this summary back in the same private Reddit chat or private contact where you received the intake link.",
    "Do not include ID numbers or document photos unless a human reviewer asks later in private.",
  ].join("\n");

  resultOutput.textContent = latestSummary;
  resultPanel.hidden = false;
  resultPanel.scrollIntoView({ behavior: "smooth", block: "start" });
});

copyButton.addEventListener("click", async () => {
  if (!latestSummary) {
    return;
  }

  try {
    await navigator.clipboard.writeText(latestSummary);
    copyStatus.textContent = "Summary copied. Send it back through the same private channel.";
  } catch (error) {
    copyStatus.textContent = "Copy failed on this device. Select the text manually and send it back.";
  }
});

downloadButton.addEventListener("click", () => {
  if (!latestSummary) {
    return;
  }

  const blob = new Blob([latestSummary], { type: "text/plain;charset=utf-8" });
  const href = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = href;
  link.download = `${latestReference.toLowerCase()}.txt`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(href);
});

function isValid(values) {
  return (
    values.fullName &&
    values.cityRegion &&
    values.contactMethod &&
    values.contactValue &&
    values.householdSize &&
    values.needCategory &&
    values.needNarrative &&
    values.consent
  );
}

function buildReference() {
  const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const suffix = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `LEB-${stamp}-${suffix}`;
}

function sanitizeInline(value) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .replace(/[<>]/g, "")
    .trim();
}

function sanitizeBlock(value) {
  return String(value || "")
    .replace(/\r/g, "")
    .replace(/[<>]/g, "")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .join("\n");
}

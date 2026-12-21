// ONE FACT SHEET PER JOURNAL.  <-- This is the file YOU edit to teach the bot journal-specific facts.
//
// How it works
//   - `null` means "not confirmed". The bot will NOT guess: it tells the researcher the fact is not
//     confirmed and points them to the journal website / SRABD contact.
//   - Fill a field ONLY with something that is true today and that you can show on the journal website.
//   - `indexing` = list ONLY indexes where the journal is truly listed right now (e.g. "DOAJ", "Google Scholar",
//     "Crossref DOI", "BanglaJOL"). Do not add "applied" or "under review" here - use `inProgress` for that if you
//     want the bot to mention it.
//   - `metrics` = e.g. "SJIF 2025: 5.2 (certificate received)".
//
// After editing, commit + push: the GitHub Action redeploys the worker automatically.

export const JOURNALS = [
  {
    name: "Bangladesh Journal of Food and Nutrition",
    url: "https://bjfn.org/index.php/bjfn",
    eissn: "3078-6789", pissn: null,
    subject: "Food and nutrition",
    frequency: null, since: null,
    apc: null,            // e.g. "BDT 5,000 / USD 50 after acceptance" or "No APC"
    waiver: null,         // e.g. "Waiver available for students on request"
    peerReview: null,     // e.g. "Double-blind, at least 2 reviewers"
    reviewTime: null,     // e.g. "First decision in about 4 weeks"
    license: null,        // e.g. "CC BY 4.0"
    similarityCheck: null,// e.g. "iThenticate, below 15% similarity"
    doi: null,            // e.g. "Yes (Crossref)"
    indexing: [], inProgress: [], metrics: [],
  },
  {
    name: "Asia Pacific Journal of Surgical Advances",
    url: "https://apjsa.org/index.php/apjsa",
    eissn: "2079-7322", pissn: null,
    subject: "Surgery",
    frequency: null, since: null,
    apc: null, waiver: null, peerReview: null, reviewTime: null, license: null, similarityCheck: null, doi: null,
    indexing: [], inProgress: [], metrics: [],
  },
  {
    name: "Asia Pacific Journal of Medical Innovations",
    url: "https://apjmi.org/index.php/apjmi",
    eissn: "2079-7814", pissn: null, // TODO: please double-check this ISSN against portal.issn.org
    subject: "Medical innovations",
    frequency: "Quarterly", since: "2024",
    apc: null, waiver: null, peerReview: null, reviewTime: null, license: null, similarityCheck: null, doi: null,
    indexing: [], inProgress: [], metrics: [],
  },
  {
    name: "Asia Pacific Journal of Cancer Research",
    url: "https://apjcr.org/index.php/apjcr",
    eissn: "3080-0668", pissn: "3080-2105",
    subject: "Cancer research",
    frequency: null, since: null,
    apc: null, waiver: null, peerReview: null, reviewTime: null, license: null, similarityCheck: null, doi: null,
    indexing: [], inProgress: [],
    metrics: ["SJIF impact factor certificate received (year/value: not confirmed)"],
    // Note: do not confuse with "Asian Pacific Journal of Cancer Prevention" (a different journal, ISSN 1513-7368).
  },
  {
    name: "Asia Pacific Journal of Nursing Research",
    url: "https://apjnr.org/index.php/apjnr",
    eissn: "3078-3844", pissn: "3078-3836",
    subject: "Nursing research",
    frequency: null, since: null,
    apc: null, waiver: null, peerReview: null, reviewTime: null, license: null, similarityCheck: null, doi: null,
    indexing: [], inProgress: [], metrics: [],
  },
  {
    name: "TAJ: Journal of Teachers Association",
    url: "https://tajrmc.com",
    eissn: "2408-8854", pissn: "1019-8555",
    subject: "Medical (teachers association journal)",
    frequency: null, since: null,
    apc: null, waiver: null, peerReview: null, reviewTime: null, license: null, similarityCheck: null, doi: null,
    indexing: [], inProgress: [], metrics: [],
  },
  {
    name: "IAR Journal of Medicine and Surgery Research",
    url: "https://jmsrp.org/index.php/jmsrp",
    eissn: "2709-1902", pissn: "2709-1899",
    subject: "Medicine and surgery",
    frequency: null, since: null,
    apc: null, waiver: null, peerReview: null, reviewTime: null, license: null, similarityCheck: null, doi: null,
    indexing: [], inProgress: [], metrics: [],
  },
  {
    name: "Barind Medical College Journal",
    url: "https://bmcj.org/index.php/bmcj",
    eissn: "2518-3249", pissn: null,
    subject: "Medicine",
    frequency: null, since: null,
    apc: null, waiver: null, peerReview: null, reviewTime: null, license: null, similarityCheck: null, doi: null,
    indexing: [], inProgress: [], metrics: [],
  },
  {
    name: "Journal of Netrokona Medical College",
    url: "https://nmcj.org/jnmc",
    eissn: "2664-738X", pissn: null,
    subject: "Medicine",
    frequency: null, since: null,
    apc: null, waiver: null, peerReview: null, reviewTime: null, license: null, similarityCheck: null, doi: null,
    indexing: [], inProgress: [], metrics: [],
  },
  {
    name: "Naogaon Medical College Journal",
    url: "https://nmcjournal.org/nmcjournal",
    eissn: "3105-2576", pissn: "3105-2568",
    subject: "Medicine",
    frequency: null, since: null,
    apc: null, waiver: null, peerReview: null, reviewTime: null, license: null, similarityCheck: null, doi: null,
    indexing: [], inProgress: [], metrics: [],
  },
  {
    name: "Bangladesh Journal of Advanced Clinical Research",
    url: "https://bjacr.org",
    eissn: "3105-7314", pissn: "3105-7322",
    subject: "Clinical research",
    frequency: null, since: null,
    apc: null, waiver: null, peerReview: null, reviewTime: null, license: null, similarityCheck: null, doi: null,
    indexing: [], inProgress: [], metrics: [],
  },
  {
    name: "International Journal of Forensic Expert Alliance",
    url: "https://feabd.com",
    eissn: "3078-6681", pissn: "3078-6673",
    subject: "Forensic science and medicine",
    frequency: null, since: null,
    apc: null, waiver: null, peerReview: null, reviewTime: null, license: null, similarityCheck: null, doi: null,
    indexing: [], inProgress: [], metrics: [],
  },
];

const NC = "NOT CONFIRMED";
const val = (v) => (v === null || v === undefined || v === "" ? NC : v);
const list = (a) => (a && a.length ? a.join("; ") : NC);

export function renderJournals() {
  return JOURNALS.map((j, i) => {
    const issn = [j.eissn && `eISSN ${j.eissn}`, j.pissn && `pISSN ${j.pissn}`].filter(Boolean).join(", ");
    return [
      `${i + 1}. ${j.name}`,
      `   Website: ${j.url} | ${issn} | Subject: ${val(j.subject)}`,
      `   Frequency: ${val(j.frequency)} | Publishing since: ${val(j.since)}`,
      `   Confirmed indexing/listing: ${list(j.indexing)}`,
      `   Indexing in progress (may mention only as "in progress", never as achieved): ${j.inProgress && j.inProgress.length ? j.inProgress.join("; ") : "none stated"}`,
      `   Metrics: ${list(j.metrics)}`,
      `   Publication charge (APC): ${val(j.apc)} | Waiver: ${val(j.waiver)}`,
      `   Peer review model: ${val(j.peerReview)} | Typical review time: ${val(j.reviewTime)}`,
      `   Licence: ${val(j.license)} | Similarity/plagiarism check: ${val(j.similarityCheck)} | DOI: ${val(j.doi)}`,
    ].join("\n");
  }).join("\n\n");
}

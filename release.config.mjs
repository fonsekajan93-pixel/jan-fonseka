// Internal release checklist. Never included in the public upload package.
// Set a check to true only after the corresponding evidence is documented.
export const releaseChecks = {
  legalDetailsConfirmed: false, // Owner supplied W-IdNr.; additional contact channel / DDG scope remain open.
  hostingAndEmailPrivacyConfirmed: false, // STRATO mailbox and AVV confirmed; local archive deletion procedure remains open.
  httpsAndRedirectVerified: true, // 2026-10-10: live TLS/redirect checks passed; see FINAL-REPORT.md, section F.
  stratoHeadersAndAccessVerified: true, // Existing live site passed header/access checks; new PDF rule needs a post-upload check.
  ownerApprovedPublication: true, // 2026-10-10: owner explicitly approved the reviewed local version in chat.
};

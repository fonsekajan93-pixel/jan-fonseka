// Internal release checklist. Never included in the public upload package.
// Set a check to true only after the corresponding evidence is documented.
export const releaseChecks = {
  legalDetailsConfirmed: false, // DDG scope, additional contact channel and allocated business IDs remain open.
  hostingAndEmailPrivacyConfirmed: false, // Owner must confirm contract, mailbox retention and actual processing.
  httpsAndRedirectVerified: true, // 2026-10-10: live TLS/redirect checks passed; see FINAL-REPORT.md, section F.
  stratoHeadersAndAccessVerified: true, // Existing live site passed header/access checks; new PDF rule needs a post-upload check.
  ownerApprovedPublication: true, // 2026-10-10: owner explicitly approved the reviewed local version in chat.
};

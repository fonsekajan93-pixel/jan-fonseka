// Internal release checklist. Never included in the public upload package.
// Set a check to true only after the corresponding evidence is documented.
export const releaseChecks = {
  legalDetailsConfirmed: true, // Owner confirmed identity, address and W-IdNr.; explicitly approved phone in imprint on 2026-10-10. Not a legal certification.
  hostingAndEmailPrivacyConfirmed: true, // Owner confirmed STRATO mailbox, AVV and regular deletion including local archives on 2026-10-10.
  httpsAndRedirectVerified: true, // 2026-10-10: live TLS/redirect checks passed; see FINAL-REPORT.md, section F.
  stratoHeadersAndAccessVerified: true, // Existing live site passed header/access checks; new PDF rule needs a post-upload check.
  ownerApprovedPublication: true, // 2026-10-10: owner explicitly approved the reviewed local version in chat.
};

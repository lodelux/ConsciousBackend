# Repository Guidance

- This is an archived 2023 hackathon prototype, not a maintained production service.
- Never commit `.firebaserc`, `.env` files, service-account JSON, private keys, or live project identifiers.
- Keep Firestore access deny-by-default unless authenticated least-privilege rules are deliberately designed and reviewed.
- Historical dependencies may contain known vulnerabilities and require a full review before reuse.

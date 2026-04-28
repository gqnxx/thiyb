Contributing

Thanks for helping improve Thiyb.

Portal Fixes

When reporting or contributing portal support:

- Share the university name and portal family if known, such as Banner 9, Banner Classic, ODUS Plus, or Edugate.
- Share only generic selector patterns or public documentation links.
- Prefer a minimal HTML reproduction over a screenshot from a real student account.
- Remove names, student IDs, grades, schedules, email addresses, and other private information.
- Do not share credentials or session cookies.

Development

Run the checks before opening a pull request:

```bash
node --test tests/logic.test.js
node --check popup.js
node --check content.js
node --check background.js
```

UX Guidelines

- Keep Arabic first.
- Keep the UI calm and student-friendly.
- Do not add features that ask for passwords or sensitive student data.
- Avoid claims that the extension guarantees registration.

Pull Request Checklist

- Tests pass.
- No credentials or private data in fixtures/screenshots.
- New portal support uses safe selectors and avoids broad random button clicks.
- Store/privacy copy stays accurate.

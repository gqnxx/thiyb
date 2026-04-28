Thiyb (ذيب) | LectureLock

Arabic-first Chrome extension that helps students prepare course registration timing and fields.

Thiyb lets a student enter CRNs or course codes, choose a registration time, pick a Saudi university or portal pattern, check whether the portal page has registration fields, and fill the entered codes at the chosen time.

Status

Beta. The extension supports common portal patterns such as Banner Classic, Banner 9 / SSB, ODUS Plus, and Edugate-style pages, but it is not guaranteed to work with every university portal.

What It Does

- Accepts CRNs, Arabic/Persian digits, and English course codes.
- Supports Saudi university search in Arabic and English.
- Lets students add priority and backup course codes.
- Checks whether a registration page has likely input fields and submit buttons.
- Can run a dry test that fills fields without pressing submit.
- Stores the student's plan locally in Chrome extension storage.

What It Does Not Do

- It does not guarantee seats or successful registration.
- It does not bypass university rules, login, CAPTCHA, or portal restrictions.
- It does not ask for or store passwords.
- It does not send data to a remote server.
- It is not affiliated with any university or portal vendor.

Install For Local Testing

1. Open `chrome://extensions`.
2. Enable Developer mode.
3. Click Load unpacked.
4. Select this `LectureLock` folder.
5. Open a registration portal tab, then open the extension popup.

Test

```bash
node --test tests/logic.test.js
node --check popup.js
node --check content.js
node --check background.js
```

Package

From the parent folder:

```bash
zip -r LectureLock-webstore-v1.0.0.zip LectureLock/manifest.json LectureLock/background.js LectureLock/content.js LectureLock/popup.html LectureLock/popup.css LectureLock/popup.js LectureLock/icon.png LectureLock/assets
```

Privacy

See [PRIVACY.md](PRIVACY.md).

Contributing

Portal support is safest when contributors provide generic, non-private technical details. Do not share passwords, student IDs, grades, transcripts, or screenshots that expose private student information.

See [CONTRIBUTING.md](CONTRIBUTING.md).

License

MIT. See [LICENSE](LICENSE).

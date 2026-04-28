Chrome Web Store Listing Draft

Name

Thiyb (ذيب) | LectureLock

Short Description

Arabic-first course registration helper for Saudi university portals.

Full Description

Thiyb (ذيب) helps students prepare for course registration by organizing CRN/course codes, choosing a registration time, checking whether the portal page looks ready, and filling the registration fields at the selected time.

Built for Arabic-first student use, with support for Arabic and English course identifiers, Arabic/Persian digits, Saudi university search, backup courses, and common registration portal patterns including Banner Classic, Banner 9, ODUS Plus, and Edugate-style pages.

Important: Thiyb assists with timing and field preparation only. It does not guarantee course availability, seat availability, portal uptime, prerequisite approval, or successful registration. Students remain responsible for following their university's academic policies.

Thiyb is not affiliated with, endorsed by, or produced by any university, Banner/Ellucian, Blackboard, ODUS Plus, or Edugate provider.

Single Purpose

Help students prepare and execute their own course registration action on university registration portals by storing their course plan locally, checking the page for registration fields, filling their entered CRN/course codes, and clicking the registration submit button at the chosen time.

Category

Productivity or Education.

Privacy Practices

Data used:

- Website content: visible registration page fields and page text are read locally to detect CRN fields, submit buttons, and post-submit result messages.
- User activity: the extension stores the user's registration plan and timing status locally through Chrome storage.

Data not collected:

- No passwords.
- No payment information.
- No grades or transcripts.
- No national IDs.
- No analytics.
- No remote server transfer.
- No sale or sharing of user data.

Privacy policy URL:

- Publish `PRIVACY.md` as a public web page and use that URL in the Chrome Web Store Developer Dashboard.

Permission Justification

`storage`: saves the student's local registration plan and last status.

`tabs`: finds or opens the selected university portal tab when the student enters a portal URL.

`scripting`: injects the helper script only when the student starts/checks registration from the popup.

`notifications`: shows a local Chrome notification after the tool submits the registration plan.

`activeTab`: allows the extension to work on the currently open registration tab after the student starts it.

`<all_urls>` host permission: needed because Saudi universities use many different portal domains and subdomains. The extension does not run a content script on every page by default; it injects the helper only after a user action from the popup.

Test Instructions For Review

1. Load the extension.
2. Open the popup.
3. Enter sample CRNs such as `10145, 20320` or Arabic digits such as `١٠١٤٥`.
4. Choose a future registration time.
5. Open the fallback portal section.
6. Use `اختبر بدون تسجيل` on a test page with CRN-like fields, or inspect the popup flow without submitting real registration.
7. Confirm the extension does not request or store portal passwords.

If Google review needs a test portal, provide a safe demo page or a non-production test account. Do not provide a real student account unless the university permits it.

Required Assets

- Store icon: `assets/icon128.png`
- Screenshot: `store-assets/screenshot-1280x800.png`
- Small promo tile: `store-assets/promo-440x280.png`

Launch Claim

Use this public claim:

"Beta support for common Saudi university registration portals."

Avoid this claim until live testing is complete:

"Works with all Saudi universities."

Beta Test Plan

Goal

Validate Thiyb on real Saudi university registration portals before making broad public claims.

Minimum Beta Coverage

Test at least:

- 2 Banner 9 portals.
- 2 Banner Classic or ODUS Plus portals.
- 2 Edugate-style portals.
- 1 portal opened through a learning-management or SSO flow.

Tester Profile

Use 5-10 students from different universities. Each tester should use their own account and should not share passwords with the developer.

Safe Test Flow

1. Tester opens their real registration portal manually and logs in.
2. Tester opens Thiyb.
3. Tester enters one or more CRNs/course codes.
4. Tester chooses a time 2-3 minutes in the future.
5. Tester opens `لو ما اشتغل التسجيل`.
6. Tester clicks `افحص البوابة`.
7. Tester clicks `اختبر بدون تسجيل` only when they are comfortable filling fields without submitting.
8. Tester clears the fields if they do not want to submit.
9. Tester runs a real registration only during their allowed registration window.

What To Record

- University name.
- Portal type selected in Thiyb.
- Whether `افحص البوابة` found fields.
- Whether `اختبر بدون تسجيل` filled the right fields.
- Whether the submit button was detected correctly.
- Any visible error message after submission.
- Whether backup courses were attempted correctly.
- Browser and OS.

Do not collect passwords, national IDs, screenshots containing private data, grades, transcripts, or full student profiles.

Release Gate

Public release is acceptable after:

- No known issue causes wrong buttons to be clicked.
- No known issue stores or exposes credentials.
- At least one successful test per supported portal family.
- Store listing avoids unsupported claims.
- Privacy policy URL is live.

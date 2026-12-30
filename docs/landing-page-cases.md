# MakeAPost Guest Landing Page Test Plan

**Status: Final, updated per your answer to Q1.** This is a test plan only; it does not contain Playwright test code.

## Scope and safety

- **Page:** `https://makeapost.site/`
- **Account state:** logged out, using a fresh browser session.
- **Viewports explored:** desktop 1440 × 900 and mobile 390 × 844.
- **Purpose:** cover the public landing page, its safe demo controls, its navigation, and the logged-out editor gate.
- Do not sign in, create an account, activate Google sign-in, start checkout, submit or publish a post, or delete data.
- Do not upload a file or send content to an AI provider. External AI links contain a prefilled query, so inspect their destinations without opening them.
- Do not click featured badges, test tool colors, or run color/contrast checks.
- Test cases are independent. Unless a case says otherwise, start at the landing page in a fresh logged-out session.

The plan uses observed behavior as evidence, not automatically as the correct result. Any observed concern is listed under **Suspected bugs**. A behavior that needs a product decision is marked **NEEDS REVIEW**.

## Page inventory

### Sections, links and navigation

1. **Header:** MakeAPost logo; The Problem, Studio & AI, Pricing, Privacy and FAQ section links; “Launch Studio Free”; “Sign In with Google”; mobile menu button.
2. **Launch offer:** “Claim 50% Off” link and “GET50” copy button.
3. **Hero and demo video:** headline, “Open Studio Free — No Card Needed” link and “See Before & After” link.
4. **Before-and-after example:** comparison preview and “Switch to the 1-Tab Flow” link.
5. **Problem and one-tab workflow:** explanatory content and “Open Full Studio” link.
6. **Interactive Studio preview:** Editor and AI Mode tabs; Undo, Redo and Reset; ratio and frame choices; three sliders; annotation tools; six tool-color buttons; background choices; mobile “70% Canvas” and “30% Studio Controls” buttons; AI platform and tone choices; file input; “Generate Demo Post” button.
7. **Studio feature cards:** browser-native editor and multimodal AI copywriter descriptions.
8. **Pricing:** Free, Pro and Advanced cards; comparison table; “COPY CODE: GET50”; “Start Free with Google”; Pro and Advanced upgrade buttons.
9. **Privacy information:** “What We Never Store”, “What Minimal Data We Store” and “Read Full Privacy Policy”.
10. **FAQ:** seven question buttons:
    - “Do you store my private screenshots, client messages, or generated posts?”
    - “How does the Free Plan work, and what are the daily limits on Pro and Advanced?”
    - “Can I test the Studio and AI Post Mode without spending my daily credits?”
    - “How does 1-click posting work without connecting my X, LinkedIn, or Reddit account?”
    - “Can I hide the MakeAPost watermark or use my own brand handle?”
    - “How can I hide API keys, emails, or sensitive metrics in my screenshots?”
    - “How do billing, upgrades, and refunds/cancellations work?”
11. **Final call to action:** “Open Studio Free — No Card Needed”.
12. **Footer:** logo; Product, Alternatives, Company and Legal link groups; featured badges; “Ask AI About MakeAPost” links; agent and crawler resource links.

### Footer link inventory

- **Product:** Studio Editor; Pricing Plans; Creator Blog (100); Account & Settings; Home.
- **Alternatives:** vs Shots.so; vs Carbon; vs Ray.so; vs Canva; vs Typefully & Buffer.
- **Company:** About MakeAPost; Founder; Contact & Support.
- **Legal:** Privacy Policy; Terms of Service; No-Refund & Billing; Data Deletion.
- **Featured badges:** Product Hunt; Fazier; CodeHype; ScrollLaunch; LaunchBuff; LaunchNest; Launchpadly; Twelve Tools; Findly.tools; Startup Fame; ufind.best; Verified DR; FrogDR; ProgrammerNeeds; Newly Startup; StartupBase; Launch Llama Tools; Launch MCP; LaunchAF; neeed.directory; Smol Launch; Nick Launches; LaunchKiwi; ProductWatch; SaaSHub; Launchdog; Whats New Today; BuiltByIndies.
- **AI providers:** ChatGPT; Claude; Perplexity; Gemini; Copilot; Grok; DeepSeek.
- **Public resources:** `/llms.txt`; `/llms-full.txt`; `/ai.txt`; `/ai-snapshot.json`; `/openapi.json`; `/sitemap.xml`; `/robots.txt`.

### Interactive controls and user-approved boundaries

- **Studio demo:** Undo; Redo; Reset; Editor and AI Mode; ratios auto, 16:9, 1:1, 4:5, 9:16; frames None, macOS, Neobrutal; Canvas Padding, Corner Radius and Drop Shadow sliders; Pointer, Box, Arrow, Text and Blur; Sunset, Cyber, Aurora, Obsidian and Pure White.
- **AI Mode:** platform and tone choices are safe to select; do not activate “Generate Demo Post”.
- **Mobile demo:** “70% Canvas” and “30% Studio Controls”.
- **Not activated:** Google sign-in controls, plan/checkout buttons, file input, post generation or publishing, deletion controls, and external AI provider links.
- **Not interacted with:** the six tool-color buttons and featured badges. Their presence is recorded, but they are outside this plan's testing scope.

## Main risks

1. A guest should not get into an authenticated editor or settings area without signing in.
2. The main landing-page links and studio demo should remain usable at desktop and mobile widths.
3. The demo should respond to safe controls and reset to a predictable initial state.
4. The page should remain navigable with a keyboard and expose useful names and states to assistive technology.
5. Public footer destinations should not be broken or misleading.

## Test cases

### Page load and layout

#### LP-TC-01 — Open the landing page as a guest

- **Priority:** P0
- **Preconditions:** Fresh browser session; not signed in.
- **Safe test data:** `https://makeapost.site/`
- **Steps:**
  1. Open the landing page.
  2. Check the page title and first screen.
  3. Scroll to the bottom of the page.
- **Expected result:** The MakeAPost landing page loads from header through footer. No signed-in account state is shown.

#### LP-TC-02 — Check the desktop layout

- **Priority:** P1
- **Preconditions:** Guest session; viewport 1440 × 900.
- **Safe test data:** None.
- **Steps:**
  1. Open the landing page at the desktop viewport.
  2. Check the header, offer and hero.
  3. Scroll through the demo, pricing, privacy, FAQ and footer.
- **Expected result:** Text and controls remain readable and within the page; sections do not overlap or disappear. The desktop navigation is available.

#### LP-TC-03 — Check the mobile layout

- **Priority:** P1
- **Preconditions:** Guest session; viewport 390 × 844.
- **Safe test data:** None.
- **Steps:**
  1. Open the landing page at the mobile viewport.
  2. Scroll from the header to the footer.
  3. Check the mobile demo layout controls and pricing table.
  4. Try horizontal scrolling over the pricing table, then check the page itself.
- **Expected result:** Page content fits the mobile viewport without page-wide sideways scrolling. The pricing table can be scrolled horizontally within its own area, and the mobile demo controls remain reachable.

### Navigation and logged-out access

#### LP-TC-04 — Use the header links and logo

- **Priority:** P1
- **Preconditions:** Guest session; desktop viewport.
- **Safe test data:** The Problem, Studio & AI, Pricing, Privacy, FAQ and MakeAPost logo.
- **Steps:**
  1. Click each section link, one at a time.
  2. Check that the matching section appears.
  3. Scroll down and click the MakeAPost logo.
- **Expected result:** Each section link reaches its named section. The logo returns to the landing-page top.

#### LP-TC-05 — Open, use and close the mobile menu

- **Priority:** P1
- **Preconditions:** Guest session; viewport 390 × 844.
- **Safe test data:** Menu button and The Problem, Studio & AI, Pricing, Privacy and FAQ links.
- **Steps:**
  1. Open the menu.
  2. Check that all five section links appear and the button reports that the menu is expanded.
  3. Select a section link.
  4. Return to the top and open the menu again.
  5. Close the menu with its button.
- **Expected result:** The menu opens and closes, its expanded state is conveyed, and selecting a link reaches the matching section.

#### LP-TC-06 — Use the mobile menu with a keyboard

- **Priority:** P1
- **Preconditions:** Guest session; viewport 390 × 844; use no mouse.
- **Safe test data:** Tab, Shift+Tab, Enter and Space.
- **Steps:**
  1. Use Tab to focus the menu button.
  2. Press Enter to open the menu.
  3. Use Tab to focus a section link.
  4. Press Enter to follow the link.
  5. Return to the top and repeat the open action with Space.
- **Expected result:** The menu button and links can be operated from the keyboard, focus is visible, and the selected link reaches its section.

#### LP-TC-07 — Copy the GET50 code

- **Priority:** P1
- **Preconditions:** Guest session; clipboard permission can be allowed for the positive check.
- **Safe test data:** Expected copied text: `GET50`.
- **Steps:**
  1. Click the offer banner’s “GET50” button.
  2. Paste into a temporary local text field.
  3. Check that the pasted value is exactly `GET50`.
  4. Deny clipboard permission and click “COPY CODE: GET50” in Pricing.
  5. Check whether the page shows a success or failure message.
- **Expected result:** With permission, the pasted value is exactly `GET50` and the button shows its normal copied feedback. With permission denied, the clipboard remains unchanged, but the button shows the same visible feedback as the allowed case, as requested. The visible feedback is not proof that the clipboard changed.

#### LP-TC-08 — Follow “Claim 50% Off”

- **Priority:** P1
- **Preconditions:** Guest session; offer banner visible.
- **Safe test data:** “Claim 50% Off”.
- **Steps:**
  1. Click “Claim 50% Off”.
  2. Check the address and the section displayed.
- **Expected result:** The page reaches Pricing and shows the discount information.

#### LP-TC-09 — Follow the studio links to the guest editor gate

- **Priority:** P0
- **Preconditions:** Guest session; do not activate Google sign-in.
- **Safe test data:** “Launch Studio Free”, “Open Studio Free — No Card Needed”, “Switch to the 1-Tab Flow” and “Open Full Studio”.
- **Steps:**
  1. Click each link separately.
  2. Check that the destination is `/editor`.
  3. Check the sign-in-required message and Free Plan details.
  4. Check that “Continue with Google” and “Back to Home” are present.
  5. Click “Back to Home” before checking the next link.
- **Expected result:** Each link reaches `/editor`. The guest page shows “GOOGLE SIGN-IN REQUIRED”, Free Plan details of 5 image edits per day and 1 AI post per platform per day, and a “Back to Home” control. Do not click “Continue with Google”. “Back to Home” returns to `/`.

#### LP-TC-10 — Follow “See Before & After”

- **Priority:** P1
- **Preconditions:** Guest session; hero visible.
- **Safe test data:** “See Before & After”.
- **Steps:**
  1. Click the link.
  2. Check the section shown.
- **Expected result:** The page moves to the before-and-after example.

### Video and Studio demo

#### LP-TC-11 — Check the demo video area

- **Priority:** P1
- **Preconditions:** Guest session; check at desktop and mobile widths.
- **Safe test data:** The landing-page demo video.
- **Steps:**
  1. Find the video area at each viewport.
  2. Check that the video area is present.
  3. If using a local browser route, block only the video file and reload.
  4. Check the nearby headline and navigation.
- **Expected result:** The video area does not cover or remove surrounding page content. With the video blocked, the headline and navigation remain visible. Exact fallback artwork or message is not specified.

#### LP-TC-12 — Check the initial Undo and Redo state

- **Priority:** P1
- **Preconditions:** Guest session; Studio demo in its initial state.
- **Safe test data:** Undo and Redo buttons.
- **Steps:**
  1. Without changing a setting, check Undo and Redo.
  2. Check whether either button is enabled.
- **Expected result:** Undo and Redo are disabled before any demo change.

#### LP-TC-13 — Reset all Studio demo changes

- **Priority:** P1
- **Preconditions:** Guest session; Studio demo in Editor mode.
- **Safe test data:** Change a ratio, frame, background, slider and one local demo annotation; do not upload a file.
- **Steps:**
  1. Change the ratio, frame, background and slider values.
  2. Add a Box annotation to the sample preview.
  3. Click Reset.
  4. Check the ratio, frame, background, slider values and preview.
  5. Check Undo and Redo.
- **Expected result:** Reset restores all demo settings and the preview to their initial state, removes the demo annotation, and disables Undo and Redo.

#### LP-TC-14 — Switch the mobile Studio layout

- **Priority:** P1
- **Preconditions:** Guest session; viewport 390 × 844; Studio demo visible.
- **Safe test data:** “70% Canvas” and “30% Studio Controls”.
- **Steps:**
  1. Select “70% Canvas”.
  2. Check that the canvas is visible and the controls can still be reached.
  3. Select “30% Studio Controls”.
  4. Check that the controls are visible and the canvas can still be reached.
- **Expected result:** Each choice switches the mobile demo between its canvas and controls views without making the other view unreachable.

#### LP-TC-15 — Switch Editor and AI Mode without generating a post

- **Priority:** P1
- **Preconditions:** Guest session; Studio demo visible.
- **Safe test data:** Editor tab; AI Mode tab; visible platform and tone choices.
- **Steps:**
  1. Select “2. AI Mode”.
  2. Select one platform and one tone.
  3. Check which choices are selected.
  4. Select “1. Editor”.
  5. Check that the Editor controls return.
- **Expected result:** The demo changes mode and reflects the chosen platform and tone. The Editor controls return when selected. Do not activate “Generate Demo Post”.

#### LP-TC-16 — Change every aspect ratio

- **Priority:** P1
- **Preconditions:** Guest session; Studio demo in Editor mode.
- **Safe test data:** auto, 16:9, 1:1, 4:5 and 9:16.
- **Steps:**
  1. Select each ratio in turn.
  2. Check the selected ratio and preview dimensions after each selection.
  3. Select the same ratio twice.
- **Expected result:** The selected ratio is shown and the preview shape changes to match. Selecting a ratio twice does not break or duplicate the change.

#### LP-TC-17 — Change each frame style

- **Priority:** P1
- **Preconditions:** Guest session; Studio demo in Editor mode.
- **Safe test data:** None, macOS and Neobrutal.
- **Steps:**
  1. Select macOS.
  2. Select Neobrutal.
  3. Select None.
- **Expected result:** The preview reflects the selected frame. Selecting None removes the frame, and styles do not accumulate.

#### LP-TC-18 — Move each Studio slider to its limits

- **Priority:** P1
- **Preconditions:** Guest session; Studio demo in Editor mode.
- **Safe test data:** Canvas Padding (0–120, starts at 40); Corner Radius (0–32, starts at 14); Drop Shadow (0–60, starts at 24).
- **Steps:**
  1. Move each slider to its minimum, middle and maximum.
  2. Check the displayed value and preview after each move.
  3. Focus each slider and change it with the keyboard.
- **Expected result:** Each slider stays within its observed range, displays the selected value and updates the preview. Each slider can be adjusted by keyboard and has an accessible name.

#### LP-TC-19 — Select the annotation tools

- **Priority:** P1
- **Preconditions:** Guest session; Studio demo in Editor mode.
- **Safe test data:** Pointer, Box, Arrow, Text and Blur; sample preview only.
- **Steps:**
  1. Select each annotation tool in turn.
  2. Check which tool is selected and read its helper text.
  3. Select Box and add one annotation to the sample preview.
  4. Use Undo, then Redo.
- **Expected result:** The selected tool is clear. The sample annotation appears, Undo removes it, and Redo restores it. Do not upload or enter personal content. Tool-color choices are not part of this test.

#### LP-TC-20 — Select every Studio background

- **Priority:** P1
- **Preconditions:** Guest session; Studio demo in Editor mode.
- **Safe test data:** Sunset, Cyber, Aurora, Obsidian and Pure White.
- **Steps:**
  1. Select each background in turn.
  2. Check the selected name and preview.
  3. Select one background a second time.
- **Expected result:** The selected name and preview match. Repeating a choice does not create an extra effect or error.

### Pricing, privacy and FAQ

#### LP-TC-21 — Read the plans and comparison table

- **Priority:** P1
- **Preconditions:** Guest session; check at desktop and mobile widths.
- **Safe test data:** Free, Pro and Advanced plan cards and comparison table.
- **Steps:**
  1. Read each plan name, price and visible summary.
  2. Check the comparison table headings and plan columns.
  3. At mobile width, scroll the table horizontally.
- **Expected result:** All three plans and their visible comparison details can be read. On mobile, only the table area scrolls horizontally; the page itself stays within the viewport.

#### LP-TC-22 — Inspect plan buttons without starting sign-in or checkout

- **Priority:** P1
- **Preconditions:** Guest session; Pricing visible.
- **Safe test data:** “Start Free with Google” and both upgrade buttons.
- **Steps:**
  1. Check each button label and which plan it belongs to.
  2. Do not click any of the buttons.
- **Expected result:** Each button is visible and clearly associated with its plan. Sign-in and checkout are intentionally not started.

#### LP-TC-23 — Compare the offer details

- **Priority:** P1
- **Preconditions:** Guest session; offer banner and Pricing available.
- **Safe test data:** GET50 and the visible 50%-off statements.
- **Steps:**
  1. Read the offer banner.
  2. Read the offer information in Pricing.
  3. Compare the code and the plans named in both places.
- **Expected result:** The code is GET50 wherever shown and the discount descriptions do not contradict one another. Do not infer an expiry date; none was displayed during exploration.

#### LP-TC-24 — Open the full Privacy Policy

- **Priority:** P1
- **Preconditions:** Guest session; landing page open.
- **Safe test data:** “Read Full Privacy Policy”.
- **Steps:**
  1. Click the link.
  2. Check the URL and page heading.
  3. Use browser Back.
- **Expected result:** The link opens `/privacy`, the page is identified as the Privacy Policy, and browser Back returns to the landing page.

#### LP-TC-25 — Read the landing-page privacy statements

- **Priority:** P1
- **Preconditions:** Guest session; Privacy section visible.
- **Safe test data:** “What We Never Store” and “What Minimal Data We Store”.
- **Steps:**
  1. Read both groups and their visible bullet points.
  2. Check that both groups can be read at mobile width.
- **Expected result:** Both groups and their statements are visible and readable. This checks displayed wording only; it does not verify backend data handling.

#### LP-TC-26 — Open and close the FAQ answers

- **Priority:** P1
- **Preconditions:** Guest session; FAQ visible.
- **Safe test data:** All seven FAQ question buttons.
- **Steps:**
  1. Check which answer is open on first load.
  2. Open each question and read the answer.
  3. Click an open question again.
  4. Open a different question.
- **Expected result:** The first answer is initially open. Clicking a question opens or closes its answer, and opening another question closes the previous one.

#### LP-TC-27 — Use FAQ questions with the keyboard

- **Priority:** P1
- **Preconditions:** Guest session; use no mouse.
- **Safe test data:** Tab, Enter and Space.
- **Steps:**
  1. Use Tab to focus a FAQ question.
  2. Press Enter and check the answer.
  3. Press Space on the focused question and check the answer again.
- **Expected result:** Each FAQ button can be reached and toggled with Enter and Space. Focus and expanded state are visible or announced.

### Footer and remaining navigation

#### LP-TC-28 — Follow the final studio link

- **Priority:** P1
- **Preconditions:** Guest session; do not sign in.
- **Safe test data:** Final “Open Studio Free — No Card Needed” link.
- **Steps:**
  1. Scroll to the final call to action.
  2. Click its studio link.
  3. Check the guest editor gate described in LP-TC-09.
- **Expected result:** The link reaches `/editor` and shows the same sign-in-required message, Free Plan details and “Back to Home” control. Do not continue with Google sign-in.

#### LP-TC-29 — Check footer links and the logged-out Settings page

- **Priority:** P1
- **Preconditions:** Guest session; footer visible.
- **Safe test data:** Internal Product, Alternatives, Company and Legal links.
- **Steps:**
  1. Follow each internal footer link, one at a time, except “Data Deletion”.
  2. Check that each reaches its matching MakeAPost page.
  3. Follow “Account & Settings” and check the guest gate.
  4. Return to the landing page before the next link.
  5. For “Data Deletion”, inspect its link destination only; do not start a deletion request.
- **Expected result:** Internal links reach the page named by the link. `/settings` is guest-gated and shows the Google sign-in-required message, Free Plan details and “Back to Home”. No deletion request is started.

#### LP-TC-30 — Check the featured section heading and description

- **Priority:** P1
- **Preconditions:** Guest session; check at desktop and mobile widths.
- **Safe test data:** “FEATURED & RECOGNIZED ON” and its description.
- **Steps:**
  1. Scroll to the featured section.
  2. Read its heading and description at both widths.
- **Expected result:** The heading and “Independently verified and listed across premier developer platforms and product launch directories.” description are visible and readable. Do not click badges.

#### LP-TC-31 — Check AI provider link destinations without opening them

- **Priority:** P2
- **Preconditions:** Guest session; footer visible.
- **Safe test data:** ChatGPT, Claude, Perplexity, Gemini, Copilot, Grok and DeepSeek links.
- **Steps:**
  1. Inspect each link's destination host and target.
  2. Do not open a link.
- **Expected result:** Each link points to its named provider and is configured to open a separate tab. Do not send the prefilled query or sign in to a provider.

#### LP-TC-32 — Open the public agent and crawler resources

- **Priority:** P2
- **Preconditions:** Guest session; footer resource links available.
- **Safe test data:** `/llms.txt`, `/llms-full.txt`, `/ai.txt`, `/ai-snapshot.json`, `/openapi.json`, `/sitemap.xml` and `/robots.txt`.
- **Steps:**
  1. Open each public resource link using a GET request or browser navigation.
  2. Check the response status, content type and that the response is not empty.
- **Expected result:** Each resource returns a successful response with non-empty text or structured data. Do not infer a deeper schema requirement from this check.

### Accessibility, history and runtime checks

#### LP-TC-33 — Navigate the page using only a keyboard

- **Priority:** P1
- **Preconditions:** Guest session; desktop keyboard; do not use a mouse.
- **Safe test data:** Tab, Shift+Tab, Enter and Space.
- **Steps:**
  1. Start at the top of the page.
  2. Use Tab and Shift+Tab to reach links, buttons, FAQ questions and demo controls.
  3. Use Enter or Space on safe controls.
  4. Do not activate sign-in, pricing, external provider, generation, upload or deletion controls.
- **Expected result:** Focus is visible, follows a usable order and can leave every section. Safe controls can be reached without a keyboard trap.

#### LP-TC-34 — Check page landmarks and control names

- **Priority:** P1
- **Preconditions:** Guest session; browser accessibility inspector or screen reader available.
- **Safe test data:** Page heading structure, landmarks, menu, tabs, sliders and FAQ buttons.
- **Steps:**
  1. Check the page heading structure and header, main-content and footer landmarks.
  2. Check the accessible name and state for the menu, tabs, sliders and FAQ buttons.
- **Expected result:** The page has a clear main heading and usable header, main and footer landmarks. Each control has an understandable accessible name, and its state is exposed when applicable. Record missing names or landmarks as failures.

#### LP-TC-35 — Refresh and use browser Back and Forward

- **Priority:** P2
- **Preconditions:** Guest session; landing page open.
- **Safe test data:** The Problem and Pricing section links.
- **Steps:**
  1. Open The Problem section, then Pricing.
  2. Refresh the page.
  3. Use browser Back twice, then Forward twice.
- **Expected result:** Refresh keeps the selected section reachable. Back returns through Pricing, The Problem and the page root; Forward moves through the same history again.

#### LP-TC-36 — Check that missing video does not break the page

- **Priority:** P2
- **Preconditions:** Guest session; browser can block the video request locally.
- **Safe test data:** Block only the demo video file.
- **Steps:**
  1. Block the video file and reload the landing page.
  2. Check the headline, header navigation and nearby content.
- **Expected result:** The page remains usable when the video is unavailable. Exact fallback artwork or wording is not specified.

#### LP-TC-37 — Check for page-breaking browser errors

- **Priority:** P2
- **Preconditions:** Guest session; fresh browser session.
- **Safe test data:** Browser console while using safe page controls.
- **Steps:**
  1. Open the landing page.
  2. Scroll through it and use safe in-page controls.
  3. Check the console for errors that stop visible controls from working.
- **Expected result:** No console error prevents page navigation or safe controls from working. Record warnings separately; a warning by itself is not a failure.

## Coverage table

| Page item | Test case IDs or scope note |
|---|---|
| Landing page, guest state, page title and full-page content | LP-TC-01 |
| Desktop layout | LP-TC-02 |
| Mobile layout and document width | LP-TC-03 |
| Header logo and The Problem, Studio & AI, Pricing, Privacy and FAQ links | LP-TC-04 |
| Mobile menu button and its five section links | LP-TC-05, LP-TC-06 |
| Header “Launch Studio Free” link | LP-TC-09 |
| Header “Sign In with Google” | Inventory only; intentionally not activated |
| “Claim 50% Off” | LP-TC-08 |
| Offer “GET50” copy button and Pricing “COPY CODE: GET50” | LP-TC-07 |
| Hero “Open Studio Free — No Card Needed” | LP-TC-09 |
| “See Before & After” and comparison example | LP-TC-10 |
| “Switch to the 1-Tab Flow” and “Open Full Studio” | LP-TC-09 |
| Landing-page demo video | LP-TC-11, LP-TC-36 |
| Problem and one-tab workflow content | LP-TC-02, LP-TC-03 |
| Undo and Redo initial state and behavior | LP-TC-12, LP-TC-13, LP-TC-19 |
| Reset and all demo settings | LP-TC-13 |
| Mobile “70% Canvas” and “30% Studio Controls” | LP-TC-14 |
| Editor and AI Mode tabs; platform and tone choices | LP-TC-15 |
| AI Mode “Generate Demo Post” | Inventory only; intentionally not activated |
| Aspect ratio: auto, 16:9, 1:1, 4:5, 9:16 | LP-TC-16 |
| Frame style: None, macOS, Neobrutal | LP-TC-17 |
| Canvas Padding, Corner Radius and Drop Shadow sliders | LP-TC-13, LP-TC-18, LP-TC-34 |
| Pointer, Box, Arrow, Text and Blur annotation tools | LP-TC-13, LP-TC-19 |
| Six tool-color buttons | Inventory only; intentionally not tested |
| Sunset, Cyber, Aurora, Obsidian and Pure White backgrounds | LP-TC-13, LP-TC-20 |
| Studio feature cards | LP-TC-02, LP-TC-03 |
| Studio demo file input | Inventory only; upload not tried because it may send a file to the live site |
| Free, Pro and Advanced plan cards and comparison table | LP-TC-03, LP-TC-21 |
| “Start Free with Google” and Pro/Advanced upgrade buttons | LP-TC-22; intentionally not activated |
| Discount terms and plan references | LP-TC-23 |
| Landing-page privacy statements | LP-TC-25 |
| “Read Full Privacy Policy” and `/privacy` page | LP-TC-24 |
| Seven FAQ buttons, answers and open/closed behavior | LP-TC-26, LP-TC-27 |
| Final “Open Studio Free — No Card Needed” | LP-TC-28 |
| Footer logo and Home link | LP-TC-29 |
| Product links | LP-TC-29 |
| Alternatives links | LP-TC-29 |
| Company links | LP-TC-29 |
| Legal links; Data Deletion destination only | LP-TC-29; no deletion request |
| Account & Settings and guest-only `/settings` gate | LP-TC-29 |
| Guest-only `/editor` gate, Free Plan details and Back to Home | LP-TC-09, LP-TC-28 |
| Featured section title and description | LP-TC-30 |
| Featured badge links | Inventory only; intentionally not clicked |
| ChatGPT, Claude, Perplexity, Gemini, Copilot, Grok and DeepSeek links | LP-TC-31; destinations inspected, not opened |
| `/llms.txt`, `/llms-full.txt`, `/ai.txt`, `/ai-snapshot.json`, `/openapi.json`, `/sitemap.xml`, `/robots.txt` | LP-TC-32 |
| Keyboard navigation and visible focus | LP-TC-06, LP-TC-27, LP-TC-33 |
| Heading structure, landmarks, accessible names and control states | LP-TC-05, LP-TC-15, LP-TC-18, LP-TC-26, LP-TC-34 |
| Refresh, Back and Forward | LP-TC-35 |
| Console errors while using safe controls | LP-TC-37 |

## Suspected bugs observed during exploration

These are observations to verify, not acceptable expected results:

1. **FAQ Space key:** Enter opened a question, but Space did not toggle the focused question closed.
2. **Missing main landmark:** The landing page exposed header/banner and footer landmarks, but no main landmark was found.
3. **Slider names:** The three range inputs did not expose an `aria-label`, `aria-labelledby` or associated `<label>`.
4. **Clipboard denied:** With clipboard permission removed, the copy action did not show “COPIED!”, no user-facing failure feedback was seen, and the browser console logged `Write permission denied`. The expected behavior is now set: show the same visible feedback as the allowed copy action even though clipboard content remains unchanged. LP-TC-07 checks this observed mismatch.

## Not checked or intentionally excluded

- Google sign-in, account creation and authenticated behavior.
- Checkout, payment, subscriptions, posting, publishing and deletion actions.
- File upload; no file was sent to the live site.
- AI post generation; no prompt was generated or sent.
- External AI provider pages; their links include prefilled queries, so only their destinations were inspected.
- Featured badges and their destinations; the featured section title and description were checked instead.
- Tool-color interactions, color/contrast checks and decorative styling comparisons.
- Backend data handling or the truth of displayed privacy claims.
- Exact video fallback content, offline behavior, slow-network behavior, tablet widths, zoom, and touch-target measurements.

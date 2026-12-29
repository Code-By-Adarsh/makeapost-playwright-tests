# MakeAPost Landing Page Test Plan

## Purpose and scope

This plan is for reviewing the public landing page at `https://makeapost.site/` while **logged out**. Check the page at desktop and mobile widths. The cases below describe what a person should do and what they should look for; they are not test code.

**Authentication is out of scope.** Do not sign in, create an account, or test Google sign-in. Google sign-in buttons are listed in the page inventory because they are visible, but this plan does not ask you to activate them. Do not start a paid checkout, submit a post, or delete anything.

The page was explored at desktop 1440 x 900 and mobile 390 x 844. The expected results describe visible page behavior only. Where the page does not make the expected behavior clear, it is marked **NEEDS REVIEW** rather than guessing.

### How to read each case

- **Preconditions:** What should be true before you start.
- **Test data:** The sample values or page content to use. “None” means there is nothing to type.
- **Steps:** Actions in plain language. Follow them in order.
- **Expected result:** What you should see if the check passes.
- **Priority:** P0 = most important; P1 = important; P2 = useful but lower urgency.

## Page inventory

### Sections

1. Header and navigation
2. Launch offer banner
3. Hero section and product demo video
4. Before-and-after example
5. Problem and one-tab workflow explanation
6. Interactive studio demo
7. Studio feature cards
8. Pricing plans and plan comparison table
9. Privacy information
10. Frequently Asked Questions (FAQ)
11. Final studio call-to-action
12. Footer: Product, Alternatives, Company and Legal link groups
13. Featured platforms and launch badges
14. “Ask AI About MakeAPost” links
15. AI agent and crawler specification links

### Links

- Header logo; The Problem; Studio & AI; Pricing; Privacy; FAQ
- Header Launch Studio Free
- Claim 50% Off
- Hero Open Studio Free; See Before & After
- Switch to the 1-Tab Flow; Open Full Studio
- Read Full Privacy Policy
- Final Open Studio Free
- Footer logo
- Product: Studio Editor; Pricing Plans; Creator Blog (100); Account & Settings; Home
- Alternatives: vs Shots.so; vs Carbon; vs Ray.so; vs Canva; vs Typefully & Buffer
- Company: About MakeAPost; Founder; Contact & Support
- Legal: Privacy Policy; Terms of Service; No-Refund & Billing; Data Deletion
- Featured links: Product Hunt; Fazier; CodeHype; ScrollLaunch; LaunchBuff; LaunchNest; Launchpadly; Twelve Tools; Findly.tools; Startup Fame; ufind.best; Verified DR; FrogDR; ProgrammerNeeds; Newly Startup; StartupBase; Launch Llama Tools; Launch MCP; LaunchAF; neeed.directory; Smol Launch; Nick Launches; LaunchKiwi; ProductWatch; SaaSHub; Launchdog; Whats New Today; BuiltByIndies
- AI links: ChatGPT; Claude; Perplexity; Gemini; Copilot; Grok; DeepSeek
- Agent/crawler links: `/llms.txt`; `/llms-full.txt`; `/ai.txt`; `/ai-snapshot.json`; `/openapi.json`; `/sitemap.xml`; `/robots.txt`

### Buttons and inputs

- Mobile navigation menu button
- Google sign-in buttons (visible, but **not tested**; authentication is out of scope)
- GET50 and COPY CODE: GET50 buttons
- Studio demo: Undo; Redo; Reset
- Mobile demo layout: 70% Canvas; 30% Studio Controls
- Studio demo tabs: 1. Editor; 2. AI Mode
- Aspect ratio: auto; 16:9; 1:1; 4:5; 9:16
- Frame style: None; macOS; Neobrutal
- Sliders: Canvas Padding; Corner Radius; Drop Shadow
- Annotation tools: Pointer; Box; Arrow; Text; Blur
- Six tool-color buttons (listed in the inventory; no color-based test cases)
- Backgrounds: Sunset; Cyber; Aurora; Obsidian; Pure White
- Pricing buttons: Start Free with Google; Pro upgrade; Advanced upgrade (do not activate: auth and checkout are out of scope)
- Seven FAQ question buttons

## Test cases

### Page loading and responsive layout

#### LP-TC-01 — Open the landing page while logged out

- **Preconditions:** Use a fresh browser session with no saved sign-in state. Stay logged out.
- **Test data:** URL `https://makeapost.site/`.
- **Steps:**
  1. Open the URL.
  2. Wait until the page finishes loading.
  3. Check the page title and the first screen.
  4. Scroll to the bottom and confirm the footer appears.
- **Expected result:** The landing page loads, shows the MakeAPost page title, and displays its main content from header to footer. No signed-in account state is shown.
- **Priority:** P0

#### LP-TC-02 — Check the desktop layout

- **Preconditions:** Logged out; browser size is 1440 x 900.
- **Test data:** None.
- **Steps:**
  1. Open the landing page.
  2. Look at the header, offer banner and hero.
  3. Scroll down through the demo, pricing, FAQ and footer.
  4. Look for text or controls that overlap, disappear, or extend past the page edge.
- **Expected result:** Desktop navigation is visible. Content is readable and sections do not overlap or get cut off.
- **Priority:** P1

#### LP-TC-03 — Check the mobile layout

- **Preconditions:** Logged out; browser size is 390 x 844.
- **Test data:** None.
- **Steps:**
  1. Open the landing page at the mobile size.
  2. Check the header and hero.
  3. Scroll from top to bottom, checking each section.
  4. Try a small horizontal swipe in the pricing and footer areas.
- **Expected result:** Content is arranged for the narrow screen, the mobile menu is available, and the page itself does not scroll sideways unexpectedly. Text and controls are not cut off.
- **Priority:** P0

### Header, menu and page navigation

#### LP-TC-06 — Use the logo and section links

- **Preconditions:** Logged out; page is open at desktop width.
- **Test data:** Header logo and links The Problem, Studio & AI, Pricing, Privacy and FAQ.
- **Steps:**
  1. Click each section link, one at a time.
  2. After each click, check that the matching section is on screen.
  3. Scroll down, then click the MakeAPost logo.
- **Expected result:** Each section link takes you to its named section. The logo returns to the landing page top. You checked right on clicking logo returns to the landing page top.
- **Priority:** P0

#### LP-TC-07 — Open, use and close the mobile menu

- **Preconditions:** Logged out; viewport is 390 x 844.
- **Test data:** The menu button and its five section links.
- **Steps:**
  1. Click the menu button.
  2. Check that The Problem, Studio & AI, Pricing, Privacy and FAQ links appear.
  3. Click one link and check the destination section.
  4. Return to the top and open the menu again.
  5. Click the menu button again to close it.
- **Expected result:** The menu opens and closes. Its links can be selected and take you to the matching sections. The menu button reports whether the menu is open to assistive technology.
- **Priority:** P0

#### LP-TC-08 — Use the mobile menu with a keyboard

- **Preconditions:** Logged out; viewport is 390 x 844; do not use a mouse.
- **Test data:** Keyboard Tab and Enter/Space keys.
- **Steps:**
  1. Press Tab until the menu button receives focus.
  2. Press Enter or Space to open the menu.
  3. Press Tab to move through the menu links.
  4. Press Enter on one section link.
- **Expected result:** The menu can be opened and its links used from the keyboard. Focus is visible and follows a sensible order. Whether Escape should close the menu is right.
- **Priority:** P1

#### LP-TC-09 — Copy the GET50 offer code

- **Preconditions:** Logged out; browser clipboard permission is allowed for the positive check.
- **Test data:** Expected code `GET50`.
- **Steps:**
  1. Click the GET50 button in the offer banner, or COPY CODE: GET50 in Pricing.
  2. Paste into a temporary text field or another safe place.
  3. Check the pasted value.
  4. Repeat with clipboard permission denied, if the test environment allows it.
- **Expected result:** The copied value is exactly `GET50`. With clipboard access denied, the page does not pretend the copy succeeded. The exact message shown after success or failure is **NEEDS REVIEW**.
- **Priority:** P1

#### LP-TC-10 — Follow Claim 50% Off

- **Preconditions:** Logged out; offer banner is visible.
- **Test data:** Link text “Claim 50% Off”.
- **Steps:**
  1. Click “Claim 50% Off”.
  2. Check the browser address and the section shown.
- **Expected result:** The page moves to the Pricing section and shows the discount information.
- **Priority:** P1

#### LP-TC-11 — Follow the landing page’s studio links

- **Preconditions:** Logged out; do not sign in or submit anything.
- **Test data:** “Launch Studio Free”, “Open Studio Free — No Card Needed”, “Switch to the 1-Tab Flow”, and “Open Full Studio”.
- **Steps:**
  1. Click each link separately.
  2. Check that the destination URL is `/editor`.
  3. Confirm the logged-out editor page shows the Google sign-in-required box and Free Plan details.
  4. Click “Back to Home” and confirm the landing page opens again before checking the next link.
- **Expected result:** Each studio link redirects to `/editor`. While still logged out, the editor page shows the Google sign-in-required box, explains the Free Plan details (5 image edits per day and 1 AI post per platform per day), and provides a “Back to Home” button. Do not click “Continue with Google”; verify the “Back to Home” button returns to the landing page.
- **Priority:** P1

#### LP-TC-12 — Follow See Before & After

- **Preconditions:** Logged out; hero is visible.
- **Test data:** Link “See Before & After”.
- **Steps:**
  1. Click the link.
  2. Check which section appears.
- **Expected result:** The page scrolls to the before-and-after example.
- **Priority:** P1

### Hero, comparison and studio preview

#### LP-TC-13 — Check the product demo video area

- **Preconditions:** Logged out; check once on desktop and once on mobile.
- **Test data:** Product demo video.
- **Steps:**
  1. Open the page and find the video area.
  2. Check whether video content appears.
  3. If a safe test setup is available, block the video file and reload.
- **Expected result:** The video area is present and does not break the surrounding layout. What controls or fallback should appear when video cannot play is right.
- **Priority:** P1

#### LP-TC-15 — Check the studio demo’s initial Undo and Redo state

- **Preconditions:** Logged out; interactive studio demo is visible in its initial state.
- **Test data:** Undo and Redo buttons.
- **Steps:**
  1. Without changing anything, check Undo and Redo.
  2. Try activating each button if it is enabled.
- **Expected result:** Undo and Redo are disabled when there is no change to undo or redo. If the demo intentionally starts with an undoable action, that behavior is no beacuse it does not starts with undoable action.
- **Priority:** P1

#### LP-TC-16 — Change and reset the studio demo

- **Preconditions:** Logged out; interactive studio demo is visible.
- **Test data:** Choose any background other than the current one; Reset button.
- **Steps:**
  1. Choose a different background.
  2. Check that the preview changes.
  3. Click Reset.
  4. Check whether the preview returns to its initial appearance.
  5. Click Reset a second time.
- **Expected result:** Reset returns the demo to a stable initial state and can be used again without an error. Whether Reset should also clear every other demo setting is yeah reset should reset all the demo setting.
- **Priority:** P1

#### LP-TC-17 — Use the mobile canvas/control layout buttons

- **Preconditions:** Logged out; viewport is 390 x 844; demo is visible.
- **Test data:** “70% Canvas” and “30% Studio Controls”.
- **Steps:**
  1. Click “70% Canvas”.
  2. Check the canvas and controls are still reachable.
  3. Click “30% Studio Controls”.
  4. Check the controls and canvas again.
- **Expected result:** Each button changes the demo layout in the way its label describes. The exact selected-state appearance and whether the change is available at every width are right.
- **Priority:** P1

#### LP-TC-18 — Switch between Editor and AI Mode tabs

- **Preconditions:** Logged out; interactive studio demo is visible.
- **Test data:** “1. Editor” and “2. AI Mode”.
- **Steps:**
  1. Click “2. AI Mode”.
  2. Check that the active tab or displayed controls change.
  3. Click “1. Editor”.
  4. Check that the editor controls return.
- **Expected result:** The demo switches between the two labeled modes. Do not start AI generation or submit content. Any behavior beyond switching the preview is choose as yourself.
- **Priority:** P1

#### LP-TC-19 — Try each aspect ratio

- **Preconditions:** Logged out; demo is in Editor mode.
- **Test data:** auto, 16:9, 1:1, 4:5 and 9:16.
- **Steps:**
  1. Click each ratio button in turn.
  2. After each click, check the selected label and preview shape.
  3. Click the same ratio twice and check that the demo stays stable.
- **Expected result:** The selected ratio is shown and the preview updates to match. Choosing the same ratio again does not cause an error.
- **Priority:** P1

#### LP-TC-20 — Try each frame style

- **Preconditions:** Logged out; demo is in Editor mode.
- **Test data:** None, macOS and Neobrutal.
- **Steps:**
  1. Click macOS and check the preview.
  2. Click Neobrutal and check the preview.
  3. Click None.
- **Expected result:** The preview reflects the selected style. Choosing None removes the frame style. No styles should build up on top of one another.
- **Priority:** P1

#### LP-TC-21 — Adjust the three studio sliders

- **Preconditions:** Logged out; demo is in Editor mode.
- **Test data:** Canvas Padding, Corner Radius and Drop Shadow sliders.
- **Steps:**
  1. Move Canvas Padding to its lowest, middle and highest positions.
  2. Repeat for Corner Radius and Drop Shadow.
  3. For each move, check the displayed value and preview.
  4. Focus each slider with Tab and try the arrow keys.
- **Expected result:** Values update when the sliders move, and the preview reflects the changes. Each slider can also be adjusted by keyboard. Exact min/max values are for canvas padding 0px to 120px,corner radius 0px to 32px and drop shadow 0px to 60px if the page does not state them.
- **Priority:** P1

#### LP-TC-22 — Select each annotation tool

- **Preconditions:** Logged out; demo is in Editor mode.
- **Test data:** Pointer, Box, Arrow, Text and Blur.
- **Steps:**
  1. Click each tool button in turn.
  2. Check which tool appears selected and read any helper text.
  3. Switch from one tool to another and check the selection changes.
- **Expected result:** The selected tool is clear, and its label is available to the user. Do not draw or submit any real content. Exact drawing behavior is outside this landing-page plan.
- **Priority:** P1

#### LP-TC-24 — Try each studio background

- **Preconditions:** Logged out; demo is in Editor mode.
- **Test data:** Sunset, Cyber, Aurora, Obsidian and Pure White.
- **Steps:**
  1. Click each background name in turn.
  2. Check that the preview changes and the selected name is shown.
  3. Select one background twice.
- **Expected result:** The preview and selected background match the choice. Repeating a selection does not create an error or duplicate effect.
- **Priority:** P1

### Pricing and privacy information

#### LP-TC-25 — Read the pricing cards and comparison table

- **Preconditions:** Logged out; check desktop and mobile.
- **Test data:** Free, Pro and Advanced plans; their prices and visible feature limits.
- **Steps:**
  1. Scroll to Pricing.
  2. Read each plan card’s name, price and summary.
  3. Read the comparison table headings and a few rows across all three plans.
  4. On mobile, check how to see every column.
- **Expected result:** All three plans and their comparison information are readable. The table should not make the whole page scroll sideways. Whether its own horizontal scrolling is intended is yes it is intended.
- **Priority:** P0

#### LP-TC-26 — Check pricing buttons without starting sign-in or checkout

- **Preconditions:** Logged out; do not click the buttons.
- **Test data:** Start Free with Google; Pro upgrade; Advanced upgrade.
- **Steps:**
  1. Find each plan button.
  2. Check its visible label, location and whether it looks enabled.
  3. Do not activate any button.
- **Expected result:** The buttons are visible and their labels clearly identify the plan or action. Sign-in and checkout behavior are intentionally not part of this plan.
- **Priority:** P1

#### LP-TC-27 — Check the discount details agree

- **Preconditions:** Logged out; offer banner and Pricing section are available.
- **Test data:** Code GET50 and the visible 50%-off statements.
- **Steps:**
  1. Read the discount in the top offer banner.
  2. Read the discount details in Pricing.
  3. Compare the code and which plans the offer names.
- **Expected result:** The code is GET50 wherever shown, and the described discount does not contradict itself. Whether the time-limited offer is still valid is currently it does not have expiry time so it should visible just.
- **Priority:** P1

#### LP-TC-28 — Follow the Privacy Policy link

- **Preconditions:** Logged out; privacy section is visible.
- **Test data:** “Read Full Privacy Policy”.
- **Steps:**
  1. Click the link.
  2. Check the destination URL and that privacy-policy content appears.
  3. Use browser Back to return to the landing page.
- **Expected result:** The link opens the Privacy Policy page at `/privacy`; the browser can return to the landing page.
- **Priority:** P1

#### LP-TC-29 — Read the privacy information on the landing page

- **Preconditions:** Logged out.
- **Test data:** “What We Never Store” and “What Minimal Data We Store” content.
- **Steps:**
  1. Scroll to Privacy.
  2. Read both groups and their bullet points.
  3. Check that the two groups are visually distinguishable on mobile.
- **Expected result:** Both groups and their statements are visible and readable. This checks the wording and display only; it does not verify backend data handling.
- **Priority:** P1

### FAQ and remaining navigation

#### LP-TC-30 — Open and close every FAQ answer

- **Preconditions:** Logged out; FAQ is visible.
- **Test data:** All seven visible FAQ questions.
- **Steps:**
  1. Check which answer is open when the page first loads.
  2. Click each question once and read its answer.
  3. Click the same question again.
  4. Open a different question and observe whether the first one stays open or closes.
- **Expected result:** Clicking a question shows or hides its answer, and the control communicates whether it is open. The page currently shows the first answer open. Whether opening another question should close the first is yes it should be closed on opening others.
- **Priority:** P0

#### LP-TC-31 — Use the FAQ with a keyboard

- **Preconditions:** Logged out; no mouse.
- **Test data:** Tab, Enter and Space keys.
- **Steps:**
  1. Press Tab until the first FAQ question receives focus.
  2. Press Enter or Space to open it.
  3. Move to another question and open it the same way.
- **Expected result:** Every FAQ question can be reached and opened from the keyboard; focus is visible and the open/closed state is announced.
- **Priority:** P1

#### LP-TC-32 — Use the final studio link

- **Preconditions:** Logged out; do not sign in or submit content.
- **Test data:** “Open Studio Free — No Card Needed” in the final call-to-action section.
- **Steps:**
  1. Scroll to the final call-to-action.
  2. Check the link text.
  3. Click it and check the destination.
- **Expected result:** The link points to `/editor`. Stop there; do not continue into sign-in or submission flows and same as test case LP-TC-11.
- **Priority:** P1

#### LP-TC-33 — Check footer links within MakeAPost

- **Preconditions:** Logged out; footer is visible.
- **Test data:** Product, Alternatives, Company and Legal links listed in the inventory.
- **Steps:**
  1. Click each internal footer link separately.
  2. Check that its destination matches the link purpose.
  3. Use browser Back to return to the footer before checking the next link.
  4. Do not sign in if a destination asks you to.
- **Expected result:** Internal links open the matching MakeAPost page or a clear logged-out page. Account & Settings behavior while logged out is redirected to /setting page with showing same sign in with google box and free plan details with back to home button as above studio button cases.
- **Priority:** P1

#### LP-TC-34 — Check the featured section heading and description

- **Preconditions:** Logged out; footer is visible. Check on desktop and mobile.
- **Test data:** Heading “FEATURED & RECOGNIZED ON” and its description.
- **Steps:**
  1. Scroll to the “Featured and launched platforms” section in the footer.
  2. Read the section heading and the short description beneath it.
  3. Check that both are visible and readable on desktop and mobile.
- **Expected result:** The section heading “FEATURED & RECOGNIZED ON” and its description (“Independently verified and listed across premier developer platforms and product launch directories.”) are displayed. Do not check or open any featured badges.
- **Priority:** P1

#### LP-TC-35 — Check AI provider links

- **Preconditions:** Logged out; footer AI links are visible. Do not sign in to external providers or send messages.
- **Test data:** ChatGPT, Claude, Perplexity, Gemini, Copilot, Grok and DeepSeek.
- **Steps:**
  1. Inspect each link destination.
  2. Check that its destination matches the named provider.
  3. If permitted, open a link and confirm the provider page appears, then return without signing in or sending a prompt.
- **Expected result:** Each link points to the named AI provider. Provider outages and sign-in prompts are outside MakeAPost’s control.
- **Priority:** P2

#### LP-TC-36 — Check AI agent and crawler links

- **Preconditions:** Logged out; footer specification links are visible.
- **Test data:** `/llms.txt`, `/llms-full.txt`, `/ai.txt`, `/ai-snapshot.json`, `/openapi.json`, `/sitemap.xml`, `/robots.txt`.
- **Steps:**
  1. Open each link in turn.
  2. Check that a document or structured data is displayed or downloaded.
  3. For JSON/XML/text, check that the content is not an obvious browser error page.
  4. Return to the landing page between links.
- **Expected result:** Each link opens the corresponding type of resource. Exact required contents and schemas are fixed you can keep it in testing for future testing regression.
- **Priority:** P1

### Accessibility and edge checks

#### LP-TC-39 — Reach the controls using only a keyboard

- **Preconditions:** Logged out; desktop keyboard available; do not use a mouse.
- **Test data:** Tab, Shift+Tab, Enter and Space keys. Skip featured badge links.
- **Steps:**
  1. Start at the top of the page.
  2. Use Tab to move through links, buttons, FAQ questions and studio controls.
  3. Use Shift+Tab to move backward.
  4. Use Enter or Space on safe page controls; do not activate sign-in or plan buttons.
- **Expected result:** Focus is visible, order makes sense, and the in-scope controls can be reached and operated. No keyboard trap prevents leaving a section.
- **Priority:** P0

#### LP-TC-40 — Check basic page and control accessibility

- **Preconditions:** Logged out; accessibility inspector or screen reader is available.
- **Test data:** Page headings, header/main/footer landmarks and in-scope buttons, links, sliders, menu, tabs and FAQ questions. Skip featured badge links and tool-color buttons.
- **Steps:**
  1. Check that the page has one clear main heading and a sensible heading order.
  2. Check that the header, main content and footer can be found as page landmarks.
  3. Check that in-scope controls have understandable names and announce selected, expanded or disabled states when applicable.
- **Expected result:** In-scope controls have names that explain their purpose, and their current state can be understood without relying only on appearance. Missing names or states should be recorded as failures.
- **Priority:** P0

#### LP-TC-43 — Check refresh and browser Back/Forward

- **Preconditions:** Logged out; landing page open.
- **Test data:** `#problem`, `#features`, `#pricing`, `#privacy-architecture`, `#faq`.
- **Steps:**
  1. Open each section using its navigation link.
  2. Refresh the page.
  3. Use browser Back and Forward.
- **Expected result:** The landing page continues to load and its links remain usable. Whether refresh should preserve the scroll position is yes.
- **Priority:** P2

#### LP-TC-44 — Check how the page handles missing media or a slow connection

- **Preconditions:** Logged out; use browser network controls only if available.
- **Test data:** Block the demo video or throttle the connection; do not block the whole page permanently.
- **Steps:**
  1. Load the page with a slow connection.
  2. Check that the main text and navigation appear.
  3. Block the video and reload.
  4. Check that the rest of the page remains usable.
- **Expected result:** Missing video or slow loading does not make the whole landing page unusable. Exact offline support and video fallback wording are not decided suppose it as general.
- **Priority:** P2

#### LP-TC-45 — Check for page-breaking browser errors

- **Preconditions:** Logged out; fresh browser session.
- **Test data:** Browser console and failed first-party page requests.
- **Steps:**
  1. Open the landing page.
  2. Scroll through the whole page and use safe in-page controls.
  3. Check the browser console for errors that stop page behavior.
- **Expected result:** The page does not show a JavaScript error that prevents its visible controls from working. Record warnings separately; a warning alone is not automatically a failure.
- **Priority:** P1

## Coverage table

| Page item | Test case IDs |
|---|---|
| Landing page and logged-out initial state | LP-TC-01 |
| Desktop layout | LP-TC-02 |
| Mobile layout and menu | LP-TC-03, LP-TC-07 |
| Header logo | LP-TC-06 |
| The Problem, Studio & AI, Pricing, Privacy and FAQ header links | LP-TC-06 |
| Mobile menu button and its five links | LP-TC-07, LP-TC-08 |
| Sign In with Google buttons in header/pricing | Observed in inventory only; intentionally not tested because authentication is out of scope |
| GET50 buttons | LP-TC-09 |
| Claim 50% Off link | LP-TC-10 |
| Header/hero Launch Studio Free and Open Studio Free links | LP-TC-11 |
| See Before & After link and comparison example | LP-TC-02, LP-TC-03, LP-TC-12 |
| Product demo video | LP-TC-13, LP-TC-44 |
| Problem / one-tab workflow content | LP-TC-02, LP-TC-03 |
| Switch to the 1-Tab Flow and Open Full Studio links | LP-TC-11 |
| Undo and Redo buttons | LP-TC-15 |
| Reset button | LP-TC-16 |
| 70% Canvas and 30% Studio Controls buttons | LP-TC-17 |
| Editor and AI Mode tabs | LP-TC-18 |
| Aspect ratio buttons: auto, 16:9, 1:1, 4:5, 9:16 | LP-TC-19 |
| Frame buttons: None, macOS, Neobrutal | LP-TC-20 |
| Canvas Padding, Corner Radius and Drop Shadow sliders | LP-TC-21 |
| Pointer, Box, Arrow, Text and Blur tools | LP-TC-22 |
| Sunset, Cyber, Aurora, Obsidian and Pure White buttons | LP-TC-24 |
| Studio feature cards | LP-TC-02, LP-TC-03 |
| Free, Pro and Advanced pricing cards and comparison table | LP-TC-25, LP-TC-27 |
| Pricing buttons | LP-TC-26; no button is activated |
| Read Full Privacy Policy link | LP-TC-28 |
| Privacy claims on the landing page | LP-TC-29 |
| Seven FAQ question buttons and answers | LP-TC-30, LP-TC-31 |
| Final Open Studio Free link | LP-TC-32 |
| Footer logo | LP-TC-33 |
| Footer Product links | LP-TC-33 |
| Footer Alternatives links | LP-TC-33 |
| Footer Company links | LP-TC-33 |
| Footer Legal links, including Privacy Policy and Data Deletion | LP-TC-33 |
| Featured section heading and description | LP-TC-03, LP-TC-34 |
| ChatGPT, Claude, Perplexity, Gemini, Copilot, Grok and DeepSeek links | LP-TC-35 |
| `/llms.txt`, `/llms-full.txt`, `/ai.txt`, `/ai-snapshot.json`, `/openapi.json`, `/sitemap.xml`, `/robots.txt` | LP-TC-36 |
| Keyboard focus across page | LP-TC-08, LP-TC-21, LP-TC-31, LP-TC-39 |
| Page headings, landmarks, accessible names and interactive states | LP-TC-07, LP-TC-18, LP-TC-22, LP-TC-30, LP-TC-40 |
| Refresh, Back and Forward behavior | LP-TC-43 |
| Missing media and slow loading | LP-TC-13, LP-TC-44 |
| Browser errors during page use | LP-TC-45 |

## Not checked or intentionally excluded

- **Google sign-in and account behavior:** Intentionally excluded. This is a logged-out landing-page plan; do not sign in or create an account.
- **Paid checkout, upgrades, subscriptions, billing and refunds:** Not tested. Plan buttons are only inspected; do not start checkout or enter payment information.
- **Submitting a post, publishing to a social platform, or deleting data:** Not tested. These actions are outside the landing-page scope and could affect real data.
- **Authenticated-only behavior:** Not tested. Account & Settings may ask for sign-in; stop there and do not enter credentials.
- **Additional UI detail:** Separate cases for tablet breakpoints, zoom, before/after visual details, footer layout, decorative images, reduced motion and touch-target measurements are omitted to keep UI checks focused on the main desktop and mobile experience.
- **Accessibility thresholds:** Dedicated contrast and color-based checks are out of scope.
- **Exact demo behavior beyond what is visible:** Reset semantics, mobile layout split states, slider limits and video fallback are marked **NEEDS REVIEW** where the page does not make the answer clear.
- **Featured badge links and images:** The badge links are listed in the inventory, but are intentionally not tested. LP-TC-34 checks only the featured section heading and description.
- **Tool-color buttons and color/contrast checks:** These are intentionally not tested. LP-TC-23 was removed; later case IDs were kept unchanged to preserve references.
- **External AI-provider website content and uptime:** AI-provider destinations may be unavailable or may change. The plan checks their destination, not their uptime or content quality.
- **Machine-readable endpoint schemas:** The listed links can be opened, but required schemas/content need confirmation before deeper validation.

# Bugs

- **Resolved — 2026-09-05 (motion revision):** reduced-motion fallback reset the ordinary card clip to `none` in both GSAP and CSS. Fallback clip resets now target only actual reveal masks (hero and connectors), preserving card geometry in every motion mode.

## Open

- 2026-12-08 — The localized-routes Railway build still reports dependency advisories (runtime install: 2 moderate, 8 high, 1 critical). Dependency manifests are unchanged; triage remains separate from the locale release. See [release log](docs/test-log-2026-12-08-localized-routes.md).

- 2026-10-15 — Dependency advisory triage: Railway install and `npm audit --omit=dev` report9 production advisories (1critical,7high,1moderate). Evidence: `docs/dependency-audit-2026-10-15.json`; Railway build log in `docs/cv-polish-railway-build-2026-10-15.txt`. The critical Astro advisory concerns processing untrusted AVIF images ([upstream advisory](https://github.com/advisories/GHSA-26w7-cxv4-gfx2)); this site uses raw public assets and has no `astro:assets` imports or emitted image-optimization page. This is an advisory finding,not a demonstrated exploit in this application. Other advisory paths still need triage; dependencies were not changed by the CV styling task.

- Final spacing values remain provisional until Dmitrii reviews the deployed desktop and mobile renders against Figma.
- English has no dedicated Figma frame, so long English labels may need a later typography pass.

## Resolved

- 2026-12-08: The CV geometry test read viewport-relative logo coordinates after opening the PDF picker, when Playwright could have scrolled the page to the trigger. It now resets scroll before measuring layout and tests geometry in reduced motion; the separate motion tests still exercise the animated path.

- Historical, superseded2026-10-15: the2026-10-14 PDF-only LINE font workaround rendered lowercase shapes. Latest user decision restores the same typography as ENG/RUS; see `docs/motion-system.md`.

- 2026-10-14 (system refinement): Light burger strokes were5px below the dark SVG’s ink although both button rectangles matched. Pixel-row regression verifies the optical offset. Theme icon scale/rotation is removed.
- 2026-10-14 (system refinement): Prior mobile hero was capped to a390px container while CV adapted to the window; the route flight also moved a near-identical logo. Shared full-width bounds and native mobile routes remove movement at320–640px.
- 2026-10-14 (system refinement): CV theme replaced the CV navigation slot; independent header markup diverged. Shared SiteHeader retains menu/CV/language and adds theme in its own desktop slot.
- 2026-10-14 (system refinement): Download lacked link hover and PDFs included recursive download buttons. Shared avatar/actions and six-link exports resolve these issues.
- 2026-10-14 (system refinement): CV content appeared immediately and portfolio role was forced visible on return. Shared content reveals and replayed role entry restore motion; reduced/PDF paths stay static.

- 2026-10-14: CV controls used a different order/gap from the portfolio, making the globe jump on return. Aligned shared slots and kept controls above the logo flight.
- 2026-10-14: Return links lacked the wordmark animation and the chosen logo differed from the user’s asset. Installed exact Group 3.svg; added reverse and browser-Back flights.
- 2026-10-14: Desktop language choices had a fixed 386 px offset; overlays could scroll and raster closes looked blurred. Centred choice groups, locked root/body scrolling and used a vector close. Contact/PDF share the overlay controller.
- 2026-10-14: Light CV burger retained the exported glow after black filtering. Use crisp vector strokes in light/mobile CV.
- 2026-10-14: At 320 px contacts wrapped TO MEET and clipped the email. Fit typography to available width, centre the panel and retain white link text in both themes.

- 2026-10-12: Theme/language preference anchors reloaded CV, causing abrupt page and colour changes. Added in-place theme interpolation and server-content language updates with native fallbacks.
- 2026-10-12: Logo handoff crossfaded between live hero glyphs and different CV SVG geometry. Both endpoints now use one SVG, uniform scaling and a single transition image; final geometry is checked against the landed image.
- 2026-10-12: CV’s separate compact menu/language dialogs diverged from portfolio navigation. Both now share its overlays, motion, fitting and hover helpers.
- 2026-10-12: Brightness(0) made the light-theme close PNG a solid black disc. Inversion with multiply preserves the visible cross and removes the baked dark backing.

- 2026-10-12: A three-control mobile CV toolbar would overlap the original logo at y=48. Reserve 104 px in the website header; the navigation-free PDF keeps its authored 48 px margin. The logo transition uses the website destination token.
- 2026-10-12: Figma cloning reads inherited instance text during the initial write before materialized overrides are refreshed. Finalized PDF projections by component properties in a subsequent call, removed download instances, and verified all actual text after commit.

- 2026-10-11: The new direct CV link inherited the browser underline, absent in Figma. Set explicit text-decoration and visually checked desktop / 390 / 320 px headers.

- 2026-10-11: CV footer labels in Figma retained unrelated hyperlinks (Download PDF → email; View portfolio → email). The website maps actions by intent and holds PDF downloads until approval; Figma source is not silently edited.
- 2026-10-11: CSS minification normalized duration tokens from ms to s; a numeric-only reader made the new logo transition nearly instantaneous. Added unit-aware time parsing; regression checks sample intermediate width before navigation.
- 2026-10-11: The no-JavaScript CV shortcut overlapped the mobile language control. Initially moved it to bottom-left; the subsequent authored header CV link supersedes the shortcut and works natively.

- 2026-09-05 (motion revision): Replacing the previous conic light with a rotating linear gradient changed the motion character. Restored the previous light profile/timing within one shared mask, with ordinary corners at the unchanged radius values requested by Dmitrii.
- 2026-09-05 (motion revision): App/Process icon frames no longer had moving border light. Their original baked contours are now clipped away and replaced by the same single animated mask, preserving artwork size and avoiding double rings.
- 2026-09-05 (motion revision): Cursor colour was only updated on pointermove, so it stayed on the previous section during scrolling. Pointer and scroll now share geometry-based section lookup; position response increased and scrolling keeps fixed-screen coordinates.
- 2026-09-05 (motion revision): Font-family hover switched discretely; RUS/ENG also retained obsolete40% opacity. Replaced both with a shared full-opacity live-text crossfade using the border intensity timing and stable label bounds.
- 2026-09-05 (motion revision): Transparent avatar backing let page content show between the ring and portrait. Added opaque black circular backing to floating and contact avatars.
- 2026-09-05 (motion revision QA): Native overflow clipping at the padding edge hid thin replacement strokes. The common rounded clip now uses the outer border box. Removed a legacy purple scrollbar rule that overrode the new section colour.

- 2026-09-05: Cards and app/Process icons showed two competing contours, especially at smoothed corners. Replaced card paint with one gradient SVG path and removed generated icon rings. Raw Figma inspection corrected the prior erroneous solid-stroke interpretation for Hard Skills, Workflow, and Process; details in `reports/figma-border-audit-2026-09-05.md`. Older solid-stroke entries below are historical, not current styling rules.
- 2026-09-05: Hero i dots clipped during entry and popped out at reveal completion. The mask now includes ink overhang throughout the reveal, which starts after font loading without resizing the logo.
- 2026-09-05: English Context/Context interpretation/Styles labels overlaid the original Russian SVG chips. Labels now switch inside the single existing chip and share its transform.
- 2026-09-05: Menu hover dimmed the active entry and the last entries could fall below a short desktop screen. Full-opacity hover and viewport-fit scaling preserve all eight links.
- 2026-09-05: Mobile header edges did not align with the then-authored logo gutter and two-chip skill rows left unused horizontal space. Shared header/logo width resolved that revision; 2026-10-11 Figma now explicitly uses 12 px header gutters. Chip rows continue to stretch edge to edge.
- 2026-09-05: The Theme Builder `250` roll felt too fast. Doubled only its duration; other counters keep their previous timing.

- 2026-08-31: The cursor glow still occupied the old `380 px` footprint. Reduced its diameter by 30% to `266 px` while retaining the section-colour response.
- 2026-08-31: Live Joyride hero and Theme Builders text was clipped by reveal masks after animation. Release the masks after the reveal so the font's real overhang remains visible on desktop and mobile.
- 2026-08-31: Hard Skills chips had synchronized border highlights and the mobile scroll highlight was being overwritten by desktop pointer state. Added deterministic `137.5deg` phase offsets and isolated pointer motion from the mobile ScrollTrigger path.
- 2026-08-31: AI Workflow app icons were rebuilt inside generic filled frames, changing their transparent centres, glow, and artwork scale. Replaced every desktop/mobile frame with the exact current Figma export and restored the solid `#4058f4` card stroke with the authored 30% inset light.
- 2026-08-31: Theme Builders and Interfaces metrics appeared as static values. Added accessible PremiumExchanger-style per-digit ribbons with one full pass, authored live Joyride text, and immediate reduced-motion/no-JavaScript fallbacks.
- 2026-08-31: The mobile menu selector missed all three burger lines because an image preceded them in the DOM; `:nth-child` counted the image. Switched to `:nth-of-type` and restored the exact three-line Figma geometry.
- 2026-08-31: Desktop contact links floated toward the middle and the overlay suppressed the authored bottom-right avatar. Anchored the links to the dialog bottom and preserved the desktop avatar; the mobile overlay continues to use its central avatar.
- 2026-08-30: Signature headings, hero logo, overlay labels, closing copy, and metrics were static SVG/PNG exports. Added the user-supplied Joyride faces as preloaded local fonts and rebuilt every signature label as selectable live text.
- 2026-08-30: The mobile hero, menu, language selector, contact overlay, and Pet Project still followed older layouts. Rebuilt them from nodes `523:123`, `530:1051`, `530:1103`, `528:563`, and `372:1205`.
- 2026-08-30: Navigation either stayed visible through downward reading or disappeared without returning. Both breakpoints now hide after a downward scroll beyond `40 px` and return immediately on upward intent.
- 2026-08-30: AI Context used an SVG dash plus a second generic solid glow. Replaced the SVG border with a real `2 px` CSS dashed border and an identically dashed masked light; app icons now use clean assets inside the Figma gradient frames.
- 2026-08-30: Section icons gained a rectangular/opaque-looking glow when duplicating raster artwork. Removed the drop-shadow backing and now brighten the exact icon silhouette with screen blending.
- 2026-08-30: Hard Skills retained the wrong gradient stroke, and Process cards retained a gradient approximation. Restored the current solid `#765592` and `#35bf27` strokes while leaving Soft Skills on its separate authored gradient.
- 2026-08-30: The email icon was a malformed raster-like asset and the mobile email wrapped to two lines. Rebuilt the icon as SVG, kept the mobile contact rows at `342 × 52 px`, and fitted the email on one line.
- 2026-08-30: The floating avatar remained visible over menu/language overlays and the final contacts. It now hides on those surfaces; desktop contacts intentionally preserve the authored bottom-right avatar and mobile contacts use their central avatar.

- 2026-08-28: Desktop language switching skipped the authored selector and changed content immediately. Added the exact `501:2` overlay, Figma globe asset, persisted choices, and the Outline → Regular 40% hover from `501:45`.
- 2026-08-28: Desktop menu/language controls either scrolled away immediately or stayed visible for the whole page. They now remain fixed only until the Hard Skills artwork appears; mobile remains document-positioned.
- 2026-08-28: AI Workflow routes were PNG exports processed through an alpha filter, which blurred chips and shifted arrow bounds. Replaced all seven routes with transparent SVG groups from the current Figma nodes, restored exact visual bounds, and updated every tool icon.
- 2026-08-28: Hard/Soft Skills and Process cards used solid or incomplete borders. Restored the authored gradient transforms/stops and inset-shadow spread values from Figma.
- 2026-08-28: Pet Project still used the old bordered outer card. Rebuilt desktop to the current borderless `1066 × 600 px` preview plus `809 px` platform row and kept the supplied destinations.
- 2026-08-28: The closing block used an older raster heading/order and the fixed avatar covered it. Added the current SVG heading, live email/Telegram text in Figma order, stronger hover light, and visibility-driven avatar hiding.
- 2026-08-28: Menu typography used blurry PNG-only states and translated on hover. Replaced desktop states with crisp Figma SVG paths and a slow typeface/40%-opacity crossfade without positional movement.

- 2026-08-24: Focus copy used browser-driven wrapping that did not reproduce the separate desktop/mobile Figma composition. Restored the exact type metrics, paragraph rhythm, hidden mobile display title, and authored mobile line break.
- 2026-08-24: Skills border light used a brighter generic core and responded too abruptly. Hard and Soft Skills now use the requested `#765592` highlight with `300 px` proximity, `0.075` angle interpolation, and `0.055` opacity interpolation.
- 2026-08-24: Process & AI cards retained approximate mobile dimensions and inconsistent inset effects. Restored the Figma green `1 px` stroke, black backing, per-card inset shadows, `26/80 px` mobile/desktop radii, exact mobile heights, and right-side desktop icons.
- 2026-08-24: Theme Builder reused the oversized desktop export on mobile and centred the desktop bleed incorrectly. Added the exact `180 × 180 px` mobile Figma export and corrected the desktop `300 × 300 px` clip origin.
- 2026-08-24: The contact-overlay title could extend beyond a `1024 × 768 px` viewport. Added height-aware desktop scaling while leaving the authored `1440 × 900 px` geometry unchanged.
- 2026-08-24: The closing section contained generic copy instead of the newly authored contacts. Replaced it with the exact desktop Telegram/email rows and a fitted `342 px` mobile layout.
- 2026-08-24: The page had no ambient cursor light outside card borders. Added a subtle tokenized purple radial glow for fine pointers, disabled on touch and reduced motion.
- 2026-08-23: Desktop navigation still used fixed positioning and the language control disappeared through scroll-state JavaScript. Both desktop controls now use the exact Figma absolute coordinates and scroll away with the page; the menu surface has no shadow.
- 2026-08-23: Menu and contact overlays used approximate live typography and centered card layouts. Rebuilt both from Figma nodes `473:110` and `473:124`, including exact Joyride exports, `85/86 px` placement, `62 px` contact icons, close controls, and responsive versions.
- 2026-08-23: The avatar displayed the full raw composite inside the inner ellipse, making the portrait appear too small. Added the exact `110.118/55.059 px` clipping ellipse and Figma's `-39.96% / 179.92%` image crop.
- 2026-08-23: Desktop AI Workflow arrows and labels were separate positioned layers and drifted apart. Replaced them with seven joined Figma route exports and removed their opaque export backgrounds at render time with a shared SVG alpha filter.
- 2026-08-23: Desktop Process cards stacked icons above copy and used approximate strokes/fills. Restored the Figma `676 + 28 + 150 px` horizontal layout, right-side icons, `1 px` stroke, black fill, `80 px` radius, and `20 px` card gap.
- 2026-08-23: Hard Skills used a gradient border instead of the authored solid stroke/backing. Restored the exact `#765592` stroke, 30% purple backing, `26 px` radius, and inset shadow.
- 2026-08-23: Theme Builders artwork was scaled from its full `633 × 468 px` export, shrinking the visible form. It now renders at export scale inside the exact clipped desktop Figma node; the later mobile-specific export is recorded above.
- 2026-08-23: Pointer-following borders reacted abruptly to every pointer event. Added smoothstep proximity falloff and independently tunable angle, opacity, radius, and maximum-opacity values; the latest values are recorded above.
- 2026-08-23: Direct Railway uploads could time out while transferring committed QA screenshots and leave `INITIALIZING` drafts without builds. Added `.railwayignore` so production snapshots contain only runtime/build inputs while QA artifacts remain versioned in GitHub.
- 2026-08-23: Mobile menu/language controls stayed fixed and no longer matched the Figma header. Moved both into the exact `343 × 48 px` absolute header at `24 px` top/left so they scroll away naturally.
- 2026-08-23: Mobile cards had no equivalent for the desktop pointer glow. Added one shared ScrollTrigger-driven border system that rotates every card's conic highlight with scroll and disables it for reduced motion.
- 2026-08-23: The single mobile Workflow connector asset could not keep one-, two-, and three-chip arrow groups centred after responsive text/layout changes. Replaced it with six local `116 px` connector rows whose tracks and chips share the same grid.
- 2026-08-23: Process and Theme Builders disclosures jumped open, remained reversible, and left the control in the wrong position. They now reveal extra text smoothly once; the button follows the expanding content and then disappears without replacing existing copy.
- 2026-08-23: The mobile Theme Builders icon was capped to the export bounds and appeared much smaller than the Figma artwork. Restored the `633 × 468 px` export scale inside the exact clipped `180 × 180 px` node.
- 2026-08-23: Avatar photo padding and status-dot sizing did not match the responsive Figma ellipses. Corrected the `120/60 px` outer sizes, `110.118/55.059 px` inner artwork, and `18/9 px` status rings.
- 2026-08-23: Pet Project platform cards used placeholder destinations and labels. Connected the preview plus website, Chrome Web Store, and ChatGPT cards to the supplied URLs and restored the responsive Figma card typography/icon sizing.
- 2026-08-23: Desktop AI Workflow rows were positioned by repeated percentages, which accumulated vertical error and moved arrows away from card endpoints. Replaced them with the exact `1152 × 2128` Figma coordinates and corrected every row, connector, label, radius, and padding.
- 2026-08-23: Mobile AI Workflow mixed flex gaps with absolutely positioned labels, so the shared connector SVG missed cards. Rebuilt it as the Figma `342 × 1806.154` sequence with 40 px gaps, `342 × 136` elliptical tool cards, and the connector group at `top: 306.921px`.
- 2026-08-23: The second Soft Skills heading stayed transparent because only the first heading in a section received a reveal animation. Each heading now owns its own scroll trigger and the mobile heading is covered by a visibility regression test.
- 2026-08-23: Soft skill chips used approximate shadows and row composition. Restored the Figma `26 px` radius, inset effect, exact desktop copy, and designed mobile rows; Hard Skills now follow their separate solid-stroke style.
- 2026-08-23: Theme Builder metrics and Interfaces metrics used approximate sizes, type, order, and effects. Restored the exact Figma desktop/mobile geometry, gradient strokes, inset shadows, missing Interfaces headline, and path-safe Figma exports for every Joyride number.
- 2026-08-23: The menu had an unwanted blur/drop shadow. It now has a transparent, shadowless trigger and scrolls with the document; position is regression-tested.
- 2026-08-23: The original hover changed card scale, fill, and inset shadow. Replaced it with the PremiumExchanger-style cursor-proximity border segment, leaving the Figma card styling untouched.
- 2026-08-23: Wide mobile artwork could enlarge full-page screenshots even though the document reported no scrolling overflow. Added clipping at the main viewport boundary and expanded QA captures to four focused sections per breakpoint.
- 2026-08-20: The Focus icon was an approximate CSS recreation and no longer matched Figma. Replaced it with the exact export from node `358:520`; ambient motion now affects only its container.
- 2026-08-20: AI Workflow connectors were generated from card positions and did not match the designed desktop routes. Replaced them with the original Figma vector assets and exact card-relative geometry; mobile keeps its dedicated vertical connector asset.
- 2026-08-20: Section cards had no meaningful hover treatment. Added pointer-positioned gradients, section-colour inset glows, and a very small scale response while preserving exact border styles.
- 2026-08-20: The mobile Theme Builders artwork increased document width by 308 px. Preserved the intentional wide crop inside a clipped viewport wrapper; all tested widths now have no horizontal overflow.
- 2026-08-20: The Pet Project preview used lazy loading and could be blank in automated full-page captures. It now loads eagerly because it is core portfolio content.
- 2026-08-20: The Pet Project source PNG weighed 9.6 MB. Replaced the runtime asset with a visually equivalent 2× WebP (285 KB) while keeping the Figma crop and dimensions.
- 2026-08-20: Type checking scanned generated Playwright report bundles after a failed run. Added `artifacts`, `test-results`, and `playwright-report` to TypeScript exclusions.
- 2026-08-19: Figma canvas node `358:433` could not be used directly for design context. Resolved by querying concrete desktop/mobile frames.
- 2026-08-19: Hero artwork initially shrank to intrinsic grid width on desktop. Resolved with the Figma `950 px` maximum and `342 px` mobile width.
- 2026-08-19: Adjacent inline Focus paragraphs lost their separating space. Resolved with a desktop-only generated separator.

## Agent mistakes to avoid

- Do not treat `designer/site/` as the production app.
- Do not hand-redraw section icons or desktop AI Workflow connectors when exact Figma exports exist. Mobile connectors are intentionally local layout primitives because their chip groups must remain responsively centred.
- Do not add React, Motion, Lenis, Three.js, or another animation library without a demonstrated need.
- Do not replace the user-supplied live Joyride typography with image exports; check licensing again before reusing the font files outside this portfolio.

## Resolved — 2026-10-15: CV from below the hero and inconsistent action contours

Fact: off-screen logo entry created a fully opaque clone immediately at the small target size. Resolved: stage zero-alpha portfolio-sized SVG, fade with the shared backdrop and then settle into the exact CV logo bounds. Automated samples verify intermediate opacity, uniform aspect ratio and final bounds.

Resolved: PDF picker used a separate font override instead of the requested ENG/RUS treatment. It now inherits language-picker typography. Website action borders now reuse the actual Soft Skills mask/light runtime, including after language changes. Reinitialization observes existing masks without duplicating them and restores behaviour after cached navigation.

## Resolved — 2026-10-15: initial locale, mobile PDF actions and ×2 spacing

Portfolio hardcoded Russian while CV defaulted to English; initial/no-JS content now negotiates browser language with English fallback,and manual preference is shared across routes. URL overrides and Vary headers preserve explicit selection/cache correctness.

Mobile PDF top actions retained intrinsic widths while the bottom website actions stretched. Both mobile PDF rows now use full-width buttons,validated in the four regenerated files. Website lower actions now follow Audiomania before phone sidebar content.

Mobile ×2 inherited a28px gap absent from Figma node383:34 and used56/56text inside an86px slot. Restored gap0 and60/86type; desktop retains its28px gap. Pickers now use real lowercase LINE glyphs per latest request.

Resolved —2026-10-15,locale migration: previous portfolio versions automatically wrote Russian to legacy local storage. Treating that as a manual preference suppressed browser detection for returning visitors. Manual selections now have their own explicit-choice key/cookie; the unmarked legacy value no longer overrides browser preferences.

Resolved —2026-10-15,test infrastructure: overlapping local/production Playwright commands cleaned the same output folder,causing an ENOENT trace-close failure after the mobile no-JavaScript assertions had passed. Isolated target-specific trace/report directories in playwright.config.ts; the final production suite is rerun separately.

## Resolved — 2026-10-18: divergent menus and cross-page anchors

CV had a separate reduced section menu,so it could not navigate to all portfolio sections. Replaced both menu trees with one shared component,including CV first. Current CV closes in place. Font/load-triggered ScrollTrigger refreshes could reset a cross-page anchor to the hero; arrival now survives those measurements until the reader interacts. Regression coverage follows every section in full/reduced motion on all three breakpoints.

Resolved: the Figma-plugin export bullet incorrectly said Figma→Figma in RU/EN. Corrected it to GitLab and matched the updated Russian synchronisation phrase from358:791.

Resolved: lower website actions disagreed with the latest Audiomania-footer design. The lower row now uses Contact→View portfolio,with exact desktop dimensions and stacked phone widths. Latest typography and ×2 gap rules supersede the preceding language-picker/desktop-gap choices; canonical values are in `docs/motion-system.md`.

## Resolved — 2026-10-18: workflow routes on narrow desktop screens

Fact: at900px,the desktop scene shrank to836px but the Context route still began307.5px into the canvas and extended to x1216.5 outside the viewport. The900px media rule also wrapped inputs into two rows without making the desktop Context card taller. At1024px,the route still extended to x1232.5. Evidence:`artifacts/qa/pdf-workflow-2026-10-18/before.json`.

Resolved: container-based switch to the existing vertical sequence below1152px available width. Cards no longer shrink independently of the original SVG coordinates; all compact arrows stay in the gaps between their source/target cards. Desktop native geometry remains above the threshold; the rest of the site's breakpoints are unchanged. Width/language/resize/no-JS regression coverage is in `tests/pdf-workflow.spec.ts`.

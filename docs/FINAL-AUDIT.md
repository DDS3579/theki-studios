# Theki Studios final audit

## Findings and fixes

| # | Area | Issue | Severity | Fix | Status |
| --- | --- | --- | --- | --- | --- |
| 1 | Mobile hero | The landscape detail was cropped into a narrow slice in portrait view. | Medium | Use the supplied portrait of the couple on phones, with mobile-only dimming and a matching preload. The wider hero retains the detail photograph. | Fixed |
| 2 | Booking flow | Package buttons led to Contact. | High | Book a Date links to Contact. Card and modal buttons open a package-specific WhatsApp draft. | Fixed |
| 3 | Contact form | The email form lacked several booking fields, inline validation and recovery actions. | High | Collect and validate the enquiry in Kathmandu time. Add a counter, focus the first invalid field, prevent double taps, and retain the form on opening WhatsApp. | Fixed |
| 4 | WhatsApp | The generic link carried no message and there was no popup recovery. | High | Use one number, encoded drafts, the direct WhatsApp API fallback and a copy action. Show recovery for every attempt because a secure window can return a null handle even when it opens. | Fixed |
| 5 | Packages | The modal assembled its own inclusions and gave no direct booking action. | Medium | Render the cards, modal, draft and structured offers from the same catalog. Keep Discover, empty results and reset. | Fixed |
| 6 | Navigation | The active section and fixed-header offset were missing. | Medium | Measure the header, mark the current section, focus the destination and restore menu focus on dismissal. | Fixed |
| 7 | Interactive states | Filter inputs were small, the custom date prompt overlapped in some engines, and the package sheet could dismiss after a short drag. | Medium | Use 16px inputs, the native date control, larger targets, visible focus and consistent feedback. | Fixed outside the gallery |
| 8 | Error recovery | The branded 404 and reload action used older styling and short touch areas. | Low | Use the studio palette and a 44px return or reload target. | Fixed |
| 9 | SEO and GEO | The title omitted Wedding, and structured data had no individual offers or explicit Kathmandu address. | Medium | Publish aligned search/social metadata, connected website/business schema, and three NPR offers from the catalog. | Fixed. Canonical URL and image sitemap default to `https://theki.studio`; staging builds can set `VITE_SITE_URL`. |
| 10 | Productions | The destination is still an intentional placeholder. | High | Keep the supplied logo and exact button label, and disable the control until `PRODUCTIONS_URL` points to the separate website. | Awaiting URL |
| 11 | Gallery accessibility | Some existing filter and viewer controls remain shorter than 44px. | Medium | Record the issue for a later gallery-specific pass. | Read-only for this audit |

## Link and control inventory

Repeated controls in the desktop header, mobile sheet, package cards and package modal are grouped by behavior.

| Control | Target or result |
| --- | --- |
| Skip to content | `#main-content`, keyboard entry into the page content. |
| Theki Studios wordmark in header and footer, Back to top | `#top`, returns to the hero. |
| Work, About, Services, Packages, Contact | `#work`, `#about`, `#services`, `#packages`, and `#contact`. Work resets the gallery filter to All. |
| Header and mobile-menu Enquire | `#contact`. |
| Open menu, Close, Escape | Opens or dismisses the native sheet, manages scroll and focus. |
| About Book a Date | `#contact`. |
| About story links | `#work`, with the matching Weddings, Portraits or Events filter. |
| About Prev, Next, arrow keys | Moves the portfolio stories carousel. |
| Gallery All, Weddings, Portraits, Events | Gallery filters with three initial previews on phones and the full gallery at wider sizes. |
| Gallery photo tiles, Close, Prev, Next | Opens, navigates or dismisses the existing full-screen viewer. |
| Gallery Let’s talk | `#contact`, using the existing gallery navigation. |
| Discover and Clear filters | Shows matching plans or the empty result message, then restores filters and the default mobile card on reset. |
| See what’s included, Close package details, Dismiss package details, Escape | Opens or closes the corresponding package dialog. Focus returns to its trigger. |
| Show Gold, Show Platinum, Show Diamond, arrow keys | Moves the mobile package carousel to the selected plan. |
| Choose Gold, Choose Platinum, Choose Diamond | Opens a `wa.me` draft for the selected package from the cards and their dialogs. |
| Continue to WhatsApp | Validates the form and opens a chat draft for the same studio number. |
| Open WhatsApp, Tap to open WhatsApp | Retries the current draft in `wa.me`. |
| Alternative WhatsApp link | Opens the same draft through `api.whatsapp.com/send`. |
| Copy message | Copies the draft or exposes selectable plain text when clipboard access is unavailable. |
| Send another enquiry | Clears the contact form and returns focus to Full name. |
| Phone links | `tel:+9779769407270`. |
| Email links | Studio `mailto:contact@theki.studio`. Founder `mailto:contact@nabinbikramthapa.com.np`. |
| Contact and footer WhatsApp | Opens WhatsApp with a general booking greeting. |
| Contact Theki Productions | Disabled until the configured external domain is provided. The enabled link opens a new tab with `noopener noreferrer`. |
| Back to Theki Studios on the 404 page | `/`. |
| Reload page on the error screen | Reloads the current page. |

## Verification and launch inputs

- Chrome responsive checks cover 360, 390, 430, 768, 1024, 1280, 1440 and 1920px in both orientations. A 640px effective viewport also checks the layout at half the typical 1280px width.
- Desktop Chrome, Edge, Firefox, WebKit and an Android-sized Chrome context exercise the booking flows. Browser tests inspect the generated draft and simulate a blocked popup. Network tests confirm that the recipient link redirects to WhatsApp’s chat endpoint.
- Automated accessibility checks cover the redesigned sections. Gallery source, styles, image assets and shared motion modules match their pre-pass checksums.
- Signed-in WhatsApp delivery, a physical Android phone and native Safari on macOS and iOS require a device or account pass. The browser tests did not send a message.
- Set the final Productions domain in `src/content/site.ts`. Supply the Studios deployment origin through `VITE_SITE_URL` if it is not provided by the host, and use the combined local preview to verify the final metadata. The provided wedding photos and Productions logo are already in use. A real Productions backdrop and any distinct Studios logo remain optional.

## Files changed in this pass

- `src/App.tsx`, `src/components/Contact.tsx`, `ErrorBoundary.tsx`, `Footer.tsx`, `Header.tsx`, `Hero.tsx`, `Packages.tsx`, `StudioSections.tsx`, `WhatsAppActions.tsx`
- `src/content/booking.ts`, `src/content/site.ts`, `src/lib/studioNavigation.ts`, `src/lib/whatsapp.ts`, `src/studio.css`
- `index.html`, `public/404.html`, `vite.config.js`, `tests/whatsapp.test.ts`, `README.md`, `docs/FINAL-AUDIT.md`

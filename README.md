# Smart Home Solutions — Website (v3.3.1)

*The Art of Intelligent Living.* This is a static website in plain HTML, CSS and JavaScript, with no frameworks and no build step. It is ready for VS Code and Netlify.

---

## 1. Run it in VS Code

1. Unzip the folder.
2. Open it in VS Code with **File → Open Folder…**, or double-click `smart-home-solutions.code-workspace`.
3. Install **Live Server**. VS Code suggests it automatically.
4. Right-click `index.html` and choose **Open with Live Server**.

> **Both forms show an error message when you run the site locally. This is correct behaviour.** Live Server cannot receive form submissions, so the forms honestly say the request could not be sent. They show "Thank you" only after Netlify has really accepted the request. The cart, WhatsApp links, demo and everything else work locally.

---

## 2. Deploy on Netlify

There are two ways to deploy:

- **Drag and drop:**
  1. In app.netlify.com choose **Add new project → Deploy manually**.
  2. Drag in the `smart-home-solutions` folder (the one that contains `index.html`).
- **GitHub:**
  1. Push the folder to a repository.
  2. Choose **Add new project → Import an existing project**.
  3. Leave the build command empty and set the publish directory to `.`. `netlify.toml` already sets both.

---

## 3. Activate both forms ⚠️ *(you do this in your Netlify account)*

The site contains two Netlify forms:

| Form name | Where it is | What it collects |
|---|---|---|
| `consultation` | Contact page → Request a consultation | name, phone, email, area, property, date, interests, message, language |
| `product-order` | Cart → Request Order (on every page) | name, phone, email, area, location, notes, **order-summary**, **order-items**, **item-count**, **estimated-total**, language |

1. In Netlify open your project and go to **Forms → Enable form detection**.
2. **Redeploy**: Deploys → Trigger deploy → Deploy project, or drag the folder in again. Netlify only finds forms during a deploy.
3. Under **Forms** you should now see both **consultation** and **product-order**.

## 4. Receive the requests by email

1. Go to **Project configuration → Notifications → Emails and webhooks → Form submission notifications**.
2. Click **Add notification → Email notification**.
3. Enter the email address to notify, for example `contact@smarthomesolutions.om`, and choose the form **consultation**. Save.
4. Repeat steps 2–3 for the form **product-order**, or choose *Any form*.

Netlify's menu labels change from time to time. If a label differs, look under **Notifications** for *Form submission notifications*.

---

## 5. Test on the live site (please do this once)

**Consultation request**
1. Open **Contact** on the live site, fill in the form with your own details, and press **Send request**.
2. Expected message: *"Thank you! Your consultation request has been received. Our team will contact you to confirm the appointment."*
3. Check **Forms → consultation** in Netlify and your email inbox.

**Product order request**
1. Add a few products with **Add to Cart**.
2. Open the bag icon in the header, change some quantities, and press **Request Order**.
3. Fill in your details and press **Submit Order Request**.
4. Expected message: *"Thank you! Your order request has been received. Our team will contact you to confirm product availability, pricing and the next steps."* The cart then empties.
5. Check **Forms → product-order**. The entry lists every product, quantity, unit price, subtotal and the estimated total.

**WhatsApp order**
1. Add products, then go to **Request Order → Send Order via WhatsApp**.
2. WhatsApp should open a chat with +968 94394954 with the order already written out.
3. The order only reaches you once the customer presses send in WhatsApp. The site does not claim otherwise.

If a test entry lands in **Spam**, open it and mark it *Not spam*.

---

## 6. What is complete, and what needs external setup

**Complete in the code (tested in an automated browser here):**
- Every section uses the dark navy theme, including the forms, product windows, FAQ, cart and map. The white products sit in a lit "studio plinth" frame.
- **Cart:**
  - Add to Cart is on every product card and in every product window, with an "Added to Cart" confirmation and a header counter.
  - The cart drawer has quantity +/−, typed quantities (1–20), remove, clear (asks for a second tap), estimated total, Continue Shopping and Request Order.
  - It saves in the browser (localStorage), so the cart stays after refreshes, across pages and in other open tabs.
- **Order request:**
  - The form shows an order summary and validates every field.
  - It sends exactly one POST per submission.
  - The cart is cleared **only** after Netlify accepts the request. If sending fails, an error appears and the cart is kept.
- **Consultation form:**
  - It validates the fields and shows a "Sending…" state while it sends.
  - It cannot be sent twice.
  - It only shows success after an accepted response, and shows an error otherwise.
  - The honeypot spam field and the hidden `form-name` field are included.
- **WhatsApp:** every link opens `https://wa.me/96894394954` with a prepared message in English or Arabic.
  - Product windows name the product.
  - The cart sends the full order.
- **English and Arabic (right-to-left)** cover every new label, message and error.
- **Checks:** no JavaScript errors, no broken local links, and no sideways scrolling at 390, 768 and 1440 px in either language.

**Needs you / not yet verified:**
- Enabling form detection and email notifications in Netlify (sections 3–4).
- A real submission of each form **on the deployed site**. Successful submission was tested only against a simulated Netlify reply, because there is no Netlify account here.
- The map and Google Fonts, which need internet access the test machine did not have. The map is darkened to match the site.
- Business hours (Sun–Thu 8:00–18:00, Sat 9:00–14:00, Fri closed). These come from the previous site, so please confirm them.
- A read-through of the Arabic by a native speaker.

**Not included on purpose:** online payment, delivery fees, discounts, stock levels or taxes beyond the existing "incl. VAT" guide prices. The cart total is labelled **Estimated total**, and the final quote is confirmed by your team.

---

## 7. Where things are

```
index.html products.html services.html about.html contact.html thank-you.html 404.html
css/style.css        all styling; colour tokens at the top (--bg-0/1/2 navy shades)
js/data.js           products (EN/AR text, guide prices, images, demo clips) + demo routines
js/translations.js   Arabic for every page text + all script messages (both languages)
js/script.js         language, menu, product window, demo, film, consultation form,
                     WhatsApp links, cart and order requests
assets/              logo, poster, white product photos, room images, videos, voice audio
assets/originals/    your untouched original logo, poster and product files
_redirects, netlify.toml
```

- **Change a price:** edit it once in `js/data.js`. Cards, product windows, the cart and orders all update.
- **Edit text:** English is written in the HTML. The Arabic for the same element is in `js/translations.js`, under the key that the element's `data-i18n="…"` attribute names.

---

## 8. The interactive living-room demo (v3.2)

- **Room photographs.** The four living-room images are in `assets/images/experience/`. All four are aligned to the same framing (the original shift was under 2 px) and trimmed by 6 px at the edges:

  | Lights | Curtains | Image |
  |---|---|---|
  | On | Open | `room-lit-open.jpg` |
  | On | Closed | `room-lit-closed.jpg` |
  | Off | Open | `room-dark-open.jpg` |
  | Off | Closed | `room-dark-closed.jpg` |

- **Lights-off images (v3.2.1).** Both are built from your "lights off, curtains open" photograph, where every fixture is physically unlit: the chandelier, ceiling LED strips, table lamp, TV-cabinet strip and coffee-table strip.
  - It was re-exposed to a low, cool evening level, so the room stays softly visible.
  - `room-dark-open.jpg` keeps the window as the main soft light.
  - `room-dark-closed.jpg` adds the closed curtain, taken from your lights-on closed photograph with its warm lighting removed. The window's reflection on the floor is removed because the curtains block it.
  - None of these are made by darkening a lit photo, so no glowing fixtures remain.
  - Movie Night (15%) still blends a little of the lit photograph in, because dimmed is not the same as off.
- **One state object.** The lights switch, brightness, curtains, climate, door lock, security camera, the four routines and the nine voice commands all change the same state in `js/script.js`, section 7. Conflicting combinations are impossible: opening the curtains during Movie Night keeps the lights at 15%.
- **Brightness.** The lit photograph is blended over the lights-off photograph, with a soft dimming layer on top. The room never turns black.
- **Voice assistant.** The blue glow, the pulse rings and the speech bubble are anchored to the speaker on the coffee table. Its position is stored as a fraction of the photo (`SPK` in `script.js`) and recalculated for every screen size, including the mobile crop.
- **Spoken replies.** The English replies are short recordings in `assets/audio/voice/`. In Arabic the reply is shown as text.
- **Security camera.** It only switches a "Security on" status in the demo. No video is presented as a live feed.
- **Reduced motion.** When the visitor's device asks for reduced motion, the pulses become a steady glow and the timings are shorter.

---

## 9. Product and Services images (v3.3)

**Products.** The six final black-and-gold product photographs from `productss.zip` are used unchanged everywhere: homepage cards, Products page, product windows, cart and order summary.
- Each one is saved once at 1200 px (`assets/images/products/{id}.jpg`) and once at 640 px (`{id}-640.jpg`).
- The untouched original PNGs are kept in `assets/originals/products/`.
- The old white versions have been removed.
- The "Close-up" view and the small cart thumbnails zoom in on the device, using the `focus` point set for each product in `js/data.js`.
- Demonstration clips that showed other companies' devices (a branded thermostat, a branded speaker, a different lock and CCTV footage) were removed from the product windows. The Demonstration tab now appears only for the Light Switch and the Curtain Controller, whose clips show rooms rather than devices.

**Services photographs**

| Service | Image | Source |
|---|---|---|
| Consultation & Planning | villa (unchanged) | your own footage |
| Smart Home Installation | technician fitting a smart lock (photo you supplied) | supplied by you |
| Smart Security Integration | phone showing a Smart Home Solutions front-door camera screen, marked "DEMO" | original mock-up made from your own villa and living-room images |
| Lighting & Climate Automation | warm-lit living room (photo you supplied) | supplied by you |
| Maintenance & Support | tablet showing a "Home system check" of your six products, marked "DEMO" | original mock-up made from your own images |

The four photographs in `pics.zip` were **not published**. They come from Pinterest-style sources with no licence information, and two of them show other companies' products or app screens. To use one, confirm that you hold a licence and save it as the matching file in `assets/images/services/` at 1200 × 900 px (landscape, 4:3).

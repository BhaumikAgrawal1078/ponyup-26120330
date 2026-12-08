# Pony Up Salon

Mobile-first customer and recruitment website built with plain HTML, CSS, and JavaScript. Open index.html directly or serve this folder using `python -m http.server 8080`.

Customers can request a visit with service, branch, preferred date, and time window. Past dates and incomplete forms are rejected. The form prepares a WhatsApp message to +91 77410 07133. Customers review and send the message themselves; the salon must confirm availability, price, and branch address before an appointment is booked. There is no live availability calendar or payment processing.

The recruitment form separately prepares enquiries for barber and stylist roles. No submitted details are stored by this website. Vacancies, assessment arrangements, addresses, opening hours, and service prices are confirmed directly by the business.

Products are owner-approved placeholders: styling clay, hair wash, and beard oil. Packaging is drawn in CSS with temporary text; it does not represent final Pony Up packaging, ingredients, prices, or inventory. Product links start WhatsApp availability and ordering enquiries. Replace these concepts with the actual catalog before selling products.

Locations supplied by the owner: Kolkata, Delhi, Bengaluru. The Pony Up logo is included in assets/pony-up-salon-logo.png and used in the header and footer. The salon photograph is illustrative stock imagery from Unsplash. The haircut video is illustrative stock footage from https://mixkit.co/free-stock-video/barber-begins-to-cut-the-hair-of-his-client-43241/ and is embedded from its public preview URL. Replace it with the salon's own footage when available. The video loads near the viewport, pauses offscreen, and respects reduced-motion and data-saving preferences. A play/pause control is available.

Google Fonts, WhatsApp, the photograph, and video need an internet connection; local font fallbacks are included. If an external media host is unavailable, booking and enquiry forms remain usable.

Files: index.html (content and forms), styles.css (responsive layout and product concepts), script.js (navigation, booking, recruitment, and video controls).

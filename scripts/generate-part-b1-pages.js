const fs = require("fs");
const path = require("path");

const pages = [
  {
    slug: "sms-qr-code-generator",
    title: "Free SMS QR Code Generator — Pre-Filled Text | HappyQR",
    description: "Create free SMS QR codes with a phone number and pre-filled message. Ideal for customer support, contest entries, and quick inquiries.",
    h1: "Free SMS QR Code Generator",
    badge: "SMS & Text Message QR",
    h1Subtitle: "Let customers send a pre-filled text message to your number in a single scan.",
    initialContentType: "sms",
    intro1: "An <strong>SMS QR Code</strong> encodes a recipient phone number and an optional pre-written text message using the standard <code>SMSTO:</code> URI format. When scanned by any iOS or Android camera, the native Messages app opens automatically with the number and text ready to send.",
    intro2: "Businesses use SMS QR codes on product packaging, real estate yard signs, event posters, and retail counters to capture leads, collect feedback, or trigger instant opt-ins without requiring internet access.",
    steps: [
      { step: "01", title: "Enter Phone Number", desc: "Add the destination mobile number with country code (e.g., +91 or +1)." },
      { step: "02", title: "Write Pre-Filled Text", desc: "Type the default message such as 'INFO' or 'Send me the catalog'." },
      { step: "03", title: "Download & Print", desc: "Export a scannable PNG, SVG vector, or print-ready PDF with a custom CTA frame." },
    ],
    practices: [
      { title: "Include Country Code", desc: "Always prefix international numbers with + and country code so roaming or out-of-region scanners route correctly." },
      { title: "Keep Messages Concise", desc: "Short pre-filled messages keep the QR matrix less dense and faster to scan at a distance." },
      { title: "Test on Both iOS & Android", desc: "Use the built-in Test Scan button and verify on a real phone before printing bulk flyers." },
      { title: "Add a Clear Callout", desc: "Use an editable frame like 'TEXT US' so people know scanning opens their SMS app." },
    ],
    faqs: [
      { q: "Does an SMS QR code require internet to scan?", a: "No! Scanning opens the phone's built-in SMS app offline and sends via cellular network." },
      { q: "Can I leave the pre-filled message blank?", a: "Yes. If you only enter a phone number, scanning opens a blank text draft addressed to your number." },
      { q: "Are SMS QR codes free forever?", a: "Yes. HappyQR generates static SMSTO codes that never expire and carry zero watermarks." },
      { q: "Which export format is best for yard signs?", a: "Download SVG or PDF so your printer can scale the QR code to large poster sizes with razor-sharp edges." },
    ],
    related: [
      { title: "WhatsApp QR Code Generator", href: "/whatsapp-qr-code-generator", desc: "Start a WhatsApp chat with a pre-filled greeting." },
      { title: "Phone Call QR Code", href: "/phone-qr-code-generator", desc: "Trigger an instant voice call in one scan." },
      { title: "How to Create a QR Code", href: "/blog/how-to-create-a-qr-code", desc: "Complete beginner's guide to designing scannable QR codes." },
    ],
  },
  {
    slug: "whatsapp-qr-code-generator",
    title: "WhatsApp QR Code Generator Free — Direct Chat | HappyQR",
    description: "Generate a free WhatsApp QR code with your phone number and pre-filled message. Boost customer chats for shops, salons, and D2C brands.",
    h1: "Free WhatsApp QR Code Generator",
    badge: "WhatsApp Direct Chat",
    h1Subtitle: "Open a WhatsApp conversation with your business number and greeting text in one scan.",
    initialContentType: "whatsapp",
    intro1: "A <strong>WhatsApp QR Code</strong> uses the official <code>wa.me</code> link format so customers can message your business without saving your phone number first. You can also pre-fill a helpful starter message like <em>'Hi, I saw your storefront QR and want to order'</em>.",
    intro2: "Across India and global markets, WhatsApp QR codes on invoices, delivery boxes, visiting cards, and shop counters turn offline footfall into instant repeat orders.",
    steps: [
      { step: "01", title: "Enter WhatsApp Number", desc: "Type your WhatsApp Business or personal number with country code (e.g. 919876543210)." },
      { step: "02", title: "Set Starter Message", desc: "Add a default greeting so you immediately know which poster or counter the lead came from." },
      { step: "03", title: "Style & Export", desc: "Add your brand logo, choose a chat bubble frame, and download PNG, SVG, or PDF." },
    ],
    practices: [
      { title: "Use Digits Only With Country Code", desc: "Enter 91 followed by your 10-digit Indian number (or 1 for US) without spaces or dashes for universal compatibility." },
      { title: "Track Campaigns With Custom Text", desc: "Use different pre-filled messages on packaging vs storefront posters to see where inquiries originate." },
      { title: "Pair With a Chat Frame", desc: "Select our 'CHAT ON WHATSAPP' bubble frame so customers know what happens when they scan." },
      { title: "Keep High Contrast", desc: "Dark green or charcoal modules on a pure white card scan reliably even in dim shop lighting." },
    ],
    faqs: [
      { q: "Do customers need to save my number first?", a: "No. Scanning the wa.me QR opens the chat window directly in WhatsApp." },
      { q: "Does this work with WhatsApp Business?", a: "Yes, it works identically for both standard WhatsApp and WhatsApp Business numbers." },
      { q: "Can I add my shop logo inside the QR?", a: "Yes! Upload your logo in Section 4 and HappyQR automatically applies Error Correction Level H." },
      { q: "Is there any monthly fee or scan limit?", a: "Never. Static WhatsApp QR codes generated on HappyQR have unlimited scans forever." },
    ],
    related: [
      { title: "UPI Payment QR Generator", href: "/upi-qr-code-generator", desc: "Accept instant GPay, PhonePe, and Paytm payments." },
      { title: "vCard Contact QR Generator", href: "/vcard-qr-code-generator", desc: "Share your full phone, email, and address card." },
      { title: "UPI QR Code Guide for Shops", href: "/blog/upi-qr-code-for-your-shop", desc: "Practical guide for Indian shopkeepers using QR codes." },
    ],
  },
  {
    slug: "google-review-qr-code-generator",
    title: "Google Review QR Code Generator — 5-Star Standee | HappyQR",
    description: "Create a free Google Review QR code with a 5-star 'Review Us' frame. Turn happy customers into verified Google Maps reviews at checkout.",
    h1: "Google Review QR Code Generator",
    badge: "5-Star Customer Reviews",
    h1Subtitle: "Send happy customers straight to your Google review popup with a 5-star table standee frame.",
    initialContentType: "google-review",
    initialFrameStyle: "review-us-stars",
    intro1: "A <strong>Google Review QR Code</strong> links directly to your Google Business Profile review form. Instead of asking customers to search your shop on Google Maps, one scan opens the 5-star rating box on their phone.",
    intro2: "HappyQR pairs this tool with a built-in <strong>5-Star 'REVIEW US' frame</strong> so you can print table tents, reception desk cards, or bill-folder stickers that immediately increase review conversion.",
    steps: [
      { step: "01", title: "Paste Your Google Review Link", desc: "Copy the 'Ask for reviews' short URL from your Google Business Profile." },
      { step: "02", title: "Customize Your 5-Star Frame", desc: "Keep the default Review Us frame or edit the CTA text (e.g. 'RATE YOUR VISIT')." },
      { step: "03", title: "Print Table Standee", desc: "Export as a crisp PDF or 2048px PNG for reception desks and checkout counters." },
    ],
    practices: [
      { title: "Place at the Point of Delight", desc: "Put the QR on dessert bills, salon mirrors, or clinic checkout desks when satisfaction is highest." },
      { title: "Use the Official Short Review Link", desc: "Grab the direct g.page/r/.../review URL from Google Business Profile so users skip extra taps." },
      { title: "Print in PDF or SVG", desc: "Vector exports ensure small table cards stay sharp and scan in under a second." },
      { title: "Keep Quiet Zone Clean", desc: "Leave white space around the QR inside your standee artwork for instant camera lock." },
    ],
    faqs: [
      { q: "Where do I find my Google Review link?", a: "Search your business name on Google while logged into your Business Profile, click 'Ask for reviews', and copy the short link." },
      { q: "Can I customize the 'REVIEW US' text?", a: "Yes! Edit the CTA field in Section 5 to say anything up to 28 characters." },
      { q: "Will this link ever expire?", a: "As long as your Google Business Profile stays active, your static HappyQR code works forever." },
      { q: "Can I add my brand logo in the center?", a: "Yes, upload your logo in Section 4—Error Correction Level H keeps the code scannable." },
    ],
    related: [
      { title: "Restaurant Menu QR Generator", href: "/menu-qr-code-generator", desc: "Link diners to your digital menu with a café template." },
      { title: "WhatsApp QR Code Generator", href: "/whatsapp-qr-code-generator", desc: "Collect private feedback directly on WhatsApp." },
      { title: "Google Review QR Guide for Shops", href: "/blog/google-review-qr-code-for-shops", desc: "Step-by-step playbook to double your Google Maps reviews." },
    ],
  },
  {
    slug: "upi-qr-code-generator",
    title: "Free UPI QR Code Generator India — GPay, PhonePe | HappyQR",
    description: "Create a free UPI payment QR code with your UPI ID, shop name, and optional fixed amount. Works with GPay, PhonePe, Paytm & BHIM.",
    h1: "Free UPI QR Code Generator",
    badge: "India UPI Payments",
    h1Subtitle: "Generate a universal BHIM UPI QR code with an editable 'PAY HERE' standee frame — zero commission.",
    initialContentType: "upi",
    initialFrameStyle: "pay-here-upi",
    intro1: "A <strong>UPI QR Code</strong> encodes your Virtual Payment Address (VPA), shop name, and an optional fixed INR amount using the NPCI standard <code>upi://pay</code> protocol. Customers can scan it with Google Pay, PhonePe, Paytm, BHIM, or any bank app.",
    intro2: "Whether you run a kirana store, tuition class, freelance service, or pop-up stall, HappyQR lets you generate a clean branded <strong>PAY HERE</strong> standee QR with zero gateway fees.",
    steps: [
      { step: "01", title: "Enter UPI ID & Shop Name", desc: "Type your VPA (e.g. rajesh@okaxis) and payee name. Add a fixed amount if needed." },
      { step: "02", title: "Verify Self-Scan Check", desc: "HappyQR automatically checks contrast and decodes the QR locally before download." },
      { step: "03", title: "Print Counter Standee", desc: "Download PNG, SVG, or print-ready PDF and laminate it for your billing counter." },
    ],
    practices: [
      { title: "Leave Amount Blank for Variable Bills", desc: "If customers pay different bill totals, leave the amount field empty so they can type the amount in their app." },
      { title: "Use High-Contrast Dark Ink", desc: "Classic black or deep navy on white guarantees instant scanning even under dim shop lights or scratched acrylic." },
      { title: "Test With 1 Rupee First", desc: "Always scan your printed QR with GPay or PhonePe and verify the payee name before placing it on your counter." },
      { title: "Avoid Overly Fancy Patterns for UPI", desc: "Squares or Rounded modules with a clean quiet zone scan fastest across budget Android cameras." },
    ],
    faqs: [
      { q: "Kya yeh QR GPay, PhonePe aur Paytm sab par chalega?", a: "Haan! Yeh standard NPCI UPI format (upi://pay) use karta hai, jo har Indian UPI app (GPay, PhonePe, Paytm, BHIM, Amazon Pay) par kaam karta hai." },
      { q: "Is there any transaction fee or commission?", a: "Zero! Money goes directly from the customer's bank account to your UPI-linked bank account." },
      { q: "Can I set a fixed payment amount in the QR?", a: "Yes. Enter an amount in INR (e.g. 199) for fixed-price items, or leave it blank for open payments." },
      { q: "Mera logo beech mein lagane se QR scan hoga?", a: "Bilkul. HappyQR automatically Error Correction Level H use karta hai aur download se pehle self-scan verify karta hai." },
    ],
    related: [
      { title: "WhatsApp QR Code Generator", href: "/whatsapp-qr-code-generator", desc: "Let customers send payment screenshots on WhatsApp." },
      { title: "Google Review QR Generator", href: "/google-review-qr-code-generator", desc: "Place a 5-star review standee next to your payment QR." },
      { title: "UPI QR Code for Your Shop", href: "/blog/upi-qr-code-for-your-shop", desc: "Complete guide for Indian merchants (English + Hinglish tips)." },
    ],
  },
  {
    slug: "location-qr-code-generator",
    title: "Location QR Code Generator — Google Maps Pin | HappyQR",
    description: "Create a free Location QR code from any Google Maps link or latitude/longitude coordinates. Help guests navigate to your venue effortlessly.",
    h1: "Location & Maps QR Code Generator",
    badge: "GPS & Google Maps Pin",
    h1Subtitle: "Help wedding guests, customers, and delivery drivers open exact turn-by-turn directions in one scan.",
    initialContentType: "location",
    intro1: "A <strong>Location QR Code</strong> opens Google Maps directly to your storefront, warehouse, or event venue. Simply paste a Google Maps share link or enter exact latitude and longitude coordinates.",
    intro2: "Wedding invitations, event tickets, business cards, and real estate brochures rely on Location QR codes so guests never get lost typing confusing street addresses.",
    steps: [
      { step: "01", title: "Paste Maps Link or Coordinates", desc: "Drop a Google Maps URL or type coordinates like 28.6139,77.2090." },
      { step: "02", title: "Pick an Event or Business Frame", desc: "Add a 'FIND US' or 'VENUE MAP' callout label around your QR code." },
      { step: "03", title: "Download Vector SVG or PDF", desc: "Export crisp files ready for wedding cards, flyers, and signage." },
    ],
    practices: [
      { title: "Verify the Pin Drop First", desc: "Open your pasted link in a new tab to confirm the pin lands on your actual entrance gate, not behind the building." },
      { title: "Use Short Maps Share Links", desc: "Shorter URLs produce simpler QR grids that remain scannable even when printed small on invitation cards." },
      { title: "Pair With Event Calendar QR", desc: "On wedding invites, place a Location QR next to an Event QR for date + directions together." },
      { title: "Print at Least 2cm × 2cm", desc: "Ensure physical wedding cards or brochures keep the QR code at least 20mm wide for reliable focus." },
    ],
    faqs: [
      { q: "Can I enter latitude and longitude directly?", a: "Yes! Enter coordinates like 19.0760,72.8777 and HappyQR formats a universal Google Maps link automatically." },
      { q: "Does it work on Apple iPhones too?", a: "Yes. iPhones open the link in Safari or Google Maps seamlessly." },
      { q: "Can I style it with maroon and gold for wedding cards?", a: "Yes! Try our Maroon & Gold Wedding template in the Quick Templates bar above." },
      { q: "Are Location QR codes free?", a: "Yes, 100% free with no watermarks or expiration." },
    ],
    related: [
      { title: "Event Calendar QR Generator", href: "/event-qr-code-generator", desc: "Let guests save your event date & time to their calendar." },
      { title: "vCard Contact QR Generator", href: "/vcard-qr-code-generator", desc: "Share your full office address and phone number." },
      { title: "QR Code Size Guide for Printing", href: "/blog/qr-code-size-guide-for-printing", desc: "Learn minimum print sizes for invites, flyers, and banners." },
    ],
  },
  {
    slug: "event-qr-code-generator",
    title: "Event QR Code Generator — Add to Calendar (ICS) | HappyQR",
    description: "Create a free Event QR code in iCalendar (ICS) format. Let attendees save your event title, date, time, and venue to their phone calendar.",
    h1: "Event & Calendar QR Code Generator",
    badge: "iCalendar (ICS) Event",
    h1Subtitle: "Let attendees save your conference, wedding, or webinar directly to Google or Apple Calendar.",
    initialContentType: "event",
    intro1: "An <strong>Event QR Code</strong> encodes standard <code>VEVENT</code> (iCalendar) data containing your event title, start/end timestamps, and venue location. When scanned, smartphones prompt the user to add the event straight to their calendar with one tap.",
    intro2: "Ideal for posters, conference badges, wedding save-the-dates, college fests, and community workshops where you want zero friction between seeing a flyer and remembering the date.",
    steps: [
      { step: "01", title: "Enter Event Details", desc: "Fill in the event title, start date/time, end date/time, and venue." },
      { step: "02", title: "Style for Your Occasion", desc: "Select an Events & Wedding frame and customize the CTA text to 'SAVE THE DATE'." },
      { step: "03", title: "Export & Share", desc: "Download high-res PNG, SVG, or PDF for posters and digital invites." },
    ],
    practices: [
      { title: "Always Set Both Start and End Times", desc: "Calendar apps handle duration cleanly when both start and end timestamps are filled." },
      { title: "Keep Venue Names Clear", desc: "Include the hall name and city so reminders are actionable on the event day." },
      { title: "Test Calendar Import", desc: "Scan with your phone camera to confirm the date, time, and title populate accurately." },
      { title: "Use High-Resolution PDF for Posters", desc: "Poster prints stay crisp at any size when exported in SVG or PDF." },
    ],
    faqs: [
      { q: "Does this work with Google Calendar and Apple Calendar?", a: "Yes. Standard VEVENT format is supported natively by iOS Camera and modern Android QR scanners." },
      { q: "Can I use this for wedding invitations?", a: "Yes! Combine it with our Wedding & Events templates and 'SAVE THE DATE' frame." },
      { q: "Does the calendar QR code expire?", a: "No, all event details are encoded statically inside the QR code." },
      { q: "What if my event details change later?", a: "Since static QR codes store data directly in the pattern, you would generate a fresh QR if the date changes." },
    ],
    related: [
      { title: "Location Map QR Generator", href: "/location-qr-code-generator", desc: "Add turn-by-turn Google Maps directions to your venue." },
      { title: "Coupon Offer QR Generator", href: "/coupon-qr-code-generator", desc: "Issue scannable promo codes or entry passes." },
      { title: "Static vs Dynamic QR Codes", href: "/blog/static-vs-dynamic-qr-code", desc: "Understand when static QR codes are ideal for events." },
    ],
  },
  {
    slug: "app-store-qr-code-generator",
    title: "App Store QR Code Generator — Play Store & iOS | HappyQR",
    description: "Create a free App Store or Google Play QR code for app downloads. Add your app icon as a center logo and print on packaging or posters.",
    h1: "App Store & Play Store QR Generator",
    badge: "Mobile App Downloads",
    h1Subtitle: "Drive instant app installs from packaging, flyers, and desktop screens to Google Play or Apple App Store.",
    initialContentType: "app-store",
    intro1: "An <strong>App Store QR Code</strong> bridges desktop visitors, product packaging, and retail displays straight to your mobile app listing on Google Play Store or Apple App Store.",
    intro2: "Instead of forcing users to search your app name and risk downloading a lookalike, a direct store QR code takes them straight to the official install page.",
    steps: [
      { step: "01", title: "Select Store & Paste URL", desc: "Choose Google Play Store or Apple App Store and paste your official app listing URL." },
      { step: "02", title: "Embed Your App Icon", desc: "Upload your app icon in Section 4 so users recognize your brand immediately." },
      { step: "03", title: "Add 'GET THE APP' Frame", desc: "Set your CTA text and export PNG, SVG, or PDF." },
    ],
    practices: [
      { title: "Separate Android & iOS QR Codes on Print", desc: "Static QR codes point to one URL per code. Place both store QRs side-by-side or link to a smart landing page on your site." },
      { title: "Use Your App Icon as Center Logo", desc: "Branded app icons dramatically increase scan trust on product boxes." },
      { title: "Keep URL Clean", desc: "Strip extra tracking parameters if your print space is tiny so the QR grid stays sparse and fast." },
      { title: "Verify Store Region Availability", desc: "Ensure your app link resolves publicly without region blocks." },
    ],
    faqs: [
      { q: "Can one static QR detect iPhone vs Android automatically?", a: "Static QR codes encode a single URL. To auto-route by device, link the QR to a lightweight redirect page on your website, or print two labeled QR codes side by side." },
      { q: "Can I export at 4096px for large banners?", a: "Yes! HappyQR supports PNG exports up to 4096px plus infinite-scale SVG and PDF." },
      { q: "Is Error Correction Level H enabled with my app logo?", a: "Yes, HappyQR enforces Level H automatically whenever a logo is uploaded." },
      { q: "Does it cost anything?", a: "No, generating static App Store QR codes is completely free." },
    ],
    related: [
      { title: "QR Generator With Logo", href: "/qr-code-generator-with-logo", desc: "Customize logo size, padding, and corner radius." },
      { title: "URL QR Code Generator", href: "/url-qr-code-generator", desc: "Link to your app landing page or smart redirect." },
      { title: "Best QR Colours That Still Scan", href: "/blog/best-qr-code-colours-that-still-scan", desc: "Color & contrast rules for branded QR codes." },
    ],
  },
  {
    slug: "social-media-qr-code-generator",
    title: "Social Media QR Code Generator — Instagram, YouTube | HappyQR",
    description: "Create a free Social Media QR code for Instagram, YouTube, LinkedIn, or X. Grow followers from business cards, packaging, and storefronts.",
    h1: "Social Media QR Code Generator",
    badge: "Instagram · YouTube · LinkedIn · X",
    h1Subtitle: "Turn offline customers and event attendees into followers on Instagram, YouTube, LinkedIn, or X.",
    initialContentType: "social-media",
    initialFrameStyle: "follow-us-social",
    intro1: "A <strong>Social Media QR Code</strong> sends scanners straight to your Instagram handle, YouTube channel, LinkedIn profile, or X account with zero typing mistakes.",
    intro2: "Creators, cafés, boutiques, and speakers print Follow Us QR codes on unboxing inserts, table tents, slide decks, and booth banners to convert real-world impressions into long-term followers.",
    steps: [
      { step: "01", title: "Pick Platform & Handle", desc: "Choose Instagram, YouTube, LinkedIn, or X and enter your @username or full URL." },
      { step: "02", title: "Apply 'FOLLOW US' Frame", desc: "Customize the CTA text (e.g. 'FOLLOW @YOURBRAND') and pick a gradient preset." },
      { step: "03", title: "Export Print or Social Files", desc: "Download high-res PNG, SVG, or PDF." },
    ],
    practices: [
      { title: "Match Brand Colors With High Contrast", desc: "Use deep violet, berry, or indigo gradients on a crisp white quiet zone." },
      { title: "Spell Out the Handle in CTA", desc: "Adding your @handle or 'FOLLOW US' boosts scan rates by setting clear expectations." },
      { title: "Test Deep Linking", desc: "Scan on mobile to verify the URL opens your profile cleanly in the browser or native app." },
      { title: "Use SVG for Merchandise", desc: "Printing on stickers or tote bags? Export SVG so edges stay sharp." },
    ],
    faqs: [
      { q: "Do I need to enter the full URL or just my username?", a: "Either works! Type your @username (like @happyqr) and HappyQR builds the full platform URL automatically." },
      { q: "Can I customize the colors to match Instagram or YouTube?", a: "Yes, choose from 12 curated palettes, 8 gradient presets, or any custom hex color." },
      { q: "Will my Social QR code expire?", a: "Never. Static profile links stay active as long as your handle remains the same." },
      { q: "Can I add my profile photo or logo in the middle?", a: "Yes! Upload any PNG/JPG in Section 4 with automatic Level H error correction." },
    ],
    related: [
      { title: "WhatsApp QR Code Generator", href: "/whatsapp-qr-code-generator", desc: "Connect followers to your WhatsApp Business chat." },
      { title: "Google Review QR Generator", href: "/google-review-qr-code-generator", desc: "Collect 5-star Google reviews from happy fans." },
      { title: "QR Code Not Scanning? 7 Fixes", href: "/blog/qr-code-not-scanning-fixes", desc: "Troubleshoot contrast, size, and logo issues." },
    ],
  },
  {
    slug: "menu-qr-code-generator",
    title: "Restaurant Menu QR Code Generator — Café Standee | HappyQR",
    description: "Create a free digital Restaurant Menu QR code with a café table-tent frame. Link to your online menu or PDF without monthly fees.",
    h1: "Restaurant Menu QR Code Generator",
    badge: "Digital Menu & Table Tent",
    h1Subtitle: "Replace costly paper reprints with a scannable table-tent QR code linking to your digital or PDF menu.",
    initialContentType: "menu",
    initialTemplateId: "chai-wala-cafe",
    intro1: "A <strong>Restaurant Menu QR Code</strong> lets diners view your latest dishes, prices, and daily specials right on their phone. Pair it with HappyQR's built-in <strong>Chai & Café Menu</strong> template and table-tent frame for instant table readiness.",
    intro2: "Whether your menu is hosted on your website, Google Drive, or uploaded as a PDF on HappyQR, you can generate print-ready table stickers and acrylic standees in under a minute.",
    steps: [
      { step: "01", title: "Paste Menu URL (or Use PDF)", desc: "Enter your online menu link, or switch to PDF File to upload a menu PDF directly." },
      { step: "02", title: "Customize Table Tent Frame", desc: "Edit the CTA text to 'VIEW MENU', 'ORDER HERE', or 'TODAY'S SPECIALS'." },
      { step: "03", title: "Export Print-Ready PDF", desc: "Download PDF or SVG for laminated table tents and counter standees." },
    ],
    practices: [
      { title: "Ensure Mobile-Friendly Menu Pages", desc: "Make sure the linked menu loads fast on 4G and doesn't require pinch-zooming." },
      { title: "Keep Quiet Zone Generous", desc: "Warm cream or white backgrounds behind dark espresso modules scan cleanly in moody restaurant lighting." },
      { title: "Pair With a WiFi QR Code", desc: "Place a WiFi QR code beside your menu QR so guests without strong cellular signal can browse easily." },
      { title: "Laminate or Acrylic-Mount", desc: "Matte lamination prevents overhead lights from glaring off the QR code surface." },
    ],
    faqs: [
      { q: "What if I only have a PDF of my menu?", a: "Switch to the 'PDF File' tab in Section 1 to upload your PDF and generate a hosted link automatically." },
      { q: "Are there monthly subscription fees for menu scans?", a: "No! Static menu QR codes on HappyQR have zero per-scan limits or monthly fees." },
      { q: "Why should I avoid glossy lamination?", a: "Glossy plastic reflects overhead cafe lights into phone cameras, slowing down scans. Matte finish scans much faster." },
      { q: "Can I add my café logo to the center?", a: "Yes, upload your logo in Section 4 and HappyQR enforces Error Correction Level H." },
    ],
    related: [
      { title: "PDF QR Code Generator", href: "/pdf-qr-code-generator", desc: "Upload a PDF menu and host it directly." },
      { title: "WiFi QR Code Generator", href: "/wifi-qr-code-generator", desc: "Share guest WiFi passwords at every table." },
      { title: "Restaurant Menu QR Guide", href: "/blog/restaurant-menu-qr-code-guide", desc: "Best practices for café & restaurant table QR codes." },
    ],
  },
  {
    slug: "coupon-qr-code-generator",
    title: "Coupon QR Code Generator — Promo & Discount | HappyQR",
    description: "Create a free Coupon QR code for retail discounts, festive Diwali offers, and loyalty perks. Includes Sale & Festival frames.",
    h1: "Coupon & Offer QR Code Generator",
    badge: "Discounts & Festive Offers",
    h1Subtitle: "Share scannable discount codes, festival vouchers, and store-wide promos with eye-catching Sale frames.",
    initialContentType: "coupon",
    initialFrameStyle: "ticket-coupon",
    intro1: "A <strong>Coupon QR Code</strong> turns flyers, shopping bags, and social posts into trackable promotional vouchers. Encode your promo code and offer terms so cashiers or customers can view it instantly.",
    intro2: "HappyQR includes dedicated <strong>Sale & Offers</strong> frames and festive templates like <em>Diwali Festive Sale</em> and <em>Flash Sale Tag</em> with editable CTA banners.",
    steps: [
      { step: "01", title: "Enter Coupon Code & Offer", desc: "Type your discount code (e.g. DIWALI20) and offer description." },
      { step: "02", title: "Pick a Sale Frame", desc: "Choose Coupon Ticket, Price Tag, or Sticker frames and customize the CTA text." },
      { step: "03", title: "Print on Flyers or Bags", desc: "Export PNG, SVG, or PDF for packaging inserts and storefront posters." },
    ],
    practices: [
      { title: "Put the Offer Value in the CTA", desc: "CTAs like '20% OFF' or 'CLAIM OFFER' outperform generic 'SCAN ME' on retail promos." },
      { title: "Use High-Contrast Reds or Maroons", desc: "Deep crimson (#991B1B) on white maintains strong contrast while signaling urgency." },
      { title: "Pair With Bulk Generator for Unique Codes", desc: "Need 100 unique voucher codes? Switch to Bulk Generate to create them all at once." },
      { title: "Verify Self-Scan Before Printing", desc: "Check that the green self-scan verification passes before sending flyers to print." },
    ],
    faqs: [
      { q: "Can I link a coupon QR to my checkout URL instead?", a: "Yes! Switch to URL mode and paste your store link with ?discount=CODE appended." },
      { q: "Can I generate 50 unique coupon QRs at once?", a: "Yes, use the Bulk Generate tab on the homepage to batch-create up to 100 codes." },
      { q: "Do Coupon QR codes work offline?", a: "When encoded as coupon text, scanning displays the promo code and offer immediately without internet." },
      { q: "Are Sale frames included for free?", a: "Yes, all 45+ frames and 24 templates are free to use and export." },
    ],
    related: [
      { title: "Bulk QR Code Generator", href: "/bulk-qr-code-generator", desc: "Generate up to 100 unique coupon QR codes at once." },
      { title: "Templates Gallery", href: "/templates", desc: "Browse Diwali, Flash Sale, and Retail templates." },
      { title: "Best QR Colours That Still Scan", href: "/blog/best-qr-code-colours-that-still-scan", desc: "Keep festive colors crisp and scannable." },
    ],
  },
];

const appDir = path.join(__dirname, "..", "src", "app");

for (const p of pages) {
  const dir = path.join(appDir, p.slug);
  fs.mkdirSync(dir, { recursive: true });
  const content = `import type { Metadata } from "next";
import LandingPageTemplate from "@/components/LandingPageTemplate";

export const metadata: Metadata = {
  title: ${JSON.stringify(p.title)},
  description: ${JSON.stringify(p.description)},
  alternates: { canonical: "https://happyqr.io/${p.slug}" },
  openGraph: {
    title: ${JSON.stringify(p.title)},
    description: ${JSON.stringify(p.description)},
    url: "https://happyqr.io/${p.slug}",
    type: "website",
    images: [{ url: "https://happyqr.io/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: ${JSON.stringify(p.title)},
    description: ${JSON.stringify(p.description)},
    images: ["https://happyqr.io/og-image.png"],
  },
};

export default function Page() {
  return (
    <LandingPageTemplate
      slug=${JSON.stringify(p.slug)}
      badge=${JSON.stringify(p.badge)}
      h1=${JSON.stringify(p.h1)}
      h1Subtitle=${JSON.stringify(p.h1Subtitle)}
      initialContentType=${JSON.stringify(p.initialContentType)}
      ${p.initialFrameStyle ? `initialFrameStyle=${JSON.stringify(p.initialFrameStyle)}` : ""}
      ${p.initialTemplateId ? `initialTemplateId=${JSON.stringify(p.initialTemplateId)}` : ""}
      introContent={
        <div>
          <p style={{ marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: ${JSON.stringify(p.intro1)} }} />
          <p style={{ marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: ${JSON.stringify(p.intro2)} }} />
        </div>
      }
      stepGuide={${JSON.stringify(p.steps, null, 2)}}
      bestPractices={${JSON.stringify(p.practices, null, 2)}}
      faqs={${JSON.stringify(p.faqs, null, 2)}}
      relatedPages={${JSON.stringify(p.related, null, 2)}}
    />
  );
}
`;
  fs.writeFileSync(path.join(dir, "page.tsx"), content, "utf8");
  console.log("✓ Created", p.slug);
}

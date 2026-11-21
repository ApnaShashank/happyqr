const fs = require('fs');
const path = require('path');

const appDir = path.join(__dirname, '..', 'src', 'app');

const pages = [
  {
    slug: 'wifi-qr-code-generator',
    badge: 'WiFi QR Code Generator',
    title: 'WiFi QR Code Generator — Free & No Watermark | HappyQR',
    description: 'Create free WiFi QR codes to connect guests instantly without typing complex passwords. Supports WPA, WPA2, WPA3 & WEP security. Download vector SVG or HD PNG.',
    h1: 'Free WiFi QR Code Generator',
    h1Subtitle: 'Create high-contrast WiFi QR codes for homes, cafes, and offices. Guests scan to connect instantly without typing passwords.',
    initialContentType: 'wifi',
    initialOpenSection: 'content',
    isBulk: false,
    introContent: `
      <p style="margin-bottom: 16px;">
        A <strong>WiFi QR Code</strong> allows smartphones, tablets, and laptops to connect directly to a wireless network by scanning a printed or digital code with their device camera. There is no need to manually enter lengthy network identifiers (SSID) or cumbersome alphanumeric passwords.
      </p>
      <p style="margin-bottom: 16px;">
        HappyQR automatically structures your network credentials using the universal <code>WIFI:T:WPA;S:MyNetwork;P:MyPassword;;</code> protocol standard. This protocol is natively supported by iOS (iPhone & iPad) and Android without requiring third-party scanning applications.
      </p>
      <p>
        Because all connection information is encoded statically into the physical QR matrix, your WiFi credentials are never uploaded or stored on an external server. The QR code never expires as long as your network SSID and password remain unchanged.
      </p>
    `,
    stepGuide: [
      {
        step: '01',
        title: 'Enter Network Details',
        desc: 'Input your exact WiFi network name (SSID), select your encryption security standard (WPA/WPA2/WPA3 or WEP), and type your network password.',
      },
      {
        step: '02',
        title: 'Customize Frame & Label',
        desc: 'Add a helpful label like "Scan for Free WiFi" or choose a banner frame in Section 5 so guests instantly recognize how to connect.',
      },
      {
        step: '03',
        title: 'Download Vector SVG or PNG',
        desc: 'Export a crystal-clear vector SVG for table tents and counter signs, or an HD PNG (up to 2048px) for digital displays.',
      },
    ],
    bestPractices: [
      {
        title: 'Ensure High Quiet-Zone Contrast',
        desc: 'Always print your WiFi QR code on a solid white background with dark modules. Inverted colors or low contrast slow down camera autofocus.',
      },
      {
        title: 'Check SSID Exact Casing',
        desc: 'WiFi network names are case-sensitive. Verify spaces and capitalization to ensure seamless one-tap connection.',
      },
      {
        title: 'Display at Convenient Height',
        desc: 'Position your QR sign between 3 to 5 feet (0.9 to 1.5m) from the floor on reception counters or dining tables for effortless guest scanning.',
      },
    ],
    faqs: [
      {
        q: 'Do guests need a special app to scan the WiFi QR code?',
        a: 'No. Modern iPhone and Android cameras recognize WiFi QR codes natively. Scanning automatically prompts the user with "Join [Network Name]?" with a single tap.',
      },
      {
        q: 'Is my WiFi password stored on your server?',
        a: 'No. HappyQR encodes all WiFi data directly into the client-side SVG/PNG image. We do not store or transmit your network credentials to any backend database.',
      },
      {
        q: 'What happens if I change my WiFi password later?',
        a: 'Because static QR codes encode data permanently, changing your router password means you will need to generate a new QR code with the updated credentials.',
      },
      {
        q: 'Can I generate a WiFi QR code for hidden networks?',
        a: 'Yes. You can encode hidden SSIDs. The device will search for and connect to the specified network even if broadcasting is disabled.',
      },
    ],
    relatedPages: [
      {
        title: 'vCard QR Code Generator',
        href: '/vcard-qr-code-generator',
        desc: 'Share contact information, phone numbers, and business details with one scan.',
      },
      {
        title: 'URL QR Code Generator',
        href: '/url-qr-code-generator',
        desc: 'Direct visitors to your website, landing page, or online restaurant menu.',
      },
      {
        title: 'Bulk QR Code Generator',
        href: '/bulk-qr-code-generator',
        desc: 'Generate up to 100 QR codes simultaneously for multi-location campaigns.',
      },
    ],
  },
  {
    slug: 'vcard-qr-code-generator',
    badge: 'vCard QR Code Generator',
    title: 'vCard QR Code Generator — Digital Business Card | HappyQR',
    description: 'Generate free vCard contact QR codes for digital business cards. Allow clients to save your name, phone, email & company in one tap. No watermark.',
    h1: 'Free vCard QR Code Generator',
    h1Subtitle: 'Turn your contact details into a digital business card. Scanning saves your full contact profile directly to Apple Contacts or Google Contacts.',
    initialContentType: 'vcard',
    initialOpenSection: 'content',
    isBulk: false,
    introContent: `
      <p style="margin-bottom: 16px;">
        A <strong>vCard QR Code</strong> encodes an electronic virtual business card (VCF standard) into an instantly readable matrix. When scanned by a smartphone, the device automatically prompts to "Create New Contact" or "Add to Contacts", pre-filling name, phone numbers, email addresses, job title, company, and website URL.
      </p>
      <p style="margin-bottom: 16px;">
        Traditional paper business cards often end up lost or discarded. A vCard QR code printed on physical cards, badges, presentation slides, or email signatures ensures frictionless contact capture with zero manual typing errors.
      </p>
      <p>
        HappyQR structures all contact data using the universal <code>vCard 3.0</code> standard, ensuring 100% cross-platform compatibility across iOS, Android, macOS, and Windows.
      </p>
    `,
    stepGuide: [
      {
        step: '01',
        title: 'Fill Contact Fields',
        desc: 'Enter your first name, last name, mobile phone number, email address, organization/company, and official website URL.',
      },
      {
        step: '02',
        title: 'Add Your Company Logo',
        desc: 'Upload your brand avatar or company emblem in Section 4. Error Correction Level H ensures the QR remains scannable.',
      },
      {
        step: '03',
        title: 'Export for Print or Digital',
        desc: 'Download scalable vector SVG for commercial printing on matte business cards, or 2048px PNG for digital resumes.',
      },
    ],
    bestPractices: [
      {
        title: 'Keep Information Essential',
        desc: 'More text creates a denser QR pattern. Keep your vCard to primary phone, email, and website for maximum scanning speed.',
      },
      {
        title: 'Minimum Print Size 1.25 x 1.25 inches',
        desc: 'Because vCards contain more data bytes than short URLs, print at no smaller than 32 x 32 mm (1.25 inches) for crisp camera readability.',
      },
      {
        title: 'Use High Contrast',
        desc: 'Always ensure your QR modules contrast strongly against the card background. Dark violet or black on pure white gives optimal results.',
      },
    ],
    faqs: [
      {
        q: 'Does a vCard QR code work offline?',
        a: 'Yes! All contact information is embedded directly inside the code itself. The recipient does not need an active internet connection to save your contact card.',
      },
      {
        q: 'Does scanning overwrite existing contacts?',
        a: 'No. The operating system prompts the user to either create a new contact or update an existing entry without overwriting other records.',
      },
      {
        q: 'Can I add my profile picture to the QR code?',
        a: 'Yes. In Section 4 (Logo & Background), you can embed your personal photo or company logo right at the center of the QR design.',
      },
      {
        q: 'Are there any limits on scans?',
        a: 'None. Because HappyQR creates static vCards with no redirect server, the code can be scanned an unlimited number of times forever.',
      },
    ],
    relatedPages: [
      {
        title: 'WiFi QR Code Generator',
        href: '/wifi-qr-code-generator',
        desc: 'Share wireless network access with visitors and clients in one tap.',
      },
      {
        title: 'URL QR Code Generator',
        href: '/url-qr-code-generator',
        desc: 'Link directly to your portfolio, LinkedIn profile, or booking page.',
      },
      {
        title: 'QR Code Generator with Logo',
        href: '/qr-code-generator-with-logo',
        desc: 'Embed your custom brand logo with automatic error correction recovery.',
      },
    ],
  },
  {
    slug: 'url-qr-code-generator',
    badge: 'URL & Website QR Generator',
    title: 'URL QR Code Generator — Link to Any Website | HappyQR',
    description: 'Generate free URL QR codes for websites, landing pages, menus & social media. Download high-resolution PNG & vector SVG. No watermarks, never expires.',
    h1: 'Free URL & Website QR Code Generator',
    h1Subtitle: 'Direct customers and visitors straight to your website, product page, online portfolio, or digital menu with a quick camera scan.',
    initialContentType: 'url',
    initialOpenSection: 'content',
    isBulk: false,
    introContent: `
      <p style="margin-bottom: 16px;">
        A <strong>URL QR Code</strong> is the most widely utilized format worldwide. When scanned by any smartphone camera, it immediately opens the embedded webpage link in the default browser without requiring the user to type a web address.
      </p>
      <p style="margin-bottom: 16px;">
        HappyQR creates static URL QR codes that link directly to your destination. There are no intermediary advertising redirects, no tracking delays, and zero expiration dates. Your codes remain live permanently as long as the destination URL remains active.
      </p>
      <p>
        Whether you are printing packaging labels, conference posters, restaurant table tents, or vehicle wraps, our vector SVG and high-resolution PNG exports guarantee flawless scanning.
      </p>
    `,
    stepGuide: [
      {
        step: '01',
        title: 'Paste Destination Link',
        desc: 'Enter any valid website URL (e.g. https://yourbrand.com/menu) into the Link input field.',
      },
      {
        step: '02',
        title: 'Customize Appearance',
        desc: 'Select module shapes, custom corner styles, and brand colors or gradients that match your visual identity.',
      },
      {
        step: '03',
        title: 'Download Vector or PNG',
        desc: 'Export scalable vector SVG for commercial printing or high-density PNG up to 2048px.',
      },
    ],
    bestPractices: [
      {
        title: 'Use HTTPS Links',
        desc: 'Always use secure https:// URLs to prevent browser security warnings from appearing during mobile scanning.',
      },
      {
        title: 'Maintain Quiet Zone Margin',
        desc: 'Keep at least 4 modules of quiet space around the outer border so camera scanners can detect the finder eye squares.',
      },
      {
        title: 'Optimize Mobile Landing Page',
        desc: 'Ensure the destination webpage loads fast and is fully responsive on mobile screens for the best visitor conversion.',
      },
    ],
    faqs: [
      {
        q: 'Do your URL QR codes ever expire?',
        a: 'Never. HappyQR generates static QR codes where the URL is encoded directly into the pixel matrix. They work forever without any recurring fees.',
      },
      {
        q: 'Can I link to social media profiles or YouTube videos?',
        a: 'Yes. You can paste links to Instagram, TikTok, YouTube, LinkedIn, Spotify, Google Maps locations, or any web URL.',
      },
      {
        q: 'Is there a scan limit on free URL QR codes?',
        a: 'There are zero scan limits. Your generated QR code can be scanned millions of times with zero restrictions.',
      },
      {
        q: 'What is the best format for physical printing?',
        a: 'SVG (Scalable Vector Graphics) is the gold standard for print. It scales infinitely to billboards, banners, and brochures without pixelation.',
      },
    ],
    relatedPages: [
      {
        title: 'Bulk QR Code Generator',
        href: '/bulk-qr-code-generator',
        desc: 'Generate up to 100 URL QR codes simultaneously from a spreadsheet or list.',
      },
      {
        title: 'QR Code Generator with Logo',
        href: '/qr-code-generator-with-logo',
        desc: 'Embed your company logo at the center with adjustable padding and radius.',
      },
      {
        title: 'PDF QR Code Generator',
        href: '/pdf-qr-code-generator',
        desc: 'Host and share downloadable PDF documents and menus via QR code.',
      },
    ],
  },
  {
    slug: 'pdf-qr-code-generator',
    badge: 'PDF Document QR Generator',
    title: 'PDF QR Code Generator — Share Menus & Docs | HappyQR',
    description: 'Upload and convert PDF files into scannable QR codes. Perfect for restaurant menus, catalogs, manuals & flyers. Download free SVG or PNG.',
    h1: 'Free PDF QR Code Generator',
    h1Subtitle: 'Upload PDF documents, restaurant menus, product catalogs, and brochures to create instant scannable links for mobile readers.',
    initialContentType: 'pdf',
    initialOpenSection: 'content',
    isBulk: false,
    introContent: `
      <p style="margin-bottom: 16px;">
        A <strong>PDF QR Code</strong> gives customers and clients instant mobile access to menus, brochures, product manuals, real estate listings, and event programs without needing to download large email attachments or distribute paper printouts.
      </p>
      <p style="margin-bottom: 16px;">
        With HappyQR, you can upload your PDF document directly to auto-host it in the cloud. We generate a clean, shareable link encoded directly into a high-resolution QR code that opens instantly in mobile browsers.
      </p>
      <p>
        Save thousands of dollars on paper reprinting costs. Simply update your digital PDF while keeping your physical QR code signs, table displays, and posters unchanged.
      </p>
    `,
    stepGuide: [
      {
        step: '01',
        title: 'Upload Your PDF File',
        desc: 'Select your PDF document (menus, user manuals, brochures). HappyQR securely hosts your file online.',
      },
      {
        step: '02',
        title: 'Style With Custom Frame',
        desc: 'Select a "Menu" or "Scan to View" frame banner in Section 5 with your brand colors to encourage scans.',
      },
      {
        step: '03',
        title: 'Download and Display',
        desc: 'Download in print-ready vector SVG or 300 DPI PNG to print on table tents, counter cards, or packaging.',
      },
    ],
    bestPractices: [
      {
        title: 'Compress PDFs Before Uploading',
        desc: 'Keep your PDF file size under 5MB for lightning-fast loading over mobile cellular networks.',
      },
      {
        title: 'Include Clear Call to Action',
        desc: 'Add a visible callout like "Scan for Digital Menu" or "Scan for Catalog" next to the code so visitors know what to expect.',
      },
      {
        title: 'Test Across Multiple Devices',
        desc: 'Scan the code with both iPhone Safari and Android Chrome to verify fast rendering before printing 500 copies.',
      },
    ],
    faqs: [
      {
        q: 'How do users view the PDF when scanning?',
        a: 'Scanning opens the document in the phone default mobile browser (Safari, Chrome, Samsung Internet) with an immediate view and download option.',
      },
      {
        q: 'Is there a limit on how many people can view my PDF?',
        a: 'No. Your hosted PDF link can be accessed and downloaded by unlimited visitors without bandwidth throttling.',
      },
      {
        q: 'What types of documents work best with PDF QR codes?',
        a: 'Restaurant menus, wine lists, event schedules, product instruction manuals, real estate floor plans, and company whitepapers.',
      },
      {
        q: 'Can I add my restaurant logo to the QR code?',
        a: 'Yes. In Section 4 (Logo & Background), you can upload any square or circular logo to center inside the code.',
      },
    ],
    relatedPages: [
      {
        title: 'URL QR Code Generator',
        href: '/url-qr-code-generator',
        desc: 'Direct scans directly to your primary website or online ordering system.',
      },
      {
        title: 'Audio QR Code Generator',
        href: '/audio-qr-code-generator',
        desc: 'Upload audio files and podcast tracks to create playable sound QR codes.',
      },
      {
        title: 'QR Code Generator with Logo',
        href: '/qr-code-generator-with-logo',
        desc: 'Design custom branded QR codes with high error correction recovery.',
      },
    ],
  },
  {
    slug: 'email-qr-code-generator',
    badge: 'Email QR Code Generator',
    title: 'Email QR Code Generator — Pre-filled Inquiries | HappyQR',
    description: 'Generate free Email QR codes with pre-filled recipient address, subject line & body message. One scan launches default mail client. Free SVG & PNG.',
    h1: 'Free Email QR Code Generator',
    h1Subtitle: 'Let customers contact support, request sales quotes, or RSVP to events with pre-filled email recipient, subject, and body text.',
    initialContentType: 'email',
    initialOpenSection: 'content',
    isBulk: false,
    introContent: `
      <p style="margin-bottom: 16px;">
        An <strong>Email QR Code</strong> automatically triggers the smartphone default email application (Apple Mail, Gmail, Outlook) with your designated destination email address, pre-filled subject line, and initial message body.
      </p>
      <p style="margin-bottom: 16px;">
        By eliminating manual typing of email addresses and reference codes, you remove customer friction. Clients scanning your code simply tap "Send", dramatically improving customer feedback rates, support inquiries, and lead generation.
      </p>
      <p>
        HappyQR encodes all email parameters using the standard <code>mailto:</code> URI scheme, ensuring universal compatibility across every major operating system without requiring specialized software.
      </p>
    `,
    stepGuide: [
      {
        step: '01',
        title: 'Enter Email Details',
        desc: 'Provide your recipient email address, subject line (e.g. "Order Inquiry #123"), and optional message template.',
      },
      {
        step: '02',
        title: 'Select Brand Colors',
        desc: 'Pick your preferred module shape and corner style to match your corporate communication standards.',
      },
      {
        step: '03',
        title: 'Download & Embed',
        desc: 'Download your code as a vector SVG or high-resolution PNG for email newsletters, print receipts, and flyers.',
      },
    ],
    bestPractices: [
      {
        title: 'Include Contextual Subject Lines',
        desc: 'Use specific subject lines like "Quote Request — Billboard Campaign" so your team can route incoming emails quickly.',
      },
      {
        title: 'Double-Check Address Accuracy',
        desc: 'Carefully verify your recipient email spelling. Since codes are static, typos cannot be edited after printing.',
      },
      {
        title: 'Add a Helpful Frame Callout',
        desc: 'Use frames with text like "Email Support" or "Send Message" to let customers know the exact scan action.',
      },
    ],
    faqs: [
      {
        q: 'Which email client opens when the code is scanned?',
        a: 'The user default email application opens automatically (Apple Mail on iPhone, Gmail on Android, or Outlook if set as default).',
      },
      {
        q: 'Can the user edit the email text before sending?',
        a: 'Yes. The pre-filled subject and body appear in their draft window, allowing them to add custom notes before tapping send.',
      },
      {
        q: 'Is there a limit on message length?',
        a: 'The mailto standard easily supports up to 300 characters of subject and body text without creating an overly dense QR pattern.',
      },
      {
        q: 'Can I add multiple recipient email addresses?',
        a: 'Yes. You can separate multiple email addresses with a comma in the recipient field to notify several team members at once.',
      },
    ],
    relatedPages: [
      {
        title: 'Phone Number QR Code Generator',
        href: '/phone-qr-code-generator',
        desc: 'Let clients dial your support hotline or sales phone number in one tap.',
      },
      {
        title: 'vCard QR Code Generator',
        href: '/vcard-qr-code-generator',
        desc: 'Share complete contact cards with name, title, email, and phone numbers.',
      },
      {
        title: 'URL QR Code Generator',
        href: '/url-qr-code-generator',
        desc: 'Direct customers straight to your web contact form or help desk portal.',
      },
    ],
  },
  {
    slug: 'phone-qr-code-generator',
    badge: 'Phone Number QR Code Generator',
    title: 'Phone Number QR Code Generator — One-Tap Dial | HappyQR',
    description: 'Create free Phone QR codes that dial customer support, sales lines & hotlines with one tap. No typing errors. Free vector SVG & HD PNG download.',
    h1: 'Free Phone Number QR Code Generator',
    h1Subtitle: 'Enable instantaneous one-tap calling for customer service, emergency dispatch, booking lines, and sales inquiries.',
    initialContentType: 'phone',
    initialOpenSection: 'content',
    isBulk: false,
    introContent: `
      <p style="margin-bottom: 16px;">
        A <strong>Phone Number QR Code</strong> encodes a direct telephone dialer link using the international <code>tel:</code> standard. When scanned, the smartphone opens the phone dialer with your exact number pre-populated, ready for the user to confirm the call with a single tap.
      </p>
      <p style="margin-bottom: 16px;">
        Prevent missed leads caused by mistyped phone numbers on billboards, brochures, product packaging, and restaurant flyers. Customers never have to memorize or manually transcribe phone numbers again.
      </p>
      <p>
        HappyQR allows you to generate completely free, high-resolution phone QR codes with custom colors, frames, and vector SVG exports for large-scale outdoor advertising.
      </p>
    `,
    stepGuide: [
      {
        step: '01',
        title: 'Enter Phone Number',
        desc: 'Type your phone number including the country code (e.g. +1 555 123 4567) to ensure worldwide compatibility.',
      },
      {
        step: '02',
        title: 'Add "Call Now" Frame',
        desc: 'Select a phone bezel or banner frame with custom callout text like "Call Sales Now" in Section 5.',
      },
      {
        step: '03',
        title: 'Download Vector or PNG',
        desc: 'Export scalable SVG for vehicle graphics and yard signs, or high-res PNG for flyers and stickers.',
      },
    ],
    bestPractices: [
      {
        title: 'Always Include Country Code',
        desc: 'Format phone numbers with international prefixes (+1 for USA, +44 for UK, +91 for India) so mobile roamer devices can connect.',
      },
      {
        title: 'Verify Phone Line Availability',
        desc: 'Ensure your phone line is monitored during the hours your advertising is displayed to capture incoming caller leads.',
      },
      {
        title: 'Maintain Minimum Print Size',
        desc: 'Because phone numbers are short, the QR matrix is light and scans rapidly even at compact sizes down to 25 x 25 mm.',
      },
    ],
    faqs: [
      {
        q: 'Does scanning automatically place the phone call?',
        a: 'For security reasons, iOS and Android prompt the user with "Call [Phone Number]?" so the customer confirms the call with one tap.',
      },
      {
        q: 'Can I use toll-free numbers or extensions?',
        a: 'Yes! Standard toll-free numbers (e.g. 1-800) work seamlessly. Some phone systems also support commas for extension pauses.',
      },
      {
        q: 'Do phone QR codes cost money to use?',
        a: 'Generating and using the QR code on HappyQR is 100% free with no watermarks. Standard telephone carrier charges apply to the caller as usual.',
      },
      {
        q: 'Can I print this on company vehicles and storefronts?',
        a: 'Yes. Download our vector SVG export and hand it to your signage printer for razor-sharp vinyl cutouts and window decals.',
      },
    ],
    relatedPages: [
      {
        title: 'Email QR Code Generator',
        href: '/email-qr-code-generator',
        desc: 'Create pre-addressed emails with custom subject lines for customer support.',
      },
      {
        title: 'vCard QR Code Generator',
        href: '/vcard-qr-code-generator',
        desc: 'Share complete business profiles including phone, mobile, and office numbers.',
      },
      {
        title: 'URL QR Code Generator',
        href: '/url-qr-code-generator',
        desc: 'Link to your appointment scheduling calendar or customer portal.',
      },
    ],
  },
  {
    slug: 'text-qr-code-generator',
    badge: 'Plain Text QR Code Generator',
    title: 'Text QR Code Generator — Encode Offline Notes | HappyQR',
    description: 'Encode alphanumeric text, serial keys, promo codes & instructions into offline plain text QR codes. 100% free, no watermarks, vector SVG download.',
    h1: 'Free Plain Text QR Code Generator',
    h1Subtitle: 'Encode serial numbers, WiFi passwords, secret notes, promotional voucher codes, and product instructions into instantly readable offline text.',
    initialContentType: 'text',
    initialOpenSection: 'content',
    isBulk: false,
    introContent: `
      <p style="margin-bottom: 16px;">
        A <strong>Plain Text QR Code</strong> directly encodes raw alphanumeric characters into the optical matrix. Unlike URL QR codes that require web connectivity to load an online page, a plain text code is read and displayed on screen 100% offline.
      </p>
      <p style="margin-bottom: 16px;">
        Plain text codes are extensively used for manufacturing part tracking, warehouse inventory labels, software activation keys, scavenger hunt clues, and offline product documentation.
      </p>
      <p>
        HappyQR lets you customize shapes, corner styles, and colors while keeping your text matrix readable by any industrial barcode imager or smartphone camera scanner.
      </p>
    `,
    stepGuide: [
      {
        step: '01',
        title: 'Type or Paste Text',
        desc: 'Input your message, serial number, voucher code, or instructions into the text area.',
      },
      {
        step: '02',
        title: 'Customize Design',
        desc: 'Pick your module shapes, corner eyes, and brand colors or gradients in Sections 2 and 3.',
      },
      {
        step: '03',
        title: 'Download Free SVG / PNG',
        desc: 'Export high-definition PNG up to 2048px or vector SVG for inventory stickers and product labels.',
      },
    ],
    bestPractices: [
      {
        title: 'Keep Text Under 300 Characters',
        desc: 'Shorter text keeps the QR grid cleaner and faster to read. For very long documents, consider using our PDF QR code generator instead.',
      },
      {
        title: 'Choose High Error Correction (H)',
        desc: 'If labels are exposed to dirt, grease, or warehouse wear-and-tear, use Error Correction Level H for 30% damage tolerance.',
      },
      {
        title: 'Verify Scanner Support',
        desc: 'Virtually all handheld barcode scanners and phone camera apps display plain text in an on-screen dialog immediately upon scanning.',
      },
    ],
    faqs: [
      {
        q: 'Does a plain text QR code require internet access to read?',
        a: 'No. The entire message is encoded into the pattern. Anyone can read it in remote locations with zero cellular reception or internet.',
      },
      {
        q: 'Can I encode special characters and emojis?',
        a: 'Yes. HappyQR supports UTF-8 character encoding, including accents, non-Latin alphabets, and common emojis.',
      },
      {
        q: 'Can the text be edited after downloading?',
        a: 'Static QR codes permanently encode data. If you need to change your text, generate a new code in seconds on HappyQR for free.',
      },
      {
        q: 'How many characters can I encode?',
        a: 'Standard QR codes can technically hold up to 4,000 characters, though we recommend keeping text under 500 characters for optimal camera focus speed.',
      },
    ],
    relatedPages: [
      {
        title: 'URL QR Code Generator',
        href: '/url-qr-code-generator',
        desc: 'Convert any web address into an instant mobile website link.',
      },
      {
        title: 'Bulk QR Code Generator',
        href: '/bulk-qr-code-generator',
        desc: 'Generate up to 100 serial codes or plain text blocks simultaneously.',
      },
      {
        title: 'PDF QR Code Generator',
        href: '/pdf-qr-code-generator',
        desc: 'Host and share lengthy documents and multi-page manuals online.',
      },
    ],
  },
  {
    slug: 'audio-qr-code-generator',
    badge: 'Audio & Music QR Generator',
    title: 'Audio QR Code Generator — Play Songs & Podcasts | HappyQR',
    description: 'Upload MP3, WAV or audio files to create streaming audio QR codes. Great for museum audio guides, podcasts & musicians. Free SVG & PNG download.',
    h1: 'Free Audio & Music QR Code Generator',
    h1Subtitle: 'Upload sound clips, voice notes, museum audio guides, and music tracks to create instant playback QR codes for mobile listeners.',
    initialContentType: 'audio',
    initialOpenSection: 'content',
    isBulk: false,
    introContent: `
      <p style="margin-bottom: 16px;">
        An <strong>Audio QR Code</strong> enables listeners to stream music tracks, spoken museum tour guides, language learning pronunciations, real estate audio walkthroughs, and personal voice notes with a simple camera scan.
      </p>
      <p style="margin-bottom: 16px;">
        HappyQR allows you to upload standard audio recordings (MP3, WAV, AAC). We host your audio file securely in the cloud and generate an interactive QR code that launches a clean, mobile-optimized audio player directly in the browser.
      </p>
      <p>
        No need for visitors to download proprietary museum guide apps or search complex URLs. A quick scan immediately begins audio playback on their personal headphones.
      </p>
    `,
    stepGuide: [
      {
        step: '01',
        title: 'Upload Audio Track',
        desc: 'Choose your MP3 or audio recording. HappyQR automatically uploads and hosts your track online.',
      },
      {
        step: '02',
        title: 'Style With Music Frames',
        desc: 'Choose a stylish headphones or soundwave frame from Section 5 and match your event visual theme.',
      },
      {
        step: '03',
        title: 'Export for Print Signs',
        desc: 'Download scalable vector SVG for exhibit signage and gallery wall placards, or 300 DPI PNG.',
      },
    ],
    bestPractices: [
      {
        title: 'Use High-Quality MP3 Compression',
        desc: 'Encode audio files at 128kbps or 192kbps MP3 to achieve crystal-clear voice clarity while minimizing mobile loading times.',
      },
      {
        title: 'Display Headphone Friendly Signs',
        desc: 'Include a small headphone icon or "Scan to Listen" notice on museum displays to prompt visitors to plug in earphones.',
      },
      {
        title: 'Place at Eye Level',
        desc: 'Mount gallery plaques between 4.5 to 5 feet high so visitors can scan comfortably without bending down in crowded rooms.',
      },
    ],
    faqs: [
      {
        q: 'Do listeners need a special music app to play the audio?',
        a: 'No. The audio plays directly in their smartphone browser (Safari or Chrome) with standard play, pause, and volume controls.',
      },
      {
        q: 'Can I use this for museum and art gallery tours?',
        a: 'Yes! Audio QR codes are the industry standard for modern self-guided museum tours, historic monuments, and botanical gardens.',
      },
      {
        q: 'What audio file formats are supported?',
        a: 'We support MP3, WAV, M4A, and AAC audio files.',
      },
      {
        q: 'Can musicians use this to promote new singles?',
        a: 'Absolutely. Print audio QR codes on concert posters, band stickers, and album liner notes for instant mobile track previews.',
      },
    ],
    relatedPages: [
      {
        title: 'PDF QR Code Generator',
        href: '/pdf-qr-code-generator',
        desc: 'Share exhibition brochures and artist catalogs alongside audio guides.',
      },
      {
        title: 'URL QR Code Generator',
        href: '/url-qr-code-generator',
        desc: 'Link directly to your Spotify artist profile, Apple Music, or SoundCloud.',
      },
      {
        title: 'QR Code Generator with Logo',
        href: '/qr-code-generator-with-logo',
        desc: 'Embed your band or museum logo inside the central quiet zone.',
      },
    ],
  },
  {
    slug: 'bulk-qr-code-generator',
    badge: 'Bulk QR Code Generator',
    title: 'Bulk QR Code Generator — 100 Codes in 1 Click | HappyQR',
    description: 'Generate up to 100 QR codes in parallel from a list of links or text. Download all generated QR codes in one click. 100% free, no watermarks.',
    h1: 'Free Bulk QR Code Generator',
    h1Subtitle: 'Generate up to 100 unique QR codes simultaneously in seconds. Perfect for inventory batches, ticketing, marketing campaigns, and print runs.',
    initialContentType: 'url',
    initialOpenSection: 'content',
    isBulk: true,
    introContent: `
      <p style="margin-bottom: 16px;">
        The <strong>Bulk QR Code Generator</strong> solves the tedious bottleneck of creating QR codes one by one. Paste or upload a list of URLs, serial numbers, product SKUs, or attendee IDs, and HappyQR generates up to 100 customized QR codes simultaneously in parallel.
      </p>
      <p style="margin-bottom: 16px;">
        Unlike competitors that charge premium subscriptions or place restrictive daily limits on bulk creation, HappyQR processes your batch locally in your browser for maximum speed and absolute privacy.
      </p>
      <p>
        Download all your generated codes in one convenient click, with clean file naming and high resolution ready for packaging runs, badge printing, or asset tracking.
      </p>
    `,
    stepGuide: [
      {
        step: '01',
        title: 'Paste Your List of Links',
        desc: 'Paste a list of URLs or text values (one per line) into the bulk input editor.',
      },
      {
        step: '02',
        title: 'Configure Design Styling',
        desc: 'Choose your preferred module shapes, corner styling, and color theme to apply across the entire batch.',
      },
      {
        step: '03',
        title: 'Generate and Download All',
        desc: 'Click Generate to process all items in parallel. Download your complete collection in seconds.',
      },
    ],
    bestPractices: [
      {
        title: 'Format Input One Item Per Line',
        desc: 'Ensure each unique URL or text block sits on its own line without extra blank rows or commas.',
      },
      {
        title: 'Standardize Design Settings',
        desc: 'Applying consistent module colors and corner shapes across a product line creates cohesive branding on retail packaging.',
      },
      {
        title: 'Verify Batch Samples',
        desc: 'Always test-scan 3 to 5 random sample QR codes from your batch before printing thousands of physical product labels.',
      },
    ],
    faqs: [
      {
        q: 'How many QR codes can I generate at once?',
        a: 'You can generate up to 100 QR codes simultaneously in a single batch session.',
      },
      {
        q: 'Is bulk QR code generation free on HappyQR?',
        a: 'Yes! Bulk generation is completely free with generous daily usage. No credit card or subscription is required.',
      },
      {
        q: 'How are downloaded bulk files organized?',
        a: 'Each QR code is generated as an individual high-resolution PNG image, named after its content for easy sorting and cataloging.',
      },
      {
        q: 'Is my data secure when using the bulk tool?',
        a: 'Yes. Bulk generation takes place directly in your browser using modern client-side rendering. Your list of links is never sent to a third-party server.',
      },
    ],
    relatedPages: [
      {
        title: 'URL QR Code Generator',
        href: '/url-qr-code-generator',
        desc: 'Create highly customized single URL QR codes with custom frames and gradients.',
      },
      {
        title: 'QR Code Generator with Logo',
        href: '/qr-code-generator-with-logo',
        desc: 'Embed your company logo with automatic 30% damage recovery level.',
      },
      {
        title: 'vCard QR Code Generator',
        href: '/vcard-qr-code-generator',
        desc: 'Create digital business card QR codes for your sales team.',
      },
    ],
  },
  {
    slug: 'qr-code-generator-with-logo',
    badge: 'QR Code Generator With Logo',
    title: 'QR Code Generator with Logo — Custom Branding | HappyQR',
    description: 'Embed your company logo inside a custom QR code for free. Automatic Level H error correction (30% damage recovery) ensures 100% scannability. Free SVG.',
    h1: 'Free QR Code Generator with Logo',
    h1Subtitle: 'Center your brand logo or company icon inside beautiful custom QR codes. Level H error correction ensures 100% scannability and scannable trust.',
    initialContentType: 'url',
    initialOpenSection: 'logo',
    isBulk: false,
    introContent: `
      <p style="margin-bottom: 16px;">
        A <strong>QR Code with Logo</strong> increases brand recognition and consumer trust. Research shows that branded QR codes with visible company emblems receive up to <strong>40% higher scan rates</strong> than generic, unbranded black-and-white pixel grids.
      </p>
      <p style="margin-bottom: 16px;">
        When placing a logo over a QR code, maintaining scannability is critical. HappyQR automatically elevates your code to <strong>Error Correction Level H (High)</strong>, which allows up to <strong>30% of the QR matrix to be obscured</strong> by your logo while remaining 100% readable by camera scanners.
      </p>
      <p>
        Fine-tune logo size, padding space, background color, and corner curvature in real time. Download print-ready vector SVG files for crisp reproduction on merchandise, packaging, and marketing collateral.
      </p>
    `,
    stepGuide: [
      {
        step: '01',
        title: 'Enter Destination Content',
        desc: 'Input your website URL, WiFi credentials, contact details, or text message in Section 1.',
      },
      {
        step: '02',
        title: 'Upload Company Logo',
        desc: 'Open Section 4 (Logo & Background) and upload any PNG, JPG, or SVG logo. Adjust size, padding, and border radius.',
      },
      {
        step: '03',
        title: 'Export Vector SVG or PNG',
        desc: 'Download your branded design in scalable vector SVG for print or 2048px PNG for digital displays.',
      },
    ],
    bestPractices: [
      {
        title: 'Use High Error Correction (Level H)',
        desc: 'HappyQR sets Error Correction to Level H automatically when a logo is detected, ensuring camera scanners recover obscured data modules.',
      },
      {
        title: 'Maintain Quiet Zone Around Logo',
        desc: 'Add a clean white or contrasting background padding behind your logo to separate it visually from the surrounding QR pattern modules.',
      },
      {
        title: 'Keep Logo Scale Under 28%',
        desc: 'Keep your central logo width between 20% to 26% of the total QR width so it never covers the outer three finder-eye squares.',
      },
    ],
    faqs: [
      {
        q: 'Does adding a logo make the QR code harder to scan?',
        a: 'Not when Error Correction Level H is used! Level H incorporates 30% redundancy math, meaning the camera reconstructs the missing data effortlessly.',
      },
      {
        q: 'What logo image formats can I upload?',
        a: 'We support PNG, JPG, SVG, and WebP. Transparent PNGs and SVGs produce the cleanest visual results.',
      },
      {
        q: 'Can I change the logo background shape?',
        a: 'Yes. In Section 4, you can choose between square, rounded-square, or circular logo backing shapes with customizable padding.',
      },
      {
        q: 'Is there any watermark placed over my logo?',
        a: 'Never. HappyQR is completely watermark-free. Your logo stands out cleanly without any third-party badges or advertising.',
      },
    ],
    relatedPages: [
      {
        title: 'URL QR Code Generator',
        href: '/url-qr-code-generator',
        desc: 'Customize module shapes and corner eyes for websites and landing pages.',
      },
      {
        title: 'vCard QR Code Generator',
        href: '/vcard-qr-code-generator',
        desc: 'Embed your company logo on digital business card QR codes.',
      },
      {
        title: 'Bulk QR Code Generator',
        href: '/bulk-qr-code-generator',
        desc: 'Generate up to 100 QR codes in parallel for merchandise campaigns.',
      },
    ],
  },
];

console.log('Generating 10 keyword landing pages...');

pages.forEach((p) => {
  const dirPath = path.join(appDir, p.slug);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }

  const pageContent = `import type { Metadata } from "next";
import LandingPageTemplate from "@/components/LandingPageTemplate";

export const metadata: Metadata = {
  title: "${p.title}",
  description: "${p.description}",
  alternates: {
    canonical: "https://happyqr.vercel.app/${p.slug}",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://happyqr.vercel.app/${p.slug}",
    siteName: "HappyQR",
    title: "${p.title}",
    description: "${p.description}",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "${p.title}",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "${p.title}",
    description: "${p.description}",
    images: ["/og-image.png"],
  },
};

export default function Page() {
  return (
    <LandingPageTemplate
      slug="${p.slug}"
      badge="${p.badge}"
      h1="${p.h1}"
      h1Subtitle="${p.h1Subtitle}"
      initialContentType="${p.initialContentType}"
      initialOpenSection="${p.initialOpenSection}"
      isBulk={${p.isBulk}}
      introContent={
        <div>
          ${p.introContent.trim()}
        </div>
      }
      stepGuide={${JSON.stringify(p.stepGuide, null, 2)}}
      bestPractices={${JSON.stringify(p.bestPractices, null, 2)}}
      faqs={${JSON.stringify(p.faqs, null, 2)}}
      relatedPages={${JSON.stringify(p.relatedPages, null, 2)}}
    />
  );
}
`;

  fs.writeFileSync(path.join(dirPath, 'page.tsx'), pageContent, 'utf8');
  console.log('✓ Created ' + p.slug + '/page.tsx');
});

console.log('✓ All 10 landing pages created successfully!');

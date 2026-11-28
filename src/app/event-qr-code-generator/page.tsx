import type { Metadata } from "next";
import LandingPageTemplate from "@/components/LandingPageTemplate";

export const metadata: Metadata = {
  title: "Event QR Code Generator — Add to Calendar (ICS) | HappyQR",
  description: "Create a free Event QR code in iCalendar (ICS) format. Let attendees save your event title, date, time, and venue to their phone calendar.",
  alternates: { canonical: "https://happyqr.io/event-qr-code-generator" },
  openGraph: {
    title: "Event QR Code Generator — Add to Calendar (ICS) | HappyQR",
    description: "Create a free Event QR code in iCalendar (ICS) format. Let attendees save your event title, date, time, and venue to their phone calendar.",
    url: "https://happyqr.io/event-qr-code-generator",
    type: "website",
    images: [{ url: "https://happyqr.io/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Event QR Code Generator — Add to Calendar (ICS) | HappyQR",
    description: "Create a free Event QR code in iCalendar (ICS) format. Let attendees save your event title, date, time, and venue to their phone calendar.",
    images: ["https://happyqr.io/og-image.png"],
  },
};

export default function Page() {
  return (
    <LandingPageTemplate
      slug="event-qr-code-generator"
      badge="iCalendar (ICS) Event"
      h1="Event & Calendar QR Code Generator"
      h1Subtitle="Let attendees save your conference, wedding, or webinar directly to Google or Apple Calendar."
      initialContentType="event"
      
      
      introContent={
        <div>
          <p style={{ marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: "An <strong>Event QR Code</strong> encodes standard <code>VEVENT</code> (iCalendar) data containing your event title, start/end timestamps, and venue location. When scanned, smartphones prompt the user to add the event straight to their calendar with one tap." }} />
          <p style={{ marginBottom: "16px" }} dangerouslySetInnerHTML={{ __html: "Ideal for posters, conference badges, wedding save-the-dates, college fests, and community workshops where you want zero friction between seeing a flyer and remembering the date." }} />
        </div>
      }
      stepGuide={[
  {
    "step": "01",
    "title": "Enter Event Details",
    "desc": "Fill in the event title, start date/time, end date/time, and venue."
  },
  {
    "step": "02",
    "title": "Style for Your Occasion",
    "desc": "Select an Events & Wedding frame and customize the CTA text to 'SAVE THE DATE'."
  },
  {
    "step": "03",
    "title": "Export & Share",
    "desc": "Download high-res PNG, SVG, or PDF for posters and digital invites."
  }
]}
      bestPractices={[
  {
    "title": "Always Set Both Start and End Times",
    "desc": "Calendar apps handle duration cleanly when both start and end timestamps are filled."
  },
  {
    "title": "Keep Venue Names Clear",
    "desc": "Include the hall name and city so reminders are actionable on the event day."
  },
  {
    "title": "Test Calendar Import",
    "desc": "Scan with your phone camera to confirm the date, time, and title populate accurately."
  },
  {
    "title": "Use High-Resolution PDF for Posters",
    "desc": "Poster prints stay crisp at any size when exported in SVG or PDF."
  }
]}
      faqs={[
  {
    "q": "Does this work with Google Calendar and Apple Calendar?",
    "a": "Yes. Standard VEVENT format is supported natively by iOS Camera and modern Android QR scanners."
  },
  {
    "q": "Can I use this for wedding invitations?",
    "a": "Yes! Combine it with our Wedding & Events templates and 'SAVE THE DATE' frame."
  },
  {
    "q": "Does the calendar QR code expire?",
    "a": "No, all event details are encoded statically inside the QR code."
  },
  {
    "q": "What if my event details change later?",
    "a": "Since static QR codes store data directly in the pattern, you would generate a fresh QR if the date changes."
  }
]}
      relatedPages={[
  {
    "title": "Location Map QR Generator",
    "href": "/location-qr-code-generator",
    "desc": "Add turn-by-turn Google Maps directions to your venue."
  },
  {
    "title": "Coupon Offer QR Generator",
    "href": "/coupon-qr-code-generator",
    "desc": "Issue scannable promo codes or entry passes."
  },
  {
    "title": "Static vs Dynamic QR Codes",
    "href": "/blog/static-vs-dynamic-qr-code",
    "desc": "Understand when static QR codes are ideal for events."
  }
]}
    />
  );
}

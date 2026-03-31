"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroLogoBillboardSplit from '@/components/sections/hero/HeroLogoBillboardSplit';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="compact"
        sizing="mediumLarge"
        background="aurora"
        cardStyle="inset"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="JB Rivera & Sons"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboardSplit
      background={{
        variant: "gradient-bars",
      }}
      logoText="JB Rivera & Sons Roofing Co Inc"
      description="Proudly serving homeowners across the Big Island of Hawaii. Reliable craftsmanship for all your roofing needs."
      buttons={[
        {
          text: "Call Now: 808-325-1858",
          href: "tel:8083251858",
        },
        {
          text: "Request a Free Estimate",
          href: "#contact",
        },
      ]}
      layoutOrder="default"
      imageSrc="http://img.b2bpic.net/free-photo/medium-shot-man-working-with-earphones_23-2149343656.jpg?_wi=1"
      imageAlt="Professional roof installation services in Hawaii"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="about" data-section="about">
      <TextSplitAbout
      useInvertedBackground={false}
      title="Your Trusted Big Island Roofing Experts"
      description={[
        "With years of dedicated experience across the Big Island, JB Rivera & Sons Roofing Co Inc brings unmatched reliability and professional craftsmanship to every home.",
        "We pride ourselves on our attention to detail, high-quality materials, and our commitment to finishing every job on time and to the highest standards.",
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          id: 1,
          title: "Roof Repair",
          description: "Expert repair services to extend the life of your roof.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/full-shot-architect-holding-blueprints_23-2148269834.jpg?_wi=1",
            imageAlt: "Roof repair service",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/full-shot-architect-holding-blueprints_23-2148269834.jpg?_wi=2",
            imageAlt: "Roof repair detail",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-working-with-earphones_23-2149343656.jpg?_wi=2",
          imageAlt: "residential roof installation Hawaii",
        },
        {
          id: 2,
          title: "Metal Roof Installation",
          description: "Durable metal roofing designed for durability and performance.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/vertical-shot-wooden-fence-near-rocky-shore-sea_181624-3394.jpg?_wi=1",
            imageAlt: "Metal roof installation",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/vertical-shot-wooden-fence-near-rocky-shore-sea_181624-3394.jpg?_wi=2",
            imageAlt: "Metal roof detail",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/young-men-collaborating-notepad-with-materials_23-2147655857.jpg",
          imageAlt: "professional roofing team Hawaii",
        },
        {
          id: 3,
          title: "Emergency Roof Repair",
          description: "Rapid response for storm damage and unexpected roof failures.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/technician-holds-screwdriver-holds-thumb_1150-24065.jpg?_wi=1",
            imageAlt: "Emergency roof service",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/technician-holds-screwdriver-holds-thumb_1150-24065.jpg?_wi=2",
            imageAlt: "Emergency repair",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-architect-holding-blueprints_23-2148269834.jpg?_wi=3",
          imageAlt: "roof repair service Hawaii",
        },
        {
          id: 4,
          title: "Residential Roofing",
          description: "Full-scale roofing installations for all types of homes.",
          phoneOne: {
            imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-working-with-earphones_23-2149343656.jpg?_wi=3",
            imageAlt: "Residential roofing",
          },
          phoneTwo: {
            imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-man-working-with-earphones_23-2149343656.jpg?_wi=4",
            imageAlt: "Residential roofing detail",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-shot-wooden-fence-near-rocky-shore-sea_181624-3394.jpg?_wi=3",
          imageAlt: "metal roof installation Kona",
        },
      ]}
      showStepNumbers={false}
      title="Professional Roofing Services"
      description="We specialize in high-quality roofing solutions designed for the unique climate of Hawaii."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="split-description"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Tracy W.",
          role: "Kona, HI",
          testimonial: "Fantastic job on our roof! Pricing was fair, workmanship was quality, and the timing was quick!",
          imageSrc: "http://img.b2bpic.net/free-photo/airbnb-host-welcoming-guests_23-2149872002.jpg?_wi=1",
        },
        {
          id: "2",
          name: "James W.",
          role: "Waikoloa Village, HI",
          testimonial: "During the recent gale force winds… his job held up great. Reasonably priced. Wouldn’t hesitate to call James.",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-family-celebrating-birthday-together_23-2150598987.jpg",
        },
        {
          id: "3",
          name: "Jim P.",
          role: "Kailua-Kona, HI",
          testimonial: "Efficient, professional, friendly, polite, and above and beyond in their work.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-satisfied-young-female-with-positive-expression-wears-summer-hat-stylish-blouse-sits-comfortable-chair-outdoor-holds-cell-phone-surf-social-networks-downloads-photos-page_273609-2364.jpg",
        },
        {
          id: "4",
          name: "Laura J.",
          role: "Naalehu, HI",
          testimonial: "Competent, professional, and reliable… Rivera Roofing deserves all five stars.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-caucasian-tanned-woman-romantic-pink-dress-round-earings-silver-bracelet-sunglasses-with-wild-flowers_343596-2448.jpg",
        },
        {
          id: "5",
          name: "Robert K.",
          role: "Hilo, HI",
          testimonial: "Highly recommended. The team was punctual, tidy, and did an exceptional job on our metal roof.",
          imageSrc: "http://img.b2bpic.net/free-photo/airbnb-host-welcoming-guests_23-2149872002.jpg?_wi=2",
        },
      ]}
      title="Hear From Our Happy Homeowners"
      description="Don't just take our word for it—read what our satisfied clients across the Big Island have to say."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Request Your Free Estimate Today"
      description="Ready to get started? Contact us today for a free, no-obligation quote, or give us a call directly at 808-325-1858 or 808-960-5389."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Name",
          required: true,
        },
        {
          name: "phone",
          type: "tel",
          placeholder: "Phone Number",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Email",
          required: true,
        },
        {
          name: "service",
          type: "text",
          placeholder: "Service Needed",
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Your Message",
        rows: 4,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/professional-female-driver-operating-forklift-vehicle_23-2150248811.jpg"
      imageAlt="Contact JB Rivera & Sons"
      buttonText="Send Request"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "Big Island",
              href: "#",
            },
            {
              label: "Kona",
              href: "#",
            },
            {
              label: "Waikoloa",
              href: "#",
            },
            {
              label: "Kailua-Kona",
              href: "#",
            },
            {
              label: "Naalehu",
              href: "#",
            },
          ],
        },
        {
          items: [
            {
              label: "808-325-1858",
              href: "tel:8083251858",
            },
            {
              label: "808-960-5389",
              href: "tel:8089605389",
            },
            {
              label: "Yelp Reviews",
              href: "https://yelp.com",
            },
          ],
        },
      ]}
      logoText="JB Rivera & Sons Roofing Co Inc"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}

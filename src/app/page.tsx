"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqBase from '@/components/sections/faq/FaqBase';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardTwo from '@/components/sections/pricing/PricingCardTwo';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="largeSizeMediumTitles"
        background="noiseDiagonalGradient"
        cardStyle="gradient-mesh"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Work",
          id: "work",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Lens & Light"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "radial-gradient",
      }}
      title="Capturing Timeless Moments"
      description="Professional photography services tailored to your unique story and style. From portraits to commercial projects, let's create something extraordinary together."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-sitting_23-2149213193.jpg",
          alt: "Client 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/authentic-book-club-scene_23-2150104578.jpg",
          alt: "Client 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-stylish-woman-posing-fashionable-outfit_23-2149021805.jpg",
          alt: "Client 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-family-with-little-son-sunset_1303-23781.jpg",
          alt: "Client 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/woman-looking-her-red-face-mirror_1122-1498.jpg",
          alt: "Portrait of client five",
        },
      ]}
      avatarText="Trusted by 500+ happy clients"
      buttons={[
        {
          text: "View Portfolio",
          href: "#work",
        },
        {
          text: "Book a Session",
          href: "#contact",
        },
      ]}
      buttonAnimation="slide-up"
      marqueeItems={[
        {
          type: "text",
          text: "Portrait Photography",
        },
        {
          type: "text",
          text: "Editorial Fashion",
        },
        {
          type: "text",
          text: "Commercial & Brand",
        },
        {
          type: "text",
          text: "Wedding Events",
        },
        {
          type: "text",
          text: "Architecture & Art",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={true}
      title="Storytelling through the lens"
      description="With over a decade of experience, I specialize in authentic portraiture and commercial photography. My approach is minimalist, cinematic, and deeply human."
      metrics={[
        {
          value: "10+",
          title: "Years Experience",
        },
        {
          value: "500+",
          title: "Projects Completed",
        },
        {
          value: "12",
          title: "Industry Awards",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/cropped-image-bearded-male-wearing-formal-suit-holding-camera-isolated-gray-textured-background_613910-19011.jpg"
      imageAlt="The photographer at work"
      mediaAnimation="blur-reveal"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="work" data-section="work">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "1",
          name: "Editorial Fashion",
          price: "From $500",
          variant: "Portrait",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-beautiful-black-woman-posing_23-2148918764.jpg",
        },
        {
          id: "2",
          name: "Nature Landscape",
          price: "Print Series",
          variant: "Landscape",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-shot-hills-different-sizes-surrounding-calm-ocean_181624-20481.jpg",
        },
        {
          id: "3",
          name: "Wedding Moments",
          price: "From $2000",
          variant: "Event",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-photographer-taking-photos-bride_23-2150264501.jpg",
        },
        {
          id: "4",
          name: "Architectural Art",
          price: "Private Collection",
          variant: "Commercial",
          imageSrc: "http://img.b2bpic.net/free-photo/vertical-grayscale-shot-long-corridor-with-multiple-arch-shaped-columns_181624-22036.jpg",
        },
        {
          id: "5",
          name: "Street Documentary",
          price: "Personal Work",
          variant: "Candid",
          imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-woman-closeup-portrait-beautiful-light_1321-2761.jpg",
        },
        {
          id: "6",
          name: "Business Headshots",
          price: "From $300",
          variant: "Portrait",
          imageSrc: "http://img.b2bpic.net/free-photo/bearded-black-man-wearing-suit-felt-hat_613910-1878.jpg",
        },
      ]}
      title="Featured Work"
      description="A curated collection of my most recent projects across fashion, lifestyle, and architecture."
    />
  </div>

  <div id="services" data-section="services">
      <PricingCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "starter",
          badge: "Essentials",
          price: "$300",
          subtitle: "Perfect for individual headshots or quick sessions.",
          buttons: [
            {
              text: "Select Starter",
              href: "#contact",
            },
          ],
          features: [
            "1 Hour Session",
            "5 Edited Photos",
            "Online Gallery",
          ],
        },
        {
          id: "pro",
          badge: "Popular",
          price: "$850",
          subtitle: "Best for editorial fashion and creative projects.",
          buttons: [
            {
              text: "Select Pro",
              href: "#contact",
            },
          ],
          features: [
            "3 Hour Session",
            "20 Edited Photos",
            "2 Locations",
            "Commercial Rights",
          ],
        },
        {
          id: "premium",
          badge: "Complete",
          price: "$2000",
          subtitle: "Ideal for wedding coverage and multi-day brand projects.",
          buttons: [
            {
              text: "Select Premium",
              href: "#contact",
            },
          ],
          features: [
            "Full Day Coverage",
            "100+ Edited Photos",
            "Full Digital Rights",
            "Custom Print Album",
          ],
        },
      ]}
      title="Investment Packages"
      description="Choose the perfect package for your photography needs."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          handle: "@sarah_fashion",
          testimonial: "The photoshoot was an incredible experience. The attention to detail is truly unmatched.",
          imageSrc: "http://img.b2bpic.net/free-photo/positive-confident-businessman-posing-outside_74855-1183.jpg",
        },
        {
          id: "2",
          name: "Mark D.",
          handle: "@mark_events",
          testimonial: "Captured the exact mood I wanted for our wedding. Highly recommend working with this team.",
          imageSrc: "http://img.b2bpic.net/free-photo/bride-groom-cling-wineglasses-with-friends-wedding-reception_53876-31524.jpg",
        },
        {
          id: "3",
          name: "Elena R.",
          handle: "@elena_design",
          testimonial: "Extremely professional and creative. The final output exceeded all our expectations.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-smiley-woman-wearing-hat_23-2149213184.jpg",
        },
        {
          id: "4",
          name: "David K.",
          handle: "@david_family",
          testimonial: "A natural eye for composition and light. The photos look absolutely cinematic.",
          imageSrc: "http://img.b2bpic.net/free-photo/family-with-their-little-daughter-having-picnic-field_1303-17374.jpg",
        },
        {
          id: "5",
          name: "Anna W.",
          handle: "@anna_brand",
          testimonial: "Provided the best headshots for our brand launch. Professional, quick, and high-quality.",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-smiley-modern-female_23-2148415853.jpg",
        },
      ]}
      title="Client Testimonials"
      description="Hear what my clients have to say about their experience."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={true}
      names={[
        "Fashion Weekly",
        "AdAgency Daily",
        "Lifestyle Magazine",
        "Tech Today",
        "Creative Arts",
        "ProAssociation",
        "Corporate Journal",
      ]}
      title="Published & Recognized By"
      description="Proud to have my photography work featured in these leading publications."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "How do I book a session?",
          content: "You can reach out through the contact form or email me directly at info@lenslight.com.",
        },
        {
          id: "2",
          title: "What is the turnaround time?",
          content: "Standard turnaround is 10-14 business days, depending on the package type.",
        },
        {
          id: "3",
          title: "Do you provide prints?",
          content: "Yes, professional print packages can be added as an optional service for your session.",
        },
      ]}
      title="Frequently Asked Questions"
      description="Get answers to some of the common questions I receive."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={true}
      background={{
        variant: "radial-gradient",
      }}
      tag="Let's work together"
      title="Ready to book your session?"
      description="Have a project in mind? Reach out and let's start the conversation."
      buttons={[
        {
          text: "Contact Me",
          href: "mailto:info@lenslight.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="Lens & Light"
      columns={[
        {
          title: "Navigation",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "Portfolio",
              href: "#work",
            },
            {
              label: "Services",
              href: "#services",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
          ],
        },
        {
          title: "Social",
          items: [
            {
              label: "Instagram",
              href: "https://instagram.com",
            },
            {
              label: "LinkedIn",
              href: "https://linkedin.com",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}

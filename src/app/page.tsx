"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTen from '@/components/sections/feature/FeatureCardTen';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { AlertTriangle, CheckCircle2, Clock, Droplets, Filter, Flame, Search, ShieldCheck, Star, Users, Wrench, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-magnetic"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="small"
        sizing="largeSizeMediumTitles"
        background="fluid"
        cardStyle="subtle-shadow"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Services",
          id: "services",
        },
        {
          name: "Why Us",
          id: "why-us",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Speedy Plumbing & Heating"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "gradient-bars",
      }}
      title="Fast, Reliable Plumbing & Heating — Done Right the First Time"
      description="Trusted by homeowners for professional, clean, and transparent service. We get the job done right, fast, without the stress."
      buttons={[
        {
          text: "Call Now for Immediate Service",
          href: "#contact",
        },
        {
          text: "Request a Free Quote",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/mechanical-wrench-desk-with-copy-space_23-2148557961.jpg?_wi=1"
      imageAlt="Professional plumbing and heating services"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/top-view-international-worker-s-day-with-engineer-tools_23-2150269664.jpg",
          alt: "Customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/bottom-border-made-with-pink-blue-razors-blue-backdrop_23-2147818101.jpg",
          alt: "Customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/copy-space-mechanical-tools_23-2148557958.jpg",
          alt: "Customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/top-view-international-worker-s-day-with-engineer-tools_23-2150269662.jpg",
          alt: "Customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/spring-spout-sink-design-bright-marble-wall_169016-69126.jpg",
          alt: "Customer 5",
        },
      ]}
      avatarText="Trusted by 500+ satisfied homeowners"
      marqueeItems={[
        {
          type: "text",
          text: "Licensed & Insured",
        },
        {
          type: "text-icon",
          text: "24/7 Emergency",
          icon: Clock,
        },
        {
          type: "text",
          text: "Upfront Pricing",
        },
        {
          type: "text-icon",
          text: "Expert Technicians",
          icon: ShieldCheck,
        },
        {
          type: "text",
          text: "Fast Dispatch",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="Luxury Service"
      title="Plumbing Without the Stress"
      description="At Speedy Plumbing & Heating, we believe quality service shouldn't be stressful. We combine technical expertise with a courteous, transparent approach."
      subdescription="Our team prides itself on being fast, clean, and communicative, ensuring no surprises and 100% satisfaction."
      icon={ShieldCheck}
      imageSrc="http://img.b2bpic.net/free-photo/full-shot-man-working-as-plumber_23-2150746297.jpg?_wi=1"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTen
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      features={[
        {
          title: "Emergency Repairs",
          description: "Fast diagnosis and long-lasting solutions.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/modern-sink-black-faucet-marble-countertop_169016-69284.jpg",
          },
          items: [
            {
              icon: Wrench,
              text: "24/7 Availability",
            },
            {
              icon: Clock,
              text: "Rapid Response",
            },
            {
              icon: AlertTriangle,
              text: "Immediate Diagnosis",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/mechanical-wrench-desk-with-copy-space_23-2148557961.jpg?_wi=2",
          imageAlt: "professional plumber at work",
        },
        {
          title: "Water Heaters & Drains",
          description: "Expert repair and installation services.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/composition-with-digital-tablet-electrician-work-items_169016-24817.jpg",
          },
          items: [
            {
              icon: Droplets,
              text: "Water Heater Install",
            },
            {
              icon: Filter,
              text: "Drain Cleaning",
            },
            {
              icon: CheckCircle2,
              text: "Efficiency Check",
            },
          ],
          reverse: true,
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-man-working-as-plumber_23-2150746297.jpg?_wi=2",
          imageAlt: "professional plumber at work",
        },
        {
          title: "Heating & Leaks",
          description: "Comprehensive maintenance for your systems.",
          media: {
            imageSrc: "http://img.b2bpic.net/free-photo/plumbing-professional-doing-his-job_23-2150721574.jpg",
          },
          items: [
            {
              icon: Flame,
              text: "Heating Repairs",
            },
            {
              icon: Search,
              text: "Leak Detection",
            },
            {
              icon: Zap,
              text: "Pipe Replacement",
            },
          ],
          reverse: false,
          imageSrc: "http://img.b2bpic.net/free-photo/photo-metal-texture-pattern_58702-13577.jpg?_wi=1",
          imageAlt: "professional plumber at work",
        },
      ]}
      title="Expert Plumbing & Heating Services"
      description="Professional solutions for every home challenge."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Sarah J.",
          role: "Homeowner",
          testimonial: "Highly skilled and courteous team. I strongly recommend them to everyone.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-girl-shows-okay-ok-signs-look-satisfied-recommend-good-company-perfect-quality-praise-good-job-well-done-standing-pleased-against-white-background_176420-54380.jpg",
        },
        {
          id: "2",
          name: "Mark L.",
          role: "Homeowner",
          testimonial: "Exceptional service! Unparalleled professionalism and kindness.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-calling-plumber-solve-kitchen-problems_23-2150990674.jpg",
        },
        {
          id: "3",
          name: "Elena R.",
          role: "Homeowner",
          testimonial: "Quick and dependable… explained options clearly.",
          imageSrc: "http://img.b2bpic.net/free-photo/couple-changing-bulb-home_23-2147766978.jpg",
        },
        {
          id: "4",
          name: "David K.",
          role: "Homeowner",
          testimonial: "Arrived on time and fixed my problem quickly.",
          imageSrc: "http://img.b2bpic.net/free-photo/couple-painting-walls-their-new-home-together_23-2149086832.jpg",
        },
        {
          id: "5",
          name: "Chris B.",
          role: "Homeowner",
          testimonial: "Truly the best plumbing experience I've had. Transparent and fair.",
          imageSrc: "http://img.b2bpic.net/free-photo/handsome-young-carpenter-working-with-experienced-man_329181-15627.jpg",
        },
      ]}
      title="Trusted by Homeowners Like You"
      description="Join 100+ happy customers who rely on us."
    />
  </div>

  <div id="why-us" data-section="why-us">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "100+",
          title: "Happy Customers",
          description: "Proven reliability",
          icon: Users,
        },
        {
          id: "m2",
          value: "24/7",
          title: "Service",
          description: "Whenever you need",
          icon: Clock,
        },
        {
          id: "m3",
          value: "5★",
          title: "Rated",
          description: "Top-tier quality",
          icon: Star,
        },
        {
          id: "m4",
          value: "0",
          title: "Surprises",
          description: "Upfront pricing",
          icon: ShieldCheck,
        },
      ]}
      title="Why Customers Keep Coming Back"
      description="We treat your home like our own."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="split"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Do you offer emergency service?",
          content: "Yes, we provide 24/7 emergency support for all plumbing and heating needs.",
        },
        {
          id: "f2",
          title: "Is your pricing transparent?",
          content: "Absolutely. We provide upfront, fair pricing with no hidden costs before any work begins.",
        },
        {
          id: "f3",
          title: "Are your technicians insured?",
          content: "Yes, our team is fully licensed and insured for your peace of mind and protection.",
        },
      ]}
      title="Common Questions"
      description="Answers to keep your home running smoothly."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="cta" data-section="cta">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Need Help Fast? We’re Ready."
      description="Get expert service from a team you can trust. Contact us today for a free quote or immediate dispatch."
      inputs={[
        {
          name: "name",
          type: "text",
          placeholder: "Your Name",
          required: true,
        },
        {
          name: "email",
          type: "email",
          placeholder: "Your Email",
          required: true,
        },
      ]}
      textarea={{
        name: "message",
        placeholder: "Describe your plumbing or heating issue...",
        required: true,
      }}
      imageSrc="http://img.b2bpic.net/free-photo/pro-kitchen-sprayer-sleek-sink-stone-backsplash_169016-69285.jpg"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplitForm
      useInvertedBackground={false}
      title="Request Service Today"
      description="We are ready to solve your plumbing needs."
      inputs={[
        {
          name: "phone",
          type: "tel",
          placeholder: "Your Phone Number",
          required: true,
        },
        {
          name: "address",
          type: "text",
          placeholder: "Service Address",
          required: true,
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/medium-shot-people-looking-laptop_23-2150171221.jpg"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterMedia
      imageSrc="http://img.b2bpic.net/free-photo/photo-metal-texture-pattern_58702-13577.jpg?_wi=2"
      logoText="Speedy Plumbing & Heating"
      columns={[
        {
          title: "Services",
          items: [
            {
              label: "Emergency Plumbing",
              href: "#services",
            },
            {
              label: "Drain Cleaning",
              href: "#services",
            },
            {
              label: "Heating Repair",
              href: "#services",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "Why Us",
              href: "#why-us",
            },
            {
              label: "Reviews",
              href: "#testimonials",
            },
            {
              label: "Contact",
              href: "#contact",
            },
          ],
        },
      ]}
      copyrightText="© 2025 Speedy Plumbing & Heating. Licensed & Insured."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}

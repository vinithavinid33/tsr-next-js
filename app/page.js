"use client"; 
import React from 'react';
import HeroSection from '../src/components/HeroSection';
import AboutPreview from '../src/components/AboutPreview';
import ServicesPreview from '../src/components/ServicesPreview';
import WhyChooseUs from '../src/components/WhyChooseUs';
import ProjectsGallery from '../src/components/ProjectsGallery';
import CTABanner from '../src/components/CTABanner';
import ContactForm from '../src/components/ContactForm';

export default function HomePage() {

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'TSR Groups',
    description: 'Civil construction, design and development company building residential and commercial projects.',
    url: 'https://www.tsrconstructions.com',
    telephone: '+91-XXXXXXXXXX',        // replace with your real number
    email: 'info@tsrgroups.in',         // replace with your real email
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Your Street Address',   // replace
      addressLocality: 'Ponneri',             // replace with your city
      addressRegion: 'Tamil Nadu',
      postalCode: '601204',                   // replace with your pincode
      addressCountry: 'IN',
    },
    openingHours: 'Mo-Sa 09:00-18:00',
    priceRange: '₹₹',
    sameAs: [
      'https://www.linkedin.com/company/tsr-groups',   // add your real social links
      'https://www.facebook.com/tsrgroups',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Construction Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'Residential Construction' },
        },
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'Commercial Construction' },
        },
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'Civil Engineering' },
        },
        {
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: 'Building Design' },
        },
      ],
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
 
    <div className="bg-surface font-body text-on-surface space-y-16 md:space-y-20">
      <HeroSection />
      <AboutPreview />
      <ServicesPreview />
      <WhyChooseUs />
      <ProjectsGallery />
      <CTABanner />
      <ContactForm />
    </div>
       </>
 

 
  )
}
 


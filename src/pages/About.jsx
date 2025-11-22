// src/pages/About.jsx
import React, { useEffect, useRef } from 'react';
import { Phone, Mail, MapPin, Award, Users, Shield, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import image from '/man-repairing-circuit-board-laptop.jpg'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const About = () => {
  // Refs for GSAP animations
  const storySectionRef = useRef(null);
  const servicesSectionRef = useRef(null);
  const philosophySectionRef = useRef(null);
  const whyChooseSectionRef = useRef(null);
  const storyImageRef = useRef(null);
  const serviceCardsRef = useRef([]);
  const philosophyTextRef = useRef(null);
  const featureCardsRef = useRef([]);

  useEffect(() => {
    // Company Story Section Animation
    const storySection = storySectionRef.current;
    if (storySection) {
      const storyTitle = storySection.querySelector('.story-title');
      const storyParagraphs = storySection.querySelectorAll('.story-paragraph');
      const storyImage = storyImageRef.current;
      
      gsap.set(storyTitle, { opacity: 0, y: 30 });
      gsap.set(storyParagraphs, { opacity: 0, y: 20 });
      gsap.set(storyImage, { opacity: 0, scale: 0.9 });
      
      const storyTl = gsap.timeline({
        scrollTrigger: {
          trigger: storySection,
          start: "top 70%",
          once: true
        }
      });
      
      storyTl.to(storyTitle, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" })
             .to(storyParagraphs, { opacity: 1, y: 0, duration: 0.5, stagger: 0.2 }, "-=0.3")
             .to(storyImage, { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" }, "-=0.2");
             
      // Image hover effect
      if (storyImage) {
        storyImage.addEventListener("mouseenter", () => {
          gsap.to(storyImage, { scale: 1.03, duration: 0.3, ease: "power2.out" });
        });
        
        storyImage.addEventListener("mouseleave", () => {
          gsap.to(storyImage, { scale: 1, duration: 0.3, ease: "power2.out" });
        });
      }
    }

    // Our Services Section Animation
    const servicesSection = servicesSectionRef.current;
    if (servicesSection) {
      const servicesTitle = servicesSection.querySelector('.services-title');
      const servicesSubtitle = servicesSection.querySelector('.services-subtitle');
      const serviceCards = serviceCardsRef.current;
      
      gsap.set([servicesTitle, servicesSubtitle], { opacity: 0, y: 30 });
      gsap.set(serviceCards, { opacity: 0, y: 30 });
      
      const servicesTl = gsap.timeline({
        scrollTrigger: {
          trigger: servicesSection,
          start: "top 70%",
          once: true
        }
      });
      
      servicesTl.to([servicesTitle, servicesSubtitle], { opacity: 1, y: 0, duration: 0.7, stagger: 0.2, ease: "power2.out" })
                .to(serviceCards, { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: "power2.out" }, "-=0.3");
                
      // Service cards hover effect
      serviceCards.forEach(card => {
        if (card) {
          card.addEventListener("mouseenter", () => {
            gsap.to(card, { y: -5, duration: 0.3, ease: "power2.out" });
          });
          
          card.addEventListener("mouseleave", () => {
            gsap.to(card, { y: 0, duration: 0.3, ease: "power2.out" });
          });
        }
      });
    }

    // Our Philosophy Section Animation
    const philosophySection = philosophySectionRef.current;
    if (philosophySection) {
      const philosophyTitle = philosophySection.querySelector('.philosophy-title');
      const philosophySubtitle = philosophySection.querySelector('.philosophy-subtitle');
      const philosophyTextContainer = philosophyTextRef.current;
      
      gsap.set([philosophyTitle, philosophySubtitle], { opacity: 0, y: 30 });
      gsap.set(philosophyTextContainer, { opacity: 0, scale: 0.95 });
      
      const philosophyTl = gsap.timeline({
        scrollTrigger: {
          trigger: philosophySection,
          start: "top 70%",
          once: true
        }
      });
      
      philosophyTl.to([philosophyTitle, philosophySubtitle], { opacity: 1, y: 0, duration: 0.7, stagger: 0.2, ease: "power2.out" })
                  .to(philosophyTextContainer, { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" }, "-=0.3");
    }

    // Why Choose Us Section Animation
    const whyChooseSection = whyChooseSectionRef.current;
    if (whyChooseSection) {
      const whyChooseTitle = whyChooseSection.querySelector('.why-choose-title');
      const whyChooseSubtitle = whyChooseSection.querySelector('.why-choose-subtitle');
      const featureCards = featureCardsRef.current;
      const featureIcons = whyChooseSection.querySelectorAll('.feature-icon');
      
      gsap.set([whyChooseTitle, whyChooseSubtitle], { opacity: 0, y: 30 });
      gsap.set(featureCards, { opacity: 0, y: 30 });
      gsap.set(featureIcons, { scale: 0, rotation: -180 });
      
      const whyChooseTl = gsap.timeline({
        scrollTrigger: {
          trigger: whyChooseSection,
          start: "top 70%",
          once: true
        }
      });
      
      whyChooseTl.to([whyChooseTitle, whyChooseSubtitle], { opacity: 1, y: 0, duration: 0.7, stagger: 0.2, ease: "power2.out" })
                  .to(featureIcons, { scale: 1, rotation: 0, duration: 0.5, stagger: 0.1, ease: "back.out(1.7)" }, "-=0.3")
                  .to(featureCards, { opacity: 1, y: 0, duration: 0.6, stagger: 0.15, ease: "power2.out" }, "-=0.2");
                  
      // Feature cards hover effect
      featureCards.forEach(card => {
        if (card) {
          const icon = card.querySelector('.feature-icon');
          
          card.addEventListener("mouseenter", () => {
            gsap.to(card, { y: -5, duration: 0.3, ease: "power2.out" });
            if (icon) {
              gsap.to(icon, { scale: 1.1, rotation: 5, duration: 0.3, ease: "power2.out" });
            }
          });
          
          card.addEventListener("mouseleave", () => {
            gsap.to(card, { y: 0, duration: 0.3, ease: "power2.out" });
            if (icon) {
              gsap.to(icon, { scale: 1, rotation: 0, duration: 0.3, ease: "power2.out" });
            }
          });
        }
      });
    }

    // Cleanup function
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="w-full">
      {/* Company Story Section */}
      <section ref={storySectionRef} className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="story-title text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="story-paragraph text-lg text-gray-600 mb-6">
                It's important to take care of your home appliances like air conditioning unit, fridge, oven and TV so they last longer, work better, and help you keep energy costs down. Their maintenance is important to ensure efficient and reliable units that will serve you for years to come.
              </p>
              <p className="story-paragraph text-lg text-gray-600 mb-6">
                An important part of maintaining your AC unit is scheduling an annual air conditioner maintenance service—ideally before the cooling season begins—in order to make sure it is working as efficiently as possible. Customer Care Tune-up will ensure that your air conditioner is in tip-top working shape and that it will last for years to come.
              </p>
              <p className="story-paragraph text-lg text-gray-600">
                We have trained technicians to fix repair issues of Air Conditioners from all top brands like Bluestar, Daikan, Carrier, LG, Toshiba, Hitachi, Voltas, Onida, Godrej, Samsung and Panasonic.
              </p>
            </div>
            <div className="story-image-container">
              <img ref={storyImageRef} src={image} alt='Our Story' className="w-full h-auto rounded-lg shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section ref={servicesSectionRef} className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="services-title text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="services-subtitle text-lg text-gray-600">Professional repair services for all major home appliances</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div ref={el => serviceCardsRef.current[0] = el} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-xl font-semibold mb-4 text-blue-600">AC Repair Services</h3>
              <p className="text-gray-600 mb-4">
                We have trained technicians to fix repair issues of Air Conditioners from all top brands like Bluestar, Daikan, Carrier, LG, Toshiba, Hitachi, Voltas, Onida, Godrej, Samsung and Panasonic.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Annual maintenance service</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Efficiency optimization</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Preventive problem detection</span>
                </li>
              </ul>
            </div>
            <div ref={el => serviceCardsRef.current[1] = el} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-xl font-semibold mb-4 text-blue-600">TV Repair Services</h3>
              <p className="text-gray-600 mb-4">
                In Today's life, Television has become a necessity. Customer Care is best TV Repair service provider. We connect you with best TV repair professionals who can repair TV of all sizes and brands.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">All TV sizes and brands</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Highly qualified technicians</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Sony, LG, Samsung and more</span>
                </li>
              </ul>
            </div>
            <div ref={el => serviceCardsRef.current[2] = el} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-xl font-semibold mb-4 text-blue-600">Refrigerator Repair</h3>
              <p className="text-gray-600 mb-4">
                Customer Care is your best, most-trusted option for refrigerator repairs and maintenance. Staffed with technicians who are highly skilled, vetted, and guaranteed to fix all of your refrigerator repair needs.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Highly skilled technicians</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Local service at your home</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">All major brands covered</span>
                </li>
              </ul>
            </div>
            <div ref={el => serviceCardsRef.current[3] = el} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-xl font-semibold mb-4 text-blue-600">Microwave Oven Repair</h3>
              <p className="text-gray-600 mb-4">
                Microwave ovens are found in hundreds of millions of homes worldwide. Customer Care is here to fix any type of problems you have with your microwave oven, from improper heating to unexplained sparks.
              </p>
              <ul className="space-y-2">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">All types of microwave issues</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">Expert technicians you can trust</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-600">All top brands serviced</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Philosophy Section */}
      <section ref={philosophySectionRef} className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="philosophy-title text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Philosophy</h2>
            <p className="philosophy-subtitle text-lg text-gray-600">Customer satisfaction is our top priority</p>
          </div>
          <div ref={philosophyTextRef} className="max-w-4xl mx-auto">
            <p className="text-lg text-gray-600 mb-6 text-center">
              A customer, when he engages with a business, it's not merely an exchange of monetary value. Along with the cash he is also handing over his trust to the business. And if for some reason he is unhappy in that transaction, he'd be let down, he'd feel cheated.
            </p>
            <p className="text-lg text-gray-600 text-center">
              Customer satisfaction is one of the cornerstones of an exceptional relationship that is considered true customer loyalty for us at Customer Care.
            </p>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section ref={whyChooseSectionRef} className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="why-choose-title text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
            <p className="why-choose-subtitle text-lg text-gray-600">We're committed to providing the best service</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div ref={el => featureCardsRef.current[0] = el} className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow duration-300">
              <div className="feature-icon w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Lots of Technicians</h3>
              <p className="text-gray-600">We have a large team of skilled technicians ready to serve you</p>
            </div>
            <div ref={el => featureCardsRef.current[1] = el} className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow duration-300">
              <div className="feature-icon w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">We Are Trusted</h3>
              <p className="text-gray-600">Thousands of customers trust us with their appliance repair needs</p>
            </div>
            <div ref={el => featureCardsRef.current[2] = el} className="bg-white p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow duration-300">
              <div className="feature-icon w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Good Support</h3>
              <p className="text-gray-600">We provide excellent customer support before, during, and after service</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
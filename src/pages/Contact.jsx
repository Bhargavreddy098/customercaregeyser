// src/pages/Contact.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  // Refs for GSAP animations
  const contactSectionRef = useRef(null);
  const formSectionRef = useRef(null);
  const infoSectionRef = useRef(null);
  const formTitleRef = useRef(null);
  const formFieldsRef = useRef([]);
  const submitButtonRef = useRef(null);
  const infoTitleRef = useRef(null);
  const contactItemsRef = useRef([]);

  useEffect(() => {
    // Contact Section Animation
    const contactSection = contactSectionRef.current;
    if (contactSection) {
      const sectionTitle = contactSection.querySelector('.section-title');
      const sectionSubtitle = contactSection.querySelector('.section-subtitle');
      
      gsap.set([sectionTitle, sectionSubtitle], { opacity: 0, y: 30 });
      
      gsap.to([sectionTitle, sectionSubtitle], {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: contactSection,
          start: "top 70%",
          once: true
        }
      });
    }

    // Form Section Animation
    const formSection = formSectionRef.current;
    if (formSection) {
      const formTitle = formTitleRef.current;
      const formFields = formFieldsRef.current;
      const submitButton = submitButtonRef.current;
      
      gsap.set(formTitle, { opacity: 0, x: -30 });
      gsap.set(formFields, { opacity: 0, y: 20 });
      gsap.set(submitButton, { opacity: 0, y: 20 });
      
      const formTl = gsap.timeline({
        scrollTrigger: {
          trigger: formSection,
          start: "top 70%",
          once: true
        }
      });
      
      formTl.to(formTitle, { opacity: 1, x: 0, duration: 0.7, ease: "power2.out" })
            .to(formFields, { opacity: 1, y: 0, duration: 0.5, stagger: 0.1 }, "-=0.3")
            .to(submitButton, { opacity: 1, y: 0, duration: 0.5 }, "-=0.2");
            
      // Form fields focus animation
      formFields.forEach(field => {
        if (field) {
          const label = field.previousElementSibling;
          
          field.addEventListener("focus", () => {
            gsap.to(field, { 
              boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.3)", 
              duration: 0.3 
            });
            if (label) {
              gsap.to(label, { color: "#2563eb", duration: 0.3 });
            }
          });
          
          field.addEventListener("blur", () => {
            gsap.to(field, { 
              boxShadow: "0 0 0 0px rgba(59, 130, 246, 0)", 
              duration: 0.3 
            });
            if (label) {
              gsap.to(label, { color: "#374151", duration: 0.3 });
            }
          });
        }
      });
      
      // Submit button hover animation
      if (submitButton) {
        submitButton.addEventListener("mouseenter", () => {
          gsap.to(submitButton, { 
            scale: 1.05, 
            duration: 0.3, 
            ease: "power2.out" 
          });
        });
        
        submitButton.addEventListener("mouseleave", () => {
          gsap.to(submitButton, { 
            scale: 1, 
            duration: 0.3, 
            ease: "power2.out" 
          });
        });
      }
    }

    // Info Section Animation
    const infoSection = infoSectionRef.current;
    if (infoSection) {
      const infoTitle = infoTitleRef.current;
      const contactItems = contactItemsRef.current;
      const contactIcons = infoSection.querySelectorAll('.contact-icon');
      
      gsap.set(infoTitle, { opacity: 0, x: 30 });
      gsap.set(contactItems, { opacity: 0, y: 20 });
      gsap.set(contactIcons, { scale: 0, rotation: -180 });
      
      const infoTl = gsap.timeline({
        scrollTrigger: {
          trigger: infoSection,
          start: "top 70%",
          once: true
        }
      });
      
      infoTl.to(infoTitle, { opacity: 1, x: 0, duration: 0.7, ease: "power2.out" })
            .to(contactIcons, { scale: 1, rotation: 0, duration: 0.5, stagger: 0.1, ease: "back.out(1.7)" }, "-=0.3")
            .to(contactItems, { opacity: 1, y: 0, duration: 0.5, stagger: 0.15 }, "-=0.2");
            
      // Contact items hover animation
      contactItems.forEach(item => {
        if (item) {
          const icon = item.querySelector('.contact-icon');
          
          item.addEventListener("mouseenter", () => {
            gsap.to(item, { 
              x: 10, 
              duration: 0.3, 
              ease: "power2.out" 
            });
            if (icon) {
              gsap.to(icon, { 
                scale: 1.1, 
                rotation: 5, 
                duration: 0.3, 
                ease: "power2.out" 
              });
            }
          });
          
          item.addEventListener("mouseleave", () => {
            gsap.to(item, { 
              x: 0, 
              duration: 0.3, 
              ease: "power2.out" 
            });
            if (icon) {
              gsap.to(icon, { 
                scale: 1, 
                rotation: 0, 
                duration: 0.3, 
                ease: "power2.out" 
              });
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log(formData);
    alert('Thank you for contacting us. We will get back to you soon.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section 
        ref={contactSectionRef}
        className="py-16 px-4 sm:px-6 lg:px-8 text-white relative"
        style={{
          backgroundImage: "url('/man-repairing-circuit-board-laptop.jpg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Dark Overlay for Better Text Contrast */}
        <div className="absolute inset-0 bg-black/70"></div>

        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <h1 className="section-title text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
          <p className="section-subtitle text-xl max-w-3xl mx-auto">
            Get in touch with us for any appliance repair needs. We're here to help!
          </p>
        </div>
      </section>

      {/* Contact Information Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div ref={formSectionRef}>
              <h2 ref={formTitleRef} className="text-3xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Your Name
                    </label>
                    <input
                      ref={el => formFieldsRef.current[0] = el}
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <input
                      ref={el => formFieldsRef.current[1] = el}
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      ref={el => formFieldsRef.current[2] = el}
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                      Service Type
                    </label>
                    <select
                      ref={el => formFieldsRef.current[3] = el}
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                    >
                      <option value="">Select a service</option>
                      <option value="ac">AC Repair</option>
                      <option value="tv">TV Repair</option>
                      <option value="refrigerator">Refrigerator Repair</option>
                      <option value="microwave">Microwave Repair</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    ref={el => formFieldsRef.current[4] = el}
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300"
                  ></textarea>
                </div>
                <button
                  ref={submitButtonRef}
                  type="submit"
                  className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all duration-300"
                  style={{ background: 'linear-gradient(to right, #006fb6, #0056a3)' }}
                >
                  <Send className="w-5 h-5 mr-2" />
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div ref={infoSectionRef}>
              <h2 ref={infoTitleRef} className="text-3xl font-bold text-gray-900 mb-6">Contact Information</h2>
              <div className="space-y-6">
                <div ref={el => contactItemsRef.current[0] = el} className="flex items-start">
                  <Phone className="contact-icon w-6 h-6 text-blue-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold mb-1">Phone</h3>
                    <p className="text-gray-600">+91 8074596456</p>
                    <p className="text-gray-500 text-sm">Available 24/7 for emergency services</p>
                  </div>
                </div>
                <div ref={el => contactItemsRef.current[1] = el} className="flex items-start">
                  <Mail className="contact-icon w-6 h-6 text-blue-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold mb-1">Email</h3>
                    <p className="text-gray-600">customercare2628@gmail.com</p>
                    <p className="text-gray-500 text-sm">We'll respond within 24 hours</p>
                  </div>
                </div>
                <div ref={el => contactItemsRef.current[2] = el} className="flex items-start">
                  <Clock className="contact-icon w-6 h-6 text-blue-600 mr-4 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="text-lg font-semibold mb-1">Business Hours</h3>
                    <p className="text-gray-600">Monday - Saturday: 9:00 AM - 8:00 PM</p>
                    <p className="text-gray-600">Sunday: 10:00 AM - 6:00 PM</p>
                    <p className="text-gray-500 text-sm">Emergency services available 24/7</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
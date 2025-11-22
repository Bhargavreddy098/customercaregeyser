// src/pages/Services.jsx
import React, { useEffect, useRef } from 'react';
import { Phone, Wind, Tv, Refrigerator, Microwave, CheckCircle } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const Services = () => {
    // Refs for GSAP animations
    const heroRef = useRef(null);
    const acSectionRef = useRef(null);
    const tvSectionRef = useRef(null);
    const fridgeSectionRef = useRef(null);
    const microwaveSectionRef = useRef(null);
    const acImageRef = useRef(null);
    const tvImageRef = useRef(null);
    const fridgeImageRef = useRef(null);
    const microwaveImageRef = useRef(null);

    useEffect(() => {
        // Hero section animation
        const heroSection = heroRef.current;
        if (heroSection) {
            const heroTitle = heroSection.querySelector('.hero-title');
            const heroSubtitle = heroSection.querySelector('.hero-subtitle');
            
            gsap.set([heroTitle, heroSubtitle], { opacity: 0, y: 30 });
            
            gsap.to([heroTitle, heroSubtitle], {
                opacity: 1,
                y: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power2.out"
            });
        }

        // AC Section animation
        const acSection = acSectionRef.current;
        if (acSection) {
            const acContent = acSection.querySelector('.ac-content');
            const acImage = acImageRef.current;
            const acIcon = acSection.querySelector('.ac-icon');
            const acTitle = acSection.querySelector('.ac-title');
            const acCheckmarks = acSection.querySelectorAll('.ac-checkmark');
            const acButton = acSection.querySelector('.ac-button');
            
            gsap.set([acContent, acImage], { opacity: 0, x: -50 });
            gsap.set(acIcon, { scale: 0, rotation: -180 });
            gsap.set(acCheckmarks, { opacity: 0, x: -20 });
            gsap.set(acButton, { opacity: 0, y: 20 });
            
            const acTl = gsap.timeline({
                scrollTrigger: {
                    trigger: acSection,
                    start: "top 70%",
                    once: true
                }
            });
            
            acTl.to(acIcon, { scale: 1, rotation: 0, duration: 0.5, ease: "back.out(1.7)" })
               .to(acTitle, { opacity: 1, y: 0, duration: 0.5 }, "-=0.3")
               .to([acContent, acImage], { opacity: 1, x: 0, duration: 0.7, stagger: 0.2 }, "-=0.2")
               .to(acCheckmarks, { opacity: 1, x: 0, duration: 0.5, stagger: 0.1 }, "-=0.3")
               .to(acButton, { opacity: 1, y: 0, duration: 0.5 }, "-=0.2");
               
            // Hover animation for AC image
            if (acImage) {
                acImage.addEventListener("mouseenter", () => {
                    gsap.to(acImage, { scale: 1.03, duration: 0.3, ease: "power2.out" });
                });
                
                acImage.addEventListener("mouseleave", () => {
                    gsap.to(acImage, { scale: 1, duration: 0.3, ease: "power2.out" });
                });
            }
        }

        // TV Section animation
        const tvSection = tvSectionRef.current;
        if (tvSection) {
            const tvContent = tvSection.querySelector('.tv-content');
            const tvImage = tvImageRef.current;
            const tvIcon = tvSection.querySelector('.tv-icon');
            const tvTitle = tvSection.querySelector('.tv-title');
            const tvCheckmarks = tvSection.querySelectorAll('.tv-checkmark');
            const tvButton = tvSection.querySelector('.tv-button');
            
            gsap.set([tvContent, tvImage], { opacity: 0, x: 50 });
            gsap.set(tvIcon, { scale: 0, rotation: 180 });
            gsap.set(tvCheckmarks, { opacity: 0, x: 20 });
            gsap.set(tvButton, { opacity: 0, y: 20 });
            
            const tvTl = gsap.timeline({
                scrollTrigger: {
                    trigger: tvSection,
                    start: "top 70%",
                    once: true
                }
            });
            
            tvTl.to(tvIcon, { scale: 1, rotation: 0, duration: 0.5, ease: "back.out(1.7)" })
               .to(tvTitle, { opacity: 1, y: 0, duration: 0.5 }, "-=0.3")
               .to([tvContent, tvImage], { opacity: 1, x: 0, duration: 0.7, stagger: 0.2 }, "-=0.2")
               .to(tvCheckmarks, { opacity: 1, x: 0, duration: 0.5, stagger: 0.1 }, "-=0.3")
               .to(tvButton, { opacity: 1, y: 0, duration: 0.5 }, "-=0.2");
               
            // Hover animation for TV image
            if (tvImage) {
                tvImage.addEventListener("mouseenter", () => {
                    gsap.to(tvImage, { scale: 1.03, duration: 0.3, ease: "power2.out" });
                });
                
                tvImage.addEventListener("mouseleave", () => {
                    gsap.to(tvImage, { scale: 1, duration: 0.3, ease: "power2.out" });
                });
            }
        }

        // Refrigerator Section animation
        const fridgeSection = fridgeSectionRef.current;
        if (fridgeSection) {
            const fridgeContent = fridgeSection.querySelector('.fridge-content');
            const fridgeImage = fridgeImageRef.current;
            const fridgeIcon = fridgeSection.querySelector('.fridge-icon');
            const fridgeTitle = fridgeSection.querySelector('.fridge-title');
            const fridgeCheckmarks = fridgeSection.querySelectorAll('.fridge-checkmark');
            const fridgeButton = fridgeSection.querySelector('.fridge-button');
            
            gsap.set([fridgeContent, fridgeImage], { opacity: 0, x: -50 });
            gsap.set(fridgeIcon, { scale: 0, rotation: -180 });
            gsap.set(fridgeCheckmarks, { opacity: 0, x: -20 });
            gsap.set(fridgeButton, { opacity: 0, y: 20 });
            
            const fridgeTl = gsap.timeline({
                scrollTrigger: {
                    trigger: fridgeSection,
                    start: "top 70%",
                    once: true
                }
            });
            
            fridgeTl.to(fridgeIcon, { scale: 1, rotation: 0, duration: 0.5, ease: "back.out(1.7)" })
                   .to(fridgeTitle, { opacity: 1, y: 0, duration: 0.5 }, "-=0.3")
                   .to([fridgeContent, fridgeImage], { opacity: 1, x: 0, duration: 0.7, stagger: 0.2 }, "-=0.2")
                   .to(fridgeCheckmarks, { opacity: 1, x: 0, duration: 0.5, stagger: 0.1 }, "-=0.3")
                   .to(fridgeButton, { opacity: 1, y: 0, duration: 0.5 }, "-=0.2");
                   
            // Hover animation for fridge image
            if (fridgeImage) {
                fridgeImage.addEventListener("mouseenter", () => {
                    gsap.to(fridgeImage, { scale: 1.03, duration: 0.3, ease: "power2.out" });
                });
                
                fridgeImage.addEventListener("mouseleave", () => {
                    gsap.to(fridgeImage, { scale: 1, duration: 0.3, ease: "power2.out" });
                });
            }
        }

        // Microwave Section animation
        const microwaveSection = microwaveSectionRef.current;
        if (microwaveSection) {
            const microwaveContent = microwaveSection.querySelector('.microwave-content');
            const microwaveImage = microwaveImageRef.current;
            const microwaveIcon = microwaveSection.querySelector('.microwave-icon');
            const microwaveTitle = microwaveSection.querySelector('.microwave-title');
            const microwaveCheckmarks = microwaveSection.querySelectorAll('.microwave-checkmark');
            const microwaveButton = microwaveSection.querySelector('.microwave-button');
            
            gsap.set([microwaveContent, microwaveImage], { opacity: 0, x: 50 });
            gsap.set(microwaveIcon, { scale: 0, rotation: 180 });
            gsap.set(microwaveCheckmarks, { opacity: 0, x: 20 });
            gsap.set(microwaveButton, { opacity: 0, y: 20 });
            
            const microwaveTl = gsap.timeline({
                scrollTrigger: {
                    trigger: microwaveSection,
                    start: "top 70%",
                    once: true
                }
            });
            
            microwaveTl.to(microwaveIcon, { scale: 1, rotation: 0, duration: 0.5, ease: "back.out(1.7)" })
                      .to(microwaveTitle, { opacity: 1, y: 0, duration: 0.5 }, "-=0.3")
                      .to([microwaveContent, microwaveImage], { opacity: 1, x: 0, duration: 0.7, stagger: 0.2 }, "-=0.2")
                      .to(microwaveCheckmarks, { opacity: 1, x: 0, duration: 0.5, stagger: 0.1 }, "-=0.3")
                      .to(microwaveButton, { opacity: 1, y: 0, duration: 0.5 }, "-=0.2");
                      
            // Hover animation for microwave image
            if (microwaveImage) {
                microwaveImage.addEventListener("mouseenter", () => {
                    gsap.to(microwaveImage, { scale: 1.03, duration: 0.3, ease: "power2.out" });
                });
                
                microwaveImage.addEventListener("mouseleave", () => {
                    gsap.to(microwaveImage, { scale: 1, duration: 0.3, ease: "power2.out" });
                });
            }
        }

        // Button hover animations
        const buttons = document.querySelectorAll('.service-button');
        buttons.forEach(button => {
            button.addEventListener("mouseenter", () => {
                gsap.to(button, { scale: 1.05, duration: 0.3, ease: "power2.out" });
            });
            
            button.addEventListener("mouseleave", () => {
                gsap.to(button, { scale: 1, duration: 0.3, ease: "power2.out" });
            });
        });

        // Cleanup function
        return () => {
            ScrollTrigger.getAll().forEach(trigger => trigger.kill());
        };
    }, []);

    return (
        <div className="w-full">
            {/* Hero Section */}
            <section
                ref={heroRef}
                className="py-26 px-4 sm:px-6 lg:px-8 text-white relative"
                style={{
                    backgroundImage: "url('/man-repairing-circuit-board-laptop.jpg')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed'
                }}
            >
                {/* Optional Dark Overlay for Better Text Contrast */}
                <div className="absolute inset-0 bg-black/70"></div>

                <div className="relative z-10 max-w-9xl mx-auto text-center">
                    <h1 className="hero-title text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
                    <p className="hero-subtitle text-xl max-w-3xl mx-auto">
                        Professional repair services for all your home appliances
                    </p>
                </div>
            </section>

            {/* AC Repair Section */}
            <section ref={acSectionRef} id="ac" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="ac-content">
                            <div className="flex items-center mb-4">
                                <div className="ac-icon w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                                    <Wind className="w-8 h-8 text-blue-600" />
                                </div>
                                <h2 className="ac-title text-3xl font-bold text-gray-900">AC Repair Services</h2>
                            </div>
                            <p className="text-lg text-gray-600 mb-6">
                                It's important to take care of your air conditioning unit so it lasts longer, works better, and helps you keep energy costs down. Their maintenance is important to ensure efficient and reliable units that will serve you for years to come.
                            </p>
                            <p className="text-lg text-gray-600 mb-6">
                                An important part of maintaining your AC unit is scheduling an annual air conditioner maintenance service—ideally before the cooling season begins—in order to make sure it is working as efficiently as possible. Customer Care Tune-up will ensure that your air conditioner is in tip-top working shape and that it will last for years to come.
                            </p>
                            <p className="text-lg text-gray-600 mb-6">
                                Plus, our experts can address smaller problems that could grow into larger and potentially costly issues in the future. We have trained technicians to fix repair issues of Air Conditioners from all top brands like Bluestar, Daikan, Carrier, LG, Toshiba, Hitachi, Voltas, Onida, Godrej, Samsung and Panasonic.
                            </p>
                            <div className="space-y-3 mb-8">
                                <div className="ac-checkmark flex items-start">
                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">Annual maintenance service</span>
                                </div>
                                <div className="ac-checkmark flex items-start">
                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">Efficiency optimization</span>
                                </div>
                                <div className="ac-checkmark flex items-start">
                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">Preventive problem detection</span>
                                </div>
                                <div className="ac-checkmark flex items-start">
                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">All major brands serviced</span>
                                </div>
                            </div>
                            <a
                                href="tel:+918074596456"
                                className="ac-button service-button inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300"
                                style={{ background: 'linear-gradient(to right, #006fb6, #0056a3)' }}
                            >
                                <Phone className="w-5 h-5 mr-2" />
                                Call for AC Service: +91 8074596456
                            </a>
                        </div>
                        <div className="ac-image-container">
                            <img ref={acImageRef} src="/checking-conditioner.jpg" alt="AC Repair Service" className="w-full h-auto rounded-lg" />
                        </div>
                    </div>
                </div>
            </section>

            {/* TV Repair Section */}
            <section ref={tvSectionRef} id="tv" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-100">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="tv-image-container order-2 lg:order-1">
                            <img ref={tvImageRef} src="/young-female-inventor-creating-her-workshop.jpg" alt="TV Repair Service" className="w-full h-auto rounded-lg" />
                        </div>
                        <div className="tv-content order-1 lg:order-2">
                            <div className="flex items-center mb-4">
                                <div className="tv-icon w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                                    <Tv className="w-8 h-8 text-blue-600" />
                                </div>
                                <h2 className="tv-title text-3xl font-bold text-gray-900">TV Repair Services</h2>
                            </div>
                            <p className="text-lg text-gray-600 mb-6">
                                In Today's life, Television has become a necessity. Whether it is a shop, shopping mall, home or workplace, a TV is seen everywhere. Television provides all kinds of entertainment stuff such as reality shows, songs, movies and many more.
                            </p>
                            <p className="text-lg text-gray-600 mb-6">
                                TV is a useful appliance in our life. Customer Care is best TV Repair service provider in Hyderabad. We connect you with best TV repair professionals who can repair TV of all sizes and brands.
                            </p>
                            <p className="text-lg text-gray-600 mb-6">
                                All our TV technicians are highly qualified to repair TV of any brand like Sony, LG, Hitachi, Onida, Godrej, Samsung, Mitsubishi, Toshi and Panasonic.
                            </p>
                            <div className="space-y-3 mb-8">
                                <div className="tv-checkmark flex items-start">
                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">All TV sizes and brands</span>
                                </div>
                                <div className="tv-checkmark flex items-start">
                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">Highly qualified technicians</span>
                                </div>
                                <div className="tv-checkmark flex items-start">
                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">Sony, LG, Samsung and more</span>
                                </div>
                                <div className="tv-checkmark flex items-start">
                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">Quick and reliable service</span>
                                </div>
                            </div>
                            <a
                                href="tel:+918074596456"
                                className="tv-button service-button inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300"
                                style={{ background: 'linear-gradient(to right, #006fb6, #0056a3)' }}
                            >
                                <Phone className="w-5 h-5 mr-2" />
                                Call for TV Service: +91 8074596456
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Refrigerator Repair Section */}
            <section ref={fridgeSectionRef} id="refrigerator" className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="fridge-content">
                            <div className="flex items-center mb-4">
                                <div className="fridge-icon w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                                    <Refrigerator className="w-8 h-8 text-blue-600" />
                                </div>
                                <h2 className="fridge-title text-3xl font-bold text-gray-900">Refrigerator Repair</h2>
                            </div>
                            <p className="text-lg text-gray-600 mb-6">
                                Customer Care is your best, most-trusted option for refrigerator repairs and maintenance. Staffed with technicians who are highly skilled, vetted, and guaranteed to fix all of your refrigerator repair needs, we are your best choice for any refrigerator repair, no matter where you bought it.
                            </p>
                            <p className="text-lg text-gray-600 mb-6">
                                Our local technicians are always near you – we come right to your house. We at Customer Care fixes most major appliances and HVAC systems of refrigerators of brands LG, Toshiba, Hitachi, Mitabushi, Onida, Godrej, Samsung and Panasonic.
                            </p>
                            <div className="space-y-3 mb-8">
                                <div className="fridge-checkmark flex items-start">
                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">Highly skilled technicians</span>
                                </div>
                                <div className="fridge-checkmark flex items-start">
                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">Local service at your home</span>
                                </div>
                                <div className="fridge-checkmark flex items-start">
                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">All major brands covered</span>
                                </div>
                                <div className="fridge-checkmark flex items-start">
                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">Guaranteed repair service</span>
                                </div>
                            </div>
                            <a
                                href="tel:+918074596456"
                                className="fridge-button service-button inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300"
                                style={{ background: 'linear-gradient(to right, #006fb6, #0056a3)' }}
                            >
                                <Phone className="w-5 h-5 mr-2" />
                                Call for Refrigerator Service: +91 8074596456
                            </a>
                        </div>
                        <div className="fridge-image-container">
                            <img ref={fridgeImageRef} src="/freepik__the-style-is-modern-and-it-is-a-detailed-illustrat__24935.png" alt="Refrigerator Repair Service" className="w-full h-auto rounded-lg" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Microwave Repair Section */}
            <section ref={microwaveSectionRef} id="microwave" className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-100">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="microwave-image-container order-2 lg:order-1">
                            <img ref={microwaveImageRef} src="/freepik__the-style-is-modern-and-it-is-a-detailed-illustrat__24936.png" alt="Microwave Repair Service" className="w-full h-auto rounded-lg" />
                        </div>
                        <div className="microwave-content order-1 lg:order-2">
                            <div className="flex items-center mb-4">
                                <div className="microwave-icon w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                                    <Microwave className="w-8 h-8 text-blue-600" />
                                </div>
                                <h2 className="microwave-title text-3xl font-bold text-gray-900">Microwave Oven Repair</h2>
                            </div>
                            <p className="text-lg text-gray-600 mb-6">
                                Microwave ovens are found in hundreds of millions of homes worldwide. Making hot food quickly and easily accessible to you and your family, they are truly a miracle of modern technology.
                            </p>
                            <p className="text-lg text-gray-600 mb-6">
                                Extremely efficient in their use of electricity, microwave ovens use microwave radiation also known as heat. When this process is hindered by broken or damaged parts, it's time for a microwave oven repair and services from experts you can trust.
                            </p>
                            <p className="text-lg text-gray-600 mb-6">
                                Customer Care is here to fix any type of problems you have with your microwave oven, from improper heating to unexplained sparks. The top brands of micro wave ovens we repair include LG, Toshiba, Hitachi, Mitabushi, Onida, Godrej, Samsung and Panasonic.
                            </p>
                            <div className="space-y-3 mb-8">
                                <div className="microwave-checkmark flex items-start">
                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">All types of microwave issues</span>
                                </div>
                                <div className="microwave-checkmark flex items-start">
                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">Expert technicians you can trust</span>
                                </div>
                                <div className="microwave-checkmark flex items-start">
                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">All top brands serviced</span>
                                </div>
                                <div className="microwave-checkmark flex items-start">
                                    <CheckCircle className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                                    <span className="text-gray-700">Quick and efficient service</span>
                                </div>
                            </div>
                            <a
                                href="tel:+918074596456"
                                className="microwave-button service-button inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-300"
                                style={{ background: 'linear-gradient(to right, #006fb6, #0056a3)' }}
                            >
                                <Phone className="w-5 h-5 mr-2" />
                                Call for Microwave Service: +91 8074596456
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Services;
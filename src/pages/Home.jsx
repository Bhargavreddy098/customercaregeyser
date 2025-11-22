// src/pages/Home.jsx
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight, Phone, Mail, MapPin, Star, Check, Wrench, Tv, Refrigerator, Microwave, Wind, Quote, ArrowRight, Award, Clock, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Custom hook for slider functionality
const useSlider = (items, interval = 5000) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAutoPlaying, setIsAutoPlaying] = useState(true);
    const [isTransitioning, setIsTransitioning] = useState(false);
    const intervalRef = useRef(null);

    const goToItem = useCallback((index) => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        setCurrentIndex(index);
        setTimeout(() => setIsTransitioning(false), 700);
    }, [isTransitioning]);

    const goToPrevious = useCallback(() => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        setCurrentIndex(prev => (prev - 1 + items.length) % items.length);
        setTimeout(() => setIsTransitioning(false), 700);
    }, [items.length, isTransitioning]);

    const goToNext = useCallback(() => {
        if (isTransitioning) return;
        setIsTransitioning(true);
        setCurrentIndex(prev => (prev + 1) % items.length);
        setTimeout(() => setIsTransitioning(false), 700);
    }, [items.length, isTransitioning]);

    // Auto-play functionality
    useEffect(() => {
        if (!isAutoPlaying) return;

        intervalRef.current = setInterval(() => {
            goToNext();
        }, interval);

        return () => clearInterval(intervalRef.current);
    }, [isAutoPlaying, goToNext, interval]);

    return {
        currentIndex,
        setIsAutoPlaying,
        goToItem,
        goToPrevious,
        goToNext,
        isTransitioning
    };
};

// Custom hook for touch gestures
const useTouchGestures = (onSwipeLeft, onSwipeRight) => {
    const [touchStart, setTouchStart] = useState(null);
    const [touchEnd, setTouchEnd] = useState(null);

    const minSwipeDistance = 50;

    const onTouchStart = (e) => {
        setTouchEnd(null);
        setTouchStart(e.targetTouches[0].clientX);
    };

    const onTouchMove = (e) => {
        setTouchEnd(e.targetTouches[0].clientX);
    };

    const onTouchEnd = () => {
        if (!touchStart || !touchEnd) return;

        const distance = touchStart - touchEnd;
        const isLeftSwipe = distance > minSwipeDistance;
        const isRightSwipe = distance < -minSwipeDistance;

        if (isLeftSwipe && onSwipeLeft) {
            onSwipeLeft();
        }
        if (isRightSwipe && onSwipeRight) {
            onSwipeRight();
        }
    };

    return {
        onTouchStart,
        onTouchMove,
        onTouchEnd
    };
};

// Animated counter component for statistics
const AnimatedCounter = ({ end, duration = 2000, suffix = "" }) => {
    const [count, setCount] = useState(0);
    const counterRef = useRef(null);
    const countObj = { count: 0 };

    useEffect(() => {
        const counter = counterRef.current;
        if (!counter) return;

        // Create a GSAP timeline for the counter animation
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: counter,
                start: "top 80%",
                once: true
            }
        });

        tl.to(countObj, {
            count: end,
            duration: duration / 1000,
            ease: "power2.out",
            onUpdate: () => {
                setCount(Math.floor(countObj.count));
            }
        });

        return () => {
            tl.kill();
        };
    }, [end, duration]);

    return <span ref={counterRef}>{count}{suffix}</span>;
};

// Service card component with GSAP animations
const ServiceCard = ({ icon, title, description, index }) => {
    const cardRef = useRef(null);

    useEffect(() => {
        const card = cardRef.current;
        if (!card) return;

        // Initial state
        gsap.set(card, { opacity: 0, y: 30 });

        // Create scroll trigger animation
        gsap.to(card, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: index * 0.1,
            ease: "power2.out",
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                once: true
            }
        });

        // Hover animation
        const hoverTl = gsap.timeline({ paused: true });
        hoverTl.to(card.querySelector(".icon-container"), {
            scale: 1.1,
            rotation: 6,
            duration: 0.3,
            ease: "power2.out"
        });
        hoverTl.to(card.querySelector(".title"), {
            color: "#2563eb",
            duration: 0.3
        }, 0);
        hoverTl.to(card.querySelector(".bottom-line"), {
            width: "100%",
            duration: 0.5,
            ease: "power2.out"
        }, 0);

        // Add event listeners
        const handleMouseEnter = () => hoverTl.play();
        const handleMouseLeave = () => hoverTl.reverse();

        card.addEventListener("mouseenter", handleMouseEnter);
        card.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            card.removeEventListener("mouseenter", handleMouseEnter);
            card.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, [index]);

    return (
        <div
            ref={cardRef}
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 group overflow-hidden relative"
        >
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-50 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="icon-container w-16 h-16 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center mb-4 text-blue-600">
                {icon}
            </div>
            <h3 className="title text-xl font-semibold mb-2">{title}</h3>
            <p className="text-gray-600 mt-2 leading-relaxed">{description}</p>
            <div className="mt-3 text-sm text-blue-600 font-medium flex items-center">
                <Check className="w-4 h-4 mr-1" />
                <span>Serving families like yours since 2015</span>
            </div>

            <div className="bottom-line absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-blue-500 to-blue-600"></div>
        </div>
    );
};

// Testimonial card component with GSAP animations
const TestimonialCard = ({ testimonial, isActive }) => {
    const cardRef = useRef(null);

    useEffect(() => {
        const card = cardRef.current;
        if (!card) return;

        // Animate based on active state
        gsap.to(card, {
            scale: isActive ? 1.05 : 0.95,
            opacity: isActive ? 1 : 0.7,
            duration: 0.7,
            ease: "power2.out"
        });

        // Animate stars
        const stars = card.querySelectorAll(".star");
        stars.forEach((star, i) => {
            gsap.to(star, {
                opacity: 0.5,
                duration: 1,
                repeat: -1,
                yoyo: true,
                ease: "power2.inOut",
                delay: i * 0.2
            });
        });

        // Animate quote icon
        gsap.to(card.querySelector(".quote-icon"), {
            scale: 1.2,
            duration: 1,
            repeat: -1,
            yoyo: true,
            ease: "power2.inOut"
        });
    }, [isActive]);

    return (
        <div ref={cardRef} className="bg-white bg-opacity-95 backdrop-blur-sm p-8 rounded-2xl shadow-2xl max-w-3xl mx-auto">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                <div className="flex-shrink-0">
                    <div className="relative">
                        <img
                            src={testimonial.image}
                            alt={testimonial.name}
                            className="w-20 h-20 rounded-full object-cover border-4 border-blue-100"
                        />
                        <div className="quote-icon absolute -bottom-1 -right-1 w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                            <Quote className="w-3 h-3 text-white" />
                        </div>
                    </div>
                </div>
                <div className="flex-grow text-center md:text-left">
                    <div className="flex justify-center md:justify-start mb-3">
                        {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="star w-5 h-5 text-yellow-400 fill-current" />
                        ))}
                    </div>
                    <p className="text-gray-700 text-lg italic mb-4">
                        "{testimonial.text}"
                    </p>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                </div>
            </div>
        </div>
    );
};

const Home = () => {
    // Data
    const images = [
        { id: 1, src: "/acbanner2.jpg", alt: "AC Repair Service" },
        { id: 2, src: "/checking-conditioner.jpg", alt: "Home Appliance Repair" }
    ];

    const testimonials = [
        {
            id: 1,
            name: "Rajesh Kumar",
            rating: 5,
            text: "Excellent service! The technician was professional and fixed our AC quickly. Highly recommend!",
            image: "https://picsum.photos/seed/person1/100/100.jpg"
        },
        {
            id: 2,
            name: "Priya Sharma",
            rating: 5,
            text: "Quick response time and affordable pricing. They fixed our refrigerator issue in no time. Very satisfied.",
            image: "https://picsum.photos/seed/person2/100/100.jpg"
        },
        {
            id: 3,
            name: "Amit Patel",
            rating: 5,
            text: "The team was very knowledgeable and repaired my microwave oven perfectly. Will definitely use their services again.",
            image: "https://picsum.photos/seed/person3/100/100.jpg"
        },
        {
            id: 4,
            name: "Sneha Reddy",
            rating: 5,
            text: "Outstanding customer service! They were transparent about the repair process and the pricing was reasonable.",
            image: "https://picsum.photos/seed/person4/100/100.jpg"
        }
    ];

    // ✅ HUMANIZED SERVICES COPY
    const services = [
        {
            icon: <Wind className="w-8 h-8" />,
            title: "AC Repair That Brings Relief",
            description: "When your AC breaks on a scorching day, we don't just fix it — we restore your comfort and peace of mind. Fast, friendly, and fair."
        },
        {
            icon: <Tv className="w-8 h-8" />,
            title: "TV Repair for Family Moments",
            description: "Movie nights matter. We get your screen back in action so you never miss a laugh, a goal, or a shared moment with loved ones."
        },
        {
            icon: <Refrigerator className="w-8 h-8" />,
            title: "Fridge Repairs That Save Your Food",
            description: "A broken fridge means spoiled groceries and stress. We respond quickly to protect what's inside — and your wallet."
        },
        {
            icon: <Microwave className="w-8 h-8" />,
            title: "Microwave Magic, Restored",
            description: "From reheating leftovers to quick meals — we bring back the convenience you rely on every single day."
        }
    ];

    // ✅ HUMANIZED FEATURES COPY
    const features = [
        {
            icon: <Clock className="w-8 h-8" />,
            title: "We Show Up When You Need Us",
            description: "No endless waiting. Our technicians arrive on time, ready to help — because your time is precious."
        },
        {
            icon: <Shield className="w-8 h-8" />,
            title: "Honest Repairs, No Surprises",
            description: "We explain what's wrong, what it costs, and why — before we start. No hidden fees, ever."
        },
        {
            icon: <Award className="w-8 h-8" />,
            title: "Skilled Hands, Kind Hearts",
            description: "Our team treats your home like their own — respectful, clean, and always ready to listen."
        }
    ];

    const brandLogos = [
        { id: 1, name: "LG", src: "/lg.jpg" },
        { id: 2, name: "Samsung", src: "/samsung.png" },
        { id: 3, name: "Bluestar", src: "/blustar.png" },
        { id: 4, name: "Daikin", src: "/Daikin-Logo.jpg" },
        { id: 5, name: "carrier", src: "/carrier.png" },
        { id: 6, name: "Voltas", src: "/voltas.jpg" },
        { id: 7, name: "Onida", src: "/onidalogo.svg" },
        { id: 8, name: "Godrej", src: "/godrej.jpg" },
        { id: 9, name: "Panasonic", src: "/panasonic-logo.jpg" },
        { id: 10, name: "Hitachi", src: "/Hitachi-Logo.png" },
        { id: 11, name: "Toshiba", src: "/toshiba.jpg" },
        { id: 12, name: "Mitsubishi", src: "/mitsubishi.jpg" }
    ];

    // Custom hooks
    const {
        currentIndex: currentSlide,
        setIsAutoPlaying: setMainSliderAutoPlaying,
        goToItem: goToSlide,
        goToPrevious,
        goToNext,
        isTransitioning
    } = useSlider(images);

    const {
        currentIndex: currentTestimonial,
        setIsAutoPlaying: setTestimonialAutoPlaying,
        goToItem: goToTestimonial,
        goToPrevious: goToPreviousTestimonial,
        goToNext: goToNextTestimonial
    } = useSlider(testimonials);

    const { onTouchStart, onTouchMove, onTouchEnd } = useTouchGestures(
        goToNext,
        goToPrevious
    );

    // Refs for GSAP animations
    const servicesRef = useRef(null);
    const logosRef = useRef(null);
    const featuresRef = useRef(null);
    const statsRef = useRef(null);
    const testimonialsRef = useRef(null);
    const brandSliderRef = useRef(null);

    // GSAP animations
    useEffect(() => {
        // Brand logos slider animation
        const brandSlider = brandSliderRef.current;
        if (brandSlider) {
            const brandLogos = brandSlider.querySelectorAll(".brand-logo");
            const totalWidth = Array.from(brandLogos).reduce((total, logo) => total + logo.offsetWidth, 0);
            
            // Clone the logos for infinite scroll
            const sliderContainer = brandSlider.querySelector(".slider-container");
            const clonedLogos = Array.from(brandLogos).map(logo => {
                const clone = logo.cloneNode(true);
                clone.classList.add("clone");
                return clone;
            });
            
            clonedLogos.forEach(clone => sliderContainer.appendChild(clone));
            
            // Create the infinite scroll animation
            const tl = gsap.timeline({ repeat: -1 });
            tl.to(sliderContainer, {
                x: -totalWidth,
                duration: 30,
                ease: "none"
            });
            
            // Pause on hover
            brandSlider.addEventListener("mouseenter", () => tl.pause());
            brandSlider.addEventListener("mouseleave", () => tl.resume());
            
            return () => {
                tl.kill();
            };
        }
    }, []);

    useEffect(() => {
        // Services section animation
        const servicesSection = servicesRef.current;
        if (servicesSection) {
            const title = servicesSection.querySelector(".section-title");
            const description = servicesSection.querySelector(".section-description");
            
            gsap.set([title, description], { opacity: 0, y: 30 });
            
            gsap.to([title, description], {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: servicesSection,
                    start: "top 80%"
                }
            });
        }
    }, []);

    useEffect(() => {
        // Features section animation
        const featuresSection = featuresRef.current;
        if (featuresSection) {
            const title = featuresSection.querySelector(".section-title");
            const description = featuresSection.querySelector(".section-description");
            const featureCards = featuresSection.querySelectorAll(".feature-card");
            
            gsap.set([title, description, featureCards], { opacity: 0, y: 30 });
            
            gsap.to([title, description], {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: featuresSection,
                    start: "top 80%"
                }
            });
            
            gsap.to(featureCards, {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: featuresSection,
                    start: "top 80%",
                    delay: 0.3
                }
            });
            
            // Floating animation for feature icons
            featureCards.forEach(card => {
                const icon = card.querySelector(".feature-icon");
                if (icon) {
                    gsap.to(icon, {
                        y: -10,
                        duration: 2,
                        repeat: -1,
                        yoyo: true,
                        ease: "power1.inOut"
                    });
                }
            });
        }
    }, []);

    useEffect(() => {
        // Stats section animation
        const statsSection = statsRef.current;
        if (statsSection) {
            const statCards = statsSection.querySelectorAll(".stat-card");
            
            gsap.set(statCards, { scale: 0.9, opacity: 0 });
            
            gsap.to(statCards, {
                scale: 1,
                opacity: 1,
                duration: 0.8,
                stagger: 0.2,
                ease: "back.out(1.7)",
                scrollTrigger: {
                    trigger: statsSection,
                    start: "top 80%"
                }
            });
            
            // Hover animation
            statCards.forEach(card => {
                card.addEventListener("mouseenter", () => {
                    gsap.to(card, {
                        scale: 1.05,
                        duration: 0.3,
                        ease: "power2.out"
                    });
                });
                
                card.addEventListener("mouseleave", () => {
                    gsap.to(card, {
                        scale: 1,
                        duration: 0.3,
                        ease: "power2.out"
                    });
                });
            });
        }
    }, []);

    useEffect(() => {
        // Testimonials section animation
        const testimonialsSection = testimonialsRef.current;
        if (testimonialsSection) {
            const title = testimonialsSection.querySelector(".section-title");
            const description = testimonialsSection.querySelector(".section-description");
            
            gsap.set([title, description], { opacity: 0, y: 30 });
            
            gsap.to([title, description], {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: testimonialsSection,
                    start: "top 80%"
                }
            });
        }
    }, []);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'ArrowLeft') goToPrevious();
            if (e.key === 'ArrowRight') goToNext();
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [goToPrevious, goToNext]);

    const [imageErrors, setImageErrors] = useState({});
    const handleImageError = (imageId) => {
        setImageErrors(prev => ({ ...prev, [imageId]: true }));
    };

    const imageFallback = (
        <div className="w-full h-full bg-gray-300 flex items-center justify-center">
            <div className="text-center">
                <Wrench className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Image not available</p>
            </div>
        </div>
    );

    return (
        <div className="w-full">
            {/* Hero Image Slider */}
            <section
                className="relative h-[400px] md:h-[500px] overflow-hidden bg-gray-200"
                onMouseEnter={() => setMainSliderAutoPlaying(false)}
                onMouseLeave={() => setMainSliderAutoPlaying(true)}
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
            >
                <div
                    className={`flex h-full transition-transform ${isTransitioning ? 'duration-700' : 'duration-300'} ease-in-out`}
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                >
                    {images.map((image, index) => (
                        <div
                            key={image.id}
                            className={`min-w-full h-full relative transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'
                                }`}
                        >
                            {imageErrors[image.id] ? (
                                imageFallback
                            ) : (
                                <img
                                    src={image.src}
                                    alt={image.alt}
                                    className="w-full h-full object-cover"
                                    onError={() => handleImageError(image.id)}
                                    loading="eager"
                                />
                            )}
                        </div>
                    ))}
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

                <button
                    onClick={goToPrevious}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 text-gray-800 p-3 rounded-full hover:bg-white transition-all duration-300 shadow-lg z-10 hover:scale-110"
                    aria-label="Previous slide"
                >
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                    onClick={goToNext}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 text-gray-800 p-3 rounded-full hover:bg-white transition-all duration-300 shadow-lg z-10 hover:scale-110"
                    aria-label="Next slide"
                >
                    <ChevronRight className="w-6 h-6" />
                </button>

                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
                    {images.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => goToSlide(index)}
                            className={`h-1 transition-all duration-300 ${currentSlide === index
                                ? 'w-8 bg-white'
                                : 'w-4 bg-white/50 hover:bg-white/75'
                                }`}
                            aria-label={`Go to slide ${index + 1}`}
                        />
                    ))}
                </div>
            </section>

            {/* Brand Logos Slider */}
            <section ref={logosRef} className="py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-8">
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">We Service All Major Brands</h2>
                        <p className="text-gray-600">Trusted by leading appliance manufacturers</p>
                    </div>

                    <div ref={brandSliderRef} className="overflow-hidden relative">
                        <div className="slider-container flex gap-8 md:gap-12">
                            {brandLogos.map((brand, index) => (
                                <div key={`brand-${index}`} className="brand-logo flex-shrink-0 w-24 md:w-32 text-center">
                                    <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
                                        <img
                                            src={brand.src}
                                            alt={brand.name}
                                            className="h-12 md:h-16 w-auto object-contain mx-auto"
                                            onError={(e) => {
                                                e.target.onerror = null;
                                                e.target.src = `https://via.placeholder.com/150x80/f0f0f0/808080?text=${brand.name}`;
                                            }}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section - HUMANIZED */}
            <section ref={servicesRef} className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="section-title text-3xl md:text-4xl font-bold text-gray-900 mb-4">We Fix More Than Appliances</h2>
                        <p className="section-description text-lg text-gray-600 max-w-2xl mx-auto">
                            We restore comfort, convenience, and calm to your everyday life — one repair at a time.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {services.map((service, index) => (
                            <ServiceCard
                                key={index}
                                icon={service.icon}
                                title={service.title}
                                description={service.description}
                                index={index}
                            />
                        ))}
                    </div>
                    <div className="text-center mt-10">
                        <Link
                            to="/services"
                            className="inline-flex items-center px-6 py-3 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
                            style={{ background: 'linear-gradient(to right, #006fb6, #0056a3)' }}
                        >
                            View All Services
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Features Section - HUMANIZED */}
            <section ref={featuresRef} className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="section-title text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Families Trust Us</h2>
                        <p className="section-description text-lg text-gray-600 max-w-2xl mx-auto">
                            Because we care as much about your home as you do.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {features.map((feature, index) => (
                            <div key={index} className="feature-card text-center group">
                                <div className="feature-icon w-16 h-16 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl flex items-center justify-center mx-auto mb-4 text-blue-600">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                                <p className="text-gray-600">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                    <div className="text-center mt-8">
                        <p className="text-gray-600 italic">
                            "We're not just technicians — we're your neighbors, parents, and friends."
                        </p>
                    </div>
                </div>
            </section>

            {/* Statistics Section */}
            <section ref={statsRef} className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="stat-card flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-xl shadow-lg flex flex-col md:flex-row justify-between items-center gap-6" style={{ background: 'linear-gradient(to right, #006fb6, #0056a3)' }}>
                            <div className="text-center">
                                <div className="text-3xl md:text-4xl font-bold">
                                    <AnimatedCounter end={3450} suffix="+" />
                                </div>
                                <div className="text-sm md:text-base uppercase tracking-wide mt-1">SOLVED COMPLAINTS</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl md:text-4xl font-bold">
                                    <AnimatedCounter end={1040} />
                                </div>
                                <div className="text-sm md:text-base uppercase tracking-wide mt-1">BEST 5 STAR RATINGS</div>
                            </div>
                        </div>

                        <div className="stat-card flex-1 bg-gradient-to-r from-blue-700 to-blue-800 text-white p-6 rounded-xl shadow-lg flex flex-col md:flex-row justify-between items-center gap-6" style={{ background: 'linear-gradient(to right, #0056a3, #004d90)' }}>
                            <div className="text-center">
                                <div className="text-3xl md:text-4xl font-bold">
                                    <AnimatedCounter end={80} />
                                </div>
                                <div className="text-sm md:text-base uppercase tracking-wide mt-1">WORKING PLACES</div>
                            </div>
                            <div className="text-center">
                                <div className="text-3xl md:text-4xl font-bold">
                                    <AnimatedCounter end={2850} />
                                </div>
                                <div className="text-sm md:text-base uppercase tracking-wide mt-1">HAPPY CLIENTS</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section
                ref={testimonialsRef}
                className="relative py-16 px-4 sm:px-6 lg:px-8 overflow-hidden"
                style={{
                    backgroundImage: "url('/technician-repairing-computer-motherboard-with-screwdriver.jpg')",
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'fixed'
                }}
            >
                {/* <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-800/90"></div> */}

                <div className="relative z-10 max-w-7xl mx-auto">
                    <div className="text-center mb-12">
                        <h2 className="section-title text-3xl md:text-4xl font-bold text-white mb-4">What Our Clients Say</h2>
                        <p className="section-description text-xl text-blue-100">Don't just take our word for it</p>
                    </div>

                    <div
                        className="relative"
                        onMouseEnter={() => setTestimonialAutoPlaying(false)}
                        onMouseLeave={() => setTestimonialAutoPlaying(true)}
                    >
                        <div className="overflow-hidden">
                            <div
                                className="flex transition-transform duration-700 ease-in-out"
                                style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
                            >
                                {testimonials.map((testimonial) => (
                                    <div key={testimonial.id} className="min-w-full px-4">
                                        <TestimonialCard
                                            testimonial={testimonial}
                                            isActive={testimonial.id === testimonials[currentTestimonial].id}
                                        />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={goToPreviousTestimonial}
                            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 md:-translate-x-12 bg-white/90 text-blue-600 p-3 rounded-full hover:bg-white transition-all duration-300 shadow-lg hover:scale-110"
                            aria-label="Previous testimonial"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                            onClick={goToNextTestimonial}
                            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 md:-translate-x-12 bg-white/90 text-blue-600 p-3 rounded-full hover:bg-white transition-all duration-300 shadow-lg hover:scale-110"
                            aria-label="Next testimonial"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>

                        <div className="flex justify-center mt-8 space-x-2">
                            {testimonials.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToTestimonial(index)}
                                    className={`w-3 h-3 rounded-full transition-all duration-300 ${currentTestimonial === index
                                        ? 'bg-white w-8'
                                        : 'bg-white/50 hover:bg-white/75'
                                        }`}
                                    aria-label={`Go to testimonial ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
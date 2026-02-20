import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send,
  CheckCircle2,
  Loader2
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const contactInfo = [
  {
    icon: MapPin,
    title: 'Office Address',
    content: 'Rattansi Educational Trust Building, Koinange Street, Nairobi, Kenya',
    link: 'https://maps.google.com/?q=Rattansi+Educational+Trust+Building+Koinange+Street+Nairobi',
  },
  {
    icon: Phone,
    title: 'Phone Number',
    content: '+254 714 126 920',
    link: 'tel:+254714126920',
  },
  {
    icon: Mail,
    title: 'Email Address',
    content: 'info@bookright.co.ke',
    link: 'mailto:info@bookright.co.ke',
  },
  {
    icon: Clock,
    title: 'Business Hours',
    content: 'Monday - Friday: 8:00 AM - 5:00 PM',
    link: null,
  },
];

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset after showing success
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
      });
    }, 3000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      gsap.fromTo(
        '.contact-hero-content',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.contact-hero',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Info cards animation
      gsap.fromTo(
        '.info-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.info-section',
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Form animation
      gsap.fromTo(
        '.contact-form',
        { opacity: 0, x: -60 },
        {
          opacity: 1,
          x: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.form-section',
            start: 'top 70%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Map animation
      gsap.fromTo(
        '.map-section',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.map-section',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="pt-20">
      {/* Hero Section */}
      <section className="contact-hero relative py-20 lg:py-28 bg-gradient-to-br from-brand-blue to-brand-blue/90 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-yellow rounded-full blur-3xl" />
        </div>
        
        <div className="container-custom relative z-10">
          <div className="contact-hero-content text-center max-w-3xl mx-auto">
            <span className="inline-block text-sm font-semibold uppercase tracking-wider text-brand-yellow mb-4">
              Contact Us
            </span>
            <h1 className="font-display font-bold text-white text-4xl md:text-5xl lg:text-6xl mb-6">
              Get In Touch With Us
            </h1>
            <p className="text-lg text-white/80 leading-relaxed">
              Have questions or need assistance? We're here to help. Reach out to us through any of the channels below.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="info-section section-padding bg-white">
        <div className="container-custom">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <div
                key={index}
                className="info-card group bg-brand-gray-3 rounded-xl p-6 transition-all duration-300 hover:bg-white hover:shadow-card hover:-translate-y-1"
              >
                <div className="w-12 h-12 bg-brand-blue/10 rounded-lg flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-brand-blue">
                  <info.icon className="w-6 h-6 text-brand-blue transition-colors duration-300 group-hover:text-white" />
                </div>
                <h3 className="font-display font-bold text-brand-black mb-2">
                  {info.title}
                </h3>
                {info.link ? (
                  <a
                    href={info.link}
                    className="text-sm text-brand-gray-2 hover:text-brand-blue transition-colors"
                  >
                    {info.content}
                  </a>
                ) : (
                  <p className="text-sm text-brand-gray-2">{info.content}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="form-section section-padding bg-brand-gray-3/50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="contact-form bg-white rounded-2xl shadow-card p-8 md:p-10">
              <h2 className="font-display font-bold text-2xl text-brand-black mb-2">
                Send Us a Message
              </h2>
              <p className="text-brand-gray-2 mb-8">
                Fill out the form below and we'll get back to you as soon as possible.
              </p>

              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-brand-black mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-brand-gray-2">
                    Thank you for reaching out. We'll get back to you soon.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-brand-gray-1 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-lg border border-brand-gray-3 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-brand-gray-1 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-lg border border-brand-gray-3 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all duration-300"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-brand-gray-1 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+254 714 126 920"
                        className="w-full px-4 py-3 rounded-lg border border-brand-gray-3 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all duration-300"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-brand-gray-1 mb-2">
                        Service Required *
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-brand-gray-3 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all duration-300 bg-white"
                      >
                        <option value="">Select a service</option>
                        <option value="audit">Audit & Assurance</option>
                        <option value="tax">Tax Services</option>
                        <option value="accounting">Accounting Services</option>
                        <option value="consulting">Consulting</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-brand-gray-1 mb-2">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell us about your needs..."
                      className="w-full px-4 py-3 rounded-lg border border-brand-gray-3 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 outline-none transition-all duration-300 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-primary w-full disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* Map */}
            <div className="map-section">
              <div className="bg-white rounded-2xl shadow-card overflow-hidden h-full">
                <div className="p-6 border-b border-brand-gray-3">
                  <h3 className="font-display font-bold text-lg text-brand-black">
                    Our Location
                  </h3>
                  <p className="text-sm text-brand-gray-2 mt-1">
                    Rattansi Educational Trust Building, Koinange Street, Nairobi
                  </p>
                </div>
                <div className="h-[400px] lg:h-[calc(100%-80px)] bg-brand-gray-3">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.8199!2d36.8219!3d-1.2921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f10d22fd8c4b7%3A0x4c8e6e7e4e5e6e7e!2sKoinange%20Street%2C%20Nairobi!5e0!3m2!1sen!2ske!4v1700000000000!5m2!1sen!2ske"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Bookright Office Location"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Building Image */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="relative rounded-2xl overflow-hidden shadow-xl">
            <img
              src="/contact-building.jpg"
              alt="Rattansi Educational Trust Building"
              className="w-full h-64 md:h-80 lg:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-blue/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
              <h3 className="font-display font-bold text-white text-2xl md:text-3xl mb-2">
                Visit Our Office
              </h3>
              <p className="text-white/80">
                We're located in the heart of Nairobi's business district
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

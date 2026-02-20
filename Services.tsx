import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  ShieldCheck, 
  FileText, 
  Calculator, 
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  Building2,
  ClipboardCheck,
  AlertTriangle,
  Receipt,
  Lightbulb,
  Percent,
  BookOpen,
  BarChart3,
  Users,
  Wallet,
  Rocket
} from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const serviceCategories = [
  {
    id: 'audit',
    icon: ShieldCheck,
    title: 'Audit & Assurance',
    description: 'Comprehensive audit services that ensure compliance, identify risks, and build stakeholder confidence in your financial reporting.',
    services: [
      {
        icon: ClipboardCheck,
        title: 'Statutory Audits',
        description: 'Independent examination of financial statements in accordance with regulatory requirements and international standards.',
      },
      {
        icon: Building2,
        title: 'Internal Audits',
        description: 'Evaluation of internal controls, risk management, and governance processes to improve operational efficiency.',
      },
      {
        icon: AlertTriangle,
        title: 'Risk Assessment',
        description: 'Identification and evaluation of financial and operational risks with recommendations for mitigation strategies.',
      },
    ],
  },
  {
    id: 'tax',
    icon: FileText,
    title: 'Tax Services',
    description: 'Expert tax planning and compliance services to optimize your tax position and ensure adherence to Kenyan tax laws.',
    services: [
      {
        icon: Receipt,
        title: 'Tax Compliance',
        description: 'Preparation and filing of tax returns, ensuring timely compliance with KRA requirements and regulations.',
      },
      {
        icon: Lightbulb,
        title: 'Tax Planning',
        description: 'Strategic tax planning to minimize liabilities while remaining fully compliant with applicable laws.',
      },
      {
        icon: Percent,
        title: 'VAT & Corporate Tax Advisory',
        description: 'Expert guidance on VAT registration, compliance, and corporate tax matters for optimal tax efficiency.',
      },
    ],
  },
  {
    id: 'accounting',
    icon: Calculator,
    title: 'Accounting Services',
    description: 'Professional accounting services to maintain accurate financial records and provide insights for informed decision-making.',
    services: [
      {
        icon: BookOpen,
        title: 'Bookkeeping',
        description: 'Accurate recording of financial transactions, maintaining ledgers, and ensuring data integrity.',
      },
      {
        icon: BarChart3,
        title: 'Financial Statement Preparation',
        description: 'Preparation of comprehensive financial statements in compliance with IFRS and local standards.',
      },
      {
        icon: Users,
        title: 'Payroll Management',
        description: 'End-to-end payroll processing, including calculations, deductions, and statutory compliance.',
      },
    ],
  },
  {
    id: 'consulting',
    icon: TrendingUp,
    title: 'Consulting',
    description: 'Strategic business advisory services to drive growth, improve performance, and achieve your business objectives.',
    services: [
      {
        icon: Building2,
        title: 'Business Advisory',
        description: 'Strategic guidance on business operations, growth strategies, and operational improvements.',
      },
      {
        icon: Wallet,
        title: 'Financial Management Consulting',
        description: 'Expert advice on financial planning, budgeting, cash flow management, and investment decisions.',
      },
      {
        icon: Rocket,
        title: 'Start-up Advisory Services',
        description: 'Comprehensive support for new businesses, from registration to financial systems setup.',
      },
    ],
  },
];

const Services = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      gsap.fromTo(
        '.services-hero-content',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services-hero',
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      );

      // Category sections
      serviceCategories.forEach((_, index) => {
        gsap.fromTo(
          `.category-${index}`,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: `.category-${index}`,
              start: 'top 75%',
              toggleActions: 'play none none none',
            },
          }
        );

        gsap.fromTo(
          `.category-${index} .service-item`,
          { opacity: 0, y: 40, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: `.category-${index}`,
              start: 'top 65%',
              toggleActions: 'play none none none',
            },
          }
        );
      });

      // CTA section
      gsap.fromTo(
        '.services-cta',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.services-cta',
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
      <section className="services-hero relative py-20 lg:py-28 bg-gradient-to-br from-brand-blue to-brand-blue/90 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-yellow rounded-full blur-3xl" />
        </div>
        
        <div className="container-custom relative z-10">
          <div className="services-hero-content text-center max-w-3xl mx-auto">
            <span className="inline-block text-sm font-semibold uppercase tracking-wider text-brand-yellow mb-4">
              Our Services
            </span>
            <h1 className="font-display font-bold text-white text-4xl md:text-5xl lg:text-6xl mb-6">
              Comprehensive Financial Solutions
            </h1>
            <p className="text-lg text-white/80 leading-relaxed">
              From audit and assurance to tax consulting, we offer a full spectrum of financial services tailored to your business needs.
            </p>
          </div>
        </div>
      </section>

      {/* Service Categories */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="space-y-20">
            {serviceCategories.map((category, categoryIndex) => (
              <div
                key={category.id}
                className={`category-${categoryIndex}`}
              >
                {/* Category Header */}
                <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 mb-8">
                  <div className="w-16 h-16 bg-brand-blue/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <category.icon className="w-8 h-8 text-brand-blue" />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-2xl md:text-3xl text-brand-black">
                      {category.title}
                    </h2>
                    <p className="text-brand-gray-2 mt-1 max-w-2xl">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Services Grid */}
                <div className="grid md:grid-cols-3 gap-6">
                  {category.services.map((service, serviceIndex) => (
                    <div
                      key={serviceIndex}
                      className="service-item group bg-brand-gray-3 rounded-xl p-6 transition-all duration-300 hover:bg-white hover:shadow-card hover:-translate-y-1"
                    >
                      <div className="w-12 h-12 bg-brand-blue/10 rounded-lg flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-brand-blue">
                        <service.icon className="w-6 h-6 text-brand-blue transition-colors duration-300 group-hover:text-white" />
                      </div>
                      <h3 className="font-display font-bold text-lg text-brand-black mb-2">
                        {service.title}
                      </h3>
                      <p className="text-sm text-brand-gray-2 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Services */}
      <section className="section-padding bg-brand-gray-3/50">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="pre-title">Our Advantage</span>
            <h2 className="font-display font-bold text-brand-black text-3xl md:text-4xl mb-4">
              Why Choose Our Services
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Certified Experts',
                description: 'Our team comprises certified professionals with extensive industry experience.',
              },
              {
                title: 'Tailored Solutions',
                description: 'We customize our services to meet your specific business needs and goals.',
              },
              {
                title: 'Timely Delivery',
                description: 'We respect deadlines and ensure all deliverables are completed on time.',
              },
              {
                title: 'Ongoing Support',
                description: 'We provide continuous support and guidance beyond project completion.',
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 text-center transition-all duration-300 hover:shadow-card"
              >
                <div className="w-12 h-12 bg-brand-yellow/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6 text-brand-black" />
                </div>
                <h4 className="font-display font-bold text-brand-black mb-2">
                  {item.title}
                </h4>
                <p className="text-sm text-brand-gray-2">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="services-cta section-padding bg-white">
        <div className="container-custom">
          <div className="bg-brand-blue rounded-3xl p-8 md:p-12 lg:p-16 text-center relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-brand-yellow/10 rounded-full translate-x-1/2 translate-y-1/2" />
            
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="font-display font-bold text-white text-3xl md:text-4xl mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-white/80 mb-8">
                Contact us today for a free consultation and discover how our services can help your business thrive.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-brand-yellow text-brand-black px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:bg-white"
                >
                  Request Consultation
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="tel:+254712345678"
                  className="inline-flex items-center gap-2 bg-white/10 text-white px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:bg-white/20"
                >
                  Call Us Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;

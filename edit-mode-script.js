
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, Wrench, Zap, FileText, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const ServicesPage = () => {
  const services = [
    {
      icon: Eye,
      title: 'Property monitoring and security',
      description: 'Daily walkthroughs of your entire property, checking all entry points, windows, and security systems. We collect mail and packages, adjust lighting, and maintain a lived-in appearance to deter potential intruders.',
      image: 'https://images.unsplash.com/photo-1698558770409-89ab5ef2e08f',
      imageAlt: 'Modern home security monitoring',
    },
    {
      icon: Wrench,
      title: 'Maintenance care and checks',
      description: 'Regular inspection of HVAC systems, plumbing, and appliances. We water plants, maintain pool chemistry, run faucets to prevent pipe issues, and ensure all systems are functioning properly throughout your absence.',
      image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952',
      imageAlt: 'Home maintenance and care',
    },
    {
      icon: Zap,
      title: 'Emergency response',
      description: '24/7 availability to handle unexpected situations. We coordinate with contractors, manage repairs, and make critical decisions to protect your property. Our rapid response minimizes damage and keeps you informed every step of the way.',
      image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a',
      imageAlt: 'Emergency response services',
    },
    {
      icon: FileText,
      title: 'Detailed property reports',
      description: 'Comprehensive updates with timestamped photos documenting property condition, completed tasks, and any issues discovered. You receive regular reports via email, giving you complete peace of mind wherever you are.',
      image: 'https://images.unsplash.com/photo-1554224311-beee4f0d696c',
      imageAlt: 'Detailed property documentation',
    },
    {
      icon: Sparkles,
      title: 'Personalized service',
      description: 'Every home is unique, and so are your needs. We create custom care plans tailored to your property and preferences, whether you need weekly visits or daily attention. Your specific requirements guide our service.',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa',
      imageAlt: 'Personalized home care',
    },
  ];

  return (
    <>
      <Helmet>
        <title>Our Services - Sea and Stone</title>
        <meta name="description" content="Comprehensive house sitting services including property monitoring, maintenance care, emergency response, detailed reports, and personalized service in Boca Raton." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        {/* Hero */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">Comprehensive care for your home</h1>
              <p className="text-xl text-muted-foreground leading-relaxed">Professional house sitting services designed to protect and maintain your property while you're away.</p>
            </motion.div>
          </div>
        </section>

        {/* Services - Zig-zag */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-24">
              {services.map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
                >
                  <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <service.icon className="h-5 w-5 text-primary" />
                      </div>
                      <h2 className="text-2xl md:text-3xl font-semibold">{service.title}</h2>
                    </div>
                    <p className="text-muted-foreground leading-relaxed text-lg">{service.description}</p>
                  </div>
                  <div className={index % 2 === 1 ? 'md:order-1' : ''}>
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-[400px] object-cover rounded-2xl shadow-lg"
                      loading="lazy"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to get started?</h2>
              <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">Tell us about your property and we'll build a custom care plan — free of charge.</p>
              <Link to="/contact">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-6 transition-all duration-200 hover:shadow-lg active:scale-[0.98]">
                  Get a free consultation <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default ServicesPage;


import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Shield, Clock, Camera, ArrowRight, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const HomePage = () => {
  const benefits = [
    {
      icon: Shield,
      title: 'Daily property checks',
      description: 'Thorough walkthroughs of every entry point, window, and system. We maintain a lived-in appearance and collect mail so your home stays secure.',
    },
    {
      icon: Clock,
      title: '24/7 emergency response',
      description: 'Pipe burst at 2am? We handle it. We coordinate contractors, manage repairs, and keep you informed — no matter what time it is.',
    },
    {
      icon: Camera,
      title: 'Photo reports every visit',
      description: 'Timestamped photos documenting property condition and completed tasks, delivered to your inbox so you always know the state of your home.',
    },
  ];

  const stats = [
    { value: '200+', label: 'Homes protected' },
    { value: '8', label: 'Years in business' },
    { value: '24/7', label: 'Emergency response' },
    { value: '100%', label: 'Bonded & insured' },
  ];

  return (
    <>
      <Helmet>
        <title>Sea and Stone — Trusted House Sitting in Boca Raton, FL</title>
        <meta name="description" content="Bonded and insured house sitting in Boca Raton. Daily walkthroughs, 24/7 emergency response, and photo reports every visit. Serving South Florida since 2018." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        {/* Hero */}
        <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img src="https://images.unsplash.com/photo-1541806631522-7a6c17387462" alt="Luxury coastal home" className="w-full h-full object-cover" loading="eager" />
            <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/85 to-background/70"></div>
          </div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl">
              <p className="text-primary font-medium mb-4 tracking-wide uppercase text-sm" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                Bonded & insured — Serving Boca Raton since 2018
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Your home, watched over like it's our own
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 leading-relaxed max-w-2xl">
                Daily walkthroughs, real-time photo reports, and 24/7 emergency coverage for South Florida homeowners who travel.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button size="lg" className="text-lg px-8 py-6 transition-all duration-200 hover:shadow-lg active:scale-[0.98]">
                    Get a free consultation <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <a href="tel:+15615551234">
                  <Button size="lg" variant="outline" className="text-lg px-8 py-6 transition-all duration-200">
                    <Phone className="mr-2 h-5 w-5" /> (561) 555-1234
                  </Button>
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="bg-primary text-primary-foreground py-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.1 }} className="text-center">
                  <p className="text-3xl md:text-4xl font-bold mb-1" style={{ fontFamily: 'DM Sans, sans-serif' }}>{stat.value}</p>
                  <p className="text-sm opacity-90" style={{ fontFamily: 'DM Sans, sans-serif' }}>{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">What we do while you're away</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">More than just checking in — we treat your home the way you would.</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {benefits.map((b, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="bg-card rounded-xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-5">
                    <b.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{b.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{b.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">How it works</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Getting started takes less than 5 minutes.</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { step: '1', title: 'Tell us about your home', desc: 'Fill out a quick form or call us. We\'ll ask about your property, how long you\'ll be away, and any special needs.' },
                { step: '2', title: 'We create your care plan', desc: 'We\'ll visit your property, walk through everything together, and build a custom checklist tailored to your home.' },
                { step: '3', title: 'Relax — we\'ve got it', desc: 'We start daily visits, send photo reports, and handle anything that comes up. You enjoy your trip.' },
              ].map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.15 }} className="relative">
                  <span className="text-7xl font-bold text-primary/10 absolute -top-4 -left-2" style={{ fontFamily: 'Playfair Display, serif' }}>{item.step}</span>
                  <div className="pt-10">
                    <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Common questions</h2>
            </motion.div>
            <div className="max-w-3xl mx-auto space-y-6">
              {[
                { q: 'Are you bonded and insured?', a: 'Yes. We carry full liability insurance and are bonded for your protection. We\'re happy to provide proof of coverage before we start.' },
                { q: 'How do you access my home?', a: 'We work with whatever method you prefer — spare key, lockbox, smart lock code, or garage code. All access information is kept strictly confidential.' },
                { q: 'What happens if something goes wrong?', a: 'We respond immediately. Whether it\'s a burst pipe, a power outage, or an alarm trigger, we coordinate with contractors and emergency services and keep you informed in real time.' },
                { q: 'How often will you visit?', a: 'That\'s up to you. Most clients choose daily visits, but we offer everything from weekly check-ins to twice-daily walkthroughs. We\'ll recommend a schedule based on your property and trip length.' },
                { q: 'What areas do you serve?', a: 'We primarily serve Boca Raton and the surrounding areas including Delray Beach, Highland Beach, Deerfield Beach, and Boynton Beach.' },
              ].map((faq, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.05 }} className="bg-card rounded-xl p-6">
                  <h3 className="text-lg font-semibold mb-2" style={{ fontFamily: 'DM Sans, sans-serif' }}>{faq.q}</h3>
                  <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Traveling soon?</h2>
              <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">Let's set up your care plan before you leave. Free consultation, no commitment.</p>
              <Link to="/contact">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-6 transition-all duration-200 hover:shadow-lg active:scale-[0.98]">
                  Schedule a consultation <ArrowRight className="ml-2 h-5 w-5" />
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

export default HomePage;

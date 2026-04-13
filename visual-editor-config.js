
import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, Users, Heart, ArrowRight, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const AboutPage = () => {
  const testimonials = [
    {
      name: 'Maya C.',
      location: 'Boca Raton',
      quote: 'We traveled for 6 weeks and came home to a perfectly maintained house. The daily photo updates gave us complete peace of mind.',
    },
    {
      name: 'Raj P.',
      location: 'Delray Beach',
      quote: 'After a pipe leak, they coordinated the plumber and prevented major damage. Worth every penny.',
    },
    {
      name: 'Lucia T.',
      location: 'Highland Beach',
      quote: 'Professional, reliable, and trustworthy. Our home was in better condition when we returned than when we left.',
    },
  ];

  return (
    <>
      <Helmet>
        <title>About Us - Sea and Stone</title>
        <meta name="description" content="Learn about Sea and Stone's mission to provide trusted house sitting services in Boca Raton. 8+ years of experience serving South Florida homeowners." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        {/* Hero */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">Trusted care for your most valuable asset</h1>
              <p className="text-xl text-muted-foreground leading-relaxed">Founded by experienced property managers who understand the importance of reliable home care.</p>
            </motion.div>
          </div>
        </section>

        {/* Story */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Our story</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>Sea and Stone was founded in 2018 by a team of experienced property managers who saw a need for professional, reliable house sitting services in South Florida.</p>
                  <p>After years of managing vacation rentals and luxury properties, we recognized that homeowners needed more than just basic check-ins. They needed a partner who would treat their home with the same care and attention they would themselves.</p>
                  <p>Today, we serve homeowners throughout Boca Raton and the surrounding areas, providing comprehensive property care that gives our clients complete peace of mind while they're away.</p>
                </div>
              </motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}>
                <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c" alt="Beautiful coastal home in Boca Raton" className="w-full h-[500px] object-cover rounded-2xl shadow-lg" loading="lazy" />
              </motion.div>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">To provide homeowners with reliable, professional house sitting services that protect their property and give them complete peace of mind while they're away.</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { icon: Award, title: 'Bonded and insured', description: 'Full liability coverage and bonding for your protection' },
                { icon: Users, title: '8+ years experience', description: 'Serving South Florida homeowners since 2018' },
                { icon: Heart, title: 'Trusted by 200+ clients', description: 'Building long-term relationships based on reliability' },
              ].map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="bg-card rounded-xl p-6 text-center">
                  <item.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">What our clients say</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Real feedback from homeowners who trust us with their properties.</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((t, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.1 }} className="bg-card rounded-xl p-8 shadow-sm">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => <Star key={j} className="h-4 w-4 fill-primary text-primary" />)}
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-6 italic">"{t.quote}"</p>
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-sm text-muted-foreground">{t.location}</p>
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
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Want to learn more?</h2>
              <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">We'd love to hear about your property. Reach out for a free, no-obligation consultation.</p>
              <Link to="/contact">
                <Button size="lg" variant="secondary" className="text-lg px-8 py-6 transition-all duration-200 hover:shadow-lg active:scale-[0.98]">
                  Get in touch <ArrowRight className="ml-2 h-5 w-5" />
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

export default AboutPage;


import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';
import ContactForm from '@/components/ContactForm.jsx';

const ContactPage = () => {
  return (
    <>
      <Helmet>
        <title>Contact Us - Sea and Stone</title>
        <meta name="description" content="Get in touch with Sea and Stone for professional house sitting services in Boca Raton, Florida. Free consultation, no commitment." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        {/* Hero */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">Get in touch</h1>
              <p className="text-xl text-muted-foreground leading-relaxed">Ready to discuss your house sitting needs? We respond within 24 hours.</p>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }} className="bg-card rounded-2xl p-8 shadow-sm">
                <h2 className="text-2xl md:text-3xl font-semibold mb-2">Send us a message</h2>
                <p className="text-muted-foreground mb-6">Free consultation, no commitment required.</p>
                <ContactForm />
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }} className="space-y-8">
                <div>
                  <h2 className="text-2xl md:text-3xl font-semibold mb-6">Contact information</h2>
                </div>
                <div className="space-y-6">
                  {[
                    { icon: MapPin, title: 'Location', content: 'Boca Raton, Florida', href: null },
                    { icon: Phone, title: 'Phone', content: '(561) 555-1234', href: 'tel:+15615551234' },
                    { icon: Mail, title: 'Email', content: 'info@seaandstone.com', href: 'mailto:info@seaandstone.com' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                        <item.icon className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1">{item.title}</h3>
                        {item.href ? (
                          <a href={item.href} className="text-muted-foreground transition-colors duration-200 hover:text-primary">{item.content}</a>
                        ) : (
                          <p className="text-muted-foreground">{item.content}</p>
                        )}
                      </div>
                    </div>
                  ))}
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Availability</h3>
                      <p className="text-muted-foreground">24/7 emergency response</p>
                      <p className="text-muted-foreground">Office hours: Mon–Fri, 9am–6pm EST</p>
                    </div>
                  </div>
                </div>

                <div className="bg-muted rounded-xl p-6 mt-8">
                  <h3 className="font-semibold mb-2">Service area</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    We primarily serve Boca Raton and surrounding areas including Delray Beach, Highland Beach, Deerfield Beach, and Boynton Beach. Contact us to confirm service availability in your location.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default ContactPage;


import React from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header.jsx';
import Footer from '@/components/Footer.jsx';

const NotFoundPage = () => {
  return (
    <>
      <Helmet>
        <title>Page Not Found - Sea and Stone</title>
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <section className="flex-1 flex items-center justify-center py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-lg mx-auto text-center"
            >
              <p className="text-8xl font-bold text-primary/20 mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>404</p>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">Page not found</h1>
              <p className="text-lg text-muted-foreground mb-8">
                The page you're looking for doesn't exist or has been moved.
              </p>
              <Link to="/">
                <Button size="lg" className="text-lg px-8 py-6">
                  <Home className="mr-2 h-5 w-5" /> Back to home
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

export default NotFoundPage;

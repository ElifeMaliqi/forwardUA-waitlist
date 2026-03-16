/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronUp, Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from './i18n/LanguageSwitcher';
import { useAutoLanguageDetection } from './hooks/useAutoLanguageDetection';
import { useWaitlistApplication } from './hooks/useWaitlistApplication';

export default function App() {
  const { t } = useTranslation();
  useAutoLanguageDetection(); // Auto-detect language from browser + geolocation
  
  const [words, setWords] = useState<string[]>([]);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [country, setCountry] = useState('');
  const [role, setRole] = useState('');
  const [tradeSector, setTradeSector] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');
  
  const { submitApplication, loading: isSubmitting, error: hookError } = useWaitlistApplication();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const [companiesCount, setCompaniesCount] = useState(0);
  const [countriesCount, setCountriesCount] = useState(0);
  const [sectorsCount, setSectorsCount] = useState(0);

  useEffect(() => {
    // Load words from translation (this should always work)
    const translatedWords = t('words', { returnObjects: true });
    if (Array.isArray(translatedWords) && translatedWords.length > 0) {
      setWords(translatedWords);
    }
    setCurrentWordIndex(0); // Reset to first word when language changes
  }, [t]);

  useEffect(() => {
    // Display hook errors in form
    if (hookError) {
      setFormError(hookError);
    }
  }, [hookError]);

  useEffect(() => {
    const handleLocationChange = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', handleLocationChange);
    return () => window.removeEventListener('popstate', handleLocationChange);
  }, []);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo(0, 0);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    if (currentPath !== '/') {
      navigate('/');
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Only set up interval if we have words loaded
    if (!words || words.length === 0) return;
    
    const interval = setInterval(() => {
      setCurrentWordIndex((prev) => (prev + 1) % words.length);
    }, 3000);
    
    return () => clearInterval(interval);
  }, [words]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    
    if (!email || !name || !companyName || !country || !role) {
      setFormError('Please fill in all required fields');
      return;
    }
    
    const success = await submitApplication({
      email,
      name,
      company_name: companyName,
      country,
      role,
      industry: tradeSector || undefined,
    });
    
    if (success) {
      setSubmitted(true);
      setName('');
      setEmail('');
      setCompanyName('');
      setCountry('');
      setRole('');
      setTradeSector('');
    }
  };


  return (
    <div className="min-h-screen bg-white text-black font-sans selection:bg-[#007BFF]/30 overflow-x-hidden relative flex flex-col">
      
      {/* Background Effects (The Wave) */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Deep background */}
        <div className="absolute inset-0 bg-gray-50" />
        
        {/* Sweeping Wave Effects */}
        <div className="absolute top-[10%] left-[-20%] w-[140%] h-[60%] bg-gradient-to-b from-transparent via-[#007BFF]/15 to-transparent transform -rotate-12 blur-[100px] animate-wave" />
        <div className="absolute top-[30%] left-[-10%] w-[120%] h-[20%] bg-gradient-to-r from-transparent via-[#3399FF]/10 to-transparent transform -rotate-12 blur-[60px] animate-wave" style={{ animationDelay: '-5s' }} />
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#0056B3]/20 rounded-full blur-[120px]" />
        

        
        {/* Noise Overlay */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.12] mix-blend-overlay" />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'py-4 bg-white/80 backdrop-blur-xl border-b border-gray-200 shadow-lg' : 'py-8'} px-6 md:px-12`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3 relative z-50 cursor-pointer" onClick={() => navigate('/')}>
            <img src="/assets/logo/nav_logo.png" alt="Forward Global Markets" className="w-12 h-12 md:w-14 md:h-14 shrink-0" />
            <div className="flex flex-col items-start">
              <span className="font-sans text-3xl md:text-4xl font-bold text-black lowercase tracking-tight leading-none">{t('header.forward')}</span>
              <span className="font-sans text-[8px] md:text-[10px] tracking-[0.2em] font-medium text-black uppercase mt-0.5">{t('header.globalMarkets')}</span>
            </div>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
              <a href="#early-network" onClick={(e) => handleNavClick(e, '#early-network')} className="hover:text-black hover:text-[#007BFF] transition-colors">{t('header.earlyTradeNetwork')}</a>
              <a href="#trust-framework" onClick={(e) => handleNavClick(e, '#trust-framework')} className="hover:text-black hover:text-[#007BFF] transition-colors">{t('header.trustAlgorithm')}</a>
              <a href="#how-it-works" onClick={(e) => handleNavClick(e, '#how-it-works')} className="hover:text-black hover:text-[#007BFF] transition-colors">{t('header.howItWorks')}</a>
              <a href="#escrow" onClick={(e) => handleNavClick(e, '#escrow')} className="hover:text-black hover:text-[#007BFF] transition-colors">{t('header.escrow')}</a>
              <a href="#pricing" onClick={(e) => handleNavClick(e, '#pricing')} className="hover:text-black hover:text-[#007BFF] transition-colors">{t('header.pricing')}</a>
            
            <div className="w-px h-4 bg-white/20 mx-2" />
            
            <LanguageSwitcher showLabel={true} />
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-4 relative z-50">
            <LanguageSwitcher showLabel={false} />
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-black p-2 -mr-2"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-2xl flex flex-col items-center justify-center"
          >
            <div className="flex flex-col items-center gap-8 text-2xl font-medium text-gray-700">
              <a href="#early-network" onClick={(e) => handleNavClick(e, '#early-network')} className="hover:text-black hover:text-[#007BFF] transition-colors">{t('header.earlyTradeNetwork')}</a>
              <a href="#trust-framework" onClick={(e) => handleNavClick(e, '#trust-framework')} className="hover:text-black hover:text-[#007BFF] transition-colors">{t('header.trustAlgorithm')}</a>
              <a href="#how-it-works" onClick={(e) => handleNavClick(e, '#how-it-works')} className="hover:text-black hover:text-[#007BFF] transition-colors">{t('header.howItWorks')}</a>
              <a href="#escrow" onClick={(e) => handleNavClick(e, '#escrow')} className="hover:text-black hover:text-[#007BFF] transition-colors">{t('header.escrow')}</a>
              <a href="#pricing" onClick={(e) => handleNavClick(e, '#pricing')} className="hover:text-black hover:text-[#007BFF] transition-colors">{t('header.pricing')}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <div className="relative z-10 min-h-screen">
        {/* Ribbon Gradients - Hero specific */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {/* Sharp Ribbon Gradient - Right to Bottom */}
          <div className="absolute top-[-200px] right-[20%] w-[300px] h-[1800px] bg-gradient-to-b from-transparent via-[#007BFF]/45 to-transparent blur-[3px] transform rotate-45 ribbon-drift-1" />
          
          {/* Accent Ribbons - Overlaying effect */}
          <div className="absolute top-[100px] right-[18%] w-[150px] h-[1200px] bg-gradient-to-b from-transparent via-[#7C3AED]/30 to-transparent blur-[2px] transform rotate-45 ribbon-drift-2" />
          <div className="absolute top-[400px] right-[24%] w-[120px] h-[900px] bg-gradient-to-b from-transparent via-[#007BFF]/25 to-transparent blur-[2px] transform rotate-45 ribbon-drift-3" />
          <div className="absolute top-[-50px] right-[16%] w-[100px] h-[1000px] bg-gradient-to-b from-transparent via-[#A78BFA]/35 to-transparent blur-[1.5px] transform rotate-45 ribbon-drift-4" />
          <div className="absolute top-[250px] right-[22%] w-[80px] h-[700px] bg-gradient-to-b from-transparent via-[#7C3AED]/20 to-transparent blur-[2px] transform rotate-45 ribbon-drift-5" />
           
          {/* White Ribbon Highlights - Over main ribbon */}
          <div className="absolute top-[0px] right-[22%] w-[40px] h-[1400px] bg-gradient-to-b from-transparent via-white/55 to-transparent blur-[0.5px] transform rotate-45 ribbon-drift-2" />
          <div className="absolute top-[150px] right-[18.5%] w-[45px] h-[1300px] bg-gradient-to-b from-transparent via-white/50 to-transparent blur-[0.5px] transform rotate-45 ribbon-drift-4" />
      </div>
      
      <main className="relative z-10 flex-1 flex flex-col justify-center px-6 md:px-12 max-w-7xl mx-auto w-full min-h-screen pt-24 pb-12">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl flex flex-col items-start text-left"
        >
          <h1 className="text-5xl md:text-7xl lg:text-[80px] font-medium tracking-tight leading-[1.05] mb-6 text-black text-balance">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 border border-gray-200 text-gray-700 text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-[#007BFF] animate-pulse"></span>
              {t('hero.prelaunch')}
            </div>
            <br />
            {t('hero.deterministic')}{' '}
            <span className="inline-grid pr-3 md:pr-0">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={words[currentWordIndex] || 'trust'}
                  initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="text-[#007BFF] italic font-serif col-start-1 row-start-1"
                >
                  {words[currentWordIndex] || 'trust'} 
                </motion.span>
              </AnimatePresence>
            </span>
            <br className="hidden md:block" />
            <br className="hidden md:block" />
            {t('hero.mainTitle')}
          </h1>
          
          <div className="max-w-2xl mb-10 font-light leading-relaxed space-y-4">
            <p className="text-base md:text-lg text-gray-600">
              {t('hero.description1')}
            </p>
            <p className="text-base md:text-lg text-gray-600">
              {t('hero.description2')}
            </p>
            <p className="text-base md:text-lg text-gray-600">
              {t('hero.description3')}
            </p>
          </div>
          
          <div className="max-w-md w-full">
            {submitted ? (
              <div className="px-6 py-4 rounded-full bg-gray-100 border border-gray-200 backdrop-blur-xl text-black inline-flex items-center gap-3 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]">
                <div className="w-2 h-2 rounded-full bg-[#007BFF] animate-pulse shadow-[0_0_8px_rgba(0,123,255,0.8)]" />
                <span className="font-medium text-sm">{t('hero.successMessage')}</span>
              </div>
            ) : (
              <div className="flex flex-col items-start gap-4">
                <button 
                  onClick={() => setIsModalOpen(true)}
                  className="bg-white text-black px-6 md:px-8 py-3 md:py-4 flex items-center justify-center gap-2 hover:bg-gray-100 rounded-full transition-colors text-sm md:text-base font-semibold shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] shrink-0"
                >
                  {t('hero.secureEarlyAccess')}
                  <ArrowRight className="w-4 h-4" />
                </button>
                <div className="text-sm text-gray-600 pl-2 space-y-1">
                  <p>{t('hero.limitedAccess')}</p>
                  <p>{t('hero.registrationOrder')}</p>
                  <p className="pt-2">{t('hero.joinNetwork')}</p>
                </div>
              </div>
            )}
          </div>
        </motion.div>

      </main>
      </div>

      {/* Early Access Advantage Section */}
      <section className="relative z-10 py-32 px-6 md:px-12 max-w-7xl mx-auto w-full border-t border-gray-200">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-6 text-black">
            {t('earlyAccess.title')} <span className="text-[#007BFF] italic font-serif">{t('earlyAccess.titleHighlight')}</span> {t('earlyAccess.titleEnd')}
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl font-light leading-relaxed mb-6">
            {t('earlyAccess.description')}
          </p>
          <p className="text-gray-600 text-lg max-w-2xl font-light leading-relaxed">
            {t('earlyAccess.benefits')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {(t('earlyAccess.advantages', { returnObjects: true }) as any[]).map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="group relative overflow-hidden bg-gray-100 border border-gray-200 backdrop-blur-md rounded-3xl p-8 hover:border-[#007BFF]/30 transition-colors"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#007BFF]/10 rounded-full blur-3xl -mr-10 -mt-10 transition-opacity opacity-0 group-hover:opacity-100" />
              <div className="text-[#007BFF] font-mono text-sm mb-4 relative z-10">{String(i+1).padStart(2, '0')}</div>
              <h3 className="text-lg font-medium text-black mb-3 relative z-10">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed relative z-10">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col items-start gap-4 max-w-md">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-white text-black px-6 md:px-8 py-3 md:py-4 flex items-center justify-center gap-2 hover:bg-gray-100 rounded-full transition-colors text-sm md:text-base font-semibold shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] shrink-0"
          >
            {t('earlyAccess.requestEarlyAccess')}
            <ArrowRight className="w-4 h-4" />
          </button>
          <p className="text-sm text-gray-600 pl-2">{t('hero.limitedAccess')}</p>
        </div>
      </section>

      {/* Early Trade Network Section */}
      <section id="early-network" className="relative z-10 py-32 px-6 md:px-12 max-w-7xl mx-auto w-full border-t border-gray-200">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          onViewportEnter={() => {
            // Animate counters
            let compCount = 0, countCount = 0, sectCount = 0;
            const interval = setInterval(() => {
              if (compCount < 127) compCount += Math.ceil(127 / 50);
              if (countCount < 24) countCount += Math.ceil(24 / 50);
              if (sectCount < 11) sectCount += Math.ceil(11 / 50);
              setCompaniesCount(Math.min(compCount, 127));
              setCountriesCount(Math.min(countCount, 24));
              setSectorsCount(Math.min(sectCount, 11));
              if (compCount >= 127 && countCount >= 24 && sectCount >= 11) clearInterval(interval);
            }, 30);
          }}
          className="mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-6 text-black">
            {t('participation.title')} <span className="text-[#007BFF] italic font-serif">{t('participation.titleHighlight')}</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl font-light leading-relaxed mb-6">
            {t('participation.description1')}
          </p>
          <p className="text-gray-600 text-lg max-w-2xl font-light leading-relaxed">
            {t('participation.description2')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {[
            {
              label: t('participation.companiesRegistered'),
              value: companiesCount,
              icon: "01"
            },
            {
              label: t('participation.countriesRepresented'),
              value: countriesCount,
              icon: "02"
            },
            {
              label: t('participation.tradeSectors'),
              value: sectorsCount,
              icon: "03"
            }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="group relative overflow-hidden bg-gray-100 border border-gray-200 backdrop-blur-md rounded-3xl p-8 hover:border-[#007BFF]/30 transition-colors text-center"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#007BFF]/10 rounded-full blur-3xl -mr-10 -mt-10 transition-opacity opacity-0 group-hover:opacity-100" />
              <div className="text-[#007BFF] font-mono text-sm mb-4 relative z-10">{item.icon}</div>
              <div className="text-5xl md:text-6xl font-bold text-black mb-3 relative z-10">{item.value}</div>
              <p className="text-gray-600 text-base relative z-10">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Who The Platform Is For Section */}
      <section id="for-participants" className="relative z-10 py-32 px-6 md:px-12 max-w-7xl mx-auto w-full border-t border-gray-200">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-6 text-black">
            {t('forParticipants.title')} <span className="text-[#007BFF] italic font-serif">{t('forParticipants.titleHighlight')}</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl font-light leading-relaxed mb-6">
            {t('forParticipants.description')}
          </p>
          <p className="text-gray-600 text-lg font-light leading-relaxed mb-8">
            {t('forParticipants.subtitle')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
          {(t('forParticipants.types', { returnObjects: true }) as string[]).map((participant: string, i: number) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex items-start gap-3 group"
            >
              <div className="w-2 h-2 rounded-full bg-[#007BFF] mt-2 flex-shrink-0 group-hover:scale-150 transition-transform" />
              <p className="text-gray-700 text-base font-light leading-relaxed group-hover:text-black transition-colors">{participant}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust Infrastructure Section */}
      <section id="trust-framework" className="relative z-10 py-32 px-6 md:px-12 max-w-7xl mx-auto w-full border-t border-gray-200">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-8 text-black">
            {t('trustInfrastructure.title')} <span className="text-[#007BFF] italic font-serif">{t('trustInfrastructure.titleHighlight')}</span>
          </h2>
          <div className="max-w-3xl space-y-6">
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t('trustInfrastructure.description1')}
            </p>
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t('trustInfrastructure.description2')}
            </p>
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t('trustInfrastructure.description3')}
            </p>
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t('trustInfrastructure.description4')}
            </p>
            <p className="text-gray-600 text-base font-light leading-relaxed italic pt-4">
              {t('trustInfrastructure.description5')}
            </p>
          </div>
        </motion.div>
      </section>

      {/* How The Platform Works Section */}
      <section id="how-it-works" className="relative z-10 py-32 px-6 md:px-12 max-w-7xl mx-auto w-full border-t border-gray-200">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-8 text-black">
            {t('howItWorks.title')} <span className="text-[#007BFF] italic font-serif">{t('howItWorks.titleHighlight')}</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl font-light leading-relaxed mb-6">
            {t('howItWorks.intro')}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6">
          {(t('howItWorks.pillars', { returnObjects: true }) as any[]).map((item: any, i: number) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="group relative overflow-hidden bg-gray-100 border border-gray-200 backdrop-blur-md rounded-3xl p-8 hover:border-[#007BFF]/30 transition-colors"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#007BFF]/10 rounded-full blur-3xl -mr-10 -mt-10 transition-opacity opacity-0 group-hover:opacity-100" />
              <h3 className="text-xl font-medium text-black mb-4 relative z-10">{item.title}</h3>
              <div className="space-y-3 relative z-10">
                {item.paragraphs.map((para: string, j: number) => (
                  <p key={j} className="text-gray-600 text-sm leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trust Intelligence Section */}
      <section className="relative z-10 py-32 px-6 md:px-12 max-w-7xl mx-auto w-full border-t border-gray-200">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-8 text-black">
            {t('trustIntelligence.title')} <span className="text-[#007BFF] italic font-serif">{t('trustIntelligence.titleHighlight')}</span>
          </h2>
          <div className="max-w-3xl space-y-6">
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t('trustIntelligence.intro')}
            </p>
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t('trustIntelligence.description1')}
            </p>
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t('trustIntelligence.description2')}
            </p>
          </div>
        </motion.div>
      </section>

      {/* Trade Readiness Signals Section */}
      <section className="relative z-10 py-32 px-6 md:px-12 max-w-7xl mx-auto w-full border-t border-gray-200">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-8 text-black">
            {t('tradeReadiness.title')} <span className="text-[#007BFF] italic font-serif">{t('tradeReadiness.titleHighlight')}</span>
          </h2>
          <div className="max-w-3xl space-y-6">
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t('tradeReadiness.intro')}
            </p>
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t('tradeReadiness.description')}
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {(t('tradeReadiness.indicators', { returnObjects: true }) as any[]).map((item: any, i: number) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="group relative overflow-hidden bg-gray-100 border border-gray-200 backdrop-blur-md rounded-3xl p-8 hover:border-[#007BFF]/30 transition-colors"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#007BFF]/10 rounded-full blur-3xl -mr-10 -mt-10 transition-opacity opacity-0 group-hover:opacity-100" />
              <div className="text-[#007BFF] font-mono text-sm mb-4 relative z-10">{String(i+1).padStart(2, '0')}</div>
              <h3 className="text-lg font-medium text-black mb-3 relative z-10">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed relative z-10">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <p className="text-gray-600 text-lg font-light leading-relaxed">
            {t('tradeReadiness.conclusion')}
          </p>
        </motion.div>
      </section>

      {/* Risk Signal Analysis Section */}
      <section className="relative z-10 py-32 px-6 md:px-12 max-w-7xl mx-auto w-full border-t border-gray-200">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-8 text-black">
            {t('riskSignals.title')} <span className="text-[#007BFF] italic font-serif">{t('riskSignals.titleHighlight')}</span>
          </h2>
          <div className="max-w-3xl space-y-6">
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t('riskSignals.intro')}
            </p>
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t('riskSignals.description1')}
            </p>
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t('riskSignals.description2')}
            </p>
          </div>
        </motion.div>

        <div className="max-w-3xl mt-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8"
          >
            {(t('riskSignals.indicators', { returnObjects: true }) as string[]).map((indicator: string, i: number) => (
              <div
                key={i}
                className="flex items-start gap-3 group"
              >
                <div className="w-2 h-2 rounded-full bg-[#007BFF] mt-2 flex-shrink-0 group-hover:scale-150 transition-transform" />
                <p className="text-gray-700 text-base font-light leading-relaxed group-hover:text-black transition-colors">{indicator}</p>
              </div>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-gray-600 text-lg font-light leading-relaxed"
          >
            {t('riskSignals.conclusion')}
          </motion.p>
        </div>
      </section>

      {/* Escrow-Backed Execution Section */}
      <section id="escrow" className="relative z-10 py-32 px-6 md:px-12 max-w-7xl mx-auto w-full border-t border-gray-200">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-8 text-black">
            {t('escrow.title')} <span className="text-[#007BFF] italic font-serif">{t('escrow.titleHighlight')}</span>
          </h2>
          <div className="max-w-3xl space-y-6">
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t('escrow.intro')}
            </p>
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t('escrow.description1')}
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(t('escrow.items', { returnObjects: true }) as any[]).map((item: any, i: number) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="group relative overflow-hidden bg-gray-100 border border-gray-200 backdrop-blur-md rounded-3xl p-8 hover:border-[#007BFF]/30 transition-colors"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#007BFF]/10 rounded-full blur-3xl -mr-10 -mt-10 transition-opacity opacity-0 group-hover:opacity-100" />
              <div className="text-[#007BFF] font-mono text-sm mb-4 relative z-10">{String(i+1).padStart(2, '0')}</div>
              <h3 className="text-lg font-medium text-black mb-3 relative z-10">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed relative z-10">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trade Finance & Insurance Partners Section */}
      <section className="relative z-10 py-32 px-6 md:px-12 max-w-7xl mx-auto w-full border-t border-gray-200">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-8 text-black">
            {t('tradeFinance.title')} <span className="text-[#007BFF] italic font-serif">{t('tradeFinance.titleHighlight')}</span>
          </h2>
          <h3 className="text-2xl font-medium tracking-tight mb-8 text-gray-700">
            {t('tradeFinance.subtitle')}
          </h3>
          <div className="max-w-3xl space-y-6">
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t('tradeFinance.intro')}
            </p>
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t('tradeFinance.description1')}
            </p>
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t('tradeFinance.description2')} <span className="text-[#007BFF] italic font-serif">{t('tradeFinance.description2Highlight')}</span> {t('tradeFinance.description2End')}
            </p>
          </div>
        </motion.div>
      </section>

      {/* Trade Corridor Membership Section */}
      <section className="relative z-10 py-32 px-6 md:px-12 max-w-7xl mx-auto w-full border-t border-gray-200">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-6 text-black">
            {t('tradeCorridor.title')} <span className="text-[#007BFF] italic font-serif">{t('tradeCorridor.titleHighlight')}</span>
          </h2>
          <h3 className="text-2xl font-medium tracking-tight mb-8 text-gray-700">
            {t('tradeCorridor.subtitle')}
          </h3>
          <div className="max-w-3xl space-y-6">
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t('tradeCorridor.description1')}
            </p>
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t('tradeCorridor.description2')} <span className="text-[#007BFF] italic font-serif">{t('tradeCorridor.description2Highlight')}</span>
            </p>
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t('tradeCorridor.description3')}
            </p>
          </div>
        </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-20"
          >
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-6 text-black">
            {t('pricing.title')} <span className="text-[#007BFF] italic font-serif">{t('pricing.titleHighlight')}</span>
          </h2>
          <div className="max-w-3xl space-y-6">
            <p className="text-gray-600 text-lg font-light leading-relaxed mb-6">
              {t('pricing.description')}
            </p>
          </div>
          </motion.div>

          {/* Membership Subscription Tiers Section */}
        <div id="pricing" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6">

          {/* Free Access */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-gray-100 border border-gray-200 backdrop-blur-md rounded-3xl p-8 flex flex-col hover:bg-gray-50 transition-colors"
          >
            <h3 className="text-xl font-medium text-black mb-2">{t('pricing.freeAccess.name')}</h3>
            <div className="text-gray-600 text-sm mb-6">{t('pricing.freeAccess.subtitle')}</div>
            <div className="text-4xl font-medium text-black mb-8">{t('pricing.freeAccess.price')}<span className="text-lg text-gray-400 font-light"> {t('pricing.freeAccess.period')}</span></div>
            
            <ul className="space-y-4 mb-10 flex-1">
              {(t('pricing.freeAccess.features', { returnObjects: true }) as string[]).map((feature: string, i: number) => (
                <li key={i} className="flex items-start gap-3 text-gray-700 text-sm leading-tight">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#007BFF] mt-1.5 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            
            <button onClick={() => setIsModalOpen(true)} className="w-full py-3 rounded-full border border-gray-200 text-black hover:bg-gray-50 transition-colors text-sm font-medium">
              {t('pricing.freeAccess.button')}
            </button>
          </motion.div>
          {/* Trade+ */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="bg-gray-100 border border-gray-200 backdrop-blur-md rounded-3xl p-8 flex flex-col hover:bg-gray-50 transition-colors"
          >
            <h3 className="text-xl font-medium text-black mb-2">{t('pricing.tradePlus.name')}</h3>
            <div className="text-gray-600 text-sm mb-6">{t('pricing.tradePlus.subtitle')}</div>
            <div className="text-4xl font-medium text-black mb-8">{t('pricing.tradePlus.price')}<span className="text-lg text-gray-400 font-light"> {t('pricing.tradePlus.period')}</span></div>
            
            <ul className="space-y-4 mb-10 flex-1">
              {(t('pricing.tradePlus.features', { returnObjects: true }) as string[]).map((feature: string, i: number) => (
                <li key={i} className="flex items-start gap-3 text-gray-700 text-sm leading-tight">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#007BFF] mt-1.5 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            
            <button onClick={() => setIsModalOpen(true)} className="w-full py-3 rounded-full border border-gray-200 text-black hover:bg-gray-50 transition-colors text-sm font-medium">
              {t('pricing.tradePlus.button')}
            </button>
          </motion.div>
          {/* TradePro */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-gradient-to-b from-[#007BFF]/10 to-white/5 border border-[#007BFF]/30 backdrop-blur-md rounded-3xl p-8 flex flex-col relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 bg-[#007BFF] text-black text-[10px] font-bold px-3 py-1 rounded-bl-lg tracking-wider">{t('pricing.tradePro.badge')}</div>
            <h3 className="text-xl font-medium text-black mb-2">{t('pricing.tradePro.name')}</h3>
            <div className="text-gray-600 text-sm mb-6">{t('pricing.tradePro.subtitle')}</div>
            <div className="text-4xl font-medium text-black mb-8">{t('pricing.tradePro.price')}<span className="text-lg text-gray-400 font-light"> {t('pricing.tradePro.period')}</span></div>
            
            <ul className="space-y-4 mb-10 flex-1">
              {(t('pricing.tradePro.features', { returnObjects: true }) as string[]).map((feature: string, i: number) => (
                <li key={i} className="flex items-start gap-3 text-gray-700 text-sm leading-tight">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#007BFF] mt-1.5 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            
            <button onClick={() => setIsModalOpen(true)} className="w-full py-3 rounded-full bg-white text-black hover:bg-gray-100 transition-colors text-sm font-semibold shadow-[0_0_20px_rgba(0,123,255,0.3)]">
              {t('pricing.tradePro.button')}
            </button>
          </motion.div>
          {/* Enterprise TradeSecure */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="bg-gray-100 border border-gray-200 backdrop-blur-md rounded-3xl p-8 flex flex-col hover:bg-gray-50 transition-colors"
          >
            <h3 className="text-xl font-medium text-black mb-2">{t('pricing.enterprise.name')}</h3>
            <div className="text-gray-600 text-sm mb-6">{t('pricing.enterprise.subtitle')}</div>
            <div className="text-4xl font-medium text-black mb-8">{t('pricing.enterprise.price')}<span className="text-lg text-gray-400 font-light"> {t('pricing.enterprise.period')}</span></div>
            
            <ul className="space-y-4 mb-10 flex-1">
              {(t('pricing.enterprise.features', { returnObjects: true }) as string[]).map((feature: string, i: number) => (
                <li key={i} className="flex items-start gap-3 text-gray-700 text-sm leading-tight">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#007BFF] mt-1.5 shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
            
            <button onClick={() => setIsModalOpen(true)} className="w-full py-3 rounded-full border border-gray-200 text-black hover:bg-gray-50 transition-colors text-sm font-medium">
              {t('pricing.enterprise.button')}
            </button>
          </motion.div>
        </div>
      </section>


      {/* Final Call To Action Section */}
      <section className="relative z-10 py-32 px-6 md:px-12 max-w-7xl mx-auto w-full border-t border-gray-200">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-8 text-black max-w-4xl mx-auto">
            {t('cta.title')} <span className="text-[#007BFF] italic font-serif">{t('cta.titleHighlight')}</span>
          </h2>
          
          <div className="max-w-3xl mx-auto space-y-6 mb-12">
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t('cta.description1')} <span className="text-[#007BFF] italic font-serif">{t('cta.description1Highlight')}</span>
            </p>
            <p className="text-gray-600 text-lg font-light leading-relaxed">
              {t('cta.description2')} <span className="text-[#007BFF] italic font-serif">{t('cta.description2Highlight')}</span> {t('cta.description2End')}
            </p>
          </div>

          <div className="flex flex-col items-center gap-4">
            <button 
              onClick={() => setIsModalOpen(true)}
              className="bg-white text-black px-8 py-4 flex items-center justify-center gap-2 hover:bg-gray-100 rounded-full transition-colors text-base font-semibold shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]"
            >
              {t('cta.secureEarlyAccess')}
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-sm text-gray-600">{t('cta.limitedAccess')}</p>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-16 px-6 md:px-12 border-t border-gray-200  w-full">
        <div className="flex flex-col md:flex-row gap-32 mb-12 items-start" style={{ justifyContent: 'center', alignItems: 'center', margin: 'auto' }}>
          {/* Brand Section - Left */}  
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => navigate('/')}>
              <img src="/assets/logo/nav_logo.png" alt={t('footer.description1')} className="w-20 h-20 shrink-0" />
              <div className="flex flex-col items-start">
                <span className="font-sans text-4xl font-bold text-black lowercase tracking-tight leading-none">{t('footer.forwardBrand')}</span>
                <span className="font-sans text-[12px] tracking-[0.2em] font-medium text-black uppercase mt-0.5">{t('footer.globalMarkets')}</span>
              </div>
            </div>
          </div>

          {/* Descriptions Section - Center */}
          <div className="flex flex-col gap-4 w-80">
            <p className="text-gray-600 text-sm font-light leading-relaxed text-center">
              {t('footer.description1')}
            </p>
            <p className="text-gray-600 text-sm font-light leading-relaxed text-center">
              {t('footer.description2')}
            </p>
          </div>

          {/* Links Section - Right Side */}
          <div className="flex flex-col gap-4 w-60">
            <h4 className="text-sm font-semibold text-black text-center pb-3 border-b border-black">
              {t('footer.resources')}
            </h4>
            <nav className="flex flex-col gap-2">
              <a href="/contact" className="text-gray-600 text-sm text-center py-2 px-3 hover:bg-gray-100 transition-colors rounded">
                {t('footer.contact')}
              </a>
              <a href="/privacy" className="text-gray-600 text-sm text-center py-2 px-3 hover:bg-gray-100 transition-colors rounded">
                {t('footer.privacy')}
              </a>
              <a href="/terms" className="text-gray-600 text-sm text-center py-2 px-3 hover:bg-gray-100 transition-colors rounded">
                {t('footer.terms')}
              </a>
            </nav>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200 pt-12 mt-8">
          <p className="text-gray-400 text-xs text-center">
            {t('footer.copyright', { year: new Date().getFullYear() })}
          </p>
        </div>
      </footer>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 z-50 p-3 rounded-full bg-gray-100 border border-gray-200 backdrop-blur-xl text-black hover:bg-gray-50 transition-all duration-300 shadow-[0_8px_32px_0_rgba(0,0,0,0.3)] hover:scale-110"
            aria-label="Back to top"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Waitlist Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white border border-gray-200 rounded-3xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto relative shadow-2xl"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 text-gray-600 hover:text-black transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              <h3 className="text-2xl font-medium text-black mb-1">{t('modal.title')}</h3>
              <p className="text-gray-600 text-sm mb-8">{t('modal.subtitle')}</p>
              
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="w-12 h-12 rounded-full bg-[#007BFF]/20 flex items-center justify-center mx-auto mb-4">
                    <div className="w-4 h-4 rounded-full bg-[#007BFF] animate-pulse" />
                  </div>
                  <h4 className="text-lg font-medium text-black mb-2">{t('modal.successTitle')}</h4>
                  <p className="text-gray-600 text-sm">{t('modal.successMessage')}</p>
                  <button 
                    onClick={() => {
                      setIsModalOpen(false);
                      setTimeout(() => setSubmitted(false), 500);
                    }}
                    className="mt-8 w-full py-3 rounded-full bg-gray-50 text-black hover:bg-white/20 transition-colors text-sm font-medium"
                  >
                    {t('modal.close')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                {formError && (
                  <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-red-700 text-sm">
                    {formError}
                  </div>
                )}
                <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5 ml-1">{t('modal.name')}</label>
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name" 
                      className="w-full bg-gray-100 border border-gray-200 rounded-xl px-4 py-3 text-black outline-none focus:border-[#007BFF]/50 focus:bg-gray-50 transition-all text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5 ml-1">{t('modal.email')}</label>
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com" 
                      className="w-full bg-gray-100 border border-gray-200 rounded-xl px-4 py-3 text-black outline-none focus:border-[#007BFF]/50 focus:bg-gray-50 transition-all text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5 ml-1">{t('modal.company')}</label>
                    <input 
                      type="text" 
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Your company" 
                      className="w-full bg-gray-100 border border-gray-200 rounded-xl px-4 py-3 text-black outline-none focus:border-[#007BFF]/50 focus:bg-gray-50 transition-all text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5 ml-1">{t('modal.country')}</label>
                    <input 
                      type="text" 
                      required
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="Your country" 
                      className="w-full bg-gray-100 border border-gray-200 rounded-xl px-4 py-3 text-black outline-none focus:border-[#007BFF]/50 focus:bg-gray-50 transition-all text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5 ml-1">{t('modal.businessType')}</label>
                    <select 
                      required
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full bg-gray-100 border border-gray-200 rounded-xl px-4 py-3 text-black outline-none focus:border-[#007BFF]/50 focus:bg-gray-50 transition-all text-sm appearance-none"
                    >
                      <option value="" disabled className="bg-white text-gray-600">{t('modal.selectRole')}</option>
                      {(t('modal.roles', { returnObjects: true }) as string[]).map((option: string) => (
                        <option key={option} value={option} className="bg-white">{option}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1.5 ml-1">{t('modal.tradeSector')}</label>
                    <input 
                      type="text" 
                      value={tradeSector}
                      onChange={(e) => setTradeSector(e.target.value)}
                      placeholder={t('modal.tradeSectorPlaceholder')} 
                      className="w-full bg-gray-100 border border-gray-200 rounded-xl px-4 py-3 text-black outline-none focus:border-[#007BFF]/50 focus:bg-gray-50 transition-all text-sm"
                    />
                  </div>
                  
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full mt-6 py-3 rounded-xl bg-[#007BFF] text-black hover:bg-[#0056b3] disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors text-sm font-semibold shadow-[0_0_20px_rgba(0,123,255,0.3)]"
                  >
                    {isSubmitting ? t('modal.submitting') || 'Submitting...' : t('modal.submit')}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


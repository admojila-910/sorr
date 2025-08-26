import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'framer-motion';
import { Heart, Play, Pause, ChevronDown, Sparkles, Star, Send, Volume2, VolumeX } from 'lucide-react';

const EnhancedSorryWebpage = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showFullMessage, setShowFullMessage] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [showLoveNotes, setShowLoveNotes] = useState(false);
  const [currentMemory, setCurrentMemory] = useState(0);
  const [personalMessage, setPersonalMessage] = useState('');
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [heartCount, setHeartCount] = useState(0);
  const [isMusicOn, setIsMusicOn] = useState(true);
  const [typedText, setTypedText] = useState('');
  
  const { scrollY } = useScroll();
  const audioRef = useRef(null);
  
  // Parallax effects
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0.3]);
  const scale = useTransform(scrollY, [0, 300], [1, 0.8]);

//   // Mouse tracking
//   useEffect(() => {
//     const handleMouseMove = (e) => {
//       setMousePosition({ x: e.clientX, y: e.clientY });
//     };
//     window.addEventListener('mousemove', handleMouseMove);
//     return () => window.removeEventListener('mousemove', handleMouseMove);
//   }, []);

  // Typewriter effect
  useEffect(() => {
    const text = "I'm truly sorry and I love you more than words can say...";
    let i = 0;
    const typeTimer = setInterval(() => {
      if (i < text.length) {
        setTypedText(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(typeTimer);
      }
    }, 100);
    return () => clearInterval(typeTimer);
  }, []);

  // Enhanced floating hearts with physics
  const FloatingHeart = ({ delay = 0, size = 'text-2xl' }) => (
    <motion.div
      className={`absolute text-pink-400 ${size} pointer-events-none select-none`}
      animate={{
        y: [-20, -120],
        x: [0, Math.random() * 100 - 50],
        opacity: [0, 1, 1, 0],
        rotate: [0, 360],
        scale: [0.5, 1, 0.5]
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        delay: delay,
        ease: "easeInOut"
      }}
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`
      }}
    >
      💖
    </motion.div>
  );

  // Interactive confetti with multiple shapes
  const EnhancedConfetti = () => (
    <div className="fixed inset-0 pointer-events-none z-50">
      {[...Array(100)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute ${
            i % 4 === 0 ? 'text-pink-500' : 
            i % 4 === 1 ? 'text-purple-500' :
            i % 4 === 2 ? 'text-rose-500' : 'text-red-500'
          } text-lg`}
          initial={{
            x: Math.random() * window.innerWidth,
            y: -50,
            opacity: 1,
            scale: 0
          }}
          animate={{
            y: window.innerHeight + 100,
            rotate: [0, 360, 720],
            opacity: [1, 1, 0],
            scale: [0, 1, 0]
          }}
          transition={{
            duration: Math.random() * 3 + 2,
            delay: Math.random() * 2,
            ease: "easeOut"
          }}
        >
          {['💖', '💕', '❤️', '💝'][i % 4]}
        </motion.div>
      ))}
    </div>
  );

  // 3D Memory Card Component
  const MemoryCard = ({ memory, index, isActive }) => {
    const [isHovered, setIsHovered] = useState(false);
    
    return (
      <motion.div
        className="relative group cursor-pointer perspective-1000"
        initial={{ opacity: 0, scale: 0.5, rotateY: -90 }}
        whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ delay: index * 0.2, duration: 0.8 }}
        whileHover={{ scale: 1.05, rotateY: 10 }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        onClick={() => setCurrentMemory(index)}
      >
        <div className={`relative w-full aspect-square rounded-3xl overflow-hidden shadow-2xl transform-gpu transition-all duration-500 ${
          isActive ? 'ring-4 ring-pink-400' : ''
        }`}>
          {/* Card Front */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-pink-200 via-purple-200 to-rose-200 flex flex-col items-center justify-center"
            animate={{ rotateY: isHovered ? 180 : 0 }}
            transition={{ duration: 0.6 }}
            style={{ backfaceVisibility: 'hidden' }}
          >
            <motion.span 
              className="text-6xl mb-4"
              animate={{ 
                scale: isHovered ? 1.2 : 1,
                rotate: isHovered ? 10 : 0 
              }}
            >
              {memory.emoji}
            </motion.span>
            <h3 className="text-xl font-semibold text-gray-800">{memory.title}</h3>
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </motion.div>

          {/* Card Back */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center p-6"
            initial={{ rotateY: 180 }}
            animate={{ rotateY: isHovered ? 0 : 180 }}
            transition={{ duration: 0.6 }}
            style={{ backfaceVisibility: 'hidden' }}
          >
            <p className="text-white text-center font-medium">{memory.description}</p>
          </motion.div>
        </div>
        
        {/* Glow effect */}
        <motion.div
          className="absolute -inset-2 bg-gradient-to-r from-pink-400 to-purple-400 rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"
          animate={{ scale: isHovered ? 1.1 : 1 }}
        />
      </motion.div>
    );
  };

  // Interactive message modal
  const MessageModal = () => (
    <AnimatePresence>
      {showMessageModal && (
        <motion.div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
            initial={{ scale: 0.5, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.5, y: 50 }}
          >
            <h3 className="text-2xl font-bold mb-4 text-gray-800">Send Your Heart 💕</h3>
            <textarea
              value={personalMessage}
              onChange={(e) => setPersonalMessage(e.target.value)}
              placeholder="Write something from your heart..."
              className="w-full h-32 p-4 border-2 border-pink-200 rounded-xl resize-none focus:border-pink-400 focus:outline-none"
            />
            <div className="flex justify-between mt-6">
              <button
                onClick={() => setShowMessageModal(false)}
                className="px-6 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Cancel
              </button>
              <motion.button
                onClick={() => {
                  setShowMessageModal(false);
                  setShowConfetti(true);
                  setTimeout(() => setShowConfetti(false), 3000);
                }}
                className="bg-gradient-to-r from-pink-500 to-purple-600 text-white px-8 py-2 rounded-full hover:from-pink-600 hover:to-purple-700 transition-all duration-300 flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Send size={16} />
                Send Love
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  // Love notes floating around
  const LoveNote = ({ text, delay }) => (
    <motion.div
      className="absolute bg-yellow-200 p-3 rounded-lg shadow-lg text-sm max-w-xs"
      initial={{ opacity: 0, scale: 0, rotate: -10 }}
      animate={{ 
        opacity: [0, 1, 1, 0],
        scale: [0, 1, 1, 0],
        y: [-100, -200],
        rotate: [-10, 10, -5]
      }}
      transition={{ 
        duration: 8,
        delay: delay,
        repeat: Infinity,
        repeatDelay: 10
      }}
      style={{
        left: `${Math.random() * 80 + 10}%`,
        top: `${Math.random() * 80 + 10}%`
      }}
    >
      {text}
    </motion.div>
  );

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  const memories = [
    { title: "First Date", emoji: "🌹", description: "The moment our story began, filled with nervous laughter and endless possibilities." },
    { title: "Beach Sunset", emoji: "🌅", description: "Watching the sun disappear while holding hands, feeling like time stood still." },
    { title: "Cozy Winter", emoji: "❄️", description: "Snuggled together by the fireplace, finding warmth in each other's arms." },
    { title: "Anniversary", emoji: "🎂", description: "Celebrating another year of love, growth, and beautiful memories together." },
    { title: "Adventure Day", emoji: "🏔️", description: "Exploring new places and creating unforgettable moments side by side." },
    { title: "Late Night Talks", emoji: "🌙", description: "Deep conversations under the stars, sharing dreams and fears." }
  ];

  const loveNotes = [
    "You make my world brighter ✨",
    "Every day with you is a gift 🎁",
    "You are my sunshine ☀️",
    "Forever grateful for you 🙏",
    "My heart beats for you 💓"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-50 to-rose-100 relative overflow-hidden">
      {/* Cursor follower */}
      <motion.div
        className="fixed w-4 h-4 bg-pink-400 rounded-full pointer-events-none z-50 mix-blend-multiply"
        animate={{
          x: mousePosition.x - 8,
          y: mousePosition.y - 8,
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28
        }}
      />

      {/* Enhanced Confetti */}
      <AnimatePresence>
        {showConfetti && <EnhancedConfetti />}
      </AnimatePresence>

      {/* Love Notes */}
      <AnimatePresence>
        {showLoveNotes && loveNotes.map((note, index) => (
          <LoveNote key={index} text={note} delay={index * 2} />
        ))}
      </AnimatePresence>

      {/* Enhanced Navbar */}
      <motion.nav 
        className="fixed top-0 w-full z-40 backdrop-blur-xl bg-white/10 border-b border-white/20 shadow-lg"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, type: "spring" }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <motion.div 
              className="text-3xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent"
              whileHover={{ scale: 1.1 }}
            >
              💕 My Apology
            </motion.div>
            
            <div className="hidden md:flex space-x-8">
              {['Home', 'Message', 'Memories'].map((item) => (
                <motion.button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="relative text-gray-700 hover:text-pink-600 transition-all duration-300 font-semibold text-lg"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item}
                  <motion.div
                    className="absolute -bottom-1 left-0 w-0 h-0.5 bg-pink-600"
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.button>
              ))}
            </div>
            
            <div className="flex items-center space-x-4">
              <motion.button
                onClick={() => setIsMusicOn(!isMusicOn)}
                className="text-pink-500 hover:text-pink-600"
                whileHover={{ scale: 1.2, rotate: 15 }}
                whileTap={{ scale: 0.9 }}
              >
                {isMusicOn ? <Volume2 size={24} /> : <VolumeX size={24} />}
              </motion.button>
              
              <motion.button
                onClick={() => {
                  setHeartCount(prev => prev + 1);
                  setShowConfetti(true);
                  setTimeout(() => setShowConfetti(false), 2000);
                }}
                className="relative text-pink-500 hover:text-pink-600"
                whileHover={{ scale: 1.3, rotate: 10 }}
                whileTap={{ scale: 0.8 }}
              >
                <Heart className="w-8 h-8 fill-current" />
                {heartCount > 0 && (
                  <motion.span
                    className="absolute -top-2 -right-2 bg-pink-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    {heartCount}
                  </motion.span>
                )}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Enhanced Hero Section */}
      <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background with Particles */}
        <div className="absolute inset-0">
          <motion.div
            className="absolute inset-0 opacity-50"
            animate={{
              background: [
                'radial-gradient(circle at 20% 50%, rgba(236, 72, 153, 0.3) 0%, transparent 50%)',
                'radial-gradient(circle at 80% 50%, rgba(168, 85, 247, 0.3) 0%, transparent 50%)',
                'radial-gradient(circle at 40% 80%, rgba(244, 63, 94, 0.3) 0%, transparent 50%)',
                'radial-gradient(circle at 60% 20%, rgba(236, 72, 153, 0.3) 0%, transparent 50%)',
                'radial-gradient(circle at 20% 50%, rgba(236, 72, 153, 0.3) 0%, transparent 50%)'
              ]
            }}
            transition={{ duration: 12, repeat: Infinity }}
          />
        </div>

        {/* Enhanced Floating Hearts */}
        {[...Array(12)].map((_, i) => (
          <FloatingHeart key={i} delay={i * 0.8} size={i % 3 === 0 ? 'text-4xl' : 'text-2xl'} />
        ))}

        {/* Hero Content */}
        <motion.div 
          className="text-center z-10 max-w-4xl mx-auto px-6"
          style={{ y, opacity, scale }}
        >
          <motion.h1
            className="text-6xl md:text-9xl font-black mb-8"
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ 
              type: "spring", 
              stiffness: 100, 
              damping: 15,
              delay: 0.3 
            }}
          >
            <motion.span
              className="block bg-gradient-to-r from-pink-500 via-purple-600 to-rose-500 bg-clip-text text-transparent"
              animate={{ 
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
              }}
              transition={{ duration: 5, repeat: Infinity }}
              style={{ backgroundSize: '200% 200%' }}
            >
              I'm Sorry
            </motion.span>
            <motion.span
              className="block text-6xl md:text-8xl mt-4"
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              ❤️❤️❤️
            </motion.span>
          </motion.h1>
          
          <motion.div
            className="text-xl md:text-3xl text-gray-700 mb-12 font-light min-h-[3rem]"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <span className="border-r-2 border-pink-500 pr-1 animate-pulse">
              {typedText}
            </span>
          </motion.div>

          {/* Enhanced Controls */}
          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
          >
            <motion.button
              onClick={() => setIsPlaying(!isPlaying)}
              className="group bg-gradient-to-r from-pink-500 to-purple-600 text-white p-6 rounded-full shadow-2xl hover:shadow-pink-500/25 transition-all duration-300 relative overflow-hidden"
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
            >
              <motion.div
                className="absolute inset-0 bg-white/20 rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              />
              {isPlaying ? <Pause size={32} /> : <Play size={32} />}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ zIndex: -1 }}
              />
            </motion.button>
            
            <motion.button
              onClick={() => setShowMessageModal(true)}
              className="bg-white/80 backdrop-blur-sm text-gray-800 px-8 py-4 rounded-full shadow-lg hover:bg-white/90 transition-all duration-300 font-semibold flex items-center gap-2"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Send size={20} />
              Send My Heart
            </motion.button>

            <motion.button
              onClick={() => setShowLoveNotes(!showLoveNotes)}
              className="bg-gradient-to-r from-rose-400 to-pink-500 text-white px-8 py-4 rounded-full shadow-lg hover:from-rose-500 hover:to-pink-600 transition-all duration-300 font-semibold flex items-center gap-2"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Sparkles size={20} />
              Love Notes
            </motion.button>
          </motion.div>

          {/* Enhanced Scroll Indicator */}
          <motion.div
            className="absolute bottom-10 left-1/2 transform -translate-x-1/2 cursor-pointer"
            animate={{ 
              y: [0, 15, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            onClick={() => scrollToSection('message')}
            whileHover={{ scale: 1.3 }}
          >
            <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full">
              <ChevronDown className="text-pink-600 w-8 h-8" />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Enhanced Message Section */}
      <section id="message" className="py-32 px-6 relative">
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="relative bg-white/90 backdrop-blur-xl rounded-[3rem] shadow-2xl p-12 md:p-16 border border-pink-200 overflow-hidden"
            initial={{ y: 100, opacity: 0, scale: 0.9 }}
            whileInView={{ y: 0, opacity: 1, scale: 1 }}
            transition={{ duration: 1, type: "spring" }}
            viewport={{ once: true }}
          >
            {/* Animated Background Pattern */}
            <motion.div
              className="absolute inset-0 opacity-5"
              animate={{
                background: [
                  'radial-gradient(circle at 0% 0%, pink 0%, transparent 70%)',
                  'radial-gradient(circle at 100% 100%, purple 0%, transparent 70%)',
                  'radial-gradient(circle at 0% 100%, rose 0%, transparent 70%)',
                  'radial-gradient(circle at 100% 0%, pink 0%, transparent 70%)',
                  'radial-gradient(circle at 0% 0%, pink 0%, transparent 70%)'
                ]
              }}
              transition={{ duration: 8, repeat: Infinity }}
            />

            {/* Floating Sparkles */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-pink-400 text-xl"
                animate={{
                  x: [0, 30, -20, 0],
                  y: [0, -20, 10, 0],
                  rotate: [0, 180, 360],
                  scale: [1, 1.2, 0.8, 1]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  delay: i * 0.8
                }}
                style={{
                  top: `${10 + (i * 10)}%`,
                  right: `${5 + (i % 3) * 5}%`
                }}
              >
                <Sparkles size={24} />
              </motion.div>
            ))}

            <motion.h2
              className="text-5xl md:text-6xl font-bold text-center mb-12 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent"
              initial={{ scale: 0.5, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, type: "spring" }}
            >
              My Heartfelt Apology 💝
            </motion.h2>

            <motion.div
              className="prose prose-xl mx-auto text-gray-700 leading-relaxed max-w-none"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <motion.p 
                className="text-2xl mb-8 text-center font-light"
                whileInView={{ scale: [0.95, 1.02, 1] }}
                transition={{ delay: 0.7, duration: 0.6 }}
              >
                I know I hurt you deeply, and I'm truly, genuinely sorry. Words feel inadequate to express 
                the regret that fills my heart and the pain I feel knowing I caused you to suffer. 
                You mean absolutely everything to me, and I can't bear the thought of losing the most 
                precious person in my life.
              </motion.p>

              <AnimatePresence>
                {showFullMessage && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, scale: 0.95 }}
                    animate={{ opacity: 1, height: 'auto', scale: 1 }}
                    exit={{ opacity: 0, height: 0, scale: 0.95 }}
                    transition={{ duration: 0.8, type: "spring" }}
                    className="space-y-8"
                  >
                    <motion.p 
                      className="text-xl leading-relaxed"
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.2 }}
                    >
                      I've spent countless sleepless nights replaying every moment, every word, every action 
                      that led to this pain between us. I take full responsibility for my mistakes, and I 
                      promise you - from the depths of my soul - that I will do everything in my power to 
                      become the person you deserve. You deserve all the love, respect, and happiness in 
                      the world, and I failed to give you that. I failed you, and I failed us.
                    </motion.p>
                    
                    <motion.p 
                      className="text-xl leading-relaxed"
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                    >
                      Our memories together are like precious gems that shine bright in my heart - every 
                      shared laugh that made my stomach hurt, every tender moment that made time stop, 
                      every adventure we embarked on together. These moments aren't just memories; they're 
                      the foundation of who I am. I don't want to lose what we've built together. I don't 
                      want to lose us.
                    </motion.p>
                    
                    <motion.p 
                      className="text-xl leading-relaxed text-center font-medium"
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.6 }}
                    >
                      Please, give me another chance to prove that I can be the partner you deserve. 
                      Give us another chance to write a better story together. 💕
                    </motion.p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex justify-center mt-12">
                <motion.button
                  onClick={() => setShowFullMessage(!showFullMessage)}
                  className="group relative bg-gradient-to-r from-pink-500 via-purple-600 to-rose-500 text-white px-12 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-pink-500/30 transition-all duration-500 overflow-hidden"
                  whileHover={{ scale: 1.05, y: -3 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-700 to-rose-600"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.8 }}
                  />
                  <span className="relative z-10">
                    {showFullMessage ? '✨ Show Less' : '💖 Read My Full Heart'}
                  </span>
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Memories Section */}
      <section id="memories" className="py-32 px-6 bg-gradient-to-br from-pink-50 via-purple-50 to-rose-50 relative overflow-hidden">
        {/* Background Animation */}
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            background: [
              'linear-gradient(45deg, rgba(236, 72, 153, 0.1) 0%, transparent 50%)',
              'linear-gradient(135deg, rgba(168, 85, 247, 0.1) 0%, transparent 50%)',
              'linear-gradient(225deg, rgba(244, 63, 94, 0.1) 0%, transparent 50%)',
              'linear-gradient(315deg, rgba(236, 72, 153, 0.1) 0%, transparent 50%)'
            ]
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <motion.h2
              className="text-6xl md:text-7xl font-black mb-6 bg-gradient-to-r from-pink-600 via-purple-600 to-rose-600 bg-clip-text text-transparent"
              animate={{ 
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
              }}
              transition={{ duration: 8, repeat: Infinity }}
              style={{ backgroundSize: '200% 200%' }}
            >
              Our Beautiful Journey 💕
            </motion.h2>
            <motion.p
              className="text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              Every moment we shared together has been a treasure. These memories live in my heart 
              and remind me of the beautiful love we've built together.
            </motion.p>
          </motion.div>

          {/* Memory Navigation */}
          <motion.div
            className="flex justify-center mb-16"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-lg flex space-x-2">
              {memories.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setCurrentMemory(index)}
                  className={`w-4 h-4 rounded-full transition-all duration-300 ${
                    currentMemory === index ? 'bg-pink-500 scale-125' : 'bg-gray-300 hover:bg-pink-300'
                  }`}
                  whileHover={{ scale: 1.3 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>
          </motion.div>

          {/* Memory Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            {memories.map((memory, index) => (
              <MemoryCard 
                key={index} 
                memory={memory} 
                index={index} 
                isActive={currentMemory === index}
              />
            ))}
          </div>

          {/* Featured Memory Display */}
          <motion.div
            className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-12 max-w-4xl mx-auto border border-pink-200 relative overflow-hidden"
            key={currentMemory}
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
          >
            {/* Animated background pattern */}
            <motion.div
              className="absolute inset-0 opacity-10"
              animate={{
                background: [
                  `radial-gradient(circle at 20% 20%, ${
                    currentMemory % 3 === 0 ? 'pink' : 
                    currentMemory % 3 === 1 ? 'purple' : 'rose'
                  } 0%, transparent 70%)`,
                  `radial-gradient(circle at 80% 80%, ${
                    currentMemory % 3 === 0 ? 'purple' : 
                    currentMemory % 3 === 1 ? 'rose' : 'pink'
                  } 0%, transparent 70%)`,
                  `radial-gradient(circle at 50% 50%, ${
                    currentMemory % 3 === 0 ? 'rose' : 
                    currentMemory % 3 === 1 ? 'pink' : 'purple'
                  } 0%, transparent 70%)`
                ]
              }}
              transition={{ duration: 6, repeat: Infinity }}
            />

            <div className="text-center relative z-10">
              <motion.div
                className="text-8xl mb-6"
                animate={{ 
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                {memories[currentMemory].emoji}
              </motion.div>
              
              <motion.h3
                className="text-4xl font-bold mb-4 text-gray-800"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                {memories[currentMemory].title}
              </motion.h3>
              
              <motion.p
                className="text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                {memories[currentMemory].description}
              </motion.p>

              {/* Memory actions */}
              <motion.div
                className="flex justify-center space-x-4 mt-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <motion.button
                  onClick={() => setCurrentMemory((prev) => (prev > 0 ? prev - 1 : memories.length - 1))}
                  className="bg-pink-500 text-white px-6 py-3 rounded-full hover:bg-pink-600 transition-colors duration-300 font-semibold"
                  whileHover={{ scale: 1.05, x: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  ← Previous
                </motion.button>
                
                <motion.button
                  onClick={() => setCurrentMemory((prev) => (prev < memories.length - 1 ? prev + 1 : 0))}
                  className="bg-purple-500 text-white px-6 py-3 rounded-full hover:bg-purple-600 transition-colors duration-300 font-semibold"
                  whileHover={{ scale: 1.05, x: 2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Next →
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="relative py-20 bg-gradient-to-br from-pink-600 via-purple-600 to-rose-600 text-white overflow-hidden">
        {/* Animated Background */}
        <motion.div
          className="absolute inset-0 opacity-20"
          animate={{
            background: [
              'radial-gradient(circle at 0% 0%, white 0%, transparent 70%)',
              'radial-gradient(circle at 100% 100%, white 0%, transparent 70%)',
              'radial-gradient(circle at 50% 50%, white 0%, transparent 70%)',
              'radial-gradient(circle at 0% 100%, white 0%, transparent 70%)',
              'radial-gradient(circle at 0% 0%, white 0%, transparent 70%)'
            ]
          }}
          transition={{ duration: 12, repeat: Infinity }}
        />

        {/* Floating Hearts */}
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-white/30 text-xl"
            animate={{
              y: [0, -30, 0],
              x: [0, 15, -15, 0],
              opacity: [0.3, 0.7, 0.3],
              rotate: [0, 360]
            }}
            transition={{
              duration: 8 + i,
              repeat: Infinity,
              delay: i * 1.2
            }}
            style={{
              left: `${10 + i * 8}%`,
              top: `${20 + (i % 3) * 20}%`
            }}
          >
            💖
          </motion.div>
        ))}

        <motion.div
          className="text-center relative z-10 max-w-4xl mx-auto px-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <motion.p 
            className="text-3xl md:text-4xl font-light mb-8 leading-relaxed"
            whileInView={{ scale: [0.95, 1.02, 1] }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            "Love is not about how many days, months, or years you have been together. 
            Love is about how much you love each other every single day, through every 
            challenge, and beyond every mistake."
          </motion.p>
          
          <motion.div
            className="flex flex-col items-center space-y-4"
            initial={{ y: 20, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            <motion.p 
              className="text-xl opacity-90 font-medium"
              whileHover={{ scale: 1.05 }}
            >
              Made with 💖 and endless love for My Everything
            </motion.p>
            
            <motion.div
              className="flex space-x-2 text-2xl"
              animate={{
                scale: [1, 1.1, 1]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span>💕</span>
              <span>❤️</span>
              <span>💖</span>
              <span>💝</span>
              <span>💗</span>
            </motion.div>

            <motion.button
              onClick={() => scrollToSection('home')}
              className="mt-8 bg-white/20 backdrop-blur-sm text-white px-8 py-3 rounded-full hover:bg-white/30 transition-all duration-300 font-semibold flex items-center gap-2"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <Heart className="w-5 h-5 fill-current" />
              Back to Top
            </motion.button>
          </motion.div>
        </motion.div>
      </footer>

      {/* Message Modal */}
      <MessageModal />
    </div>
  );
};

export default EnhancedSorryWebpage;
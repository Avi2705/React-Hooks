import React, { useState, useEffect } from 'react';

const ProposalWebsite = () => {
  const [currentQuoteIndex, setCurrentQuoteIndex] = useState(0);
  const [showPromises, setShowPromises] = useState(false);
  const [revealedPromises, setRevealedPromises] = useState(new Set());
  const [confetti, setConfetti] = useState([]);
  const [showFinalMessage, setShowFinalMessage] = useState(false);

  const quotes = [
    {
      text: "In your eyes, I found my home. In your heart, I found my forever.",
      author: "True Love"
    },
    {
      text: "You are my today and all of my tomorrows.",
      author: "Forever Yours"
    },
    {
      text: "I love you more than words can express, more than actions can show.",
      author: "Endless Love"
    },
    {
      text: "With you, I found not just a partner, but my soulmate.",
      author: "Destined Together"
    },
    {
      text: "Every moment with you feels like a beautiful dream I never want to wake from.",
      author: "Perfect Moments"
    },
    {
      text: "You make my heart beat faster and my soul feel complete.",
      author: "Complete Love"
    }
  ];

  const promises = [
    {
      icon: "💕",
      title: "To Love You",
      description: "With all my heart, every single day, for the rest of our lives."
    },
    {
      icon: "🤝",
      title: "To Support You",
      description: "Through every dream, every goal, and every challenge that comes our way."
    },
    {
      icon: "😂",
      title: "To Make You Laugh",
      description: "Because your smile is my favorite view and your laughter is my favorite song."
    },
    {
      icon: "🌟",
      title: "To Be Your Greatest Cheerleader",
      description: "To believe in you even when you doubt yourself."
    },
    {
      icon: "🛡️",
      title: "To Protect Your Heart",
      description: "And treat it with the gentleness and care it deserves."
    },
    {
      icon: "🚀",
      title: "To Build Our Future",
      description: "Together, creating memories that will last a lifetime."
    },
    {
      icon: "✨",
      title: "To Choose You",
      description: "Every day, every moment, in every version of my life."
    },
    {
      icon: "🎯",
      title: "To Be Your Partner",
      description: "In adventures, in challenges, and in the beautiful journey of life."
    }
  ];

  const createConfetti = () => {
    const newConfetti = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 0.5
    }));
    setConfetti(newConfetti);
    setTimeout(() => setConfetti([]), 3000);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentQuoteIndex((prev) => (prev + 1) % quotes.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [quotes.length]);

  const togglePromise = (index) => {
    const newRevealed = new Set(revealedPromises);
    if (newRevealed.has(index)) {
      newRevealed.delete(index);
    } else {
      newRevealed.add(index);
    }
    setRevealedPromises(newRevealed);
  };

  const handleFinalYes = () => {
    createConfetti();
    setShowFinalMessage(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 via-pink-50 to-purple-50 overflow-hidden">
      {/* Confetti */}
      {confetti.map((conf) => (
        <div
          key={conf.id}
          className="fixed pointer-events-none animate-pulse"
          style={{
            left: `${conf.left}%`,
            top: '-20px',
            animation: `fall ${2 + Math.random() * 1}s linear forwards`,
            animationDelay: `${conf.delay}s`,
            fontSize: '24px'
          }}
        >
          {['💕', '💖', '✨', '🌹', '💝'][Math.floor(Math.random() * 5)]}
        </div>
      ))}

      <style>{`
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes pulse-heart {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out;
        }
        .animate-heart-pulse {
          animation: pulse-heart 1.5s ease-in-out infinite;
        }
      `}</style>

      {/* Header */}
      <div className="relative pt-12 pb-8 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 mb-2 animate-fade-in-up">
          I Love You
        </h1>
        <p className="text-xl text-gray-600 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Will you marry me?
        </p>
        <div className="mt-6 flex justify-center text-5xl animate-heart-pulse">
          💕
        </div>
      </div>

      {/* Quotes Section */}
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 border-2 border-pink-200">
          <div key={currentQuoteIndex} className="animate-fade-in-up">
            <p className="text-2xl md:text-3xl text-gray-800 font-light italic text-center mb-4">
              "{quotes[currentQuoteIndex].text}"
            </p>
            <p className="text-right text-gray-500 text-lg">
              — {quotes[currentQuoteIndex].author}
            </p>
          </div>
          <div className="flex justify-center gap-2 mt-8">
            {quotes.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentQuoteIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentQuoteIndex ? 'bg-pink-500 w-8' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Promises Section */}
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">My Promises to You</h2>
          <p className="text-gray-600 text-lg">Click each promise to reveal what you mean to me</p>
          <button
            onClick={() => setShowPromises(!showPromises)}
            className="mt-6 px-8 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all"
          >
            {showPromises ? 'Hide Promises' : 'Show Promises'}
          </button>
        </div>

        {showPromises && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {promises.map((promise, index) => (
              <div
                key={index}
                onClick={() => togglePromise(index)}
                className="bg-white rounded-xl shadow-lg p-6 cursor-pointer transform hover:scale-105 transition-all border-2 border-transparent hover:border-pink-300"
              >
                <div className="text-5xl mb-4">{promise.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{promise.title}</h3>
                <p
                  className={`text-gray-600 transition-all overflow-hidden ${
                    revealedPromises.has(index) ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  {promise.description}
                </p>
                <div className="mt-4 text-sm text-pink-500 font-semibold">
                  {revealedPromises.has(index) ? '✓ Revealed' : 'Click to reveal'}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Love Story Message */}
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-gradient-to-r from-pink-100 to-purple-100 rounded-2xl p-8 md:p-12 border-2 border-pink-300">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Why You're My Everything</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            From the moment I met you, I knew my life would never be the same. You bring light to my darkest days, warmth to my coldest nights, and joy to every single moment. You are not just my love, but my best friend, my confidant, and my greatest adventure.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Life with you is the most beautiful song I've ever heard. Every day with you is a gift I cherish. So today, I want to ask you the most important question of my life... Will you marry me? Will you spend forever building this beautiful life with me?
          </p>
        </div>
      </div>

      {/* Final CTA */}
      <div className="max-w-2xl mx-auto px-4 py-12 text-center">
        {!showFinalMessage ? (
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button
              onClick={handleFinalYes}
              className="px-12 py-4 bg-gradient-to-r from-red-500 to-pink-500 text-white text-lg font-bold rounded-full hover:shadow-2xl transform hover:scale-110 transition-all"
            >
              YES! 💍
            </button>
            <button className="px-12 py-4 border-2 border-gray-400 text-gray-700 text-lg font-bold rounded-full hover:border-gray-600 transition-all">
              Ask me Again 😊
            </button>
          </div>
        ) : (
          <div className="animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 mb-4">
              You Just Made Me The Happiest! 🎉
            </h2>
            <p className="text-xl text-gray-700 mb-8">
              I can't wait to spend forever with you. You are my greatest blessing.
            </p>
            <div className="flex justify-center gap-4 text-5xl">
              <span>💍</span>
              <span>💕</span>
              <span>✨</span>
              <span>💑</span>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="text-center py-12 text-gray-600">
        <p className="mb-2">Created with 💖 for your special someone</p>
        <p className="text-sm">Made with React & Tailwind CSS ✨</p>
      </div>
    </div>
  );
};

export default ProposalWebsite;
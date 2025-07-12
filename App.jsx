import React, { useState } from 'react';
import { Github, Twitter, Instagram, Send, Tik, Youtube, Link, Star } from 'lucide-react';
import ChangelogModal from './ChangelogModal';

const App = () => {
  const [isChangelogOpen, setIsChangelogOpen] = useState(false);

  const socialLinks = [
    { icon: <Github />, href: 'https://github.com/SaeedX302' },
    { icon: <Twitter />, href: 'https://x.com/saeedx300' },
    { icon: <Instagram />, href: 'https://www.instagram.com/saeedxdie' },
    { icon: <Send />, href: 'https://t.me/saeedxdie' },
    { icon: <Tik />, href: 'https://www.tiktok.com/@saeedxdie' },
    { icon: <Youtube />, href: 'https://www.youtube.com/@TsunMusicOfficial' },
  ];

  const otherPlatforms = [
    { name: 'Linktree Portfolio', href: 'https://linktr.ee/saeedxdie' },
    { name: 'Gravatar WorldWide Profile', href: 'https://gravatar.com/cheerfuld27b01881a' },
    { name: 'TSunGpt - 2', href: 'https://tsungpt2.vercel.app/' },
    { name: 'TikTok Video Downloader By TSun Studio', href: 'https://tsuntiktokdownloder.vercel.app/' },
  ];

  return (
    <div className="bg-black text-white min-h-screen flex flex-col justify-center items-center p-4 overflow-hidden">
      <div className="absolute top-4 right-4">
        <button
          onClick={() => setIsChangelogOpen(true)}
          className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-lg px-4 py-2 text-sm font-semibold hover:bg-gray-700/70 transition-colors flex items-center gap-2"
        >
          <Star size={16} />
          Changelog
        </button>
      </div>

      <div className="flex flex-wrap justify-center items-center gap-2 md:gap-4">
        {'TSun Studio'.split('').map((char, i) => (
          <div
            key={i}
            className="relative w-20 h-20 md:w-28 md:h-28 transform -rotate-45"
            style={{ animation: `animateGlow 4s linear infinite`, animationDelay: `${i * 0.2}s` }}
          >
            <span className="absolute inset-2 bg-gray-900/50 backdrop-blur-md border border-gray-700 rounded-lg flex justify-center items-center hover:border-purple-500 transition-all duration-300">
              <b className="transform rotate-45 text-2xl md:text-4xl font-light">{char}</b>
            </span>
          </div>
        ))}
      </div>

      <footer className="absolute bottom-4 text-center text-gray-400 text-xs">
        <p className="mb-2">Made with 🫀 by 〆༯𝙎คAEED✘🫀</p>
        <div className="flex justify-center gap-4 mb-4">
          {socialLinks.map((link, i) => (
            <a key={i} href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors">
              {link.icon}
            </a>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
          {otherPlatforms.map((platform, i) => (
            <a key={i} href={platform.href} target="_blank" rel="noopener noreferrer" className="hover:text-purple-400 transition-colors flex items-center gap-1">
              <Link size={12} />
              {platform.name}
            </a>
          ))}
        </div>
      </footer>

      <ChangelogModal isOpen={isChangelogOpen} onClose={() => setIsChangelogOpen(false)} />
    </div>
  );
};

export default App;

import React, { useContext, useState } from 'react';
import { assets } from '../../assets/assets';
import { AppContext } from '../../context/AppContext';
import { toast } from 'react-toastify';

const Footer = () => {

  const { navigate } = useContext(AppContext);
  const [email, setEmail] = useState('');

  const onSubscribe = (e) => {
    e.preventDefault();
    toast.success('Subscribed! Thanks for joining our newsletter.');
    setEmail('');
  };

  return (
    <footer className="bg-gray-900 md:px-36 text-left w-full mt-10">
      <div className="flex flex-col md:flex-row items-start px-8 md:px-0 justify-center gap-10 md:gap-32 py-10 border-b border-white/30">

        <div className="flex flex-col md:items-start items-center w-full">
          <img src={assets.logo_dark} alt="logo" />
          <p className="mt-6 text-center md:text-left text-sm text-white/80">
            Edemy is an online learning platform offering expert-led courses in web development, design, and more — learn new skills at your own pace, anytime, anywhere.
          </p>
        </div>

        <div className="flex flex-col md:items-start items-center w-full">
          <h2 className="font-semibold text-white mb-5">Company</h2>
          <ul className="flex md:flex-col w-full justify-between text-sm text-white/80 md:space-y-2">
            <li><span onClick={() => navigate('/')} className="cursor-pointer hover:text-white">Home</span></li>
            <li><span onClick={() => navigate('/about')} className="cursor-pointer hover:text-white">About us</span></li>
            <li><span onClick={() => navigate('/contact')} className="cursor-pointer hover:text-white">Contact us</span></li>
            <li><span onClick={() => navigate('/privacy-policy')} className="cursor-pointer hover:text-white">Privacy policy</span></li>
          </ul>
        </div>

        <div className="hidden md:flex flex-col items-start w-full">
          <h2 className="font-semibold text-white mb-5">Subscribe to our newsletter</h2>
          <p className="text-sm text-white/80">
            The latest news, articles, and resources, sent to your inbox weekly.
          </p>
          <form onSubmit={onSubscribe} className="flex items-center gap-2 pt-4">
            <input
              className="border border-gray-500/30 bg-gray-800 text-gray-500 placeholder-gray-500 outline-none w-64 h-9 rounded px-2 text-sm"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
            />
            <button type="submit" className="bg-blue-600 w-24 h-9 text-white rounded">Subscribe</button>
          </form>
        </div>

      </div>
      <p className="py-4 text-center text-xs md:text-sm text-white/60">
        Copyright 2026 © Edemy. All Right Reserved.
      </p>
    </footer>
  );
};

export default Footer;

import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { 
  FaPhoneAlt, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaPaperPlane, 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedinIn 
} from 'react-icons/fa';

export default function Contact() {
  const { showToast } = useApp();
  
  // Office data representation
  const office = {
    name: "Corporate Headquarters",
    address: "Tower-C, Unitech Cyber Park, Sector 39, Gurugram, Haryana - 122003",
    mapUrl: "https://maps.google.com/maps?vet=10CAAQoqAOahcKEwiYp_zam5GVAxUAAAAAHQAAAAAQGA..i&rlz=1C1RXQR_enIN1068IN1068&sca_esv=5ae8964695828a7c&pvq=Cg0vZy8xMXlncjVjeHZxIiAKGmNvZGluZyBuaW5qYXMgaGVhZHF1YXJ0ZXJzEAIYAw&lqi=CiJjb2RpbmcgbmluamFzIGhlYWRxdWFydGVycyBhZGRyZXNzIgJIAUjW5tfyur2AgAhaJhAAEAEQAhgAGAEiGmNvZGluZyBuaW5qYXMgaGVhZHF1YXJ0ZXJzkgEQY29ycG9yYXRlX29mZmljZQ&fvr=1&cs=1&um=1&ie=UTF-8&fb=1&gl=in&sa=X&ftid=0x390d1900297b6ad3:0xd587b3712b897066",
    phone: "1800-123-3598 (Toll Free)",
    email: "contact@codingninjas.com",
    mapQuery: "Coding Ninjas Headquarters Unitech Cyber Park Gurugram"
  };
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Field validations
    if (!name || !email || !phone || !message) {
      showToast('Please fill all fields', 'error');
      return;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      showToast('Please enter a valid email address', 'error');
      return;
    }

    if (phone.length < 10) {
      showToast('Please enter a valid phone number', 'error');
      return;
    }

    // Success response
    showToast('Message sent! Our support team will write back soon.', 'success');
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-left">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto flex flex-col gap-3 mb-14">
        <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">Get in Touch</span>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
          We'd Love to Help You
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Have queries about curriculum details, placements, or EMI subscriptions? Write to us.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        
        {/* LEFT COLUMN: CONTACT CARDS & MAPS */}
        <div className="lg:col-span-5 flex flex-col gap-8 w-full">
          
          {/* Details Panel */}
          <div className="flex flex-col gap-6 bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 p-6 sm:p-8 rounded-3xl">
            
            {/* Address */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-950/40 flex items-center justify-center text-orange-500 shrink-0">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-slate-950 dark:text-white leading-tight">{office.name}</h4>
                <a 
                  href={office.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed font-semibold hover:text-orange-500 transition-colors"
                >
                  {office.address}
                  <span className="block text-[10px] text-orange-500 dark:text-orange-400 mt-1 hover:underline">
                    View on Google Maps &rarr;
                  </span>
                </a>
              </div>
            </div>

            {/* Toll Free */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-950/40 flex items-center justify-center text-orange-500 shrink-0">
                <FaPhoneAlt />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-slate-950 dark:text-white leading-tight">Call Support</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-none">
                  {office.phone}
                </p>
              </div>
            </div>

            {/* Email */}
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-950/40 flex items-center justify-center text-orange-500 shrink-0">
                <FaEnvelope />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-slate-950 dark:text-white leading-tight">Write Support</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5 leading-none">
                  {office.email}
                </p>
              </div>
            </div>

          </div>

          {/* ACTUAL WORKING GOOGLE MAPS EMBED */}
          <div className="bg-slate-200 dark:bg-slate-800 h-60 rounded-3xl overflow-hidden relative border border-slate-100 dark:border-slate-850">
            <iframe
              title="Google Map Location"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(office.mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
            />
          </div>

        </div>

        {/* RIGHT COLUMN: CONTACT FORM */}
        <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm w-full">
          <h3 className="font-black text-xl text-slate-900 dark:text-white mb-6">Send Us a Message</h3>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-550 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter name"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-orange-500 text-slate-800 dark:text-slate-150"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-550 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@email.com"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-orange-500 text-slate-800 dark:text-slate-150"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-550 mb-1.5">
                Phone Number
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="10-digit mobile number"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-orange-500 text-slate-800 dark:text-slate-150"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-550 mb-1.5">
                How Can We Help You?
              </label>
              <textarea
                required
                rows="5"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your query details here..."
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:border-orange-500 text-slate-800 dark:text-slate-150"
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full sm:w-auto self-start px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl text-xs font-bold shadow-md shadow-orange-500/10 hover:shadow-orange-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <FaPaperPlane className="w-3 h-3" /> Send Message
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}

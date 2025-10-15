"use client";
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';

export default function App(): React.ReactElement {
  type TabKey = 'overview' | 'academics' | 'vision' | 'hobbies';
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [activeWork, setActiveWork] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const tabContent: Record<TabKey, { title: string; desc: string; extra: string }> = {
    overview: {
      title: 'About Me',
      desc: "I'm a creative frontend WordPress developer passionate about crafting bold, fast, and engaging digital experiences.",
      extra: 'With a keen eye for design and performance, I love blending creativity and functionality to bring brands to life.'
    },
    academics: {
      title: 'Academics',
      desc: "Bachelor's in Computer Science with a focus on Web Technologies and UI/UX Design.",
      extra: 'My studies strengthened my foundation in logic, design principles, and responsive development.'
    },
    vision: {
      title: 'Dreams & Vision',
      desc: 'My dream is to lead a creative digital agency that merges design, code, and art into unique digital experiences.',
      extra: 'I envision a world where creativity is limitless and technology enhances storytelling.'
    },
    hobbies: {
      title: 'Hobbies',
      desc: 'I spend my free time exploring creative outlets like digital painting, coding experiments, and motion graphics.',
      extra: 'I also love music, gaming, and exploring AI tools for generative design.'
    }
  };

  const projects = Array.from({ length: 6 }, (_, i) => ({
    id: i + 1,
    title: `Creative Project ${i + 1}`,
    desc: 'A bold and modern web experience crafted for speed and style.',
    image: `/images/project${i + 1}.jpg`
  }));

  const otherWorks = [
    { id: 'python', title: 'Python', desc: 'Automations, data scripts, and creative coding experiments.', image: '/images/python.jpg' },
    { id: 'scratch', title: 'Scratch', desc: 'Fun animations and interactive visual programming.', image: '/images/scratch.jpg' },
    { id: 'mblock', title: 'Mblock', desc: 'Robotics and educational programming experiences.', image: '/images/mblock.jpg' },
    { id: 'iot', title: 'IoT', desc: 'Smart device integration and creative tech projects.', image: '/images/iot.jpg' },
    { id: 'vbnet', title: 'VB.Net', desc: 'Windows applications with UI and logic design.', image: '/images/vbnet.jpg' },
    { id: 'cpp', title: 'C++', desc: 'System-level programming and logic-based projects.', image: '/images/cpp.jpg' },
    { id: 'java', title: 'Java', desc: 'Full-stack learning and backend development experiments.', image: '/images/java.jpg' }
  ];

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % otherWorks.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + otherWorks.length) % otherWorks.length);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % otherWorks.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden">
      <section className="relative flex flex-col justify-center items-center h-screen text-center px-6 bg-gradient-to-br from-blue-950 via-black to-red-950">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-center"
        >
          <h1 className="text-6xl md:text-8xl font-extrabold italic transform -skew-y-3 bg-clip-text text-transparent bg-gradient-to-r from-red-600 to-blue-900 mb-6">
            Hi, I'm <span className="text-white">David Udonsi</span>
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-300 mb-10">
            Frontend WordPress Developer & Creative Designer – building fast, interactive, and visually rich experiences.
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            className="bg-red-600 px-8 py-4 rounded-full font-semibold text-white shadow-lg hover:bg-blue-800 transition"
          >
            Explore My World
          </motion.button>
        </motion.div>
      </section>

      <section id="about" className="py-20 px-6 bg-white text-black">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2 text-left">
            <h2 className="text-5xl font-extrabold mb-4 text-black lowercase">about.</h2>
            <p className="text-lg text-gray-700 mb-6">I'm a frontend developer based in sunny Lagos, Nigeria.</p>
            <p className="text-gray-600 mb-8">Since 2019, I've been turning complex problems into simple, beautiful, and intuitive designs. When I'm not pushing pixels, you'll find me exploring design trends, sketching, or learning new frameworks.</p>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {Object.keys(tabContent).map((key) => {
                const k = key as TabKey;
                return (
                  <button
                    key={k}
                    onClick={() => setActiveTab(k)}
                    className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                      activeTab === k ? 'bg-black text-white' : 'bg-gray-200 hover:bg-gray-300'
                    }`}
                  >
                    {tabContent[k].title}
                  </button>
                );
              })}
            </div>
            
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-8 p-6 rounded-xl bg-gray-100 shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-3 text-black">{tabContent[activeTab].title}</h3>
              <p className="text-gray-700 mb-2">{tabContent[activeTab].desc}</p>
              <p className="text-gray-600">{tabContent[activeTab].extra}</p>
            </motion.div>
          </div>

          <div className="md:w-1/2 flex flex-col items-center">
            <img src="/images/about-me.jpg" alt="About Me" className="rounded-full w-72 h-72 object-cover shadow-xl mb-6" />
            <div className="flex gap-4 overflow-x-auto pb-2">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <img
                  key={i}
                  src={`/images/gallery${i}.jpg`}
                  alt={`Gallery ${i}`}
                  className="w-28 h-28 rounded-xl object-cover shadow-md hover:scale-105 transition-transform"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="portfolio" className="py-24 px-6 bg-black">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-red-500">Projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {projects.map((p) => (
              <motion.div
                key={p.id}
                whileHover={{ scale: 1.05, rotate: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="bg-blue-950 rounded-2xl p-4 shadow-lg cursor-pointer border border-blue-900 hover:border-red-500 hover:shadow-red-500/30"
              >
                <img src={p.image} alt={p.title} className="h-48 w-full object-cover rounded-xl mb-4 shadow-inner" />
                <h3 className="text-xl font-semibold mb-2 text-white">{p.title}</h3>
                <p className="text-gray-300 text-sm">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="otherworks" className="py-24 px-6 bg-white text-black">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12 text-black">Other Works</h2>
          <div className="relative overflow-hidden">
            <motion.div
              className="flex transition-transform duration-500"
              animate={{ x: `-${currentSlide * 100}%` }}
            >
              {otherWorks.map((work) => (
                <div
                  key={work.id}
                  className="min-w-full sm:min-w-[50%] md:min-w-[33.33%] p-4 flex justify-center"
                >
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="bg-gray-100 rounded-2xl p-4 shadow-lg cursor-pointer border border-gray-200 hover:border-red-500 hover:shadow-red-500/30 w-full max-w-sm"
                    onClick={() => setActiveWork(work.id)}
                  >
                    <img src={work.image} alt={work.title} className="h-48 w-full object-cover rounded-xl mb-4 shadow-inner" />
                    <h3 className="text-xl font-semibold mb-2 text-black">{work.title}</h3>
                    <p className="text-gray-700 text-sm">{work.desc}</p>
                  </motion.div>
                </div>
              ))}
            </motion.div>
            <div className="flex justify-center mt-8 gap-6">
              <button onClick={prevSlide} className="bg-black text-white px-4 py-2 rounded-full hover:bg-red-600">‹</button>
              <button onClick={nextSlide} className="bg-black text-white px-4 py-2 rounded-full hover:bg-red-600">›</button>
            </div>
          </div>
        </div>

        {activeWork && (
          <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50 p-4">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="bg-white text-black rounded-2xl max-w-lg w-full p-6 shadow-2xl relative"
            >
              <button onClick={() => setActiveWork(null)} className="absolute top-3 right-3 text-black text-xl">×</button>
              <img src={otherWorks.find((w) => w.id === activeWork)?.image} alt="Work" className="w-full h-64 object-cover rounded-lg mb-4" />
              <h3 className="text-2xl font-bold mb-3">{otherWorks.find((w) => w.id === activeWork)?.title}</h3>
              <p className="text-gray-700">{otherWorks.find((w) => w.id === activeWork)?.desc}</p>
            </motion.div>
          </div>
        )}
      </section>

      <section id="contact" className="py-24 px-6 bg-black text-center">
        <h2 className="text-4xl font-bold mb-6 text-red-500">Get In Touch</h2>
        <p className="text-gray-200 mb-10 max-w-xl mx-auto text-lg">
          Have a project idea? Let's create something stunning together.
        </p>
        <motion.button
          whileHover={{ scale: 1.1, backgroundColor: '#FF0000' }}
          className="bg-blue-900 px-8 py-4 rounded-full font-semibold text-white transition shadow-lg border border-red-500 mb-10"
        >
          Contact Me
        </motion.button>
        <div className="flex justify-center gap-8 text-3xl">
          <a href="https://github.com" className="hover:text-red-500"><FaGithub /></a>
          <a href="https://linkedin.com" className="hover:text-red-500"><FaLinkedin /></a>
          <a href="https://twitter.com" className="hover:text-red-500"><FaTwitter /></a>
          <a href="https://instagram.com" className="hover:text-red-500"><FaInstagram /></a>
        </div>
      </section>

      <footer className="py-6 text-center text-gray-400 border-t border-blue-900 bg-black text-sm md:text-base">
        <p>© {new Date().getFullYear()} David Chukwuemeka Udonsi. Crafted with passion and motion.</p>
      </footer>
    </div>
  );
}
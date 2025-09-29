import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';
import './App.css';

import friend1 from './assets/friend1.jpg';
import friend2 from './assets/friend2.jpg';
import friend3 from './assets/friend3.jpg';
import friend4 from './assets/friend4.jpg';
import friend5 from './assets/friend5.jpg';

function App() {
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
  }, []);

  const images = [friend1, friend2, friend3, friend4, friend5];

  return (
    <div className="App">
      {/* Syurpriz confetti */}
      <Confetti width={windowSize.width} height={windowSize.height} numberOfPieces={300} />

      <motion.h1
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1 }}
        className="title"
      >
        🎉 Happy Birthday SHAHNOZA! 🎉
      </motion.h1>

      <p className="message">Bu siz uchun kichik syurpriz 🎁</p>

      {/* Rasmlar galereyasi */}
      <div className="gallery">
        {images.map((img, idx) => (
          <motion.img
            key={idx}
            src={img}
            alt={`friend ${idx + 1}`}
            className="gallery-img"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + idx * 0.3 }}
          />
        ))}
      </div>

      <motion.button
        className="btn"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => alert("Hurmatli Shahnoza, tug'ilgan kuningiz bilan tabriklayman. Ota-onangiz va bizning baxtimizga sog'-salomat bo'ling. Barcha niyyatlarizga erishing. Sizga o'zizdaqa beg'ubor, samimiy va chiroyyyyli baxt tilayman. Allohdan ikki dunyo ofiyatini tilayman. Siz man qiyomatli do'stimsiz. 🎉")}
      >
        Menga bos! 🎁
      </motion.button>
    </div>
  );
}

export default App;

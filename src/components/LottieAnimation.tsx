// src/components/LottieAnimation.tsx
"use client";

import React from 'react';
import Lottie from 'lottie-react';
import programmingAnimation from '@/assets/Programming.json';

const LottieAnimation = () => {
  return (
    <Lottie animationData={programmingAnimation} loop={true} />
  );
};

export default LottieAnimation;
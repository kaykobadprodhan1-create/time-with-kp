/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { PlatformsSection } from './components/PlatformsSection';
import { VisionSection } from './components/VisionSection';
import { ConnectSection } from './components/ConnectSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080808] text-white flex flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <PlatformsSection />
          <VisionSection />
          <ConnectSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}

'use client';

import React from 'react';
import { FaGithub, FaLinkedinIn, FaEnvelope } from 'react-icons/fa';

const Footer = () => {


  return (
    <>
      <footer className="w-full py-12 backdrop-blur-sm border-t border-[#645AFF] z-50">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row justify-between items-center lg:items-center">
            <div className="text-white text-center lg:text-left mb-8 lg:mb-0">
              <h2 className="text-3xl font-semibold mb-2 Welcome-text">
                Tushar Patel
              </h2>
              <p className="text-gray-400 ">Full Stack Developer | AI Architect</p>
              <p className="text-gray-400 text-sm mt-4">
                © 2023 All rights reserved.
              </p>
            </div>
            <address className="flex justify-center space-x-8 pb-4">
              
              <a
                href="mailto:tusharpatel0596@gmail.com"
                className="text-white text-4xl hover:scale-110 transition-transform mirror"
                aria-label="Tushar Patel on Email"
              >
                <FaEnvelope />
              </a>
            </address>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;

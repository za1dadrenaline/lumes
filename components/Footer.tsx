"use client";

import Link from "next/link";
import { FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa";

export default function Footer(){
    return(

        <footer className="bg-[#F7F3EE] px-8 md:px-14 pt-10 pb-6">
      <div className="flex items-center justify-between">
        <div className="font-serif text-lg text-[#2F2A25] tracking-wide">
          LUMÉ
        </div>
 
        <div className="flex items-center gap-5">
          <Link
            href="https://instagram.com"
            target="_blank"
            aria-label="Instagram"
            className="text-[#8B8176] hover:text-[#2F2A25] transition-colors"
          >
            <FaInstagram size={20} />
          </Link>
 
          <Link
            href="https://facebook.com"
            target="_blank"
            aria-label="Facebook"
            className="text-[#8B8176] hover:text-[#2F2A25] transition-colors"
          >
            <FaFacebook size={20} />
          </Link>
 
          <Link
            href="https://linkedin.com"
            target="_blank"
            aria-label="LinkedIn"
            className="text-[#8B8176] hover:text-[#2F2A25] transition-colors"
          >
            <FaLinkedin size={20} />
          </Link>
        </div>
      </div>
 
      <div className="border-t border-[#D9D2C5] mt-6 pt-6">
        <p className="text-center text-xs text-[#8B8176] tracking-wide">
          © 2026 LUMÉ. All rights reserved.
        </p>
      </div>
    </footer>


)}
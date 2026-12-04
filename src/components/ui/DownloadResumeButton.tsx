import React from 'react';
import MagneticButton from './MagneticButton';

export default function DownloadResumeButton() {
  return (
    <MagneticButton
      href="/Vikas_Tiwari_Resume.pdf"
      download="Vikas_Tiwari_Resume.pdf"
      className="gap-2 px-4 py-2 text-sm font-semibold whitespace-nowrap text-white glass rounded-full hover:bg-brand-400/10 hover:border-brand-400/50 transition-all duration-200 pointer-events-auto magnetic"
      data-testid="download-resume-btn"
    >
      <i className="fa-solid fa-file-arrow-down text-sm text-brand-400 pointer-events-none"></i>
      <span className="pointer-events-none">Download PDF</span>
    </MagneticButton>
  );
}


import React from 'react';

const RotationOverlay: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-sky-900 z-[100] flex flex-col items-center justify-center text-white p-10 text-center">
      <div className="animate-bounce mb-8">
        <i className="fas fa-mobile-screen text-8xl rotate-90"></i>
      </div>
      <h2 className="text-4xl font-black mb-4 uppercase tracking-widest">Rotate Device</h2>
      <p className="text-xl opacity-80 max-w-xs leading-relaxed">
        Please turn your phone to <b>Landscape Mode</b> to start Dorji's Safety Adventure!
      </p>
    </div>
  );
};

export default RotationOverlay;

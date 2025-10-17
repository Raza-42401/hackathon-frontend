'use client';

import { useEffect } from 'react';

export default function InstallButton() {
  const handleInstallClick = () => {
    if (window.deferredPrompt) {
      window.deferredPrompt.prompt();
      window.deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === 'accepted') {
          console.log('User accepted the install prompt');
        }
        window.deferredPrompt = null; // Reset prompt
      });
    } else {
      alert('Please use a supported browser to install the app.');
    }
  };

  useEffect(() => {
    const beforeInstallHandler = (e) => {
      e.preventDefault();
      window.deferredPrompt = e; // Save the event
    };

    window.addEventListener('beforeinstallprompt', beforeInstallHandler);

    return () => {
      window.removeEventListener('beforeinstallprompt', beforeInstallHandler);
    };
  }, []);

  return (
    <button
      onClick={handleInstallClick}
      className="bg-black hover:bg-gray-200 text-white hover:text-black font-bold p-2 px-2 rounded"
    >
      Install App
    </button>
  );
}

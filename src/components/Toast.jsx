import { useEffect, useState } from 'react';

const Toast = () => {
  const [message, setMessage] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleToast = (event) => {
      setMessage(event.detail?.message || 'Готово');
      setVisible(true);
      setTimeout(() => setVisible(false), 2800);
    };

    window.addEventListener('ol-toast', handleToast);
    return () => window.removeEventListener('ol-toast', handleToast);
  }, []);

  return (
    <div
      className={`fixed bottom-6 right-6 z-50 rounded-2xl border border-slate-700 bg-slate-900/90 px-4 py-3 text-sm text-slate-100 shadow-lg transition ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      {message}
    </div>
  );
};

export default Toast;

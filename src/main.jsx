import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

function App() {
  return (
    <div className="app" dir="rtl">
      <header className="header">
        <h1>سوق البرمجة</h1>
        <p>منصتك لبيع وشراء الخدمات البرمجية</p>
      </header>

      <main className="container">
        <h2>مرحباً بك في سوق البرمجة</h2>
        <p>اختر نوع حسابك للبدء</p>

        <div className="choices">
          <button onClick={() => alert('اخترت حساب عميل')}>
            🛒 التسجيل كعميل
          </button>

          <button onClick={() => alert('اخترت حساب صاحب برمجة')}>
            💻 التسجيل كصاحب برمجة
          </button>

          <button onClick={() => alert('اخترت الحسابين')}>
            👥 التسجيل كليهما
          </button>
        </div>
      </main>

      <footer>
        جميع الحقوق محفوظة © سوق البرمجة
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);

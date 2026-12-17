import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { supabase } from './supabase';
import './style.css';

function App() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('buyer');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  async function register(e) {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name,
            phone,
            role
          }
        }
      });

      if (error) throw error;

      if (data.session && data.user) {
        const { error: profileError } = await supabase
          .from('profiles')
          .upsert({
            id: data.user.id,
            name,
            phone,
            role
          });

        if (profileError) throw profileError;

        setMessage('تم إنشاء حسابك بنجاح!');
      } else {
        setMessage(
          'تم إرسال طلب التسجيل. تحقق من بريدك الإلكتروني لتأكيد الحساب.'
        );
      }
    } catch (error) {
      setMessage('حدث خطأ: ' + error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app" dir="rtl">
      <header className="header">
        <h1>سوق البرمجة</h1>
        <p>منصتك لبيع وشراء الخدمات البرمجية</p>
      </header>

      <main className="container">
        <h2>مرحباً بك في سوق البرمجة</h2>
        <p>أنشئ حسابك وابدأ الآن</p>

        <form onSubmit={register}>
          <input
            placeholder="الاسم الكامل"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />

          <input
            placeholder="رقم الهاتف"
            value={phone}
            onChange={e => setPhone(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="البريد الإلكتروني"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="كلمة المرور (6 أحرف على الأقل)"
            value={password}
            onChange={e => setPassword(e.target.value)}
            minLength={6}
            required
          />

          <h3>اختر نوع حسابك</h3>

          <div className="choices">
            <button
              type="button"
              className={role === 'buyer' ? 'selected' : ''}
              onClick={() => setRole('buyer')}
            >
              🛒 عميل
            </button>

            <button
              type="button"
              className={role === 'seller' ? 'selected' : ''}
              onClick={() => setRole('seller')}
            >
              💻 صاحب برمجة
            </button>

            <button
              type="button"
              className={role === 'both' ? 'selected' : ''}
              onClick={() => setRole('both')}
            >
              👥 كليهما
            </button>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? 'جارٍ التسجيل...' : 'إنشاء حساب'}
          </button>
        </form>

        {message && <p>{message}</p>}
      </main>

      <footer>
        جميع الحقوق محفوظة © سوق البرمجة
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);


import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { supabase } from './supabase';
import './style.css';

function App() {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('buyer');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [user, setUser] = useState(null);

  async function login(e) {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const { data, error } =
      await supabase.auth.signInWithPassword({
        email,
        password
      });

    if (error) {
      setMessage('خطأ في تسجيل الدخول: ' + error.message);
    } else {
      setUser(data.user);
      setMessage('تم تسجيل الدخول بنجاح ❤️');
    }

    setLoading(false);
  }

  async function register(e) {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name, phone, role }
      }
    });

    if (error) {
      setMessage('خطأ في التسجيل: ' + error.message);
    } else if (data.session && data.user) {
      const { error: profileError } = await supabase
        .from('profiles')
        .upsert({
          id: data.user.id,
          name,
          phone,
          role
        });

      if (profileError) {
        setMessage('تم إنشاء الحساب، لكن تعذر حفظ الملف الشخصي: ' + profileError.message);
      } else {
        setUser(data.user);
        setMessage('تم إنشاء حسابك بنجاح ❤️');
      }
    } else {
      setMessage('تم التسجيل. تحقق من بريدك الإلكتروني لتأكيد الحساب.');
    }

    setLoading(false);
  }

  async function logout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setMessage(error.message);
      return;
    }

    setUser(null);
    setMessage('تم تسجيل الخروج');
  }

  return (
    <div className="app" dir="rtl">
      <header className="header">
        <h1>سوق البرمجة</h1>
        <p>منصتك لبيع وشراء الخدمات البرمجية</p>
      </header>

      <main className="container">
        {user ? (
          <>
            <h2>مرحباً بك في سوق البرمجة</h2>
            <p>تم الدخول إلى حسابك بنجاح.</p>
            <p>{user.email}</p>
            <button onClick={logout}>تسجيل الخروج</button>
          </>
        ) : (
          <>
            <h2>
              {mode === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}
            </h2>

            <div className="choices">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setMessage('');
                }}
              >
                تسجيل الدخول
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setMessage('');
                }}
              >
                حساب جديد
              </button>
            </div>

            <form onSubmit={mode === 'login' ? login : register}>
              {mode === 'register' && (
                <>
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

                  <h3>اختر نوع الحساب</h3>

                  <div className="choices">
                    <button type="button" onClick={() => setRole('buyer')}>
                      🛒 عميل
                    </button>

                    <button type="button" onClick={() => setRole('seller')}>
                      💻 صاحب برمجة
                    </button>

                    <button type="button" onClick={() => setRole('both')}>
                      👥 كليهما
                    </button>
                  </div>
                </>
              )}

              <input
                type="email"
                placeholder="البريد الإلكتروني"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />

              <input
                type="password"
                placeholder="كلمة المرور"
                value={password}
                onChange={e => setPassword(e.target.value)}
                minLength={6}
                required
              />

              <button type="submit" disabled={loading}>
                {loading
                  ? 'يرجى الانتظار...'
                  : mode === 'login'
                    ? 'دخول'
                    : 'إنشاء حساب'}
              </button>
            </form>
          </>
        )}

        {message && <p>{message}</p>}
      </main>

      <footer>
        جميع الحقوق محفوظة © سوق البرمجة
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);

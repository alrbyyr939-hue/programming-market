
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { supabase } from './supabase';
import './style.css';

const translations = {
  ar: {
    site: 'سوق البرمجة',
    tagline: 'منصتك لبيع وشراء الخدمات البرمجية',
    welcome: 'مرحباً بك في سوق البرمجة',
    login: 'تسجيل الدخول',
    register: 'إنشاء حساب جديد',
    newAccount: 'حساب جديد',
    fullName: 'الاسم الكامل',
    phone: 'رقم الهاتف',
    chooseRole: 'اختر نوع الحساب',
    buyer: 'عميل',
    seller: 'صاحب برمجة',
    both: 'كليهما',
    email: 'البريد الإلكتروني',
    password: 'كلمة المرور',
    wait: 'يرجى الانتظار...',
    enter: 'دخول',
    create: 'إنشاء حساب',
    logout: 'تسجيل الخروج',
    loggedIn: 'تم الدخول إلى حسابك بنجاح.',
    loginSuccess: 'تم تسجيل الدخول بنجاح ❤️',
    registerSuccess: 'تم إنشاء حسابك بنجاح ❤️',
    confirm: 'تم التسجيل. تحقق من بريدك الإلكتروني لتأكيد الحساب.',
    loginError: 'خطأ في تسجيل الدخول: ',
    registerError: 'خطأ في التسجيل: ',
    profileError: 'تم إنشاء الحساب، لكن تعذر حفظ الملف الشخصي: ',
    loggedOut: 'تم تسجيل الخروج',
    footer: 'جميع الحقوق محفوظة © سوق البرمجة',
    language: 'اللغة'
  },
  en: {
    site: 'Programming Market',
    tagline: 'Your platform to buy and sell programming services',
    welcome: 'Welcome to Programming Market',
    login: 'Log in',
    register: 'Create a new account',
    newAccount: 'New account',
    fullName: 'Full name',
    phone: 'Phone number',
    chooseRole: 'Choose account type',
    buyer: 'Client',
    seller: 'Programmer',
    both: 'Both',
    email: 'Email address',
    password: 'Password',
    wait: 'Please wait...',
    enter: 'Log in',
    create: 'Create account',
    logout: 'Log out',
    loggedIn: 'You are logged in successfully.',
    loginSuccess: 'Login successful ❤️',
    registerSuccess: 'Your account was created successfully ❤️',
    confirm: 'Registered. Check your email to confirm your account.',
    loginError: 'Login error: ',
    registerError: 'Registration error: ',
    profileError: 'Account created, but profile could not be saved: ',
    loggedOut: 'You have logged out',
    footer: 'All rights reserved © Programming Market',
    language: 'Language'
  },
  fr: {
    site: 'Marché de la programmation',
    tagline: 'Votre plateforme de services de programmation',
    welcome: 'Bienvenue',
    login: 'Connexion',
    register: 'Créer un compte',
    newAccount: 'Nouveau compte',
    fullName: 'Nom complet',
    phone: 'Numéro de téléphone',
    chooseRole: 'Choisissez le type de compte',
    buyer: 'Client',
    seller: 'Programmeur',
    both: 'Les deux',
    email: 'Adresse e-mail',
    password: 'Mot de passe',
    wait: 'Veuillez patienter...',
    enter: 'Connexion',
    create: 'Créer un compte',
    logout: 'Déconnexion',
    loggedIn: 'Vous êtes connecté.',
    loginSuccess: 'Connexion réussie ❤️',
    registerSuccess: 'Compte créé avec succès ❤️',
    confirm: 'Inscription réussie. Vérifiez votre e-mail.',
    loginError: 'Erreur de connexion : ',
    registerError: 'Erreur d’inscription : ',
    profileError: 'Compte créé, mais profil non enregistré : ',
    loggedOut: 'Déconnexion effectuée',
    footer: 'Tous droits réservés © Marché de la programmation',
    language: 'Langue'
  },
  es: {
    site: 'Mercado de Programación',
    tagline: 'Tu plataforma de servicios de programación',
    welcome: 'Bienvenido',
    login: 'Iniciar sesión',
    register: 'Crear una cuenta',
    newAccount: 'Nueva cuenta',
    fullName: 'Nombre completo',
    phone: 'Número de teléfono',
    chooseRole: 'Elige el tipo de cuenta',
    buyer: 'Cliente',
    seller: 'Programador',
    both: 'Ambos',
    email: 'Correo electrónico',
    password: 'Contraseña',
    wait: 'Espera...',
    enter: 'Entrar',
    create: 'Crear cuenta',
    logout: 'Cerrar sesión',
    loggedIn: 'Has iniciado sesión correctamente.',
    loginSuccess: 'Inicio de sesión exitoso ❤️',
    registerSuccess: 'Cuenta creada correctamente ❤️',
    confirm: 'Registro completado. Confirma tu correo.',
    loginError: 'Error de inicio de sesión: ',
    registerError: 'Error de registro: ',
    profileError: 'Cuenta creada, pero no se guardó el perfil: ',
    loggedOut: 'Sesión cerrada',
    footer: 'Todos los derechos reservados © Mercado de Programación',
    language: 'Idioma'
  },
  tr: {
    site: 'Programlama Pazarı',
    tagline: 'Programlama hizmetleri alım satım platformunuz',
    welcome: 'Hoş geldiniz',
    login: 'Giriş yap',
    register: 'Yeni hesap oluştur',
    newAccount: 'Yeni hesap',
    fullName: 'Ad soyad',
    phone: 'Telefon numarası',
    chooseRole: 'Hesap türünü seçin',
    buyer: 'Müşteri',
    seller: 'Programcı',
    both: 'Her ikisi',
    email: 'E-posta',
    password: 'Şifre',
    wait: 'Lütfen bekleyin...',
    enter: 'Giriş',
    create: 'Hesap oluştur',
    logout: 'Çıkış yap',
    loggedIn: 'Başarıyla giriş yaptınız.',
    loginSuccess: 'Giriş başarılı ❤️',
    registerSuccess: 'Hesabınız oluşturuldu ❤️',
    confirm: 'Kayıt tamamlandı. E-postanızı doğrulayın.',
    loginError: 'Giriş hatası: ',
    registerError: 'Kayıt hatası: ',
    profileError: 'Hesap oluşturuldu ancak profil kaydedilemedi: ',
    loggedOut: 'Çıkış yapıldı',
    footer: 'Tüm hakları saklıdır © Programlama Pazarı',
    language: 'Dil'
  },
  de: {
    site: 'Programmiermarkt',
    tagline: 'Ihre Plattform für Programmierdienstleistungen',
    welcome: 'Willkommen',
    login: 'Anmelden',
    register: 'Neues Konto erstellen',
    newAccount: 'Neues Konto',
    fullName: 'Vollständiger Name',
    phone: 'Telefonnummer',
    chooseRole: 'Kontotyp auswählen',
    buyer: 'Kunde',
    seller: 'Programmierer',
    both: 'Beides',
    email: 'E-Mail-Adresse',
    password: 'Passwort',
    wait: 'Bitte warten...',
    enter: 'Anmelden',
    create: 'Konto erstellen',
    logout: 'Abmelden',
    loggedIn: 'Sie sind erfolgreich angemeldet.',
    loginSuccess: 'Anmeldung erfolgreich ❤️',
    registerSuccess: 'Konto erfolgreich erstellt ❤️',
    confirm: 'Registriert. Bitte bestätigen Sie Ihre E-Mail.',
    loginError: 'Anmeldefehler: ',
    registerError: 'Registrierungsfehler: ',
    profileError: 'Konto erstellt, Profil konnte aber nicht gespeichert werden: ',
    loggedOut: 'Sie wurden abgemeldet',
    footer: 'Alle Rechte vorbehalten © Programmiermarkt',
    language: 'Sprache'
  }
};

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem('souq-language');
    if (saved && translations[saved]) return saved;
  } catch (error) {}

  const deviceLanguage = navigator.language?.slice(0, 2).toLowerCase();
  return translations[deviceLanguage] ? deviceLanguage : 'en';
}

function App() {
  const [language, setLanguage] = useState(getInitialLanguage);
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('buyer');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [user, setUser] = useState(null);

  const t = translations[language];
  const direction = language === 'ar' ? 'rtl' : 'ltr';

  function changeLanguage(value) {
    setLanguage(value);
    setMessage('');
    try {
      localStorage.setItem('souq-language', value);
    } catch (error) {}
  }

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
      setMessage(t.loginError + error.message);
    } else {
      setUser(data.user);
      setMessage(t.loginSuccess);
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
      setMessage(t.registerError + error.message);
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
        setMessage(t.profileError + profileError.message);
      } else {
        setUser(data.user);
        setMessage(t.registerSuccess);
      }
    } else {
      setMessage(t.confirm);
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
    setMessage(t.loggedOut);
  }

  return (
    <div className="app" dir={direction}>
      <header className="header">
        <h1>{t.site}</h1>
        <p>{t.tagline}</p>

        <label>
          {t.language}:
          <select
            value={language}
            onChange={e => changeLanguage(e.target.value)}
          >
            <option value="ar">العربية</option>
            <option value="en">English</option>
            <option value="fr">Français</option>
            <option value="es">Español</option>
            <option value="tr">Türkçe</option>
            <option value="de">Deutsch</option>
          </select>
        </label>
      </header>

      <main className="container">
        {user ? (
          <>
            <h2>{t.welcome}</h2>
            <p>{t.loggedIn}</p>
            <p>{user.email}</p>
            <button onClick={logout}>{t.logout}</button>
          </>
        ) : (
          <>
            <h2>
              {mode === 'login' ? t.login : t.register}
            </h2>

            <div className="choices">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setMessage('');
                }}
              >
                {t.login}
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setMessage('');
                }}
              >
                {t.newAccount}
              </button>
            </div>

            <form onSubmit={mode === 'login' ? login : register}>
              {mode === 'register' && (
                <>
                  <input
                    placeholder={t.fullName}
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                  />

                  <input
                    placeholder={t.phone}
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    required
                  />

                  <h3>{t.chooseRole}</h3>

                  <div className="choices">
                    <button
                      type="button"
                      onClick={() => setRole('buyer')}
                    >
                      🛒 {t.buyer}
                    </button>

                    <button
                      type="button"
                      onClick={() => setRole('seller')}
                    >
                      💻 {t.seller}
                    </button>

                    <button
                      type="button"
                      onClick={() => setRole('both')}
                    >
                      👥 {t.both}
                    </button>
                  </div>
                </>
              )}

              <input
                type="email"
                placeholder={t.email}
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
              />

              <input
                type="password"
                placeholder={t.password}
                value={password}
                onChange={e => setPassword(e.target.value)}
                minLength={6}
                required
              />

              <button type="submit" disabled={loading}>
                {loading
                  ? t.wait
                  : mode === 'login'
                    ? t.enter
                    : t.create}
              </button>
            </form>
          </>
        )}

        {message && <p>{message}</p>}
      </main>

      <footer>
        {t.footer}
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);

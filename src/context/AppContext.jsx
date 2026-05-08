import React, { createContext, useState, useEffect, useContext } from 'react';

export const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [currentView, setCurrentView] = useState('home');
  const [activeCourseId, setActiveCourseId] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showSubscribeModal, setShowSubscribeModal] = useState(false);
  const [userProgress, setUserProgress] = useState({});
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('cuan_user');
    const storedSub = localStorage.getItem('cuan_subscribed');
    const storedProgress = localStorage.getItem('cuan_progress');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      if (storedSub === 'true') setIsSubscribed(true);
      if (storedProgress) setUserProgress(JSON.parse(storedProgress));
    }
    setLoading(false);
  }, []);

  const showNotif = (msg, type = 'success') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3500);
  };

  const handleLogin = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 800));
    const mockUser = {
      uid: 'user_' + Math.random().toString(36).substr(2, 9),
      name: 'Investor Cerdas',
      email: 'investor@cuanacademy.id',
      avatar: null,
    };
    setUser(mockUser);
    localStorage.setItem('cuan_user', JSON.stringify(mockUser));
    setShowLoginModal(false);
    setLoading(false);
    showNotif('Selamat datang kembali! 🎉');
  };

  const handleLogout = () => {
    setUser(null);
    setIsSubscribed(false);
    setUserProgress({});
    localStorage.removeItem('cuan_user');
    localStorage.removeItem('cuan_subscribed');
    localStorage.removeItem('cuan_progress');
    setCurrentView('home');
    showNotif('Berhasil keluar dari akun.', 'info');
  };

  const handleSubscribe = async () => {
    if (!user) {
      setShowSubscribeModal(false);
      setShowLoginModal(true);
      return;
    }
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    setIsSubscribed(true);
    localStorage.setItem('cuan_subscribed', 'true');
    setShowSubscribeModal(false);
    setLoading(false);
    showNotif('Selamat! Akses premium aktif. Mulai belajar sekarang! 🚀');
  };

  const markChapterCompleted = (courseId, chapterId) => {
    if (!user) return;
    setUserProgress(prev => {
      const courseProgress = prev[courseId] || [];
      if (!courseProgress.includes(chapterId)) {
        const newProgress = { ...prev, [courseId]: [...courseProgress, chapterId] };
        localStorage.setItem('cuan_progress', JSON.stringify(newProgress));
        return newProgress;
      }
      return prev;
    });
  };

  const navigateTo = (view, courseId = null) => {
    setCurrentView(view);
    if (courseId) setActiveCourseId(courseId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AppContext.Provider value={{
      user, isSubscribed, loading,
      currentView, activeCourseId, navigateTo,
      showLoginModal, setShowLoginModal, handleLogin, handleLogout,
      showSubscribeModal, setShowSubscribeModal, handleSubscribe,
      userProgress, markChapterCompleted,
      notification,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);

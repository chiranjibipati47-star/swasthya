import { Beauty, BeautyPage } from './pages/Beauty';
import { RoutinePage } from './pages/Routine';
import { useEffect, useState } from 'react';
import { HashRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Header } from './components/Header';
import { LockScreen } from './components/LockScreen';
import { DisclaimerBar } from './components/Safety';
import { TabBar } from './components/TabBar';
import { isUnlocked } from './lib/lock';
import { About } from './pages/About';
import { BodyMap } from './pages/BodyMap';
import { DiseasePage } from './pages/DiseasePage';
import { Diseases } from './pages/Diseases';
import { Home } from './pages/Home';
import { OrganPage, Organs } from './pages/Organs';
import { Search } from './pages/Search';

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  const [unlocked, setUnlocked] = useState(isUnlocked());
  if (!unlocked) return <LockScreen onUnlock={() => setUnlocked(true)} />;
  return (
    <HashRouter>
      <ScrollTop />
      <Header />
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/body" element={<BodyMap />} />
          <Route path="/diseases" element={<Diseases />} />
          <Route path="/diseases/:id" element={<DiseasePage />} />
          <Route path="/organs" element={<Organs />} />
          <Route path="/organs/:id" element={<OrganPage />} />
          <Route path="/beauty" element={<Beauty />} />
          <Route path="/beauty/:id" element={<BeautyPage />} />
          <Route path="/routine" element={<RoutinePage />} />
          <Route path="/search" element={<Search />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<main className="page"><p>Page not found. <Link to="/">Go home</Link></p></main>} />
        </Routes>
        <DisclaimerBar />
      </div>
      <TabBar />
    </HashRouter>
  );
}

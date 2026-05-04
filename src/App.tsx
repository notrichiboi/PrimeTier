/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Layout from './components/Layout';
import { usePlayers } from './hooks/usePlayers';
import Home from './pages/Home';
import Leaderboard from './pages/Leaderboard';
import PlayerProfile from './pages/PlayerProfile';
import Admin from './pages/Admin';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function FaviconManager() {
  const { settings } = usePlayers();

  useEffect(() => {
    if (settings.websiteFavicon) {
      let link: HTMLLinkElement | null = document.querySelector("link[rel~='icon']");
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.getElementsByTagName('head')[0].appendChild(link);
      }
      link.href = settings.websiteFavicon;
    }
    
    if (settings.websiteName) {
      document.title = `${settings.websiteName} | The Ultimate Minecraft Hierarchy`;
    }
  }, [settings.websiteFavicon, settings.websiteName]);

  return null;
}

export default function App() {
  return (
    <Router>
      <FaviconManager />
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/player/:name" element={<PlayerProfile />} />
          <Route path="/primeadmin" element={<Admin />} />
        </Routes>
      </Layout>
    </Router>
  );
}

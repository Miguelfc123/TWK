import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import PaginaInicial from './pages/PaginaInicial';
import PaginaProduto from './pages/PaginaProduto';
import Header from './components/Header';
import TopBanner from './components/TopBanner';
import Footer from './components/Footer';
import './assets/css/styles.css';
import './assets/css/access-gate.css';

const ACCESS_SESSION_KEY = 'twkSiteAccessGrantedV2';

function App() {
  const [accessGranted, setAccessGranted] = useState(() => {
    try {
      return window.sessionStorage.getItem(ACCESS_SESSION_KEY) === 'true';
    } catch (error) {
      return false;
    }
  });

  const handleAccessGranted = () => {
    try {
      window.sessionStorage.setItem(ACCESS_SESSION_KEY, 'true');
    } catch (error) {
      // The current page remains unlocked even if session storage is unavailable.
    }
    setAccessGranted(true);
  };

  if (!accessGranted) {
    return <AccessGate onUnlock={handleAccessGranted} />;
  }

  return (
    <Router>
      <AppContent />
    </Router>
  );
}

function AccessGate({ onUnlock }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/verify-access', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code })
      });

      if (response.status === 401) {
        setCode('');
        setError('Não bateu. Confere e tenta de novo.');
        return;
      }

      if (!response.ok) {
        throw new Error(`Access verification failed with status ${response.status}`);
      }

      const result = await response.json();
      if (result.valid !== true) {
        throw new Error('Access verification returned an invalid response.');
      }

      onUnlock();
    } catch (requestError) {
      console.error('Unable to verify TWK access code:', requestError);
      setError('Não foi possível conferir agora. Tenta de novo.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="twk-access">
      <section className="twk-access__panel" aria-labelledby="twk-access-title">
        <div className="twk-access__brand">
          <img src="/logo.transp.png" alt="TWK" />
        </div>
        <p className="twk-access__eyebrow">CÓDIGO NA MÃO?</p>
        <h1 id="twk-access-title">A rua chama.</h1>
        <p className="twk-access__description">
          O drop tá lá dentro. Joga o código e cola.
        </p>
        <form className="twk-access__form" onSubmit={handleSubmit}>
          <label htmlFor="twk-access-code">Tem o código?</label>
          <input
            id="twk-access-code"
            type="password"
            value={code}
            onChange={(event) => {
              setCode(event.target.value);
              setError('');
            }}
            autoComplete="off"
            autoCapitalize="none"
            spellCheck="false"
            disabled={isSubmitting}
            required
          />
          {error && <p className="twk-access__error" role="alert">{error}</p>}
          <button type="submit" disabled={isSubmitting}>ENTRAR NO DROP</button>
        </form>
        <p className="twk-access__footer">SEM HYPE FORÇADO. SÓ PRESENÇA.</p>
      </section>
    </main>
  );
}

function AppContent() {
  const location = useLocation();
  const isSearching = new URLSearchParams(location.search).has('search');

  return (
    <div className="App">
      <Header />
      {!isSearching && <TopBanner />}
      <Routes>
        <Route path="/" element={<PaginaInicial />} />
        <Route path="/produto/:id" element={<PaginaProduto />} />
        <Route path="/:slug" element={<PaginaProduto />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
import { useState } from 'react';
import './App.css';

import Home from './pages/Home';
import RegisterRoom from './pages/RegisterRoom';
import TenantSurvey from './pages/TenantSurvey';
import MatchResult from './pages/MatchResult';
import Login from './pages/Login';

function App() {
  const [page, setPage] = useState('home');

  return (
    <div className="app">
      <header className="header">
        <button className="logo" onClick={() => setPage('home')}>
          빈방잇다 AI
        </button>

        <nav>
          <button onClick={() => setPage('register')}>방 등록</button>
          <button onClick={() => setPage('survey')}>입주자 설문</button>
          <button onClick={() => setPage('result')}>매칭 결과</button>
          <button onClick={() => setPage('login')}>로그인</button>
        </nav>
      </header>

      {page === 'home' && <Home setPage={setPage} />}
      {page === 'register' && <RegisterRoom />}
      {page === 'survey' && <TenantSurvey setPage={setPage} />}
      {page === 'result' && <MatchResult />}
      {page === 'login' && <Login />}
    </div>
  );
}

export default App;
function Home({ setPage }) {
  return (
    <main className="hero">
      <div className="badge">AI 주거 매칭 플랫폼</div>

      <h1>
        빈방과 청년을 잇다,
        <br />
        <span>빈방잇다 AI</span>
      </h1>

      <p className="description">
        노년층의 비어 있는 방과 안전한 주거공간을 찾는 청년을
        AI 생활 궁합 분석과 계약 위험도 체크로 연결합니다.
      </p>

      <div className="buttons">
        <button onClick={() => setPage('register')}>방 등록하기</button>
        <button className="secondary" onClick={() => setPage('survey')}>
          입주자 설문하기
        </button>
      </div>

      <section className="features">
        <article>
          <h2>AI 생활 궁합 분석</h2>
          <p>
            귀가 시간, 소음 민감도, 생활 규칙 선호도를 분석해
            집주인과 입주자의 궁합 점수를 제공합니다.
          </p>
        </article>

        <article>
          <h2>계약 위험도 체크</h2>
          <p>
            보증금, 공과금, 퇴거 조건 등 계약 전 확인해야 할 위험 요소를
            AI가 알려줍니다.
          </p>
        </article>

        <article>
          <h2>고령층 친화 등록</h2>
          <p>
            어려운 부동산 양식 대신 질문형 입력으로 방 정보를 등록하고,
            AI가 소개글과 생활 규칙을 정리합니다.
          </p>
        </article>
      </section>
    </main>
  );
}

export default Home;
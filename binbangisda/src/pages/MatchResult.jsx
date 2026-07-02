function MatchResult() {
  return (
    <main className="page">
      <h1>AI 매칭 결과</h1>
      <p className="page-description">
        입력된 생활 성향을 바탕으로 가장 적합한 빈방을 추천합니다.
      </p>

      <section className="result-card">
        <div className="score">92점</div>
        <h2>관악구 조용한 개인방</h2>
        <p>
          귀가 시간, 소음 민감도, 생활 규칙 선호도가 집주인의 조건과 잘 맞습니다.
        </p>

        <ul>
          <li>추천 이유: 조용한 생활 선호 일치</li>
          <li>주의 사항: 공용 주방 사용 시간 조율 필요</li>
          <li>계약 체크: 공과금 부담 기준 확인 필요</li>
        </ul>
      </section>
    </main>
  );
}

export default MatchResult;
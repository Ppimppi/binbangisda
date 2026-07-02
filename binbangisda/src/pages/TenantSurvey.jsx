function TenantSurvey({ setPage }) {
  return (
    <main className="page">
      <h1>입주자 성향 설문</h1>
      <p className="page-description">
        생활 습관을 바탕으로 집주인과의 궁합 점수와 충돌 가능성을 분석합니다.
      </p>

      <form className="form">
        <label>
          주로 귀가하는 시간
          <select>
            <option>오후 6시 이전</option>
            <option>오후 6시 ~ 10시</option>
            <option>오후 10시 이후</option>
          </select>
        </label>

        <label>
          소음에 민감한 편인가요?
          <select>
            <option>매우 민감함</option>
            <option>보통</option>
            <option>크게 신경 쓰지 않음</option>
          </select>
        </label>

        <label>
          선호하는 생활 방식
          <select>
            <option>조용히 독립적으로 지내기</option>
            <option>가끔 대화하며 지내기</option>
            <option>가족처럼 자주 교류하기</option>
          </select>
        </label>

        <label>
          기타 요청사항
          <textarea placeholder="예: 시험 기간에는 조용한 환경이 필요해요." />
        </label>

        <button type="button" onClick={() => setPage('result')}>
          AI 매칭 결과 보기
        </button>
      </form>
    </main>
  );
}

export default TenantSurvey;
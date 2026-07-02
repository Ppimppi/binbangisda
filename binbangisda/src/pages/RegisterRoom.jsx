function RegisterRoom() {
  return (
    <main className="page">
      <h1>방 등록하기</h1>
      <p className="page-description">
        집주인이 빈방 정보를 입력하면 AI가 방 소개글과 추천 입주자 유형을 정리합니다.
      </p>

      <form className="form">
        <label>
          방 위치
          <input placeholder="예: 서울시 관악구" />
        </label>

        <label>
          월세
          <input placeholder="예: 30만원" />
        </label>

        <label>
          사용 가능한 공간
          <input placeholder="예: 개인방, 공용 화장실, 공용 주방" />
        </label>

        <label>
          지켜줬으면 하는 생활 규칙
          <textarea placeholder="예: 밤 11시 이후 조용히 하기, 흡연 금지" />
        </label>

        <button type="button">AI 방 소개글 생성하기</button>
      </form>
    </main>
  );
}

export default RegisterRoom;
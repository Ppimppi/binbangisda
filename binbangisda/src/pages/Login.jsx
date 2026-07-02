function Login() {
  return (
    <main className="page">
      <h1>로그인</h1>
      <p className="page-description">
        추후 Supabase를 연결해 실제 회원가입과 로그인을 구현할 예정입니다.
      </p>

      <form className="form">
        <label>
          이메일
          <input type="email" placeholder="example@email.com" />
        </label>

        <label>
          비밀번호
          <input type="password" placeholder="비밀번호 입력" />
        </label>

        <button type="button">로그인하기</button>
      </form>
    </main>
  );
}

export default Login;
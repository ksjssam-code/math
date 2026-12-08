/* ===== 엄마 설정 =====
   sheetUrl : 구글 시트 Apps Script '웹 앱' 주소. 기록·비밀번호 확인·답장이 모두 여기로 가요.
   readAloud: 1학년 화면의 🔊 읽어 주기. false 면 꺼져요 (읽기 연습). 다시 켜려면 true
   challengeHints: 수학 '심화 유형'의 유사 문제 힌트. false 면 힌트 없이 스스로 생각해요 (대표 문제는 그대로). 다시 켜려면 true
   kids, mom: 이름과 아이콘만 적어요. 비밀번호는 구글 시트의 '비밀번호' 탭에서 정하고 바꿔요.
              (이름을 바꾸면 시트 '비밀번호' 탭의 이름도 똑같이 바꿔 주세요.) */
window.MATHLAB_CONFIG = {
  readAloud: false,
  challengeHints: false,
  sheetUrl: "https://script.google.com/macros/s/AKfycbzuoDw8OPFAeVagmgRuw2Dz6y4r_6BnWXg-IBAhJTjJbgKQaux1E_Rer36K7uADRT8LRQ/exec",
  kids: [
    {name: "서윤", emoji: "🐰", color: "var(--coral)"},
    {name: "서현", emoji: "🐻", color: "var(--sky)"}
  ],
  mom: {name: "엄마", emoji: "👩"}
};

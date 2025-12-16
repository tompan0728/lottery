document.addEventListener('DOMContentLoaded', function () {
  const startBtn = document.getElementById('startBtn');

  startBtn.addEventListener('click', function () {
    // 導向玩家設定頁
    window.location.href = '/players';
  });

  // 之後要實作的地方：可加入歡迎動畫、檢查現存資料等
});
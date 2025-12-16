document.addEventListener('DOMContentLoaded', function () {
  const spinBtn = document.getElementById('spinBtn');
  const wheelCanvas = document.getElementById('wheelCanvas');
  const wheelResult = document.getElementById('wheelResult');
  const resultAmountEl = document.getElementById('resultAmount');
  const confirmAmountBtn = document.getElementById('confirmAmountBtn');
  const cancelAmountBtn = document.getElementById('cancelAmountBtn');

  const LS_CURRENT_AMOUNT = 'currentAmount';

  // 之後要實作的地方：繪製轉盤圖形與動畫
  const ctx = wheelCanvas.getContext('2d');
  // ...existing code... (繪製轉盤)

  spinBtn.addEventListener('click', function () {
  // 固定金額 + 權重設定（之後你只要改 weight）
  const prizeConfig = [
    { amount: 100, weight: 20 },   // TODO: 填權重
    { amount: 200, weight: 20 },
    { amount: 500, weight: 20 },
    { amount: 1000, weight: 20 },
    { amount: 2000, weight: 20 }
  ];

  // 計算權重總和
  const totalWeight = prizeConfig.reduce((sum, item) => {
    return sum + item.weight;
  }, 0);

  // 防呆：權重全是 0
  if (totalWeight === 0) {
    alert('請先設定金額權重');
    return;
  }

  // 產生 0 ~ totalWeight 的隨機數
  const random = Math.random() * totalWeight;

  // 根據權重區間找出中獎金額
  let accumulatedWeight = 0;
  let selectedAmount = null;

  for (const item of prizeConfig) {
    accumulatedWeight += item.weight;
    if (random <= accumulatedWeight) {
      selectedAmount = item.amount;
      break;
    }
  }

  // 顯示結果
  resultAmountEl.textContent = selectedAmount;
  wheelResult.style.display = 'block';

  // 暫存抽中的金額
  localStorage.setItem(LS_CURRENT_AMOUNT, selectedAmount);
});

  confirmAmountBtn.addEventListener('click', function () {
    // 使用者確認後，導回 /game 去分配給玩家
    window.location.href = '/game';
  });

  cancelAmountBtn.addEventListener('click', function () {
    // 取消抽獎結果
    localStorage.removeItem(LS_CURRENT_AMOUNT);
    wheelResult.style.display = 'none';
  });

  // 之後要實作的地方：動畫完成後顯示結果、優化 UX
});


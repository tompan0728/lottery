document.addEventListener('DOMContentLoaded', function () {
  const LS_STATIONS = 'stations';
  const stationsList = document.getElementById('stationsList');
  const playersList = document.getElementById('playersList');
  const overall = document.getElementById('overall');
  const resetBtn = document.getElementById('resetBtn');
  const returnBtn = document.getElementById('returnBtn');

  function getStations() {
    const raw = localStorage.getItem(LS_STATIONS);
    try {
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function renderStats() {
    const stations = getStations();
    stationsList.innerHTML = '';
    playersList.innerHTML = '';
    overall.innerHTML = '';

    // 之後要實作的地方：計算並顯示每個站別的統計資料（如 totalAmount、平均等）
    stations.forEach(s => {
      const div = document.createElement('div');
      div.className = 'station-card';
      div.innerHTML = `<strong>${s.name}</strong><div>總金額：${s.totalAmount}</div><div>建立時間：${s.createdAt}</div>`;
      stationsList.appendChild(div);
    });

    // 之後要實作的地方：計算每位玩家的累計、輸贏統計等
    // 範例：匯總 players
    const playerMap = {};
    stations.forEach(s => {
      s.perPlayer.forEach(p => {
        if (!playerMap[p.name]) playerMap[p.name] = 0;
        playerMap[p.name] += p.amount;
      });
    });
    for (const name in playerMap) {
      const div = document.createElement('div');
      div.textContent = `${name}：總計 ${playerMap[name]}`;
      playersList.appendChild(div);
    }

    // 全體統計（站數、總金額）
    const totalStations = stations.length;
    const totalAmount = stations.reduce((sum, s) => sum + (parseFloat(s.totalAmount) || 0), 0);
    overall.innerHTML = `<div>站數：${totalStations}</div><div>總金額：${totalAmount}</div>`;

    // 之後要實作的地方：更多進階統計（平均、分布、圖表等）
  }

  resetBtn.addEventListener('click', function () {
    if (!confirm('確定要重置所有資料？此操作無法復原')) return;
    localStorage.clear();
    renderStats();
  });
  returnBtn.addEventListener('click', function () {
    window.location.href = '/wheel';
  });
  // 初始化
  renderStats();
});


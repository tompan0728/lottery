document.addEventListener('DOMContentLoaded', function () {
  const LS_PLAYERS = 'players';
  const LS_STATIONS = 'stations';
  const LS_CURRENT_AMOUNT = 'currentAmount';
  const LS_CURRENT_STATION = 'currentStation';

  const stationNameInput = document.getElementById('stationName');
  const drawAmountBtn = document.getElementById('drawAmountBtn');
  const playerEarningsSection = document.getElementById('playerEarningsSection');
  const playerEarningsContainer = document.getElementById('playerEarningsContainer');
  const completeStationBtn = document.getElementById('completeStationBtn');
  const gameError = document.getElementById('gameError');
  const statisticsStationBtn = document.getElementById('statisticsStationBtn');

  function getPlayers() {
    const raw = localStorage.getItem(LS_PLAYERS);
    try {
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function getStations() {
    const raw = localStorage.getItem(LS_STATIONS);
    try {
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveStations(arr) {
    localStorage.setItem(LS_STATIONS, JSON.stringify(arr));
  }

  // 檢查是否有 players，否則導回 /players
  const players = getPlayers();
  if (!players || players.length === 0) {
    window.location.href = '/players';
    return;
  }

  function renderPlayerEarningsInputs() {
    playerEarningsContainer.innerHTML = '';
    players.forEach((p, idx) => {
      const row = document.createElement('div');
      const label = document.createElement('label');
      label.textContent = p + '：';

      const input = document.createElement('input');
      input.type = 'number';
      input.min = 0;
      input.step = 1;
      input.placeholder = '賺取金額';
      input.dataset.playerIndex = idx;

      row.appendChild(label);
      row.appendChild(input);
      playerEarningsContainer.appendChild(row);
    });
  }

  drawAmountBtn.addEventListener('click', function () {
    const stationName = stationNameInput.value.trim();
    if (!stationName) {
      gameError.textContent = '請輸入站名';
      gameError.style.display = 'block';
      return;
    }
    gameError.style.display = 'none';

    // 儲存目前站名到 LocalStorage（供 wheel 使用）
    localStorage.setItem(LS_CURRENT_STATION, stationName);

    // 之後要實作的地方：導向到轉盤頁面或直接在此抽金額
    // 目前簡化為模擬抽金額並顯示玩家輸入區

    // 模擬抽金額（此處暫由 wheel 決定，或可直接產生一個預設值）
    // 我們清空或設置 currentAmount，由 wheel 實作抽法
    localStorage.removeItem(LS_CURRENT_AMOUNT);

    // 顯示玩家輸入區
    renderPlayerEarningsInputs();
    playerEarningsSection.style.display = 'block';
  });

  completeStationBtn.addEventListener('click', function () {
    const inputs = playerEarningsContainer.querySelectorAll('input');
    const earnings = [];
    inputs.forEach(inp => {
      const v = parseFloat(inp.value);
      earnings.push(isNaN(v) ? 0 : v);
    });

    // 取得抽出的總金額（若沒有，則從 inputs 相加）
    let currentAmount = parseFloat(localStorage.getItem(LS_CURRENT_AMOUNT));
    if (isNaN(currentAmount)) {
      // 若沒有 currentAmount，則以玩家輸入總和為該站金額
      currentAmount = earnings.reduce((a, b) => a + b, 0);
    }

    // 儲存站別資料結構到 stations
    const stations = getStations();
    const stationObj = {
      name: localStorage.getItem(LS_CURRENT_STATION) || stationNameInput.value.trim(),
      totalAmount: currentAmount,
      perPlayer: players.map((p, idx) => ({ name: p, amount: earnings[idx] || 0 })),
      createdAt: new Date().toISOString()
    };
    stations.push(stationObj);
    saveStations(stations);

    // 清除 current amount/station（依需求）
    localStorage.removeItem(LS_CURRENT_AMOUNT);
    localStorage.removeItem(LS_CURRENT_STATION);

    // 之後要實作的地方：可以導向下一站或顯示歷史

    // 回到遊戲主頁（或留在此頁）
    // 這裡導回 /game 以便開始下一站
    window.location.href = '/wheel';
  });
  statisticsStationBtn.addEventListener('click', function () {
      window.location.href = '/stats';
  });
});

document.addEventListener('DOMContentLoaded', function () {
  const playersContainer = document.getElementById('playersContainer');
  const addPlayerBtn = document.getElementById('addPlayerBtn');
  const savePlayersBtn = document.getElementById('savePlayersBtn');
  const playersError = document.getElementById('playersError');
  const LS_KEY = 'players';

  function loadPlayers() {
    const raw = localStorage.getItem(LS_KEY);
    try {
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function savePlayers(arr) {
    localStorage.setItem(LS_KEY, JSON.stringify(arr));
  }

  function createPlayerRow(name = '') {
    // 每一列包含輸入框與刪除按鈕
    const wrapper = document.createElement('div');
    wrapper.className = 'player-row';

    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = '玩家名稱';
    input.value = name;

    const del = document.createElement('button');
    del.type = 'button';
    del.textContent = '刪除';
    del.addEventListener('click', function () {
      wrapper.remove();
    });

    wrapper.appendChild(input);
    wrapper.appendChild(del);
    return wrapper;
  }

  function renderPlayers() {
    playersContainer.innerHTML = '';
    const players = loadPlayers();
    if (players.length === 0) {
      // 起始至少一個空欄位
      playersContainer.appendChild(createPlayerRow(''));
    } else {
      players.forEach(p => {
        playersContainer.appendChild(createPlayerRow(p));
      });
    }
  }

  addPlayerBtn.addEventListener('click', function () {
    playersContainer.appendChild(createPlayerRow(''));
  });

  savePlayersBtn.addEventListener('click', function () {
    const inputs = playersContainer.querySelectorAll('input');
    const names = [];
    inputs.forEach(i => {
      const v = i.value.trim();
      if (v) names.push(v);
    });

    if (names.length === 0) {
      playersError.textContent = '請至少新增一位玩家';
      playersError.style.display = 'block';
      return;
    }

    // 儲存 players 到 LocalStorage
    savePlayers(names);

    // 之後要實作的地方：初始化玩家相關統計資料（若需要）

    // 導向遊戲主頁
    window.location.href = '/wheel';
  });

  // 初始化畫面
  renderPlayers();
});

    // بيانات المستويات (0 تعني خانة فارغة)
    const gameData = {
        easy: {
            name: "سهل",
            board: [
                [5,3,0,0,7,0,0,0,0], [6,0,0,1,9,5,0,0,0], [0,9,8,0,0,0,0,6,0],
                [8,0,0,0,6,0,0,0,3], [4,0,0,8,0,3,0,0,1], [7,0,0,0,2,0,0,0,6],
                [0,6,0,0,3,0,2,8,0], [0,0,0,4,1,9,0,0,5], [0,0,0,0,8,0,0,7,9]
            ],
            sol: [
                [5,3,4,6,7,8,9,1,2], [6,7,2,1,9,5,3,4,8], [1,9,8,3,4,2,5,6,7],
                [8,5,9,7,6,1,4,2,3], [4,2,6,8,5,3,7,9,1], [7,1,3,9,2,4,8,5,6],
                [9,6,1,5,3,7,2,8,4], [2,8,7,4,1,9,6,3,5], [3,4,5,2,8,6,1,7,9]
            ]
        },
        medium: {
            name: "متوسط",
            board: [
                [0,0,0,6,0,0,4,0,0], [7,0,0,0,0,3,6,0,0], [0,0,0,0,9,1,0,8,0],
                [0,0,0,0,0,0,0,0,0], [0,5,0,1,8,0,0,0,3], [0,0,0,3,0,6,0,4,5],
                [0,4,0,2,0,0,0,6,0], [9,0,3,0,0,0,0,0,0], [0,2,0,0,0,0,1,0,0]
            ],
            sol: [
                [5,8,1,6,7,2,4,3,9], [7,9,2,8,4,3,6,5,1], [3,6,4,5,9,1,7,8,2],
                [4,3,8,9,5,7,2,1,6], [2,5,6,1,8,4,9,7,3], [1,7,9,3,2,6,8,4,5],
                [8,4,5,2,1,9,3,6,7], [9,1,3,7,6,8,5,2,4], [6,2,7,4,3,5,1,9,8]
            ]
        },
        hard: {
            name: "صعب",
            board: [
                [0,0,0,0,0,0,0,0,0], [0,0,0,0,0,3,0,8,5], [0,0,1,0,2,0,0,0,0],
                [0,0,0,5,0,7,0,0,0], [0,0,4,0,0,0,1,0,0], [0,9,0,0,0,0,0,0,0],
                [5,0,0,0,0,0,0,7,3], [0,0,2,0,1,0,0,0,0], [0,0,0,0,4,0,0,0,9]
            ],
            sol: [
                [9,8,7,6,5,4,3,2,1], [2,4,6,1,7,3,9,8,5], [3,5,1,9,2,8,7,4,6],
                [1,2,8,5,3,7,6,9,4], [6,3,4,8,9,2,1,5,7], [7,9,5,4,6,1,8,3,2],
                [5,1,9,2,8,6,4,7,3], [4,7,2,3,1,9,5,6,8], [8,6,3,7,4,5,2,1,9]
            ]
        }
    };

    let levelKeys = ['easy', 'medium', 'hard'];
    let currentLevelIndex = 0;
    let selectedTile = null;
    let errors = 0;
    let timerInterval;
    let seconds = 0;

    const grid = document.getElementById('grid');
    const errorDisplay = document.getElementById('errors');
    const timerDisplay = document.getElementById('timer');
    const levelText = document.getElementById('current-level-text');

    function initGame() {
        const currentKey = levelKeys[currentLevelIndex];
        const level = gameData[currentKey];
        
        levelText.innerText = level.name;
        grid.innerHTML = '';
        errors = 0;
        errorDisplay.innerText = `0 / 10`;
        selectedTile = null;
        
        // بناء الشبكة
        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                let tile = document.createElement('div');
                tile.classList.add('tile');
                if (c === 2 || c === 5) tile.classList.add('b-r');
                if (r === 2 || r === 5) tile.classList.add('b-b');
                
                let val = level.board[r][c];
                if (val !== 0) {
                    tile.innerText = val;
                    tile.classList.add('system-num');
                } else {
                    tile.addEventListener('click', () => {
                        if (selectedTile) selectedTile.classList.remove('selected');
                        selectedTile = tile;
                        tile.classList.add('selected');
                    });
                }
                tile.dataset.r = r;
                tile.dataset.c = c;
                grid.appendChild(tile);
            }
        }
        startTimer();
    }

    // منطق الأرقام
    document.querySelectorAll('.num-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (!selectedTile) return;
            const r = selectedTile.dataset.r;
            const c = selectedTile.dataset.c;
            const val = btn.dataset.val;
            const currentKey = levelKeys[currentLevelIndex];
            const correctVal = gameData[currentKey].sol[r][c];

            selectedTile.innerText = val;

            if (val == correctVal) {
                selectedTile.classList.remove('error');
                checkWin();
            } else {
                selectedTile.classList.add('error');
                errors++;
                errorDisplay.innerText = `${errors} / 10`;
                if (errors >= 10) {
                    alert("انتهت المحاولات! حاول مرة أخرى.");
                    location.reload();
                }
            }
        });
    });

    document.getElementById('del-btn').addEventListener('click', () => {
        if (selectedTile && !selectedTile.classList.contains('system-num')) {
            selectedTile.innerText = '';
            selectedTile.classList.remove('error');
        }
    });

    function checkWin() {
        const tiles = document.querySelectorAll('.tile');
        const isComplete = Array.from(tiles).every(t => t.innerText != '' && !t.classList.contains('error'));
        
        if (isComplete) {
            clearInterval(timerInterval);
            if (currentLevelIndex < levelKeys.length - 1) {
                alert(`مبروك! أنهيت مستوى ${gameData[levelKeys[currentLevelIndex]].name}. استعد للمستوى التالي!`);
                currentLevelIndex++;
                initGame();
            } else {
                alert("عبقري! لقد ختمت جميع مستويات السودوكو!");
            }
        }
    }

    function startTimer() {
        clearInterval(timerInterval);
        seconds = 0;
        timerInterval = setInterval(() => {
            seconds++;
            let m = Math.floor(seconds/60).toString().padStart(2,'0');
            let s = (seconds%60).toString().padStart(2,'0');
            timerDisplay.innerText = `${m}:${s}`;
        }, 1000);
    }

    initGame();
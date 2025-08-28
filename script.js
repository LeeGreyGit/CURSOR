// カウンターアプリケーション

// 状態管理
let count = 0;

// DOM要素を取得
const countDisplay = document.getElementById('count-display');
const incrementButton = document.getElementById('sample-button');
const resetButton = document.getElementById('reset-button');

// カウントを表示する関数
function updateCountDisplay() {
    countDisplay.textContent = count;
    
    // カウントが10の倍数の時は色を変える
    if (count % 10 === 0 && count > 0) {
        countDisplay.style.color = 'red';
        countDisplay.style.fontWeight = 'bold';
    } else {
        countDisplay.style.color = 'black';
        countDisplay.style.fontWeight = 'normal';
    }
}

// カウントアップする関数
function incrementCount() {
    count++;
    updateCountDisplay();
    console.log(`カウント: ${count}`);
}

// リセットする関数
function resetCount() {
    count = 0;
    updateCountDisplay();
    console.log('カウントをリセットしました');
}

// イベントリスナーを追加
incrementButton.addEventListener('click', incrementCount);
resetButton.addEventListener('click', resetCount);

// ページ読み込み時の初期化
document.addEventListener('DOMContentLoaded', function() {
    console.log('カウンターアプリが初期化されました');
    updateCountDisplay();
});

// キーボードでも操作できるように
document.addEventListener('keydown', function(event) {
    if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        incrementCount();
    } else if (event.key === 'r' || event.key === 'R') {
        event.preventDefault();
        resetCount();
    }
});

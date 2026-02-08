const sourceText = document.getElementById('source-text');
const targetText = document.getElementById('target-text');
const sourceLang = document.getElementById('source-lang');
const targetLang = document.getElementById('target-lang');
const translateBtn = document.getElementById('translate-btn');
const copyBtn = document.getElementById('copy-btn');
const charCount = document.getElementById('char-count');
const btnText = document.getElementById('btn-text');
const btnLoader = document.getElementById('btn-loader');
const errorMessage = document.getElementById('error-message');
const historyList = document.getElementById('history-list');
const clearHistoryBtn = document.getElementById('clear-history-btn');
const modeRadios = document.querySelectorAll('input[name="translate-mode"]');

// 翻訳モードの取得
function getTranslateMode() {
    const selected = document.querySelector('input[name="translate-mode"]:checked');
    return selected ? selected.value : 'standard';
}

// 翻訳履歴の管理
const HISTORY_KEY = 'translation_history';
const MAX_HISTORY = 10;

// 履歴を読み込み
function loadHistory() {
    try {
        const history = JSON.parse(sessionStorage.getItem(HISTORY_KEY) || '[]');
        return history;
    } catch {
        return [];
    }
}

// 履歴を保存
function saveHistory(history) {
    sessionStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

// 履歴に追加
function addToHistory(item) {
    const history = loadHistory();
    history.unshift(item);
    if (history.length > MAX_HISTORY) {
        history.pop();
    }
    saveHistory(history);
    renderHistory();
}

// 履歴をクリア
function clearHistory() {
    sessionStorage.removeItem(HISTORY_KEY);
    renderHistory();
}

// 履歴を表示
function renderHistory() {
    const history = loadHistory();
    
    if (history.length === 0) {
        historyList.innerHTML = '<div class="history-empty">No translation history yet</div>';
        clearHistoryBtn.disabled = true;
        return;
    }
    
    clearHistoryBtn.disabled = false;
    historyList.innerHTML = history.map((item, index) => {
        const modeIcon = item.mode === 'llm' ? '🧠' : '⚡';
        const modeLabel = item.mode === 'llm' ? 'LLM' : 'STD';
        return `
        <div class="history-item" data-index="${index}">
            <div class="history-langs">
                <span class="mode-badge" title="${item.mode === 'llm' ? 'LLM Mode' : 'Standard Mode'}">${modeIcon} ${modeLabel}</span>
                <span class="lang-badge">${item.source_lang || 'auto'}</span>
                <span class="arrow-small">→</span>
                <span class="lang-badge">${item.target_lang}</span>
            </div>
            <div class="history-text">
                <div class="history-source">${escapeHtml(item.source_text)}</div>
                <div class="history-target">${escapeHtml(item.translated_text)}</div>
            </div>
        </div>
        `;
    }).join('');
    
    // 履歴アイテムをクリックして再利用
    document.querySelectorAll('.history-item').forEach(item => {
        item.addEventListener('click', () => {
            const index = parseInt(item.dataset.index);
            const historyItem = history[index];
            sourceText.value = historyItem.source_text;
            if (historyItem.source_lang) {
                sourceLang.value = historyItem.source_lang;
            }
            targetLang.value = historyItem.target_lang;
            targetText.textContent = historyItem.translated_text;
            copyBtn.disabled = false;
            charCount.textContent = historyItem.source_text.length;
        });
    });
}

// HTML エスケープ
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// 文字数カウント
sourceText.addEventListener('input', () => {
    charCount.textContent = sourceText.value.length;
});

// 翻訳実行
translateBtn.addEventListener('click', async () => {
    const text = sourceText.value.trim();
    
    if (!text) {
        showError('Please enter text to translate');
        return;
    }

    // ローディング状態
    setLoading(true);
    errorMessage.style.display = 'none';

    try {
        const mode = getTranslateMode();
        const endpoint = mode === 'llm' ? '/api/translate-llm' : '/api/translate';
        
        const requestBody = {
            text: text,
            target_lang: targetLang.value
        };

        // source_lang が選択されている場合のみ追加
        if (sourceLang.value) {
            requestBody.source_lang = sourceLang.value;
        }

        const response = await fetch(endpoint, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(requestBody)
        });

        const data = await response.json();

        if (response.ok) {
            targetText.textContent = data.translated_text;
            copyBtn.disabled = false;
            
            // 履歴に追加（モード情報も含む）
            addToHistory({
                source_text: text,
                translated_text: data.translated_text,
                source_lang: sourceLang.value,
                target_lang: targetLang.value,
                mode: mode,
                timestamp: new Date().toISOString()
            });
        } else {
            showError(data.error || 'Translation failed');
        }
    } catch (error) {
        console.error('Error:', error);
        showError('Network error. Please try again.');
    } finally {
        setLoading(false);
    }
});

// コピー機能
copyBtn.addEventListener('click', async () => {
    try {
        await navigator.clipboard.writeText(targetText.textContent);
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✓ Copied!';
        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);
    } catch (error) {
        console.error('Copy failed:', error);
        showError('Failed to copy text');
    }
});

// 履歴クリア
clearHistoryBtn.addEventListener('click', () => {
    if (confirm('Clear all translation history?')) {
        clearHistory();
    }
});

// Enter キーで翻訳（Shift+Enter で改行）
sourceText.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        translateBtn.click();
    }
});

function setLoading(isLoading) {
    translateBtn.disabled = isLoading;
    if (isLoading) {
        btnText.style.display = 'none';
        btnLoader.style.display = 'block';
    } else {
        btnText.style.display = 'block';
        btnLoader.style.display = 'none';
    }
}

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
}

// 初期化
renderHistory();

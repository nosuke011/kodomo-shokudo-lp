// スムーズスクロール
function scrollToRewards() {
    document.getElementById('rewards').scrollIntoView({ behavior: 'smooth' });
}

// リワード選択時のモーダル表示
let selectedAmount = 0;

function selectReward(amount) {
    selectedAmount = amount;
    const rewardNames = {
        3000: '応援コース (¥3,000)',
        10000: '食事チケット (¥10,000)',
        30000: 'パートナーコース (¥30,000)',
        100000: '企業スポンサー (¥100,000)'
    };
    
    document.getElementById('modal-message').textContent = 
        `${rewardNames[amount]}での支援をご選択いただきました。支援を確定しますか？`;
    
    document.getElementById('modal').style.display = 'block';
}

// モーダルを閉じる
function closeModal() {
    document.getElementById('modal').style.display = 'none';
}

// 支援を確定
function confirmSupport() {
    alert(`ご支援ありがとうございます！\n金額: ¥${selectedAmount}\n\n決済画面に進みます。`);
    closeModal();
    // 実際の決済処理はここに実装
}

// フォーム送信
function handleSubmit(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    // バリデーション
    if (!name || !email || !message) {
        alert('すべてのフィールドを入力してください。');
        return;
    }
    
    // 送信成功メッセージ
    alert(`${name}さん、お問い合わせありがとうございます！\n\n${email}にご返信させていただきます。`);
    
    // フォームをリセット
    document.querySelector('.contact-form').reset();
    
    // 実際のメール送信処理はバックエンド側で実装
}

// モーダルの外側をクリックで閉じる
window.onclick = function(event) {
    const modal = document.getElementById('modal');
    if (event.target === modal) {
        modal.style.display = 'none';
    }
}

// ページロード時のアニメーション
document.addEventListener('DOMContentLoaded', function() {
    // スクロール時のアニメーション効果
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // アニメーション対象の要素を指定
    document.querySelectorAll('.about-card, .reward-card, .usage-list li').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// スクロール時のナビゲーション背景変更
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
    }
});

// プログレスバーのアニメーション
window.addEventListener('scroll', function() {
    const progressFill = document.querySelector('.progress-fill');
    if (progressFill) {
        const rect = progressFill.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            // ビューポート内に入ったらアニメーション開始
            progressFill.style.animation = 'progressAnimation 1.5s ease forwards';
        }
    }
});

// CSS アニメーション定義（必要に応じて）
const style = document.createElement('style');
style.textContent = `
    @keyframes progressAnimation {
        from {
            width: 0 !important;
        }
        to {
            width: 45% !important;
        }
    }
`;
document.head.appendChild(style);

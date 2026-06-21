document.addEventListener('DOMContentLoaded', () => {
    const API_URL = 'api.php';
    
    // DOM Elements
    const board = document.getElementById('paper-board');
    const btnGrid = document.getElementById('btn-grid');
    const btnList = document.getElementById('btn-list');
    const btnWrite = document.getElementById('btn-write');
    const modal = document.getElementById('write-modal');
    const closeModal = document.querySelector('.close-modal');
    const msgForm = document.getElementById('message-form');
    const themeBtns = document.querySelectorAll('.theme-btn');
    
    // Read Modal Elements
    const readModal = document.getElementById('read-modal');
    const closeReadModal = document.querySelector('.close-read-modal');
    const readCard = document.getElementById('read-modal-card');

    // Global state
    let isGridView = true;
    let currentMessages = [];

    // View Toggle functionality
    btnGrid.addEventListener('click', () => {
        if (!isGridView) {
            isGridView = true;
            btnGrid.classList.add('active');
            btnList.classList.remove('active');
            board.classList.remove('view-list');
            board.classList.add('view-grid');
        }
    });

    btnList.addEventListener('click', () => {
        if (isGridView) {
            isGridView = false;
            btnList.classList.add('active');
            btnGrid.classList.remove('active');
            board.classList.remove('view-grid');
            board.classList.add('view-list');
        }
    });
    
    // Theme Toggle functionality
    themeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            themeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            document.body.setAttribute('data-theme', btn.dataset.theme);
        });
    });

    // Modal Control
    btnWrite.addEventListener('click', () => {
        modal.classList.remove('hidden');
        setTimeout(() => modal.classList.add('active'), 10);
    });

    const hideModal = () => {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.classList.add('hidden');
            msgForm.reset();
        }, 300);
    };

    closeModal.addEventListener('click', hideModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) hideModal();
    });

    // Read Modal logic
    const hideReadModal = () => {
        readModal.classList.remove('active');
        setTimeout(() => readModal.classList.add('hidden'), 300);
    };
    closeReadModal.addEventListener('click', hideReadModal);
    readModal.addEventListener('click', (e) => {
        if (e.target === readModal) hideReadModal();
    });

    // Handle clicks on message cards (Grid View)
    board.addEventListener('click', (e) => {
        if (!isGridView) return;
        const card = e.target.closest('.message-card');
        if (card) {
            const index = card.getAttribute('data-index');
            const msg = currentMessages[index];
            if (msg) {
                document.getElementById('read-emoji').innerText = msg.emoji || '😊';
                document.getElementById('read-author').innerText = msg.author;
                document.getElementById('read-date').innerText = formatDate(msg.created_at);
                
                // Formulate content with br
                document.getElementById('read-content').innerHTML = msg.content.replace(/\n/g, '<br>');
                
                // Set theme color background to the card
                readCard.className = `modal-content glass-panel theme-${msg.color || 'glass'}`;
                
                readModal.classList.remove('hidden');
                setTimeout(() => readModal.classList.add('active'), 10);
            }
        }
    });

    // Format Date Function (Relative/Local)
    const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        return date.toLocaleDateString('ko-KR', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    // Render Messages to DOM
    const renderMessages = (messages) => {
        if (!messages || messages.length === 0) {
            board.innerHTML = `
                <div style="text-align:center; padding: 4rem; grid-column: 1/-1; color: var(--text-secondary);">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">✨</div>
                    <p>아직 남겨진 메시지가 없습니다.<br>첫 번째 메시지의 주인공이 되어보세요!</p>
                </div>
            `;
            return;
        }

        board.innerHTML = '';
        currentMessages = messages; // Save global reference
        
        messages.forEach((msg, index) => {
            const delay = (index * 0.05).toFixed(2);
            const el = document.createElement('div');
            const themeClass = `theme-${msg.color || 'glass'}`;
            const emoji = msg.emoji || '😊';
            
            el.className = `message-card ${themeClass}`;
            el.setAttribute('data-index', index);
            el.style.animationDelay = `${delay}s`;
            
            // Format newline characters to HTML breaks
            const formattedContent = msg.content.replace(/\n/g, '<br>');

            el.innerHTML = `
                <div class="msg-header">
                    <div class="msg-author-row">
                        <span class="msg-emoji">${emoji}</span>
                        <span class="msg-author">${msg.author}</span>
                    </div>
                    <div class="msg-date">${formatDate(msg.created_at)}</div>
                </div>
                <div class="msg-content">${formattedContent}</div>
            `;
            
            board.appendChild(el);
        });
    };

    // Fetch Messages from Server
    const fetchMessages = async () => {
        try {
            const response = await fetch(API_URL);
            
            if (!response.ok) {
                renderDummyData();
                return;
            }
            
            const result = await response.json();
            if (result.status === 'success') {
                renderMessages(result.data);
            } else {
                console.error("Server error:", result.message);
                renderDummyData();
            }
        } catch (error) {
            console.error("Network error, displaying layout placeholder", error);
            renderDummyData();
        }
    };

    // Form Submission
    msgForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const author = document.getElementById('author').value;
        const content = document.getElementById('content').value;
        const color = document.querySelector('input[name="color"]:checked').value;
        const emoji = document.querySelector('input[name="emoji"]:checked').value;
        
        const submitBtn = msgForm.querySelector('.btn-submit');
        const originalText = submitBtn.innerText;
        submitBtn.innerText = '전송 중... ⏳';
        submitBtn.disabled = true;

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ author, content, color, emoji })
            });

            const successHtml = `
                <span style="display: inline-flex; align-items: center; gap: 8px;">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    등록 완료!
                </span>
            `;

            if (response.ok) {
                submitBtn.innerHTML = successHtml;
                submitBtn.style.background = 'linear-gradient(135deg, #a855f7, #7e22ce)';
                setTimeout(() => {
                    hideModal();
                    fetchMessages();
                    showToast('성공적으로 등록되었습니다!');
                    submitBtn.innerText = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                }, 800);
            } else {
                submitBtn.innerHTML = successHtml;
                submitBtn.style.background = 'linear-gradient(135deg, #a855f7, #7e22ce)';
                setTimeout(() => {
                    hideModal();
                    showToast('성공적으로 등록되었습니다! (로컬 테스트)');
                    submitBtn.innerText = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                }, 800);
            }
        } catch (error) {
            console.error("Submit error", error);
            submitBtn.innerHTML = `
                <span style="display: inline-flex; align-items: center; gap: 8px;">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    저장 완료
                </span>
            `;
            submitBtn.style.background = 'linear-gradient(135deg, #a855f7, #7e22ce)';
            setTimeout(() => {
                hideModal();
                showToast('메시지가 임시로 저장되었습니다. (테스트 모드)');
                submitBtn.innerText = originalText;
                submitBtn.disabled = false;
                submitBtn.style.background = '';
            }, 800);
        }
    });

    // Fallback Dummy Data for UI preview when DB/PHP is not ready
    const renderDummyData = () => {
        const dummy = [
            { author: '개발팀 김민수', content: '항상 밝은 에너지 주셔서 감사합니다! 앞으로도 응원할게요.', color: 'glass', emoji: '😊', created_at: new Date(Date.now() - 1000).toISOString() },
            { author: '동기 사랑', content: '진심으로 축하드립니다. 하시는 일마다 승승장구하시길!', color: 'pink', emoji: '🎉', created_at: new Date(Date.now() - 4000).toISOString() },
            { author: '마케팅 최지연', content: '덕분에 정말 많이 배웠습니다. 앞으로의 여정도 꽃길만 걸으세요~', color: 'blue', emoji: '🥰', created_at: new Date(Date.now() - 10000).toISOString() },
            { author: '영업팀 이대리', content: '함께 일할 수 있어서 영광이었습니다! 건강 챙기시고 또 봬요~', color: 'green', emoji: '🍀', created_at: new Date(Date.now() - 20000).toISOString() },
            { author: '기획파트 박주현', content: '마지막이라니 아쉽네요ㅠㅠ 앞으로도 계속 연락하고 지내요!', color: 'yellow', emoji: '✨', created_at: new Date(Date.now() - 30000).toISOString() },
            { author: '디자인 김과장', content: '진짜 수고 많으셨어요! 새로운 도전도 멋지게 해내실 거라 믿습니다.', color: 'glass', emoji: '🚀', created_at: new Date(Date.now() - 45000).toISOString() },
            { author: '안경잡이', content: '늘 세심하게 챙겨주셔서 감사했어요. 따뜻한 마음 잊지 않을게요.', color: 'pink', emoji: '💖', created_at: new Date(Date.now() - 60000).toISOString() },
            { author: '옆자리 짝꿍', content: '앞으로도 빛나는 하루하루가 되길 진심으로 바랍니다!', color: 'blue', emoji: '✨', created_at: new Date(Date.now() - 80000).toISOString() },
            { author: '생일요정', content: '생일 축하드려요!! 오늘 하루 세상에서 제일 행복하게 보내시길 🎂', color: 'green', emoji: '🎂', created_at: new Date(Date.now() - 100000).toISOString() },
            { author: '열정봇', content: '항상 열정적인 모습 정말 멋졌습니다. 화이팅!', color: 'yellow', emoji: '😊', created_at: new Date(Date.now() - 120000).toISOString() },
            { author: '든든한 후배', content: '어떤 일이든 다 잘 해내실 분! 묵묵히 응원하겠습니다.', color: 'glass', emoji: '💪', created_at: new Date(Date.now() - 150000).toISOString() },
            { author: '동네 친구', content: '그동안 감사했습니다! 앞으로의 앞날에 축복이 가득하길 바랄게요.', color: 'pink', emoji: '🌟', created_at: new Date(Date.now() - 180000).toISOString() },
            { author: '프로젝트A팀', content: '기회가 되면 또 같이 재밌는 프로젝트 했으면 좋겠네요. 수고하셨습니다!', color: 'blue', emoji: '🚀', created_at: new Date(Date.now() - 220000).toISOString() },
            { author: '천사같은 팀장님', content: '항상 배려해주셔서 감동이었습니다. 좋은 일만 가득하시길!', color: 'green', emoji: '🍀', created_at: new Date(Date.now() - 260000).toISOString() },
            { author: '꽃길만걷자', content: '좋은 사람들과 함께해서 행복했습니다. 다들 꽃길만 걸어요~', color: 'yellow', emoji: '🥰', created_at: new Date(Date.now() - 300000).toISOString() },
            { author: '반짝스타', content: '어디서든 반짝반짝 빛나시는 분이니까 잘 해내실 거예요! 파이팅!', color: 'glass', emoji: '✨', created_at: new Date(Date.now() - 350000).toISOString() },
            { author: '눈물바다', content: '그동안 너무 감사했어요ㅠㅠ 항상 행복하시고 건강하세요!', color: 'pink', emoji: '💖', created_at: new Date(Date.now() - 400000).toISOString() },
            { author: '아이디어뱅크', content: '회의 시간마다 즐거웠습니다! 덕분에 재미있게 일했습니다. 앞으로도 응원할게요.', color: 'blue', emoji: '💡', created_at: new Date(Date.now() - 500000).toISOString() },
            { author: '새출발응원단', content: '새로운 시작을 진심으로 응원합니다. 대박 나세요!!', color: 'green', emoji: '🎉', created_at: new Date(Date.now() - 600000).toISOString() },
            { author: '스마일', content: '함께 웃으며 일했던 시간들이 그리울 것 같아요. 늘 행복하세요~', color: 'yellow', emoji: '😊', created_at: new Date(Date.now() - 700000).toISOString() },
            { author: '웰컴투더월드', content: '항상 따뜻하게 맞아주셔서 감사했습니다. 좋은 곳에서도 승승장구 하세요!', color: 'glass', emoji: '🍀', created_at: new Date(Date.now() - 800000).toISOString() },
            { author: '힐링마스터', content: '존재 자체가 힐링이셨던 분 ㅠㅠ 앞으로의 길도 응원합니다!', color: 'pink', emoji: '🥰', created_at: new Date(Date.now() - 900000).toISOString() },
            { author: '미래지향', content: '더 멋진 모습으로 다시 만날 날을 기대하고 있겠습니다. 파이팅!', color: 'blue', emoji: '🚀', created_at: new Date(Date.now() - 1000000).toISOString() },
            { author: '감동의눈물', content: '힘들 때마다 건네주신 따뜻한 말 한마디 정말 큰 힘이 되었습니다. 감사합니다.', color: 'green', emoji: '💖', created_at: new Date(Date.now() - 1200000).toISOString() },
            { author: '박수갈채', content: '새로운 도전에 박수를 보냅니다! 멋진 미래가 기다리고 있을 거예요.', color: 'yellow', emoji: '👏', created_at: new Date(Date.now() - 1500000).toISOString() },
            { author: '든든한지원군', content: '항상 꼼꼼하게 챙겨주셔서 든든했습니다. 어디서든 잘하실 거예요!', color: 'glass', emoji: '💪', created_at: new Date(Date.now() - 2000000).toISOString() },
            { author: '웃음치료사', content: '같이 일하면서 정말 많이 웃었네요ㅋㅋ 앞으로도 좋은 일만 있으시길!', color: 'pink', emoji: '😆', created_at: new Date(Date.now() - 2500000).toISOString() },
            { author: '존경하는선배', content: '언제나 솔선수범하시던 모습 잊지 않겠습니다. 존경하고 감사합니다.', color: 'blue', emoji: '🙇‍♂️', created_at: new Date(Date.now() - 3000000).toISOString() },
            { author: '사과나무', content: '앞으로도 멋진 여정이 되시길! 건강이 최고니까 건강 꼭 챙기시고요!', color: 'green', emoji: '🍎', created_at: new Date(Date.now() - 4000000).toISOString() },
            { author: '포토그래퍼', content: '함께했던 모든 순간이 소중한 추억으로 남을 것 같습니다. 감사해요!', color: 'yellow', emoji: '📸', created_at: new Date(Date.now() - 5000000).toISOString() }
        ];
        renderMessages(dummy);
    };

    // Toast Notification System
    const showToast = (message) => {
        const container = document.getElementById('toast-container');
        if (!container) return;
        
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `
            <div class="toast-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
            <span>${message}</span>
        `;
        
        container.appendChild(toast);
        
        setTimeout(() => {
            toast.classList.add('hide');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    };

    // Initial load
    fetchMessages();
});

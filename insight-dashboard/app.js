document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const tabs = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const btnAnalyze = document.getElementById('btnAnalyze');
    
    const pasteInput = document.getElementById('pasteInput');
    const fileInput = document.getElementById('fileInput');
    
    // Status Elements
    const dataSummary = document.getElementById('dataSummary');
    const rowCountEl = document.getElementById('rowCount');
    const colCountEl = document.getElementById('colCount');
    const welcomeScreen = document.getElementById('welcomeScreen');
    const dashboard = document.getElementById('dashboard');
    
    const insightsGrid = document.getElementById('insightsGrid');
    
    // Explorer Elements
    const dimSelect = document.getElementById('dimSelect');
    const measureSelect = document.getElementById('measureSelect');
    const aggSelect = document.getElementById('aggSelect');
    const btnExportExcel = document.getElementById('btnExportExcel');
    const barChartWrapper = document.getElementById('barChartWrapper');
    const chartTitle = document.getElementById('chartTitle');
    
    let workbook = null;
    let rawData = [];
    let currentChartData = []; // To store data for excel export
    let columns = [];
    let numericCols = [];
    let categoricalCols = [];

    // 1. Tab Switching Logic
    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.add('hidden'));
            
            tab.classList.add('active');
            document.getElementById(`tab-${tab.dataset.tab}`).classList.remove('hidden');
        });
    });

    // 2. Data Loading
    btnAnalyze.addEventListener('click', () => {
        const activeTab = document.querySelector('.tab-btn.active').dataset.tab;
        
        if (activeTab === 'paste') {
            const txt = pasteInput.value.trim();
            if(!txt) return alert('데이터를 복사해서 붙여넣어주세요!');
            try {
                btnAnalyze.textContent = '분석 엔진 가동 중...';
                setTimeout(() => {
                    workbook = XLSX.read(txt, { type: 'string' });
                    processData();
                }, 50);
            } catch(e) {
                alert('텍스트 데이터를 분석하는 데 실패했습니다. 원본 형식을 확인해주세요.');
                console.error(e);
                btnAnalyze.textContent = '데이터 심층 분석하기';
            }
        } else {
            const file = fileInput.files[0];
            if(!file) return alert('파일을 선택해주세요!');
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const data = new Uint8Array(e.target.result);
                    workbook = XLSX.read(data, { type: 'array' });
                    processData();
                } catch(err) {
                    alert('엑셀 파일을 읽는 중 오류가 발생했습니다.');
                    btnAnalyze.textContent = '데이터 심층 분석하기';
                }
            };
            reader.readAsArrayBuffer(file);
        }
    });

    // 3. Process Data
    function processData() {
        const firstSheet = workbook.SheetNames[0];
        const rawJson = XLSX.utils.sheet_to_json(workbook.Sheets[firstSheet], { defval: "" });
        
        if(rawJson.length === 0) {
            alert('데이터가 비어있습니다.');
            btnAnalyze.textContent = '데이터 심층 분석하기';
            return;
        }

        // 헤더 공백/개행 제거 (DLP 우회 복붙 시 찌꺼기 방지)
        rawData = rawJson.map(row => {
            let clean = {};
            for(let k in row) {
                let newKey = String(k).replace(/[\r\n\t]+/g, '').trim();
                clean[newKey] = row[k];
            }
            return clean;
        });

        columns = Object.keys(rawData[0]);
        rowCountEl.textContent = rawData.length.toLocaleString();
        colCountEl.textContent = columns.length;
        
        dataSummary.classList.remove('hidden');
        welcomeScreen.classList.add('hidden');
        dashboard.classList.remove('hidden');

        classifyColumns();
        generateAIInsights();
        setupExplorer();
        
        btnAnalyze.textContent = '분석 완료! (새 데이터 입력 시 클릭)';
        showToast('대시보드 생성 및 AI 분석이 완료되었습니다.');
    }

    // 4. Classify Columns (Numeric vs Categorical)
    function classifyColumns() {
        numericCols = [];
        categoricalCols = [];
        
        columns.forEach(col => {
            // Check top 20 rows to determine type
            let isNumeric = true;
            let sampleSize = Math.min(20, rawData.length);
            
            for(let i=0; i<sampleSize; i++) {
                let val = rawData[i][col];
                if(val === "" || val === null || val === undefined) continue;
                
                // Allow formats like "1,000.5"
                let cleanVal = String(val).replace(/[^0-9.-]+/g, "");
                if (cleanVal === "" || isNaN(parseFloat(cleanVal))) {
                    isNumeric = false;
                    break;
                }
            }
            
            if(isNumeric) numericCols.push(col);
            else categoricalCols.push(col);
        });

        // 엑셀은 대부분 문자열로 시작하지만 숫자로만 이루어지면 numeric으로 간주.
        // 강제로 최소 1개 이상의 기준/측정값이 유지되도록 안전장치
        if(numericCols.length === 0 && columns.length > 1) {
            numericCols.push(columns[columns.length - 1]);
            categoricalCols = categoricalCols.filter(c => c !== columns[columns.length - 1]);
        }
        if(categoricalCols.length === 0) {
            categoricalCols.push(columns[0]);
        }
    }

    // 5. Generate AI Insights (추론 로직)
    function generateAIInsights() {
        insightsGrid.innerHTML = '';
        
        // 1. 핵심 타겟 (가장 빈도가 높은 카테고리)
        const mainCat = categoricalCols[0];
        let freqMap = {};
        rawData.forEach(r => {
            let k = String(r[mainCat]).trim() || '(공란)';
            freqMap[k] = (freqMap[k] || 0) + 1;
        });
        const sortedCats = Object.entries(freqMap).sort((a,b) => b[1]-a[1]);
        const topCat = sortedCats[0];
        const pct = ((topCat[1] / rawData.length) * 100).toFixed(1);
        
        createInsightCard('info', `주요 ${mainCat} 요약`, `총 ${rawData.length}건 중 <strong>[${topCat[0]}]</strong> 항목이 <strong>${topCat[1]}건(${pct}%)</strong>으로 압도적인 비중을 차지합니다.`);

        // 2. 최고 성과 지표
        if (numericCols.length > 0) {
            const mainMeas = numericCols[0];
            let sumMap = {};
            let totalMeas = 0;
            
            rawData.forEach(r => {
                let k = String(r[mainCat]).trim() || '(공란)';
                let strVal = String(r[mainMeas] || '0').replace(/[^0-9.-]+/g, "");
                let val = parseFloat(strVal) || 0;
                sumMap[k] = (sumMap[k] || 0) + val;
                totalMeas += val;
            });
            
            const sortedSums = Object.entries(sumMap).sort((a,b) => b[1]-a[1]);
            const topSum = sortedSums[0];
            
            createInsightCard('success', `최고의 [${mainMeas}] 성과`, `가장 높은 [${mainMeas}]을(를) 달성한 그룹은 <strong>[${topSum[0]}]</strong> 이며, 수치는 <strong>${topSum[1].toLocaleString()}</strong> 입니다.`);
            
            // 3. 전체 볼륨 및 점유율
            const topSumPct = totalMeas > 0 ? ((topSum[1] / totalMeas) * 100).toFixed(1) : 0;
            createInsightCard('warning', `전체 볼륨 집중도`, `전체 합산 <strong>${totalMeas.toLocaleString()}</strong> 중에서 상위 1위 항목 하나가 그룹 전체 볼륨의 <strong>${topSumPct}%</strong>를 책임지고 있습니다.`);
        } else {
            createInsightCard('warning', `데이터 분석 한계`, `분석 가능한 완전한 숫자 열이 발견되지 않아 금액/수치 합산 통계는 생략되었습니다. 하지만 항목 구분은 가능합니다!`);
             createInsightCard('success', `데이터 분포`, `<strong>${sortedCats.length}개</strong>의 고유 항목들이 존재하며, 데이터를 묶어서 요약하기 좋은 완벽한 구조입니다!`);
        }
    }

    function createInsightCard(type, title, descHTML) {
        const card = document.createElement('div');
        card.className = `insight-card type-${type}`;
        
        let tag = type === 'success' ? '🚀 우수 지표' : (type === 'warning' ? '⚠️ 핀포인트' : '🧐 핵심 요약');
        
        card.innerHTML = `
            <span class="insight-tag">${tag}</span>
            <h4 class="insight-title">${title}</h4>
            <p class="insight-desc">${descHTML}</p>
        `;
        insightsGrid.appendChild(card);
    }

    // 6. Setup Interactive Explorer
    function setupExplorer() {
        dimSelect.innerHTML = '';
        measureSelect.innerHTML = '';

        // Fill dimensions (Prefer strings, but allow all)
        columns.forEach(col => {
            const opt = document.createElement('option');
            opt.value = col; opt.textContent = col;
            dimSelect.appendChild(opt);
        });

        // Fill measures (Only numerics if possible, fallback to all)
        const measurePool = numericCols.length > 0 ? numericCols : columns;
        measurePool.forEach(col => {
            const opt = document.createElement('option');
            opt.value = col; opt.textContent = col;
            measureSelect.appendChild(opt);
        });

        // Event listeners
        const render = () => renderChart();
        dimSelect.addEventListener('change', render);
        measureSelect.addEventListener('change', render);
        aggSelect.addEventListener('change', render);

        // Initial Render
        setTimeout(renderChart, 100);
    }

    // 7. Render dynamic bar chart using purely CSS
    function renderChart() {
        const dim = dimSelect.value;
        const meas = measureSelect.value;
        const agg = aggSelect.value;
        
        if(!dim || !meas) return;

        let map = {};
        rawData.forEach(r => {
            let key = String(r[dim] || '').trim();
            if(!key) key = '(공란)';
            
            let valStr = String(r[meas] || '0').replace(/[^0-9.-]+/g, "");
            let val = parseFloat(valStr) || 0;
            
            if(!map[key]) map[key] = { sum: 0, count: 0 };
            map[key].sum += val;
            map[key].count++;
        });

        // Map to Array
        let result = Object.entries(map).map(([key, data]) => {
            let finalVal = 0;
            if(agg === 'sum') finalVal = data.sum;
            else if(agg === 'avg') finalVal = data.count > 0 ? (data.sum / data.count) : 0;
            else if(agg === 'count') finalVal = data.count;
            
            return { key, val: finalVal };
        });

        // Sort descending
        result.sort((a,b) => b.val - a.val);
        
        // Save full result for Excel export
        currentChartData = result.map(item => {
            let row = {};
            row[dim] = item.key;
            row[meas + (agg === 'sum' ? ' (합계)' : agg === 'avg' ? ' (평균)' : ' (건수)')] = item.val;
            return row;
        });

        const topResult = result.slice(0, 15); // UI shows top 15
        const maxVal = topResult.length > 0 ? topResult[0].val : 1;

        chartTitle.textContent = `[${dim}] 그룹별 [${meas}] ${agg==='sum'?'합계':agg==='avg'?'평균':'개수'} (Top ${topResult.length} 항목)`;

        barChartWrapper.innerHTML = '';
        
        if(topResult.length === 0) {
            barChartWrapper.innerHTML = '<p style="color:#94a3b8; text-align:center; padding: 2rem;">표시할 데이터가 없습니다.</p>';
            return;
        }

        topResult.forEach((item, index) => {
            const row = document.createElement('div');
            row.className = 'bar-row';
            row.style.animationDelay = `${index * 0.05}s`;
            
            // Calculate width percentage relative to max
            let widthPct = (item.val / maxVal) * 100;
            if(widthPct < 1 && item.val > 0) widthPct = 1;

            let formattedVal = agg === 'count' ? item.val.toLocaleString() + '건' : 
                               (item.val % 1 !== 0) ? item.val.toLocaleString(undefined, {minimumFractionDigits:1, maximumFractionDigits:2}) : item.val.toLocaleString();

            row.innerHTML = `
                <div class="bar-label" title="${item.key}">${item.key}</div>
                <div class="bar-track">
                    <div class="bar-fill" style="width: 0%"></div>
                    <span class="bar-value" style="opacity:0;">${formattedVal}</span>
                </div>
            `;
            
            barChartWrapper.appendChild(row);
            
            // Trigger animation after render
            setTimeout(() => {
                const fill = row.querySelector('.bar-fill');
                const valEl = row.querySelector('.bar-value');
                fill.style.width = widthPct + '%';
                valEl.style.opacity = '1';
                valEl.style.transition = 'opacity 0.6s 0.3s';
            }, 50);
        });
    }

    // 8. Excel Export functionality
    btnExportExcel?.addEventListener('click', () => {
        if(!currentChartData || currentChartData.length === 0) return alert('내보낼 차트 데이터가 없습니다.');
        try {
            const ws = XLSX.utils.json_to_sheet(currentChartData);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, "데이터 탐색 결과");
            
            const today = new Date().toISOString().slice(0, 10);
            XLSX.writeFile(wb, `인사이트대시보드_결과_${today}.xlsx`);
            showToast('엑셀 파일 다운로드가 완료되었습니다!');
        } catch(e) {
            alert('엑셀 생성 중 오류가 발생했습니다.');
            console.error(e);
        }
    });

    function showToast(msg) {
        const toast = document.getElementById('toast');
        toast.querySelector('.toast-body').textContent = msg;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
    }
});

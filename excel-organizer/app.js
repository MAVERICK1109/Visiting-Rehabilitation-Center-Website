document.addEventListener('DOMContentLoaded', () => {
    // 공통 보라색 체크 토스트 알림 함수
    function showSuccessToast(message) {
        const container = document.getElementById('toastContainer');
        if (!container) return;
        
        const toast = document.createElement('div');
        toast.className = 'toast show';
        toast.innerHTML = `
            <div class="toast-icon">✔</div>
            <div class="toast-text">${message}</div>
        `;
        container.appendChild(toast);
        
        // 3초 뒤 사라짐
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 400); // 애니메이션 대기
        }, 3000);
    }

    // DOM Elements
    const fileInput = document.getElementById('fileInput');
    const pasteInput = document.getElementById('pasteInput');
    const btnPasteData = document.getElementById('btnPasteData');
    const pasteArea = document.querySelector('.paste-area');
    
    const fileInfo = document.getElementById('fileInfo');
    const fileNameDisplay = document.getElementById('fileName');
    const btnResetFile = document.getElementById('btnResetFile');
    const dropArea = document.querySelector('.file-drop-area');

    const step1 = document.getElementById('step1');
    const modePivot = document.getElementById('modePivot');
    
    // Pivot UI
    const pivotRow = document.getElementById('pivotRow');
    const pivotVal = document.getElementById('pivotVal');
    const pivotAgg = document.getElementById('pivotAgg');
    const btnGeneratePivot = document.getElementById('btnGeneratePivot');
    const pivotResultSection = document.getElementById('pivotResultSection');
    const pivotResultBody = document.getElementById('pivotResultBody');
    const thPivotRow = document.getElementById('thPivotRow');
    const thPivotVal = document.getElementById('thPivotVal');
    const btnExportPivot = document.getElementById('btnExportPivot');

    // Drag and Drop 기능 제어용 변수
    let draggedItem = null;
    let dndGroupCounter = 1;

    let workbook = null;
    let excelData = []; 
    let pivotExportData = []; // 피벗 결과 엑셀용 배열

    // 파일 업로드 관련 디자인 인터랙션
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropArea.addEventListener(eventName, preventDefaults, false);
    });
    function preventDefaults(e) {
        e.preventDefault(); e.stopPropagation();
    }
    
    // 파일 업로드 핸들링
    fileInput.addEventListener('change', handleFile);
    
    btnResetFile.addEventListener('click', () => {
        fileInput.value = '';
        if(pasteInput) pasteInput.value = '';
        excelData = [];
        pivotExportData = [];
        toggleStep(step1, true);
        toggleStep(modePivot, false);
        toggleStep(pivotResultSection, false);
        dropArea.classList.remove('hidden');
        if(pasteArea) pasteArea.classList.remove('hidden');
        fileInfo.classList.add('hidden');
    });

    function handleFile(e) {
        const file = e.target.files[0];
        if (!file) return;

        fileNameDisplay.textContent = `📁 ${file.name}`;
        dropArea.classList.add('hidden');
        if(pasteArea) pasteArea.classList.add('hidden');
        fileInfo.classList.remove('hidden');

        const reader = new FileReader();
        reader.onload = function(e) {
            const data = new Uint8Array(e.target.result);
            try {
                // xlsx.js를 통해 파일 읽기
                workbook = XLSX.read(data, {type: 'array'});
                processExcel();
            } catch (err) {
                alert('엑셀 파일을 읽는 중 오류가 발생했습니다. 정상적인 엑셀 파일인지 확인해 주세요.');
                console.error(err);
                btnResetFile.click();
            }
        };
        reader.readAsArrayBuffer(file);
    }

    // 데이터 붙여넣기 처리 로직
    btnPasteData?.addEventListener('click', () => {
        const rawText = pasteInput.value.trim();
        if(!rawText) {
            alert('엑셀 데이터를 복사하여 빈칸에 붙여넣기(Ctrl+V) 해주세요!');
            return;
        }

        fileNameDisplay.textContent = `📋 클립보드에서 붙여넣은 데이터`;
        dropArea.classList.add('hidden');
        if(pasteArea) pasteArea.classList.add('hidden');
        fileInfo.classList.remove('hidden');

        try {
            // TSV/CSV 텍스트 공간으로 붙여넣어진 문자열을 SheetJS로 파싱
            workbook = XLSX.read(rawText, {type: 'string'});
            processExcel();
        } catch (err) {
            alert('텍스트 데이터를 처리하는 중 오류가 발생했습니다. 엑셀에서 표가 제대로 복사되었는지 확인해 주세요.');
            console.error(err);
            btnResetFile.click();
        }
    });

    // 엑셀 파싱 및 열(Column) 데이터 추출
    function processExcel() {
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        
        // 시트 데이터를 JSON 객체 배열로 변환
        const rawExcelData = XLSX.utils.sheet_to_json(worksheet, { defval: "" });
        
        if(rawExcelData.length === 0) {
            alert('입력된 데이터가 비어있습니다.');
            return;
        }

        // 텍스트 강제 복사붙여넣기에 자주 발생하는 헤더 개행문자(\r\n) 및 다중 공백 제거 처리
        excelData = rawExcelData.map(row => {
            let cleanRow = {};
            for(let key in row) {
                let cleanKey = String(key).replace(/[\r\n\t]+/g, '').trim();
                cleanRow[cleanKey] = row[key];
            }
            return cleanRow;
        });

        // 첫 번째 행을 기반으로 칼럼(헤더) 추출
        const headers = Object.keys(excelData[0]);
        
        pivotRow.innerHTML = '';
        pivotVal.innerHTML = '';
        
        headers.forEach(header => {
            // Pivot Row Select
            let opt2 = document.createElement('option');
            opt2.value = header; opt2.textContent = header;
            pivotRow.appendChild(opt2);
            
            // Pivot Val Select
            let opt3 = document.createElement('option');
            opt3.value = header; opt3.textContent = header;
            pivotVal.appendChild(opt3);
        });
        
        // Pivot 자동 기본 선택 (보통 두 번째/세 번째가 숫자일 확률이 높음)
        if (headers.length > 2) pivotVal.selectedIndex = 2; 
        else if (headers.length > 1) pivotVal.selectedIndex = 1;

        // 각종 섹션 노출
        toggleStep(modePivot, true);

        // 드래그 앤 드롭 아이템 초기화 로드
        updatePivotSourceItems();
        
        showSuccessToast('엑셀 데이터를 성공적으로 불러왔습니다!');
        
        setTimeout(() => modePivot.scrollIntoView({behavior: 'smooth', block: 'center'}), 100);
    }

    pivotRow.addEventListener('change', updatePivotSourceItems);

    // 유틸 함수
    function toggleStep(el, show) {
        if (show) el.classList.remove('hidden');
        else el.classList.add('hidden');
    }

    // Pivot 결과 엑셀 다운로드
    btnExportPivot?.addEventListener('click', () => {
        if(pivotExportData.length === 0) return;
        
        try {
            const ws = XLSX.utils.json_to_sheet(pivotExportData);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, "피벗 테이블 요약 집계");
            
            const today = new Date().toISOString().slice(0, 10);
            XLSX.writeFile(wb, `피벗요약결과_${today}.xlsx`);
            showSuccessToast('엑셀 파일 다운로드가 완료되었습니다!');
        } catch(e) {
            alert('엑셀 파일 생성 중 오류가 발생했습니다.');
            console.error(e);
        }
    });

    // --- Drag & Drop 구동 로직 작성 ---
    function updatePivotSourceItems() {
        const rowF = pivotRow.value;
        if (!rowF) return;

        const uniqueVals = new Set();
        excelData.forEach(row => {
            let val = row[rowF];
            val = (val === undefined || val === null || val === '') ? '(공란)' : String(val).trim();
            uniqueVals.add(val);
        });

        const unassignedContainer = document.getElementById('unassignedItems');
        if(!unassignedContainer) return;
        unassignedContainer.innerHTML = '';
        
        // 원본 롤이 바뀌면 기존 그룹 버킷들 비우기
        document.getElementById('groupBuckets').innerHTML = '';
        dndGroupCounter = 1;

        Array.from(uniqueVals).sort().forEach(val => {
            const div = document.createElement('div');
            div.className = 'dnd-item';
            div.draggable = true;
            div.textContent = val;
            div.dataset.value = val;

            div.addEventListener('dragstart', () => {
                draggedItem = div;
                setTimeout(() => div.classList.add('dragging'), 0);
            });
            div.addEventListener('dragend', () => {
                div.classList.remove('dragging');
                draggedItem = null;
            });
            unassignedContainer.appendChild(div);
        });
    }

    function setupBucketDnD(element) {
        element.addEventListener('dragover', e => {
            e.preventDefault();
            element.classList.add('drag-over');
        });
        element.addEventListener('dragleave', () => {
            element.classList.remove('drag-over');
        });
        element.addEventListener('drop', e => {
            e.preventDefault();
            element.classList.remove('drag-over');
            if(draggedItem) {
                const targetContainer = element.querySelector('.dnd-container');
                if(targetContainer) targetContainer.appendChild(draggedItem);
            }
        });
    }

    document.getElementById('addDndGroupBtn')?.addEventListener('click', () => {
        const bucket = document.createElement('div');
        bucket.className = 'dnd-bucket';
        bucket.innerHTML = `
            <div class="bucket-header">
                <input type="text" value="통합그룹 ${dndGroupCounter++}">
                <button class="remove-bucket-btn" title="이 폴더 해제하기">&times;</button>
            </div>
            <div class="dnd-container"></div>
        `;
        bucket.querySelector('.remove-bucket-btn').addEventListener('click', () => {
            const items = bucket.querySelectorAll('.dnd-item');
            const unassignedContainer = document.getElementById('unassignedItems');
            items.forEach(item => unassignedContainer.appendChild(item));
            bucket.remove();
        });
        setupBucketDnD(bucket);
        document.getElementById('groupBuckets').appendChild(bucket);
    });

    const sourceArea = document.querySelector('.dnd-source-area');
    if (sourceArea) setupBucketDnD(sourceArea);
    // --- /Drag & Drop ---

    // 6. 피벗 테이블 구동 로직
    btnGeneratePivot.addEventListener('click', () => {
        const rowF = pivotRow.value;
        const valF = pivotVal.value;
        const aggF = pivotAgg.value; // 'sum' or 'count'

        if (!rowF || !valF) return alert('그룹화할 기준과 계산할 값을 선택하세요.');

        // 시각적 드래그 앤 드롭 버킷에서 매핑 룰 추출
        const mappingRules = [];
        const buckets = document.querySelectorAll('#groupBuckets .dnd-bucket');
        buckets.forEach(bucket => {
            const alias = bucket.querySelector('input').value.trim();
            if (alias) {
                const items = bucket.querySelectorAll('.dnd-item');
                if (items.length > 0) {
                    const keywords = Array.from(items).map(item => item.dataset.value);
                    mappingRules.push({ alias, keywords });
                }
            }
        });

        const btnText = btnGeneratePivot.innerHTML;
        btnGeneratePivot.innerHTML = '테이블 재구성 중... ⏳';

        setTimeout(() => {
            const pivotMap = {};
            
            excelData.forEach(row => {
                let rawKey = row[rowF];
                rawKey = (rawKey === undefined || rawKey === null || rawKey === '') ? '(공란)' : String(rawKey).trim();
                
                // 매핑 룰 적용 파트: 텍스트 하나라도 포함되면 새이름으로 변환
                let finalKey = rawKey;
                for(let rule of mappingRules) {
                    if(rule.keywords.some(kw => rawKey.includes(kw))) {
                        finalKey = rule.alias;
                        break;
                    }
                }
                
                let cleanValStr = String(row[valF] || '0').replace(/[^0-9.-]+/g,"");
                let val = parseFloat(cleanValStr);
                if (isNaN(val)) val = 0;

                if (!pivotMap[finalKey]) {
                    pivotMap[finalKey] = { count: 0, sum: 0 };
                }
                pivotMap[finalKey].count++;
                pivotMap[finalKey].sum += val;
            });

            const results = Object.keys(pivotMap).map(k => {
                return {
                    name: k,
                    value: aggF === 'sum' ? pivotMap[k].sum : pivotMap[k].count
                };
            });

            results.sort((a,b) => b.value - a.value); // 높은순 정렬

            thPivotRow.textContent = rowF + " (항목)";
            thPivotVal.textContent = aggF === 'sum' ? valF + " (합산 총액)" : valF + " (건수 누적)";

            pivotResultBody.innerHTML = '';
            pivotExportData = []; // 매번 새롭게 비우기

            if (results.length === 0) {
                pivotResultBody.innerHTML = `<tr><td colspan="2" style="text-align:center;">데이터가 없습니다.</td></tr>`;
            } else {
                let grandTotal = 0;
                results.forEach(r => {
                    grandTotal += r.value;
                    const tr = document.createElement('tr');
                    tr.innerHTML = `
                        <td><strong>${r.name}</strong></td>
                        <td><strong style="color:var(--accent); font-size:1.2rem;">${r.value.toLocaleString()}</strong></td>
                    `;
                    pivotResultBody.appendChild(tr);

                    // 엑셀 저장용 데이터 구성
                    const exportRow = {};
                    exportRow[thPivotRow.textContent] = r.name;
                    exportRow[thPivotVal.textContent] = r.value;
                    pivotExportData.push(exportRow);
                });
                
                // Total Row
                const trTotal = document.createElement('tr');
                trTotal.innerHTML = `
                    <td style="background:#e0e7ff; color:#312e81; font-size: 1.1rem;"><strong>전체 합계</strong></td>
                    <td style="background:#e0e7ff;"><strong style="color:#4f46e5; font-size:1.4rem;">${grandTotal.toLocaleString()}</strong></td>
                `;
                pivotResultBody.appendChild(trTotal);

                // 엑셀 용 전체 합계 저장
                const exportTotal = {};
                exportTotal[thPivotRow.textContent] = "전체 합계";
                exportTotal[thPivotVal.textContent] = grandTotal;
                pivotExportData.push({}); // 한칸 공백
                pivotExportData.push(exportTotal);
            }

            toggleStep(pivotResultSection, true);
            setTimeout(() => pivotResultSection.scrollIntoView({behavior: 'smooth', block: 'start'}), 100);
            
            btnGeneratePivot.innerHTML = btnText;
            showSuccessToast('피벗 테이블 그룹화가 완벽하게 처리되었습니다!');
        }, 100);
    });

});

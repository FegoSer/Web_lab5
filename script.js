document.addEventListener('DOMContentLoaded', () => {

    const block1 = document.querySelector('.block1');
    const block6 = document.querySelector('.block6');

    if (block1 && block6) {
        const tempContent = block1.innerHTML;
        block1.innerHTML = block6.innerHTML;
        block6.innerHTML = tempContent;
    }

    function calculateRhombusArea(d1, d2) {
        return (d1 * d2) / 2;
    }

    const d1 = 10;
    const d2 = 25;
    const area = calculateRhombusArea(d1, d2);

    const rhombusResultDiv = document.getElementById('rhombus-result');
    if (rhombusResultDiv) {
        rhombusResultDiv.innerHTML = `<p>Площа ромба (d1=${d1}, d2=${d2}) = ${area}</p>`;
    }

    const triangleContainer = document.getElementById('triangle-container');

    function setCookie(name, value, days) {
        let expires = "";
        if (days) {
            const date = new Date();
            date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
            expires = "; expires=" + date.toUTCString();
        }
        document.cookie = name + "=" + (value || "") + expires + "; path=/";
    }

    function getCookie(name) {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        for(let i=0;i < ca.length;i++) {
            let c = ca[i];
            while (c.charAt(0)==' ') c = c.substring(1,c.length);
            if (c.indexOf(nameEQ) == 0) return c.substring(nameEQ.length,c.length);
        }
        return null;
    }

    function deleteCookie(name) {
        document.cookie = name+'=; Max-Age=-99999999; path=/';
    }
    const savedResult = getCookie("triangleResult");

    if (savedResult) {
        const shouldDelete = confirm(`Інформація з cookies: ${savedResult}\nНатисніть ОК, щоб видалити cookie, або Скасувати, щоб залишити.`);
        
        if (shouldDelete) {
            deleteCookie("triangleResult");
            alert("Cookies видалено. Сторінка перезавантажиться.");
            location.reload();
        } else {
            alert("Cookies наявні. Для роботи форми потрібно перезавантажити сторінку (і видалити cookies).");
            if (triangleContainer) triangleContainer.classList.add('hidden');
        }
    } else {
        if (triangleContainer) {
            triangleContainer.innerHTML = `
                <hr>
                <h4>Перевірка трикутника</h4>
                <input type="number" id="sideA" placeholder="Сторона A" style="width: 60px;">
                <input type="number" id="sideB" placeholder="Сторона B" style="width: 60px;">
                <input type="number" id="sideC" placeholder="Сторона C" style="width: 60px;">
                <button id="calcTriangle">Перевірити</button>
            `;

            document.getElementById('calcTriangle').addEventListener('click', () => {
                const a = parseFloat(document.getElementById('sideA').value);
                const b = parseFloat(document.getElementById('sideB').value);
                const c = parseFloat(document.getElementById('sideC').value);

                if (isNaN(a) || isNaN(b) || isNaN(c)) {
                    alert("Введіть коректні числа");
                    return;
                }

                const isTriangle = (a + b > c) && (a + c > b) && (b + c > a);
                const resultText = isTriangle ? "Можна побудувати трикутник" : "Не можна побудувати трикутник";
                
                alert(resultText);
                setCookie("triangleResult", resultText, 1);
                location.reload();
            });
        }
    }

    const block2 = document.querySelector('.block2');
    const italicKey = 'block2_italic_mode';

    const savedItalicMode = localStorage.getItem(italicKey);
    const radios = document.querySelectorAll('input[name="italicWithMouse"]');

    if (savedItalicMode === 'true') {
        document.querySelector('input[name="italicWithMouse"][value="on"]').checked = true;
    } else {
        document.querySelector('input[name="italicWithMouse"][value="off"]').checked = true;
    }

    block2.addEventListener('mouseover', () => {
        const isModeOn = document.querySelector('input[name="italicWithMouse"][value="on"]').checked;
        if (isModeOn) {
            block2.style.fontStyle = 'italic';
        }
    });

    block2.addEventListener('mouseout', () => {
        block2.style.fontStyle = 'normal';
    });

    radios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            const isEnabled = (e.target.value === 'on');
            localStorage.setItem(italicKey, isEnabled);
        });
    });

    const allBlocks = document.querySelectorAll('.block');

    allBlocks.forEach((block, index) => {
        const storageKey = `block_${index + 1}_list`; 

        const savedListHtml = localStorage.getItem(storageKey);
        if (savedListHtml) {
            block.innerHTML = savedListHtml;
            addDeleteEvent(block, storageKey);
            return;
        }

        block.addEventListener('click', (e) => {
            if (e.target.classList.contains('list-trigger')) {
                e.preventDefault();

                if (block.querySelector('.list-creation-form')) return;
                const formHTML = `
                    <div class="list-creation-form">
                        <h5>Додати пункти до списку</h5>
                        <input type="text" class="item-input" placeholder="Текст пункту">
                        <button class="add-btn">Додати</button>
                        <ol class="zebra-list preview-list"></ol>
                        <button class="save-list-btn">Зберегти список</button>
                    </div>
                `;
                e.target.insertAdjacentHTML('afterend', formHTML);

                const form = block.querySelector('.list-creation-form');
                const input = form.querySelector('.item-input');
                const list = form.querySelector('.preview-list');

                form.querySelector('.add-btn').addEventListener('click', () => {
                    if (input.value.trim()) {
                        const li = document.createElement('li');
                        li.textContent = input.value;
                        list.appendChild(li);
                        input.value = '';
                    }
                });

                form.querySelector('.save-list-btn').addEventListener('click', () => {
                    if (list.children.length === 0) return alert("Список порожній!");

                    const finalHtml = `
                        <h3>Збережений список:</h3>
                        <ol class="zebra-list">
                            ${list.innerHTML}
                        </ol>
                        <button class="delete-list-btn">Видалити список (очистити LocalStorage)</button>
                    `;

                    localStorage.setItem(storageKey, finalHtml);
                    block.innerHTML = finalHtml;

                    addDeleteEvent(block, storageKey);
                });
            }
        });
    });
    function addDeleteEvent(blockElement, key) {
        const btn = blockElement.querySelector('.delete-list-btn');
        if (btn) {
            btn.addEventListener('click', () => {
                localStorage.removeItem(key);
                location.reload();
            });
        }
    }
});
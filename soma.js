document.addEventListener('DOMContentLoaded', () => {
    const elA = document.getElementById('a');
    const elB = document.getElementById('b');
    const btnAB = document.getElementById('btn-somar-ab');
    const elN = document.getElementById('nValue');
    const btnN = document.getElementById('btn-somar-n');
    const elList = document.getElementById('listValue');
    const btnList = document.getElementById('btn-somar-list');
    const out = document.getElementById('resultado');

    function showResult(text){
        out.textContent = text;
    }

    function sumTwo(a,b){
        return Number(a) + Number(b);
    }

    function sumToN(n){
        n = Number(n);
        if(!Number.isFinite(n) || n <= 0) return 0;
        // Gauss formula for sum 1..n
        return n * (n + 1) / 2;
    }

    function sumList(str){
        if(!str) return 0;
        const parts = str.split(',').map(s => s.trim()).filter(Boolean);
        const nums = parts.map(x => Number(x)).filter(v => Number.isFinite(v));
        return nums.reduce((s,v)=>s+v,0);
    }

    btnAB.addEventListener('click', () => {
        const a = elA.value || 0;
        const b = elB.value || 0;
        const res = sumTwo(a,b);
        showResult(`Resultado: ${res}`);
    });

    btnN.addEventListener('click', () => {
        const n = elN.value;
        const res = sumToN(n);
        showResult(`Resultado (1..${n}): ${res}`);
    });

    btnList.addEventListener('click', () => {
        const txt = elList.value;
        const res = sumList(txt);
        showResult(`Resultado: ${res}`);
    });
});

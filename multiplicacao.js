document.addEventListener('DOMContentLoaded', function(){
    const form = document.getElementById('mul-form');
    const a = document.getElementById('a');
    const b = document.getElementById('b');
    const result = document.getElementById('result');
    const clearBtn = document.getElementById('clear');

    function show(text, isError){
        result.textContent = text;
        result.classList.toggle('error', !!isError);
    }

    form.addEventListener('submit', function(e){
        e.preventDefault();
        const va = parseFloat(a.value);
        const vb = parseFloat(b.value);

        if(!isFinite(va) || !isFinite(vb)){
            show('Entrada inválida — insira números válidos.', true);
            return;
        }

        const prod = va * vb;
        // exibir com precisão razoável
        const formatted = Number.isInteger(prod) ? prod : prod.toPrecision(12).replace(/(?:\.0+|(?<=(\.[0-9]*?))0+)$/,'');
        show(`${va} × ${vb} = ${formatted}`);
    });

    clearBtn.addEventListener('click', function(){
        a.value = '';
        b.value = '';
        show('—');
        a.focus();
    });
});

function resolver() {
    const tipo = document.getElementById('tipo').value;
    const input = document.getElementById('funcion').value.trim();
    const resultadoDiv = document.getElementById('resultado');

    if (!input) {
        resultadoDiv.innerHTML = '<div class="step">Escribe una función. Ej: x^3 + cos(x)</div>';
        return;
    }

    try {
        let html = '';

        if (tipo === 'def') {
            let partes = input.split(',');
            if (partes.length!== 3) throw 'Para definida usa: funcion, a, b. Ej: x^2, 0, 1';
            let funcion = partes[0].trim();
            let a = partes[1].trim();
            let b = partes[2].trim();

            let integral = nerdamer(`defint(${funcion}, ${a}, ${b}, x)`);
            let antiderivada = nerdamer(`integrate(${funcion}, x)`);

            html = `
                <div class="step"><b>Paso 1:</b> Integral definida<br>$\\int_{${a}}^{${b}} ${funcion} \\,dx$</div>
                <div class="step"><b>Paso 2:</b> Antiderivada: $${antiderivada.toTeX()}$</div>
                <div class="step"><b>Paso 3:</b> Evaluar F(${b}) - F(${a})</div>
                <div class="step"><b>Resultado:</b> $${integral.toTeX()}$</div>
            `;
        } else {
            let integral = nerdamer(`integrate(${input}, x)`);

            html = `
                <div class="step"><b>Paso 1:</b> Integral a resolver<br>$\\int ${input} \\,dx$</div>
                <div class="step"><b>Paso 2:</b> Aplicar reglas de integración</div>
                <div class="step"><b>Resultado:</b> $${integral.toTeX()} + C$</div>
            `;
        }

        resultadoDiv.innerHTML = html;
        MathJax.typesetPromise();

    } catch (error) {
        resultadoDiv.innerHTML = `<div class="step">Error: ${error}. Usa * para multiplicar. Ej: 3*x^2, sin(x), e^x, log(x)</div>`;
    }
}

// Cargar tema guardado
const theme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', theme);
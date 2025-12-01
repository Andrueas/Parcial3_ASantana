(function() {
    'use strict';

    document.addEventListener("DOMContentLoaded", () => {        
        const form1 = document.getElementById("problema1-form");
        if (form1) {
            form1.addEventListener('submit', problema1CalcularNota);
        }

        const form2 = document.getElementById("problema2-form");
        if (form2) {
            form2.addEventListener('submit', problema2GenerarMatriz);
        }

        const form3 = document.getElementById("problema3-form");
        if (form3) {
            form3.addEventListener('submit', problema3AnalizarCifras);
        }
    });
    // PROBLEMA 1: NOTA MÍNIMA EN EXAMEN FINAL //

    function calcularExamenFinalMinimo(p1, p2, p3) {
        const pesoParciales = 0.60;
        const pesoExamenFinal = 0.40;
        const promedioParciales = (p1 + p2 + p3) / 3;
        
        let htmlOutput = '<h2>Resultados de Nota Mínima</h2><ul class="list-group">';

        const notasObjetivo = [
            { letra: 'A', min: 91 },
            { letra: 'B', min: 81 },
            { letra: 'C', min: 71 },
            { letra: 'D', min: 61 }
        ];

        notasObjetivo.forEach(objetivo => {
            const notaFinalMinima = (objetivo.min - (promedioParciales * pesoParciales)) / pesoExamenFinal;
            
            let mensaje;
            if (notaFinalMinima <= 0) {
                mensaje = `<span class="text-success"> Ya es posible obtener ${objetivo.letra} (mínimo ${objetivo.min}%) sin hacer el final.</span>`;
            } else if (notaFinalMinima > 100) {
                mensaje = `<span class="text-danger">Es imposible obtener ${objetivo.letra} (mínimo ${objetivo.min}%) incluso con 100% en el final.</span>`;
            } else {
                mensaje = `Para obtener ${objetivo.letra} (mínimo ${objetivo.min}%), necesita = ${notaFinalMinima.toFixed(2)}% para el Examen Final.`;
            }

            htmlOutput += `<li class="list-group-item">${mensaje}</li>`;
        });
        
        htmlOutput += '</ul>';
        return htmlOutput;
    }

    function problema1CalcularNota(e) {
        e.preventDefault(); 
        const resultadoElement = document.getElementById("resultado1");
        
        const p1 = parseFloat(document.getElementById('p1').value);
        const p2 = parseFloat(document.getElementById('p2').value);
        const p3 = parseFloat(document.getElementById('p3').value);

        if (isNaN(p1) || isNaN(p2) || isNaN(p3) || p1 < 0 || p2 < 0 || p3 < 0 || p1 > 100 || p2 > 100 || p3 > 100) {
            resultadoElement.innerHTML = '<div class="alert alert-danger">Ingrese notas válidas entre 0 y 100.</div>';
            return;
        }

        const resultados = calcularExamenFinalMinimo(p1, p2, p3);
        resultadoElement.innerHTML = resultados;
    }

    //  PROBLEMA 2: GENERACIÓN Y SUMA DE MATRIZ CUADRADA //
    function generarMatriz(N) {
        const matriz = [];
        let sumaEsquinas = 0;
        
        const randomVal = () => Math.floor(Math.random() * 100) + 1;
        
        for (let i = 0; i < N; i++) {
            matriz[i] = new Array(N).fill(0);
        }
        
        const nMenosUno = N - 1;
        
        matriz[0][0] = randomVal(); 
        sumaEsquinas += matriz[0][0];

        matriz[0][nMenosUno] = randomVal(); 
        sumaEsquinas += matriz[0][nMenosUno];

        matriz[nMenosUno][0] = randomVal(); 
        sumaEsquinas += matriz[nMenosUno][0];

        matriz[nMenosUno][nMenosUno] = randomVal(); 
        sumaEsquinas += matriz[nMenosUno][nMenosUno];

        return { matriz, sumaEsquinas };
    }

    function problema2GenerarMatriz(e) {
        e.preventDefault();
        const resultadoElement = document.getElementById("resultado2");
        
        const N = parseInt(document.getElementById('Nfilas').value);
        
        if (isNaN(N) || N < 2 || N > 10) { 
            resultadoElement.innerHTML = '<div class="alert alert-danger">Ingrese un tamaño (N) válido entre 2 y 10.</div>';
            return;
        }
        
        const { matriz, sumaEsquinas } = generarMatriz(N);
        
        let htmlOutput = `<h4>Matriz ${N}x${N} Generada:</h4>`;
        htmlOutput += '<table class="table table-bordered table-sm w-auto">';
        
        const nMenosUno = N - 1;

        for (let i = 0; i < N; i++) {
            htmlOutput += '<tr>';
            for (let j = 0; j < N; j++) {
                // Chequeo de esquina: (0,0), (0, N-1), (N-1, 0), (N-1, N-1)
                const isCorner = (i === 0 && j === 0) || (i === 0 && j === nMenosUno) ||
                            (i === nMenosUno && j === 0) || (i === nMenosUno && j === nMenosUno);
                
                const style = isCorner ? 'font-weight: bold; background-color: #d1ecf1;' : '';
                
                htmlOutput += `<td style="${style}">${matriz[i][j]}</td>`;
            }
            htmlOutput += '</tr>';
        }
        htmlOutput += '</table>';
        
        htmlOutput += `<h3 class="mt-3">La suma de las esquinas es: <span class="text-success">${sumaEsquinas}</span></h3>`;

        resultadoElement.innerHTML = htmlOutput;
    }

    // PROBLEMA 3: ANÁLISIS DE CIFRAS PARES/IMPARES //
    function chequearCifras(numero, esPar) {
        const numStr = String(Math.abs(numero)); 
        
        for (let i = 0; i < numStr.length; i++) {
            const digito = parseInt(numStr[i]);
            const digitoEsPar = digito % 2 === 0;

            if (esPar) {
                if (!digitoEsPar) {
                    return false; 
                }
            } else {
                if (digitoEsPar) {
                    return false; 
                }
            }
        }
        return true;
    }

    function problema3AnalizarCifras(e) {
        e.preventDefault();
        const resultadoElement = document.getElementById("resultado3");
        
        const num1 = document.getElementById('num1').value;
        const num2 = document.getElementById('num2').value;
        
        const num1Int = parseInt(num1);
        const num2Int = parseInt(num2);

        if (isNaN(num1Int) || isNaN(num2Int)) {
            resultadoElement.innerHTML = '<div class="alert alert-danger">Ingrese dos números enteros válidos.</div>';
            return;
        }

        const soloPares = chequearCifras(num1Int, true); 
        const soloImpares = chequearCifras(num2Int, false); 

        let mensaje1, mensaje2;

        if (soloPares) {
            mensaje1 = `El número ${num1Int} <span class="text-success">SÍ</span> está formado únicamente por cifras pares.`;
        } else {
            mensaje1 = `El número ${num1Int} <span class="text-danger">NO</span> está formado únicamente por cifras pares.`;
        }

        if (soloImpares) {
            mensaje2 = `El número ${num2Int} <span class="text-success">SÍ</span> está formado exclusivamente por cifras impares.`;
        } else {
            mensaje2 = `El número ${num2Int} <span class="text-danger">NO</span> está formado exclusivamente por cifras impares.`;
        }
        
        resultadoElement.innerHTML = `<div class="mt-3"><p>${mensaje1}</p><p>${mensaje2}</p></div>`;
    }

})();
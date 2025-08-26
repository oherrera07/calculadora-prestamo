function limpiar() {
    document.getElementById('loan-form').reset();
}

function calcularLibres() {

    credito = document.getElementById('credito').value.replace(/,/g, '');
    honorarios = document.getElementById('honorarios').value.replace(/,/g, '');
    montoRecibir = document.getElementById('monto-recibir');


    montoRecibir.value = parseFloat(credito - honorarios);
    formatearNumero(montoRecibir);

}

function calcularPt1(){

    pm1 = document.getElementById('pagos-mensuales1').value.replace(/,/g, '');
    mm1 = document.getElementById('monto-mensualidad1').value.replace(/,/g, '');
    pt1 = document.getElementById('pago-total1');

    pt1.value = parseFloat(pm1 * mm1);
    formatearNumero(pt1);

}
function calcularPt2(){

    pm2 = document.getElementById('pagos-mensuales2').value.replace(/,/g, '');
    mm2 = document.getElementById('monto-mensualidad2').value.replace(/,/g, '');
    pt2 = document.getElementById('pago-total2');

    pt2.value = parseFloat(pm2 * mm2);
    formatearNumero(pt2);

}
function calcularPt3(){

    pm3 = document.getElementById('num-aportaciones').value.replace(/,/g, '');
    mm3 = document.getElementById('monto-aportacion').value.replace(/,/g, '');
    pt3 = document.getElementById('total-aportaciones');

    pt3.value = parseFloat(pm3 * mm3);
    formatearNumero(pt3);

}

function formatearNumero(input) {

    let valor = input.value.replace(/,/g, '');

    // Intentamos convertir a número
    let numero = parseFloat(valor);

    if (!isNaN(numero)) {
        // Formateamos con 2 decimales fijos y separadores de miles
        input.value = numero.toLocaleString('es-MX', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    } else {
        input.value = "";
    }

}

function generarPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const div = document.getElementById('impresion');

    html2canvas(div, { scale: 2 }).then(canvas => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');

        const imgProps = pdf.getImageProperties(imgData);
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;

        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);

        const pdfUrl = pdf.output('bloburl');
        window.open(pdfUrl, '_blank');


    })
}
/* ==========================================================
   Formulario de pre-diagnóstico
   Arma un mensaje de WhatsApp con los datos del camión para que
   el taller sepa la falla antes de que llegue la unidad.
   No guarda nada: todo se queda en el navegador del cliente.
   ========================================================== */
(function () {
  'use strict';

  var form = document.getElementById('form-prediagnostico');
  if (!form) return;

  var TELEFONOS = {
    agustin: '522761332394',
    ignacio: '522761024913'
  };

  var aviso = document.getElementById('pre-aviso');

  function valor(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : '';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var motor = valor('pre-motor');
    var falla = valor('pre-falla');

    if (!motor || !falla) {
      aviso.textContent = 'Elige el motor y la falla para continuar.';
      aviso.hidden = false;
      return;
    }
    aviso.hidden = true;

    var lineas = ['Hola, quiero un pre-diagnóstico para mi camión.', ''];
    var nombre = valor('pre-nombre');
    if (nombre) lineas.push('Nombre: ' + nombre);
    lineas.push('Motor: ' + motor);
    var unidad = valor('pre-unidad');
    if (unidad) lineas.push('Camión (marca, modelo y año): ' + unidad);
    lineas.push('Falla: ' + falla);
    var codigo = valor('pre-codigo');
    if (codigo) lineas.push('Código de falla: ' + codigo);
    var detalle = valor('pre-detalle');
    if (detalle) lineas.push('Detalles: ' + detalle);

    var destino = TELEFONOS[valor('pre-quien')] || TELEFONOS.agustin;
    var url = 'https://wa.me/' + destino + '?text=' + encodeURIComponent(lineas.join('\n'));
    window.open(url, '_blank', 'noopener');
  });
})();

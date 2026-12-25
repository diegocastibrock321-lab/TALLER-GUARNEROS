/* ==========================================================
   Buscador de códigos de falla SPN / FMI
   - SPN = qué componente o sensor tiene el problema
   - FMI = qué tipo de falla es
   Los nombres siguen el estándar SAE J1939. Es una guía
   orientativa: siempre hay que confirmar con el escáner.
   ========================================================== */
(function () {
  'use strict';

  /* ---- SPN: componente y qué revisar ---- */
  var SPN = {
    84:   { n: 'Velocidad del vehículo', r: ['Sensor de velocidad y su conector', 'Arnés (cables) hacia la ECM', 'Engrane o rueda fónica del sensor'] },
    91:   { n: 'Posición del pedal del acelerador', r: ['Sensor del pedal y su conector', 'Arnés del pedal', 'Que el pedal se mueva sin atorarse'] },
    94:   { n: 'Presión de combustible (alimentación)', r: ['Nivel de combustible en el tanque', 'Filtros de combustible (posiblemente tapados)', 'Bomba de alimentación', 'Fugas o entrada de aire en las mangueras'] },
    97:   { n: 'Agua en el combustible', r: ['Drenar el separador de agua', 'Cambiar filtros de combustible', 'Revisar la calidad del diésel del tanque'] },
    98:   { n: 'Nivel de aceite del motor', r: ['Nivel de aceite con la bayoneta', 'Sensor de nivel y su conector'] },
    100:  { n: 'Presión de aceite del motor', r: ['Nivel de aceite', 'Filtro de aceite', 'Bomba de aceite', 'Sensor de presión de aceite y su conector'] },
    102:  { n: 'Presión del múltiple de admisión (turbo / boost)', r: ['Fugas en mangueras y abrazaderas de aire', 'Turbo y su actuador', 'Filtro de aire', 'Sensor de presión'] },
    105:  { n: 'Temperatura del múltiple de admisión', r: ['Intercooler (que no esté tapado ni tenga fugas)', 'Sensor de temperatura y su conector'] },
    108:  { n: 'Presión barométrica', r: ['Sensor barométrico y su conector'] },
    110:  { n: 'Temperatura del refrigerante', r: ['Nivel de refrigerante', 'Termostato', 'Ventilador y banda', 'Radiador (limpio por fuera y por dentro)', 'Bomba de agua', 'Sensor de temperatura'] },
    111:  { n: 'Nivel de refrigerante', r: ['Nivel en el depósito', 'Fugas en mangueras y radiador', 'Tapón del radiador', 'Sensor de nivel'] },
    157:  { n: 'Presión del riel de inyección (alta presión)', r: ['Filtros de combustible', 'Bomba de alta presión', 'Fugas de combustible', 'Sensor de presión del riel'] },
    158:  { n: 'Voltaje de la batería (con llave)', r: ['Estado de las baterías', 'Alternador', 'Cables y bornes (sulfatados o flojos)'] },
    168:  { n: 'Voltaje de la batería', r: ['Estado de las baterías', 'Alternador', 'Cables y bornes (sulfatados o flojos)'] },
    171:  { n: 'Temperatura ambiente', r: ['Sensor de temperatura ambiente y su conector'] },
    172:  { n: 'Temperatura del aire de entrada', r: ['Sensor de temperatura y su conector', 'Filtro y ducto de admisión'] },
    174:  { n: 'Temperatura del combustible', r: ['Sensor de temperatura de combustible', 'Conector y arnés'] },
    175:  { n: 'Temperatura del aceite del motor', r: ['Nivel y estado del aceite', 'Enfriador de aceite', 'Sensor de temperatura'] },
    190:  { n: 'Velocidad del motor (RPM)', r: ['Sensor de posición del cigüeñal', 'Sensor del árbol de levas', 'Conectores y arnés de los sensores'] },
    411:  { n: 'Presión diferencial de la válvula EGR', r: ['Válvula EGR (puede estar sucia o pegada)', 'Sensor de presión diferencial', 'Mangueras o tubos del sensor'] },
    412:  { n: 'Temperatura del gas EGR', r: ['Enfriador EGR', 'Sensor de temperatura', 'Flujo de refrigerante al enfriador'] },
    629:  { n: 'Computadora del motor (ECM)', r: ['Voltaje de alimentación de la ECM', 'Conectores de la ECM (humedad o pines flojos)', 'Si el problema sigue, puede requerir reprogramar o cambiar la ECM'] },
    636:  { n: 'Sensor de posición del cigüeñal', r: ['Sensor y su conector', 'Distancia del sensor a la rueda fónica', 'Arnés del sensor'] },
    637:  { n: 'Sensor de sincronía / árbol de levas', r: ['Sensor y su conector', 'Distancia del sensor a la rueda fónica', 'Arnés del sensor'] },
    639:  { n: 'Red de datos J1939 (comunicación)', r: ['Cables de datos (trenzados) y conectores', 'Resistencias terminales de la red', 'Otros módulos conectados a la red'] },
    723:  { n: 'Sensor de velocidad del motor #2 (árbol de levas)', r: ['Sensor y su conector', 'Distancia del sensor a la rueda fónica', 'Arnés del sensor'] },
    1127: { n: 'Presión del turbo (boost)', r: ['Fugas en mangueras de aire', 'Turbo y su actuador', 'Intercooler', 'Sensor de presión'] },
    1209: { n: 'Presión de los gases de escape', r: ['Sistema de escape (que no esté obstruido)', 'Filtro DPF', 'Sensor de presión y sus mangueras'] },
    1761: { n: 'Nivel del líquido DEF (urea)', r: ['Nivel del tanque de DEF', 'Sensor de nivel del tanque', 'Calidad del DEF'] },
    3031: { n: 'Temperatura del tanque de DEF (urea)', r: ['Sensor de temperatura del tanque', 'Calefacción del tanque de DEF'] },
    3216: { n: 'Sensor de NOx (entrada del postratamiento)', r: ['Sensor de NOx y su conector', 'Arnés del sensor', 'Fugas en el escape antes del sensor'] },
    3226: { n: 'Sensor de NOx (salida del postratamiento)', r: ['Sensor de NOx y su conector', 'Arnés del sensor', 'Fugas en el escape'] },
    3242: { n: 'Temperatura de entrada del filtro DPF', r: ['Sensor de temperatura y su conector', 'Sistema de escape'] },
    3246: { n: 'Temperatura de salida del filtro DPF', r: ['Sensor de temperatura y su conector', 'Sistema de escape'] },
    3251: { n: 'Presión diferencial del filtro DPF', r: ['Filtro DPF (puede estar tapado)', 'Sensor de presión diferencial', 'Mangueras del sensor (tapadas o rotas)'] },
    4364: { n: 'Eficiencia del catalizador SCR', r: ['Calidad y nivel del DEF (urea)', 'Inyector de DEF', 'Catalizador SCR', 'Sensores de NOx'] }
  };

  /* ---- FMI: tipo de falla ----
     tipo: electrico | valor | comunicacion | mecanico | otro
     gravedad: alta | media | baja | info                       */
  var FMI = {
    0:  { n: 'Valor por ENCIMA del rango normal (más grave)', tipo: 'valor', g: 'alta' },
    1:  { n: 'Valor por DEBAJO del rango normal (más grave)', tipo: 'valor', g: 'alta' },
    2:  { n: 'Dato errático, intermitente o incorrecto', tipo: 'electrico', g: 'media' },
    3:  { n: 'Voltaje alto o corto a positivo', tipo: 'electrico', g: 'media' },
    4:  { n: 'Voltaje bajo o corto a tierra', tipo: 'electrico', g: 'media' },
    5:  { n: 'Corriente baja o circuito abierto', tipo: 'electrico', g: 'media' },
    6:  { n: 'Corriente alta o circuito a tierra', tipo: 'electrico', g: 'media' },
    7:  { n: 'Sistema mecánico no responde o está desajustado', tipo: 'mecanico', g: 'alta' },
    8:  { n: 'Frecuencia o pulso anormal', tipo: 'electrico', g: 'media' },
    9:  { n: 'Tasa de actualización anormal', tipo: 'comunicacion', g: 'media' },
    10: { n: 'Cambio demasiado rápido en la lectura', tipo: 'electrico', g: 'media' },
    11: { n: 'Causa raíz desconocida', tipo: 'otro', g: 'media' },
    12: { n: 'Dispositivo o componente defectuoso', tipo: 'otro', g: 'media' },
    13: { n: 'Fuera de calibración', tipo: 'otro', g: 'media' },
    14: { n: 'Instrucciones especiales', tipo: 'otro', g: 'info' },
    15: { n: 'Valor por ENCIMA de lo normal (menos grave)', tipo: 'valor', g: 'baja' },
    16: { n: 'Valor por ENCIMA de lo normal (gravedad moderada)', tipo: 'valor', g: 'media' },
    17: { n: 'Valor por DEBAJO de lo normal (menos grave)', tipo: 'valor', g: 'baja' },
    18: { n: 'Valor por DEBAJO de lo normal (gravedad moderada)', tipo: 'valor', g: 'media' },
    19: { n: 'Datos de red recibidos con error', tipo: 'comunicacion', g: 'media' },
    31: { n: 'La condición existe', tipo: 'otro', g: 'info' }
  };

  /* Qué sugiere el tipo de falla (FMI) */
  var CONSEJO_TIPO = {
    valor: 'Primero revisa si la condición es real (por ejemplo, de verdad hay poca presión o mucha temperatura). Si todo está normal, el sensor o su cableado pueden estar fallando.',
    electrico: 'Suele ser un problema eléctrico: revisa el conector del sensor (humedad, pines flojos o sulfatados), el arnés (cables rotos o pelados) y el propio sensor.',
    comunicacion: 'Suele ser un problema de comunicación: revisa cables de datos, conectores y que los módulos conectados a la red funcionen.',
    mecanico: 'Puede ser una pieza mecánica atorada o desajustada: revisa que el componente se mueva libremente y esté bien ajustado.',
    otro: 'Se necesita un escáner para ver más detalles del código y confirmar la causa.'
  };

  var ETIQUETA_G = {
    alta: 'Gravedad alta',
    media: 'Gravedad media',
    baja: 'Gravedad baja',
    info: 'Informativo'
  };

  /* SPN + FMI donde conviene detener el camión de inmediato */
  var DETENER = { 100: [0, 1, 17, 18], 110: [0, 15, 16], 111: [1, 17, 18] };
  function debeDetener(spn, fmi) {
    var lista = DETENER[spn];
    return !!lista && lista.indexOf(fmi) !== -1;
  }

  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---- Elementos de la página ---- */
  var form = document.getElementById('form-codigo');
  if (!form) return;
  var inCodigo = document.getElementById('in-codigo');
  var salida = document.getElementById('resultado-codigo');

  /* Lee el código como lo escriba el usuario:
     "100/1", "100-1", "100 1", "SPN 100 FMI 1", "SPN100 FMI1"... */
  function leerCodigo(texto) {
    var m = String(texto).match(/(\d+)\D+(\d+)/);
    if (!m) return null;
    return { spn: parseInt(m[1], 10), fmi: parseInt(m[2], 10) };
  }

  function error(mensaje) {
    salida.innerHTML = '<p class="aviso">' + mensaje + '</p>';
    salida.hidden = false;
  }

  function mostrar(spn, fmi) {
    var s = SPN[spn];
    var f = FMI[fmi];
    var html = '<h3>SPN ' + spn + ' / FMI ' + fmi + '</h3>';

    if (debeDetener(spn, fmi)) {
      html += '<p class="aviso aviso--rojo"><strong>Atención:</strong> con este código es mejor <strong>detener el camión en un lugar seguro</strong> y apagar el motor. Seguir manejando puede dañar el motor.</p>';
    }

    html += '<p class="res__linea"><strong>Componente (SPN):</strong> ' + (s ? esc(s.n) : 'Este SPN no está en nuestra lista todavía.') + '</p>';
    html += '<p class="res__linea"><strong>Tipo de falla (FMI):</strong> ' + esc(f.n) + '</p>';
    html += '<p><span class="etiqueta etiqueta--' + f.g + '">' + ETIQUETA_G[f.g] + '</span></p>';

    html += '<h4>Qué revisar primero</h4><ul>';
    html += '<li>' + esc(CONSEJO_TIPO[f.tipo]) + '</li>';
    if (s) {
      s.r.forEach(function (item) { html += '<li>' + esc(item) + '</li>'; });
    }
    html += '</ul>';

    html += '<p class="res__nota">Esto es una guía. Para confirmar la causa hay que conectar el escáner. Algunos fabricantes (Cummins, Detroit, Navistar) también usan sus propios códigos.</p>';
    html += '<button type="button" class="btn btn--rojo" id="btn-consultar">Consultar este código al taller</button>';

    salida.innerHTML = html;
    salida.hidden = false;

    document.getElementById('btn-consultar').addEventListener('click', function () {
      var campo = document.getElementById('pre-codigo');
      if (campo) campo.value = 'SPN ' + spn + ' / FMI ' + fmi;
      var destino = document.getElementById('prediagnostico');
      if (destino) destino.scrollIntoView({ behavior: 'smooth' });
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var cod = leerCodigo(inCodigo.value);
    if (!cod) {
      error('Escribe el código con dos números, por ejemplo <strong>100/1</strong> (el primero es el SPN y el segundo el FMI).');
      return;
    }
    if (cod.spn > 524287) {
      error('Ese número SPN no es válido. Revisa el código que te marcó el escáner.');
      return;
    }
    if (!FMI[cod.fmi]) {
      error('El segundo número (FMI) normalmente va de 0 a 19, o es 31. Revisa que lo hayas escrito bien.');
      return;
    }
    mostrar(cod.spn, cod.fmi);
  });

  /* Botones de ejemplo */
  document.querySelectorAll('[data-spn]').forEach(function (b) {
    b.addEventListener('click', function () {
      inCodigo.value = b.getAttribute('data-spn') + '/' + b.getAttribute('data-fmi');
      form.dispatchEvent(new Event('submit', { cancelable: true }));
    });
  });
})();

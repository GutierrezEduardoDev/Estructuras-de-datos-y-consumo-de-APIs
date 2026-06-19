//12. Precios con IVA
let precios2 = [100, 250, 500, 1000];

    // Dentro del .map(), utilizando Number y .toFixed se redondea a 2 decimales
let preciosConIVA = precios2.map(precio => Number((precio * 1.13).toFixed(2)));

console.log(preciosConIVA);

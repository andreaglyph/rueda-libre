const tarifaUrbanaHora = 10000;
const tarifaUrbanaMedioDia = 30000;
const tarifaUrbanaDiaCompleto = 50000;

const tarifaMontanaHora = 15000;
const tarifaMontanaMedioDia = 45000;
const tarifaMontanaDiaCompleto = 70000;

const tarifaElectricaHora = 25000;
const tarifaElectricaMedioDia = 70000;
const tarifaElectricaDiaCompleto = 110000;

const cantidad = 2;
const precio = tarifaElectricaMedioDia;

const total = precio * cantidad;

console.log(`
Cantidad: ${cantidad} bicicletas
Tipo: Eléctrica
Plan: Medio día
Precio individual: $${precio.toLocaleString("es-CO")}
Total a pagar: $${total.toLocaleString("es-CO")}
`);

const tarifas = [
    {
        bicicleta: "Urbana",
        hora: tarifaUrbanaHora,
        medioDia: tarifaUrbanaMedioDia,
        diaCompleto: tarifaUrbanaDiaCompleto
    },
    {
        bicicleta: "Montaña",
        hora: tarifaMontanaHora,
        medioDia: tarifaMontanaMedioDia,
        diaCompleto: tarifaMontanaDiaCompleto
    },
    {
        bicicleta: "Eléctrica",
        hora: tarifaElectricaHora,
        medioDia: tarifaElectricaMedioDia,
        diaCompleto: tarifaElectricaDiaCompleto
    }
];

console.table(tarifas);
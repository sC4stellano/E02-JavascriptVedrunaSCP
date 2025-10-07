// ---- Cambiar color del párrafo ----
const colorBtn = document.getElementById('colorBtn');
const parrafo1 = document.getElementById('parrafo1');

colorBtn.addEventListener('click', () => {
  if (parrafo1.style.color === 'blue') {
    parrafo1.style.color = 'black';
  } else {
    parrafo1.style.color = 'blue';
  }
});


// ---- Crear un párrafo nuevo dentro del div ----
const crearParrafoBtn = document.getElementById('crearParrafoBtn');
const contenedor = document.getElementById('contenedor');

crearParrafoBtn.addEventListener('click', () => {
  const nuevo = document.createElement('p');
  nuevo.textContent = 'Soy un nuevo párrafo creado dinámicamente.';
  contenedor.appendChild(nuevo);
});

// ---- Eliminar el último elemento de la lista ----
const eliminarBtn = document.getElementById('eliminarBtn');
const lista = document.getElementById('lista');

eliminarBtn.addEventListener('click', () => {
  if (lista.lastElementChild) {
    lista.removeChild(lista.lastElementChild);
  }
});

// ---- Cambiar texto de un título cuando pasa el ratón ----
const tituloHover = document.getElementById('tituloHover');
const textoOriginal = tituloHover.textContent;

tituloHover.addEventListener('mouseenter', () => {
  tituloHover.textContent = '¡El texto ha cambiado!';
});

tituloHover.addEventListener('mouseleave', () => {
  tituloHover.textContent = textoOriginal;
});

// ---- Ocultar y mostrar un div con un botón ----
const toggleBtn = document.getElementById('toggleBtn');
const miDiv = document.getElementById('miDiv');

toggleBtn.addEventListener('click', () => {
  if (miDiv.style.display === 'none') {
    miDiv.style.display = 'block';
  } else {
    miDiv.style.display = 'none';
  }
});
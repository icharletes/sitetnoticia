document.addEventListener('DOMContentLoaded', function() {
    const header = document.getElementById('header-principal');
    const body = document.body;
    
    // Obtiene la posición del encabezado desde la parte superior de la página
    const headerTop = header.offsetTop;
  
    function handleScroll() {
      // Si la posición del scroll vertical es mayor o igual a la del encabezado
      if (window.scrollY >= headerTop) {
        body.classList.add('header-fijo');
      } else {
        body.classList.remove('header-fijo');
      }
    }
  
    // Agrega el evento de scroll
    window.addEventListener('scroll', handleScroll);
  });


  //API DOLAR UF

  fetch('https://mindicador.cl/api').then(function(response) {
    return response.json();
}).then(function(dailyIndicators) {
    document.getElementById("UF").innerHTML = 'UF $' + dailyIndicators.uf.valor;
    document.getElementById("DolarO").innerHTML = 'USD $' + dailyIndicators.dolar.valor;
    // document.getElementById("DolarA").innerHTML = 'El valor actual del Dólar acuerdo es $' + dailyIndicators.dolar_intercambio.valor;
    // document.getElementById("Euro").innerHTML = 'El valor actual del Euro es $' + dailyIndicators.euro.valor;
    // document.getElementById("IPC").innerHTML = 'El valor actual del IPC es ' + dailyIndicators.ipc.valor;
    // document.getElementById("UTM").innerHTML = 'El valor actual de la UTM es $' + dailyIndicators.utm.valor;
    // document.getElementById("IVP").innerHTML = 'El valor actual del IVP es $' + dailyIndicators.ivp.valor;
    // document.getElementById("Imacec").innerHTML = 'El valor actual del Imacec es ' + dailyIndicators.imacec.valor;
}).catch(function(error) {
    console.log('Requestfailed', error);
});

//dia y fecha

const diasSemana = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const meses = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

const fecha = new Date(); // Crea un objeto de fecha con la fecha y hora actuales

const diaSemana = diasSemana[fecha.getDay()]; // Obtiene el día de la semana (0-6)
const dia = fecha.getDate(); // Obtiene el día del mes (1-31)
const mes = meses[fecha.getMonth()]; // Obtiene el mes (0-11)
const anio = fecha.getFullYear(); // Obtiene el año de cuatro dígitos

// Construye la cadena final
const fechaCompleta = `${diaSemana}, ${dia} de ${mes} de ${anio}`;

// Muestra la fecha en el elemento con el ID "fecha-actual"
document.getElementById('fecha-actual').innerText = fechaCompleta;


//menusidebar

document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.querySelector('.menu-toggle');
  const sidebar = document.querySelector('.menu-sidebar');
  const closeBtn = document.querySelector('.close-btn');

  // Función para alternar la visibilidad del menú
  const toggleMenu = () => {
    menuToggle.classList.toggle('active');
    sidebar.classList.toggle('active');
  };

  // 1. Escuchar el clic en el botón de hamburguesa
  if (menuToggle) {
    menuToggle.addEventListener('click', (event) => {
      event.stopPropagation(); // Evita que el clic se propague al documento
      toggleMenu();
    });
  }

    // 2. Escuchar el clic en el nuevo botón de cerrar
    closeBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      toggleMenu();
    });

  // 2. Escuchar clics en cualquier parte del documento
  document.addEventListener('click', (event) => {
    // Si el menú está abierto...
    if (sidebar.classList.contains('active')) {
      // Y si el clic no fue dentro del menú ni del botón de hamburguesa...
      if (!sidebar.contains(event.target) && !menuToggle.contains(event.target)) {
        // Entonces cierra el menú
        toggleMenu();
      }
    }
  });

  // 3. Opcional: Cierra el menú si se hace clic en un enlace del menú
  const menuLinks = sidebar.querySelectorAll('a');
  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (sidebar.classList.contains('active')) {
        toggleMenu();
      }
    });
  });
});

//search

document.addEventListener('DOMContentLoaded', () => {
  const searchToggle = document.querySelector('.search-toggle');
  const searchContainer = document.querySelector('.search-container');

  if (searchToggle && searchContainer) {
    searchToggle.addEventListener('click', () => {
      searchContainer.classList.toggle('active');
    });
  } else {
    console.error('No se encontraron los elementos HTML necesarios para la búsqueda.');
  }
});
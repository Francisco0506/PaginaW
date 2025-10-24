// JavaScript para la página de cronograma IDGS
document.addEventListener('DOMContentLoaded', function() {
    console.log('Cronograma IDGS cargado correctamente');
    
    // Función para resaltar la hora actual
    function resaltarHoraActual() {
        const ahora = new Date();
        const horaActual = ahora.getHours();
        const minutosActuales = ahora.getMinutes();
        
        // Convertir a minutos desde medianoche
        const minutosDelDia = horaActual * 60 + minutosActuales;
        
        // Horarios de clases en minutos
        const horarios = [
            { inicio: 18*60, fin: 18*60 + 40 }, // 18:00-18:40
            { inicio: 18*60 + 40, fin: 19*60 + 20 }, // 18:40-19:20
            { inicio: 19*60 + 20, fin: 20*60 }, // 19:20-20:00
            { inicio: 20*60, fin: 20*60 + 40 }, // 20:00-20:40
            { inicio: 20*60 + 40, fin: 21*60 + 20 }, // 20:40-21:20
            { inicio: 21*60 + 20, fin: 22*60 } // 21:20-22:00
        ];
        
        // Buscar si estamos en horario de clase
        const filas = document.querySelectorAll('.cronograma tbody tr');
        filas.forEach((fila, indice) => {
            if (indice < horarios.length) {
                const horario = horarios[indice];
                if (minutosDelDia >= horario.inicio && minutosDelDia < horario.fin) {
                    fila.style.backgroundColor = '#fffacd';
                    fila.style.border = '2px solid #ffd700';
                }
            }
        });
    }
    
    // Ejecutar al cargar la página
    resaltarHoraActual();
    
    // Actualizar cada minuto
    setInterval(resaltarHoraActual, 60000);
});
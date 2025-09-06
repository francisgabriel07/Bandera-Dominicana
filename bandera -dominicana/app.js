document.addEventListener('DOMContentLoaded', () => {
    const interactiveFlag = document.getElementById('interactiveFlag');
    const infoBox = document.getElementById('infoBox');
    const infoContent = document.getElementById('infoContent');
    const closeInfoBoxButton = document.getElementById('closeInfoBox');
    const headerDios = document.getElementById('dios');
    const headerPatria = document.getElementById('patria');
    const headerLibertad = document.getElementById('libertad');
    const sky = document.querySelector('.sky');
    const sunMoon = document.getElementById('sun-moon');
    const flagWrapper = document.querySelector('.flag-wrapper');
    const raiseButton = document.getElementById('raiseButton');

    let isFlagUp = false;

    const headerInfo = {
        dios: '🙏 **Dios:** Representa la fe que guía a nuestra nación. Es la fuerza espiritual que acompaña al pueblo dominicano en su historia.',
        patria: '🇩🇴 **Patria:** Simboliza el amor por nuestra tierra, nuestra cultura y nuestra gente. Es el honor de ser dominicano.',
        libertad: '🕊️ **Libertad:** Encarna el espíritu de quienes lucharon por nuestra soberanía. Es la luz de la independencia que brilla en el futuro.'
    };

    const flagRegions = [
        { name: 'Cuadrante Azul (Superior Izquierdo)', x: 0, y: 0, width: 0.45, height: 0.45, 
          info: "💙 **Azul de Libertad:** Este color intenso simboliza el cielo que nos cubre, el progreso y la libertad. Es un recordatorio de nuestra independencia y la protección de Dios." },
        { name: 'Cuadrante Rojo (Superior Derecho)', x: 0.55, y: 0, width: 0.45, height: 0.45, 
          info: "❤️ **Rojo de Coraje:** El rojo vibrante representa la sangre valiente derramada por nuestros héroes en la lucha por la independencia. Es un tributo a su sacrificio." },
        { name: 'Cuadrante Rojo (Inferior Izquierdo)', x: 0, y: 0.55, width: 0.45, height: 0.45, 
          info: "❤️ **Rojo de Coraje:** El rojo vibrante representa la sangre valiente derramada por nuestros héroes en la lucha por la independencia. Es un tributo a su sacrificio." },
        { name: 'Cuadrante Azul (Inferior Derecho)', x: 0.55, y: 0.55, width: 0.45, height: 0.45, 
          info: "💙 **Azul de Libertad:** Este color intenso simboliza el cielo que nos cubre, el progreso y la libertad. Es un recordatorio de nuestra independencia y la protección de Dios." },
        { name: 'Cruz Blanca', x: 0.40, y: 0, width: 0.20, height: 1, 
          info: "🕊️ **Paz y Unión:** La cruz blanca representa la paz que anhelamos y la unión de todo el pueblo dominicano. Es la fe que nos guía como nación." },
        { name: 'Escudo Nacional', x: 0.35, y: 0.35, width: 0.30, height: 0.30, 
          info: "📚 **La Verdad nos hace Libres:** El escudo es el corazón de la bandera. Es el único escudo nacional del mundo que tiene una **Biblia abierta** en el Evangelio de **San Juan, capítulo 8, versículo 32**, que dice: 'Y la verdad os hará libres'.\n\nTambién tiene una cruz, laureles y palmas, símbolos de la victoria y la libertad de nuestro pueblo." }
    ];

    function showInfo(text) {
        infoContent.innerHTML = text.replace(/\n/g, '<br>');
        infoBox.classList.add('visible');
    }

    headerDios.addEventListener('click', () => showInfo(headerInfo.dios));
    headerPatria.addEventListener('click', () => showInfo(headerInfo.patria));
    headerLibertad.addEventListener('click', () => showInfo(headerInfo.libertad));

    interactiveFlag.addEventListener('click', (event) => {
        const flagRect = interactiveFlag.getBoundingClientRect();
        const mouseX = event.clientX - flagRect.left;
        const mouseY = event.clientY - flagRect.top;

        const normalizedX = mouseX / flagRect.width;
        const normalizedY = mouseY / flagRect.height;

        let foundInfo = false;
        for (const region of flagRegions) {
            if (normalizedX >= region.x && normalizedX <= (region.x + region.width) &&
                normalizedY >= region.y && normalizedY <= (region.y + region.height)) {
                showInfo(region.info);
                foundInfo = true;
                break;
            }
        }
    });

    closeInfoBoxButton.addEventListener('click', () => {
        infoBox.classList.remove('visible');
    });

    raiseButton.addEventListener('click', () => {
        if (!isFlagUp) {
            flagWrapper.classList.remove('down');
            flagWrapper.classList.add('up');
            raiseButton.textContent = 'Bajar Bandera';
        } else {
            flagWrapper.classList.remove('up');
            flagWrapper.classList.add('down');
            raiseButton.textContent = 'Subir Bandera';
        }
        isFlagUp = !isFlagUp;
    });

    function updateSkyAndSunMoon() {
        const now = new Date();
        const options = {
            timeZone: 'America/Santo_Domingo',
            hour: 'numeric',
            minute: 'numeric',
            second: 'numeric',
            hour12: false
        };
        const rdTime = new Date(now.toLocaleString('en-US', options));
        const hour = rdTime.getHours();

        if (hour >= 6 && hour < 19) {
            sky.classList.remove('night');
            sunMoon.style.backgroundColor = 'gold';
            sunMoon.style.boxShadow = '0 0 20px gold';
        } else {
            sky.classList.add('night');
            sunMoon.style.backgroundColor = '#f0f8ff';
            sunMoon.style.boxShadow = '0 0 20px #f0f8ff';
        }
    }

    setInterval(updateSkyAndSunMoon, 60000);
    updateSkyAndSunMoon();
});
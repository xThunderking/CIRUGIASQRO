var checkTime;

//Initialize function
var init = function () {
    console.log('init() called - Aplicación iniciada');
    
    // Verificar si estamos en modo auto-launch
    checkAutoLaunchMode();
    
    document.addEventListener('visibilitychange', function() {
        if(document.hidden){
            console.log('Aplicación oculta');
        } else {
            console.log('Aplicación visible - reanudando');
            startTime();
        }
    });
 
    
 // Al inicio de tu aplicación
    try {
        // Registrar la aplicación para auto-inicio
        webapis.appcommon.setAppEnabled(true, function() {
            console.log('App habilitada para auto-launch');
        }, function(error) {
            console.log('Error habilitando auto-launch:', error);
        });
    } catch(e) {
        console.log('API setAppEnabled no disponible');
    }
    
    // add eventListener for keydown
    document.addEventListener('keydown', function(e) {
    	switch(e.keyCode){
    	case 37: //LEFT arrow
    		break;
    	case 38: //UP arrow
    		break;
    	case 39: //RIGHT arrow
    		break;
    	case 40: //DOWN arrow
    		break;
    	case 13: //OK button
    		break;
    	case 10009: //RETURN button
		    tizen.application.getCurrentApplication().exit();
    		break;
    	default:
    		console.log('Key code : ' + e.keyCode);
    		break;
    	}
    });
    
    // Iniciar el reloj
    startTime();
};

// Función para verificar y manejar auto-launch
function checkAutoLaunchMode() {
    console.log('Verificando modo de inicio...');
    
    // Para Samsung TV, el auto-launch se maneja automáticamente
    // pero podemos detectar ciertas condiciones
    
    // Mostrar mensaje específico para auto-launch
    var today = new Date();
    var launchMessage = "App iniciada: " + today.toLocaleString();
    
    // Si quieres un comportamiento diferente en auto-launch
    try {
        // Intentar detectar contexto de aplicación
        webapis.appcommon.getAppContext(function(context) {
            console.log('Contexto de app obtenido:', context);
            launchMessage += " - Auto-Launch Detectado";
            updateDisplay(launchMessage);
        }, function(error) {
            console.log('Error obteniendo contexto:', error);
            launchMessage += " - Inicio Normal";
            updateDisplay(launchMessage);
        });
    } catch(e) {
        console.log('API no disponible, usando método alternativo');
        // Método alternativo para detectar auto-launch
        setTimeout(function() {
            launchMessage += " - Modo TV";
            updateDisplay(launchMessage);
        }, 1000);
    }
}

function updateDisplay(message) {
    var displayElement = document.getElementById('divbutton1');
    if (displayElement) {
        displayElement.innerHTML = message;
    }
}

window.onload = init;

function startTime() {
    var today = new Date();
    var h = today.getHours();
    var m = today.getMinutes();
    var s = today.getSeconds();
    m = checkTime(m);
    s = checkTime(s);
    
    var timeString = 'Hora actual: ' + h + ':' + m + ':' + s;
    var displayElement = document.getElementById('divbutton1');
    
    if (displayElement) {
        // Mantener el mensaje original y agregar la hora
        var currentText = displayElement.innerHTML;
        if (!currentText.includes('Hora actual:')) {
            displayElement.innerHTML = currentText + '<br>' + timeString;
        } else {
            // Actualizar solo la parte de la hora
            var parts = currentText.split('<br>');
            if (parts.length > 1) {
                parts[parts.length - 1] = timeString;
                displayElement.innerHTML = parts.join('<br>');
            } else {
                displayElement.innerHTML = timeString;
            }
        }
    }
    
    setTimeout(startTime, 1000);
}

function checkTime(i) {
    if (i < 10) {
        i = '0' + i;
    }
    return i;
}}
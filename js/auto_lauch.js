javascript
// Fuerza el auto-launch cada vez que se carga
if (typeof tizen !== 'undefined') {
    setTimeout(function() {
        // Ocultar cualquier interfaz del sistema
        try {
            tizen.application.getCurrentApplication().show();
        } catch(e) {}
        
        // Mantener en primer plano
        setInterval(function() {
            if (document.hidden) {
                window.focus();
                try {
                    tizen.application.getCurrentApplication().show();
                } catch(e) {}
            }
        }, 5000);
    }, 3000);
}
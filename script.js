document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('testButton');
    const message = document.getElementById('message');

    button.addEventListener('click', () => {
        message.textContent = 'Le script JavaScript a été exécuté avec succès !';
        message.style.color = '#007bff';
    });
});

// Fonction simple pour simuler un test unitaire
function addition(a, b) {
    return a + b;
}

// Vérification simple (peut être utilisée par un outil de test dans le pipeline)
if (addition(2, 3) !== 5) {
    console.error("Erreur de logique dans la fonction addition.");
} else {
    console.log("La fonction addition est correcte.");
}

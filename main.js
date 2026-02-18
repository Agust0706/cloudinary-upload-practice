// Configuración
const CLOUD_NAME = "djh9hpum7";
const PRESET = "cloudinary-upload-practice";

const btnUpload = document.querySelector('#btnUpload');
const fileInput = document.querySelector('#fileInput');
const dropZone = document.querySelector('#dropZone');
const preview = document.querySelector('#preview');

dropZone.addEventListener('click', () => {
    fileInput.click();
})

fileInput.addEventListener('change', () => {
    const file = fileInput.files[0];
    if (!file) return;

    // Validar que sea imagen
    if (!file.type.startsWith("image/")) {
        alert("Solo se permiten imágenes.");
        fileInput.value = "";
        btnUpload.disabled = true;
        return;
    }

    preview.src = URL.createObjectURL(file);
    preview.style.display = 'block';
    btnUpload.disabled = false;
})

//subir a cloudinary
btnUpload.addEventListener('click', () => {
    const file = fileInput.files[0];

    if (!file) {
        alert("Selecciona una imagen primero.");
        return;
    }

    btnUpload.disabled = true;
    dropZone.classList.add("loading");
    btnUpload.textContent = "Subiendo imagen...";

    // Preparar el cuerpo de la petición (FormData)
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', PRESET);

    // Iniciar petición Fetch
    fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
        method: 'POST',
        body: formData
    })
    .then(response => {
         if (!response.ok) throw new Error("Fallo en la comunicación"); return response.json(); // Convertir respuesta a JSON
    })
    .then(data => {
        // 'data.secure_url' contiene la URL final de la imagen
        console.log("Imagen subida con éxito:", data.secure_url);
        alert("¡Subida exitosa!");
    })
    .catch(error => {
        // Capturar errores de red o de proceso
        console.error("Error detectado:", error);
    });
});
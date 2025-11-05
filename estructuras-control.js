// Validación de formulario de registro

function validarFormulario(datos) {
  let errores = [];
  try {
    // Validar nombre
    if (!datos.nombre || datos.nombre.trim() === "") {
      throw new Error("El nombre no puede estar vacio");
    }
    
    if (datos.nombre.trim().length < 2) {
      throw new Error("El nombre debe tener al menos 2 caracteres");
    }
    console.log("Nombre valido");
  } catch (error) {
    errores.push(error.message);
  }
  
  try {
    // Validar email
    if (!datos.email) {
      throw new Error("El email es requerido");
    }
    
    let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(datos.email)) {
      throw new Error("El email no tiene un formato valido");
    }
    console.log("Email valido");
    
  } catch (error) {
    errores.push(error.message);
  }
  
  try {
    // Validar edad
    if (!datos.edad) {
      throw new Error("La edad es requerida");
    }
    
    if (typeof datos.edad !== "number" || isNaN(datos.edad)) {
      throw new Error("La edad debe ser un numero");
    }
    
    if (datos.edad < 18) {
      throw new Error("Debes ser mayor de 18 años");
    }
    
    if (datos.edad > 99) {
      throw new Error("La edad debe ser menor a 100 años");
    }
    console.log("Edad valida");
    
  } catch (error) {
    errores.push(error.message);
  }
  
  try {
    // Validar contraseña
    if (!datos.password) {
      throw new Error("La contraseña es requerida");
    }
    
    if (datos.password.length < 8) {
      throw new Error("La contraseña debe tener al menos 8 caracteres");
    }
    
    let tieneMayuscula = /[A-Z]/.test(datos.password);
    let tieneMinuscula = /[a-z]/.test(datos.password);
    let tieneNumero = /[0-9]/.test(datos.password);
    let tieneEspecial = /[!@#$%^&*]/.test(datos.password);
    
    if (!tieneMayuscula) {
      throw new Error("La contraseña debe tener al menos una mayúscula");
    }
    
    if (!tieneMinuscula) {
      throw new Error("La contraseña debe tener al menos una minuscula");
    }
    
    if (!tieneNumero) {
      throw new Error("La contraseña debe tener al menos un numero");
    }
    
    if (!tieneEspecial) {
      throw new Error("La contraseña debe tener al menos un caracter especial (!@#$%^&*)");
    }
    console.log("Contraseña valida");
  } catch (error) {
    errores.push(error.message);
  }
  
  // Retornar resultado
  if (errores.length > 0) {
    return {
      valido: false,
      errores: errores
    };
  } else {
    return {
      valido: true,
      mensaje: "Registro exitoso"
    };
  }
}

// Función para mostrar resultados
function mostrarResultado(resultado, nombreUsuario) {
  console.log(`\n=== VALIDACION: ${nombreUsuario} ===`);
  
  if (resultado.valido) {
    console.log("Estado: APROBADO");
    console.log(resultado.mensaje);
  } else {
    console.log("Estado: RECHAZADO");
    console.log("Errores encontrados:");
    for (let i = 0; i < resultado.errores.length; i++) {
      console.log(`  ${i + 1}. ${resultado.errores[i]}`);
    }
  }
}

// Casos de prueba
console.log("=== SISTEMA DE VALIDACIÓN DE REGISTRO ===\n");

// Caso 1: Datos validos
let usuario1 = {
  nombre: "Juan Perez",
  email: "juan@example.com",
  edad: 25,
  password: "Segura123!"
};
mostrarResultado(validarFormulario(usuario1), "Usuario 1");

// Caso 2: Datos invalidos
let usuario2 = {
  nombre: "",
  email: "maria",
  edad: 150,
  password: "1"
};
mostrarResultado(validarFormulario(usuario2), "Usuario 2");

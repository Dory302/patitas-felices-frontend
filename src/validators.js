export function validarCampoFormulario(campo, valor) {
  if (!campo || campo.type === 'checkbox') return '';

  const texto = String(valor ?? '').trim();
  if (texto === '') {
    return `El campo "${campo.label}" es obligatorio.`;
  }

  if (campo.minLength && texto.length < campo.minLength) {
    return `"${campo.label}" debe tener al menos ${campo.minLength} caracteres.`;
  }

  if (campo.maxLength && texto.length > campo.maxLength) {
    return `"${campo.label}" no puede superar los ${campo.maxLength} caracteres.`;
  }

  if (campo.type === 'email') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(texto)) {
      return 'Ingresa un correo electrónico válido (ej.: nombre@correo.cl).';
    }
  }

  if (campo.type === 'number') {
    const num = Number(texto);
    if (Number.isNaN(num)) {
      return `"${campo.label}" debe ser un número válido.`;
    }
    if (campo.min !== undefined && num < campo.min) {
      return `"${campo.label}" debe ser mayor o igual a ${campo.min}.`;
    }
    if (campo.max !== undefined && num > campo.max) {
      return `"${campo.label}" no puede ser mayor a ${campo.max}.`;
    }
  }

  return '';
}
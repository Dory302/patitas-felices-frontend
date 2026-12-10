import {
  ROLES,
  autenticarUsuario,
  cerrarSesionGuardada,
  obtenerPermisos,
  obtenerSesionGuardada,
} from './auth.js';
import { validarCampoFormulario } from './validators.js';

describe('Sistema de Autenticación y Roles - Patitas Felices', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
  });

  afterEach(() => {
    window.sessionStorage.clear();
  });

  it('debe autenticar a un usuario válido y guardar la sesión persistente', () => {
    const res = autenticarUsuario('admin@duoc.cl', 'admin');
    expect(res.ok).toBeTrue();
    expect(res.sesion.rol).toBe(ROLES.ADMIN);

    const guardada = obtenerSesionGuardada();
    expect(guardada).not.toBeNull();
    expect(guardada.correo).toBe('admin@duoc.cl');
  });

  it('debe rechazar credenciales inválidas', () => {
    const res = autenticarUsuario('admin@duoc.cl', 'clave_mala');
    expect(res.ok).toBeFalse();
    expect(res.error).toContain('Credenciales inválidas');
  });

  it('debe asignar permisos restringidos según el rol', () => {
    const permsRecepcion = obtenerPermisos(ROLES.RECEPCION);
    expect(permsRecepcion.puedeCrear).toBeTrue();
    expect(permsRecepcion.puedeEditar).toBeFalse();
    expect(permsRecepcion.puedeEliminar).toBeFalse();
    expect(permsRecepcion.entidadesVisibles).not.toContain('duenos');
  });

  it('debe limpiar la sesión al cerrar sesión', () => {
    autenticarUsuario('vet@duoc.cl', 'vet1');
    expect(obtenerSesionGuardada()).not.toBeNull();

    cerrarSesionGuardada();
    expect(obtenerSesionGuardada()).toBeNull();
  });
});

describe('Validación de Formularios - Patitas Felices', () => {
  it('debe marcar error cuando un campo obligatorio está vacío', () => {
    const campo = { name: 'nombre', label: 'Nombre', type: 'text', minLength: 2 };
    const error = validarCampoFormulario(campo, '   ');
    expect(error).toContain('obligatorio');
  });

  it('debe validar formato de correo electrónico', () => {
    const campo = { name: 'correo', label: 'Correo', type: 'email' };
    expect(validarCampoFormulario(campo, 'correo-no-valido')).toContain('correo electrónico válido');
    expect(validarCampoFormulario(campo, 'camila@correo.cl')).toBe('');
  });

  it('debe validar rangos numéricos en campos como edad o precio', () => {
    const campoEdad = { name: 'edad', label: 'Edad (años)', type: 'number', min: 0, max: 35 };
    expect(validarCampoFormulario(campoEdad, -1)).toContain('mayor o igual a 0');
    expect(validarCampoFormulario(campoEdad, 50)).toContain('no puede ser mayor a 35');
    expect(validarCampoFormulario(campoEdad, 4)).toBe('');
  });
});

describe('Manipulación del DOM y Eventos - Patitas Felices', () => {
  let container;

  beforeEach(() => {
    container = document.createElement('div');
    container.innerHTML = `
      <form id="test-form">
        <label for="mascota-input">Mascota</label>
        <input id="mascota-input" type="text" />
        <div id="error-msg" style="display: none;"></div>
        <button id="guardar-btn" type="submit">Guardar</button>
      </form>
    `;
    document.body.appendChild(container);
  });

  afterEach(() => {
    container.remove();
  });

  it('debe mostrar mensaje en el DOM al enviar el formulario con el campo vacío', () => {
    const form = document.getElementById('test-form');
    const input = document.getElementById('mascota-input');
    const errorDiv = document.getElementById('error-msg');

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const err = validarCampoFormulario(
        { name: 'nombre', label: 'Mascota', type: 'text', minLength: 1 },
        input.value
      );
      if (err) {
        errorDiv.textContent = err;
        errorDiv.style.display = 'block';
      } else {
        errorDiv.style.display = 'none';
      }
    });

    form.dispatchEvent(new Event('submit'));
    expect(errorDiv.style.display).toBe('block');
    expect(errorDiv.textContent).toContain('Mascota');
  });
});
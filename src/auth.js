const SESSION_KEY = 'patitas_felices_sesion';

export const ROLES = {
  ADMIN: 'Administrador',
  VETERINARIO: 'Veterinario',
  RECEPCION: 'Recepcion',
};

export const USUARIOS_DEMO = [
  {
    correo: 'admin@duoc.cl',
    password: 'admin',
    nombre: 'Administración Patitas Felices',
    rol: ROLES.ADMIN,
  },
  {
    correo: 'vet@duoc.cl',
    password: 'vet1',
    nombre: 'Dra. Valentina Núñez',
    rol: ROLES.VETERINARIO,
  },
  {
    correo: 'recepcion@gmail.com',
    password: 'rec1',
    nombre: 'Recepción Clínica',
    rol: ROLES.RECEPCION,
  },
];

const PERMISOS_POR_ROL = {
  [ROLES.ADMIN]: {
    entidadesVisibles: [
      'duenos',
      'mascotas',
      'veterinarios',
      'citas',
      'servicios',
      'medicamentos',
      'recetas',
      'sucursales',
    ],
    puedeCrear: true,
    puedeEditar: true,
    puedeEliminar: true,
  },
  [ROLES.VETERINARIO]: {
    entidadesVisibles: ['mascotas', 'citas', 'servicios', 'medicamentos', 'recetas'],
    puedeCrear: true,
    puedeEditar: true,
    puedeEliminar: false,
  },
  [ROLES.RECEPCION]: {
    entidadesVisibles: ['mascotas', 'citas', 'servicios', 'sucursales'],
    puedeCrear: true,
    puedeEditar: false,
    puedeEliminar: false,
  },
};

export function obtenerSesionGuardada() {
  try {
    const raw = window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.rol || !PERMISOS_POR_ROL[parsed.rol]) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function guardarSesion(sesion) {
  window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(sesion));
}

export function cerrarSesionGuardada() {
  window.sessionStorage.removeItem(SESSION_KEY);
}

export function autenticarUsuario(correo, password) {
  const correoNormalizado = String(correo ?? '').trim().toLowerCase();
  const clave = String(password ?? '');

  if (!correoNormalizado) {
    return { ok: false, error: 'El correo es obligatorio.' };
  }
  if (correoNormalizado.length > 100) {
    return { ok: false, error: 'El correo no puede superar los 100 caracteres.' };
  }
  if (!clave || clave.length < 4 || clave.length > 20) {
    return { ok: false, error: 'La contraseña debe tener entre 4 y 20 caracteres.' };
  }

  const encontrado = USUARIOS_DEMO.find(
    (u) => u.correo.toLowerCase() === correoNormalizado && u.password === clave
  );

  if (!encontrado) {
    return {
      ok: false,
      error: 'Credenciales inválidas. Usa una de las cuentas de prueba indicadas.',
    };
  }

  const sesion = {
    correo: encontrado.correo,
    nombre: encontrado.nombre,
    rol: encontrado.rol,
    tokenSimulado: `pf-token-${btoa(encontrado.correo)}`,
    iniciadaEn: new Date().toISOString(),
  };

  guardarSesion(sesion);
  return { ok: true, sesion };
}

export function obtenerPermisos(rol) {
  return (
    PERMISOS_POR_ROL[rol] || {
      entidadesVisibles: [],
      puedeCrear: false,
      puedeEditar: false,
      puedeEliminar: false,
    }
  );
}
import { useEffect, useState } from 'react';
import './App.css';
import heroImg from './assets/hero.png';
import {
  ROLES,
  USUARIOS_DEMO,
  autenticarUsuario,
  cerrarSesionGuardada,
  obtenerPermisos,
  obtenerSesionGuardada,
} from './auth';

const API_BASE = 'http://localhost:8080/api';

const ENTIDADES = {
  duenos: {
    label: 'Dueños',
    endpoint: 'duenos',
    campos: [
      {
        name: 'rut',
        label: 'RUT',
        type: 'text',
        placeholder: '18.452.910-4',
        hint: 'Ej.: 18.452.910-4 (mínimo 8 caracteres)',
        minLength: 8,
        maxLength: 15,
      },
      {
        name: 'nombre',
        label: 'Nombre',
        type: 'text',
        placeholder: 'Camila Soto',
        hint: 'Nombre completo (máx. 100 caracteres)',
        minLength: 2,
        maxLength: 100,
      },
      {
        name: 'telefono',
        label: 'Teléfono',
        type: 'text',
        placeholder: '+56 9 8412 3390',
        hint: 'Ej.: +56 9 8412 3390',
        minLength: 7,
        maxLength: 25,
      },
      {
        name: 'correo',
        label: 'Correo',
        type: 'email',
        placeholder: 'camila@correo.cl',
        hint: 'Correo electrónico válido',
        maxLength: 100,
      },
      {
        name: 'direccion',
        label: 'Dirección',
        type: 'text',
        placeholder: 'Av. Concha y Toro 1240',
        hint: 'Calle y número (máx. 200 caracteres)',
        minLength: 4,
        maxLength: 200,
      },
    ],
  },
  mascotas: {
    label: 'Mascotas',
    endpoint: 'mascotas',
    campos: [
      {
        name: 'nombre',
        label: 'Nombre',
        type: 'text',
        placeholder: 'Toby',
        hint: 'Nombre de la mascota',
        minLength: 1,
        maxLength: 80,
      },
      {
        name: 'especie',
        label: 'Especie',
        type: 'text',
        placeholder: 'Perro',
        hint: 'Ej.: Perro, Gato',
        minLength: 2,
        maxLength: 50,
      },
      {
        name: 'raza',
        label: 'Raza',
        type: 'text',
        placeholder: 'Golden Retriever',
        hint: 'Raza o mestizo',
        minLength: 2,
        maxLength: 80,
      },
      {
        name: 'edad',
        label: 'Edad (años)',
        type: 'number',
        placeholder: '3',
        hint: 'Número entero entre 0 y 35',
        min: 0,
        max: 35,
      },
      {
        name: 'pesoKg',
        label: 'Peso (kg)',
        type: 'number',
        step: '0.1',
        placeholder: '28.5',
        hint: 'Mayor a 0 kg (permite decimales)',
        min: 0.1,
        max: 150,
      },
      {
        name: 'nombreDueno',
        label: 'Dueño',
        type: 'text',
        placeholder: 'Camila Soto',
        hint: 'Nombre del dueño responsable',
        minLength: 2,
        maxLength: 100,
      },
    ],
  },
  veterinarios: {
    label: 'Veterinarios',
    endpoint: 'veterinarios',
    campos: [
      {
        name: 'nombre',
        label: 'Nombre',
        type: 'text',
        placeholder: 'Dra. Valentina Núñez',
        hint: 'Nombre y apellido del profesional',
        minLength: 2,
        maxLength: 100,
      },
      {
        name: 'especialidad',
        label: 'Especialidad',
        type: 'text',
        placeholder: 'Medicina General',
        hint: 'Ej.: Medicina General, Cirugía',
        minLength: 2,
        maxLength: 100,
      },
      {
        name: 'registroMedico',
        label: 'Registro Médico',
        type: 'text',
        placeholder: 'VET-4091',
        hint: 'Código de registro (mín. 3 caracteres)',
        minLength: 3,
        maxLength: 30,
      },
      {
        name: 'telefono',
        label: 'Teléfono',
        type: 'text',
        placeholder: '+56 9 6120 4411',
        hint: 'Teléfono de contacto',
        minLength: 7,
        maxLength: 25,
      },
      {
        name: 'disponible',
        label: 'Disponible',
        type: 'checkbox',
        hint: 'Marca si atiende actualmente',
      },
    ],
  },
  citas: {
    label: 'Citas',
    endpoint: 'citas',
    campos: [
      {
        name: 'fecha',
        label: 'Fecha',
        type: 'text',
        placeholder: '2026-12-15',
        hint: 'Formato AAAA-MM-DD (ej.: 2026-12-15)',
        minLength: 8,
        maxLength: 20,
      },
      {
        name: 'hora',
        label: 'Hora',
        type: 'text',
        placeholder: '10:30',
        hint: 'Formato HH:MM (ej.: 10:30)',
        minLength: 4,
        maxLength: 10,
      },
      {
        name: 'motivo',
        label: 'Motivo',
        type: 'text',
        placeholder: 'Control preventivo',
        hint: 'Motivo de la consulta',
        minLength: 2,
        maxLength: 150,
      },
      {
        name: 'estado',
        label: 'Estado',
        type: 'text',
        placeholder: 'Agendada',
        hint: 'Ej.: Agendada, Confirmada, Realizada',
        minLength: 2,
        maxLength: 40,
      },
      {
        name: 'mascotaNombre',
        label: 'Mascota',
        type: 'text',
        placeholder: 'Toby',
        hint: 'Nombre de la mascota',
        minLength: 1,
        maxLength: 80,
      },
      {
        name: 'veterinarioNombre',
        label: 'Veterinario',
        type: 'text',
        placeholder: 'Dra. Valentina Núñez',
        hint: 'Profesional asignado',
        minLength: 2,
        maxLength: 100,
      },
    ],
  },
  servicios: {
    label: 'Servicios',
    endpoint: 'servicios',
    campos: [
      {
        name: 'nombre',
        label: 'Nombre',
        type: 'text',
        placeholder: 'Consulta General',
        hint: 'Nombre del servicio veterinario',
        minLength: 2,
        maxLength: 100,
      },
      {
        name: 'descripcion',
        label: 'Descripción',
        type: 'text',
        placeholder: 'Evaluación clínica completa',
        hint: 'Detalle breve del servicio',
        minLength: 3,
        maxLength: 250,
      },
      {
        name: 'precio',
        label: 'Precio ($)',
        type: 'number',
        placeholder: '22000',
        hint: 'Monto igual o mayor a 0',
        min: 0,
      },
      {
        name: 'duracionMinutos',
        label: 'Duración (min)',
        type: 'number',
        placeholder: '30',
        hint: 'Entre 5 y 480 minutos',
        min: 5,
        max: 480,
      },
    ],
  },
  medicamentos: {
    label: 'Medicamentos',
    endpoint: 'medicamentos',
    campos: [
      {
        name: 'nombre',
        label: 'Nombre',
        type: 'text',
        placeholder: 'Simparica 20mg',
        hint: 'Nombre comercial o principio activo',
        minLength: 2,
        maxLength: 100,
      },
      {
        name: 'laboratorio',
        label: 'Laboratorio',
        type: 'text',
        placeholder: 'Zoetis',
        hint: 'Laboratorio fabricante',
        minLength: 2,
        maxLength: 100,
      },
      {
        name: 'stock',
        label: 'Stock',
        type: 'number',
        placeholder: '15',
        hint: 'Unidades disponibles (0 o más)',
        min: 0,
      },
      {
        name: 'precio',
        label: 'Precio ($)',
        type: 'number',
        placeholder: '13500',
        hint: 'Precio unitario igual o mayor a 0',
        min: 0,
      },
      {
        name: 'requiereReceta',
        label: 'Requiere Receta',
        type: 'checkbox',
        hint: 'Marca si exige receta médica',
      },
    ],
  },
  recetas: {
    label: 'Recetas',
    endpoint: 'recetas',
    campos: [
      {
        name: 'fechaEmision',
        label: 'Fecha Emisión',
        type: 'text',
        placeholder: '2026-12-10',
        hint: 'Formato AAAA-MM-DD',
        minLength: 8,
        maxLength: 20,
      },
      {
        name: 'mascotaNombre',
        label: 'Mascota',
        type: 'text',
        placeholder: 'Toby',
        hint: 'Nombre de la mascota',
        minLength: 1,
        maxLength: 80,
      },
      {
        name: 'medicamentoNombre',
        label: 'Medicamento',
        type: 'text',
        placeholder: 'Simparica 20mg',
        hint: 'Medicamento recetado',
        minLength: 2,
        maxLength: 100,
      },
      {
        name: 'dosis',
        label: 'Dosis',
        type: 'text',
        placeholder: '1 comprimido',
        hint: 'Cantidad por toma',
        minLength: 1,
        maxLength: 100,
      },
      {
        name: 'indicaciones',
        label: 'Indicaciones',
        type: 'text',
        placeholder: 'Administrar cada 30 días',
        hint: 'Frecuencia y duración del tratamiento',
        minLength: 3,
        maxLength: 250,
      },
    ],
  },
  sucursales: {
    label: 'Sucursales',
    endpoint: 'sucursales',
    campos: [
      {
        name: 'nombre',
        label: 'Nombre',
        type: 'text',
        placeholder: 'Sucursal Puente Alto',
        hint: 'Nombre de la sucursal',
        minLength: 2,
        maxLength: 100,
      },
      {
        name: 'comuna',
        label: 'Comuna',
        type: 'text',
        placeholder: 'Puente Alto',
        hint: 'Comuna de ubicación',
        minLength: 2,
        maxLength: 80,
      },
      {
        name: 'direccion',
        label: 'Dirección',
        type: 'text',
        placeholder: 'Av. Concha y Toro 450',
        hint: 'Dirección exacta',
        minLength: 4,
        maxLength: 200,
      },
      {
        name: 'telefono',
        label: 'Teléfono',
        type: 'text',
        placeholder: '+56 2 2850 1120',
        hint: 'Teléfono de la sucursal',
        minLength: 7,
        maxLength: 25,
      },
      {
        name: 'horarioAtencion',
        label: 'Horario',
        type: 'text',
        placeholder: 'Lun-Sáb 09:00 a 20:00',
        hint: 'Días y horas de atención',
        minLength: 4,
        maxLength: 100,
      },
    ],
  },
};

function crearFormularioVacio(entidadKey) {
  const form = {};
  ENTIDADES[entidadKey].campos.forEach((campo) => {
    form[campo.name] = campo.type === 'checkbox' ? false : '';
  });
  return form;
}

function validarCampo(campo, valor) {
  if (campo.type === 'checkbox') return '';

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

export default function App() {
  const [sesion, setSesion] = useState(() => obtenerSesionGuardada());
  const [loginCorreo, setLoginCorreo] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const permisos = sesion ? obtenerPermisos(sesion.rol) : obtenerPermisos(null);
  const entidadesDisponibles = permisos.entidadesVisibles;

  const [entidadActiva, setEntidadActiva] = useState('mascotas');
  const [registros, setRegistros] = useState([]);
  const [formData, setFormData] = useState(() => crearFormularioVacio('mascotas'));
  const [errores, setErrores] = useState({});
  const [editId, setEditId] = useState(null);
  const [mensaje, setMensaje] = useState(null);
  const [cargando, setCargando] = useState(false);

  const claveSegura = entidadesDisponibles.includes(entidadActiva)
    ? entidadActiva
    : entidadesDisponibles[0] || 'mascotas';
  const configActual = ENTIDADES[claveSegura];

  function handleLoginSubmit(e) {
    e.preventDefault();
    const resultado = autenticarUsuario(loginCorreo, loginPassword);
    if (!resultado.ok) {
      setLoginError(resultado.error);
      return;
    }
    setLoginError('');
    setSesion(resultado.sesion);
    const permsNuevoRol = obtenerPermisos(resultado.sesion.rol);
    const primeraEntidad = permsNuevoRol.entidadesVisibles[0] || 'mascotas';
    setEntidadActiva(primeraEntidad);
  }

  function handleCerrarSesion() {
    cerrarSesionGuardada();
    setSesion(null);
    setLoginCorreo('');
    setLoginPassword('');
    setLoginError('');
    setEditId(null);
    setErrores({});
    setMensaje(null);
  }

  async function cargarRegistros(key = claveSegura) {
    if (!sesion) return;
    setCargando(true);
    setMensaje(null);
    try {
      const res = await fetch(`${API_BASE}/${ENTIDADES[key].endpoint}`);
      if (!res.ok) throw new Error(`Error HTTP ${res.status}`);
      const data = await res.json();
      setRegistros(Array.isArray(data) ? data : []);
    } catch (err) {
      setMensaje({
        tipo: 'danger',
        texto: `No se pudo conectar con /api/${ENTIDADES[key].endpoint}. Verifica que el backend esté corriendo en http://localhost:8080 (${err.message}).`,
      });
      setRegistros([]);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    if (!sesion) return;
    if (entidadesDisponibles.length > 0 && !entidadesDisponibles.includes(entidadActiva)) {
      setEntidadActiva(entidadesDisponibles[0]);
      return;
    }
    setEditId(null);
    setErrores({});
    setFormData(crearFormularioVacio(claveSegura));
    cargarRegistros(claveSegura);
  }, [sesion, claveSegura]);

  function handleChange(e, campo) {
    const { name, value, type, checked } = e.target;
    const nuevoValor = type === 'checkbox' ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: nuevoValor,
    }));

    const errorCampo = validarCampo(campo, nuevoValor);
    setErrores((prev) => ({
      ...prev,
      [name]: errorCampo,
    }));
  }

  function validarFormularioCompleto() {
    const nuevosErrores = {};
    let esValido = true;

    configActual.campos.forEach((campo) => {
      const err = validarCampo(campo, formData[campo.name]);
      if (err) {
        nuevosErrores[campo.name] = err;
        esValido = false;
      }
    });

    setErrores(nuevosErrores);
    return esValido;
  }

  function prepararPayload() {
    const payload = {};
    configActual.campos.forEach((campo) => {
      const val = formData[campo.name];
      if (campo.type === 'number') {
        payload[campo.name] = val === '' ? null : Number(val);
      } else if (campo.type === 'checkbox') {
        payload[campo.name] = Boolean(val);
      } else {
        payload[campo.name] = typeof val === 'string' ? val.trim() : val;
      }
    });
    return payload;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMensaje(null);

    if (editId && !permisos.puedeEditar) {
      setMensaje({ tipo: 'danger', texto: 'Tu rol actual no tiene permiso para editar registros.' });
      return;
    }
    if (!editId && !permisos.puedeCrear) {
      setMensaje({ tipo: 'danger', texto: 'Tu rol actual no tiene permiso para crear registros.' });
      return;
    }

    if (!validarFormularioCompleto()) {
      setMensaje({
        tipo: 'danger',
        texto: 'Revisa los campos marcados antes de enviar el formulario.',
      });
      return;
    }

    const payload = prepararPayload();
    const url = editId
      ? `${API_BASE}/${configActual.endpoint}/${editId}`
      : `${API_BASE}/${configActual.endpoint}`;
    const method = editId ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Error HTTP ${res.status}`);
      setMensaje({
        tipo: 'success',
        texto: editId
          ? `Registro #${editId} actualizado en ${configActual.label}.`
          : `Nuevo registro agregado a ${configActual.label}.`,
      });
      setEditId(null);
      setErrores({});
      setFormData(crearFormularioVacio(claveSegura));
      await cargarRegistros(claveSegura);
    } catch (err) {
      setMensaje({
        tipo: 'danger',
        texto: `Error al guardar: ${err.message}`,
      });
    }
  }

  function handleEditar(item) {
    if (!permisos.puedeEditar) return;
    const nuevoForm = {};
    configActual.campos.forEach((campo) => {
      nuevoForm[campo.name] =
        campo.type === 'checkbox' ? Boolean(item[campo.name]) : (item[campo.name] ?? '');
    });
    setFormData(nuevoForm);
    setErrores({});
    setEditId(item.id);
    setMensaje(null);
  }

  async function handleEliminar(id) {
    if (!permisos.puedeEliminar) return;
    setMensaje(null);
    try {
      const res = await fetch(`${API_BASE}/${configActual.endpoint}/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok) throw new Error(`Error HTTP ${res.status}`);
      setMensaje({
        tipo: 'warning',
        texto: `Registro #${id} eliminado de ${configActual.label}.`,
      });
      if (editId === id) {
        setEditId(null);
        setErrores({});
        setFormData(crearFormularioVacio(claveSegura));
      }
      await cargarRegistros(claveSegura);
    } catch (err) {
      setMensaje({
        tipo: 'danger',
        texto: `Error al eliminar: ${err.message}`,
      });
    }
  }

  if (!sesion) {
    return (
      <div className="min-vh-100 d-flex flex-column">
        <header className="pf-header py-3 mb-4 shadow-sm">
          <div className="container d-flex flex-wrap justify-content-between align-items-center gap-2">
            <div>
              <h1 className="h4 mb-0">Clínica Veterinaria Patitas Felices</h1>
              <small className="opacity-75">Acceso al Sistema — DSY1104</small>
            </div>
            <span className="badge pf-brand-badge px-3 py-2">Sesión Requerida</span>
          </div>
        </header>

        <main className="container flex-grow-1 d-flex align-items-center justify-content-center pb-5">
          <section className="card pf-card shadow-sm w-100" style={{ maxWidth: '460px' }}>
            <div className="pf-card-header">Iniciar Sesión</div>
            <div className="card-body">
              {loginError && (
                <div className="alert alert-danger" role="alert">
                  {loginError}
                </div>
              )}

              <form onSubmit={handleLoginSubmit} noValidate>
                <div className="mb-3">
                  <label htmlFor="loginCorreo" className="form-label">
                    Correo electrónico
                  </label>
                  <input
                    id="loginCorreo"
                    name="loginCorreo"
                    type="email"
                    autoComplete="username"
                    placeholder="admin@duoc.cl"
                    className="form-control"
                    value={loginCorreo}
                    onChange={(e) => setLoginCorreo(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="loginPassword" className="form-label">
                    Contraseña
                  </label>
                  <input
                    id="loginPassword"
                    name="loginPassword"
                    type="password"
                    autoComplete="current-password"
                    placeholder="••••••••"
                    className="form-control"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn-primary w-100 mb-3">
                  Ingresar
                </button>
              </form>

              <hr />
              <div className="pf-field-hint mb-2">Acceso rápido para pruebas de rol:</div>
              <div className="d-flex flex-wrap gap-2">
                {USUARIOS_DEMO.map((u) => (
                  <button
                    key={u.correo}
                    type="button"
                    className="btn btn-sm btn-outline-secondary"
                    onClick={() => {
                      setLoginCorreo(u.correo);
                      setLoginPassword(u.password);
                      setLoginError('');
                    }}
                  >
                    {u.rol}
                  </button>
                ))}
              </div>
            </div>
          </section>
        </main>

        <footer className="pf-footer py-3 mt-auto">
          <div className="container d-flex flex-wrap justify-content-between align-items-center gap-2">
            <span>Clínica Veterinaria Patitas Felices — Proyecto DSY1104</span>
            <span>Control de Acceso por Roles</span>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <div className="min-vh-100 d-flex flex-column">
      <header className="pf-header py-3 mb-4 shadow-sm">
        <div className="container d-flex flex-wrap justify-content-between align-items-center gap-2">
          <div>
            <h1 className="h4 mb-0">Clínica Veterinaria Patitas Felices</h1>
            <small className="opacity-75">
              {sesion.nombre} ({sesion.rol}) — DSY1104
            </small>
          </div>
          <div className="d-flex align-items-center gap-2">
            <span className="badge pf-brand-badge px-3 py-2">Rol: {sesion.rol}</span>
            <button
              type="button"
              className="btn btn-sm btn-outline-light"
              onClick={handleCerrarSesion}
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      <nav className="container mb-4" aria-label="Módulos permitidos">
        <ul className="nav nav-pills pf-nav-pills flex-wrap gap-2">
          {entidadesDisponibles.map((key) => (
            <li className="nav-item" key={key}>
              <button
                type="button"
                className={`nav-link ${claveSegura === key ? 'active' : ''}`}
                onClick={() => setEntidadActiva(key)}
              >
                {ENTIDADES[key].label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <main className="container flex-grow-1 pb-5">
        <section className="card pf-card mb-4 shadow-sm" aria-label="Presentación clínica">
          <div className="row g-0 align-items-center">
            <div className="col-md-8 p-4">
              <h2 className="h5 mb-2">Bienvenidos a Patitas Felices</h2>
              <p className="text-muted mb-0">
                Perfil activo: <strong>{sesion.rol}</strong>. Los módulos y acciones mostrados
                se adaptan automáticamente a los permisos asignados a tu sesión.
              </p>
            </div>
            <div className="col-md-4 p-3 text-center">
              <img
                src={heroImg}
                alt="Atención veterinaria en Clínica Patitas Felices"
                className="rounded img-fluid"
              />
            </div>
          </div>
        </section>

        {mensaje && (
          <div className={`alert alert-${mensaje.tipo} alert-dismissible fade show`} role="alert">
            {mensaje.texto}
            <button
              type="button"
              className="btn-close"
              onClick={() => setMensaje(null)}
              aria-label="Cerrar"
            />
          </div>
        )}

        <div className="row g-4">
          <section className="col-lg-4" aria-label="Formulario de registro">
            <article className="card pf-card shadow-sm">
              <div className="pf-card-header">
                {editId
                  ? `Editar ${configActual.label} #${editId}`
                  : `Nuevo en ${configActual.label}`}
              </div>
              <div className="card-body">
                <form onSubmit={handleSubmit} noValidate>
                  {configActual.campos.map((campo) =>
                    campo.type === 'checkbox' ? (
                      <div className="mb-3" key={campo.name}>
                        <div className="form-check">
                          <input
                            id={campo.name}
                            name={campo.name}
                            type="checkbox"
                            className="form-check-input"
                            checked={Boolean(formData[campo.name])}
                            onChange={(e) => handleChange(e, campo)}
                          />
                          <label htmlFor={campo.name} className="form-check-label">
                            {campo.label}
                          </label>
                        </div>
                        {campo.hint && <div className="pf-field-hint">{campo.hint}</div>}
                      </div>
                    ) : (
                      <div className="mb-3" key={campo.name}>
                        <label htmlFor={campo.name} className="form-label">
                          {campo.label}
                        </label>
                        <input
                          id={campo.name}
                          name={campo.name}
                          type={campo.type}
                          step={campo.step || undefined}
                          placeholder={campo.placeholder}
                          autoComplete="off"
                          className={`form-control ${errores[campo.name] ? 'is-invalid' : ''}`}
                          value={formData[campo.name] ?? ''}
                          onChange={(e) => handleChange(e, campo)}
                        />
                        {campo.hint && !errores[campo.name] && (
                          <div className="pf-field-hint">{campo.hint}</div>
                        )}
                        {errores[campo.name] && (
                          <div className="pf-field-error" role="alert">
                            {errores[campo.name]}
                          </div>
                        )}
                      </div>
                    )
                  )}

                  <div className="d-flex gap-2">
                    <button
                      type="submit"
                      className="btn btn-primary flex-grow-1"
                      disabled={editId ? !permisos.puedeEditar : !permisos.puedeCrear}
                    >
                      {editId ? 'Actualizar' : 'Guardar'}
                    </button>
                    {editId && (
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => {
                          setEditId(null);
                          setErrores({});
                          setFormData(crearFormularioVacio(claveSegura));
                        }}
                      >
                        Cancelar
                      </button>
                    )}
                  </div>
                </form>
              </div>
            </article>
          </section>

          <section className="col-lg-8" aria-label="Listado de registros">
            <article className="card pf-card shadow-sm">
              <div className="pf-card-header d-flex justify-content-between align-items-center">
                <span>Listado de {configActual.label}</span>
                <button
                  type="button"
                  className="btn btn-sm btn-outline-secondary"
                  onClick={() => cargarRegistros(claveSegura)}
                >
                  Recargar
                </button>
              </div>
              <div className="card-body table-responsive">
                {cargando ? (
                  <p className="text-muted mb-0">Cargando registros...</p>
                ) : registros.length === 0 ? (
                  <p className="text-muted mb-0">No hay registros en {configActual.label}.</p>
                ) : (
                  <table className="table table-striped table-hover pf-table align-middle mb-0">
                    <thead>
                      <tr>
                        <th>ID</th>
                        {configActual.campos.map((c) => (
                          <th key={c.name}>{c.label}</th>
                        ))}
                        {(permisos.puedeEditar || permisos.puedeEliminar) && <th>Acciones</th>}
                      </tr>
                    </thead>
                    <tbody>
                      {registros.map((item) => (
                        <tr key={item.id}>
                          <td>{item.id}</td>
                          {configActual.campos.map((c) => (
                            <td key={c.name}>
                              {c.type === 'checkbox'
                                ? item[c.name]
                                  ? 'Sí'
                                  : 'No'
                                : String(item[c.name] ?? '')}
                            </td>
                          ))}
                          {(permisos.puedeEditar || permisos.puedeEliminar) && (
                            <td className="text-nowrap">
                              {permisos.puedeEditar && (
                                <button
                                  type="button"
                                  className="btn btn-sm btn-warning me-1"
                                  onClick={() => handleEditar(item)}
                                >
                                  Editar
                                </button>
                              )}
                              {permisos.puedeEliminar && (
                                <button
                                  type="button"
                                  className="btn btn-sm btn-danger"
                                  onClick={() => handleEliminar(item.id)}
                                >
                                  Eliminar
                                </button>
                              )}
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </article>
          </section>
        </div>
      </main>

      <footer className="pf-footer py-3 mt-auto">
        <div className="container d-flex flex-wrap justify-content-between align-items-center gap-2">
          <span>Clínica Veterinaria Patitas Felices — Proyecto DSY1104</span>
          <span>React + Bootstrap + Spring Boot REST API</span>
        </div>
      </footer>
    </div>
  );
}
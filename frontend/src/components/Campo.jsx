import { forwardRef, useState } from 'react';

const ICONOS = {
  correo: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
  ),
  candado: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /><path d="M12 15v2" /></svg>
  ),
  usuario: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>
  ),
  telefono: (
    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></svg>
  ),
};

const Campo = forwardRef(function Campo({ etiqueta, error, icono, type = 'text', ...props }, ref) {
  const [visible, setVisible] = useState(false);
  const esPassword = type === 'password';

  return (
    <label className={`campo ${error ? 'campo--error' : ''} ${icono ? 'campo--icono' : ''}`}>
      <span className="campo__etiqueta">{etiqueta}</span>
      <span className="campo__control">
        {icono && <span className="campo__icono">{ICONOS[icono]}</span>}
        <input ref={ref} type={esPassword && visible ? 'text' : type} aria-invalid={Boolean(error)} {...props} />
        {esPassword && (
          <button type="button" className="campo__ojo" onClick={() => setVisible(!visible)}>
            {visible ? 'Ocultar' : 'Mostrar'}
          </button>
        )}
      </span>
      {error && <span className="campo__mensaje">{error}</span>}
    </label>
  );
});

export default Campo;

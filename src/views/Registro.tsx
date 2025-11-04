import React from 'react';
import { Link } from 'react-router-dom';

function Registro() {
  return (
    <>
      {/* --- HERO --- */}
      <section className="py-5 text-center" style={{ background: 'linear-gradient(135deg, #f9f7f4 50%, #e8f0e8 100%)' }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '3.5rem', color: '#8e685a' }}>
          Regístrate
        </h1>
        <p className="lead text-secondary">Únete a HuertoHogar y disfruta de la frescura del campo.</p>
      </section>

      {/* --- FORMULARIO --- */}
      <section className="py-5">
        <div className="container" style={{ maxWidth: '500px' }}>
          <div className="card border-0 shadow-lg p-4 p-md-5" style={{ borderRadius: '20px' }}>
            <div className="card-body">
              <form>
                <div className="mb-3">
                  <label htmlFor="nombre" className="form-label fw-bold">Nombre completo</label>
                  <input type="text" className="form-control form-control-lg" id="nombre" placeholder="Ej: Juan Pérez" required />
                </div>
                <div className="mb-3">
                  <label htmlFor="correo" className="form-label fw-bold">Correo electrónico</label>
                  <input type="email" className="form-control form-control-lg" id="correo" placeholder="correo@ejemplo.com" required />
                </div>
                <div className="mb-3">
                  <label htmlFor="password" className="form-label fw-bold">Contraseña</label>
                  <input type="password" className="form-control form-control-lg" id="password" placeholder="Mínimo 8 caracteres" required />
                </div>
                <div className="mb-3">
                  <label htmlFor="confirm-password" className="form-label fw-bold">Confirmar contraseña</label>
                  <input type="password" className="form-control form-control-lg" id="confirm-password" placeholder="Repite tu contraseña" required />
                </div>
                <div className="form-check mb-3">
                  <input className="form-check-input" type="checkbox" id="terminos" required />
                  <label className="form-check-label" htmlFor="terminos">
                    Acepto los <a href="#" style={{ color: '#5c8b5e' }}>Términos y Condiciones</a>
                  </label>
                </div>
                <button type="submit" className="btn btn-primary w-100 btn-lg mt-3" style={{ borderRadius: '50px', fontWeight: 700 }}>
                  Registrarse
                </button>
                
                <hr className="my-4" />
                
                <p className="text-center text-secondary">
                  ¿Ya tienes una cuenta? 
                  <Link to="/login" className="fw-bold ms-1" style={{ color: '#5c8b5e', textDecoration: 'none' }}>
                    Inicia Sesión
                  </Link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Registro;
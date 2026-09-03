"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Send,
  MapPin,
  CheckCircle,
} from "lucide-react";
import { DEMO_DOCTOR_PROFILE } from "@/domain/data/demo-content";


export function ContactAndCollaborations() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    institution: "",
    topic: "tesis",
    message: "",
  });

  const doc = DEMO_DOCTOR_PROFILE;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contacto" className="py-16 lg:py-24 border-b border-line relative">
      <div className="space-y-12">
        {/* Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs text-emerald-400 uppercase tracking-widest font-semibold">
            <Mail className="w-4 h-4" />
            <span>VINCULACIÓN, TESIS & CONTACTO</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-slate-100 tracking-tight">
            Colaboración Científica & Académica
          </h2>
          <p className="font-sans text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
            Abierto a proyectos de investigación aplicada con centros hospitalarios, estancias de investigación, dirección de tesis de posgrado y cooperación técnica industrial.
          </p>
        </div>

        {/* Two-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Form */}
          <div className="lg:col-span-7 editorial-card p-6 sm:p-8 space-y-6">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-4"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-950 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-2xl text-slate-100 font-medium">
                  Mensaje Enviado con Éxito
                </h3>
                <p className="font-sans text-sm text-ink-muted max-w-md mx-auto">
                  Gracias por tu interés en colaborar con el Laboratorio de Visión por Computadora. El Dr. Raúl Castro Ortega responderá a tu solicitud a la brevedad.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="font-mono text-xs text-accent hover:underline pt-2 block mx-auto"
                >
                  Enviar otro mensaje
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-ink-muted uppercase">Nombre Completo</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Dra. / Dr. / Ing. ..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-paper-deep border border-line text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-accent"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-ink-muted uppercase">Correo Institucional</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="usuario@universidad.edu.mx"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-paper-deep border border-line text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-accent"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-mono text-ink-muted uppercase">Institución / Hospital / Empresa</label>
                    <input
                      type="text"
                      value={formData.institution}
                      onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                      placeholder="UPT / Centro Médico / Empresa"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-paper-deep border border-line text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-accent"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="font-mono text-ink-muted uppercase">Tipo de Interés</label>
                    <select
                      value={formData.topic}
                      onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-paper-deep border border-line text-slate-200 focus:outline-none focus:border-accent"
                    >
                      <option value="tesis">Dirección de Tesis (Maestría / Doctorado)</option>
                      <option value="clinica">Validación Clínica de Termografía</option>
                      <option value="proyecto">Proyecto de Investigación Conjunto</option>
                      <option value="conferencia">Invitación a Congreso / Seminario</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-mono text-ink-muted uppercase">Descripción de la Propuesta</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Detalles sobre el proyecto, antecedentes o propuesta de investigación..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-paper-deep border border-line text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-accent resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-accent text-slate-950 font-bold font-mono text-xs hover:bg-sky-300 transition-all flex items-center justify-center gap-2 shadow-md shadow-accent/20"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar Solicitud Académica</span>
                </button>
              </form>
            )}
          </div>

          {/* Right: Laboratory Location & Credentials */}
          <div className="lg:col-span-5 space-y-6">
            <div className="editorial-card p-6 sm:p-7 space-y-5">
              <div className="flex items-center gap-2 font-mono text-xs text-accent uppercase font-semibold">
                <MapPin className="w-4 h-4" />
                <span>SEDE Y LABORATORIO</span>
              </div>

              <div className="space-y-3 font-sans text-xs">
                <div>
                  <div className="font-bold text-slate-100 text-sm">{doc.affiliation}</div>
                  <div className="text-ink-muted mt-0.5">{doc.department}</div>
                </div>

                <div className="p-4 rounded-xl bg-paper-deep border border-line space-y-1.5 font-mono text-[11px]">
                  <div className="text-slate-300">
                    <strong>Ubicación:</strong> Calle Ingenierías #1, Col. Huapalcalco, C.P. 43629, Tulancingo de Bravo, Hidalgo, México.
                  </div>
                  <div className="text-accent">
                    <strong>Correo Directo:</strong> {doc.email}
                  </div>
                </div>

                <div className="space-y-2 pt-2 border-t border-line font-mono text-[11px]">
                  <div className="text-ink-muted uppercase">Líneas de Vinculación Abiertas:</div>
                  <ul className="space-y-1 text-slate-300">
                    <li className="flex items-center gap-1.5">
                      <span className="text-emerald-400">✓</span>
                      <span>Estudiantes de Doctorado en Optomecatrónica (UPT)</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <span className="text-emerald-400">✓</span>
                      <span>Maestría en Computación Óptica</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <span className="text-emerald-400">✓</span>
                      <span>Protocolos Clínicos con Hospitales Oncológicos</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

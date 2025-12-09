import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

const aprendizajes = [
  "Aplicar un patrón de arquitectura desacoplado.",
  "Integrar servicios externos de IA.",
  "Construir un chatbot funcional dentro de la lógica del negocio.",
  "Implementar código seguro, modular y mantenible.",
  "Justificar decisiones técnicas y defender tu solución.",
];

export default function ResumenCurso() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section 
      id="resumen" 
      ref={ref}
      className="py-24 px-6 bg-white"
    >
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-3xl md:text-4xl font-light mb-12 text-center text-gray-900 tracking-tight">
            Resumen del Curso
          </h2>
          
          <motion.p 
            className="text-lg text-gray-600 mb-6 leading-relaxed font-light"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Este curso organiza la estructura lógica de la evaluación de la asignatura Desarrollo de Software 
            Comercial Web, integrando los aportes construidos en los trabajos previos del módulo de Evaluación 
            por Competencias.
          </motion.p>

          <motion.p 
            className="text-lg text-gray-600 mb-16 leading-relaxed font-light"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Su propósito es asegurar un proceso formativo coherente, verificable y orientado al desarrollo de 
            la competencia principal: la construcción de un sistema comercial web que utilice IA de forma 
            robusta y arquitectónicamente sólida.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-xl md:text-2xl font-light mb-8 text-gray-900 tracking-tight">
              En este curso aprenderás a:
            </h3>
            
            <ul className="space-y-5">
              {aprendizajes.map((aprendizaje, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-5 text-lg text-gray-700 font-light"
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.05 }}
                >
                  <span className="text-gray-400 text-xl mt-1">—</span>
                  <span>{aprendizaje}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}


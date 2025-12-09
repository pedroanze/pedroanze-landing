import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

export default function MisionCurso() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section 
      id="mision" 
      ref={ref}
      className="py-24 px-6 bg-gray-50"
    >
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-3xl md:text-4xl font-light mb-12 text-gray-900 text-center tracking-tight">
            Misión del Curso
          </h2>
          
          <div className="bg-white p-10 md:p-14 border-l border-gray-300">
            <motion.p 
              className="text-lg md:text-xl text-gray-700 leading-relaxed font-light"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Desarrollar en el estudiante la capacidad de construir un sistema de información web comercial 
              integrando servicios externos de IA mediante patrones arquitectónicos desacoplados que aseguren 
              mantenibilidad, escalabilidad y seguridad, aplicando estándares profesionales de desarrollo de software.
            </motion.p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


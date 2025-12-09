import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

const puntos = [
  "Integrar IA mediante servicios desacoplados.",
  "Diseñar una arquitectura clara y modular.",
  "Implementar un chatbot dentro del sistema comercial.",
  "Aplicar estándares de seguridad y calidad del código.",
];

export default function CompetenciaCentral() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section 
      id="competencia" 
      ref={ref}
      className="py-24 px-6 bg-gray-50"
    >
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-3xl md:text-4xl font-light mb-12 text-center text-gray-900 tracking-tight">
            Competencia a Desarrollar
          </h2>
          
          <div className="bg-white text-gray-900 p-10 md:p-14 mb-12">
            <motion.p 
              className="text-lg md:text-xl leading-relaxed font-light"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Desarrollar un sistema de información web comercial integrando servicios externos de IA y 
              aplicando patrones de arquitectura de software que aseguren la mantenibilidad y escalabilidad del producto.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-xl md:text-2xl font-light mb-8 text-gray-900 tracking-tight">
              Esto implica:
            </h3>
            
            <ul className="space-y-5">
              {puntos.map((punto, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-5 text-lg text-gray-700 font-light"
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                >
                  <span className="text-gray-900 text-lg mt-1 flex-shrink-0">•</span>
                  <span>{punto}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}


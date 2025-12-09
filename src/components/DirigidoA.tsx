import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

export default function DirigidoA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section 
      id="dirigido" 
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
            ¿A quién va dirigido?
          </h2>
          
          <motion.div
            className="bg-gray-50 p-10 md:p-14"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-lg md:text-xl text-gray-600 leading-relaxed font-light">
              Este curso está dirigido a estudiantes y profesionales de desarrollo web, ingeniería de software 
              o áreas afines que deseen aprender a integrar IA en sistemas comerciales utilizando patrones 
              arquitectónicos profesionales y buenas prácticas de desarrollo.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}


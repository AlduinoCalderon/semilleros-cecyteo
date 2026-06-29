import Image from "next/image";
import SlideDeck from "@/components/SlideDeck";
import ActionCard from "@/components/ActionCard";
import { Rocket, Target, Users, BookOpen, Monitor, Award, Zap, Lightbulb, Compass, MonitorPlay, Hammer } from "lucide-react";

export default function Presentation() {
  return (
    <main className="w-full h-full text-[var(--text-main)]">
      <SlideDeck>
        {/* SLIDE 1: Portada */}
        <div className="flex flex-col items-center justify-center text-center space-y-8 animate-in fade-in zoom-in duration-700">
          <div className="logo-maker-wrapper">
            {/* The Logo from the public folder, let's copy Logo folder later or just point to /Logo/Horizontal Letra Blanca.png if we moved it to public */}
            <Image 
              src="/Logo/Horizontal Letra Blanca.png" 
              alt="CECyTE Logo" 
              width={400} 
              height={160} 
              className="object-contain"
              priority
            />
            <span className="maker-text">Maker</span>
          </div>
          <div className="status-badge">
            <div className="pulse"></div> Proyecto Estratégico Institucional
          </div>
          <p className="max-w-2xl text-xl text-[var(--text-muted)] font-light leading-relaxed">
            Ecosistema de innovación integral diseñado para detonar el talento tecnológico y el desarrollo de
            nuestros estudiantes en todos los planteles.
          </p>
        </div>

        {/* SLIDE 2: Visión */}
        <div className="glass-card context-box w-full max-w-3xl">
          <h3 className="text-3xl font-bold mb-6 bg-gradient-to-r from-[var(--cecyte-green)] to-[var(--cecyte-cyan)] bg-clip-text text-transparent">
            Visión del Proyecto
          </h3>
          <p className="text-xl leading-relaxed">
            Establecer un modelo estandarizado y las herramientas necesarias para crear y hacer crecer comunidades de
            alumnos apasionados por la tecnología. El propósito fundamental es facilitar los espacios físicos, las
            plataformas digitales y la organización institucional para que la creatividad y el talento de los
            jóvenes se conviertan en el motor de su propio futuro.
          </p>
        </div>

        {/* SLIDE 3: Fase 1 */}
        <div className="w-full flex flex-col items-center">
          <div className="text-center mb-12">
            <span className="text-[var(--phase1)] font-bold tracking-widest uppercase text-sm mb-2 block">Fundación del Programa</span>
            <h2 className="text-4xl font-bold mb-4">Fase 1: Bases y Espacios</h2>
            <p className="text-[var(--text-muted)]">Establecimiento de las condiciones físicas y organizativas fundamentales en cada plantel.</p>
          </div>
          
          <div className="action-grid phase-1">
            <ActionCard 
              phase="phase-1"
              icon={<Hammer size={24} />}
              title="Espacios Maker"
              description="Acondicionamiento de laboratorios o aulas colaborativas con las herramientas necesarias para que los alumnos puedan experimentar e inventar."
            />
            <ActionCard 
              phase="phase-1"
              icon={<BookOpen size={24} />}
              title="Talleres y Charlas"
              description="Impartición de conocimientos técnicos y herramientas prácticas previas a las competencias, preparando a los estudiantes."
            />
            <ActionCard 
              phase="phase-1"
              icon={<Users size={24} />}
              title="Docentes Enlace"
              description="Selección y capacitación de profesores guía que servirán como motivadores y puentes clave de apoyo directo para los estudiantes."
            />
          </div>
        </div>

        {/* SLIDE 4: Fase 2 */}
        <div className="w-full flex flex-col items-center">
          <div className="text-center mb-12">
            <span className="text-[var(--phase2)] font-bold tracking-widest uppercase text-sm mb-2 block">Operación y Dinamización</span>
            <h2 className="text-4xl font-bold mb-4">Fase 2: Plataformas y Actividades</h2>
            <p className="text-[var(--text-muted)]">Puesta en marcha de las iniciativas que mantendrán a los estudiantes motivados, compitiendo y aprendiendo de los mejores.</p>
          </div>
          
          <div className="action-grid phase-2">
            <ActionCard 
              phase="phase-2"
              icon={<MonitorPlay size={24} />}
              title="Plataforma Central"
              description="Lanzamiento de un sitio web institucional donde los alumnos podrán enterarse de convocatorias, retos y mostrar los proyectos que han creado."
            />
            <ActionCard 
              phase="phase-2"
              icon={<Zap size={24} />}
              title="Hackatones y Retos"
              description="Organización de competencias de desarrollo tecnológico donde los alumnos resuelven problemáticas reales de su comunidad trabajando en equipo."
            />
            <ActionCard 
              phase="phase-2"
              icon={<Users size={24} />}
              title="Red de Mentoría"
              description="Sistema estructurado para conectar a nuestros talentos emergentes con profesionales y expertos externos que los puedan aconsejar."
            />
          </div>
        </div>

        {/* SLIDE 5: Fase 3 */}
        <div className="w-full flex flex-col items-center">
          <div className="text-center mb-12">
            <span className="text-[var(--phase3)] font-bold tracking-widest uppercase text-sm mb-2 block">Proyección de Vida</span>
            <h2 className="text-4xl font-bold mb-4">Fase 3: Inspiración y Futuro</h2>
            <p className="text-[var(--text-muted)]">Consolidación del ecosistema para transformar la perspectiva de los estudiantes, motivándolos a continuar su formación en el nivel superior.</p>
          </div>
          
          <div className="action-grid phase-3">
            <ActionCard 
              phase="phase-3"
              icon={<Target size={24} />}
              title="Descubrimiento de Pasión"
              description="Creación de grupos enfocados en áreas fascinantes como Inteligencia Artificial o Robótica, donde descubren su vocación a través de la creación."
            />
            <ActionCard 
              phase="phase-3"
              icon={<Lightbulb size={24} />}
              title="Proyección Transformadora"
              description="Impulsar proyectos que resuelvan problemas de su entorno, demostrándoles que la tecnología es una herramienta real para cambiar su vida y su comunidad."
            />
            <ActionCard 
              phase="phase-3"
              icon={<Compass size={24} />}
              title="Continuidad Académica"
              description="Sembrar una convicción tan fuerte que sean los mismos jóvenes quienes busquen llegar a la universidad para convertirse en agentes de cambio."
            />
          </div>
        </div>

        {/* SLIDE 6: Pilares */}
        <div className="w-full flex flex-col items-center text-center">
          <h2 className="text-5xl font-extrabold mb-16 tracking-tight">Impacto del Proyecto</h2>
          <div className="metrics-banner w-full max-w-5xl">
            <div className="metric-item">
              <div className="metric-val flex justify-center mb-4"><Lightbulb size={48} className="text-[var(--phase1)]" /></div>
              <div className="metric-label">Inspirar Vocaciones</div>
            </div>
            <div className="metric-item">
              <div className="metric-val flex justify-center mb-4"><Hammer size={48} className="text-[var(--phase2)]" /></div>
              <div className="metric-label">Crear Soluciones</div>
            </div>
            <div className="metric-item">
              <div className="metric-val flex justify-center mb-4"><Rocket size={48} className="text-[var(--phase3)]" /></div>
              <div className="metric-label">Transformar Futuros</div>
            </div>
          </div>
        </div>
      </SlideDeck>
    </main>
  );
}

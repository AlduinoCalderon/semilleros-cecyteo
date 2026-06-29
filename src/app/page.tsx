import Image from "next/image";
import SlideDeck from "@/components/SlideDeck";
import ActionCard from "@/components/ActionCard";
import { 
  Rocket, Target, Users, Monitor, Award, Zap, 
  Lightbulb, Compass, Hammer, TrendingUp, Code2, GraduationCap
} from "lucide-react";

export default function Presentation() {
  return (
    <main className="w-full h-full text-[var(--text-main)]">
      <SlideDeck>
        {/* SLIDE 1: PORTADA - EL HOOK */}
        <div className="flex flex-col items-center justify-center text-center space-y-8 animate-in fade-in zoom-in duration-700">
          <div className="logo-maker-wrapper mb-6">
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
          
          <div className="status-badge scale-110">
            <div className="pulse"></div> Proyecto Estratégico Institucional
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mt-6">
            El talento ya está en las aulas. <br className="hidden md:block" />
            <span className="bg-gradient-to-r from-[var(--cecyte-green)] to-[var(--cecyte-cyan)] bg-clip-text text-transparent">
              Nosotros vamos a detonarlo.
            </span>
          </h1>
          
          <p className="max-w-3xl text-xl text-[var(--text-muted)] font-light leading-relaxed mt-4">
            No más educación pasiva. Presentamos un modelo integral diseñado para transformar a nuestros estudiantes de consumidores digitales a <strong>creadores de tecnología</strong>.
          </p>
        </div>

        {/* SLIDE 2: LA VISIÓN - EL POR QUÉ */}
        <div className="w-full max-w-5xl flex flex-col items-center text-center">
          <div className="glass-card context-box w-full p-10 md:p-14 relative overflow-hidden group">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-[var(--cecyte-green)] opacity-5 rounded-full blur-3xl group-hover:opacity-10 transition-opacity"></div>
            
            <span className="text-[var(--cecyte-green)] font-bold tracking-widest uppercase text-sm mb-4 block">
              Nuestra Misión
            </span>
            <h3 className="text-3xl md:text-5xl font-bold mb-8">
              De aulas tradicionales a <br/>
              <span className="text-white">Hubs de Innovación</span>
            </h3>
            
            <p className="text-xl md:text-2xl leading-relaxed text-[var(--text-muted)] font-light">
              El objetivo no es solo enseñar a programar; es <strong>cambiar mentalidades</strong>. 
              <br/><br/>
              CECyTE Maker facilita espacios físicos de alto rendimiento, plataformas competitivas y el respaldo institucional necesario para que la creatividad de nuestros jóvenes se convierta en su <strong>principal ventaja competitiva</strong>.
            </p>
          </div>
        </div>

        {/* SLIDE 3: FASE 1 - CIMIENTOS SÓLIDOS */}
        <div className="w-full flex flex-col items-center">
          <div className="text-center mb-16">
            <span className="text-[var(--phase1)] font-bold tracking-widest uppercase text-sm mb-2 block">
              Fase 1: Infraestructura
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Cimientos Sólidos</h2>
            <p className="text-[var(--text-muted)] text-xl max-w-2xl mx-auto">
              No podemos exigir innovación sin las herramientas correctas. Preparamos el terreno para la disrupción.
            </p>
          </div>
          
          <div className="action-grid phase-1 w-full max-w-6xl">
            <ActionCard 
              phase="phase-1"
              icon={<Hammer size={28} />}
              title="Laboratorios Maker"
              description="Transformación de aulas estándar en ecosistemas colaborativos con kits de electrónica, hardware libre y herramientas de prototipado rápido."
            />
            <ActionCard 
              phase="phase-1"
              icon={<Users size={28} />}
              title="Docentes como Mentores"
              description="Capacitación intensiva para profesores enlace. Pasan de ser instructores tradicionales a facilitadores de innovación y guías técnicos."
            />
            <ActionCard 
              phase="phase-1"
              icon={<Code2 size={28} />}
              title="Inmersión Tecnológica"
              description="Ruta de aprendizaje acelerado (bootcamps) que dota a los alumnos de las bases de hardware y software necesarias antes de competir."
            />
          </div>
        </div>

        {/* SLIDE 4: FASE 2 - EL ECOSISTEMA VIVO */}
        <div className="w-full flex flex-col items-center">
          <div className="text-center mb-16">
            <span className="text-[var(--phase2)] font-bold tracking-widest uppercase text-sm mb-2 block">
              Fase 2: Dinamización
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Un Ecosistema Vivo</h2>
            <p className="text-[var(--text-muted)] text-xl max-w-2xl mx-auto">
              La teoría no basta. Fomentamos la competencia sana, la resolución de problemas reales y el trabajo en equipo.
            </p>
          </div>
          
          <div className="action-grid phase-2 w-full max-w-6xl">
            <ActionCard 
              phase="phase-2"
              icon={<Zap size={28} />}
              title="Hackatones CECyTE"
              description="Eventos de alto impacto donde los alumnos desarrollan soluciones tecnológicas para problemas de su comunidad bajo presión de tiempo."
            />
            <ActionCard 
              phase="phase-2"
              icon={<Monitor size={28} />}
              title="Plataforma Digital"
              description="El centro de operaciones virtual: convocatorias, ranking de planteles, vitrina de proyectos y portafolios de los alumnos destacados."
            />
            <ActionCard 
              phase="phase-2"
              icon={<Target size={28} />}
              title="Red de Expertos"
              description="Conexión directa entre nuestros alumnos top y profesionales de la industria tecnológica para mentorías y retroalimentación real."
            />
          </div>
        </div>

        {/* SLIDE 5: FASE 3 - IMPACTO A LARGO PLAZO */}
        <div className="w-full flex flex-col items-center">
          <div className="text-center mb-16">
            <span className="text-[var(--phase3)] font-bold tracking-widest uppercase text-sm mb-2 block">
              Fase 3: Trascendencia
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Proyectando el Futuro</h2>
            <p className="text-[var(--text-muted)] text-xl max-w-2xl mx-auto">
              Más allá del bachillerato. Convertimos la chispa de la curiosidad en trayectorias de vida profesionales.
            </p>
          </div>
          
          <div className="action-grid phase-3 w-full max-w-6xl">
            <ActionCard 
              phase="phase-3"
              icon={<Lightbulb size={28} />}
              title="Identidad STEM"
              description="Creación de clubes de IA, robótica y software. Los estudiantes se apropian de su identidad como creadores y solucionadores."
            />
            <ActionCard 
              phase="phase-3"
              icon={<TrendingUp size={28} />}
              title="Impacto Comunitario"
              description="Incubación de los mejores proyectos del hackaton para que se implementen y generen valor real en su contexto local."
            />
            <ActionCard 
              phase="phase-3"
              icon={<GraduationCap size={28} />}
              title="Trayectoria Universitaria"
              description="Convenios y proyección para que el talento Maker no se estanque, garantizando su acceso y éxito en la educación superior."
            />
          </div>
        </div>

        {/* SLIDE 6: CIERRE - CALL TO ACTION */}
        <div className="w-full flex flex-col items-center text-center">
          <div className="mb-6">
            <Award size={64} className="text-white opacity-20 mx-auto mb-4" />
          </div>
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight">
            El Retorno de Inversión es el <br/>
            <span className="bg-gradient-to-r from-[var(--cecyte-orange)] to-[var(--cecyte-green)] bg-clip-text text-transparent">
              Futuro de Nuestros Alumnos
            </span>
          </h2>
          
          <p className="text-xl text-[var(--text-muted)] max-w-3xl mb-16 font-light">
            Al invertir en CECyTE Maker, no estamos comprando equipo; estamos construyendo la infraestructura humana que transformará nuestro estado.
          </p>

          <div className="metrics-banner w-full max-w-5xl">
            <div className="metric-item group hover:border-[var(--phase1)] transition-colors">
              <div className="metric-val flex justify-center mb-4"><Lightbulb size={48} className="text-[var(--phase1)] group-hover:scale-110 transition-transform" /></div>
              <div className="metric-label text-white group-hover:text-[var(--phase1)] transition-colors">Inspirar Vocaciones</div>
            </div>
            <div className="metric-item group hover:border-[var(--phase2)] transition-colors">
              <div className="metric-val flex justify-center mb-4"><Hammer size={48} className="text-[var(--phase2)] group-hover:scale-110 transition-transform" /></div>
              <div className="metric-label text-white group-hover:text-[var(--phase2)] transition-colors">Crear Soluciones</div>
            </div>
            <div className="metric-item group hover:border-[var(--phase3)] transition-colors">
              <div className="metric-val flex justify-center mb-4"><Rocket size={48} className="text-[var(--phase3)] group-hover:scale-110 transition-transform" /></div>
              <div className="metric-label text-white group-hover:text-[var(--phase3)] transition-colors">Transformar Vidas</div>
            </div>
          </div>
        </div>
      </SlideDeck>
    </main>
  );
}

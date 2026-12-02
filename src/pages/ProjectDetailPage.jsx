import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  Calendar, 
  User, 
  Briefcase, 
  ShieldCheck, 
  Smartphone, 
  Globe, 
  Server, 
  Cpu, 
  ExternalLink,
  ChevronRight,
  Target,
  Lightbulb,
  Play,
  Video,
  Image as ImageIcon,
  Terminal,
  ShieldAlert,
  ZoomIn,
  X,
  Palette
} from 'lucide-react';
import { useRouter } from '../router';
import { portfolioProjects, proofReferences } from '../data/content';

export default function ProjectDetailPage({ projectId, onOpenQuote }) {
  const { navigate } = useRouter();

  // Find project by id
  const project = portfolioProjects.find((p) => String(p.id) === String(projectId)) || portfolioProjects[0];

  const [activeImage, setActiveImage] = useState(
    project.gallery && project.gallery.length > 0 ? project.gallery[0] : project.image
  );

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Web':          return <Globe className="w-4 h-4" />;
      case 'Mobile':       return <Smartphone className="w-4 h-4" />;
      case 'Cybersécurité':return <ShieldCheck className="w-4 h-4" />;
      case 'Réseau & Infra':return <Server className="w-4 h-4" />;
      case 'IA & Agents':  return <Cpu className="w-4 h-4" />;
      case 'Design':       return <Palette className="w-4 h-4" />;
      default:             return <Briefcase className="w-4 h-4" />;
    }
  };

  const galleryImages = project.gallery && project.gallery.length > 0
    ? project.gallery
    : [project.image];

  // Trouver si une référence / démo vidéo existe pour ce projet
  const matchedProof = proofReferences.find((ref) => 
    (project.proofId && ref.id === project.proofId) ||
    (ref.projectId && String(ref.projectId) === String(project.id)) ||
    ref.title.toLowerCase().includes(project.title.toLowerCase().slice(0, 10)) ||
    (project.client && ref.client.toLowerCase().includes(project.client.toLowerCase().slice(0, 8)))
  );

  const [activeMediaMode, setActiveMediaMode] = useState('photo');
  const [selectedVideoIdx, setSelectedVideoIdx] = useState(0);
  const [activePhaseFilter, setActivePhaseFilter] = useState('all');
  const [zoomedMedia, setZoomedMedia] = useState(null);

  useEffect(() => {
    setActiveImage(project.gallery && project.gallery.length > 0 ? project.gallery[0] : project.image);
    setActiveMediaMode('photo');
    setSelectedVideoIdx(0);
    setActivePhaseFilter('all');
    setZoomedMedia(null);
  }, [project.id]);

  useEffect(() => {
    if (!zoomedMedia) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setZoomedMedia(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedMedia]);

  const getRoleBadgeStyle = (roleType) => {
    switch (roleType) {
      case 'red':
        return 'bg-rose-500/15 text-rose-300 border-rose-500/30';
      case 'blue':
        return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30';
      default:
        return 'bg-sky-500/15 text-sky-300 border-sky-500/30';
    }
  };

  const currentVideoUrl = (matchedProof?.videoList && matchedProof.videoList[selectedVideoIdx])
    ? matchedProof.videoList[selectedVideoIdx].url
    : matchedProof?.videoUrl;

  const currentVideoPoster = (matchedProof?.videoList && matchedProof.videoList[selectedVideoIdx])
    ? (matchedProof.videoList[selectedVideoIdx].thumbnail || matchedProof.thumbnail)
    : (matchedProof?.thumbnail || activeImage);

  return (
    <div className="pt-28 min-h-screen bg-slate-50/60 pb-20">
      
      {/* Top Breadcrumb & Return button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-4">
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={() => navigate('portfolio')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white hover:bg-slate-100 text-[#0B2558] font-bold text-xs sm:text-sm border border-slate-200 shadow-sm transition-all cursor-pointer group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Retour au portfolio</span>
          </button>

          <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
            <span 
              onClick={() => navigate('portfolio')} 
              className="hover:text-sky-600 cursor-pointer hidden sm:inline"
            >
              Portfolio
            </span>
            <ChevronRight className="w-3.5 h-3.5 hidden sm:inline" />
            <span className="text-[#0B2558] max-w-[200px] sm:max-w-none truncate font-bold">
              {project.title}
            </span>
          </div>
        </div>
      </div>

      {/* Main Project Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        
        {/* Header Block */}
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm mb-8">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold">
              {getCategoryIcon(project.category)}
              <span>{project.category}</span>
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-bold shadow-xs">
              {project.status}
            </span>
            {project.year && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-medium">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>{project.year}</span>
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B2558] tracking-tight leading-tight mb-4">
            {project.title}
          </h1>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-50 border border-amber-200/70 text-amber-900 text-sm font-bold">
              <Sparkles className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{project.impact}</span>
            </div>

            {project.phases && project.phases.length > 0 && (
              <button
                type="button"
                onClick={() => document.getElementById('phases-etude-de-cas')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B2A6B] hover:bg-[#1565C0] text-white text-sm font-bold transition-all cursor-pointer shadow-sm"
              >
                <Terminal className="w-4 h-4 text-[#FBBF24]" />
                <span>Explorer l'étude phase par phase ({project.phases.length})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Gallery & Main visual showcase */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <h2 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0062FF]" />
              Démonstrations & Captures réelles
            </h2>

            {/* Toggle Video / Photo si démo vidéo disponible */}
            {matchedProof && (
              <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200/80 self-start sm:self-auto">
                <button
                  type="button"
                  onClick={() => setActiveMediaMode('photo')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeMediaMode === 'photo'
                      ? 'bg-white text-[#0B2558] shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <ImageIcon className="w-3.5 h-3.5 text-sky-600" />
                  <span>Photos & Captures</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveMediaMode('video')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    activeMediaMode === 'video'
                      ? 'bg-amber-400 text-slate-950 font-black shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>Démo en action / Vidéo</span>
                </button>
              </div>
            )}
          </div>

          {/* Mode Démo Vidéo en action */}
          {matchedProof && activeMediaMode === 'video' ? (
            <div className="space-y-4">
              {/* Sélecteur de vidéos si plusieurs démos sont disponibles */}
              {matchedProof.videoList && matchedProof.videoList.length > 1 && (
                <div className="flex flex-wrap items-center gap-2 p-2 bg-slate-100 rounded-2xl border border-slate-200">
                  <span className="text-xs font-bold text-[#0B2558] px-2 flex items-center gap-1.5">
                    <Video className="w-3.5 h-3.5 text-blue-600" />
                    Vidéos disponibles :
                  </span>
                  {matchedProof.videoList.map((vid, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedVideoIdx(idx)}
                      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        selectedVideoIdx === idx
                          ? 'bg-[#0B2A6B] text-white shadow-sm'
                          : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200'
                      }`}
                    >
                      <Play className={`w-3 h-3 ${selectedVideoIdx === idx ? 'fill-white' : 'fill-slate-600'}`} />
                      <span>{vid.title}</span>
                      <span className="text-[10px] opacity-75">({vid.duration})</span>
                    </button>
                  ))}
                </div>
              )}

              <div className="relative rounded-2xl overflow-hidden border border-slate-900 bg-slate-950 h-[320px] sm:h-[450px] lg:h-[520px] shadow-2xl flex items-center justify-center">
                {currentVideoUrl ? (
                  <video
                    key={currentVideoUrl}
                    src={currentVideoUrl}
                    controls
                    playsInline
                    poster={currentVideoPoster}
                    className="w-full h-full object-contain bg-black"
                  />
                ) : (
                  <>
                    <img
                      src={matchedProof.thumbnail || activeImage}
                      alt={matchedProof.title}
                      className="w-full h-full object-cover opacity-70"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/40" />

                    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center z-10">
                      <div className="w-20 h-20 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center shadow-2xl shadow-amber-400/40 mb-4 hover:scale-110 transition-transform cursor-pointer">
                        <Play className="w-8 h-8 fill-slate-950 ml-1" />
                      </div>
                      <span className="bg-slate-900/90 text-amber-300 border border-amber-400/30 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full mb-2">
                        {matchedProof.badge || "Démonstration en direct"}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-white max-w-lg mb-2">
                        {matchedProof.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-300 max-w-md">
                        {matchedProof.description}
                      </p>
                    </div>

                    <div className="absolute bottom-4 left-6 flex items-center gap-2">
                      <span className="bg-emerald-500 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-xs">
                        Vérifié sur le terrain
                      </span>
                      <span className="bg-slate-900/80 text-white text-[10px] font-semibold px-2.5 py-0.5 rounded-full border border-white/20">
                        {matchedProof.location || "En production"}
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Points forts de la démo */}
              <div className="p-4 bg-sky-50/60 rounded-2xl border border-sky-100 flex flex-wrap gap-4 items-center justify-between">
                <span className="text-xs font-bold text-[#0B2558]">Points certifiés lors du déploiement :</span>
                <div className="flex flex-wrap gap-3">
                  {matchedProof.highlights.map((h, idx) => (
                    <span key={idx} className="inline-flex items-center gap-1.5 text-xs text-slate-700 bg-white px-3 py-1 rounded-lg border border-slate-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Mode Captures d'écrans & Photos */
            <div>
              {/* Active Large Display */}
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 bg-slate-950 h-[320px] sm:h-[450px] lg:h-[520px] shadow-inner mb-4 flex items-center justify-center">
                <img
                  src={activeImage}
                  alt={project.title}
                  className="w-full h-full object-contain transition-all duration-300"
                />
              </div>

              {/* Thumbnails Strip */}
              {galleryImages.length > 1 && (
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 sm:gap-4">
                  {galleryImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(img)}
                      className={`relative rounded-xl overflow-hidden h-20 sm:h-24 border-2 transition-all cursor-pointer ${
                        activeImage === img
                          ? 'border-[#0062FF] ring-2 ring-[#0062FF]/20 shadow-md scale-[1.02]'
                          : 'border-slate-200 opacity-70 hover:opacity-100 hover:border-slate-300'
                      }`}
                    >
                      <img src={img} alt={`${project.title} capture ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Details Grid: Left Info & Right Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          
          {/* Left Column (2 cols) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Description & Overview */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
              <h3 className="text-lg font-black text-[#0B2558] mb-3 flex items-center gap-2">
                <Target className="w-5 h-5 text-[#0062FF]" />
                Contexte et présentation du projet
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {project.description}
              </p>
            </div>

            {/* Challenge & Solution */}
            {(project.challenge || project.solution) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {project.challenge && (
                  <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center mb-3">
                      <Target className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-[#0B2558] text-sm mb-2">Le Défi</h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {project.challenge}
                    </p>
                  </div>
                )}

                {project.solution && (
                  <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-3">
                      <Lightbulb className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-[#0B2558] text-sm mb-2">Notre Solution</h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {project.solution}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Key Results / Deliverables */}
            {project.results && project.results.length > 0 && (
              <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
                <h3 className="text-lg font-black text-[#0B2558] mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  Résultats & Livrables clés
                </h3>
                <ul className="space-y-3">
                  {project.results.map((res, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-700 bg-slate-50/80 p-3.5 rounded-2xl border border-slate-100">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span className="font-medium leading-relaxed">{res}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          </div>

          {/* Right Sidebar (1 col) */}
          <div className="space-y-6">
            
            {/* Tech stack card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
              <h3 className="text-sm font-black uppercase tracking-wider text-[#0B2558] mb-4 flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#0062FF]" />
                Technologies & Outils
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 text-[#0B2558] font-semibold text-xs border border-blue-100"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0062FF]" />
                    {tag}
                  </span>
                ))}
              </div>

              {/* Client & Role */}
              <div className="mt-6 pt-6 border-t border-slate-100 space-y-4">
                {project.client && (
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                      Client / Périmètre
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[#0B2558]">
                      {project.client}
                    </span>
                  </div>
                )}
                {project.role && (
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                      Rôle de notre équipe
                    </span>
                    <span className="text-xs sm:text-sm font-semibold text-slate-700">
                      {project.role}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* CTA Box */}
            <div className="bg-gradient-to-br from-[#0B2558] to-[#1565C0] rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
              <div className="relative z-10">
                <h4 className="text-xl font-black mb-2">Un projet similaire en vue ?</h4>
                <p className="text-xs text-sky-200 leading-relaxed mb-6">
                  Nos ingénieurs et architectes conçoivent des solutions adaptées à vos objectifs précis. Parlons-en dès aujourd'hui.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenQuote()}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-amber-400 hover:bg-amber-500 text-slate-950 font-black text-xs shadow-lg transition-all active:scale-95 cursor-pointer"
                >
                  <span>Demander un devis personnalisé</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

          </div>

        </div>

        {/* Interactive Phase-by-Phase Case Study (e.g., VulnRange-AD) */}
        {project.phases && project.phases.length > 0 && (
          <div id="phases-etude-de-cas" className="bg-[#060D1F] rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl text-white">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 pb-6 border-b border-slate-800">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest mb-3 bg-sky-950 border border-sky-500/30 text-sky-300">
                  <Terminal className="w-3.5 h-3.5 text-[#FBBF24]" />
                  <span>Étude de cas technique • Phase par Phase</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                  Déroulement détaillé de la <span className="text-[#FBBF24]">Kill Chain</span> & Détection
                </h2>
                <p className="text-slate-300 text-xs sm:text-sm mt-2 max-w-2xl leading-relaxed">
                  Parcourez chaque étape de la simulation, de l'infrastructure cible jusqu'à la compromission Active Directory et l'alerte Blue Team. Cliquez sur n'importe quelle capture pour l'agrandir en plein écran.
                </p>
              </div>
            </div>

            {/* Phase Filter Tabs */}
            <div className="flex flex-wrap gap-2 mb-8">
              <button
                type="button"
                onClick={() => setActivePhaseFilter('all')}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activePhaseFilter === 'all'
                    ? 'bg-[#FBBF24] text-slate-950 shadow-md'
                    : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-600 hover:text-white'
                }`}
              >
                Toutes les phases ({project.phases.length})
              </button>
              {project.phases.map((phase) => (
                <button
                  key={phase.id}
                  type="button"
                  onClick={() => setActivePhaseFilter(phase.id)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activePhaseFilter === phase.id
                      ? 'bg-[#1565C0] text-white shadow-md ring-2 ring-sky-400/30'
                      : 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-600 hover:text-white'
                  }`}
                >
                  <span className="text-[#FBBF24] font-mono">{phase.number}</span>
                  <span className="truncate max-w-[180px] sm:max-w-none">{phase.badge}</span>
                </button>
              ))}
            </div>

            {/* Phases List */}
            <div className="space-y-8">
              {project.phases
                .filter((phase) => activePhaseFilter === 'all' || phase.id === activePhaseFilter)
                .map((phase) => (
                  <div
                    key={phase.id}
                    className="bg-slate-900/75 rounded-2xl p-6 sm:p-8 border border-slate-800 hover:border-slate-700 transition-colors"
                  >
                    {/* Phase Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
                      <div className="flex items-start sm:items-center gap-3.5">
                        <div className="w-12 h-12 rounded-2xl bg-[#FBBF24]/15 border border-[#FBBF24]/30 text-[#FBBF24] flex items-center justify-center font-black text-sm shrink-0 font-mono">
                          {phase.number}
                        </div>
                        <div>
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border mb-1.5 ${getRoleBadgeStyle(phase.roleType)}`}>
                            {phase.badge}
                          </span>
                          <h3 className="text-lg sm:text-xl font-black text-white leading-snug">
                            {phase.title}
                          </h3>
                        </div>
                      </div>

                      {phase.mitre && phase.mitre.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 md:justify-end">
                          {phase.mitre.map((tag) => (
                            <span
                              key={tag}
                              className="px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 text-sky-300 font-mono text-[10.5px] font-semibold"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* 3-Column Technical Breakdown */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
                      <div className="bg-slate-950/70 rounded-xl p-4 border border-slate-800/80">
                        <div className="text-[11px] font-black uppercase tracking-wider text-[#FBBF24] mb-1.5 flex items-center gap-1.5">
                          <Target className="w-3.5 h-3.5" />
                          Objectif de la phase
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">{phase.objective}</p>
                      </div>

                      <div className="bg-slate-950/70 rounded-xl p-4 border border-slate-800/80">
                        <div className="text-[11px] font-black uppercase tracking-wider text-sky-400 mb-1.5 flex items-center gap-1.5">
                          <Terminal className="w-3.5 h-3.5" />
                          Analyse technique
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">{phase.analysis}</p>
                      </div>

                      <div className="bg-slate-950/70 rounded-xl p-4 border border-slate-800/80">
                        <div className="text-[11px] font-black uppercase tracking-wider text-emerald-400 mb-1.5 flex items-center gap-1.5">
                          <ShieldAlert className="w-3.5 h-3.5" />
                          Point clé sécurité
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed">{phase.takeaway}</p>
                      </div>
                    </div>

                    {/* Phase Screenshots */}
                    {phase.images && phase.images.length > 0 && (
                      <div className={`grid gap-4 ${
                        phase.images.length === 1
                          ? 'grid-cols-1 max-w-3xl'
                          : phase.images.length === 2
                          ? 'grid-cols-1 md:grid-cols-2'
                          : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                      }`}>
                        {phase.images.map((img, idx) => (
                          <div
                            key={idx}
                            onClick={() => setZoomedMedia(img)}
                            className="group bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 hover:border-[#FBBF24] transition-all cursor-pointer flex flex-col"
                          >
                            <div className="relative h-52 sm:h-56 bg-black overflow-hidden">
                              <img
                                src={img.src}
                                alt={img.title}
                                className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                              />
                              <div className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-slate-900/85 border border-white/20 text-white flex items-center justify-center opacity-80 group-hover:opacity-100 group-hover:bg-[#FBBF24] group-hover:text-slate-950 transition-all shadow-md">
                                <ZoomIn className="w-4 h-4" />
                              </div>
                            </div>
                            <div className="p-4 border-t border-slate-800/80 flex-grow">
                              <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-[#FBBF24] transition-colors mb-1">
                                {img.title}
                              </h4>
                              <p className="text-[11px] text-slate-400 leading-relaxed">
                                {img.caption}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        )}

      </div>

      {/* Fullscreen Lightbox for Phase Screenshots */}
      {zoomedMedia && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn"
          onClick={() => setZoomedMedia(null)}
        >
          <div
            className="relative w-full max-w-5xl bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[92vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-slate-800 bg-slate-900/90">
              <div className="text-sm font-bold text-white truncate">{zoomedMedia.title}</div>
              <button
                type="button"
                onClick={() => setZoomedMedia(null)}
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center border border-white/15 cursor-pointer shrink-0"
                aria-label="Fermer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 bg-black flex items-center justify-center overflow-hidden p-2 sm:p-4 min-h-0">
              <img
                src={zoomedMedia.src}
                alt={zoomedMedia.title}
                className="max-w-full max-h-[70vh] object-contain rounded-lg"
              />
            </div>
            {zoomedMedia.caption && (
              <div className="px-5 py-3.5 border-t border-slate-800 bg-slate-900/80 text-xs text-slate-300 leading-relaxed">
                {zoomedMedia.caption}
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}

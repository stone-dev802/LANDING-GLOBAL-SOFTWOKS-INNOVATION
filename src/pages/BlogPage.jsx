import React, { useState, useEffect } from 'react';
import { Clock, User, ArrowRight, CheckCircle, Loader2, X, Calendar, MessageCircle, Sparkles } from 'lucide-react';
import { blogPosts } from '../data/content';

const SectionPill = ({ children }) => (
  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest mb-5 bg-blue-100 text-blue-900">
    <span className="w-1.5 h-1.5 rounded-full bg-blue-600"/>
    {children}
  </span>
);

export default function BlogPage() {
  const [subEmail, setSubEmail] = useState('');
  const [subStatus, setSubStatus] = useState('idle'); // idle | loading | success | error
  const [subError, setSubError] = useState('');
  const [selectedPost, setSelectedPost] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedPost(null);
    };
    if (selectedPost) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedPost]);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!subEmail) return;
    setSubStatus('loading');
    setSubError('');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: subEmail }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Erreur lors de l\'inscription.');
      }
      setSubStatus('success');
      setSubEmail('');
    } catch (err) {
      setSubStatus('error');
      setSubError(err.message || 'Une erreur est survenue. Réessayez.');
    }
  };

  return (
    <div className="pt-28 bg-slate-50/70 min-h-screen relative overflow-hidden">

      {/* Decorative corner blobs */}
      <div className="absolute top-0 left-0 w-56 h-56 bg-gradient-to-br from-[#0B2A6B]/12 via-sky-400/8 to-transparent rounded-br-[120px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-56 h-56 bg-gradient-to-bl from-[#FBBF24]/18 via-amber-200/8 to-transparent rounded-bl-[120px] pointer-events-none" />

      {/* Page Header — same style as Services */}
      <section className="pt-10 pb-10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center gap-4 mb-3">
            <span className="w-10 sm:w-16 h-1 bg-[#FBBF24] rounded-full" />
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#0B2A6B] tracking-tight">
              Notre Blog
            </h1>
            <span className="w-10 sm:w-16 h-1 bg-[#FBBF24] rounded-full" />
          </div>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto font-medium">
            Nos experts partagent leurs connaissances sur les tendances technologiques, la cybersécurité et l'innovation digitale en Afrique.
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Featured article (first) */}
          <div className="mb-12 group">
            <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-[#1565C0] hover:shadow-2xl shadow-sm transition-all duration-300 grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-72 lg:h-auto overflow-hidden">
                <img src={blogPosts[0].image} alt={blogPosts[0].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0B2A6B]/20"/>
                <span className="absolute top-4 left-4 bg-[#FBBF24] text-slate-950 text-[10px] font-black px-3 py-1 rounded-full">
                  À la une
                </span>
              </div>
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                <span className="inline-block text-[11px] font-bold text-[#1565C0] uppercase tracking-widest mb-3">
                  {blogPosts[0].category}
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#0B2A6B] mb-4 group-hover:text-[#1565C0] transition-colors">
                  {blogPosts[0].title}
                </h2>
                <p className="text-slate-600 leading-relaxed mb-6">{blogPosts[0].excerpt}</p>
                <div className="flex items-center gap-4 text-xs text-slate-500 mb-6">
                  <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5"/>{blogPosts[0].author}</span>
                  <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5"/>{blogPosts[0].readTime} de lecture</span>
                  <span>{blogPosts[0].date}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedPost(blogPosts[0])}
                  className="self-start inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B2A6B] hover:bg-[#1565C0] text-white font-bold text-sm transition-all cursor-pointer">
                  Lire l'article <ArrowRight className="w-4 h-4"/>
                </button>
              </div>
            </div>
          </div>

          {/* Other articles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {blogPosts.slice(1).map((post) => (
              <div key={post.id}
                onClick={() => setSelectedPost(post)}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-200 hover:border-[#1565C0] hover:shadow-xl shadow-sm transition-all duration-300 hover:-translate-y-1 cursor-pointer">
                <div className="relative h-52 overflow-hidden">
                  <img src={post.image} alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"/>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B2A6B]/60 to-transparent"/>
                  <span className="absolute top-4 left-4 bg-[#FBBF24] text-slate-950 text-[10px] font-bold px-2.5 py-0.5 rounded-full">
                    {post.category}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-black text-[#0B2A6B] mb-2 group-hover:text-[#1565C0] transition-colors">{post.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1"><User className="w-3.5 h-3.5"/>{post.author}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5"/>{post.readTime}</span>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); setSelectedPost(post); }}
                      className="flex items-center gap-1 font-bold text-[#1565C0] hover:text-[#0B2A6B] transition-colors cursor-pointer">
                      Lire <ArrowRight className="w-3.5 h-3.5"/>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Newsletter signup */}
          <div className="mt-16 bg-gradient-to-r from-[#0B2A6B] to-[#1565C0] rounded-3xl p-10 text-center text-white">
            <h3 className="text-2xl font-black mb-2">Restez informé(e) de nos actualités</h3>
            <p className="text-slate-300 text-sm mb-6">Recevez nos derniers articles et conseils tech directement dans votre boîte mail.</p>

            {subStatus === 'success' ? (
              <div className="flex items-center justify-center gap-3 py-3">
                <CheckCircle className="w-6 h-6 text-emerald-400"/>
                <p className="text-emerald-300 font-bold text-sm">Merci ! Vous êtes bien inscrit(e) à notre newsletter.</p>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row max-w-md mx-auto gap-3">
                <input
                  type="email"
                  required
                  value={subEmail}
                  onChange={e => setSubEmail(e.target.value)}
                  placeholder="Votre adresse email"
                  className="flex-grow px-5 py-3 rounded-full bg-white/10 border border-white/20 text-white placeholder-slate-300 text-sm focus:outline-none focus:border-[#FBBF24] transition-colors"
                />
                <button
                  type="submit"
                  disabled={subStatus === 'loading'}
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FBBF24] hover:bg-[#F59E0B] disabled:opacity-60 text-slate-950 font-black text-sm transition-all cursor-pointer"
                >
                  {subStatus === 'loading' ? (
                    <><Loader2 className="w-4 h-4 animate-spin"/> Envoi...</>
                  ) : "S'abonner"}
                </button>
              </form>
            )}
            {subStatus === 'error' && (
              <p className="mt-3 text-red-300 text-xs">{subError}</p>
            )}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {selectedPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-sm"
          onClick={() => setSelectedPost(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cover image */}
            <div className="relative h-52 sm:h-64 shrink-0 overflow-hidden bg-[#0B2A6B]">
              <img
                src={selectedPost.image}
                alt={selectedPost.title}
                className="w-full h-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2A6B] via-[#0B2A6B]/40 to-transparent" />
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                aria-label="Fermer l'article"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-950/60 hover:bg-slate-950 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-white">
                <span className="inline-block bg-[#FBBF24] text-slate-950 text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full mb-2">
                  {selectedPost.category}
                </span>
                <h2 className="text-xl sm:text-2xl font-black leading-snug">
                  {selectedPost.title}
                </h2>
              </div>
            </div>

            {/* Scrollable body */}
            <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pb-4 border-b border-slate-100">
                <span className="flex items-center gap-1.5 font-semibold text-slate-700">
                  <User className="w-3.5 h-3.5 text-[#1565C0]" />
                  {selectedPost.author}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#1565C0]" />
                  {selectedPost.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#1565C0]" />
                  {selectedPost.readTime} de lecture
                </span>
              </div>

              <p className="text-base font-semibold text-[#0B2A6B] leading-relaxed bg-blue-50/70 border-l-4 border-[#1565C0] px-4 py-3 rounded-r-xl">
                {selectedPost.excerpt}
              </p>

              <div className="space-y-6">
                {selectedPost.content?.map((section, idx) => (
                  <div key={idx} className="space-y-2.5">
                    <h3 className="text-lg font-black text-[#0B2A6B]">
                      {section.heading}
                    </h3>
                    {section.paragraphs.map((p, pIdx) => (
                      <p key={pIdx} className="text-sm sm:text-base text-slate-600 leading-relaxed">
                        {p}
                      </p>
                    ))}
                  </div>
                ))}
              </div>

              {selectedPost.keyTakeaways?.length > 0 && (
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
                  <div className="flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#0B2A6B] mb-3">
                    <Sparkles className="w-4 h-4 text-[#FBBF24]" />
                    Points clés à retenir
                  </div>
                  <ul className="space-y-2">
                    {selectedPost.keyTakeaways.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Footer CTA */}
              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                <a
                  href={`https://wa.me/237691862447?text=${encodeURIComponent(`Bonjour Global Softworks Innovation ! Je viens de lire votre article "${selectedPost.title}" et j'aimerais échanger avec votre équipe.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs sm:text-sm transition-all shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  Discuter de ce sujet sur WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedPost(null)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  Fermer l'article
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

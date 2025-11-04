import  { useState, useEffect } from 'react';
import { Menu, X, Sparkles, Search, Users, Heart, Shield, Zap } from 'lucide-react';

export default function CommonLanding() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const interests = [
    { icon: '💼', label: 'Business', color: 'bg-blue-100 text-blue-600' },
    { icon: '🎵', label: 'Music', color: 'bg-purple-100 text-purple-600' },
    { icon: '💻', label: 'Technology', color: 'bg-pink-100 text-pink-600' },
    { icon: '✈️', label: 'Travel', color: 'bg-orange-100 text-orange-600' },
    { icon: '⚽', label: 'Sports', color: 'bg-blue-100 text-blue-600' },
    { icon: '🎮', label: 'Gaming', color: 'bg-teal-100 text-teal-600' },
    { icon: '🎬', label: 'Movies', color: 'bg-purple-100 text-purple-600' },
    { icon: '💪', label: 'Fitness', color: 'bg-red-100 text-red-600' },
    { icon: '🍕', label: 'Food', color: 'bg-green-100 text-green-600' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">Common</span>
            </div>
            
            <div className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-300 hover:text-white transition">Recursos</a>
              <a href="#how" className="text-gray-300 hover:text-white transition">Como Funciona</a>
              <a href="#app" className="text-gray-300 hover:text-white transition">App</a>
            </div>

            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-slate-800/95 backdrop-blur-lg border-t border-white/10">
            <div className="px-4 py-4 space-y-3">
              <a href="#features" className="block text-gray-300 hover:text-white transition">Recursos</a>
              <a href="#how" className="block text-gray-300 hover:text-white transition">Como Funciona</a>
              <a href="#app" className="block text-gray-300 hover:text-white transition">App</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-500/10 to-purple-500/10" 
             style={{ transform: `translateY(${scrollY * 0.5}px)` }} />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              Encontre Pessoas com
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"> Interesses Comuns</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              Conecte-se com quem realmente compartilha suas paixões. Não é sobre namoro, é sobre conexões genuínas.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all">
                Começar Agora
              </button>
              <button className="bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-full text-lg font-semibold border border-white/20 hover:bg-white/20 transition-all">
                Ver Demo
              </button>
            </div>
          </div>

          {/* App Preview */}
          <div className="relative max-w-xs mx-auto mt-16">
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-[3rem] p-4 shadow-2xl border border-white/20">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-[2.5rem] overflow-hidden">
                {/* Status Bar */}
                <div className="bg-white px-6 pt-3 pb-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-semibold">9:41</span>
                    <div className="flex items-center space-x-1">
                      <div className="w-4 h-3 bg-black rounded-sm"></div>
                      <div className="w-4 h-3 bg-black rounded-sm"></div>
                      <div className="w-4 h-3 bg-black rounded-sm"></div>
                    </div>
                  </div>
                </div>

                {/* App Content */}
                <div className="px-6 py-8">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-slate-800">Common</h2>
                    <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  <div className="text-center mb-8">
                    <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                      <Users className="w-12 h-12 text-white" />
                    </div>
                    <p className="text-slate-700 font-medium">
                      Find people with<br />common interests
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-6">
                    {interests.slice(0, 8).map((interest, idx) => (
                      <div
                        key={idx}
                        className={`${interest.color} rounded-xl p-3 flex items-center space-x-2 shadow-sm hover:shadow-md transition-all cursor-pointer`}
                      >
                        <span className="text-xl">{interest.icon}</span>
                        <span className="text-sm font-semibold">{interest.label}</span>
                      </div>
                    ))}
                  </div>

                  <button className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:bg-blue-700 transition">
                    Continue
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-4">
            Por Que Common?
          </h2>
          <p className="text-xl text-gray-400 text-center mb-16 max-w-2xl mx-auto">
            Uma nova forma de se conectar, baseada em interesses reais e afinidades genuínas
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Sparkles className="w-8 h-8" />}
              title="Botão Surpreenda-me"
              description="Descubra conexões inesperadas! Deixe o algoritmo te apresentar pessoas fora da sua zona de conforto."
            />
            <FeatureCard
              icon={<Search className="w-8 h-8" />}
              title="Busca Inteligente"
              description="Pesquise pessoas por interesses específicos: música, filmes, business e muito mais."
            />
            <FeatureCard
              icon={<Users className="w-8 h-8" />}
              title="Duplo Feed"
              description="Feed tipo Instagram para explorar e tipo Tinder para conexões rápidas. Você escolhe o ritmo."
            />
            <FeatureCard
              icon={<Heart className="w-8 h-8" />}
              title="Perfil Personalizado"
              description="Login com Google, seleção de interesses, traços de personalidade, signo e muito mais."
            />
            <FeatureCard
              icon={<Shield className="w-8 h-8" />}
              title="Smart Contracts"
              description="Livre exposição de ideias com proteção e transparência através de smart contracts."
            />
            <FeatureCard
              icon={<Zap className="w-8 h-8" />}
              title="Filtros por Área"
              description="Selecione a área de interesse para buscar pessoas: música, filme, business, esportes e mais."
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16">
            Como Funciona
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            <StepCard
              number="1"
              title="Crie seu Perfil"
              description="Login com Google, defina seus interesses, personalidade e preferências"
            />
            <StepCard
              number="2"
              title="Explore"
              description="Use o feed Instagram ou Tinder, pesquise por áreas ou clique em 'Surpreenda-me'"
            />
            <StepCard
              number="3"
              title="Conecte"
              description="Encontre pessoas com interesses comuns e inicie conversas genuínas"
            />
            <StepCard
              number="4"
              title="Construa"
              description="Forme amizades, parcerias e conexões significativas"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="app" className="py-20 px-4 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Pronto para Conexões Genuínas?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Junte-se à comunidade que valoriza interesses reais e autenticidade
          </p>
          <button className="bg-white text-purple-600 px-10 py-4 rounded-full text-lg font-bold hover:shadow-2xl hover:scale-105 transition-all">
            Baixar App Grátis
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-slate-900 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white">Common</span>
          </div>
          <p className="text-gray-400 mb-6">
            Conectando pessoas através de interesses genuínos
          </p>
          <div className="flex justify-center space-x-6 mb-6">
            <a href="#" className="text-gray-400 hover:text-white transition">Instagram</a>
            <a href="#" className="text-gray-400 hover:text-white transition">Twitter</a>
            <a href="#" className="text-gray-400 hover:text-white transition">LinkedIn</a>
          </div>
          <p className="text-gray-500 text-sm">
            © 2025 Common. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:border-purple-500/50 transition-all hover:transform hover:scale-105 group">
      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:shadow-lg group-hover:shadow-purple-500/50 transition-all">
        <div className="text-white">{icon}</div>
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  );
}

function StepCard({ number, title, description }) {
  return (
    <div className="text-center">
      <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-white shadow-lg">
        {number}
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  );
}
import { 
  Check, 
  MessageSquare, 
  Zap, 
  Target, 
  BarChart3, 
  ShieldCheck, 
  Users, 
  Mail, 
  BrainCircuit, 
  ArrowRight,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

// Types
interface Plan {
  name: string;
  price: string;
  description: string;
  features: string[];
  recommended?: boolean;
  cta: string;
  period: string;
}

const PLANS: Plan[] = [
  {
    name: "Teste Gratuito",
    price: "0",
    period: "/7-14 dias",
    description: "Sinta o poder do Horus sem compromisso.",
    features: [
      "Acesso limitado ao sistema",
      "1-2 automações básicas",
      "Templates padrão",
      "Suporte comunitário"
    ],
    cta: "Começar Agora"
  },
  {
    name: "Basic",
    price: "2.000",
    period: "Kz/mês",
    description: "Ideal para quem está a dar os primeiros passos.",
    features: [
      "Acesso ao sistema Horus",
      "Automação básica WhatsApp",
      "Templates de vendas",
      "Suporte básico",
      "Limite: 1 funil/projeto"
    ],
    cta: "Escolher Basic"
  },
  {
    name: "Plus",
    price: "5.000",
    period: "Kz/mês",
    description: "O motor de crescimento para o seu negócio.",
    features: [
      "Tudo do Basic",
      "Funis ilimitados",
      "Automação completa WhatsApp",
      "IA de Mensagens (Auto-respostas)",
      "Integração com Anúncios",
      "Relatórios de vendas",
      "Suporte prioritário"
    ],
    recommended: true,
    cta: "Escolher Plus"
  },
  {
    name: "Pro / VIP",
    price: "10.000",
    period: "Kz/mês",
    description: "A solução de elite para lucro máximo.",
    features: [
      "Tudo do Plus",
      "Estratégias avançadas de vendas",
      "Automações multi-funil",
      "Copywriting automático com IA",
      "Suporte VIP (WhatsApp direto)",
      "Atualizações antecipadas",
      "Mentoria/Comunidade Exclusiva"
    ],
    cta: "Escolher Pro"
  }
];

const FEATURES = [
  {
    icon: <MessageSquare className="w-6 h-6" />,
    title: "Automação WhatsApp",
    description: "Responda instantaneamente aos seus leads e venda enquanto dorme."
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: "Funis de Alta Conversão",
    description: "Estratégias validadas para transformar curiosos em clientes fiéis."
  },
  {
    icon: <BrainCircuit className="w-6 h-6" />,
    title: "IA Horus Intelligence",
    description: "Inteligência Artificial que aprende a vender o seu produto."
  },
  {
    icon: <BarChart3 className="w-6 h-6" />,
    title: "Relatórios de Elite",
    description: "Saiba exatamente qual anúncio e qual mensagem traz lucro."
  }
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-lg gold-gradient flex items-center justify-center shadow-lg shadow-gold-500/20">
              <Zap className="text-neutral-950 w-6 h-6 fill-current" />
            </div>
            <span className="font-display font-bold text-2xl tracking-tighter uppercase">Horus</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-400">
            <a href="#recursos" className="hover:text-gold-400 transition-colors">Recursos</a>
            <a href="#precos" className="hover:text-gold-400 transition-colors">Preços</a>
            <a href="#pro" className="hover:text-gold-400 transition-colors text-gold-500">Horus Pro</a>
            <button className="gold-gradient text-neutral-950 px-6 py-2.5 rounded-full font-bold hover:scale-105 transition-transform active:scale-95">
              Teste Grátis
            </button>
          </div>

          <button className="md:hidden text-neutral-100" onClick={() => setMobileMenuOpen(true)}>
            <Menu />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[60] bg-neutral-950 p-6 flex flex-col gap-12"
          >
            <div className="flex justify-between items-center">
              <span className="font-display font-bold text-2xl uppercase">Horus</span>
              <button onClick={() => setMobileMenuOpen(false)}><X /></button>
            </div>
            <div className="flex flex-col gap-8 text-2xl font-display uppercase tracking-widest">
              <a href="#recursos" onClick={() => setMobileMenuOpen(false)}>Recursos</a>
              <a href="#precos" onClick={() => setMobileMenuOpen(false)}>Preços</a>
              <button className="gold-gradient text-neutral-950 py-4 rounded-xl font-bold">Teste Grátis</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl aspect-video opacity-20 blur-3xl pointer-events-none">
          <div className="w-full h-full bg-gold-600 rounded-full" />
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-neutral-900 border border-neutral-800 px-4 py-2 rounded-full text-xs font-semibold text-gold-400 mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-500"></span>
            </span>
            CONSTRUINDO O FUTURO DAS VENDAS
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-display font-bold tracking-tight mb-8 leading-[1.1]"
          >
            <span className="block text-neutral-400">Automatize o</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-500 to-gold-400 animate-gradient">Sucesso com Horus</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-2xl mx-auto text-neutral-400 text-lg md:text-xl mb-12"
          >
            A plataforma de elite para empresários angolanos. WhatsApp, Funis de Venda e IA integrados em um só sistema para escalar o seu negócio.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <button className="w-full sm:w-auto gold-gradient text-neutral-950 px-10 py-5 rounded-2xl font-bold text-lg hover:scale-105 transition-transform">
              Começar Teste de 7 Dias
            </button>
            <button className="w-full sm:w-auto glass px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/10 transition-colors">
              Ver Demonstração
            </button>
          </motion.div>
        </div>

        {/* Hero Image Mockup Area */}
        <motion.div 
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="max-w-6xl mx-auto mt-20 px-6"
        >
          <div className="relative rounded-3xl overflow-hidden glass p-4 aspect-[16/9]">
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=2070" 
              alt="Horus Dashboard Visualization" 
              className="w-full h-full object-cover rounded-2xl shadow-2xl grayscale contrast-125"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent opacity-80" />
            
            {/* UI Overlay Elements to simulate dashboard */}
            <div className="absolute top-12 left-12 right-12 bottom-12 flex flex-col gap-4 pointer-events-none">
              <div className="h-8 w-1/3 glass rounded-full animate-pulse" />
              <div className="flex gap-4 flex-1">
                <div className="w-2/3 glass rounded-3xl animate-pulse delay-75" />
                <div className="w-1/3 flex flex-col gap-4">
                  <div className="h-1/2 glass rounded-3xl animate-pulse delay-100" />
                  <div className="h-1/2 glass rounded-3xl animate-pulse delay-150" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </header>

      {/* Floating WhatsApp Button */}
      <motion.a
        href="https://wa.me/244900000000" // Placeholder for Angola number
        target="_blank"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-8 right-8 z-[100] w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-2xl shadow-green-500/40 text-white cursor-pointer"
      >
        <MessageSquare className="w-8 h-8 fill-current" />
      </motion.a>

      {/* Features */}
      <section id="recursos" className="py-24 bg-neutral-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Poder Além do Imaginável</h2>
            <p className="text-neutral-400 max-w-xl mx-auto italic">A tecnologia que as grandes agências usam, agora nas suas mãos.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FEATURES.map((feature, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -5 }}
                className="p-8 rounded-3xl glass hover:border-gold-500/30 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-gold-400/10 flex items-center justify-center text-gold-400 mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-neutral-400 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="precos" className="py-24 relative overflow-hidden">
         {/* Background Decor */}
         <div className="absolute top-1/2 left-0 w-96 h-96 bg-gold-900/20 rounded-full blur-[120px] pointer-events-none" />
         <div className="absolute bottom-0 right-0 w-80 h-80 bg-gold-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
             <span className="text-gold-500 font-bold tracking-[0.2em] text-sm uppercase mb-4 block">Invista no seu império</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">Planos que Escalagem</h2>
            <p className="text-neutral-500 italic max-w-xl mx-auto leading-relaxed">
              Dica Horus: 70% dos nossos usuários de sucesso começam pelo <span className="text-gold-400 font-bold underline decoration-金-400">Plano Plus</span>.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {PLANS.map((plan, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`relative p-8 rounded-[2rem] flex flex-col transition-all duration-500 ${
                  plan.recommended 
                  ? 'bg-gradient-to-b from-neutral-800 to-neutral-900 border-2 border-gold-500 shadow-2xl shadow-gold-500/10 scale-105 z-20' 
                  : 'glass hover:border-neutral-700'
                }`}
              >
                {plan.recommended && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 gold-gradient text-neutral-950 px-6 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                    Recomendado ⭐
                  </div>
                )}
                
                <div className="mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-sm text-neutral-500 min-h-[40px]">{plan.description}</p>
                </div>

                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-display font-black text-white">{plan.price}</span>
                    <span className="text-neutral-400 text-sm font-medium">{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-4 mb-10 flex-grow">
                  {plan.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-3 text-sm text-neutral-300">
                      <div className={`mt-0.5 min-w-[18px] h-[18px] rounded-full flex items-center justify-center ${plan.recommended ? 'bg-gold-500' : 'bg-neutral-800'}`}>
                        <Check className={`w-3 h-3 ${plan.recommended ? 'text-neutral-900' : 'text-gold-400'}`} />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button className={`w-full py-4 rounded-2xl font-bold transition-all duration-300 active:scale-95 ${
                  plan.recommended 
                  ? 'gold-gradient text-neutral-950 shadow-lg shadow-gold-500/20' 
                  : 'bg-neutral-800 text-white hover:bg-neutral-700'
                }`}>
                  {plan.cta}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="p-12 md:p-20 rounded-[3rem] gold-gradient flex flex-col md:flex-row items-center gap-12 text-center md:text-left relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/20 blur-3xl -translate-y-1/2 translate-x-1/2 rounded-full" />
            
            <div className="flex-1 relative z-10">
              <h2 className="text-neutral-950 text-4xl md:text-6xl font-display font-black leading-tight mb-6">
                Pronto para se tornar Elite?
              </h2>
              <p className="text-neutral-900/80 text-lg font-medium">
                Parem de perder clientes para a concorrência. Junte-se ao Horus hoje.
              </p>
            </div>
            
            <div className="relative z-10">
              <button className="bg-neutral-950 text-white px-12 py-6 rounded-3xl font-black text-xl hover:shadow-2xl transition-all">
                Resgatar Bónus VIP
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-neutral-900">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Zap className="text-gold-400 w-8 h-8 fill-current" />
              <span className="font-display font-bold text-2xl uppercase">Horus</span>
            </div>
            <p className="text-neutral-500 text-sm leading-relaxed">
              A inteligência suprema em vendas para o mercado angolano. Tecnologia que escala impérios.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-xs">Produto</h4>
            <ul className="space-y-4 text-sm text-neutral-500">
              <li><a href="#" className="hover:text-gold-400 transition-colors">Funcionalidades</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Integrações</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Horus AI</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Preços</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-xs">Empresa</h4>
            <ul className="space-y-4 text-sm text-neutral-500">
              <li><a href="#" className="hover:text-gold-400 transition-colors">Sobre Nós</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Imprensa</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Termos e Condições</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Privacidade</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-white uppercase tracking-widest text-xs">Suporte</h4>
            <ul className="space-y-4 text-sm text-neutral-500">
              <li><a href="#" className="hover:text-gold-400 transition-colors">Central de Ajuda</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">WhatsApp VIP</a></li>
              <li><a href="#" className="hover:text-gold-400 transition-colors">Estatus do Sistema</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 border-t border-neutral-900 pt-10 text-neutral-600 text-sm font-medium">
          <p>© 2026 Horus SaaS. Todos os direitos reservados.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
            <a href="#" className="hover:text-white transition-colors">YouTube</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

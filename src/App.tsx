import React from 'react';
import { MessageCircle, Globe, GraduationCap, Youtube, Instagram, Linkedin } from 'lucide-react';

// Interface para garantir a tipagem dos dados
interface LinkItem {
    title: string;
    url: string;
    isPrimary?: boolean; // Destaque para o botão de agendamento
    icon: React.ReactNode;
}

const links: LinkItem[] = [
    {
        title: 'Agendar Consulta via WhatsApp',
        url: 'https://api.whatsapp.com/send?phone=5511942129881&text=Ol%C3%A1%2C%20Dr.%20Marcio!%20Gostaria%20de%20agendar%20uma%20consulta.',
        isPrimary: true, // Esse botão será diferente
        icon: <MessageCircle className="w-6 h-6" />,
    },
    {
        title: 'Visite meu Site Oficial',
        url: 'https://marcioalmeida.com.br/',
        icon: <Globe className="w-6 h-6" />,
    },
    {
        title: 'Método de Tratamento (Curso)',
        url: 'https://marcioalmeida.com.br/metodo-marcio-almeida/',
        icon: <GraduationCap className="w-6 h-6" />,
    },
    {
        title: 'Canal no YouTube',
        url: 'https://www.youtube.com/channel/UC9_748qL2fI0E9Y6S9_p0uQ',
        icon: <Youtube className="w-6 h-6" />,
    },
];

function App() {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center py-12 px-4 sm:px-6 lg:px-8 font-sans">

            {/* --- CABEÇALHO --- */}
            <div className="flex flex-col items-center space-y-4 mb-8 w-full max-w-md">
                <div className="relative group">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full opacity-75 group-hover:opacity-100 transition duration-200 blur"></div>
                    <div className="relative w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-xl bg-white flex items-center justify-center">
                        {/* ⚠️ COLOQUE A FOTO AQUI */}
                        {/* Se não tiver a foto no projeto ainda, use este placeholder ou o caminho da pasta public */}
                        <img
                            src="/marcio.webp"
                            alt="Dr. Márcio Almeida"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                <div className="text-center">
                    <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                        Dr. Márcio Almeida
                    </h1>
                    <p className="text-slate-500 font-medium">
                        Fisioterapeuta Especialista
                    </p>
                    <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">
                        Reabilitação & Performance
                    </p>
                </div>
            </div>

            {/* --- LISTA DE LINKS --- */}
            <main className="w-full max-w-md space-y-4 flex-grow">
                {links.map((link, index) => (
                    <a
                        key={index}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`
              flex items-center p-4 rounded-xl shadow-sm transition-all duration-300
              transform hover:-translate-y-1 hover:shadow-md group
              ${link.isPrimary
                            ? 'bg-blue-600 text-white hover:bg-blue-700 ring-2 ring-blue-600 ring-offset-2 ring-offset-slate-50'
                            : 'bg-white text-slate-700 hover:text-blue-600 border border-slate-200 hover:border-blue-300'
                        }
            `}
                    >
            <span className={`${link.isPrimary ? 'text-white' : 'text-slate-400 group-hover:text-blue-500'} transition-colors`}>
              {link.icon}
            </span>
                        <span className="flex-1 text-center font-semibold text-sm sm:text-base">
              {link.title}
            </span>
                        {/* Ícone seta invisível para equilibrar o layout ou um chevron */}
                        <div className="w-6" />
                    </a>
                ))}
            </main>

            {/* --- RODAPÉ SOCIAL --- */}
            <footer className="mt-12 flex flex-col items-center space-y-4">
                <div className="flex space-x-6">
                    <a href="https://instagram.com/marcioalmeidafisio" target="_blank" className="text-slate-400 hover:text-pink-600 transition-colors">
                        <Instagram className="w-6 h-6" />
                    </a>
                    <a href="#" className="text-slate-400 hover:text-blue-700 transition-colors">
                        <Linkedin className="w-6 h-6" />
                    </a>
                </div>
                <p className="text-slate-400 text-xs">
                    © {new Date().getFullYear()} Dr. Márcio Almeida
                </p>
            </footer>
        </div>
    );
}

export default App;
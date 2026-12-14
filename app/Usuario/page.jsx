
import Nav from "../Componentes/Nav";
import Footer from "../Componentes/Footer";

export default function User() {
    return (
        <div className="min-h-screen bg-slate-100 flex flex-col">
            
            <Nav />

            <main className="flex-1 px-4 py-10 sm:px-8">
                <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 text-center mb-10">
                    Tela de Usuário
                </h1>

                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-start">

                    {/* Card de perfil */}
                    <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center border border-slate-200">
                        
                        <img
                            src="/Imagens/teste"
                            alt="Foto de perfil do usuario"
                            className="w-32 h-32 rounded-full object-cover bg-slate-200 border-4 border-indigo-100 mb-5"
                        />

                        <h2 className="text-2xl font-bold text-slate-800 mb-3">
                            Nome da pessoa
                        </h2>

                        <p className="text-slate-500 text-sm leading-relaxed">
                            Descrição da BIO. Aqui você pode escrever um pouco
                            sobre sua personalidade, seus interesses e objetivos.
                        </p>
                    </div>

                    {/* Área de tarefas */}
                    <div className="md:col-span-2 bg-white rounded-2xl shadow-lg p-6 sm:p-8 border border-slate-200">
                        
                        <h2 className="text-2xl font-bold text-slate-800 mb-2">
                            Minhas tarefas
                        </h2>

                        <p className="text-slate-500 mb-7">
                            Organize suas atividades e mantenha sua rotina em dia.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3">
                            <input
                                type="password"
                                placeholder="Digite uma nova tarefa..."
                                className="flex-1 min-w-0 px-4 py-3 rounded-xl border border-slate-300 bg-slate-50 text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                            />

                            <button className="bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-semibold px-7 py-3 rounded-xl transition duration-200 shadow-md shadow-indigo-200">
                                Adicionar
                            </button>
                        </div>

                    </div>
                </div>
            </main>


        </div>
    );
}

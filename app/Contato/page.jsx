export default function TelaDeContato(){

    return(

        <>
        <div className=" bg-blue-500 h-screen flex items-center justify-center">
            <div className="bg-blue-200 w-4/5 h-150 rounded-xl p-6 flex-col gap-2 text-black">
                <h1 className="font-bold">Entrar em contato</h1>
                <p className="font-bold">Caso tenha se interessado nos meus serviços entrar em contato via email  veja abaixo os serviços disponiveis</p>

                <ul>
                    <li>Desenvolvimento web</li>
                    <li>Desenvolvimento de aplicativos</li>
                    <li>Especialidade em Java</li>

                </ul>
                        <input type="text" placeholder="Digite seu email" />
                        <input type="text" placeholder="Digite sua mensagem" />


                        <button className="bg-blue-400 p-2 rounded-2xl w-40">Enviar</button>

                <div>

                    <div>
                       {/* <img src="" alt="" /> */}
                    </div>

                </div>

            </div>

        </div>
        </>





    )
}
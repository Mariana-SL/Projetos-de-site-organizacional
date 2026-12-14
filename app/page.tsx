import Image from "next/image";

export default function Home() {
  return (
    <>
    <div className="bg-red-500 rounded-md">
    <h1 className=" text-2xl">Lista de tarefas</h1>
    <button className="bg-red-800 px-6 py-2 rounded-lg">Adicionar</button>
    </div>
    </>
  );
}

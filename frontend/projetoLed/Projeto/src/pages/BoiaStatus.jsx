import { useEffect, useState } from "react";
import { enderecoServidor } from "../../ultis";

export default function BoiaStatus() {
  const [statusBoia, setStatusBoia] = useState("");

  const buscarStatus = async () => {
    try {
      const resposta = await fetch(`${enderecoServidor}/api/statusBoia`);
      const dados = await resposta.json();
      setStatusBoia(dados.statusBoia);
    } catch (error) {
      console.log("Erro ao buscar status da boia:", error);
    }
  };

  useEffect(() => {
    buscarStatus();
    const intervalo = setInterval(buscarStatus, 5000);
    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-700 via-purple-500 to-blue-400 p-6">
      <div className="bg-white max-w-xs w-full rounded-2xl shadow-lg p-6">
        <h1 className="text-xl font-bold text-center mb-6 text-purple-800">
          Nível de Água
        </h1>

        <div className="relative h-48 w-32 mx-auto border-4 border-purple-300 rounded-lg overflow-hidden bg-gray-200">
          <div
            className={`absolute bottom-0 w-full transition-all duration-500 ${
              statusBoia === "ALTO"
                ? "h-full bg-blue-500"
                : "h-1/2 bg-blue-400"
            }`}
          ></div>
        </div>

        <p className="text-center mt-6 font-medium">
          Status:{" "}
          {statusBoia === "ALTO" ? (
            <span className="text-red-600 font-bold">ALTO</span>
          ) : (
            <span className="text-blue-600 font-bold">BAIXO</span>
          )}
        </p>
      </div>
    </div>
  );
}

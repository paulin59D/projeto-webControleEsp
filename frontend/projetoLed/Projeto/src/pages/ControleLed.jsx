import React, { useState, useEffect } from "react";

export default function ControleLed() {
  const [statusLed, setStatusLed] = useState('Desconhecido');

  const buscarStatusLed = async () => {
    try {
      const response = await fetch(`${process.env.REACT_APP_ENDERECO_SERVIDOR}/statusLed`,{
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({comando})
      });
      if(!response.ok){
        throw new Error('Erro ao buscar status do LED');
      }
      setIson(comando=== "LIGADO");
      setStatusLed(comando);
    } catch (error) {
      console.error('Erro ao buscar status do LED:', error);
    }
  }
  useEffect(() => {
    buscarStatusLed();
  const intervalo = setInterval(buscarStatusLed, 5000);
  return () => clearInterval(intervalo);
  }, []);


  const [ligado, setLigado] = useState(false);
  const status = ligado ? "Ligado" : "Desligado";
  const statusColor = ligado ? "text-green-600" : "text-red-600";

  return (
    <div className="w-full h-full p-6 bg-white">
      <h1 className="text-3xl font-bold text-purple-900 mb-6">Controle do LED</h1>
      <p className={`text-lg font-semibold mb-6 ${statusColor}`}>Status: {status}</p>
      <div className="flex gap-4">
        <button onClick={() => buscarStatusLed("LIGADO")} className="bg-purple-700 hover:bg-purple-800 text-white px-6 py-3 rounded">
          Ligar
        </button>
        <button onClick={() => buscarStatusLed("DESLIGADO")} className="bg-gray-300 hover:bg-gray-400 text-gray-800 px-6 py-3 rounded">
          Desligar
        </button>
      </div>
    </div>
  );
}

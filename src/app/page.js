"use client";

import Button from "@/components/Button";
import Card from "@/components/Card";
import Category from "@/components/Category";
import CircularGraphic from "@/components/CircularGraphic";
import Input from "@/components/Input";
import Subtitle from "@/components/Subtitle";
import {
  ArrowClockwiseIcon,
  CalculatorIcon,
} from "@phosphor-icons/react/dist/ssr";
import { useState } from "react";

export default function Home() {
  // Criar estado de Peso e Altura
  const [peso, setPeso] = useState(0);
  const [altura, setAltura] = useState(0);

  const [resultadoIMC, setResultadoIMC] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [paid, setPaid] = useState(false);
  const [imcPendente, setImcPendente] = useState(0);

  function atualizarPeso(event) {
    setPeso(event.target.value);
  }

  function atualizarAltura(event) {
    setAltura(event.target.value);
  }

  function calcularIMC() {
    const alturaMetros = altura / 100;
    const formula = peso / (alturaMetros * alturaMetros);
    const resultado = Math.round(formula);

    if (paid) {
      setResultadoIMC(resultado);
    } else {
      setImcPendente(resultado);
      setShowModal(true);
    }
  }

  function handlePaymentSuccess() {
    setPaid(true);
    setResultadoIMC(imcPendente);
    setShowModal(false);
  }
  

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#1C181C] text-white">
      {/* Card */}
      <Card>
        {/* Esquerda */}
        <section className="flex flex-col items-center p-10 w-1/2">
          {/* Titulo */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white flex gap-3">
              Calculadora{" "}
              <span className="text-3xl font-bold text-[#D4944C]">IMC</span>
            </h1>

            <Subtitle>Índice de Massa Corporal</Subtitle>
          </div>

          {/* Circulo IMC */}
          <CircularGraphic imc={resultadoIMC}></CircularGraphic>

          {/* Status */}
          <p className="text-gray-500 mb-8">—</p>

          {/* Legenda */}
          <div className="w-full space-y-4 mt-auto">
            <Category
              color="bg-sky-400"
              label="Abaixo do peso"
              range="< 18.5"
              isSelected={resultadoIMC < 18.5}
            ></Category>
            <Category
              color="bg-green-500"
              label="Peso normal"
              range="18.5 — 24.9"
              isSelected={resultadoIMC >= 18.5 && resultadoIMC < 24.9}
            ></Category>
            <Category
              color="bg-yellow-400"
              label="Sobrepeso"
              range="25.0 — 29.9"
              isSelected={resultadoIMC >= 25 && resultadoIMC <= 29.9}
            ></Category>
            <Category
              color="bg-red-500"
              label="Obesidade"
              range="≥ 30.0"
              isSelected={resultadoIMC >= 30}
            ></Category>
          </div>
        </section>

        {/* Direita */}
        <section className="flex flex-col justify-center p-10 w-1/2">
          <h2 className="text-xl font-bold mb-1">Seus dados</h2>
          <Subtitle>Informe peso e altura para calcular</Subtitle>

          {/* Peso */}
          <Input
            label="Peso (kg)"
            placeholder="Ex: 70"
            onChange={atualizarPeso}
          />

          {/* Altura */}
          <Input
            label="Altura (cm)"
            placeholder="Ex: 175"
            onChange={atualizarAltura}
          />

          {/* Botoes */}
          <div className="flex items-center gap-3">
            <Button onClick={calcularIMC}>
              <CalculatorIcon size={24} color="#fcfcfc" />
              Calcular
            </Button>

            <Button>
              <ArrowClockwiseIcon size={24} color="#fcfcfc" />
            </Button>
          </div>
        </section>
      </Card>
    </div>
  );
}

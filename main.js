import "dotenv/config";
import express from "express";
import { GoogleGenAI, Type } from "@google/genai";

import { process_request } from "./lib/process_request";
import { config_analise_preditiva } from "./configs/analise_preditiva";
import { config_analise_investimento } from "./configs/analise_investimentos";
import { config_deteccao_fraude } from "./configs/deteccao_fraude";
import { config_recomendacao_personalizada } from "./configs/recomendacao_personalizada";
import { config_atendimento_bot } from "./configs/atendimento_bot";
import { config_categorizacao_transacao } from "./configs/categorizacao_transacao";

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.post('/analise-preditiva', async (req, res) => {
  const inputData = req.body;
  if (!inputData || !inputData.id_usuario) {
    return res
      .status(400)
      .json({ error: "Input inválido. 'id_usuario' é obrigatório." });
  }
  error, response = await process_request(ai, inputData, config_analise_preditiva)
  if (!error){
    res.status(200).json(response);
  } else {
    console.error("Erro na predição:", error);
    res.status(500).json({
      error: "Erro interno no motor preditivo",
      details: error.message
    });
  }
});

app.post('/analise-investimento', async (req, res) => {
  const inputData = req.body;
  if (!inputData || !inputData.id_usuario) {
    return res
      .status(400)
      .json({ error: "Input inválido. 'id_usuario' é obrigatório." });
  }
  error, response = await process_request(ai, inputData, config_analise_investimento)
  if (!error){
    res.status(200).json(response);
  } else {
    console.error("Erro na predição:", error);
    res.status(500).json({
      error: "Erro interno no motor preditivo",
      details: error.message
    });
  }
});

app.post('/analisar-risco-transacao', async (req, res) => {
  const inputData = req.body;
  if (!inputData || !inputData.id_transacao_tentativa) {
      return res.status(400).json({ error: "Input inválido. 'id_transacao_tentativa' é obrigatório." });
  }
  error, response = await process_request(ai, inputData, config_deteccao_fraude)
  if (!error){
    res.status(200).json(response);
  } else {
    console.error("Erro na predição:", error);
    res.status(500).json({
      error: "Erro interno no motor preditivo",
      details: error.message
    });
  }
});

app.post('/nba', async (req, res) => {
  const inputData = req.body;

  // Validação Básica
  if (!inputData || !inputData.id_usuario) {
      return res.status(400).json({ error: "Input inválido. 'id_usuario' é obrigatório." });
  }
  error, response = await process_request(ai, inputData, config_recomendacao_personalizada)
  if (!error){
    res.status(200).json(response);
  } else {
    console.error("Erro na predição:", error);
    res.status(500).json({
      error: "Erro interno no motor preditivo",
      details: error.message
    });
  }
});

app.post('/chat', async (req, res) => {
  const inputData = req.body;
  if (!inputData || !inputData.texto_entrada_bruto) {
      return res.status(400).json({ error: "Input inválido. 'texto_entrada_bruto' é obrigatório." });
  }
  error, response = await process_request(ai, inputData, config_atendimento_bot)
  if (!error){
    res.status(200).json(response);
  } else {
    console.error("Erro na predição:", error);
    res.status(500).json({
      error: "Erro interno no motor preditivo",
      details: error.message
    });
  }
});

app.post('/categorizar', async (req, res) => {
  const inputData = req.body;
  if (!inputData || (!inputData.id_transacao && !inputData.descricao_bruta)) {
      return res.status(400).json({ error: "Body inválido ou vazio." });
  }
  error, response = await process_request(ai, inputData, config_categorizacao_transacao)
  if (!error){
    res.status(200).json(response);
  } else {
    console.error("Erro na predição:", error);
    res.status(500).json({
      error: "Erro interno no motor preditivo",
      details: error.message
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
'use client';

import { useState } from 'react';
import api from '../lib/api';
import { Estoque } from '../types/estoque';
import { useRouter } from 'next/navigation';

export function useEstoque() {
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const [localizacao, setLocalizacao] = useState('');
    const [quantidade, setQuantidade] = useState('');
    const [idProduto, setIdProduto] = useState('');
    const [editandoId, setEditandoId] = useState<number | null>(null);

    // GET - Buscar estoque pelo ID do próprio estoque
    const buscarEstoquePorId = async (id: number) => {
        setLoading(true);
        try {
            // Endpoint padrão que o Spring Boot gera automaticamente para buscar por ID
            const resposta = await api.get(`/estoque?id=${id}`);
            if (resposta.data) {
                prepararEdicao(resposta.data);
            }
        } catch (error) {
            alert("Erro ao buscar os dados do estoque.");
        } finally {
            setLoading(false);
        }
    };

    // GET - Buscar estoque de um produto específico
    const buscarEstoquePorProduto = async (produtoId: number) => {
        setLoading(true);
        try {
            // Supondo que a sua API Spring tenha um endpoint que busca o estoque pelo ID do produto
            const resposta = await api.get(`/estoque/produto/?id=${produtoId}`);
            if (resposta.data) {
                prepararEdicao(resposta.data);
            }
        } catch (error) {
            // Se der erro (ex: 404), significa que ainda não tem estoque, então preparamos para criar
            setIdProduto(produtoId.toString());
        } finally {
            setLoading(false);
        }
    };

    // POST / PUT - Salvar Estoque
    const salvar = async (e: React.FormEvent) => {
        e.preventDefault();

        const dados = {
            localizacao: localizacao,
            quantidade: Number(quantidade),
            id_produto: Number(idProduto)
        };

        try {
            if (editandoId) {
                // CORREÇÃO: Envia para a rota raiz e inclui o id_estoque no corpo do JSON
                await api.put('/estoque', { ...dados, id_estoque: editandoId });
            } else {
                await api.post('/estoque', dados);
            }
            limparFormulario();
            alert("Estoque atualizado com sucesso!");
            router.push('/dashboard');
        } catch (error) {
            console.error("Erro detalhado:", error);
            alert("Erro ao salvar estoque. Verifique o console.");
        }
    };

    const prepararEdicao = (e: Estoque) => {
        // CORREÇÃO: Usa e.id_estoque ou e.id dependendo de como a interface estiver no momento
        setEditandoId(e.id_estoque || e.id || null);
        setLocalizacao(e.localizacao);
        setQuantidade(e.quantidade.toString());

        const produtoId = e.produto ? e.produto.id : e.id_produto;
        setIdProduto(produtoId ? produtoId.toString() : '');
    };

    const limparFormulario = () => {
        setEditandoId(null);
        setLocalizacao('');
        setQuantidade('');
        setIdProduto('');
    };

    return {
        loading, salvar, buscarEstoquePorProduto,
        localizacao, setLocalizacao, quantidade, setQuantidade, idProduto, setIdProduto,
        editandoId, limparFormulario, buscarEstoquePorId
    };
}
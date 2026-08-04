'use client';

import { useState, useCallback } from 'react';
import api from '../lib/api';
import { Produto } from '../types/produto';
import { useRouter } from 'next/navigation';

export function useProdutos() {
    const [produtos, setProdutos] = useState<Produto[]>([]);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const [nome, setNome] = useState('');
    const [descricao, setDescricao] = useState('');
    const [preco, setPreco] = useState('');
    const [url, setUrl] = useState('');
    const [editandoId, setEditandoId] = useState<number | null>(null);

    const listarProdutos = useCallback(async () => {
        setLoading(true);
        try {
            const resposta = await api.get('/produtos');
            setProdutos(resposta.data); 
        } catch (error) {
            alert("Erro ao buscar produtos");
        } finally {
            setLoading(false);
        }
    }, []);

    const buscarProdutoPorId = async (id: number) => {
        try {
            const resposta = await api.get(`/produtos?id=${id}`);
            prepararEdicao(resposta.data);
        } catch (error) {
            alert("Erro ao buscar os detalhes do produto.");
            router.push('/dashboard/produtos');
        }
    };

    const salvar = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editandoId) {
                const dadosComId = { id: editandoId, nome, descricao, preco: Number(preco), url };
                await api.put('/produtos', dadosComId);
            } else {
                const dados: Produto = { nome, descricao, preco: Number(preco), url };
                await api.post('/produtos', dados);
            }
            limparFormulario();
            alert("Produto salvo com sucesso!");
            router.push('/dashboard');
        } catch (error) {
            alert("Erro ao salvar produto");
        }
    };

    const excluir = async (id: number) => {
        if (!confirm("Excluir este produto?")) return;
        try {
            await api.delete(`/produtos?id=${id}`);
            listarProdutos();
        } catch (error) {
            alert("Erro ao excluir");
        }
    };

    const prepararEdicao = (p: Produto) => {
        setEditandoId(p.id!);
        setNome(p.nome);
        setDescricao(p.descricao || '');
        setPreco(p.preco.toString());
        setUrl(p.url || '');
    };

    const limparFormulario = () => {
        setEditandoId(null);
        setNome('');
        setDescricao('');
        setPreco('');
        setUrl('');
    };

    return {
        produtos, loading, listarProdutos, salvar, excluir, prepararEdicao,
        nome, setNome, descricao, setDescricao, preco, setPreco, url, setUrl,
        editandoId, limparFormulario, buscarProdutoPorId
    };
}
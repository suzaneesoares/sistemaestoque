import { NextResponse } from 'next/server';
import { ProdutoRepository } from '@/src/repositories/ProdutoRepository';
import { ProdutoService } from '@/src/services/ProdutoService';

const service = new ProdutoService(new ProdutoRepository());

export async function GET(req){
    // CORREÇÃO: Agora a rota GET aceita o ID via query params
    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get('id');
        const todosProdutos = await service.listar();

        if (id) {
            const produto = todosProdutos.find(p => p.id === Number(id));
            if (!produto) return NextResponse.json({ erro: "Produto não encontrado" }, { status: 404 });
            return NextResponse.json(produto, { status: 200 });
        }

        return NextResponse.json(todosProdutos, { status: 200 });
    }
    catch (e) { return NextResponse.json({ erro: e.message }, { status: 500 }); }
}

export async function POST(req){
    try {
        const body = await req.json();
        const res = await service.cadastrar(body.nome, body.descricao, body.preco, body.url);
        return NextResponse.json(res, { status: 201 });
    } catch (e) { return NextResponse.json({ erro: e.message }, { status: 400 }); }
}

export async function PUT(req){
    try {
        const body = await req.json();
        if (!body.id) return NextResponse.json({ erro: "ID é obrigatório" }, { status: 400 });
        const res = await service.atualizar(body.id, body.nome, body.descricao, body.preco, body.url);
        return NextResponse.json(res, { status: 200 });
    } catch (e) { return NextResponse.json({ erro: e.message }, { status: 400 }); }
}

export async function DELETE(req){
    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get('id');
        if (!id) return NextResponse.json({ erro: "ID é obrigatório na URL" }, { status: 400 });
        const res = await service.excluir(id);
        return NextResponse.json(res, { status: 200 });
    } catch (e) { return NextResponse.json({ erro: e.message }, { status: 400 }); }
}
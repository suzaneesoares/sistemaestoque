import { NextResponse } from 'next/server';
import { EstoqueRepository } from '@/src/repositories/EstoqueRepository';
import { EstoqueService } from '@/src/services/EstoqueService';

const service = new EstoqueService(new EstoqueRepository());

export async function GET(req){
    // CORREÇÃO: Agora a rota GET aceita o ID via query params
    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get('id');
        const todosEstoques = await service.listar();

        if (id) {
            const estoque = todosEstoques.find(e => e.id_estoque === Number(id));
            if (!estoque) return NextResponse.json({ erro: "Estoque não encontrado" }, { status: 404 });
            return NextResponse.json(estoque, { status: 200 });
        }

        return NextResponse.json(todosEstoques, { status: 200 });
    }
    catch (e) { return NextResponse.json({ erro: e.message }, { status: 500 }); }
}

export async function POST(req){
    try {
        const body = await req.json();
        const res = await service.cadastrar(body.localizacao, body.quantidade, body.id_produto);
        return NextResponse.json(res, { status: 201 });
    } catch (e) { return NextResponse.json({ erro: e.message }, { status: 400 }); }
}

export async function PUT(req){
    try {
        const body = await req.json();
        if (!body.id_estoque) return NextResponse.json({ erro: "ID do estoque é obrigatório" }, { status: 400 });
        const res = await service.atualizar(body.id_estoque, body.localizacao, body.quantidade, body.id_produto);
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
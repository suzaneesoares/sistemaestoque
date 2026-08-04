import { NextResponse } from 'next/server';
import { LoginRepository } from '@/src/repositories/LoginRepository';
import { LoginService } from '@/src/services/LoginService';

const service = new LoginService(new LoginRepository());

export async function GET(){
    try { return NextResponse.json(await service.listar(), { status: 200 }); }
    catch (e) { return NextResponse.json({ erro: e.message }, { status: 500 }); }
}

export async function POST(req){
    try {
        const body = await req.json();
        const res = await service.cadastrar(body);
        return NextResponse.json(res, { status: 201 });
    } catch (e) { return NextResponse.json({ erro: e.message }, { status: 400 }); }
}

export async function PUT(req){
    try {
        const body = await req.json();
        if (!body.id) return NextResponse.json({ erro: "ID é obrigatório" }, { status: 400 });
        const res = await service.atualizar(body.id, body);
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
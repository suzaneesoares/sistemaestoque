import { NextResponse } from 'next/server';
import { LoginRepository } from '@/src/repositories/LoginRepository';
import { LoginService } from '@/src/services/LoginService';

const service = new LoginService(new LoginRepository());

export async function POST(req){
    try {
        const body = await req.json();
        const res = await service.autenticar(body.username, body.password);
        return NextResponse.json(res, { status: 200 });
    } catch (e) { return NextResponse.json({ erro: e.message }, { status: 401 }); }
}
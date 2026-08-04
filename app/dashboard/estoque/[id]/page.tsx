'use client';

import { useParams } from 'next/navigation';
import NavBar from '@/app/components/navbar';
import EstoqueForm from '@/app/components/EstoqueForm';
import '@/app/formStyle.css';

export default function EditarEstoquePage() {
    const params = useParams();
    const idEstoque = Number(params.id);

    return (
        <>
            <NavBar />
            {/* Passa o ID do estoque para o formulário */}
            <EstoqueForm estoqueId={idEstoque} />
        </>
    );
}
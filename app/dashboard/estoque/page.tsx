'use client';

import NavBar from '@/app/components/navbar';
import EstoqueForm from '@/app/components/EstoqueForm';
import '@/app/formStyle.css';

export default function NovoEstoquePage() {
    return (
        <>
            <NavBar />
            <EstoqueForm />
        </>
    );
}
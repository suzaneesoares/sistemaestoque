import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import "./navBar.css"

export default function NavBar() {
    const router = useRouter();
    const [nome, setNome] = useState("");

    useEffect(() => {
        const userName = Cookies.get("userName");

        if (userName) {
            setNome(userName);
        } else {
            // Caso o cookie suma por algum motivo, volta para o login
            router.push("/");
        }
    }, [router]);

    function logout() {
        Cookies.remove("logged");
        Cookies.remove("userName");
        router.push("/");
    }
    return (
        <nav>
            <h2>Seja bem-vindo {nome}</h2>

            <div className="group-links">
                <a href="/dashboard">Dashboard</a>
                <a href="/dashboard/produtos">Produtos</a>
                <a href="/dashboard/estoque">Estoque</a>
                
                <button onClick={logout}> Sair do Sistema </button>
            </div>
        </nav>
    );
}
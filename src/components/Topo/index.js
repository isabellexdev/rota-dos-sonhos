import Link from 'next/link';
import styles from './Topo.module.css';
import { AiOutlineHeart, AiOutlineShoppingCart} from 'react-icons/ai';

export default function Topo() {
    return (
        <header className={styles.topo}>
            <div className={styles.container}>
                {/* 1. Lado Esquerdo: Logo */}
                <div className={styles.blocoEsquerdo}>
                    <h1 className={styles.logo}>Rota dos Sonhos</h1>
                </div>

                {/* 2. Centro: Navegação */}
                <nav className={styles.navegacao}>
                    <Link href="/">Home</Link>
                    <Link href="/sobre">Destinos</Link>
                    <Link href="/contato">Comparar</Link>
                    <Link href="/contato">Sobre</Link>
                    <Link href="/contato">Contato</Link>
                </nav>

                {/* 3. Lado Direito: Ações */}
                <div className={styles.acoes}>
                    <button title="Favoritos" className={styles.iconBtn}>
                        <AiOutlineHeart />
                    </button>
                    <button title="Carrinho" className={styles.iconBtn}>
                        <AiOutlineShoppingCart />
                    </button>
                    <button className={styles.btnLogin}>
                        Login
                    </button>
                </div>
            </div>
        </header>
    );
}
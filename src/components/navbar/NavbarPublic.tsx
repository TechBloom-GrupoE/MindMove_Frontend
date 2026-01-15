import { Link } from "react-router-dom";

function NavbarPublic() {
    return (
        <header className="w-full bg-white shadow-sm fixed top-0 z-50">
            <div className="flex justify-between px-6 py-3">
                {/* <Link to="/">MindMove</Link> */}

                <div className="flex items-center pl-8">
                    <Link to="/home">
                        <img src="https://ik.imagekit.io/dijdduf7u/Projeto%20Integrador/Imagem_do_WhatsApp_de_2025-10-23_as_20.05.56_f90a357b%20-%20Editado.png"
                            alt=""
                            className="w-18 hover:opacity-80 transition"
                        />
                    </Link>
                </div>

                <nav className="hidden md:flex items-center font-semibold pr-8">
                    <div className="flex gap-6">
                        <Link to="/login" className="text-emerald-600 font-semibold">
                            Login
                        </Link>

                        <Link to="/cadastrar" className="text-emerald-600 font-semibold">
                            Cadastrar
                        </Link>

                    </div>
                </nav>




            </div>
        </header>
    );
}

export default NavbarPublic;

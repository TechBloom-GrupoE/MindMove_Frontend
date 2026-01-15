import { useState, useContext } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import { AuthProvider } from "./contexts/AuthContext";
import { AuthContext } from "./contexts/AuthContext";

import { ToastContainer } from "react-toastify";

import Navbar from "./components/navbar/Navbar";
import NavbarPublic from "./components/navbar/NavbarPublic";
import Footer from "./components/footer/Footer";

import Home from "./pages/home/Home";
import Login from "./pages/login/Login";
import Cadastro from "./pages/cadastro/Cadastro";
import Perfil from "./pages/perfil/Perfil";
import AtualizarUsuario from "./pages/perfil/AtualizarUsuario";
import SobreNos from "./pages/sobrenos/SobreNos";

import ListarCategorias from "./components/categorias/listarcategorias/ListarCategorias";
import FormCategoria from "./components/categorias/formcategoria/FormCategoria";
import DeletarCategoria from "./components/categorias/deletarcategoria/DeletarCategoria";

import ListarExercicios from "./components/exercicios/listarexercicios/ListarExercicios";
import FormExercicios from "./components/exercicios/formexercicios/FormExercicios";
import DeletarExercicios from "./components/exercicios/deletarexercicios/DeletarExercicios";
import HomePrivate from "./pages/home/HomePrivate";

function App() {

  const { usuario } = useContext(AuthContext);

  const [menuState, setMenuState] = useState<"closed" | "open">("closed");

  const handleMenuToggle = () => {
    setMenuState(menuState === "open" ? "closed" : "open");
  };

  const handleMenuClose = () => {
    setMenuState("closed");
  };

  return (
    <>
      <ToastContainer />

      <BrowserRouter>

        {/* NAVBAR */}
        {usuario.token === "" ? (
          <NavbarPublic />
        ) : (
          <Navbar
            menuState={menuState}
            onMenuToggle={handleMenuToggle}
            onMenuClose={handleMenuClose}
          />
        )}

        {/* ROTAS */}
        <Routes>
          {/* Públicas */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cadastrar" element={<Cadastro />} />
          <Route path="/sobrenos" element={<SobreNos />} />

          {/* Privadas (visualmente protegidas pelo navbar) */}
          <Route path="/home" element={<HomePrivate />} />
          <Route path="/categorias" element={<ListarCategorias />} />
          <Route path="/cadastrarcategoria" element={<FormCategoria />} />
          <Route path="/editarcategoria/:id" element={<FormCategoria />} />
          <Route path="/deletarcategoria/:id" element={<DeletarCategoria />} />

          <Route path="/exercicios" element={<ListarExercicios />} />
          <Route path="/cadastroexercicios" element={<FormExercicios />} />
          <Route path="/editarexercicio/:id" element={<FormExercicios />} />
          <Route path="/deletarexercicio/:id" element={<DeletarExercicios />} />

          <Route path="/perfil" element={<Perfil />} />
          <Route path="/atualizarusuario" element={<AtualizarUsuario />} />
        </Routes>

        <Footer />

      </BrowserRouter>
    </>
  );
}

export default function AppWrapper() {
  return (
    <AuthProvider>
      <App />
    </AuthProvider>
  );
}

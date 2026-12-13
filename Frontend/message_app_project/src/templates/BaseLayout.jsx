
import { Outlet } from "react-router";
import { NavBar } from "../components/NavBar";

export function BaseLayout() {
  return (
    <>
      <header className="app-header">
        <h1 className="app-brand">BlahBlah!</h1>
        <NavBar />
      </header>

      <Outlet />
    </>
  );
}

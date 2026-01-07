import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SideBarLeft from "./SideBar/Left/SideBarLeft";
import SideBarRight from "./SideBar/Right/SideBarRight";

export default function Loayout() {
  return (
    <div className="text-gray-700 p-5 h-screen grid grid-cols-[auto_1fr_auto] grid-rows-[auto_1fr]">
      <Header  />

      <SideBarLeft  />

      <main className=" overflow-y-scroll">
        {<Outlet />}
      </main>

      <SideBarRight />

      <Footer />
    </div>
  )
}

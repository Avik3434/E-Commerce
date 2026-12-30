import { useState } from "react";
import { Outlet } from "react-router-dom";
import { NavBar } from "../components/Layout/NavBar/Navbar";
import Footer from "../components/Layout/footer/Footer";

export function MainLayout() {
  const [search, setSearch] = useState("");

  return (
    <>
      <NavBar
        searchValue={search}
        onSearchChange={setSearch}
        onSearch={(value) => console.log("Search:", value)}
        location="Set location"
        notificationCount={0}
        cartCount={0}
        onLocationClick={() => console.log("Open location")}
        onNotificationClick={() => console.log("Open notifications")}
        onAccountClick={() => console.log("Open account")}
        onCartClick={() => console.log("Open cart")}
      />

      <main>
        <Outlet />
      </main>
      <Footer 
      
      />
    </>
  );
}
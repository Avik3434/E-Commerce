import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Navbar } from "../components/ui/NavBar/NavBar";

export function MainLayout() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Navbar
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
    </>
  );
}
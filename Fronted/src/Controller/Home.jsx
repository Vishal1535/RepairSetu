import React from "react";
import { NavBar } from "./Navbar/NavBar";
import { NearbyMechanic } from "./User/Mechanic/NearbyMechanic";
import { AllRepairServices } from "./User/Services/AllRepairServices";
import { Map } from "./User/Mechanic/Map";
import { Footer } from "./Footer/Footer";
import { Ai } from "./AI/Ai";
export const Home = () => {
  return (
    <>
      <NavBar />
      <Map />
      <AllRepairServices />
      <Ai/>
      <NearbyMechanic />
      <Footer/>
    </>
  );
};

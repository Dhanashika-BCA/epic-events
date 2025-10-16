import React from "react";
import HeroCarousel from "../components/HeroCarousel";
import UpcomingEvents from "../components/UpcomingEvents";
import StatsSection from "../components/StatsSection";
import CountDown from "../components/CountDown";

export default function Home() {
  return (
    <>
      <HeroCarousel />
      <UpcomingEvents />
      <CountDown />
      <StatsSection />
    </>
  );
}

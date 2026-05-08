
import React from "react";
import StateGrid from "./StateGrid";
import Revenue from "./Revenue";
import SalesChart from "./SalesChart";
import TableSection from "./TableSection";
import ActivityFeed from "./ActivityFeed";
import ThemeToggle from "../ThemeToggle";

const Dashboard = () => {
  return (
    <div className="space-y-6">

      <StateGrid />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div className="lg:col-span-2 space-y-6">
          <Revenue />
          <TableSection />
        </div>

        <div className="space-y-6">
          <SalesChart />
          <ActivityFeed />
        </div>

      </div>

    </div>
  );
};

export default Dashboard;


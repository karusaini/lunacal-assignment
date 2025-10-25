"use client";

import React from "react";
import TabsWidget from "@/components/TabWidget";
import GalleryWidget from "./GalleryWidget";

const DashboardLayout: React.FC = () => {
  return (
    <div className="flex flex-col items-center w-full p-8 space-y-8">
      {/* Tabs panel on top */}
      <div className="w-full max-w-4xl">
        <TabsWidget />
      </div>

      {/* Gallery panel below */}
      <div className="w-full max-w-4xl">
        <GalleryWidget />
      </div>
    </div>
  );
};

export default DashboardLayout;

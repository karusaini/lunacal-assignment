"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";

const TabsWidget: React.FC = () => {
  return (
    <div className="bg-[#303439] shadow-lg rounded-xl p-6 w-full">
      <Tabs defaultValue="about-me" className="w-full">
        {/* Tabs Header */}
        <TabsList
          className="
            flex w-[597px] h-[49px]
            bg-black
            p-[4px] rounded-[16px]
          "
        >
          {[
            { value: "about-me", label: "About Me" },
            { value: "experiences", label: "Experiences" },
            { value: "recommended", label: "Recommended" },
          ].map((tab, index) => (
            <TabsTrigger
              key={tab.value}
              value={tab.value}
              className={`
                flex-1 relative overflow-hidden
                flex items-center justify-center
                h-[41px]
                text-[18px] font-medium text-center text-white
                transition-all duration-300 
                cursor-pointer
                ${
                  index === 0
                    ? "rounded-l-[12px]"
                    : index === 2
                    ? "rounded-r-[12px]"
                    : ""
                }
                data-[state=active]:bg-[#A3ADB2]/25
                data-[state=active]:shadow-[0_0_12px_rgba(255,255,255,0.15)]
                hover:bg-[#1E1E1E] hover:text-white
              `}
              style={{
                lineHeight: "16.12px",
              }}
            >
              <motion.span
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.96 }}
                className="relative z-10"
              >
                {tab.label}
              </motion.span>
              {/* subtle background light sweep on hover */}
              <motion.div
                className="absolute inset-0 bg-[#A3ADB2]/10 opacity-0"
                whileHover={{ opacity: 1, scale: 1.1 }}
                transition={{ duration: 0.3 }}
              />
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Tabs Content */}
        <TabsContent value="about-me">
          <motion.div
            key="about-me"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="mt-6 text-[#FFFFFF] text-[16px] leading-relaxed space-y-3"
          >
            <p>
              Hi! I am John Doe, a passionate front-end developer with 5 years
              of experience building responsive web apps.
            </p>
            <p>
              I specialize in creating clean, scalable, and interactive
              interfaces using React, Next.js, and TailwindCSS.
            </p>
            <p>
              My focus is on delivering excellent user experiences and
              optimizing performance for every project I work on.
            </p>
            <p>
              Outside of coding, I enjoy designing small UI experiments,
              exploring animations, and contributing to open-source projects.
            </p>
          </motion.div>
        </TabsContent>

        <TabsContent value="experiences">
          <motion.div
            key="experiences"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="mt-6 text-[#FFFFFF] text-[16px] leading-relaxed space-y-3"
          >
            <ul className="list-disc pl-5 space-y-1">
              <li>Front-end Developer at XYZ Corp (2022–Present)</li>
              <li>React Developer at ABC Ltd (2019–2022)</li>
              <li>UI/UX Designer Intern at Creative Studio (2018–2019)</li>
            </ul>
            <p>
              Worked on multiple projects including dashboards, e-commerce
              platforms, and internal tools.
            </p>
            <p>
              Key responsibilities included building reusable components,
              implementing responsive layouts, and improving page performance.
            </p>
            <p>
              Collaborated closely with designers and backend developers to
              deliver high-quality products on time.
            </p>
          </motion.div>
        </TabsContent>

        <TabsContent value="recommended">
          <motion.div
            key="recommended"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="mt-6 text-[#FFFFFF] text-[16px] leading-relaxed space-y-3"
          >
            <p>Recommended articles & tutorials to improve front-end skills:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Mastering React 18 and Hooks</li>
              <li>Advanced TailwindCSS Techniques</li>
              <li>Creating Smooth Animations with Framer Motion</li>
              <li>Understanding Component Architecture</li>
              <li>Responsive Design Best Practices</li>
              <li>Effective State Management in React</li>
            </ul>
            <p>
              These resources are curated to help improve coding efficiency,
              UI/UX understanding, and animation design.
            </p>
          </motion.div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TabsWidget;

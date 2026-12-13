import React from "react";
import { ProspectHero } from "./ProspectHero";
import { ExperienceGap } from "./ExperienceGap";
import { WhatYouGain } from "./WhatYouGain";
import { SprintJourney } from "./SprintJourney";
import { WhoThisIsFor } from "./WhoThisIsFor";
import { RealProjects } from "./RealProjects";
import { OurNetwork } from "./OurNetwork";

export const Prospect = () => {
  return (
    <main className="w-full">
      <ProspectHero />
      <ExperienceGap />
      <WhatYouGain />
      <SprintJourney />
      <WhoThisIsFor />
      <RealProjects />
      <OurNetwork />
    </main>
  );
};

export default Prospect;


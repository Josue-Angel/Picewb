"use client";

import { RaulHero } from "@/components/ui/RaulHero";
import { DynamicThermographyHighlight } from "@/components/ui/DynamicThermographyHighlight";
import { ResearchLinesPillars } from "@/components/ui/ResearchLinesPillars";
import { ProjectDossierExplorer } from "@/components/ui/ProjectDossierExplorer";
import { OpticsAndPhotoGallery } from "@/components/ui/OpticsAndPhotoGallery";
import { CareerMilestonesTimeline } from "@/components/ui/CareerMilestonesTimeline";
import { ContactAndCollaborations } from "@/components/ui/ContactAndCollaborations";

export default function HomePage() {
  return (
    <div className="space-y-6">
      {/* 1. Master Editorial Hero: Dr. Raúl Castro Ortega */}
      <RaulHero />

      {/* 2. Spotlight: Dynamic Thermography for Breast Cancer (SPIE Europe 2026, France) */}
      <DynamicThermographyHighlight />

      {/* 3. Research Pillars: Optomechatronics, Biomedical Imaging, Vascular Biometrics, Fractals */}
      <ResearchLinesPillars />

      {/* 4. Technical Projects & PDF Dossiers */}
      <ProjectDossierExplorer />

      {/* 5. Photographic Vision: Light Phenomena, Textures & Camera EXIF Gallery */}
      <OpticsAndPhotoGallery />

      {/* 6. Career Timeline & Milestones */}
      <CareerMilestonesTimeline />

      {/* 7. Academic Collaborations & Contact */}
      <ContactAndCollaborations />
    </div>
  );
}


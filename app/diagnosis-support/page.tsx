import ComingSoon from "@/components/ComingSoon";
import PageChrome from "@/components/PageChrome";

export const metadata = { title: "Diagnosis & Support — Know Your Gut" };

export default function DiagnosisSupportPage() {
  return (
    <PageChrome>
      <ComingSoon
          title="Support that meets you where you are."
          description="We're building a guided experience for newly-diagnosed patients and caregivers — connecting you with specialists, peer communities, second-opinion services, and financial-assistance programs."
          bullets={[
            "Find a verified specialist near you",
            "Talk to peer mentors who've been there",
            "Get help navigating insurance and costs",
            "Curated resources by treatment stage",
          ]}
        />
    </PageChrome>
  );
}

import ComingSoon from "@/components/ComingSoon";
import PageChrome from "@/components/PageChrome";

export const metadata = { title: "About Us — Know Your Gut" };

export default function AboutPage() {
  return (
    <PageChrome>
      <ComingSoon
          title="A movement for early action."
          description="Know Your Gut is a non-profit awareness campaign dedicated to demystifying colon cancer screening. We turn complex medical information into clear, compassionate guidance — because early detection saves lives."
          bullets={[
            "Founded by survivors and clinicians",
            "Backed by leading oncology experts",
            "All resources are free and evidence-based",
            "Active in 24 communities and counting",
          ]}
        />
    </PageChrome>
  );
}

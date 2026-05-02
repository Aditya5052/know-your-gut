import ComingSoon from "@/components/ComingSoon";
import PageChrome from "@/components/PageChrome";

export const metadata = { title: "Events — Know Your Gut" };

export default function EventsPage() {
  return (
    <PageChrome>
      <ComingSoon
          title="Show up. Learn. Make noise."
          description="Awareness walks, screening drives, expert panels, and community fundraisers — all happening in cities across the country. Our event calendar goes live next month."
          bullets={[
            "Local awareness walks and 5Ks",
            "Free pop-up screening events",
            "Live Q&A with oncology experts",
            "Volunteer opportunities every weekend",
          ]}
        />
    </PageChrome>
  );
}

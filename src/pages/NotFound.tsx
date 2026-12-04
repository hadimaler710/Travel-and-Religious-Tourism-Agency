import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { usePageMeta } from "@/hooks/usePageMeta";
import { IMG } from "@/lib/images";

export default function NotFound() {
  usePageMeta("Page not found");
  return (
    <>
      <PageHero
        eyebrow="Error 404"
        title="This road isn't on our map."
        subtitle="The page you are looking for may have moved. Let's get you back on the right path."
        image={IMG.planeSunset}
      >
        <div className="flex flex-wrap gap-3">
          <Button to="/" arrow>
            Back to Home
          </Button>
          <Button to="/packages" variant="glass">
            Browse Packages
          </Button>
        </div>
      </PageHero>
      <div className="h-20 bg-ivory" />
    </>
  );
}

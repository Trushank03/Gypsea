import { Hero } from "../sections/Hero";
import { Statement } from "../sections/Statement";
import { Marquee } from "../sections/Marquee";
import { Cuisines } from "../sections/Cuisines";
import { Signature } from "../sections/Signature";
import { CafeMedia } from "../sections/CafeMedia";
import { Atmosphere } from "../sections/Atmosphere";
import { ReviewSlider } from "../sections/ReviewSlider";
import { ClosingCTA } from "../components/ClosingCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <Statement />
      <Marquee />
      <Cuisines />
      <Signature />
      <CafeMedia />
      <Atmosphere />
      <ReviewSlider />
      <ClosingCTA />
    </>
  );
}

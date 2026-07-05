import Background from "./Background";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import ScrollIndicator from "./ScrollIndicator";

function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
{/* Hero Ambient Light */}

<div
  className="
  absolute
  -top-56
  -left-40
  w-[700px]
  h-[700px]
  rounded-full
  bg-[#EDE3FA]
  blur-[180px]
  opacity-70
  -z-10
"
/>

<div
  className="
  absolute
  bottom-[-180px]
  right-[-120px]
  w-[500px]
  h-[500px]
  rounded-full
  bg-[#FFF1E5]
  blur-[160px]
  opacity-60
  -z-10
"
/>
      <Background />
<div
  className="
    max-w-7xl
    mx-auto
    px-6
    sm:px-8
    lg:px-10
    pt-44
    sm:pt-44
    lg:pt-28
  "
>

      <div
  className="
    grid
    lg:grid-cols-[1.1fr_0.9fr]
    gap-16
    lg:gap-24
    items-center
  "
>

          <HeroContent />

          <HeroImage />

        </div>

      </div>

      <ScrollIndicator />

    </section>
  );
}

export default Hero;
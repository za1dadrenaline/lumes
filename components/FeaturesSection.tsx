"use client";




type FeatureRowProps = {
  text: string;
  image: string;
  bg: string;
};

function FeatureRow({ text, image, bg }: FeatureRowProps) {
  return (
    <div
      className={`${bg}
      grid md:grid-cols-2
      items-center
      px-20
      py-20`}
    >
      <p
        className="text-[34px] leading-[1.45] max-w-xl"
        style={{
          fontFamily: "Georgia, serif",
          color: "#2C2A29",
        }}
      >
        {text}
      </p>

      <div className="flex justify-center md:justify-end">
        <img
          src={image}
          alt=""
          className="w-44 h-44 rounded-[28px] object-cover"
        />
      </div>
    </div>
  );
}

export default function FeaturesSection() {
  return (
<section className=" relative overflow-hidden w-full">


  {/* Features */}
  <div className="max-w-full mx-auto">

    <FeatureRow
      bg="bg-[#F7F3EE]"
      text="Melts, Doesn't Sit — Formulated to vanish into skin in under 10 seconds, no greasy residue, no pilling."
      image="/feature-1.png"
    />

    <FeatureRow
      bg="bg-[#EFE7DA]"
      text="Silk-Weight Texture — Featherlight viscosity engineered to feel like nothing until your skin tells you otherwise."
      image="/feature-2.png"
    />

    <FeatureRow
      bg="bg-[#E4DBCC]"
      text="Second-Skin Finish — Leaves a soft-touch, matte-satin feel that lasts through the day, not just on application."
      image="/feature-3.jpeg"
    />

  </div>

</section>

  );
} 
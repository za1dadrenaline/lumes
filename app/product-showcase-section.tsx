import { ProductSlider } from "@/components/ProductSlider";
// import { useRouter } from "next/navigation"; // uncomment in a client component

/**
 * Example of how this section slots into a page, e.g. app/page.tsx,
 * as the final section after the hero and benefits blocks.
 */
export default function ProductShowcaseSection() {
  return (
    <section className="py-24 px-6 bg-[#FBF9F6]">
      <h2 className="text-center font-serif text-3xl text-stone-800 mb-10">
        Meet the collection
      </h2>

      <ProductSlider
        onSelect={(product) => {
          // Replace with: const router = useRouter(); router.push(product.href);
          console.log("Navigate to", product.href);
        }}
      />
    </section>
  );
}

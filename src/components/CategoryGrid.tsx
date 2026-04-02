import catNecklaces from "@/assets/cat-necklaces.jpg";
import catDenim from "@/assets/cat-denim.jpg";
import catSandals from "@/assets/cat-sandals.jpg";
import catSkincare from "@/assets/cat-skincare.jpg";

const categories = [
  { name: "Necklaces", img: catNecklaces },
  { name: "Denim", img: catDenim },
  { name: "Sandals", img: catSandals },
  { name: "Skincare", img: catSkincare },
  { name: "Necklaces", img: catNecklaces },
  { name: "Denim", img: catDenim },
  { name: "Sandals", img: catSandals },
  { name: "Skincare", img: catSkincare },
];

const CategoryGrid = () => {
  return (
    <section className="py-20 md:py-28 border-t border-border/30">
      <div className="px-6 md:px-12 lg:px-20 mb-10">
        <p className="text-sm font-body text-muted-foreground uppercase tracking-widest mb-3">
          Shop by
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-medium text-foreground">
          Category
        </h2>
        <p className="mt-3 font-body text-foreground/60 max-w-lg">
          Confidently shop the best of every category.
        </p>
      </div>

      <div className="flex gap-5 overflow-x-auto scrollbar-hide px-6 md:px-12 lg:px-20 pb-4">
        {categories.map((cat, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-44 md:w-52 group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-lg aspect-square">
              <img
                src={cat.img}
                alt={cat.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                width={640}
                height={640}
              />
              <div className="absolute inset-0 bg-background/20 group-hover:bg-background/10 transition-colors" />
              <div className="absolute bottom-4 left-4">
                <p className="font-display text-base font-medium text-foreground">{cat.name}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="px-6 md:px-12 lg:px-20 mt-8">
        <button className="font-body text-sm text-accent hover:text-accent/80 transition-colors underline underline-offset-4">
          Shop All Categories
        </button>
      </div>
    </section>
  );
};

export default CategoryGrid;

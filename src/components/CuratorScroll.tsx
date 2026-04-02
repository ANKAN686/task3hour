import curator1 from "@/assets/curator-1.jpg";
import curator2 from "@/assets/curator-2.jpg";
import curator3 from "@/assets/curator-3.jpg";
import curator4 from "@/assets/curator-4.jpg";

const curators = [
  { name: "Elena Vasquez", handle: "@elenavsq", img: curator1 },
  { name: "James Harlow", handle: "@jamesharlow", img: curator2 },
  { name: "Amara Osei", handle: "@amaraosei", img: curator3 },
  { name: "Mei Lin", handle: "@meistyle", img: curator4 },
  { name: "Elena Vasquez", handle: "@elenavsq", img: curator1 },
  { name: "James Harlow", handle: "@jamesharlow", img: curator2 },
  { name: "Amara Osei", handle: "@amaraosei", img: curator3 },
  { name: "Mei Lin", handle: "@meistyle", img: curator4 },
];

const CuratorScroll = () => {
  return (
    <section className="py-20 md:py-28">
      <div className="px-6 md:px-12 lg:px-20 mb-10">
        <p className="text-sm font-body text-muted-foreground uppercase tracking-widest mb-3">
          Shop by
        </p>
        <h2 className="font-display text-3xl md:text-4xl font-medium text-foreground">
          Curator
        </h2>
        <p className="mt-3 font-body text-foreground/60 max-w-lg">
          Insider access to your favorite tastemakers' most loved and trusted products.
        </p>
      </div>

      <div className="flex gap-5 overflow-x-auto scrollbar-hide px-6 md:px-12 lg:px-20 pb-4">
        {curators.map((curator, i) => (
          <div
            key={i}
            className="flex-shrink-0 w-56 md:w-64 group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-lg aspect-[4/5]">
              <img
                src={curator.img}
                alt={curator.name}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
                width={640}
                height={800}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="font-display text-lg font-medium text-foreground">{curator.name}</p>
                <p className="font-body text-sm text-foreground/60">{curator.handle}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="px-6 md:px-12 lg:px-20 mt-8">
        <button className="font-body text-sm text-accent hover:text-accent/80 transition-colors underline underline-offset-4">
          Shop All Curators
        </button>
      </div>
    </section>
  );
};

export default CuratorScroll;

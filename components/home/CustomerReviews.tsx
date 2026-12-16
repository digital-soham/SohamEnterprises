import { Star, ExternalLink } from "lucide-react";

const reviews = [
  {
    quote:
      "Bhosale Sir the owner of Soham Enterprises, is well known and helps us to get fragrance for our business be it car fragrance, candle or any other business.",
    author: "Shrikant Landage (5/5)",
  },
  {
    quote:
      "Highly satisfied with Soham Enterprises. Best supplier for bulk essential oils with consistent quality and professional service.",
    author: "Sam Joshi (5/5)",
  },
  {
    quote:
      "Quality of any kind of their products is superb. I, self only build robust trust in market by using their raw materials.",
    author: "samadhan salunkhe (5/5)",
  },
  {
    quote:
      "Excellent quality of various oils. Mr. Bhosale the owner of this shop is very helpful. Cost r oils very affordable.",
    author: "Madhavi Rokade (5/5)",
  },
];

export function CustomerReviews() {
  return (
    <section className="py-16 bg-white border-t border-stone-200/70" id="reviews">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#1A3C2F] mb-3">
            What our customers say
          </h2>
          <p className="inline-flex items-center gap-2 text-sm md:text-base font-semibold text-[#1A3C2F] bg-[#FDFCF8] border border-[#D4AF37]/40 px-4 py-1.5 rounded-full">
            <Star size={15} className="text-[#D4AF37] fill-[#D4AF37]" />
            <span>5.0 on Google (26 reviews)</span>
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {reviews.map((review) => (
            <div
              key={review.author}
              className="bg-[#FDFCF8] border border-stone-200 rounded-2xl p-6 flex flex-col justify-between shadow-sm"
            >
              <div>
                <div className="flex items-center gap-1 text-[#D4AF37] mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-[#D4AF37]" />
                  ))}
                </div>
                <p className="text-sm text-stone-700 leading-relaxed font-light mb-4">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>
              <p className="text-xs font-bold text-[#1A3C2F] pt-3 border-t border-stone-200/70">
                {review.author}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="https://maps.google.com/maps?cid=4273157469694114729"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1A3C2F] text-white px-6 py-3.5 rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#1A3C2F] transition-colors shadow-sm"
          >
            <span>Read all reviews on Google</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}

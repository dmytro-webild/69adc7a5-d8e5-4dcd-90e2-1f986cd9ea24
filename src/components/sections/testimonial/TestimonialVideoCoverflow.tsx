import MaskedLineQuoteCarousel, { type QuoteItem } from "@/components/showcase/MaskedLineQuoteCarousel";

export type Testimonial = QuoteItem;

export type TestimonialVideoCoverflowProps = {
  label?: string;
  title?: string;
  mutedTitle?: string;
  items?: Testimonial[];
  interval?: number;
  autoplayMs?: number;
  ariaLabel?: string;
  className?: string;
};

const defaultItems: Testimonial[] = [
  {
    name: "Sophia L.",
    caption: "Organic apparel perfection",
    quote: "The organic apparel and tote are exceptionally well-made. Lankora's minimalist design really shows in every stitch.",
    imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-woman-concentrated-her-thoughts-looking-into-bright-future-developing-software_197531-30800.jpg",
  },
  {
    name: "Marcus W.",
    caption: "Durable everyday totes",
    quote: "My Lankora canvas tote is remarkably sturdy and versatile. Perfect for daily commutes and carrying all my essentials.",
    imageSrc: "https://img.b2bpic.net/free-photo/company-worker-browsing-internet-research-project-using-computer-create-business-report-with-charts-data-analyzing-network-information-web-presentation-handheld-shot_482257-50935.jpg",
  },
  {
    name: "Julia H.",
    caption: "Sustainable fashion standard",
    quote: "Lankora brings organic warmth and elegance together. The soft organic cotton t-shirt has become my daily staple.",
    imageSrc: "https://img.b2bpic.net/free-photo/woman-enjoying-reading-blanket-near-window_23-2147849134.jpg",
  },
  {
    name: "David P.",
    caption: "Minimalist aesthetic win",
    quote: "Clean lines, thoughtful details, and premium texture. The artisan tote holds my sketchbooks and laptop comfortably.",
    imageSrc: "https://img.b2bpic.net/free-photo/young-woman-with-books-sitting-park-ground_23-2147911431.jpg",
  },
  {
    name: "Chloe T.",
    caption: "Loved the organic fabric",
    quote: "Breathable organic apparel paired with lightweight totes. Lankora crafted the ultimate everyday wardrobe essentials.",
    imageSrc: "https://img.b2bpic.net/free-photo/portrait-beautiful-young-woman-smiling_23-2148454574.jpg",
  },
];

export default function TestimonialVideoCoverflow({
  label = "Love from You",
  title = "What Our Community Says",
  mutedTitle,
  items = defaultItems,
  interval,
  autoplayMs,
  ariaLabel,
  className,
}: TestimonialVideoCoverflowProps) {
  const calcAutoplay = autoplayMs ?? (interval ? interval * 1000 : 4000);

  return (
    <MaskedLineQuoteCarousel
      label={label}
      title={title}
      mutedTitle={mutedTitle}
      items={items}
      autoplayMs={calcAutoplay}
      ariaLabel={ariaLabel}
      className={className}
    />
  );
}

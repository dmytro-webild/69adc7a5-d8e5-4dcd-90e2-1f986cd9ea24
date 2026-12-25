import HeroWordmarkWindow from "@/components/sections/hero/HeroWordmarkWindow";
import MetricsStickerBand from "@/components/sections/metrics/MetricsStickerBand";
import TestimonialVideoCoverflow from "@/components/sections/testimonial/TestimonialVideoCoverflow";
import GalleryCornerMasks from "@/components/sections/gallery/GalleryCornerMasks";
import FaqSlashList from "@/components/sections/faq/FaqSlashList";
import ContactReserveForm from "@/components/sections/contact/ContactReserveForm";
import LoaderPanelFlick from "@/components/loaders/LoaderPanelFlick";

export default function HomePage() {
  return (
    <>
      <LoaderPanelFlick
        images={[
          "https://img.b2bpic.net/free-photo/still-life-hanging-bag_23-2151009045.jpg",
          "https://img.b2bpic.net/free-photo/still-life-hanging-bag_23-2151009006.jpg",
          "https://img.b2bpic.net/free-photo/beautiful-young-female-with-boobed-hair-wearing-loose-shirt-white-trousers_273609-1079.jpg",
          "https://img.b2bpic.net/free-photo/still-life-minimalist-lifestyle_23-2149743870.jpg",
          "https://img.b2bpic.net/free-photo/portrait-beautiful-young-females_23-2148880182.jpg"
        ]}
        label="/Weaving organic cotton"
        caption="/Artisan totes & apparel"
      />

      <div id="hero" data-webild-section="HeroWordmarkWindow" data-webild-section-id="HeroWordmarkWindow-1" data-section="hero" data-scene>
        <HeroWordmarkWindow
          title="Lankora"
          description="Sustainable organic apparel and artisan tote bags crafted for everyday conscious living."
          imageSrc="https://img.b2bpic.net/free-photo/still-life-hanging-bag_23-2151009045.jpg"
          imageAlt="tote bags and clothes on rack"
          leftLabel="/Sustainable Apparel"
          rightLabel="/Scroll down"
          marquee={[
            "100% Organic Cotton",
            "Artisan Tote Bags",
            "Conscious Apparel"
          ]}
          introDelay={3}
          handoff
        />
      </div>

      <div id="metrics-sticker-band" data-webild-section="MetricsStickerBand" data-webild-section-id="MetricsStickerBand-1" data-section="metrics-sticker-band">
        <MetricsStickerBand
          label="Our Commitment"
          title="Why Lankora Stands Out"
          items={[
            {
              value: "100%",
              label: "organic materials",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-embroidered-shirt-hanger_23-2149338910.jpg",
              imageAlt: "Beautiful embroidered shirt on hanger"
            },
            {
              value: "24h",
              label: "support response",
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-hanging-bag_23-2151009034.jpg",
              imageAlt: "Still life of hanging  bag"
            },
            {
              value: "5k+",
              label: "happy customers",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-healthy-food-seeds-wooden-background_23-2148289763.jpg",
              imageAlt: "Top view healthy food and seeds on wooden background"
            }
          ]}
          sticker="crafted with care"
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialVideoCoverflow" data-webild-section-id="TestimonialVideoCoverflow-1" data-section="testimonial">
        <TestimonialVideoCoverflow
          label="Love from You"
          title="What Our Community Says"
          items={[
            {
              name: "Sophia L.",
              caption: "Organic apparel perfection",
              quote: "The organic apparel and tote are exceptionally well-made. Lankora's minimalist design really shows in every stitch.",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-woman-concentrated-her-thoughts-looking-into-bright-future-developing-software_197531-30800.jpg"
            },
            {
              name: "Marcus W.",
              caption: "Durable everyday totes",
              quote: "My Lankora canvas tote is remarkably sturdy and versatile. Perfect for daily commutes and carrying all my essentials.",
              imageSrc: "https://img.b2bpic.net/free-photo/company-worker-browsing-internet-research-project-using-computer-create-business-report-with-charts-data-analyzing-network-information-web-presentation-handheld-shot_482257-50935.jpg"
            },
            {
              name: "Julia H.",
              caption: "Sustainable fashion standard",
              quote: "Lankora brings organic warmth and elegance together. The soft organic cotton t-shirt has become my daily staple.",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-enjoying-reading-blanket-near-window_23-2147849134.jpg"
            },
            {
              name: "David P.",
              caption: "Minimalist aesthetic win",
              quote: "Clean lines, thoughtful details, and premium texture. The artisan tote holds my sketchbooks and laptop comfortably.",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-with-books-sitting-park-ground_23-2147911431.jpg"
            },
            {
              name: "Chloe T.",
              caption: "Loved the organic fabric",
              quote: "Breathable organic apparel paired with lightweight totes. Lankora crafted the ultimate everyday wardrobe essentials.",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-beautiful-young-woman-smiling_23-2148454574.jpg"
            }
          ]}
        />
      </div>

      <div id="gallery-corner-masks" data-webild-section="GalleryCornerMasks" data-webild-section-id="GalleryCornerMasks-1" data-section="gallery-corner-masks">
        <GalleryCornerMasks
          label="As Seen With"
          title="Trusted Partners"
          items={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-hanging-bag_23-2151009053.jpg",
              imageAlt: "Still life of hanging  bag",
              caption: "EcoStyle Feature"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/aesthetic-net-tote-bag-sustainable-fashion_53876-134417.jpg",
              imageAlt: "Aesthetic net tote bag, sustainable fashion"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-minimalist-lifestyle_23-2149743870.jpg?_wi=1",
              imageAlt: "three tote bags hanging on wall",
              caption: "GreenLoop Alliance"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/cotton-bag-with-water-bottle-fruits-raw-lemons-green-leaf-white-wall-flat-lay-zero-waste-reusable-eco-friendly-materials-plastic-free_169016-5757.jpg",
              imageAlt: "Cotton bag with water bottle fruits raw lemons green leaf on white wall flat lay. Zero waste reusable eco friendly materials plastic free",
              caption: "PureFashion Selects"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/still-life-hanging-bag_23-2151008982.jpg",
              imageAlt: "Still life of hanging  bag"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/different-vegetables-textile-bag-grey-copyspace_1220-4287.jpg",
              imageAlt: "Different vegetables in textile bag on grey copyspace",
              caption: "UrbanLeaf Edit"
            }
          ]}
        />
      </div>

      <div id="faq-slash-list" data-webild-section="FaqSlashList" data-webild-section-id="FaqSlashList-1" data-section="faq-slash-list">
        <FaqSlashList
          label="/ Support"
          title="Frequently Asked Questions"
          description="Common questions about care, shipping, and our sustainability practices."
          sticker="made with care"
          items={[
            {
              title: "How do I care for my tote?",
              description: "Gentle hand wash with cold water and air dry is recommended to maintain shape and durability."
            },
            {
              title: "Are your products organic?",
              description: "Yes, we prioritize 100% GOTS-certified organic cotton for all apparel and most accessories."
            },
            {
              title: "What is your shipping policy?",
              description: "We ship globally via carbon-neutral shipping methods within 2-3 business days."
            },
            {
              title: "What is your return policy?",
              description: "We offer 30-day returns on unworn apparel and tote bags in original condition."
            }
          ]}
        />
      </div>

      <div id="contact-reserve-form" data-webild-section="ContactReserveForm" data-webild-section-id="ContactReserveForm-1" data-section="contact-reserve-form">
        <ContactReserveForm
          label="Let's Connect"
          title="Join Our Newsletter"
          description="Join our newsletter for exclusive updates, sustainable fashion insights, and artisan product launches."
          submitText="Subscribe Now"
          successText="Welcome to the Lankora community!"
          sendingText="Subscribing..."
          errorText="Please check details and try again."
          details={[
            "Mon-Fri, 9am - 5pm EST",
            "hello@lankora.com"
          ]}
          imageAlt="Artisan tote bags hanging on a display wall"
          stickerText="artisan crafted"
          labels={{
            name: "Full Name",
            email: "Email Address",
            date: "Preferred Date",
            guests: "Interest",
            note: "Message"
          }}
        />
      </div>
    </>
  );
}

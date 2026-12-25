import { Outlet } from "react-router-dom";
import NavbarSlashLinks from "@/components/navbars/NavbarSlashLinks";
import FooterWordmarkMarquee from "@/components/sections/footer/FooterWordmarkMarquee";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="default" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSlashLinks
          brand="Lankora"
          navItems={[
            {
              name: "Collection",
              href: "#hero"
            },
            {
              name: "Why Lankora",
              href: "#metrics-sticker-band"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "Partners",
              href: "#gallery-corner-masks"
            },
            {
              name: "FAQ",
              href: "#faq-slash-list"
            }
          ]}
          primaryButton={{
            text: "Shop Store",
            href: "https://c2jjis-rc.myshopify.com"
          }}
          introDelay={3}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="default" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterWordmarkMarquee
          wordmark="Lankora"
          stickerText="sustainable style"
          newsletterTitle="Join our newsletter for exclusive updates and product launches"
          emailLabel="Email address"
          emailPlaceholder="your.email@example.com"
          submitText="Subscribe Now"
          imageSrc="https://img.b2bpic.net/free-photo/still-life-minimalist-lifestyle_23-2149743870.jpg?_wi=2"
          imageAlt="Artisan organic cotton tote bags hanging on a minimal display wall"
          caption="/Sustainable artisan apparel & tote bags"
          columns={[
            {
              title: "Shop",
              items: [
                {
                  label: "Tote Bags",
                  href: "https://c2jjis-rc.myshopify.com"
                },
                {
                  label: "Artisan Apparel",
                  href: "https://c2jjis-rc.myshopify.com"
                },
                {
                  label: "All Products",
                  href: "https://c2jjis-rc.myshopify.com"
                }
              ]
            },
            {
              title: "About",
              items: [
                {
                  label: "Our Story",
                  href: "#hero"
                },
                {
                  label: "Sustainability",
                  href: "#metrics-sticker-band"
                },
                {
                  label: "Community",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Help",
              items: [
                {
                  label: "FAQ",
                  href: "#faq-slash-list"
                },
                {
                  label: "Shipping & Returns",
                  href: "#faq-slash-list"
                },
                {
                  label: "Contact Us",
                  href: "#contact-reserve-form"
                }
              ]
            },
            {
              title: "Contact",
              items: [
                {
                  label: "Call us",
                  href: "#contact-reserve-form"
                },
                {
                  label: "hello@lankora.com",
                  href: "mailto:hello@lankora.com"
                }
              ]
            },
            {
              title: "Social",
              items: [
                {
                  label: "Instagram",
                  href: "https://instagram.com"
                },
                {
                  label: "Twitter",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="© 2026 Lankora. All rights reserved."
          credit="Powered by Shopify"
          successText="Thank you for subscribing to Lankora updates."
          sendingText="Subscribing..."
          errorText="Something went wrong. Please try again."
          ariaLabel="Footer"
        />
      </footer>
    </div>
  );
}

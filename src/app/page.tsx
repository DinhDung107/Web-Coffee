import Hero from "@/components/Hero";
import Story from "@/components/Story";
import Menu from "@/components/Menu";
import Testimonials from "@/components/Testimonials";
import Checkout from "@/components/Checkout";
import InstagramFeed from "@/components/InstagramFeed";

export default function Home() {
  return (
    <>
      <Hero />
      <Story />
      <Menu />
      <Testimonials />
      <Checkout />
      <InstagramFeed />
    </>
  );
}

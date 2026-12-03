import Banner from "@/components/home/Banner"
import Categories from "@/components/home/Categories"
import FeaturedEquipment from "@/components/home/FeaturedEquipment"
import HowItWorks from "@/components/home/HowItWorks"
import OwnerCta from "@/components/home/OwnerCta"
import Reviews from "@/components/home/Reviews"
import WhyChooseUs from "@/components/home/WhyChooseUs"

export default function HomePage() {
  return (
    <>
      <Banner />
      <FeaturedEquipment />
      <Categories />
      <WhyChooseUs />
      <HowItWorks />
      <Reviews />
      <OwnerCta />
    </>
  )
}

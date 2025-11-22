import caracter1 from "../images/Testimonials/caracter1.png";
import caracter2 from "../images/Testimonials/caracter2.png";
import caracter3 from "../images/Testimonials/caracter3.png";
import caracter4 from "../images/Testimonials/caracter4.png";
import caracter5 from "../images/Testimonials/caracter5.png";
import caracter6 from "../images/Testimonials/caracter6.png";

export interface Testimonial {
  title: string;
  location: string;
  img: string;
  text: string;
}
export const testimonialsData: Testimonial[] = [
  {
    title: "Sarah Thompson",
    location: "New York, USA",
    img: caracter1,
    text: "StyleLoom exceeded my expectations. The gown's quality and design made me feel like a queen. Fast shipping, too!",
  },
  {
    title: "James Carter",
    location: "London, UK",
    img: caracter2,
    text: "Absolutely love the style and warmth of the jacket. A perfect blend of fashion and functionality!",
  },
  {
    title: "Aisha Khalid",
    location: "Dubai, UAE",
    img: caracter3,
    text: "Adorable and comfortable! My daughter loves her new outfit. Thank you, StyleLoom, for dressing our little fashionista.",
  },
  {
    title: "Lucas Moreau",
    location: "Paris, France",
    img: caracter4,
    text: "Impressed by the quality and style. These shoes turned heads at every event. StyleLoom, you've gained a loyal customer!",
  },
  {
    title: "Emily Zhang",
    location: "Shanghai, China",
    img: caracter5,
    text: "Perfect fit and exceptional quality. These jeans have become my go-to for casual and chic outings.",
  },
  {
    title: "Carlos Hernández",
    location: "Madrid, Spain",
    img: caracter6,
    text: "Stylish sneakers that don't compromise on comfort. StyleLoom knows how to balance fashion and functionality.",
  },
];

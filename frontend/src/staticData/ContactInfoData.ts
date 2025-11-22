import mailIcon from "@/images/contactInfo/mailIcon.png";
import mailSVG from "@/images/contactInfo/mailSVG.svg";
import phoneIcon from "@/images/contactInfo/phoneIcon.png";
import phoneSVG from "@/images/contactInfo/phoneSVG.svg";
import locationIcon from "@/images/contactInfo/locationIcon.png";
import locationSVG from "@/images/contactInfo/locationSVG.svg";

export interface InfoItem {
  icon: string;
  SVG: string;
  title: string;
  text: string;
}

export const InfoItems: InfoItem[] = [
  {
    icon: mailIcon,
    SVG: mailSVG,
    title: "Email",
    text: "support@StyleLoom.com",
  },
  {
    icon: phoneIcon,
    SVG: phoneSVG,
    title: "Phone",
    text: "+1 (555) 123-4567",
  },
  {
    icon: locationIcon,
    SVG: locationSVG,
    title: "Location",
    text: "Get Direction",
  },
];

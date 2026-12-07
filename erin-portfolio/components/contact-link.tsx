import { portfolio } from "@/lib/portfolio";
import { Arrow } from "./icons";
export function ContactLink() {
  return <a className="contact-link" href={`mailto:${portfolio.email}`}>{portfolio.email}<Arrow diagonal /></a>;
}

import { useEffect } from "react";

const SEO = ({
  title = "English Teacher | آموزش زبان انگلیسی",
  description = "آموزش تخصصی زبان انگلیسی با استاد ریری",
  keywords = "آموزش زبان انگلیسی, کلاس آنلاین انگلیسی, دوره زبان",
}) => {
  useEffect(() => {
    document.title = title;

    const setMeta = (name, content, attr = "name") => {
      let element = document.querySelector(`meta[${attr}="${name}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attr, name);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    setMeta("description", description);
    setMeta("keywords", keywords);
    setMeta("og:title", title, "property");
    setMeta("og:description", description, "property");
    setMeta("og:type", "website", "property");
  }, [title, description, keywords]);

  return null;
};

export default SEO;
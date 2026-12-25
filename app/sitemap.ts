import type { MetadataRoute } from "next";
import { cars } from "./cars";
import { siteUrl } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl + "/" },
    ...cars.map(({ id }) => ({ url: siteUrl + "/models/" + id })),
  ];
}

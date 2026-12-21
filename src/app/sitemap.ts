import type { MetadataRoute } from "next";
import { BASE_URL } from "@/lib/constants";

const staticPaths = ["", "/templates"];

export default function sitemap(): MetadataRoute.Sitemap {
	return staticPaths.map((path) => ({ url: `${BASE_URL}${path}` }));
}

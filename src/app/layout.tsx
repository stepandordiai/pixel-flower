import { Montserrat_Alternates } from "next/font/google";
import type { Metadata } from "next";
import Footer from "@/components/layout/Footer/Footer";
import ScrollToTop from "@/utils/ScrollToTop";
import { BASE_URL } from "@/lib/constants";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "@/scss/globals.scss";

const montserratAlternates = Montserrat_Alternates({
	weight: ["400", "500", "600", "700"],
	variable: "--font-montserrat-alternates",
	subsets: ["latin", "cyrillic"],
});

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;

	return {
		metadataBase: new URL(BASE_URL),
		// TODO: learn this
		openGraph: {
			title: "pixel flower",
			description: "Студія сайт-запрошень для весіль і подій",
			url: "/",
			type: "website",
			locale: locale,
			images: [
				{
					url: "/pixel-flower-og-c.png",
					width: 1200,
					height: 630,
				},
			],
		},
	};
}

type LocaleLayoutProps = {
	children: React.ReactNode;
};

export default async function RootLayout({ children }: LocaleLayoutProps) {
	return (
		<html>
			{/* TODO: ? */}
			<head>
				<script
					type="application/ld+json"
					dangerouslySetInnerHTML={{
						__html: JSON.stringify({
							"@context": "https://schema.org",
							"@type": "OnlineBusiness",
							name: "pixel flower",
							description: "Студія сайт-запрошень для весіль і подій",
							url: BASE_URL,
						}),
					}}
				/>
			</head>
			<body className={montserratAlternates.variable}>
				<ScrollToTop />
				{children}
				<Footer />
				<Analytics />
				<SpeedInsights />
			</body>
		</html>
	);
}

import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";
import Header from "@/components/layout/Header/Header";
import QA from "@/components/home/QA/QA";
import Packages from "@/components/home/Packages/Packages";
import Socials from "@/components/home/Socials/Socials";
import WhyUs from "@/components/home/WhyUs/WhyUs";
import HowItWorks from "@/components/home/HowItWorks/HowItWorks";
import ArrowRightIcon from "@/components/icons/ArrowRightIcon";
import { Link } from "@/i18n/navigation";
import ContactUs from "@/components/home/ContactUs/ContactUs";
import OurFeatures from "@/components/home/OurFeatures/OurFeatures";
import Lng from "@/components/common/Lng/Lng";
import Testimonials from "@/components/home/Testimonials/Testimonials";
import Templates from "@/components/home/Templates/Templates";
import TelIcon from "@/components/icons/TelIcon";
import { testimonials } from "@/data/testimonials";
import { BASE_URL } from "@/lib/constants";
import "./Home.scss";
import socialsData from "@/data/socialsData";

const sliderImgData = [
	[
		{
			label: "Скріншот сайту-запрошення на весілля",
			path: "/hero-img/wedding-1-ss-01-c.png",
		},
		{
			label: "Скріншот сайту-запрошення на весілля",
			path: "/hero-img/wedding-1-ss-02-c.png",
		},
		{
			label: "Скріншот сайту-запрошення на весілля",
			path: "/hero-img/wedding-2-ss-01-c.png",
		},
	],
	[
		{
			label: "Скріншот сайту-запрошення на весілля",
			path: "/hero-img/wedding-2-ss-02-c.png",
		},
		{
			label: "Скріншот сайту-запрошення на хрестини",
			path: "/hero-img/christening-1-ss-01-c.png",
		},
		{
			label: "Скріншот сайту-запрошення на хрестини",
			path: "/hero-img/christening-1-ss-02-c.png",
		},
	],
	[
		{
			label: "Скріншот сайту-запрошення на хрестини",
			path: "/hero-img/christening-2-ss-01-c.png",
		},
		{
			label: "Скріншот сайту-запрошення на хрестини",
			path: "/hero-img/christening-2-ss-02-c.png",
		},
		{
			label: "Скріншот сайту-запрошення на день народження",
			path: "/hero-img/birthday-1-ss-01-c.png",
		},
	],
	[
		{
			label: "Скріншот сайту-запрошення на день народження",
			path: "/hero-img/birthday-1-ss-02-c.png",
		},
		{
			label: "Скріншот сайту-запрошення на день народження",
			path: "/hero-img/birthday-2-ss-01-c.png",
		},
		{
			label: "Скріншот сайту-запрошення на день народження",
			path: "/hero-img/birthday-2-ss-02-c.png",
		},
	],
];

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "home.meta" });

	return {
		title: `${t("title")} - pixel flower`,
		description: t("desc"),
		alternates: {
			canonical: locale === routing.defaultLocale ? "/" : `/${locale}`,
			languages: {
				cs: "/cs",
				"x-default": "/",
			},
		},
	};
}

const averageRating =
	testimonials.reduce((sum, review) => sum + review.rating, 0) /
	testimonials.length;

export default async function Home({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	const t = await getTranslations();

	// TODO: learn this
	const jsonLd = {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "Organization",
				"@id": `${BASE_URL}/#organization`,
				name: "pixel flower",
				url: BASE_URL,
				logo: `${BASE_URL}/logo/pixel-flower-logo.svg`,
				telephone: "+420722001016",
				sameAs: socialsData.map((social) => social.socialUrl),
			},
			{
				"@type": "WebSite",
				"@id": `${BASE_URL}/#website`,
				url: BASE_URL,
				name: "pixel flower",
				inLanguage: locale,
				publisher: { "@id": `${BASE_URL}/#organization` },
			},
			{
				"@type": "Product",
				"@id": `${BASE_URL}/#invitation`,
				name: t("home.meta.title"),
				description: t("home.meta.desc"),
				image: `${BASE_URL}/hero-img/wedding-1-ss-01-c.png`,
				brand: { "@id": `${BASE_URL}/#organization` },
				aggregateRating: {
					"@type": "AggregateRating",
					ratingValue: averageRating.toFixed(1),
					bestRating: 5,
					worstRating: 1,
					reviewCount: testimonials.length,
				},
				review: testimonials.map((r) => ({
					"@type": "Review",
					author: { "@type": "Person", name: r.client },
					reviewBody: r.label,
					reviewRating: {
						"@type": "Rating",
						ratingValue: r.rating,
						bestRating: 5,
						worstRating: 1,
					},
				})),
			},
		],
	};

	return (
		<>
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{
					__html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
				}}
			/>
			<Header />
			<Lng />
			<a className="float-tel" href="tel:+420722001016">
				<TelIcon size={24} />
			</a>
			<main className="home" id="home">
				<section className="home-hero">
					<div className="home-top__sliders">
						{Array.from({ length: 4 }).map((_, sliderIndex) => {
							return (
								<div
									key={sliderIndex}
									className="home-top__slider"
									style={
										{
											"--quantity": "3",
											"--state": sliderIndex % 2 === 0 ? "reverse" : "normal",
										} as React.CSSProperties
									}
								>
									<div className="home-top__list">
										{/* TODO: */}
										{sliderImgData[sliderIndex].map((img, i) => {
											return (
												<div
													key={i}
													className="home-top__item"
													style={{ "--position": i + 1 } as React.CSSProperties}
												>
													<img
														className="home-top__img home-top__img--show"
														src={img.path}
														height={250}
														alt={img.label}
													/>
												</div>
											);
										})}
									</div>
								</div>
							);
						})}
					</div>
					<div className="home-top-container">
						<h1 className="home-top__title">{t("home.title")}</h1>
						<div className="home-hero__link-container">
							<Link className="home-top__link" href="/templates">
								<span>{t("home.chooseATemplate")}</span>
								<div className="home-top-icon-wrapper">
									<div className="home-top-icon-wrapper-inner">
										{[...Array(2)].map((_, i) => {
											return <ArrowRightIcon key={i} size={24} />;
										})}
									</div>
								</div>
							</Link>
							<Link className="home-top__link" href="#packages">
								<span>{t("home.orderInvitation")}</span>
								<div className="home-top-icon-wrapper">
									<div className="home-top-icon-wrapper-inner">
										{[...Array(2)].map((_, i) => {
											return <ArrowRightIcon key={i} size={24} />;
										})}
									</div>
								</div>
							</Link>
						</div>
					</div>
				</section>
				<div className="home-container">
					<HowItWorks />
					<Templates />
					<Packages />
					<WhyUs />
					<OurFeatures />
					<Testimonials />
					<QA />
					<ContactUs />
					<Socials />
				</div>
			</main>
		</>
	);
}

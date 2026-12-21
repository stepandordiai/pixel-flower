"use client";

import { useEffect, useRef, useState } from "react";
import classNames from "classnames";
import styles from "./HowItWorks.module.scss";

const howItWorksData = [
	{
		heading: "🎨 Оберіть шаблон",
		desc: "Обираєте дизайн, який підходить до стилю вашої події — весілля, день народження чи хрестини.",
	},
	{
		heading: "✍️ Передайте деталі",
		desc: "Надсилаєте дату, місце, імена та іншу інформацію — ми все оформляємо за вас.",
	},
	{
		heading: "🔗 Отримайте готове посилання",
		desc: "Міні-сайт відкривається з телефону, має таймер, карту та всю потрібну інформацію для гостей.",
	},
	{
		heading: "📤 Надішліть гостям",
		desc: "Просто діліться посиланням у месенджерах або соцмережах.",
	},
];

const HowItWorks = () => {
	const cardsRef = useRef<(HTMLElement | null)[]>([]);
	const [isCardInView, setIsCardInView] = useState(() =>
		new Array(howItWorksData.length).fill(false),
	);

	useEffect(() => {
		if (!cardsRef.current.length) return;
		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					const index = cardsRef.current.indexOf(entry.target as HTMLElement);
					if (!entry.isIntersecting) return;
					setIsCardInView((prev) => {
						if (prev[index]) return prev;
						const updated = [...prev];
						updated[index] = true;
						return updated;
					});
				});
			},
			{ threshold: 0.5 },
		);

		cardsRef.current.forEach((card) => {
			if (!card) return;
			observer.observe(card);
		});

		return () => observer.disconnect();
	}, []);

	return (
		<section className={styles.section}>
			<h2 className={styles["how-it-works__title"]} id="how-it-works">
				Як це працює
			</h2>
			<p className={styles["how-it-works__desc"]}>
				Всього кілька кроків — і ваше запрошення готове
			</p>
			<div className={styles["how-it-works-container"]}>
				{howItWorksData.map(({ heading, desc }, i) => {
					return (
						<div
							ref={(card) => {
								cardsRef.current[i] = card;
							}}
							className={classNames(styles["how-it-works-card"], {
								[styles["how-it-works-card--visible"]]: isCardInView[i],
							})}
							key={i}
						>
							<h3
								style={{ fontSize: "18px", fontWeight: 500, marginBottom: 10 }}
							>
								{heading}
							</h3>
							<p>{desc}</p>
						</div>
					);
				})}
			</div>
			<div style={{ marginBottom: 10 }}>
				<p>✔️ Готово за 1–2 дні</p>
				<p>✔️ Працює на будь-якому телефоні</p>
				<p>✔️ Нічого не потрібно встановлювати</p>
			</div>
		</section>
	);
};

export default HowItWorks;

"use client";

import templates from "@/data/templates.json";
import { useState } from "react";
import classNames from "classnames";
import ArrowRightIcon from "@/components/icons/ArrowRightIcon";
import styles from "./Templates.module.scss";
import Header from "@/components/layout/Header/Header";
import Link from "next/link";

const uniqueTemplateTypes = [
	...new Set(templates.map((template) => template.type)),
];

export default function TemplatesClient() {
	const [type, setType] = useState("Всі");

	const filteredTemplates = templates.filter((template) => {
		if (type === "Всі") return true;
		return template.type === type;
	});

	return (
		<>
			<Header />
			<main className={styles.templates} id="templates">
				<h1 className={styles["templates__title"]}>Шаблони запрошень</h1>
				<div className={styles["filter-container"]}>
					<p style={{ fontWeight: 500 }}>Виберіть тип запрошення</p>
					<div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
						{["templates.all", ...uniqueTemplateTypes].map((templateType) => {
							return (
								<button
									key={templateType}
									onClick={() => setType(templateType)}
									className={classNames(styles["templates__btn"], {
										[styles["templates__btn--active"]]: templateType === type,
									})}
								>
									{templateType}
								</button>
							);
						})}
					</div>
				</div>
				<div className={styles["templates-grid"]}>
					{filteredTemplates.map((template, index) => (
						<div key={template.id} className={styles["template"]}>
							<Link
								href={`/${template.id}`}
								className={styles["template__img-container"]}
								style={{
									display: "flex",
									justifyContent: "center",
									alignItems: "center",
									padding: 25,
								}}
							>
								<img key={index} src={template.ss} alt="" />
								<div className={styles["template__link"]}>
									<span>Дивитись шаблон</span>
									<span className={styles["template__link-img-container"]}>
										<span
											className={styles["template__link-img-container-inner"]}
										>
											{[...Array(2)].map((_, i) => {
												return <ArrowRightIcon key={i} size={24} />;
											})}
										</span>
									</span>
								</div>
							</Link>
							<div
								style={{
									display: "flex",
									justifyContent: "space-between",
									alignItems: "center",
								}}
							>
								<p style={{ fontSize: "18px", fontWeight: 500 }}>
									{template.type}
								</p>
							</div>
						</div>
					))}
				</div>
			</main>
		</>
	);
}

"use client";

import { useLocale } from "next-intl";
import { useState, CSSProperties } from "react";
import { usePathname, Link } from "@/i18n/navigation";
import classNames from "classnames";
import GlobeIcon from "@/components/icons/GlobeIcon";
import languages from "@/data/languages.json";
import "./Lng.scss";

type LngProps = {
	styles?: CSSProperties;
};

const Lng = ({ styles }: LngProps) => {
	const locale = useLocale();
	const pathname = usePathname();

	const [lngVisible, setLngVisible] = useState(false);

	return (
		<div style={styles} className="lng">
			<button
				type="button"
				onClick={() => setLngVisible((prev) => !prev)}
				className="lng-btn"
				aria-label="Language"
				aria-expanded={lngVisible}
			>
				<GlobeIcon size={24} />
			</button>
			<div
				className={classNames("lng-inner-parent", {
					"lng-inner-parent--visible": lngVisible,
				})}
			>
				<div className="lng-inner-child">
					{languages.map((lng) => {
						const isActive = lng.code === locale;
						return (
							<Link
								key={lng.code}
								href={pathname}
								locale={lng.code}
								onClick={() => setLngVisible(false)}
								aria-current={isActive ? "true" : undefined}
								className={classNames("lng__btn", {
									"lng__btn--active": isActive,
								})}
							>
								{lng.name}
							</Link>
						);
					})}
				</div>
			</div>
		</div>
	);
};

export default Lng;

import type { Metadata } from "next";
import TemplatesClient from "./TemplatesClient";

export const metadata: Metadata = {
	title: "Шаблони запрошень | Оберіть дизайн або замовте індивідуальний",
	description:
		"Перегляньте стильні шаблони запрошень або замовте унікальний дизайн під вашу подію. Онлайн формат, швидко та зручно для гостей.",
};

export default function Templates() {
	return <TemplatesClient />;
}

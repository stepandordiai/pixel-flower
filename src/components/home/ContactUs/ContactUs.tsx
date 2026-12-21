import contacts from "@/data/contacts";
import ArrowRightBtn from "../../ArrowRightBtn/ArrowRightBtn";
import styles from "./ContactUs.module.scss";

const ContactUs = async () => {
	return (
		<section className={styles.section} id="contact">
			<h2 className={styles["section__title"]}>Зв'яжіться з нами</h2>
			<p className={styles["section__desc"]}>
				Зв’яжіться з нами зручним для вас способом - із радістю допоможемо
				створити ідеальне запрошення.
			</p>
			<div className={styles["contact-us-container"]}>
				{contacts.map((el, i) => {
					return (
						<ArrowRightBtn
							key={i}
							url={el.socialUrl}
							label={el.title}
							icon={el.icon}
						/>
					);
				})}
			</div>
		</section>
	);
};

export default ContactUs;

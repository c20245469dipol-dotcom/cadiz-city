import { Resend } from "resend";
import {
	CONTACT_TO_EMAIL,
	RESEND_API_KEY,
	RESEND_FROM_EMAIL,
} from "astro:env/server";

export const prerender = false;

const getFormText = (formData, field) => {
	const value = formData.get(field);
	return typeof value === "string" ? value.trim() : "";
};

export async function POST({ request, redirect }) {
	const formData = await request.formData();

	if (getFormText(formData, "website")) {
		return redirect("/thanks", 303);
	}

	const name = getFormText(formData, "name");
	const email = getFormText(formData, "email");
	const message = getFormText(formData, "message");
	const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

	if (
		!name ||
		name.length > 100 ||
		!emailLooksValid ||
		email.length > 254 ||
		!message ||
		message.length > 2000
	) {
		return redirect("/error", 303);
	}

	if (!RESEND_API_KEY || !CONTACT_TO_EMAIL) {
		console.error("Contact email configuration is incomplete.");
		return redirect("/error", 303);
	}

	const resend = new Resend(RESEND_API_KEY);
	try {
		const { error } = await resend.emails.send({
			from: RESEND_FROM_EMAIL || "Cadiz City Visitor Guide <onboarding@resend.dev>",
			to: CONTACT_TO_EMAIL,
			replyTo: email,
			subject: "New website contact message",
			text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
		});

		if (error) {
			console.error("Resend rejected the contact message:", error);
			return redirect("/error", 303);
		}
	} catch (error) {
		console.error("Unable to send contact message through Resend:", error);
		return redirect("/error", 303);
	}

	return redirect("/thanks", 303);
}

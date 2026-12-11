import { t as __exportAll } from "./rolldown-runtime_D3KUYPsf.mjs";
import { Resend } from "resend";
import { i as setOnSetGetEnv, n as getEnv$1, t as createInvalidVariablesError } from "./runtime_E-0ehvbw.mjs";
// node_modules/astro/dist/env/validators.js
function getEnvFieldType(options) {
	const optional = options.optional ? options.default !== void 0 ? false : true : false;
	let type;
	if (options.type === "enum") type = options.values.map((v) => `'${v}'`).join(" | ");
	else type = options.type;
	return `${type}${optional ? " | undefined" : ""}`;
}
var stringValidator = ({ max, min, length, url, includes, startsWith, endsWith }) => (input) => {
	if (typeof input !== "string") return {
		ok: false,
		errors: ["type"]
	};
	const errors = [];
	if (max !== void 0 && !(input.length <= max)) errors.push("max");
	if (min !== void 0 && !(input.length >= min)) errors.push("min");
	if (length !== void 0 && !(input.length === length)) errors.push("length");
	if (url !== void 0 && !URL.canParse(input)) errors.push("url");
	if (includes !== void 0 && !input.includes(includes)) errors.push("includes");
	if (startsWith !== void 0 && !input.startsWith(startsWith)) errors.push("startsWith");
	if (endsWith !== void 0 && !input.endsWith(endsWith)) errors.push("endsWith");
	if (errors.length > 0) return {
		ok: false,
		errors
	};
	return {
		ok: true,
		value: input
	};
};
var numberValidator = ({ gt, min, lt, max, int }) => (input) => {
	const num = Number.parseFloat(input ?? "");
	if (isNaN(num)) return {
		ok: false,
		errors: ["type"]
	};
	const errors = [];
	if (gt !== void 0 && !(num > gt)) errors.push("gt");
	if (min !== void 0 && !(num >= min)) errors.push("min");
	if (lt !== void 0 && !(num < lt)) errors.push("lt");
	if (max !== void 0 && !(num <= max)) errors.push("max");
	if (int !== void 0) {
		const isInt = Number.isInteger(num);
		if (!(int ? isInt : !isInt)) errors.push("int");
	}
	if (errors.length > 0) return {
		ok: false,
		errors
	};
	return {
		ok: true,
		value: num
	};
};
var booleanValidator = (input) => {
	const bool = input === "true" ? true : input === "false" ? false : void 0;
	if (typeof bool !== "boolean") return {
		ok: false,
		errors: ["type"]
	};
	return {
		ok: true,
		value: bool
	};
};
var enumValidator = ({ values }) => (input) => {
	if (!(typeof input === "string" ? values.includes(input) : false)) return {
		ok: false,
		errors: ["type"]
	};
	return {
		ok: true,
		value: input
	};
};
function selectValidator(options) {
	switch (options.type) {
		case "string": return stringValidator(options);
		case "number": return numberValidator(options);
		case "boolean": return booleanValidator;
		case "enum": return enumValidator(options);
	}
}
function validateEnvVariable(value, options) {
	const isOptional = options.optional || options.default !== void 0;
	if (isOptional && value === void 0) return {
		ok: true,
		value: options.default
	};
	if (!isOptional && value === void 0) return {
		ok: false,
		errors: ["missing"]
	};
	return selectValidator(options)(value);
}
// \0virtual:astro:env/internal
var schema = {
	"RESEND_API_KEY": {
		"context": "server",
		"access": "secret",
		"optional": true,
		"type": "string"
	},
	"CONTACT_TO_EMAIL": {
		"context": "server",
		"access": "secret",
		"optional": true,
		"type": "string"
	},
	"RESEND_FROM_EMAIL": {
		"context": "server",
		"access": "secret",
		"optional": true,
		"type": "string"
	}
};
// \0astro:env/server
/** @returns {string} */
var getEnv = (key) => {
	return getEnv$1(key);
};
var _internalGetSecret = (key) => {
	const rawVariable = getEnv(key);
	const variable = rawVariable === "" ? void 0 : rawVariable;
	const options = schema[key];
	const result = validateEnvVariable(variable, options);
	if (result.ok) return result.value;
	const type = getEnvFieldType(options);
	throw createInvalidVariablesError(key, type, result);
};
setOnSetGetEnv(() => {
	RESEND_API_KEY = _internalGetSecret("RESEND_API_KEY");
	CONTACT_TO_EMAIL = _internalGetSecret("CONTACT_TO_EMAIL");
	RESEND_FROM_EMAIL = _internalGetSecret("RESEND_FROM_EMAIL");
});
var RESEND_API_KEY = _internalGetSecret("RESEND_API_KEY");
var CONTACT_TO_EMAIL = _internalGetSecret("CONTACT_TO_EMAIL");
var RESEND_FROM_EMAIL = _internalGetSecret("RESEND_FROM_EMAIL");
// src/pages/api/contact.js
var contact_exports = /* @__PURE__ */ __exportAll({
	POST: () => POST,
	prerender: () => false
});
var getFormText = (formData, field) => {
	const value = formData.get(field);
	return typeof value === "string" ? value.trim() : "";
};
async function POST({ request, redirect }) {
	const formData = await request.formData();
	if (getFormText(formData, "website")) return redirect("/thanks", 303);
	const name = getFormText(formData, "name");
	const email = getFormText(formData, "email");
	const message = getFormText(formData, "message");
	const emailLooksValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
	if (!name || name.length > 100 || !emailLooksValid || email.length > 254 || !message || message.length > 2e3) return redirect("/error", 303);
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
			text: `Name: ${name}\nEmail: ${email}\n\n${message}`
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
// \0virtual:astro:page:src/pages/api/contact@_@js
var page = () => contact_exports;
export { page };

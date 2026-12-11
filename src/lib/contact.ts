// Fallback contact data, overridden by site_settings in the database where a
// page can read it (contacto). The footer and the home contact block use the
// same values so every page shows the same numbers.
export const CONTACT_DEFAULTS = {
  contact_phone_karla: "+52 442 790 8598",
  contact_phone_juan_carlos: "+52 442 809 9488",
  contact_email: "contacto@the-blvckstone.com",
};

export function telHref(phone: string) {
  return `tel:${phone.replace(/\s/g, "")}`;
}

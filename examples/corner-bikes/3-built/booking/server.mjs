// The booking page's server: what it keeps, who may do what, and how a customer is told. All of it is made up.
import { text } from "./texts.mjs";

export const tables = { bookings: ["booked", "ready", "handed_back"], customers: [], free_slots: [] };

export const permissions = { book: "Book a repair", change_booking: "Change a booking" };

export const roles = {
  customer: { name: "Customer", may: ["book"] },
  front_desk: { name: "Front desk", may: ["book", "change_booking"] },
  mechanic: { name: "Mechanic", may: ["change_booking"] },
};

export const pages = { book: "Book a repair" };

/** How a customer hears that the bike is ready. */
export const tell = (customer) => (customer.agreed ? { by: "text", says: text(customer) } : { by: "phone" });

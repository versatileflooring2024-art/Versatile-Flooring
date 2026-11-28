"use server";

export async function createPaymentIntent() {
  return { clientSecret: null, error: "Online payments are disabled" };
}

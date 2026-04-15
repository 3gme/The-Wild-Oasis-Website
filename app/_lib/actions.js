"use server";

import { revalidatePath } from "next/cache";
import { auth, signIn, signOut } from "./auth";
import {
  getBookedDatesByCabinId,
  getBookings,
  updateGuest,
} from "./data-service";
import { supabase } from "./supabase";
import { eachDayOfInterval, isSameDay } from "date-fns";
import { redirect } from "next/dist/server/api-utils";

function isValidNationalID(nationalID) {
  return /^[a-zA-Z0-9]{6,20}$/.test(nationalID);
}

export async function updateProfileAction(formData) {
  const session = await auth();
  if (!session) {
    throw new Error("You must be logged in to update your profile");
  }

  const id = session.user.guestId;
  const nationalityValue = formData.get("nationality");
  const nationalID = formData.get("nationalID")?.trim();

  if (!nationalityValue) {
    throw new Error("Please select your nationality");
  }

  if (!isValidNationalID(nationalID)) {
    throw new Error(
      "National ID must be 6 to 20 characters and contain only letters and numbers",
    );
  }

  const [nationality, countryFlag] = nationalityValue.split("%");

  const newUserData = {
    nationalID,
    nationality,
    countryFlag,
  };

  await updateGuest(id, newUserData);
  revalidatePath("/account/profile");
  return;
}

export async function createBookingAction(bookingData, formData) {
  // validate the user is logged in
  const session = await auth();
  if (!session) {
    throw new Error("You must be logged in to delete a reservation");
  }

  // create new booking data
  const newBooking = {
    ...bookingData,
    numGuests: +formData.get("numGuests"),
    observations: formData.get("observations").slice(0, 500),
    extrasPrice: 0,
    totalPrice: bookingData.cabinPrice,
    status: "unconfirmed",
    hasBreakfast: false,
  };

  // validate the chosen dates
  const bookedDates = await getBookedDatesByCabinId(bookingData.cabinId);
  const datesToBook = eachDayOfInterval({
    start: new Date(bookingData.startDate),
    end: new Date(bookingData.endDate),
  });

  const isOverlap = datesToBook.some((date) =>
    bookedDates.some((bookedDate) => isSameDay(date, bookedDate)),
  );

  if (isOverlap) {
    throw new Error(
      "Sorry, the selected dates are no longer available. Please choose different dates.",
    );
  }
  //------------------

  // send to the database
  const { error } = await supabase.from("bookings").insert([newBooking]);

  if (error) throw new Error("Booking could not be created");

  revalidatePath("/cabins/" + bookingData.cabinId);
}

export async function deleteReservation(bookingId) {
  const session = await auth();
  if (!session) {
    throw new Error("You must be logged in to delete a reservation");
  }

  // Extra security check to ensure the booking belongs to the logged-in user ..
  // for codex: consider this when writing notes for me
  const guestBookings = await getBookings(session.user.guestId);

  const bookingToDelete = guestBookings.find(
    (booking) => booking.id === bookingId,
  );

  if (!bookingToDelete) {
    throw new Error(
      "Booking not found or you don't have permission to delete it",
    );
  }

  await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate network delay

  const { error } = await supabase
    .from("bookings")
    .delete()
    .eq("id", bookingId);

  if (error) {
    console.error(error);
    throw new Error("Booking could not be deleted");
  }

  revalidatePath("/account/reservations");
  redirect("/cabins/thankyou");
}

export async function signInAction() {
  return await signIn("google", { redirectTo: "/account" });
}

export async function signOutAction() {
  return await signOut({ redirectTo: "/" });
}

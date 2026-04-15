"use client";

import { differenceInDays } from "date-fns";
import { useReservation } from "./ReservationsContext";
import { createBookingAction } from "../_lib/actions";
import Image from "next/image";
import { useFormStatus } from "react-dom";
import SpinnerMini from "./SpinnerMini";

function ReservationForm({ cabin, user }) {
  // CHANGE
  const { range, resetRange } = useReservation();
  const { id, name, maxCapacity, regularPrice, discount, image } = cabin;

  const startDate = range?.from;
  const endDate = range?.to;

  const numNights = differenceInDays(endDate, startDate) + 1;

  const cabinPrice =
    numNights * (discount > 0 ? regularPrice - discount : regularPrice);

  const obj = {
    cabinId: id,
    startDate,
    endDate,
    cabinPrice,
    numNights,
    guestId: user.guestId,
  };

  // binding the booking data to the action function, so we can access it in the server action when the form is submitted instead of passing them in hidden form fields
  const createBookingActionWithData = createBookingAction.bind(null, obj);

  return (
    <div className="scale-[1.01]">
      <div className="bg-primary-800 text-primary-300 px-16 py-2 flex justify-between items-center">
        <p>Logged in as</p>

        <div className="flex gap-4 items-center">
          <Image
            width={35}
            height={35}
            aspect-ratio={1}
            // Important to display google profile images
            referrerPolicy="no-referrer"
            className="h-8 rounded-full"
            src={user.image}
            alt={user.name}
          />
          <p>{user.name}</p>
        </div>
      </div>

      <form
        className="bg-primary-900 py-10 px-16 text-lg flex gap-5 flex-col"
        // action={createBookingActionWithData}
        action={async (formData) => {
          await createBookingActionWithData(formData);
          resetRange();
        }}
      >
        <div className="space-y-2">
          <label htmlFor="numGuests">How many guests?</label>
          <select
            name="numGuests"
            id="numGuests"
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
            required
          >
            <option value="" key="">
              Select number of guests...
            </option>
            {Array.from({ length: maxCapacity }, (_, i) => i + 1).map((x) => (
              <option value={x} key={x}>
                {x} {x === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="observations">
            Anything we should know about your stay?
          </label>
          <textarea
            name="observations"
            id="observations"
            className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
            placeholder="Any pets, allergies, special requirements, etc.?"
          />
        </div>

        <div className="flex justify-end items-center gap-6 mr-auto">
          <p className="text-primary-300 text-base">Start by selecting dates</p>
        </div>

        {startDate && endDate && <Button />}
      </form>
    </div>
  );
}

function Button() {
  const { pending } = useFormStatus();

  return (
    <button
      className="bg-accent-500 px-8 py-4 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300"
      disabled={pending}
    >
      {pending ? <SpinnerMini /> : "Reserve now"}
    </button>
  );
}

export default ReservationForm;

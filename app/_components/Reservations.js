import { getBookedDatesByCabinId, getSettings } from "../_lib/data-service";
import DateSelector from "./DateSelector";
import ReservationForm from "./ReservationForm";

async function Reservations({ cabin }) {
  const [settings, bookedDatesData] = await Promise.all([
    await getSettings(),
    getBookedDatesByCabinId(cabin.id),
  ]);
  return (
    <div className="mt-12 grid grid-cols-1 md:grid-cols-5 border border-primary-800 min-h-[400px]">
      <div className="col-span-3">
        <DateSelector
          settings={settings}
          bookedDates={bookedDatesData}
          cabin={cabin}
        />
      </div>
      <div className="col-span-2">
        <ReservationForm cabin={cabin} />
      </div>
    </div>
  );
}

export default Reservations;

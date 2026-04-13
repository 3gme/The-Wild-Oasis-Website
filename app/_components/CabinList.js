import { unstable_noStore } from "next/cache";
import { getCabins } from "../_lib/data-service";
import CabinCard from "./CabinCard";

async function CabinList({ filter }) {
  unstable_noStore();
  const cabins = await getCabins();

  if (cabins.length === 0) return null;

  let filteredCabins = cabins;
  if (filter && filter === "small") {
    filteredCabins = cabins.filter((cabin) => cabin.maxCapacity <= 4);
  }
  if (filter && filter === "medium") {
    filteredCabins = cabins.filter(
      (cabin) => cabin.maxCapacity > 4 && cabin.maxCapacity <= 6,
    );
  }
  if (filter && filter === "large") {
    filteredCabins = cabins.filter((cabin) => cabin.maxCapacity > 6);
  }
  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 xl:gap-14">
      {filteredCabins.map((cabin) => (
        <CabinCard cabin={cabin} key={cabin.id} />
      ))}
    </div>
  );
}

export default CabinList;

import Reservations from "@/app/_components/Reservations";
import Spinner from "@/app/_components/Spinner";
import { getCabin, getCabins } from "@/app/_lib/data-service";
import Cabin from "@/app/_components/Cabin";
import { Suspense } from "react";

// export const metadata = {
//   title: "Cabin Details",
// };

export async function generateMetadata({ params }) {
  const cabin = await getCabin(params.cabinId);
  return {
    title: `Cabin ${cabin.name}`,
  };
}

export async function generateStaticParams() {
  const cabins = await getCabins();
  return cabins.map((cabin) => ({
    cabinId: String(cabin.id),
  }));
}

export default async function Page({ params }) {
  const cabin = await getCabin(params.cabinId);

  const { id, name, maxCapacity, regularPrice, discount, image, description } =
    cabin;

  console.log(params);

  return (
    <div className="max-w-6xl mx-auto mt-8 px-4 sm:px-6 lg:px-0">
      <div>
        <Cabin cabin={cabin} />
      </div>
      <Suspense fallback={<Spinner />}>
        <Reservations cabin={cabin} />
      </Suspense>
    </div>
  );
}

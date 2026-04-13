import { EyeSlashIcon, MapPinIcon, UsersIcon } from "@heroicons/react/24/solid";
import TextExpander from "./TextExpander";
import Image from "next/image";

function Cabin({ cabin }) {
  const { name, maxCapacity, image, description } = cabin;
  return (
    <>
      <div className="grid grid-cols-1 gap-8 border border-primary-800 p-4 sm:p-6 lg:grid-cols-[3fr_4fr] lg:gap-20 lg:py-3 lg:px-10 mb-24">
        <div className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:scale-[1.15] lg:-translate-x-3">
          <Image
            src={image}
            alt={`Cabin ${name}`}
            fill
            className="object-cover transition-all duration-300 ease-in-out"
          />
        </div>

        <div>
          <h3 className="text-accent-100 font-black text-4xl sm:text-5xl lg:text-7xl mb-5 bg-primary-950 p-4 sm:p-6 pb-1 lg:translate-x-[-254px] lg:w-[150%]">
            Cabin {name}
          </h3>

          <p className="text-base sm:text-lg text-primary-300 mb-10">
            <TextExpander>{description}</TextExpander>
          </p>

          <ul className="flex flex-col gap-4 mb-7">
            <li className="flex gap-3 items-center">
              <UsersIcon className="h-5 w-5 text-primary-600" />
              <span className="text-lg">
                For up to <span className="font-bold">{maxCapacity}</span>{" "}
                guests
              </span>
            </li>
            <li className="flex gap-3 items-center">
              <MapPinIcon className="h-5 w-5 text-primary-600" />
              <span className="text-lg">
                Located in the heart of the{" "}
                <span className="font-bold">Dolomites</span> (Italy)
              </span>
            </li>
            <li className="flex gap-3 items-center">
              <EyeSlashIcon className="h-5 w-5 text-primary-600" />
              <span className="text-lg">
                Privacy <span className="font-bold">100%</span> guaranteed
              </span>
            </li>
          </ul>
        </div>
      </div>
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-center">
        Reserve {name} today. Pay on arrival.
      </h2>
    </>
  );
}

export default Cabin;

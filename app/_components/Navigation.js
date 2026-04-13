import Link from "next/link";
import { auth } from "../_lib/auth";
import { se } from "date-fns/locale";
import Image from "next/image";

export default async function Navigation() {
  const session = await auth(); // Ensure the user is authenticated before rendering the navigation
  console.log(session);

  return (
    <nav className="z-10 text-xl">
      <ul className="flex gap-16 items-center">
        <li>
          <Link
            href="/cabins"
            className="hover:text-accent-400 transition-colors"
          >
            Cabins
          </Link>
        </li>
        <li>
          <Link
            href="/about"
            className="hover:text-accent-400 transition-colors"
          >
            About
          </Link>
        </li>
        <li>
          <Link
            href="/account"
            className="hover:text-accent-400 transition-colors"
          >
            {session?.user?.image ? (
              <Image
                src={session.user.image}
                width={60}
                height={60}
                aspect-ratio="1/1"
                alt="User profile"
                className="w-8 h-8 rounded-full"
              />
            ) : (
              "Account"
            )}
          </Link>
        </li>
      </ul>
    </nav>
  );
}

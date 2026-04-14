import Image from "next/image";
import Link from "next/link";
import { auth } from "../_lib/auth";

export default async function Navigation() {
  const session = await auth();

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
              <div className="flex items-center gap-2">
                <Image
                  src={session.user.image}
                  width={60}
                  height={60}
                  aspect-ratio="1/1"
                  alt="User profile"
                  className="w-8 h-8 rounded-full"
                />
                <p>{session.user.name}</p>
              </div>
            ) : (
              "Account"
            )}
          </Link>
        </li>
      </ul>
    </nav>
  );
}

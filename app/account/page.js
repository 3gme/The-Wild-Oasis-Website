import { auth } from "../_lib/auth";

export const metadata = {
  title: "Account",
};

async function Account() {
  const session = await auth();

  return (
    <div className="mt-5">
      <h2>Welcome, {session.user.name.split(" ").at(0)}!</h2>
    </div>
  );
}

export default Account;

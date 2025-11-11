import { prisma } from "@repo/database";

async function getUsers() {
  const users = await prisma.user.findMany();
  return users ?? [];
}

export default async function Home() {
  const users = await getUsers();
  return (
    <div className="flex flex-col gap-4 p-4 items-center justify-start h-screen bg-white text-center">
      <h1 className="text-2xl font-bold">Hello World</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.email}</li>
        ))}
      </ul>
    </div>
  );
}

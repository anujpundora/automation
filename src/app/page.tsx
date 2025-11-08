import { cn } from "@/lib/utils";
import { caller } from "@/trpc/server";
import { Button } from "@/components/ui/button";
import { Prisma } from "@/generated/prisma/browser";
const page =async () => {
  const users = await caller.getUsers(); 
  return(
    <div className=" min-h-screen min-w-screen flex items-center justify-center">
      <Button variant="outline">
        {JSON.stringify(users)}
        Click here
      </Button>
    </div>
  );
};
export default page;
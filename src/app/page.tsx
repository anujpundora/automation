
import { Button } from "@/components/ui/button";
import prisma from "@/lib/db";
const page = async () => {
let userData = await prisma.user.findMany();
  return(

    <div className="min-h-screen min-w-screen flex items-center justify-center)">
      <Button variant="outline">
        {JSON.stringify(userData)}
      </Button>
    </div>
  );
};
export default page;
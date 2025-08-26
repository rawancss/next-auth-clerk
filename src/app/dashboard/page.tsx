import { auth, currentUser } from "@clerk/nextjs/server";

export default async function DashboardPage() {
    const authobj=await auth();
    const userObj=await currentUser();
    console.log({authobj,userObj})
    return <h1>dashboard</h1>
}
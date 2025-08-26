"use client"
import { SignedIn, SignedOut, SignInButton,  SignOutButton} from "@clerk/nextjs"
import Link from "next/link"

export const Navigation=()=>{
    return(
        <nav className="bg-amber-600 border-b border-amber-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                <div className="flex-shrink-0">

                    <h1 className="text-xl font-semibold text-white font-mono">
                       Applications 
                    </h1>
                    </div>
                    <div className="flex items-center gap-4 text-xl font-semibold text-white font-mono">
                    {/* make wrap by <SignedOut> </SignedOut> so when user login it appears just profile and sighnout */}
                      <SignedOut>
                        <SignInButton  />
                        {/* <UserButton /> */}
                        </SignedOut>

                    {/* make wrap by <SignedIn> </SignedIn> so when user login it appears just profile and sighnout */}
                       <SignedIn>
                        <Link href="/user-profile" > PROFILE</Link>
                        <SignOutButton />
                        </SignedIn>
                    </div>
                    </div></div>
        </nav>

    )
}
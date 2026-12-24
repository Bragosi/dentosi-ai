import Image from "next/image";
import { currentUser } from "@clerk/nextjs/server";
import PageHero from "../PageHero";
import TimeGreeting from "./TimeGreeting";

export default async function WelcomeSection() {
  const user = await currentUser();

  return (
    <PageHero
      badge="Online & Ready"
      title={
        <>
          <TimeGreeting />
          {user?.firstName ? `, ${user.firstName}` : ""}!
        </>
      }
      description="Your personal AI dental assistant is ready to help you maintain perfect oral health."
      visual={<Image src="/logo.png" alt="" width={64} height={64} className="size-16" />}
    />
  );
}

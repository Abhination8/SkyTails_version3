import { Link } from "wouter";

export default function ProfileTabs() {
  return (
    <div className="flex gap-6 border-b p-4">
      <Link href="/dashboard">Home</Link>
      <Link href="/mypet">My Pet</Link>
      <Link href="/carefund">My Care Fund</Link>
      <Link href="/verification">Profile & Verification</Link>
    </div>
  );
}

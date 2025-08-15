import Image from "next/image";
import Link from "next/link";

export default function SubmittedPage() {
  return (
    <div className="flex flex-col min-h-screen justify-center">
      <div className="flex flex-col items-center gap-16 text-center max-w-3xl py-16 px-16 mx-auto">
        <div className="flex flex-col gap-4 items-center">
          <Image src="/images/info.png" alt="" width={80} height={80} />
          <h2 className="text-3xl font-bold">Thank You</h2>
          <h3 className="text-xl font-bold">
            Your information was submitted to our team of immigration attorneys.
            Expect an email from hello@tryalma.ai.
          </h3>
        </div>
        <div className="flex flex-col w-md">
          <Link href="/">
            <button className="form">Go Back to Homepage</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

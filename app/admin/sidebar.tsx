"use client";

import Image from "next/image";
import clsx from "clsx";
import { usePathname } from "next/navigation";
import Link from "next/link";

const Items = ["leads", "settings"];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <div className="w-xs border-r border-gray-300 p-8 flex flex-col gap-16">
      <div className="">
        <Image
          src={"/images/alma-logo.svg"}
          alt="alma"
          width={120}
          height={30}
        />
      </div>
      <div className="grow flex flex-col gap-4">
        {Items.map((item) => (
          <Link
            key={item}
            href={item}
            className={clsx("cursor-pointer hover:underline capitalize", {
              "font-bold": pathname.includes(item),
            })}
          >
            {item}
          </Link>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <span className="w-10 h-10 rounded-full bg-gray-200 font-bold flex items-center justify-center">
          A
        </span>
        <span className="font-bold">Admin</span>
      </div>
    </div>
  );
}

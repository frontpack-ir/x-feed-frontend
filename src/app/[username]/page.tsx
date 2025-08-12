import Image from "next/image";
import Link from "next/link";

function UserPage() {
  return (
    <section className=" flex flex-col gap-2">
      <div className="header flex items-center gap-6 sticky top-0 bg-black/75 p-4 z-10">
        <Image
          src={"/icons/arrowup.svg"}
          alt=""
          width={18}
          height={18}
          className="-rotate-90 cursor-pointer"
        />
        <Link href={"/"} className="text-2xl">
          FrontPack.ir
        </Link>
      </div>
      <article className=" relative">
        <div className="cover-logo flex flex-col items-center">
          <div className="cover bg-slate-500 flex items-center justify-center w-full aspect-[3/1]">
            <span className="text-3xl">FrontPack.ir</span>
          </div>
        </div>
        <div className="logo hidden md:flex border-[1px] rounded-full p-2  items-center justify-center absolute left-4 -translate-y-1/2 overflow-hidden w-[120px] h-[120px] bg-slate-600">
          <Image
            src="/icons/profile.svg"
            alt=""
            width={80}
            height={80}
            className="object-center object-cover"
          />
        </div>
        <div className="logo border-[1px] rounded-full p-2 flex md:hidden items-center justify-center absolute left-4 -translate-y-1/2 overflow-hidden w-[60px] h-[60px] bg-slate-600">
          <Image
            src="/icons/profile.svg"
            alt=""
            width={50}
            height={50}
            className="object-center object-cover"
          />
        </div>
      </article>

      <article className="flex items-center gap-4 py-8 px-4 justify-end lg:py-2 flex-wrap ">
        <div className="icons border-[1px] rounded-full p-2 flex items-center justify-center overflow-hidden">
          <Image
            src="/icons/comment.svg"
            alt=""
            width={16}
            height={16}
            className="object-center object-cover"
          />
        </div>
        <div className="icons border-[1px] rounded-full p-2 flex items-center justify-center overflow-hidden">
          <Image
            src="/icons/explore.svg"
            alt=""
            width={16}
            height={16}
            className="object-center object-cover"
          />
        </div>
        <div className="icons border-[1px] rounded-full p-2 flex items-center justify-center overflow-hidden">
          <Image
            src="/icons/more.svg"
            alt=""
            width={16}
            height={16}
            className="object-center object-cover"
          />
        </div>
        <button className="cursor-pointer bg-gray-300 text-black py-2 px-6 rounded-full">
          Follow
        </button>
      </article>
      <article className="flex flex-col gap-2 ">
        <div className="name-userName p-4 flex flex-col">
          <p className="font-bold text-3xl">FrontPack.ir</p>
          <p className="text-sm text-gray-500">@frontpack.ir</p>
          <p className="pt-4 text-gray-300 text-lg">
            This is a frontpack Channel
          </p>
        </div>
        <div className="location-calender flex items-center px-3 gap-4">
          <div className="location flex items-center gap-1">
            <Image src={"/icons/location.svg"} alt="" width={24} height={24} />
            <span className="text-gray-500 ">IRAN</span>
          </div>
          <div className="calender flex items-center gap-1.5">
            <Image src={"/icons/calender2.svg"} alt="" width={24} height={24} />
            <span>Invait Data 21 Juli 2023</span>
          </div>
        </div>
        <div className="location-calender flex items-center px-3 gap-4">
          <div className="location flex items-center gap-1">
            <span>130</span>
            <span className="text-gray-500 ">Following</span>
          </div>
          <div className="calender flex items-center gap-1.5">
            <span>246</span>
            <span className="text-gray-500">Followers</span>
          </div>
        </div>
      </article>
      <section>
        {/* post component */}
        <article className="post-info flex items-center justify-between px-4 py-2">
          <div className="avatar-user flex items-center gap-2 flex-1 flex-wrap">
            <Image src={"icons/nextjs.svg"} alt="" width={40} height={40} />
            <p className="flex items-center gap-1">
              <span className="font-semibold">NEXT.JS</span>
              <Image src={"icons/verify.svg"} alt="" width={18} height={18} />
              <Image src={"icons/arrowup.svg"} alt="" width={12} height={12} />
            </p>
            <span className="text-gray-500">@nextjs</span>
            <span className="text-gray-500">24 juli</span>
          </div>
          <div className="flex items-center justify-center ">
            <span className="font-bold cursor-pointer text-lg">...</span>
          </div>
        </article>
        <article className="post-info p-2">
          <p className="text-justify text-sm text-gray-400 lg:text-lg">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Similique
            tempore quibusdam eum ut voluptas iste explicabo, quam numquam
            veniam placeat dolorum! Laborum, pariatur ratione. Facere vitae quam
            ducimus suscipit similique!
          </p>
        </article>
        <article className=" flex items-center justify-center p-2">
          <Image
            src="/general/helicopter-2.jpg"
            alt="helicopter"
            width={600}
            height={400}
            className="rounded"
          />
        </article>
        <article className="flex items-center justify-between p-4">
          <div className="left flex items-center gap-4 lg:gap-12  flex-1 flex-wrap">
            <div className="flex items-center gap-1 ">
              <Image src={"/icons/comment.svg"} alt="" width={18} height={18} />
              <span className="text-gray-500 text-sm">89</span>
            </div>
            <div className="flex items-center gap-1 ">
              <Image src={"/icons/repost.svg"} alt="" width={18} height={18} />
              <span className="text-gray-500 text-sm">16</span>
            </div>
            <div className="flex items-center gap-1 ">
              <Image src={"/icons/like.svg"} alt="" width={18} height={18} />
              <span className="text-gray-500 text-sm">395k</span>
            </div>
            <div className="flex items-center gap-1 ">
              <Image src={"/icons/wave.svg"} alt="" width={18} height={18} />
              <span className="text-gray-500 text-sm">27k</span>
            </div>
          </div>
          <div className="right flex items-center justify-center gap-2">
            <Image src={"/icons/bookmarks.svg"} alt="" width={18} height={18} />
            <Image src={"/icons/arrowup.svg"} alt="" width={18} height={18} />
          </div>
        </article>
      </section>
    </section>
  );
}

export default UserPage;

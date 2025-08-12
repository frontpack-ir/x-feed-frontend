import Image from "next/image";

function RightBar() {
  return (
    <section className="flex flex-col gap-4 py-2 px-8 h-screen sticky top-0">
      <div className="relative w-full">
        <input
          className="outline-none border border-gray-500 rounded-xl w-full p-2 pr-12"
          placeholder="search.."
        />
        <button
          type="button"
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md hover:bg-gray-100/20 cursor-pointer"
          aria-label="Search"
        >
          <Image src="/icons/search.svg" alt="" width={20} height={20} />
        </button>
      </div>
      <div className="trend-box flex flex-col p-4 border-[1px] border-gray-500 rounded-xl">
        <h2 className="my-4 text-gray-300 text-2xl">New things happening!</h2>
        <div className="flex items-center justify-between ">
          <div className="right-trend flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <p className="text-gray-500 text-sm">Javascript</p>
              <p className="font-bold text-white">JS - react</p>
              <p className="text-gray-500 text-sm">20K Post</p>
            </div>
          </div>
          <div className="left-trend flex items-center justify-center ">
            <span className="font-bold text-2xl cursor-pointer text-gray-400">
              ...
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between ">
          <div className="right-trend flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <p className="text-gray-500 text-sm">Javascript</p>
              <p className="font-bold text-white">JS - react</p>
              <p className="text-gray-500 text-sm">20K Post</p>
            </div>
          </div>
          <div className="left-trend flex items-center justify-center ">
            <span className="font-bold text-2xl cursor-pointer text-gray-400">
              ...
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between ">
          <div className="right-trend flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <p className="text-gray-500 text-sm">Javascript</p>
              <p className="font-bold text-white">JS - react</p>
              <p className="text-gray-500 text-sm">20K Post</p>
            </div>
          </div>
          <div className="left-trend flex items-center justify-center ">
            <span className="font-bold text-2xl cursor-pointer text-gray-400">
              ...
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between ">
          <div className="right-trend flex items-center justify-between">
            <div className="flex flex-col gap-1">
              <p className="text-gray-500 text-sm">Javascript</p>
              <p className="font-bold text-white">JS - react</p>
              <p className="text-gray-500 text-sm">20K Post</p>
            </div>
          </div>
          <div className="left-trend flex items-center justify-center ">
            <span className="font-bold text-2xl cursor-pointer text-gray-400">
              ...
            </span>
          </div>
        </div>
        <span className="text-blue-500 text-sm cursor-pointer py-4">
          show more trends...
        </span>
      </div>
      <div className="users flex flex-col border-[1px] border-gray-500 rounded-xl p-4 gap-4">
        <div className="flex items-center justify-between">
          <div className="users-icon">
            <Image src="/icons/profile.svg" alt="" width={34} height={34} />
          </div>
          <div className="users-name flex flex-col gap-1 flex-1 px-4">
            <p className="font-bold">FrontPack.ir</p>
            <p className="text-gray-500 text-sm">@frontpack.ir</p>
          </div>
          <div className="users-btn flex items-center justify-center">
            <button className="cursor-pointer bg-gray-300 text-black py-2 px-6 rounded-full">
              Follow
            </button>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="users-icon">
            <Image src="/icons/profile.svg" alt="" width={34} height={34} />
          </div>
          <div className="users-name flex flex-col gap-1 flex-1 px-4">
            <p className="font-bold">FrontPack.ir</p>
            <p className="text-gray-500 text-sm">@frontpack.ir</p>
          </div>
          <div className="users-btn flex items-center justify-center">
            <button className="cursor-pointer bg-gray-300 text-black py-2 px-6 rounded-full">
              Follow
            </button>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="users-icon">
            <Image src="/icons/profile.svg" alt="" width={34} height={34} />
          </div>
          <div className="users-name flex flex-col gap-1 flex-1 px-4">
            <p className="font-bold">FrontPack.ir</p>
            <p className="text-gray-500 text-sm">@frontpack.ir</p>
          </div>
          <div className="users-btn flex items-center justify-center">
            <button className="cursor-pointer bg-gray-300 text-black py-2 px-6 rounded-full">
              Follow
            </button>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="users-icon">
            <Image src="/icons/profile.svg" alt="" width={34} height={34} />
          </div>
          <div className="users-name flex flex-col gap-1 flex-1 px-4">
            <p className="font-bold">FrontPack.ir</p>
            <p className="text-gray-500 text-sm">@frontpack.ir</p>
          </div>
          <div className="users-btn flex items-center justify-center">
            <button className="cursor-pointer bg-gray-300 text-black py-2 px-6 rounded-full">
              Follow
            </button>
          </div>
        </div>
        <span className="text-blue-500 text-sm cursor-pointer py-4">
          show more users...
        </span>
      </div>
    </section>
  );
}

export default RightBar;

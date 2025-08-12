import Image from "next/image";
import Link from "next/link";

function LeftBar() {
  const menuList = [
    {
      id: 1,
      name: "Home",
      link: "/",
      icon: "icons/home.svg",
    },
    {
      id: 2,
      name: "Explore",
      link: "/",
      icon: "icons/explore.svg",
    },
    {
      id: 3,
      name: "Notifications",
      link: "/",
      icon: "icons/notifications.svg",
    },
    {
      id: 4,
      name: "Messages",
      link: "/",
      icon: "icons/messages.svg",
    },
    {
      id: 5,
      name: "Lists",
      link: "/",
      icon: "icons/list.svg",
    },
    {
      id: 6,
      name: "Bookmarks",
      link: "/",
      icon: "icons/bookmarks.svg",
    },
    {
      id: 7,
      name: "Community",
      link: "/",
      icon: "icons/community.svg",
    },
    {
      id: 8,
      name: "Premium",
      link: "/",
      icon: "icons/premium.svg",
    },
    {
      id: 9,
      name: "Profile",
      link: "/",
      icon: "icons/profile.svg",
    },
    {
      id: 10,
      name: "More",
      link: "/",
      icon: "icons/more.svg",
    },
  ];

  return (
    <section className=" h-screen sticky top-0 flex flex-col items-center justify-between pb-4 pt-2 px-2 md:px-4 lg:px-8"> 
      <div className="logo-links flex flex-col gap-4 mb-4 2xl:justify-start">
        {/* logo */}
        <Link href="/" className="rounded-full hover:bg-gray-700 py-2 px-4">
          <Image src="icons/logo.svg" alt="logo-icon" width={30} height={30} />
        </Link>
        {/* links */}
        <div className="links flex flex-col gap-2 ">
          {menuList.map((item) => {
            return (
              <Link
                href={item.link}
                key={item.id}
                className="flex gap-4  rounded-full hover:bg-gray-700 py-2 px-4"
              >
                <Image src={item.icon} alt={item.name} width={24} height={24} />
                <span className="hidden 2xl:inline">{item.name}</span>
              </Link>
            );
          })}
        </div>
      </div>
      {/* add-post */}
      <div className="add-post flex items-center justify-center">
        {/* icon */}
        <Link
          href="/"
          className="rounded-full flex items-center justify-center bg-white p-4 2xl:hidden"
        >
          <Image src="icons/post.svg" alt="post-icon" width={30} height={30} />
        </Link>
        {/* button */}
        <Link href={"/"}>
          <span className="hidden 2xl:flex items-center justify-center bg-gray-200 text-black text-lg font-bold py-2 px-12 rounded-full ">
            New Post
          </span>
        </Link>
      </div>
      {/* user-info */}
      <article className="user-info flex items-center justify-between ">
        <div className="bg-white relative w-12 h-12 overflow-hidden rounded-full p-4">
          <Image src={"icons/avatar.svg"} alt="avatar-icon" fill />
        </div>
        <div className="hidden 2xl:flex flex-col py-2 px-8 items-center justify-center ">
          <p>frontpack.ir</p>
          <span className="text-gray-400 text-sm font-light">
            @frontpack.ir
          </span>
        </div>
        <div className="hidden 2xl:flex cursor-pointer text-2xl items-center justify-center">
          ...
        </div>
      </article>
    </section>
  );
}

export default LeftBar;

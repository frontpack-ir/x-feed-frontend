import Image from "next/image";

function Post() {
  return (
    <section>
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
          tempore quibusdam eum ut voluptas iste explicabo, quam numquam veniam
          placeat dolorum! Laborum, pariatur ratione. Facere vitae quam ducimus
          suscipit similique!
        </p>
      </article>
      <article className=" flex items-center justify-center p-2">
        <Image
          src="/general/helicopter.jpg"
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
  );
}

export default Post;

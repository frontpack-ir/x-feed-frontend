"use client";

import { shareAction } from "@/actions";
import { default as Image, default as NextImage } from "next/image";
import Link from "next/link";
import { SetStateAction, useState } from "react";
import ImageEdit from "./ImageEdit";

function Feed() {
  const [media, setMedia] = useState(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [settings, setSettings] = useState({
    type: "original",
    sensitive: false,
  });

  const handleFileChange = (e: { target: { files: SetStateAction<null>[]; }; }) => {
    if (e.target.files && e.target.files[0]) {
      setMedia(e.target.files[0]);
    }
  };

  const prevUrl = media ? URL.createObjectURL(media) : null;

  return (
    <section>
      <article className="foryou-following flex items-center justify-between ">
        <div className="flex items-center justify-center w-1/2">
          <Link
            href={"/"}
            className="text-gray-500 font-semibold py-2  border-b-2 border-sky-600"
          >
            For You
          </Link>
        </div>
        <div className="flex items-center justify-center w-1/2">
          <Link href={"/"} className="text-gray-500 font-semibold py-2 ">
            Following
          </Link>
        </div>
      </article>
      <article className="new-happing flex items-center gap-4 px-4 py-4 ">
        <div className="relative w-10 h-10 overflow-hidden flex items-center justify-center border rounded-full">
          {" "}
          <Image src={"icons/user.svg"} alt="avatar" fill />
        </div>
        <input
          name="desc"
          type="text"
          placeholder="What is happening?!"
          className="text-white placeholder:text-gray-500 text-lg p-2 w-full outline-none border-none"
        />
      </article>
      <div className="prev-image flex items-center justify-center py-4">
        {prevUrl ? (
          <div className="relative rounded-xl overflow-hidden">
            <NextImage
              src={prevUrl}
              alt=""
              width={600}
              height={400}
              className={`object-cover object-center rounded-md w-full ${
                settings.type === "original"
                  ? "h-full object-contain"
                  : settings.type === "square"
                  ? "aspect-square object-cover"
                  : "aspect-video object-cover"
              }`}
            />
            <button
              onClick={() => setEditorOpen(true)}
              className="absolute top-2 right-2 px-8 py-2 rounded-full bg-gray-300 text-black font-semibold cursor-pointer"
            >
              Edit
            </button>
          </div>
        ) : null}
        {editorOpen && prevUrl ? (
          <ImageEdit
            onClose={() => setEditorOpen(false)}
            prevUrl={prevUrl}
            settings={settings}
            setSettings={setSettings}
          />
        ) : null}
      </div>

      <form
        action={(FormData) => shareAction(FormData, settings)}
        className="icons-btn flex items-center justify-between py-2 px-4 border-b border-gray-500  "
      >
        <div className="left flex items-center flex-1 gap-6 pl-5 flex-wrap">
          <div>
            <input
              type="file"
              name="file"
              id="media"
              className="hidden"
              onChange={handleFileChange}
            />
            <label htmlFor="media">
              <Image
                src={"icons/gallery.svg"}
                alt=""
                width={18}
                height={18}
                className="cursor-pointer"
              />
            </label>
          </div>
          <Link href={"/"}>
            <Image
              src={"icons/gif.svg"}
              alt=""
              width={18}
              height={18}
              className="cursor-pointer"
            />
          </Link>
          <Link href={"/"}>
            <Image
              src={"icons/vscode.svg"}
              alt=""
              width={18}
              height={18}
              className="cursor-pointer"
            />
          </Link>
          <Link href={"/"}>
            <Image
              src={"icons/bullet.svg"}
              alt=""
              width={18}
              height={18}
              className="cursor-pointer"
            />
          </Link>
          <Link href={"/"}>
            <Image
              src={"icons/smile.svg"}
              alt=""
              width={18}
              height={18}
              className="cursor-pointer"
            />
          </Link>
          <Link href={"/"}>
            <Image
              src={"icons/calender.svg"}
              alt=""
              width={18}
              height={18}
              className="cursor-pointer"
            />
          </Link>
          <Link href={"/"}>
            <Image
              src={"icons/gps.svg"}
              alt=""
              width={18}
              height={18}
              className="cursor-pointer"
            />
          </Link>
        </div>
        <div className="right flex items-center justify-between ">
          <Link
            href={"/compos/post"}
            className="px-8 py-2 rounded-full bg-gray-300 text-black font-semibold cursor-pointer "
          >
            Post
          </Link>
        </div>
      </form>
    </section>
  );
}

export default Feed;

import Image from "next/image";

interface ImageEditorPropsType {
  onClose: () => void;
  prevUrl: string;
  settings: {
    type: "original" | "wide" | "square";
    sensitive: boolean;
  };
  setSettings: Dispatch<
    SetStateAction<{
      type: "original" | "wide" | "square";
      sensitive: boolean;
    }>
  >;
}

function ImageEdit(props: ImageEditorPropsType) {
  const { onClose, prevUrl, settings, setSettings } = props;

  const changeSensitive = (sensitive: boolean) => {
    setSettings((prevState) => ({ ...prevState, sensitive }));
  };

  const handelType = (type: "original" | "wide" | "square") => {
    setSettings((prevState) => ({ ...prevState, type }));
  };
  return (
    <section className="w-screen h-screen bg-black/75 fixed top-0 right-0  z-10 flex items-center justify-center">
      <div className="modal text-white bg-black rounded-xl flex flex-col gap-4 overflow-hidden p-2">
        <div className="modal-header flex items-center justify-between w-full z-10">
          <div className="left flex items-center gap-4 p-2">
            <Image
              onClick={onClose}
              src={"/icons/arrowup.svg"}
              alt=""
              width={24}
              height={24}
              className="-rotate-90 cursor-pointer"
            />
            <span className="p-2 text-gray-300 text-sm cursor-pointer hover:text-gray-500">
              Edit Image
            </span>
          </div>

          <div className="right flex items-center justify-center">
            {" "}
            <button
              onClick={onClose}
              className="py-1 px-2 text-gray-300 text-sm cursor-pointer hover:text-gray-950 bg-slate-500 rounded-full"
            >
              Save
            </button>
          </div>
        </div>
        <div className="prev-image  flex items-center w-[600px] h-[400px]">
          <Image
            src={prevUrl}
            alt=""
            width={500}
            height={300}
            className={`rounded-md w-full ${
              settings.type === "original"
                ? "h-full object-contain"
                : settings.type === "square"
                ? "aspect-square object-cover"
                : "aspect-video object-cover"
            }`}
          />
        </div>
        <div className="modal-footer flex items-center justify-between">
          <div
            onClick={() => changeSensitive(!settings.sensitive)}
            className={`sensitive py-1 px-2 rounded-full text-sm bg-gray-400 cursor-pointer ${
              settings.sensitive
                ? "bg-red-500 text-white"
                : "bg-white text-black"
            }`}
          >
            Sensitive Content
          </div>
          <div className="width-image flex items-center gap-4">
            <div
              className={`size flex items-center justify-center gap-4 px-2 py-1 cursor-pointer rounded-full 
      ${settings.type === "original" ? "bg-slate-600" : "text-gray-300"}`}
              onClick={() => handelType("original")}
            >
              <Image
                src={"/icons/original.svg"}
                alt=""
                width={18}
                height={18}
              />
              orginal
            </div>
            <div
              className={`size flex items-center justify-center gap-4 px-2 py-1 cursor-pointer  rounded-full
      ${settings.type === "square" ? "bg-slate-600" : "text-gray-300"}`}
              onClick={() => handelType("square")}
            >
              <Image src={"/icons/arrow.svg"} alt="" width={18} height={18} />
              square
            </div>
            <div
              className={`size flex items-center justify-center gap-4 px-2 py-1 cursor-pointer rounded-full
      ${settings.type === "wide" ? "bg-slate-600" : "text-gray-300"}`}
              onClick={() => handelType("wide")}
            >
              <Image src={"/icons/arrow.svg"} alt="" width={18} height={18} />
              wide
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ImageEdit;

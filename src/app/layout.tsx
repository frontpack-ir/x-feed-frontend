import LeftBar from "@/components/LeftBar";
import RightBar from "@/components/RightBar";
import "./globals.css";

export default function RootLayout({
  children,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  modal,
}: Readonly<{
  children: React.ReactNode;
  modal: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="wrapper min-h-screen flex justify-between bg-gray-900 text-white mx-auto max-w-screen-md lg:max-w-screen-lg xl:max-w-screen-xl 2xl:max-w-screen-2xl">
          <aside className="flex flex-col justify-between sticky top-0">
            <LeftBar />
          </aside>
          <main className="border-x-[1px] border-gray-400 m-w-[600px] flex-1">
            {children}
          </main>
          <aside className="hidden lg:flex flex-1 flex-col gap-4 sticky top-0">
            <RightBar />
          </aside>
        </div>
      </body>
    </html>
  );
}

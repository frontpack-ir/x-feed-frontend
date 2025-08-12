"use server";

export const shareAction = async (
  formData: FormData,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _settings: { type: "original" | "wide" | "square" },
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  sensitive: boolean
) => {
  const file = formData.get("file") as File;

  console.log(file);
};

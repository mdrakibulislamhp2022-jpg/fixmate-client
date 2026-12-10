export async function uploadImage(file) {
  const key = ((process.env.NEXT_PUBLIC_IMGBB_KEY || "c6816635cae3f453ee919aa42e1ad29b") || "c6816635cae3f453ee919aa42e1ad29b");
  if (!key) throw new Error("ImgBB key is missing. Paste an image URL instead.");
  if (file.size > 5 * 1024 * 1024) throw new Error("Image must be smaller than 5 MB");
  const fd = new FormData();
  fd.append("image", file);
  const res = await fetch(`https://api.imgbb.com/1/upload?key=${key}`, { method: "POST", body: fd });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json.success) throw new Error(json?.error?.message || "Image upload failed");
  return json.data.display_url;
}



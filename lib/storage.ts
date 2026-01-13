import { createClient } from "@/lib/supabase/server"

export async function uploadImage(file: File, type: "hero" | "book"): Promise<string> {
  const supabase = await createClient()
  const filename = `${type}/${Date.now()}-${file.name}`

  const { data, error } = await supabase.storage.from("media").upload(filename, file, {
    contentType: file.type,
    cacheControl: "3600",
    upsert: false,
  })

  if (error) throw error

  const {
    data: { publicUrl },
  } = supabase.storage.from("media").getPublicUrl(data.path)

  return publicUrl
}

export async function deleteImage(path: string): Promise<void> {
  const supabase = await createClient()
  const { error } = await supabase.storage.from("media").remove([path])

  if (error) throw error
}

export function getImageUrl(path: string): string {
  const supabase = createClient()
  const {
    data: { publicUrl },
  } = supabase.storage.from("media").getPublicUrl(path)

  return publicUrl
}

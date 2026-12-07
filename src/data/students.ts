import { supabase } from "./supabase";

export async function getStudents() {
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .order("created_at");
  if (error) throw error;
  return data;
}

export async function addStudent(name: string) {
  const { error } = await supabase.from("students").insert({ name });
  if (error) throw error;
}

export async function updateStudent(id: number, name: string) {
  const { error } = await supabase
    .from("students")
    .update({ name })
    .eq("id", id);
  if (error) throw error;
}

/*
export async function deleteStudent(id: number) {
  const { error } = await supabase.from("students").delete().eq("id", id);
  if (error) throw error;
}
*/

export async function deleteStudent(id: number) {
  const { data, error } = await supabase
    .from("students")
    .delete()
    .eq("id", id)
    .select();
  if (error) throw error;
  if (!data?.length)
    throw new Error("Nothing was deleted. Check the delete policy.");
}

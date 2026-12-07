import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!,
);

export async function POST(request: Request) {
  if (request.headers.get("x-webhook-secret") !== process.env.WEBHOOK_SECRET) {
    return new Response("Unauthorized", { status: 401 });
  }
  const body = await request.json();
  if (body.type !== "INSERT" || body.table !== "students") {
    return new Response("Ignored", { status: 200 });
  }
  const { error } = await supabase
    .from("audit")
    .insert({ student_name: body.record.name });
  if (error) return new Response(error.message, { status: 500 });
  return new Response("OK", { status: 200 });
}

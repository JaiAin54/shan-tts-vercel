import { Client } from "@gradio/client";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    const body = await request.json();
    const { text, speed } = body;

    const client = await Client.connect("innkl24/shan-tts-api");
    const result = await client.predict("/text_to_speech_api", {
      text: text,
      speed: speed,
      file_input: null,
    });

    // 🛠️ จุดที่แก้ไข: แกะเอาเฉพาะ URL ลิงก์เสียงที่แท้จริงออกมาจาก Object
    let audioUrl = "";
    if (result.data && result.data[0]) {
      audioUrl = result.data[0].url || result.data[0];
    } else {
      audioUrl = result.data;
    }

    return NextResponse.json({ data: audioUrl });
  } catch (error) {
    console.error("Backend Error:", error);
    return NextResponse.json({ error: "ไม่สามารถสร้างเสียงได้" }, { status: 500 });
  }
}
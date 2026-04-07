"use server"

import z from 'zod';
import { realtime } from '@/lib/realtime';

const MessageSchema = z.object({
    message: z.string().min(1, "Message cannot be empty"),
});

type SendMessageState = {
    error?: string;
    success?: boolean;
}

export async function sendMessage(prevState: SendMessageState, formData: FormData): Promise<SendMessageState> {

    // extract message from form data
    const result = MessageSchema.safeParse({
        message: formData.get("message")?.toString()
    });

    // return message if error
    if (!result.success) {
        console.log('An error occurred:', result.error)
        return { error: result.error.issues[0].message}
    }

    //  send message
    try {
        await realtime.emit("message", result.data.message)
        return { success: true }
    } catch (error) {
        return { error: error instanceof Error ? error.message : "Unknown error" }
    }
}
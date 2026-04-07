"use client"

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useState, useActionState, useEffect } from "react";
import { useRealtime } from "@/hooks/realtime-client";
import { sendMessage } from "@/actions/message.actions";
import { Field, FieldDescription, FieldLabel } from "./ui/field";

export function TextareaButton() {

    const [message, setMessage] = useState<string>("");

    const [messages, setMessages] = useState<string[]>([]);

    const initialState = {
        error: undefined,
        success: false
    };

    const [state, formAction, isPending] = useActionState(sendMessage, initialState);

    useRealtime({
        events: ["message"],
        onData({ event, data, channel }) {
            setMessages(messages => [...messages, data])
            console.log(`Received ${event} for channel ${channel}:`, data)
        },
    })

    useEffect(() => {
        console.log("An error occurred:", state.error);
    }, [state.error])

    return (
        <div className="flex flex-col items-center justify-center w-full gap-4">
            
            {/* messages */}
            {messages && (
                <ul className="list-outside list-disc border rounded-md h-75 w-full flex flex-col items-start gap-2 p-4">
                    {messages.map(msg => (
                        <li key={msg} className="ml-2  font-medium text-sm">{msg}</li>
                    ))}
                </ul>
            )}

            <form action={formAction} className="grid w-full gap-2">
                <Field data-invalid={state.error ? true : false}>
                    <FieldLabel htmlFor="message">Message</FieldLabel>
                    <Textarea
                        name="message"
                        id="message"
                        aria-invalid={state.error ? true : false}
                        onChange={e => setMessage(e.target.value)}
                        placeholder="Type your message here." />

                    {state.error && <FieldDescription>{state.error}</FieldDescription>}
                </Field>
                <Button type="submit" disabled={isPending} className="dark:bg-white dark:text-black bg-black text-white">{isPending ? "Sending..." : "Send message"}</Button>
            </form>
        </div>
    )
}

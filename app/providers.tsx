"use client"

import { RealtimeProvider } from "@upstash/realtime/client";
import React from "react";

export function Providers({ children }: { children: React.ReactNode }) {
    return <RealtimeProvider>{children}</RealtimeProvider>
}
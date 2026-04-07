import { Realtime, InferRealtimeEvents } from '@upstash/realtime'
import { redis } from './redis'
import z from 'zod';

const schema = {
    message: z.string()
}

export const realtime = new Realtime({ schema, redis });
export type RealtimeEvents = InferRealtimeEvents<typeof realtime>;
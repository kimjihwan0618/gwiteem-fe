import { z } from "zod";
export const routeModeSchema = z.enum(["walk", "traffic", "bicycle", "car"]);
const pointSchema = z.tuple([
  z.number().min(-180).max(180),
  z.number().min(-90).max(90),
]);
export const directionsInputSchema = z.object({
  mode: routeModeSchema,
  start_x: z.coerce.number().min(-180).max(180),
  start_y: z.coerce.number().min(-90).max(90),
  end_x: z.coerce.number().min(-180).max(180),
  end_y: z.coerce.number().min(-90).max(90),
});
export const directionsSchema = z.object({
  label: z.string().optional(),
  distance: z.number().nonnegative(),
  duration: z.number().nonnegative(),
  paths: z.array(z.array(pointSchema).min(2)).min(1),
  pathTypes: z.array(z.string()).default([]),
  guidance: z.array(z.string()),
  transfers: z.number().nonnegative().optional(),
  fare: z.number().nonnegative().optional(),
  toll: z.number().nonnegative().optional(),
  steps: z.array(
    z.object({
      guidance: z.string(),
      type: z.string(),
      distance: z.number().nonnegative().optional(),
      duration: z.number().nonnegative().optional(),
      stops: z.array(z.string()),
      vehicles: z.array(z.string()),
    }),
  ),
});
export type RouteMode = z.infer<typeof routeModeSchema>;
export type Directions = z.infer<typeof directionsSchema>;

export const directionsResponseSchema = z.object({
  routes: z.array(directionsSchema).min(1),
  unavailableOptions: z.array(z.string()).default([]),
});

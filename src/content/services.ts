import type { LandingPage } from "./types";
import { servicesA } from "./services-a";
import { servicesB } from "./services-b";

export const services: LandingPage[] = [...servicesA, ...servicesB];

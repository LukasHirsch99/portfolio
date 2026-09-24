import type { JobProps } from "$lib/types/jobprops.svelte";

import Vue from "$lib/assets/icons/vue.svelte"
import Git from "$lib/assets/icons/git.svelte"
import CSharp from "$lib/assets/icons/csharp.svelte"
import Azure from "$lib/assets/icons/azure.svelte"
import Blazor from "$lib/assets/icons/blazor.svelte"
import Spring from "$lib/assets/icons/spring.svelte"
import Arduino from "$lib/assets/icons/arduino.svelte"
import React from "$lib/assets/icons/react.svelte"
import Gemini from "$lib/assets/icons/gemini.svelte"
import Kubernetes from "$lib/assets/icons/kubernetes.svelte"
import Typescript from "$lib/assets/icons/typescript.svelte"

export const jobs: JobProps[] = [
  {
    name: "Cloudflight",
    date: "July - August 2026",
    role: "Software Engineering Intern",
    description: "Built a TypeScript/Faker web UI for a Medusa-based webshop that generates realistic offers, orders, invoices, and price changes, streamlining test data creation for QA and developers.",
    icons: [
      Typescript,
      Kubernetes,
    ],
  },
  {
    name: "Bitmovin",
    date: "July - August 2025",
    role: "Software Engineering Intern",
    description: "Designed and implemented an AI-powered Video Industry Insights Report, turning billions of data points into meaningful insights",
    icons: [
      Spring,
      React,
      Gemini,
      Kubernetes,
    ],
  },
  {
    name: "Kappa FS",
    date: "April - August 2024",
    role: "Software Engineering Intern",
    description: "Integrated a dashboard into an existing Blazor web application for monitoring and managing Azure IoT-Edge devices",
    icons: [
      Git,
      Azure,
      CSharp,
      Blazor,
    ],
  },
  {
    name: "Austrian Armed Forces",
    date: "January - April 2024",
    role: "Fullstack Developer",
    description: "Developed a time management system for scheduling and workflow management of professional athletes",
    icons: [
      Git,
      Vue,
      Spring,
    ],
  },
  {
    name: "Kappa FS",
    date: "July - August 2022",
    role: "Software Engineering Intern",
    description: "Developed an analog sensor device for remote monitoring of existing filter systems as part of a diploma project",
    icons: [
      Git,
      Azure,
    ],
  },
  {
    name: "Kappa FS",
    date: "July - August 2021",
    role: "Software Engineering Intern",
    description: "Designed and implemented a remote control solution for an electric fan system",
    icons: [
      Git,
      Azure,
      Arduino
    ],
  },
];

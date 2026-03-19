import { createBrowserRouter } from "react-router";
import { PatientHome } from "./pages/PatientHome";
import { PatientChat } from "./pages/PatientChat";
import { PatientMood } from "./pages/PatientMood";
import { PatientMedications } from "./pages/PatientMedications";
import { PatientVitals } from "./pages/PatientVitals";
import { PatientSettings } from "./pages/PatientSettings";
import { PatientStats } from "./pages/PatientStats";
import { CaregiverHome } from "./pages/CaregiverHome";
import { CaregiverSettings } from "./pages/CaregiverSettings";
import { RootLayout } from "./components/RootLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: RootLayout, // This will handle the redirect logic
      },
      {
        path: "patient",
        Component: PatientHome,
      },
      {
        path: "patient/chat",
        Component: PatientChat,
      },
      {
        path: "patient/mood",
        Component: PatientMood,
      },
      {
        path: "patient/medications",
        Component: PatientMedications,
      },
      {
        path: "patient/vitals",
        Component: PatientVitals,
      },
      {
        path: "patient/settings",
        Component: PatientSettings,
      },
      {
        path: "patient/stats",
        Component: PatientStats,
      },
      {
        path: "caregiver",
        Component: CaregiverHome,
      },
      {
        path: "caregiver/settings",
        Component: CaregiverSettings,
      },
    ],
  },
]);
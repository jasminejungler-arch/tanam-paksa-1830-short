import React, { useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import { W } from "./geo";
import type { Beat } from "./types";

type Env = NonNullable<Beat["env"]>;
export type TerrainEnv =
  | "banda_island"
  | "banda_council"
  | "banda_mountain"
  | "dark_banda"
  | "battlefield"
  | "forest"
  | "ming_sea"
  | "sampokong_temple"
  | "ming_shipyard"
  | "amsterdam_canal"
  | "batavia_canal"
  | "jayakarta_fire"
  | "ciliwung_sugar"
  | "batavia_plague"
  | "weltevreden_hill"
  | "jakarta_flood"
  | "pantura_mudik"
  | "mud_road_1808"
  | "postweg_build"
  | "cadas_pangeran"
  | "java_landing_1811"
  | "keraton_mataram"
  | "giyanti_table"
  | "surakarta_sickbed"
  | "salatiga_forest"
  | "yogya_1813_british"
  | "java_plantation_1830"
  | "dutch_boom_1850"
  | "java_famine_1840"
  | "multatuli_study"
  | "coffee_harbor_1900";

export const is3DTerrainEnv = (env: Env): env is TerrainEnv =>
  env === "banda_island" ||
  env === "banda_council" ||
  env === "banda_mountain" ||
  env === "dark_banda" ||
  env === "battlefield" ||
  env === "forest" ||
  env === "ming_sea" ||
  env === "sampokong_temple" ||
  env === "ming_shipyard" ||
  env === "amsterdam_canal" ||
  env === "batavia_canal" ||
  env === "jayakarta_fire" ||
  env === "ciliwung_sugar" ||
  env === "batavia_plague" ||
  env === "weltevreden_hill" ||
  env === "jakarta_flood" ||
  env === "pantura_mudik" ||
  env === "mud_road_1808" ||
  env === "postweg_build" ||
  env === "cadas_pangeran" ||
  env === "java_landing_1811" ||
  env === "keraton_mataram" ||
  env === "giyanti_table" ||
  env === "surakarta_sickbed" ||
  env === "salatiga_forest" ||
  env === "yogya_1813_british" ||
  env === "java_plantation_1830" ||
  env === "dutch_boom_1850" ||
  env === "java_famine_1840" ||
  env === "multatuli_study" ||
  env === "coffee_harbor_1900";

export const GL_W = W; // 1080
export const GL_H = 1280; // Covers sky, horizon, and 3D scene past groundY (1171px)

export type LandscapeKind =
  | "volcano"
  | "open_ocean"
  | "coastal_hills"
  | "shipyard"
  | "inland_ridge"
  | "canal_city"
  | "burning_city"
  | "sugar_river"
  | "hill_palace"
  | "modern_jakarta"
  | "pantura_highway"
  | "mud_track"
  | "post_road"
  | "cliff_gorge"
  | "beach_invasion"
  | "keraton_courtyard"
  | "treaty_pavilion"
  | "royal_chamber"
  | "java_guerrilla"
  | "keraton_fortress"
  | "export_plantation"
  | "dutch_railway"
  | "famine_fields"
  | "writer_study"
  | "colonial_pier";

type ThemeConfig = {
  landscape: LandscapeKind;
  skyTop: string;
  skyMid: string;
  skyHorizon: string;
  sunColor: string;
  sunPos: [number, number, number];
  sunSize: number;
  fogColor: string;
  fogDensity: number;
  keyColor: string;
  keyIntensity: number;
  keyPos: [number, number, number];
  rimColor: string;
  rimIntensity: number;
  rimPos: [number, number, number];
  hemiSky: string;
  hemiGround: string;
  hemiIntensity: number;
  craterGlowColor: string;
  craterGlowIntensity: number;
  oceanDeep: string;
  oceanShallow: string;
  oceanSpec: string;
  foamOpacity: number;
  waveAmp: number;
  shoreCol: [number, number, number];
  forestLow: [number, number, number];
  forestHigh: [number, number, number];
  rockCol: [number, number, number];
  summitCol: [number, number, number];
  smokeColor: string;
  smokeOpacity: number;
  cloudColor: string;
  cloudOpacity: number;
  particleColor: string;
  particleOpacity: number;
  camStart: [number, number, number];
  camVel: [number, number, number];
  lookAt: [number, number, number];
  lookVel: [number, number, number];
  exposure: number;
  lightning?: boolean;
};

const THEMES: Record<TerrainEnv, ThemeConfig> = {
  banda_island: {
    landscape: "volcano",
    skyTop: "#155ea1",
    skyMid: "#4aa6d6",
    skyHorizon: "#daf0ee",
    sunColor: "#fff4c2",
    sunPos: [36, 38, -85],
    sunSize: 0.042,
    fogColor: "#a6d2e0",
    fogDensity: 0.0068,
    keyColor: "#fff0c4",
    keyIntensity: 2.55,
    keyPos: [34, 17, 10],
    rimColor: "#9ee4ff",
    rimIntensity: 1.05,
    rimPos: [-26, 15, -24],
    hemiSky: "#7ec8f5",
    hemiGround: "#12382b",
    hemiIntensity: 0.82,
    craterGlowColor: "#ff9b42",
    craterGlowIntensity: 0.0,
    oceanDeep: "#093a59",
    oceanShallow: "#1e839c",
    oceanSpec: "#fff7d6",
    foamOpacity: 0.72,
    waveAmp: 0.25,
    shoreCol: [0.86, 0.74, 0.48],
    forestLow: [0.10, 0.36, 0.18],
    forestHigh: [0.22, 0.52, 0.21],
    rockCol: [0.29, 0.30, 0.27],
    summitCol: [0.21, 0.18, 0.17],
    smokeColor: "#eef5f7",
    smokeOpacity: 0.48,
    cloudColor: "#fffef8",
    cloudOpacity: 0.76,
    particleColor: "#fff2b2",
    particleOpacity: 0.65,
    camStart: [-2.1, 4.4, 27.6],
    camVel: [0.58, -0.05, -0.58],
    lookAt: [0.0, 2.8, -4.0],
    lookVel: [0.08, 0.04, 0.0],
    exposure: 1.06,
  },
  banda_council: {
    landscape: "volcano",
    skyTop: "#1f4e84",
    skyMid: "#729cb8",
    skyHorizon: "#f7cf8f",
    sunColor: "#ffe49e",
    sunPos: [28, 22, -88],
    sunSize: 0.052,
    fogColor: "#dfc499",
    fogDensity: 0.0072,
    keyColor: "#ffd17a",
    keyIntensity: 2.6,
    keyPos: [34, 15, 8],
    rimColor: "#ffb85c",
    rimIntensity: 1.25,
    rimPos: [-20, 12, -26],
    hemiSky: "#ffd596",
    hemiGround: "#1b3a3d",
    hemiIntensity: 0.80,
    craterGlowColor: "#ff9240",
    craterGlowIntensity: 0.15,
    oceanDeep: "#0e3b59",
    oceanShallow: "#26748a",
    oceanSpec: "#ffe099",
    foamOpacity: 0.62,
    waveAmp: 0.18,
    shoreCol: [0.88, 0.72, 0.46],
    forestLow: [0.13, 0.34, 0.18],
    forestHigh: [0.28, 0.48, 0.20],
    rockCol: [0.32, 0.26, 0.22],
    summitCol: [0.24, 0.18, 0.16],
    smokeColor: "#f7e8d0",
    smokeOpacity: 0.42,
    cloudColor: "#fff0d2",
    cloudOpacity: 0.68,
    particleColor: "#ffe599",
    particleOpacity: 0.72,
    camStart: [-3.4, 3.8, 28.8],
    camVel: [0.52, 0.03, -0.45],
    lookAt: [0.8, 2.6, -4.0],
    lookVel: [-0.05, 0.03, 0.0],
    exposure: 1.08,
  },
  banda_mountain: {
    landscape: "volcano",
    skyTop: "#0f1926",
    skyMid: "#2c3f52",
    skyHorizon: "#708291",
    sunColor: "#dce8f5",
    sunPos: [30, 36, -86],
    sunSize: 0.032,
    fogColor: "#4a5c6c",
    fogDensity: 0.0145,
    keyColor: "#b8d2eb",
    keyIntensity: 1.85,
    keyPos: [30, 18, 10],
    rimColor: "#8eb8db",
    rimIntensity: 1.25,
    rimPos: [-22, 16, -22],
    hemiSky: "#6c88a1",
    hemiGround: "#101a16",
    hemiIntensity: 0.68,
    craterGlowColor: "#ff7e3a",
    craterGlowIntensity: 0.45,
    oceanDeep: "#0d1d2b",
    oceanShallow: "#183344",
    oceanSpec: "#b8d2e6",
    foamOpacity: 0.38,
    waveAmp: 0.28,
    shoreCol: [0.30, 0.29, 0.27],
    forestLow: [0.08, 0.21, 0.14],
    forestHigh: [0.13, 0.28, 0.18],
    rockCol: [0.18, 0.22, 0.24],
    summitCol: [0.13, 0.15, 0.17],
    smokeColor: "#9eb0bd",
    smokeOpacity: 0.58,
    cloudColor: "#b4c3cf",
    cloudOpacity: 0.72,
    particleColor: "#c8d9e6",
    particleOpacity: 0.45,
    camStart: [-1.8, 3.3, 21.8],
    camVel: [0.46, 0.08, -0.58],
    lookAt: [0.0, 4.1, -4.0],
    lookVel: [0.04, 0.06, 0.0],
    exposure: 0.98,
  },
  dark_banda: {
    landscape: "volcano",
    skyTop: "#080e18",
    skyMid: "#172333",
    skyHorizon: "#3c4b5c",
    sunColor: "#d9e4f0",
    sunPos: [32, 40, -86],
    sunSize: 0.030,
    fogColor: "#202d3b",
    fogDensity: 0.0105,
    keyColor: "#8cb0d6",
    keyIntensity: 1.55,
    keyPos: [30, 20, 10],
    rimColor: "#75a6d4",
    rimIntensity: 1.45,
    rimPos: [-24, 16, -24],
    hemiSky: "#435d78",
    hemiGround: "#0a1014",
    hemiIntensity: 0.62,
    craterGlowColor: "#ff5c1a",
    craterGlowIntensity: 3.8,
    oceanDeep: "#071420",
    oceanShallow: "#122a3d",
    oceanSpec: "#b8d6ee",
    foamOpacity: 0.38,
    waveAmp: 0.34,
    shoreCol: [0.22, 0.23, 0.25],
    forestLow: [0.07, 0.17, 0.14],
    forestHigh: [0.11, 0.23, 0.18],
    rockCol: [0.15, 0.18, 0.22],
    summitCol: [0.10, 0.11, 0.14],
    smokeColor: "#5c6876",
    smokeOpacity: 0.62,
    cloudColor: "#425061",
    cloudOpacity: 0.78,
    particleColor: "#ff9b54",
    particleOpacity: 0.55,
    camStart: [1.6, 4.2, 26.8],
    camVel: [-0.45, -0.04, -0.52],
    lookAt: [0.0, 3.0, -4.0],
    lookVel: [-0.04, 0.05, 0.0],
    exposure: 0.98,
    lightning: true,
  },
  battlefield: {
    landscape: "inland_ridge",
    skyTop: "#2b1d1b",
    skyMid: "#6e4234",
    skyHorizon: "#e09c5c",
    sunColor: "#ffb85c",
    sunPos: [26, 20, -88],
    sunSize: 0.048,
    fogColor: "#9c6644",
    fogDensity: 0.016,
    keyColor: "#ffb466",
    keyIntensity: 2.1,
    keyPos: [26, 18, 12],
    rimColor: "#ff6a2b",
    rimIntensity: 1.35,
    rimPos: [-16, 14, -22],
    hemiSky: "#d68452",
    hemiGround: "#261812",
    hemiIntensity: 0.85,
    craterGlowColor: "#ff5511",
    craterGlowIntensity: 3.6,
    oceanDeep: "#262328",
    oceanShallow: "#4d3834",
    oceanSpec: "#ffb668",
    foamOpacity: 0.35,
    waveAmp: 0.26,
    shoreCol: [0.46, 0.36, 0.26],
    forestLow: [0.19, 0.24, 0.15],
    forestHigh: [0.28, 0.27, 0.16],
    rockCol: [0.27, 0.21, 0.18],
    summitCol: [0.20, 0.14, 0.12],
    smokeColor: "#5e4c44",
    smokeOpacity: 0.66,
    cloudColor: "#8f624c",
    cloudOpacity: 0.72,
    particleColor: "#ffaa38",
    particleOpacity: 0.88,
    camStart: [-1.4, 4.1, 26.2],
    camVel: [0.44, 0.03, -0.45],
    lookAt: [0.0, 2.9, -4.0],
    lookVel: [0.0, 0.02, 0.0],
    exposure: 1.02,
  },
  forest: {
    landscape: "volcano",
    skyTop: "#2b7ab8",
    skyMid: "#6fb8db",
    skyHorizon: "#d8ecd6",
    sunColor: "#fff5c8",
    sunPos: [30, 38, -86],
    sunSize: 0.042,
    fogColor: "#b4d6c4",
    fogDensity: 0.013,
    keyColor: "#fff0c4",
    keyIntensity: 2.1,
    keyPos: [24, 28, 16],
    rimColor: "#b8f0c8",
    rimIntensity: 0.85,
    rimPos: [-20, 14, -20],
    hemiSky: "#9ed6e8",
    hemiGround: "#1e4222",
    hemiIntensity: 1.05,
    craterGlowColor: "#ff9b42",
    craterGlowIntensity: 0.0,
    oceanDeep: "#1f6866",
    oceanShallow: "#348a7a",
    oceanSpec: "#f5f4d0",
    foamOpacity: 0.42,
    waveAmp: 0.12,
    shoreCol: [0.58, 0.62, 0.36],
    forestLow: [0.14, 0.42, 0.20],
    forestHigh: [0.24, 0.56, 0.24],
    rockCol: [0.28, 0.36, 0.28],
    summitCol: [0.22, 0.28, 0.24],
    smokeColor: "#eef4ee",
    smokeOpacity: 0.34,
    cloudColor: "#fffef5",
    cloudOpacity: 0.72,
    particleColor: "#fff3a6",
    particleOpacity: 0.65,
    camStart: [-2.0, 4.6, 27.0],
    camVel: [0.52, -0.04, -0.48],
    lookAt: [0.0, 3.0, -4.0],
    lookVel: [0.06, 0.03, 0.0],
    exposure: 1.06,
  },
  ming_sea: {
    landscape: "open_ocean",
    skyTop: "#134e8c",
    skyMid: "#3c96cc",
    skyHorizon: "#f2e5c4",
    sunColor: "#fff0b3",
    sunPos: [34, 30, -86],
    sunSize: 0.048,
    fogColor: "#a8d2e0",
    fogDensity: 0.0062,
    keyColor: "#ffe9b8",
    keyIntensity: 2.5,
    keyPos: [34, 18, 12],
    rimColor: "#9ee2ff",
    rimIntensity: 1.05,
    rimPos: [-24, 14, -22],
    hemiSky: "#84ccf2",
    hemiGround: "#0e3b4e",
    hemiIntensity: 0.85,
    craterGlowColor: "#ff9b42",
    craterGlowIntensity: 0.0,
    oceanDeep: "#073454",
    oceanShallow: "#187699",
    oceanSpec: "#fff4c4",
    foamOpacity: 0.68,
    waveAmp: 0.30,
    shoreCol: [0.85, 0.74, 0.48],
    forestLow: [0.11, 0.37, 0.20],
    forestHigh: [0.22, 0.50, 0.22],
    rockCol: [0.28, 0.30, 0.28],
    summitCol: [0.22, 0.22, 0.21],
    smokeColor: "#f0f5f7",
    smokeOpacity: 0.22,
    cloudColor: "#fffcf2",
    cloudOpacity: 0.74,
    particleColor: "#ffeeb0",
    particleOpacity: 0.55,
    camStart: [-3.2, 4.2, 31.2],
    camVel: [0.72, -0.04, -0.62],
    lookAt: [0.0, 2.2, -4.0],
    lookVel: [0.08, 0.02, 0.0],
    exposure: 1.08,
  },
  sampokong_temple: {
    landscape: "coastal_hills",
    skyTop: "#245d96",
    skyMid: "#6cb0d4",
    skyHorizon: "#f5dcb0",
    sunColor: "#ffe8a6",
    sunPos: [32, 26, -86],
    sunSize: 0.050,
    fogColor: "#d6cca8",
    fogDensity: 0.0070,
    keyColor: "#ffdb94",
    keyIntensity: 2.55,
    keyPos: [32, 16, 10],
    rimColor: "#ffcb7d",
    rimIntensity: 1.15,
    rimPos: [-20, 14, -24],
    hemiSky: "#ffe2b0",
    hemiGround: "#1d422a",
    hemiIntensity: 0.86,
    craterGlowColor: "#ff9b42",
    craterGlowIntensity: 0.0,
    oceanDeep: "#144f66",
    oceanShallow: "#277f8c",
    oceanSpec: "#ffe8ab",
    foamOpacity: 0.42,
    waveAmp: 0.14,
    shoreCol: [0.78, 0.68, 0.44],
    forestLow: [0.12, 0.40, 0.19],
    forestHigh: [0.25, 0.56, 0.22],
    rockCol: [0.29, 0.33, 0.24],
    summitCol: [0.20, 0.28, 0.20],
    smokeColor: "#f5eedc",
    smokeOpacity: 0.24,
    cloudColor: "#fff4dc",
    cloudOpacity: 0.70,
    particleColor: "#ffdf85",
    particleOpacity: 0.70,
    camStart: [-2.4, 4.0, 26.8],
    camVel: [0.50, 0.02, -0.42],
    lookAt: [0.2, 2.9, -4.0],
    lookVel: [-0.04, 0.03, 0.0],
    exposure: 1.08,
  },
  ming_shipyard: {
    landscape: "shipyard",
    skyTop: "#131826",
    skyMid: "#3c3b4c",
    skyHorizon: "#c47a4e",
    sunColor: "#ffae66",
    sunPos: [22, 16, -88],
    sunSize: 0.046,
    fogColor: "#6e554a",
    fogDensity: 0.0115,
    keyColor: "#ffb06e",
    keyIntensity: 1.85,
    keyPos: [26, 14, 8],
    rimColor: "#ff7e42",
    rimIntensity: 1.25,
    rimPos: [-20, 14, -22],
    hemiSky: "#8f7064",
    hemiGround: "#151a1c",
    hemiIntensity: 0.72,
    craterGlowColor: "#ff6622",
    craterGlowIntensity: 0.6,
    oceanDeep: "#142030",
    oceanShallow: "#2b3847",
    oceanSpec: "#ffb26e",
    foamOpacity: 0.30,
    waveAmp: 0.18,
    shoreCol: [0.36, 0.31, 0.27],
    forestLow: [0.14, 0.22, 0.18],
    forestHigh: [0.20, 0.26, 0.20],
    rockCol: [0.24, 0.22, 0.22],
    summitCol: [0.16, 0.15, 0.16],
    smokeColor: "#78665e",
    smokeOpacity: 0.45,
    cloudColor: "#8a685c",
    cloudOpacity: 0.72,
    particleColor: "#ff9e4a",
    particleOpacity: 0.78,
    camStart: [1.8, 3.8, 28.0],
    camVel: [-0.46, -0.03, -0.45],
    lookAt: [0.0, 2.5, -4.0],
    lookVel: [-0.03, 0.02, 0.0],
    exposure: 1.00,
  },
  amsterdam_canal: {
    landscape: "canal_city",
    skyTop: "#2865a3",
    skyMid: "#7ab5de",
    skyHorizon: "#e6f2fa",
    sunColor: "#fff8db",
    sunPos: [26, 36, -86],
    sunSize: 0.042,
    fogColor: "#cbe0ee",
    fogDensity: 0.0085,
    keyColor: "#fff4d9",
    keyIntensity: 2.35,
    keyPos: [24, 24, 16],
    rimColor: "#a6d8ff",
    rimIntensity: 0.95,
    rimPos: [-20, 14, -20],
    hemiSky: "#9ed0f5",
    hemiGround: "#3b4752",
    hemiIntensity: 0.95,
    craterGlowColor: "#ff9b42",
    craterGlowIntensity: 0.0,
    oceanDeep: "#144f7a",
    oceanShallow: "#2c86b5",
    oceanSpec: "#ffffff",
    foamOpacity: 0.0,
    waveAmp: 0.14,
    shoreCol: [0.7, 0.7, 0.7],
    forestLow: [0.22, 0.44, 0.25],
    forestHigh: [0.3, 0.52, 0.3],
    rockCol: [0.45, 0.45, 0.45],
    summitCol: [0.4, 0.4, 0.4],
    smokeColor: "#ffffff",
    smokeOpacity: 0.0,
    cloudColor: "#ffffff",
    cloudOpacity: 0.82,
    particleColor: "#e6f5ff",
    particleOpacity: 0.35,
    camStart: [0.0, 3.4, 23.5],
    camVel: [0.08, -0.02, -0.82],
    lookAt: [0.0, 2.5, -14.0],
    lookVel: [0.0, 0.0, 0.0],
    exposure: 1.08,
  },
  batavia_canal: {
    landscape: "canal_city",
    skyTop: "#3d6b6e",
    skyMid: "#87a38c",
    skyHorizon: "#dfd4a8",
    sunColor: "#ffe49e",
    sunPos: [24, 30, -86],
    sunSize: 0.048,
    fogColor: "#a8ab88",
    fogDensity: 0.015,
    keyColor: "#ffe099",
    keyIntensity: 2.15,
    keyPos: [24, 22, 12],
    rimColor: "#b8cc82",
    rimIntensity: 0.95,
    rimPos: [-18, 12, -20],
    hemiSky: "#c4cfa0",
    hemiGround: "#2e3622",
    hemiIntensity: 0.88,
    craterGlowColor: "#ff9b42",
    craterGlowIntensity: 0.0,
    oceanDeep: "#2c381c",
    oceanShallow: "#4d592b",
    oceanSpec: "#cfd996",
    foamOpacity: 0.0,
    waveAmp: 0.035,
    shoreCol: [0.5, 0.48, 0.36],
    forestLow: [0.2, 0.36, 0.18],
    forestHigh: [0.28, 0.44, 0.22],
    rockCol: [0.4, 0.38, 0.32],
    summitCol: [0.35, 0.32, 0.28],
    smokeColor: "#b4bf82",
    smokeOpacity: 0.34,
    cloudColor: "#d6d4b2",
    cloudOpacity: 0.72,
    particleColor: "#d0e67a",
    particleOpacity: 0.65,
    camStart: [-0.3, 3.3, 23.5],
    camVel: [0.12, -0.02, -0.78],
    lookAt: [0.0, 2.5, -14.0],
    lookVel: [0.0, 0.0, 0.0],
    exposure: 1.02,
  },
  batavia_plague: {
    landscape: "canal_city",
    skyTop: "#0a1414",
    skyMid: "#1b2e28",
    skyHorizon: "#4b6148",
    sunColor: "#d4e6be",
    sunPos: [26, 36, -86],
    sunSize: 0.034,
    fogColor: "#2e4232",
    fogDensity: 0.022,
    keyColor: "#9eb88c",
    keyIntensity: 1.45,
    keyPos: [22, 22, 14],
    rimColor: "#78a86c",
    rimIntensity: 1.15,
    rimPos: [-18, 14, -22],
    hemiSky: "#587856",
    hemiGround: "#101812",
    hemiIntensity: 0.70,
    craterGlowColor: "#92c44e",
    craterGlowIntensity: 1.2,
    oceanDeep: "#141f12",
    oceanShallow: "#27381f",
    oceanSpec: "#9cb57a",
    foamOpacity: 0.0,
    waveAmp: 0.025,
    shoreCol: [0.24, 0.26, 0.20],
    forestLow: [0.12, 0.22, 0.14],
    forestHigh: [0.18, 0.28, 0.18],
    rockCol: [0.22, 0.25, 0.22],
    summitCol: [0.18, 0.20, 0.18],
    smokeColor: "#7ca366",
    smokeOpacity: 0.48,
    cloudColor: "#4b614e",
    cloudOpacity: 0.76,
    particleColor: "#a6e060",
    particleOpacity: 0.72,
    camStart: [0.4, 3.2, 23.2],
    camVel: [-0.10, -0.02, -0.72],
    lookAt: [0.0, 2.4, -14.0],
    lookVel: [0.0, 0.0, 0.0],
    exposure: 0.96,
  },
  jayakarta_fire: {
    landscape: "burning_city",
    skyTop: "#1a0c0c",
    skyMid: "#692218",
    skyHorizon: "#e87830",
    sunColor: "#ff9e38",
    sunPos: [16, 16, -88],
    sunSize: 0.044,
    fogColor: "#7d3820",
    fogDensity: 0.015,
    keyColor: "#ff9442",
    keyIntensity: 2.2,
    keyPos: [18, 16, 10],
    rimColor: "#ff4818",
    rimIntensity: 1.65,
    rimPos: [-12, 10, -18],
    hemiSky: "#c4562c",
    hemiGround: "#1c0e0a",
    hemiIntensity: 0.76,
    craterGlowColor: "#ff5514",
    craterGlowIntensity: 5.5,
    oceanDeep: "#1c1214",
    oceanShallow: "#42201c",
    oceanSpec: "#ff9c42",
    foamOpacity: 0.0,
    waveAmp: 0.20,
    shoreCol: [0.3, 0.2, 0.16],
    forestLow: [0.16, 0.14, 0.12],
    forestHigh: [0.22, 0.18, 0.14],
    rockCol: [0.24, 0.18, 0.16],
    summitCol: [0.18, 0.12, 0.12],
    smokeColor: "#382c2a",
    smokeOpacity: 0.72,
    cloudColor: "#783c2c",
    cloudOpacity: 0.78,
    particleColor: "#ffaa2e",
    particleOpacity: 0.92,
    camStart: [-1.4, 3.6, 24.5],
    camVel: [0.38, 0.02, -0.58],
    lookAt: [0.0, 2.6, -6.0],
    lookVel: [0.0, 0.03, 0.0],
    exposure: 1.04,
  },
  ciliwung_sugar: {
    landscape: "sugar_river",
    skyTop: "#3e708c",
    skyMid: "#8fb0b8",
    skyHorizon: "#e8d6b0",
    sunColor: "#ffe49e",
    sunPos: [30, 30, -86],
    sunSize: 0.046,
    fogColor: "#c9bf9c",
    fogDensity: 0.012,
    keyColor: "#ffe3a3",
    keyIntensity: 2.3,
    keyPos: [28, 22, 14],
    rimColor: "#d6c894",
    rimIntensity: 0.9,
    rimPos: [-20, 14, -20],
    hemiSky: "#c4d6cc",
    hemiGround: "#3b3022",
    hemiIntensity: 0.88,
    craterGlowColor: "#ff9b42",
    craterGlowIntensity: 0.0,
    oceanDeep: "#4a3822",
    oceanShallow: "#785e3c",
    oceanSpec: "#dec99b",
    foamOpacity: 0.0,
    waveAmp: 0.06,
    shoreCol: [0.62, 0.49, 0.34],
    forestLow: [0.28, 0.36, 0.18],
    forestHigh: [0.36, 0.42, 0.22],
    rockCol: [0.46, 0.38, 0.28],
    summitCol: [0.36, 0.30, 0.24],
    smokeColor: "#635c55",
    smokeOpacity: 0.62,
    cloudColor: "#ebe2cc",
    cloudOpacity: 0.72,
    particleColor: "#d9c27c",
    particleOpacity: 0.55,
    camStart: [-1.8, 3.8, 24.5],
    camVel: [0.46, -0.02, -0.55],
    lookAt: [0.4, 2.3, -6.0],
    lookVel: [0.02, 0.02, 0.0],
    exposure: 1.04,
  },
  weltevreden_hill: {
    landscape: "hill_palace",
    skyTop: "#1f6fb8",
    skyMid: "#6cb8e6",
    skyHorizon: "#f2f5e6",
    sunColor: "#fff8d6",
    sunPos: [32, 38, -86],
    sunSize: 0.045,
    fogColor: "#d6e8e0",
    fogDensity: 0.0075,
    keyColor: "#fff4d4",
    keyIntensity: 2.5,
    keyPos: [26, 26, 16],
    rimColor: "#c2ebff",
    rimIntensity: 0.95,
    rimPos: [-22, 16, -20],
    hemiSky: "#a6dcff",
    hemiGround: "#265428",
    hemiIntensity: 1.0,
    craterGlowColor: "#ff9b42",
    craterGlowIntensity: 0.0,
    oceanDeep: "#145778",
    oceanShallow: "#298ea3",
    oceanSpec: "#ffffff",
    foamOpacity: 0.0,
    waveAmp: 0.0,
    shoreCol: [0.45, 0.62, 0.30],
    forestLow: [0.18, 0.48, 0.22],
    forestHigh: [0.28, 0.60, 0.26],
    rockCol: [0.40, 0.54, 0.30],
    summitCol: [0.32, 0.56, 0.28],
    smokeColor: "#ffffff",
    smokeOpacity: 0.0,
    cloudColor: "#ffffff",
    cloudOpacity: 0.80,
    particleColor: "#fff5bd",
    particleOpacity: 0.55,
    camStart: [-1.6, 3.8, 24.5],
    camVel: [0.42, 0.04, -0.62],
    lookAt: [0.0, 3.2, -9.0],
    lookVel: [0.0, 0.03, 0.0],
    exposure: 1.08,
  },
  jakarta_flood: {
    landscape: "modern_jakarta",
    skyTop: "#0b1424",
    skyMid: "#22344d",
    skyHorizon: "#5e6a78",
    sunColor: "#d4dfed",
    sunPos: [28, 36, -86],
    sunSize: 0.032,
    fogColor: "#2a394c",
    fogDensity: 0.011,
    keyColor: "#9ebce0",
    keyIntensity: 1.55,
    keyPos: [24, 24, 16],
    rimColor: "#7ea8d9",
    rimIntensity: 1.25,
    rimPos: [-20, 18, -22],
    hemiSky: "#5a7494",
    hemiGround: "#101824",
    hemiIntensity: 0.78,
    craterGlowColor: "#ffcf4a",
    craterGlowIntensity: 2.8,
    oceanDeep: "#142230",
    oceanShallow: "#273b4f",
    oceanSpec: "#ffd98a",
    foamOpacity: 0.0,
    waveAmp: 0.16,
    shoreCol: [0.22, 0.26, 0.30],
    forestLow: [0.14, 0.20, 0.24],
    forestHigh: [0.18, 0.24, 0.28],
    rockCol: [0.20, 0.24, 0.28],
    summitCol: [0.16, 0.20, 0.24],
    smokeColor: "#637282",
    smokeOpacity: 0.0,
    cloudColor: "#465568",
    cloudOpacity: 0.80,
    particleColor: "#ffd875",
    particleOpacity: 0.45,
    camStart: [-1.2, 3.5, 24.0],
    camVel: [0.36, -0.02, -0.58],
    lookAt: [0.0, 3.4, -14.0],
    lookVel: [0.0, 0.02, 0.0],
    exposure: 1.02,
    lightning: true,
  },
  pantura_mudik: {
    landscape: "pantura_highway",
    skyTop: "#15264f",
    skyMid: "#6e4d70",
    skyHorizon: "#f2a45a",
    sunColor: "#ffcf75",
    sunPos: [0, 12, -92],
    sunSize: 0.056,
    fogColor: "#b87956",
    fogDensity: 0.0082,
    keyColor: "#ffbe6b",
    keyIntensity: 2.35,
    keyPos: [14, 16, -24],
    rimColor: "#ff8c42",
    rimIntensity: 1.25,
    rimPos: [-18, 12, -18],
    hemiSky: "#e69f73",
    hemiGround: "#1e222e",
    hemiIntensity: 0.92,
    craterGlowColor: "#ffd25a",
    craterGlowIntensity: 1.6,
    oceanDeep: "#182230",
    oceanShallow: "#263547",
    oceanSpec: "#ffd98a",
    foamOpacity: 0.0,
    waveAmp: 0.0,
    shoreCol: [0.22, 0.24, 0.28],
    forestLow: [0.12, 0.30, 0.16],
    forestHigh: [0.18, 0.40, 0.20],
    rockCol: [0.26, 0.28, 0.32],
    summitCol: [0.20, 0.22, 0.26],
    smokeColor: "#e6b88a",
    smokeOpacity: 0.0,
    cloudColor: "#f7bc84",
    cloudOpacity: 0.74,
    particleColor: "#ffe08c",
    particleOpacity: 0.62,
    camStart: [-0.8, 3.6, 22.0],
    camVel: [0.18, -0.02, -0.62],
    lookAt: [0.0, 2.3, -14.0],
    lookVel: [0.0, 0.01, 0.0],
    exposure: 1.06,
  },
  mud_road_1808: {
    landscape: "mud_track",
    skyTop: "#274152",
    skyMid: "#627c85",
    skyHorizon: "#cad4cc",
    sunColor: "#eef2e6",
    sunPos: [22, 32, -88],
    sunSize: 0.036,
    fogColor: "#8a998d",
    fogDensity: 0.0135,
    keyColor: "#e8ebd8",
    keyIntensity: 2.05,
    keyPos: [22, 22, 12],
    rimColor: "#9cc2a8",
    rimIntensity: 0.95,
    rimPos: [-20, 14, -22],
    hemiSky: "#a6bab0",
    hemiGround: "#2e2418",
    hemiIntensity: 0.88,
    craterGlowColor: "#ffaa55",
    craterGlowIntensity: 0.0,
    oceanDeep: "#2c2418",
    oceanShallow: "#4a3d2a",
    oceanSpec: "#d4dfd8",
    foamOpacity: 0.0,
    waveAmp: 0.0,
    shoreCol: [0.36, 0.28, 0.18],
    forestLow: [0.11, 0.28, 0.13],
    forestHigh: [0.18, 0.40, 0.18],
    rockCol: [0.34, 0.28, 0.22],
    summitCol: [0.24, 0.20, 0.16],
    smokeColor: "#b8c4bc",
    smokeOpacity: 0.26,
    cloudColor: "#ccd6cf",
    cloudOpacity: 0.78,
    particleColor: "#dce6d8",
    particleOpacity: 0.42,
    camStart: [-1.0, 3.2, 22.5],
    camVel: [0.22, 0.01, -0.50],
    lookAt: [0.0, 2.1, -10.0],
    lookVel: [0.0, 0.02, 0.0],
    exposure: 1.02,
  },
  postweg_build: {
    landscape: "post_road",
    skyTop: "#1d5d96",
    skyMid: "#69a6c9",
    skyHorizon: "#f2ddb2",
    sunColor: "#fff0b5",
    sunPos: [28, 28, -88],
    sunSize: 0.048,
    fogColor: "#d6c59c",
    fogDensity: 0.0088,
    keyColor: "#ffe4a8",
    keyIntensity: 2.55,
    keyPos: [28, 24, 14],
    rimColor: "#ffd280",
    rimIntensity: 1.05,
    rimPos: [-22, 16, -20],
    hemiSky: "#b8d9eb",
    hemiGround: "#4f3e24",
    hemiIntensity: 0.88,
    craterGlowColor: "#ffc86b",
    craterGlowIntensity: 0.0,
    oceanDeep: "#3d3222",
    oceanShallow: "#6e5a3e",
    oceanSpec: "#fff2c9",
    foamOpacity: 0.0,
    waveAmp: 0.0,
    shoreCol: [0.68, 0.54, 0.34],
    forestLow: [0.16, 0.40, 0.18],
    forestHigh: [0.28, 0.54, 0.22],
    rockCol: [0.46, 0.40, 0.32],
    summitCol: [0.36, 0.32, 0.26],
    smokeColor: "#dfc79c",
    smokeOpacity: 0.30,
    cloudColor: "#fff4d9",
    cloudOpacity: 0.74,
    particleColor: "#f0d49c",
    particleOpacity: 0.65,
    camStart: [-1.1, 3.4, 22.5],
    camVel: [0.24, -0.02, -0.56],
    lookAt: [0.0, 2.3, -12.0],
    lookVel: [0.0, 0.01, 0.0],
    exposure: 1.08,
  },
  cadas_pangeran: {
    landscape: "cliff_gorge",
    skyTop: "#1a2b3d",
    skyMid: "#4d6678",
    skyHorizon: "#c4b69b",
    sunColor: "#ffe2b0",
    sunPos: [-32, 26, -86],
    sunSize: 0.042,
    fogColor: "#7c8582",
    fogDensity: 0.0115,
    keyColor: "#f0d4a8",
    keyIntensity: 2.35,
    keyPos: [-28, 22, 14],
    rimColor: "#a6c5d9",
    rimIntensity: 1.15,
    rimPos: [22, 18, -24],
    hemiSky: "#94aab8",
    hemiGround: "#262824",
    hemiIntensity: 0.85,
    craterGlowColor: "#ffaa66",
    craterGlowIntensity: 0.0,
    oceanDeep: "#18241d",
    oceanShallow: "#26382c",
    oceanSpec: "#d4dce0",
    foamOpacity: 0.0,
    waveAmp: 0.0,
    shoreCol: [0.42, 0.38, 0.32],
    forestLow: [0.10, 0.28, 0.14],
    forestHigh: [0.18, 0.38, 0.18],
    rockCol: [0.30, 0.31, 0.33],
    summitCol: [0.22, 0.24, 0.26],
    smokeColor: "#c8ccc6",
    smokeOpacity: 0.36,
    cloudColor: "#d6d8d2",
    cloudOpacity: 0.72,
    particleColor: "#e0d4be",
    particleOpacity: 0.55,
    camStart: [-2.2, 3.8, 22.0],
    camVel: [0.15, 0.03, -0.52],
    lookAt: [1.6, 4.2, -10.0],
    lookVel: [0.02, 0.02, 0.0],
    exposure: 1.03,
  },
  java_landing_1811: {
    landscape: "beach_invasion",
    skyTop: "#141d2e",
    skyMid: "#4d3c47",
    skyHorizon: "#d67a48",
    sunColor: "#ffa85c",
    sunPos: [-24, 16, -90],
    sunSize: 0.048,
    fogColor: "#7a584b",
    fogDensity: 0.0115,
    keyColor: "#ffb875",
    keyIntensity: 2.15,
    keyPos: [-20, 18, 12],
    rimColor: "#ff6e3a",
    rimIntensity: 1.35,
    rimPos: [20, 14, -22],
    hemiSky: "#946f68",
    hemiGround: "#1c2026",
    hemiIntensity: 0.80,
    craterGlowColor: "#ff6622",
    craterGlowIntensity: 2.4,
    oceanDeep: "#0e1d2e",
    oceanShallow: "#1e3b52",
    oceanSpec: "#ffb878",
    foamOpacity: 0.0,
    waveAmp: 0.28,
    shoreCol: [0.58, 0.50, 0.38],
    forestLow: [0.14, 0.26, 0.16],
    forestHigh: [0.20, 0.34, 0.20],
    rockCol: [0.34, 0.32, 0.30],
    summitCol: [0.24, 0.22, 0.22],
    smokeColor: "#5c5452",
    smokeOpacity: 0.58,
    cloudColor: "#8a6860",
    cloudOpacity: 0.76,
    particleColor: "#ffaa44",
    particleOpacity: 0.72,
    camStart: [-1.4, 3.6, 22.5],
    camVel: [0.28, -0.02, -0.45],
    lookAt: [0.0, 2.2, -12.0],
    lookVel: [0.0, 0.01, 0.0],
    exposure: 1.02,
  },
  keraton_mataram: {
    landscape: "keraton_courtyard",
    skyTop: "#1a2b4d",
    skyMid: "#6e4f63",
    skyHorizon: "#f2b86b",
    sunColor: "#ffe08a",
    sunPos: [20, 18, -90],
    sunSize: 0.052,
    fogColor: "#b88a60",
    fogDensity: 0.0085,
    keyColor: "#ffd68c",
    keyIntensity: 2.45,
    keyPos: [22, 22, 16],
    rimColor: "#ffae54",
    rimIntensity: 1.15,
    rimPos: [-20, 16, -24],
    hemiSky: "#f0b97d",
    hemiGround: "#3b2818",
    hemiIntensity: 0.90,
    craterGlowColor: "#ffcf66",
    craterGlowIntensity: 2.2,
    oceanDeep: "#2c2218",
    oceanShallow: "#4a3826",
    oceanSpec: "#ffe49e",
    foamOpacity: 0.0,
    waveAmp: 0.0,
    shoreCol: [0.68, 0.56, 0.40],
    forestLow: [0.12, 0.34, 0.16],
    forestHigh: [0.20, 0.44, 0.20],
    rockCol: [0.46, 0.36, 0.26],
    summitCol: [0.34, 0.24, 0.18],
    smokeColor: "#e6cca0",
    smokeOpacity: 0.0,
    cloudColor: "#f7cb92",
    cloudOpacity: 0.72,
    particleColor: "#ffe48c",
    particleOpacity: 0.68,
    camStart: [-1.2, 3.6, 22.8],
    camVel: [0.24, -0.02, -0.52],
    lookAt: [0.0, 3.4, -12.0],
    lookVel: [0.0, 0.02, 0.0],
    exposure: 1.06,
  },
  giyanti_table: {
    landscape: "treaty_pavilion",
    skyTop: "#121826",
    skyMid: "#36272e",
    skyHorizon: "#9e633c",
    sunColor: "#ffcf78",
    sunPos: [0, 14, -88],
    sunSize: 0.044,
    fogColor: "#4a3228",
    fogDensity: 0.0115,
    keyColor: "#ffcf82",
    keyIntensity: 2.25,
    keyPos: [14, 18, 12],
    rimColor: "#f0a048",
    rimIntensity: 1.25,
    rimPos: [-16, 14, -18],
    hemiSky: "#c48b5c",
    hemiGround: "#21140d",
    hemiIntensity: 0.88,
    craterGlowColor: "#ffc85c",
    craterGlowIntensity: 3.4,
    oceanDeep: "#1a120d",
    oceanShallow: "#2e2016",
    oceanSpec: "#ffd98c",
    foamOpacity: 0.0,
    waveAmp: 0.0,
    shoreCol: [0.44, 0.30, 0.20],
    forestLow: [0.10, 0.22, 0.12],
    forestHigh: [0.16, 0.30, 0.16],
    rockCol: [0.34, 0.24, 0.18],
    summitCol: [0.24, 0.18, 0.14],
    smokeColor: "#c49c72",
    smokeOpacity: 0.0,
    cloudColor: "#754f44",
    cloudOpacity: 0.56,
    particleColor: "#ffda78",
    particleOpacity: 0.72,
    camStart: [-0.9, 3.5, 20.5],
    camVel: [0.20, -0.02, -0.45],
    lookAt: [0.0, 2.5, -8.0],
    lookVel: [0.0, 0.01, 0.0],
    exposure: 1.05,
  },
  surakarta_sickbed: {
    landscape: "royal_chamber",
    skyTop: "#0a0c14",
    skyMid: "#1e161d",
    skyHorizon: "#472c26",
    sunColor: "#ffb85c",
    sunPos: [0, 12, -88],
    sunSize: 0.030,
    fogColor: "#261a1a",
    fogDensity: 0.0135,
    keyColor: "#ffb966",
    keyIntensity: 1.85,
    keyPos: [8, 16, 12],
    rimColor: "#6e8fb8",
    rimIntensity: 1.35,
    rimPos: [-18, 14, -18],
    hemiSky: "#7a645a",
    hemiGround: "#140d0a",
    hemiIntensity: 0.76,
    craterGlowColor: "#ffaa38",
    craterGlowIntensity: 3.8,
    oceanDeep: "#120c0a",
    oceanShallow: "#241812",
    oceanSpec: "#ffcc70",
    foamOpacity: 0.0,
    waveAmp: 0.0,
    shoreCol: [0.30, 0.20, 0.15],
    forestLow: [0.10, 0.14, 0.12],
    forestHigh: [0.16, 0.20, 0.16],
    rockCol: [0.24, 0.18, 0.16],
    summitCol: [0.16, 0.12, 0.12],
    smokeColor: "#8c7a6b",
    smokeOpacity: 0.22,
    cloudColor: "#382928",
    cloudOpacity: 0.35,
    particleColor: "#ffbe5c",
    particleOpacity: 0.65,
    camStart: [-0.8, 3.4, 19.5],
    camVel: [0.18, 0.01, -0.40],
    lookAt: [0.0, 2.8, -11.0],
    lookVel: [0.0, 0.01, 0.0],
    exposure: 1.04,
  },
  salatiga_forest: {
    landscape: "java_guerrilla",
    skyTop: "#0e1d26",
    skyMid: "#2c454a",
    skyHorizon: "#8fa396",
    sunColor: "#e8ebd8",
    sunPos: [-26, 28, -88],
    sunSize: 0.036,
    fogColor: "#485c54",
    fogDensity: 0.0145,
    keyColor: "#d6e6d8",
    keyIntensity: 1.95,
    keyPos: [-22, 22, 14],
    rimColor: "#ff9a42",
    rimIntensity: 1.35,
    rimPos: [18, 10, -14],
    hemiSky: "#7a998e",
    hemiGround: "#162414",
    hemiIntensity: 0.82,
    craterGlowColor: "#ff7e29",
    craterGlowIntensity: 3.0,
    oceanDeep: "#14241a",
    oceanShallow: "#223828",
    oceanSpec: "#d4e6dc",
    foamOpacity: 0.0,
    waveAmp: 0.0,
    shoreCol: [0.34, 0.28, 0.20],
    forestLow: [0.09, 0.26, 0.13],
    forestHigh: [0.16, 0.38, 0.18],
    rockCol: [0.28, 0.30, 0.28],
    summitCol: [0.20, 0.22, 0.22],
    smokeColor: "#a8bab0",
    smokeOpacity: 0.38,
    cloudColor: "#9eb0a8",
    cloudOpacity: 0.70,
    particleColor: "#ffaa44",
    particleOpacity: 0.76,
    camStart: [-1.1, 3.4, 21.8],
    camVel: [0.22, 0.02, -0.52],
    lookAt: [0.0, 2.8, -11.0],
    lookVel: [0.0, 0.02, 0.0],
    exposure: 1.02,
  },
  yogya_1813_british: {
    landscape: "keraton_fortress",
    skyTop: "#1a1829",
    skyMid: "#5c3438",
    skyHorizon: "#df8a4e",
    sunColor: "#ffb866",
    sunPos: [-20, 18, -90],
    sunSize: 0.048,
    fogColor: "#8a5c4c",
    fogDensity: 0.0105,
    keyColor: "#ffc482",
    keyIntensity: 2.30,
    keyPos: [-18, 22, 16],
    rimColor: "#ff6e3a",
    rimIntensity: 1.25,
    rimPos: [20, 14, -22],
    hemiSky: "#c4846e",
    hemiGround: "#2e241c",
    hemiIntensity: 0.86,
    craterGlowColor: "#ff8838",
    craterGlowIntensity: 1.8,
    oceanDeep: "#241d1a",
    oceanShallow: "#40342c",
    oceanSpec: "#ffd294",
    foamOpacity: 0.0,
    waveAmp: 0.0,
    shoreCol: [0.58, 0.50, 0.40],
    forestLow: [0.14, 0.30, 0.16],
    forestHigh: [0.22, 0.40, 0.20],
    rockCol: [0.42, 0.36, 0.32],
    summitCol: [0.30, 0.24, 0.22],
    smokeColor: "#756058",
    smokeOpacity: 0.44,
    cloudColor: "#9c6d5c",
    cloudOpacity: 0.72,
    particleColor: "#ffba66",
    particleOpacity: 0.70,
    camStart: [-1.0, 3.6, 22.8],
    camVel: [0.22, -0.02, -0.48],
    lookAt: [0.0, 3.2, -10.5],
    lookVel: [0.0, 0.01, 0.0],
    exposure: 1.04,
  },
  java_plantation_1830: {
    landscape: "export_plantation",
    skyTop: "#1a5c94",
    skyMid: "#6aa8c9",
    skyHorizon: "#f2e1b6",
    sunColor: "#fff1bd",
    sunPos: [26, 28, -88],
    sunSize: 0.048,
    fogColor: "#cad6b8",
    fogDensity: 0.0085,
    keyColor: "#ffe9b0",
    keyIntensity: 2.50,
    keyPos: [26, 24, 14],
    rimColor: "#c9e8a8",
    rimIntensity: 1.05,
    rimPos: [-22, 16, -22],
    hemiSky: "#b8dff0",
    hemiGround: "#284a1e",
    hemiIntensity: 0.90,
    craterGlowColor: "#ffe08a",
    craterGlowIntensity: 0.0,
    oceanDeep: "#1f3d1c",
    oceanShallow: "#34612a",
    oceanSpec: "#fff4c9",
    foamOpacity: 0.0,
    waveAmp: 0.0,
    shoreCol: [0.56, 0.44, 0.28],
    forestLow: [0.14, 0.40, 0.16],
    forestHigh: [0.26, 0.56, 0.20],
    rockCol: [0.46, 0.38, 0.30],
    summitCol: [0.34, 0.28, 0.22],
    smokeColor: "#e6e0c8",
    smokeOpacity: 0.0,
    cloudColor: "#fff8e4",
    cloudOpacity: 0.74,
    particleColor: "#fff0b0",
    particleOpacity: 0.58,
    camStart: [-1.1, 3.6, 22.5],
    camVel: [0.24, -0.02, -0.52],
    lookAt: [0.0, 2.4, -12.0],
    lookVel: [0.0, 0.01, 0.0],
    exposure: 1.08,
  },
  dutch_boom_1850: {
    landscape: "dutch_railway",
    skyTop: "#1f5996",
    skyMid: "#70a6cf",
    skyHorizon: "#f2dec0",
    sunColor: "#fff0c4",
    sunPos: [24, 24, -90],
    sunSize: 0.048,
    fogColor: "#c8d4de",
    fogDensity: 0.0078,
    keyColor: "#ffe6b5",
    keyIntensity: 2.45,
    keyPos: [24, 24, 16],
    rimColor: "#a8d4f0",
    rimIntensity: 1.15,
    rimPos: [-22, 18, -20],
    hemiSky: "#b8daf2",
    hemiGround: "#2e3d4a",
    hemiIntensity: 0.90,
    craterGlowColor: "#ffd88a",
    craterGlowIntensity: 0.0,
    oceanDeep: "#143d59",
    oceanShallow: "#29749c",
    oceanSpec: "#fff5d4",
    foamOpacity: 0.0,
    waveAmp: 0.10,
    shoreCol: [0.52, 0.48, 0.44],
    forestLow: [0.20, 0.38, 0.22],
    forestHigh: [0.28, 0.48, 0.26],
    rockCol: [0.48, 0.36, 0.30],
    summitCol: [0.34, 0.26, 0.22],
    smokeColor: "#f2f4f7",
    smokeOpacity: 0.58,
    cloudColor: "#fff9ed",
    cloudOpacity: 0.76,
    particleColor: "#ffebad",
    particleOpacity: 0.50,
    camStart: [-1.2, 3.6, 22.2],
    camVel: [0.24, -0.02, -0.46],
    lookAt: [0.0, 3.0, -10.5],
    lookVel: [0.0, 0.01, 0.0],
    exposure: 1.08,
  },
  java_famine_1840: {
    landscape: "famine_fields",
    skyTop: "#423a32",
    skyMid: "#8c7a64",
    skyHorizon: "#dbcaa8",
    sunColor: "#fff0cc",
    sunPos: [16, 30, -88],
    sunSize: 0.052,
    fogColor: "#a8967c",
    fogDensity: 0.0125,
    keyColor: "#f0dbb4",
    keyIntensity: 2.25,
    keyPos: [18, 26, 12],
    rimColor: "#d6b888",
    rimIntensity: 0.95,
    rimPos: [-20, 14, -22],
    hemiSky: "#c4b298",
    hemiGround: "#3b3022",
    hemiIntensity: 0.85,
    craterGlowColor: "#ffcc80",
    craterGlowIntensity: 0.0,
    oceanDeep: "#3b3022",
    oceanShallow: "#63523c",
    oceanSpec: "#e8d6b8",
    foamOpacity: 0.0,
    waveAmp: 0.0,
    shoreCol: [0.64, 0.54, 0.38],
    forestLow: [0.36, 0.32, 0.22],
    forestHigh: [0.46, 0.40, 0.28],
    rockCol: [0.44, 0.38, 0.30],
    summitCol: [0.32, 0.28, 0.22],
    smokeColor: "#c4b298",
    smokeOpacity: 0.34,
    cloudColor: "#cfc0a8",
    cloudOpacity: 0.68,
    particleColor: "#e6d2b0",
    particleOpacity: 0.68,
    camStart: [-1.0, 3.4, 22.0],
    camVel: [0.22, 0.01, -0.48],
    lookAt: [0.0, 2.2, -10.0],
    lookVel: [0.0, 0.01, 0.0],
    exposure: 1.03,
  },
  multatuli_study: {
    landscape: "writer_study",
    skyTop: "#0a1020",
    skyMid: "#1c2840",
    skyHorizon: "#465878",
    sunColor: "#ffe49e",
    sunPos: [0, 18, -88],
    sunSize: 0.028,
    fogColor: "#241914",
    fogDensity: 0.0125,
    keyColor: "#ffc875",
    keyIntensity: 2.15,
    keyPos: [10, 18, 12],
    rimColor: "#78a4d6",
    rimIntensity: 1.25,
    rimPos: [-16, 16, -20],
    hemiSky: "#94847a",
    hemiGround: "#1c120d",
    hemiIntensity: 0.80,
    craterGlowColor: "#ffba4d",
    craterGlowIntensity: 3.6,
    oceanDeep: "#140e0a",
    oceanShallow: "#261a12",
    oceanSpec: "#ffd98a",
    foamOpacity: 0.0,
    waveAmp: 0.0,
    shoreCol: [0.32, 0.22, 0.16],
    forestLow: [0.16, 0.24, 0.18],
    forestHigh: [0.22, 0.30, 0.24],
    rockCol: [0.26, 0.20, 0.16],
    summitCol: [0.18, 0.14, 0.12],
    smokeColor: "#a89888",
    smokeOpacity: 0.0,
    cloudColor: "#384660",
    cloudOpacity: 0.38,
    particleColor: "#ffd884",
    particleOpacity: 0.65,
    camStart: [-0.8, 3.5, 19.6],
    camVel: [0.18, -0.01, -0.42],
    lookAt: [0.0, 2.9, -10.5],
    lookVel: [0.0, 0.01, 0.0],
    exposure: 1.05,
  },
  coffee_harbor_1900: {
    landscape: "colonial_pier",
    skyTop: "#0e1d36",
    skyMid: "#4d4c63",
    skyHorizon: "#e69e5c",
    sunColor: "#ffd27a",
    sunPos: [20, 14, -90],
    sunSize: 0.052,
    fogColor: "#8a6d5c",
    fogDensity: 0.0095,
    keyColor: "#ffc47a",
    keyIntensity: 2.25,
    keyPos: [20, 18, 12],
    rimColor: "#8cb8e0",
    rimIntensity: 1.15,
    rimPos: [-22, 16, -22],
    hemiSky: "#b8907c",
    hemiGround: "#1c222a",
    hemiIntensity: 0.84,
    craterGlowColor: "#ffc864",
    craterGlowIntensity: 1.8,
    oceanDeep: "#0b2238",
    oceanShallow: "#1c4b6e",
    oceanSpec: "#ffd894",
    foamOpacity: 0.0,
    waveAmp: 0.20,
    shoreCol: [0.46, 0.36, 0.26],
    forestLow: [0.16, 0.28, 0.18],
    forestHigh: [0.22, 0.36, 0.22],
    rockCol: [0.34, 0.30, 0.28],
    summitCol: [0.24, 0.22, 0.20],
    smokeColor: "#8c8280",
    smokeOpacity: 0.48,
    cloudColor: "#b88a72",
    cloudOpacity: 0.72,
    particleColor: "#ffda8c",
    particleOpacity: 0.60,
    camStart: [-1.1, 3.6, 22.6],
    camVel: [0.24, -0.02, -0.50],
    lookAt: [0.0, 2.5, -12.0],
    lookVel: [0.0, 0.01, 0.0],
    exposure: 1.05,
  },
};

/** Fast deterministic 2D fractal noise for natural volcanic ridges, gullies & islands. */
function hash2(ix: number, iz: number): number {
  const s = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function vnoise(x: number, z: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx);
  const uz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}

function fbm(x: number, z: number): number {
  let v = 0;
  let amp = 0.5;
  let freq = 1.0;
  for (let i = 0; i < 4; i++) {
    v += amp * (vnoise(x * freq, z * freq) * 2 - 1);
    freq *= 2.08;
    amp *= 0.48;
  }
  return v;
}

/** Sculpted Gunung Api Banda stratovolcano + Banda Besar & Pulau Neira flanking ridges. */
function terrainHeight(x: number, z: number): { h: number; ridgeMask: number; craterMask: number } {
  // 1. Main iconic stratovolcano: Gunung Api Banda centered at (0, -4)
  const dx = x - 0.0;
  const dz = z - -4.0;
  const r = Math.hypot(dx * 0.92, dz * 1.02);
  const ang = Math.atan2(dz, dx);

  // Authentic steep concave-to-convex stratovolcano profile (waterline cleanly at r ~ 6.9)
  const baseCone = 7.85 * Math.exp(-Math.pow(r / 3.75, 1.62));

  // Radial volcanic erosion gullies (barancos) carved into flanks
  const gullyHarmonic =
    Math.sin(ang * 7 + fbm(x * 0.22, z * 0.22) * 2.0) * 0.55 +
    Math.sin(ang * 13 - r * 0.55 + 1.2) * 0.30 +
    Math.cos(ang * 19 + r * 0.35) * 0.15;
  const flankWeight = Math.max(0, Math.min(1, (r - 0.85) / 2.2)) * Math.exp(-Math.pow(r / 6.2, 2));
  const gullies = gullyHarmonic * flankWeight * 1.16;

  // Sunken summit volcanic caldera depression
  const craterDepth = 1.15 * Math.exp(-Math.pow(r / 0.92, 2.2));
  const craterRim = 0.45 * Math.exp(-Math.pow((r - 1.02) / 0.36, 2));
  const craterMask = Math.exp(-Math.pow(r / 1.35, 2));

  const mainPeak = Math.max(-0.5, baseCone + gullies + craterRim - craterDepth);

  // 2. Left flanking volcanic island ridge: Banda Besar (Lonthor)
  const lx = (x + 10.8) / 5.4;
  const lz = (z + 2.6) / 4.2;
  const lr = Math.hypot(lx, lz);
  const leftRidge = Math.max(0, 3.35 * Math.exp(-Math.pow(lr, 1.85)) + fbm(x * 0.28 + 4, z * 0.28) * 0.62 * Math.exp(-lr * lr));

  // 3. Right coastal volcanic headland: Pulau Neira / Gunung Papenberg
  const rx = (x - 10.2) / 4.8;
  const rz = (z + 0.6) / 3.8;
  const rr = Math.hypot(rx, rz);
  const rightHeadland = Math.max(0, 2.75 * Math.exp(-Math.pow(rr, 1.85)) + fbm(x * 0.30 - 3, z * 0.30) * 0.52 * Math.exp(-rr * rr));

  // 4. Distant misty background island ridge behind volcano
  const bx = (x - 7.8) / 8.5;
  const bz = (z + 14.5) / 4.8;
  const br = Math.hypot(bx, bz);
  const backIsland = Math.max(0, 2.9 * Math.exp(-Math.pow(br, 1.9)) + fbm(x * 0.24, z * 0.24) * 0.45 * Math.exp(-br * br));

  const detail = fbm(x * 0.36, z * 0.36) * 0.22;
  const combined = Math.max(mainPeak, leftRidge, rightHeadland, backIsland);
  const h = combined > 0.08 ? combined + detail * Math.min(1, combined * 0.4) - 0.38 : -0.65;
  const ridgeMask = Math.max(0, Math.min(1, 0.5 + gullyHarmonic * 0.5));
  return { h, ridgeMask, craterMask };
}

/** Rolling 3D hills / limestone cliff ridges (for temples, inland battlefields, and riverbanks — NO volcano cone). */
function rollingHillsHeight(x: number, z: number, kind: "coastal_hills" | "inland_ridge" | "shipyard"): { h: number; ridgeMask: number } {
  const n1 = fbm(x * 0.14 + 3.1, z * 0.14 - 1.7);
  const n2 = fbm(x * 0.32 - 5.4, z * 0.28 + 2.3);
  if (kind === "coastal_hills") {
    // Semarang terraced green hills + limestone cave cliff backdrop (Sam Po Kong)
    const distZ = Math.max(0, -z - 1.5);
    const cliff = 3.8 * (1 - Math.exp(-distZ * 0.22)) + Math.sin(x * 0.22) * 0.65;
    const h = cliff + n1 * 1.45 + n2 * 0.45 - 0.15;
    return { h: Math.max(-0.2, h), ridgeMask: Math.max(0, Math.min(1, 0.5 + n2 * 0.6)) };
  }
  if (kind === "shipyard") {
    // Very low distant Yangtze riverbanks far behind the dusk water
    const farBank = Math.max(0, (-z - 11.0) * 0.22);
    const h = farBank + n1 * 0.85 * Math.min(1, farBank) - 0.45;
    return { h: Math.max(-0.8, h), ridgeMask: 0.4 };
  }
  // inland_ridge (battlefield): rugged low hills & distant ridge across the horizon
  const distZ = Math.max(0, -z + 1.0);
  const ridge = 3.1 * (1 - Math.exp(-distZ * 0.16)) + Math.cos(x * 0.18 + 0.8) * 0.75;
  const h = ridge + n1 * 1.35 + n2 * 0.5 - 0.35;
  return { h: Math.max(-0.4, h), ridgeMask: Math.max(0, Math.min(1, 0.5 + n2 * 0.7)) };
}

/** Procedural smooth radial soft-puff CanvasTexture for volumetric 3D smoke & clouds. */
function makeSoftPuffTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  g.addColorStop(0.0, "rgba(255,255,255,0.92)");
  g.addColorStop(0.35, "rgba(255,255,255,0.58)");
  g.addColorStop(0.72, "rgba(255,255,255,0.16)");
  g.addColorStop(1.0, "rgba(255,255,255,0.0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

/** Painterly multi-band toon gradient DataTexture (soft cel bands harmonizing with 2D Chibi art). */
function makePainterlyToonRamp(): THREE.DataTexture {
  // 16-texel stepped-yet-soft painterly light curve (rich shadows, bold midtone, luminous highlight)
  const ramp = [58, 62, 68, 86, 108, 122, 128, 148, 174, 186, 192, 214, 232, 242, 250, 255];
  const data = new Uint8Array(ramp.length * 4);
  for (let i = 0; i < ramp.length; i++) {
    data[i * 4 + 0] = ramp[i];
    data[i * 4 + 1] = ramp[i];
    data[i * 4 + 2] = ramp[i];
    data[i * 4 + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, ramp.length, 1, THREE.RGBAFormat);
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearFilter;
  tex.needsUpdate = true;
  return tex;
}

type CloudSpec = {
  sprite: THREE.Sprite;
  baseX: number;
  baseY: number;
  baseZ: number;
  speed: number;
  scaleX: number;
  scaleY: number;
  phase: number;
};

type PanturaCarSpec = {
  mesh: THREE.Group;
  laneX: number;
  baseZ: number;
  speed: number; // negative = going away (eastbound), positive = coming toward camera (westbound)
};

type Engine = {
  renderer: THREE.WebGLRenderer;
  glCanvas: HTMLCanvasElement;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  fog: THREE.FogExp2;
  skyMat: THREE.ShaderMaterial;
  keyLight: THREE.DirectionalLight;
  rimLight: THREE.DirectionalLight;
  hemiLight: THREE.HemisphereLight;
  craterLight: THREE.PointLight;
  terrainMesh: THREE.Mesh;
  terrainGeo: THREE.BufferGeometry;
  terrainHeights: Float32Array;
  terrainRidges: Float32Array;
  terrainCraters: Float32Array;
  terrainTheme: TerrainEnv | null;
  hillsMesh: THREE.Mesh;
  hillsGeo: THREE.BufferGeometry;
  hillsTheme: TerrainEnv | null;
  shipyardGroup: THREE.Group;
  canalGroup: THREE.Group;
  canalWallA: THREE.MeshToonMaterial;
  canalWallB: THREE.MeshToonMaterial;
  canalRoofMat: THREE.MeshToonMaterial;
  canalWinMat: THREE.MeshBasicMaterial;
  burningCityGroup: THREE.Group;
  sugarMillGroup: THREE.Group;
  palaceGroup: THREE.Group;
  jakartaGroup: THREE.Group;
  panturaGroup: THREE.Group;
  panturaCars: PanturaCarSpec[];
  mudRoadGroup: THREE.Group;
  postRoadGroup: THREE.Group;
  cadasCliffGroup: THREE.Group;
  beachInvasionGroup: THREE.Group;
  keratonGroup: THREE.Group;
  giyantiGroup: THREE.Group;
  chamberGroup: THREE.Group;
  guerrillaGroup: THREE.Group;
  fortressGroup: THREE.Group;
  plantationGroup: THREE.Group;
  dutchRailGroup: THREE.Group;
  dutchTrain: THREE.Group;
  famineGroup: THREE.Group;
  studyGroup: THREE.Group;
  pierGroup: THREE.Group;
  oceanMesh: THREE.Mesh;
  oceanGeo: THREE.PlaneGeometry;
  oceanBasePos: Float32Array;
  oceanMat: THREE.MeshPhongMaterial;
  foamRing: THREE.Mesh;
  foamMat: THREE.MeshBasicMaterial;
  smokeSprites: THREE.Sprite[];
  smokeMat: THREE.SpriteMaterial;
  clouds: CloudSpec[];
  cloudMat: THREE.SpriteMaterial;
  particles: THREE.Points;
  particleBase: Float32Array;
  particleMat: THREE.PointsMaterial;
};

let singletonEngine: Engine | null = null;
let webglFailed = false;

function getEngine(): Engine | null {
  if (webglFailed) return null;
  if (singletonEngine) return singletonEngine;

  try {
    const glCanvas = document.createElement("canvas");
    glCanvas.width = GL_W;
    glCanvas.height = GL_H;

    const renderer = new THREE.WebGLRenderer({
      canvas: glCanvas,
      antialias: true,
      alpha: false,
      preserveDrawingBuffer: true,
      powerPreference: "default",
    });
    renderer.setSize(GL_W, GL_H, false);
    renderer.setPixelRatio(1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    const fog = new THREE.FogExp2("#b8dce6", 0.011);
    scene.fog = fog;

    const camera = new THREE.PerspectiveCamera(38, GL_W / GL_H, 0.2, 220);

    // 1. Atmospheric 3D Sky Dome Shader with volumetric horizon scatter & glowing sun/moon disc
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      uniforms: {
        uTop: { value: new THREE.Color("#1f6fb2") },
        uMid: { value: new THREE.Color("#5bb2de") },
        uHorizon: { value: new THREE.Color("#e4f4f2") },
        uSunColor: { value: new THREE.Color("#fff4c2") },
        uSunDir: { value: new THREE.Vector3(0.35, 0.42, -0.85).normalize() },
        uSunSize: { value: 0.042 },
        uFlash: { value: 0.0 },
      },
      vertexShader: `
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(wp.xyz);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        uniform vec3 uTop;
        uniform vec3 uMid;
        uniform vec3 uHorizon;
        uniform vec3 uSunColor;
        uniform vec3 uSunDir;
        uniform float uSunSize;
        uniform float uFlash;
        varying vec3 vWorldDir;
        void main() {
          vec3 d = normalize(vWorldDir);
          float h = clamp(d.y * 1.45 + 0.05, 0.0, 1.0);
          vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.34, h));
          col = mix(col, uTop, smoothstep(0.28, 0.92, h));
          float sunDot = max(dot(d, normalize(uSunDir)), 0.0);
          // Warm Mie atmospheric halo + crisp glowing solar/lunar disc
          float halo = pow(sunDot, 14.0) * 0.42 + pow(sunDot, 120.0) * 0.55;
          float disc = smoothstep(1.0 - uSunSize * 0.06, 1.0 - uSunSize * 0.025, sunDot);
          col += uSunColor * (halo + disc * 1.15);
          col += vec3(0.75, 0.85, 1.0) * uFlash * 0.35;
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    const skyMesh = new THREE.Mesh(new THREE.SphereGeometry(130, 32, 20), skyMat);
    scene.add(skyMesh);

    // 2. Sculpted 3D Volcanic Mountain Terrain Mesh (Gunung Api Banda + Banda Besar + Pulau Neira)
    const segX = 128;
    const segZ = 96;
    const terrainGeo = new THREE.PlaneGeometry(46, 36, segX, segZ);
    terrainGeo.rotateX(-Math.PI / 2);
    terrainGeo.translate(0, 0, -5.5);

    const tPos = terrainGeo.attributes.position as THREE.BufferAttribute;
    const count = tPos.count;
    const terrainHeights = new Float32Array(count);
    const terrainRidges = new Float32Array(count);
    const terrainCraters = new Float32Array(count);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const x = tPos.getX(i);
      const z = tPos.getZ(i);
      const { h, ridgeMask, craterMask } = terrainHeight(x, z);
      tPos.setY(i, h);
      terrainHeights[i] = h;
      terrainRidges[i] = ridgeMask;
      terrainCraters[i] = craterMask;
    }
    terrainGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    terrainGeo.computeVertexNormals();

    const toonRamp = makePainterlyToonRamp();
    const terrainMat = new THREE.MeshToonMaterial({
      vertexColors: true,
      gradientMap: toonRamp,
    });
    const terrainMesh = new THREE.Mesh(terrainGeo, terrainMat);
    scene.add(terrainMesh);

    // 2b. Scene-adaptive 3D Rolling Hills / Limestone Cliff Mesh (used for temples, battlefields, riverbanks)
    const hillsGeo = new THREE.PlaneGeometry(54, 38, 96, 64);
    hillsGeo.rotateX(-Math.PI / 2);
    hillsGeo.translate(0, 0, -7.0);
    const hCount = (hillsGeo.attributes.position as THREE.BufferAttribute).count;
    hillsGeo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(hCount * 3), 3));
    const hillsMesh = new THREE.Mesh(hillsGeo, terrainMat);
    hillsMesh.visible = false;
    scene.add(hillsMesh);

    // 2c. 3D Decaying Ming Treasure Ship Hull Ribs & Pier Pilings (used ONLY in shipyard scenes)
    const shipyardGroup = new THREE.Group();
    const woodMat = new THREE.MeshToonMaterial({ color: "#3b2418", gradientMap: toonRamp });
    const darkWoodMat = new THREE.MeshToonMaterial({ color: "#26160e", gradientMap: toonRamp });
    // Giant curved hull ribs emerging from twilight river water
    for (let i = -3; i <= 3; i++) {
      const ribGeo = new THREE.TorusGeometry(2.6 - Math.abs(i) * 0.25, 0.16, 8, 18, Math.PI * 0.72);
      const rib = new THREE.Mesh(ribGeo, woodMat);
      rib.position.set(i * 1.55, 0.45, -3.2 + Math.abs(i) * 0.25);
      rib.rotation.y = Math.PI * 0.5;
      rib.rotation.z = -Math.PI * 0.36;
      shipyardGroup.add(rib);
    }
    // Broken tilted colossal mainmast
    const mastGeo = new THREE.CylinderGeometry(0.14, 0.26, 8.2, 10);
    const mast = new THREE.Mesh(mastGeo, darkWoodMat);
    mast.position.set(2.4, 3.1, -3.6);
    mast.rotation.z = -0.34;
    shipyardGroup.add(mast);
    // Weathered pier pilings
    for (const px of [-8.5, -6.8, 6.8, 8.6]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.25, 2.8, 8), darkWoodMat);
      post.position.set(px, 0.6, 2.2);
      shipyardGroup.add(post);
    }
    shipyardGroup.visible = false;
    scene.add(shipyardGroup);

    // 2d. 3D Dutch / Batavia Canal Corridor (3D stone quays, 14 stepped-gable houses, arched stone bridge)
    const canalGroup = new THREE.Group();
    const quayMat = new THREE.MeshToonMaterial({ color: "#6e6960", gradientMap: toonRamp });
    const canalWallA = new THREE.MeshToonMaterial({ color: "#b85a3a", gradientMap: toonRamp });
    const canalWallB = new THREE.MeshToonMaterial({ color: "#dfd0ae", gradientMap: toonRamp });
    const canalRoofMat = new THREE.MeshToonMaterial({ color: "#6e2c1e", gradientMap: toonRamp });
    const canalWinMat = new THREE.MeshBasicMaterial({ color: "#fff0b3" });

    for (const side of [-1, 1]) {
      const quay = new THREE.Mesh(new THREE.BoxGeometry(9.0, 1.3, 46), quayMat);
      quay.position.set(side * 8.1, 0.3, -4);
      canalGroup.add(quay);

      for (let i = 0; i < 7; i++) {
        const z = 8.5 - i * 4.9;
        const h = 3.8 + ((i * 3 + (side > 0 ? 1 : 0)) % 3) * 0.9;
        const w = 3.2;
        const d = 4.2;
        const mat = (i + (side > 0 ? 1 : 0)) % 2 === 0 ? canalWallA : canalWallB;
        const house = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
        house.position.set(side * 5.6, 0.95 + h / 2, z);
        canalGroup.add(house);
        // Stepped Dutch roof gable
        const roof = new THREE.Mesh(new THREE.ConeGeometry(2.55, 1.85, 4), canalRoofMat);
        roof.rotation.y = Math.PI / 4;
        roof.position.set(side * 5.6, 0.95 + h + 0.9, z);
        canalGroup.add(roof);
        // Warm glowing windows facing the canal
        for (let wy = 1.8; wy < h; wy += 1.45) {
          for (const wz of [-1.0, 1.0]) {
            const win = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.92), canalWinMat);
            win.position.set(side * (5.6 - 1.63), 0.95 + wy, z + wz);
            win.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2;
            canalGroup.add(win);
          }
        }
      }
    }
    // Stone canal bridge spanning across distant water
    const bridgeDeck = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.7, 2.6), quayMat);
    bridgeDeck.position.set(0, 1.45, -12.0);
    canalGroup.add(bridgeDeck);
    for (const bx of [-3.4, 3.4]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.8, 2.8), quayMat);
      pier.position.set(bx, 0.65, -12.0);
      canalGroup.add(pier);
    }
    canalGroup.visible = false;
    scene.add(canalGroup);

    // 2e. 3D Burning 1619 Jayakarta Harbour Town & Fortified Walls
    const burningCityGroup = new THREE.Group();
    const charMat = new THREE.MeshToonMaterial({ color: "#2b1c17", gradientMap: toonRamp });
    const glowMat = new THREE.MeshBasicMaterial({ color: "#ff7b24" });
    const fortWall = new THREE.Mesh(new THREE.BoxGeometry(26, 2.4, 2.8), charMat);
    fortWall.position.set(0, 1.0, -6.2);
    burningCityGroup.add(fortWall);
    const townSpecs: [number, number, number, number][] = [
      [-8.5, 4.2, -8.5, 3.2], [-4.8, 3.4, -7.8, 2.8], [-1.2, 5.2, -9.2, 3.6],
      [2.6, 3.8, -8.2, 3.0], [6.2, 4.8, -9.0, 3.4], [9.4, 3.2, -8.0, 2.6],
    ];
    for (const [tx, th, tz, tw] of townSpecs) {
      const bld = new THREE.Mesh(new THREE.BoxGeometry(tw, th, tw), charMat);
      bld.position.set(tx, th / 2 + 0.3, tz);
      burningCityGroup.add(bld);
      const rf = new THREE.Mesh(new THREE.ConeGeometry(tw * 0.72, 1.6, 4), charMat);
      rf.rotation.y = Math.PI / 4;
      rf.position.set(tx, th + 1.0, tz);
      burningCityGroup.add(rf);
      // Blazing firelight windows & flames
      const fl = new THREE.Mesh(new THREE.BoxGeometry(tw * 0.55, th * 0.38, 0.2), glowMat);
      fl.position.set(tx, th * 0.52 + 0.5, tz + tw / 2 + 0.05);
      burningCityGroup.add(fl);
    }
    burningCityGroup.visible = false;
    scene.add(burningCityGroup);

    // 2f. 3D Ciliwung Deforested Mudbanks, Tree Stumps & Colonial Brick Sugar Mill
    const sugarMillGroup = new THREE.Group();
    const mudMat = new THREE.MeshToonMaterial({ color: "#785d3d", gradientMap: toonRamp });
    const brickMat = new THREE.MeshToonMaterial({ color: "#9c452b", gradientMap: toonRamp });
    const millRoofMat = new THREE.MeshToonMaterial({ color: "#5e2518", gradientMap: toonRamp });
    const stumpMat = new THREE.MeshToonMaterial({ color: "#634124", gradientMap: toonRamp });
    const stumpTopMat = new THREE.MeshToonMaterial({ color: "#d4b483", gradientMap: toonRamp });

    // Muddy clay riverbanks flanking Ciliwung channel
    for (const side of [-1, 1]) {
      const bank = new THREE.Mesh(new THREE.BoxGeometry(14, 1.1, 44), mudMat);
      bank.position.set(side * 10.2, 0.25, -4);
      sugarMillGroup.add(bank);
    }
    // Colonial Brick Sugar Mill + Tall Smoking Chimney Stack on right bank
    const millMain = new THREE.Mesh(new THREE.BoxGeometry(5.8, 3.6, 5.2), brickMat);
    millMain.position.set(5.8, 2.5, -7.8);
    sugarMillGroup.add(millMain);
    const millRoof = new THREE.Mesh(new THREE.ConeGeometry(4.4, 2.0, 4), millRoofMat);
    millRoof.rotation.y = Math.PI / 4;
    millRoof.position.set(5.8, 5.3, -7.8);
    sugarMillGroup.add(millRoof);
    const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.78, 8.8, 12), brickMat);
    chimney.position.set(7.4, 4.9, -9.0);
    sugarMillGroup.add(chimney);
    // Scattered 3D cut tree stumps on deforested banks
    const stumpCoords: [number, number][] = [
      [-4.6, 2.5], [-6.8, -1.5], [-5.2, -5.8], [-8.0, -9.5], [-4.5, -12.0],
      [4.4, 3.0], [6.5, -0.8], [4.8, -3.5], [7.8, 1.2], [-6.2, 6.2],
    ];
    for (const [sx, sz] of stumpCoords) {
      const st = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.48, 0.9, 9), stumpMat);
      st.position.set(sx, 1.15, sz);
      sugarMillGroup.add(st);
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.08, 9), stumpTopMat);
      top.position.set(sx, 1.62, sz);
      sugarMillGroup.add(top);
    }
    sugarMillGroup.visible = false;
    scene.add(sugarMillGroup);

    // 2g. 3D White Neoclassical Palace of Weltevreden (Higher Ground Southern Quarter)
    const palaceGroup = new THREE.Group();
    const plasterMat = new THREE.MeshToonMaterial({ color: "#f4efe3", gradientMap: toonRamp });
    const trimMat = new THREE.MeshToonMaterial({ color: "#dcd3be", gradientMap: toonRamp });
    const domeMat = new THREE.MeshToonMaterial({ color: "#687c74", gradientMap: toonRamp });
    const palaceWinMat = new THREE.MeshBasicMaterial({ color: "#ffe99e" });

    // Elevated continuous green meadow lawn stretching seamlessly from Weltevreden palace down to foreground ground
    const lawn = new THREE.Mesh(new THREE.BoxGeometry(68, 4.2, 58), new THREE.MeshToonMaterial({ color: "#3d7a36", gradientMap: toonRamp }));
    lawn.position.set(0, -0.45, -2.0);
    palaceGroup.add(lawn);
    // Main neoclassical palace wing
    const palBody = new THREE.Mesh(new THREE.BoxGeometry(15.2, 4.2, 5.4), plasterMat);
    palBody.position.set(0, 3.7, -12.2);
    palaceGroup.add(palBody);
    // 8 Classical Greek/Neoclassical portico columns
    for (let i = 0; i < 8; i++) {
      const cx = -5.6 + i * 1.6;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.23, 4.0, 10), trimMat);
      col.position.set(cx, 3.6, -9.2);
      palaceGroup.add(col);
    }
    // Grand classical pediment & dome cupola
    const ped = new THREE.Mesh(new THREE.ConeGeometry(5.6, 1.9, 4), trimMat);
    ped.rotation.y = Math.PI / 4;
    ped.scale.set(1.5, 1, 0.65);
    ped.position.set(0, 6.7, -10.8);
    palaceGroup.add(ped);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1.7, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2), domeMat);
    dome.position.set(0, 7.2, -12.2);
    palaceGroup.add(dome);
    for (let i = -3; i <= 3; i++) {
      const pw = new THREE.Mesh(new THREE.PlaneGeometry(0.75, 1.4), palaceWinMat);
      pw.position.set(i * 1.85, 3.9, -9.46);
      palaceGroup.add(pw);
    }
    palaceGroup.visible = false;
    scene.add(palaceGroup);

    // 2h. 3D Modern Flooded Jakarta Skyline (Sudirman/Thamrin Skyscrapers + Iconic 3D MONAS!)
    const jakartaGroup = new THREE.Group();
    const towerMatA = new THREE.MeshToonMaterial({ color: "#1d2e45", gradientMap: toonRamp });
    const towerMatB = new THREE.MeshToonMaterial({ color: "#283f5c", gradientMap: toonRamp });
    const concreteMat = new THREE.MeshToonMaterial({ color: "#3d4652", gradientMap: toonRamp });
    const winLitMat = new THREE.MeshBasicMaterial({ color: "#ffe382" });
    const monasMarble = new THREE.MeshToonMaterial({ color: "#f2eee4", gradientMap: toonRamp });
    const monasGold = new THREE.MeshBasicMaterial({ color: "#ffd238" });

    // Flooded urban canal concrete embankments
    for (const side of [-1, 1]) {
      const emb = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.9, 42), concreteMat);
      emb.position.set(side * 8.4, 0.15, -4);
      jakartaGroup.add(emb);
    }
    // 14 Modern Jakarta Glass Skyscrapers flanking left and right
    const jktTowers: [number, number, number, number, number][] = [
      [-10.2, 8.2, -15.5, 3.0, 2.8], [-6.8, 10.8, -13.0, 2.8, 2.6], [-4.8, 6.8, -9.5, 2.4, 2.4],
      [-7.6, 5.4, -6.0, 2.6, 2.4], [-11.4, 6.4, -10.5, 2.8, 2.8], [-5.4, 9.2, -17.5, 2.6, 2.6],
      [-9.0, 7.6, -19.5, 3.0, 2.6],
      [10.2, 8.6, -15.0, 3.0, 2.8], [6.6, 11.4, -13.5, 2.8, 2.6], [4.9, 7.2, -9.2, 2.4, 2.4],
      [7.8, 5.8, -5.8, 2.6, 2.4], [11.2, 6.6, -10.0, 2.8, 2.8], [5.4, 9.0, -17.8, 2.6, 2.6],
      [9.2, 7.4, -19.5, 3.0, 2.6],
    ];
    jktTowers.forEach(([tx, th, tz, tw, td], idx) => {
      const tMesh = new THREE.Mesh(new THREE.BoxGeometry(tw, th, td), idx % 2 === 0 ? towerMatA : towerMatB);
      tMesh.position.set(tx, th / 2 + 0.1, tz);
      jakartaGroup.add(tMesh);
      // Glowing office window bands
      for (let wy = 1.4; wy < th - 0.6; wy += 1.25) {
        const band = new THREE.Mesh(new THREE.PlaneGeometry(tw * 0.72, 0.36), winLitMat);
        band.position.set(tx, wy + 0.1, tz + td / 2 + 0.04);
        jakartaGroup.add(band);
      }
    });
    // Iconic 3D MONAS (Monumen Nasional) dead-center on the skyline!
    const monasZ = -14.5;
    const monasBase = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.2, 3.8), monasMarble);
    monasBase.position.set(0, 0.6, monasZ);
    jakartaGroup.add(monasBase);
    const monasCup = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 0.85, 1.3, 4), monasMarble);
    monasCup.rotation.y = Math.PI / 4;
    monasCup.position.set(0, 1.85, monasZ);
    jakartaGroup.add(monasCup);
    const monasShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.62, 6.8, 4), monasMarble);
    monasShaft.rotation.y = Math.PI / 4;
    monasShaft.position.set(0, 5.7, monasZ);
    jakartaGroup.add(monasShaft);
    const monasTop = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.35, 1.05), monasMarble);
    monasTop.position.set(0, 9.2, monasZ);
    jakartaGroup.add(monasTop);
    const monasFlame = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.55, 8), monasGold);
    monasFlame.position.set(0, 10.1, monasZ);
    jakartaGroup.add(monasFlame);

    jakartaGroup.visible = false;
    scene.add(jakartaGroup);

    // 2i. 3D Modern Indonesian Pantura Mudik Dual-Carriageway Highway (Overhead Gantry, Streetlamps & Animated Cars!)
    const panturaGroup = new THREE.Group();
    const panturaCars: PanturaCarSpec[] = [];
    const vergeMat = new THREE.MeshToonMaterial({ color: "#2d5c2b", gradientMap: toonRamp });
    const asphaltMat = new THREE.MeshToonMaterial({ color: "#282e38", gradientMap: toonRamp });
    const medianMat = new THREE.MeshToonMaterial({ color: "#8e949c", gradientMap: toonRamp });
    const laneWhiteMat = new THREE.MeshBasicMaterial({ color: "#f2efe4" });
    const steelMat = new THREE.MeshToonMaterial({ color: "#55606e", gradientMap: toonRamp });
    const signGreenMat = new THREE.MeshToonMaterial({ color: "#0f7545", gradientMap: toonRamp });
    const lampGlowMat = new THREE.MeshBasicMaterial({ color: "#ffe07d" });
    const headLightMat = new THREE.MeshBasicMaterial({ color: "#fff8cc" });
    const tailLightMat = new THREE.MeshBasicMaterial({ color: "#ff3329" });
    const carMats = [
      new THREE.MeshToonMaterial({ color: "#c9382e", gradientMap: toonRamp }),
      new THREE.MeshToonMaterial({ color: "#e8ecf2", gradientMap: toonRamp }),
      new THREE.MeshToonMaterial({ color: "#2b5280", gradientMap: toonRamp }),
      new THREE.MeshToonMaterial({ color: "#3d444f", gradientMap: toonRamp }),
      new THREE.MeshToonMaterial({ color: "#d98c2b", gradientMap: toonRamp }),
    ];

    // Deep continuous green Java roadside verge (extends z=-46..+36 so ZERO sky gap!)
    const panturaGround = new THREE.Mesh(new THREE.BoxGeometry(76, 4.0, 86), vergeMat);
    panturaGround.position.set(0, -2.0, -4);
    panturaGroup.add(panturaGround);
    // Wide 4-lane asphalt Pantura highway
    const panturaRoad = new THREE.Mesh(new THREE.BoxGeometry(11.8, 0.25, 86), asphaltMat);
    panturaRoad.position.set(0, 0.05, -4);
    panturaGroup.add(panturaRoad);
    // Concrete center median + side guardrails
    const median = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.55, 86), medianMat);
    median.position.set(0, 0.32, -4);
    panturaGroup.add(median);
    for (const gx of [-6.0, 6.0]) {
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.45, 86), medianMat);
      rail.position.set(gx, 0.35, -4);
      panturaGroup.add(rail);
    }
    // Crisp white lane dashes down both carriageways
    for (let dz = -36; dz <= 22; dz += 3.4) {
      for (const lx of [-3.0, 3.0]) {
        const dash = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 1.5), laneWhiteMat);
        dash.position.set(lx, 0.20, dz);
        panturaGroup.add(dash);
      }
    }
    // Overhead green Indonesian Pantura Highway Gantry Sign Portal at z = -12
    for (const px of [-6.4, 6.4]) {
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 6.6, 8), steelMat);
      pillar.position.set(px, 3.3, -12.0);
      panturaGroup.add(pillar);
    }
    const truss = new THREE.Mesh(new THREE.BoxGeometry(13.4, 0.48, 0.52), steelMat);
    truss.position.set(0, 6.3, -12.0);
    panturaGroup.add(truss);
    for (const sx of [-2.9, 2.9]) {
      const board = new THREE.Mesh(new THREE.BoxGeometry(4.6, 1.9, 0.22), signGreenMat);
      board.position.set(sx, 6.35, -11.75);
      panturaGroup.add(board);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.22, 0.26), laneWhiteMat);
      stripe.position.set(sx, 6.72, -11.72);
      panturaGroup.add(stripe);
      const stripe2 = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.16, 0.26), laneWhiteMat);
      stripe2.position.set(sx, 6.20, -11.72);
      panturaGroup.add(stripe2);
    }
    // Outer shoulder highway streetlamps curving inward (keeps central Pantura highway & gantry sign 100% unobstructed!)
    for (let lz = -28; lz <= 8; lz += 9.0) {
      for (const side of [-1, 1]) {
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.13, 5.4, 8), steelMat);
        pole.position.set(side * 6.45, 2.8, lz);
        panturaGroup.add(pole);
        const arm = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.12, 0.12), steelMat);
        arm.position.set(side * 5.65, 5.45, lz);
        panturaGroup.add(arm);
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), lampGlowMat);
        bulb.position.set(side * 4.85, 5.32, lz);
        panturaGroup.add(bulb);
      }
    }
    // Flanking tropical Javanese trees & roadside houses along Pantura shoulders
    const treeTrunkMat = new THREE.MeshToonMaterial({ color: "#4f341c", gradientMap: toonRamp });
    const treeLeafA = new THREE.MeshToonMaterial({ color: "#204d24", gradientMap: toonRamp });
    const treeLeafB = new THREE.MeshToonMaterial({ color: "#2d692c", gradientMap: toonRamp });
    for (let tz = -30; tz <= 16; tz += 5.5) {
      for (const side of [-1, 1]) {
        const tx = side * (9.2 + ((Math.abs(tz) * 1.7) % 4.5));
        const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.28, 2.2, 7), treeTrunkMat);
        tr.position.set(tx, 1.1, tz);
        panturaGroup.add(tr);
        const cr = new THREE.Mesh(new THREE.SphereGeometry(1.75 + (Math.abs(tz) % 2) * 0.4, 9, 8), side > 0 ? treeLeafA : treeLeafB);
        cr.position.set(tx, 3.0, tz);
        panturaGroup.add(cr);
      }
    }
    // 14 Animated 3D Mudik Cars & Buses streaming smoothly in both directions!
    const carConfigs: [number, number, number, boolean][] = [
      [-1.8, -32, 4.2, false], [-4.3, -22, 3.4, true], [-1.8, -12, 4.4, false],
      [-4.3, -2, 3.6, false], [-1.8, 8, 4.0, false], [-4.3, 14, 3.2, true], [-1.8, -42, 4.2, false],
      [1.8, -28, -4.3, false], [4.3, -18, -3.5, true], [1.8, -8, -4.1, false],
      [4.3, 2, -3.3, false], [1.8, 12, -4.5, false], [4.3, -36, -3.4, true], [1.8, -18, -4.0, false],
    ];
    carConfigs.forEach(([laneX, baseZ, speed, isBus], idx) => {
      const g = new THREE.Group();
      const len = isBus ? 3.2 : 1.75;
      const h = isBus ? 1.45 : 0.72;
      const w = isBus ? 1.12 : 0.96;
      const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, len), carMats[idx % carMats.length]);
      body.position.y = h / 2 + 0.22;
      g.add(body);
      if (!isBus) {
        const cab = new THREE.Mesh(new THREE.BoxGeometry(w * 0.84, 0.48, len * 0.56), carMats[idx % carMats.length]);
        cab.position.set(0, h + 0.40, 0);
        g.add(cab);
      }
      // Facing camera (speed > 0) shows bright headlights at +len/2; going away (speed < 0) shows red taillights at +len/2!
      const lMat = speed > 0 ? headLightMat : tailLightMat;
      for (const lx of [-w * 0.34, w * 0.34]) {
        const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), lMat);
        lamp.position.set(lx, 0.55, len / 2 + 0.04);
        g.add(lamp);
      }
      g.position.set(laneX, 0.1, baseZ);
      panturaGroup.add(g);
      panturaCars.push({ mesh: g, laneX, baseZ, speed });
    });
    panturaGroup.visible = false;
    scene.add(panturaGroup);

    // 2j. 3D 1808 Broken Muddy Jungle Road (Pre-Daendels Impassable Track)
    const mudRoadGroup = new THREE.Group();
    const jungleFloorMat = new THREE.MeshToonMaterial({ color: "#2a4a22", gradientMap: toonRamp });
    const deepMudMat = new THREE.MeshToonMaterial({ color: "#5e4328", gradientMap: toonRamp });
    const rutMat = new THREE.MeshToonMaterial({ color: "#422e1a", gradientMap: toonRamp });
    const puddleMat = new THREE.MeshPhongMaterial({ color: "#5c7075", specular: "#e8f2ed", shininess: 95 });
    const mudBase = new THREE.Mesh(new THREE.BoxGeometry(76, 4.0, 86), jungleFloorMat);
    mudBase.position.set(0, -2.0, -4);
    mudRoadGroup.add(mudBase);
    // Smoothly curved, overlapping muddy rutted cart track + organic mud ruts & puddles
    for (let mz = -34; mz <= 22; mz += 2.0) {
      const wobble = Math.sin(mz * 0.15) * 1.35;
      const slope = Math.cos(mz * 0.15) * 1.35 * 0.15;
      const yaw = Math.atan(slope);
      const seg = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.22, 3.2), deepMudMat);
      seg.position.set(wobble, 0.05, mz);
      seg.rotation.y = yaw;
      mudRoadGroup.add(seg);
      for (const rx of [-1.45, 1.45]) {
        const rut = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.27, 2.9), rutMat);
        rut.position.set(wobble + rx, 0.12, mz);
        rut.rotation.y = yaw;
        mudRoadGroup.add(rut);
      }
      if (Math.abs(mz) % 6 < 2.0) {
        const pud = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 0.06, 14), puddleMat);
        pud.scale.set(1.25, 1, 1.65);
        pud.position.set(wobble + (mz % 4 === 0 ? -0.55 : 0.65), 0.18, mz);
        mudRoadGroup.add(pud);
      }
    }
    // Fallen mud-soaked log obstructing part of the track
    const fallenLog = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 5.2, 10), treeTrunkMat);
    fallenLog.rotation.z = Math.PI / 2 - 0.06;
    fallenLog.rotation.y = 0.28;
    fallenLog.position.set(-1.6, 0.45, -7.5);
    mudRoadGroup.add(fallenLog);
    // Dense towering Javanese jungle canopy walls choking both sides of the muddy track
    for (let jz = -30; jz <= 14; jz += 3.8) {
      for (const side of [-1, 1]) {
        const jx = side * (6.6 + ((Math.abs(jz * 1.9) % 5.5)));
        const h = 3.2 + (Math.abs(jz) % 3) * 1.1;
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, h, 7), treeTrunkMat);
        trunk.position.set(jx, h / 2, jz);
        mudRoadGroup.add(trunk);
        const foliage = new THREE.Mesh(new THREE.SphereGeometry(2.35 + (Math.abs(jz) % 2) * 0.65, 9, 8), side < 0 ? treeLeafA : treeLeafB);
        foliage.position.set(jx, h + 1.2, jz);
        mudRoadGroup.add(foliage);
      }
    }
    mudRoadGroup.visible = false;
    scene.add(mudRoadGroup);

    // 2k. 3D 1808 De Groote Postweg Construction Corridor (Straight Gravel Road + White PAAL Milestones)
    const postRoadGroup = new THREE.Group();
    const postGrassMat = new THREE.MeshToonMaterial({ color: "#4d7a34", gradientMap: toonRamp });
    const gravelMat = new THREE.MeshToonMaterial({ color: "#b8905a", gradientMap: toonRamp });
    const gravelEdgeMat = new THREE.MeshToonMaterial({ color: "#8a683c", gradientMap: toonRamp });
    const paalWhiteMat = new THREE.MeshToonMaterial({ color: "#f4efe2", gradientMap: toonRamp });
    const paalCapMat = new THREE.MeshToonMaterial({ color: "#202428", gradientMap: toonRamp });
    const boulderMat = new THREE.MeshToonMaterial({ color: "#6e685f", gradientMap: toonRamp });

    const postBase = new THREE.Mesh(new THREE.BoxGeometry(76, 4.0, 86), postGrassMat);
    postBase.position.set(0, -2.0, -4);
    postRoadGroup.add(postBase);
    // Broad straight colonial Postweg gravel roadbed stretching cleanly into horizon
    const postBed = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.24, 86), gravelMat);
    postBed.position.set(0, 0.06, -4);
    postRoadGroup.add(postBed);
    for (const sx of [-4.6, 4.6]) {
      const ditch = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.16, 86), gravelEdgeMat);
      ditch.position.set(sx, 0.04, -4);
      postRoadGroup.add(ditch);
    }
    // Iconic Dutch colonial PAAL stone milestones + crushed stone heaps + roadside tamarind shade trees
    for (let pz = -26; pz <= 14; pz += 8.0) {
      for (const side of [-1, 1]) {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.46, 1.35, 0.46), paalWhiteMat);
        post.position.set(side * 5.1, 0.72, pz);
        postRoadGroup.add(post);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.28, 0.50), paalCapMat);
        cap.position.set(side * 5.1, 1.48, pz);
        postRoadGroup.add(cap);
        // Roadside shade tree behind milestones
        const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.30, 2.8, 7), treeTrunkMat);
        tr.position.set(side * 8.2, 1.4, pz - 2.0);
        postRoadGroup.add(tr);
        const cr = new THREE.Mesh(new THREE.SphereGeometry(2.1, 9, 8), treeLeafB);
        cr.position.set(side * 8.2, 3.6, pz - 2.0);
        postRoadGroup.add(cr);
      }
      // Crushed rock mounds waiting to be laid by workers
      const heap = new THREE.Mesh(new THREE.DodecahedronGeometry(0.75, 0), boulderMat);
      heap.scale.set(1.4, 0.72, 1.2);
      heap.position.set(pz % 16 === 0 ? -3.4 : 3.5, 0.42, pz + 3.0);
      postRoadGroup.add(heap);
    }
    postRoadGroup.visible = false;
    scene.add(postRoadGroup);

    // 2l. 3D Towering Sheer Solid-Rock Cliff Face of CADAS PANGERAN (Sumedang Gorge!)
    const cadasCliffGroup = new THREE.Group();
    const valleyFloorMat = new THREE.MeshToonMaterial({ color: "#1d3820", gradientMap: toonRamp });
    const ledgeMat = new THREE.MeshToonMaterial({ color: "#8c775c", gradientMap: toonRamp });
    const cliffRockA = new THREE.MeshToonMaterial({ color: "#4e5156", gradientMap: toonRamp });
    const cliffRockB = new THREE.MeshToonMaterial({ color: "#3d4045", gradientMap: toonRamp });
    const cliffRockC = new THREE.MeshToonMaterial({ color: "#615b52", gradientMap: toonRamp });
    const parapetMat = new THREE.MeshToonMaterial({ color: "#6e6960", gradientMap: toonRamp });

    // Deep continuous Javanese ravine valley floor far below left side (ZERO sky gap!)
    const ravineBase = new THREE.Mesh(new THREE.BoxGeometry(110, 4.0, 108), valleyFloorMat);
    ravineBase.position.set(-14, -4.5, -10);
    cadasCliffGroup.add(ravineBase);
    // Layered distant Sumedang misty mountain ridges spanning the entire left horizon!
    for (let vz = -38; vz <= 12; vz += 6.5) {
      const vHill = new THREE.Mesh(new THREE.ConeGeometry(8.2, 7.6 + (Math.abs(vz) % 3) * 1.6, 8), treeLeafA);
      vHill.position.set(-16.0 - (Math.abs(vz) % 5) * 1.1, 0.8, vz);
      cadasCliffGroup.add(vHill);
    }
    // Distant bend cliff wall sealing the vanishing point so Cadas Pangeran curves around solid rock!
    const farBendCliff = new THREE.Mesh(new THREE.BoxGeometry(14.0, 14.5, 8.0), cliffRockB);
    farBendCliff.position.set(-1.2, 6.2, -31.0);
    farBendCliff.rotation.y = 0.28;
    cadasCliffGroup.add(farBendCliff);
    const farBendCanopy = new THREE.Mesh(new THREE.SphereGeometry(5.8, 10, 8), treeLeafA);
    farBendCanopy.position.set(-1.0, 13.8, -30.5);
    cadasCliffGroup.add(farBendCanopy);
    // Narrow carved mountain ledge highway cut into the side of Cadas Pangeran (x=-3.8..+4.2)
    const ledgeRoad = new THREE.Mesh(new THREE.BoxGeometry(8.6, 5.0, 86), ledgeMat);
    ledgeRoad.position.set(0.4, -2.35, -4);
    cadasCliffGroup.add(ledgeRoad);
    // Low rough stone parapet blocks guarding the plunging ravine drop-off along left edge (x = -3.7)
    for (let rz = -26; rz <= 16; rz += 3.2) {
      const blk = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.72, 1.8), parapetMat);
      blk.position.set(-3.65, 0.50, rz);
      cadasCliffGroup.add(blk);
    }
    // IMMENSE SHEER TOWERING SOLID-ROCK BASALT CLIFF WALL rising steeply on the right (x = +3.6..+18, y = 0..14)!
    const cliffBlocks: [number, number, number, number, number, number, number][] = [
      // [x, y, z, w, h, d, matIdx]
      [7.4, 5.5, 10.0, 7.6, 12.2, 6.4, 0],
      [6.8, 6.2, 4.2, 6.8, 13.6, 6.2, 1],
      [7.6, 6.8, -1.8, 8.0, 14.8, 6.6, 2],
      [6.6, 6.0, -7.8, 6.8, 13.2, 6.2, 0],
      [7.8, 6.6, -14.0, 8.2, 14.4, 6.8, 1],
      [7.0, 5.8, -20.5, 7.4, 12.8, 7.0, 2],
      [7.6, 5.2, -27.0, 8.6, 11.6, 7.2, 0],
      // Jagged protruding rock strata ledges jutting dramatically toward the carved road
      [4.5, 2.8, 6.8, 2.2, 4.2, 3.6, 2],
      [4.2, 5.2, 1.2, 2.4, 5.6, 3.8, 0],
      [4.6, 3.4, -4.6, 2.2, 4.8, 3.4, 1],
      [4.1, 6.0, -10.6, 2.6, 5.8, 4.0, 2],
      [4.5, 3.8, -16.8, 2.4, 5.2, 3.8, 0],
      // Deep solid rock backdrop sealing the entire right flank
      [14.2, 6.5, -8.0, 9.0, 16.0, 52.0, 1],
    ];
    const cliffMats = [cliffRockA, cliffRockB, cliffRockC];
    for (const [cx, cy, cz, cw, ch, cd, mIdx] of cliffBlocks) {
      const crag = new THREE.Mesh(new THREE.BoxGeometry(cw, ch, cd), cliffMats[mIdx]);
      crag.position.set(cx, cy, cz);
      crag.rotation.z = (mIdx - 1) * 0.04;
      cadasCliffGroup.add(crag);
    }
    // Lush tropical Sumedang jungle trees & vines crowning the very top rim of the sheer rock cliff!
    for (let fz = -24; fz <= 12; fz += 4.8) {
      const bush = new THREE.Mesh(new THREE.SphereGeometry(2.6 + (Math.abs(fz) % 2) * 0.7, 9, 8), fz % 2 === 0 ? treeLeafA : treeLeafB);
      bush.position.set(5.4 + (Math.abs(fz) % 3) * 0.6, 12.4 + (Math.abs(fz) % 2) * 0.8, fz);
      cadasCliffGroup.add(bush);
    }
    // Freshly chiseled basalt rock rubble boulders piled along the foot of the cliff wall
    for (let bz = -16; bz <= 12; bz += 3.6) {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.68 + (Math.abs(bz) % 2) * 0.25, 0), cliffRockC);
      rock.position.set(3.2 + (bz % 2) * 0.35, 0.45, bz);
      cadasCliffGroup.add(rock);
    }
    cadasCliffGroup.visible = false;
    scene.add(cadasCliffGroup);

    // 2m. 3D 1811 British Royal Navy Invasion Coast of Java (Coastal Battery Wall + Offshore Warships!)
    const beachInvasionGroup = new THREE.Group();
    const sandMat = new THREE.MeshToonMaterial({ color: "#b89f72", gradientMap: toonRamp });
    const batteryMat = new THREE.MeshToonMaterial({ color: "#756d60", gradientMap: toonRamp });
    const warshipHullMat = new THREE.MeshToonMaterial({ color: "#2b2019", gradientMap: toonRamp });
    const warshipSailMat = new THREE.MeshToonMaterial({ color: "#e6dcc5", gradientMap: toonRamp });
    const pennantMat = new THREE.MeshBasicMaterial({ color: "#c92626" });

    // Foreground coastal sandbar & Dutch fortification parapet extending toward camera (z = +8..+34)
    const beachBank = new THREE.Mesh(new THREE.BoxGeometry(64, 2.2, 28), sandMat);
    beachBank.position.set(0, -0.65, 21.0);
    beachInvasionGroup.add(beachBank);
    const battWall = new THREE.Mesh(new THREE.BoxGeometry(28, 1.45, 1.8), batteryMat);
    battWall.position.set(0, 0.85, 8.8);
    beachInvasionGroup.add(battWall);
    // Merlons along the Dutch coastal stone parapet
    for (let mx = -10; mx <= 10; mx += 4.0) {
      const merl = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.72, 1.9), batteryMat);
      merl.position.set(mx, 1.85, 8.8);
      beachInvasionGroup.add(merl);
    }
    // 5 Silhouette 3D Royal Navy Warships anchored offshore across the smoky Java Sea!
    const ships1811: [number, number, number][] = [
      [-9.5, -13.5, 1.05], [-3.8, -17.5, 1.15], [2.4, -14.5, 1.25], [8.8, -16.0, 1.0], [13.5, -21.0, 0.9],
    ];
    for (const [sx, sz, sc] of ships1811) {
      const sh = new THREE.Group();
      const hull = new THREE.Mesh(new THREE.BoxGeometry(4.2, 1.35, 1.5), warshipHullMat);
      hull.position.y = 0.55;
      sh.add(hull);
      for (const mx of [-1.1, 0.2, 1.35]) {
        const mh = mx === 0.2 ? 4.8 : 3.7;
        const mst = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.11, mh, 6), warshipHullMat);
        mst.position.set(mx, mh / 2 + 0.9, 0);
        sh.add(mst);
        const sl = new THREE.Mesh(new THREE.BoxGeometry(1.15, mh * 0.56, 0.14), warshipSailMat);
        sl.position.set(mx, mh * 0.56 + 1.0, 0.15);
        sh.add(sl);
      }
      const pen = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.25, 0.08), pennantMat);
      pen.position.set(0.6, 5.55, 0);
      sh.add(pen);
      sh.position.set(sx, 0.0, sz);
      sh.scale.setScalar(sc);
      sh.rotation.y = sx < 0 ? 0.22 : -0.22;
      beachInvasionGroup.add(sh);
    }
    beachInvasionGroup.visible = false;
    scene.add(beachInvasionGroup);

    // 2n. 3D Grand Javanese Keraton Mataram Courtyard (Joglo Pendopo + Twin Sacred Waringin Kurung!)
    const keratonGroup = new THREE.Group();
    const alunFloorMat = new THREE.MeshToonMaterial({ color: "#b89c70", gradientMap: toonRamp });
    const plinthStoneMat = new THREE.MeshToonMaterial({ color: "#cfc6b2", gradientMap: toonRamp });
    const teakMat = new THREE.MeshToonMaterial({ color: "#592e16", gradientMap: toonRamp });
    const goldTrimMat = new THREE.MeshToonMaterial({ color: "#e8b838", gradientMap: toonRamp });
    const jogloTileMat = new THREE.MeshToonMaterial({ color: "#9e3322", gradientMap: toonRamp });
    const jogloTopMat = new THREE.MeshToonMaterial({ color: "#bd422a", gradientMap: toonRamp });
    const lanternMat = new THREE.MeshBasicMaterial({ color: "#ffe28a" });

    // Wide continuous royal Alun-Alun courtyard floor (z=-46..+36 -> ZERO sky gap!)
    const keratonBase = new THREE.Mesh(new THREE.BoxGeometry(80, 4.0, 86), alunFloorMat);
    keratonBase.position.set(0, -2.0, -4);
    keratonGroup.add(keratonBase);
    // Low royal courtyard compound perimeter wall in the far distance
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(44, 3.2, 1.4), plinthStoneMat);
    backWall.position.set(0, 1.6, -24.0);
    keratonGroup.add(backWall);
    // Elevated Joglo Pendopo Stone Plinth
    const jogloPlinth = new THREE.Mesh(new THREE.BoxGeometry(16.8, 1.15, 11.0), plinthStoneMat);
    jogloPlinth.position.set(0, 0.55, -13.0);
    keratonGroup.add(jogloPlinth);
    // 4 Grand Inner Soko Guru Pillars + 6 Outer Teak Pillars with Golden Royal Bands
    const pillarCoords: [number, number][] = [
      [-3.2, -10.5], [3.2, -10.5], [-3.2, -15.5], [3.2, -15.5],
      [-6.8, -8.5], [-2.2, -8.5], [2.2, -8.5], [6.8, -8.5], [-6.8, -14.5], [6.8, -14.5],
    ];
    for (const [px, pz] of pillarCoords) {
      const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 4.2, 8), teakMat);
      pil.position.set(px, 3.1, pz);
      keratonGroup.add(pil);
      const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.36, 8), goldTrimMat);
      ring.position.set(px, 4.85, pz);
      keratonGroup.add(ring);
    }
    // Warm hanging palace lanterns inside Pendopo
    for (const lx of [-4.4, 0, 4.4]) {
      const lnt = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), lanternMat);
      lnt.position.set(lx, 4.15, -9.2);
      keratonGroup.add(lnt);
    }
    // Iconic 2-Tiered Javanese JOGLO Roof (Flaring lower skirt + Soaring central Brunjung pyramid + Golden Mustaka!)
    const jogloLower = new THREE.Mesh(new THREE.ConeGeometry(12.2, 2.7, 4), jogloTileMat);
    jogloLower.rotation.y = Math.PI / 4;
    jogloLower.scale.set(1.08, 1.0, 0.85);
    jogloLower.position.set(0, 6.45, -13.0);
    keratonGroup.add(jogloLower);
    const jogloUpper = new THREE.Mesh(new THREE.ConeGeometry(5.8, 5.0, 4), jogloTopMat);
    jogloUpper.rotation.y = Math.PI / 4;
    jogloUpper.position.set(0, 9.65, -13.0);
    keratonGroup.add(jogloUpper);
    const mustaka = new THREE.Mesh(new THREE.OctahedronGeometry(0.65, 0), goldTrimMat);
    mustaka.position.set(0, 12.45, -13.0);
    keratonGroup.add(mustaka);
    // Twin Sacred Waringin Kurung (Royal Banyan Trees inside white stone square kurungan enclosures!)
    for (const side of [-1, 1]) {
      const wx = side * 9.8;
      const wz = -2.2;
      const kurung = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.1, 3.8), plinthStoneMat);
      kurung.position.set(wx, 0.55, wz);
      keratonGroup.add(kurung);
      const wTrunk = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.72, 3.4, 8), teakMat);
      wTrunk.position.set(wx, 2.6, wz);
      keratonGroup.add(wTrunk);
      const wCanopy = new THREE.Mesh(new THREE.SphereGeometry(2.85, 10, 9), treeLeafA);
      wCanopy.scale.set(1.25, 0.88, 1.15);
      wCanopy.position.set(wx, 5.2, wz);
      keratonGroup.add(wCanopy);
    }
    keratonGroup.visible = false;
    scene.add(keratonGroup);

    // 2o. 3D Desa Giyanti Diplomatic Treaty Pavilion (Carved Pendopo + Monumental Map Treaty Table!)
    const giyantiGroup = new THREE.Group();
    const darkFloorMat = new THREE.MeshToonMaterial({ color: "#4d311d", gradientMap: toonRamp });
    const tableWoodMat = new THREE.MeshToonMaterial({ color: "#3d2010", gradientMap: toonRamp });
    const velvetMat = new THREE.MeshToonMaterial({ color: "#7a181c", gradientMap: toonRamp });
    const mapScrollMat = new THREE.MeshBasicMaterial({ color: "#f5e3b0" });
    const giyantiFloor = new THREE.Mesh(new THREE.BoxGeometry(74, 4.0, 82), darkFloorMat);
    giyantiFloor.position.set(0, -2.0, -4);
    giyantiGroup.add(giyantiFloor);
    // Grand Javanese Pendopo teak colonnade + overhead carved roof beam framing the diplomatic hall
    for (const [gx, gz] of [[-7.2, 2.0], [7.2, 2.0], [-7.2, -7.0], [7.2, -7.0], [-7.2, -16.0], [7.2, -16.0]]) {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 9.2, 8), teakMat);
      col.position.set(gx, 4.6, gz);
      giyantiGroup.add(col);
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.45, 8), goldTrimMat);
      band.position.set(gx, 8.2, gz);
      giyantiGroup.add(band);
    }
    const beamTop = new THREE.Mesh(new THREE.BoxGeometry(17.0, 1.0, 1.2), teakMat);
    beamTop.position.set(0, 8.8, -7.0);
    giyantiGroup.add(beamTop);
    const beamGold = new THREE.Mesh(new THREE.BoxGeometry(16.6, 0.25, 1.3), goldTrimMat);
    beamGold.position.set(0, 8.25, -7.0);
    giyantiGroup.add(beamGold);
    // Warm hanging Keraton chandelier lamps illuminating the treaty table!
    for (const lx of [-3.6, 0, 3.6]) {
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.6, 6), goldTrimMat);
      cord.position.set(lx, 7.1, -6.8);
      giyantiGroup.add(cord);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.50, 12, 10), lanternMat);
      lamp.position.set(lx, 5.6, -6.8);
      giyantiGroup.add(lamp);
    }
    // Centerpiece 3D Monumental Diplomatic Treaty Table + Velvet Runner + Glowing Mataram Map Parchment!
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.45, 4.6), tableWoodMat);
    tableTop.position.set(0, 2.3, -7.2);
    giyantiGroup.add(tableTop);
    const runner = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.10, 3.6), velvetMat);
    runner.position.set(0, 2.55, -7.2);
    giyantiGroup.add(runner);
    const mapParch = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.08, 2.4), mapScrollMat);
    mapParch.position.set(0, 2.62, -7.2);
    giyantiGroup.add(mapParch);
    for (const [lx, lz] of [[-4.1, -5.3], [4.1, -5.3], [-4.1, -9.1], [4.1, -9.1]]) {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.45, 2.3, 0.45), tableWoodMat);
      leg.position.set(lx, 1.15, lz);
      giyantiGroup.add(leg);
    }
    giyantiGroup.visible = false;
    scene.add(giyantiGroup);

    // 2p. 3D 1749 Candlelit Royal Inner Chamber of Pakubuwono II (Carved Gebyok & Crimson Royal Dais)
    const chamberGroup = new THREE.Group();
    const chamberFloorMat = new THREE.MeshToonMaterial({ color: "#2b1912", gradientMap: toonRamp });
    const gebyokMat = new THREE.MeshToonMaterial({ color: "#3d2115", gradientMap: toonRamp });
    const canopyMat = new THREE.MeshToonMaterial({ color: "#691418", gradientMap: toonRamp });
    const chamberFloor = new THREE.Mesh(new THREE.BoxGeometry(70, 4.0, 80), chamberFloorMat);
    chamberFloor.position.set(0, -2.0, -4);
    chamberGroup.add(chamberFloor);
    // Towering carved wooden Javanese Gebyok back palace wall with golden ornamental moldings
    const gebyokBack = new THREE.Mesh(new THREE.BoxGeometry(28, 12.5, 1.4), gebyokMat);
    gebyokBack.position.set(0, 6.2, -15.5);
    chamberGroup.add(gebyokBack);
    for (let gx = -10; gx <= 10; gx += 4.0) {
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.55, 11.5, 1.8), teakMat);
      pil.position.set(gx, 5.8, -14.8);
      chamberGroup.add(pil);
      const goldMold = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.4, 1.9), goldTrimMat);
      goldMold.position.set(gx, 8.6, -14.8);
      chamberGroup.add(goldMold);
    }
    // Solemn Royal Sickbed Dais & Velvet Canopy (Peraduan Pakubuwono II)
    const dais = new THREE.Mesh(new THREE.BoxGeometry(10.0, 1.2, 5.2), teakMat);
    dais.position.set(0, 0.6, -11.4);
    chamberGroup.add(dais);
    const bedBody = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.0, 3.6), canopyMat);
    bedBody.position.set(0, 1.7, -11.4);
    chamberGroup.add(bedBody);
    const canopyTop = new THREE.Mesh(new THREE.BoxGeometry(8.0, 0.7, 4.2), canopyMat);
    canopyTop.position.set(0, 6.8, -11.4);
    chamberGroup.add(canopyTop);
    const canopyTrim = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.24, 4.4), goldTrimMat);
    canopyTrim.position.set(0, 6.4, -11.4);
    chamberGroup.add(canopyTrim);
    for (const [cx, cz] of [[-3.7, -9.5], [3.7, -9.5], [-3.7, -13.3], [3.7, -13.3]]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.20, 5.8, 8), goldTrimMat);
      post.position.set(cx, 3.9, cz);
      chamberGroup.add(post);
    }
    // Tall flickering royal brass oil-lamp stands flanking the chamber
    for (const fx of [-6.4, 6.4]) {
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.35, 3.4, 8), goldTrimMat);
      stand.position.set(fx, 1.7, -7.8);
      chamberGroup.add(stand);
      const flame = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8), lanternMat);
      flame.position.set(fx, 3.7, -7.8);
      chamberGroup.add(flame);
    }
    chamberGroup.visible = false;
    scene.add(chamberGroup);

    // 2q. 3D 1757 Misty Central Java Teak Guerrilla Woods (Raden Mas Said / Salatiga Foothills)
    const guerrillaGroup = new THREE.Group();
    const mossFloorMat = new THREE.MeshToonMaterial({ color: "#1f381c", gradientMap: toonRamp });
    const trailDirtMat = new THREE.MeshToonMaterial({ color: "#4f3c26", gradientMap: toonRamp });
    const teakBarkMat = new THREE.MeshToonMaterial({ color: "#4a3320", gradientMap: toonRamp });
    const fireCoreMat = new THREE.MeshBasicMaterial({ color: "#ff8c24" });
    const guerFloor = new THREE.Mesh(new THREE.BoxGeometry(84, 4.0, 88), mossFloorMat);
    guerFloor.position.set(0, -2.0, -4);
    guerrillaGroup.add(guerFloor);
    const forestTrail = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.16, 82), trailDirtMat);
    forestTrail.position.set(0, 0.04, -4);
    guerrillaGroup.add(forestTrail);
    // Distant misty Central Java hills behind the teak forest
    for (const [hx, hr, hh, hz] of [[-11, 9, 7.5, -26], [0, 11, 8.8, -30], [12, 9.5, 7.2, -25]]) {
      const hill = new THREE.Mesh(new THREE.ConeGeometry(hr, hh, 8), treeLeafA);
      hill.position.set(hx, hh * 0.42, hz);
      guerrillaGroup.add(hill);
    }
    // 24 Towering Straight Javanese Teak (Jati) Trunks & Lush Overarching Forest Canopy!
    for (let fz = -24; fz <= 12; fz += 4.5) {
      for (const side of [-1, 1]) {
        for (const tier of [0, 1]) {
          const tx = side * (4.6 + tier * 4.4 + ((Math.abs(fz) * 1.3 + tier) % 2.2));
          const th = 7.5 + ((Math.abs(fz) + tier * 2) % 3) * 1.4;
          const trk = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.36, th, 7), teakBarkMat);
          trk.position.set(tx, th / 2, fz - tier * 1.8);
          guerrillaGroup.add(trk);
          const crn = new THREE.Mesh(new THREE.SphereGeometry(2.6 + (tier * 0.6), 9, 8), tier === 0 ? treeLeafA : treeLeafB);
          crn.position.set(tx, th + 0.8, fz - tier * 1.8);
          guerrillaGroup.add(crn);
        }
      }
    }
    // Authentic layered guerrilla campfire (crossed charred firewood logs + inner crimson/orange/yellow flames)
    const logMat = new THREE.MeshToonMaterial({ color: "#2b190e", gradientMap: toonRamp });
    const innerFireMat = new THREE.MeshBasicMaterial({ color: "#ffe169" });
    const outerFireMat = new THREE.MeshBasicMaterial({ color: "#e8531a" });
    for (const ang of [-0.5, 0.5]) {
      const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 1.8, 7), logMat);
      lg.rotation.z = Math.PI / 2;
      lg.rotation.y = ang;
      lg.position.set(2.4, 0.20, -10.5);
      guerrillaGroup.add(lg);
    }
    const campOuter = new THREE.Mesh(new THREE.DodecahedronGeometry(0.62, 0), outerFireMat);
    campOuter.scale.set(1.0, 1.45, 1.0);
    campOuter.position.set(2.4, 0.72, -10.5);
    guerrillaGroup.add(campOuter);
    const campGlow = new THREE.Mesh(new THREE.DodecahedronGeometry(0.38, 0), innerFireMat);
    campGlow.scale.set(0.9, 1.5, 0.9);
    campGlow.position.set(2.4, 0.80, -10.35);
    guerrillaGroup.add(campGlow);
    guerrillaGroup.visible = false;
    scene.add(guerrillaGroup);

    // 2r. 3D 1813 Keraton Yogyakarta Fortified Beteng Baluwarti & Plengkung Arched Gatehouse (Raffles!)
    const fortressGroup = new THREE.Group();
    const fortGroundMat = new THREE.MeshToonMaterial({ color: "#8c765a", gradientMap: toonRamp });
    const betengWhiteMat = new THREE.MeshToonMaterial({ color: "#ebe4d4", gradientMap: toonRamp });
    const betengShadowMat = new THREE.MeshToonMaterial({ color: "#cfc6b4", gradientMap: toonRamp });
    const archDarkMat = new THREE.MeshBasicMaterial({ color: "#1c1714" });
    const redFlagMat = new THREE.MeshBasicMaterial({ color: "#c92626" });

    const fortFloor = new THREE.Mesh(new THREE.BoxGeometry(80, 4.0, 86), fortGroundMat);
    fortFloor.position.set(0, -2.0, -4);
    fortressGroup.add(fortFloor);
    // Thick white-washed Keraton Yogyakarta Beteng Baluwarti fortress wall spanning left & right!
    for (const side of [-1, 1]) {
      const wall = new THREE.Mesh(new THREE.BoxGeometry(14.5, 4.4, 2.4), betengWhiteMat);
      wall.position.set(side * 10.6, 2.2, -10.5);
      fortressGroup.add(wall);
      // Corner bastion turret + British red pennant
      const bastion = new THREE.Mesh(new THREE.BoxGeometry(4.2, 5.4, 3.6), betengShadowMat);
      bastion.position.set(side * 10.2, 2.7, -9.8);
      fortressGroup.add(bastion);
      const mastB = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.10, 3.4, 6), teakMat);
      mastB.position.set(side * 10.2, 6.8, -9.8);
      fortressGroup.add(mastB);
      const flgB = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.9, 0.08), redFlagMat);
      flgB.position.set(side * 10.2 + 0.8, 7.9, -9.8);
      fortressGroup.add(flgB);
    }
    // Centerpiece Iconic Yogyakarta PLENGKUNG Arched Gatehouse + Tiered Terracotta Javanese Roof!
    const gateBody = new THREE.Mesh(new THREE.BoxGeometry(7.2, 5.8, 3.6), betengWhiteMat);
    gateBody.position.set(0, 2.9, -10.2);
    fortressGroup.add(gateBody);
    const archHole = new THREE.Mesh(new THREE.BoxGeometry(2.8, 3.2, 3.8), archDarkMat);
    archHole.position.set(0, 1.6, -10.2);
    fortressGroup.add(archHole);
    const gateRoofLow = new THREE.Mesh(new THREE.ConeGeometry(5.6, 2.0, 4), jogloTileMat);
    gateRoofLow.rotation.y = Math.PI / 4;
    gateRoofLow.position.set(0, 6.7, -10.2);
    fortressGroup.add(gateRoofLow);
    const gateRoofHigh = new THREE.Mesh(new THREE.ConeGeometry(3.2, 2.4, 4), jogloTopMat);
    gateRoofHigh.rotation.y = Math.PI / 4;
    gateRoofHigh.position.set(0, 8.6, -10.2);
    fortressGroup.add(gateRoofHigh);
    // Merlon crenellations crowning the white Beteng walls
    for (let mx = -14; mx <= 14; mx += 2.6) {
      if (Math.abs(mx) < 4.2) continue;
      const mrl = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.95, 2.5), betengShadowMat);
      mrl.position.set(mx, 4.85, -10.5);
      fortressGroup.add(mrl);
    }
    fortressGroup.visible = false;
    scene.add(fortressGroup);

    // 2s. 3D 1830 Javanese Export Plantation (Coffee Bushes with Red Berries, Sugarcane & Indigo Rows + Gudang Kopi!)
    const plantationGroup = new THREE.Group();
    const soilTerraceMat = new THREE.MeshToonMaterial({ color: "#4f6b2c", gradientMap: toonRamp });
    const dirtPathMat = new THREE.MeshToonMaterial({ color: "#8c6a42", gradientMap: toonRamp });
    const coffeeBushMat = new THREE.MeshToonMaterial({ color: "#1d5724", gradientMap: toonRamp });
    const coffeeCherryMat = new THREE.MeshBasicMaterial({ color: "#d42c24" });
    const caneMat = new THREE.MeshToonMaterial({ color: "#6ea838", gradientMap: toonRamp });
    const indigoMat = new THREE.MeshToonMaterial({ color: "#214d63", gradientMap: toonRamp });
    const warehouseWallMat = new THREE.MeshToonMaterial({ color: "#ebe2cf", gradientMap: toonRamp });

    const plantBase = new THREE.Mesh(new THREE.BoxGeometry(84, 4.0, 88), soilTerraceMat);
    plantBase.position.set(0, -2.0, -4);
    plantationGroup.add(plantBase);
    const plantPath = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.20, 86), dirtPathMat);
    plantPath.position.set(0, 0.05, -4);
    plantationGroup.add(plantPath);
    // Left flank: neat rows of dark-green coffee shrubs dotted with bright red coffee cherries!
    for (let rz = -22; rz <= 14; rz += 3.6) {
      for (const rx of [-5.2, -8.4, -11.6]) {
        const bush = new THREE.Mesh(new THREE.SphereGeometry(1.15, 8, 7), coffeeBushMat);
        bush.scale.set(1.1, 0.9, 1.1);
        bush.position.set(rx, 0.95, rz);
        plantationGroup.add(bush);
        for (const [bx, by, bz] of [[-0.4, 0.4, 0.85], [0.45, 0.2, 0.88], [0.0, 0.75, 0.65]]) {
          const cherry = new THREE.Mesh(new THREE.SphereGeometry(0.16, 6, 5), coffeeCherryMat);
          cherry.position.set(rx + bx, 0.95 + by, rz + bz);
          plantationGroup.add(cherry);
        }
      }
      // Right flank: tall sugarcane stalks & deep blue-green indigo shrubs!
      for (const rx of [5.2, 8.2]) {
        for (const ox of [-0.5, 0.0, 0.5]) {
          const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 3.2 + (Math.abs(rz) % 2) * 0.6, 6), caneMat);
          stalk.position.set(rx + ox, 1.6, rz);
          plantationGroup.add(stalk);
        }
      }
      const ind = new THREE.Mesh(new THREE.SphereGeometry(1.2, 8, 7), indigoMat);
      ind.position.set(11.4, 1.0, rz);
      plantationGroup.add(ind);
    }
    // Mid-background Dutch colonial brick-and-plaster Gudang Kopi (Export Coffee Warehouse)
    const whBody = new THREE.Mesh(new THREE.BoxGeometry(11.5, 4.0, 6.2), warehouseWallMat);
    whBody.position.set(0, 2.0, -16.5);
    plantationGroup.add(whBody);
    const whRoof = new THREE.Mesh(new THREE.ConeGeometry(8.6, 2.8, 4), jogloTileMat);
    whRoof.rotation.y = Math.PI / 4;
    whRoof.scale.set(1.1, 1.0, 0.72);
    whRoof.position.set(0, 5.4, -16.5);
    plantationGroup.add(whRoof);
    for (const dx of [-3.2, 0, 3.2]) {
      const door = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.5, 0.25), teakMat);
      door.position.set(dx, 1.25, -13.35);
      plantationGroup.add(door);
    }
    plantationGroup.visible = false;
    scene.add(plantationGroup);

    // 2t. 3D 1850s Wealthy Industrial Netherlands (Golden Canal Houses, Red-Brick Railway Viaduct & Animated Steam Train!)
    const dutchRailGroup = new THREE.Group();
    const dutchBrickA = new THREE.MeshToonMaterial({ color: "#9c412c", gradientMap: toonRamp });
    const dutchBrickB = new THREE.MeshToonMaterial({ color: "#d6c096", gradientMap: toonRamp });
    const viaductMat = new THREE.MeshToonMaterial({ color: "#8c3c2b", gradientMap: toonRamp });
    const trainBlackMat = new THREE.MeshToonMaterial({ color: "#1d2228", gradientMap: toonRamp });
    const trainBrassMat = new THREE.MeshToonMaterial({ color: "#e8b838", gradientMap: toonRamp });
    const coachMat = new THREE.MeshToonMaterial({ color: "#2b5234", gradientMap: toonRamp });

    // Stone canal quays + prosperous 19th-century Dutch brick merchant houses flanking both banks
    for (const side of [-1, 1]) {
      const qy = new THREE.Mesh(new THREE.BoxGeometry(10.0, 1.4, 52), quayMat);
      qy.position.set(side * 9.2, 0.25, -4);
      dutchRailGroup.add(qy);
      for (let i = 0; i < 6; i++) {
        const hz = 10.0 - i * 5.2;
        const hh = 4.6 + ((i * 2 + (side > 0 ? 1 : 0)) % 3) * 1.1;
        const hs = new THREE.Mesh(new THREE.BoxGeometry(3.6, hh, 4.4), i % 2 === 0 ? dutchBrickA : dutchBrickB);
        hs.position.set(side * 6.8, 0.95 + hh / 2, hz);
        dutchRailGroup.add(hs);
        const rf = new THREE.Mesh(new THREE.ConeGeometry(2.8, 2.0, 4), canalRoofMat);
        rf.rotation.y = Math.PI / 4;
        rf.position.set(side * 6.8, 0.95 + hh + 0.95, hz);
        dutchRailGroup.add(rf);
      }
    }
    // Monumental 1850s Dutch Red-Brick Arched Railway Viaduct spanning across the canal!
    const vDeck = new THREE.Mesh(new THREE.BoxGeometry(24.0, 0.95, 2.4), viaductMat);
    vDeck.position.set(0, 4.3, -10.5);
    dutchRailGroup.add(vDeck);
    for (const vx of [-8.0, -4.0, 0.0, 4.0, 8.0]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(1.2, 4.4, 2.5), viaductMat);
      pier.position.set(vx, 2.0, -10.5);
      dutchRailGroup.add(pier);
    }
    // Animated 3D 1850s Steam Locomotive + 2 Passenger Coaches gliding across the viaduct!
    const dutchTrain = new THREE.Group();
    const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 2.8, 10), trainBlackMat);
    boiler.rotation.z = Math.PI / 2;
    boiler.position.set(2.2, 5.45, -10.5);
    dutchTrain.add(boiler);
    const funnel = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.18, 1.35, 8), trainBrassMat);
    funnel.position.set(3.1, 6.45, -10.5);
    dutchTrain.add(funnel);
    const cab = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.6, 1.3), trainBlackMat);
    cab.position.set(0.6, 5.75, -10.5);
    dutchTrain.add(cab);
    for (const cx of [-2.0, -5.0]) {
      const coach = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.45, 1.3), coachMat);
      coach.position.set(cx, 5.65, -10.5);
      dutchTrain.add(coach);
      const cw = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.45, 1.36), lanternMat);
      cw.position.set(cx, 5.85, -10.5);
      dutchTrain.add(cw);
    }
    dutchRailGroup.add(dutchTrain);
    dutchRailGroup.visible = false;
    scene.add(dutchRailGroup);

    // 2u. 3D 1840s Parched, Abandoned Javanese Rice Paddies (Cirebon, Demak & Grobogan Famine!)
    const famineGroup = new THREE.Group();
    const parchedMat = new THREE.MeshToonMaterial({ color: "#9c8560", gradientMap: toonRamp });
    const crackMat = new THREE.MeshToonMaterial({ color: "#52412b", gradientMap: toonRamp });
    const deadWoodMat = new THREE.MeshToonMaterial({ color: "#4d3c2b", gradientMap: toonRamp });
    const thatchMat = new THREE.MeshToonMaterial({ color: "#786446", gradientMap: toonRamp });

    const famBase = new THREE.Mesh(new THREE.BoxGeometry(84, 4.0, 88), parchedMat);
    famBase.position.set(0, -2.0, -4);
    famineGroup.add(famBase);
    // Dry cracked earthen rice-paddy bunds (pematang sawah kering) receding across the barren plain
    for (let fz = -26; fz <= 18; fz += 5.5) {
      const bund = new THREE.Mesh(new THREE.BoxGeometry(36, 0.35, 0.65), crackMat);
      bund.position.set(0, 0.14, fz);
      famineGroup.add(bund);
    }
    for (const fx of [-9.0, -3.0, 3.0, 9.0]) {
      const crossB = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.32, 54), crackMat);
      crossB.position.set(fx, 0.12, -6);
      famineGroup.add(crossB);
    }
    // Bare gnarled dead trees + crumbling empty thatched village huts on the parched horizon
    for (const [tx, tz, sc] of [[-7.2, -8.5, 1.1], [7.8, -6.0, 1.0], [-4.8, -16.5, 0.9], [5.4, -14.0, 1.15]]) {
      const dt = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.34, 4.6 * sc, 6), deadWoodMat);
      dt.position.set(tx, 2.2 * sc, tz);
      dt.rotation.z = tx < 0 ? 0.12 : -0.14;
      famineGroup.add(dt);
      for (const ang of [-0.7, 0.65]) {
        const br = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 2.2 * sc, 5), deadWoodMat);
        br.position.set(tx + ang * 0.9, 3.8 * sc, tz);
        br.rotation.z = ang;
        famineGroup.add(br);
      }
    }
    for (const [hx, hz] of [[-5.6, -12.0], [6.2, -11.5]]) {
      const hutW = new THREE.Mesh(new THREE.BoxGeometry(3.0, 1.8, 2.6), deadWoodMat);
      hutW.position.set(hx, 0.9, hz);
      famineGroup.add(hutW);
      const hutR = new THREE.Mesh(new THREE.ConeGeometry(2.6, 1.7, 4), thatchMat);
      hutR.rotation.y = Math.PI / 4;
      hutR.rotation.z = 0.08;
      hutR.position.set(hx, 2.5, hz);
      famineGroup.add(hutR);
    }
    famineGroup.visible = false;
    scene.add(famineGroup);

    // 2v. 3D 1860 Candlelit European Writer's Study (Eduard Douwes Dekker / Multatuli!)
    const studyGroup = new THREE.Group();
    const studyWoodMat = new THREE.MeshToonMaterial({ color: "#362014", gradientMap: toonRamp });
    const studyWallMat = new THREE.MeshToonMaterial({ color: "#261710", gradientMap: toonRamp });
    const winNightMat = new THREE.MeshBasicMaterial({ color: "#253b63" });
    const bookColors = [
      new THREE.MeshToonMaterial({ color: "#8c1f24", gradientMap: toonRamp }),
      new THREE.MeshToonMaterial({ color: "#1d4a30", gradientMap: toonRamp }),
      new THREE.MeshToonMaterial({ color: "#1d355e", gradientMap: toonRamp }),
      new THREE.MeshToonMaterial({ color: "#b88228", gradientMap: toonRamp }),
    ];

    const studyFloor = new THREE.Mesh(new THREE.BoxGeometry(72, 4.0, 82), studyWoodMat);
    studyFloor.position.set(0, -2.0, -4);
    studyGroup.add(studyFloor);
    // Back wood-paneled study wall flanking a tall arched twilight European window!
    for (const side of [-1, 1]) {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(11.0, 13.0, 1.4), studyWallMat);
      panel.position.set(side * 8.2, 6.2, -14.5);
      studyGroup.add(panel);
      // Tall 3D Floor-to-Ceiling Bookshelves packed with colorful leather-bound books!
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(6.4, 9.6, 1.4), studyWoodMat);
      shelf.position.set(side * 6.8, 4.8, -13.4);
      studyGroup.add(shelf);
      for (let sy = 1.4; sy <= 8.2; sy += 1.65) {
        for (let bx = -2.4; bx <= 2.4; bx += 0.96) {
          const bk = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.15, 0.9), bookColors[Math.abs(Math.round(sy * 3 + bx * 5)) % bookColors.length]);
          bk.position.set(side * 6.8 + bx, sy, -12.6);
          studyGroup.add(bk);
        }
      }
    }
    // Tall Twilight Window behind Multatuli's Desk
    const winPane = new THREE.Mesh(new THREE.BoxGeometry(5.6, 8.8, 0.4), winNightMat);
    winPane.position.set(0, 5.8, -14.6);
    studyGroup.add(winPane);
    const winMullV = new THREE.Mesh(new THREE.BoxGeometry(0.28, 8.8, 0.6), studyWoodMat);
    winMullV.position.set(0, 5.8, -14.3);
    studyGroup.add(winMullV);
    for (const wy of [4.2, 7.2]) {
      const winMullH = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.28, 0.6), studyWoodMat);
      winMullH.position.set(0, wy, -14.3);
      studyGroup.add(winMullH);
    }
    // Grand Carved Writer's Desk + Warm Brass Desk Lamp + Manuscript Pages
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.45, 3.8), studyWoodMat);
    deskTop.position.set(0, 2.35, -7.8);
    studyGroup.add(deskTop);
    for (const dx of [-3.2, 3.2]) {
      const dPed = new THREE.Mesh(new THREE.BoxGeometry(1.4, 2.35, 3.4), studyWallMat);
      dPed.position.set(dx, 1.15, -7.8);
      studyGroup.add(dPed);
    }
    const pages = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.14, 1.8), mapScrollMat);
    pages.position.set(-0.6, 2.65, -7.6);
    studyGroup.add(pages);
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.34, 1.3, 8), goldTrimMat);
    lampBase.position.set(2.4, 3.1, -7.6);
    studyGroup.add(lampBase);
    const lampBulb = new THREE.Mesh(new THREE.SphereGeometry(0.46, 10, 8), lanternMat);
    lampBulb.position.set(2.4, 3.9, -7.6);
    studyGroup.add(lampBulb);
    studyGroup.visible = false;
    scene.add(studyGroup);

    // 2w. 3D Early 20th-Century Colonial Java Coffee Export Pier (Stacked Coffee Sacks, Iron Crane & Departing Steamer!)
    const pierGroup = new THREE.Group();
    const pierDeckMat = new THREE.MeshToonMaterial({ color: "#59412b", gradientMap: toonRamp });
    const sackMat = new THREE.MeshToonMaterial({ color: "#b89660", gradientMap: toonRamp });
    const crateMat = new THREE.MeshToonMaterial({ color: "#8c663b", gradientMap: toonRamp });
    const ironCraneMat = new THREE.MeshToonMaterial({ color: "#2b3038", gradientMap: toonRamp });
    const steamerHullMat = new THREE.MeshToonMaterial({ color: "#242830", gradientMap: toonRamp });
    const steamerWhiteMat = new THREE.MeshToonMaterial({ color: "#ede6d6", gradientMap: toonRamp });

    // Broad wooden shipping wharf stretching from foreground (z=+32) out into Java Sea (z=-6)
    const pierDeck = new THREE.Mesh(new THREE.BoxGeometry(22.0, 1.8, 42.0), pierDeckMat);
    pierDeck.position.set(0, -0.35, 13.0);
    pierGroup.add(pierDeck);
    // Stacked export burlap coffee sacks & crates lining both sides of the wharf
    for (const [sx, sy, sz] of [[-5.6, 1.1, 2.0], [-4.2, 1.1, 2.4], [-4.9, 2.1, 2.2], [-6.2, 1.1, -2.5], [5.4, 1.1, 1.5], [6.4, 1.1, -1.5], [5.8, 2.1, 0.0]]) {
      const sck = new THREE.Mesh(new THREE.SphereGeometry(0.88, 8, 7), sackMat);
      sck.scale.set(1.25, 0.78, 1.0);
      sck.position.set(sx, sy, sz);
      pierGroup.add(sck);
    }
    for (const [cx, cz] of [[-7.2, -5.2], [6.8, -4.6]]) {
      const crt = new THREE.Mesh(new THREE.BoxGeometry(2.1, 2.1, 2.1), crateMat);
      crt.position.set(cx, 1.6, cz);
      pierGroup.add(crt);
    }
    // Tall colonial iron cargo crane silhouette on left side of pier
    const craneTower = new THREE.Mesh(new THREE.BoxGeometry(1.1, 7.6, 1.1), ironCraneMat);
    craneTower.position.set(-7.6, 4.3, -6.0);
    pierGroup.add(craneTower);
    const craneBoom = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.55, 0.55), ironCraneMat);
    craneBoom.position.set(-4.6, 8.6, -6.0);
    craneBoom.rotation.z = 0.28;
    pierGroup.add(craneBoom);
    // Departing 1900 Dutch Export Steamship sailing toward the horizon!
    const stHull = new THREE.Mesh(new THREE.BoxGeometry(9.6, 2.0, 2.8), steamerHullMat);
    stHull.position.set(2.2, 0.85, -18.5);
    pierGroup.add(stHull);
    const stCabin = new THREE.Mesh(new THREE.BoxGeometry(5.2, 1.6, 2.2), steamerWhiteMat);
    stCabin.position.set(2.0, 2.55, -18.5);
    pierGroup.add(stCabin);
    const stFunnel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.48, 2.6, 10), dutchBrickA);
    stFunnel.position.set(2.6, 4.2, -18.5);
    pierGroup.add(stFunnel);
    pierGroup.visible = false;
    scene.add(pierGroup);

    // 3. Real-Time Animated 3D Banda Sea Ocean Mesh
    const oceanGeo = new THREE.PlaneGeometry(110, 80, 76, 54);
    oceanGeo.rotateX(-Math.PI / 2);
    oceanGeo.translate(0, 0.0, 2.0);
    const oPos = oceanGeo.attributes.position as THREE.BufferAttribute;
    const oceanBasePos = new Float32Array(oPos.array.length);
    oceanBasePos.set(oPos.array as Float32Array);

    const oceanMat = new THREE.MeshPhongMaterial({
      color: new THREE.Color("#1c6e8c"),
      emissive: new THREE.Color("#072230"),
      specular: new THREE.Color("#fff4cc"),
      shininess: 112,
      flatShading: false,
      transparent: true,
      opacity: 0.94,
    });
    const oceanMesh = new THREE.Mesh(oceanGeo, oceanMat);
    scene.add(oceanMesh);

    // Subtle foaming coastal surf ring hugging Gunung Api's volcanic base (r ~ 6.75..7.35)
    const foamGeo = new THREE.RingGeometry(6.65, 7.35, 64);
    foamGeo.rotateX(-Math.PI / 2);
    const foamMat = new THREE.MeshBasicMaterial({
      color: "#eaf8fa",
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const foamRing = new THREE.Mesh(foamGeo, foamMat);
    foamRing.position.set(0, 0.08, -4.0);
    scene.add(foamRing);

    // 4. Lighting Rig (Key Sun/Moon + Dramatic Rim Backlight + Hemisphere Bounce + Volcanic Caldera Glow)
    const keyLight = new THREE.DirectionalLight("#fff1cf", 2.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#a6e6ff", 0.9);
    scene.add(rimLight);

    const hemiLight = new THREE.HemisphereLight("#8fd4ff", "#1e4b3c", 1.05);
    scene.add(hemiLight);

    const craterLight = new THREE.PointLight("#ff6622", 0.0, 14, 1.5);
    craterLight.position.set(0, 7.9, -4.0);
    scene.add(craterLight);

    // 5. Volumetric 3D Rising Volcanic Steam / Smoke Plume (28 layered puffs)
    const puffTex = makeSoftPuffTexture();
    const smokeMat = new THREE.SpriteMaterial({
      map: puffTex,
      color: "#eef5f7",
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    const smokeSprites: THREE.Sprite[] = [];
    for (let i = 0; i < 28; i++) {
      const sp = new THREE.Sprite(smokeMat.clone());
      scene.add(sp);
      smokeSprites.push(sp);
    }

    // 6. Multi-Depth 3D Cloud Banks (10 behind summit + 10 mist wisps drifting IN FRONT of mountain slopes!)
    const cloudMat = new THREE.SpriteMaterial({
      map: puffTex,
      color: "#fffef8",
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const clouds: CloudSpec[] = [];
    for (let i = 0; i < 20; i++) {
      const isFront = i >= 10;
      const sp = new THREE.Sprite(cloudMat.clone());
      const baseX = ((i * 7.3) % 34) - 17;
      const baseY = isFront ? 2.3 + (i % 5) * 0.92 : 7.8 + (i % 5) * 1.45;
      const baseZ = isFront ? 1.5 + (i % 4) * 2.2 : -18.0 - (i % 4) * 3.8;
      const scaleX = isFront ? 7.5 + (i % 3) * 2.4 : 13.0 + (i % 4) * 3.2;
      const scaleY = isFront ? 2.1 + (i % 3) * 0.5 : 3.8 + (i % 3) * 0.9;
      scene.add(sp);
      clouds.push({
        sprite: sp,
        baseX,
        baseY,
        baseZ,
        speed: isFront ? 0.55 + (i % 3) * 0.18 : 0.28 + (i % 3) * 0.1,
        scaleX,
        scaleY,
        phase: i * 1.37,
      });
    }

    // 7. 3D Atmospheric Floating Particles (sun motes / volcanic embers / mountain mist)
    const pCount = 85;
    const particleBase = new Float32Array(pCount * 3);
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const px = (hash2(i, 1) - 0.5) * 26;
      const py = 0.6 + hash2(i, 2) * 10.5;
      const pz = -2.0 + hash2(i, 3) * 21.0;
      particleBase[i * 3 + 0] = px;
      particleBase[i * 3 + 1] = py;
      particleBase[i * 3 + 2] = pz;
    }
    pPos.set(particleBase);
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const particleMat = new THREE.PointsMaterial({
      map: puffTex,
      color: "#fff2b2",
      size: 0.42,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(pGeo, particleMat);
    scene.add(particles);

    singletonEngine = {
      renderer,
      glCanvas,
      scene,
      camera,
      fog,
      skyMat,
      keyLight,
      rimLight,
      hemiLight,
      craterLight,
      terrainMesh,
      terrainGeo,
      terrainHeights,
      terrainRidges,
      terrainCraters,
      terrainTheme: null,
      hillsMesh,
      hillsGeo,
      hillsTheme: null,
      shipyardGroup,
      canalGroup,
      canalWallA,
      canalWallB,
      canalRoofMat,
      canalWinMat,
      burningCityGroup,
      sugarMillGroup,
      palaceGroup,
      jakartaGroup,
      panturaGroup,
      panturaCars,
      mudRoadGroup,
      postRoadGroup,
      cadasCliffGroup,
      beachInvasionGroup,
      keratonGroup,
      giyantiGroup,
      chamberGroup,
      guerrillaGroup,
      fortressGroup,
      plantationGroup,
      dutchRailGroup,
      dutchTrain,
      famineGroup,
      studyGroup,
      pierGroup,
      oceanMesh,
      oceanGeo,
      oceanBasePos,
      oceanMat,
      foamRing,
      foamMat,
      smokeSprites,
      smokeMat,
      clouds,
      cloudMat,
      particles,
      particleBase,
      particleMat,
    };
    return singletonEngine;
  } catch (err) {
    console.warn("ThreeTerrainBg WebGL init failed; falling back to 2.5D SVG.", err);
    webglFailed = true;
    return null;
  }
}

function applyTerrainColors(eng: Engine, env: TerrainEnv, th: ThemeConfig) {
  if (eng.terrainTheme === env) return;
  const colAttr = eng.terrainGeo.attributes.color as THREE.BufferAttribute;
  const n = eng.terrainHeights.length;
  const [sr, sg, sb] = th.shoreCol;
  const [flr, flg, flb] = th.forestLow;
  const [fhr, fhg, fhb] = th.forestHigh;
  const [rr, rg, rb] = th.rockCol;
  const [smr, smg, smb] = th.summitCol;

  for (let i = 0; i < n; i++) {
    const h = eng.terrainHeights[i];
    const ridge = eng.terrainRidges[i];
    const crater = eng.terrainCraters[i];
    let r = flr;
    let g = flg;
    let b = flb;

    if (h < 0.35) {
      const k = Math.max(0, Math.min(1, (h + 0.25) / 0.6));
      r = sr * (1 - k * 0.25) + flr * k * 0.25;
      g = sg * (1 - k * 0.25) + flg * k * 0.25;
      b = sb * (1 - k * 0.25) + flb * k * 0.25;
    } else if (h < 3.6) {
      const k = (h - 0.35) / 3.25;
      const mixRidge = 0.25 + ridge * 0.75;
      r = (flr + (fhr - flr) * k) * (0.78 + mixRidge * 0.32);
      g = (flg + (fhg - flg) * k) * (0.78 + mixRidge * 0.32);
      b = (flb + (fhb - flb) * k) * (0.82 + mixRidge * 0.22);
    } else if (h < 5.6) {
      const k = (h - 3.6) / 2.0;
      const fr = fhr * (0.85 + ridge * 0.2);
      const fg = fhg * (0.85 + ridge * 0.2);
      const fb = fhb * (0.85 + ridge * 0.2);
      r = fr * (1 - k) + rr * k;
      g = fg * (1 - k) + rg * k;
      b = fb * (1 - k) + rb * k;
    } else {
      const k = Math.max(0, Math.min(1, (h - 5.6) / 2.2));
      r = rr * (1 - k) + smr * k;
      g = rg * (1 - k) + smg * k;
      b = rb * (1 - k) + smb * k;
    }

    // Subtle warm ember/ash tint inside volcanic caldera on dark/battle scenes
    if (crater > 0.25 && th.craterGlowIntensity > 0.5) {
      const glow = (crater - 0.25) * 0.55;
      r = Math.min(1, r + glow * 0.65);
      g = Math.min(1, g + glow * 0.22);
      b = Math.max(0, b - glow * 0.05);
    }
    colAttr.setXYZ(i, r, g, b);
  }
  colAttr.needsUpdate = true;
  eng.terrainTheme = env;
}

function applyHillsGeometryAndColors(eng: Engine, env: TerrainEnv, th: ThemeConfig) {
  if (eng.hillsTheme === env) return;
  const kind = th.landscape === "coastal_hills" || th.landscape === "shipyard" ? th.landscape : "inland_ridge";
  const pos = eng.hillsGeo.attributes.position as THREE.BufferAttribute;
  const col = eng.hillsGeo.attributes.color as THREE.BufferAttribute;
  const [flr, flg, flb] = th.forestLow;
  const [fhr, fhg, fhb] = th.forestHigh;
  const [rr, rg, rb] = th.rockCol;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const { h, ridgeMask } = rollingHillsHeight(x, z, kind);
    pos.setY(i, h);
    const k = Math.max(0, Math.min(1, h / 3.8));
    let r = flr * (1 - k) + fhr * k;
    let g = flg * (1 - k) + fhg * k;
    let b = flb * (1 - k) + fhb * k;
    if (h > 2.6) {
      const rk = Math.min(1, (h - 2.6) / 1.8);
      r = r * (1 - rk * 0.65) + rr * (rk * 0.65);
      g = g * (1 - rk * 0.65) + rg * (rk * 0.65);
      b = b * (1 - rk * 0.65) + rb * (rk * 0.65);
    }
    const shade = 0.84 + ridgeMask * 0.24;
    col.setXYZ(i, r * shade, g * shade, b * shade);
  }
  pos.needsUpdate = true;
  col.needsUpdate = true;
  eng.hillsGeo.computeVertexNormals();
  eng.hillsTheme = env;
}

function renderTerrainFrame(eng: Engine, env: TerrainEnv, t: number) {
  const th = THEMES[env];
  const ls = th.landscape;

  // Toggle 3D scene elements strictly based on what this scene actually needs!
  eng.terrainMesh.visible = ls === "volcano";
  eng.foamRing.visible = ls === "volcano";
  eng.hillsMesh.visible = ls === "coastal_hills" || ls === "inland_ridge" || ls === "shipyard";
  eng.shipyardGroup.visible = ls === "shipyard";
  eng.canalGroup.visible = ls === "canal_city";
  eng.burningCityGroup.visible = ls === "burning_city";
  eng.sugarMillGroup.visible = ls === "sugar_river";
  eng.palaceGroup.visible = ls === "hill_palace";
  eng.jakartaGroup.visible = ls === "modern_jakarta";
  eng.panturaGroup.visible = ls === "pantura_highway";
  eng.mudRoadGroup.visible = ls === "mud_track";
  eng.postRoadGroup.visible = ls === "post_road";
  eng.cadasCliffGroup.visible = ls === "cliff_gorge";
  eng.beachInvasionGroup.visible = ls === "beach_invasion";
  eng.keratonGroup.visible = ls === "keraton_courtyard";
  eng.giyantiGroup.visible = ls === "treaty_pavilion";
  eng.chamberGroup.visible = ls === "royal_chamber";
  eng.guerrillaGroup.visible = ls === "java_guerrilla";
  eng.fortressGroup.visible = ls === "keraton_fortress";
  eng.plantationGroup.visible = ls === "export_plantation";
  eng.dutchRailGroup.visible = ls === "dutch_railway";
  eng.famineGroup.visible = ls === "famine_fields";
  eng.studyGroup.visible = ls === "writer_study";
  eng.pierGroup.visible = ls === "colonial_pier";
  eng.oceanMesh.visible =
    ls === "volcano" ||
    ls === "open_ocean" ||
    ls === "shipyard" ||
    ls === "canal_city" ||
    ls === "burning_city" ||
    ls === "sugar_river" ||
    ls === "modern_jakarta" ||
    ls === "beach_invasion" ||
    ls === "dutch_railway" ||
    ls === "colonial_pier";

  // Smoothly animate 1850s Dutch Steam Locomotive gliding across the railway viaduct!
  if (ls === "dutch_railway") {
    const tx = -5.5 + (t * 1.65) % 14.0;
    eng.dutchTrain.position.x = tx;
  }

  // Animate 3D Mudik Traffic smoothly streaming along Pantura dual carriageway!
  if (ls === "pantura_highway") {
    for (const car of eng.panturaCars) {
      let z = car.baseZ + t * car.speed;
      z = ((((z + 42) % 62) + 62) % 62) - 42;
      car.mesh.position.set(car.laneX, 0.12, z);
    }
  }

  // Style 3D canal city walls & windows dynamically (Cold Amsterdam vs Humid Batavia vs Fever Night!)
  if (ls === "canal_city") {
    if (env === "amsterdam_canal") {
      eng.canalWallA.color.set("#b54c32");
      eng.canalWallB.color.set("#d8c298");
      eng.canalRoofMat.color.set("#4a3832");
      eng.canalWinMat.color.set("#d8eefc");
    } else if (env === "batavia_plague") {
      eng.canalWallA.color.set("#465246");
      eng.canalWallB.color.set("#5c6352");
      eng.canalRoofMat.color.set("#362620");
      eng.canalWinMat.color.set("#ffcf6b");
    } else {
      eng.canalWallA.color.set("#e8dec4");
      eng.canalWallB.color.set("#d4c198");
      eng.canalRoofMat.color.set("#a64428");
      eng.canalWinMat.color.set("#f7e09c");
    }
  }

  // Reposition point light dynamically (volcano crater vs burning Jayakarta vs Monas golden flame vs 1811 warships!)
  if (ls === "burning_city") {
    eng.craterLight.position.set(0, 3.6, -5.5);
  } else if (ls === "modern_jakarta") {
    eng.craterLight.position.set(0, 10.6, -13.5);
  } else if (ls === "canal_city") {
    eng.craterLight.position.set(0, 2.2, -8.0);
  } else if (ls === "pantura_highway") {
    eng.craterLight.position.set(0, 6.2, -11.0);
  } else if (ls === "beach_invasion") {
    eng.craterLight.position.set(2.0, 3.2, -13.5);
  } else if (ls === "keraton_courtyard") {
    eng.craterLight.position.set(0, 4.4, -9.0);
  } else if (ls === "treaty_pavilion") {
    eng.craterLight.position.set(0, 5.2, -6.8);
  } else if (ls === "royal_chamber") {
    eng.craterLight.position.set(0, 3.8, -8.8);
  } else if (ls === "java_guerrilla") {
    eng.craterLight.position.set(2.4, 2.0, -10.5);
  } else if (ls === "keraton_fortress") {
    eng.craterLight.position.set(0, 5.0, -9.8);
  } else if (ls === "writer_study") {
    eng.craterLight.position.set(2.4, 4.1, -7.2);
  } else if (ls === "colonial_pier") {
    eng.craterLight.position.set(2.6, 4.6, -17.5);
  } else {
    eng.craterLight.position.set(0, 7.9, -4.0);
  }

  if (ls === "volcano") {
    applyTerrainColors(eng, env, th);
  } else if (eng.hillsMesh.visible) {
    applyHillsGeometryAndColors(eng, env, th);
  }

  // Subtle atmospheric lightning pulse on stormy Banda nights
  const flash = th.lightning
    ? Math.max(0, Math.sin(t * 1.9) * Math.sin(t * 7.3) - 0.86) * 5.5
    : 0;

  // 1. Update Sky & Fog
  eng.renderer.toneMappingExposure = th.exposure;
  eng.fog.color.set(th.fogColor);
  eng.fog.density = th.fogDensity;
  eng.skyMat.uniforms.uTop.value.set(th.skyTop);
  eng.skyMat.uniforms.uMid.value.set(th.skyMid);
  eng.skyMat.uniforms.uHorizon.value.set(th.skyHorizon);
  eng.skyMat.uniforms.uSunColor.value.set(th.sunColor);
  eng.skyMat.uniforms.uSunDir.value.set(th.sunPos[0], th.sunPos[1], th.sunPos[2]).normalize();
  eng.skyMat.uniforms.uSunSize.value = th.sunSize;
  eng.skyMat.uniforms.uFlash.value = flash;

  // 2. Update Lighting Rig
  eng.keyLight.color.set(th.keyColor);
  eng.keyLight.intensity = th.keyIntensity + flash * 0.9;
  eng.keyLight.position.set(...th.keyPos);

  eng.rimLight.color.set(th.rimColor);
  eng.rimLight.intensity = th.rimIntensity + flash * 0.7;
  eng.rimLight.position.set(...th.rimPos);

  eng.hemiLight.color.set(th.hemiSky);
  eng.hemiLight.groundColor.set(th.hemiGround);
  eng.hemiLight.intensity = th.hemiIntensity;

  eng.craterLight.color.set(th.craterGlowColor);
  eng.craterLight.intensity = th.craterGlowIntensity * (0.85 + 0.15 * Math.sin(t * 4.5));

  // 3. Deterministic Real-Time 3D Ocean Swells
  eng.oceanMat.color.set(th.oceanShallow);
  eng.oceanMat.emissive.set(th.oceanDeep);
  eng.oceanMat.specular.set(th.oceanSpec);
  const oPos = eng.oceanGeo.attributes.position as THREE.BufferAttribute;
  const base = eng.oceanBasePos;
  const amp = th.waveAmp;
  for (let i = 0; i < oPos.count; i++) {
    const bx = base[i * 3 + 0];
    const bz = base[i * 3 + 2];
    const w =
      Math.sin(bx * 0.34 + t * 1.65) * 0.45 +
      Math.cos(bz * 0.48 - t * 1.35) * 0.35 +
      Math.sin((bx + bz) * 0.24 + t * 1.1) * 0.20;
    oPos.setY(i, w * amp);
  }
  oPos.needsUpdate = true;
  eng.oceanGeo.computeVertexNormals();

  // Gentle surf foam pulse hugging Gunung Api shoreline
  const foamPulse = 1.0 + Math.sin(t * 2.1) * 0.032;
  eng.foamRing.scale.set(foamPulse, foamPulse, 1);
  eng.foamMat.opacity = th.foamOpacity * (0.82 + 0.18 * Math.sin(t * 2.1));

  // 4. Rising 3D Volumetric Smoke / Steam / Miasma / Cliff Valley Mist Plumes (position adapts to scene!)
  const showSmoke =
    ls === "volcano" ||
    ls === "inland_ridge" ||
    ls === "burning_city" ||
    ls === "sugar_river" ||
    ls === "cliff_gorge" ||
    ls === "beach_invasion" ||
    ls === "java_guerrilla" ||
    ls === "keraton_fortress" ||
    ls === "dutch_railway" ||
    ls === "colonial_pier" ||
    (ls === "canal_city" && env !== "amsterdam_canal");
  const smokeCol = new THREE.Color(th.smokeColor);
  const nSmoke = eng.smokeSprites.length;
  for (let i = 0; i < nSmoke; i++) {
    const sp = eng.smokeSprites[i];
    sp.visible = showSmoke;
    if (!showSmoke) continue;
    const phase = ((i / nSmoke) + t * 0.075) % 1.0;
    const rise = ls === "canal_city" || ls === "cliff_gorge" || ls === "dutch_railway" ? phase * 3.0 : phase * 5.8;
    const originX =
      ls === "sugar_river"
        ? 7.4
        : ls === "dutch_railway"
          ? eng.dutchTrain.position.x + 3.1
          : ls === "colonial_pier"
            ? 2.6
            : ls === "java_guerrilla"
              ? 2.4
              : ls === "keraton_fortress"
                ? -6.5 + (i % 4) * 4.4
                : ls === "cliff_gorge"
                  ? -9.5 + (i % 4) * 1.8
                  : ls === "beach_invasion"
                    ? -8.0 + (i % 5) * 4.2
                    : ls === "canal_city"
                      ? ((i % 5) - 2) * 1.4
                      : 0.0;
    const originY =
      ls === "sugar_river"
        ? 9.2
        : ls === "dutch_railway"
          ? 7.2
          : ls === "colonial_pier"
            ? 5.5
            : ls === "java_guerrilla"
              ? 1.5
              : ls === "keraton_fortress"
                ? 4.4
                : ls === "cliff_gorge"
                  ? -1.2
                  : ls === "beach_invasion"
                    ? 1.4
                    : ls === "burning_city"
                      ? 2.8
                      : ls === "canal_city"
                        ? 0.9
                        : ls === "inland_ridge"
                          ? 2.4
                          : 6.7;
    const originZ =
      ls === "sugar_river"
        ? -9.0
        : ls === "dutch_railway"
          ? -10.5
          : ls === "colonial_pier"
            ? -18.5
            : ls === "java_guerrilla"
              ? -10.5
              : ls === "keraton_fortress"
                ? -11.8
                : ls === "cliff_gorge"
                  ? -4.0 - (i % 5) * 4.5
                  : ls === "beach_invasion"
                    ? -14.5 - (i % 3) * 2.4
                    : ls === "burning_city"
                      ? -7.5
                      : ls === "canal_city"
                        ? -2.0 - (i % 4) * 3.5
                        : -4.0;
    const driftX = originX + Math.pow(phase, 1.35) * (ls === "canal_city" || ls === "cliff_gorge" ? 2.2 : 4.2) + Math.sin(phase * 6.0 + i) * 0.42;
    const driftZ = originZ - phase * 1.4 + Math.cos(phase * 5.0 + i) * 0.35;
    sp.position.set(driftX, originY + rise, driftZ);
    const sz = (ls === "sugar_river" ? 1.1 : ls === "cliff_gorge" ? 2.6 : 1.65) + phase * (ls === "canal_city" ? 3.2 : 4.6);
    sp.scale.set(sz * 1.25, sz * 0.92, 1);
    const fade = Math.sin(Math.min(1, phase * 3.8) * (Math.PI / 2)) * Math.pow(1 - phase, 1.25);
    const m = sp.material as THREE.SpriteMaterial;
    m.color.copy(smokeCol);
    m.opacity = th.smokeOpacity * fade;
  }

  // 5. Multi-Depth 3D Parallax Cloud Banks (Behind & In Front of Gunung Api)
  const cloudCol = new THREE.Color(th.cloudColor);
  for (let i = 0; i < eng.clouds.length; i++) {
    const cl = eng.clouds[i];
    let x = cl.baseX + t * cl.speed;
    x = ((((x + 22) % 44) + 44) % 44) - 22;
    const y = cl.baseY + Math.sin(t * 0.45 + cl.phase) * 0.18;
    cl.sprite.position.set(x, y, cl.baseZ);
    cl.sprite.scale.set(cl.scaleX, cl.scaleY, 1);
    const m = cl.sprite.material as THREE.SpriteMaterial;
    m.color.copy(cloudCol);
    const isFront = i >= 10;
    m.opacity = th.cloudOpacity * (isFront ? 0.42 : 0.92);
  }

  // 6. Floating 3D Atmospheric Particles (Sun motes / volcanic embers)
  const pPos = eng.particles.geometry.attributes.position as THREE.BufferAttribute;
  const pBase = eng.particleBase;
  const pCount = pPos.count;
  const upward = env === "battlefield" || env === "dark_banda" ? 0.85 : 0.24;
  for (let i = 0; i < pCount; i++) {
    const bx = pBase[i * 3 + 0];
    const by = pBase[i * 3 + 1];
    const bz = pBase[i * 3 + 2];
    const px = bx + Math.sin(t * 0.65 + i * 0.7) * 0.9 + t * 0.22;
    const py = ((by + t * upward) % 11.2) + 0.4;
    pPos.setXYZ(i, px, py, bz);
  }
  pPos.needsUpdate = true;
  eng.particleMat.color.set(th.particleColor);
  eng.particleMat.opacity = th.particleOpacity;

  // 7. Smooth Cinematic 3D Camera Parallax Choreography (Dolly + Gentle Horizontal Arc)
  const ct = Math.min(t, 8.0);
  eng.camera.position.set(
    th.camStart[0] + th.camVel[0] * ct,
    th.camStart[1] + th.camVel[1] * ct + Math.sin(ct * 0.55) * 0.08,
    th.camStart[2] + th.camVel[2] * ct
  );
  eng.camera.lookAt(
    th.lookAt[0] + th.lookVel[0] * ct,
    th.lookAt[1] + th.lookVel[1] * ct,
    th.lookAt[2] + th.lookVel[2] * ct
  );

  eng.renderer.render(eng.scene, eng.camera);
}

/** Deterministic Three.js 3D Mountain & Ocean canvas layered seamlessly under 2.5D parallax diorama art. */
export const ThreeTerrainBg: React.FC<{ env: TerrainEnv; t: number }> = ({ env, t }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useLayoutEffect(() => {
    const eng = getEngine();
    const dst = canvasRef.current;
    if (!eng || !dst) return;
    renderTerrainFrame(eng, env, t);
    const ctx = dst.getContext("2d");
    if (ctx) {
      ctx.drawImage(eng.glCanvas, 0, 0, GL_W, GL_H);
    }
  }, [env, t]);

  return (
    <canvas
      ref={canvasRef}
      width={GL_W}
      height={GL_H}
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: GL_W,
        height: GL_H,
        display: "block",
        pointerEvents: "none",
      }}
    />
  );
};

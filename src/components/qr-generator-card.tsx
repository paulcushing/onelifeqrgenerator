"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import {
  disposeStyledQr,
  downloadStyledQr,
  generateStyledQr,
  type StyledQrArtifact,
} from "@/lib/qr/generator";
import {
  buildQrRenderOptions,
  getPresetOverrides,
  QR_CORNER_DOT_STYLE_OPTIONS,
  QR_CORNER_SQUARE_STYLE_OPTIONS,
  QR_DOT_STYLE_OPTIONS,
  QR_STYLE_PRESETS,
  type QrCornerDotStyle,
  type QrCornerSquareStyle,
  type QrDotStyle,
  type QrStylePreset,
} from "@/lib/qr/options";
import { buildOneLifeLogoDataUrl } from "@/lib/qr/logo";
import {
  validateAllowedDomainUrl,
} from "@/lib/qr/validation";

const DEFAULT_PRESET: QrStylePreset = "clean";

export function QrGeneratorCard() {
  const [urlInput, setUrlInput] = useState("https://olc.church/");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [stylePreset, setStylePreset] = useState<QrStylePreset>(DEFAULT_PRESET);
  const [advancedOpen, setAdvancedOpen] = useState(false);
  const [styleOptions, setStyleOptions] = useState(() =>
    buildQrRenderOptions(getPresetOverrides(DEFAULT_PRESET), DEFAULT_PRESET),
  );

  const artifactRef = useRef<StyledQrArtifact | null>(null);

  useEffect(() => {
    return () => {
      disposeStyledQr(artifactRef.current);
      artifactRef.current = null;
    };
  }, []);

  async function handleGenerateClick(): Promise<void> {
    setStatus("loading");
    setErrorMessage(null);

    const validation = validateAllowedDomainUrl(urlInput);
    if (!validation.ok) {
      setStatus("error");
      setErrorMessage(validation.error);
      return;
    }

    try {
      const options = buildQrRenderOptions(
        {
          size: styleOptions.size,
          logoScale: styleOptions.logoScale,
          dotStyle: styleOptions.dotStyle,
          cornerSquareStyle: styleOptions.cornerSquareStyle,
          cornerDotStyle: styleOptions.cornerDotStyle,
          darkColor: styleOptions.darkColor,
          lightColor: styleOptions.lightColor,
          transparentBackground: styleOptions.transparentBackground,
          useDotGradient: styleOptions.useDotGradient,
          gradientStart: styleOptions.gradientStart,
          gradientEnd: styleOptions.gradientEnd,
          logoColor: styleOptions.logoColor,
        },
        stylePreset,
      );

      const artifact = await generateStyledQr({
        url: validation.value,
        logoSrc: buildOneLifeLogoDataUrl(styleOptions.logoColor),
        options,
      });

      disposeStyledQr(artifactRef.current);
      artifactRef.current = artifact;
      setPreviewUrl(artifact.previewUrl);
      setStatus("ready");
    } catch {
      setStatus("error");
      setErrorMessage("Unable to generate your QR code. Please try again.");
    }
  }

  async function handleDownloadPng(): Promise<void> {
    if (!artifactRef.current) {
      return;
    }

    await downloadStyledQr(
      artifactRef.current,
      "png",
      buildFileNameFromUrl(urlInput),
    );
  }

  async function handleDownloadJpg(): Promise<void> {
    if (!artifactRef.current) {
      return;
    }

    if (styleOptions.transparentBackground) {
      return;
    }

    await downloadStyledQr(
      artifactRef.current,
      "jpg",
      buildFileNameFromUrl(urlInput),
    );
  }

  const isJpgDisabled =
    status !== "ready" || styleOptions.transparentBackground;
  const previewBackdropClass = styleOptions.transparentBackground
    ? "bg-[linear-gradient(45deg,#e2e8f0_25%,transparent_25%,transparent_75%,#e2e8f0_75%,#e2e8f0),linear-gradient(45deg,#e2e8f0_25%,#f8fafc_25%,#f8fafc_75%,#e2e8f0_75%,#e2e8f0)] [background-size:16px_16px] [background-position:0_0,8px_8px]"
    : "bg-white";

  return (
    <section className="w-full max-w-5xl rounded-3xl border border-emerald-950/15 bg-white/95 p-6 shadow-[0_24px_80px_-48px_rgba(15,23,42,0.9)] backdrop-blur sm:p-10">
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-start">
        <div className="space-y-5">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-700">
            OneLife QR Builder
          </p>
          <h1 className="font-[family-name:var(--font-display)] text-3xl leading-tight text-slate-900 sm:text-4xl">
            Generate branded QR downloads for approved domains.
          </h1>
          <p className="max-w-xl text-sm leading-6 text-slate-600">
            Paste any URL, choose a style preset, and generate a branded QR.
            Generation is allowed only when the URL domain matches approved
            settings.
          </p>

          <label className="block space-y-2" htmlFor="url-input">
            <span className="text-sm font-semibold text-slate-800">
              URL Input
            </span>
            <input
              id="url-input"
              type="url"
              value={urlInput}
              placeholder="https://media.olc.church/events"
              onChange={(event) => setUrlInput(event.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 shadow-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/25"
            />
          </label>

          <label className="block space-y-2" htmlFor="style-preset">
            <span className="text-sm font-semibold text-slate-800">
              Style Preset
            </span>
            <select
              id="style-preset"
              value={stylePreset}
              onChange={(event) => {
                const nextPreset = event.target.value as QrStylePreset;
                setStylePreset(nextPreset);
                setStyleOptions(
                  buildQrRenderOptions(
                    getPresetOverrides(nextPreset),
                    nextPreset,
                  ),
                );
              }}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-800 shadow-sm outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/25"
            >
              {QR_STYLE_PRESETS.map((preset) => (
                <option key={preset.value} value={preset.value}>
                  {preset.label}
                </option>
              ))}
            </select>
          </label>

          <button
            className="rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            onClick={() => setAdvancedOpen((value) => !value)}
            type="button"
          >
            {advancedOpen ? "Hide Advanced" : "Show Advanced"}
          </button>

          {advancedOpen ? (
            <div className="grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2">
              <label
                className="space-y-1 text-xs text-slate-700"
                htmlFor="dot-style"
              >
                <span className="font-semibold">Dots</span>
                <select
                  id="dot-style"
                  value={styleOptions.dotStyle}
                  onChange={(event) =>
                    setStyleOptions((current) => ({
                      ...current,
                      dotStyle: event.target.value as QrDotStyle,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5"
                >
                  {QR_DOT_STYLE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label
                className="space-y-1 text-xs text-slate-700"
                htmlFor="corner-square-style"
              >
                <span className="font-semibold">Corner Square</span>
                <select
                  id="corner-square-style"
                  value={styleOptions.cornerSquareStyle}
                  onChange={(event) =>
                    setStyleOptions((current) => ({
                      ...current,
                      cornerSquareStyle: event.target
                        .value as QrCornerSquareStyle,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5"
                >
                  {QR_CORNER_SQUARE_STYLE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label
                className="space-y-1 text-xs text-slate-700"
                htmlFor="corner-dot-style"
              >
                <span className="font-semibold">Corner Dot</span>
                <select
                  id="corner-dot-style"
                  value={styleOptions.cornerDotStyle}
                  onChange={(event) =>
                    setStyleOptions((current) => ({
                      ...current,
                      cornerDotStyle: event.target.value as QrCornerDotStyle,
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5"
                >
                  {QR_CORNER_DOT_STYLE_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label
                className="space-y-1 text-xs text-slate-700"
                htmlFor="size-select"
              >
                <span className="font-semibold">Size</span>
                <select
                  id="size-select"
                  value={styleOptions.size}
                  onChange={(event) =>
                    setStyleOptions((current) => ({
                      ...current,
                      size: Number(event.target.value),
                    }))
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5"
                >
                  <option value={512}>512 px</option>
                  <option value={768}>768 px</option>
                  <option value={1024}>1024 px</option>
                  <option value={1536}>1536 px</option>
                </select>
              </label>

              <label
                className="space-y-1 text-xs text-slate-700"
                htmlFor="dark-color"
              >
                <span className="font-semibold">Foreground</span>
                <input
                  id="dark-color"
                  type="color"
                  value={styleOptions.darkColor}
                  onChange={(event) =>
                    setStyleOptions((current) => ({
                      ...current,
                      darkColor: event.target.value,
                    }))
                  }
                  className="h-9 w-full rounded-lg border border-slate-300 bg-white p-1"
                />
              </label>

              <label
                className="space-y-1 text-xs text-slate-700"
                htmlFor="light-color"
              >
                <span className="font-semibold">Background</span>
                <input
                  id="light-color"
                  type="color"
                  value={styleOptions.lightColor}
                  disabled={styleOptions.transparentBackground}
                  onChange={(event) =>
                    setStyleOptions((current) => ({
                      ...current,
                      lightColor: event.target.value,
                    }))
                  }
                  className="h-9 w-full rounded-lg border border-slate-300 bg-white p-1 disabled:cursor-not-allowed disabled:opacity-45"
                />
              </label>

              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 sm:col-span-2">
                <input
                  type="checkbox"
                  checked={styleOptions.transparentBackground}
                  onChange={(event) =>
                    setStyleOptions((current) => ({
                      ...current,
                      transparentBackground: event.target.checked,
                    }))
                  }
                  className="h-4 w-4 rounded border-slate-300"
                />
                Transparent background (PNG only)
              </label>

              <label
                className="space-y-1 text-xs text-slate-700 sm:col-span-2"
                htmlFor="logo-scale"
              >
                <span className="font-semibold">
                  Logo Scale ({styleOptions.logoScale.toFixed(2)})
                </span>
                <input
                  id="logo-scale"
                  type="range"
                  min={0.08}
                  max={0.28}
                  step={0.01}
                  value={styleOptions.logoScale}
                  onChange={(event) =>
                    setStyleOptions((current) => ({
                      ...current,
                      logoScale: Number(event.target.value),
                    }))
                  }
                  className="w-full"
                />
              </label>

              <label
                className="space-y-1 text-xs text-slate-700"
                htmlFor="logo-color"
              >
                <span className="font-semibold">Logo Color</span>
                <input
                  id="logo-color"
                  type="color"
                  value={styleOptions.logoColor}
                  onChange={(event) =>
                    setStyleOptions((current) => ({
                      ...current,
                      logoColor: event.target.value,
                    }))
                  }
                  className="h-9 w-full rounded-lg border border-slate-300 bg-white p-1"
                />
              </label>

              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 sm:col-span-2">
                <input
                  type="checkbox"
                  checked={styleOptions.useDotGradient}
                  onChange={(event) =>
                    setStyleOptions((current) => ({
                      ...current,
                      useDotGradient: event.target.checked,
                    }))
                  }
                  className="h-4 w-4 rounded border-slate-300"
                />
                Use Dot Gradient
              </label>

              {styleOptions.useDotGradient ? (
                <>
                  <label
                    className="space-y-1 text-xs text-slate-700"
                    htmlFor="gradient-start"
                  >
                    <span className="font-semibold">Gradient Start</span>
                    <input
                      id="gradient-start"
                      type="color"
                      value={styleOptions.gradientStart}
                      onChange={(event) =>
                        setStyleOptions((current) => ({
                          ...current,
                          gradientStart: event.target.value,
                        }))
                      }
                      className="h-9 w-full rounded-lg border border-slate-300 bg-white p-1"
                    />
                  </label>
                  <label
                    className="space-y-1 text-xs text-slate-700"
                    htmlFor="gradient-end"
                  >
                    <span className="font-semibold">Gradient End</span>
                    <input
                      id="gradient-end"
                      type="color"
                      value={styleOptions.gradientEnd}
                      onChange={(event) =>
                        setStyleOptions((current) => ({
                          ...current,
                          gradientEnd: event.target.value,
                        }))
                      }
                      className="h-9 w-full rounded-lg border border-slate-300 bg-white p-1"
                    />
                  </label>
                </>
              ) : null}
            </div>
          ) : null}

          <p className="text-xs text-slate-500">
            To add an allowed domain, send your request to{' '}
            <a className="underline hover:text-slate-700" href="mailto:pcushing@gmail.com">
              pcushing@gmail.com
            </a>
            .
          </p>

          <div className="flex flex-wrap gap-3">
            <button
              className="rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-emerald-400"
              onClick={handleGenerateClick}
              disabled={status === "loading"}
              type="button"
            >
              {status === "loading" ? "Generating..." : "Generate QR"}
            </button>
            <button
              className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={handleDownloadPng}
              disabled={status !== "ready"}
              type="button"
            >
              Download PNG
            </button>
            <span
              title={
                styleOptions.transparentBackground
                  ? "saving as a jpg isn't supported with transparency."
                  : undefined
              }
              className="inline-flex"
            >
              <button
                className="rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                onClick={handleDownloadJpg}
                disabled={isJpgDisabled}
                type="button"
              >
                Download JPG
              </button>
            </span>
          </div>

          {errorMessage ? (
            <p className="text-sm text-rose-700">{errorMessage}</p>
          ) : null}
        </div>

        <div className="rounded-2xl border border-dashed border-slate-300 bg-gradient-to-b from-slate-50 to-white p-5 sm:p-8">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Preview
          </p>
          {previewUrl ? (
            <Image
              src={previewUrl}
              alt="Generated QR code preview"
              width={360}
              height={360}
              unoptimized
              className={`mx-auto aspect-square w-full max-w-[360px] rounded-2xl border border-slate-200 p-3 shadow-sm ${previewBackdropClass}`}
            />
          ) : (
            <div
              className={`mx-auto grid aspect-square w-full max-w-[360px] place-items-center rounded-2xl border border-slate-200 text-center text-sm text-slate-500 ${previewBackdropClass}`}
            >
              QR preview appears here
            </div>
          )}
          <p className="mt-4 break-all text-xs leading-5 text-slate-500">
            Input URL: {urlInput}
          </p>
        </div>
      </div>
    </section>
  );
}

function buildFileNameFromUrl(input: string): string {
  try {
    const hostname = new URL(input).hostname
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-");
    return `onelife-qr-${hostname || "link"}`;
  } catch {
    return "onelife-qr-link";
  }
}

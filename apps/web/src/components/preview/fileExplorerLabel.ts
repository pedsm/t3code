import type { ExecutionEnvironmentPlatformOs, FileManagerRevealKind } from "@t3tools/contracts";
import { mSource, msg } from "gt-react";

import type { MessageResolver } from "~/i18n/messages";

/** Components pass `useMessages()` so labels follow a language switch. */
export function revealInFileExplorerLabel(
  platform: string,
  resolve: MessageResolver = mSource,
): string {
  const normalized = platform.toLowerCase();
  if (normalized.includes("mac")) return resolve(msg("Reveal in Finder"));
  if (normalized.includes("win")) return resolve(msg("Reveal in File Explorer"));
  return resolve(msg("Reveal in Files"));
}

export function revealInFileExplorerLabelForOs(
  os: ExecutionEnvironmentPlatformOs,
  resolve: MessageResolver = mSource,
): string {
  if (os === "darwin") return resolve(msg("Reveal in Finder"));
  if (os === "windows") return resolve(msg("Reveal in File Explorer"));
  return resolve(msg("Reveal in Files"));
}

export function revealInFileExplorerLabelForKind(
  kind: FileManagerRevealKind,
  resolve: MessageResolver = mSource,
): string {
  if (kind === "finder") return resolve(msg("Reveal in Finder"));
  if (kind === "file-explorer") return resolve(msg("Reveal in File Explorer"));
  return resolve(msg("Reveal in Files"));
}

/** Names the host's file manager; `kind` wins over `os` because WSL opens Windows Explorer. */
export function openInFileExplorerLabel(
  host: { readonly os: ExecutionEnvironmentPlatformOs; readonly kind?: FileManagerRevealKind },
  resolve: MessageResolver = mSource,
): string {
  const kind =
    host.kind ??
    (host.os === "darwin" ? "finder" : host.os === "windows" ? "file-explorer" : "files");
  if (kind === "finder") return resolve(msg("Open in Finder"));
  if (kind === "file-explorer") return resolve(msg("Open in File Explorer"));
  return resolve(msg("Open in Files"));
}

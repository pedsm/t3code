import { AuthOrchestrationOperateScope, type EnvironmentId } from "@t3tools/contracts";
import { useAtomValue } from "@effect/atom-react";
import { useMessages } from "gt-react";
import { FolderOpenIcon } from "lucide-react";

import { useRemoteOpenResolution } from "../remoteOpen";
import { serverEnvironment } from "../state/server";
import { useEnvironmentScope } from "../state/session";
import { shellEnvironment } from "../state/shell";
import { useAtomCommand } from "../state/use-atom-command";
import { ITEM_ICON_CLASS, type CommandPaletteActionItem } from "./CommandPalette.logic";
import { openInFileExplorerLabel } from "./preview/fileExplorerLabel";

/** Opens the active thread's worktree (or its project root) in the host's file manager. */
export function useCommandPaletteFileManagerItem(input: {
  readonly environmentId: EnvironmentId | null;
  readonly cwd: string | null;
}): CommandPaletteActionItem | null {
  const resolve = useMessages();
  const openInEditor = useAtomCommand(shellEnvironment.openInEditor, "open in file manager");
  const remoteOpen = useRemoteOpenResolution(input.environmentId);
  const canOperateHost = useEnvironmentScope(input.environmentId, AuthOrchestrationOperateScope);
  const title = useAtomValue(serverEnvironment.configValueAtom(input.environmentId), (config) =>
    config?.availableEditors.includes("file-manager")
      ? openInFileExplorerLabel(
          {
            os: config.environment.platform.os,
            ...(config.shellRevealInFileManagerKind === undefined
              ? {}
              : { kind: config.shellRevealInFileManagerKind }),
          },
          resolve,
        )
      : null,
  );
  const { environmentId, cwd } = input;
  // The file manager opens on the server host, which is this machine only in local-exec.
  const isLocalExec =
    remoteOpen.isResolved && remoteOpen.state.mode === "local-exec" && canOperateHost;
  if (environmentId === null || cwd === null || title === null || !isLocalExec) return null;

  return {
    kind: "action",
    value: "action:open-in-file-manager",
    title,
    searchTerms: [
      title,
      "finder",
      "file explorer",
      "explorer",
      "files",
      "file manager",
      "reveal",
      "show folder",
      "open folder",
      "worktree",
    ],
    icon: <FolderOpenIcon className={ITEM_ICON_CLASS} />,
    run: async () => {
      await openInEditor({ environmentId, input: { cwd, editor: "file-manager", position: {} } });
    },
  };
}

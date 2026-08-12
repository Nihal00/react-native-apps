import Share from 'react-native-share';

// Save & Share (PRD.md §27, §9 "File sharing P0"). Cancelling the share sheet is a normal
// outcome, not an error (PRD.md §68) — normalized to `{ shared: false }` instead of throwing.
export interface ShareFileOptions {
  mimeType?: string;
  title?: string;
}

export interface ShareFileResult {
  shared: boolean;
}

export async function shareFile(filePath: string, options: ShareFileOptions = {}): Promise<ShareFileResult> {
  try {
    const result = await Share.open({
      url: filePath.startsWith('file://') ? filePath : `file://${filePath}`,
      type: options.mimeType,
      title: options.title,
      failOnCancel: false,
    });
    return { shared: result.success !== false && !result.dismissedAction };
  } catch {
    // failOnCancel: false should already avoid throwing on cancel, but some platforms/versions
    // still reject the promise — treat any failure here as "not shared" rather than an error
    // the user needs to see (PRD.md §34: never surface raw technical errors).
    return { shared: false };
  }
}

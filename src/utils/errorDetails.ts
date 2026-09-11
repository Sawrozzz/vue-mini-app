export interface ErrorDetails {
  message: string;
  functionName?: string;
  file?: string;
  line?: number;
  column?: number;
  stack?: string;
}

export function parseErrorDetails(error: Error): ErrorDetails {
  const frame = parseFirstStackFrame(error.stack);
  return {
    message: error.message || "Something went wrong while rendering.",
    functionName: frame?.functionName,
    file: frame?.file,
    line: frame?.line,
    column: frame?.column,
    stack: error.stack,
  };
}

function parseFirstStackFrame(stack?: string) {
  if (!stack) return undefined;

  const frameRe = /^\s+at\s+(?:(.+?)\s+\()?(.+?):(\d+):(\d+)\)?$/;
  for (const line of stack.split("\n")) {
    const match = line.match(frameRe);
    if (match) {
      return {
        functionName: match[1]?.replace(/^Object\./, ""),
        file: match[2],
        line: Number(match[3]),
        column: Number(match[4]),
      };
    }
  }
  return undefined;
}

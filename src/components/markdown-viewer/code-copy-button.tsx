"use client";

import { useState } from "react";
import { TbClipboard, TbClipboardCheck } from "react-icons/tb";

type Props = { codeId: string };

export const CodeCopyButton: React.FC<Props> = ({ codeId }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    const codeElement = window.document.querySelector(`#${codeId}`);
    if (!codeElement || !("clipboard" in navigator)) {
      return;
    }

    const codeText = codeElement.textContent ?? "";

    await navigator.clipboard.writeText(codeText);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 3000);
  };

  const Icon = copied ? TbClipboardCheck : TbClipboard;
  return (
    <button
      aria-label="コードをコピーする"
      onClick={handleCopyCode}
      className="absolute top-2 right-2 grid size-8 place-items-center rounded-sm border border-neutral-500 bg-neutral-700 pb-px opacity-0 shadow-sm transition-all group-hover:opacity-100 hover:bg-neutral-600"
    >
      <Icon size="75%" />
    </button>
  );
};

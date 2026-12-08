"use client";

import { useState } from "react";

const EMAIL = "mayacrawford9108@gmail.com";

export default function Footer() {
    const [copied, setCopied] = useState(false);

    const handleCopyEmail = async () => {
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(EMAIL);
            } else {
                // Fallback for non-HTTPS local or restricted contexts
                const textarea = document.createElement("textarea");
                textarea.value = EMAIL;
                textarea.style.position = "fixed";
                textarea.style.opacity = "0";
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand("copy");
                document.body.removeChild(textarea);
            }

            setCopied(true);
            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
        }
    };

    return (
        <>
            <div className="mt-15 p-4">
                <p className="text-sm">© 2026 Maya Crawford</p>
                <div className="mt-1 flex items-center gap-2 text-xs">
                    <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label={`Copy email address ${EMAIL}`}
                        className="cursor-pointer font-medium text-primary hover:underline focus:outline-none"
                    >
                        {EMAIL}
                    </button>
                    {copied && (
                        <span role="status" aria-live="polite" className="text-xs font-medium">
                            Copied!
                        </span>
                    )}
                </div>
            </div>
        </>
    );
}

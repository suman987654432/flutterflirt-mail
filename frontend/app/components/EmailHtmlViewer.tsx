'use client';

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { Loader2 } from 'lucide-react';

interface EmailHtmlViewerProps {
  html: string;
  className?: string;
}

export function EmailHtmlViewer({ html, className = '' }: EmailHtmlViewerProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [iframeHeight, setIframeHeight] = useState<number>(360);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // Check if content has HTML tags
  const isHtml = useMemo(() => {
    return /<[a-z][\s\S]*>/i.test(html || '');
  }, [html]);

  // Clean and prepare HTML with isolated styling, high contrast, and safe link targets
  const preparedDoc = useMemo(() => {
    if (!html) return '';

    // If it's plain text, format it safely as pre-wrapped text
    if (!isHtml) {
      return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <base target="_blank" rel="noopener noreferrer" />
  <style>
    :root { color-scheme: light; }
    html, body {
      margin: 0 !important;
      padding: 0 !important;
      background-color: #ffffff !important;
    }
    #email-body-wrapper {
      margin: 0;
      padding: 16px 20px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      font-size: 14px;
      line-height: 1.6;
      color: #1f2937;
      background-color: #ffffff;
      white-space: pre-wrap;
      word-break: break-word;
      box-sizing: border-box;
    }
  </style>
</head>
<body>
  <div id="email-body-wrapper">${html.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div>
</body>
</html>`;
    }

    // Injected styles to isolate email, normalize spacing, and enforce high-contrast typography
    const injectedStyles = `
  <base target="_blank" rel="noopener noreferrer" />
  <style>
    :root {
      color-scheme: light;
    }
    html, body {
      margin: 0 !important;
      padding: 0 !important;
      background-color: #ffffff !important;
      height: auto !important;
    }
    #email-body-wrapper {
      margin: 0 auto;
      padding: 8px 16px 24px 16px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      font-size: 14px;
      line-height: 1.6;
      color: #1f2937;
      background-color: #ffffff;
      word-break: break-word;
      overflow-wrap: break-word;
      -webkit-font-smoothing: antialiased;
      box-sizing: border-box;
    }
    /* Reset excessive empty margins at the top of emails */
    #email-body-wrapper > table:first-child,
    #email-body-wrapper > div:first-child > table:first-child,
    table[style*="margin-top: 32px"],
    table[style*="margin-top:32px"],
    table[style*="margin-top: 40px"] {
      margin-top: 4px !important;
    }
    td[style*="padding: 40px"],
    td[style*="padding:40px"] {
      padding-top: 8px !important;
      padding-bottom: 8px !important;
    }
    table {
      border-collapse: separate;
      height: auto !important;
    }
    td {
      vertical-align: top !important;
    }
    /* High contrast readability for faint email text */
    p, span, td, div {
      color: #1f2937;
    }
    /* Ensure white text is preserved on black/dark boxes & buttons */
    [style*="background-color: #000"],
    [style*="background-color:#000"],
    [style*="background: #000"],
    [style*="background:#000"],
    [style*="background-color: black"],
    [style*="background-color: rgb(0, 0, 0)"],
    [style*="background-color: rgb(15, 23, 42)"],
    [style*="background-color: #0f172a"] {
      color: #ffffff !important;
    }
    [style*="background-color: #000"] *,
    [style*="background-color:#000"] *,
    [style*="background: #000"] *,
    [style*="background:#000"] * {
      color: #ffffff !important;
    }
    /* Fix washed out gray colors into readable dark slate */
    [style*="color: #666"],
    [style*="color:#666"],
    [style*="color: #888"],
    [style*="color:#888"],
    [style*="color: rgb(102, 102, 102)"] {
      color: #374151 !important;
    }
    img {
      max-width: 100% !important;
      height: auto;
    }
    a {
      color: #0078d4 !important;
      text-decoration: underline;
    }
  </style>
`;

    // Strip any dangerous script tags inside email HTML for security
    let sanitized = html.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');

    // Replace 404 broken Vercel logo URL with the official clean SVG triangle logo
    const vercelSvgDataUrl = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='36' height='32' viewBox='0 0 76 65' fill='%23000'%3E%3Cpath d='M37.5 0L75 65H0z'/%3E%3C/svg%3E";
    sanitized = sanitized.replace(/https?:\/\/assets\.vercel\.com\/email\/vercel-logo\.png/gi, vercelSvgDataUrl);

    // Neutralize prefers-color-scheme dark media queries so email text doesn't invert into white-on-white
    sanitized = sanitized.replace(/@media\s*\(\s*prefers-color-scheme\s*:\s*dark\s*\)[^{]*\{([\s\S]*?\})\s*\}/gi, '');

    // Wrap the body content inside #email-body-wrapper for precise bounding box measurement
    if (/<body[\s>]/i.test(sanitized)) {
      sanitized = sanitized.replace(/<body([^>]*)>/i, `<body$1><div id="email-body-wrapper">`);
      sanitized = sanitized.replace(/<\/body>/i, `</div></body>`);
    } else {
      sanitized = `<div id="email-body-wrapper">${sanitized}</div>`;
    }

    // Inject base target and isolation styles into <head> or prepend
    if (/<html[\s>]/i.test(sanitized)) {
      if (/<head[\s>]/i.test(sanitized)) {
        return sanitized.replace(/<head[\s>]/i, (match) => `${match}${injectedStyles}`);
      } else {
        return sanitized.replace(/<html[\s>]/i, (match) => `${match}<head>${injectedStyles}</head>`);
      }
    } else {
      return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  ${injectedStyles}
</head>
<body>${sanitized}</body>
</html>`;
    }
  }, [html, isHtml]);

  // Compute exact content height so all content and footers are 100% visible
  const updateHeight = useCallback(() => {
    try {
      const iframe = iframeRef.current;
      if (!iframe || !iframe.contentDocument) return;
      const doc = iframe.contentDocument;

      const wrapper = doc.getElementById('email-body-wrapper') || doc.body;
      if (!wrapper) return;

      // Find the absolute lowest rendered boundary of any child element
      let lowestPoint = 0;
      const allElements = wrapper.querySelectorAll('*');
      for (let i = 0; i < allElements.length; i++) {
        const rect = allElements[i].getBoundingClientRect();
        if (rect.bottom > lowestPoint) {
          lowestPoint = rect.bottom;
        }
      }

      const wrapperRect = wrapper.getBoundingClientRect();
      const measuredHeight = Math.ceil(
        Math.max(
          wrapper.scrollHeight,
          wrapper.offsetHeight,
          lowestPoint - wrapperRect.top
        )
      );

      // Clean bottom padding of 24px guarantees nothing is ever cut off
      const finalHeight = Math.max(160, measuredHeight + 24);

      if (finalHeight > 50) {
        setIframeHeight((prev) => {
          if (Math.abs(prev - finalHeight) > 6) {
            return finalHeight;
          }
          return prev;
        });
      }
    } catch {
      // Sandbox fallback
    }
  }, []);

  useEffect(() => {
    setIsLoaded(false);
    const iframe = iframeRef.current;
    if (!iframe) return;

    const handleLoad = () => {
      setIsLoaded(true);
      updateHeight();

      try {
        const doc = iframe.contentDocument;
        if (!doc) return;

        // Monitor external and CID images loading
        const imgs = doc.querySelectorAll('img');
        imgs.forEach((img) => {
          if (!img.complete) {
            img.addEventListener('load', updateHeight);
            img.addEventListener('error', updateHeight);
          }
        });

        // Use ResizeObserver strictly on wrapper
        const wrapper = doc.getElementById('email-body-wrapper');
        if (typeof ResizeObserver !== 'undefined' && wrapper) {
          const ro = new ResizeObserver(() => updateHeight());
          ro.observe(wrapper);
          return () => ro.disconnect();
        }
      } catch {}
    };

    iframe.addEventListener('load', handleLoad);

    // Initial measured checks
    const t1 = setTimeout(updateHeight, 50);
    const t2 = setTimeout(updateHeight, 200);
    const t3 = setTimeout(updateHeight, 600);
    const t4 = setTimeout(updateHeight, 1200);

    return () => {
      iframe.removeEventListener('load', handleLoad);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [preparedDoc, updateHeight]);

  if (!html) {
    return (
      <div className="p-8 text-center text-[#605e5c] text-xs italic bg-white rounded-lg border border-[#edebe9]">
        (Empty message body)
      </div>
    );
  }

  return (
    <div className={`relative w-full bg-white rounded-lg border border-[#edebe9] shadow-xs overflow-hidden ${className}`}>
      {!isLoaded && (
        <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px] flex items-center justify-center z-10">
          <Loader2 className="w-5 h-5 text-[#0078d4] animate-spin" />
        </div>
      )}
      <iframe
        ref={iframeRef}
        srcDoc={preparedDoc}
        title="Email Body"
        sandbox="allow-popups allow-popups-to-escape-sandbox allow-same-origin"
        className="w-full border-0 block"
        style={{
          height: `${iframeHeight}px`,
          minHeight: '140px',
        }}
      />
    </div>
  );
}
export default EmailHtmlViewer;

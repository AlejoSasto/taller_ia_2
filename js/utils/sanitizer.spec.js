import { describe, it, expect } from "vitest";
import { escapeHtml } from "./sanitizer.js";

describe("escapeHtml", () => {
  it("escapa caracteres HTML peligrosos", () => {
    expect(escapeHtml("<script>alert('xss')</script>")).toBe(
      "&lt;script&gt;alert(&#39;xss&#39;)&lt;/script&gt;"
    );
  });

  it("escapa ampersand", () => {
    expect(escapeHtml("a & b")).toBe("a &amp; b");
  });

  it("escapa comillas dobles", () => {
    expect(escapeHtml('say "hello"')).toBe("say &quot;hello&quot;");
  });

  it("deja texto plano sin cambios", () => {
    expect(escapeHtml("Hola Music AI UdeC")).toBe("Hola Music AI UdeC");
  });
});

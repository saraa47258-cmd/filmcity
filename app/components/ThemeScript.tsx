export default function ThemeScript() {
  const script = `(() => {
  const stored = localStorage.getItem("filmcity-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const useDark = stored ? stored === "dark" : prefersDark;
  document.documentElement.classList.toggle("dark", useDark);
})();`;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

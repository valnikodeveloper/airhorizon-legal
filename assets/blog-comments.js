(() => {
  // Public site key from the AirHorizon site overview in Hakanai Connect.
  const siteKey = 'd9dc1b31-fa25-4dee-b258-649a3bce8d2a';
  const container = document.getElementById('hakanai-connect');
  if (!container) return;

  const widget = document.createElement('script');
  widget.async = true;
  widget.src = 'https://connect.hakanai.io/embed.js';
  widget.dataset.key = siteKey;
  widget.dataset.pageId = container.dataset.pageId;
  widget.dataset.locale = document.documentElement.lang;
  widget.dataset.theme = 'dark';
  widget.dataset.url = document.querySelector('link[rel="canonical"]').href;
  container.after(widget);
})();

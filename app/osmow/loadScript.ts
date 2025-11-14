// app/osmow/loadScript.ts
export function loadScript(
  id: string,
  src: string,
  dataset: Record<string, string>
) {
  // Vérifier si le script existe déjà (évite les doublons)
  if (typeof document !== 'undefined' && document.getElementById(id)) {
    return;
  }

  if (typeof document === 'undefined') {
    console.warn('loadScript: document is not available');
    return;
  }

  const script = document.createElement('script');
  script.id = id;
  script.src = src;
  script.async = true;
  script.defer = true;

  // Utiliser setAttribute pour les attributs data-* avec tirets
  // dataset ne supporte que camelCase, mais Osmow nécessite des tirets
  Object.entries(dataset).forEach(([key, value]) => {
    script.setAttribute(`data-${key}`, value);
  });

  document.body.appendChild(script);
}

export function removeScript(id: string) {
  if (typeof document === 'undefined') {
    return;
  }

  const node = document.getElementById(id);
  if (node) {
    node.remove();
  }
}


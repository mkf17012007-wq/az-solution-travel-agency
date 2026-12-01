# Optimisation des images

Pour convertir les images au format WebP ou AVIF (format moderne, plus léger), utilisez le outil **sharp** inclus dans ce projet.

## Installation

```bash
npm install sharp
```

## Conversion des images JPG existantes

Exécutez ces commandes dans le terminal à la racine du projet :

```bash
# Convertir tous les .jpg en WebP (même nom de fichier)
npx sharp -f webp *.jpg

# Convertir tous les .jpg en AVIF (nécessite la version sharp supportant AVIF)
npx sharp -a *.jpg
```

Après exécution, les fichiers `.webp` et `.avif` apparaîtront à côté des originaux. Next.js les servira automatiquement selon les capacités du navigateur.

## Utilisation dans le code

Privilégiez l'utilisation du composant `<Image>` de Next.js pour bénéficier du format adapté automatiquement :

```tsx
<Image
  src="/images/votre-image.jpg"
  alt="Description de l'image"
  width={800}
  height={600}
  loading="lazy"
/>
```

Next.js détectera les fichiers `.webp` ou `.avif` présents et les utilisera à la place du JPEG, améliorant ainsi le LCP et la taille du page.

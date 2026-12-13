# Project architecture

- Store uploaded gallery media as Lovable Assets JSON pointers; resolve their `.url` values against the published Lovable host for cross-host deployments, since external hosts do not serve Lovable's relative asset paths. Use the same resolved URL in thumbnails and enlarged views to keep binaries out of the repository.
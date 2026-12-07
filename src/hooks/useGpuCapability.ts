import { useEffect, useState } from 'react';

export interface GpuCapability {
  supportsWebGL: boolean;
  isMobile: boolean;
  prefersReducedMotion: boolean;
  tier: 'high' | 'medium' | 'fallback';
}

export function useGpuCapability(): GpuCapability {
  const [capability, setCapability] = useState<GpuCapability>({
    supportsWebGL: true,
    isMobile: false,
    prefersReducedMotion: false,
    tier: 'high',
  });

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 768px)');

    const evaluate = () => {
      let webglOk = false;
      try {
        const canvas = document.createElement('canvas');
        const gl =
          canvas.getContext('webgl2', { powerPreference: 'default' }) ||
          canvas.getContext('webgl', { powerPreference: 'default' });
        webglOk = Boolean(gl);
      } catch {
        webglOk = false;
      }

      const isMobile = mobileQuery.matches;
      const prefersReducedMotion = reducedMotionQuery.matches;
      const cores = navigator.hardwareConcurrency || 4;

      let tier: GpuCapability['tier'] = 'high';
      if (!webglOk || prefersReducedMotion) {
        tier = 'fallback';
      } else if (isMobile || cores <= 4) {
        tier = 'medium';
      }

      setCapability({
        supportsWebGL: webglOk,
        isMobile,
        prefersReducedMotion,
        tier,
      });
    };

    evaluate();
    reducedMotionQuery.addEventListener('change', evaluate);
    mobileQuery.addEventListener('change', evaluate);
    return () => {
      reducedMotionQuery.removeEventListener('change', evaluate);
      mobileQuery.removeEventListener('change', evaluate);
    };
  }, []);

  return capability;
}

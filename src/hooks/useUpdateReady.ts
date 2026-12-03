import { useEffect, useState } from 'react';
import { PWA_UPDATE_EVENT, isUpdateReady } from '../app/pwaUpdate';

/** `true` cuando un Service Worker nuevo tomó control y conviene recargar para ver la versión actual. */
export function useUpdateReady(): boolean {
  const [ready, setReady] = useState(isUpdateReady);

  useEffect(() => {
    const onReady = () => setReady(true);
    window.addEventListener(PWA_UPDATE_EVENT, onReady);
    // Por si el aviso llegó entre el primer render y la suscripción.
    if (isUpdateReady()) setReady(true);
    return () => window.removeEventListener(PWA_UPDATE_EVENT, onReady);
  }, []);

  return ready;
}

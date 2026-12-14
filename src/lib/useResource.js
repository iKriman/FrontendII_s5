import { useEffect, useState } from 'react';
export function useResource(loader) {
    const [attempt, setAttempt] = useState(0);
    const [state, setState] = useState({ loading: true, data: null, error: null });
    useEffect(() => {
        let active = true;
        setState({ loading: true, data: null, error: null });
        loader().then((data) => {
            if (active)
                setState({ loading: false, data, error: null });
        }).catch((error) => {
            if (active)
                setState({ loading: false, data: null, error: error.message });
        });
        return () => { active = false; };
    }, [loader, attempt]);
    return { ...state, retry: () => setAttempt((value) => value + 1) };
}

import {useState, useEffect} from "preact/hooks";

export type DependencyList = readonly any[]
type AsyncState<T> =
    | { status: 'loading' }
    | { status: 'success'; data: T }
    | { status: 'error'; error: Error };

export default function useQuery<T>(
    fn: () => Promise<T>,
    deps: DependencyList = [],
): AsyncState<T> {
    const [state, setState] = useState<AsyncState<T>>({status: 'loading'});

    useEffect(() => {
        let hasRun = false;
        fn().then((res) => {
            if (!hasRun) {
                setState({status: 'success', data: res});
            }
        }).catch(
            err => {
                if (!hasRun) setState({status: 'error', error: err});
            }
        );

        return () => {
            hasRun = true;
        };

    }, deps)

    return state;
}
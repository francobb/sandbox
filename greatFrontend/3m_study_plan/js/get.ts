export default function get<T>(
    objectParam: Record<string, any>,
    pathParam: string | Array<string | number>,
    defaultValue?: T,
): T | undefined {
    // if object param is empty return default value
    if (objectParam && Object.keys(objectParam).length === 0) return defaultValue;

    // check if path param is valid
    if (!pathParam) return defaultValue;

    // check if path param is not array. if not split it
    if (!Array.isArray(pathParam)) {
        pathParam = pathParam.split('.');
    }

    // loop through path param and return object at that path
    const val = pathParam.reduce((curr, next) => {
        return curr ? curr[next] : defaultValue;
    }, objectParam)

    // check if val is undefined
    if (val === undefined) return defaultValue;

}

console.log(get({ c: 2 }, 'b', 3))
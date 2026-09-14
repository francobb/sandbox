type ArrayValue = any | Array<ArrayValue>;

export default function flatten(value: Array<ArrayValue>): Array<any> {
    return value.reduce(
        // Recurse only for nested items, then concatenate the flattened chunk.
        (acc, curr) => acc.concat(Array.isArray(curr) ? flatten(curr) : curr),
        [],
    );
}

export function flattener(value: Array<ArrayValue>): Array<any> {
    return value.reduce((acc, curr) => {
        if(Array.isArray(curr)){
           return acc.concat(flattener(curr))
        } else {
            return acc.concat(curr)
        }
    }, [])
}

export function flattening(value: any[]){
    for (let i = 0; i < value.length; ) {
        if (Array.isArray(value[i])) {
            // Stay on the same index because splicing may reveal another nested array there.
            value.splice(i, 1, ...value[i]);
        } else {
            i++;
        }
    }

    return value;
}


// console.log(flattening([1, [2, [3, [4, [5]]]]]))
console.log(flattener([1, [2, [3, [4, [5]]]]]))
// console.log(flatten([1, [2, [3, [4, [5]]]]]))

/**
 * CLARIFYING Q's
 * "To make sure we're aligned — I'm building a utility that takes a nested array of arbitrary depth and returns a new,
 * fully flattened array."
 *
 * Nulls/invalid input? → "What should I return if the input is null or not an array — empty array or throw?"
 * Depth? → "Should this flatten all levels, or just one?"
 * Output? → "Should I return a new array or mutate the original?" (assume new copy)
 * Types? → "Can non-array elements be objects, null, mixed types?"
 */
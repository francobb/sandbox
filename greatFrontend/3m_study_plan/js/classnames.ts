export type ClassValue =
    | ClassArray
    | ClassDictionary
    | string
    | number
    | null
    | boolean
    | undefined;
export type ClassDictionary = Record<string, any>;
export type ClassArray = Array<ClassValue>;

/*
* classnames is a commonly used utility in modern frontend applications to conditionally join CSS class names together.
* If you've written React applications, you likely have used a similar library.
* Implement the classnames function.
*/

export default function classNames(...args: Array<ClassValue>): string {
    // defense
    if(args.length === 0) {
        return '';
    }
     return args.reduce((curr: ClassArray, next) => {
         if(!next) {
             return curr;
         }

         if(typeof next === 'string' || typeof next === 'number') {
             return curr.concat(next)
         }

         if(Array.isArray(next)){
             return curr.concat(classNames(...next))
         }

         if(typeof next === 'object' && !Array.isArray(next)){
             const dictionary = next as ClassDictionary;
             return curr.concat(Object.keys(next as ClassDictionary).filter(key => dictionary[key]))
         }
         return curr;

     }, [] as ClassArray).join(' ');
}

console.log(classNames('a', ['b', {c: true, d: false}])); // 'a b c'

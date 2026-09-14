type ThrottleFunction<T extends any[]> = (...args: T) => any;


// call the function the wait until time has passed before another can be called;
export default function throttle<T extends any[]>(
    func: ThrottleFunction<T>,
    wait: number,
): ThrottleFunction<T> {
    // conditional
    let shouldThrottle = false

    return function(this: any, ...args: T) {
       if(shouldThrottle) return;

       shouldThrottle = true;
       setTimeout(() => {
           shouldThrottle = false;
       }, wait);

       func.apply(this, args);
    };
}

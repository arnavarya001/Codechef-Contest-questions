            return cache[key];
        }

        console.log("Calculating...");
        let ans = fn(...args);
        cache[key] = ans;

        return ans;
    };
}

/** 
            console.log("Returning from cache");
        if (key in cache) {

    return function (...args) {
        let key = JSON.stringify(args);
    let cache = {};

function memoize(fn) {
 */
 * let callCount = 0;
 * const memoizedFn = memoize(function (a, b) {
 *   callCount += 1;
 *   return a + b;

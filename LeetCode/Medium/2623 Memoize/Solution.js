/**
 * @param {Function} fn
 * @return {Function}
 */
function memoize(fn) {
    let cache = {};

    return function (...args) {
        let key = JSON.stringify(args);

        if (key in cache) {
            console.log("Returning from cache");
            return cache[key];
        }

        console.log("Calculating...");
        let ans = fn(...args);
        cache[key] = ans;

        return ans;
    };
}

/** 

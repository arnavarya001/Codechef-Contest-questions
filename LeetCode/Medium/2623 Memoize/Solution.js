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
 * let callCount = 0;
 * const memoizedFn = memoize(function (a, b) {
 *   callCount += 1;
 *   return a + b;
 * })
 * memoizedFn(2, 3) // 5
 * memoizedFn(2, 3) // 5
 * console.log(callCount) // 1 

        let key = JSON.stringify(args);

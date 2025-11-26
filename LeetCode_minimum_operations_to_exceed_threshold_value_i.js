 //TC(N))==O(N)  and S(C(N))==O(1) as it requires const space alloc iteeratively
var minOperations = function (nums, k) {//minOperations () method declare
    let out = 0;//Output Initialize 
    for (let i = 0; i < nums.length; i++) {//Nums's Iteration
        if (nums[i] < k) {//Checking Num's Indx val
            out++//incr outPut
        }
    }
    return out;//printing outPut
};

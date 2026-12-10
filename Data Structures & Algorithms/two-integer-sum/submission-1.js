class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {

        for (let i = 0; i < nums.length; i++){
            const num1 = nums[i]

            for(let j = 0; j < nums.length; j++){
                const num2 = nums[j]

                if(num1 + num2 === target && i != j){
                    return [i, j]
                }
            }
        }
    }
}

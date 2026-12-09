class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let arrayTemp = []

        for (let i = 0; i < nums.length; i++) {
            const num = nums[i];

            if (arrayTemp.includes(num)) {
                return true
            } else {
                arrayTemp.push(num)
            }
        }
        return false
    }
}

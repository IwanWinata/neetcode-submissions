class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let objTemp = {}

        for (let i = 0; i < nums.length; i++) {
            const num = nums[i];

            if (!objTemp[num]) {
                objTemp[num] = 1
            } else {
                objTemp[num]++
            }
        }
        const sortedObj = Object.entries(objTemp).sort(([, a], [, b]) => a - b)

        return sortedObj.slice(-k).map(([num]) => Number(num))
    }
}

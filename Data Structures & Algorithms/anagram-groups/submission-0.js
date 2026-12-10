class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        let objStr = {};

        for (let i = 0; i < strs.length; i++) {
            const str = strs[i];
            const strSorted = str.split("").sort().join("");

            if (objStr[strSorted]) {
                objStr[strSorted] = [...objStr[strSorted], str];
            } else {
                objStr[strSorted] = [str]
            }
        }

        return Object.values(objStr)
    }
}

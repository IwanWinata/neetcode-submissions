class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let encoded = ""
        for (let i = 0; i < strs.length; i++) {
            const str = strs[i]
            let countStr = 0

            for (let j = 0; j < str.length; j++) {
                countStr++
            }
            encoded += `${countStr}#${str}`
        }

        return encoded
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let decoded = []
        let i = 0;
        while (i < str.length) {
            let j = str.indexOf('#', i);
            let len = parseInt(str.slice(i, j), 10);
            let val = str.slice(j + 1, j + 1 + len);
            decoded.push(val);
            i = j + 1 + len;
        }

        return decoded

    }
}

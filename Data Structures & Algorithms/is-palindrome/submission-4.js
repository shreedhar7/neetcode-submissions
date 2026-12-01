class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let ans = s.replace(/[^a-zA-Z0-9]/g, "").toLowerCase()

        let a = ans.split("").reverse().join("")


        if (a == ans) {
            return true
        } else {
            return false
        }
    }
}

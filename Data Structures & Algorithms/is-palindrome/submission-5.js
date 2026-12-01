class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let ans = s.replace(/[^a-zA-Z0-9]/g, "").toLowerCase()
        let left = 0
        let right = ans.length -1 

        while (left < right){
            if ( ans[left] !== ans[right]){
                return false
            }
            left ++
            right --
        }
        return true
    }
}

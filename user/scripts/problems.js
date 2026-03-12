// Problem Database
const PROBLEMS = {
    "longest_substring": {
        title: "Longest Substring Without Repeating Characters",
        difficulty: "Medium",
        description: `Given a string <code>s</code>, find the length of the <strong>longest substring</strong> without repeating characters.`,
        examples: [
            {
                input: 's = "abcabcbb"',
                output: '3',
                explanation: 'The answer is "abc", with the length of 3.'
            },
            {
                input: 's = "bbbbb"',
                output: '1',
                explanation: 'The answer is "b", with the length of 1.'
            },
            {
                input: 's = "pwwkew"',
                output: '3',
                explanation: 'The answer is "wke", with the length of 3.'
            }
        ],
        constraints: [
            "0 <= s.length <= 5 * 10^4",
            "s consists of English letters, digits, symbols and spaces."
        ],
        template: {
            java: `class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        \n    }\n}`,
            python: `class Solution:\n    def lengthOfLongestSubstring(self, s: str) -> int:\n        pass`,
            c: `int lengthOfLongestSubstring(char * s){\n\n}`,
            cpp: `class Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        \n    }\n};`,
            javascript: `/**\n * @param {string} s\n * @return {number}\n */\nvar lengthOfLongestSubstring = function(s) {\n    \n};`
        }
    },
    "group_anagrams": {
        title: "Group Anagrams",
        difficulty: "Medium",
        description: `Given an array of strings <code>strs</code>, group the <strong>anagrams</strong> together. You can return the answer in <strong>any order</strong>.`,
        examples: [
            {
                input: 'strs = ["eat","tea","tan","ate","nat","bat"]',
                output: '[["bat"],["nat","tan"],["ate","eat","tea"]]'
            },
            {
                input: 'strs = [""]',
                output: '[[""]]'
            }
        ],
        constraints: [
            "1 <= strs.length <= 10^4",
            "0 <= strs[i].length <= 100",
            "strs[i] consists of lowercase English letters."
        ],
        template: {
            java: `class Solution {\n    public List<List<String>> groupAnagrams(String[] strs) {\n        \n    }\n}`,
            python: `class Solution:\n    def groupAnagrams(self, strs: List[str]) -> List[List[str]]:\n        pass`
        }
    }
};

// Export for global use if module system matches, else attach to window
window.PROBLEMS = PROBLEMS;

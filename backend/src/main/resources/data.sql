-- ============================================================
-- LearnMore Database Seed Script
-- Run this in MySQL Workbench after the backend has started
-- (which creates all the empty tables automatically)
-- ============================================================

USE learnmore_db;

-- ============================================================
-- 1. USERS
-- ============================================================
INSERT INTO users (name, email, password, role) VALUES
('Chanikya Venkitila', 'chanikyavenkitila@gmail.com', 'Chani@2004', 'STUDENT'),
('Rahul Kumar',        'rahul.kumar@example.com',     'Rahul@2004', 'STUDENT'),
('Sneha Gupta',        'sneha.gupta@example.com',     'Sneha@2004', 'STUDENT'),
('Admin LearnMore',    'admin@learnmore.com',          'Admin@2024', 'ADMIN');

-- ============================================================
-- 2. USER PROFILES
-- ============================================================
INSERT INTO user_profiles (user_id, phone, bio, graduation_year) VALUES
(1, '+91 98765 43210', 'Passionate about Java and full-stack development.', 2025),
(2, '+91 91234 56789', 'DSA enthusiast and competitive programmer.', 2025),
(3, '+91 99876 54321', 'Frontend developer who loves React and design.', 2026);

-- ============================================================
-- 3. ADMIN PROFILES
-- ============================================================
INSERT INTO admin_profiles (user_id, display_name, initials) VALUES
(4, 'Admin', 'AD');

-- ============================================================
-- 4. COURSES (instructor_id = Admin user id = 4)
-- ============================================================
INSERT INTO courses (title, description, instructor_id, thumbnail_url, video_url) VALUES
('Full Stack Web Development',
 'Master HTML, CSS, JavaScript, React and Node.js to build modern web applications from scratch.',
 4,
 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=500&auto=format&fit=crop&q=60',
 'https://youtube.com/playlist?list=PLu0W_9lII9agq5TrH9XLIKQvv0iaF2X3w'),

('Data Structures & Algorithms in Java',
 'Ace your coding interviews with our comprehensive DSA course covering arrays, trees, graphs and dynamic programming.',
 4,
 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=500&auto=format&fit=crop&q=60',
 'https://youtube.com/playlist?list=PLgUwDviBIf0oF6QL8m22w1hIDC1vJ_BHz'),

('System Design Mastery',
 'Learn how to design scalable systems, microservices, and databases. Perfect for senior developer roles.',
 4,
 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=500&auto=format&fit=crop&q=60',
 'https://youtube.com/playlist?list=PLMCXHnjXnTnvo6alSjVkgxV-VH6EPyvoX'),

('Python for Data Science',
 'Learn Python, NumPy, Pandas, and Machine Learning fundamentals with hands-on projects.',
 4,
 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=500&auto=format&fit=crop&q=60',
 'https://youtube.com/playlist?list=PLQVvvaa0QuDfKTOs3Keq_kaG2P55YRn5v');

-- ============================================================
-- 5. ENROLLMENTS (Chanikya enrolled in courses 1 & 2)
-- ============================================================
INSERT INTO enrollments (user_id, course_id, progress) VALUES
(1, 1, 65),
(1, 2, 30),
(2, 2, 80),
(3, 1, 20),
(3, 4, 10);

-- ============================================================
-- 6. LIVE CLASSES
-- ============================================================
INSERT INTO live_classes (course_id, instructor_id, class_date, class_time, meeting_link, recording_link) VALUES
(1, 4, '2026-04-15', '10:00:00', 'https://zoom.us/j/1234567890', NULL),
(2, 4, '2026-04-16', '14:00:00', 'https://zoom.us/j/9876543210', 'https://youtube.com/watch?v=example1'),
(3, 4, '2026-04-18', '11:00:00', 'https://meet.google.com/abc-defg', NULL);

-- ============================================================
-- 7. PRACTICE PROBLEMS
-- ============================================================
INSERT INTO practice_problems (course_id, title, difficulty, description, sample_input, sample_output) VALUES
(2, 'Two Sum',
 'Easy',
 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
 '[2,7,11,15], target = 9',
 '[0,1]'),

(2, 'Longest Substring Without Repeating Characters',
 'Medium',
 'Given a string s, find the length of the longest substring without repeating characters.',
 's = "abcabcbb"',
 '3'),

(2, 'Merge K Sorted Lists',
 'Hard',
 'You are given an array of k linked-lists lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list.',
 '[[1,4,5],[1,3,4],[2,6]]',
 '[1,1,2,3,4,4,5,6]'),

(2, 'Binary Search',
 'Easy',
 'Given an array of integers nums which is sorted in ascending order, and an integer target, write a function to search target in nums.',
 'nums = [-1,0,3,5,9,12], target = 9',
 '4'),

(2, 'Group Anagrams',
 'Medium',
 'Given an array of strings strs, group the anagrams together.',
 '["eat","tea","tan","ate","nat","bat"]',
 '[["bat"],["nat","tan"],["ate","eat","tea"]]');

-- ============================================================
-- 8. COMPANIES
-- ============================================================
INSERT INTO companies (name) VALUES
('Google'),
('Amazon'),
('Microsoft'),
('Infosys'),
('TCS'),
('Wipro');

-- ============================================================
-- 9. COMPANY QUESTIONS
-- ============================================================
INSERT INTO company_questions (company_id, question, sample_input, sample_output, solution) VALUES
(1, 'Find the median of two sorted arrays. Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median.',
 '[1,3], [2]', '2.0', 'Use binary search on the smaller array to find the partition point.'),

(2, 'Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.',
 '[0,1,0,2,1,0,1,3,2,1,2,1]', '6', 'Use two-pointer approach with left and right walls.'),

(3, 'Implement an LRU Cache that supports get and put operations in O(1) time.',
 'LRUCache(2), put(1,1), put(2,2), get(1), put(3,3), get(2)', '-1', 'Use a combination of HashMap and doubly linked list.'),

(4, 'Given a string s, check if it can be constructed by taking a substring of it and appending multiple copies of the substring.',
 's = "abcabc"', 'true', 'Check if s is a substring of s+s excluding the first and last characters.'),

(5, 'Find the maximum subarray sum using Kadane algorithm.',
 '[-2,1,-3,4,-1,2,1,-5,4]', '6', 'Keep track of current sum and max sum while iterating.');

-- ============================================================
-- 10. PLACEMENTS
-- ============================================================
INSERT INTO placements (company_id, job_role, package, location, requirement) VALUES
(1, 'Software Engineer',    '25 LPA', 'Bangalore',  'Java, Data Structures, System Design'),
(2, 'SDE-1',               '18 LPA', 'Hyderabad',  'Python, AWS, Problem Solving'),
(3, 'Software Developer',   '20 LPA', 'Pune',       'C#, .NET, SQL Server'),
(4, 'Associate Developer',  '6.5 LPA','Bangalore',  'Java, SQL, Spring Boot'),
(5, 'Junior Developer',     '5 LPA',  'Chennai',    'Java, Selenium, Testing'),
(6, 'Software Engineer',    '8 LPA',  'Hyderabad',  'Full Stack, React, Node.js');

-- ============================================================
-- 11. DOUBTS (Chanikya has submitted doubts)
-- ============================================================
INSERT INTO doubts (user_id, course_id, question, status) VALUES
(1, 2, 'What is the difference between BFS and DFS? When should I use each?', 'Resolved'),
(1, 1, 'How do I connect React frontend to a Spring Boot backend using fetch API?', 'Pending'),
(2, 2, 'Can you explain Dynamic Programming with a clear example?', 'Pending'),
(3, 1, 'What is CORS and why do I get CORS errors when calling my backend?', 'Resolved');

-- ============================================================
-- 12. DOUBT REPLIES (replies from admin user id=4)
-- ============================================================
INSERT INTO doubt_replies (doubt_id, admin_id, reply) VALUES
(1, 4, 'BFS explores all neighbors at current depth before going deeper - use it for shortest path. DFS goes as deep as possible first - use it for cycle detection and topological sorting.'),
(4, 4, 'CORS (Cross-Origin Resource Sharing) is a browser security feature. Add @CrossOrigin(origins="*") to your Spring Boot controllers to allow frontend access from different ports.');

-- ============================================================
-- VERIFY: Check all tables have data
-- ============================================================
SELECT 'users' as table_name, COUNT(*) as records FROM users
UNION ALL SELECT 'courses', COUNT(*) FROM courses
UNION ALL SELECT 'enrollments', COUNT(*) FROM enrollments
UNION ALL SELECT 'practice_problems', COUNT(*) FROM practice_problems
UNION ALL SELECT 'companies', COUNT(*) FROM companies
UNION ALL SELECT 'placements', COUNT(*) FROM placements
UNION ALL SELECT 'doubts', COUNT(*) FROM doubts;

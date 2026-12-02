# CSE Computing Lab – 48 Drag-and-Drop Games

Spring Boot 3 / Java 21 / Thymeleaf. Run with:

    mvn spring-boot:run      # then open http://localhost:8080

Structure
- `LabController.java`      – the 48 lab titles, slugs, icons, categories
- `static/js/lab-data.js`   – game content for every lab (rounds of drag-drop, matching, sequencing, quizzes)
- `static/js/lab-engine.js` – drag-and-drop engine (mouse + touch, tap-to-place fallback) and special games
                              (binary slots, Lightbot, sorting animation, binary search, stack tower, pixel art)
- `static/js/cartoon-art.js`– card artwork

To edit a game, change its entry in `lab-data.js`. Round types: drop, seq, quiz, binary, robot, sort, search, stack, pixels.

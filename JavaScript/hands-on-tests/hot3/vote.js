let upvotes = 0;
        let downvotes = 0;

        const upvoteBtn = document.getElementById("upvoteBtn");
        const downvoteBtn = document.getElementById("downvoteBtn");

        const upvotesDisplay = document.getElementById("upvotes");
        const downvotesDisplay = document.getElementById("downvotes");
        const scoreDisplay = document.getElementById("score");

        function updateRatings() {

            const totalScore = upvotes - downvotes;

            upvotesDisplay.textContent = upvotes;
            downvotesDisplay.textContent = downvotes;
            scoreDisplay.textContent = totalScore;

        }

        upvoteBtn.addEventListener("click", function() {

            upvotes++;

            updateRatings();

        });

        downvoteBtn.addEventListener("click", function() {

            downvotes++;

            updateRatings();

        });
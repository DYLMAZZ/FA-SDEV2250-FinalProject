
// Store the Flip counter instance
let counter;

// Initialize Flip counter
window.setupFlip = function(tick) {
    counter = tick;
};

// Wait until the document is ready
$(document).ready(function() {

    // Handle clicks on all three buttons
    $(".addHours").click(function() {

        if (counter) {

            // Get the number of hours from the clicked button
            let hours = Number($(this).data("hours"));

            // Increase the counter
            counter.value = Number(counter.value) + hours;

            // Update the status message
            $("#status").text(
                hours + (hours === 1
                    ? " hour added!"
                    : " hours added!")
            );

        }

    });

});

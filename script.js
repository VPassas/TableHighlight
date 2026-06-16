$(function () {
    // Index of the currently highlighted data row.
    // -1 means no row is highlighted (the initial state).
    let current = -1;

    const rows = $("#contacts tbody tr");

    // Button Next: highlight the next data row in red, reset the previous one.
    $("#nextBtn").on("click", function () {
        // Reset the previously highlighted row back to black
        if (current >= 0) {
            rows.eq(current).css("color", "black");
        }

        // Move to the next row (stop at the last row)
        if (current < rows.length - 1) {
            current++;
        }

        rows.eq(current).css("color", "red");
    });

    // Button Clear: return all rows to black and reset the highlight.
    $("#clearBtn").on("click", function () {
        rows.css("color", "black");
        current = -1;
    });
});

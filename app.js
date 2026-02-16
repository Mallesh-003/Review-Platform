var editIndex = -1;

function addReview() {

    var name = document.getElementById("name").value;
    var batch = document.getElementById("batch").value;
    var review = document.getElementById("review").value;
    var rating = document.getElementById("rating").value;

    if(name === "" || batch === "" || review === "" || rating === "") {
        alert("Please fill all fields");
        return;
    }

    var reviewData = {
        name: name,
        batch: batch,
        review: review,
        rating: rating
    };

    var reviews = localStorage.getItem("reviews");

    if(reviews === null) {
        reviews = [];
    } else {
        reviews = JSON.parse(reviews);
    }

    if(editIndex === -1) {
        reviews.push(reviewData);
    } else {
        reviews[editIndex] = reviewData;
        editIndex = -1;
    }

    localStorage.setItem("reviews", JSON.stringify(reviews));

    loadReviews();

    // Clear fields
    document.getElementById("name").value = "";
    document.getElementById("batch").value = "";
    document.getElementById("review").value = "";
    document.getElementById("rating").value = "";
}

function loadReviews() {

    var reviews = localStorage.getItem("reviews");

    if(reviews === null) {
        reviews = [];
    } else {
        reviews = JSON.parse(reviews);
    }

    var reviewsDiv = document.getElementById("reviews");
    reviewsDiv.innerHTML = "";

    for(var i = 0; i < reviews.length; i++) {

        reviewsDiv.innerHTML += 
        "<div class='reviewBox'>" +
        "<h3>" + reviews[i].name + "</h3>" +
        "<p><b>Batch No:</b> " + reviews[i].batch + "</p>" +
        "<p>" + reviews[i].review + "</p>" +
        "<b>Rating: " + reviews[i].rating + "</b><br><br>" +
        "<button class='action-btn' onclick='editReview(" + i + ")'>Edit</button>" +
        "<button onclick='deleteReview(" + i + ")'>Delete</button>" +
        "</div>";
    }
}

function deleteReview(index) {

    var reviews = JSON.parse(localStorage.getItem("reviews"));
    reviews.splice(index, 1);
    localStorage.setItem("reviews", JSON.stringify(reviews));

    loadReviews();
}

function editReview(index) {

    var reviews = JSON.parse(localStorage.getItem("reviews"));

    document.getElementById("name").value = reviews[index].name;
    document.getElementById("batch").value = reviews[index].batch;
    document.getElementById("review").value = reviews[index].review;
    document.getElementById("rating").value = reviews[index].rating;

    editIndex = index;
}

window.onload = loadReviews;

javascript
document.addEventListener('DOMContentLoaded', () => {
    // Like button functionality
    const likeButtons = document.querySelectorAll('.like-btn');

    likeButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Toggle between outline heart and filled heart
            button.classList.toggle('far'); // outline heart
            button.classList.toggle('fas'); // filled heart
            button.classList.toggle('liked'); // Apply red color and animation

            // You could also add logic here to update a like count or send to a backend
            console.log('Like button toggled!');
        });
    });

    // Optional: Add a simple focus effect for comment input
    const commentInputs = document.querySelectorAll('.add-comment input');
    commentInputs.forEach(input => {
        input.addEventListener('input', () => {
            const postButton = input.nextElementSibling; // The 'Post' button
            if (input.value.trim().length > 0) {
                postButton.style.opacity = '1';
                postButton.style.cursor = 'pointer';
            } else {
                postButton.style.opacity = '0.5';
                postButton.style.cursor = 'default';
            }
        });
    });
});
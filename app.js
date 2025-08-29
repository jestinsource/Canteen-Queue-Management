document.addEventListener('DOMContentLoaded', function () {
    const { jsPDF } = window.jspdf;
    
    const primaryScreen = document.getElementById('primary-screen');
    const userScreen = document.getElementById('user-screen');
    const ownerScreen = document.getElementById('owner-screen');
    const userBtn = document.getElementById('userBtn');
    const ownerBtn = document.getElementById('ownerBtn');
    const getTokenBtn = document.getElementById('getTokenBtn');
    const printTokenBtn = document.getElementById('printTokenBtn');
    const viewTokenIncomeBtn = document.getElementById('viewTokenIncomeBtn');
    const clearQueueBtn = document.getElementById('clearQueueBtn');
    const printQueueBtn = document.getElementById('printQueueBtn');
    const tokenDisplay = document.getElementById('tokenDisplay');
    const ownerDisplay = document.getElementById('ownerDisplay');
    const backToPrimaryFromUser = document.getElementById('backToPrimaryFromUser');
    const backToPrimaryFromOwner = document.getElementById('backToPrimaryFromOwner');
    const verifyPasswordBtn = document.getElementById('verifyPasswordBtn');
    const ownerPasswordInput = document.getElementById('ownerPassword');
    const feedbackTextArea = document.getElementById('feedback');
    const submitFeedbackBtn = document.getElementById('submitFeedbackBtn');
    const itemSelect = document.getElementById('itemSelect');
    const paymentSelect = document.getElementById('paymentSelect');

    let queue = [];
    let tokenCounter = 1;
    const correctPassword = "0007770"; // Owner password

    // Primary Screen Buttons
    userBtn.addEventListener('click', function () {
        primaryScreen.classList.add('hidden');
        userScreen.classList.remove('hidden');
    });

    ownerBtn.addEventListener('click', function () {
        primaryScreen.classList.add('hidden');
        ownerScreen.classList.remove('hidden');
    });

    // Back Buttons
    backToPrimaryFromUser.addEventListener('click', function () {
        userScreen.classList.add('hidden');
        primaryScreen.classList.remove('hidden');
    });

    backToPrimaryFromOwner.addEventListener('click', function () {
        ownerScreen.classList.add('hidden');
        primaryScreen.classList.remove('hidden');
    });

    // Owner Password Verification
    verifyPasswordBtn.addEventListener('click', function () {
        const enteredPassword = ownerPasswordInput.value;
        if (enteredPassword === correctPassword) {
            alert("Password correct! Access granted.");
        } else {
            alert("Incorrect password. Please try again.");
        }
    });

    // User Screen - Get Token
    getTokenBtn.addEventListener('click', function () {
        const userName = document.getElementById('userName').value;
        const registrationNumber = document.getElementById('registrationNumber').value;
        const items = Array.from(itemSelect.selectedOptions).map(option => option.value).join(', ');
        const paymentMethod = paymentSelect.value;

        if (userName && registrationNumber && items) {
            const token = {
                id: tokenCounter++,
                name: userName,
                registrationNumber: registrationNumber,
                items: items,
                paymentMethod: paymentMethod,
                time: new Date().toLocaleString(),
                feedback: ''
            };
            queue.push(token);
            displayToken(token);
        } else {
            alert('Please fill all fields!');
        }
    });

    // User Screen - Print Token as PDF
    printTokenBtn.addEventListener('click', function () {
        const token = queue[queue.length - 1];
        if (token) {
            const doc = new jsPDF();
            doc.text(`Token ID: ${token.id}`, 10, 10);
            doc.text(`Name: ${token.name}`, 10, 20);
            doc.text(`Registration Number: ${token.registrationNumber}`, 10, 30);
            doc.text(`Items: ${token.items}`, 10, 40);
            doc.text(`Payment Method: ${token.paymentMethod}`, 10, 50);
            doc.text(`Time: ${token.time}`, 10, 60);
            doc.save('token.pdf');
        } else {
            alert('No token to print!');
        }
    });

    // Owner Screen - View Token and Income
    viewTokenIncomeBtn.addEventListener('click', function () {
        ownerDisplay.innerHTML = queue.map((token, index) => {
            const rankClass = index === queue.length - 1 ? 'highlight' : '';
            return `
                <div class="${rankClass}">
                    Rank: ${index + 1}<br>
                    Token ID: ${token.id}<br>
                    Name: ${token.name}<br>
                    Registration Number: ${token.registrationNumber}<br>
                    Items: ${token.items}<br>
                    Payment: ${token.paymentMethod}<br>
                    Time: ${token.time}<br><br>
                </div>
            `;
        }).join('');
    });

    // Owner Screen - Clear Queue
    clearQueueBtn.addEventListener('click', function () {
        queue = [];
        tokenCounter = 1;
        ownerDisplay.innerHTML = 'Queue cleared!';
    });

    // Owner Screen - Print Today's Queue as PDF
    printQueueBtn.addEventListener('click', function () {
        if (queue.length > 0) {
            const doc = new jsPDF();
            queue.forEach((token, index) => {
                doc.text(`Token ID: ${token.id}`, 10, 10 + index * 20);
                doc.text(`Name: ${token.name}`, 10, 20 + index * 20);
                doc.text(`Registration Number: ${token.registrationNumber}`, 10, 30 + index * 20);
                doc.text(`Items: ${token.items}`, 10, 40 + index * 20);
                doc.text(`Payment: ${token.paymentMethod}`, 10, 50 + index * 20);
                doc.text(`Time: ${token.time}`, 10, 60 + index * 20);
                doc.text('--------------------------', 10, 70 + index * 20);
            });
            doc.save('queue.pdf');
        } else {
            alert('Queue is empty!');
        }
    });

    // Submit Feedback
    submitFeedbackBtn.addEventListener('click', function () {
        const feedback = feedbackTextArea.value;
        const token = queue[queue.length - 1];
        if (token && feedback) {
            token.feedback = feedback;
            alert('Thank you for your feedback!');
            feedbackTextArea.value = ''; // Clear feedback field
        }
    });

    // Display Token
    function displayToken(token) {
        tokenDisplay.textContent = `
            Name: ${token.name}
            Registration Number: ${token.registrationNumber}
            Items: ${token.items}
            Payment Method: ${token.paymentMethod}
            Time: ${token.time}
        `;
    }
});

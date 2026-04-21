function calculateBill() {
    // Get values from the inputs, default to 0 if left blank
    const rent = parseFloat(document.getElementById('rent').value) || 0;
    const utilities = parseFloat(document.getElementById('utilities').value) || 0;
    const internet = parseFloat(document.getElementById('internet').value) || 0;
    const electricity = parseFloat(document.getElementById('electricity').value) || 0;

    // Calculate the total
    const total = rent + utilities + internet + electricity;

    // Format the summary string
    const summaryText = `
        <strong>Room Rent:</strong> ৳${rent.toFixed(2)}<br>
        <strong>Utilities:</strong> ৳${utilities.toFixed(2)}<br>
        <strong>Internet:</strong> ৳${internet.toFixed(2)}<br>
        <strong>Electricity:</strong> ৳${electricity.toFixed(2)}<br><br>
        <span style="font-size: 1.2em; color: #bb86fc;"><strong>Total Amount Due: ৳${total.toFixed(2)}</strong></span>
    `;

    // Display the result with animation
    const resultBox = document.getElementById('result-box');
    const summaryParagraph = document.getElementById('summary-text');

    summaryParagraph.innerHTML = summaryText;
    
    // Trigger the slide-up animation
    resultBox.classList.remove('hidden');
    resultBox.classList.add('slide-up');
}
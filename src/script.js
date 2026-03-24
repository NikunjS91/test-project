document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('myButton');
    const result = document.getElementById('result');
    
    button.addEventListener('click', function() {
        result.textContent = 'Button clicked! ✓';
        result.style.color = '#28a745';
    });
    
    console.log('Page loaded successfully!');
});

const quotes = [
    '"The secret of getting ahead is getting started." – Mark Twain',
    '"Don’t limit your challenges. Challenge your limits." – Unknown',
    '"You are stronger than you think." – Unknown',
    '"If you can dream it, you can do it." – Walt Disney',
    '"Hard work beats talent when talent doesn’t work hard." – Tim Notke',
    '"Stay positive, work hard, make it happen." – Unknown',
    '"The future depends on what you do today." – Mahatma Gandhi',
    '"Mistakes are proof that you are trying." – Unknown',
    '"Keep your face always toward the sunshine and shadows will fall behind you." – Walt Whitman',
    '"Don’t be afraid to give up the good to go for the great." – John D. Rockefeller',
    '"Every moment is a fresh beginning." – T.S. Eliot',
    '"Believe in yourself and all that you are." – Christian D. Larson',
    '"With the new day comes new strength and new thoughts." – Eleanor Roosevelt',
    '"The only way to do great work is to love what you do." – Steve Jobs',
    '"Go the extra mile. It’s never crowded." – Wayne Dyer',
];

function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    document.getElementById("quote").innerText = quotes[randomIndex];
}
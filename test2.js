var words = ["Wonderful", "Joyful", "Happiness", "Time", "Task", "Apple"];

for (var i = 0; i < words.length; i++) {
    if (/^[^aA]{6,}$/.test(words[i])) {
        console.log(words[i]);
    }
}
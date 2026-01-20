function findSchool() {
    let age = Number(document.getElementById("ageInput").value);
    let message = "";

    if (age >= 2 && age <= 4) {
        message = "🏫 QURAN";
    }
    else if (age >= 5 && age <= 10) {
        message = "📚 DUGSI HOOSE";
    }
    else if (age >= 11 && age <= 16) {
        message = "🏫 DUGSI DHEXE";
    }
    else if (age === 17 || age === 18) {
        message = "🎓 DUGSI SARE";
    }
    else if (age >= 19 && age <= 22) {
        message = "🏛 JAMACAD";
    }
    else if (age < 2 || age > 22) {
        message = "❗ Please enter a valid school age in the UK.";
    }

    document.getElementById("result").textContent = message;
}

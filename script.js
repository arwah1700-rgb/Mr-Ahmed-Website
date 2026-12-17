
const bookingForm = document.getElementById("booking-form");

bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const studentName = document.getElementById("student-name").value.trim();
    const studentStage = document.getElementById("student-stage").value;
    const studentGrade = document.getElementById("student-grade").value;
    const lessonType = document.getElementById("lesson-type").value;
    const guardianPhone = document.getElementById("guardian-phone").value.trim();
    const bookingNotes = document.getElementById("booking-notes").value.trim();

    const messageBox = document.getElementById("booking-message");

    if (
        !studentName ||
        !studentStage ||
        !studentGrade ||
        !lessonType ||
        !guardianPhone
    ) {
        messageBox.textContent = "من فضلك أكمل جميع البيانات المطلوبة.";
        return;
    }

    const phonePattern = /^(01)[0125][0-9]{8}$/;

    if (!phonePattern.test(guardianPhone)) {
        messageBox.textContent = "من فضلك أدخل رقم هاتف مصري صحيح.";
        return;
    }

    const whatsappMessage =
        `طلب حجز حصة جديدة\n\n` +
        `اسم الطالب: ${studentName}\n` +
        `المرحلة الدراسية: ${studentStage}\n` +
        `الصف الدراسي: ${studentGrade}\n` +
        `نوع الحصة: ${lessonType}\n` +
        `رقم ولي الأمر: ${guardianPhone}\n` +
        `ملاحظات: ${bookingNotes || "لا توجد"}\n\n` +
        `تم إرسال الطلب من موقع الأستاذ أحمد المؤذن.`;

    const encodedMessage = encodeURIComponent(whatsappMessage);

    const teacherWhatsApp = "201128521094";

    const whatsappURL =
        `https://wa.me/${teacherWhatsApp}?text=${encodedMessage}`;

    messageBox.textContent =
        "تم تجهيز طلبك. أكمل الإرسال من واتساب بالضغط على Send.";

    window.open(whatsappURL, "_blank");

});

const quizForm = document.getElementById("quiz-form");

const quizResult = document.getElementById("quiz-result");

// Correct answers
const correctAnswers = {
    q1: "b",
    q2: "b",
    q3: "c",
    q4: "a",
    q5: "b",
    q6: "b",
    q7: "c",
    q8: "a"
};

const answerExplanations = {
    q1: "مدرسة اسم؛ لأنها تدل على شيء.",
    q2: "الطالب هو الفاعل؛ لأنه قام بالقراءة.",
    q3: "يكتب فعل مضارع.",
    q4: "علامة رفع المبتدأ المفرد هي الضمة.",
    q5: "لا تهمل أسلوب نهي.",
    q6: "جمع كتاب هو كُتُب.",
    q7: "الفيلم هو المفعول به؛ لأنه وقع عليه فعل المشاهدة.",
    q8: "أحمد تبدأ بهمزة قطع."
};

quizForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let score = 0;

    let correctionHTML = "";

    const totalQuestions = Object.keys(correctAnswers).length;

    for (let question in correctAnswers) {

        const selectedAnswer = quizForm.querySelector(
            `input[name="${question}"]:checked`
        );

        const questionNumber = question.replace("q", "");

        if (selectedAnswer.value === correctAnswers[question]) {

            score++;

            correctionHTML += `
                <p class="correct-answer">
                    السؤال ${questionNumber}: إجابة صحيحة
                </p>
            `;

        } else {

            correctionHTML += `
                <p class="wrong-answer">
                    السؤال ${questionNumber}: إجابة غير صحيحة.
                    ${answerExplanations[question]}
                </p>
            `;

        }

    }

    const percentage = Math.round((score / totalQuestions) * 100);

    let level = "";

    if (percentage >= 90) {
        level = "ممتاز - مستوى قوي جدًا";
    } else if (percentage >= 75) {
        level = "جيد جدًا - لديك أساس قوي";
    } else if (percentage >= 50) {
        level = "جيد - تحتاج إلى بعض التدريب";
    } else {
        level = "تحتاج إلى مراجعة وتدريب أكثر";
    }

    quizResult.innerHTML = `
        <h3>نتيجة الاختبار</h3>

        <p>درجتك: ${score} من ${totalQuestions}</p>

        <p>النسبة المئوية: ${percentage}%</p>

        <h3>${level}</h3>

        <div class="quiz-correction">
            <h3>تصحيح إجاباتك</h3>
            ${correctionHTML}
        </div>

        <button type="button" id="retry-quiz" class="btn">
            إعادة الاختبار
        </button>
    `;

    quizResult.style.display = "block";

    // Scroll to result
    quizResult.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    // Retry button
    document.getElementById("retry-quiz").addEventListener("click", function () {

        quizForm.reset();

        quizResult.style.display = "none";

        quizForm.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(function (item) {

    const question = item.querySelector(".faq-question");

    question.addEventListener("click", function () {

        // Close other questions
        faqItems.forEach(function (otherItem) {

            if (otherItem !== item) {
                otherItem.classList.remove("active");
            }

        });

        // Toggle current question
        item.classList.toggle("active");

    });

});

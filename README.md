<p align="center"><img src="logo.png" alt="Dalia Alotibi" width="380"></p>

# ⚒️ QuizForge | مصنع الاختبارات

A reusable tool for trainers. Write quiz questions in a **plain-text format**, test them in an **interactive preview**, and export a **GIFT** file that Moodle imports directly (*Question bank → Import → GIFT*).

**▶ Open the tool:** https://dalyasg.github.io/quizforge-moodle/

## Syntax
```text
Q: Which device forwards packets between networks?
* Router          ← correct
- Switch          ← wrong
# Routers work at layer 3.   ← feedback

TF: MFA adds a second proof of identity = true
SA: What translates names to IPs? = DNS | Domain Name System
```

## Features
- Multiple choice, true/false and short answer (with several accepted answers)
- Validation that flags a choice question with no single correct answer
- Export to `.gift` (Moodle) or `.json`, or copy to the clipboard
- Questions are saved in your browser between sessions
- Arabic and English UI, and Arabic questions are fully supported

Born from real work: building question banks for Moodle courses in less time.

## Project structure
```
index.html      markup
css/style.css   styles (brand palette, RTL/LTR layout)
js/i18n.js      Arabic/English interface switch
js/app.js       application logic
```

---
Built by **Dalia Alotibi** · Moodle LMS & IT Trainer

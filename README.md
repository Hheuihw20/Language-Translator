🌐 Language Translator Web App
A simple, responsive language translator built using HTML, CSS, and JavaScript. It uses the MyMemory Translation API to translate text between multiple languages through an easy-to-use interface.
✨ Features
- Translate text between 11 selectable languages.
- Select source and target languages.
- Swap source and target languages.
- Copy translated text to the clipboard.
- Listen to translated text using text-to-speech.
- View a character counter and translation status.
- Responsive design for desktop and mobile devices.
- Input validation and API error handling.
🛠️ Technologies Used
Technology	Purpose
HTML5	Application structure
CSS3	Styling and responsive layout
JavaScript	Application logic and API integration
MyMemory Translation API	Text translation
Clipboard API	Copy translated text
Web Speech API	Text-to-speech functionality
🌍 Language Options
English, Hindi, Spanish, French, German, Japanese, Chinese (Simplified), Arabic, Bengali, Tamil, and Marathi. Availability and translation quality may vary by language pair.
📁 Project Structure
Language-Translator/
├── index.html    # HTML, CSS and JavaScript
└── README.md     # Project documentation
🚀 Getting Started
1. Download or clone this repository using GitHub's Code menu.
2. Open the project folder in VS Code.
3. Open index.html in a browser, preferably using the Live Server extension.
4. Enter the text you want to translate.
5. Select the source and target languages.
6. Click Translate Text to view the result.
7. Use Copy text or Listen as needed.
No package installation or API key is required for the basic example. An internet connection is required for translation.
⚙️ How It Works
1. The user enters text and selects two languages.
2. JavaScript validates the input and sends an asynchronous HTTP request using fetch().
3. The MyMemory API processes the request and returns a JSON response.
4. JavaScript extracts the translated text and displays it on the screen.
5. The user can copy the result or listen to it using browser speech synthesis.
🔗 API Integration
This project uses the MyMemory Translation API.

Example request for English-to-Hindi translation:
https://api.mymemory.translated.net/get?q=Hello&langpair=en%7Chi
The translated result is retrieved from responseData.translatedText in the JSON response.
📚 Learning Outcomes
- DOM manipulation and event handling
- REST API integration using Fetch API
- Asynchronous JavaScript and async/await
- JSON response processing
- Responsive web design
- Error handling and browser API integration
⚠️ Limitations
- MyMemory has request-size and usage limits. The interface's 5,000-character counter does not guarantee that the API will accept that much text in one request; the API documents a 500-byte query limit.
- Translation accuracy depends on the external service.
- Text-to-speech availability depends on the browser and installed voices.
- Clipboard functionality may require localhost or HTTPS.
- Input text is sent to an external service; avoid submitting confidential information.
🔮 Future Improvements
- Automatic language detection
- Translation history
- Dark mode
- Voice input
- Long-text translation through request chunking
- Google Cloud Translation or Microsoft Translator integration through a secure backend
🤝 Contributions
Suggestions, bug reports, and improvements are welcome. Feel free to fork the repository and submit a pull request.
⭐ Support
If you find this project helpful, consider giving the repository a star.
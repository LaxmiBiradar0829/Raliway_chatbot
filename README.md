🚆 RailAI – AI-Powered Railway Chatbot

RailAI is an intelligent railway assistant that helps users access train-related information through natural language conversations. The chatbot uses the Groq Large Language Model (LLM) to understand user queries and provide information such as train routes, schedules, ticket prices, coach details, and travel-related assistance in a simple and interactive manner.

📌 Features
- 🤖 AI-powered conversational railway assistant
- 🚆 Train route and journey information
- ⏰ Train timings and travel duration
- 💰 Ticket price details
- 💺 Coach information (Sleeper, 3AC, 2AC, etc.)
- 📍 Train stops and route details
- 🎫 Direct booking link to IRCTC
- 🌐 Natural language query support
- 🎨 Modern and responsive user interface
- ⚡ Real-time AI-generated responses

🛠️ Technologies Used
Frontend
- HTML5
- CSS3
- JavaScript
Backend
- Python
- Flask
AI Integration
- Groq API
- Llama 3.3 70B Versatile Model

📂 Project Structure

RailAI
│
├── app.py
│
├── templates
│   └── index.html
│
├── static
│   ├── style.css
│   └── script.js
│
├── requirements.txt
│
└── README.md

🚀 Installation and Setup

\Step 1: Clone the Repository

```bash
git clone https://github.com/your-username/RailAI.git
cd RailAI
```

Step 2: Create a Virtual Environment

```bash
python -m venv venv
```
Activate the virtual environment:

Windows:
```bash
venv\Scripts\activate
```
Linux/Mac:
```bash
source venv/bin/activate
```
 Step 3: Install Dependencies
```bash
pip install flask groq
```
Or install using:

```bash
pip install -r requirements.txt
```
 Step 4: Configure Groq API Key

Open `app.py` and replace:

```python
api_key="YOUR_GROQ_API_KEY"
```

with:

```python
api_key="YOUR_ACTUAL_GROQ_API_KEY"
```
 Step 5: Run the Application

```bash
python app.py
```
 Step 6: Open in Browser

```text
http://127.0.0.1:5000
```
💬 Example Queries

```text
Bangalore to Mysore trains
```

🔄 Workflow

1. User enters a railway-related query.
2. Flask backend receives the request.
3. Query is sent to the Groq LLM.
4. AI processes the request and generates train information.
5. Results are displayed in an interactive chat interface.
6. Users can access booking links and travel details.

🎯 Project Objectives

- Simplify railway inquiries through AI-driven conversations.
- Provide quick access to train-related information.
- Enhance user experience with an interactive chatbot interface.
- Demonstrate the integration of Large Language Models in real-world applications.

🔮 Future Enhancements

- Live Railway API integration
- Real-time seat availability
- PNR status tracking
- Voice-based chatbot interaction
- Multi-language support
- Interactive railway route maps
- User login and booking history
- Train delay prediction system

 ⭐ If you found this project useful, consider giving it a star on GitHub!

from flask import Flask, render_template, request, jsonify
from groq import Groq

app = Flask(__name__)

client = Groq(
    api_key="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"
)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/chat', methods=['POST'])
def chat():

    try:

        message = request.json['message']

        completion = client.chat.completions.create(

            model="llama-3.3-70b-versatile",

            messages=[

                {
                    "role":"system",

                    "content":"""

You are an Indian Railway AI Assistant.

IMPORTANT:
Return ONLY JSON format.

Example:

{
 "trains":[
   {
     "name":"Rajdhani Express",
     "departure":"4:25 PM",
     "arrival":"8:35 AM",
     "duration":"15h",
     "stops":"Kota, Vadodara",
     "coaches":"Sleeper, 3AC, 2AC",
     "price":"₹850 - ₹2500"
   }
 ]
}

Generate 3 trains for any route user asks.
"""
                },

                {
                    "role":"user",
                    "content":message
                }
            ],

            temperature=0.7,
            max_tokens=500
        )

        reply = completion.choices[0].message.content

        return jsonify({
            "reply": reply
        })

    except Exception as e:

        return jsonify({
            "reply": str(e)
        })

if __name__ == '__main__':
    app.run(debug=True)
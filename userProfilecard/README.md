# User Profile Card Generator

## 📌 Project Description

The **User Profile Card Generator** is a simple web application that allows users to create personalized profile cards by entering their name, bio, and profile image URL.

The application uses HTML, CSS, and JavaScript for the frontend and Python Flask for the backend. It communicates using HTTP POST requests and JSON data.

## 🚀 Features

- Enter user's name.
- Add a short bio.
- Provide a profile image URL.
- Generate a personalized profile card.
- Display profile details dynamically.
- Validate user inputs.
- Responsive and attractive user interface.

## 🛠️ Technologies Used

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Python Flask
- **Data Exchange:** JSON
- **HTTP Method:** POST
- **Editor:** Visual Studio Code

## 📂 Project Structure

```text
UserProfileCardGenerator/
│
├── app.py
├── requirements.txt
│
├── templates/
│   └── index.html
│
└── static/
    ├── style.css
    └── script.js
```

## ⚙️ Installation and Setup

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Open Project Folder

```bash
cd UserProfileCardGenerator
```

### Step 3: Install Flask

```bash
pip install flask
```

### Step 4: Run the Application

```bash
python app.py
```

### Step 5: Open in Browser

Visit:

```text
http://127.0.0.1:5000
```

## 🔄 How It Works

1. User enters their name, bio, and image URL.
2. JavaScript collects the input data.
3. Fetch API sends a POST request to the Flask backend.
4. Python Flask receives and validates the information.
5. Backend returns the profile details in JSON format.
6. JavaScript displays the generated profile card.

## 📸 Sample Input

| Field | Example |
|---|---|
| Name | Alex Johnson |
| Bio | Python Developer and Student |
| Image URL | Public image URL |

## 🎯 Expected Output

A personalized profile card displaying:

- User profile picture
- User name
- User biography

## 📚 Learning Outcomes

- Understanding frontend and backend development.
- Learning Python Flask framework.
- Working with HTTP POST requests.
- Understanding JSON data exchange.
- Using JavaScript Fetch API.
- Creating responsive web applications.

## 🔮 Future Enhancements

- Add profile card download functionality.
- Add different profile card themes.
- Allow users to upload images.
- Add database integration.
- Add profile editing functionality.

## 👨‍💻 Author

**Nagamallikarjuna Veeramreddy**

## 📄 License

This project is created for educational and learning purposes.

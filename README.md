# React Native User List App

A **React Native application** that fetches users from an API and displays them in a searchable list.
Built as part of a **React Native Intern Interview Task**.

---

## Features

* Fetch users from API
* Display users in a **scrollable list**
* Card-style UI for each user
* **Search users by Name or Email**
* **User Detail Screen** with complete information
* Loading indicator while fetching data
* Error handling for API requests
* Clean folder structure
* Reusable components
* Pull-to-refresh support

---

## Tech Stack

* React Native
* Expo
* React Navigation
* JavaScript (ES6)
* Axios / Fetch API

---

## API Used

https://jsonplaceholder.typicode.com/users

---

## App Screenshots

### Home Screen

![Home Screen](screenshots/home.jpeg)

### Search by Email

![Email Search](screenshots/email_search.jpeg)

### Search by Name

![Name Search](screenshots/name_search.jpeg)

### User Profile Screen

![Profile Screen](screenshots/profile.jpeg)

---

## Folder Structure

```
project-root
│
├── app
│   ├── index.js
│   └── user
│       └── [id].js
│
├── src
│   ├── components
│   │   └── UserCard.js
│   └── api
│
├── screenshots
│   ├── home.jpeg
│   ├── email_search.jpeg
│   ├── name_search.jpeg
│   └── profile.jpeg
│
├── assets
├── package.json
└── README.md
```

---

## Installation & Setup

Clone the repository:

```
git clone https://github.com/your-username/user-list-app.git
```

Navigate to the project folder:

```
cd user-list-app
```

Install dependencies:

```
npm install
```

Run the project:

```
npx expo start
```

Scan the QR code using **Expo Go** on your phone.

---

## Functionality Overview

### User List Screen

* Fetches users from API
* Displays them using **FlatList**
* Each user displayed in a **card UI**

### Search

Users can search by:

* Name
* Email

Filtering happens **in real-time**.

### User Detail Screen

Shows:

* Name
* Email
* Phone
* Website
* Company Name
* Address

Navigation handled with **React Navigation**.

---

## Bonus Features Implemented

* Pull-to-refresh
* Reusable components
* Organized folder structure
* Responsive UI styling

---

## Evaluation Focus

This project demonstrates:

* Clean code structure
* API integration
* React Native fundamentals
* Navigation implementation
* UI/UX design
* Component reusability

---

## Author

Adarsh Pratap Singh

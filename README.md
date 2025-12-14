# Instagram Clone

A full-stack Instagram clone built with MERN stack (MongoDB, Express, React, Node.js), featuring real-time messaging, post creation, user suggestions, follow/unfollow functionality, and notifications. The project uses Redux Toolkit for state management and Socket.IO for real-time communication.

# Features

- User authentication (signup, login, logout) with JWT and cookies

- Profile management (edit profile, profile picture upload)

- Follow/Unfollow users with real-time updates

- Suggested users based on follow status

- Post creation, likes, comments, and bookmarks

- Real-time chat with WebSocket support (Socket.IO)

- Notifications for likes and follows

- Responsive UI with a sidebar, feed, and suggested users section

# Tech Stack

## Frontend:

React.js (Vite)

Redux Toolkit & Redux-Persist

Axios for API requests

Tailwind CSS for styling

Lucide React for icons

## Backend:

Node.js & Express

MongoDB with Mongoose

Socket.IO for real-time communication

Cloudinary for image uploads

JWT authentication

# Folder Structure   
Backend/    
├── controllers/  
│   ├── message.controller.js  
│   ├── post.controller.js  
│   └── user.controller.js  
├── middlewares/    
│   ├── isAuthenticated.js  
│   └── multer.js  
├── models/  
│   ├── comment.model.js  
│   ├── conversation.model.js  
│   ├── message.model.js  
│   ├── post.model.js  
│   └── user.model.js  
├── routes/  
│   ├── message.route.js  
│   ├── post.route.js  
│   └── user.route.js  
├── socket/  
│   └── socket.js   
├── utils/  
│   ├── cloudinary.js  
│   ├── datauri.js  
│   └── db.js  
├── .env  
├── package.json  
└── server.js  
  
  Frontend/  
├── public/  
├── src/  
│   ├── assets/  
│   ├── components/  
│   │   ├── ui/  
│   │   ├── Feed.jsx  
│   │   ├── Home.jsx  
│   │   ├── LeftSidebar.jsx  
│   │   ├── RightSidebar.jsx  
│   │   ├── SuggestedUsers.jsx    
│   │   ├── Posts.jsx  
│   │   ├── Post.jsx  
│   │   ├── Comment.jsx  
│   │   └── CreatePost.jsx  
│   ├── hooks/  
│   │   ├── useGetAllPost.jsx  
│   │   ├── useGetSuggestedUsers.jsx  
│   │   └── useGetUserProfile.jsx  
│   ├── redux/  
│   │   ├── authSlice.js  
│   │   ├── postSlice.js  
│   │   ├── socketSlice.js  
│   │   ├── chatSlice.js  
│   │   ├── rtnSlice.js   
│   │   └── store.js  
│   ├── App.jsx  
│   ├── main.jsx  
│   └── index.css   
└── package.json  

# Installation

## Backend:    
cd Backend  
npm install  
npm run dev  

## Frontend:  
cd Frontend  
npm install  
npm run dev


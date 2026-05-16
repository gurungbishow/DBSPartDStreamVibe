// Use or create database
use StreamVibe;

// Create subscribers collection and insert documents
db.subscribers.insertMany([
  {
    _id: ObjectId("6123456789abcdef01234567"),
    subscriberId: "sub001",
    name: "Michael Chen",
    email: "michael@example.com"
  },
  {
    _id: ObjectId("abcdef012345678901234567"),
    subscriberId: "sub002",
    name: "Sarah Williams",
    email: "sarah@example.com"
  }
]);

// Create contents collection and insert documents
db.contents.insertMany([
  {
    _id: ObjectId("0123456789abcdef01234567"),
    contentId: "C001",
    title: "Premium Series",
    genre: "Drama",
    subscriptionFee: 49.99
  },
  {
    _id: ObjectId("123456789abcdef012345678"),
    contentId: "C002",
    title: "Action Movies Pack",
    genre: "Action",
    subscriptionFee: 39.99
  },
  {
    _id: ObjectId("23456789abcdef0123456789"),
    contentId: "C003",
    title: "Documentary Collection",
    genre: "Documentary",
    subscriptionFee: 29.99
  },
  {
    _id: ObjectId("3456789abcdef01234567890"),
    contentId: "C004",
    title: "Kids Bundle",
    genre: "Family",
    subscriptionFee: 19.99
  }
]);

// Query 1 — Retrieve content where subscriptionFee is less than $30
db.content.find(
  { subscriptionFee: { $lt: 30 } },
  { _id: 0, title: 1, genre: 1, subscriptionFee: 1 }
)

// Query 2 — Update subscriptionFee of C003 to $35
db.content.updateOne(
  { contentId: "C003" },
  { $set: { subscriptionFee: 35 } }
)

// Verify the update worked
db.content.find(
  { contentId: "C003" },
  { _id: 0, contentId: 1, title: 1, subscriptionFee: 1 }
)

// Query 3 — Insert new content C005
db.content.insertOne(
  {
    contentId: "C005",
    title: "Sports Highlights",
    genre: "Sports",
    subscriptionFee: 44.99
  }
)

// Verify the insert worked
db.content.find(
  { contentId: "C005" },
  { _id: 0, contentId: 1, title: 1, genre: 1, subscriptionFee: 1 }
)

// Query 4 — Delete all Family genre content
db.content.find(
  { genre: "Family" },
  { _id: 0, contentId: 1, title: 1, genre: 1 }
)

// Run the delete query
db.content.deleteMany(
  { genre: "Family" }
)

// Verify the delete worked
db.content.find(
  { genre: "Family" }
)

// View Final State of Content Collection
db.content.find(
  {},
  { _id: 0, contentId: 1, title: 1, genre: 1, subscriptionFee: 1 }
)
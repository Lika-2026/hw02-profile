// profile.js - მოკლე პროფილის ბარათი და ცვლადების ტიპების (typeof) შემოწმება

const firstName = "ლიკა";
const lastName = "ტეფნაძე";
let age = 46;
const birthDate = "07.09.1980";
let country = "საქართველო";
country = "Georgia";
const city = "თბილისი";
let isStudent = true;
let studyingPlace = "10x";
let completedCourses = 1;
completedCourses = 2;
let favouriteHobby = "ცეკვა";
favouriteHobby = "hiphop";
let favouriteNumber = 7;

console.log(`Profile Card:
Name: ${firstName} ${lastName}
Age: ${age}
Birth Date: ${birthDate}
Location: ${country}, ${city}
Student: ${isStudent}
Studying Place: ${studyingPlace}
Completed Online Courses: ${completedCourses}
Favourite Hobby: ${favouriteHobby}
Favourite Number: ${favouriteNumber}`);

console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isStudent);
console.log(typeof completedCourses);
console.log(typeof favouriteNumber);
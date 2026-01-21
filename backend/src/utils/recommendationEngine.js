export const recommendCourses = (classLevel, interests, courses) => {
  let recommended = [];

  courses.forEach((course) => {
    interests.forEach((interest) => {
      if (course.stream.toLowerCase().includes(interest.toLowerCase())) {
        recommended.push(course);
      }
    });
  });

  return recommended.slice(0, 5); // Top 5
};

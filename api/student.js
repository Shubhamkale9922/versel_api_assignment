export default function handler(req, res) {
  const student = {
    name: "Shubham Kale",
    course: "Cloud Computing",
    roll_no: 101
  };
  res.status(200).json(student);
}

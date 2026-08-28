import React, { useState } from "react";

const Crud = () => {
  const [name, setName] = useState("");
  const [students, setStudents] = useState([]);
  const [index, setIndex] = useState(null);

  function handleChange(e) {
    setName(e.target.value);
  }
  function handleSubmit(e) {
    e.preventDefault();

    if (index == null) {
      setStudents([...students, name]);
      setName("");
    } else {
      let updateStudents = [...students];
      updateStudents[index] = name;
      setStudents(updateStudents);
      setIndex(null);
      setName("");
    }
  }
  function handleEdit(indexNo) {
    setIndex(indexNo);
    setName(students[indexNo]);
  }
  function handleDelete(indexid) {
    let studentlist = students.filter((s, i) => i !== indexid);
    setStudents(studentlist);
  }

  return (
    <>
      <h1>Student Management</h1>
      <form action="" onSubmit={handleSubmit}>
        <label htmlFor="">Student Name : </label>
        <input
          type="text"
          value={name}
          onChange={(e) => {
            handleChange(e);
          }}
        />
        <button type="submit">{index == null ? "Add" : "update"}</button>
      </form>
      <h1>Students List.....😒</h1>
      <table border={1} cellPadding={"10px"} cellSpacing={0}>
        <thead>
          <tr>
            <th>R.No</th>
           <th>Student Name</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{s}</td>
              <td>
                <button
                  onClick={() => {
                    handleEdit(i);
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => {
                    handleDelete(i);
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default Crud;

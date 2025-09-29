import { useEffect, useState } from "react";
import StudentItem from "./StudentItem";
import StudentForm from "./StudentForm";
import { useAppDispatch, useAppSelector } from "../custom/hook";
import type { RootState } from "../store";
import { deleteStudent, fetchData } from "../slices/studentSlice";
import type { Student } from "./type";
import StudentSearchSortFilter from "./StudentSearchSortFilter";

function StudentList() {
  const { students, status, error } = useAppSelector(
    (state: RootState) => state.student
  );
  const dispatch = useAppDispatch();

  const [openForm, setOpenForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [key, setKey] = useState("");

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchData());
    }
  }, [dispatch, status]);

  const handleEdit = (student: Student) => {
    setEditingStudent(student);
    setOpenForm(true);
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Bạn có chắc chắn muốn xóa sinh viên này không ?")) {
      dispatch(deleteStudent(id));
    }
  };

  const handleClose = () => {
    setOpenForm(false);
    setEditingStudent(null);
  };

  const searchStudent = students.filter((s) =>
    s.studentName.toLowerCase().includes(key.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-4">
      <StudentSearchSortFilter
        search={key}
        onSearchChange={setKey}
        onClear={() => setKey("")}
      />

      {status === "pending" && <div>Đang tải dữ liệu...</div>}
      {status === "rejected" && <div>{error}</div>}

      {status === "fulfilled" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {searchStudent.map((student) => (
            <StudentItem
              key={student.id}
              student={student}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <StudentForm
        open={openForm}
        onClose={handleClose}
        editingStudent={editingStudent}
      />
    </div>
  );
}

export default StudentList;

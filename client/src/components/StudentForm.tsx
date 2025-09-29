import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import React, { useEffect, useState } from "react";

import type { Student } from "./type";
import { useAppDispatch } from "../custom/hook";
import { addStudent, editStudent } from "../slices/studentSlice";

interface Props {
  open: boolean;
  onClose: () => void;
  editingStudent: Student | null;
}

function StudentForm({ open, onClose, editingStudent }: Props) {
  const dispatch = useAppDispatch();

  const [studentName, setStudentName] = useState("");
  const [age, setAge] = useState<number | null>(null);
  const [grade, setGrade] = useState("");
  const [err, setErr] = useState("");
  const [editId, setEditId] = useState<number | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (editingStudent) {
      setStudentName(editingStudent.studentName);
      setAge(editingStudent.age);
      setGrade(editingStudent.grade);
      setEditId(editingStudent.id);
      setIsEditing(true);
    } else {
      setStudentName("");
      setAge(null);
      setGrade("");
      setEditId(null);
      setIsEditing(false);
    }
  }, [editingStudent]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!studentName.trim()) {
      setErr("Tên sinh viên không được để trống");
      return;
    }
    if (!age) {
      setErr("Tuổi không được để trống");
      return;
    }
    if (age < 0) {
      setErr("Tuổi phải lớn hơn hoặc bằng 0");
      return;
    }
    if (!grade.trim()) {
      setErr("Grade không được để trống");
      return;
    }

    if (isEditing && editId !== null) {
      dispatch(
        editStudent({
          id: editId,
          studentName,
          age,
          grade,
        })
      );
      setStudentName("");
      setAge(0);
      setGrade("");
    } else {
      dispatch(
        addStudent({
          studentName,
          age,
          grade,
        })
      );
      setStudentName("");
      setAge(0);
      setGrade("");
    }

    onClose();
  };

  return (
    <Dialog fullWidth maxWidth="sm" open={open} onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <DialogTitle>
          {isEditing ? "Sửa sinh viên" : "Thêm sinh viên"}
        </DialogTitle>
        <DialogContent className="flex flex-col gap-4 !pt-2">
          <TextField
            fullWidth
            required
            autoFocus
            value={studentName}
            onChange={(e) => {
              setStudentName(e.target.value);
              setErr("");
            }}
            error={!!err}
            label={err || "Name"}
          />
          <TextField
            type="number"
            fullWidth
            inputProps={{ min: 1 }}
            value={age ?? ""}
            onChange={(e) => {
              setAge(Number(e.target.value));
              setErr("");
            }}
            error={!!err}
            label={err || "Age"}
          />
          <TextField
            fullWidth
            placeholder="e.g. 10A1"
            value={grade}
            onChange={(e) => {
              setGrade(e.target.value);
              setErr("");
            }}
            error={!!err}
            label={err || "Grade"}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>Cancel</Button>
          <Button type="submit" variant="contained" color="primary">
            {isEditing ? "Cập nhật" : "Thêm"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

export default StudentForm;

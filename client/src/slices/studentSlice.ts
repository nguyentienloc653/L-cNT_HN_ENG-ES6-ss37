import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

interface Student {
  id: number;
  studentName: string;
  age: number;
  grade: string;
}

interface StudentState {
  students: Student[];
  status: "idle" | "pending" | "fulfilled" | "rejected";
  error: any;
}

interface createStudent {
  studentName: string;
  age: number;
  grade: string;
}

const initialState: StudentState = {
  students: [],
  status: "idle",
  error: null,
};

export const fetchData = createAsyncThunk("student/fetchStudent", async () => {
  const res = await axios.get("http://localhost:8080/students");
  return res.data;
});

export const addStudent = createAsyncThunk(
  "student/addStudent",
  async (newStudent: createStudent) => {
    const res = await axios.post("http://localhost:8080/students", newStudent);
    return res.data;
  }
);

export const deleteStudent = createAsyncThunk(
  "student/delete",
  async (id: number) => {
    await axios.delete(`http://localhost:8080/students/${id}`);
    return id;
  }
);

export const editStudent = createAsyncThunk(
  "student/editStudent",
  async ({
    id,
    studentName,
    age,
    grade,
  }: {
    id: number;
    studentName: string;
    age: number;
    grade: string;
  }) => {
    const res = await axios.put(`http://localhost:8080/students/${id}`, {
      studentName,
      age,
      grade,
    });
    return res.data;
  }
);

const studentSlice = createSlice({
  name: "student",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchData.pending, (state) => {
        state.status = "pending";
      })
      .addCase(fetchData.fulfilled, (state, action) => {
        state.status = "fulfilled";
        state.students = action.payload;
      })
      .addCase(fetchData.rejected, (state, action) => {
        state.status = "rejected";
        state.error = action.error.message;
      })
      .addCase(addStudent.fulfilled, (state, action) => {
        state.students.push(action.payload);
      })
      .addCase(deleteStudent.fulfilled, (state, action) => {
        state.students = state.students.filter((s) => s.id !== action.payload);
      })
      .addCase(editStudent.fulfilled, (state, action) => {
        const index = state.students.findIndex(
          (s) => s.id === action.payload.id
        );
        if (index !== -1) {
          state.students[index] = action.payload;
        }
      });
  },
});

export default studentSlice.reducer;

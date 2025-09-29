import { Card, CardContent, IconButton, Typography } from "@mui/material";
import { Delete, Edit } from "@mui/icons-material";
import type { Student } from "./type";

interface Props {
  student: Student;
  onEdit: (student: Student) => void;
  onDelete: (id: number) => void;
}

function StudentItem({ student, onEdit, onDelete }: Props) {
  return (
    <Card className="rounded-xl shadow-sm">
      <CardContent className="flex items-center justify-between">
        <div>
          <Typography variant="h6" className="font-medium">
            {student.studentName}
          </Typography>
          <Typography variant="body2" className="text-sm text-gray-500">
            Age: {student.age} • Grade: {student.grade}
          </Typography>
        </div>

        <div className="flex items-center gap-2">
          <IconButton
            size="small"
            aria-label="edit"
            onClick={() => onEdit(student)}
          >
            <Edit fontSize="small" />
          </IconButton>
          <IconButton
            size="small"
            aria-label="delete"
            onClick={() => onDelete(student.id)}
          >
            <Delete fontSize="small" />
          </IconButton>
        </div>
      </CardContent>
    </Card>
  );
}

export default StudentItem;

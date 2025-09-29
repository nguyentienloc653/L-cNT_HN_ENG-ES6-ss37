import {
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";

interface Props {
  search: string;
  onSearchChange: (s: string) => void;
  onClear: () => void;
}

function StudentSearchSortFilter({ search, onSearchChange, onClear }: Props) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow-sm flex flex-col md:flex-row gap-4 items-center">
      <TextField
        label="Tìm theo tên"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="flex-1"
        size="small"
      />

      {/* giữ nguyên UI cho đẹp, nhưng không làm gì */}
      <FormControl size="small" className="w-40">
        <InputLabel>Grade</InputLabel>
        <Select value="all" label="Grade">
          <MenuItem value="all">Tất cả</MenuItem>
        </Select>
      </FormControl>

      <FormControl size="small" className="w-36">
        <InputLabel>Sắp xếp</InputLabel>
        <Select value="name_asc" label="Sắp xếp">
          <MenuItem value="name_asc">Name A → Z</MenuItem>
        </Select>
      </FormControl>

      <Button onClick={onClear} variant="outlined" className="ml-auto">
        CLEAR
      </Button>
    </div>
  );
}

export default StudentSearchSortFilter;

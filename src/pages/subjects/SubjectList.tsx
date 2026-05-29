import { useState } from "react"
import { Search } from "lucide-react"
import { DataTable } from "./subjectTable/page"
import { columns } from "./subjectTable/dataTable"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import type { Subject } from "./subjectTable/dataTable"






function getData(): Subject[] {
  // Fetch data from your API here.
  return [
    {
      id: 7,
        name: "Mathematics",
        code: "MATH101",
        description: "An introduction to mathematical concepts and techniques.",
        department: "Science",
        createdAt: "2024-06-01T10:00:00Z",
    },
    // ...
  ]
}
 
const SubjectList = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedDepartment, setSelectedDepartment] = useState('')

  const data = getData()
  return (
    <div>
      <h1 >Subjects</h1>
      <div className='intro-row'>
        <p>Quick access to financial metrics an management tools</p>
        <div className='actions-row'>
          <div className='search-field'>
            <Search className='search-icon' />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search subjects"
              className="pl-10 w-full"
            />
          </div>
        </div>
        <div className='flex gap-2 w-full sm:w-auto'>
          <Select value={selectedDepartment} onValueChange={setSelectedDepartment}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="science">Science</SelectItem>
              <SelectItem value="arts">Arts</SelectItem>
              <SelectItem value="business">Business</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">create</Button>
        </div>
      </div>
          <div className="container mx-auto py-10">
          <DataTable columns={columns} data={data} />
           </div>
    </div>
  )
}

export default SubjectList

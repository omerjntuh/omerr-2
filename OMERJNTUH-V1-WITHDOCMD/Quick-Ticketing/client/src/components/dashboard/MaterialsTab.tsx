import { useState } from "react";
import { BookOpen, FileText, GraduationCap, Link as LinkIcon, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { useAuth } from "@/contexts/AuthContext";
import { BRANCH_OPTIONS, SEMESTER_OPTIONS, DEGREE_OPTIONS } from "@shared/schema";

interface Subject {
  code: string;
  name: string;
  syllabus?: string;
  notes?: string;
  papers?: string;
  links?: string;
}

interface SemesterData {
  semester: string;
  subjects: Subject[];
}

const SAMPLE_MATERIALS: Record<string, SemesterData[]> = {
  CSE: [
    {
      semester: "1",
      subjects: [
        { code: "CS101", name: "Engineering Mathematics - I", syllabus: "#", notes: "#", papers: "#" },
        { code: "CS102", name: "Engineering Physics", syllabus: "#", notes: "#", papers: "#" },
        { code: "CS103", name: "Programming for Problem Solving", syllabus: "#", notes: "#", papers: "#", links: "#" },
        { code: "CS104", name: "Engineering Chemistry", syllabus: "#", notes: "#" },
      ],
    },
    {
      semester: "2",
      subjects: [
        { code: "CS201", name: "Engineering Mathematics - II", syllabus: "#", notes: "#", papers: "#" },
        { code: "CS202", name: "Data Structures", syllabus: "#", notes: "#", papers: "#", links: "#" },
        { code: "CS203", name: "Digital Logic Design", syllabus: "#", notes: "#", papers: "#" },
        { code: "CS204", name: "Basic Electronics", syllabus: "#", notes: "#" },
      ],
    },
    {
      semester: "3",
      subjects: [
        { code: "CS301", name: "Object Oriented Programming", syllabus: "#", notes: "#", papers: "#", links: "#" },
        { code: "CS302", name: "Computer Organization", syllabus: "#", notes: "#", papers: "#" },
        { code: "CS303", name: "Database Management Systems", syllabus: "#", notes: "#", papers: "#", links: "#" },
        { code: "CS304", name: "Discrete Mathematics", syllabus: "#", notes: "#", papers: "#" },
      ],
    },
    {
      semester: "4",
      subjects: [
        { code: "CS401", name: "Operating Systems", syllabus: "#", notes: "#", papers: "#", links: "#" },
        { code: "CS402", name: "Design & Analysis of Algorithms", syllabus: "#", notes: "#", papers: "#" },
        { code: "CS403", name: "Software Engineering", syllabus: "#", notes: "#", papers: "#" },
        { code: "CS404", name: "Computer Networks", syllabus: "#", notes: "#", papers: "#", links: "#" },
      ],
    },
  ],
  "CSE(AI & ML)": [
    {
      semester: "1",
      subjects: [
        { code: "AI101", name: "Engineering Mathematics - I", syllabus: "#", notes: "#", papers: "#" },
        { code: "AI102", name: "Introduction to AI", syllabus: "#", notes: "#", papers: "#", links: "#" },
        { code: "AI103", name: "Python Programming", syllabus: "#", notes: "#", papers: "#", links: "#" },
      ],
    },
    {
      semester: "2",
      subjects: [
        { code: "AI201", name: "Linear Algebra & Probability", syllabus: "#", notes: "#", papers: "#" },
        { code: "AI202", name: "Machine Learning Fundamentals", syllabus: "#", notes: "#", papers: "#", links: "#" },
        { code: "AI203", name: "Data Structures for ML", syllabus: "#", notes: "#", papers: "#" },
      ],
    },
  ],
  "CSE(DS)": [
    {
      semester: "1",
      subjects: [
        { code: "DS101", name: "Engineering Mathematics - I", syllabus: "#", notes: "#", papers: "#" },
        { code: "DS102", name: "Introduction to Data Science", syllabus: "#", notes: "#", papers: "#", links: "#" },
        { code: "DS103", name: "Python for Data Science", syllabus: "#", notes: "#", papers: "#", links: "#" },
      ],
    },
  ],
  "CSE(CS)": [
    {
      semester: "1",
      subjects: [
        { code: "CY101", name: "Engineering Mathematics - I", syllabus: "#", notes: "#", papers: "#" },
        { code: "CY102", name: "Fundamentals of Cybersecurity", syllabus: "#", notes: "#", papers: "#", links: "#" },
        { code: "CY103", name: "Programming Fundamentals", syllabus: "#", notes: "#", papers: "#" },
      ],
    },
  ],
};

export default function MaterialsTab() {
  const { user } = useAuth();
  const [selectedDegree, setSelectedDegree] = useState(user?.degree || "B.Tech");
  const [selectedBranch, setSelectedBranch] = useState(user?.branch || "CSE");
  const [openSemesters, setOpenSemesters] = useState<string[]>(["1"]);

  const materials = SAMPLE_MATERIALS[selectedBranch] || SAMPLE_MATERIALS["CSE"];

  const toggleSemester = (semester: string) => {
    setOpenSemesters((prev) =>
      prev.includes(semester) ? prev.filter((s) => s !== semester) : [...prev, semester]
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <label className="text-sm font-medium mb-2 block">Degree</label>
          <Select value={selectedDegree} onValueChange={setSelectedDegree}>
            <SelectTrigger className="h-12" data-testid="select-materials-degree">
              <SelectValue placeholder="Select degree" />
            </SelectTrigger>
            <SelectContent>
              {DEGREE_OPTIONS.map((degree) => (
                <SelectItem key={degree} value={degree}>
                  {degree}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex-1">
          <label className="text-sm font-medium mb-2 block">Branch</label>
          <Select value={selectedBranch} onValueChange={setSelectedBranch}>
            <SelectTrigger className="h-12" data-testid="select-materials-branch">
              <SelectValue placeholder="Select branch" />
            </SelectTrigger>
            <SelectContent>
              {BRANCH_OPTIONS.map((branch) => (
                <SelectItem key={branch} value={branch}>
                  {branch}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="space-y-4">
        {materials.map((semData) => (
          <Collapsible
            key={semData.semester}
            open={openSemesters.includes(semData.semester)}
            onOpenChange={() => toggleSemester(semData.semester)}
          >
            <CollapsibleTrigger asChild>
              <Button
                variant="secondary"
                className="w-full h-12 justify-between text-left"
                data-testid={`button-semester-${semData.semester}`}
              >
                <div className="flex items-center gap-3">
                  <GraduationCap className="h-5 w-5" />
                  <span className="font-medium">Semester {semData.semester}</span>
                  <Badge variant="outline" className="ml-2">
                    {semData.subjects.length} subjects
                  </Badge>
                </div>
                <ChevronDown
                  className={`h-5 w-5 transition-transform ${
                    openSemesters.includes(semData.semester) ? "rotate-180" : ""
                  }`}
                />
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="pt-2 space-y-2">
              {semData.subjects.map((subject) => (
                <Card key={subject.code} className="ml-4">
                  <CardContent className="p-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                          <BookOpen className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium" data-testid={`text-subject-${subject.code}`}>
                            {subject.name}
                          </h4>
                          <p className="text-sm text-muted-foreground">{subject.code}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 sm:flex gap-2">
                        {subject.syllabus && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-10"
                            data-testid={`button-syllabus-${subject.code}`}
                          >
                            <FileText className="h-4 w-4 mr-1" />
                            <Badge variant="secondary" className="text-xs">PDF</Badge>
                          </Button>
                        )}
                        {subject.notes && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-10"
                            data-testid={`button-notes-${subject.code}`}
                          >
                            <BookOpen className="h-4 w-4 mr-1" />
                            <Badge variant="secondary" className="text-xs">Notes</Badge>
                          </Button>
                        )}
                        {subject.papers && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-10"
                            data-testid={`button-papers-${subject.code}`}
                          >
                            <FileText className="h-4 w-4 mr-1" />
                            <Badge variant="secondary" className="text-xs">Papers</Badge>
                          </Button>
                        )}
                        {subject.links && (
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-10"
                            data-testid={`button-links-${subject.code}`}
                          >
                            <LinkIcon className="h-4 w-4 mr-1" />
                            <Badge variant="secondary" className="text-xs">Links</Badge>
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </CollapsibleContent>
          </Collapsible>
        ))}
      </div>
    </div>
  );
}

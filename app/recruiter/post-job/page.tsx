"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Plus, X, Sparkles } from "lucide-react"

const initialSkills = ["JavaScript", "React", "Node.js"]

export default function PostJobPage() {
  const [skills, setSkills] = useState(initialSkills)
  const [newSkill, setNewSkill] = useState("")
  const [benefits, setBenefits] = useState([
    "Health Insurance",
    "401(k) Matching",
    "Remote Work Options",
  ])
  const [newBenefit, setNewBenefit] = useState("")

  const addSkill = () => {
    if (newSkill && !skills.includes(newSkill)) {
      setSkills([...skills, newSkill])
      setNewSkill("")
    }
  }

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter((skill) => skill !== skillToRemove))
  }

  const addBenefit = () => {
    if (newBenefit && !benefits.includes(newBenefit)) {
      setBenefits([...benefits, newBenefit])
      setNewBenefit("")
    }
  }

  const removeBenefit = (benefitToRemove: string) => {
    setBenefits(benefits.filter((benefit) => benefit !== benefitToRemove))
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">Post a New Job</h1>
        <p className="mt-1 text-muted-foreground">
          Create a job posting to attract top talent
        </p>
      </div>

      {/* AI Assistant Banner */}
      <Card className="border-primary/50 bg-primary/5">
        <CardContent className="flex items-center gap-4 p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex-1">
            <p className="font-medium text-foreground">AI-Powered Job Description</p>
            <p className="text-sm text-muted-foreground">
              Let our AI help you write an optimized job description that attracts qualified candidates
            </p>
          </div>
          <Button variant="secondary" size="sm">
            Generate with AI
          </Button>
        </CardContent>
      </Card>

      {/* Basic Information */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
          <CardDescription>Enter the main details about the position</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="jobTitle">Job Title</Label>
              <Input id="jobTitle" placeholder="e.g., Senior Software Engineer" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="department">Department</Label>
              <Select>
                <SelectTrigger id="department">
                  <SelectValue placeholder="Select department" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="engineering">Engineering</SelectItem>
                  <SelectItem value="product">Product</SelectItem>
                  <SelectItem value="design">Design</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                  <SelectItem value="sales">Sales</SelectItem>
                  <SelectItem value="hr">Human Resources</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input id="location" placeholder="e.g., San Francisco, CA" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="workType">Work Type</Label>
              <Select>
                <SelectTrigger id="workType">
                  <SelectValue placeholder="Select work type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="remote">Remote</SelectItem>
                  <SelectItem value="onsite">On-site</SelectItem>
                  <SelectItem value="hybrid">Hybrid</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="employmentType">Employment Type</Label>
              <Select>
                <SelectTrigger id="employmentType">
                  <SelectValue placeholder="Select employment type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="full-time">Full-time</SelectItem>
                  <SelectItem value="part-time">Part-time</SelectItem>
                  <SelectItem value="contract">Contract</SelectItem>
                  <SelectItem value="internship">Internship</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="experienceLevel">Experience Level</Label>
              <Select>
                <SelectTrigger id="experienceLevel">
                  <SelectValue placeholder="Select experience level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="entry">Entry Level</SelectItem>
                  <SelectItem value="mid">Mid Level</SelectItem>
                  <SelectItem value="senior">Senior Level</SelectItem>
                  <SelectItem value="lead">Lead / Manager</SelectItem>
                  <SelectItem value="executive">Executive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Salary & Compensation */}
      <Card>
        <CardHeader>
          <CardTitle>Salary & Compensation</CardTitle>
          <CardDescription>Specify the compensation range</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="minSalary">Minimum Salary</Label>
              <Input id="minSalary" type="number" placeholder="e.g., 100000" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxSalary">Maximum Salary</Label>
              <Input id="maxSalary" type="number" placeholder="e.g., 150000" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="currency">Currency</Label>
              <Select defaultValue="usd">
                <SelectTrigger id="currency">
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="usd">USD</SelectItem>
                  <SelectItem value="eur">EUR</SelectItem>
                  <SelectItem value="gbp">GBP</SelectItem>
                  <SelectItem value="cad">CAD</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="showSalary" defaultChecked />
            <Label htmlFor="showSalary" className="text-sm font-normal">
              Display salary range on job posting
            </Label>
          </div>
        </CardContent>
      </Card>

      {/* Job Description */}
      <Card>
        <CardHeader>
          <CardTitle>Job Description</CardTitle>
          <CardDescription>Describe the role and responsibilities</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="summary">Job Summary</Label>
            <Textarea
              id="summary"
              rows={3}
              placeholder="Brief overview of the role and its importance to the company..."
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="responsibilities">Responsibilities</Label>
            <Textarea
              id="responsibilities"
              rows={5}
              placeholder="List the key responsibilities and duties..."
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="requirements">Requirements</Label>
            <Textarea
              id="requirements"
              rows={5}
              placeholder="List the required qualifications, education, and experience..."
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="niceToHave">Nice to Have (Optional)</Label>
            <Textarea
              id="niceToHave"
              rows={3}
              placeholder="List any preferred but not required qualifications..."
            />
          </div>
        </CardContent>
      </Card>

      {/* Required Skills */}
      <Card>
        <CardHeader>
          <CardTitle>Required Skills</CardTitle>
          <CardDescription>Add the skills needed for this position</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <Badge key={skill} variant="secondary" className="gap-1 px-3 py-1.5">
                {skill}
                <button type="button" onClick={() => removeSkill(skill)}>
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Add a skill..."
              value={newSkill}
              onChange={(e) => setNewSkill(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addSkill()}
            />
            <Button variant="outline" onClick={addSkill}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Benefits & Perks */}
      <Card>
        <CardHeader>
          <CardTitle>Benefits & Perks</CardTitle>
          <CardDescription>Highlight what you offer to employees</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {benefits.map((benefit) => (
              <Badge key={benefit} variant="outline" className="gap-1 px-3 py-1.5">
                {benefit}
                <button type="button" onClick={() => removeBenefit(benefit)}>
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Add a benefit..."
              value={newBenefit}
              onChange={(e) => setNewBenefit(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addBenefit()}
            />
            <Button variant="outline" onClick={addBenefit}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Application Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Application Settings</CardTitle>
          <CardDescription>Configure how candidates can apply</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="applicationDeadline">Application Deadline (Optional)</Label>
            <Input id="applicationDeadline" type="date" />
          </div>
          <div className="space-y-3">
            <Label>Required Documents</Label>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Checkbox id="resume" defaultChecked />
                <Label htmlFor="resume" className="text-sm font-normal">Resume</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="coverLetter" />
                <Label htmlFor="coverLetter" className="text-sm font-normal">Cover Letter</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="portfolio" />
                <Label htmlFor="portfolio" className="text-sm font-normal">Portfolio</Label>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button variant="outline">Save as Draft</Button>
        <Button variant="secondary">Preview</Button>
        <Button>Publish Job</Button>
      </div>
    </div>
  )
}

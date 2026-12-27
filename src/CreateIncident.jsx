
import { useMemo, useState } from "react";
import {
  Search,
  User,
  BookOpen,
  ClipboardList,
  CheckCircle,
  Clock,
  XCircle,
  GraduationCap,
  Send,
  ShieldCheck,
  Mail,
} from "lucide-react";

import "./CreateIncident.css";

// SAMPLE EMPLOYEE RECORDS
// Replace these sample records with actual employee information.
const employees = [
  {
    employeeId: "X293853",
    idType: "XUID",
    name: "Sarath Chandra Bajjanki",
    domain: "Healthcare",
    department: "Healthcare",
    manager: "Ramesh Kumar",
    managerEmail: "ramesh@example.com",
  },
  {
    employeeId: "M293854",
    idType: "MUID",
    name: "Poorn",
    domain: "Healthcare",
    department: "Healthcare",
    manager: "Ramesh Kumar",
    managerEmail: "ramesh@example.com",
  },
  {
    employeeId: "X293855",
    idType: "XUID",
    name: "Aravind",
    domain: "Life Sciences",
    department: "Life Sciences",
    manager: "Priya Sharma",
    managerEmail: "priya@example.com",
  },
  {
    employeeId: "M293856",
    idType: "MUID",
    name: "Gopipriya",
    domain: "Research & Development",
    department: "Research & Development",
    manager: "Arun Kumar",
    managerEmail: "arun@example.com",
  },
  {
    employeeId: "X293857",
    idType: "XUID",
    name: "Priyanka",
    domain: "Healthcare",
    department: "Healthcare",
    manager: "Ramesh Kumar",
    managerEmail: "ramesh@example.com",
  },
];

// SAMPLE COURSE RECORDS
const courses = [
  {
    id: "I_1501958",
    title: "RD - Module 6 eLearning ICH M11 Read Confirmation",
    department: "Healthcare",
    audience: "RD Healthcare Staff",
    estimatedLength: "0.25",
    creditHours: "1000",
    trainingType: "E-Learning (05)",
    offeredBy: "Healthcare (ITSR_02)",
    description:
      "RD - Module 6 eLearning ICH M11 Read Confirmation\n\nFor technical issues, please contact the IT Service Desk.",
    contactEmail: "cld@merckgroup.com",
    adminName: "Healthcare Course Admin",
    adminEmail: "courseadmin@example.com",
  },
  {
    id: "I_1501959",
    title: "Healthcare Compliance Fundamentals",
    department: "Healthcare",
    audience: "Healthcare Staff",
    estimatedLength: "1",
    creditHours: "1",
    trainingType: "E-Learning (05)",
    offeredBy: "Healthcare",
    description: "Healthcare compliance training.",
    contactEmail: "cld@merckgroup.com",
    adminName: "Healthcare Course Admin",
    adminEmail: "courseadmin@example.com",
  },
  {
    id: "I_2501958",
    title: "Life Sciences Research Compliance",
    department: "Life Sciences",
    audience: "Life Sciences Staff",
    estimatedLength: "1.5",
    creditHours: "2",
    trainingType: "E-Learning (05)",
    offeredBy: "Life Sciences",
    description: "Research and compliance training.",
    contactEmail: "cld@merckgroup.com",
    adminName: "Life Sciences Course Admin",
    adminEmail: "lifeadmin@example.com",
  },
  {
    id: "I_3501958",
    title: "Research and Development Essentials",
    department: "Research & Development",
    audience: "R&D Staff",
    estimatedLength: "2",
    creditHours: "2",
    trainingType: "E-Learning (05)",
    offeredBy: "Research & Development",
    description: "Research and development learning module.",
    contactEmail: "cld@merckgroup.com",
    adminName: "R&D Course Admin",
    adminEmail: "rdadmin@example.com",
  },
];

const applications = [
  "LEARNING",
  "HP ALM",
  "DOD",
  "OUTLOOK",
  "T&E",
  "ITGSS",
];

const learningCategories = [
  "Course Assignment",
  "Course Removal",
  "Due Date Extension",
];

function CreateIncident() {
  const [employeeSearch, setEmployeeSearch] = useState("");
  const [employee, setEmployee] = useState(null);
  const [showEmployees, setShowEmployees] = useState(false);

  const [application, setApplication] = useState("");
  const [category, setCategory] = useState("");

  const [courseSearch, setCourseSearch] = useState("");
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [showCourses, setShowCourses] = useState(false);

  const [reason, setReason] = useState("");
  const [requests, setRequests] = useState([]);
  const [activeTab, setActiveTab] = useState("create");
  const [notification, setNotification] = useState("");

  // EMPLOYEE SEARCH: NAME, MUID OR XUID
  const filteredEmployees = useMemo(() => {
    const value = employeeSearch.trim().toLowerCase();

    if (!value) return [];

    return employees.filter(
      (item) =>
        item.employeeId.toLowerCase().includes(value) ||
        item.idType.toLowerCase().includes(value) ||
        item.name.toLowerCase().includes(value)
    );
  }, [employeeSearch]);

  // COURSE SEARCH BASED ON SELECTED EMPLOYEE DEPARTMENT
  const filteredCourses = useMemo(() => {
    if (!employee) return [];

    const value = courseSearch.trim().toLowerCase();

    return courses.filter((course) => {
      const departmentMatches =
        course.department === employee.department;

      const searchMatches =
        !value ||
        course.id.toLowerCase().includes(value) ||
        course.title.toLowerCase().includes(value);

      return departmentMatches && searchMatches;
    });
  }, [employee, courseSearch]);

  const requiresCourse =
    application === "LEARNING" &&
    ["Course Assignment", "Course Removal"].includes(category);

  const resetDependentFields = () => {
    setCategory("");
    setSelectedCourse(null);
    setCourseSearch("");
    setShowCourses(false);
    setReason("");
  };

  // SELECT EMPLOYEE
  const selectEmployee = (item) => {
    setEmployee(item);
    setEmployeeSearch(`${item.name} (${item.employeeId})`);
    setShowEmployees(false);
    setApplication("");
    resetDependentFields();
  };

  // SELECT APPLICATION
  const selectApplication = (value) => {
    setApplication(value);
    resetDependentFields();
  };

  // SELECT CATEGORY
  const selectCategory = (value) => {
    setCategory(value);
    setSelectedCourse(null);
    setCourseSearch("");
    setShowCourses(false);
    setReason("");
  };

  // SUBMIT REQUEST
  const submitRequest = (event) => {
    event.preventDefault();

    if (!employee || !application || !category) {
      setNotification("Please complete all required fields.");
      return;
    }

    if (requiresCourse && !selectedCourse) {
      setNotification("Please select a course.");
      return;
    }

    if (!reason.trim()) {
      setNotification("Please enter the request reason.");
      return;
    }

    const needsManagerApproval =
      application === "LEARNING" &&
      ["Course Assignment", "Course Removal"].includes(category);

    const newRequest = {
      id: `REQ-${Date.now()}`,
      employee,
      application,
      category,
      course: selectedCourse,
      reason,
      status: needsManagerApproval
        ? "Pending Line Manager Approval"
        : "Submitted",
      managerApproved: false,
      adminApproved: false,
      createdAt: new Date().toLocaleString(),
    };

    setRequests((previous) => [newRequest, ...previous]);

    setNotification(
      needsManagerApproval
        ? "Request submitted to Line Manager successfully."
        : "Request submitted successfully."
    );

    resetDependentFields();
    setApplication("");
  };

  // MANAGER AND ADMIN APPROVAL ACTIONS
  const updateRequest = (requestId, action) => {
    setRequests((previous) =>
      previous.map((request) => {
        if (request.id !== requestId) return request;

        if (action === "managerApprove") {
          return {
            ...request,
            managerApproved: true,
            status: "Pending Course Admin Approval",
          };
        }

        if (action === "managerReject") {
          return {
            ...request,
            status: "Rejected by Line Manager",
          };
        }

        if (action === "adminApprove") {
          return {
            ...request,
            adminApproved: true,
            status:
              request.category === "Course Assignment"
                ? "Approved - Course Assigned"
                : request.category === "Course Removal"
                  ? "Approved - Course Removed"
                  : "Approved",
          };
        }

        if (action === "adminReject") {
          return {
            ...request,
            status: "Rejected by Course Admin",
          };
        }

        return request;
      })
    );
  };

  const pendingManagerRequests = requests.filter(
    (request) =>
      request.status === "Pending Line Manager Approval"
  );

  const pendingAdminRequests = requests.filter(
    (request) =>
      request.status === "Pending Course Admin Approval"
  );

  const employeeCourses = requests.filter(
    (request) =>
      request.employee.employeeId === employee?.employeeId &&
      request.status === "Approved - Course Assigned"
  );

  const getStatusClass = (status) => {
    if (status.includes("Approved")) return "approved";
    if (status.includes("Rejected")) return "rejected";
    if (status.includes("Pending")) return "pending";
    return "submitted";
  };

  return (
    <div className="incident-page">

      {/* HEADER */}
      <header className="top-header">
        <div>
          <h1>IT Service Management</h1>
          <p>Service Request Portal</p>
        </div>

        <div className="header-user">
          <User size={18} />
          <span>Employee Portal</span>
        </div>
      </header>

      <div className="page-heading">
        <div>
          <h2>Create Service Request</h2>
          <p>Submit and track your application-related requests.</p>
        </div>
      </div>

      {/* NAVIGATION */}
      <nav className="main-tabs">
        <button
          className={activeTab === "create" ? "active" : ""}
          onClick={() => setActiveTab("create")}
        >
          <ClipboardList size={17} />
          Create Request
        </button>

        <button
          className={activeTab === "employee" ? "active" : ""}
          onClick={() => setActiveTab("employee")}
        >
          <BookOpen size={17} />
          My Learning
        </button>

        <button
          className={activeTab === "manager" ? "active" : ""}
          onClick={() => setActiveTab("manager")}
        >
          <ShieldCheck size={17} />
          Line Manager
          <span className="tab-count">
            {pendingManagerRequests.length}
          </span>
        </button>

        <button
          className={activeTab === "admin" ? "active" : ""}
          onClick={() => setActiveTab("admin")}
        >
          <GraduationCap size={17} />
          Course Admin
          <span className="tab-count">
            {pendingAdminRequests.length}
          </span>
        </button>
      </nav>

      {notification && (
        <div className="notification">
          <span>{notification}</span>
          <button onClick={() => setNotification("")}>×</button>
        </div>
      )}

      {/* CREATE REQUEST PAGE */}
      {activeTab === "create" && (
        <form className="content-card" onSubmit={submitRequest}>
          <div className="section-heading">
            <ClipboardList size={20} />
            <h3>Request Details</h3>
          </div>

          <div className="form-grid">

            {/* EMPLOYEE SEARCH */}
            <div className="form-group full-width employee-search">
              <label>
                Requested For <span>*</span>
              </label>

              <div className="search-input">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Search by Employee ID, MUID, XUID or Name"
                  value={employeeSearch}
                  onChange={(event) => {
                    setEmployeeSearch(event.target.value);
                    setEmployee(null);
                    setShowEmployees(true);
                    setApplication("");
                    resetDependentFields();
                  }}
                  onFocus={() => setShowEmployees(true)}
                />
              </div>

              {showEmployees && employeeSearch && (
                <div className="dropdown-list">
                  {filteredEmployees.length ? (
                    filteredEmployees.map((item) => (
                      <button
                        type="button"
                        key={item.employeeId}
                        onClick={() => selectEmployee(item)}
                      >
                        <strong>{item.name}</strong>
                        <small>
                          {item.employeeId} ({item.idType})
                        </small>
                      </button>
                    ))
                  ) : (
                    <p className="empty-message">
                      No matching employee found.
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* ONLY EMPLOYEE NAME AND ID ARE DISPLAYED */}
            {employee && (
              <>
                <div className="form-group">
                  <label>Employee Name</label>
                  <input value={employee.name} readOnly />
                </div>

                <div className="form-group">
                  <label>Employee ID ({employee.idType})</label>
                  <input value={employee.employeeId} readOnly />
                </div>
              </>
            )}

            {/* APPLICATION */}
            <div className="form-group">
              <label>
                Application <span>*</span>
              </label>

              <select
                value={application}
                onChange={(event) =>
                  selectApplication(event.target.value)
                }
                disabled={!employee}
              >
                <option value="">Select Application</option>

                {applications.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            {/* CATEGORY */}
            <div className="form-group">
              <label>
                Category <span>*</span>
              </label>

              <select
                value={category}
                onChange={(event) =>
                  selectCategory(event.target.value)
                }
                disabled={!application}
              >
                <option value="">Select Category</option>

                {application === "LEARNING" &&
                  learningCategories.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
              </select>

              {application && application !== "LEARNING" && (
                <small className="helper-text">
                  Category workflows for {application} are awaiting
                  your requirements.
                </small>
              )}
            </div>

            {/* COURSE SEARCH */}
            {requiresCourse && (
              <>
                <div className="form-group full-width">
                  <label>
                    Search Course by ID or Course Title <span>*</span>
                  </label>

                  <div className="search-input">
                    <Search size={18} />
                    <input
                      value={courseSearch}
                      placeholder="Enter Course ID or Course Title"
                      onChange={(event) => {
                        setCourseSearch(event.target.value);
                        setSelectedCourse(null);
                        setShowCourses(true);
                      }}
                      onFocus={() => setShowCourses(true)}
                    />
                  </div>

                  {showCourses && (
                    <div className="dropdown-list course-dropdown">
                      {filteredCourses.length ? (
                        filteredCourses.map((course) => (
                          <button
                            type="button"
                            key={course.id}
                            onClick={() => {
                              setSelectedCourse(course);
                              setCourseSearch(
                                `${course.id} - ${course.title}`
                              );
                              setShowCourses(false);
                            }}
                          >
                            <strong>{course.title}</strong>
                            <small>{course.id}</small>
                          </button>
                        ))
                      ) : (
                        <p className="empty-message">
                          No courses available for this department.
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* SELECTED COURSE: ONLY NAME AND ID */}
                {selectedCourse && (
                  <div className="course-details full-width">
                    <div className="course-header">
                      <div>
                        <span className="course-label">
                          SELECTED COURSE
                        </span>

                        <h3>{selectedCourse.title}</h3>

                        <p>Course ID: {selectedCourse.id}</p>
                      </div>

                      <span className="active-status">Active</span>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* REQUEST REASON */}
            <div className="form-group full-width">
              <label>
                Request Reason <span>*</span>
              </label>

              <textarea
                rows="4"
                placeholder="Enter the reason for this request..."
                value={reason}
                onChange={(event) => setReason(event.target.value)}
              />
            </div>
          </div>

          <div className="approval-info">
            <ShieldCheck size={20} />

            <div>
              <strong>Approval Process</strong>

              <p>
                Course Assignment and Course Removal require Line
                Manager approval followed by Course Admin approval.
              </p>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="secondary-button"
              onClick={() => {
                setEmployee(null);
                setEmployeeSearch("");
                setShowEmployees(false);
                setApplication("");
                resetDependentFields();
                setNotification("");
              }}
            >
              Clear
            </button>

            <button type="submit" className="primary-button">
              <Send size={16} />
              Submit Request
            </button>
          </div>
        </form>
      )}

      {/* MY LEARNING PAGE */}
      {activeTab === "employee" && (
        <div className="content-card">
          <div className="section-heading">
            <BookOpen size={20} />
            <h3>My Learning</h3>
          </div>

          {!employee ? (
            <p className="empty-message">
              Select an employee in Create Request to view their
              assigned courses.
            </p>
          ) : employeeCourses.length === 0 ? (
            <p className="empty-message">
              No approved courses are assigned to this employee yet.
            </p>
          ) : (
            employeeCourses.map((request) => (
              <div className="assigned-course" key={request.id}>
                <GraduationCap size={24} />

                <div>
                  <strong>{request.course.title}</strong>
                  <p>{request.course.id}</p>

                  <span className="approved-text">
                    <CheckCircle size={14} />
                    Assigned
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* LINE MANAGER DASHBOARD */}
      {activeTab === "manager" && (
        <div className="content-card">
          <div className="section-heading">
            <ShieldCheck size={20} />
            <h3>Line Manager Approval</h3>
          </div>

          {pendingManagerRequests.length === 0 ? (
            <p className="empty-message">
              No requests are waiting for Line Manager approval.
            </p>
          ) : (
            pendingManagerRequests.map((request) => (
              <div className="approval-card" key={request.id}>
                <RequestInformation request={request} />

                <div className="approval-actions">
                  <button
                    type="button"
                    className="approve-button"
                    onClick={() =>
                      updateRequest(request.id, "managerApprove")
                    }
                  >
                    <CheckCircle size={16} />
                    Approve
                  </button>

                  <button
                    type="button"
                    className="reject-button"
                    onClick={() =>
                      updateRequest(request.id, "managerReject")
                    }
                  >
                    <XCircle size={16} />
                    Reject
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* COURSE ADMIN DASHBOARD */}
      {activeTab === "admin" && (
        <div className="content-card">
          <div className="section-heading">
            <GraduationCap size={20} />
            <h3>Course Admin Approval</h3>
          </div>

          {pendingAdminRequests.length === 0 ? (
            <p className="empty-message">
              No requests are waiting for Course Admin approval.
            </p>
          ) : (
            pendingAdminRequests.map((request) => (
              <div className="approval-card" key={request.id}>
                <RequestInformation request={request} />

                <div className="approval-actions">
                  <button
                    type="button"
                    className="approve-button"
                    onClick={() =>
                      updateRequest(request.id, "adminApprove")
                    }
                  >
                    <CheckCircle size={16} />
                    Accept
                  </button>

                  <button
                    type="button"
                    className="reject-button"
                    onClick={() =>
                      updateRequest(request.id, "adminReject")
                    }
                  >
                    <XCircle size={16} />
                    Reject
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* REQUEST HISTORY */}
      <div className="content-card request-history">
        <div className="section-heading">
          <Clock size={20} />
          <h3>Request History</h3>
        </div>

        {requests.length === 0 ? (
          <p className="empty-message">
            No requests submitted yet.
          </p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Request ID</th>
                  <th>Employee</th>
                  <th>Employee ID</th>
                  <th>Application</th>
                  <th>Category</th>
                  <th>Course</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {requests.map((request) => (
                  <tr key={request.id}>
                    <td>{request.id}</td>
                    <td>{request.employee.name}</td>
                    <td>{request.employee.employeeId}</td>
                    <td>{request.application}</td>
                    <td>{request.category}</td>
                    <td>{request.course?.title || "-"}</td>

                    <td>
                      <span
                        className={`status-badge ${getStatusClass(
                          request.status
                        )}`}
                      >
                        {request.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// EMPLOYEE DETAILS ARE DISPLAYED IN MANAGER AND ADMIN DASHBOARDS
function RequestInformation({ request }) {
  return (
    <div className="request-information">
      <div className="request-info-header">
        <h4>{request.employee.name}</h4>

        <span className="status-badge pending">
          {request.status}
        </span>
      </div>

      <div className="request-info-grid">
        <p>
          <strong>Request ID:</strong> {request.id}
        </p>

        <p>
          <strong>Employee ID:</strong> {request.employee.employeeId}
        </p>

        <p>
          <strong>ID Type:</strong> {request.employee.idType}
        </p>

        <p>
          <strong>Domain:</strong> {request.employee.domain}
        </p>

        <p>
          <strong>Department:</strong> {request.employee.department}
        </p>

        <p>
          <strong>Line Manager:</strong> {request.employee.manager}
        </p>

        <p>
          <strong>Manager Email:</strong> {request.employee.managerEmail}
        </p>

        <p>
          <strong>Application:</strong> {request.application}
        </p>

        <p>
          <strong>Category:</strong> {request.category}
        </p>

        <p>
          <strong>Course:</strong> {request.course?.title || "-"}
        </p>

        <p>
          <strong>Course ID:</strong> {request.course?.id || "-"}
        </p>

        <p>
          <strong>Course Admin:</strong> {request.course?.adminName || "-"}
        </p>

        <p>
          <strong>Admin Email:</strong> {request.course?.adminEmail || "-"}
        </p>
      </div>

      <div className="request-reason">
        <strong>Request Reason</strong>
        <p>{request.reason}</p>
      </div>

      <div className="approval-timeline">
        <div className={request.managerApproved ? "completed" : "current"}>
          <CheckCircle size={16} />
          Line Manager

          <small>
            {request.managerApproved ? "Approved" : "Pending"}
          </small>
        </div>

        <div className={request.adminApproved ? "completed" : "current"}>
          <CheckCircle size={16} />
          Course Admin

          <small>
            {request.adminApproved ? "Approved" : "Pending"}
          </small>
        </div>
      </div>
    </div>
  );
}

export default CreateIncident;

// Employee Management System for ABC IT Company

// Sample employee data for ABC IT Company
let employees = [
    { id: 1001, name: "John Smith", email: "john.smith@abccompany.com", department: "Software Development", position: "Senior Software Engineer", salary: 95000, joinDate: "2020-03-15", phone: "(555) 123-4567", address: "123 Tech St, San Francisco, CA", status: "Active" },
    { id: 1002, name: "Sarah Johnson", email: "sarah.johnson@abccompany.com", department: "Quality Assurance", position: "QA Lead", salary: 85000, joinDate: "2019-07-22", phone: "(555) 234-5678", address: "456 Quality Ave, San Francisco, CA", status: "Active" },
    { id: 1003, name: "Michael Chen", email: "michael.chen@abccompany.com", department: "Data Science", position: "Data Scientist", salary: 110000, joinDate: "2021-01-10", phone: "(555) 345-6789", address: "789 Data Blvd, San Francisco, CA", status: "Active" },
    { id: 1004, name: "Emily Rodriguez", email: "emily.rodriguez@abccompany.com", department: "UX/UI Design", position: "UI Designer", salary: 80000, joinDate: "2022-05-30", phone: "(555) 456-7890", address: "321 Design Ln, San Francisco, CA", status: "Active" },
    { id: 1005, name: "David Wilson", email: "david.wilson@abccompany.com", department: "IT Support", position: "IT Manager", salary: 75000, joinDate: "2018-11-05", phone: "(555) 567-8901", address: "654 Support Rd, San Francisco, CA", status: "Active" },
    { id: 1006, name: "Lisa Thompson", email: "lisa.thompson@abccompany.com", department: "HR & Admin", position: "HR Manager", salary: 70000, joinDate: "2017-09-18", phone: "(555) 678-9012", address: "987 Admin Way, San Francisco, CA", status: "Active" },
    { id: 1007, name: "Robert Kim", email: "robert.kim@abccompany.com", department: "DevOps", position: "DevOps Engineer", salary: 105000, joinDate: "2020-08-12", phone: "(555) 789-0123", address: "147 DevOps Ct, San Francisco, CA", status: "Active" },
    { id: 1008, name: "Amanda Lee", email: "amanda.lee@abccompany.com", department: "Project Management", position: "Project Manager", salary: 90000, joinDate: "2019-04-25", phone: "(555) 890-1234", address: "258 Project Dr, San Francisco, CA", status: "On Leave" },
    { id: 1009, name: "James Miller", email: "james.miller@abccompany.com", department: "Software Development", position: "Full Stack Developer", salary: 88000, joinDate: "2021-11-08", phone: "(555) 901-2345", address: "369 Developer Rd, San Francisco, CA", status: "Active" },
    { id: 1010, name: "Maria Garcia", email: "maria.garcia@abccompany.com", department: "Quality Assurance", position: "QA Analyst", salary: 72000, joinDate: "2022-02-14", phone: "(555) 012-3456", address: "741 Testing Ave, San Francisco, CA", status: "Active" },
    { id: 1011, name: "William Brown", email: "william.brown@abccompany.com", department: "Data Science", position: "ML Engineer", salary: 115000, joinDate: "2020-06-19", phone: "(555) 123-4567", address: "852 Algorithm St, San Francisco, CA", status: "Active" },
    { id: 1012, name: "Jessica White", email: "jessica.white@abccompany.com", department: "UX/UI Design", position: "UX Researcher", salary: 85000, joinDate: "2021-03-22", phone: "(555) 234-5678", address: "963 User Ln, San Francisco, CA", status: "Active" },
    { id: 1013, name: "Daniel Clark", email: "daniel.clark@abccompany.com", department: "IT Support", position: "Network Administrator", salary: 78000, joinDate: "2019-10-30", phone: "(555) 345-6789", address: "159 Network Rd, San Francisco, CA", status: "Active" },
    { id: 1014, name: "Olivia Martinez", email: "olivia.martinez@abccompany.com", department: "HR & Admin", position: "Recruitment Specialist", salary: 68000, joinDate: "2022-01-05", phone: "(555) 456-7890", address: "753 Hiring Blvd, San Francisco, CA", status: "Active" },
    { id: 1015, name: "Christopher Taylor", email: "christopher.taylor@abccompany.com", department: "DevOps", position: "Cloud Engineer", salary: 98000, joinDate: "2020-09-17", phone: "(555) 567-8901", address: "357 Cloud Way, San Francisco, CA", status: "Inactive" }
];

// Department data
const departments = [
    { name: "Software Development", color: "#1a237e", description: "Designing and developing software applications" },
    { name: "Quality Assurance", color: "#283593", description: "Ensuring product quality through testing" },
    { name: "IT Support", color: "#303f9f", description: "Providing technical support and infrastructure" },
    { name: "DevOps", color: "#3949ab", description: "Managing deployment and operations" },
    { name: "Data Science", color: "#3f51b5", description: "Analyzing data and building ML models" },
    { name: "UX/UI Design", color: "#5c6bc0", description: "Creating user interfaces and experiences" },
    { name: "Project Management", color: "#7986cb", description: "Overseeing project execution" },
    { name: "HR & Admin", color: "#9fa8da", description: "Human resources and administrative tasks" }
];

// Global variables
let currentPage = 1;
let itemsPerPage = 10;
let currentFilter = "all";
let currentSearch = "";
let departmentChart = null;
let salaryChart = null;
let reportChart = null;

// DOM Elements
const totalEmployeesEl = document.getElementById('totalEmployees');
const departmentsCountEl = document.getElementById('departmentsCount');
const avgSalaryEl = document.getElementById('avgSalary');
const sidebarEmployeeCountEl = document.getElementById('sidebarEmployeeCount');
const employeeTableBody = document.getElementById('employeeTableBody');
const searchEmployee = document.getElementById('searchEmployee');
const departmentFilter = document.getElementById('departmentFilter');
const prevPageBtn = document.getElementById('prevPage');
const nextPageBtn = document.getElementById('nextPage');
const pageInfoEl = document.getElementById('pageInfo');
const itemsPerPageSelect = document.getElementById('itemsPerPage');
const addEmployeeForm = document.getElementById('addEmployeeForm');
const departmentsGrid = document.querySelector('.departments-grid');
const employeeModal = document.getElementById('employeeModal');
const confirmationModal = document.getElementById('confirmationModal');
const toast = document.getElementById('toast');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    updateDashboard();
    renderEmployeeTable();
    renderDepartmentCards();
    setupFormPreview();
});

// Initialize the application
function initializeApp() {
    // Load employees from localStorage if available
    const savedEmployees = localStorage.getItem('abcEmployees');
    if (savedEmployees) {
        employees = JSON.parse(savedEmployees);
    } else {
        // Save initial employees to localStorage
        localStorage.setItem('abcEmployees', JSON.stringify(employees));
    }
    
    // Set current date for join date field
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('employeeJoinDate').value = today;
    
    // Initialize charts
    setTimeout(() => {
        initializeCharts();
    }, 500);
}

// Setup all event listeners
function setupEventListeners() {
    // Navigation
    const navItems = document.querySelectorAll('.sidebar nav li');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const section = this.getAttribute('data-section');
            switchSection(section);
            
            // Update active nav item
            navItems.forEach(navItem => navItem.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Employee table controls
    searchEmployee.addEventListener('input', function() {
        currentSearch = this.value.toLowerCase();
        currentPage = 1;
        renderEmployeeTable();
    });
    
    departmentFilter.addEventListener('change', function() {
        currentFilter = this.value;
        currentPage = 1;
        renderEmployeeTable();
    });
    
    // Pagination
    prevPageBtn.addEventListener('click', function() {
        if (currentPage > 1) {
            currentPage--;
            renderEmployeeTable();
        }
    });
    
    nextPageBtn.addEventListener('click', function() {
        const totalPages = Math.ceil(getFilteredEmployees().length / itemsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            renderEmployeeTable();
        }
    });
    
    itemsPerPageSelect.addEventListener('change', function() {
        itemsPerPage = parseInt(this.value);
        currentPage = 1;
        renderEmployeeTable();
    });
    
    // Add employee form
    addEmployeeForm.addEventListener('submit', handleAddEmployee);
    
    // Modal close buttons
    document.querySelector('.close-modal').addEventListener('click', () => {
        employeeModal.style.display = 'none';
    });
    
    document.querySelector('.close-confirm-modal').addEventListener('click', () => {
        confirmationModal.style.display = 'none';
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === employeeModal) {
            employeeModal.style.display = 'none';
        }
        if (event.target === confirmationModal) {
            confirmationModal.style.display = 'none';
        }
    });
    
    // Confirmation modal actions
    document.getElementById('confirmAction').addEventListener('click', handleConfirmAction);
    document.getElementById('cancelAction').addEventListener('click', () => {
        confirmationModal.style.display = 'none';
    });
    
    // Reports
    document.getElementById('generateReport').addEventListener('click', generateReport);
}

// Switch between sections
function switchSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.content-section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Update charts for dashboard
    if (sectionId === 'dashboard') {
        setTimeout(() => {
            updateCharts();
        }, 100);
    }
}

// Get filtered employees based on search and department filter
function getFilteredEmployees() {
    return employees.filter(employee => {
        const matchesSearch = currentSearch === '' || 
            employee.name.toLowerCase().includes(currentSearch) ||
            employee.position.toLowerCase().includes(currentSearch) ||
            employee.email.toLowerCase().includes(currentSearch);
        
        const matchesDepartment = currentFilter === 'all' || 
            employee.department === currentFilter;
        
        return matchesSearch && matchesDepartment;
    });
}

// Render employee table
function renderEmployeeTable() {
    const filteredEmployees = getFilteredEmployees();
    const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageEmployees = filteredEmployees.slice(startIndex, endIndex);
    
    // Clear table
    employeeTableBody.innerHTML = '';
    
    // Add rows
    pageEmployees.forEach(employee => {
        const row = document.createElement('tr');
        
        // Format salary with commas
        const formattedSalary = employee.salary.toLocaleString('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        });
        
        // Format join date
        const joinDate = new Date(employee.joinDate);
        const formattedDate = joinDate.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
        
        // Status class
        const statusClass = `status-${employee.status.toLowerCase().replace(' ', '-')}`;
        
        row.innerHTML = `
            <td>${employee.id}</td>
            <td>${employee.name}</td>
            <td>${employee.department}</td>
            <td>${employee.position}</td>
            <td>${formattedSalary}</td>
            <td>${formattedDate}</td>
            <td><span class="${statusClass}">${employee.status}</span></td>
            <td class="action-buttons">
                <button class="btn-action btn-view" data-id="${employee.id}" title="View Details">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn-action btn-edit" data-id="${employee.id}" title="Edit">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-action btn-delete" data-id="${employee.id}" title="Delete">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        
        employeeTableBody.appendChild(row);
    });
    
    // Update pagination info
    pageInfoEl.textContent = `Page ${currentPage} of ${totalPages || 1}`;
    prevPageBtn.disabled = currentPage === 1;
    nextPageBtn.disabled = currentPage === totalPages || totalPages === 0;
    
    // Add event listeners to action buttons
    document.querySelectorAll('.btn-view').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            viewEmployeeDetails(id);
        });
    });
    
    document.querySelectorAll('.btn-edit').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            editEmployee(id);
        });
    });
    
    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            confirmDeleteEmployee(id);
        });
    });
    
    // Update dashboard stats
    updateDashboard();
}

// View employee details
function viewEmployeeDetails(id) {
    const employee = employees.find(emp => emp.id === id);
    if (!employee) return;
    
    const modalBody = document.querySelector('.modal-employee-info');
    
    // Format salary
    const formattedSalary = employee.salary.toLocaleString('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    });
    
    // Format join date
    const joinDate = new Date(employee.joinDate);
    const formattedDate = joinDate.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    // Calculate tenure
    const today = new Date();
    const tenureMs = today - joinDate;
    const tenureYears = Math.floor(tenureMs / (1000 * 60 * 60 * 24 * 365));
    const tenureMonths = Math.floor((tenureMs % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24 * 30));
    
    // Status class
    const statusClass = `status-${employee.status.toLowerCase().replace(' ', '-')}`;
    
    modalBody.innerHTML = `
        <div class="employee-detail-header">
            <div class="detail-avatar">
                <i class="fas fa-user"></i>
            </div>
            <div class="detail-info">
                <h3>${employee.name}</h3>
                <p class="detail-position">${employee.position}</p>
                <p class="detail-department">${employee.department}</p>
                <p class="detail-tenure">Tenure: ${tenureYears} years, ${tenureMonths} months</p>
            </div>
        </div>
        
        <div class="employee-detail-content">
            <div class="detail-section">
                <h4>Contact Information</h4>
                <div class="detail-row">
                    <span class="detail-label">Email:</span>
                    <span>${employee.email}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Phone:</span>
                    <span>${employee.phone || 'N/A'}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Address:</span>
                    <span>${employee.address || 'N/A'}</span>
                </div>
            </div>
            
            <div class="detail-section">
                <h4>Employment Details</h4>
                <div class="detail-row">
                    <span class="detail-label">Employee ID:</span>
                    <span>${employee.id}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Join Date:</span>
                    <span>${formattedDate}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Salary:</span>
                    <span>${formattedSalary}</span>
                </div>
                <div class="detail-row">
                    <span class="detail-label">Status:</span>
                    <span class="${statusClass}">${employee.status}</span>
                </div>
            </div>
        </div>
    `;
    
    employeeModal.style.display = 'flex';
}

// Edit employee
function editEmployee(id) {
    // Switch to add employee section with edit mode
    switchSection('add-employee');
    
    const employee = employees.find(emp => emp.id === id);
    if (!employee) return;
    
    // Fill form with employee data
    document.getElementById('employeeName').value = employee.name;
    document.getElementById('employeeEmail').value = employee.email;
    document.getElementById('employeeDepartment').value = employee.department;
    document.getElementById('employeePosition').value = employee.position;
    document.getElementById('employeeSalary').value = employee.salary;
    document.getElementById('employeeJoinDate').value = employee.joinDate;
    document.getElementById('employeePhone').value = employee.phone || '';
    document.getElementById('employeeStatus').value = employee.status;
    document.getElementById('employeeAddress').value = employee.address || '';
    
    // Update form title and button
    document.querySelector('#add-employee h2').innerHTML = '<i class="fas fa-user-edit"></i> Edit Employee';
    const submitBtn = document.querySelector('#addEmployeeForm button[type="submit"]');
    submitBtn.innerHTML = '<i class="fas fa-save"></i> Update Employee';
    submitBtn.dataset.editId = id;
    
    // Update preview
    updateFormPreview();
}

// Confirm delete employee
function confirmDeleteEmployee(id) {
    const employee = employees.find(emp => emp.id === id);
    if (!employee) return;
    
    document.getElementById('confirmMessage').textContent = `Are you sure you want to delete ${employee.name}? This action cannot be undone.`;
    document.getElementById('confirmAction').dataset.employeeId = id;
    confirmationModal.style.display = 'flex';
}

// Handle confirmation action (delete employee)
function handleConfirmAction() {
    const id = parseInt(this.dataset.employeeId);
    deleteEmployee(id);
    confirmationModal.style.display = 'none';
}

// Delete employee
function deleteEmployee(id) {
    const index = employees.findIndex(emp => emp.id === id);
    if (index === -1) return;
    
    employees.splice(index, 1);
    localStorage.setItem('abcEmployees', JSON.stringify(employees));
    
    // Re-render table and update dashboard
    renderEmployeeTable();
    updateDashboard();
    renderDepartmentCards();
    
    // Show success message
    showToast('Employee deleted successfully!', 'success');
}

// Handle add employee form submission
function handleAddEmployee(e) {
    e.preventDefault();
    
    const form = e.target;
    const isEditMode = form.querySelector('button[type="submit"]').dataset.editId;
    
    if (isEditMode) {
        // Update existing employee
        const id = parseInt(isEditMode);
        const index = employees.findIndex(emp => emp.id === id);
        
        if (index !== -1) {
            employees[index] = {
                id: id,
                name: document.getElementById('employeeName').value,
                email: document.getElementById('employeeEmail').value,
                department: document.getElementById('employeeDepartment').value,
                position: document.getElementById('employeePosition').value,
                salary: parseInt(document.getElementById('employeeSalary').value),
                joinDate: document.getElementById('employeeJoinDate').value,
                phone: document.getElementById('employeePhone').value,
                address: document.getElementById('employeeAddress').value,
                status: document.getElementById('employeeStatus').value
            };
            
            localStorage.setItem('abcEmployees', JSON.stringify(employees));
            
            // Reset form and button
            resetAddEmployeeForm();
            
            // Re-render table and update dashboard
            renderEmployeeTable();
            updateDashboard();
            renderDepartmentCards();
            
            // Show success message
            showToast('Employee updated successfully!', 'success');
        }
    } else {
        // Add new employee
        const newId = employees.length > 0 ? Math.max(...employees.map(emp => emp.id)) + 1 : 1001;
        
        const newEmployee = {
            id: newId,
            name: document.getElementById('employeeName').value,
            email: document.getElementById('employeeEmail').value,
            department: document.getElementById('employeeDepartment').value,
            position: document.getElementById('employeePosition').value,
            salary: parseInt(document.getElementById('employeeSalary').value),
            joinDate: document.getElementById('employeeJoinDate').value,
            phone: document.getElementById('employeePhone').value,
            address: document.getElementById('employeeAddress').value,
            status: document.getElementById('employeeStatus').value
        };
        
        employees.push(newEmployee);
        localStorage.setItem('abcEmployees', JSON.stringify(employees));
        
        // Reset form
        form.reset();
        document.getElementById('employeeStatus').value = 'Active';
        
        // Set current date for join date
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('employeeJoinDate').value = today;
        
        // Reset preview
        updateFormPreview();
        
        // Re-render table and update dashboard
        renderEmployeeTable();
        updateDashboard();
        renderDepartmentCards();
        
        // Show success message
        showToast('Employee added successfully!', 'success');
    }
}

// Reset add employee form
function resetAddEmployeeForm() {
    document.querySelector('#add-employee h2').innerHTML = '<i class="fas fa-user-plus"></i> Add New Employee';
    const submitBtn = document.querySelector('#addEmployeeForm button[type="submit"]');
    submitBtn.innerHTML = '<i class="fas fa-save"></i> Add Employee';
    delete submitBtn.dataset.editId;
    
    addEmployeeForm.reset();
    document.getElementById('employeeStatus').value = 'Active';
    
    // Set current date for join date
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('employeeJoinDate').value = today;
    
    updateFormPreview();
}

// Setup form preview updates
function setupFormPreview() {
    const formInputs = addEmployeeForm.querySelectorAll('input, select');
    formInputs.forEach(input => {
        input.addEventListener('input', updateFormPreview);
        input.addEventListener('change', updateFormPreview);
    });
    
    // Initial preview update
    updateFormPreview();
}

// Update form preview
function updateFormPreview() {
    document.getElementById('previewName').textContent = 
        document.getElementById('employeeName').value || 'John Doe';
    
    document.getElementById('previewPosition').textContent = 
        document.getElementById('employeePosition').value || 'Software Engineer';
    
    document.getElementById('previewDepartment').textContent = 
        document.getElementById('employeeDepartment').value || 'Software Development';
    
    document.getElementById('previewEmail').textContent = 
        document.getElementById('employeeEmail').value || 'john.doe@example.com';
    
    const salary = document.getElementById('employeeSalary').value;
    document.getElementById('previewSalary').textContent = 
        salary ? '$' + parseInt(salary).toLocaleString() : '$85,000';
    
    document.getElementById('previewJoinDate').textContent = 
        document.getElementById('employeeJoinDate').value || '2023-06-15';
    
    const status = document.getElementById('employeeStatus').value;
    document.getElementById('previewStatus').textContent = status || 'Active';
    document.getElementById('previewStatus').className = 
        `status-${status.toLowerCase().replace(' ', '-')}` || 'status-active';
}

// Update dashboard statistics
function updateDashboard() {
    // Update employee count
    totalEmployeesEl.textContent = employees.length;
    sidebarEmployeeCountEl.textContent = employees.length;
    
    // Update average salary
    const totalSalary = employees.reduce((sum, emp) => sum + emp.salary, 0);
    const avgSalary = employees.length > 0 ? Math.round(totalSalary / employees.length) : 0;
    avgSalaryEl.textContent = '$' + avgSalary.toLocaleString();
    
    // Update recent hires
    updateRecentHires();
    
    // Update department statistics
    updateDepartmentStats();
}

// Update recent hires in dashboard
function updateRecentHires() {
    const recentHiresContainer = document.getElementById('recentHires');
    
    // Sort employees by join date (newest first)
    const sortedEmployees = [...employees].sort((a, b) => 
        new Date(b.joinDate) - new Date(a.joinDate)
    ).slice(0, 5); // Get 5 most recent
    
    if (sortedEmployees.length === 0) {
        recentHiresContainer.innerHTML = '<p>No employees found.</p>';
        return;
    }
    
    let html = '';
    sortedEmployees.forEach(employee => {
        // Format join date
        const joinDate = new Date(employee.joinDate);
        const formattedDate = joinDate.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
        
        html += `
            <div class="recent-hire-item">
                <div class="recent-hire-info">
                    <h4>${employee.name}</h4>
                    <p>${employee.department} • ${formattedDate}</p>
                </div>
                <span class="recent-hire-status status-${employee.status.toLowerCase().replace(' ', '-')}">
                    ${employee.status}
                </span>
            </div>
        `;
    });
    
    recentHiresContainer.innerHTML = html;
}

// Update department statistics
function updateDepartmentStats() {
    // Group employees by department
    const deptGroups = {};
    employees.forEach(employee => {
        if (!deptGroups[employee.department]) {
            deptGroups[employee.department] = {
                count: 0,
                totalSalary: 0,
                latestHire: null
            };
        }
        
        deptGroups[employee.department].count++;
        deptGroups[employee.department].totalSalary += employee.salary;
        
        const hireDate = new Date(employee.joinDate);
        if (!deptGroups[employee.department].latestHire || 
            hireDate > deptGroups[employee.department].latestHire) {
            deptGroups[employee.department].latestHire = hireDate;
        }
    });
    
    // Find largest department
    let largestDept = '';
    let largestCount = 0;
    
    // Find department with highest average salary
    let highestSalaryDept = '';
    let highestAvgSalary = 0;
    
    // Find department with most recent hire
    let mostRecentDept = '';
    let mostRecentDate = new Date(0);
    
    for (const dept in deptGroups) {
        if (deptGroups[dept].count > largestCount) {
            largestCount = deptGroups[dept].count;
            largestDept = dept;
        }
        
        const avgSalary = deptGroups[dept].totalSalary / deptGroups[dept].count;
        if (avgSalary > highestAvgSalary) {
            highestAvgSalary = avgSalary;
            highestSalaryDept = dept;
        }
        
        if (deptGroups[dept].latestHire > mostRecentDate) {
            mostRecentDate = deptGroups[dept].latestHire;
            mostRecentDept = dept;
        }
    }
    
    // Update DOM elements
    document.getElementById('largestDept').textContent = 
        `${largestDept} (${largestCount} employees)`;
    
    document.getElementById('highestSalaryDept').textContent = 
        `${highestSalaryDept} ($${Math.round(highestAvgSalary).toLocaleString()})`;
    
    // Calculate days since most recent hire
    const today = new Date();
    const daysDiff = Math.floor((today - mostRecentDate) / (1000 * 60 * 60 * 24));
    const recentText = daysDiff === 0 ? 'Today' : 
                      daysDiff === 1 ? 'Yesterday' : 
                      `${daysDiff} days ago`;
    
    document.getElementById('mostRecentDept').textContent = 
        `${mostRecentDept} (${recentText})`;
}

// Render department cards
function renderDepartmentCards() {
    // Group employees by department
    const deptGroups = {};
    employees.forEach(employee => {
        if (!deptGroups[employee.department]) {
            deptGroups[employee.department] = [];
        }
        deptGroups[employee.department].push(employee);
    });
    
    // Clear current cards
    departmentsGrid.innerHTML = '';
    
    // Create card for each department
    departments.forEach(dept => {
        const deptEmployees = deptGroups[dept.name] || [];
        const avgSalary = deptEmployees.length > 0 ? 
            Math.round(deptEmployees.reduce((sum, emp) => sum + emp.salary, 0) / deptEmployees.length) : 0;
        
        // Find department color or use default
        const deptColor = dept.color || '#1a237e';
        
        // Calculate percentage of total employees
        const percentage = employees.length > 0 ? 
            Math.round((deptEmployees.length / employees.length) * 100) : 0;
        
        const card = document.createElement('div');
        card.className = 'department-card';
        card.style.borderTopColor = deptColor;
        
        card.innerHTML = `
            <h3>${dept.name}</h3>
            <p>${dept.description}</p>
            <div class="dept-employees">${deptEmployees.length} Employees</div>
            <div class="dept-progress">
                <div class="dept-progress-bar" style="width: ${percentage}%; background-color: ${deptColor};"></div>
            </div>
            <div class="dept-details">
                <p>Avg. Salary: <strong>$${avgSalary.toLocaleString()}</strong></p>
                <p>Recent Hire: <strong>${getMostRecentHire(deptEmployees)}</strong></p>
            </div>
        `;
        
        departmentsGrid.appendChild(card);
    });
}

// Get most recent hire for a department
function getMostRecentHire(deptEmployees) {
    if (deptEmployees.length === 0) return 'None';
    
    const latest = deptEmployees.reduce((latest, emp) => {
        const empDate = new Date(emp.joinDate);
        return empDate > latest ? empDate : latest;
    }, new Date(0));
    
    // Format as relative time
    const today = new Date();
    const daysDiff = Math.floor((today - latest) / (1000 * 60 * 60 * 24));
    
    if (daysDiff === 0) return 'Today';
    if (daysDiff === 1) return 'Yesterday';
    if (daysDiff < 7) return `${daysDiff} days ago`;
    if (daysDiff < 30) return `${Math.floor(daysDiff / 7)} weeks ago`;
    
    return latest.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

// Initialize charts
function initializeCharts() {
    // Department distribution chart
    const deptCtx = document.getElementById('departmentChart').getContext('2d');
    
    // Group employees by department
    const deptGroups = {};
    employees.forEach(employee => {
        if (!deptGroups[employee.department]) {
            deptGroups[employee.department] = 0;
        }
        deptGroups[employee.department]++;
    });
    
    const deptLabels = Object.keys(deptGroups);
    const deptData = Object.values(deptGroups);
    const deptColors = deptLabels.map(dept => {
        const deptInfo = departments.find(d => d.name === dept);
        return deptInfo ? deptInfo.color : '#1a237e';
    });
    
    departmentChart = new Chart(deptCtx, {
        type: 'doughnut',
        data: {
            labels: deptLabels,
            datasets: [{
                data: deptData,
                backgroundColor: deptColors,
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        usePointStyle: true
                    }
                }
            }
        }
    });
    
    // Salary distribution chart
    const salaryCtx = document.getElementById('salaryChart').getContext('2d');
    
    // Group employees by salary ranges
    const salaryRanges = {
        '< $50K': 0,
        '$50K - $75K': 0,
        '$75K - $100K': 0,
        '$100K - $125K': 0,
        '> $125K': 0
    };
    
    employees.forEach(employee => {
        if (employee.salary < 50000) salaryRanges['< $50K']++;
        else if (employee.salary < 75000) salaryRanges['$50K - $75K']++;
        else if (employee.salary < 100000) salaryRanges['$75K - $100K']++;
        else if (employee.salary < 125000) salaryRanges['$100K - $125K']++;
        else salaryRanges['> $125K']++;
    });
    
    salaryChart = new Chart(salaryCtx, {
        type: 'bar',
        data: {
            labels: Object.keys(salaryRanges),
            datasets: [{
                label: 'Employees',
                data: Object.values(salaryRanges),
                backgroundColor: [
                    'rgba(26, 35, 126, 0.7)',
                    'rgba(40, 53, 147, 0.7)',
                    'rgba(63, 81, 181, 0.7)',
                    'rgba(92, 107, 192, 0.7)',
                    'rgba(121, 134, 203, 0.7)'
                ],
                borderColor: [
                    'rgb(26, 35, 126)',
                    'rgb(40, 53, 147)',
                    'rgb(63, 81, 181)',
                    'rgb(92, 107, 192)',
                    'rgb(121, 134, 203)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            },
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
    
    // Initialize report chart
    const reportCtx = document.getElementById('reportChart').getContext('2d');
    reportChart = new Chart(reportCtx, {
        type: 'bar',
        data: {
            labels: [],
            datasets: []
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Employee Report'
                }
            }
        }
    });
}

// Update charts
function updateCharts() {
    if (departmentChart) {
        // Update department chart data
        const deptGroups = {};
        employees.forEach(employee => {
            if (!deptGroups[employee.department]) {
                deptGroups[employee.department] = 0;
            }
            deptGroups[employee.department]++;
        });
        
        departmentChart.data.labels = Object.keys(deptGroups);
        departmentChart.data.datasets[0].data = Object.values(deptGroups);
        departmentChart.update();
    }
    
    if (salaryChart) {
        // Update salary chart data
        const salaryRanges = {
            '< $50K': 0,
            '$50K - $75K': 0,
            '$75K - $100K': 0,
            '$100K - $125K': 0,
            '> $125K': 0
        };
        
        employees.forEach(employee => {
            if (employee.salary < 50000) salaryRanges['< $50K']++;
            else if (employee.salary < 75000) salaryRanges['$50K - $75K']++;
            else if (employee.salary < 100000) salaryRanges['$75K - $100K']++;
            else if (employee.salary < 125000) salaryRanges['$100K - $125K']++;
            else salaryRanges['> $125K']++;
        });
        
        salaryChart.data.datasets[0].data = Object.values(salaryRanges);
        salaryChart.update();
    }
}

// Generate report
function generateReport() {
    const reportType = document.getElementById('reportType').value;
    const timeRange = document.getElementById('timeRange').value;
    
    let title = '';
    let labels = [];
    let data = [];
    let summary = '';
    
    switch (reportType) {
        case 'department':
            // Department distribution report
            title = 'Employee Distribution by Department';
            
            const deptGroups = {};
            employees.forEach(employee => {
                if (!deptGroups[employee.department]) {
                    deptGroups[employee.department] = 0;
                }
                deptGroups[employee.department]++;
            });
            
            labels = Object.keys(deptGroups);
            data = Object.values(deptGroups);
            
            // Find top department
            let topDept = '';
            let topCount = 0;
            for (const dept in deptGroups) {
                if (deptGroups[dept] > topCount) {
                    topCount = deptGroups[dept];
                    topDept = dept;
                }
            }
            
            summary = `
                <p>Total Employees: <strong>${employees.length}</strong></p>
                <p>Number of Departments: <strong>${labels.length}</strong></p>
                <p>Largest Department: <strong>${topDept}</strong> with ${topCount} employees</p>
                <p>Smallest Department: <strong>${getSmallestDepartment(deptGroups)}</strong></p>
            `;
            break;
            
        case 'salary':
            // Salary analysis report
            title = 'Salary Distribution Analysis';
            
            const salaryRanges = {
                '< $50K': 0,
                '$50K - $75K': 0,
                '$75K - $100K': 0,
                '$100K - $125K': 0,
                '> $125K': 0
            };
            
            employees.forEach(employee => {
                if (employee.salary < 50000) salaryRanges['< $50K']++;
                else if (employee.salary < 75000) salaryRanges['$50K - $75K']++;
                else if (employee.salary < 100000) salaryRanges['$75K - $100K']++;
                else if (employee.salary < 125000) salaryRanges['$100K - $125K']++;
                else salaryRanges['> $125K']++;
            });
            
            labels = Object.keys(salaryRanges);
            data = Object.values(salaryRanges);
            
            // Calculate salary statistics
            const salaries = employees.map(emp => emp.salary);
            const avgSalary = Math.round(salaries.reduce((a, b) => a + b, 0) / salaries.length);
            const minSalary = Math.min(...salaries);
            const maxSalary = Math.max(...salaries);
            
            summary = `
                <p>Average Salary: <strong>$${avgSalary.toLocaleString()}</strong></p>
                <p>Salary Range: <strong>$${minSalary.toLocaleString()} - $${maxSalary.toLocaleString()}</strong></p>
                <p>Most Common Salary Range: <strong>${getMostCommonSalaryRange(salaryRanges)}</strong></p>
                <p>Median Salary: <strong>$${calculateMedianSalary(salaries).toLocaleString()}</strong></p>
            `;
            break;
            
        case 'hiring':
            // Hiring trends report
            title = 'Employee Hiring Trends';
            
            // Group by year
            const yearGroups = {};
            employees.forEach(employee => {
                const year = new Date(employee.joinDate).getFullYear();
                if (!yearGroups[year]) {
                    yearGroups[year] = 0;
                }
                yearGroups[year]++;
            });
            
            // Sort years
            const sortedYears = Object.keys(yearGroups).sort();
            labels = sortedYears;
            data = sortedYears.map(year => yearGroups[year]);
            
            // Calculate hiring statistics
            const currentYear = new Date().getFullYear();
            const thisYearHires = yearGroups[currentYear] || 0;
            const lastYearHires = yearGroups[currentYear - 1] || 0;
            const growthRate = lastYearHires > 0 ? 
                Math.round(((thisYearHires - lastYearHires) / lastYearHires) * 100) : 0;
            
            summary = `
                <p>Total Employees Hired: <strong>${employees.length}</strong></p>
                <p>Hires This Year (${currentYear}): <strong>${thisYearHires}</strong></p>
                <p>Hires Last Year (${currentYear - 1}): <strong>${lastYearHires}</strong></p>
                <p>Year-over-Year Growth: <strong>${growthRate}%</strong></p>
                <p>Best Hiring Year: <strong>${getBestHiringYear(yearGroups)}</strong></p>
            `;
            break;
            
        case 'status':
            // Employee status report
            title = 'Employee Status Overview';
            
            const statusGroups = {
                'Active': 0,
                'On Leave': 0,
                'Inactive': 0
            };
            
            employees.forEach(employee => {
                if (statusGroups[employee.status] !== undefined) {
                    statusGroups[employee.status]++;
                }
            });
            
            labels = Object.keys(statusGroups);
            data = Object.values(statusGroups);
            
            const activeEmployees = statusGroups['Active'] || 0;
            const activePercentage = Math.round((activeEmployees / employees.length) * 100);
            
            summary = `
                <p>Active Employees: <strong>${activeEmployees} (${activePercentage}%)</strong></p>
                <p>Employees on Leave: <strong>${statusGroups['On Leave'] || 0}</strong></p>
                <p>Inactive Employees: <strong>${statusGroups['Inactive'] || 0}</strong></p>
                <p>Overall Workforce Health: <strong>${getWorkforceHealth(activePercentage)}</strong></p>
            `;
            break;
    }
    
    // Update chart
    reportChart.data.labels = labels;
    reportChart.data.datasets = [{
        label: 'Employees',
        data: data,
        backgroundColor: 'rgba(26, 35, 126, 0.7)',
        borderColor: 'rgb(26, 35, 126)',
        borderWidth: 1
    }];
    reportChart.options.plugins.title.text = title;
    reportChart.update();
    
    // Update summary
    document.getElementById('reportSummary').innerHTML = summary;
}

// Helper functions for reports
function getSmallestDepartment(deptGroups) {
    let smallestDept = '';
    let smallestCount = Infinity;
    
    for (const dept in deptGroups) {
        if (deptGroups[dept] < smallestCount) {
            smallestCount = deptGroups[dept];
            smallestDept = dept;
        }
    }
    
    return smallestDept;
}

function getMostCommonSalaryRange(salaryRanges) {
    let mostCommon = '';
    let highestCount = 0;
    
    for (const range in salaryRanges) {
        if (salaryRanges[range] > highestCount) {
            highestCount = salaryRanges[range];
            mostCommon = range;
        }
    }
    
    return mostCommon;
}

function calculateMedianSalary(salaries) {
    const sorted = [...salaries].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    
    if (sorted.length % 2 === 0) {
        return (sorted[mid - 1] + sorted[mid]) / 2;
    } else {
        return sorted[mid];
    }
}

function getBestHiringYear(yearGroups) {
    let bestYear = '';
    let bestCount = 0;
    
    for (const year in yearGroups) {
        if (yearGroups[year] > bestCount) {
            bestCount = yearGroups[year];
            bestYear = year;
        }
    }
    
    return `${bestYear} (${bestCount} hires)`;
}

function getWorkforceHealth(activePercentage) {
    if (activePercentage >= 90) return 'Excellent';
    if (activePercentage >= 80) return 'Good';
    if (activePercentage >= 70) return 'Fair';
    return 'Needs Attention';
}

// Show toast notification
function showToast(message, type = 'success') {
    const toastMessage = document.querySelector('.toast-message');
    const toastIcon = document.querySelector('.toast-icon');
    
    // Set message
    toastMessage.textContent = message;
    
    // Set icon based on type
    if (type === 'success') {
        toastIcon.className = 'fas fa-check-circle toast-icon';
        toast.style.backgroundColor = '#4caf50';
    } else if (type === 'error') {
        toastIcon.className = 'fas fa-exclamation-circle toast-icon';
        toast.style.backgroundColor = '#f44336';
    } else if (type === 'warning') {
        toastIcon.className = 'fas fa-exclamation-triangle toast-icon';
        toast.style.backgroundColor = '#ff9800';
    } else {
        toastIcon.className = 'fas fa-info-circle toast-icon';
        toast.style.backgroundColor = '#2196f3';
    }
    
    // Show toast
    toast.style.display = 'flex';
    
    // Hide after 3 seconds
    setTimeout(() => {
        toast.style.display = 'none';
    }, 3000);
}

// Export employees to CSV
function exportToCSV() {
    if (employees.length === 0) {
        showToast('No employee data to export', 'warning');
        return;
    }
    
    // Create CSV content
    const headers = ['ID', 'Name', 'Email', 'Department', 'Position', 'Salary', 'Join Date', 'Phone', 'Status'];
    const csvRows = [headers.join(',')];
    
    employees.forEach(employee => {
        const row = [
            employee.id,
            `"${employee.name}"`,
            employee.email,
            `"${employee.department}"`,
            `"${employee.position}"`,
            employee.salary,
            employee.joinDate,
            employee.phone || '',
            employee.status
        ];
        csvRows.push(row.join(','));
    });
    
    const csvContent = csvRows.join('\n');
    
    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `abc_employees_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showToast('Employee data exported successfully', 'success');
}

// Add export functionality to buttons (if they exist)
document.addEventListener('DOMContentLoaded', function() {
    // Add event listeners for export buttons if they exist
    const exportButtons = document.querySelectorAll('.btn-secondary');
    exportButtons.forEach(btn => {
        if (btn.textContent.includes('Excel')) {
            btn.addEventListener('click', exportToCSV);
        }
    });
});
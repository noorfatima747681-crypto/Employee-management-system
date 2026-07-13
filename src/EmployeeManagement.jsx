 import React, { useState, useEffect } from 'react';
import './EmployeeManagement.css';

const EmployeeManagement = () => {
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    email: '',
    position: '',
    department: '',
    salary: ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const savedEmployees = localStorage.getItem('employees');
    if (savedEmployees) {
      setEmployees(JSON.parse(savedEmployees));
    } else {
      const dummyEmployees = [
        {
          id: 1,
          name: 'Ayesha Khan',
          email: 'ayesha.khan@company.com',
          position: 'Senior Software Engineer',
          department: 'Engineering',
          salary: '120000'
        },
        {
          id: 2,
          name: 'Bilal Ahmed',
          email: 'bilal.ahmed@company.com',
          position: 'Product Manager',
          department: 'Product',
          salary: '150000'
        },
        {
          id: 3,
          name: 'Fatima Noor',
          email: 'fatima.noor@company.com',
          position: 'UX/UI Designer',
          department: 'Design',
          salary: '85000'
        },
        {
          id: 4,
          name: 'Hassan Raza',
          email: 'hassan.raza@company.com',
          position: 'DevOps Engineer',
          department: 'Engineering',
          salary: '110000'
        },
        {
          id: 5,
          name: 'Zara Malik',
          email: 'zara.malik@company.com',
          position: 'HR Manager',
          department: 'Human Resources',
          salary: '90000'
        }
      ];
      setEmployees(dummyEmployees);
      localStorage.setItem('employees', JSON.stringify(dummyEmployees));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    if (employees.length > 0) {
      localStorage.setItem('employees', JSON.stringify(employees));
    }
  }, [employees]);

  const generateId = () => {
    return employees.length > 0 ? Math.max(...employees.map(emp => emp.id)) + 1 : 1;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleAddEmployee = () => {
    if (!formData.name || !formData.email || !formData.position || !formData.department) {
      alert('⚠️ Please fill in all required fields');
      return;
    }

    if (employees.some(emp => emp.email === formData.email)) {
      alert('⚠️ Employee with this email already exists');
      return;
    }

    const newEmployee = {
      id: generateId(),
      name: formData.name,
      email: formData.email,
      position: formData.position,
      department: formData.department,
      salary: formData.salary || '0'
    };

    setEmployees([...employees, newEmployee]);
    clearForm();
    alert('✅ Employee added successfully!');
  };

  const handleUpdateEmployee = () => {
    if (!formData.name || !formData.email || !formData.position || !formData.department) {
      alert('⚠️ Please fill in all required fields');
      return;
    }

    const updatedEmployees = employees.map(emp => 
      emp.id === formData.id ? { ...formData } : emp
    );

    setEmployees(updatedEmployees);
    clearForm();
    setIsEditing(false);
    alert('✅ Employee updated successfully!');
  };

  const handleDeleteEmployee = (id) => {
    if (window.confirm('🗑️ Are you sure you want to delete this employee?')) {
      const filteredEmployees = employees.filter(emp => emp.id !== id);
      setEmployees(filteredEmployees);
      
      if (filteredEmployees.length === 0) {
        localStorage.removeItem('employees');
      }
      
      alert('✅ Employee deleted successfully!');
    }
  };

  const handleEditEmployee = (employee) => {
    setFormData({
      id: employee.id,
      name: employee.name,
      email: employee.email,
      position: employee.position,
      department: employee.department,
      salary: employee.salary
    });
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearForm = () => {
    setFormData({
      id: '',
      name: '',
      email: '',
      position: '',
      department: '',
      salary: ''
    });
    setIsEditing(false);
  };

  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.position.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="employee-management">
      {/* Header */}
      <div className="header-section">
        <h1>🌟 Employee Management System</h1>
        <p className="subtitle">✨ Manage your software company's workforce efficiently</p>
      </div>

      {/* Stats */}
      <div className="stats-section">
        <div className="stat-card">
          <span className="stat-icon">👥</span>
          <span className="stat-number">{employees.length}</span>
          <span className="stat-label">Total Employees</span>
        </div>
        <div className="stat-card">
          <span className="stat-icon">🏢</span>
          <span className="stat-number">{new Set(employees.map(emp => emp.department)).size}</span>
          <span className="stat-label">Departments</span>
        </div>
        <div className="stat-card">
          <span className="stat-icon">💰</span>
          <span className="stat-number">
            ${employees.reduce((sum, emp) => sum + parseInt(emp.salary || 0), 0).toLocaleString()}
          </span>
          <span className="stat-label">Total Salary</span>
        </div>
      </div>

      <div className="search-section">
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search employees by name, email, position, or department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <span className="employee-count">
          {filteredEmployees.length} employee{filteredEmployees.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="form-section">
        <h2>{isEditing ? '✏️ Update Employee' : '➕ Add New Employee'}</h2>
        <div className="employee-form">
          <div className="form-row">
            <div className="form-group">
              <label>👤 Full Name *</label>
              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                value={formData.name}
                onChange={handleInputChange}
                className="form-input"
              />
            </div>
            
            <div className="form-group">
              <label>📧 Email *</label>
              <input
                type="email"
                name="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={handleInputChange}
                className="form-input"
                disabled={isEditing}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>💼 Position *</label>
              <input
                type="text"
                name="position"
                placeholder="Enter job position"
                value={formData.position}
                onChange={handleInputChange}
                className="form-input"
              />
            </div>
            
            <div className="form-group">
              <label>🏢 Department *</label>
              <select
                name="department"
                value={formData.department}
                onChange={handleInputChange}
                className="form-input"
              >
                <option value="">Select Department</option>
                <option value="Engineering">🚀 Engineering</option>
                <option value="Product">📦 Product</option>
                <option value="Design">🎨 Design</option>
                <option value="Human Resources">🤝 Human Resources</option>
                <option value="Finance">💰 Finance</option>
                <option value="Marketing">📢 Marketing</option>
                <option value="Sales">📊 Sales</option>
                <option value="Operations">⚙️ Operations</option>
                <option value="Legal">⚖️ Legal</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>💵 Salary (USD)</label>
              <input
                type="number"
                name="salary"
                placeholder="Enter salary"
                value={formData.salary}
                onChange={handleInputChange}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-actions">
            {isEditing ? (
              <>
                <button onClick={handleUpdateEmployee} className="btn btn-update">
                  ✏️ Update Employee
                </button>
                <button onClick={clearForm} className="btn btn-cancel">
                  ❌ Cancel
                </button>
              </>
            ) : (
              <button onClick={handleAddEmployee} className="btn btn-add">
                ➕ Add Employee
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="employee-list-section">
        <h2>📋 Employee Directory</h2>
        {filteredEmployees.length === 0 ? (
          <div className="no-employees">
            <p>😕 No employees found</p>
            {searchTerm && <p>Try adjusting your search term</p>}
          </div>
        ) : (
          <div className="employee-grid">
            {filteredEmployees.map(employee => {
              const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8', '#F7DC6F', '#BB8FCE'];
              const colorIndex = employee.id % colors.length;
              const avatarColor = colors[colorIndex];
              
              return (
                <div key={employee.id} className="employee-card">
                  <div className="employee-header">
                    <div className="employee-avatar" style={{ background: avatarColor }}>
                      {employee.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="employee-title">
                      <h3>{employee.name}</h3>
                      <span className="employee-position">{employee.position}</span>
                    </div>
                    <span className="employee-id">#{employee.id}</span>
                  </div>

                  <div className="employee-details">
                    <p>
                      <span className="label">💼 Position</span>
                      <span className="value">{employee.position}</span>
                    </p>
                    <p>
                      <span className="label">📧 Email</span>
                      <span className="value">{employee.email}</span>
                    </p>
                    <p>
                      <span className="label">🏢 Department</span>
                      <span className="value department-badge">{employee.department}</span>
                    </p>
                    <p>
                      <span className="label">💰 Salary</span>
                      <span className="value salary">${parseInt(employee.salary).toLocaleString()}</span>
                    </p>
                  </div>

                  <div className="employee-actions">
                    <button 
                      onClick={() => handleEditEmployee(employee)} 
                      className="btn btn-edit"
                    >
                      ✏️ Edit
                    </button>
                    <button 
                      onClick={() => handleDeleteEmployee(employee.id)} 
                      className="btn btn-delete"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
      
      <div className="footer">
        <p>💻 Made with ❤️ for HR Management</p>
      </div>
    </div>
  );
};

export default EmployeeManagement;
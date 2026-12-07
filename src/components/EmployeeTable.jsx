
function EmployeeTable({ employees}){
  return (
    <div 
      className="table-responsive">
        <table className="table table-hover align-middle">
          <thead>
            <tr>
              <th>Employee ID </th>
              <th> Name </th>
              <th>Email </th>
              <th>Department </th>
              <th> Status </th>
              <th> Active </th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id}>
                <td>{emp.employeeId}</td>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.department}</td>
                <td>{emp.designation}</td>
                <td>
                  <span className={
                    emp.status === "Active" ? "badge bg-success" : "badge bg-danger"}>
                      {emp.status}
                  </span>
                </td>

                <td>
                  <button className="btn btn-sm btn-outline-primary"> View </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
    </div>
  );
}

export default EmployeeTable;
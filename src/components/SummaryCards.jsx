function SummaryCards({employees}){

  const totalEmployees = employees.length;

  const activeEmployees = employees.filter(
    emp=>emp.status === "Active").length;

  const inActiveEmployees = employees.filter(
    emp=>emp.status === "Inactive").length;

  const departments=new Set(
    employees.map(emp=>emp.department)).size;
  
    const cards = [
      {title: "Total Employees",count:totalEmployees},
      {title: "Active Employees", count: activeEmployees},
      {title: "Inactive Employees", count: inActiveEmployees},
      {title: "Departments", count: departments}
    ];

    return(
      <div className="row g-3">
        {cards.map((card)=>(
          <div className = "col-12 col-sm-6 col-lg-3" key={card.title}>
            <div className="card shadow-sm p-3">
              <h6>{card.title}</h6>
              <h3>{card.count}</h3>
            </div>
          </div>
        ))}
      </div>
    );
}

export default SummaryCards;
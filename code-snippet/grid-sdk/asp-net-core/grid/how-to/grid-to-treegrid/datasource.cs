public class TaskData
{
    public int taskID { get; set; }
    public string taskName { get; set; }
    public DateTime startDate { get; set; }
    public DateTime endDate { get; set; }
    public int duration { get; set; }
    public object progress { get; set; }
    public string priority { get; set; }
    public bool approved { get; set; }
    public string designation { get; set; }
    public int employeeID { get; set; }
    public List<TaskData> subtasks { get; set; }
}

public static class TaskDetails
{
    public static List<TaskData> GetAllRecords()
    {
        TaskData T(
            int id,
            string name,
            int day,
            int duration,
            object progress,
            string priority,
            bool approved,
            string designation,
            int employeeId = 0,
            List<TaskData> children = null) =>
            new TaskData
            {
                taskID = id,
                taskName = name,
                startDate = new DateTime(2017, 2, day),
                endDate = new DateTime(2017, 2, day + (duration > 0 ? duration - 1 : 0)),
                duration = duration,
                progress = progress,
                priority = priority,
                approved = approved,
                designation = designation,
                employeeID = employeeId,
                subtasks = children
            };
        var module1Children = new List<TaskData>
        {
            T(15,"Development Task 1",17,3,"50","High",false,"Sales Representative",15),
            T(16,"Development Task 2",17,3,"50","Low",true,"Sales Representative",16),
            T(17,"Testing",20,2,"0","Normal",true,"Sales Representative",17),
            T(18,"Bug fix",24,2,"0","Critical",false,"Sales Representative",18),
            T(19,"Customer review meeting",26,2,"0","High",false,"Sales Representative",19),
            T(20,"Phase 1 complete",27,0,"50","Low",true,"Sales Representative",20)
        };
        var module2Children = new List<TaskData>
        {
            T(23,"Development Task 1",17,4,"50","Normal",true,"Sales Representative",23),
            T(24,"Development Task 2",17,4,"50","Critical",true,"Sales Representative",24),
            T(25,"Testing",21,2,"0","High",false,"Sales Representative",25),
            T(26,"Bug fix",25,2,"0","Low",false,"Sales Representative",26),
            T(27,"Customer review meeting",27,2,"0","Critical",true,"Sales Representative",27),
            T(28,"Phase 2 complete",28,0,"50","Normal",false,"Sales Representative",28)
        };
        var module3Children = new List<TaskData>
        {
            T(31,"Development Task 1",17,3,"50","Low",true,"Sales Representative",31),
            T(32,"Development Task 2",17,3,"50","Normal",false,"Sales Representative",32),
            T(33,"Testing",20,2,"0","Critical",true,"Sales Representative",33),
            T(34,"Bug fix",24,2,"0","High",false,"Sales Representative",34),
            T(35,"Customer review meeting",26,2,"0","Normal",true,"Sales Representative",35),
            T(36,"Phase 3 complete",27,0,"50","Critical",false,"Sales Representative",36)
        };
        return new List<TaskData>
        {
            T(1,"Planning",3,5,100,"Normal",false,"Vice President",1,new List<TaskData>{
                T(2,"Plan timeline",3,5,100,"Normal",false,"Chief Executive Officer",2),
                T(3,"Plan budget",3,5,100,"Low",true,"Chief Executive Officer",3),
                T(4,"Allocate resources",3,5,100,"Critical",false,"Chief Executive Officer",4),
                T(5,"Planning complete",7,0,0,"Low",true,"Chief Executive Officer",5)
            }),
            T(6,"Design",10,3,86,"High",false,"Vice President",6,new List<TaskData>{
                T(7,"Software Specification",10,3,60,"Normal",false,"Sales Representative",7),
                T(8,"Develop prototype",10,3,100,"Critical",false,"Sales Representative",8),
                T(9,"Get approval from customer",13,2,100,"Low",true,"Sales Representative",9),
                T(10,"Design Documentation",13,2,100,"High",true,"Sales Representative",10),
                T(11,"Design complete",14,0,0,"Normal",true,"Sales Representative",11)
            }),
            T(12,"Implementation Phase",17,11,66,"Normal",false,"Vice President",12,new List<TaskData>{
                T(13,"Phase 1",17,11,50,"High",false,"Sales Representative",13,new List<TaskData>{T(14,"Implementation Module 1",17,11,10,"Normal",false,"Sales Representative",14,module1Children)}),
                T(21,"Phase 2",17,12,60,"High",false,"Sales Representative",21,new List<TaskData>{T(22,"Implementation Module 2",17,12,90,"Critical",false,"Sales Representative",22,module2Children)}),
                T(29,"Phase 3",17,11,30,"Normal",false,"Sales Representative",29,new List<TaskData>{T(30,"Implementation Module 3",17,11,60,"High",false,"Sales Representative",30,module3Children)})
            })
        };
    }

    public static List<TaskData> Flatten(List<TaskData> tasks)
    {
        var result = new List<TaskData>();
        foreach (var task in tasks) { result.Add(task); if (task.subtasks != null) result.AddRange(Flatten(task.subtasks)); }
        return result;
    }
}

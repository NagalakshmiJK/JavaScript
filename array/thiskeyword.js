let frontend = {
    Name : "Nagalakshmi",
    skill : "HTML,css,js",
    job : "Developer",
    empid : 11235,
    callid(empid){
        return this.empid;
    },
    calljob(job){
        return job+this.job
    }
}
console.log(frontend)
console.log(frontend.callid(215))
console.log(frontend.calljob("Full stack"))

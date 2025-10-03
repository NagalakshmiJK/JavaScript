let skillmember = [
    "Developer",
    { name: "ara", skill: "Developer" },
    { name: "kavin", skill: "UI/UX" },
    { name: "barathi", skill: "Developer" }
]
console.log(skillmember)
let skillcheck = skillmember.filter(dev =>{
    return dev.skill == "Developer"
})
console.log(skillcheck)


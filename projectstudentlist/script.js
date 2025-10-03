const yourname = document.getElementById("yourname")
        var course = document.getElementById("course")
        var email = document.getElementById('email')
        const qualification = document.getElementById("qualification")
        var current_location = document.getElementById("current_location")
        const storetable = document.getElementById("table2")
        const tablebody = document.createElement("tbody")
        storetable.insertAdjacentElement("beforeend", tablebody)
        const mail = /^([a-z0-9._])+\@+([a-z])+\.+([a-z])+$/

        function savedata() {
            
            const seletedradio = document.querySelector('input[name="payment"]:checked')
            var paymenttype = seletedradio ? seletedradio.value : ""

            if (!yourname.value) {
                alert("Please type Your Full Name")
                return false
            }
            else if(!course.value){
                alert("Please Type Applyed for your Course Name")
                return false
            }
            else if(!email.value){
                alert("Please type your Email")
                return false
            }
            else if(!mail.test(email.value)){
                alert("Please type your valid Email")
                return false
            }
            else if(!paymenttype){
                alert("Select Your Course pay type")
                return false
            }
            else if(!current_location.value){
                alert("Please type your location ")
                return false
            }
            else if(!qualification.value){
                alert("Type current completed Qualification")
                return false
            }
            else{
                const tablerow = document.createElement('tr')
                tablebody.insertAdjacentElement("beforeend", tablerow)

                tablerow.innerHTML = `
                  <td>${yourname.value}</td> <td>${course.value}</td> <td>${email.value}</td> <td>${qualification.value}</td> <td>${current_location.value}</td> <td>${paymenttype}</td> <td><button id ="delete" onclick="deleterecord(event)">Delete</button
                    `

                yourname.value = ""
                course.value = ""
                email.value = ""
                qualification.value = ""
                current_location.value = ""
                seletedradio.checked = false
                console.log(storetable)
            }
        }
        function deleterecord(event){
            event.target.parentElement.parentElement.remove()
        }
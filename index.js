function sendmail() {
    var params ={
        name: document.getElementsById("Name").value,
        email:document.getElementById("email").value,
        message:documnent.getElementById("message").value,
    };
const serviceID = "service_10io8t5";
const templateID = "template_06x0a02";

emailjs
.send(serviceID, templateID,params)
.then((res)=>{
    document.getElementsById("Name").value = "";
    document.getElementsById("email").value = "";
    document.getElementsById("message").value = "";
    console.log(res);
    alert("your message sent sucessfully");

})
.catch((err)=> console.log(err));

}
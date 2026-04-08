var clk =document.querySelector("#clk")

setInterval(()=>{
    var t=new Date()
    var hr,min,s,status
    hr=t.getHours()
    status=hr>=12?'PM':'AM'
    hr=hr>12?hr%12:hr
    hr=hr<10?`0${hr}`:hr
    min=t.getMinutes()
    min=min<10?`0${min}`:min
    s=t.getSeconds()
    s=s<10?`0${s}`:s
    clk.innerHTML=`${hr} : ${min} : ${s} ${status}`

})

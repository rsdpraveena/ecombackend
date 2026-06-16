

const nodemailer=require('nodemailer')

//1.create a transport

let mail=async (email, username)=>{
    let transporter = await nodemailer.createTransport({
        service:'gmail',
        auth:{
            user:process.env.GMAILUSER,
            pass:process.env.GMAILPASS
        }
    })

    //2.compose a message
    let message={
        from: process.env.GMAILUSER,
        to: email,
        subject: "Account creation",
        text: `Hello ${username},\n\nYour account has been created successfully. Welcome aboard!`,
    }

    //3.send a mail
    await transporter.sendMail(message)
    console.log("Email sent to", email)
}

module.exports = mail




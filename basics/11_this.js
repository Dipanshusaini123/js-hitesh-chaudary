const user = {
    username : "dipanshu",
    price : 999,

    welcomeMessage : function(){
        console.log(`${this.username}, welcome to website`);
    }
}
user.welcomeMessage()
user.username = "Harsh"
user.welcomeMessage()


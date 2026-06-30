jQuery('#site-book').validate({

    errorClass: 'error1',
    focusInvalid: false,
    errorElement: "div",

    rules: {
        fot_name: "required",
        fot_phone: {
            required: true,
            minlength: 10,
            maxlength: 10,
            number: true

        }

    },

    messages: {

    },


    submitHandler: function (form) {
        var name = jQuery('#fot_name').val();
        var email = jQuery('#fot_email').val();
        var phone = jQuery('#fot_phone').val();
        const payload = {

            name: name,
            phone: phone,
            email: email,
            propertyName: 'Arcon Homes'
        }

        const url = "https://email-server.inspire-arconhomes.com/send-mail";
        fetch(url, {
            method: "POST",
            headers: {

                'Content-Type': 'application/json',

            },
            body: JSON.stringify(payload)
        }).then(
            response => {return response.json()}
        ).then( (res)=>{
            console.log('response' ,res )
            var msg = res;
           if(msg.error==true){
                alert("Error sending mail");
            }
            else{
                alert("Mail sent successfully"); 
            }
        }
        )
        $('#site-book')[0].reset();



    }
});
//popup form
jQuery('#popup-form').validate({

    errorClass: 'error1',
    focusInvalid: false,
    errorElement: "div",

    rules: {
        fot_name1: "required",
        fot_phone1: {
            required: true,
            minlength: 10,
            maxlength: 10,
            number: true

        }

    },

    messages: {

    },


    submitHandler: function (form) {
        var name = jQuery('#fot_name1').val();
        var email = jQuery('#fot_email1').val();
        var phone = jQuery('#fot_phone1').val();
        $('#disc-bg').hide();
        const payload = {

            name: name,
            phone: phone,
            email: email,
            propertyName: 'Arcon Homes'
        }

        const url = "https://email-server.inspire-arconhomes.com/send-mail";
        fetch(url, {
            method: "POST",
            headers: {

                'Content-Type': 'application/json',

            },
            body: JSON.stringify(payload)
        }).then(
            response => {return response.json()}
        ).then( (res)=>{
            console.log('response' ,res )
            var msg = res;
           if(msg.error==true){
                alert("Error sending mail");
            }
            else{
                alert("Mail sent successfully"); 
            }
        }
        )
        $('#popup-form')[0].reset();



    }
});


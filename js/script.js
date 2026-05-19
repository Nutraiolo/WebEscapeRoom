
let Beep = new Audio("sound/Beep.mp3");
let Chack = new Audio("sound/Chack.mp3");
let Correct = new Audio("sound/Correct.mp3");
let Door_opening = new Audio("sound/Door_opening.mp3");
let Flying_paper = new Audio("sound/Flying_paper.mp3");
let Mouse_click = new Audio("sound/Mouse_click.mp3");
let Opening_chest = new Audio("sound/Opening_chest.mp3");
let Wrong = new Audio("sound/Wrong.mp3");

let mainContainer = $("#mainContainer");
let screen_btn = $("#screen_button");
let briefcase_btn = $("#briefcase_button");
let floor_plan_btn = $("#floor_plan_button");
let keypad_btn = $("#keypad_button");
let cork_board_btn = $("#cork_board_button");
let back_btn = $("#back_button");
let dropped_postit = $("#dropped_post-it");
let flying_postit = $("#flying_post-it")
let terminal = $("#terminal");
let photo_postit = $("#photo_post-it");
let keypad_screen = $("#keypad_screen")
let hint_btn = $("#hint_button");
let hint_text = $("#hint");
let end_text = $("#end_room3");
let reset_btn = $("#reset_room3");
let full_reset_btn = $("#full_reset");
let sound_btn = $("#sound_btn");
let hint_used_end_text = $("#hint_used_end_text");

let cork_board_menu_n = [
    $("#cork_board_menu_n1"),
    $("#cork_board_menu_n2"),
    $("#cork_board_menu_n3"),
    $("#cork_board_menu_n4"),
    $("#cork_board_menu_n5"),
    $("#cork_board_menu_n6"),
    $("#cork_board_menu_n7"),
    $("#cork_board_menu_n8"),
    $("#cork_board_menu_n9"),
    $("#cork_board_menu_n10"),
    $("#cork_board_menu_n11"),
    $("#cork_board_menu_n12"),
    $("#cork_board_menu_n13"),
    $("#cork_board_menu_n14"),
];

let briefcase_n_button = [
    $("#briefcase_n1_button"),
    $("#briefcase_n2_button"),
    $("#briefcase_n3_button"),
    $("#briefcase_n4_button"),
    $("#briefcase_n5_button"),
    $("#briefcase_n6_button"),
    $("#briefcase_n7_button"),
    $("#briefcase_n8_button"),
    $("#briefcase_n9_button"),
    $("#briefcase_n10_button"),
    $("#briefcase_n11_button"),
    $("#briefcase_n12_button"),
    $("#briefcase_n13_button"),
    $("#briefcase_n14_button"),
    $("#briefcase_n15_button"),
    $("#briefcase_n16_button"),
    $("#briefcase_n17_button")
];

let screen_button_n = [
    $("#terminal_btn_n1"),
    $("#terminal_btn_n2"),
    $("#terminal_btn_n3"),
    $("#terminal_btn_n4"),
    $("#terminal_btn_n5"),
    $("#terminal_btn_n6"),
    $("#terminal_btn_n7"),
    $("#terminal_btn_n8"),
    $("#terminal_btn_n9"),
    $("#terminal_btn_n10")
];

let keypad_button_n = [
    $("#keypad_btn_n0"),
    $("#keypad_btn_n1"),
    $("#keypad_btn_n2"),
    $("#keypad_btn_n3"),
    $("#keypad_btn_n4"),
    $("#keypad_btn_n5"),
    $("#keypad_btn_n6"),
    $("#keypad_btn_n7"),
    $("#keypad_btn_n8"),
    $("#keypad_btn_n9"),
    $("#keypad_btn_confirm"),
    $("#keypad_btn_canc")
];

let hint_btn_n = [
    $("#hint1-1"),
    $("#hint1-2"),
    $("#hint1-3"),
    $("#hint1-4"),
    $("#hint2-1"),
    $("#hint2-2"),
    $("#hint2-3"),
    $("#hint2-4"),
    $("#hint3-1"),
    $("#hint3-2"),
    $("#hint3-3"),
    $("#hint3-4")
];


let briefcase_value = Array(17).fill(false);
let briefcase_correct_value = [ true,true,true,true,true,false,true,false,true,false,true,true,true,true,true,false,true ];//11111010101111101
let keypad_pin = "";
let keypad_correct_pin = "362";
let sound = true;
let hint_used = Array(12).fill(false);
let hintsUsed = 0;
let briefcase_done = false;
let cork_board_done = false;
let screen_done = false;
let end_of_room = false;

loadRoomState();


screen_btn.click(function() { //PULSANTE SCHERMO
    briefcase_scene = true;
    screen_btn.hide();
    floor_plan_btn.hide();
    briefcase_btn.hide();
    keypad_btn.hide();
    cork_board_btn.hide();
    dropped_postit.fadeOut(400); 
    mainContainer.fadeOut(400,function(){
        back_btn.fadeIn(400);
        mainContainer.css("background-image", "url('img/bg/img_desktop.png')");
        mainContainer.fadeIn(400,function(){
            terminal.fadeIn(800);
            for(let i = 0; i < screen_button_n.length; i++){
                screen_button_n[i].fadeIn(800);
            }
            if(screen_done){
                photo_postit.delay(500).fadeIn(400);
            }
        });
    });
});

briefcase_btn.click(function() { //PULSANTE VALIGETTA
    briefcase_scene = true;
    screen_btn.hide();
    floor_plan_btn.hide();
    briefcase_btn.hide();
    keypad_btn.hide();
    cork_board_btn.hide();
    dropped_postit.fadeOut(400);
    terminal.fadeOut(400);
    mainContainer.fadeOut(400,function(){
        back_btn.fadeIn(400);
        if(briefcase_done){
            mainContainer.css("background-image", "url('img/bg/img_briefcase_open.png')");
            mainContainer.fadeIn(400);  
        } else {
            mainContainer.css("background-image", "url('img/bg/img_briefcase.png')");
            mainContainer.fadeIn(400);
            for(let i = 0; i < briefcase_n_button.length; i++){
                if(briefcase_value[i]){
                    briefcase_n_button[i].addClass("briefcase_1");
                    briefcase_n_button[i].removeClass("briefcase_0");
                } else {
                    briefcase_n_button[i].addClass("briefcase_0");
                    briefcase_n_button[i].removeClass("briefcase_1");      
                }
                briefcase_n_button[i].fadeIn(400);
            }
        }
    });
});

floor_plan_btn.click(function() { //PULSANTE PLANIMETRIA
    screen_btn.hide();
    floor_plan_btn.hide();
    briefcase_btn.hide();
    keypad_btn.hide();
    cork_board_btn.hide();
    dropped_postit.fadeOut(400);
    mainContainer.fadeOut(400,function(){
        back_btn.fadeIn(400);
        mainContainer.css("background-image", "url('img/bg/img_floor_plan.png')");
        mainContainer.fadeIn(400);
    });
});

keypad_btn.click(function() { //PULSANTE TASTIERINO
    screen_btn.hide();
    floor_plan_btn.hide();
    briefcase_btn.hide();
    keypad_btn.hide();
    cork_board_btn.hide();
    dropped_postit.fadeOut(400);
    mainContainer.fadeOut(400,function(){
        back_btn.fadeIn(400);
        for(let i = 0; i < keypad_button_n.length; i++){
            keypad_button_n[i].show();
        }
        keypad_screen.fadeIn(400);
        mainContainer.css("background-image", "url('img/bg/img_keypad.png')");
        mainContainer.fadeIn(400);
    });
});

cork_board_btn.click(function() { //PULSANTE LAVAGNA
    if(!cork_board_done){
        screen_btn.hide();
        floor_plan_btn.hide();
        briefcase_btn.hide();
        keypad_btn.hide();
        cork_board_btn.hide();
        mainContainer.fadeOut(400,function(){
            back_btn.fadeIn(400);
            mainContainer.css("background-image", "url('img/bg/img_cork_board.png')");
            mainContainer.fadeIn(400);
            for(let i = 0; i < cork_board_menu_n.length; i++){
                cork_board_menu_n[i].fadeIn(400);
            }
        });
    }
});

back_btn.click(function(){ //PULSANTE BACK
    back_btn.fadeOut(400);
    photo_postit.fadeOut(400);
    for(let i = 0; i < briefcase_n_button.length; i++){
        briefcase_n_button[i].fadeOut(400);
    }
    for(let i = 0; i < cork_board_menu_n.length; i++){
        cork_board_menu_n[i].fadeOut(400);
    }   
    for(let i = 0; i < screen_button_n.length; i++){
        screen_button_n[i].fadeOut(400);
    }
    for(let i = 0; i < keypad_button_n.length; i++){
        keypad_button_n[i].hide();
    }
    keypad_screen.fadeOut(400);
    terminal.fadeOut(400);
    mainContainer.fadeOut(400,function(){
        mainContainer.css("background-image", "url('img/bg/img_bg.png')");
        mainContainer.fadeIn(400,function(){
            screen_btn.show();
            floor_plan_btn.show();
            briefcase_btn.show();
            keypad_btn.show();
            cork_board_btn.show();
        });
        if(cork_board_done){
            dropped_postit.fadeIn(400);
        }
        
    });
});
        
if(!briefcase_done){ //CONTROLLI ENIGMA 1
    for(let i = 0; i < briefcase_n_button.length; i++){
        briefcase_n_button[i].click(function(){
            if(sound){
                Chack.play();
            }
            
            briefcase_value[i] = !briefcase_value[i];
            if(briefcase_value[i]){
                briefcase_n_button[i].addClass("briefcase_1");
                briefcase_n_button[i].removeClass("briefcase_0");
            } else {
                briefcase_n_button[i].addClass("briefcase_0");
                briefcase_n_button[i].removeClass("briefcase_1");      
            }
            let correct = true;
            for(let i = 0; i < briefcase_value.length; i++){
                if(briefcase_correct_value[i]!=briefcase_value[i]){
                    correct = false;
                    break;
                } 
            }
            if(correct){
                if(sound){
                    Opening_chest.play();
                }
                
                briefcase_done = true;
                saveRoomState();
                for(let i = 0; i < briefcase_n_button.length; i++){
                    briefcase_n_button[i].fadeOut(400);
                }
                mainContainer.fadeOut(400,function(){
                    mainContainer.css("background-image", "url('img/bg/img_briefcase_open.png')")
                    mainContainer.fadeIn();
                });
            }
        
        });
    }
}

if(!cork_board_done){ //CONTROLLI ENIGMA 2
    for(let i = 0; i < cork_board_menu_n.length; i++){
        cork_board_menu_n[i].on("change", function(){
            cork_board_done = true;
            for(let j = 0; j < cork_board_menu_n.length; j++){
                if(cork_board_menu_n[j].val() === "false"){ 
                    cork_board_done = false;
                    break;
                }
            }
            if(cork_board_done){
                saveRoomState();
                if(sound){
                    Flying_paper.play();
                }
                
                flying_postit
                    .css({ top: "-20%", rotate: "0deg" })
                    .show()
                    .animate({ top: "150%" }, {
                        duration: 1900,
                        easing: "swing",
                        step: function(now, fx) {
                            if(fx.prop === "top"){
                                let progress = (now + 20) / 130;
                                let angle = Math.sin(progress * Math.PI * 4) * 8 * (1 - progress);
                                $(this).css("rotate", angle + "deg");
                            }
                        },
                        complete: function(){
                            $(this).hide();
                            mainContainer.fadeOut(400,function(){
                                mainContainer.css("background-image", "url('img/bg/img_bg.png')")
                                mainContainer.fadeIn(400,function(){
                                    screen_btn.show();
                                    floor_plan_btn.show();
                                    briefcase_btn.show();
                                    keypad_btn.show();
                                    cork_board_btn.show();  
                                });
                                dropped_postit.fadeIn();
                            });
                            for(let i = 0; i < cork_board_menu_n.length; i++){
                                cork_board_menu_n[i].fadeOut(400);
                            }
                            
                        }
                    });
            }
        });
    }
}

for(let i = 0; i < screen_button_n.length; i++){//CONTROLLI ENIGMA 3
    screen_button_n[i].on("click",function(){
        if(sound){
            Mouse_click.play();
        }
        if(!screen_done){
            function generateBits() {
                let bits = '';
                for (let i = 0; i < 8; i++) {
                    bits += Math.random() < 0.5 ? '1' : '0';
                }
                return bits;
            }
            function calcParity(bits) {
                let ones = bits.split('').filter(b => b === '1').length;
                return ones % 2 === 0 ? '0' : '1';
            }
            function generatePacket(index) {
                let bits = generateBits();
                let correctParity = calcParity(bits);
                let randomParity = (Math.random() < 0.5 ? '1' : '0');
                if(randomParity==correctParity){
                    screen_button_n[index].data("value","true");
                } else {
                    screen_button_n[index].data("value",false);
                }
                screen_button_n[index].fadeOut(200,function(){
                    let loading = "";
                    screen_button_n[index].text("").fadeIn(200, function() {
                        loading = "";
                        let j = 0;
                        let timer = setInterval(function() {
                            loading += "-";
                            screen_button_n[index].text(loading);
                            j++;
                            if (j >= 20) {
                                clearInterval(timer);
                                    screen_button_n[index].fadeOut(200,function(){
                                    
                                    screen_button_n[index].text("Packet("+bits+" - "+randomParity+")");
                                }).fadeIn(200);
                            }
                        }, 50);
                    });            
                });
            }
            generatePacket(i);
            screen_done = true;
            for(let j = 0; j < screen_button_n.length; j++){
                if(screen_button_n[j].data("value")===false){
                    screen_done = false;
                    break;
                }
            }
            if(screen_done){
                saveRoomState();
                photo_postit.delay(2000).fadeIn(2000);
            }
        }
        
    });
}

for(let i = 0; i < keypad_button_n.length; i++){ //CONTROLLI TASTIERINO
    keypad_button_n[i].on("click",function(){
        
        if(i >= 0 && i <=9 && keypad_pin.length < 3){
            keypad_pin+=i;
            keypad_screen.text(keypad_pin);
            if(sound){
                Beep.play();
            }
            
        } else if(i == 11){
            if(sound){
                Beep.play();
            }
            
            keypad_pin = keypad_pin.slice(0, -1);
            keypad_screen.text(keypad_pin);
        } else if(i == 10){
            if(keypad_pin == keypad_correct_pin){
                end_of_room = true;
                if(sound){
                    Correct.play();
                } 
                keypad_screen.fadeOut(600);
                mainContainer.fadeOut(1600, function(){
                    if(sound){
                        Door_opening.play();
                    }
                    
                    mainContainer.css("background-image", "url('img/bg/img_keypad_open_door.png')")
                    for(let j = 0; j < keypad_button_n.length; j++){
                        keypad_button_n[j].hide();
                    }
                    back_btn.fadeOut(600);
                    hint_btn.fadeOut(600);
                    hint_text.fadeOut(600);
                    mainContainer.fadeIn(2000,function(){
                        mainContainer.fadeOut(3000,function(){
                            hint_used_end_text.text("Indizi utilizzati: "+hintsUsed);
                            end_text.fadeIn(2000,function(){
                                end_text.on("click",function(){
                                    end_text.fadeOut(2000,function(){
                                        checkAndProceed();
                                    });
                                });
                            })

                        });
                    });
                });
                
            } else {
                if(sound){
                    Wrong.play();
                }
                
            }
        }
        
    });
}

hint_btn.on("click", function(){ //Sezione suggerimenti
    hint_text.slideToggle();
});

for(let i = 0; i < hint_btn_n.length; i++){//Conta indizi
    hint_btn_n[i].on("click", function(){
        hint_used[i]=true;

        hintsUsed = 0;
        for(let j = 0; j < hint_used.length; j++){
            if(hint_used[j]==true){
                hintsUsed++;
            }
        }
    });
}

function saveRoomState() { //Salva 
    localStorage.setItem("r3_briefcase_done", briefcase_done);
    localStorage.setItem("r3_cork_board_done", cork_board_done);
    localStorage.setItem("r3_screen_done", screen_done);
}

function loadRoomState() { //Carica
    briefcase_done  = localStorage.getItem("r3_briefcase_done") === "true";
    cork_board_done = localStorage.getItem("r3_cork_board_done") === "true";
    screen_done     = localStorage.getItem("r3_screen_done") === "true";
    if(cork_board_done){
        dropped_postit.show();
    }

    if(!screen_done && !cork_board_done && !briefcase_done){
        hint_text.slideToggle();
    }
}

function checkCompletion() {
    return end_of_room;
}

reset_btn.on("click",function(){ //PULSANTE RESET
    localStorage.removeItem("r3_briefcase_done");
    localStorage.removeItem("r3_cork_board_done");
    localStorage.removeItem("r3_screen_done");
    location.reload();
});

sound_btn.on("click",function(){ //PULSANTE SUONI
    sound = !sound;
    if(sound){
        sound_btn.text("Suoni: Attivati");
    } else {
        sound_btn.text("Suoni: Distattivati");
    }
});

full_reset_btn.on("click",function(){ //PULSANTE RESET COMPLETO
    localStorage.clear();
    window.location.href = "../../index.html";
});




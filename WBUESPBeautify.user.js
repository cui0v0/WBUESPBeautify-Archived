// ==UserScript==
// @name         WBUESPBeautify
// @namespace    http://tampermonkey.net/
// @version      0.2
// @description  WBUESP美化
// @author       Simprole
// @match        http://jw.wbu.edu.cn/jsxsd/*
// @match        http://jw-wbu-edu-cn.webvpn.wbu.edu.cn:8118/jsxsd/*
// @icon         https://www.wbu.edu.cn/_upload/tpl/00/a9/169/template169/images/favicon.ico
// @run-at       document-start
// @resource css https://s1.hdslb.com/bfs/static/jinkela/long/font/medium.css
// @require      https://libs.baidu.com/jquery/2.0.0/jquery.min.js
// @grant        unsafeWindow
// @grant        GM_addStyle
// @grant        GM_getResourceText
// ==/UserScript==

unsafeWindow.onload=function(){
    //import HarmonyOS font
    GM_addStyle(GM_getResourceText("css"));
    //external css style
    $("body").append($('<style type="text/css">body,div,dl,dt,p,dd,ul,ol,li,h1,h2,h3,h4,h5,h6,pre,form,fieldset,input,textarea,select,blockquote,th,td,a,span,div {padding:0;margin:0;font-size: 15px;font-family: "HarmonyOS_Medium"} .Nsb_menu_pw,.Nsb_menu {line-height: 41px;background-color: #2377fe;background-image:none;}.Nsb_menu_pw {box-shadow: 0px 5px 5px rgba(0,0,0,0.3);}.Nsb_menu a:hover {background-position: none;color:#d5d5d5;background-color:#0451ce;transition-duration: 0.5s;background-image:none;transform: translateY(1px);height: 40px;}.Nsb_menu a {color: #ffffff;font-weight: normal;}.menu_cn a {padding: 0 37px}.button{font-size:15px;background-image: none;padding-left: 15px;padding-right: 15px;height: 30px;background-color: #2377fe;border: #2377fe;border-radius: 20px;box-shadow: 0px 2px 4px rgba(0,0,0,0.3);font-family: "HarmonyOS_Medium";}.button:hover{transition-duration: 0.5s;height: 29px;background-color: #0451ce;border: #0451ce;border-radius: 20px;margin-top: calc(1px);box-shadow: 0px 1px 2px rgba(0,0,0,0.7);color:#d5d5d5;}</style>'));
    //in-page styles
    $("body").append($('<style type="text/css">.block1,.block2,.block3,.block4,.block5,.block6,.block7,.block8,.block9,.block10,.block11,.block12{box-shadow: 0px 4px 4px rgba(0,0,0,0.3);}.block1tex,.block2tex{left:0px;position: relative;top: 200px;text-align: center;}.block1text{width:auto;height: auto;position: relative;text-align: center;left: 50%;top: 42%;transform: translate(-30%,-90%);}.block3tex,.block4tex,.block5tex,.block6tex{left:0px;position: relative;top: 100px;text-align: center;}.block7tex,.block8tex,.block9tex,.block10tex,.block11tex,.block12tex{left:0px;position: relative;top: 97px;text-align: center;}.block5 img{position: absolute;left: 50%;top: 30%;transform: translate(-50%,-25%);}.block6 img{width: 67px;height: 79px;position: absolute;left: 50%;top: 30%;transform: translate(-50%,-35%);}.block1app{visibility: hidden;}.block1pc{visibility: hidden;}.block2:hover,.block3:hover,.block4:hover,.block5:hover,.block6:hover,.block7:hover,.block8:hover,.block9:hover,.block10:hover,.block11:hover,.block12:hover{transition-duration: 0.5s;box-shadow: 0px 1px 2px rgba(0,0,0,0.7);transform: translateY(2px);color:#dfdfdf;}</style>'));
    //hide personal info
    $("body").append($('<script>let name_top = document.getElementById("Top1_divLoginName");let origin_name_top = name_top.innerHTML;let name_inner = document.getElementsByClassName("block1text")[0];var origin_name_inner;if(document.getElementsByClassName("block1text")[0]){origin_name_inner= name_inner.innerHTML;}function name_hide_top(){if(origin_name_top==name_top.innerHTML){name_top.innerHTML = "个人信息已隐藏";}else{name_top.innerHTML = origin_name_top;}}function name_hide_inner(){if(origin_name_inner==name_inner.innerHTML){name_inner.innerHTML = "个人信息已隐藏";}else{name_inner.innerHTML = origin_name_inner;}}function name_hide(){if(document.getElementsByClassName("block1text")[0]){name_hide_top();name_hide_inner();}else{name_hide_top();}}name_top.addEventListener("click", name_hide);name_inner.addEventListener("click", name_hide);</script>'));
    //fix missing block
    $("body").append($('<script>if(!document.getElementsByClassName("block6")[0]){let block6 = document.createElement("div");block6.innerHTML = document.getElementsByClassName("wap")[0].getElementsByTagName("a")[4].innerHTML;block6.className = "block6";document.getElementsByClassName("wap")[0].getElementsByTagName("a")[4].innerHTML = "";document.getElementsByClassName("wap")[0].getElementsByTagName("a")[4].appendChild(block6);}</script>'));
}
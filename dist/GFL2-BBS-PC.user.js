// ==UserScript==
// @downloadURL    https://cdn.jsdelivr.net/gh/MircoH0/GFL2-BBS-PC@master/dist/GFL2-BBS-PC.user.js
// @updateURL      https://cdn.jsdelivr.net/gh/MircoH0/GFL2-BBS-PC@master/dist/GFL2-BBS-PC.user.js
// @name        追放官方社区电脑版页面调整
// @namespace   GFL2-PC-BBS
// @license     MIT
// @icon        https://community-cdn.exiliumgf.com/prod/image/1727091143918.png
// @match       *://gf2-bbs.sunborngame.com/*
// @match       *://gf2-bbs.exiliumgf.com/*
// @grant       GM_addStyle
// @grant       GM_setValue
// @grant       GM_getValue
// @grant       GM_notification
// @grant       unsafeWindow
// @version     0.3.1.0
// @author      Mirco
// @description 各种各样的页面调整
// @run-at      document-start
// ==/UserScript==

/*--------CSS调整--------*/

function adjust_layout() {
	if (mod_setting.layout.wide == true) {
	GM_addStyle(`
	
/*--------滚动条--------*/

* {
	scrollbar-color:unset !important;
}

::-webkit-scrollbar{
  /*display:none;*/
  width:10px;
  height:10px;
}

::-webkit-scrollbar-thumb:hover{
  background-clip: border-box;
}

::-webkit-scrollbar-thumb{
  background:#f26c1c;
  border-style: dashed;
  border-radius:10px;
  border-color: transparent;
  border-width: 3px;
  background-clip: padding-box;
}

::-webkit-scrollbar-track{
  background-color:transparent;
}

/*--------公用样式--------*/

html.home-document-scroll .home_main.home-document-page .content.document-scroll-view {
    --document-content-width: ${mod_setting.layout.wide_percent}% !important;
}

.page{width:99.5% !important;}

/*--------主页--------*/

.head .head_main{width:calc(100% - 100px) !important;}

.page .content{width:${mod_setting.layout.wide_percent}% !important;}

.index_news{
  border-radius:5px !important;
  width:calc(100% - 625px) !important;
  display:inline-block;
  float:left;
}

.swiper-container1{
  width:620px !important;
  margin-left:5px !important;
  display:inline-block;
  float:right;
}

.index_con>.list_wrap{
  display:inline-block;
  width:calc(100% - 625px);
}

.index_con>.list_1{
	display:inline-block;
	width:calc(100% - 40px);
}

.card_item .img-wrapper,.card_item .img-container{
	max-width: 2rem;
	max-height: 200px;
}

.card_item .card_m .img_box{display:unset !important}

.card_item .img_box div{
  display:inline-flex;
  margin-right:10px;
}

/*--------帖子页--------*/

#con_m{
	left:var(--document-post-tools-width);
	width:calc(100% - var(--document-post-tools-width)) !important;
}

.card_m1 .showImg{
  max-width:600px !important;
  max-height:600px;
}

.card_m1>p{
  font-size:0.18rem !important;
  line-height:0.4rem !important;
  font-weight:bold;
}

.all-replies-popup{
	width:70% !important;
	height:100% !important;
}

.card_con .showImg,.all-replies-popup .showImg{
	max-height:500px;
	max-width:500px;
}

.card_con_reply{
	border-radius:10px;
	padding:10px !important;
}

.van-popup:has(.reply_con){
	width:70%;
	height:70% !important;
}

.reply_con{
	width:unset !important;
	height:95%;
}

#div2{height:80% !important;}

.emoji_box{
	width:unset !important;
	grid-template-columns: repeat(6, minmax(0, 1fr)) !important;
	grid-auto-rows: 130px !important;
}

.emoji_types{width:unset !important;}

.emoji_item img{
	width:100px !important;
	height:100px !important;
}

/*--------发帖、编辑页--------*/

.content_r:has(.head1){
	height:95% !important;
	width:unset !important;
}

/*--------账号信息卡页--------*/

#mine_br .van-list .card_item{width:100% !important;}

/*--------登录页--------*/

.login_content{max-width:unset !important}

/*--------兑换页--------*/

.items{width:unset !important}

.strage_item .score{width:auto !important}

.sign{width:unset !important}

.content:has(.sign){height:unset !important}

`);
    }
}

/*----------主页滚动图调整----------*/

function main_page_banner_adjust() {
    if (document.querySelector(".conditions1") != null && document.querySelector("#mod_index_news") == null) {
        let cd1_div = q(".conditions1");
        let con_div = q(".index_con");
        let sc1 = q(".swiper-container1");
        con_div.insertBefore(sc1, cd1_div);
    }
}

/*----------自定义颜色----------*/

function custom_color() {
    if (mod_setting.layout.change_color == true) {
        GM_addStyle(`
		
/*----背景色----*/
html,body,.content_l,.card_t .van-button,.card_con_reply,.reply_con_child,.reply_con_child,#div3>div,.van-popup,.emoji_types,.van-action-sheet__cancel,.fire_items div,.list_wrap button,.time-badge,.c_box,.mine_bl,.mine_br,.the_box button,.van-search__content,.card_m1 .tp{
  background:${mod_setting.layout.bg_color} !important;
  background-color:${mod_setting.layout.bg_color} !important;
  color:${mod_setting.layout.text_color} !important;
}

/*----前景色----*/
.li_c,.index_news,.conditions1,.content_r .btns,.content_r .theme,.van-list .card_item,.post_box,.content_m12_inner .card_item,.content_m12_inner .comment_head,.van-list__finished-text,.reply_con1,.hot_words,.message_pro,.list_wrap ul li,.list_1,.index_con:has(.strage_item),.van-dialog,.van-dialog button,.van-search,.searc_box,.sort_type_box,#div2>div,.com_item>div{
  background-color:${mod_setting.layout.fore_color} !important;
  background:${mod_setting.layout.fore_color} !important;
}

/*----主要文字----*/
.card_tit p,.theme_head p,.endless-rank-badge,.comment_head .ac,.reply-label,.list_1 .tab-list .active,.strage_item .item_mid_title,.head_l span,.van-button span,.van-search input,.all-replies-header,.tp_t,.content_l li p{color:${mod_setting.layout.text_color} !important}
		
/*----解除背景----*/
.home_main .head:after,.content:has(.head1),.commen_m_box .card_item{background:unset !important;background-color:unset !important;}

/*----杂项----*/
::-webkit-scrollbar-thumb{background-color:${mod_setting.layout.text_color};}

::-webkit-scrollbar-track{background-color:${mod_setting.layout.bg_color};}

.post_box{box-shadow:unset !important;-webkit-box-shadow:unset !important;}

.post-rich-content{color:unset !important;}

.login_box input{color:#000 !important;}


		`);
	}
}

//----------自定义背景----------

function set_bg_img() {
    if (mod_setting.bg.change) {
        let temp_url = "";
        if (mod_setting.bg.local == true) {
            temp_url = mod_setting.bg.b64;
        } else {
            temp_url = mod_setting.bg.url;
        }
        if (temp_url == "") {
            return;
        }
        GM_addStyle(`

html{
  background:url(${temp_url}) !important;
  background-attachment: fixed !important;
  background-size: cover !important;
}

body,.content_l,.content_r,.content_m{background-color:unset !important}

.content_l,.van-list,.index_con{
  background:unset !important;
  background-image:unset !important;
}

body{background:unset !important;}

.main,.van-button,.post_box{opacity:${mod_setting.bg.opacity / 100}}

.home_main .head:after{background:unset !important;background-color:unset !important;}

`);
        if (mod_setting.layout.change_color == true) {
            GM_addStyle(`
				.content_main>.content_l,#hide_reply_input,.message_item,.strage_item,.van-tabs{
					filter:drop-shadow(0 0 5px ${mod_setting.layout.text_color});
					text-shadow:0 0 10px ${mod_setting.layout.text_color};
				}
				
			`);
        } else {
            GM_addStyle(`
				.content_main>.content_l,#hide_reply_input,.message_item,.strage_item,.van-tabs{
					filter:drop-shadow(0 0 5px #fffe);
					text-shadow:0 0 10px #fffe;
				}
				.message .me_con,.message_item>p,.content_l .nav_item:not(.nav_item_c),.content_l ul li:not(.li_c),.content_r .btn,.index_con .strage_item>div span{color:unset !important;}
			`);
        }
        if (mod_setting.bg.bg_mode == "brightness") {
            GM_addStyle(`body::before{backdrop-filter:brightness(0.35);z-index:-2;position:fixed;inset:0;content:"";}`);
        } else if (mod_setting.bg.bg_mode == "blur"){
            GM_addStyle(`body::before{backdrop-filter:blur(4px);z-index:-2;position:fixed;inset:0;content:"";}`);
		} else {
			GM_addStyle(`body::before{backdrop-filter:blur(4px) brightness(0.35);z-index:-2;position:fixed;inset:0;content:"";}`);
        }
    }
}

//----------隐藏帖子页回复框按钮----------

function add_hide_reply_btn() {
    if (document.querySelector(".reply_con1") != null && document.querySelector("#hide_reply_input") == null) {
        let temp_div = document.querySelector(".reply_con1");
        let temp_btn = document.createElement("button");
        temp_btn.id = "hide_reply_input";
        temp_btn.innerHTML = "隐藏输入框";
        temp_btn.style = `height:25px;width:100%;font-size:15px;border:0;background-color:unset;cursor:pointer;display:block;`;
        temp_btn.addEventListener("click", function () {
            if (temp_div.style.display != "none") {
                temp_div.style.display = "none";
                temp_btn.innerHTML = "显示输入框";
            } else {
                temp_div.style.display = "block";
                temp_btn.innerHTML = "隐藏输入框";
            }
        });
        temp_div.parentElement.insertBefore(temp_btn, temp_div /*.nextSibling*/);
        document.querySelector("#hide_reply_input")?.click();
        GM_addStyle(`.content_m12_inner>.reply_con1{margin:0 auto !important}`);
    }
}

//----------隐藏帖子页右边边栏----------

function hide_content_r_in_post() {
    if (document.querySelector(".content_r").style.display != "none") {
        document.querySelector(".content_r").style.display = "none";
        document.querySelector(".content_m12").style = "width:calc(100% - 60px) !important";
		document.querySelector(".content_th .content_main").style = "grid-template-columns:minmax(0,1fr) 20px !important;gap:unset !important;";
    }
}

//----------帖子内点击图片查看附加功能----------

function add_img_pop_btns() {
	let btns_div = document.querySelector(".custom-pill-toolbar");
    if (btns_div != null && document.querySelector("#mod_img_setbg_btn") == null) {
        let temp_button2 = document.createElement("button");
		temp_button2.id = "mod_img_setbg_btn"
        temp_button2.title = "设为背景图";
		temp_button2.innerText = "BG";
        temp_button2.addEventListener("click", function () {
            mod_setting.bg.url = document.querySelector(".vel-img-wrapper img").src;
            mod_setting.bg.change = true;
            mod_setting.bg.local = false;
            save_setting();
            GM_notification("设置成功，点此刷新页面后生效！", "设置背景图", "https://community.cdn.sunborngame.com/prod/image/1727091143918.png", function () {
                location.reload();
            });
        });
        btns_div.appendChild(temp_button2);

        GM_addStyle(`
			#mod_img_setbg_btn{
				height: 32px;
				width: 32px;
				border: none;
				background: transparent;
				cursor: pointer;
				font-size: 12px;
			}
	`);
    }
}

//----------贴内回复自动切换成最新/最早----------

function reply_early_seq() {
    let temp_var
    if (mod_setting.post.seq == 2) {
        temp_var = 2;
    } else if (mod_setting.post.seq == 1) {
        temp_var = 1;
    }
    if (document.querySelectorAll(".comment_head div:not(.comment_head_l) span")[temp_var] != null) {
        document.querySelectorAll(".comment_head div:not(.comment_head_l) span")[temp_var].click();
    }
}

//----------设置帖子页面的标题----------

function set_post_page_title() {
    let t_title = document.querySelector(".card_m1>p").innerText;
    if (document.title.startsWith(t_title) == false) {
        document.title = t_title + " - " + document.title;
    }
}

//----------信息页游戏角色查询入口----------

function add_game_profile() {
    if (document.querySelector(".mine_box_r") != null) {
        if (document.querySelector("#mod_game_profile") == null) {
            let ent = document.createElement("a");
            ent.id = "mod_game_profile";
            ent.innerText = "游戏角色查询";
            if (document.location.pathname.startsWith('/own')) {
                ent.href = `${document.location.origin}/m/userData`;
            } else {
                ent.href = `${document.location.origin}/m/otherData${document.location.search}`;
            }
            ent.target = "_blank";
            document.querySelector(".mine_box_r").appendChild(ent);
            GM_addStyle(`
			#mod_game_profile{
				font-size:14px;
				display:block;
				text-align:center;
				color:#fff;
				text-decoration:none;
				line-height:24px;
				cursor:pointer;
			}
			#mod_game_profile:hover{text-decoration:underline;}
			`);
        }
    }
}

/*----------脚本设置面板----------*/

function add_plugin_setting_page() {
    if (document.querySelector("#mod_setting_btn") == null || document.querySelector("#mod_setting_panel") == null) {
        let temp_btn = document.createElement("button");
        temp_btn.id = "mod_setting_btn";
        temp_btn.innerHTML = `<img src="${setting_icon}">`;
        temp_btn.title = "页面调整设置";
        let mod_div = document.createElement("div");
        mod_div.id = "mod_setting_panel";
        mod_div.classList.add("mod_set_closed");
        mod_div.innerHTML = setting_page;
        if (document.querySelector("#mod_setting_btn") == null) {
            document.querySelector(".main")?.appendChild(temp_btn);
        }
        temp_btn.addEventListener("click", function () {
            if (mod_div.classList.contains("mod_set_closed")) {
                mod_div.querySelectorAll("fieldset[name]").forEach(function (item_set) {
                    item_set.querySelectorAll("input[name]").forEach(function (item) {
                        if (item.type == "checkbox") {
                            item.checked = mod_setting[item_set.name][item.name];
                        } else if (item.type == "radio") {
                            if (item.value == mod_setting[item_set.name][item.name]) {
                                item.checked = true
                            }
                        } else {
                            item.value = mod_setting[item_set.name][item.name];
                        }
                        var event = new Event('input', {
                            bubbles: true
                        });
                        item.dispatchEvent(event);
                    });
                });
                mod_div.querySelector("#mod_set_img").src = mod_div.querySelector('input[name=\"b64"]').value;
                mod_div.classList.remove("mod_set_closed");
            }
        });
        if (document.querySelector("#mod_setting_panel") == null) {
            document.body.appendChild(mod_div);
            mod_div.querySelector("#mod_set_p_cancel").addEventListener("click", function () {
                mod_div.classList.add("mod_set_closed");
                mod_div.querySelector("#mod_set_imgsize").innerText = "";
            });
            mod_div.querySelector("#mod_set_p_ok").addEventListener("click", function () {
                mod_div.querySelectorAll("fieldset[name]").forEach(function (item_set) {
                    item_set.querySelectorAll("input[name]").forEach(function (item) {
                        if (item.type == "checkbox") {
                            mod_setting[item_set.name][item.name] = item.checked;
                        } else if (item.type == "radio") {
                            if (item.checked == true) {
                                mod_setting[item_set.name][item.name] = item.value
                            }
                        } else {
                            mod_setting[item_set.name][item.name] = item.value;
                        }
                    });
                });
                save_setting();
                location.reload();
            });
            mod_div.querySelector("#mod_set_p_loadbg").addEventListener("click", function () {
                let temp_bgfile = document.createElement("input");
                temp_bgfile.type = "file";
                temp_bgfile.accept = "image/*";
                temp_bgfile.addEventListener("change", function () {
                    if (temp_bgfile.files[0]?.type.startsWith("image/")) {
                        let reader = new FileReader();
                        reader.onload = function () {
                            mod_div.querySelector('fieldset[name="bg"] input[name="b64"]').value = reader.result;
                            mod_div.querySelector("#mod_set_img").src = reader.result;
                        };
                        reader.readAsDataURL(temp_bgfile.files[0]);
                    }
                });
                temp_bgfile.click();
            });
            mod_div.querySelector("#mod_set_img").addEventListener("click", function (sender) {
                this.src = "";
                mod_div.querySelector('fieldset[name="bg"] input[name="b64"]').value = "";
                mod_div.querySelector("#mod_set_imgsize").innerText = "";
            });
            mod_div.querySelector("#mod_set_img").onload = function () {
                mod_div.querySelector("#mod_set_imgsize").innerText = `${mod_div.querySelector("#mod_set_img").naturalWidth} × ${mod_div.querySelector("#mod_set_img").naturalHeight}`;
                mod_div.querySelector("#mod_set_p_loadbg").style.display = "none";
            };
            mod_div.querySelector("#mod_set_img").onerror = function () {
                mod_div.querySelector("#mod_set_p_loadbg").style.display = "block";
            };
            mod_div.querySelector("#mod_set_p_resetcolor").addEventListener("click", function () {
                mod_div.querySelector('fieldset[name="layout"] input[name="bg_color"]').value = "#444444";
                mod_div.querySelector('fieldset[name="layout"] input[name="fore_color"]').value = "#333333";
                mod_div.querySelector('fieldset[name="layout"] input[name="text_color"]').value = "#eeeeee";
            });
            mod_div.querySelector('fieldset[name="layout"] input[name="wide_percent"]').addEventListener("input", function () {
                mod_div.querySelector("#mod_set_w_value").innerText = this.value + "% 宽度";
            });
            mod_div.querySelector('fieldset[name="bg"] input[name="opacity"]').addEventListener("input", function () {
                mod_div.querySelector("#mod_set_o_value").innerText = this.value + "%";
            });
        }
    }
}

const setting_page = `
<div class="mod_set_titlebar" id="mod_set_titlebar">
	<span class="mod_set_title">页面调整设置</span>
	<button id="mod_set_p_cancel" type="button" title="关闭" aria-label="关闭"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.4 2.4 9.6 9.6M9.6 2.4 2.4 9.6"/></svg></button>
</div>
<div class="mod_set_body">
	<div class="mod_set_col">
		<fieldset name="layout">
			<legend>布局与颜色</legend>
			<label class="mod_set_row">
				<input type="checkbox" name="wide">
				<span class="mod_set_lbl">宽屏布局</span>
				<input class="mod_set_range" type="range" name="wide_percent" min="70" max="100" step="0.2">
				<span class="mod_set_val" id="mod_set_w_value"></span>
			</label>
			<label class="mod_set_row">
				<input type="checkbox" name="change_color">
				<span class="mod_set_lbl">自定义颜色</span>
			</label>
			<div class="mod_set_colors">
				<label class="mod_set_color"><span>背景</span><input type="color" name="bg_color"></label>
				<label class="mod_set_color"><span>前景</span><input type="color" name="fore_color"></label>
				<label class="mod_set_color"><span>主要文字</span><input type="color" name="text_color"></label>
			</div>
			<button class="mod_set_btn" id="mod_set_p_resetcolor" type="button">设置为暗色模式配色</button>
		</fieldset>
		<fieldset name="post">
			<legend>帖子页面</legend>
			<label class="mod_set_row"><input type="checkbox" name="hide_input"><span class="mod_set_lbl">自动隐藏回复输入框</span></label>
			<label class="mod_set_row"><input type="checkbox" name="img_btns"><span class="mod_set_lbl">大图界面添加“设为背景”按钮</span></label>
			<label class="mod_set_row"><input type="checkbox" name="hide_cont_r"><span class="mod_set_lbl">隐藏右侧边栏</span></label>
			<label class="mod_set_row"><input type="checkbox" name="post_title_as_page_title"><span class="mod_set_lbl">帖子标题添加到网页标题前</span></label>
			<div class="mod_set_row">
				<span class="mod_set_lbl">回复排序</span>
				<label class="mod_set_opt"><input type="radio" name="seq" value="2"><span>最新</span></label>
				<label class="mod_set_opt"><input type="radio" name="seq" value="1"><span>最早</span></label>
				<label class="mod_set_opt"><input type="radio" name="seq" value="0"><span>默认</span></label>
			</div>
		</fieldset>
	</div>
	<div class="mod_set_col">
		<fieldset name="userpage">
			<legend>账号信息页</legend>
			<label class="mod_set_row"><input type="checkbox" name="add_game_profile"><span class="mod_set_lbl">添加游戏角色查询入口</span></label>
		</fieldset>
		<fieldset name="bg">
			<legend>背景图片</legend>
			<label class="mod_set_row"><input type="checkbox" name="change"><span class="mod_set_lbl">启用背景图片</span></label>
			<label class="mod_set_row">
				<span class="mod_set_lbl">非背景内容不透明度</span>
				<input class="mod_set_range" type="range" name="opacity" min="50" max="100" step="1">
				<span class="mod_set_val" id="mod_set_o_value"></span>
			</label>
			<div class="mod_set_row">
				<span class="mod_set_lbl">图片处理</span>
				<label class="mod_set_opt"><input type="radio" name="bg_mode" value="blur"><span>模糊</span></label>
				<label class="mod_set_opt"><input type="radio" name="bg_mode" value="brightness"><span>降低亮度</span></label>
				<label class="mod_set_opt"><input type="radio" name="bg_mode" value="both"><span>模糊+降低亮度</span></label>
			</div>
			<label class="mod_set_row"><span class="mod_set_lbl">图片地址</span><input class="mod_set_text" type="search" name="url"></label>
			<p class="mod_set_note">地址需允许外链，或者是社区内的图片</p>
			<label class="mod_set_row"><input type="checkbox" name="local"><span class="mod_set_lbl">使用本地图片</span><input type="hidden" name="b64"></label>
			<button class="mod_set_btn" id="mod_set_p_loadbg" type="button">加载本地图片</button>
			<div class="mod_set_preview">
				<img id="mod_set_img" title="点击取消加载" alt="">
				<span id="mod_set_imgsize"></span>
			</div>
		</fieldset>
	</div>
</div>
<div class="mod_set_footer">
	<div class="mod_set_meta">
		<span>脚本加载器: ${GM_info.scriptHandler} ${GM_info.version}</span>
		<span><!--<a href="../m" target="_blank">手机版页面>></a>&nbsp;--><a href="../threadInfo?id=25991" target="_blank">问题反馈贴</a></span>
		<span>Ver.${GM_info.script.version} - Code by <a href="../user?id=25395" target="_blank">Mirco</a></span>
	</div>
	<button class="mod_set_btn is_primary" id="mod_set_p_ok" type="button">保存设置并刷新页面</button>
</div>
`;

GM_addStyle(`

/*==========设置面板：Vista Aero 半透明磨砂窗口==========*/

#mod_setting_btn{
  z-index:1900;
  border:0;
  width:25px;
  height:25px;
  padding:0;
  background-color:transparent;
  color:#444;
  display:block;
  font-size:15px;
  position:fixed;
  top:20px;
  right:10px;
  cursor:pointer;
  transition:all 0.5s;
}

#mod_setting_btn>img{display:block;width:100%;height:100%;}

#mod_setting_btn:hover{filter: drop-shadow(0px 0px 6px #fff)}

#mod_setting_panel{
  --aero-tint:88,88,94;
  position:fixed;
  top:50%;
  left:50%;
  transform:translate(-50%,-50%);
  width:min(860px, calc(100vw - 40px));
  box-sizing:border-box;
  z-index:1901;
  font-size:14px;
  font-family:"Segoe UI","Microsoft YaHei","PingFang SC",system-ui,sans-serif;
  color:#e9e9ec;
  padding:0 !important;
  margin:0 !important;
  overflow:visible;
  border:1px solid rgba(255,255,255,.28) !important;
  border-radius:8px !important;
  background:
    linear-gradient(180deg, rgba(255,255,255,.6) 0%, rgba(255,255,255,.04) 40%, rgba(0,0,0,.09) 70%, rgba(255,255,255,.05) 100%) !important;
  background-color:rgba(var(--aero-tint),.18) !important;
  -webkit-backdrop-filter:blur(11px) saturate(105%);
  backdrop-filter:blur(11px) saturate(105%);
  box-shadow:
    0 0 0 1px rgba(255,255,255,.16),
    0 1px 0 rgba(255,255,255,.45) inset,
    0 0 18px rgba(0,0,0,.35),
    0 12px 46px rgba(0,0,0,.50),
    0 2px 10px rgba(0,0,0,.35) !important;
  text-shadow:none;
  isolation:isolate;
}

/*----Aero 玻璃高光：斜向流动的反光----*/
#mod_setting_panel::before{
  content:"";
  position:absolute;
  inset:0;
  z-index:0;
  border-radius:8px;
  pointer-events:none;
  background:
    radial-gradient(120% 70% at 12% -18%, rgba(255,255,255,.34) 0%, rgba(255,255,255,.10) 32%, rgba(255,255,255,0) 62%),
    radial-gradient(80% 55% at 88% 120%, rgba(255,255,255,.12) 0%, rgba(255,255,255,0) 70%),
    linear-gradient(104deg, rgba(255,255,255,0) 38%, rgba(255,255,255,.13) 47%, rgba(255,255,255,.02) 54%, rgba(255,255,255,0) 62%);
}

/*----外圈淡淡的描边光----*/
#mod_setting_panel::after{
  content:"";
  position:absolute;
  inset:0;
  z-index:0;
  pointer-events:none;
  border-radius:8px;
  box-shadow:inset 0 0 0 1px rgba(255,255,255,.14),inset 0 0 24px rgba(0,0,0,.20);
}

#mod_setting_panel.mod_set_closed{display:none !important;}

/*----标题栏----*/
#mod_setting_panel>.mod_set_titlebar{
  position:relative;
  z-index:2;
  display:flex;
  align-items:center;
  justify-content:space-between;
  height:38px;
  padding:0 10px 0 14px;
  border-radius:8px 8px 0 0;
  background:
    linear-gradient(180deg, rgba(255,255,255,.20) 0%, rgba(214,214,220,.14) 46%, rgba(150,150,158,.12) 52%, rgba(190,190,198,.16) 100%);
  border-bottom:1px solid rgba(255,255,255,.20);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.34),
    inset 0 -1px 0 rgba(0,0,0,.22),
    0 1px 3px rgba(0,0,0,.24);
  cursor:default;
  user-select:none;
}

#mod_setting_panel>.mod_set_titlebar>.mod_set_title{
  font-size:13px;
  font-weight:700;
  letter-spacing:.6px;
  color:#f2f2f5;
  text-shadow:0 1px 2px rgba(0,0,0,.65),0 0 8px rgba(0,0,0,.35);
}

/*----主体----*/
#mod_setting_panel>.mod_set_body{
  position:relative;
  z-index:1;
  display:flex;
  flex-wrap:wrap;
  gap:12px 14px;
  padding:14px 14px 10px;
  max-height:min(72vh, 560px);
  overflow-y:auto;
  overflow-x:hidden;
}

#mod_setting_panel>.mod_set_body>.mod_set_col{
  flex:1 1 360px;
  min-width:0;
  display:flex;
  flex-direction:column;
  gap:12px;
}

/*让两列底边对齐，避免右侧出现空窗*/
#mod_setting_panel>.mod_set_body>.mod_set_col>fieldset:last-child{
  flex:1 1 auto;
}

/*----字段组----*/
#mod_setting_panel fieldset{
  display:block;
  margin:0;
  padding:10px 12px 12px;
  border:1px solid rgba(255,255,255,.16);
  border-radius:7px;
  background:
    linear-gradient(180deg, rgba(255,255,255,.10) 0%, rgba(255,255,255,.045) 55%, rgba(255,255,255,.02) 100%);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.20),
    0 1px 2px rgba(0,0,0,.20);
  min-width:0;
}

#mod_setting_panel legend{
  padding:0 4px;
  font-size:12px;
  font-weight:700;
  letter-spacing:.5px;
  color:#e2e2e6;
  text-shadow:0 1px 2px rgba(0,0,0,.6);
}

/*----行----*/
#mod_setting_panel label.mod_set_row,
#mod_setting_panel div.mod_set_row{
  display:flex;
  align-items:center;
  gap:6px;
  min-height:26px;
  margin:3px 0;
  cursor:default;
}

#mod_setting_panel label.mod_set_row{cursor:pointer;}

#mod_setting_panel .mod_set_lbl{
  flex:0 0 auto;
  color:#ececed;
  white-space:nowrap;
  text-shadow:0 1px 2px rgba(0,0,0,.6);
}

#mod_setting_panel .mod_set_val{
  flex:0 0 auto;
  min-width:52px;
  font-size:12px;
  color:#c9c9ce;
  text-align:left;
  text-shadow:0 1px 2px rgba(0,0,0,.6);
}

#mod_setting_panel .mod_set_opt{
  display:inline-flex;
  align-items:center;
  gap:3px;
  margin:0 2px;
  cursor:pointer;
  color:#ececed;
  text-shadow:0 1px 2px rgba(0,0,0,.6);
}

/*----颜色三连----*/
#mod_setting_panel .mod_set_colors{
  display:flex;
  gap:12px;
  flex-wrap:wrap;
  margin:8px 0 10px;
}

#mod_setting_panel .mod_set_color{
  display:flex;
  align-items:center;
  gap:6px;
  margin:0;
  cursor:pointer;
  color:#ececed;
  text-shadow:0 1px 2px rgba(0,0,0,.6);
}

/*----输入控件----*/
#mod_setting_panel input{
  -webkit-appearance:auto;
  margin:0;
  font:inherit;
  color:#12303f;
}

#mod_setting_panel input[type="checkbox"],
#mod_setting_panel input[type="radio"]{
  flex:0 0 auto;
  width:14px;
  height:14px;
  margin:0 2px 0 0;
  accent-color:#8e99a4;
  cursor:pointer;
  filter:drop-shadow(0 1px 1px rgba(0,0,0,.55));
}

#mod_setting_panel input[type="color"]{
  width:46px;
  height:24px;
  padding:2px;
  border:1px solid rgba(255,255,255,.35);
  border-radius:4px;
  background:linear-gradient(180deg,#f4f4f6,#c9c9cf);
  box-shadow:inset 0 1px 2px rgba(0,0,0,.18),0 1px 0 rgba(255,255,255,.35);
  cursor:pointer;
}

#mod_setting_panel input[type="number"],
#mod_setting_panel input[type="search"]{
  width:50px;
  height:24px;
  padding:0 6px;
  border:1px solid rgba(255,255,255,.32);
  border-radius:4px;
  color:#1c1c1f;
  text-align:center;
  background:linear-gradient(180deg,#f2f2f4,#d5d5db);
  box-shadow:inset 0 1px 2px rgba(0,0,0,.18),0 1px 0 rgba(255,255,255,.30);
}

#mod_setting_panel input[type="search"]{
  flex:1 1 auto;
  min-width:0;
  width:auto;
  text-align:left;
}

#mod_setting_panel input[type="search"]:focus,
#mod_setting_panel input[type="number"]:focus{
  outline:none;
  border-color:rgba(200,205,215,.85);
  box-shadow:inset 0 1px 2px rgba(0,0,0,.16),0 0 0 2px rgba(190,198,210,.55);
}

/*----滑块----*/
#mod_setting_panel input[type="range"].mod_set_range{
  -webkit-appearance:none;
  appearance:none;
  flex:1 1 90px;
  min-width:70px;
  max-width:220px;
  height:16px;
  margin:0 4px;
  padding:0;
  background:transparent;
  cursor:pointer;
}

#mod_setting_panel input[type="range"].mod_set_range::-webkit-slider-runnable-track{
  height:5px;
  border-radius:3px;
  background:linear-gradient(180deg,rgba(30,30,34,.55),rgba(255,255,255,.45));
  box-shadow:inset 0 1px 2px rgba(0,0,0,.35),0 1px 0 rgba(255,255,255,.45);
}

#mod_setting_panel input[type="range"].mod_set_range::-webkit-slider-thumb{
  -webkit-appearance:none;
  appearance:none;
  width:13px;
  height:13px;
  margin-top:-4px;
  border-radius:50%;
  border:1px solid rgba(255,255,255,.55);
  background:radial-gradient(circle at 34% 28%, #ffffff 0%, #dcdcdf 42%, #8e8e96 100%);
  box-shadow:0 0 6px rgba(225,225,232,.85),0 1px 2px rgba(0,0,0,.45);
  transition:box-shadow .18s;
}

#mod_setting_panel input[type="range"].mod_set_range:hover::-webkit-slider-thumb{
  box-shadow:0 0 12px rgba(245,245,250,1),0 0 20px rgba(220,220,226,.85),0 1px 2px rgba(0,0,0,.45);
}

/*----说明文字----*/
#mod_setting_panel .mod_set_note{
  margin:4px 0 8px;
  font-size:12px;
  line-height:1.5;
  color:#c2c2c8;
  text-shadow:0 1px 2px rgba(0,0,0,.6);
}

/*----按钮----*/
#mod_setting_panel .mod_set_btn{
  display:inline-block;
  margin:6px 0 2px;
  padding:5px 14px;
  font:inherit;
  font-size:13px;
  color:#ececed;
  cursor:pointer;
  border:1px solid rgba(255,255,255,.28);
  border-radius:5px;
  background:linear-gradient(180deg,rgba(255,255,255,.24) 0%,rgba(200,200,206,.16) 47%,rgba(140,140,148,.16) 53%,rgba(180,180,188,.20) 100%);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.42),
    inset 0 -1px 0 rgba(0,0,0,.28),
    0 1px 3px rgba(0,0,0,.35);
  text-shadow:0 1px 2px rgba(0,0,0,.6);
  transition:box-shadow .18s,filter .18s,transform .05s;
}

#mod_setting_panel .mod_set_btn:hover{
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.55),
    inset 0 -1px 0 rgba(0,0,0,.30),
    0 0 10px rgba(225,225,232,.55),
    0 1px 3px rgba(0,0,0,.38);
}

#mod_setting_panel .mod_set_btn:active{
  transform:translateY(1px);
  filter:brightness(.92);
}

/*主按钮：常态不发光，仅在悬停/键盘聚焦时点亮*/
#mod_setting_panel .mod_set_btn.is_primary{
  color:#f4f4f6;
  border-color:rgba(255,255,255,.30);
  background:linear-gradient(180deg,rgba(255,255,255,.30) 0%,rgba(196,196,204,.22) 47%,rgba(132,132,142,.22) 53%,rgba(174,174,184,.26) 100%);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.45),
    inset 0 -1px 0 rgba(0,0,0,.28),
    0 1px 3px rgba(0,0,0,.32);
  outline:none;
}

#mod_setting_panel .mod_set_btn.is_primary:hover{
  color:#ffffff;
  border-color:rgba(255,255,255,.46);
  background:linear-gradient(180deg,rgba(255,255,255,.42) 0%,rgba(196,196,204,.34) 47%,rgba(132,132,142,.34) 53%,rgba(174,174,184,.38) 100%);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.62),
    inset 0 -1px 0 rgba(0,0,0,.30),
    0 0 12px rgba(235,235,242,.45),
    0 2px 5px rgba(0,0,0,.35);
}

#mod_setting_panel .mod_set_btn.is_primary:focus-visible{
  color:#ffffff;
  border-color:rgba(255,255,255,.46);
  box-shadow:
    inset 0 1px 0 rgba(255,255,255,.62),
    inset 0 -1px 0 rgba(0,0,0,.30),
    0 0 12px rgba(235,235,242,.45),
    0 2px 5px rgba(0,0,0,.35);
}

/*----关闭按钮：紧贴上沿的红色 Vista 样式 + 悬停辉光----*/
#mod_setting_panel>#mod_setting_panel_close_placeholder{display:none;}

#mod_setting_panel>.mod_set_titlebar>#mod_set_p_cancel{
  position:absolute;
  top:0;
  right:10px;
  flex:0 0 auto;
  width:58px;
  height:20px;
  padding:0;
  margin:0;
  display:flex;
  align-items:center;
  justify-content:center;
  cursor:pointer;
  border:1px solid rgba(150,30,18,.75);
  border-top:none;
  border-radius:0 0 6px 6px;
  background:linear-gradient(180deg,rgba(255,178,162,.90) 0%,rgba(232,92,68,.95) 42%,rgba(190,36,16,.97) 54%,rgba(222,80,56,.95) 100%);
  box-shadow:
    inset 0 -1px 0 rgba(120,25,10,.40),
    inset 1px 0 0 rgba(255,255,255,.45),
    inset -1px 0 0 rgba(255,255,255,.35),
    0 2px 3px rgba(60,10,4,.36);
  transition:box-shadow .2s ease,background .2s ease;
  outline:none;
}

#mod_setting_panel>.mod_set_titlebar>#mod_set_p_cancel>svg{
  width:12px;
  height:12px;
  display:block;
  overflow:visible;
}

#mod_setting_panel>.mod_set_titlebar>#mod_set_p_cancel>svg>path{
  fill:none;
  stroke:#fff4f0;
  stroke-width:2;
  stroke-linecap:round;
  filter:drop-shadow(0 1px 1px rgba(80,10,0,.85));
}

#mod_setting_panel>.mod_set_titlebar>#mod_set_p_cancel:hover,
#mod_setting_panel>.mod_set_titlebar>#mod_set_p_cancel:focus-visible{
  background:linear-gradient(180deg,rgba(255,198,182,.95) 0%,rgba(240,84,58,.97) 42%,rgba(178,20,6,.99) 54%,rgba(216,60,36,.97) 100%);
  box-shadow:
    inset 1px 0 0 rgba(255,255,255,.55),
    inset -1px 0 0 rgba(255,255,255,.45),
    inset 0 -1px 0 rgba(150,40,20,.40),
    0 0 3px rgba(255,150,110,1),
    0 0 10px rgba(255,95,50,.95),
    0 0 22px rgba(255,70,30,.7),
    0 0 40px rgba(255,50,10,.45);
  animation:mod_set_glow 1.6s ease-in-out infinite;
}

@keyframes mod_set_glow{
  0%,100%{
    box-shadow:
      inset 1px 0 0 rgba(255,255,255,.55),
      inset -1px 0 0 rgba(255,255,255,.45),
      inset 0 -1px 0 rgba(150,40,20,.40),
      0 0 3px rgba(255,150,110,1),
      0 0 10px rgba(255,95,50,.9),
      0 0 22px rgba(255,70,30,.6),
      0 0 40px rgba(255,50,10,.36);
  }
  50%{
    box-shadow:
      inset 1px 0 0 rgba(255,255,255,.72),
      inset -1px 0 0 rgba(255,255,255,.6),
      inset 0 -1px 0 rgba(150,40,20,.40),
      0 0 4px rgba(255,170,130,1),
      0 0 14px rgba(255,105,60,1),
      0 0 28px rgba(255,80,35,.82),
      0 0 52px rgba(255,55,15,.55);
  }
}

#mod_setting_panel>.mod_set_titlebar>#mod_set_p_cancel:hover>svg>path{
  stroke:#ffffff;
  filter:drop-shadow(0 0 4px rgba(255,235,225,1));
}

#mod_setting_panel>.mod_set_titlebar>#mod_set_p_cancel:active{
  transform:translateY(1px);
  filter:brightness(.94);
}

/*----底部（固定在窗口底端，不随内容滚动）----*/
#mod_setting_panel>.mod_set_footer{
  position:relative;
  z-index:2;
  display:flex;
  align-items:flex-end;
  justify-content:space-between;
  gap:12px;
  padding:8px 18px 10px;
  border-top:1px solid rgba(255,255,255,.18);
  border-radius:0 0 8px 8px;
  background:linear-gradient(180deg, rgba(255,255,255,.055), rgba(255,255,255,.10));
  box-shadow:inset 0 1px 0 rgba(255,255,255,.16),0 -1px 0 rgba(0,0,0,.20);
}

#mod_setting_panel .mod_set_meta{
  display:flex;
  flex-direction:column;
  gap:1px;
  font-size:11px;
  line-height:1.5;
  color:#bdbdc4;
  text-shadow:0 1px 2px rgba(0,0,0,.6);
}

#mod_setting_panel .mod_set_meta a,
#mod_setting_panel .mod_set_meta a:visited{
  color:#9fc4e0;
  text-decoration:none;
}

#mod_setting_panel .mod_set_meta a:hover{text-decoration:underline;}

#mod_setting_panel>.mod_set_footer>#mod_set_p_ok{
  flex:0 0 auto;
  margin:0;
}

/*----背景图预览----*/
#mod_setting_panel .mod_set_preview{
  display:flex;
  flex:1 1 auto;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  gap:4px;
  min-height:96px;
  margin-top:10px;
  padding:6px;
  border:1px dashed rgba(255,255,255,.22);
  border-radius:6px;
  background:linear-gradient(180deg,rgba(255,255,255,.055),rgba(255,255,255,.02));
  box-shadow:inset 0 1px 3px rgba(0,0,0,.20);
}

#mod_setting_panel .mod_set_preview::before{
  content:"暂无预览图";
  font-size:12px;
  color:#a8a8b0;
  text-shadow:0 1px 2px rgba(0,0,0,.6);
}

#mod_setting_panel .mod_set_preview:has(#mod_set_img[src]:not([src=""]))::before{content:none;}

#mod_setting_panel #mod_set_img{
  display:block;
  max-height:190px;
  max-width:100%;
  border-radius:4px;
  cursor:pointer;
  box-shadow:0 0 8px rgba(0,0,0,.55),0 1px 3px rgba(0,0,0,.35);
}

#mod_setting_panel #mod_set_img[src=""],
#mod_setting_panel #mod_set_img:not([src]){
  display:none;
}

#mod_setting_panel #mod_set_imgsize{
  display:block;
  font-size:11px;
  color:#bdbdc4;
  text-align:center;
  text-shadow:0 1px 2px rgba(0,0,0,.6);
}

#mod_setting_panel #mod_set_imgsize:empty{display:none;}

/*----滚动条（面板内）----*/
/* #mod_setting_panel>.mod_set_body::-webkit-scrollbar{width:9px;}

#mod_setting_panel>.mod_set_body::-webkit-scrollbar-thumb{
  border:2px solid transparent;
  border-radius:8px;
  background:rgba(190,190,198,.60);
  background-clip:padding-box;
} 

#mod_setting_panel>.mod_set_body::-webkit-scrollbar-thumb:hover{background:rgba(225,225,232,.85);background-clip:padding-box;} */

`);

/*----------其他功能性函数----------*/

function waitForObj(selector, callback, active_once = false, node = document.body, stree = true) {
    // 支持传入单个选择器和回调函数
    if (typeof selector === 'string') {
        const obvser = new MutationObserver(function () {
            //console.log("dom updated");
            if (node.querySelectorAll(selector).length > 0) {
                //console.log(`found: ${selector}`);
                callback(obvser);
                if (active_once == true) {
                    obvser.disconnect();
                }
            }
        });
        obvser.observe(document.body, {
            childList: true,
            subtree: true,
			attributes: true
        });
        return obvser;
    }

    // 支持传入多个元素监听配置
    // selector格式: [{selector: '.class', callback: func, active_once: true}, ...]
    if (Array.isArray(selector)) {
        const obvser = new MutationObserver(function () {
            //console.log("dom updated");
            selector.forEach(item => {
                if (node.querySelectorAll(item.selector).length > 0) {
                    //console.log(`found: ${item.selector}`);
                    item.callback(obvser);
                    if (item.active_once === true) {
                        // 如果设置了active_once，则从监听列表中移除该项
                        selector = selector.filter(s => s !== item);
                        // 如果监听列表为空，则断开观察器
                        if (selector.length === 0) {
                            obvser.disconnect();
                        }
                    }
                }
            });
        });
        obvser.observe(document.body, {
            childList: true,
            subtree: true,
   attributes: true,
            attributeFilter: ['style', 'class', 'v-if', 'v-show', 'src', 'data-src']
        });
        return obvser;
    }
}

function waitForObjs() {
    // 创建监听配置数组
    const listeners = [];

    // 添加需要监听的元素和对应的回调函数
    if (mod_setting.post.hide_input) {
        listeners.push({
            selector: ".reply_con1",
            callback: add_hide_reply_btn,
            active_once: false
        });
    }
    if (mod_setting.post.hide_cont_r) {
        listeners.push({
            selector: ".reply_con1",
            callback: hide_content_r_in_post,
            active_once: false
        });
    }
    if (mod_setting.post.img_btns) {
        listeners.push({
            selector: ".custom-pill-toolbar",
            callback: add_img_pop_btns,
            active_once: false
        });
    }
    if (mod_setting.post.seq != 0) {
        listeners.push({
            selector: ".van-list .card_item",
            callback: reply_early_seq,
            active_once: true
        });
    }
    if (mod_setting.layout.wide) {
        listeners.push({
            selector: ".conditions1",
            callback: main_page_banner_adjust,
            active_once: true
        });
    }
    if (mod_setting.userpage.add_game_profile) {
        listeners.push({
            selector: ".mine_box_r",
            callback: add_game_profile,
            active_once: false
        });
    }
    if (mod_setting.post.post_title_as_page_title) {
        listeners.push({
            selector: ".card_m1>p",
            callback: set_post_page_title,
            active_once: false
        });
    }
	
    listeners.push({
        selector: ".main",
        callback: add_plugin_setting_page,
        active_once: true
    });

    // 使用新的waitForObj函数一次性监听所有元素
    if (listeners.length > 0) {
        waitForObj(listeners);
    }
}

const mod_setting_default = {
    "layout": {
        "wide": false,
        "wide_percent": 99,
        "change_color": false,
        "bg_color": "#444444",
        "fore_color": "#333333",
        "text_color": "#eeeeee"
    },
    "bg": {
        "change": false,
        "opacity": 98,
        "local": false,
        "url": "",
        "b64": "",
        "bg_mode": "blur"
    },
    "post": {
        "hide_input": false,
        "seq": 0,
        "img_btns": false,
        "hide_cont_r": false,
        "post_title_as_page_title": false
    },
    "userpage": {
        "add_game_profile": false
    }
};

var mod_setting;

function save_setting() {
    GM_setValue("settings", mod_setting);
}

function load_setting() {
    let stored = GM_getValue("settings", null);
    if (!stored || typeof stored !== "object") {
        stored = {};
    }
    // 逐层拷贝默认值后再用已存值覆盖，既不会改到 mod_setting_default，也不会漏掉 false / 0 / ""
    mod_setting = {};
    for (let attr_set in mod_setting_default) {
        let src = stored[attr_set];
        if (!src || typeof src !== "object") {
            src = {};
        }
        let dst = mod_setting[attr_set] = {};
        for (let attr in mod_setting_default[attr_set]) {
            dst[attr] = src[attr] === undefined ? mod_setting_default[attr_set][attr] : src[attr];
        }
    }
}

function q(sel,root=false){
	return (root || document).querySelector(sel);
}

/*----------移动版页面防跳回 PC 版----------*/

const mod_m_guard_pages = ["/userData", "/otherData"];

function is_mobile_guard_page(loc = location) {
    if (!/^\/m(?:\/|$)/.test(loc.pathname)) return false;
    let m_path = loc.pathname.replace(/^\/m(?=\/|$)/, "").replace(/\/+$/, "");
    return mod_m_guard_pages.includes(m_path);
}

function mobile_page_guard() {
    if (!is_mobile_guard_page()) return;
    let win = (typeof unsafeWindow !== "undefined" && unsafeWindow) || window;
    let nav = win.navigation;
    if (!nav || typeof nav.addEventListener != "function") return;
    mobile_nav_intercept(nav);
}

function mobile_nav_intercept(nav) {
    nav.addEventListener("navigate", function (e) {
        if (!is_mobile_guard_page()) return;
        if (e.destination.sameDocument) return;
        if (e.userInitiated) return;
        try {
            let d = new URL(e.destination.url);
            if (d.origin === location.origin && d.pathname === "/") {
                e.preventDefault();
            }
        } catch (_) {}
    });
}

/*----------启动----------*/

(function () {
	'use strict';
	mobile_page_guard();
	function mod_apply_styles() {
		load_setting();
		adjust_layout();
		custom_color();
		set_bg_img();
	}
	function mod_watch_dom() {
		waitForObjs();
	}
	if (document.documentElement) {
		mod_apply_styles();
	} else {
		document.addEventListener("readystatechange", mod_apply_styles, { once: true });
	}
	if (document.body) {
		mod_watch_dom();
	} else {
		document.addEventListener("DOMContentLoaded", mod_watch_dom, { once: true });
	}
})();

var setting_icon = `data:image/svg+xml;base64,PHN2ZyBkYXRhLXYtYzFhZmFhNDU9IiIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIiB3aWR0aD0iMjUiIGhlaWdodD0iMjUiIHZpZXdCb3g9IjAgMCAyNCAyNCIgY2xhc3M9InN2ZyI+PGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZWVlIiBzdHJva2Utd2lkdGg9IjEuNSI+PGNpcmNsZSBjeD0iMTIiIGN5PSIxMiIgcj0iMyIvPjxwYXRoIGQ9Ik0xMy43NjUgMi4xNTJDMTMuMzk4IDIgMTIuOTMyIDIgMTIgMmMtLjkzMiAwLTEuMzk4IDAtMS43NjUuMTUyYTIgMiAwIDAgMC0xLjA4MyAxLjA4M2MtLjA5Mi4yMjMtLjEyOS40ODQtLjE0My44NjNhMS42MTcgMS42MTcgMCAwIDEtLjc5IDEuMzUzYTEuNjE3IDEuNjE3IDAgMCAxLTEuNTY3LjAwOGMtLjMzNi0uMTc4LS41NzktLjI3Ni0uODItLjMwOGEyIDIgMCAwIDAtMS40NzguMzk2QzQuMDQgNS43OSAzLjgwNiA2LjE5MyAzLjM0IDdjLS40NjYuODA3LS43IDEuMjEtLjc1MSAxLjYwNWEyIDIgMCAwIDAgLjM5NiAxLjQ3OWMuMTQ4LjE5Mi4zNTUuMzUzLjY3Ni41NTVjLjQ3My4yOTcuNzc3LjgwMy43NzcgMS4zNjFjMCAuNTU4LS4zMDQgMS4wNjQtLjc3NyAxLjM2Yy0uMzIxLjIwMy0uNTI5LjM2NC0uNjc2LjU1NmEyIDIgMCAwIDAtLjM5NiAxLjQ3OWMuMDUyLjM5NC4yODUuNzk4Ljc1IDEuNjA1Yy40NjcuODA3LjcgMS4yMSAxLjAxNSAxLjQ1M2EyIDIgMCAwIDAgMS40NzkuMzk2Yy4yNC0uMDMyLjQ4My0uMTMuODE5LS4zMDhhMS42MTcgMS42MTcgMCAwIDEgMS41NjcuMDA4Yy40ODMuMjguNzcuNzk1Ljc5IDEuMzUzYy4wMTQuMzguMDUuNjQuMTQzLjg2M2EyIDIgMCAwIDAgMS4wODMgMS4wODNDMTAuNjAyIDIyIDExLjA2OCAyMiAxMiAyMmMuOTMyIDAgMS4zOTggMCAxLjc2NS0uMTUyYTIgMiAwIDAgMCAxLjA4My0xLjA4M2MuMDkyLS4yMjMuMTI5LS40ODMuMTQzLS44NjNjLjAyLS41NTguMzA3LTEuMDc0Ljc5LTEuMzUzYTEuNjE3IDEuNjE3IDAgMCAxIDEuNTY3LS4wMDhjLjMzNi4xNzguNTc5LjI3Ni44MTkuMzA4YTIgMiAwIDAgMCAxLjQ3OS0uMzk2Yy4zMTUtLjI0Mi41NDgtLjY0NiAxLjAxNC0xLjQ1M2MuNDY2LS44MDcuNy0xLjIxLjc1MS0xLjYwNWEyIDIgMCAwIDAtLjM5Ni0xLjQ3OWMtLjE0OC0uMTkyLS4zNTUtLjM1My0uNjc2LS41NTVBMS42MTcgMS42MTcgMCAwIDEgMTkuNTYyIDEyYzAtLjU1OC4zMDQtMS4wNjQuNzc3LTEuMzZjLjMyMS0uMjAzLjUyOS0uMzY0LjY3Ni0uNTU2YTIgMiAwIDAgMCAuMzk2LTEuNDc5Yy0uMDUyLS4zOTQtLjI4NS0uNzk4LS43NS0xLjYwNWMtLjQ2Ny0uODA3LS43LTEuMjEtMS4wMTUtMS40NTNhMiAyIDAgMCAwLTEuNDc5LS4zOTZjLS4yNC4wMzItLjQ4My4xMy0uODIuMzA4YTEuNjE3IDEuNjE3IDAgMCAxLTEuNTY2LS4wMDhhMS42MTcgMS42MTcgMCAwIDEtLjc5LTEuMzUzYy0uMDE0LS4zOC0uMDUtLjY0LS4xNDMtLjg2M2EyIDIgMCAwIDAtMS4wODMtMS4wODNaIi8+PC9nPjwvc3ZnPg==`;

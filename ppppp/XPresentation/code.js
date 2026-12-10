//=============================================================================
// インポート
//=============================================================================
import {calc_angle, change_value} from './assets/js/utility.js';
import * as DB from './db.js';

//=============================================================================
// ドキュメント要素
//=============================================================================
// ボディ
const $body = document.querySelector("#body");

// 怪物
const $monster = document.querySelector("#monster");

// ファイルリスト
const $file_list = document.querySelector("#file_list");

// ページ選択ボタン
const $btn_select_page = document.querySelector("#btn_select_page");

// ページ戻るボタン
const $btn_page_back = document.querySelector("#btn_page_back");

// ページ進むボタン
const $btn_page_next = document.querySelector("#btn_page_next");

// 自動再生スイッチ
const $i_chk_auto = document.querySelector("#i_chk_auto");

// 自動再生時間インプット
const $i_number_auto_time = document.querySelector("#i_number_auto_time");

// ページリスト
const $page_list = document.querySelector("#page_list");

// 検索欄
const $i_text_search = document.querySelector("#i_text_search");

// 検索フラグ
const $i_chk_flg = document.querySelector("#i_chk_flg");

//=============================================================================
// 定数定義
//=============================================================================
// データパス
const DATA_PATH = "./assets/data/";

// 数値判定
const isNumeric = (v) =>
  typeof v === "number"
    ? Number.isFinite(v)
    : typeof v === "string" && v.trim() !== "" && Number.isFinite(Number(v));

// ストレージキー
const STORAGE_KEY = "2ionw92ldkm";

const COMMENTS = [
    {
        id: "btn_open_file_view",
        text: "ファイルボタンをクリックで、見たいファイルを選択できます"
    },
    {
        id: "btn_open_aspect_view",
        text: "アスペクト比ボタンをクリックで、ページのアスペクト比を変更できます"
    },
    {
        id: "page_block",
        text: "中央のボタンでファイル内の好きなページに移動できます"
    },
    {
        id: "auto_play_block",
        text: "時間(s)を設定し再生ボタンを押すことで、自動で次のページに遷移します"
    }
]

//=============================================================================
// グローバル変数
//=============================================================================
// 設定id
let set_id = 0;

// 設定id(old)
let set_id_old = -1;

// 設定ページ
let set_page = 0;

// 自動再生時間
let auto_time = 0;

// 自動再生
let auto_play = null;

// コメントカウンター
let comment_count = 0;

//=============================================================================
// クラス定義
//=============================================================================


//=============================================================================
// 関数定義
//=============================================================================

//=============================================
// モンスター設定
//---------------------------------------------
// 引数: -
// 戻り値: -
//---------------------------------------------
// 説明：
//    モンスターを設定する
//=============================================
function set_monster(){
    document.addEventListener("pointermove", (e) => {
        // const target = e.currentTarget;
        // if(e.target != target) return;

        const clientX = e.clientX;
        const clientY = e.clientY;

        const face = $monster.querySelector(".face_block");
        const centerX = face.getBoundingClientRect().left + face.getBoundingClientRect().width/2;
        const centerY = face.getBoundingClientRect().top + face.getBoundingClientRect().height/2;

        const angle = calc_angle(centerX, centerY, clientX, clientY);

        const eyes = face.querySelectorAll(".eye");
        const setX = Math.sin(angle * Math.PI/180) * 10 + 50;
        const setY = Math.cos(angle * Math.PI/180) * -10 + 50;
        eyes[0].style.setProperty("--left", `${setX}%`);
        eyes[0].style.setProperty("--top", `${setY}%`);
        eyes[1].style.setProperty("--left", `${setX}%`);
        eyes[1].style.setProperty("--top", `${setY}%`);
    });

    $monster.addEventListener("click", () => {
        const i = comment_count % COMMENTS.length;
        const c = COMMENTS[i];
        comment_count += 1;
        
        const caption = document.querySelector("#caption");
        const attention = document.querySelector("#attention");
        if(caption){
            caption.remove();
        }
        if(attention){
            attention.remove();
        }

        const div = document.createElement("div");
        div.id = "caption";
        div.classList.add("view");
        div.innerHTML = c.text;    
        $body.appendChild(div);

        const target = document.querySelector(`#${c.id}`);
        const gcr = target.getBoundingClientRect();
        const l = gcr.left;
        const t = gcr.top;
        const w = gcr.width;
        const h = gcr.height;
        const at = document.createElement("div");
        at.id = "attention";
        at.style.width = `${w + 0}px`;
        at.style.height = `${h + 0}px`;
        at.style.left = `${l - 0}px`;
        at.style.top = `${t - 0}px`;
        document.body.appendChild(at);
    })
}


//=============================================
// ファイルアイテム作成
//---------------------------------------------
// 引数:
//    data -> データ
// 戻り値:
//    ファイルアイテム
//---------------------------------------------
// 説明：
//    ファイルアイテムを作成
//=============================================
function create_file_item(data){
    const button = document.createElement("button");
    button.classList.add("file_item");
    button.dataset.id = data.id;
    button.addEventListener("click", (e) => {
        const target = e.currentTarget;
        const label = target.querySelector("label");
        if(label.contains(e.target)) return;
        const id = target.dataset.id;
        const data = DB.get_list(id);
        set_id = id;
        set_page = -1;

        // $body.innerHTML = "";
        // const iframe = document.createElement("iframe");
        // iframe.src = `${DATA_PATH}${data.path}/${data.page[0]}`;
        
        // iframe.addEventListener("load", () => {
        //     const doc = iframe.contentDocument;
        //     doc.addEventListener("click", () => {
        //         const pops = document.querySelectorAll("*:popover-open");
        //         pops.forEach(p => {
        //             p.hidePopover();
        //         })
        //     })
        // })
        // $body.appendChild(iframe);
        page_set(0);
        // location.hash = `${data.path}/1`;
        // set_page = 1;
        // page_set(0);
        // set_page_item(data.page, data.path);
    })

    const icon = document.createElement("div");
    icon.classList.add("icon");

    const iframe = document.createElement("iframe");
    iframe.src = `${DATA_PATH}${data.path}/${data.page[0]}`;
    iframe.sandbox = "allow-same-origin";
    icon.appendChild(iframe);

    const text = document.createElement("div");
    text.classList.add("text");
    text.innerHTML = data.name;

    const input_id = `i_chk_file_item_${data.id}`;
    const label = document.createElement("label");
    label.setAttribute("for", input_id);

    const label_icon = document.createElement("div");
    label_icon.classList.add("icon");

    const input = document.createElement("input");
    input.type = "checkbox";
    input.id = input_id;
    const tmp = localStorage.getItem(STORAGE_KEY) || "";
    const list = tmp.split(",");
    if(list.includes(String(data.id))){
        input.checked = true;
    }
    input.addEventListener("change", (e) => {
        const target = e.currentTarget;
        const id = target.closest(".file_item").dataset.id;
        const flg = target.checked;
        const tmp = localStorage.getItem(STORAGE_KEY) || "";
        let list = tmp.split(",");

        if(flg){
            list.push(id);
            localStorage.setItem(STORAGE_KEY, list.join(","));
        } else {
            list = list.filter(l => l != id);
            localStorage.setItem(STORAGE_KEY, list.join(","));
        }
        console.log(list);
    })

    label.appendChild(label_icon);
    label.appendChild(input);

    button.appendChild(icon);
    button.appendChild(text);
    button.appendChild(label);

    return button;
}


//=============================================
// ファイルアイテムセット
//---------------------------------------------
// 引数:
//    text -> 検索テキスト
// 戻り値: -
//---------------------------------------------
// 説明：
//    ファイルアイテムをセット
//=============================================
function set_file_item(text=""){
    let data = [];
    if(text){
        data = DB.get_list_search(text);
    } else {
        data = DB.get_list_all();
    }

    $file_list.innerHTML = "";
    data.forEach(d => {
        const item = create_file_item(d);
        $file_list.appendChild(item);
    })
}


//=============================================
// ページアイテム作成
//---------------------------------------------
// 引数:
//    data  -> データ(パス)
//    index -> インデックス
//    path  -> パス
// 戻り値:
//    ページアイテム
//---------------------------------------------
// 説明：
//    ページアイテムを作成
//=============================================
function create_page_item(data, index, path){
    const button = document.createElement("button");
    button.classList.add("page_button");
    button.dataset.id = index;
    button.addEventListener("click", (e) => {
        const target = e.currentTarget;
        const id = Number(target.dataset.id) - 1;
        page_set(id);
    })

    const iframe = document.createElement("iframe");
    iframe.src = `${DATA_PATH}${path}/${data}`;
    iframe.sandbox = "allow-same-origin";

    button.appendChild(iframe);

    return button;
}


//=============================================
// ページアイテムセット
//---------------------------------------------
// 引数:
//    pages -> ページリスト
//    path -> パス
// 戻り値: -
//---------------------------------------------
// 説明：
//    ページアイテムをセット
//=============================================
function set_page_item(pages, path){
    $page_list.innerHTML = "";
    pages.forEach((p,i) => {
        const item = create_page_item(p,i+1,path);
        $page_list.appendChild(item);
    })
}


//=============================================
// ページ判定
//---------------------------------------------
// 引数: -
// 戻り値: -
//---------------------------------------------
// 説明：
//    ページの判定
//=============================================
function page_judge(){
    const data = DB.get_list(set_id);
    const pages = data.page;

    if(set_page - 1 < 0){
        $btn_page_back.disabled = true;
    } else {
        $btn_page_back.disabled = false;
    }

    if(set_page + 1 > pages.length - 1){
        $btn_page_next.disabled = true;
    } else {
        $btn_page_next.disabled = false;
    }
}


//=============================================
// ページセット
//---------------------------------------------
// 引数:
//    new_page -> 新しいページ
// 戻り値: -
//---------------------------------------------
// 説明：
//    ページをセット
//=============================================
function page_set(new_page){
    const data = DB.get_list(set_id);
    if(!data) return false;
    const pages = data.page;

    if(new_page > pages.length-1){
        return false;
    } else if(new_page < 0){
        return false;
    } else if(new_page == set_page){
        return false;
    } else {
        // const frame = $body.querySelector("iframe");
        // if(frame){
            // set_page = new_page;
            // page_judge();
            // frame.src = `${DATA_PATH}${data.path}/${pages[set_page]}`;
            location.hash = `${data.path}/${new_page+1}`;
            // $btn_select_page.querySelector(".icon").innerHTML = set_page+1;
        // }
    }
    return true;
}


//=============================================
// ページ進むボタン
//---------------------------------------------
// 引数: -
// 戻り値: -
//---------------------------------------------
// 説明：
//    ページを進める
//=============================================
function next_page(){
    page_set(set_page+1);
}


//=============================================
// ページ戻るボタン
//---------------------------------------------
// 引数: -
// 戻り値: -
//---------------------------------------------
// 説明：
//    ページを戻す
//=============================================
function back_page(){
    page_set(set_page-1);
}


//=============================================
// 自動再生処理
//---------------------------------------------
// 引数: -
// 戻り値: -
//---------------------------------------------
// 説明：
//    自動再生
//=============================================
function set_auto_play(){
    if(auto_play){
        clearInterval(auto_play);
        auto_play = null;
    }
    if(!$i_chk_auto.checked) return;
    if(auto_time <= 0) return;
    auto_play = setInterval(() => {
        if(!page_set(set_page+1)){
            $i_chk_auto.checked = false;
            $i_chk_auto.dispatchEvent(new Event("change"));
        }
    }, auto_time);
}


//=============================================
// 自動再生設定
//---------------------------------------------
// 引数: -
// 戻り値: -
//---------------------------------------------
// 説明：
//    自動再生
//=============================================
function auto_play_event(e){
    const target = e.currentTarget;
    const flg = target.checked;

    if(flg){
        set_auto_play();
    } else {
        if(auto_play){
            clearInterval(auto_play);
            auto_play = null;
        }
    }
}


//=============================================
// 自動再生時間変更
//---------------------------------------------
// 引数: -
// 戻り値: -
//---------------------------------------------
// 説明：
//    自動再生時間変更
//=============================================
function change_auto_play_time(e){
    const target = e.currentTarget;
    let value = target.value;

    if(!value){
        value = 0;
    } else if(!isNumeric(value)){
        value = 0;
    } else if(value < 0){
        value = 0;
    }

    auto_time = Number(value) * 1000;
    if($i_chk_auto.checked){
        set_auto_play();
    }
}


//=============================================
// ファイル検索
//---------------------------------------------
// 引数:
//    e -> イベント変数
// 戻り値: -
//---------------------------------------------
// 説明：
//    ファイルを検索
//=============================================
function search_file(e){
    const target = e.currentTarget;
    const val = target.value;
    set_file_item(val);
}


//=============================================
// ファイル検索フラグ
//---------------------------------------------
// 引数:
//    e -> イベント変数
// 戻り値: -
//---------------------------------------------
// 説明：
//    ファイルをフラグで絞込み
//=============================================
function search_file_flg(e){
    const target = e.currentTarget;
    const flg = target.checked;
    const file_items = $file_list.querySelectorAll(".file_item");

    if(flg){
        file_items.forEach(f => {
            const input = f.querySelector("input");
            if(!input.checked){
                f.classList.add("hidden");
            }
        })
    } else {
        file_items.forEach(f => {
            f.classList.remove("hidden");
        })
    }
}


//=============================================
// ハッシュチェンジイベント
//---------------------------------------------
// 引数: -
// 戻り値: -
//---------------------------------------------
// 説明：
//    ハッシュチェンジ時の処理
//=============================================
function hashchange_event(){
    const hash = location.hash.slice(1);
    const path = hash.split("/")[0];
    const page = hash.split("/")[1];

    if(!path) return;
    const data = DB.get_list_path(path);
    if(!data) return;
    
    const pages = data.page;
    set_id = data.id;
    set_page = Number(page)-1;
    page_judge();

    if(set_id_old != set_id){
        $body.innerHTML = "";
        const iframe = document.createElement("iframe");
        iframe.src = `${DATA_PATH}${data.path}/${pages[set_page]}`;
        iframe.addEventListener("load", () => {
            const doc = iframe.contentDocument;
            doc.addEventListener("click", () => {
                const pops = document.querySelectorAll("*:popover-open");
                pops.forEach(p => {
                    p.hidePopover();
                })
            })
        })
        $body.appendChild(iframe);
        set_page_item(data.page, data.path);
    } else {
        const frame = $body.querySelector("iframe");
        if(frame){
            frame.src = `${DATA_PATH}${data.path}/${pages[set_page]}`;
        }
    }
    set_id_old = set_id;
    $btn_select_page.querySelector(".icon").innerHTML = set_page+1;
}


//=============================================
// イベント設定
//---------------------------------------------
// 引数: -
// 戻り値: -
//---------------------------------------------
// 説明：
//    イベントを設定する
//=============================================
function set_event(){
    // モンスター設定
    set_monster();

    // ページ進むボタン
    $btn_page_next.addEventListener("click", next_page);

    // ページ戻すボタン
    $btn_page_back.addEventListener("click", back_page);

    // 自動再生スイッチ
    $i_chk_auto.addEventListener("change", auto_play_event);

    // 自動再生時間インプット
    $i_number_auto_time.addEventListener("change", change_auto_play_time);

    // 検索欄
    $i_text_search.addEventListener("change", search_file);

    // 検索フラグ
    $i_chk_flg.addEventListener("change", search_file_flg);

    // ハッシュチェンジ
    window.addEventListener("hashchange", hashchange_event);
}


//=============================================
// 変数初期化
//---------------------------------------------
// 引数: -
// 戻り値: -
//---------------------------------------------
// 説明：
//    変数を初期化する
//=============================================
function val_init(){
    
}


//=============================================
// 初期設定
//---------------------------------------------
// 引数: -
// 戻り値: -
//---------------------------------------------
// 説明：
//    初期設定
//=============================================
function init(){
    // 変数初期化
    val_init();

    // イベント設定
    set_event();

    // ファイルアイテムセット
    set_file_item();

    // ハッシュチェンジ
    hashchange_event();
}


//=============================================================================
// 実行
//=============================================================================
// DOMツリー構築後
// document.addEventListener('DOMContentLoaded', init);

// 全体読み込み完了後
window.addEventListener("load", init);


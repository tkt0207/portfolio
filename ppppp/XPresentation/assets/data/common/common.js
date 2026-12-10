import * as html_code from './html_code.js';
import * as css_code from './css_code.js';
import * as js_code from './js_code.js';
// import * as php_code from './php_code.js';

//=============================================================================
// ドキュメント要素
//=============================================================================
const $html_pres = document.querySelectorAll(".pre_html");
const $css_pres = document.querySelectorAll(".pre_css");
const $js_pres = document.querySelectorAll(".pre_js");
// const $php_pres = document.querySelectorAll(".pre_php");

//=============================================================================
// 定数定義
//=============================================================================
const HIDDEN_CLASS = "hidden";
const HIDDEN_TD_CLASS = "hidden_td";
const FILTER_NOW_CLASS = "filter_now";

//=============================================================================
// グローバル変数
//=============================================================================


//=============================================================================
// 関数定義
//=============================================================================

//=============================================
// コード色分け処理
//---------------------------------------------
// 引数: -
// 戻り値: -
//---------------------------------------------
// 説明：
//   コード色分け処理
//=============================================
function set_pre(){
    // HTMLコードの設定
    $html_pres.forEach(pre => {
        const p = pre.querySelector("pre");
        if(!p){
            return;
        }
        const text = p.textContent;
        const list = html_code.classification(text);

        p.innerHTML = "";
        list.forEach(li => {
            const span = document.createElement("span");
            span.className = li.class;
            span.innerHTML = li.word.replaceAll("<", "&lt;").replaceAll(">", "&gt;");
            p.appendChild(span);
        })
    })

    // CSSコードの設定
    $css_pres.forEach(pre => {
        const p = pre.querySelector("pre");
        if(!p){
            return;
        }
        const text = p.textContent;
        const list = css_code.classification(text);

        p.innerHTML = "";
        list.forEach(li => {
            const span = document.createElement("span");
            span.className = li.class;
            span.innerHTML = li.word.replaceAll("<", "&lt;").replaceAll(">", "&gt;");
            p.appendChild(span);
        })
    })

    // JSコードの設定
    $js_pres.forEach(pre => {
        const p = pre.querySelector("pre");
        if(!p){
            return;
        }
        const text = p.textContent;
        const list = js_code.classification(text);

        p.innerHTML = "";
        list.forEach(li => {
            const span = document.createElement("span");
            span.className = li.class;

            let t = li.word.replaceAll("<", "&lt;").replaceAll(">", "&gt;");

            if(li.class == "string"){
                t = t.replace(/\$\{([^}]*)\}/g, (match, value) => {
                    return `\${<span class="none">${value}</span>}`;
                });
                const s = t.indexOf("${");

                if (s !== -1) {
                    // const end = t.indexOf("}", s);

                    // t =
                    //     t.slice(0, end) +
                    //     '<span class="decide">}</span>' +
                    //     t.slice(end + 1);
                    t = t.replaceAll("}", '<span class="decide">}</span>');    
                }
                t = t.replaceAll("${", '<span class="decide">${</span>');
            }

            if(li.word.startsWith("/*l")){
                span.classList.add("c_label");
                span.innerHTML = (t.slice(0, 2) + t.slice(3)).replaceAll("/*", "<span>/*</span>").replaceAll("*/", "<span>*/</span>");
            } else if(li.word.startsWith("/*o")) {
                span.classList.add("c_output");
                span.innerHTML = (t.slice(0, 2) + t.slice(3)).replaceAll("/*", "<span>/*</span>").replaceAll("*/", "<span>*/</span>");
            } else if(li.word.startsWith("/*e")) {
                span.classList.add("c_explain");
                span.innerHTML = (t.slice(0, 2) + t.slice(3)).replaceAll("/*", "<span>/*</span>").replaceAll("*/", "<span>*/</span>");
            } else if(li.word.startsWith("/*a")) {
                span.classList.add("c_attention");
                span.innerHTML = (t.slice(0, 2) + t.slice(3)).replaceAll("/*", "<span>/*</span>").replaceAll("*/", "<span>*/</span>");
            } else {
                span.innerHTML = t;
            }
            p.appendChild(span);
        })
    })

    // $php_pres.forEach(pre => {
    //     const p = pre.querySelector("pre");
    //     if(!p){
    //         return;
    //     }
    //     const text = p.textContent;
    //     const list = php_code.classification(text);

    //     p.innerHTML = "";
    //     list.forEach(li => {
    //         const span = document.createElement("span");
    //         span.className = li.class;
    //         span.innerHTML = li.word;
    //         p.appendChild(span);
    //     })
    // })
}


//=============================================
// テーブル結合設定処理
//---------------------------------------------
// 引数: table -> 対象のテーブル
// 　　  index -> 結合見せの列のindex
// 戻り値: -
//---------------------------------------------
// 説明：
//   テーブルが結合してるように見せる設定
//=============================================
function set_span_table(table, index){
    const trs_tmp = table.querySelector("tbody").querySelectorAll("tr");
    const trs = [];

    // 対象列取得
    trs_tmp.forEach(tr => {
        if(tr.querySelector(`.${HIDDEN_TD_CLASS}`)){
            const tds = tr.querySelectorAll("td");
            const td = tds[index];
            td.classList.remove("no_text");
            td.classList.remove("no_b_border");
        } else {
            trs.push(tr);
        }
    })

    // 列結合見せかけ処理
    let b_text = "";
    for(let i = 0; i < trs.length; i++){
        const tds = trs[i].querySelectorAll("td");
        const td = tds[index];
        const text = td.textContent;

        if(b_text == text){
            td.classList.add("no_text");
        } else {
            td.classList.remove("no_text");
        }
        b_text = text;

        if(trs[i+1]){
            const a_text = trs[i+1].querySelectorAll("td")[index].textContent;
            if(a_text == text){
                td.classList.add("no_b_border");
            } else {
                td.classList.remove("no_b_border");
            }
        } else {
            td.classList.remove("no_b_border");
        }
    }
}


//=============================================
// フィルターリスト設定処理
//---------------------------------------------
// 引数: -
// 戻り値: -
//---------------------------------------------
// 説明：
//   テーブルのフィルタ設定
//=============================================
function set_filter_list(){
    const filter_lists = document.querySelectorAll(".filter_list");

    filter_lists.forEach(fl => {
        // 設定要素取得
        const text_input = fl.querySelector('input[type="text"]');
        const check_labels = fl.querySelectorAll('label');
        const check_inputs = fl.querySelectorAll('input[type="checkbox"]');
        const ok_button = fl.querySelectorAll('button')[0];
        const cancel_button = fl.querySelectorAll('button')[1];
        const anchor = document.querySelector(`[popovertarget="${fl.id}"]`);

        // チェックボックス初期設定
        check_inputs.forEach(ci => {
            ci.checked = true;
        })

        // すべて選択チェックボックスの設定
        check_inputs[0].addEventListener("change", (e) => {
            const target = e.currentTarget;
            const flg = target.checked;

            check_inputs.forEach(ci => {
                ci.checked = flg;
            })
        })

        // テキスト入力欄の設定
        text_input.addEventListener("change", (e) => {
            const target = e.currentTarget;
            const val = target.value;

            check_labels.forEach(cl => {
                if(cl.textContent.includes(val)){
                    cl.classList.remove(HIDDEN_CLASS);
                } else {
                    cl.classList.add(HIDDEN_CLASS);
                    cl.querySelector("input").checked = false;
                }
            })
        })

        // キャンセルボタンの設定
        cancel_button.addEventListener("click", () => {
            fl.hidePopover();

            // 前回値に戻す
            check_inputs.forEach(ci => {
                const bc = ci.dataset.bc;
                if(bc == "false"){
                    ci.checked = false;
                } else {
                    ci.checked = true;
                }
            })
        })

        // OKボタンの設定
        ok_button.addEventListener("click", () => {
            let vals = [];

            // 前回値保存 & on値取得
            check_inputs.forEach(ci => {
                if(ci.checked){
                    if(ci.value != "check_all"){
                        vals.push(ci.value);
                    }
                }
                ci.dataset.bc = ci.checked;
            })

            if(vals.length == check_inputs.length - 1){
                anchor.classList.remove(FILTER_NOW_CLASS);
            } else {
                anchor.classList.add(FILTER_NOW_CLASS);
            }

            const table = anchor.closest("table");
            const thead = table.querySelector("thead");
            const tbody = table.querySelector("tbody");
            const ths = thead.querySelectorAll("th");
            const index = Array.from(ths).indexOf(anchor.closest("th"));
            
            const trs = tbody.querySelectorAll("tr");
            trs.forEach(tr => {
                const tds = tr.querySelectorAll("td");
                const td = tds[index];

                let flg = false;
                for(const v of vals){
                    if(v == ""){
                        if(td.textContent == ""){
                            flg = true;
                            break;    
                        }
                    } else {
                        if(td.textContent.includes(v)){
                            flg = true;
                            break;
                        }
                    }
                }

                if(flg){
                    td.classList.remove(HIDDEN_TD_CLASS);
                } else {
                    td.classList.add(HIDDEN_TD_CLASS);
                }
            })

            // 列結合っぽく見せる処理
            const span_index = Number(table.dataset.span || -1);
            if(span_index > -1){
                set_span_table(table, span_index);
            }

            fl.hidePopover();
        })
    })
}


//=============================================
// 初期設定
//---------------------------------------------
// 引数: -
// 戻り値: -
//---------------------------------------------
// 説明：
//   初期設定
//=============================================
function init(){
    // 基本は関数コールのみ
    set_pre();

    set_filter_list();

    const table = document.querySelector("table");
    if(table){
        const span_index = Number(table.dataset.span || -1);
        if(span_index > -1){
            set_span_table(table, span_index);
        }
    }
}


//=============================================================================
// 実行
//=============================================================================
// DOMツリー構築後
// document.addEventListener('DOMContentLoaded', init);

// 全体読み込み完了後
window.addEventListener("load", init);


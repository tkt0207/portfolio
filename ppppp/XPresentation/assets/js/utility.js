//=============================================
// 上下限関数
//---------------------------------------------
// 引数: val -> 値
// 　　  min -> 最小値
// 　　  max -> 最大値
//
// 戻り値: 上下限後の値
//---------------------------------------------
// 説明：
//   値を上下限して返す
//=============================================
export function updown_limit(val, min, max){
    let ans = val;

    if(val < min){
        ans = min;
    } else if(val > max){
        ans = max;
    }

    return Number(ans);
};

//=============================================
// 値範囲変換関数
//---------------------------------------------
// 引数: val -> 値
// 　　  before_min -> 変換前の最小値
// 　　  before_max -> 変換前の最大値
// 　　  after_min  -> 変換後の最小値
// 　　  after_max  -> 変換後の最大値
//
// 戻り値: 値の範囲を変換した値
//---------------------------------------------
// 説明：
//   値の範囲を変換して返す
//=============================================
export function change_value(val, before_min, before_max, after_min=0, after_max=100){
    if(before_max - before_min == 0){
        return 0;
    }
    let ans = (val - before_min) / (before_max - before_min) * (after_max - after_min) + after_min;
        
    return ans;
}

//=============================================
// ファイル名取得関数
//---------------------------------------------
// 引数: file-path -> ファイルパス
//
// 戻り値: ファイル名
//---------------------------------------------
// 説明：
//   ファイルパスのファイル名の箇所だけ返す
//=============================================
export function get_filename(file_path){
    let ans = file_path.slice(file_path.lastIndexOf("\\") ? file_path.lastIndexOf("\\") + 1 : 0);
    return ans.slice(ans.lastIndexOf("/") ? ans.lastIndexOf("/") + 1 : 0);
};


//==============================================
// 角度計算関数
//----------------------------------------------
// 引数: base -> 基準点
// 　　  loc  -> 位置情報
// 　　  start_angle ->  0度の基準角度。上中央を0度とした時計回りの角度に対して0~360の範囲で指定すること。
//
// 戻り値： 角度
//----------------------------------------------
// 説明：
// 　角度を計算して返す
//==============================================
export function calc_angle(base_x, base_y, loc_x, loc_y, start_angle = 0){
    const x_loc = loc_x - base_x;
    const y_loc = loc_y - base_y;
    const fix_degree = -(start_angle - 90) / 360 * (2 * Math.PI);

    let degree = Math.atan2(y_loc, x_loc) + fix_degree;
    if(degree < 0){
        degree = degree + 2 * Math.PI;
    }
        
    return degree * 360 / (2 * Math.PI);
}

//=========================================================
// 配列ランダム並び替え関数
//----------------------------------------------
// 引数: array -> 並び替える配列
//
// 戻り値： ランダムに並び替えた後の配列
//----------------------------------------------
// 説明：
// 　配列をランダムに並び替えて返す
//==============================================
export function shuffle_array(array){
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
};

//=========================================================
// 安全割り算関数
//----------------------------------------------
// 引数: deno -> 分母
// 　　  num  -> 分子
//
// 戻り値： 割り算の結果
//----------------------------------------------
// 説明：
// 　安全に割り算する
//==============================================
export function divide_safety(deno, num){
    let ans = 0;

    if(num != 0){
        ans = Number(deno) / Number(num);
    }

    return ans;
};


//=========================================================
// 時分秒表記関数
//----------------------------------------------
// 引数: sec_time -> 秒
//
// 戻り値： 分：秒
//----------------------------------------------
// 説明：
// 　秒を「分：秒」表記にして返す
//==============================================
export function view_time(sec_time){
    const hour = String(Math.floor(sec_time / 3600));
    const min = String(Math.floor(sec_time % 3600 / 60));
    const sec = String(Math.floor(sec_time % 60));

    const hour_str = hour.length == 2 ? hour : `0${hour}`;
    const min_str = min.length == 2 ? min : `0${min}`;
    const sec_str = sec.length == 2 ? sec : `0${sec}`;

    if(hour_str == '00'){
        return `${min_str}:${sec_str}`;    
    } else {
        return `${hour_str}:${min_str}:${sec_str}`;
    }
};


//=========================================================
// 四捨五入桁数指定関数
//----------------------------------------------
// 引数: val -> 値
// 　　  dig -> 桁数(.以降何個まで出力するか)
//
// 戻り値： 四捨五入した値
//----------------------------------------------
// 説明：
// 　値を四捨五入して返す
//==============================================
export function round_dig(val, dig=0){
    const adj = Math.pow(10, dig);
    
    return Math.round(val * adj) / adj;
};
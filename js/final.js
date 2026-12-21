// JavaScript Document

$(document).ready(function(){
//load
	// 載入共用的 nav、footer
	$("nav").load("nav.html");
	$("footer").load("footer.html");

//menu
	// 手機版選單展開／收起
	$(".menu").click(function(){
		$("nav").slideToggle();
	});

//menu rwd
	// 768 以上顯示 nav，以下先藏起來
	$(window).on('load resize',function(){
		var a_w = document.body.clientWidth;
		if(a_w >= 768) $("nav").show(); else $("nav").hide();
	});


//click event
	$(".list").click(function(){
    // 被點的頁籤加上選取樣式，其他的拿掉
    $(this).addClass("ch_bg").siblings().removeClass("ch_bg");
    // 用頁籤的 data-file 當分類，去讀資料
    getcon('js/works.json',$(this).data("file"));
		// 第幾個頁籤（從 0 開始），就顯示第幾個 .content
		var _index = $(this).index();
		$(".content").stop(true, true).hide().eq(_index).fadeIn(600);
	});


//JSON
// filename：資料檔，type：要顯示的分類
function getcon(filename, type){

	// 讀取 works.json，資料放在 data
	$.getJSON(filename, function(data){

		// 清空舊卡片
		$(".content").empty();

    // 每一筆資料 en 組成一張卡片
    $.each(data, function(index, en){

        var html = '<!--card-->';
        html += '<div class="card '+en.type+'">';     // type 當 class，用來換顏色
        html += '<a href="'+en.link+'">';
        html += '<div class="imgbox">';
        html += '<img src="'+en.image+'">';
        html += '</div>';
        html += '<div class="card-info">';
        html += '<span class="tags">'+en.tags+'</span>';
        html += '<span class="year">'+en.year+'</span>';
        html += '<h3>'+en.title+'</h3>';
        html += '</div>';
        html += '</a>';
        html += '</div>'

       // 分類相同才放進去，All 全部都放
       if(en.type == type || type == "all"){     // 選 All 的話每一筆都顯示
		    $(".content").append(html);
		  }

    });

	});
	return false;
}

//first but
// 一開始先點第一個頁籤（All）
$(".list").eq(0).addClass("ch_bg");
$(".list").eq(0).click();

});

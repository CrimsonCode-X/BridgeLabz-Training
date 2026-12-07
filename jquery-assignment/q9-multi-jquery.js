// jqV1 controls the carousel and active widget; jqV2 controls the modal and tooltip.
const jqV1=window.jqV1;
const jqV2=window.jQuery.noConflict(true);
jqV1(function(){let i=0,$s=jqV1(".slide");function rotate(){$s.hide().eq(i).fadeIn();i=(i+1)%$s.length;}rotate();setInterval(rotate,2500);jqV1(".widget").click(function(){jqV1(".widget").removeClass("active");jqV1(this).addClass("active");});});
jqV2(function(){jqV2("#notify").click(()=>jqV2("#modal").fadeIn());jqV2("#close").click(()=>jqV2("#modal").fadeOut());jqV2(".tip").hover(function(){jqV2(this).attr("title",jqV2(this).data("tip"));});});
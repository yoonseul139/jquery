$(function () {
  let total = $(".panel li").length;
  /*.panel 안에 있는 li 개수를 total이라는 변수에 담음 총4개*/
  console.log(total); /*총 li 개수를 콘솔로 확인*/
  $(".navi li:nth-child(2) span:last-child").text(total);

  let i = 0; /*초기값*/

  let stop; /*전역변수는 함수를 호출하기 전에 입력*/

  start(); /*함수명 : 함수 위에서 호출! 자동 슬라이드 시작*/

  /*공통되는 내용 묶어서 함수 만듦*/
  function fade() {
    $(".panel li").fadeOut(); /*패널의 li 전부 페이드아웃*/
    $(".panel li")
      .eq(i)
      .fadeIn(); /*패널 li 중 eq(i)자리에 해당하는 것만 페이드인*/
    $(".navi li:nth-child(2) span:first-child").text(i + 1);

    let bar = 25 * (i + 1);
    $(".bar > div").animate({ width: `${bar}%` });
  }

  /*함수 만든 것*/
  function start() {
    stop = setInterval(function () {
      if (i == total - 1) {
        /*i하고 우측이 같은지 묻는 것*/
        i = 0; /*부등호(=) 1개는 오른쪽에 있는 걸 왼쪽에 넣으라는 뜻. 여기서는 i가 0이 되면 초기값으로 돌아감*/
      } else {
        i++; /*i가 0이랑 같지 않으면 1씩 증가*/
      }
      fade(); /*fade함수 호출*/
    }, 2000); /*2초마다 함수 반복 실행*/
  }

  $(".next").on("click", function () {
    clearInterval(stop); /*자동슬라이드 멈추는 명령*/
    if (i == total - 1) {
      /*i하고 우측이 같은지 묻는 것*/
      i = 0; /*i가 0이 되면 다시 처음으로 돌아감*/
    } else {
      i++; /*i하고 0이 같지 않으면 1씩 증가*/
    }
    fade(); /*fade함수 호출. 수동으로 전환*/
    start(); /*다시 자동페이드 되게 start함수 호출*/
  });

  $(".prev").on("click", function () {
    clearInterval(stop); /*자동페이드 멈춤*/
    if (i == 0) {
      /*i가 0이랑 같니? 물어보는 것*/
      i = total - 1; /*i가 0이 되었을 때 이걸 실행하라는 뜻*/
    } else {
      i--; /*i가 0이랑 같지 않으면 1씩 감소*/
    }
    fade(); /*일단 멈추게 fade함수 호출. 수동 전환*/
    start(); /*다시 움직이게 start함수 호출*/
  });

  //.navi li클릭 시 해당 슬라이드로 이동
  $(".navi li").on("click", function () {
    clearInterval(stop); //자동 슬라이드 멈춤
    i = $(this).index(); //클릭 이벤트 발생한 요소의 순번 가져오기
    fade(); /*일단 멈추게 fade함수 호출*/
    start(); /*다시 움직이게 start함수 호출*/
  });
});

/*변수이름을 괄호에 넣을 때는 따옴표 안 함*/

/*이미지 순번 따질 때 눈에 보이는 순서가 아니라 html에 나열한 순서를 의미함!!!*/

/*함수 안에 변수를 선언하면 함수 안에서만 사용이 되는 지역변수임
function start(){
let stop
}

전역변수는 어디서든 사용을 할 수 있는 변수
함수 밖에 변수를 선언시키면 됨
let stop


예를 들어,
let stop; /전역변수는 함수를 호출하기 전 입력
start(); / 함수명 : 함수 위에서 함수 호출하기
function fade() { }  <=== 공통되는 것들을 묶어 함수로 만듦
*/

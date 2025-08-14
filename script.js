var timeout;
const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
});
function firstpageanim(){
    var tl = gsap.timeline();
    tl.from("#nav" ,{
        y:`-10`,
        opacity:0,
        duration : 1.5,
        ease:Expo.easeInOut 
    })
    tl.to(".boundingelement",{
        y:0,
        ease:Expo.easeInOut,
        duration:2,
        stagger:.1,
        delay:-1
    })
    tl.from("#footerlol" ,{
        y:-10,
        opacity:0,
        delay:-.1,
        duration : 1,
        ease:Expo.easeInOut 
    })
}
function squeezecursor(){
    var xscale = 1;
    var yscale = 1;

    var xprev = 0;
    var yprev = 0;

    window.addEventListener("mousemove",function(dets){
        clearTimeout(timeout)
        var xdiff = dets.clientX-xprev;
        var ydiff = dets.clientY-yprev;
        xscale = gsap.utils.clamp(.8,1.2,xdiff);
        yscale = gsap.utils.clamp(.8,1.2,ydiff);
        
        xprev = dets.clientX;
        yprev = dets.clientY;
        circlecursor(xscale,yscale);
        timeout = setTimeout(function(){
    document.querySelector("#cursor").style.transform =
        `translate(${dets.clientX}px, ${dets.clientY}px) scale(1, 1)`;
}, 10);

        });
}
function circlecursor(xscale,yscale){
   window.addEventListener("mousemove",function(dets){
    document.querySelector("#cursor").style.transform = `translate(${dets.clientX}px,${dets.clientY}px scale(${xscale},${yscale})`;
   }) 
};
document.querySelectorAll(".box").forEach(function (box) {
  let rotate = 0;
  let diffrot = 0;
  box.addEventListener("mouseout", function (e) {
    if (!box.contains(e.relatedTarget)) {
      gsap.to(box.querySelector("img"), {
        opacity: 0,
        ease: "power3.out",
        duration: 0.5,
      });
    }
  });
  box.addEventListener("mousemove", function (e) {
    let bounds = box.getBoundingClientRect();
    let diffY = e.clientY - bounds.top;
    let diffX = e.clientX - bounds.left;

    diffrot = e.clientX - rotate;
    rotate = e.clientX;

    gsap.to(box.querySelector("img"), {
      opacity: 1,
      ease: "power3.out",
      top: diffY,
      left: diffX,
      rotate: gsap.utils.clamp(-20, 20, diffrot * 0.5),
      duration: 0.2,
    });
  });
});


squeezecursor();
circlecursor();
firstpageanim();
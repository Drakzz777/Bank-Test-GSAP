
    gsap.registerPlugin(ScrollTrigger, SplitText);

    const botao1 = document.querySelector('.BotaoMain button:nth-child(1)');

    const botao2 = document.querySelector('.BotaoMain button:nth-child(2)');

    const split = new SplitText('.ContainerL h1', {
        types:'words',

    });

   const tl = gsap.timeline({
        scrollTrigger: {
            trigger: '.Secao1',
            start: 'top top',
            end: '+=3000',
            scrub:2,
            markers:false,
            pin:true,
            pinSpancing:true,
        }
    });


    tl.to('.moeda', {
        opacity:0,
        rotation: 360,

    },)

    tl.to('.BgVideo', {
        maskSize: '500vh',
    },'-=0.05')

    tl.from('nav', {
        y:-100,
    })

    tl.from(split.words, {
        stagger:0.5,
        opacity:0,
        x:-200,

    })

    tl.from('.ContainerL p', {
        opacity:0,
        duration:0.5,
    })

    tl.from(botao1, {
        opacity:0,
        x:-100,
    })

     tl.from(botao2, {
        opacity:0,
        x:100,      
    },'-=0.5')


    tl.from('.mao', {
        x:800,
        duration:1,
    })

    tl.from('footer', {
        opacity:0,
    })

    tl.from('footer div', {
        y:150,
        stagger:{
            each:0.1,
            from: 'center',
        }
    }, '-=0.5')

   

























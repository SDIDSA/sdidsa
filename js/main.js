import animate from "./anim.js";

//Init copiable fields
const animDur = 350;

document.querySelectorAll(".copiable").forEach(e => {
    let txt = e.textContent;

    let v = document.createElement("label");
    v.appendChild(document.createTextNode(txt));

    let c = document.createElement("label");
    c.appendChild(document.createTextNode("Copied."));
    c.style.opacity = 0;
    c.style.top = "100%";

    e.innerHTML = "";
    e.appendChild(v);
    e.appendChild(c);

    e.onclick = (event) => {
        navigator.clipboard.writeText(txt);
        e.style.pointerEvents = "none";

        v.style.opacity = 0;
        v.style.top = "-100%";
        c.style.opacity = 1;
        c.style.top = "0%";

        setTimeout(() => {
            v.style.opacity = 1;
            v.style.top = "0%";
            c.style.opacity = 0;
            c.style.top = "100%";

            e.style.pointerEvents = "auto";
        }, 1000);
    }
});


//Init Slide
var slide_head = document.querySelector("#slide_head");
var slide_body = document.querySelector("#slide_body");

const normalizeSlideTitle = (t) => {
    let res = "";
    t.split("_").forEach((w, i) => {
        res += (i != 0 ? " " : "") + w;
    });
    return res[0].toUpperCase() + res.substring(1);
}

const selectSlide = (slide, slides, selectedSlide, setSelected) => {
    let oldI = -1;
    if (selectedSlide) {
        oldI = slides.indexOf(selectedSlide);
        selectedSlide.entry.classList.remove("selected");
        selectedSlide.display.classList.remove("shown");

        if (selectedSlide.overlay) {
            selectedSlide.overlay.classList.remove("shown");
        }
    }

    let newI = slides.indexOf(slide);
    if (oldI != -1) {
        if (oldI > newI) {
            selectedSlide.display.style.left = '100%';
            if (selectedSlide.overlay) {
                selectedSlide.overlay.style.left = "100%";
            }
            slides.forEach((e, i) => {
                let c = (i > newI && i < oldI);
                if (c) {
                    e.display.style.left = "100%";
                    if (e.overlay) {
                        e.overlay.style.left = "100%";
                    }
                }
            });
        }
        if (newI > oldI) {
            selectedSlide.display.style.left = '-100%';
            if (selectedSlide.overlay) {
                selectedSlide.overlay.style.left = "-100%";
            }
            slides.forEach((e, i) => {
                let c = (i < newI && i > oldI);
                if (c) {
                    e.display.style.left = "-100%";
                    if (e.overlay) {
                        e.overlay.style.left = "-100%";
                    }
                }
            });
        }
    } else {
        slides.forEach((e, i) => {
            if (i > newI) {
                e.display.style.left = "100%";
                if (e.overlay) {
                    e.overlay.style.left = "100%";
                }
            } else if (i < newI) {
                e.display.style.left = "-100%";
                if (e.overlay) {
                    e.overlay.style.left = "-100%";
                }
            }
        });
    }

    slide.display.style.left = "0%";
    if (slide.overlay) {
        slide.overlay.style.left = "0%";
    }

    setSelected(slide);
    slide.entry.classList.add("selected");
    slide.display.classList.add("shown");

    if (slide.overlay) {
        slide.overlay.classList.add("shown");
    }

    return newI;
}

let slides = [];
var selectedSlide = null;

const selectM = (slide) => {
    selectSlide(slide, slides, selectedSlide, (s) => {
        selectedSlide = s;
    });
}

const initSlide = (e) => {
    let tit = document.createElement("label");
    tit.appendChild(document.createTextNode(normalizeSlideTitle(e.classList[1])));
    tit.classList.add("slide_title");

    slide_head.appendChild(tit);

    let s = {
        entry: tit,
        display: e
    };
    slides.push(s);
    tit.onclick = (e) => {
        selectM(s);
    }
    return s;
}

slide_body.querySelectorAll(".slide").forEach(slide => {
    initSlide(slide);
})

selectM(slides[0]);

const createSep = () => {
    let sep = document.createElement("span");
    sep.classList.add("separator");
    sep.classList.add("horizontal");
    return sep;
}

const createIcon = (url, onclick) => {
    let icon = document.createElement("img");
    icon.src = url;
    icon.width = 32;
    icon.height = 32;
    icon.style.cursor = "pointer";
    icon.style.padding = "5px";
    icon.style.margin = "10px";
    icon.onclick = onclick;
    icon.style.opacity = ".7";

    icon.addEventListener("mouseenter", (ev) => {
        icon.style.opacity = "1";
    });

    icon.addEventListener("mouseleave", (ev) => {
        icon.style.opacity = ".7";
    });

    return icon;
}

const displayCert = (url, description) => {
    let root = document.createElement("div");
    root.style.position = "fixed";
    root.style.height = "100vh";
    root.style.width = "100vw";
    root.style.flexDirection = "column";
    root.style.top = "0";
    root.style.left = "0";
    root.style.backgroundColor = "#000d";
    root.style.zIndex = 99;
    root.style.opacity = 0;

    let sep = createSep();

    let top = document.createElement("div");
    top.style.display = "flex";
    top.style.alignItems = "center";

    let close = createIcon("https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/close.png", ev => {
        root.style.opacity = 0;

        setTimeout(() => {
            document.body.removeChild(root);
        }, animDur);
    });

    let download = createIcon("https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/download.png", ev => {
        var a = document.createElement('a');
        a.href = url;
        a.download = description.replaceAll(" ", "_");
        document.body.appendChild(a);
        a.click();
    });

    let title = document.createElement("label");
    title.appendChild(document.createTextNode(description));
    title.style.width = "calc(100% - 124px)";

    top.appendChild(title);
    top.appendChild(download);
    top.appendChild(close);

    let padding = 40;
    let disp = document.createElement("span");
    disp.style.display = "block";
    disp.style.width = "calc(100% - " + (padding * 2) + "px)";
    disp.style.height = "calc(100% - 63px - " + (padding * 2) + "px)";
    disp.style.backgroundImage = "url('" + url + "')";
    disp.style.backgroundSize = "contain";
    disp.style.backgroundPosition = "center";
    disp.style.backgroundRepeat = "no-repeat";
    disp.style.marginTop = padding + "px";
    disp.style.marginLeft = padding + "px";

    root.appendChild(top);
    root.appendChild(sep);
    root.appendChild(disp);

    document.body.appendChild(root);

    setTimeout(() => {
        root.style.opacity = 1;
    }, 10);
}

//Init certificates
let cert_d = document.querySelector(".cert_display");
let cert_l = document.querySelector(".cert_list");

const createCert = (name, description) => {
    let en = document.createElement("span");
    en.classList.add("cert_ent");
    en.id = "ent_" + name;
    en.style.backgroundImage = "url('https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/certs/m/" + name + ".png')";

    let di = document.createElement("span");
    di.classList.add("cert");
    di.id = "disp_" + name;
    let imgUri = "https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/certs/m/" + name + ".png";
    di.style.backgroundImage = "url('" + imgUri + "')";
    di.style.cursor = "pointer";

    let overlay = document.createElement("span");
    overlay.classList.add("cert_over");
    overlay.id = "over_" + name;
    overlay.style.display = "flex";
    overlay.style.alignItems = "center";
    overlay.style.justifyContent = "center";
    overlay.style.position = "absolute";
    overlay.style.height = "calc(100% - 40px)";
    overlay.style.width = "calc(100% - 40px)";
    overlay.style.padding = "20px";
    overlay.style.top = 0;
    overlay.style.left = 0;
    overlay.style.backgroundColor = "#000d";
    overlay.appendChild(document.createTextNode(description));
    overlay.style.lineHeight = "30px";
    overlay.style.pointerEvents = "none";
    overlay.style.opacity = 0;

    di.addEventListener("mouseenter", (event) => {
        overlay.style.opacity = 1;
    });

    di.addEventListener("mouseleave", (event) => {
        overlay.style.opacity = 0;
    });

    let imgUriB = "https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/certs/b/" + name;
    di.onclick = (ev) => {
        displayCert(imgUriB, description);
    }

    cert_l.appendChild(en);
    cert_d.appendChild(di);
    cert_d.appendChild(overlay);
}

createCert("bs", "Bachelor Degree Diploma");
createCert("ms", "Master Degree Diploma");
createCert("js_im", "JavaScript Intermediate Certificate from Hackerrank");
createCert("ps_im", "Problem Solving Intermediate Certificate from Hackerrank");
createCert("omac", "Participation Certificate, Android Development Track, 1 Million Arab Coders initiative");


let cert_ents = document.querySelectorAll(".cert_ent");

let ents = [];
var selectedCert = null;
const selectC = (slide) => {
    let i = selectSlide(slide, ents, selectedCert, (s) => {
        selectedCert = s;
    });

    let by = "calc(50% - " + (50 + 80 + (i - 1) * 90) + "px)";
    ents.forEach(e => {
        e.entry.style.left = by;
    })
}

cert_ents.forEach(ent => {
    let disp = document.getElementById(ent.id.replace("ent", "disp"));
    let over = document.getElementById(ent.id.replace("ent", "over"));
    let r = { entry: ent, display: disp, overlay: over };
    ents.push(r)

    ent.onclick = (e) => {
        selectC(r);
    }
})

selectC(ents[0]);


//Init Links
const createAccount = (logo_url, pfp_url, site, url, acc_name) => {
    let acc = document.createElement('div');
    acc.classList.add('account');

    let log_cont = document.createElement('span');
    log_cont.classList.add('logo_cont');
    let log = document.createElement('img');
    log.classList.add('logo');
    log.src = logo_url;
    log.alt = site + " logo";
    let pfp = document.createElement('img');
    pfp.src = pfp_url;
    pfp.alt = site + " profile picture";
    pfp.classList.add('pfp');

    log_cont.appendChild(log);
    log_cont.appendChild(pfp);

    let acc_data = document.createElement("div");
    acc_data.classList.add("acc_data");

    let name = document.createElement("label");
    name.classList.add("name");
    name.appendChild(document.createTextNode(acc_name));

    let linkCont = document.createElement("span");
    linkCont.classList.add("link_cont");

    let preLink = document.createElement("label");
    preLink.appendChild(document.createTextNode("view on"))

    let link = document.createElement("a");
    link.innerText = site;
    link.href = url;
    link.target = "_blank";

    linkCont.appendChild(preLink);
    linkCont.appendChild(link);

    acc_data.appendChild(name);
    acc_data.appendChild(linkCont);

    acc.appendChild(log_cont);
    acc.appendChild(acc_data);

    return acc;
}

let accs = document.querySelector('.acc_row:first-child');
accs.appendChild(createAccount("https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/facebook.png", "https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/facebook_pfp.png", "Facebook", "https://facebook.com/Sneeki.Breaki/", "Lukas Owen"));
accs.appendChild(createAccount("https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/github.png", "https://avatars.githubusercontent.com/u/34898903?v=4", "GitHub", "https://github.com/SDIDSA", "SDIDSA"));
accs.appendChild(createAccount("https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/stack.png", "https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/stack_pfp.jpg", "StackOverflow", "https://stackoverflow.com/users/8556269/sdidsa", "SDIDSA"));

//accs = document.querySelector('.acc_row + .acc_row');

accs.appendChild(createAccount("https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/fiverr.png", "https://avatars.githubusercontent.com/u/34898903?v=4", "fiverr", "https://www.fiverr.com/owen_lucas", "owen_lucas"));
accs.appendChild(createAccount("https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/hackerrank.png", "https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/hackerrank_pfp.png", "HackerRank", "https://www.hackerrank.com/zinou_teyar", "zinou_teyar"));

const addProfileSection = (section) => {
    let parent = document.querySelector(".slide.profile");
    if (parent.childElementCount != 0) {
        section.style.marginTop = "30px";
    }
    parent.appendChild(section);
}

const createProfileSection = (data) => {
    let root = document.createElement("div");
    root.style.width = "calc(100% - 20px)";
    root.style.paddingRight = "20px";
    root.style.textAlign = "left";
    root.style.overflowY = "hidden";
    root.style

    let top = document.createElement("div");
    top.style.display = "flex";
    top.style.alignItems = "center";

    let icon = document.createElement("img");
    icon.src = data.icon;
    icon.height = 20;
    icon.style.marginRight = "20px";

    let title = document.createElement("span");
    title.appendChild(document.createTextNode(data.title));
    title.style.fontSize = "20px";

    top.appendChild(icon);
    top.appendChild(title);

    root.appendChild(top);

    data.lines.forEach(line => {
        let lineRoot = document.createElement("span");
        lineRoot.innerHTML = line;
        lineRoot.style.display = "block";
        lineRoot.style.fontWeight = "normal";
        lineRoot.style.marginTop = "20px";
        lineRoot.style.fontSize = "14px";
        lineRoot.style.marginLeft = "40px";
        lineRoot.style.position = "relative";
        lineRoot.style.textAlign = "justify";

        let topSide = document.createElement("span");
        topSide.style.height = "8px";
        topSide.style.width = "8px";
        topSide.style.borderRadius = "100%";
        topSide.style.backgroundColor = "white";
        topSide.style.position = "absolute";
        topSide.style.top = "6px";
        topSide.style.left = "-34px";

        let side = document.createElement("span");
        side.style.position = "absolute";
        side.style.height = "calc(100% + 12px)";
        side.style.width = "2px";
        side.style.top = "14px";
        side.style.left = "-31px";
        side.style.backgroundColor = "white";

        lineRoot.appendChild(topSide);
        lineRoot.appendChild(side);

        root.appendChild(lineRoot);
    });
    addProfileSection(root);
}

let about = {
    title: "About",
    icon: "https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/user.png",
    lines: [
        "Looking for an entry-level software developer position \
            where I can use and improve my technical skills to \
            contribute to the company's growth. Highly flexible \
            across programming languages and frameworks, fast \
            learner, ready to adapt to new technologies imposed\
            by the tasks I am assigned."
    ]
}

let education = {
    title: "Education",
    icon: "https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/education.png",
    lines: [
        "<span style='display: block; margin-bottom: 10px;'>Phd in AI and Image processing (2021 - Present).</span>University of Khenchela - Abbes Leghrour.",
        "<span style='display: block; margin-bottom: 10px;'>Master of science (2019 - 2021).</span>University of constantine 2 - Abdelhamid Mehri.",
        "<span style='display: block; margin-bottom: 10px;'>Bachelor of science (2016 - 2019).</span>University of constantine 2 - Abdelhamid Mehri.",
        "<span style='display: block; margin-bottom: 10px;'>high school diploma (2013 - 2016).</span>Touati El Mekki Highscool, El khroub, Algeria."
    ]
}

createProfileSection(about)
createProfileSection(education)

const displayScreenshots = (project) => {
    let root = document.createElement("div");
    root.style.position = "fixed";
    root.style.height = "100vh";
    root.style.width = "100vw";
    root.style.flexDirection = "column";
    root.style.top = "0";
    root.style.left = "0";
    root.style.backgroundColor = "#000d";
    root.style.zIndex = 99;
    root.style.opacity = 0;
    root.style.scale = 1.1;

    let sep = createSep();

    let top = document.createElement("div");
    top.style.display = "flex";
    top.style.alignItems = "center";
    top.style.justifyContent = "end";

    let close = createIcon("https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/close.png", ev => {
        root.style.opacity = 0;
        root.style.scale = 1.1;

        setTimeout(() => {
            document.body.removeChild(root);
        }, animDur);
    });

    let download = createIcon("https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/download.png");

    top.appendChild(download);
    top.appendChild(close);

    let padding = 70;

    let disps = [];
    let labs = [];
    project.screenshots.forEach((screenshot, index) => {
        let disp = document.createElement("span");
        disp.style.display = "block";
        disp.style.width = "calc(100% - " + (padding * 2) + "px)";
        disp.style.height = "calc(100% - 63px - " + (padding * 2) + "px)";
        disp.style.backgroundImage = "url('https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/scs/" + project.name + "/" + screenshot + "')";
        disp.style.backgroundSize = "contain";
        disp.style.backgroundPosition = "center";
        disp.style.backgroundRepeat = "no-repeat";
        disp.style.marginTop = padding + "px";
        disp.style.marginLeft = padding + "px";
        disp.style.position = "absolute";
        disp.style.top = "63px";
        disp.style.left = "100%";
        disp.style.pointerEvents = "none";

        disps.push(disp);

        let lab = document.createElement("label");
        lab.appendChild(document.createTextNode(project.name + " " + screenshot.replace("_", " ")));
        lab.style.width = "calc(100% - 124px)";
        lab.style.display = "block";
        lab.style.position = "absolute";
        lab.style.left = 0;
        lab.style.pointerEvents = "none";

        labs.push(lab);
    })

    let selectedDisp = 0;

    let showDisp = (disp) => {
        disp.style.scale = "1";
        disp.style.opacity = "1";
    }

    let hideDisp = (disp) => {
        disp.style.scale = ".5";
        disp.style.opacity = "0";
    }

    let selectDisp = (index) => {
        disps.forEach((disp, i) => {
            if (i < index) {
                disp.style.left = "-400px";
                hideDisp(disp);
            } else if (i > index) {
                disp.style.left = "400px";
                hideDisp(disp);
            } else {
                disp.style.left = "0";
                showDisp(disp);
            }
        });

        labs.forEach((disp, i) => {
            if (i < index) {
                disp.style.left = "-400px";
                hideDisp(disp);
            } else if (i > index) {
                disp.style.left = "400px";
                hideDisp(disp);
            } else {
                disp.style.left = "0";
                showDisp(disp);
            }
        });

        download.onclick = (ev) => {
            var a = document.createElement('a');
            let url = "https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/scs/" + project.name + "/" + project.screenshots[index] + ".jpg";
            a.href = url;
            a.download = labs[index].textContent.replaceAll(" ", "_") + ".jpg";
            document.body.appendChild(a);
            a.click();
        }
    };

    selectDisp(selectedDisp);

    let createArr = () => {
        let arrow = document.createElement("img");
        arrow.src = "https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/expand.png";
        arrow.width = 48;
        arrow.height = 32;
        arrow.style.position = "absolute";
        arrow.style.top = "63px";
        arrow.style.bottom = "0";
        arrow.style.margin = "auto";
        arrow.style.cursor = "pointer";
        arrow.style.opacity = ".6";

        arrow.addEventListener("mouseenter", ev => {
            arrow.style.scale = "1.2";
            arrow.style.opacity = "1";
        });

        arrow.addEventListener("mouseleave", ev => {
            arrow.style.scale = "1";
            arrow.style.opacity = ".6";
        });

        arrow.disable = () => {
            arrow.style.pointerEvents = "none";
            setTimeout(() => {
                arrow.style.opacity = 0;
            }, animDur / 2)
        }

        arrow.enable = () => {
            arrow.style.pointerEvents = "auto";
            setTimeout(() => {
                arrow.style.opacity = 1;
            }, animDur / 2)
        }

        return arrow;
    }

    let nextScreen = createArr();
    nextScreen.style.right = "10px";
    nextScreen.style.transform = "rotate(-90deg)";

    let prevScreen = createArr();
    prevScreen.style.left = "10px";
    prevScreen.style.transform = "rotate(90deg)";

    let check = () => {
        if (selectedDisp == 0) {
            prevScreen.disable();
        } else {
            prevScreen.enable();
        }

        if (selectedDisp == disps.length - 1) {
            nextScreen.disable();
        } else {
            nextScreen.enable();
        }
    }

    nextScreen.onclick = (ev) => {
        selectedDisp = Math.min(selectedDisp + 1, disps.length - 1);
        check();
        selectDisp(selectedDisp);
    }

    prevScreen.onclick = (ev) => {
        selectedDisp = Math.max(selectedDisp - 1, 0);
        check();
        selectDisp(selectedDisp);
    }
    prevScreen.disable();


    root.appendChild(top);
    root.appendChild(sep);

    disps.forEach(disp => {
        root.appendChild(disp);
    });

    labs.forEach(disp => {
        top.appendChild(disp);
    });

    root.appendChild(nextScreen);
    root.appendChild(prevScreen);

    document.body.appendChild(root);

    setTimeout(() => {
        root.style.scale = 1;
        root.style.opacity = 1;
    }, 10);
}

const addProject = (project) => {
    let parent = document.querySelector(".slide.projects .projs")
    parent.appendChild(project);
}

let running = true;

const createProject = (project) => {
    let root = document.createElement("div");
    root.style.position = "absolute";
    root.style.transition = "none";

    let icon = document.createElement("img");
    icon.src = project.icon;
    icon.height = 48;
    icon.width = 48;
    icon.style.cursor = "pointer";
    icon.style.position = "absolute";

    let lab = document.createElement("label");
    lab.appendChild(document.createTextNode(project.name));
    lab.style.display = "block";
    lab.style.pointerEvents = "none";
    lab.style.position = "absolute";

    let close = document.createElement("img");
    close.src = "https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/close.png";
    close.style.position = "absolute";
    close.style.top = "8px";
    close.style.right = 0;
    close.height = 32;
    close.width = 32;
    close.style.cursor = "pointer";

    let content = document.createElement("div");
    content.style.width = "100%";
    content.style.height = "calc(100% - 68px)";
    content.style.marginTop = "68px";
    content.style.position = "absolute";
    content.style.background = "#111";
    content.style.borderRadius = "10px";
    content.style.overflow = "hidden";
    content.style.overflowY = "auto";
    content.paddingBottom = "60px";

    const createSection = (section) => {
        let sectionRoot = document.createElement("div");
        sectionRoot.style.padding = "10px";
        sectionRoot.style.paddingBottom = 0;

        let sectionTitle = document.createElement("label");
        sectionTitle.appendChild(document.createTextNode(section.title));
        sectionTitle.style.display = "block";
        sectionTitle.style.marginBottom = "10px";

        let sectionBody = document.createElement("span");
        sectionBody.innerHTML = section.content;
        sectionBody.style.display = "block";
        sectionBody.style.textAlign = "left";
        sectionBody.style.fontSize = "14px";
        sectionBody.style.fontWeight = "normal";
        sectionBody.style.margin = "10px";
        sectionBody.style.marginBottom = 0;
        sectionBody.style.lineHeight = "24px";

        sectionRoot.appendChild(sectionTitle);
        sectionRoot.appendChild(createSep());
        sectionRoot.appendChild(sectionBody);

        content.appendChild(sectionRoot);

        return sectionRoot;
    }

    let lastSection;
    project.sections.forEach(section => {
        lastSection = createSection(section);
    });

    if (lastSection) {
        lastSection.style.marginBottom = "80px";
    }

    let screens = document.createElement("span");
    screens.appendChild(document.createTextNode("Project Screenshots"));
    screens.style.display = "block";
    screens.style.padding = "10px";
    screens.style.width = "250px";
    screens.style.margin = "auto";
    screens.style.opacity = ".6";
    screens.style.letterSpacing = "0px";
    screens.style.cursor = "pointer";
    screens.style.borderRadius = "10px";
    screens.style.backgroundColor = "#111";
    screens.style.position = "fixed";
    screens.style.right = "0";
    screens.style.left = "0";
    screens.style.bottom = "15px";

    screens.addEventListener("mouseenter", (ev) => {
        screens.style.letterSpacing = "2px";
        screens.style.opacity = "1";
    });
    screens.addEventListener("mouseleave", (ev) => {
        screens.style.letterSpacing = "0px";
        screens.style.opacity = ".6";
    });

    screens.onclick = (ev) => {
        displayScreenshots(project);
    }

    content.appendChild(screens);

    var init = () => {
        root.style.top = "calc(50% - 50px)";
        root.style.left = "calc(50% + 10px)";
        root.style.minWidth = "0%";
        root.style.minHeight = "0%";

        icon.style.top = "-24px";
        icon.style.left = "-24px";
        icon.style.pointerEvents = "auto";

        lab.style.top = "48px";
        lab.style.lineHeight = "20px";
        lab.style.left = 0;
        lab.style.top = "40px";
        lab.style.transform = "translateX(-50%)";

        close.style.opacity = 0;
        close.style.pointerEvents = "none";

        content.style.opacity = 0;
        content.style.pointerEvents = "none";
    }

    var show = () => {
        root.style.top = 0;
        root.style.left = "0px";
        root.style.minWidth = "100%";
        root.style.minHeight = "100%";
        root.style.transform = "translateX(0) translateY(0)";

        icon.style.left = 0;
        icon.style.top = 0;
        icon.style.pointerEvents = "none";
        icon.style.transform = "scale(1)";

        lab.style.left = "68px";
        lab.style.top = "14px";
        lab.style.transform = "translateX(0)";

        close.style.opacity = 1;
        close.style.pointerEvents = "auto";

        content.style.opacity = 1;
        content.style.pointerEvents = "auto";
    }

    init();

    icon.addEventListener("mouseenter", (ev) => {
        icon.style.transform = "scale(1.3)";
    });

    icon.addEventListener("mouseleave", (ev) => {
        icon.style.transform = "scale(1)";
    });

    icon.onclick = (ev) => {
        running = false;

        document.querySelectorAll(".proj_nav").forEach(arr => {
            arr.style.opacity = 0;
            arr.style.pointerEvents = "none";
        });

        document.querySelectorAll(".slide.projects .projs > div").forEach(node => {
            node.style.removeProperty("transition");
            if (node != root) {
                node.style.opacity = 0;
            }
        });

        show();
    }

    close.onclick = (ev) => {
        applyAngle(angle);
        init();
        setTimeout(() => {
            running = true;
            document.querySelectorAll(".proj_nav").forEach(arr => {
                arr.style.opacity = 1;
                arr.style.pointerEvents = "auto";
            });
            document.querySelectorAll(".slide.projects .projs > div").forEach(node => {
                node.style.transition = "none";
            });
        }, animDur);
    }

    root.appendChild(icon);
    root.appendChild(lab);

    root.appendChild(close);
    root.appendChild(content);

    addProject(root);
}

const createLink = (link) => {
    return " <a class='project_link' target='_blank' href='https://" + link + "'>" + link + "</a>"
}

let mesa = {
    name: "Mesa",
    icon: "https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/mesa.png",
    screenshots: [
        "register",
        "login",
        "create_server",
        "join_server",
        "server",
        "settings"
    ],
    sections: [{
        title: "Description",
        content: "An accurate Discord clone implemented from scratch \
                using a variety of technologies on both the back and front ends. \
                The project is currently open source and it consists of a nodejs server and a javafx \
                desktop application."
    }, {
        title: "Links",
        content: "\
                Project Repository : \
                    " + createLink("github.com/SDIDSA/mesa") + "\
                .<br>\
                Desktop app : \
                    " + createLink("github.com/SDIDSA/mesa-desktop") + "\
                .<br>\
                Back end : \
                    " + createLink("github.com/SDIDSA/mesa-server") + "\
                ."
    }]
}

let mesalite = {
    name: "Mesa lite",
    icon: "https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/mesa-lite.png",
    screenshots: [
        "register",
        "login"
    ],
    sections: [{
        title: "Description",
        content: "A lite messaging platform created with nodejs, reactjs and a PostgreSQL database. (in progress)"
    }, {
        title: "Links",
        content: "\
                Backend Repository : \
                    " + createLink("github.com/SDIDSA/mesa-lite") + ".<br>\
                Frontend Repository : \
                        " + createLink("github.com/SDIDSA/mesa-lite-react") + "."
    }]
}

let bondcheck = {
    name: "bondcheck",
    icon: "https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/bondcheck.png",
    screenshots: [
        "signup",
        "login",
        "create_post",
        "home",
        "history",
        "record_info",
        "settings",
        "settings_2",
        "event_location"
    ],
    sections: [{
        title: "Description",
        content: "monogamy-focused accountability app for couples, offering location tracking, \
        screen sharing with privacy controls, and consent-based requests to foster trust \
        and transparency in relationships."
    }, {
        title: "Links",
        content: "\
                Backend Repository : \
                    " + createLink("github.com/SDIDSA/BondCheck-backend") + ".<br>\
                Android app Repository : \
                        " + createLink("github.com/SDIDSA/BondCheck") + "."
    }]
}

let diminou = {
    name: "diminou",
    icon: "https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/diminou.png",
    screenshots: [
        "login",
        "home",
        "settings",
        "create_party",
        "join_party",
        "game"
    ],
    sections: [{
        title: "Description",
        content: "Algerian version of the 2 sided dominoes game written in java for android, \
        supports local multiplayer with wifi and offline single player with bots."
    }, {
        title: "Links",
        content: "\
                Source code : \
                    " + createLink("github.com/SDIDSA/diminou") + "\
                .<br>Download and try : <a href='https://github.com/SDIDSA/diminou/releases/download/0.1.2/app-release.apk'>click here</a> ."
    }]
}

let jwin = {
    name: "jwin",
    icon: "https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/jwin.png",
    screenshots: [
        "project",
        "select_main",
        "more_settings",
        "running",
        "building"
    ],
    sections: [{
        title: "Description",
        content: "A simple java tool to deploy java apps to windows \
                (supports plain java projects, maven and gradle).<br>\
                The tool builds your java source code into a windows \
                native installer and uses a variety of tools and commands."
    }, {
        title: "Links",
        content: "\
                Source code : \
                    " + createLink("github.com/SDIDSA/jwin") + "\
                .<br>Download and try : <a href='https://github.com/SDIDSA/jwin/releases/download/v1.3.0/Jwin_1-3-0_installer.exe'>click here</a> ."
    }]
}

let quizifier = {
    name: "quizifier",
    icon: "https://res.cloudinary.com/dhkwrjyxd/image/upload/v1652458521/sdidsa/quizz.png",
    screenshots: [
        "create",
        "share",
        "take",
        "correct"
    ],
    sections: [{
        title: "Description",
        content: "A quizz platform, allows users to create a quizz and share them with others through a simple link. technologies used are Node.js and postgreSQL on the back-end, and React.js on the front-end"
    }, {
        title: "Links",
        content: "\
                Source code : \
                    " + createLink("github.com/SDIDSA/quizifier") + "\
                .<br>\
                See it working : \
                    " + createLink("quizifier-js.herokuapp.com/5bvo2tb0h3/open/") + "\
                .<br>\
                Create your own quizz : \
                    " + createLink("quizifier-js.herokuapp.com/create/") + "\
                ."
    }]
}

createProject(mesa);
createProject(jwin);
createProject(quizifier);
createProject(bondcheck);
createProject(diminou);

var targetAngle = 0;
var angle = 0;

const R = 150;
const applyAngle = (angle) => {
    let nodes = document.querySelector(".slide.projects .projs").children;
    for (let i = 0; i < nodes.length; i++) {
        let node = nodes[i];
        let prog = i / nodes.length;
        let alpha = (prog * Math.PI * 2) + angle;
        let dx = Math.sin(alpha) * R;
        let dy = Math.cos(alpha) * R;
        let scale = ((dy + R) / (R * 2)) * .6 + .4;
        let transform = "translateX(" + Math.floor(dx) + "px) \
                         translateY(" + (Math.floor(scale * R) - (R / 2) + 20) + "px) \
                         scale(" + scale + ")";
        node.style.transform = transform;
        node.style.opacity = scale;
        node.style.zIndex = Math.floor(scale * 100);
    }
}

var selectedProj = 0;
const selectProj = (i) => {
    let nodes = document.querySelector(".slide.projects .projs").children;

    for (let j = 0; j < nodes.length; j++) {
        let node = nodes[j];
        let lab = node.querySelector("label");
        let icon = node.querySelector("img");
        let selected = (i + nodes.length) % nodes.length == j;
        lab.style.opacity = selected ? 1 : 0;
        lab.style.transform = "scale(" + (selected ? 1 : .5) + ") translateX(-50%)";
        icon.style.pointerEvents = selected ? "auto" : "none";
    }

    let prog = i / nodes.length;
    targetAngle = -prog * Math.PI * 2;
}

selectProj(0);

window.nextProj = (ev) => {
    if (targetAngle != angle) {
        return;
    }
    selectedProj = (selectedProj + 1);
    selectProj(selectedProj);
}

window.prevProj = (ev) => {
    if (targetAngle != angle) {
        return;
    }
    selectedProj = (selectedProj - 1);
    selectProj(selectedProj);
}

let speed = .07;
setInterval(() => {
    if (!running) {
        return;
    }

    if (targetAngle > (angle + speed)) {
        angle += speed;
        applyAngle(angle);
    } else if (targetAngle < (angle - speed)) {
        angle -= speed;
        applyAngle(angle);
    } else {
        angle = targetAngle;
        applyAngle(angle);
    }
}, 10);

let spin = setInterval(() => {
    document.querySelectorAll(".section.loading > .after").forEach(after => {
        let angle = after.style.transform;
        angle = angle ? parseInt(angle.split("(")[1]) + 180 : 180;
        after.style.transform = "rotate(" + angle + "deg)";
    });
}, 500);

$(document).ready(function () {
    var imagesLoaded = 0;
    var totalImages = $("img").length;

    $("img").each(function (idx, img) {
        $("<img>").on("load", imageLoaded).attr("src", $(img).attr("src"));
    });

    function imageLoaded() {
        imagesLoaded++;
        if (imagesLoaded == totalImages) {
            allImagesLoaded();
        }
    }

    function allImagesLoaded() {
        clearInterval(spin);
        $(".section").each((i, section) => {
            section.classList.remove("loading");
        });
    }
});
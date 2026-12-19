const H=document.documentElement,$=i=>document.getElementById(i),I=$('intro');
const B=[["Mercedes-Benz", "M0.5,12 A11.5,11.5 0 1 0 23.5,12 A11.5,11.5 0 1 0 0.5,12 Z M1.6,12 A10.4,10.4 0 1 1 22.4,12 A10.4,10.4 0 1 1 1.6,12 Z M12.00,1.80 L13.65,11.05 L20.83,17.10 L12.00,13.90 L3.17,17.10 L10.35,11.05 Z"], ["BMW", "M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 .78C18.196.78 23.219 5.803 23.219 12c0 6.196-5.022 11.219-11.219 11.219C5.803 23.219.781 18.196.781 12S5.804.78 12 .78zm-.678.63c-.33.014-.66.042-.992.078l-.107 2.944a9.95 9.95 0 0 1 .71-.094l.07-1.988-.013-.137.043.13.664 1.489h.606l.664-1.488.04-.131-.01.137.07 1.988c.232.022.473.054.71.094l-.109-2.944a14.746 14.746 0 0 0-.992-.078l-.653 1.625-.023.12-.023-.12-.655-1.625zm6.696 1.824l-1.543 2.428c.195.15.452.371.617.522l1.453-.754.092-.069-.069.094-.752 1.453c.163.175.398.458.53.63l2.43-1.544a16.135 16.135 0 0 0-.46-.568L18.777 6.44l-.105.092.078-.115.68-1.356-.48-.48-1.356.68-.115.078.091-.106 1.018-1.539c-.18-.152-.351-.291-.57-.46zM5.5 3.785c-.36.037-.638.283-1.393 1.125a18.97 18.97 0 0 0-.757.914l2.074 1.967c.687-.76.966-1.042 1.508-1.613.383-.405.6-.87.216-1.317-.208-.242-.558-.295-.85-.175l-.028.01.01-.026a.7.7 0 0 0-.243-.734.724.724 0 0 0-.537-.15zm.006.615c.136-.037.277.06.308.2.032.14-.056.272-.154.382-.22.25-1.031 1.098-1.031 1.098l-.402-.383c.417-.51.861-.974 1.062-1.158a.55.55 0 0 1 .217-.139zM12 4.883a7.114 7.114 0 0 0-7.08 6.388v.002a7.122 7.122 0 0 0 8.516 7.697 7.112 7.112 0 0 0 5.68-6.97A7.122 7.122 0 0 0 12 4.885v-.002zm-5.537.242c.047 0 .096.013.14.043.088.059.128.16.106.26-.026.119-.125.231-.205.318l-1.045 1.12-.42-.4s.787-.832 1.045-1.099c.102-.106.168-.17.238-.205a.331.331 0 0 1 .14-.037zM12 5.818A6.175 6.175 0 0 1 18.182 12H12v6.182A6.175 6.175 0 0 1 5.818 12H12V5.818Z"], ["Audi", "M19.848,7.848c-0.992,0-1.902,0.348-2.616,0.928c-0.714-0.58-1.624-0.928-2.616-0.928 c-0.992,0-1.902,0.348-2.616,0.928c-0.714-0.58-1.624-0.928-2.616-0.928c-0.992,0-1.902,0.348-2.616,0.928 c-0.714-0.58-1.624-0.928-2.616-0.928C1.859,7.848,0,9.707,0,12s1.859,4.152,4.152,4.152c0.992,0,1.902-0.348,2.616-0.928 c0.714,0.58,1.624,0.928,2.616,0.928c0.992,0,1.902-0.348,2.616-0.928c0.714,0.58,1.624,0.928,2.616,0.928 c0.992,0,1.902-0.348,2.616-0.928c0.714,0.58,1.624,0.928,2.616,0.928C22.141,16.152,24,14.293,24,12S22.141,7.848,19.848,7.848z M17.232,13.866c-0.376-0.526-0.598-1.17-0.598-1.866c0-0.696,0.222-1.34,0.598-1.866c0.376,0.526,0.598,1.17,0.598,1.866 C17.83,12.696,17.608,13.34,17.232,13.866z M12,13.866c-0.376-0.526-0.598-1.17-0.598-1.866c0-0.696,0.222-1.34,0.598-1.866 c0.376,0.526,0.598,1.17,0.598,1.866C12.598,12.696,12.376,13.34,12,13.866z M6.768,13.866C6.392,13.34,6.17,12.696,6.17,12 c0-0.696,0.222-1.34,0.598-1.866C7.144,10.66,7.366,11.304,7.366,12C7.366,12.696,7.144,13.34,6.768,13.866z M0.938,12 c0-1.775,1.439-3.214,3.214-3.214c0.736,0,1.414,0.248,1.956,0.665C5.56,10.154,5.232,11.039,5.232,12 c0,0.961,0.328,1.846,0.876,2.549c-0.542,0.416-1.22,0.665-1.956,0.665C2.377,15.214,0.938,13.775,0.938,12z M7.428,14.549 C7.976,13.846,8.304,12.961,8.304,12c0-0.961-0.328-1.846-0.876-2.549c0.542-0.416,1.22-0.665,1.956-0.665 c0.736,0,1.414,0.248,1.956,0.665c-0.549,0.704-0.876,1.588-0.876,2.549c0,0.961,0.328,1.846,0.876,2.549 c-0.542,0.416-1.22,0.665-1.956,0.665C8.648,15.214,7.97,14.966,7.428,14.549z M12.66,14.549c0.549-0.704,0.876-1.588,0.876-2.549 c0-0.961-0.328-1.846-0.876-2.55c0.542-0.416,1.22-0.665,1.956-0.665s1.414,0.248,1.956,0.665 c-0.549,0.704-0.876,1.588-0.876,2.549c0,0.961,0.328,1.846,0.876,2.549c-0.542,0.416-1.22,0.665-1.956,0.665 C13.88,15.214,13.202,14.966,12.66,14.549z M19.848,15.214c-0.736,0-1.414-0.248-1.956-0.665c0.548-0.704,0.876-1.588,0.876-2.549 c0-0.961-0.328-1.846-0.876-2.549c0.542-0.416,1.22-0.665,1.956-0.665c1.775,0,3.214,1.439,3.214,3.214 S21.623,15.214,19.848,15.214z"], ["Volkswagen", "M12 0C5.36 0 0 5.36 0 12S5.36 24 12 24 24 18.64 24 12 18.64 0 12 0M12 1.41C13.2 1.41 14.36 1.63 15.43 2L12.13 9.13C12.09 9.17 12.09 9.26 12 9.26S11.91 9.17 11.87 9.13L8.57 2C9.64 1.63 10.8 1.42 12 1.42M6.9 2.74L10.72 10.97C10.8 11.14 10.89 11.19 11 11.19H13C13.12 11.19 13.2 11.14 13.29 10.97L17.06 2.74C18.64 3.64 20 4.93 20.96 6.47L15.6 16.84C15.56 16.93 15.5 16.97 15.47 16.97C15.39 16.97 15.39 16.89 15.34 16.84L13.29 12.3C13.2 12.13 13.12 12.09 13 12.09H11C10.89 12.09 10.8 12.13 10.71 12.3L8.66 16.84C8.61 16.89 8.62 16.97 8.53 16.97C8.44 16.97 8.44 16.89 8.4 16.84L3 6.47C3.94 4.93 5.32 3.64 6.9 2.74M2.06 8.53L8.23 20.53C8.31 20.7 8.4 20.83 8.62 20.83C8.83 20.83 8.91 20.7 9 20.53L11.87 14.14C11.91 14.06 11.96 14 12 14C12.09 14 12.09 14.1 12.13 14.14L15.04 20.53C15.13 20.7 15.21 20.83 15.43 20.83C15.64 20.83 15.73 20.7 15.81 20.53L22 8.53C22.37 9.6 22.59 10.76 22.59 12C22.54 17.79 17.79 22.59 12 22.59C6.21 22.59 1.46 17.79 1.46 12C1.46 10.8 1.67 9.65 2.06 8.53Z"], ["Toyota", "M12 3.848C5.223 3.848 0 7.298 0 12c0 4.702 5.224 8.152 12 8.152S24 16.702 24 12c0-4.702-5.223-8.152-12-8.152zm7.334 3.839c0 1.08-1.725 1.913-4.488 2.246-.26-2.58-1.005-4.279-1.963-4.913 2.948.184 6.45 1.227 6.45 2.667zM12 16.401c-.96 0-1.746-1.5-1.808-4.389.577.047 1.18.072 1.808.072.628 0 1.23-.025 1.807-.072-.061 2.89-.847 4.389-1.807 4.389zm0-6.308c-.59 0-1.155-.019-1.69-.054.261-1.728.92-3.15 1.69-3.15.77 0 1.428 1.422 1.689 3.15-.535.034-1.099.054-1.689.054zm-.882-5.075c-.956.633-1.706 2.333-1.964 4.915C6.391 9.6 4.665 8.767 4.665 7.687c0-1.44 3.504-2.49 6.453-2.669zM2.037 11.68a5.265 5.265 0 011.048-3.164c.27 1.547 2.522 2.881 5.972 3.37V12c0 3.772.879 6.203 2.087 6.97-5.107-.321-9.107-3.48-9.107-7.29zm10.823 7.29c1.207-.767 2.087-3.198 2.087-6.97v-.115c3.447-.488 5.704-1.826 5.972-3.37a5.26 5.26 0 011.049 3.165c-.004 3.81-4.008 6.969-9.109 7.29z"], ["Hyundai", "M12 18.1622c-6.6275 0-12-2.7586-12-6.163 0-3.4028 5.3725-6.1614 12-6.1614 6.6278 0 12 2.7586 12 6.1614 0 3.4044-5.3722 6.163-12 6.163zM7.6023 7.17C3.701 7.9784.973 9.8302.973 11.9844c0 1.1929.8382 2.2932 2.248 3.1757.1174.0724.1941.0862.251.0826.1019-.006.1593-.0698.201-.146.028-.0485.0631-.1225.0972-.1968.4601-1.0834 2.0776-4.8333 4.2023-7.3758a1.1775 1.1775 0 0 0 .1048-.1461c.046-.084.0356-.1513.0006-.192-.0593-.0647-.2247-.065-.4756-.016zM9.742 8.8995c-1.1728 2.8492 1.0473 2.4961 1.6478 2.3637 1.0203-.2258 1.9944-.6128 2.7746-.925 2.2216-.8887 3.4012-1.7804 3.7925-2.123a1.9839 1.9839 0 0 0 .1076-.0988c.0557-.058.0976-.1192.0976-.2002 0-.0936-.081-.1687-.2374-.2231-.012-.0049-.0517-.021-.0641-.025-1.698-.5415-3.724-.8563-5.9016-.8563-.0168 0-.0586-.0022-.1169 0-.2608.0078-.5509.0664-.787.1888-.7777.4049-1.1163 1.4235-1.313 1.899zm10.5851.0037c-.0268.0487-.0612.1224-.0962.1974-.4599 1.0826-2.0774 4.831-4.2018 7.3733-.0515.063-.0796.1031-.1042.1467-.0492.0846-.0388.1535 0 .1935.0572.0641.2235.0654.474.0157 3.8998-.81 6.628-2.6606 6.628-4.8149 0-1.1925-.836-2.2928-2.2472-3.1745-.1161-.073-.1934-.0871-.25-.083-.1028.0067-.16.0699-.2026.1458zM14.258 15.099c1.173-2.849-1.0483-2.494-1.6467-2.3622-1.0218.225-1.996.613-2.7757.924-2.2226.8883-3.4017 1.782-3.7944 2.1234-.0468.0428-.0833.0742-.1066.0995-.0564.0573-.0967.1178-.0967.2007 0 .0923.08.1688.2362.2229.012.0048.0511.0213.0657.0255 1.696.54 3.722.8557 5.9.8557.0177 0 .0592.0016.1178 0 .2609-.0081.5522-.0677.7871-.1888.7781-.4052 1.1169-1.4234 1.3133-1.9007z"], ["Renault", "M17.463 11.99l-4.097-7.692-.924 1.707 3.213 5.985-5.483 10.283L4.69 11.99 11.096 0H9.27L2.882 11.99 9.269 24h1.807zm3.655 0L14.711 0h-1.807L6.517 11.99l4.117 7.712.904-1.707-3.193-6.005 5.463-10.263L19.29 11.99 12.904 24h1.807Z"], ["Fiat", "M21.175 6.25c.489 1.148.726 2.442.726 3.956 0 .818-.068 1.69-.206 2.666-.286 2.01-1.048 4.11-1.75 5.494-.114.223-.205.371-.388.533-.32.282-.602.352-.706.291-.084-.05-.131-.302-.114-.673.014-.316.089-.55.204-.924a36.261 36.261 0 0 0 1.2-5.416c.385-2.664.37-5.06-.201-6.52a2.224 2.224 0 0 0-.22-.427c-.062-.09-.106-.136-.106-.136-1.181-1.183-4.37-1.776-7.56-1.776-3.19 0-6.378.593-7.558 1.776 0 0-.045.045-.106.136a2.122 2.122 0 0 0-.221.426c-.572 1.46-.586 3.857-.201 6.521.26 1.807.672 3.72 1.227 5.504.096.307.158.516.173.84.016.369-.03.62-.114.67-.104.06-.389-.01-.71-.295-.23-.205-.345-.405-.49-.701-.68-1.385-1.393-3.397-1.667-5.323a18.884 18.884 0 0 1-.206-2.666c0-1.514.238-2.807.726-3.954.367-.86.983-1.58 1.782-2.083a13.892 13.892 0 0 1 6.526-2.122 13.9 13.9 0 0 1 .815-.026h.02c.274 0 .548.01.818.026 2.282.138 4.539.873 6.525 2.122a4.583 4.583 0 0 1 1.782 2.082zm-4.763 14.526c-.088.019-.361.083-.632.157-.243.067-.483.12-.597.143a16.51 16.51 0 0 1-3.115.285h-.028c-1.117 0-2.177-.103-3.114-.285a9.23 9.23 0 0 1-.56-.133 14.987 14.987 0 0 0-.604-.148c-.418-.095-.796-.163-.817-.083-.025.093.162.288.401.472.056.042.195.14.357.22.15.073.32.128.386.15 1.098.355 2.346.502 3.941.502h.022c1.563 0 2.794-.142 3.877-.483.371-.117.59-.211.853-.42.22-.174.385-.353.361-.44-.02-.075-.348-.021-.731.063zm-2.508-10.313c-.145-.81-.32-1.432-.518-1.85l-.002-.004h-.021l-.682-.006h-.01l-.027 2.998h1.426l-.001-.01c0-.005-.056-.522-.165-1.128zm5.76 1.687c-.322 2.228-.88 4.623-1.66 6.701-.13.35-.248.48-.53.7a6.23 6.23 0 0 1-2.431 1.028c-.897.175-1.908.272-2.974.272h-.029a15.66 15.66 0 0 1-2.973-.272 6.23 6.23 0 0 1-2.433-1.028c-.282-.22-.399-.35-.527-.7-.782-2.078-1.34-4.473-1.661-6.701-.373-2.577-.35-4.847.18-6.202.067-.17.138-.292.19-.369.046-.065.078-.1.078-.1 1.068-1.07 4.06-1.652 7.16-1.652 3.101 0 6.093.582 7.16 1.653 0 0 .032.033.078.1.052.076.124.197.19.368.531 1.355.554 3.625.182 6.202zM8.904 7.565L6.222 7.55l.267 9.337 1.122.012-.016-4.25h1.014v-1.097H7.595V8.66h1.31V7.564zm1.876-.02l-1.365.003.181 9.35h1.157l.027-9.352zm3.448.014h-2.732l.108 9.334h1.092l.009-4.222h1.418l.002.007c.128.797.138 4.171.138 4.205v.015h1.063l.009-.479c.048-2.42.13-6.469-1.107-8.86zm4.32-.013l-3.344.013v1.077h.998v.01l-.042 8.252h1.132l.275-8.262h.981v-1.09zM23.975 12c0 6.617-5.372 12-11.976 12C5.397 24 .025 18.617.025 12S5.397 0 12 0c6.604 0 11.976 5.383 11.976 12zm-.33-.008C23.64 5.561 18.418.33 11.998.33 5.642.33.46 5.463.358 11.811a1.71 1.71 0 0 1 .684-.78c.655-.388.834-1.385.893-1.981l.012-.062c-.039.395-.07.79-.07 1.218 0 .832.07 1.718.21 2.708.412 2.9 1.813 6.007 2.637 6.958l.046.05.192.202.007.006c2.01 1.647 3.857 2.23 7.061 2.23h.022c3.203 0 5.05-.583 7.06-2.23l.009-.006.185-.197.052-.056c.826-.954 2.226-4.057 2.638-6.957.14-.99.209-1.876.209-2.708 0-.454-.021-.89-.064-1.309l.006.006c.06.597.379 2.141.995 2.586.21.152.375.317.503.503z"]];
const WF=['M-138.0,-61.0 L-133.7,-53.8 L-128.8,-47.5 L-123.6,-41.5 L-118.3,-35.9 L-112.9,-30.7 L-107.4,-25.7 L-101.7,-21.2 L-96.0,-16.9 L-90.1,-13.0 L-84.2,-9.4 L-78.1,-6.2 L-72.0,-3.3 L-65.7,-0.8 L-59.4,1.3 L-53.0,3.2 L-46.6,4.6 L-40.1,5.7 L-33.5,6.4 L-32.5,-4.4 L-38.6,-5.1 L-44.5,-6.1 L-50.5,-7.4 L-56.3,-8.9 L-62.2,-10.8 L-68.0,-12.9 L-73.8,-15.3 L-79.6,-18.0 L-85.4,-21.0 L-91.1,-24.3 L-96.9,-27.9 L-102.6,-31.8 L-108.4,-36.0 L-114.1,-40.6 L-119.9,-45.4 L-125.7,-50.5 L-131.5,-55.8 L-138.0,-61.0 Z', 'M-126.0,-33.0 L-122.0,-27.2 L-117.4,-22.1 L-112.6,-17.4 L-107.7,-13.1 L-102.7,-9.0 L-97.6,-5.3 L-92.4,-1.9 L-87.1,1.2 L-81.7,4.0 L-76.2,6.5 L-70.7,8.7 L-65.0,10.6 L-59.3,12.1 L-53.5,13.3 L-47.7,14.2 L-41.8,14.7 L-35.8,15.0 L-29.8,14.9 L-30.2,5.1 L-35.7,5.2 L-41.1,5.0 L-46.6,4.5 L-51.9,3.8 L-57.2,2.9 L-62.5,1.7 L-67.8,0.2 L-73.1,-1.6 L-78.3,-3.5 L-83.5,-5.8 L-88.7,-8.3 L-93.9,-11.1 L-99.1,-14.2 L-104.4,-17.6 L-109.6,-21.2 L-114.8,-25.0 L-120.2,-29.1 L-126.0,-33.0 Z', 'M-110.0,-10.0 L-106.3,-5.4 L-102.1,-1.5 L-97.8,2.0 L-93.4,5.3 L-88.9,8.3 L-84.4,11.1 L-79.8,13.5 L-75.2,15.8 L-70.5,17.7 L-65.7,19.4 L-60.9,20.9 L-56.1,22.0 L-51.2,22.9 L-46.3,23.5 L-41.4,23.9 L-36.5,24.0 L-31.5,23.8 L-26.5,23.3 L-27.5,14.7 L-32.1,15.1 L-36.6,15.3 L-41.1,15.3 L-45.6,15.1 L-50.1,14.6 L-54.6,14.0 L-59.1,13.1 L-63.5,12.1 L-68.0,10.8 L-72.5,9.3 L-77.1,7.6 L-81.6,5.6 L-86.2,3.5 L-90.8,1.1 L-95.4,-1.5 L-100.1,-4.3 L-104.8,-7.3 L-110.0,-10.0 Z'];
const VV='M-37,-1 L-22,-1 L0,40 L22,-1 L37,-1 L0,62 Z';
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),seg=(t,a,d)=>cl((t-a)/d),
 eo=x=>x===1?1:1-Math.pow(2,-10*x),eio=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,ei=x=>x*x*x,lerp=(a,b,k)=>a+(b-a)*k;
let stop=true,tok=0,T=null,ready=null;
const MOVE=380,HOLD=400,STEP=MOVE+HOLD,A0=450,N=B.length,LAST=A0+(N-1)*STEP,CV=LAST+180,CVD=750,EM=1e9,
 W0=CV+CVD-100,TR1=W0+1400,RIM0=TR1+150,EYE0=RIM0+550,BL=EYE0+1100,EYEOUT=BL+480,O0=EYEOUT+150,O1=O0+650,GK0=O1+150,WG0=GK0+600,
 P0=WG0+850,P1=P0+2100,U0=P1+250,U1=U0+900,SUB0=U0+300,LIFT=U1+700,END=LIFT+650;

// ---- sound: synthesized in the browser (no files). whooshes as logos swing past, a low rumble for the final emblem.
const SND={ctx:null,out:null,noise:null,muted:false};
try{SND.muted=localStorage.getItem('gk-snd')==='0'}catch(e){}
const actx=()=>{if(SND.ctx)return SND.ctx;const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
 const c=new C(),comp=c.createDynamicsCompressor(),g=c.createGain();comp.threshold.value=-14;comp.ratio.value=3;g.gain.value=1.6;comp.connect(g);g.connect(c.destination);
 const len=c.sampleRate*2,b=c.createBuffer(1,len,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=Math.random()*2-1;
 SND.ctx=c;SND.out=comp;SND.noise=b;return c};
const live=()=>{const c=SND.ctx;return c&&c.state==='running'&&!SND.muted};
const noiseSrc=(c)=>{const n=c.createBufferSource();n.buffer=SND.noise;n.loop=true;n.loopStart=Math.random();return n};
const whoosh=(dur=.5,lvl=.5,lo=500,hi=3200,pan=true)=>{if(!live())return;const c=SND.ctx,t=c.currentTime;
 const n=noiseSrc(c),bp=c.createBiquadFilter(),g=c.createGain();bp.type='bandpass';bp.Q.value=.8;
 bp.frequency.setValueAtTime(lo,t);bp.frequency.exponentialRampToValueAtTime(hi,t+dur*.45);bp.frequency.exponentialRampToValueAtTime(lo*1.4,t+dur);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(lvl,t+dur*.4);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
 let node=g;if(pan&&c.createStereoPanner){const p=c.createStereoPanner();p.pan.setValueAtTime(.7,t);p.pan.linearRampToValueAtTime(-.7,t+dur);g.connect(p);node=p}
 n.connect(bp);bp.connect(g);node.connect(SND.out);n.start(t);n.stop(t+dur+.05)};
const rumble=()=>{if(!live())return;const c=SND.ctx,t=c.currentTime,D=1.6;
 // filtered noise swell
 const n=noiseSrc(c),lp=c.createBiquadFilter(),g=c.createGain();lp.type='lowpass';lp.frequency.setValueAtTime(300,t);lp.frequency.exponentialRampToValueAtTime(1400,t+.2);lp.frequency.exponentialRampToValueAtTime(160,t+D);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.9,t+.15);g.gain.exponentialRampToValueAtTime(.0001,t+D);n.connect(lp);lp.connect(g);g.connect(SND.out);n.start(t);n.stop(t+D+.05);
 // sub drop
 const o=c.createOscillator(),og=c.createGain();o.type='triangle';o.frequency.setValueAtTime(190,t);o.frequency.exponentialRampToValueAtTime(55,t+.9);
 og.gain.setValueAtTime(.0001,t);og.gain.exponentialRampToValueAtTime(.7,t+.03);og.gain.exponentialRampToValueAtTime(.0001,t+1.2);o.connect(og);og.connect(SND.out);o.start(t);o.stop(t+1.25);
 // airy tail
 setTimeout(()=>whoosh(.9,.22,400,1600,false),60)};
const blip=(f=900,d=.06,lvl=.2)=>{if(!live())return;const c=SND.ctx,t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.type='sine';
 o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.55,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(lvl,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d+.05);
 o.connect(g);g.connect(SND.out);o.start(t);o.stop(t+d+.08)};
const roll=(D=1.4)=>{if(!live())return;const c=SND.ctx,t=c.currentTime,n=noiseSrc(c),lp=c.createBiquadFilter(),g=c.createGain(),lfo=c.createOscillator(),lg=c.createGain();
 lp.type='lowpass';lp.frequency.setValueAtTime(900,t);lp.frequency.exponentialRampToValueAtTime(220,t+D);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.55,t+.12);g.gain.setValueAtTime(.55,t+D*.6);g.gain.exponentialRampToValueAtTime(.0001,t+D);
 lfo.frequency.setValueAtTime(16,t);lfo.frequency.exponentialRampToValueAtTime(2.5,t+D);lg.gain.value=.22;lfo.connect(lg);lg.connect(g.gain);
 n.connect(lp);lp.connect(g);g.connect(SND.out);n.start(t);lfo.start(t);n.stop(t+D+.05);lfo.stop(t+D+.05)};
const engine=(D=2,f0=55,f1=120,lvl=.35)=>{if(!live())return;const c=SND.ctx,t=c.currentTime,o=c.createOscillator(),o2=c.createOscillator(),lp=c.createBiquadFilter(),g=c.createGain();
 o.type='sawtooth';o2.type='square';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+D*.65);o2.frequency.setValueAtTime(f0/2,t);o2.frequency.exponentialRampToValueAtTime(f1/2,t+D*.65);
 lp.type='lowpass';lp.frequency.setValueAtTime(420,t);lp.frequency.exponentialRampToValueAtTime(1100,t+D*.6);lp.Q.value=2;
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(lvl,t+.18);g.gain.setValueAtTime(lvl,t+D*.7);g.gain.exponentialRampToValueAtTime(.0001,t+D);
 o.connect(lp);o2.connect(lp);lp.connect(g);g.connect(SND.out);o.start(t);o2.start(t);o.stop(t+D+.05);o2.stop(t+D+.05)};
const sndBtn=()=>{const b=$('isnd');if(!b)return;const on=live();b.setAttribute('aria-pressed',on);b.querySelector('span').textContent=on?'Sesi kapat':'Sesi aç';b.classList.toggle('off',!on)};
const sndToggle=()=>{const c=actx();if(!c)return;
 if(c.state!=='running'||SND.muted){SND.muted=false;c.resume().then(sndBtn,sndBtn)}else{SND.muted=true;sndBtn()}
 try{localStorage.setItem('gk-snd',SND.muted?'0':'1')}catch(e){}sndBtn()};
const end=()=>{stop=true;try{sessionStorage.setItem('gk-intro','1')}catch(e){}H.classList.remove('intro');if(T)T.r.setAnimationLoop(null)};

// ---- 2D finale on black: a wheel rolls in, its rim drops out, an eye blinks inside the tyre,
// the tyre becomes the Ö of GÖK, G and K slide in, the wings open, a car tows AUTO into place.
const NS='http://www.w3.org/2000/svg',GB=-95,AB=225,TY=40,RL=150,CS=1.4;
const bko=(p,s=1.70158)=>1+(s+1)*Math.pow(p-1,3)+s*Math.pow(p-1,2);
const bnc=x=>{const n=7.5625,d=2.75;if(x<1/d)return n*x*x;if(x<2/d)return n*(x-=1.5/d)*x+.75;if(x<2.5/d)return n*(x-=2.25/d)*x+.9375;return n*(x-=2.625/d)*x+.984375};
const WS={};
const tf=(e,s)=>e.setAttribute('transform',s),op=(e,v)=>e.setAttribute('opacity',v<=0?0:v>=1?1:v.toFixed(3));
function buildW(){
 const r2=(a,r)=>[(Math.cos(a)*r).toFixed(1),(Math.sin(a)*r).toFixed(1)];let win='',lug='',spk='';
 for(let k=0;k<5;k++){const c=(k*72-90+36)*Math.PI/180,w=23*Math.PI/180,a0=c-w,a1=c+w,[p,q]=r2(a0,31),[u,v]=r2(a0,71),[x,y]=r2(a1,71),[m,n]=r2(a1,31);
  win+=`<path d="M${p},${q}L${u},${v}A71,71 0 0 1 ${x},${y}L${m},${n}A31,31 0 0 0 ${p},${q}Z"/>`;
  const [lx,ly]=r2((k*72-90)*Math.PI/180,14);lug+=`<circle cx="${lx}" cy="${ly}" r="3.4"/>`}
 for(let k=0;k<24;k++){const a=k*15*Math.PI/180,[x1,y1]=r2(a,108),[x2,y2]=r2(a,119);spk+=`M${x1},${y1}L${x2},${y2}`}
 const fe=WF.map(d=>`<path d="${d}"/>`).join(''),eye='M-62,0Q0,-50 62,0Q0,50 -62,0Z',tx='font-family:Archivo,sans-serif;font-weight:800;font-size:150px;font-stretch:125%';
 I.insertAdjacentHTML('beforeend',`<svg id="iw" xmlns="${NS}" aria-hidden="true" opacity="0">
<defs>
 <radialGradient id="w-rim" cx=".38" cy=".32" r=".85"><stop offset="0" stop-color="#f8fafc"/><stop offset=".5" stop-color="#a7b0bc"/><stop offset="1" stop-color="#3f4854"/></radialGradient>
 <linearGradient id="w-wing" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f87171"/><stop offset=".55" stop-color="#dc2626"/><stop offset="1" stop-color="#7f1d1d"/></linearGradient>
 <linearGradient id="w-txt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#e6ebf1"/><stop offset="1" stop-color="#aeb9c6"/></linearGradient>
 <radialGradient id="w-iris"><stop offset="0" stop-color="#fecaca"/><stop offset=".35" stop-color="#ef4444"/><stop offset="1" stop-color="#450a0a"/></radialGradient>
 <linearGradient id="w-beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <clipPath id="w-eyc"><path d="${eye}"/></clipPath>
 <filter id="w-glow" x="-40%" y="-60%" width="180%" height="220%"><feDropShadow dx="0" dy="0" stdDeviation="9" flood-color="#ef4444" flood-opacity=".6"/></filter>
</defs>
<text id="wmt" style="${tx}" visibility="hidden">GÖK</text>
<path id="wroad" d="" stroke="rgba(148,163,184,.3)" stroke-width="2" stroke-dasharray="18 14" stroke-linecap="round" opacity="0"/>
<g id="wtire" opacity="0"><g id="wrot">
 <circle r="104" fill="none" stroke="#262b33" stroke-width="31"/>
 <path d="${spk}" stroke="#3b424c" stroke-width="5" stroke-linecap="round"/>
 <circle r="119.5" fill="none" stroke="#5b6573" stroke-width="2"/><circle r="88.5" fill="none" stroke="#5b6573" stroke-width="2"/>
 <path d="M-84,-74A112,112 0 0 1 40,-105" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="4" stroke-linecap="round"/>
 <g id="wrim"><circle r="86" fill="url(#w-rim)"/><circle r="86" fill="none" stroke="#e2e8f0" stroke-width="2.5"/><circle r="76" fill="none" stroke="rgba(15,23,42,.35)" stroke-width="2"/>
  <g fill="#0b0e13" stroke="#0b0e13" stroke-width="5" stroke-linejoin="round">${win}</g>
  <circle r="23" fill="#e5e7eb" stroke="#94a3b8" stroke-width="2"/><g fill="#64748b">${lug}</g><circle r="8" fill="#dc2626"/></g>
</g></g>
<circle id="wpop" r="20" fill="none" stroke="#fff" stroke-width="3" opacity="0"/>
<g id="weye" opacity="0"><g id="weys">
 <path d="${eye}" fill="#f8fafc"/>
 <g clip-path="url(#w-eyc)"><g id="wiris"><circle r="26" fill="url(#w-iris)"/><circle r="11.5" fill="#050505"/><circle cx="-8" cy="-9" r="5.5" fill="#fff" opacity=".9"/></g></g>
 <path d="${eye}" fill="none" stroke="#cbd5e1" stroke-width="3"/>
</g></g>
<ellipse id="wring" fill="none" opacity="0"/>
<text id="wO" style="${tx}" fill="url(#w-txt)" opacity="0">O</text>
<rect id="wd1" fill="#fff" opacity="0"/><rect id="wd2" fill="#fff" opacity="0"/>
<text id="wG" style="${tx}" fill="url(#w-txt)" opacity="0">G</text><text id="wK" style="${tx}" fill="url(#w-txt)" opacity="0">K</text>
<g id="wwing" opacity="0" transform="scale(1.15)">
 <g filter="url(#w-glow)" fill="url(#w-wing)"><g id="wl">${fe}</g><g transform="scale(-1,1)"><g id="wr">${fe}</g></g><path id="wv" d="${VV}"/></g>
 <g id="wgl" fill="#fff" opacity="0">${fe}<g transform="scale(-1,1)">${fe}</g><path d="${VV}"/></g>
</g>
<text id="wA" y="${AB}" text-anchor="middle" style="font-family:Tinos,'Times New Roman',serif;font-style:italic;font-weight:700;font-size:172px" fill="url(#w-txt)" opacity="0">AUTO</text>
<path id="wrope" fill="none" stroke="#d9b779" stroke-width="5" stroke-linecap="round" opacity="0"/>
<path id="wrope2" fill="none" stroke="#7c5a2c" stroke-width="5" stroke-dasharray="2 7" stroke-linecap="round" opacity="0"/>
<circle id="wknot" r="6" fill="#c9a465" opacity="0"/>
<g id="wcar" opacity="0"><g id="wbody">
 <path d="M205 47 L330 30 L330 70 Z" fill="url(#w-beam)" opacity=".5"/>
 <path d="M66 66H58q-6 0-6-6V46q0-5 3-8l13-16q3-5 10-5h46q8 0 15 6l21 17 28 4q14 2 16 10l1 6q0 6-6 6h-6M94 66h72" fill="#111827" stroke="#e2e8f0" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/>
 <path d="M60 40l10-15q2-3 6-3h28v18zM110 22h14q6 0 11 5l15 13h-40z" fill="rgba(148,163,184,.22)" stroke="#cbd5e1" stroke-width="2" stroke-linejoin="round"/>
 <path d="M52 50h152" stroke="#dc2626" stroke-width="2.4"/>
 <rect x="51" y="40" width="4" height="8" rx="1.5" fill="#ef4444"/><rect x="199" y="50" width="6" height="4" rx="2" fill="#f8fafc"/>
 <path d="M52 58h-5" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
</g>
 <g id="wh1"><circle cx="80" cy="66" r="12.5" fill="#0f172a" stroke="#cbd5e1" stroke-width="3.2"/><circle cx="80" cy="66" r="6" fill="none" stroke="#94a3b8" stroke-width="1.6"/><path d="M80 60v12M74 66h12" stroke="#94a3b8" stroke-width="1.4"/></g>
 <g id="wh2"><circle cx="180" cy="66" r="12.5" fill="#0f172a" stroke="#cbd5e1" stroke-width="3.2"/><circle cx="180" cy="66" r="6" fill="none" stroke="#94a3b8" stroke-width="1.6"/><path d="M180 60v12M174 66h12" stroke="#94a3b8" stroke-width="1.4"/></g>
</g>
<g id="wsub" opacity="0"><path d="M-128 ${AB+48}h40M88 ${AB+48}h40" stroke="#dc2626" stroke-width="2.4"/><text x="0" y="${AB+55}" text-anchor="middle" style="font-family:Inter,sans-serif;font-weight:600;font-size:20px;letter-spacing:.3em" fill="#94a3b8">OSMANİYE</text></g>
</svg>`);
 WS.svg=$('iw');for(const k of['wroad','wtire','wrot','wrim','wpop','weye','weys','wiris','wring','wO','wd1','wd2','wG','wK','wwing','wl','wr','wv','wgl','wA','wrope','wrope2','wknot','wcar','wbody','wh1','wh2','wsub'])WS[k]=$(k);
 WS.fe=[...WS.wl.children,...WS.wr.children];
}
function measureW(){
 const mt=$('wmt'),L=mt.getComputedTextLength(),x0=-L/2,s=[0,1,2].map(i=>mt.getStartPositionOfChar(i).x),ex=mt.getExtentOfChar(1).width;
 [['wG',0],['wO',1],['wK',2]].forEach(([id,i])=>{WS[id].setAttribute('x',x0+s[i]);WS[id].setAttribute('y',GB)});
 // ink box of the O, measured on a canvas with the same font
 const cv=document.createElement('canvas');cv.width=400;cv.height=320;const c=cv.getContext('2d');
 c.font='800 150px Archivo';if('fontStretch' in c)c.fontStretch='expanded';
 const kx=(c.measureText('GÖK').width||L)?L/c.measureText('GÖK').width:1,m=c.measureText('O'),mu=c.measureText('Ö');
 const left=m.actualBoundingBoxLeft*kx,right=m.actualBoundingBoxRight*kx,asc=m.actualBoundingBoxAscent,des=m.actualBoundingBoxDescent;
 c.fillStyle='#000';c.fillText('O',50,250);const row=Math.round(250-(asc-des)/2),d=c.getImageData(0,row,400,1).data;let a=-1,b=-1;
 for(let x=0;x<400;x++){const on=d[x*4+3]>127;if(on&&a<0)a=x;if(!on&&a>=0){b=x;break}}
 const th=(a>=0&&b>a?b-a:22)*kx;
 Object.assign(WS,{oCx:x0+s[1]+(right-left)/2,oCy:GB-(asc-des)/2,rx:(left+right)/2,ry:(asc+des)/2,th:th||22,ex});
 const dt=mu.actualBoundingBoxAscent>asc+10?mu.actualBoundingBoxAscent:asc+36,ds=Math.max(16,th*.95);
 WS.dot={y:GB-dt,s:ds,dx:WS.rx*.42};
 WS.aw=$('wA').getComputedTextLength();
}
function fitW(){
 const W=innerWidth,H=innerHeight,sc=Math.min(W/600,H/620,.82),vw=W/sc,vh=H/sc;
 WS.svg.setAttribute('viewBox',`${-vw/2} ${TY-vh/2} ${vw} ${vh}`);WS.left=-vw/2;WS.right=vw/2;
 WS.wroad.setAttribute('d',`M${-vw/2} ${AB+4}H${vw/2}`);
 WS.xs=WS.left-WS.aw/2-RL-260;
}
const mixc=(a,b,k)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*k)).join(',')})`;
function drawW(t){
 const g=WS;if(!g.svg)return;op(g.svg,t>=W0?1:0);if(t<W0)return;
 // 1. wheel rolls in and settles
 const pr=seg(t,W0,TR1-W0),x=lerp(g.left-140,0,bko(pr,.9));
 op(g.wtire,t<O0?1:0);tf(g.wtire,`translate(${x.toFixed(1)},${TY})`);tf(g.wrot,`rotate(${(x/119*57.3).toFixed(1)})`);
 // 2. rim drops out
 const q=seg(t,RIM0,450);tf(g.wrim,`rotate(${(q*220).toFixed(1)}) scale(${(1-eio(q)).toFixed(3)})`);op(g.wrim,1-q*q);
 op(g.wpop,q>0&&q<1?.7*(1-q):0);g.wpop.setAttribute('r',lerp(20,96,eo(q)).toFixed(1));tf(g.wpop,`translate(0,${TY})`);
 // 3. eye opens, looks around, blinks, closes
 const pe=eo(seg(t,EYE0,300)),bk=t<BL+110?seg(t,BL,110):1-seg(t,BL+110,170),out=eio(seg(t,EYEOUT,220));
 op(g.weye,t>=EYE0&&t<EYEOUT+230?1:0);
 const sy=Math.max(.03,pe*(1-.97*bk)*(1-out)),es=.55+.45*pe;tf(g.weye,`translate(0,${TY})`);tf(g.weys,`scale(${es.toFixed(3)},${(es*sy).toFixed(3)})`);
 const lt=t-EYE0-320,lx=lt>0&&t<BL-60?Math.sin(lt/720*Math.PI*2)*17*Math.min(1,lt/200):0,ly=lt>0&&t<BL-60?Math.sin(lt/720*Math.PI*4)*3:0;tf(g.wiris,`translate(${lx.toFixed(1)},${ly.toFixed(1)})`);
 // 4. the tyre ring becomes the O, dots drop on, G and K slide in
 const po=eio(seg(t,O0,O1-O0)),fx=seg(t,O1-150,200);
 if(t>=O0){const e=g.wring;e.setAttribute('cx',lerp(0,g.oCx,po));e.setAttribute('cy',lerp(TY,g.oCy,po));e.setAttribute('rx',lerp(104,g.rx-g.th/2,po));e.setAttribute('ry',lerp(104,g.ry-g.th/2,po));
  e.setAttribute('stroke-width',lerp(31,g.th,po));e.setAttribute('stroke',mixc([44,50,59],[255,255,255],Math.min(1,po*1.3)));op(e,1-fx)}else op(g.wring,0);
 op(g.wO,fx);
 const dp=seg(t,O1-80,480),dy=g.dot.y-110*(1-bnc(dp)),ds=g.dot.s;
 [[g.wd1,-1],[g.wd2,1]].forEach(([d,sg])=>{d.setAttribute('x',g.oCx+sg*g.dot.dx-ds/2);d.setAttribute('y',dy);d.setAttribute('width',ds);d.setAttribute('height',ds);d.setAttribute('rx',ds*.2);op(d,dp*5)});
 const pk=seg(t,GK0,560),ek=bko(pk,1.3);tf(g.wG,`translate(${(-320*(1-ek)).toFixed(1)},0)`);tf(g.wK,`translate(${(320*(1-ek)).toFixed(1)},0)`);op(g.wG,pk*2.5);op(g.wK,pk*2.5);
 // 5. wings open
 const pw=seg(t,WG0,820),a=lerp(80,0,bko(pw,1.1)),ws=lerp(.15,1,eo(pw)),wt=`translate(-30,0) rotate(${(-a).toFixed(1)}) scale(${ws.toFixed(3)}) translate(30,0)`;
 op(g.wwing,t>=WG0?1:0);tf(g.wl,wt);tf(g.wr,wt);g.fe.forEach((f,j)=>op(f,seg(t,WG0+(j%3)*110,300)));
 const pv=seg(t,WG0+300,480);tf(g.wv,`translate(0,${(-55*(1-bko(pv))).toFixed(1)})`);op(g.wv,pv*2);
 op(g.wgl,.75*Math.sin(Math.PI*seg(t,WG0+780,560)));
 // 6. a car tows AUTO into place, unhooks and drives off
 const pp=seg(t,P0,P1-P0),xa=lerp(g.xs,0,1-Math.pow(1-pp,2.6)),ax=xa+g.aw/2-6,ay=AB-64,hx0=ax+RL,hy=AB-78.5*CS+58*CS;
 const pu=seg(t,U0,U1-U0),hx=hx0+(g.right-hx0+40)*Math.pow(pu,2.2);
 op(g.wA,t>=P0?1:0);g.wA.setAttribute('x',xa.toFixed(1));op(g.wcar,t>=P0&&pu<1?1:0);
 const mv=(pp>0&&pp<1)||pu>0,bob=mv?Math.sin(t/55)*.9:0;
 tf(g.wcar,`translate(${(hx-52*CS).toFixed(1)},${(AB-78.5*CS).toFixed(1)}) scale(${CS})`);tf(g.wbody,`translate(0,${bob.toFixed(2)})`);
 const wr=((hx-g.xs)/(12.5*CS)*57.3).toFixed(1);tf(g.wh1,`rotate(${wr} 80 66)`);tf(g.wh2,`rotate(${wr} 180 66)`);
 let ex=hx,ey=hy,sag=pp<1?3+Math.sin(t/70)*1.5:lerp(3,26,eo(seg(t,P1,380)));
 if(t>=U0){const d=eo(seg(t,U0,460));ex=lerp(hx0,ax+RL*.55,d);ey=lerp(hy,AB-2,d);sag=lerp(26,8,d)}
 const rd=`M${ax.toFixed(1)},${ay}Q${((ax+ex)/2).toFixed(1)},${((ay+ey)/2+sag).toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`,ro=t>=P0?1-seg(t,U0+380,420):0;
 g.wrope.setAttribute('d',rd);g.wrope2.setAttribute('d',rd);op(g.wrope,ro);op(g.wrope2,ro*.8);
 g.wknot.setAttribute('cx',ax.toFixed(1));g.wknot.setAttribute('cy',ay);op(g.wknot,ro);
 op(g.wroad,seg(t,P0,400)*(1-seg(t,U0+400,500)));
 const ps=seg(t,SUB0,600);op(g.wsub,ps);tf(g.wsub,`translate(0,${(10*(1-eo(ps))).toFixed(1)})`);
}

async function setup(){
 buildW();try{await Promise.race([Promise.all([document.fonts.load('800 expanded 150px Archivo'),document.fonts.load('italic 700 172px Tinos'),document.fonts.load('600 20px Inter')]),new Promise(r=>setTimeout(r,2500))])}catch(e){}measureW();fitW();addEventListener('resize',()=>{if(!stop)fitW()});
 const THREE=await import('./three.module.js'),{SVGLoader}=await import('./SVGLoader.js');
 const r=new THREE.WebGLRenderer({canvas:$('ic'),antialias:true,alpha:true,powerPreference:'high-performance'});
 r.setPixelRatio(Math.min(devicePixelRatio,2));r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.05;
 const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x0b1118,10,16);
 // studio environment: dark room with soft boxes, built in code
 const env=new THREE.Scene(),bm=c=>new THREE.MeshBasicMaterial({color:c,side:THREE.DoubleSide});
 env.add(new THREE.Mesh(new THREE.BoxGeometry(30,30,30),new THREE.MeshBasicMaterial({color:0x07090c,side:THREE.BackSide})));
 const box=(w,h,x,y,z,rx,ry,c)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),bm(c));m.position.set(x,y,z);m.rotation.set(rx,ry,0);env.add(m)};
 { // gradient wall behind the camera: bright sky, sharp horizon, dark ground -> chrome horizon line on the faces
  const cv=document.createElement('canvas');cv.width=4;cv.height=256;const x=cv.getContext('2d'),g=x.createLinearGradient(0,0,0,256);
  g.addColorStop(0,'#5d6670');g.addColorStop(.3,'#c9d2db');g.addColorStop(.47,'#ffffff');g.addColorStop(.5,'#2a3038');g.addColorStop(.62,'#0d1014');g.addColorStop(1,'#3a4048');
  x.fillStyle=g;x.fillRect(0,0,4,256);const tx=new THREE.CanvasTexture(cv);tx.colorSpace=THREE.SRGBColorSpace;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(34,13),new THREE.MeshBasicMaterial({map:tx,color:new THREE.Color(2.4,2.4,2.5),side:THREE.DoubleSide}));m.position.set(0,.2,12);env.add(m)}
 box(24,1.4,0,9,0,Math.PI/2,0,new THREE.Color(6,6,6.4));   // overhead strip
 box(1.6,16,-11,0,3,0,Math.PI/2,new THREE.Color(4,4,4.3)); // left strip
 box(1.2,16,11,1,-2,0,-Math.PI/2,new THREE.Color(2.4,2.4,2.6));
 box(2,14,8,-1,-10,0,-.4,new THREE.Color(4,.35,.3));       // red rim from behind
 box(20,3,0,-8,6,-Math.PI/2.6,0,new THREE.Color(.5,.55,.6));// floor bounce
 const pm=new THREE.PMREMGenerator(r);scene.environment=pm.fromScene(env,.02).texture;pm.dispose();
 const chrome=new THREE.MeshStandardMaterial({color:0xf4f6f8,metalness:1,roughness:.12,envMapIntensity:1.25});
 const redm=new THREE.MeshStandardMaterial({color:0xe3262f,metalness:.55,roughness:.28,envMapIntensity:1.4,emissive:0x3b0306});
 const loader=new SVGLoader();
 const build=(inner,unit,size,mat)=>{
  const data=loader.parse(`<svg xmlns="http://www.w3.org/2000/svg">${inner}</svg>`),geos=[];
  data.paths.forEach(p=>SVGLoader.createShapes(p).forEach(sh=>geos.push(new THREE.ExtrudeGeometry(sh,{depth:unit*.075,bevelEnabled:true,bevelThickness:unit*.012,bevelSize:unit*.0045,bevelSegments:4,curveSegments:28}))));
  const bb=new THREE.Box3();geos.forEach(g=>{g.computeBoundingBox();bb.union(g.boundingBox)});
  const c=bb.getCenter(new THREE.Vector3()),s=bb.getSize(new THREE.Vector3()),k=size/Math.max(s.x,s.y);
  const outer=new THREE.Group(),flip=new THREE.Group();flip.scale.set(k,-k,k);outer.add(flip);
  const parts=geos.map(g=>{g.translate(-c.x,-c.y,-c.z);g.computeBoundingBox();const m=new THREE.Mesh(g,mat);
   const pc=g.boundingBox.getCenter(new THREE.Vector3());m.userData.dir=new THREE.Vector3(pc.x,pc.y,0);flip.add(m);return m});
  outer.userData={parts,k,h:s.y*k,w:s.x*k};return outer};
 const R=4,car=new THREE.Group();scene.add(car);
 const key=new THREE.DirectionalLight(0xffffff,2.2);key.position.set(-3,5,R+8);scene.add(key);scene.add(new THREE.AmbientLight(0xffffff,.25));
 const logos=B.map(([n,d],i)=>{const g=build(`<path d="${d}"/>`,24,2,chrome),a=i/N*Math.PI*2;g.position.set(Math.sin(a)*R,0,Math.cos(a)*R);g.rotation.y=a;g.userData.a=a;car.add(g);return g});
 const one=WF.map(d=>`<path d="${d}"/>`).join('');
 const em=build(`<g>${one}</g><g transform="scale(-1,1)">${one}</g><path d="${VV}"/>`,280,3,chrome);
 em.position.set(0,.1,R);em.visible=false;scene.add(em);
 const cam=new THREE.PerspectiveCamera(30,1,.1,100);
 let D=11,EMS=1;
 const fit=()=>{const w=innerWidth,h=innerHeight,a=w/h,t=Math.tan(15*Math.PI/180);cam.aspect=a;cam.updateProjectionMatrix();r.setSize(w,h,false);
  D=Math.max(2/(.6*2*t*a),2/(.36*2*t));scene.fog.near=D+.6;scene.fog.far=D+R*1.6;EMS=Math.min(1,(2*D*t*a*.7)/3)};
 addEventListener('resize',()=>{if(!stop)fit()});
 T={v:new THREE.Vector3(),L:$('ilogo'),r,scene,cam,car,logos,em,fit,get D(){return D},get EMS(){return EMS},R};
}

const frame=(t)=>{
 const {r,scene,cam,car,logos,em,R}=T,D=T.D;
 // carousel angle: step-eased stops at each logo
 let idx=0,ang=0;
 if(t<A0)ang=lerp(-.9,0,eo(t/A0));
 else{const k=Math.min((t-A0)/STEP,N-1),i=Math.floor(k),f=(t-A0-i*STEP);ang=i+eio(cl((f-HOLD)/MOVE));if(i>=N-1)ang=N-1;idx=Math.round(ang)}
 const cv=seg(t,CV,CVD),cve=ei(cv);
 car.rotation.y=-(ang/N)*Math.PI*2-cve*Math.PI*2.2;
 logos.forEach((g,i)=>{const a=g.userData.a,rr=R*(1-cve);g.position.set(Math.sin(a)*rr,0,Math.cos(a)*rr);g.scale.setScalar(1-cve*.92);g.visible=cv<1;
  // pieces assemble as a logo approaches the front
  const arr=A0+i*STEP,p=i===0?eo(seg(t,0,A0)):eo(seg(t,arr-MOVE-120,MOVE+120));
  g.userData.parts.forEach((m,j)=>{const d=m.userData.dir;m.position.set(d.x*(1-p)*.9,d.y*(1-p)*.9,(1-p)*(j%2?40:-40));m.rotation.z=(1-p)*(j%2?.5:-.5)});
  g.rotation.x=Math.sin(t/900+i)*.05});
 // emblem
 const ep=seg(t,EM,1000);em.visible=t>=EM;
 if(em.visible){const s=T.EMS;em.scale.setScalar(s*(.35+.65*eo(ep)));em.rotation.y=(1-eo(ep))*-.9+Math.sin(t/1400)*.08;
  em.userData.parts.forEach((m,j)=>{const d=m.userData.dir,q=eo(seg(t,EM+(j%4)*60,900));m.position.set(d.x*(q-1)*.2,d.y*(1-q)*1.2,(1-q)*-60);m.rotation.z=(1-q)*(d.x>0?1:-1)*.9})}
 scene.environmentRotation.y=t/2600;
 if(em.visible&&T.v){const v=T.v,s=em.scale.x,hh=em.userData.h*s/2;v.set(0,em.position.y+hh,R).project(cam);const top=(1-v.y)/2*innerHeight;v.set(0,em.position.y-hh,R).project(cam);const bot=(1-v.y)/2*innerHeight;T.L.style.setProperty('--et',top+'px');T.L.style.setProperty('--eb',bot+'px')}
 const dz=lerp(D*1.22,D,eo(cl(t/(LAST+300))));
 cam.position.set(Math.sin(t/2400)*.35,.35+Math.sin(t/1800)*.12,R+dz);cam.lookAt(0,cv>0?lerp(0,.35,cv):0,R);
 if(t<W0+600)r.render(scene,cam);
 return idx;
};

const run=async()=>{
 const my=++tok,ok=()=>!stop&&my===tok;stop=false;window.gkIntro=1;H.classList.add('intro');scrollTo(0,0);
 I.getAnimations({subtree:true}).forEach(a=>a.cancel());I.classList.remove('blk');$('ic').style.visibility='';
 try{ready=ready||setup();await ready}catch(e){console.warn(e);ready=null;end();return}
 if(!ok())return;
 window.gkIntro=2;T.fit();
 {const c=actx();if(c&&c.state!=='running'&&!SND.muted)c.resume().then(sndBtn,sndBtn);sndBtn();setTimeout(sndBtn,300)}
 const cues=[[0,()=>whoosh(.55,.4)]];for(let i=1;i<N;i++)cues.push([A0+(i-1)*STEP+HOLD-40,()=>whoosh(.5,.5)]);cues.push([CV+80,()=>whoosh(.85,.6,300,2400)],[W0+60,()=>roll(1.4)],[RIM0+40,()=>whoosh(.4,.35,1500,5200,false)],[EYE0,()=>blip(1100,.05,.12)],[BL,()=>blip(1600,.04,.2)],[O0+40,()=>whoosh(.6,.45,500,2600,false)],[O1+60,()=>blip(760,.07,.22)],[GK0,()=>whoosh(.45,.45)],[WG0+120,rumble],[P0,()=>engine(2.3,52,118,.3)],[U0,()=>{blip(420,.06,.2);engine(1.1,90,240,.34)}]);let cue=0;
 const bn=$('ibn'),L=$('ilogo');let last=-1;
 I.querySelector('.iline b').animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:LIFT,fill:'both'});
 $('ic').animate([{opacity:0},{opacity:1}],{duration:500,fill:'both'});
 bn.animate([{opacity:0},{opacity:1}],{duration:400,delay:200,fill:'both'});
 const t0=performance.now();let lifted=false;
 T.r.setAnimationLoop(()=>{
  if(!ok()){T.r.setAnimationLoop(null);return}
  const t=performance.now()-t0,i=frame(t);drawW(t);
  if(t>=W0+600&&$('ic').style.visibility!=='hidden')$('ic').style.visibility='hidden';
  if(t>=W0-150&&!I.classList.contains('blk')){I.classList.add('blk');$('ic').animate([{opacity:1},{opacity:0}],{duration:500,fill:'both'})}
  while(cue<cues.length&&t>=cues[cue][0]){cues[cue][1]();cue++}
  if(i!==last&&t<CV){last=i;bn.textContent=B[i][0];bn.animate([{opacity:.2,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:220,easing:'ease-out'})}
  if(t>=CV&&last!==99){last=99;bn.animate([{opacity:1},{opacity:0}],{duration:200,fill:'both'});
   $('iflash').animate([{opacity:0,transform:'scaleX(.2)'},{opacity:1,offset:.3},{opacity:0,transform:'scaleX(1.3)'}],{duration:800,delay:CVD-240,easing:'ease-out',fill:'both'})}
  if(t>=LIFT&&!lifted){lifted=true;I.animate([{transform:'none'},{transform:'translateY(-100%)'}],{duration:END-LIFT,easing:'cubic-bezier(.76,0,.24,1)',fill:'both'}).finished.then(()=>{if(ok())end()},()=>{})}
 });
 L.dataset.on='';
};
$('iskip').addEventListener('click',end);
$('isnd')&&$('isnd').addEventListener('click',sndToggle);
addEventListener('keydown',e=>{if(e.key==='Escape'&&H.classList.contains('intro'))end()});
document.querySelector('.replay').addEventListener('click',run);
if(H.classList.contains('intro'))run();

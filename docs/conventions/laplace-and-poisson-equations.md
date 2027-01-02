# 표기와 약속: 라플라스 방정식과 푸아송 방정식

강의 `laplace-and-poisson-equations` 의 것만 모은 파일이다. 모든 강의에 통하는 약속은 [공통 문서](../conventions.md)에 있다. 글자를 새로 정할 때는 이 폴더 전체를 검색해 겹침을 확인한다.

## 강의 전체에서 지킨 것

- **받아들이는 사실을 새로 두지 않았고 선택 공리(가산 선택·의존 선택 포함)를 쓰지 않았다.**
- **부호는 항목마다 다르다. 인용할 때마다 방정식을 본다.**
  - **lap u = f**: 2–4단원과 6단원 전부, 1단원의 `boundary-value-problems-for-the-laplacian`, 7단원의 `interior-schauder-estimate`. 기본해 𝔳 와 그린 함수 𝔊 는 lap 의 것이라 그린 함수는 **0 이하**이다.
  - **−lap u = f**: 5단원의 `eigenfunction-expansion-for-the-poisson-equation` 부터(그 항목은 −lap u − μu = f), 7단원의 나머지, 8·9단원. 9단원에서도 그린 함수만은 lap 의 것이다.
  - 1단원의 모형은 −div(γ grad u) = f 이다(`steady-state-models`).
  - 4단원의 L = Σa_ij∂_i∂_j + Σb_i∂_i + c 는 lap 과 같은 부호이고 최대 원리는 대개 c ≤ 0 을 가정한다. 7단원의 형식은 −div 꼴이라 0차 항의 부호가 반대이다.
- **경계가 매끄럽다는 것은 C^∞ 라는 뜻이다**(`bounded-domain-with-smooth-boundary`). C^k 경계의 정리는 없다. 연결이라고는 가정하지 않고, 필요한 진술에만 "연결"을 적는다. 상자, 반공, 틈이 있는 원판은 이 뜻의 영역이 아니다((5)(v)).
- **영역의 가정은 네 가지가 섞여 있다**: 유계 열린집합(1·5·6단원의 일부), 모든 경계점에서 바깥 공 조건(3·5단원), 모든 경계점이 정칙(6단원), 경계가 매끄럽다(1·7단원). 항목마다 확인한다.
- **고전적 해의 모임은 문제마다 다르다.** 디리클레 문제에서는 폐포까지 연속이면 되고, 노이만·로뱅 문제에서는 C¹(Ω̄) 이어야 한다. 6단원의 유일성은 경계가 정칙이 아니어도 된다.
- 𝐋²(Ω), 𝐇¹(Ω), 𝐇¹₀(Ω), J_Ω, 𝖣, 바깥 공 조건, 디리클레·노이만 고윳값은 약해와 소볼레프 공간 입문의 것이다(`sobolev-spaces-intro.md`). 𝐋² 의 원소는 함수가 아니다. 스칼라는 실수이고 형식 a(v, u) 의 둘째 자리가 해이다.
- **증명하지 않은 것**(진술에도 없다. 이 강의에서 인용하지 않는다): 볼록 다각형의 𝐇² 정칙성, 노이만·로뱅 문제의 해의 경계까지의 정칙성, 경계까지의 고른 횔더 어림, 섞인 경계 조건의 문제의 해의 존재, 첫 고유함수나 비틀림 함수에 관한 생브낭 부등식.
- 다루지 않은 것: 층 퍼텐셜과 경계적분방정식, 변수 계수의 샤우더 어림, 위너 판정법, L^p 의 칼데론–지그문트 어림, 비선형 타원형 방정식, 헬름홀츠 방정식의 바깥 문제. 도구로서의 목록은 `missing-tools.md`.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| ℝⁿ 의 구면, 구면 위의 평균 | $\mathbb{S}^{n-1}$, $\mathsf{m}(f)$, $B_*$ | 1단원. `spherical-mean-in-rn`. B_* = B(0, 1) − {0}, 𝗆(f) = κ_n⁻¹∫_{B_*} f(x/‖x‖)dx. **평균이라 𝗆(1) = 1 이고 면적분이 아니다.** n = 3 이면 `spherical-mean-and-rotations` 의 𝗆 과 같다((4)(iii)) |
| u 의 구면 평균 | $M_{u,p}(r) = \mathsf{m}(u(p + r\omega))$ | 같은 항목. 구면만 정의역에 들면 된다 |
| 단위 공의 부피 | $\kappa_n$ | `volume-of-the-n-ball`. nκ_n 이 구면의 넓이이고 2π^{n/2}/Γ(n/2) 이다(`polar-coordinates-in-rn` (4)). 수치해석 입문의 르장드르 최고차계수 κ_n 과 다르다 |
| 띠 함수의 상수 | $c_n = \dfrac{(n-1)\kappa_{n-1}}{n\kappa_n}$ | `spherical-mean-in-rn` (7). c_2 = 1/π, c_3 = 1/2, c_4 = 2/π |
| 반구의 그래프로 옮긴 함수 | $f_\pm(z)$, $s(z) = \sqrt{1 - \lVert z \rVert^2}$ | 같은 항목 (6). f_±(z) = f(z⌢±s(z)) |
| 정의함수, 바깥쪽 단위법벡터 | $g$, $\nu$ | `bounded-domain-with-smooth-boundary`. **g > 0 이 안쪽**이라 ν = −grad g/‖grad g‖. 반대 부호로 두는 책이 많다 |
| 경계 위의 적분 | $\int_{\partial\Omega} h\,d\sigma$, $\lvert \partial\Omega \rvert$ | `surface-integral-on-a-smooth-boundary`. 경계가 매끄러울 때만. n = 1 이면 경계점에서의 값의 합 |
| 폐포까지 연속미분가능, 법선도함수 | $C^1(\overline{\Omega})$, $\partial_\nu u$ | `divergence-theorem-on-smooth-domains`. 일계 도함수가 폐포까지 **연속으로 늘어난다**는 뜻이고, 더 큰 열린집합으로 늘어날 필요는 없다 |
| 모형의 유량밀도 | $X = -\gamma \operatorname{grad} u$ | `steady-state-models`. 구성 법칙은 모형의 가정이지 정리가 아니다 |
| 기본해 | $\mathfrak{v}$, $V(R)$ | 2단원. `fundamental-solution-of-the-laplacian`. **lap 의 것**: n ≥ 3 이면 −1/((n−2)nκ_n‖x‖^{n−2}) < 0, n = 2 이면 (2π)⁻¹ln‖x‖, n = 1 이면 ‖x‖/2. V(R) = ∫_{‖x‖<R}\|𝔳\| |
| 뉴턴 퍼텐셜 | $\operatorname{New} f$ | `newtonian-potential`, `newtonian-potential-of-bounded-data`. lap New f = f |
| 횔더 연속의 지수와 상수 | $\alpha$, $H$ | `hoelder-continuous-data-for-the-poisson-equation`. "국소적으로"이면 지수가 점마다 달라도 된다 |
| 총량과 절댓값의 적분 | $Q = \int f$, $\Lambda = \int \lvert f \rvert$ | `newtonian-potential-at-infinity` 안에서만 |
| 그린 함수 | $\mathfrak{G}_\Omega(x, y) = \mathfrak{v}(x - y) - w_y(x)$ | 3단원. `green-function-of-a-bounded-domain`. **둘째 자리가 극**이고 **0 이하**이다. 원판에서는 `green-function-of-a-disc` 의 𝔊 와 같다((5)(i)) |
| 공의 그린 함수의 거리, 반사점 | $\gamma_R(x, y)$, $y^* = R^2y/\lVert y \rVert^2$ | `green-function-of-a-ball` |
| 공의 푸아송 핵 | $\operatorname{Poi}_R(x, \omega) = \dfrac{R^{n-2}(R^2 - \lVert x \rVert^2)}{\lVert x - R\omega \rVert^n}$ | `poisson-kernel-of-a-ball`. **평균 𝗆 에 맞춘 것**이라 넓이로 적분하는 책의 핵과 상수배가 다르다. n = 2, R = 1 이면 𝔭_r |
| 반공간, 거울점, 그 핵 | $H$, $x^\vee$, $\mathfrak{G}_H$, $\mathfrak{q}_H$ | `green-function-of-the-half-space`. x^∨ 는 마지막 좌표의 부호를 바꾼 점. n = 2 이면 𝔮_H 는 `poisson-kernel-of-the-half-plane` 의 𝔮 |
| 방과 판의 그린 함수 | $\mathfrak{G}_C$, $\mathfrak{N}_C$, $\mathfrak{G}_S$, $P_J$ | `method-of-images`, `images-in-a-slab`. 𝔑_C 는 노이만 조건의 것. 𝔊_S 는 부분합 P_J 의 극한이고 합의 묶는 차례가 정해져 있다 |
| 평면 영역의 그린 함수 | $\mathfrak{G}_U$ | `conformal-mapping-method`. U ⊂ ℂ |
| 진동 | $\operatorname{osc}_S u$ | 4단원. `harnack-inequality-in-rn` (5). sup − inf |
| 구면의 뒤집기, 켈빈 변환 | $x^* = R^2x/\lVert x \rVert^2$, $U^*$, $\operatorname{Kel}_R u$ | `kelvin-transform`. Kel_Ru(x) = (R/‖x‖)^{n−2}u(x*) |
| 타원형 작용소와 상수 | $L$, $\lambda$, $b_0$, $\beta = (1 + b_0)/\lambda$, $C_L = (e^{\beta d} - 1)/\beta$ | `maximum-principle-for-elliptic-operators`. d 는 Ω 가 드는 x₁ 방향의 띠의 너비. 계수의 연속은 가정하지 않는다 |
| 경계값 φ 의 해 | $u_\varphi$ | 5단원. `separation-of-variables-for-laplace-equation` 안에서만 |
| 상자와 기둥의 급수 | $S_m$, $\mu_m$, $c_m(g)$, $\operatorname{I}_m$ | `dirichlet-problem-on-a-box-by-series`, `dirichlet-problem-in-a-cylinder`. I_m 은 변형 베셀 함수이고 **이 항목에서만** 정한다 |
| 비틀림 강성 | $\mathsf{T}(\Omega) = 2\langle J_\Omega 1, w_\Omega \rangle$ | `torsion-of-a-square-bar`. −lap w_Ω = 2 |
| 아래 함수의 모임, 페론 해 | $\mathcal{S}_g$, $\operatorname{Per} g$ | 6단원. `perron-method`. 𝒮_g 의 원소는 **Ω 에서만** 정의되고 경계의 조건은 극한으로 적는다 |
| 공에서 바꾼 함수 | $u_B$ | `subharmonic-function`. 공 B 안에서 푸아송 적분으로 바꾼 것 |
| 바깥 문제의 상수, 평형 퍼텐셜, 용량 | $\Lambda(u)$, $u_K$, $\mathfrak{c}(K) = (n-2)n\kappa_n\Lambda(u_K)$ | `exterior-dirichlet-problem`. n ≥ 3. 반지름 R 인 공은 (n−2)nκ_nR^{n−2} |
| 경계의 𝐋² 공간 | $\mathbf{L}^2(\partial\Omega)$, $J_{\partial\Omega}h$, $\mathsf{M}_\beta$ | 7단원. `boundary-trace-on-smooth-domains`. C(∂Ω) 의 완비화이고 원소는 함수가 아니다 |
| 경계 자취 | $\operatorname{Trc} u$ | 같은 항목. 원판에서는 `boundary-trace-on-circles` 의 𝗌_R 과 (7)로 이어진다(각으로 재는 것과 길이로 재는 것의 차이) |
| 로뱅 형식과 고윳값 | $a_\beta$, $\lambda_k(\beta)$ | `neumann-and-robin-problems-in-weak-form`. β ≥ 0. μ_k = λ_k(0) ≤ λ_k(β) ≤ λ_k(Ω) |
| 동차 문제와 수반 문제의 해 공간 | $\mathcal{N}$, $\mathcal{N}^*$ | `fredholm-alternative-for-elliptic-equations` |
| 평평한 경계의 반쪽 상자 | $Q_r$, $Q_r^+$ | `regularity-at-a-flat-boundary`. 바닥은 x_n = 0 인 면 |
| 폐포까지 k번 연속미분가능 | $C^k(\overline{\Omega})$, $C^\infty(\overline{\Omega})$ | 같은 항목. C¹(Ω̄) 의 뜻을 차수만 올린 것 |
| 횔더 상수, 최댓값 | $[g]_{\alpha;S}$, $\lvert g \rvert_S$ | `interior-schauder-estimate`. [·] 는 노름이 아니다 |
| 격자 영역, 가장자리, 이산 작용소 | $G$, $\Gamma_G$, $\mathsf{L}_h$ | 8단원. `five-point-scheme`. 𝖫_h 는 **−lap 을 흉내 낸 것**(가운데가 +4) |
| 삼각형 분할과 그 공간 | $\mathcal{T}$, $W_{\mathcal{T}}$, $V_{\mathcal{T}}$ | `linear-finite-elements-on-triangles`. W_𝒯 는 삼각형마다 일차이고 **경계에서 0 인 연속함수** 전체, V_𝒯 는 그것이 주는 원소 J_Ωw 전체 |
| L자 영역 | $\Omega_{\mathrm{L}}$ | `poisson-equation-numerical-examples` |
| 풀린 자료의 모임 | $\mathcal{X}$ | 9단원. `choosing-a-method-for-the-poisson-equation` 안에서만 |

**강의 안에서 뜻이 여럿인 글자** (항목마다 새로 정한다. 두 항목을 함께 인용할 때 확인한다):

- **C_n**: 횔더 어림의 상수 n(n+5)2^{n+4}. 띠 함수의 c_n, 작용소의 C_L, 방 C, 닫힌 공 C(p, r)와 다르다.
- **Γ**: 섞인 조건을 주는 경계의 부분, 격자의 가장자리 Γ_G, 고유함수 전개의 어림 상수, 감마함수.
- **Λ**: ∫\|f\|(2단원), 무한대에서의 계수 Λ(u)(6단원), 이산 고윳값 Λ_h(8단원).
- **G**: 정의함수를 갖는 집합, 격자 영역, 반복행렬. **g**: 정의함수, 경계값. 1단원 밖에서는 대개 경계값이다.
- **Q**: 전하의 총량, 상자, Q_r, 쐐기 반례의 수. **S**: 판, 아무 부분집합, 사인의 곱 S_m. **V**: 연결 성분, V(R), V_𝒯. **E**: 반지름의 집합, 바깥 영역 ℝⁿ − K, 고유공간.
- **H**: 횔더 상수, 반공간. **U**: 열린집합, 격자 위의 답. **J**: 반사하는 사상과 판의 영상의 번호. J_Ω 는 늘 원소를 주는 사상이다.
- **w**: 장벽, w_y(그린 함수의 고치는 항), w_Ω(비틀림 함수), 가시의 퍼텐셜. **K**: 콤팩트 집합과 끊는 수 [K].
- **λ**: 타원형의 상수, 고윳값, 무게중심좌표 λ_i, 원뿔 장벽의 지수, 늘이는 배수. **β**: 로뱅 계수, 쐐기의 각, 최댓값 어림의 상수. **κ**: κ_n 말고도 π/β.
- **x\***: 구면에 대한 뒤집기. 반공간의 거울점은 x^∨ 로 나눠 쓴다. 편미분방정식 입문의 반평면에서는 거울점이 x* 였다.

## 용어

- **1단원**: **국소적으로 지배된다**(`parameter-integrals-over-open-sets`. 핵이 점의 둘레마다 절대적분가능한 함수로 눌린다), **경계가 매끄럽다**·**정의함수**, **법선도함수**, **고전적 해**·**양립 조건**(`boundary-value-problems-for-the-laplacian`).
- **2·3단원**: **기본해**, **뉴턴 퍼텐셜**, **횔더 연속**, **그린 함수**와 그 **극**, **반사점**, **영상법**(`method-of-images`. 영역은 반사 근계의 **방** C), **판**.
- **4단원**: **뒤집기**·**켈빈 변환**·**무한대에서 정칙**(`kelvin-transform` (3)), **고르게 타원형**, **실해석적**(`real-analyticity-of-harmonic-functions` (2)(ii)(iii)의 뜻. 점마다 그 둘레에서 여러 변수의 급수의 합).
- **5단원**: **풀린다**(`separation-of-variables-for-laplace-equation`. 경계값 φ 의 디리클레 문제에 해가 있다), **공명**(`eigenfunction-expansion-for-the-poisson-equation` (4). μ 가 고윳값일 때), **비틀림 강성**.
- **6단원**: **버금조화**·**초조화**(`subharmonic-function`. 연속함수에만), **페론 해**, **정칙인 경계점**·**장벽** (가)(나)(`regular-boundary-point`), **바깥 문제**·**평형 퍼텐셜**·**용량**.
- **7단원**: **경계 자취**, **로뱅 문제**, **수반 문제**, **바닥**, **가정 (B)**(`regularity-at-a-flat-boundary` 안의 이름).
- **8단원**: **격자 영역**·**가장자리**, **이산 최대 원리**, **강성행렬**·**하중벡터**, **격자 삼각형 분할**, **L자 영역**.

강의 안에서 가려 쓸 말:

- **정칙**은 네 쓰임이다: 정칙인 경계점(디리클레 문제의 경계값에 닿는다), 무한대에서 정칙(켈빈 변환이 원점까지 조화로 늘어난다), 정칙함수(복소해석), 정칙성(해의 매끄러움). 홀로 "정칙"이라고 쓰지 않는다.
- **장벽**이 두 가지이다. 이 강의의 (가)는 경계점에서 0 으로 가고, (나)는 다른 곳에서 양수의 아래 한계를 갖는다. `boundary-continuity-by-barriers` 의 장벽함수는 바깥 공으로 만든 구체적인 함수이다.
- **로뱅**으로 적는다(로빈이 아니다). 위상미분 입문의 로뱅 상수와 사람만 같다.

다른 강의와 겹치는 이름과 기호:

- 열방정식(`heat-equation.md`): 그 강의는 로뱅 계수를 h 로, 로뱅 반직선의 핵을 R_h 로 쓴다. 여기의 h 는 격자 간격이나 조화함수이고 로뱅 계수는 β 이다. 방 𝔊_C 의 영상은 정상 문제의 것이고 그 강의의 영상은 열핵의 것이다. 그 강의의 강성 **행렬**(띄어 쓴다)과 여기의 강성행렬은 같은 뜻이다.
- 편미분방정식 입문(`partial-differential-equations.md`): **국소적으로 지배된다**가 이제 세 가지이다. 함수열의 것, 구간 J 위의 핵의 것, 열린집합 위의 핵의 것. 원판의 𝔊, 𝔭_r, 반평면의 𝔊_+, 𝔮_y 는 여기의 것의 n = 2 인 경우이다. 𝔮 는 상수가 핵 안에, Poi_R 은 밖에 있다.
- 힐베르트 공간과 함수해석 입문(`hilbert-spaces-intro.md`): `green-function-of-a-dirichlet-problem` 의 G_q 는 −f″ + qf 의 것이라 **부호의 관례가 반대**이다. q = 0 이면 G_q = −𝔊 꼴로 0 이상이다.
- 프랙털 기하 입문(`fractal-geometry-intro.md`): `escape-rate-function` 의 grn_c 는 "그린 함수"가 별칭일 뿐이고 변수가 하나이며 𝔊_Ω 와 다르다.
- 랜덤워크와 전기회로망(`random-walks-and-electric-networks.md`): G_D(x, y)는 방문 횟수의 기댓값이다. 회로망의 조화함수는 평균값 성질만 같다.
- 위상미분 입문(`topological-derivative-intro.md`): `capacity-of-a-small-disc` 의 cap_Ω(z, ε)는 유계 영역 안의 에너지의 최솟값이고 𝔠(K) 는 전체 공간의 무한대에서 읽은 수이다. 평면에는 𝔠 가 없다.
- 약해와 소볼레프 공간 입문(`sobolev-spaces-intro.md`): **초조화**는 그 강의에서 두 번 연속미분가능한 함수의 것이었고 여기서는 연속함수의 것이다. 두 뜻은 `subharmonic-function` (5)로 이어진다. 𝖬_g 는 영역의 𝐋² 위, 𝖬_β 는 경계의 𝐋² 위의 작용소이다. 그 강의의 Q(v), 𝒦_g 와 여기의 Q, 𝒮_g 를 섞지 않는다.
- 특수함수 입문(`special-functions-intro.md`): J_m, Leg_l, 𝒴_l 은 그 강의의 것을 그대로 쓴다. 세타 함수 𝖳(t)(`fourier-transform-and-zeta.md`)와 비틀림 강성 𝖳(Ω)는 글꼴이 같다.
- 수리논리 입문의 New_m, 볼록최적화 입문의 로그 장벽, 정보이론의 채널 용량, 상미분방정식의 해 공간 𝒩 은 이름이나 글자만 같다.

## 증명되어 번호로 인용하는 것

폴더는 따로 적지 않으면 partial-differential-equations 이다.

라플라스 방정식과 푸아송 방정식 1단원(모형과 도구)에서 증명되어 번호로 인용하는 것: `parameter-integrals-over-open-sets`의 (1)–(5) (파일은 real-analysis. (1) 연속 (2) 편미분 (3) **편도함수의 목록, 연산자와 적분 바꾸기** (4) 구간 (5) 빼도 되는 부분), `spherical-mean-in-rn`의 (1)–(8) (real-analysis. (1) 선형·크기·고른 극한 (2) 양의 정부호 (3) **회전불변**과 𝗆(ω_iω_j) (4) n = 1, 2, 3 (5) 매개변수 (6) **그래프 공식** (7) **띠 함수** (8) 적분과 평균의 순서), `polar-coordinates-in-rn`의 (1)–(5) (real-analysis. (1) **극좌표** (2) 구면에서 끊어진 함수 (3) 방사형, ‖x‖^{−α} (4) nκ_n (5) 공 위의 적분의 미분), `divergence-theorem-on-balls-in-rn`의 (1)–(4) (real-analysis. (1) **공 위의 발산 정리** (2) 구면 평균의 도함수 (3) **평균값 성질**, lap u ≥ 0 이면 단조, 거꾸로 (4) 다르부 방정식), `steady-state-models`의 (1)–(3) ((1) 균형 (2) 방정식 (3) 막), `bounded-domain-with-smooth-boundary`의 (1)–(6) (real-analysis. (1) 정의함수 (2) ν (3) 부피 0, 조르당 가측 (4) **고른 공 R₀, 바깥 공 조건** (5) 예와 아닌 예 (6) 성분이 유한 개), `surface-integral-on-a-smooth-boundary`의 (1)–(6) (real-analysis. (1) 크기 (2) **얇은 층** (3) 옮기기와 합 (4) 구면 (5) 그래프 (6) 층의 부피), `divergence-theorem-on-smooth-domains`의 (1)–(6) (real-analysis. (1) **발산 정리** (2) 부분적분 (3)(4) **그린 항등식** (5) 법선도함수 (6) 경계값의 크기), `boundary-value-problems-for-the-laplacian`의 (1)–(6) ((1) 디리클레 유일성 (2) **노이만의 양립 조건** (3) 상수 차이 (4) 로뱅 β ≥ 0 (5) β < 0 이면 깨진다 (6) 섞인 조건. 모두 유일성이고 존재는 말하지 않는다).

라플라스 방정식과 푸아송 방정식 2단원(기본해와 전체 공간)에서 증명되어 번호로 인용하는 것: `fundamental-solution-of-the-laplacian`의 (1)–(5) ((1) 조화와 도함수의 크기 (2) 유량 1 (3) **원점의 값을 준다** (4) 크기 (5) **구면 위의 평균**과 방사형 밀도), `newtonian-potential`의 (1)–(6) ((1) 미분은 f 로 (2) **lap New f = f**, f ∈ C_c² (3) 대칭 (4) 모든 해 (5) 로그 퍼텐셜과 같다 (6) φ = New(lap φ)), `newtonian-potential-of-bounded-data`의 (1)–(6) ((1) **C¹** (2) 기울기의 로그 립시츠 (3) 자료 없는 곳에서 조화 (4) 매끄러운 곳 (5) C² 가 아닐 수 있다 (6) 시험함수로 쓴 꼴), `hoelder-continuous-data-for-the-poisson-equation`의 (1)–(6) ((1) 이계 도함수의 식 (2) **이계 도함수의 횔더 어림**, 0 < α < 1 (3) **연속만으로는 모자란다** (4) 고전적 해 (5) 공에서의 상쇄 (6) 한 점을 뺀 조화함수), `newtonian-potential-at-infinity`의 (1)–(4) ((1) 멀리서의 어림 (2) n ≥ 3, 2, 1 에서의 유일성 (3) 다중극 (4) 다항식 크기의 조화함수), `radial-poisson-equation`의 (1)–(3) ((1) 모든 해 (2) **뉴턴의 정리** (3) 밀도 1 인 공).

라플라스 방정식과 푸아송 방정식 3단원(그린 함수와 영상법)에서 증명되어 번호로 인용하는 것: `green-function-of-a-bounded-domain`의 (1)–(7) ((1) 정해진다 (2) **부호와 아래 한계** (3) 극에 연속 (4) 영역에 단조 (5) 원판, 구간 (6) 연속인 경계값 (7) 폐포의 내부), `representation-by-green-functions`의 (1)–(4) ((1) **u = ∫𝔊f** (2) **대칭** (3) 크기 Mρ²/(2n) (4) 경계값까지의 식), `green-function-of-a-ball`의 (1)–(5) ((1) 식 (2) 부호와 대칭 (3) 구면에서의 미분계수 (4) 원판 (5) 영상 전하), `poisson-kernel-of-a-ball`의 (1)–(5) ((1) 성질 (2) **공의 디리클레 문제** (3) 중심의 기울기 (4) 평균값 성질의 역 (5) **고른 극한**), `green-function-of-the-half-space`의 (1)–(5) ((1) 성질 (2) 핵 (3) **유계 경계값** (4) 유계가 아닌 해 (5) 푸아송 방정식), `method-of-images`의 (1)–(7) ((1) **방의 그린 함수** (2) 무한대와 유일성 (3) 공으로 자르기 (4) 2π/3 쐐기 (5) 각 π/m (6) 노이만 (7) 푸아송 방정식), `images-in-a-slab`의 (1)–(5) ((1) 수렴 (2) 성질 (3) 지수 감소 (4) 평면의 띠 (5) 유일성), `conformal-mapping-method`의 (1)–(4) ((1) 옮기기 (2) 단순 닫힌 곡선의 안쪽 (3) 단일연결 (4) 모든 쐐기).

라플라스 방정식과 푸아송 방정식 4단원(조화함수의 성질)에서 증명되어 번호로 인용하는 것: `harnack-inequality-in-rn`의 (1)–(6) ((1) **부등식**, 3ⁿ (2) 최선 (3) 콤팩트 집합 (4) **위로 향한 족** (5) 진동의 감소 (6) 한쪽으로 유계이면 상수), `removable-singularity-in-rn`의 (1)–(3) ((1) **제거** (2) 중심값 문제 (3) 조건은 줄일 수 없다), `kelvin-transform`의 (1)–(6) ((1) 거리 (2) **라플라시안** (3) 무한대에서 정칙 (4) 크기 (5) 동차다항식 (6) 공과 반공간), `reflection-principle-in-rn`의 (1)–(4) ((1) 홀 (2) 짝 (3) 구면 (4) 평평한 경계까지 매끄러움), `maximum-principle-for-elliptic-operators`의 (1)–(5) ((1) 약한 최대 원리 (2) 비교 (3) **크기** (4) c > 0 이면 거짓 (5) 좁은 영역), `hopf-boundary-point-lemma`의 (1)–(4) ((1) **보조정리** (2) **강한 최대 원리** (3) 노이만과 상수 (4) 안쪽 공이 없으면 거짓), `real-analyticity-of-harmonic-functions`의 (1)–(4) ((1) 도함수의 어림 (2) **테일러 급수** (3) 유일한 연장 (4) 매끄럽기만 한 함수).

라플라스 방정식과 푸아송 방정식 5단원(변수분리와 고유함수 전개)에서 증명되어 번호로 인용하는 것: `separation-of-variables-for-laplace-equation`의 (1)–(4) ((1) **유한 합으로 정당화** (2) 직사각형 (3) 직사각형의 노이만 문제 (4) 뛰는 자료), `dirichlet-problem-on-a-box-by-series`의 (1)–(4) ((1) 윗면 (2) 나머지 면 (3) **모든 면** (4) 한 면만 1), `dirichlet-problem-in-a-cylinder`의 (1)–(4) ((1) 윗면 (2) 축까지의 거리만 (3) 1 (4) 옆면), `solid-harmonic-expansions`의 (1)–(6) (n = 3. (1) 안 (2) 바깥 (3) 두 구면 사이 (4) 노이만 (5) 로뱅 (6) 푸아송 핵), `eigenfunction-expansion-for-the-poisson-equation`의 (1)–(6) ((1) 존재 (2) 급수 (3) 상자와 원판 (4) **공명** (5) 안쪽의 도함수 (6) n ≤ 3 에서 고른 수렴), `rate-of-eigenfunction-expansions`의 (1)–(4) ((1)(2) 꼬리 (3) 정사각형 (4) 한 변수의 전개), `torsion-of-a-square-bar`의 (1)–(5) ((1) 원 (2) 정사각형 (3) 아래 어림 (4) 넓이가 같은 원과 (5) 단조성).

라플라스 방정식과 푸아송 방정식 6단원(일반 영역에서의 존재)에서 증명되어 번호로 인용하는 것: `subharmonic-function`의 (1)–(8) ((1) **최대 원리와 비교** (2) **모든 공에서** (3) 만드는 법 (4) 둘 다이면 조화 (5) **C² 이면 lap u ≥ 0** (6) 공에서 바꾸기 (7) 거듭제곱과 기본해 (8) 한 변수이면 볼록), `perron-method`의 (1)–(5) ((1) **조화** (2) 고전적 해가 있을 조건 (3) 비교 (4) 놓치는 경계값 (5) 끼우기), `regular-boundary-point`의 (1)–(6) ((1) **장벽이 있으면 정칙** (2) 거꾸로(정칙과의 동치) (3) **국소적이다** (4) 바깥 공 (5) n = 1 (6) 고립점), `exterior-cone-condition`의 (1)–(4) ((1) 식 (2) **장벽** (3) 볼록·립시츠 그래프 (4) 평면의 쐐기), `dirichlet-problem-for-continuous-data`의 (1)–(5) ((1) **풀리는 영역** (2) **푸아송 방정식** (3) 크기와 유일성 (4) 그린 함수를 넓히기 (5) 에너지가 무한한 해), `lebesgue-spine`의 (1)–(4) (n = 3. (1)(2) 퍼텐셜 (3) **정칙이 아닌 점** (4) 굵기), `exterior-dirichlet-problem`의 (1)–(5) ((1) **존재와 유일성**, n ≥ 3 (2) 크기 (3) **용량** (i) 범위 (ii) 단조 (iii) 늘이기 (iv) 공 (4) 유계인 해 전체 (5) 평면).

라플라스 방정식과 푸아송 방정식 7단원(변분과 정칙성)에서 증명되어 번호로 인용하는 것: `approximation-on-smooth-domains`의 (1)–(5) ((1) **C^∞ 의 조밀성** (2) 경계의 층 (3) **𝐇¹(Ω) → 𝐋²(Ω) 의 콤팩트성** (4) 푸앵카레–비르팅거(연결) (5) 안쪽으로 미는 흐름), `boundary-trace-on-smooth-domains`의 (1)–(8) ((1) **존재** (2) 크기 (3) **부분적분** (4) **핵은 𝐇¹₀** (5) 콤팩트 (6) 상은 조밀, n ≥ 2 에서 전사가 아니다 (7) 원판 (8) 곱하기), `neumann-and-robin-problems-in-weak-form`의 (1)–(4) ((1) **노이만** (2) 로뱅 (3) 고윳값 (4) 고전적 해와의 동치), `fredholm-alternative-for-elliptic-equations`의 (1)–(5) ((1) 고르딩 부등식 (2) **양자택일** (3) 풀릴 조건 (4) 라플라시안 (5) b = 0), `regularity-at-a-flat-boundary`의 (1)–(3) ((1) 𝐇² (2) 차수 올리기 (3) 연속함수로 읽기), `regularity-up-to-the-boundary`의 (1)–(6) (디리클레 조건만. (1) **𝐇^{k+2}** (2) **매끄러운 자료** (3) 고유함수 (4) 그린 함수와 푸아송 식 (5) 모서리 (6) 연속함수로 읽기), `interior-schauder-estimate`의 (1)–(4) ((1) **어림**, 0 < α < 1 (2) 약한 해가 고전적 해 (3) 높은 차수 (4) α = 0, 1 에서는 거짓).

라플라스 방정식과 푸아송 방정식 8단원(수치 방법)에서 증명되어 번호로 인용하는 것: `five-point-scheme`의 (1)–(5) ((1) 이산 최대 원리 (2) 안정성 (3) 답이 하나 (4) ρ²/4 (5) 정확한 다항식), `error-of-the-five-point-scheme`의 (1)–(4) ((1) 식의 오차 Mh²/6 (2) **오차 Mh²/48** (3) 사인의 예 (4) 외삽), `solving-the-five-point-equations`의 (1)–(6) ((1) 고윳값 (2) 조건수 (3) 반복법 (4) 최선의 ω (5) 켤레기울기 (6) 사인 변환), `linear-finite-elements-on-triangles`의 (1)–(5) ((1) 기저 (2) 답이 하나 (3) 코탄젠트 식 (4) 5점 차분법과의 관계 (5) 최대 원리), `interpolation-error-on-triangles`의 (1)–(4) ((1) 변에서 평균이 0 인 함수 (2) 기울기의 오차 (3) 점마다의 오차. 여기까지 직각이등변삼각형 (4) 일반 삼각형), `finite-element-error-for-the-poisson-equation`의 (1)–(5) ((1) 정사각형의 𝐇² (2) **기울기 Ch** (3) **C²h²** (4) 에너지 (5) 일반 다각형에서의 수렴), `poisson-equation-numerical-examples`의 (1)–(4) ((1) 오차를 셈하는 식 (2) 정사각형의 참값 (3)(4) L자 영역).

라플라스 방정식과 푸아송 방정식 9단원(방법 고르기)에서 증명되어 번호로 인용하는 것: `choosing-a-method-for-the-poisson-equation`의 (1)–(2) ((1) 자료 나누기 (2) **후보의 오차**), `one-poisson-problem-by-several-methods`의 (1)–(5) ((1) 두 급수 (2) 가운데 값 (3) 반원판 (4) 여러 방법의 값 (5) 이차식 자료), `domains-where-methods-fail`의 (1)–(7) ((1) 120도 쐐기 (2) L자 (3) 구멍 (4) 가시 (5) 연속이기만 한 자료 (6) 유일성이 깨지는 곳 (7) 총량이 0 이 아닌 전하).

## 인용할 때 조심할 것

- **부호**: u = ∫𝔊f 는 lap u = f 의 해이다. −lap u = f 에 쓰려면 부호를 바꾼다.
- 𝔊_Ω 는 유계이고 모든 경계점에서 바깥 공 조건이 있는 영역에서 정한다. 정칙인 경계점만 있는 영역의 것은 `dirichlet-problem-for-continuous-data` (4)에서 넓힌 것이다. 반공간·방·판의 것은 저마다 따로 정했다.
- `green-function-of-a-bounded-domain` (2)의 순부등식은 극이 든 연결 성분에서만이다. 다른 성분에서는 𝔊 = 0 이다. `regularity-up-to-the-boundary` (4)의 ∂_ν𝔊 > 0 도 그러하다.
- `representation-by-green-functions` (4)는 경계가 매끄럽고 고치는 항이 C¹(Ω̄) 일 때이다. 매끄러운 영역에서 그것이 늘 그렇다는 것은 7단원의 `regularity-up-to-the-boundary` (4)이다. 3단원의 것만으로 쓰지 않는다.
- Poi_R 은 평균에 맞춘 것이다. 넓이로 적분할 때는 nκ_nR^{n−1} 로 나눈다.
- `hoelder-continuous-data-for-the-poisson-equation` (2)와 `interior-schauder-estimate` 는 0 < α < 1 이다. α = 1 은 거짓이다. 뒤의 것은 **안쪽에서만**이고 라플라시안에만 쓴다.
- `maximum-principle-for-elliptic-operators` 는 (1)–(3)이 c ≤ 0 일 때의 것이고(c > 0 이면 (4)처럼 거짓일 수 있다. 좁은 영역은 (5)) (3)의 상수 C_L 은 영역이 드는 띠의 너비 d 와 λ, b₀ 에 따른다.
- `hopf-boundary-point-lemma` (1)은 그 점에서 안쪽 공 조건이 있어야 한다. 매끄러운 영역은 `bounded-domain-with-smooth-boundary` (4)로 만족한다.
- `eigenfunction-expansion-for-the-poisson-equation` (6)의 고른 수렴은 n ≤ 3 이고 바깥 공 조건이 있을 때이다. 급수를 두 번 항별로 미분하는 것은 안쪽에서만 (5)로 한다.
- 버금조화는 **연속함수**에만 정했다. 위쪽 반연속인 함수의 이론은 없다.
- `perron-method` (1)은 경계에 아무 가정이 없어도 되지만, 그 조화함수가 경계값에 닿는 것은 정칙인 점에서만이다. 한 점이 정칙인지를 판정하는 필요충분조건(위너)은 없고, 있는 것은 바깥 공·바깥 원뿔·국소성이다.
- `exterior-dirichlet-problem` (1)–(4)는 n ≥ 3 이다. 평면에서는 무한대에서의 값을 정할 수 없고((5)) 용량 𝔠 도 정하지 않는다.
- `neumann-and-robin-problems-in-weak-form` (1)과 (2)는 연결일 때이다. (4)는 u 가 이미 C² ∩ C¹(Ω̄) 일 때의 동치이지 약한 해가 그렇게 매끄럽다는 말이 아니다.
- `regularity-up-to-the-boundary` 는 디리클레 조건이고 경계가 C^∞ 일 때이다. 다각형에서는 쓰지 못한다. 정사각형의 𝐇² 만 `finite-element-error-for-the-poisson-equation` (1)에 따로 있고, 일반 다각형에서는 (5)의 수렴만 있으며 빠르기는 없다.
- 5점 차분법의 오차 `error-of-the-five-point-scheme` (1)(2)는 해의 사계 도함수가 유계일 때이다. 모서리에서 자료가 맞지 않으면 그렇지 않을 수 있다.
- `boundary-value-problems-for-the-laplacian` 은 유일성의 항목이다. 존재는 디리클레가 6단원, 노이만·로뱅이 7단원(약한 해)이다.

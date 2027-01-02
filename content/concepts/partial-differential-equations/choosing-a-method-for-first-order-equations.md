---
title: 1계 방정식의 방법 고르기
title_en: Choosing a Method for First-Order Equations
aliases: [1계 편미분방정식 풀이법의 선택, 보존법칙의 풀이 전략, 해밀턴–야코비 방정식의 풀이 전략, how to choose a method for first-order PDE]
kind: method
field: partial-differential-equations
msc: ["35F25", "35L65", "35F21"]
level: grad
summary: 1계 방정식이나 보존법칙 문제를 받았을 때 방정식의 꼴과 자료와 묻는 것을 보고 방법을 고르는 차례와 표이다. 방법마다 어떤 순서로 하고 어디서 막히는지를 목록으로 모은다. 이 차례를 받치는 네 사실, 곧 후보의 확인, 이차식 유량을 버거스 방정식으로 바꾸기, 대칭의 이어받기, 값의 범위와 총량의 검산을 증명한다.
requires: [integrable-functions-continuous-in-time, entropy-solution, gradient-blow-up, viscosity-solution, method-of-characteristics-for-quasilinear-equations, local-solution-by-characteristics, envelope-of-solutions, riemann-problem-with-convex-flux, wave-interactions, riemann-problem-with-general-flux, front-tracking, existence-of-entropy-solutions, lax-oleinik-formula, equal-area-rule, decay-of-entropy-solutions, n-wave-asymptotics, cole-hopf-transformation, viscous-shock-profile, hopf-lax-formula, hamilton-jacobi-bellman-equation, comparison-principle-for-viscosity-solutions, eikonal-equation, distance-function-and-the-eikonal-equation, linear-hyperbolic-system, riemann-problem-for-shallow-water, dam-break-problem, finite-volume-method, godunov-flux, rankine-hugoniot-condition, entropy-condition-for-shocks, nonconservative-schemes-and-wrong-shock-speeds, smooth-solutions-of-the-hamilton-jacobi-equation, l1-contraction-for-entropy-solutions]
sources:
  - ref: ketcheson-leveque-delrazo-riemann-problems
    loc: "Traffic_flow.ipynb 칸 9, 21, 26, Burgers.ipynb 칸 17, The entropy condition 칸 25와 Convexity 칸 26, Nonconvex_scalar.ipynb 칸 1–2"
    checked: original
    note: "유량이 볼록한지 오목한지 어느 쪽도 아닌지에 따라 도약에서 나오는 파를 가르는 생각을 단계 4에서 썼다. 출처는 이계도함수의 부호가 바뀌지 않으면 오목한 유량도 convex 라고 부른다. 리만 문제의 해가 x 와 t 를 같은 배수로 늘여도 그대로라는 설명(Burgers 칸 17, Traffic_flow 칸 21)은 (3)의 (i)의 한 예이다. 절차와 표와 목록은 이 강의의 항목들을 모은 것이고, (1)–(4)의 진술과 증명은 이 사이트에서 썼다."
  - ref: dionne-partial-differential-equations
    loc: "shock_waves.tex, Rarefaction Waves 소절의 척도 변환 (631–636행), Existence and Uniqueness 소절의 정리 (800–823행)"
    checked: original
    note: "출처는 (x, y)를 (μx, μy)로 바꾼 함수도 해라는 것을 적고 x/y 만의 함수인 해를 찾는다. (3)의 (i)과 같은 생각이다. 정리는 초깃값의 범위에서 이계도함수가 양수인 유량함수에서, 절댓값이 초깃값의 상한을 넘지 않고 한쪽 기울기의 상한이 C/y 인 해가 있다는 것과, 시각에 대한 연속을 더 가정하면 그런 해가 하나뿐이라는 것을 말한다. (1)의 유일성과 (4)의 (i)의 앞부분에 견줄 수 있다. 이 항목의 (1)과 (4)는 국소 립시츠인 유량함수의 엔트로피 해에 대한 것이고 이계도함수를 가정하지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$E_T$, $G_T$, 거의 같다는 말과 거의 $g \le h$라는 말은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이고, 국소 립시츠와 엔트로피 해는 [[entropy-solution|엔트로피 짝과 엔트로피 해]]의 것이다.

**쓸 수 있는 때.** 1계 방정식, 보존법칙이나 그 연립, 해밀턴–야코비 방정식의 문제가 자료와 함께 주어졌고 어느 방법부터 해 볼지 정하려고 할 때이다. 작은 점성이 붙은 보존법칙도 여기에 넣는다.

**절차.**

- (단계 1) 방정식의 꼴과 묻는 것을 적는다. 묻는 것은 가까운 곳의 해, 해의 식, 충격파의 자리, 긴 시간의 모양, 몇 점에서의 수 가운데 무엇인가.
- (단계 2) 매끄러운 해가 언제까지 있는지 본다. 보존법칙이면 [[gradient-blow-up|매끄러운 해와 기울기의 폭발]]의 $T^*$을 계산한다. 매끄러운 해가 처음부터 없으면 $T^* = 0$으로 읽는다. 묻는 시각이 $T^*$보다 작으면 특성직선으로 끝난다. 아니면 어떤 뜻의 해를 찾는지 정한다. 보존법칙은 엔트로피 해, 해밀턴–야코비 방정식은 [[viscosity-solution|점성해]]이다.
- (단계 3) 문제를 줄인다. 유량함수가 이차식이면 버거스 방정식으로 바꾸고((2)), 자료의 대칭으로 변수를 줄인다((3)). 유량함수는 초깃값의 범위에서만 보면 된다((4)).
- (단계 4) 초깃값의 범위에서 유량함수나 해밀토니안이 볼록한지, 오목한지, 어느 쪽도 아닌지 가린다.
- (단계 5) 아래 표에서 방법을 고르고, 표 다음의 목록에서 쓸 때와 차례와 막히는 곳을 본다.
- (단계 6) 얻은 함수를 후보로 보고 확인한다. 조각마다 매끄러우면 (1)로, 해밀턴–야코비 방정식이면 점성해의 정의와 비교 원리로 한다. 값의 범위와 총량은 언제나 검산한다((4)).

| 방정식 | 자료나 물음 | 먼저 볼 방법 |
|---|---|---|
| 준선형 1계 방정식 | 초곡면의 자료, 가까운 곳의 해 | [[method-of-characteristics-for-quasilinear-equations\|특성곡선]] |
| 완전 비선형 1계 방정식 | 초곡면의 자료, 가까운 곳의 해 | [[local-solution-by-characteristics\|특성띠]], 해의 족을 알면 [[envelope-of-solutions\|포락면]] |
| 보존법칙 | 매끄러운 초깃값, $T^*$까지 | [[gradient-blow-up\|특성직선]] |
| 보존법칙, 볼록이나 오목 | 상수 조각으로 된 초깃값 | [[riemann-problem-with-convex-flux\|리만 문제]]와 [[wave-interactions\|파의 만남]] |
| 보존법칙, 어느 쪽도 아님 | 도약 하나 | [[riemann-problem-with-general-flux\|오셔의 공식]] |
| 보존법칙 | 상수 조각이 많거나 존재를 묻는다 | [[front-tracking\|파면 추적]], [[existence-of-entropy-solutions\|엔트로피 해의 존재]] |
| 보존법칙, $F''$이 양수인 수 이상 | 일반 초깃값, 충격파의 자리 | [[lax-oleinik-formula\|랙스–올레이닉 공식]], [[equal-area-rule\|등면적 법칙]] |
| 보존법칙, $F''$이 양수인 수 이상 | 긴 시간의 모양 | [[decay-of-entropy-solutions\|엔트로피 해의 감소]], 버거스이면 [[n-wave-asymptotics\|N-파]] |
| 점성이 붙은 보존법칙 | 이차식 유량의 해, 충격파의 모양 | [[cole-hopf-transformation\|콜–호프 변환]], [[viscous-shock-profile\|점성 충격파]] |
| $\partial_tw + H(\operatorname{grad}_xw) = 0$, $H$는 볼록이고 초선형 | 립시츠 초깃값 | [[hopf-lax-formula\|호프–랙스 공식]] |
| $H$가 $x$에 따르거나 볼록이 아님 | 해가 무엇이고 하나뿐인가 | [[hamilton-jacobi-bellman-equation\|가치함수]], [[comparison-principle-for-viscosity-solutions\|비교 원리]] |
| 아이코날 방정식 | 초곡면 가까이, 또는 영역 전체 | 차례로 [[eikonal-equation\|광선]], [[distance-function-and-the-eikonal-equation\|거리함수]] |
| 상수계수 연립 | 일반 초깃값 | [[linear-hyperbolic-system\|대각화]] |
| 얕은 물 방정식 | 도약 하나 | [[riemann-problem-for-shallow-water\|1-파와 2-파]], [[dam-break-problem\|댐 붕괴]] |
| 스칼라 보존법칙 | 수로 된 답 | [[finite-volume-method\|유한부피법]], [[godunov-flux\|고두노프 유량]] |

**방법마다 언제, 어떤 차례로, 어디서 막히는가.**

- **특성곡선, 특성띠.** (언제) 계수와 자료가 연속미분가능하고 자료 가까이의 해만 필요할 때. (차례) 비특성 조건을 본다. 자료에서 나온 곡선의 상미분방정식을 푼다. 매개변수를 $x$로 되돌린다. (막히는 곳) 비특성 조건이 깨진 자료. 곡선이 서로 만난 뒤.
- **포락면.** (언제) 매개변수가 있는 해의 족을 이미 알 때. (차례) 자료가 있으면 그것에 맞게 족의 매개변수를 줄인다. 매개변수로 미분한 식이 $0$이 되게 매개변수를 정한다. 다시 넣는다. (막히는 곳) 그런 족을 못 찾을 때. 매개변수가 풀리지 않는 점.
- **도약과 엔트로피 조건.** (언제) 해의 꼴을 짐작했거나 다른 방법으로 얻은 함수를 확인할 때. (차례) 조각마다 방정식을 푼다. [[rankine-hugoniot-condition|빠르기]]를 맞춘다. [[entropy-condition-for-shocks|올레이닉 조건]]을 본다. (막히는 곳) 후보가 없으면 시작할 수 없다. 둘째 단계에서 그치면 해가 여럿이다.
- **리만 문제, 파의 만남.** (언제) 초깃값이 몇 개의 상수 조각이고 유량이 볼록하거나 오목할 때. (차례) 도약마다 파를 놓는다. 처음 만나는 시각을 구한다. 만난 점에서 다시 푼다. (막히는 곳) 초깃값이 상수 조각이 아닐 때. 충격파의 상미분방정식이 식으로 안 풀릴 때.
- **파면 추적.** (언제) 유량의 모양을 모르거나 볼록이 아닐 때, 해가 있다는 것을 보일 때. (차례) 유량을 꺾은선으로, 초깃값을 계단으로 바꾼다. 도약을 껍질로 나눈다. 충돌마다 다시 나눈다. (막히는 곳) 식이 아니라 근사를 준다. 손으로는 충돌이 많다.
- **호프–랙스.** (언제) $H$가 볼록이고 초선형이며 초깃값이 립시츠일 때. (차례) 켤레함수 $\mathsf{L}$을 구한다. $y$에 대한 최솟값을 구한다. (막히는 곳) $H$가 볼록이 아니거나 $x$에 따를 때. 초깃값이 일차식보다 빨리 작아질 때.
- **랙스–올레이닉, 등면적.** (언제) $F''$이 양수인 수 이상이고 초깃값이 아무 유계함수일 때. $F''$이 음수인 수 이하이면 부호를 바꾸어 쓴다. (차례) $h = \int_0^y f$를 구한다. 후보 $y$의 값을 견준다. 가장 큰 최소점으로 $u$를 적는다. (막히는 곳) $F''$이 $0$이 되거나 부호가 바뀌는 유량. 접힌 데가 여럿이면 넓이만으로 안 정해진다.
- **콜–호프.** (언제) 점성 버거스 방정식이거나 이차식 유량에 점성이 붙었을 때. (차례) 초깃값을 적분해 지수에 올린다. 열방정식을 푼다. 로그를 미분한다. (막히는 곳) 이차식이 아닌 유량. 점성이 아주 작으면 지수가 너무 작아 수로 계산하기 어렵다.
- **점성해.** (언제) 해가 꺾이고 공식이 없거나, 공식이 준 함수가 답인지 확인할 때. (차례) 후보를 만든다. 꺾인 점에서 시험함수를 대 본다. 비교 원리로 유일성을 얻는다. (막히는 곳) 식을 주지 않는다. 충격파를 가진 $u$가 아니라 적분한 $w$에 쓴다.
- **연립의 리만 문제.** (언제) 계수가 상수이거나 얕은 물에서 도약이 하나일 때. (차례) 고윳값과 고유벡터를 구한다. 파마다 갈 수 있는 상태의 곡선을 그린다. 곡선의 만나는 점이 가운데 상태이다. (막히는 곳) 대각화되지 않는 행렬. 얕은 물에서 $v_r - v_l$이 커서 가운데가 마를 때.
- **유한부피법.** (언제) 식이 필요 없고 수가 필요할 때. 유량과 초깃값의 모양을 가리지 않는다. (차례) 값의 범위와 $\Lambda$를 구한다. 단조인 수치 유량을 고른다. $r\Lambda \le 1$로 걸음을 정한다. (막히는 곳) CFL 조건을 어길 때. [[nonconservative-schemes-and-wrong-shock-speeds|보존꼴이 아닌 식]]은 충격파의 빠르기가 틀린다.

**안 되는 때.** 표는 처음 해 볼 방법을 알려 줄 뿐이고 가정은 각 항목에서 확인해야 한다. 변수계수 연립, 얕은 물 방정식의 일반 초깃값, 공간의 차원이 둘 이상인 보존법칙은 이 표에 없다. 막히는 곳에서도 계산은 탈 없이 끝나는 일이 많으므로 단계 6을 건너뛰면 안 된다.

이 차례는 다음 사실에 기댄다. $F : \mathbb{R} \to \mathbb{R}$는 국소 립시츠이다.

1. (**후보의 확인**) $u : E_T \to \mathbb{R}$가 [[rankine-hugoniot-condition|랭킨–위고니오 조건]]의 뜻으로 $Z$ 밖에서 조각마다 매끄럽고, $G_T - Z$에서 $\partial_2u + \partial_1(F(u)) = 0$이며, 모든 곡선점에서 그 조건의 등식과 [[entropy-condition-for-shocks|올레이닉 조건]]이 성립하면 $u$는 $F$의 엔트로피 해이다. 초깃값이 $u(\cdot, 0)$과 거의 같은 $E_T$ 위의 $F$의 엔트로피 해는 모두 $u$와 거의 같다.
2. (**이차식 유량은 버거스 방정식이다**) $F(s) = As^2 + Bs + C$이고 $A \ne 0$이라 하자. $z : E_T \to \mathbb{R}$가 초깃값이 $f$인 $F$의 엔트로피 해인 것은 정확히 $2Az + B$가 초깃값이 $2Af + B$인 유량함수 $\frac12s^2$의 엔트로피 해일 때이다.
3. (**대칭은 이어진다**) $u$가 초깃값이 $f$인 $E_\infty$ 위의 $F$의 엔트로피 해라 하자.
   - (i) $\lambda > 0$이고 $f(\lambda x)$와 $f(x)$가 $x$의 함수로 거의 같으면 $u(\lambda x, \lambda t)$와 $u(x, t)$는 거의 같다.
   - (ii) $x_0$이 실수이고 $f(x + x_0)$과 $f(x)$가 거의 같으면 $u(x + x_0, t)$와 $u(x, t)$는 거의 같다.
   - (iii) 모든 $s$에서 $F(-s) = F(s)$이고 $-f(-x)$와 $f(x)$가 거의 같으면 $-u(-x, t)$와 $u(x, t)$는 거의 같다.
4. (**검산**) $u$가 초깃값이 $f$인 $E_T$ 위의 $F$의 엔트로피 해라 하자.
   - (i) $\alpha \le \beta$이고 거의 $\alpha \le f$, 거의 $f \le \beta$이면 거의 $\alpha \le u$이고 거의 $u \le \beta$이다. 모든 점에서 $\alpha \le u \le \beta$이고 $[\alpha, \beta]$에서 $F$와 같은 국소 립시츠 함수 $G$가 있으면 $u$는 $G$의 엔트로피 해이기도 하다.
   - (ii) $k$가 실수이고 $f - k$가 $\mathbb{R}$에서 절대적분가능하면, 모든 $t \in [0, T)$에서 $u(\cdot, t) - k$도 그렇고 $\int_{\mathbb{R}} (u(x, t) - k)\,dx = \int_{\mathbb{R}} (f - k)$이다.
:::

:::english
The sets $E_T$, $G_T$, almost equality and the phrase "almost $g \le h$" are those of the entry on bounded functions continuous in time; locally Lipschitz functions and entropy solutions are those of the entry on entropy solutions.

**When it applies.** A problem for a first-order equation, a conservation law or a system of them, or a Hamilton–Jacobi equation is given with its data, and one has to decide which method to try first. Conservation laws with a small viscosity are included.

**Procedure.**

- (Step 1) Write down the form of the equation and what is asked: a solution near the data, a formula, the position of a shock, the shape for long times, or numbers at a few points.
- (Step 2) See how long a smooth solution exists. For a conservation law compute $T^*$ of the entry on gradient blow-up, reading $T^* = 0$ if there is no smooth solution at all. If the time asked about is less than $T^*$, characteristic lines finish the problem. Otherwise decide in which sense a solution is sought: an entropy solution for a conservation law, a viscosity solution for a Hamilton–Jacobi equation.
- (Step 3) Reduce the problem. Turn a quadratic flux into Burgers' equation ((2)) and use symmetries of the data to reduce the variables ((3)). The flux matters only on the range of the initial value ((4)).
- (Step 4) Decide whether the flux or the Hamiltonian is convex, concave or neither on the range of the initial value.
- (Step 5) Choose a method from the table below, and read when to use it, its steps and its obstacles in the list after it.
- (Step 6) Regard the function obtained as a candidate and verify it: by (1) if it is piecewise smooth, by the definition of viscosity solutions and the comparison principle for a Hamilton–Jacobi equation. Always check the range and the total amount ((4)).

| Equation | Data or question | Method to try first |
|---|---|---|
| quasilinear, first order | data on a hypersurface, solution nearby | characteristic curves |
| fully nonlinear, first order | data on a hypersurface, solution nearby | characteristic strips; envelopes if a family of solutions is known |
| conservation law | smooth initial value, up to $T^*$ | characteristic lines |
| conservation law, convex or concave | piecewise constant initial value | Riemann problems and wave interactions |
| conservation law, neither | a single jump | Osher's formula |
| conservation law | many constant pieces, or existence | front tracking; existence of entropy solutions |
| conservation law, $F''$ at least a positive number | general initial value, position of a shock | the Lax–Oleinik formula; the equal-area rule |
| conservation law, $F''$ at least a positive number | shape for long times | decay of entropy solutions; N-waves for Burgers' equation |
| conservation law with viscosity | solution for a quadratic flux, shape of a shock | the Cole–Hopf transformation; viscous shock profiles |
| $\partial_tw + H(\operatorname{grad}_xw) = 0$ with $H$ convex and superlinear | Lipschitz initial value | the Hopf–Lax formula |
| $H$ depends on $x$ or is not convex | what the solution is and whether it is unique | value functions; the comparison principle |
| eikonal equation | near a hypersurface, or on a whole domain | rays; the distance function, respectively |
| system with constant coefficients | general initial value | diagonalization |
| shallow water equations | a single jump | 1-waves and 2-waves; the dam break |
| scalar conservation law | numerical values | the finite volume method; the Godunov flux |

**When to use each method, its steps and its obstacles.**

- Characteristic curves and strips. (When) The coefficients and the data are continuously differentiable and only the solution near the data is needed. (Steps) Check the noncharacteristic condition; solve the ordinary differential equations of the curves leaving the data; express the parameters in $x$. (Obstacles) Characteristic data; after the curves meet.
- Envelopes. (When) A family of solutions with parameters is already known. (Steps) If there are data, reduce the parameters to fit them; choose the parameters so that the derivative in them vanishes; substitute back. (Obstacles) No such family is found; points where the parameters cannot be solved for.
- Jump and entropy conditions. (When) The form of the solution has been guessed, or a function found by another method is to be verified. (Steps) Solve the equation in each piece; match the speeds; check the Oleinik condition. (Obstacles) Nothing starts without a candidate; stopping at the second step leaves many solutions.
- Riemann problems, wave interactions. (When) The initial value consists of a few constant pieces and the flux is convex or concave. (Steps) Put a wave at each jump; find the first meeting time; solve again at the meeting point. (Obstacles) The initial value is not piecewise constant; the equation of the shock has no solution in closed form.
- Front tracking. (When) The flux is not convex or its shape is unknown, or existence is to be shown. (Steps) Replace the flux by a polygonal one and the initial value by a step function; split jumps by the hull; split again at each collision. (Obstacles) Gives an approximation, not a formula; many collisions to follow by hand.
- Hopf–Lax. (When) $H$ is convex and superlinear and the initial value is Lipschitz. (Steps) Find the conjugate $\mathsf{L}$; minimize over $y$. (Obstacles) $H$ is not convex or depends on $x$; the initial value decreases faster than linearly.
- Lax–Oleinik, equal areas. (When) $F''$ is at least a positive number and the initial value is any bounded function; if $F''$ is at most a negative number, change signs first. (Steps) Find $h = \int_0^y f$; compare the values at the candidates $y$; write $u$ with the largest minimizer. (Obstacles) Fluxes for which $F''$ vanishes or changes sign; areas alone do not decide when there are several folds.
- Cole–Hopf. (When) The equation is the viscous Burgers equation or has a quadratic flux with viscosity. (Steps) Integrate the initial value and put it in an exponent; solve the heat equation; differentiate the logarithm. (Obstacles) Fluxes that are not quadratic; for very small viscosity the exponentials are too small for numerical work.
- Viscosity solutions. (When) The solution has corners and there is no formula, or the function given by a formula is to be verified. (Steps) Make a candidate; test it at the corners; get uniqueness from the comparison principle. (Obstacles) Gives no formula; it applies to the integrated function $w$, not to $u$ with shocks.
- Riemann problems for systems. (When) The coefficients are constant, or the shallow water data have a single jump. (Steps) Find eigenvalues and eigenvectors; draw for each wave the curve of states it can reach; the intersection is the middle state. (Obstacles) Matrices that are not diagonalizable; for shallow water, $v_r - v_l$ so large that the middle is dry.
- Finite volumes. (When) Numbers are needed rather than a formula; the shapes of the flux and the initial value do not matter. (Steps) Find the range and $\Lambda$; choose a monotone numerical flux; choose the step by $r\Lambda \le 1$. (Obstacles) The CFL condition is violated; schemes not in conservation form give wrong shock speeds.

**When it fails.** The table only says which method to try first; the hypotheses must be checked in each entry. Systems with variable coefficients, general initial values for the shallow water equations and conservation laws in two or more space dimensions are not in the table. Even at the obstacles the computation often ends without any trouble, so Step 6 must not be skipped.

The procedure rests on the following facts, in which $F : \mathbb{R} \to \mathbb{R}$ is locally Lipschitz.

1. (Verifying a candidate) Let $u : E_T \to \mathbb{R}$ be piecewise smooth off $Z$ in the sense of the entry on the Rankine–Hugoniot condition, let $\partial_2u + \partial_1(F(u)) = 0$ on $G_T - Z$, and let the equality of that condition and the Oleinik condition hold at every curve point. Then $u$ is an entropy solution for $F$, and every entropy solution for $F$ on $E_T$ whose initial value is almost equal to $u(\cdot, 0)$ is almost equal to $u$.
2. (A quadratic flux is Burgers' equation) Let $F(s) = As^2 + Bs + C$ with $A \ne 0$. Then $z : E_T \to \mathbb{R}$ is an entropy solution for $F$ with initial value $f$ if and only if $2Az + B$ is an entropy solution for the flux $\frac12s^2$ with initial value $2Af + B$.
3. (Symmetry is inherited) Let $u$ be an entropy solution for $F$ on $E_\infty$ with initial value $f$.
   - (i) If $\lambda > 0$ and $f(\lambda x)$ and $f(x)$ are almost equal as functions of $x$, then $u(\lambda x, \lambda t)$ and $u(x, t)$ are almost equal.
   - (ii) If $x_0$ is real and $f(x + x_0)$ and $f(x)$ are almost equal, then $u(x + x_0, t)$ and $u(x, t)$ are almost equal.
   - (iii) If $F(-s) = F(s)$ for all $s$ and $-f(-x)$ and $f(x)$ are almost equal, then $-u(-x, t)$ and $u(x, t)$ are almost equal.
4. (Checks) Let $u$ be an entropy solution for $F$ on $E_T$ with initial value $f$.
   - (i) If $\alpha \le \beta$ and almost $\alpha \le f$ and almost $f \le \beta$, then almost $\alpha \le u$ and almost $u \le \beta$. If $\alpha \le u \le \beta$ at every point and $G$ is a locally Lipschitz function equal to $F$ on $[\alpha, \beta]$, then $u$ is also an entropy solution for $G$.
   - (ii) If $k$ is real and $f - k$ is absolutely integrable on $\mathbb{R}$, then for every $t \in [0, T)$ so is $u(\cdot, t) - k$, and $\int_{\mathbb{R}} (u(x, t) - k)\,dx = \int_{\mathbb{R}} (f - k)$.
:::

## 직관

1계 방정식에는 정보가 곡선을 따라 흐른다는 그림 하나가 있습니다. 방법이 여럿인 것은 그 곡선들이 만난 뒤에 할 일이 여럿이기 때문입니다. 그래서 가장 먼저 물을 것은 묻는 시각까지 곡선이 만나는가입니다. 만나지 않으면 상미분방정식만 풀면 됩니다.

만난 뒤에는 볼록한지가 갈림길입니다. 볼록하면 어느 정보가 이기는지를 최솟값 하나로 정할 수 있습니다. 호프–랙스 공식과 랙스–올레이닉 공식이 그것이고, 콜–호프 변환은 그 최솟값을 부드럽게 만든 것입니다. 볼록이 아니면 이 지름길이 없습니다. 그때에는 도약 하나하나를 껍질로 나누는 방법과 수로 푸는 방법이 남습니다.

보존법칙과 해밀턴–야코비 방정식은 한 변수에서 같은 이야기의 두 면입니다. $w$를 미분하면 $u$이고, $w$의 꺾인 점이 $u$의 충격파입니다. 공식이 필요하면 $w$ 쪽에서 최솟값을 구하고, 충격파의 빠르기가 필요하면 $u$ 쪽에서 봅니다. 한쪽에서 막히면 다른 쪽으로 옮겨 보십시오.

마지막의 확인은 수고에 비해 얻는 것이 많습니다. 가정이 깨져도 계산은 대개 아무 경고 없이 끝나기 때문입니다. 무엇이 어떻게 틀리는지는 [[where-first-order-methods-fail|방법이 안 되는 예]]에 모았습니다. 어떻게 얻은 함수이든 (1)의 세 조건만 맞으면 답이고, 유일성 때문에 다른 답을 걱정할 필요가 없습니다. 짐작으로 얻은 것도 괜찮습니다.

## 왜 올바른가

**(1).** 랭킨–위고니오 조건의 (2)에 의해 $u$는 약한 해입니다. 충격파의 엔트로피 조건의 (1)에 의해 $u$는 엔트로피 해입니다. 유일성은 [[l1-contraction-for-entropy-solutions|엔트로피 해의 L¹ 축소와 유일성]]의 (2)입니다.

**(2).** $v = 2Az + B$라 합시다. $z$가 시각에 이어지는 유계함수인 것과 $v$가 그런 것은 같은 말이고, 초깃값의 관계도 분명합니다. 실수 $k$에 대하여 $\kappa = 2Ak + B$로 두면 $k$가 모든 실수를 지날 때 $\kappa$도 그렇습니다. $|z - k| = \frac{|v - \kappa|}{2|A|}$이고
$$
F(z) - F(k) = \frac{v^2 - \kappa^2}{4A}
$$
입니다. $A > 0$이면 $z$와 $k$의 대소는 $v$와 $\kappa$의 대소와 같고, $A < 0$이면 반대입니다. 크루시코프 유량은 큰 쪽의 유량에서 작은 쪽의 유량을 뺀 것이므로, 어느 경우에나
$$
q_F(z, k) = \frac{1}{2|A|}\,q_{F_0}(v, \kappa)
$$
입니다. 여기서 $F_0(s) = \frac12s^2$입니다. 그러므로 $z$와 $k$에 대한 엔트로피 부등식은 $v$와 $\kappa$에 대한 부등식에 양수 $\frac{1}{2|A|}$을 곱한 것이고, 둘은 같은 말입니다.

**(3).** 엔트로피 해의 (6)에 의해 (i)의 $u(\lambda x, \lambda t)$와 (ii)의 $u(x + x_0, t)$는 $F$의 엔트로피 해입니다. (iii)에서는 그 항목의 (6)의 (ii)에 의해 $-u$가 유량함수 $-F(-s) = -F(s)$의 엔트로피 해이고, (i)에서 $x$를 $-x$로 바꾸면 유량함수의 부호가 다시 바뀌므로 $-u(-x, t)$는 $F$의 엔트로피 해입니다. 가정에 의해 초깃값이 $f$와 거의 같으므로 (1)에서 쓴 유일성에서 결론이 나옵니다.

**(4).** (i) 상수함수는 엔트로피 해의 (4)에 의해 엔트로피 해입니다. 상수 $\alpha$, $u$와 $u$, 상수 $\beta$에 L¹ 축소와 유일성의 (3)을 쓰면 앞의 주장을 얻습니다. 뒤의 주장은 엔트로피 해의 (7)입니다. (ii)는 L¹ 축소와 유일성의 (4)를 상수 $k$와 견주어 쓴 것입니다.

## 예시와 반례

:::example[처음부터 끝까지: 톱니 모양의 자료]
$\partial_2z + \partial_1(z^2 + 2z) = 0$이고 초깃값이 $0 \le x < 1$에서 $1 - x$, 나머지에서 $0$인 엔트로피 해를 구합시다.

1. (단계 1, 2) 보존법칙이고 초깃값이 $x = 0$에서 위로 뜁니다. 매끄러운 해가 없으므로 엔트로피 해를 찾습니다.
2. (단계 3) 유량함수가 이차식이고 $A = 1$, $B = 2$입니다. $v = 2z + 2$는 버거스 방정식의 해이고 초깃값은 $[0, 1)$에서 $4 - 2x$, 나머지에서 $2$입니다.
3. (단계 4, 5) 볼록합니다. 위로 뛰는 $x = 0$에는 $2$에서 $4$로 가는 희박파가 생깁니다. $2t \le x < 4t$에서 $v = \frac xt$, 곧 $z = \frac12(\frac xt - 2)$입니다. 내려가는 비탈에는 특성직선을 씁니다. $(\xi, 0)$에서 나온 직선은 $x = \xi + (4 - 2\xi)t = 4t + (1 - 2t)\xi$이므로, $t < \frac12$이면 $4t \le x < 1 + 2t$에서
   $$
   z = 1 - \xi = \frac{1 + 2t - x}{1 - 2t}
   $$
   입니다.
4. $t = \frac12$에 비탈의 직선이 모두 점 $x = 2$에 모입니다. 같은 점에 희박파의 앞 끝 $4t$와 비탈의 끝 $1 + 2t$도 옵니다. 그 뒤에는 희박파와 상수 $2$ 사이에 충격파가 섭니다. [[wave-interactions|파의 만남]]의 (나)에 의해 경로는 $\gamma(t) = 2t + K\sqrt t$ 꼴이고, $\gamma(\frac12) = 2$에서 $K = \sqrt2$입니다.
5. 따라서 $t \ge \frac12$이면 $2t \le x < 2t + \sqrt{2t}$에서 $z(x, t) = \frac12\bigl(\frac xt - 2\bigr)$이고 나머지에서 $0$입니다.
6. (단계 6) 충격파의 왼쪽 값이 더 크고 빠르기도 맞으므로 (1)에 의해 이것이 답입니다. 총량은 처음에 $\frac12$이고, $t \ge \frac12$에는 밑변이 $\sqrt{2t}$, 높이가 $\frac{1}{\sqrt{2t}}$인 삼각형의 넓이 $\frac12$입니다.
:::

:::example[공식의 가정이 하나 빠졌을 때]
$\partial_tw + |\partial_1w| = 0$이고 초깃값이 $g(x) = \max\{0, 1 - |x|\}$라 합시다. $H(p) = |p|$는 볼록이지만 초선형이 아니어서 [[hopf-lax-formula|호프–랙스 공식]]을 그대로 쓸 수 없습니다. 표의 다음 줄로 갑니다. [[hamilton-jacobi-bellman-equation|가치함수]]의 (5)의 (i)은 $-\partial_tV + |\partial_1V| = 0$의 점성해가, 빠르기 $1$ 이하로 움직여 닿을 수 있는 곳에서의 $g$의 최솟값이라고 알려 줍니다. 시각을 뒤집으면 시험함수도 함께 뒤집히므로
$$
\begin{aligned}
w(x, t) &= \min_{|y - x| \le t} g(y) \\
&= \max\{0, 1 - |x| - t\}
\end{aligned}
$$
가 우리 방정식의 점성해입니다. 이 함수는 유계이고 립시츠이므로 [[comparison-principle-for-viscosity-solutions|점성해의 비교 원리]]의 (3)에 의해 유계인 점성해는 이것뿐입니다. 봉우리는 모양을 지키며 내려앉아 시각 $1$에 사라집니다.
:::

:::counterexample[공식에 넣으면 언제나 값이 나온다는 생각]
$\partial_tw + \frac12(\partial_1w)^2 = 0$이고 $g(x) = -\frac12x^2$이라 합시다. $H$는 볼록이고 초선형이지만 $g$가 립시츠가 아닙니다. 호프–랙스 꼴의 식에서 최소로 할 양은 $\frac{(x - y)^2}{2t} - \frac12y^2$입니다. $t < 1$이면 최솟값이 있고 $-\frac{x^2}{2(1 - t)}$으로 매끄러운 해와 같습니다. $t > 1$이면 $y^2$의 계수가 음수여서 아래로 유계가 아니고 식은 뜻을 잃습니다. [[smooth-solutions-of-the-hamilton-jacobi-equation|매끄러운 해]]도 시각 $1$을 넘지 못합니다.
:::

## 확인 질문

:::check[길이 $\ell$인 둥근 길의 교통 흐름 $\partial_2\rho + \partial_1(\rho(1 - \rho)) = 0$에서 밀도의 처음 평균이 $\bar\rho$이다. 오랜 뒤의 밀도와 그 오차를 어떻게 구하겠는가?]
묻는 것이 긴 시간의 모양이므로 해의 식은 필요 없습니다. $A = -1$, $B = 1$이므로 (2)에 의해 $v = 1 - 2\rho$는 버거스 방정식의 해이고 (3)의 (ii)에 의해 주기가 $\ell$입니다. [[decay-of-entropy-solutions|엔트로피 해의 감소]]의 (1)에서 $\theta = 1$로 두면 거의 $|v - \bar v| \le \frac{\ell}{2t}$이고, 따라서 거의 $|\rho - \bar\rho| \le \frac{\ell}{4t}$입니다.
:::

:::check[$F(s) = s^3$이고 초깃값이 $x < 0$에서 $2$, $0 \le x < 1$에서 $1$, $x \ge 1$에서 $0$이다. 볼록이 아닌 유량의 방법을 써야 하는가?]
아닙니다. 값의 범위 $[0, 2]$에서 $F'' = 6s \ge 0$이고 $0$에서만 $0$이므로 $F$는 이 범위에서 순볼록입니다. 내려가는 도약은 충격파로 그대로 남고 빠르기는 $\frac{8 - 1}{1} = 7$과 $1$입니다. 둘은 $7t = 1 + t$인 $t = \frac16$에 만나고, 그 뒤에는 빠르기 $\frac{8 - 0}{2} = 4$인 충격파 하나입니다. [[riemann-problem-with-convex-flux|볼록 유량의 리만 문제]]는 끝점에서 $F'' = 0$인 경우를 다루지 않으므로 마지막에는 (1)로 확인합니다.
:::

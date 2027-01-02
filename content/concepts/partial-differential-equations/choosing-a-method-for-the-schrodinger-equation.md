---
title: 슈뢰딩거 방정식을 푸는 방법 고르기
title_en: Choosing a Method for the Schrödinger Equation
aliases: [슈뢰딩거 방정식 풀이법의 선택, 슈뢰딩거 방정식의 풀이 전략, 나머지로 재는 해의 오차, how to choose a method for the Schrödinger equation, a posteriori error bound for the Schrödinger equation]
kind: method
field: partial-differential-equations
msc: ["35Q41", "35Q55", "81Q05", "65M12"]
level: grad
summary: "슈뢰딩거 방정식 문제를 받았을 때 퍼텐셜, 영역, 묻는 것, 작은 수의 차례로 살펴 방법을 고르는 절차이다. 방법마다 언제 쓰고 어디서 막히는지를 해당 항목의 번호와 함께 표로 모은다. 서로 다른 방법의 답이 같다는 것과, 어림한 해의 오차를 방정식의 나머지로 재는 부등식을 증명한다."
requires: [schrodinger-equation-and-probability-current, symmetries-of-the-schrodinger-equation, unitary-groups-and-their-generators, free-schrodinger-equation, free-schrodinger-propagator, gaussian-wave-packets, large-time-profile-of-a-free-particle, uncertainty-principle-in-l2, particle-in-a-uniform-field, schrodinger-equation-by-eigenfunctions, particle-in-a-box, particle-on-a-circle, images-for-the-schrodinger-equation, scattering-by-a-one-dimensional-potential, tunnelling-through-a-rectangular-barrier, finite-square-well, delta-potential, transfer-matrix-method, bound-states-by-the-birman-schwinger-method, bounds-on-the-number-of-bound-states, quantum-harmonic-oscillator, mehler-kernel-and-oscillator-propagator, coherent-states, central-potentials-and-the-radial-equation, hydrogen-atom-energy-levels, hardy-and-coulomb-inequalities, operators-from-semibounded-forms, unitary-group-of-a-self-adjoint-operator, schrodinger-operators-with-singular-potentials, dyson-series-for-time-dependent-potentials, ehrenfest-theorem, nonuniqueness-for-the-schrodinger-equation, rayleigh-ritz-method, residual-bounds-for-eigenvalues, perturbation-of-an-isolated-eigenvalue, time-dependent-perturbation, liouville-green-approximation, semiclassical-counting-of-eigenvalues, adiabatic-theorem, local-existence-for-the-nonlinear-schrodinger-equation, conservation-laws-of-the-nonlinear-schrodinger-equation, global-solutions-of-the-nonlinear-schrodinger-equation, solitons-of-the-nonlinear-schrodinger-equation, virial-identity-and-blow-up, pseudo-conformal-transformation, modulational-instability-of-plane-waves, crank-nicolson-for-the-schrodinger-equation, explicit-schemes-for-the-schrodinger-equation, strang-splitting-for-the-schrodinger-equation, split-step-method-for-the-nonlinear-schrodinger-equation, domain-truncation-for-the-schrodinger-equation, interval, derivative-and-monotonicity]
sources:
  - ref: blanes-casas-murua-splitting-methods
    loc: "1.6절 The time-dependent Schrödinger equation (pp.18–20)"
    checked: original
    note: "파동함수를 무시할 수 있는 곳에서 구간을 자르고 주기적인 것으로 보아, 점에서의 값과 빠른 푸리에 변환으로 두 부분을 번갈아 정확히 푸는 길을 적은 절이다. 매끄러운 퍼텐셜에는 이 길을 먼저 해 본다는 첫째 표의 권고가 이 절에 바탕을 둔다. 사실 (1), (2)의 진술과 증명은 이 사이트에서 썼다."
  - ref: besse-et-al-energy-preserving-nls
    loc: "1절 Introduction (p.2)"
    checked: original
    note: "비선형 슈뢰딩거 방정식의 크랭크–니컬슨 방법은 질량과 에너지의 이산적인 꼴을 보존하지만 걸음마다 비선형 연립방정식을 풀어야 해서 비싸다고 적은 곳이다. 둘째 표에서 이 방법의 막히는 곳을 적을 때 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
방정식은 $i\partial_tu = -\frac12\operatorname{lap}u + Vu$이고, $V$의 자리에 $\kappa|u|^{2\sigma}$이 있는 비선형 방정식도 본다. 고전적 해와 확률밀도는 [[schrodinger-equation-and-probability-current|슈뢰딩거 방정식]]의 것이다.

**쓸 수 있는 때.** 슈뢰딩거 방정식의 문제가 영역, 퍼텐셜, 처음 상태로 주어졌거나 에너지 준위나 투과 계수를 묻고, 어느 방법부터 해 볼지 정하려고 할 때이다.

**절차.**

- (단계 1) 방정식을 본다. 선형인가, $V$가 시각에 따르는가, 영역에 벽이 있는가를 적는다.
- (단계 2) 해가 정해지는지 본다. $V$가 유계이거나 [[schrodinger-operators-with-singular-potentials|특이점이 있는 퍼텐셜]]의 (1)의 조건을 만족하면 [[unitary-group-of-a-self-adjoint-operator|유니터리 군]]이 있다. $V \ge 0$이면 그 (6)이 작용소를 준다. $V$가 $-\infty$로 가거나 벽이 있는데 벽의 조건이 없으면 [[nonuniqueness-for-the-schrodinger-equation|유일성이 깨지는 예]]를 먼저 본다.
- (단계 3) [[symmetries-of-the-schrodinger-equation|대칭과 변환]]으로 문제를 줄인다. 상수를 더한 퍼텐셜은 위상으로, 일차의 항은 움직이는 좌표로 없앤다. 변수마다 나뉘는 퍼텐셜은 변수마다 푼다.
- (단계 4) 묻는 것을 적는다. 시각 $t$의 상태, 에너지 준위, 투과 계수, 해의 성질, 몇 점에서의 수 가운데 무엇인가.
- (단계 5) 작은 수가 있는지 본다. 결합의 세기, $h$, 변하는 빠르기 따위이다.
- (단계 6) 첫째 표에서 방법을 고르고, 둘째 표에서 막히는 곳에 걸리지 않는지 본다.
- (단계 7) 답을 확인한다. 다른 방법으로 얻은 답과 견주거나((1)), 방정식에 넣어 나머지를 잰다((2)). 노름과 에너지가 보존되는지도 보지만, 그것만으로는 모자란다.

**첫째 표: 문제에서 방법으로.**

| 문제 | 묻는 것 | 먼저 볼 방법 |
|---|---|---|
| 전체 공간, $V = 0$ | 시각 $t$의 상태 | 푸리에 변환, 전파핵 |
| $V$가 $x$의 이차 이하의 다항식 | 시각 $t$의 상태 | 가우스 꼴 가정, 렌즈 변환, 멜러 핵 |
| 유계인 영역, $V$가 $t$와 무관 | 시각 $t$의 상태, 준위 | 고유함수 전개 |
| 반공간이나 구간, $V = 0$ | 벽에 부딪친 파동 | 영상법 |
| 직선, $V$가 멀리서 상수 | 투과와 반사 | 전달행렬 |
| 직선, 토막마다 상수인 $V$ | 묶인 상태 | 토막마다 풀어 잇기 |
| 3차원, $V$가 거리만의 함수 | 준위 | 반지름 방정식 |
| 일반의 $V$ | 묶인 상태의 수 | 비르만–슈윙거 방법, 바르그만 부등식 |
| 일반의 $V$ | 낮은 준위의 값 | 레일리–리츠 방법과 나머지 |
| 풀리는 문제에 작은 항을 더한 것 | 준위, 전이확률 | 섭동 |
| $h$가 작거나 에너지가 높다 | 준위의 어림 | WKB, 준고전 세기 |
| $V$가 천천히 변한다 | 나중의 상태 | 단열 정리 |
| 비선형 | 해가 있는 시각, 모양 | 보존 법칙, 비리얼 등식, 솔리톤 |
| 매끄러운 $V$ | 몇 점에서의 수 | 주기 상자에서 스트랭 분해 |
| 벽이 있거나 매끄럽지 않은 1차원의 $V$ | 몇 점에서의 수 | 크랭크–니컬슨 방법 |

**둘째 표: 방법마다 쓰는 때와 막히는 곳.** 괄호 안의 번호는 그 항목의 진술의 번호이다.

| 방법 | 쓰는 때 | 막히는 곳 |
|---|---|---|
| [[free-schrodinger-equation\|푸리에 변환]] | $V = 0$인 전체 공간((1), (2)) | 퍼텐셜, 벽 |
| [[free-schrodinger-propagator\|전파핵]] | $V = 0$, 적분할 수 있는 처음 상태((2)), 크기의 어림((3)) | 핵은 절대적분가능하지 않다((6)) |
| [[gaussian-wave-packets\|가우스 파동묶음]] | $V = 0$, 가우스 함수인 처음 상태((1)) | 다른 모양의 처음 상태 |
| [[large-time-profile-of-a-free-particle\|긴 시간의 모양]] | $V = 0$이고 $t$가 크다((2)) | 짧은 시각. 오차는 $1/t$의 크기이다 |
| [[uncertainty-principle-in-l2\|평균과 분산]] | $V = 0$에서 가운데와 폭만((3)) | 파동함수의 모양은 모른다 |
| [[particle-in-a-uniform-field\|움직이는 좌표]] | 고른 힘((1)) | 힘이 자리에 따라 변할 때 |
| [[coherent-states\|가우스 꼴 가정]] | $V$가 $x$의 이차식, 계수가 $t$에 따라도 된다((5)) | 삼차 이상의 항 |
| [[mehler-kernel-and-oscillator-propagator\|렌즈 변환과 멜러 핵]] | $V = \frac12x^2$((2), (3)) | 렌즈 변환은 $\lvert t\rvert < \frac\pi2$, 핵의 식은 $0 < \lvert t\rvert < \pi$ |
| [[quantum-harmonic-oscillator\|에르미트 급수]] | $V = \frac12\omega^2x^2$((2), (4), (5)) | 멀리서 시작하거나 좁은 상태는 많은 항이 든다 |
| [[schrodinger-equation-by-eigenfunctions\|고유함수 전개]] | 유계인 영역, $t$와 무관한 $V$((1), (2)) | 전체 공간, 모르는 고유함수. 항의 크기는 시간이 지나도 줄지 않는다 |
| [[particle-in-a-box\|상자]], [[particle-on-a-circle\|원]] | 준위의 식((1)과 (2)) | 에너지의 정의역에 들지 않는 처음 상태, 수렴하지 않는 핵(원의 (4)) |
| [[images-for-the-schrodinger-equation\|영상법]] | 반공간((1)), 구간((2)) | 굽은 벽, 퍼텐셜, 구간의 핵((3)) |
| [[scattering-by-a-one-dimensional-potential\|산란의 진폭]] | 직선에서 정해진 에너지의 투과((2), (3)) | 파동묶음의 투과 확률은 따로 계산한다 |
| [[tunnelling-through-a-rectangular-barrier\|장벽]], [[finite-square-well\|우물]], [[delta-potential\|한 점 퍼텐셜]] | 토막마다 풀어 잇기(장벽 (1), 우물 (1), 한 점 (3)과 (4)) | 우물의 준위는 방정식을 수로 풀어야 한다 |
| [[transfer-matrix-method\|전달행렬]] | 여러 토막((2)), 되풀이되는 토막((4)) | $E = 0$, 아주 두꺼운 장벽의 반올림 |
| [[bound-states-by-the-birman-schwinger-method\|비르만–슈윙거 방법]] | 멀리서 $0$으로 가는 $V$의 음의 준위((2), (3)) | $E \ge 0$, 멀리서 $0$으로 가지 않는 $V$ |
| [[bounds-on-the-number-of-bound-states\|개수의 어림]] | 반직선((2), (4))과 직선((3)) | 위쪽 한계일 뿐이고 깊은 우물에서는 크게 남는다 |
| [[central-potentials-and-the-radial-equation\|반지름 방정식]] | 3차원의 중심력((3), (4)) | 원점의 조건을 빠뜨리면 가짜 해가 섞인다 |
| [[hydrogen-atom-energy-levels\|수소 원자]] | $V = -Z/r$((2), (3)) | 고유함수만으로는 모든 상태를 전개할 수 없다((6)) |
| [[operators-from-semibounded-forms\|형식]] | 작용소를 정하고 가장 낮은 점을 구할 때((1), (4)) | 아래로 유계가 아닌 형식. 역제곱 퍼텐셜의 문턱은 [[hardy-and-coulomb-inequalities\|하디 부등식]]의 (5) |
| [[dyson-series-for-time-dependent-potentials\|다이슨 급수]] | 시각에 따르는 유계인 $V$((1), (2)) | 오랜 시간에는 많은 항이 든다. 유계가 아닌 $V$ |
| [[ehrenfest-theorem\|에렌페스트 정리]] | 평균의 움직임((2)) | 평균만의 방정식으로 닫히지 않는다((4)) |
| [[rayleigh-ritz-method\|레일리–리츠 방법]] | 낮은 준위의 위쪽 한계((1), (2)) | 아래쪽 한계를 주지 않는다 |
| [[residual-bounds-for-eigenvalues\|고윳값의 나머지]] | 준위의 양쪽 한계((1), (3)) | 시험함수가 정의역에 들어야 한다 |
| [[perturbation-of-an-isolated-eigenvalue\|고윳값의 섭동]] | 외딴 준위와 유계인 작은 섭동((2), (3)), 겹친 준위((5)) | 유계가 아닌 섭동, 준위의 간격만큼 큰 섭동 |
| [[time-dependent-perturbation\|시각에 따르는 섭동]] | 짧은 시각의 전이확률((1)) | 공명에서 오래 기다릴 때((4)) |
| [[liouville-green-approximation\|WKB]] | $h$가 작고 $E - V$가 $0$에서 떨어진 구간((1), (2)) | 전환점((4), (5)) |
| [[semiclassical-counting-of-eigenvalues\|준고전 세기]] | 가두는 $V$와 작은 $h$에서 준위의 수((1)) | 낱낱의 준위의 정확한 값 |
| [[adiabatic-theorem\|단열 정리]] | 틈을 지키며 천천히 변하는 작용소((3)) | 틈이 닫힐 때. 오차는 시간에 반비례한다 |
| [[local-existence-for-the-nonlinear-schrodinger-equation\|고정점]] | 비선형 방정식의 짧은 시각의 해((1), (2)) | 매끄러움이 $\frac n2$ 이하인 처음 상태 |
| [[conservation-laws-of-the-nonlinear-schrodinger-equation\|보존 법칙]]으로 [[global-solutions-of-the-nonlinear-schrodinger-equation\|막기]] | 1차원((1)), 2차원의 세제곱((2)) | 3차원의 모든 시각의 해는 이 강의에서 다루지 않는다 |
| [[virial-identity-and-blow-up\|비리얼 등식]] | 모이는 비선형항의 폭발((4)) | $n\sigma < 2$. 폭발하는 모양은 모른다 |
| [[solitons-of-the-nonlinear-schrodinger-equation\|솔리톤]], [[pseudo-conformal-transformation\|유사등각 변환]] | 해의 식(솔리톤 (1)과 (2), 변환 (3)) | 특별한 처음 상태에만 맞는다. 변환은 $n\sigma = 2$ |
| [[modulational-instability-of-plane-waves\|선형화]] | 고른 해 둘레의 작은 물결((3)) | 물결이 커진 뒤 |
| [[strang-splitting-for-the-schrodinger-equation\|스트랭 분해]] | 매끄러운 $V$와 주기 상자((3), (4)) | 매끄럽지 않은 $V$, 벽 |
| [[crank-nicolson-for-the-schrodinger-equation\|크랭크–니컬슨 방법]] | 1차원의 구간((1), (2)) | 큰 걸음의 위상((3), (4)). 비선형이면 걸음마다 연립방정식을 푼다((7)) |
| [[explicit-schemes-for-the-schrodinger-equation\|양함수 방법]] | 도약법((2)), 룽게–쿠타((3)), 번갈아 고치기((4)) | 걸음이 $h^2$의 크기여야 한다. 오일러 방법은 쓰지 않는다((1)) |
| [[split-step-method-for-the-nonlinear-schrodinger-equation\|분할 단계 방법]] | 비선형 방정식((2), (3)) | 걸음이 만드는 가짜 불안정((5)), 폭발한 뒤 |
| [[domain-truncation-for-the-schrodinger-equation\|영역 자르기]] | 파동이 벽에 닿기 전((1), (2)) | 닿은 뒤((3)). 흡수 퍼텐셜도 되비친다((4)) |

**안 되는 때.** 첫째 표는 어디서 시작할지를 말할 뿐이다. 어느 줄에도 맞지 않는 문제가 많고, 그때에는 수치 방법과 (2)의 나머지, 보존량, 걸음을 줄인 계산을 함께 쓴다.

절차의 단계 7을 받치는 두 사실은 다음과 같다. $H$는 복소 힐베르트 공간, $U$는 $H$의 [[unitary-groups-and-their-generators|유니터리 군]], $A$는 그 생성작용소이고, $I$는 $0$을 원소로 갖고 점을 둘 이상 갖는 [[interval|구간]]이다.

1. (**어느 길로 가도 같다**) $f, u_1, u_2 : I \to H$가 연속이고 $u_1(0) = u_2(0)$이며, $j = 1, 2$와 모든 $v \in D(A)$, $t \in I$에서
   $$
   \begin{aligned}
   &i\frac{d}{dt}\langle u_j(t), v \rangle \\
   &\quad = \langle u_j(t), Av \rangle + \langle f(t), v \rangle
   \end{aligned}
   $$
   이면 $I$에서 $u_1 = u_2$이다. 퍼텐셜이 무한소로 유계인 슈뢰딩거 작용소 $A$이고 $f = 0$이면, $v = J\varphi$($\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$)에서만 확인해도 된다.
2. (**나머지로 재는 오차**) $u_0 \in H$이고 $\widetilde u, \rho : I \to H$가 연속이라 하자.
   - (i) 모든 $v \in D(A)$와 $t \in I$에서
     $$
     \begin{aligned}
     &i\frac{d}{dt}\langle \widetilde u(t), v \rangle \\
     &\quad = \langle \widetilde u(t), Av \rangle + \langle \rho(t), v \rangle
     \end{aligned}
     $$
     이면, 모든 $t \in I$에서
     $$
     \begin{aligned}
     &\lVert U(t)u_0 - \widetilde u(t) \rVert \\
     &\ \le \lVert u_0 - \widetilde u(0) \rVert \\
     &\quad + \Bigl|\int_0^t\lVert \rho(\tau) \rVert\,d\tau\Bigr|
     \end{aligned}
     $$
     이다.
   - (ii) $\widetilde u$가 C¹이고 모든 $t \in I$에서 $\widetilde u(t) \in D(A)$이며 $A\widetilde u(t)$가 $t$에 대하여 연속이면, **나머지** $\rho(t) = i\widetilde u'(t) - A\widetilde u(t)$는 (i)의 가정을 만족한다.
   - (iii) $I = [0, T]$이고 $B$가 [[dyson-series-for-time-dependent-potentials|시각에 따르는 퍼텐셜과 다이슨 급수]]의 가정을 만족하며, 모든 $v \in D(A)$와 $t \in [0, T]$에서
     $$
     \begin{aligned}
     &i\frac{d}{dt}\langle \widetilde u(t), v \rangle = \langle \widetilde u(t), Av \rangle \\
     &\quad + \langle B(t)\widetilde u(t) + \rho(t), v \rangle
     \end{aligned}
     $$
     라 하자. $u$가 그 항목의 뜻으로 $iu' = Au + B(t)u$, $u(0) = u_0$의 해이면
     $$
     \begin{aligned}
     &\lVert u(t) - \widetilde u(t) \rVert \\
     &\ \le \lVert u_0 - \widetilde u(0) \rVert \\
     &\quad + \int_0^t\lVert \rho(\tau) \rVert\,d\tau
     \end{aligned}
     $$
     이다.
:::

:::english
The equation is $i\partial_tu = -\frac12\operatorname{lap}u + Vu$; the nonlinear equation with $\kappa|u|^{2\sigma}$ in place of $V$ is also considered.

**When to use.** A problem for the Schrödinger equation is given by a domain, a potential and an initial state, or asks for energy levels or a transmission coefficient, and one has to decide which method to try first.

**Procedure.**

- (Step 1) Look at the equation: is it linear, does $V$ depend on time, are there walls?
- (Step 2) Check that the solution is determined. If $V$ is bounded or infinitesimally bounded there is a unitary group; if $V \ge 0$, a quadratic form gives the operator. If $V$ goes to $-\infty$, or if there is a wall without a boundary condition, look first at the examples of non-uniqueness.
- (Step 3) Reduce by symmetries: a constant in $V$ is removed by a phase, a linear term by a moving frame; separable potentials are treated one variable at a time.
- (Step 4) Write down what is asked: the state at time $t$, energy levels, transmission, a qualitative property, or numbers at some points.
- (Step 5) Look for a small parameter: coupling strength, $h$, speed of change.
- (Step 6) Choose a method from the first table and check in the second table that it does not fail here.
- (Step 7) Check the answer: compare with the answer of another method (1), or insert it in the equation and measure the residual (2). Conservation of norm and energy is also checked, but is not enough.

**First table: from problem to method.**

| Problem | Asked | Try first |
|---|---|---|
| whole space, $V = 0$ | state at time $t$ | Fourier transform, propagator |
| $V$ a polynomial in $x$ of degree at most two | state at time $t$ | Gaussian ansatz, lens transform, Mehler kernel |
| bounded domain, $V$ independent of $t$ | state at time $t$, levels | eigenfunction expansion |
| half-space or interval, $V = 0$ | wave hitting a wall | images |
| line, $V$ constant far away | transmission, reflection | transfer matrices |
| line, piecewise constant $V$ | bound states | solve piece by piece and match |
| three dimensions, central $V$ | levels | radial equation |
| general $V$ | number of bound states | Birman–Schwinger method, Bargmann's inequality |
| general $V$ | values of low levels | Rayleigh–Ritz method with residuals |
| solvable problem plus a small term | levels, transition probability | perturbation |
| small $h$ or high energy | approximate levels | WKB, semiclassical counting |
| slowly varying $V$ | later state | adiabatic theorem |
| nonlinear | lifetime and shape | conservation laws, virial identity, solitons |
| smooth $V$ | numbers at some points | Strang splitting on a periodic box |
| one-dimensional $V$ with walls or not smooth | numbers at some points | Crank–Nicolson method |

**Second table: when each method is used and where it fails.** Numbers in parentheses are statement numbers in the entry on that method.

| Method | Use | Fails |
|---|---|---|
| Fourier transform | $V = 0$ on the whole space ((1), (2)) | potentials, walls |
| propagator | $V = 0$, integrable initial state ((2)), size estimate ((3)) | the kernel is not absolutely integrable ((6)) |
| Gaussian wave packets | $V = 0$, Gaussian initial state ((1)) | other initial shapes |
| large-time profile | $V = 0$, large $t$ ((2)) | short times; the error is of size $1/t$ |
| mean and variance | $V = 0$, only centre and width ((3)) | says nothing about the shape |
| moving frame | uniform force ((1)) | force depending on position |
| Gaussian ansatz | $V$ quadratic in $x$, coefficients may depend on $t$ ((5)) | terms of degree three or more |
| lens transform and Mehler kernel | $V = \frac12x^2$ ((2), (3)) | lens: $\lvert t\rvert < \frac\pi2$; kernel formula: $0 < \lvert t\rvert < \pi$ |
| Hermite series | $V = \frac12\omega^2x^2$ ((2), (4), (5)) | far-away or narrow states need many terms |
| eigenfunction expansion | bounded domain, $V$ independent of $t$ ((1), (2)) | whole space, unknown eigenfunctions; terms do not decay in time |
| box, circle | formulas for levels ((1) and (2)) | initial states outside the energy domain, divergent kernel (circle (4)) |
| images | half-space ((1)), interval ((2)) | curved walls, potentials, kernel of an interval ((3)) |
| scattering amplitudes | transmission at fixed energy on the line ((2), (3)) | transmission probability of a packet is a separate computation |
| barrier, well, point potential | matching (barrier (1), well (1), point (3) and (4)) | the levels of the well must be found numerically |
| transfer matrices | several pieces ((2)), repeated pieces ((4)) | $E = 0$, rounding for very thick barriers |
| Birman–Schwinger method | negative levels of $V$ vanishing at infinity ((2), (3)) | $E \ge 0$, $V$ not vanishing at infinity |
| bounds on the number | half-line ((2), (4)) and line ((3)) | upper bounds only, generous for deep wells |
| radial equation | central force in three dimensions ((3), (4)) | spurious solutions if the condition at the origin is forgotten |
| hydrogen atom | $V = -Z/r$ ((2), (3)) | eigenfunctions do not span all states ((6)) |
| quadratic forms | defining the operator and its lowest point ((1), (4)) | forms unbounded below; for inverse-square potentials see (5) of the entry on Hardy's inequality |
| Dyson series | bounded time-dependent $V$ ((1), (2)) | long times need many terms; unbounded $V$ |
| Ehrenfest's theorem | motion of means ((2)) | not a closed equation for the means ((4)) |
| Rayleigh–Ritz method | upper bounds for low levels ((1), (2)) | gives no lower bound |
| eigenvalue residuals | two-sided bounds for levels ((1), (3)) | the trial function must lie in the domain |
| perturbation of eigenvalues | isolated level, small bounded perturbation ((2), (3)), degenerate level ((5)) | unbounded perturbations, perturbations as large as the gap |
| time-dependent perturbation | transition probability at short times ((1)) | long times at resonance ((4)) |
| WKB | small $h$, $E - V$ away from $0$ ((1), (2)) | turning points ((4), (5)) |
| semiclassical counting | number of levels for confining $V$, small $h$ ((1)) | exact values of single levels |
| adiabatic theorem | slowly varying operators with a gap ((3)) | closing gap; the error is inversely proportional to the time |
| fixed point | short-time solutions of the nonlinear equation ((1), (2)) | initial states with smoothness at most $\frac n2$ |
| bounds from conservation laws | dimension one ((1)), cubic in dimension two ((2)) | global solutions in dimension three are not treated in this course |
| virial identity | blow-up for focusing nonlinearity ((4)) | $n\sigma < 2$; gives no blow-up profile |
| solitons, pseudo-conformal transformation | explicit solutions (solitons (1) and (2), transformation (3)) | special initial states only; the transformation needs $n\sigma = 2$ |
| linearization | small ripples on a uniform solution ((3)) | once the ripples are large |
| Strang splitting | smooth $V$, periodic box ((3), (4)) | $V$ not smooth, walls |
| Crank–Nicolson method | an interval in dimension one ((1), (2)) | phase errors of large steps ((3), (4)); nonlinear systems at each step ((7)) |
| explicit schemes | leapfrog ((2)), Runge–Kutta ((3)), alternating updates ((4)) | steps must be of size $h^2$; Euler's method is not used ((1)) |
| split-step method | nonlinear equation ((2), (3)) | spurious instability caused by the step ((5)), after blow-up |
| domain truncation | before the wave reaches the wall ((1), (2)) | afterwards ((3)); absorbing potentials also reflect ((4)) |

**When it does not work.** The first table only says where to begin. Many problems fit no row; then one combines numerical methods with the residual in (2), conserved quantities and computations with smaller steps.

Two facts support step 7. Let $H$ be a complex Hilbert space, $U$ a unitary group on $H$ with generator $A$, and $I$ an interval containing $0$ and at least two points.

1. (**All routes agree**) If $f, u_1, u_2 : I \to H$ are continuous, $u_1(0) = u_2(0)$ and, for $j = 1, 2$ and all $v \in D(A)$, $t \in I$,
   $$
   \begin{aligned}
   &i\frac{d}{dt}\langle u_j(t), v \rangle \\
   &\quad = \langle u_j(t), Av \rangle + \langle f(t), v \rangle ,
   \end{aligned}
   $$
   then $u_1 = u_2$ on $I$. If $A$ is the Schrödinger operator of an infinitesimally bounded potential and $f = 0$, it is enough to test with $v = J\varphi$, $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$.
2. (**Error measured by the residual**) Let $u_0 \in H$ and let $\widetilde u, \rho : I \to H$ be continuous.
   - (i) If $i\frac{d}{dt}\langle \widetilde u(t), v \rangle = \langle \widetilde u(t), Av \rangle + \langle \rho(t), v \rangle$ for all $v \in D(A)$ and $t \in I$, then for all $t \in I$
     $$
     \begin{aligned}
     &\lVert U(t)u_0 - \widetilde u(t) \rVert \\
     &\ \le \lVert u_0 - \widetilde u(0) \rVert \\
     &\quad + \Bigl|\int_0^t\lVert \rho(\tau) \rVert\,d\tau\Bigr| .
     \end{aligned}
     $$
   - (ii) If $\widetilde u$ is $C^1$, $\widetilde u(t) \in D(A)$ for all $t \in I$ and $A\widetilde u(t)$ is continuous in $t$, then the **residual** $\rho(t) = i\widetilde u'(t) - A\widetilde u(t)$ satisfies the hypothesis of (i).
   - (iii) Let $I = [0, T]$, let $B$ satisfy the hypotheses of the entry on the Dyson series, and let
     $$
     \begin{aligned}
     &i\frac{d}{dt}\langle \widetilde u(t), v \rangle = \langle \widetilde u(t), Av \rangle \\
     &\quad + \langle B(t)\widetilde u(t) + \rho(t), v \rangle
     \end{aligned}
     $$
     for all $v \in D(A)$ and $t \in [0, T]$. If $u$ is the solution, in the sense of that entry, of $iu' = Au + B(t)u$, $u(0) = u_0$, then
     $$
     \begin{aligned}
     &\lVert u(t) - \widetilde u(t) \rVert \\
     &\ \le \lVert u_0 - \widetilde u(0) \rVert \\
     &\quad + \int_0^t\lVert \rho(\tau) \rVert\,d\tau .
     \end{aligned}
     $$
:::

## 직관

슈뢰딩거 방정식의 방법은 셋으로 나뉩니다. 첫째는 답을 식으로 주는 방법입니다. 퍼텐셜이 이차식이거나 영역이 상자처럼 단순할 때만 되지만, 되면 모든 것을 알려 줍니다. 둘째는 묻는 것만 골라 답하는 방법입니다. 준위의 위쪽 한계, 묶인 상태의 수, 평균의 움직임, 폭발하는지 여부는 해의 식이 없어도 알 수 있습니다. 셋째는 수를 내는 방법입니다. 거의 언제나 쓸 수 있지만 그 수가 맞는지를 따로 확인해야 합니다.

그래서 처음에 할 질문은 "어떻게 푸는가"가 아니라 "무엇을 알고 싶은가"입니다. 준위 하나만 필요한데 시간에 따르는 해를 모두 구할 까닭이 없습니다.

확인에는 두 가지 길이 있습니다. (1)은 해가 하나뿐이므로 다른 길로 얻은 답과 견주면 된다고 말합니다. (2)는 견줄 답이 없을 때 쓰는 것입니다. 어림한 해를 방정식에 넣으면 정확히 맞지 않고 나머지 $\rho$가 남습니다. 유니터리 군은 오차의 길이를 늘이지 않으므로, 시각마다 새로 생긴 나머지가 그대로 쌓이기만 합니다. 그래서 오차는 처음의 오차에 나머지의 크기를 시간으로 적분한 것을 더한 값 이하입니다. 열방정식이나 불안정한 상미분방정식에서처럼 지수함수가 곱해지지 않습니다.

노름이 보존되는지 보는 것은 좋은 검사이지만 충분하지 않습니다. 크랭크–니컬슨 방법과 스트랭 분해는 걸음이 아무리 커도 노름을 보존하므로, 이 검사는 늘 통과합니다.

## 왜 올바른가

**(1).** [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (4)에 의해 $u_1$과 $u_2$는 모두
$$
\begin{aligned}
&U(t)u_1(0) \\
&\quad - i\int_0^tU(t - s)f(s)\,ds
\end{aligned}
$$
이다. 뒤의 말은 [[schrodinger-operators-with-singular-potentials|특이점이 있는 퍼텐셜의 슈뢰딩거 방정식]]의 (3)의 (iii)이다.

**(2)의 (i).** $w(t) = \widetilde u(t) - U(t)u_0$으로 둔다. 같은 (4)에 의해 $U(t)u_0$은 $f = 0$인 등식을 만족하므로, $w$는 연속이고 $f = \rho$인 등식을 만족하며 $w(0) = \widetilde u(0) - u_0$이다. (4)의 마지막 부등식을 $w$에 쓰면 된다.

**(2)의 (ii).** $\rho$는 연속이다. $v \in D(A)$이면 $A$의 대칭에서
$$
\begin{aligned}
&i\frac{d}{dt}\langle \widetilde u(t), v \rangle = \langle i\widetilde u'(t), v \rangle \\
&\quad = \langle A\widetilde u(t) + \rho(t), v \rangle \\
&\quad = \langle \widetilde u(t), Av \rangle + \langle \rho(t), v \rangle
\end{aligned}
$$
이다.

**(2)의 (iii).** $w = \widetilde u - u$로 두고 $r(t) = B(t)w(t) + \rho(t)$라 하자. 모든 $x$에서 $B(t)x$가 연속이고 $\lVert B(t) \rVert_{\mathrm{op}}$가 유계이며 $w$가 연속이므로 $r$은 연속이다. 다이슨 급수의 (1)에 의해 $u$도 $\rho = 0$인 등식을 만족하므로, $w$는 모든 $v \in D(A)$에서 $i\frac{d}{dt}\langle w, v \rangle = \langle w, Av \rangle + \langle r, v \rangle$를 만족한다. 유니터리 군의 (4)에 의해 $w(t) = U(t)w(0) - i\int_0^tU(t - s)r(s)\,ds$이고, $t$와 $t + \eta$가 $[0, T]$에 들면 군의 성질에서
$$
\begin{aligned}
&w(t + \eta) = U(\eta)w(t) \\
&\quad - i\int_0^\eta U(\eta - s)r(t + s)\,ds
\end{aligned}
$$
이다. 적분 속의 함수는 $(\eta, s)$가 $(0, 0)$으로 갈 때 $r(t)$로 가므로(유니터리 군의 (1)의 (i)), 오른쪽은 $U(\eta)w(t) - i\eta\,r(t) + o(\eta)$이다. 여기서 $o(\eta)$는 $\eta$로 나누면 $0$으로 가는 벡터이다. 노름의 제곱을 펴고 $U(\eta)w(t) \to w(t)$를 쓰면
$$
\begin{aligned}
&\lVert w(t + \eta) \rVert^2 = \lVert w(t) \rVert^2 \\
&\quad + 2\eta\operatorname{Re}\langle w(t), -ir(t) \rangle + o(\eta)
\end{aligned}
$$
이다. 따라서 $\lVert w \rVert^2$은 미분가능하다. $B(t)$가 자기수반이므로 $\langle w, Bw \rangle$는 실수이고 $\operatorname{Re}\langle w, -iBw \rangle = \operatorname{Re}\bigl(i\langle w, Bw \rangle\bigr) = 0$이다. 그러므로
$$
\begin{aligned}
\Bigl|\frac{d}{dt}\lVert w \rVert^2\Bigr| &= 2\bigl|\operatorname{Re}\langle w, -i\rho \rangle\bigr| \\
&\le 2\lVert w \rVert\,\lVert \rho \rVert
\end{aligned}
$$
이다. $\delta > 0$이라 하고 $y(t) = (\lVert w(t) \rVert^2 + \delta^2)^{1/2}$으로 두면 $y$는 미분가능하고 $|y'| \le \lVert \rho \rVert$이다. $y(t) - \int_0^t\lVert \rho \rVert$는 도함수가 $0$ 이하이므로 증가하지 않는다([[derivative-and-monotonicity|도함수와 단조성]]). 따라서
$$
\begin{aligned}
\lVert w(t) \rVert &\le y(t) \\
&\le y(0) + \int_0^t\lVert \rho(\tau) \rVert\,d\tau
\end{aligned}
$$
이고, $\delta \to 0$으로 보내면 적은 부등식이다.

**표에 대하여.** 둘째 표의 번호는 저마다의 항목에서 증명한 진술이다. 첫째 표의 "먼저 볼 방법"은 정리가 아니라 권고이다.

## 예시와 반례

:::example[절차대로 고르기]
여섯 문제에서 단계 1–6을 따라가 보겠습니다.

| 문제 | 고른 방법과 까닭 |
|---|---|
| 직선, $V = 3 + 2x$, 가우스 함수로 시작 | 상수는 위상으로, $2x$는 움직이는 좌표로 없애면 $V = 0$인 가우스 파동묶음이 남는다 |
| 구간 $(0, 1)$, $V = 0$, $t = 10^{-4}$에서 가운데의 작은 묶음 | 벽에 닿기 전이므로 벽이 없는 해와 영상 하나로 넉넉하다. 고유함수는 많은 항이 든다 |
| 구간 $(0, 1)$, $V = 0$, 아주 긴 시각 | 고유함수 전개. 되살아나는 주기도 보인다 |
| $V = -e^{-x^2}$, 묶인 상태가 있는가 | $\int V < 0$이므로 개수의 어림의 (5)에서 하나 이상이다. 식을 풀지 않는다 |
| $V = \frac12x^2 + \frac{1}{10}x^4$의 가장 낮은 준위 | 레일리–리츠 방법으로 위쪽 한계, 템플 부등식으로 아래쪽 한계 |
| $V = e^{-x^2}\cos t$, $t \le 20$의 그림 | $V$가 매끄럽고 시각에 따르므로 긴 주기 상자에서 스트랭 분해를 쓰고 걸음을 줄여 견준다 |

넷째 문제에서 $V$를 계산기에 넣어 준위를 구하는 것은 묻지 않은 것에 답하는 일입니다. 여섯째 문제에서 스트랭 분해의 정리는 $V$가 시각에 따르지 않을 때의 것이므로, 오차는 걸음을 줄여 계산한 결과로 확인해야 합니다.
:::

:::example[나머지로 오차를 미리 알기]
$V(x) = 4\bigl(1 - \cos\frac x2\bigr)$인 직선 위의 입자를 생각합시다. 가운데에서는 $\frac12x^2$과 비슷하므로 조화진동자의 바닥 상태를 써서 $\widetilde u(x, t) = e^{-it/2}\eta_0(x)$를 어림한 해로 삼고, 처음 상태는 $\eta_0$이라 합시다. $V$가 유계이고 $\eta_0$이 급감소함수이므로 (2)의 (ii)를 쓸 수 있습니다. 나머지는
$$
\rho = \bigl(\tfrac12x^2 - V\bigr)\widetilde u
$$
입니다. 모든 $y$에서 $1 - \cos y \ge \frac{y^2}{2} - \frac{y^4}{24}$이므로 $0 \le \frac12x^2 - V(x) \le \frac{x^4}{96}$이고, $\int x^8\eta_0^2 = \frac{105}{16}$에서
$$
\lVert \rho \rVert \le \frac{1}{96}\sqrt{\frac{105}{16}} < 0.0267
$$
입니다. 따라서 시각 $t$의 오차는 $0.0267\,|t|$ 이하입니다. 참된 해를 몰라도 이것을 말할 수 있습니다.

참된 해를 스트랭 분해로 아주 정밀하게 계산해 견주면 다음과 같습니다. 둘째 줄은 계산한 수입니다.

| $t$ | $1$ | $2$ | $5$ | $10$ |
|---|---|---|---|---|
| 계산한 오차 | $0.0212$ | $0.0274$ | $0.0461$ | $0.0795$ |
| $0.0267\,t$ | $0.0267$ | $0.0534$ | $0.1335$ | $0.267$ |

짧은 시각에는 한계가 참값에 가깝고, 시간이 지나면 넉넉해집니다. 시각마다 생긴 나머지가 서로 지워지는 것을 부등식은 보지 못하기 때문입니다.
:::

:::counterexample[방정식을 점마다 만족하면 나머지가 영이므로 참된 해이다]
[[nonuniqueness-for-the-schrodinger-equation|유일성과 자기수반성이 깨지는 예]]의 (1)에는 처음값이 $0$이고 방정식을 모든 점에서 만족하지만 $0$이 아닌 함수가 있습니다. 나머지는 $0$인데 오차는 $0$이 아닙니다. (2)와 어긋나지 않는 까닭은 그 항목의 (2)에 있습니다. 그 함수는 $\mathbf{L}^2$의 값을 갖는 해가 아닙니다. 나머지를 재기 전에 $\widetilde u(t)$가 정의역에 드는지 확인해야 합니다.
:::

:::counterexample[나머지의 적분이 크면 어림한 해는 쓸모가 없다]
$\gamma$가 $0$이 아닌 실수이고 $\widetilde u(t) = e^{i\gamma t}U(t)u_0$, $\lVert u_0 \rVert = 1$, $u_0 \in D(A)$라 합시다. 나머지는 $-\gamma\widetilde u$이고 노름은 늘 $|\gamma|$이므로 (2)의 한계는 $|\gamma t|$이며 시간이 지나면 한없이 커집니다. 그러나 참된 오차는 $|e^{i\gamma t} - 1| \le 2$이고, 확률밀도는 모든 시각에서 정확히 같습니다. (2)는 오차가 작다는 것을 보장할 때 쓰는 것이고, 한계가 크다고 해서 오차가 크다는 뜻은 아닙니다.
:::

## 확인 질문

:::check[어림한 해가 처음 상태에서는 정확하고 나머지의 노름이 늘 $10^{-3}$ 이하이다. 시각 $50$에서 오차는 얼마 이하인가?]
$0 + 50 \cdot 10^{-3} = 0.05$ 이하입니다.
:::

:::check[퍼텐셜에 상수 $\gamma$를 더하면 해와 확률밀도는 어떻게 바뀌는가?]
해에는 $e^{-i\gamma t}$가 곱해지고 확률밀도는 바뀌지 않습니다. 그래서 퍼텐셜의 기준은 계산하기 쉽게 골라도 됩니다.
:::

:::check[3차원에서 $V = -\frac{1}{r}$인 전자의 시각 $t$의 상태를 수소 원자의 고유함수만으로 전개해 구할 수 있는가?]
언제나 되지는 않습니다. 고유함수의 일차결합은 $\mathbf{L}^2$에서 조밀하지 않으므로(수소 원자의 (6)), 처음 상태가 고유함수들의 닫힌 생성공간에 들 때만 됩니다. 그 밖에는 수치 방법을 씁니다.
:::

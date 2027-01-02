---
title: 점성 흐름의 방법 고르기
title_en: Choosing a Method for a Viscous Flow
aliases: [나비에–스토크스 방정식의 방법 고르기, 나비에–스토크스 방정식의 방법 선택표, 어림한 흐름의 오차, 사후 오차 어림(나비에–스토크스), 스토크스 흐름으로 바꿀 때의 오차, choosing a method for the Navier–Stokes equations, a posteriori error bound for the Navier–Stokes equations]
kind: method
field: partial-differential-equations
msc: ["35Q30", "76D05", "76D07", "65M15"]
level: grad
summary: "점성 흐름의 문제를 받았을 때 무엇부터 재고 어느 방법을 고를지를 절차와 표로 정리하고, 방법마다 막히는 곳을 적는다. 어림한 흐름이 약한 해에서 얼마나 떨어져 있는지를 나머지로 재는 부등식과, 정상 흐름을 스토크스 방정식의 흐름으로 바꿀 때의 오차를 증명한다."
requires: [incompressible-navier-stokes-equations, reynolds-number-and-scaling, parallel-flow-method, couette-and-poiseuille-flow, pipe-flow-and-flow-rate, taylor-couette-flow, taylor-green-vortex, stokes-first-and-second-problems, stokes-flow-past-a-sphere, drag-on-a-sphere, stokeslet, stokes-paradox, weak-solution-of-the-stokes-problem, interior-regularity-for-the-stokes-equations, existence-of-steady-navier-stokes-solutions, uniqueness-for-small-steady-flows, nonunique-steady-flows, existence-of-leray-hopf-solutions, uniqueness-of-weak-solutions-in-the-plane, global-regularity-in-the-plane, local-strong-solutions-for-navier-stokes, continuation-criterion-for-navier-stokes, global-solutions-for-small-data, weak-strong-uniqueness-for-navier-stokes, classical-uniqueness-for-navier-stokes, energy-stability-of-viscous-flow, prandtl-boundary-layer-equations, blasius-boundary-layer, vanishing-viscosity-without-boundary, kato-criterion, staggered-grid-and-checkerboard-pressure, saddle-point-problem-and-brezzi-theorem, crouzeix-raviart-element-for-stokes, error-of-the-crouzeix-raviart-method, unstable-velocity-pressure-pairs, chorin-projection-method, error-of-the-projection-method, skew-symmetric-time-stepping, solenoidal-spaces, trilinear-form-of-navier-stokes, leray-hopf-weak-solution, hilbert-space-valued-functions-of-time, weakly-continuous-functions-with-finite-dissipation, energy-identity-for-coefficient-systems, poincare-friedrichs-inequality, riesz-representation-in-hilbert-space]
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "§12 (pp.49–51)"
    checked: original
    note: "출처는 레이놀즈 수를 비선형 효과와 점성 효과의 비로 설명한다. 이 수가 작은 정상 흐름에서는 대류항을 버려 선형 방정식으로 바꿀 수 있고, 이 수가 클 때 점성항을 버리는 것은 가장 높은 차수의 미분을 잃는 일이라 언제나 되지는 않는다고 적는다. 절차의 단계 1, 3, 4 가 이 구분을 따른다. 출처의 설명은 항의 크기를 견준 것이고, (2)는 대류항을 버린 오차를 유계 영역과 주기 상자에서 부등식으로 적은 것이다. (1)과 (2)의 진술과 증명은 이 사이트에서 썼다."
  - ref: ozanski-pooley-leray-review
    loc: "4.3절, 보조정리 4.9 와 그 증명 (pp.50–52)"
    checked: original
    note: "출처는 전체 공간 ℝ³ 에서 약한 해와 더 좋은 해의 차를 에너지 부등식과 에너지 등식에서 얻는다. (1)은 더 좋은 해의 자리에 방정식을 꼭 만족하지는 않는 흐름 U 를 놓은 것이고, 나머지의 항이 더 붙는다."
  - ref: rosilho-de-souza-projection-methods
    loc: "2.2절 (p.15), 4.1.1절 (p.35)"
    checked: original
    note: "출처는 투영법에서 중간 속도에 원래와 같은 벽의 조건을 쓰면 벽 가까이에서 접선 성분의 정확도가 떨어진다고 적고(p.15), 모든 변수를 한 점에 두면 바둑판 모양의 압력이 생겨 엇갈린 격자를 쓴다고 적는다(p.35). 표의 수치 방법의 두 줄에서 막히는 곳에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
방정식은 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]이고 $\nu > 0$이다. 흐름의 대표 속력을 $U_0$, 대표 길이를 $\ell_0$이라 할 때 $R = U_0\ell_0/\nu$는 [[reynolds-number-and-scaling|레이놀즈 수]]이다.

**쓸 수 있는 때.** 밀도가 일정한 뉴턴 유체이고, 영역과 벽의 조건, 힘, 처음 속도가 주어졌거나 시각에 따르지 않는 흐름을 찾을 때이다.

**절차.**

- (단계 1) 단위를 바꾸어 $R$를 구하고, 영역이 유계인지, 벽이 있는지, 차원이 몇인지 적는다. 유량이나 압력 기울기처럼 따로 주어야 하는 수가 빠지지 않았는지 본다.
- (단계 2) 대칭이 있으면 비선형항이 사라지는 모양을 먼저 찾는다. 찾으면 선형 방정식 하나가 남는다.
- (단계 3) $R$가 작으면 대류항을 버리고 스토크스 방정식을 푼다. 유계 영역에서는 (2)로 버린 몫을 잰다. 물체의 밖이 끝없이 이어지면 차원을 먼저 본다.
- (단계 4) $R$가 크고 벽이 있으면 벽 가까이와 먼 곳을 나눈다. 먼 곳은 점성이 없는 흐름, 가까운 곳은 프란틀의 방정식이다. 이것은 형식 계산이므로 얻은 답을 정리라고 부르지 않는다.
- (단계 5) 식으로 풀리지 않으면 무엇이 증명되어 있는지 본다. 정상인지 시각에 따르는지, 2차원인지 3차원인지에 따라 해가 있다는 것, 하나뿐이라는 것, 매끄럽다는 것이 따로 정해진다.
- (단계 6) 값이 필요하면 계산한다. 속도와 압력의 어림 공간이 짝이 맞는지, 대류항이 에너지를 만들지 않는지를 먼저 확인한다.
- (단계 7) 답을 확인한다. 어림한 흐름을 방정식에 넣어 남는 것을 재고 (1)을 쓴다.

| 물음 | 먼저 볼 방법 | 막히는 곳 |
|---|---|---|
| 두 판 사이, 관, 도는 원기둥 사이의 흐름 | [[parallel-flow-method\|비선형항이 사라지는 흐름 찾기]]의 (1), (2), [[couette-and-poiseuille-flow\|쿠에트 흐름과 푸아죄유 흐름]]의 (1), (5), [[pipe-flow-and-flow-rate\|관을 지나는 흐름]]의 (1), (2), [[taylor-couette-flow\|도는 두 원기둥 사이의 흐름]]의 (1) | 단면이 흐름의 방향으로 변할 때. 찾은 흐름이 안정한지는 알려 주지 않는다 |
| 평면의 주기 흐름이 식으로 적히는가 | [[taylor-green-vortex\|테일러–그린 소용돌이]]의 (3) | 고윳값이 다른 고유함수가 섞일 때 |
| 평평한 벽이 갑자기 움직이거나 흔들릴 때 | [[stokes-first-and-second-problems\|갑자기 움직이는 판과 흔들리는 판]]의 (2), (4) | 판에 끝이 있거나 벽이 굽었을 때 |
| 느리게 움직이는 작은 구가 받는 힘 | [[stokes-flow-past-a-sphere\|구를 지나는 느린 흐름]]의 (1), (3), [[drag-on-a-sphere\|구가 받는 항력]]의 (2), 힘이 흩어져 있으면 [[stokeslet\|점힘이 만드는 스토크스 흐름]]의 (3), (4) | 평면의 원기둥([[stokes-paradox\|스토크스의 역설]]의 (3)) |
| 유계 영역의 느린 흐름 | [[weak-solution-of-the-stokes-problem\|스토크스 문제의 약한 해]]의 (1), (3), [[interior-regularity-for-the-stokes-equations\|안쪽 매끄러움]]의 (1) | 압력을 영역 전체에서 얻는 (3)은 사슬 영역에서만 말한다. 경계까지 매끄럽다는 것은 이 강의에서 증명하지 않는다 |
| 정상 흐름이 있는가, 하나뿐인가 | [[existence-of-steady-navier-stokes-solutions\|정상해의 존재]]의 (1), [[uniqueness-for-small-steady-flows\|작은 자료의 정상해]]의 (2), (5) | 힘이 크면 유일성은 보장되지 않는다([[nonunique-steady-flows\|유일하지 않은 정상해]]의 (2)) |
| 에너지만 유한한 처음 속도에서 해가 있는가 | [[existence-of-leray-hopf-solutions\|르레–호프 약한 해의 존재]]의 (3) | 하나뿐이라는 것도 매끄럽다는 것도 말하지 않는다 |
| 2차원의 해가 하나뿐이고 매끄러운가 | [[uniqueness-of-weak-solutions-in-the-plane\|평면의 약한 해]]의 (2), 주기 상자이면 [[global-regularity-in-the-plane\|평면에서는 언제까지나 매끄럽다]]의 (1), (2) | 벽이 있을 때 경계까지의 매끄러움 |
| 3차원 주기 상자의 해가 매끄러운가 | 얼마 동안은 [[local-strong-solutions-for-navier-stokes\|강한 해의 국소 존재]]의 (3), 언제까지나는 [[global-solutions-for-small-data\|작은 자료의 매끄러운 해]]의 (1), 끝나는지는 [[continuation-criterion-for-navier-stokes\|해가 끝나는 조건]]의 (2) | 처음 속도가 크고 긴 시간을 물을 때. 일반의 답은 풀리지 않은 문제이다 |
| 두 해가 같은가 | 약한 해와 좋은 해이면 [[weak-strong-uniqueness-for-navier-stokes\|약한 해와 좋은 해의 일치]]의 (2), 경계까지 고전적이면 [[classical-uniqueness-for-navier-stokes\|고전적 해의 유일성]]의 (1) | 3차원에서 좋은 해를 하나도 모를 때 |
| 정상 흐름이 흔들려도 돌아오는가 | [[energy-stability-of-viscous-flow\|에너지로 재는 안정성]]의 (3) | $\nu < \nu_E(U)$일 때. 그 항목의 (4)는 처음에 자라는 흔들림만 준다 |
| 점성이 작을 때 벽 가까이의 모양 | [[prandtl-boundary-layer-equations\|프란틀의 경계층 방정식]]의 (1), (4), 평평한 판이면 [[blasius-boundary-layer\|블라시우스의 해]]의 (1), (5) | 나비에–스토크스 방정식의 해에 가깝다는 증명은 없다 |
| 점성을 $0$으로 보내면 오일러 방정식의 해로 가는가 | 벽이 없으면 [[vanishing-viscosity-without-boundary\|벽이 없을 때 점성을 0 으로 보내기]]의 (1), (3), 벽이 있으면 [[kato-criterion\|카토의 판정]]의 (2) | 카토의 판정은 같은 말을 바꾸어 줄 뿐, 그 조건이 성립하는지는 알려 주지 않는다 |
| 자리를 어떻게 나누어 계산하는가 | 주기 격자이면 [[staggered-grid-and-checkerboard-pressure\|엇갈린 격자]]의 (1), (3), 삼각형이면 [[crouzeix-raviart-element-for-stokes\|크루제–라비아르 요소]]의 (4), (5)와 [[error-of-the-crouzeix-raviart-method\|그 오차]]의 (1), 다른 쌍이면 [[saddle-point-problem-and-brezzi-theorem\|브레치의 정리]]의 (3) | 짝이 맞지 않는 쌍([[unstable-velocity-pressure-pairs\|불안정한 쌍]]의 (2), (3)). 점성이 작으면 압력이 속도의 오차로 섞인다(오차 항목의 (4)) |
| 시각을 어떻게 나누어 계산하는가 | [[chorin-projection-method\|코린의 투영법]]의 (2)와 [[error-of-the-projection-method\|투영법의 오차]]의 (1), 걸음마다 압력을 함께 풀면 [[skew-symmetric-time-stepping\|에너지를 지키는 이산화]]의 (2), (3) | 투영법의 두 정리는 주기 상자의 것이다. 벽이 있으면 접선 속도가 벽에서 어긋난다 |

**안 되는 때.** 압축되는 유체, 점성이 온도나 변형의 빠르기에 따라 변하는 유체, 겉면이 움직이는 물, 난류의 평균을 묻는 문제에는 이 표를 쓸 수 없다. 표의 한 줄이 맞더라도 그 항목의 가정은 따로 확인해야 한다.

확인에 쓰는 두 사실은 다음과 같다. $n \in \{2, 3\}$이고, 두 틀 (D), (P)와 $V$, $H$, $\lambda_1$은 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]], 형식 $b$와 상수 $c_n$, $\kappa$는 [[trilinear-form-of-navier-stokes|나비에–스토크스의 삼중선형 형식]]의 (1), 르레–호프 약한 해는 [[leray-hopf-weak-solution|르레–호프 약한 해]]의 것이다.

1. (**어림한 흐름의 오차**) $T > 0$이고 $f \in C([0, T]; \mathbf{L}^2(\Omega)^n)$이며, $U$는 $C([0, T]; V)$의 원소이면서 $C^1([0, T]; H)$의 원소라 하자([[hilbert-space-valued-functions-of-time|시각의 힐베르트 공간 값 함수]]). $s \in [0, T]$와 $v \in V$에 대하여
   $$
   \begin{aligned}
   r_s(v) &= \langle U'(s), v \rangle \\
   &\quad + \nu\langle \mathsf{D}U(s), \mathsf{D}v \rangle \\
   &\quad + b(U(s), U(s), v) \\
   &\quad - \langle f(s), v \rangle, \\
   m(s) &= \sup\{|r_s(v)| : v \in V, \\
   &\qquad\quad \lVert \mathsf{D}v \rVert \le 1\}
   \end{aligned}
   $$
   로 둔다. $m$은 $[0, T]$에서 연속이다. $u$가 힘이 $f$인 $[0, T]$에서의 르레–호프 약한 해이고 $w = u - U$이면 모든 $t \in [0, T]$에서
   $$
   \begin{aligned}
   &\lVert w(t) \rVert^2 \\
   &\ \le \Bigl(\lVert w(0) \rVert^2 + \frac{1}{\nu}\int_0^tm^2\,ds\Bigr) \\
   &\qquad \cdot \exp\Bigl(\int_0^t\beta\,ds\Bigr)
   \end{aligned}
   $$
   이다. 여기서
   $$
   \begin{aligned}
   n = 2: \quad \beta &= \frac{c_2^2}{\nu}\lVert \mathsf{D}U \rVert^2, \\
   n = 3: \quad \beta &= \frac{27c_3^4}{16\nu^3}\lVert \mathsf{D}U \rVert^4
   \end{aligned}
   $$
   이다. 또 연속함수 $L : [0, T] \to [0, \infty)$가 모든 $s$와 $z \in V$에서 $|b(z, U(s), z)| \le L(s)\lVert z \rVert^2$을 만족하면
   $$
   \begin{aligned}
   &\lVert w(t) \rVert^2 \\
   &\ \le \Bigl(\lVert w(0) \rVert^2 + \frac{1}{2\nu}\int_0^tm^2\,ds\Bigr) \\
   &\qquad \cdot \exp\Bigl(2\int_0^tL\,ds\Bigr)
   \end{aligned}
   $$
   이다.
2. (**스토크스 방정식으로 바꿀 때의 오차**) $\ell$이 $V$의 유계인 선형함수이고 $\lVert \ell \rVert_*$는 [[existence-of-steady-navier-stokes-solutions|정상해의 존재]]의 것이라 하자. 모든 $v \in V$에서 $\nu\langle \mathsf{D}u_{\mathrm{S}}, \mathsf{D}v \rangle = \ell(v)$인 $u_{\mathrm{S}} \in V$가 정확히 하나 있고 $\nu\lVert \mathsf{D}u_{\mathrm{S}} \rVert = \lVert \ell \rVert_*$이다. $\theta = \kappa\lVert \ell \rVert_*/\nu^2$이라 하자. 힘이 $\ell$인 정상 약한 해 $u$는 모두
   $$
   \lVert \mathsf{D}(u - u_{\mathrm{S}}) \rVert \le \theta\,\lVert \mathsf{D}u_{\mathrm{S}} \rVert
   $$
   를 만족한다. $\theta$가 작다는 가정은 없다. $\theta < 1$이면 $u$는 하나뿐이고, $u_0 = u_{\mathrm{S}}$에서 시작한 [[uniqueness-for-small-steady-flows|선형 문제의 되풀이]]의 $u_m$은 모든 $m \ge 0$에서
   $$
   \lVert \mathsf{D}(u_m - u) \rVert \le \theta^{m+1}\lVert \mathsf{D}u_{\mathrm{S}} \rVert
   $$
   를 만족한다.
:::

:::english
The equations are the incompressible Navier–Stokes equations with $\nu > 0$. If $U_0$ is a typical speed and $\ell_0$ a typical length, $R = U_0\ell_0/\nu$ is the Reynolds number.

**When to use it.** The fluid is Newtonian with constant density, and the domain, wall conditions, force and initial velocity are given, or a steady flow is sought.

**Procedure.** (1) Rescale and compute $R$; note whether the domain is bounded, whether there are walls, and the dimension; check that no datum such as the flux or the pressure gradient is missing. (2) If there is symmetry, look for a flow in which the nonlinear term vanishes. (3) If $R$ is small, drop the convective term and solve the Stokes equations; in a bounded domain measure the loss by (2) below; in an exterior domain check the dimension first. (4) If $R$ is large and there are walls, split the flow into an inviscid outer part and a Prandtl layer; this is a formal computation, not a theorem. (5) If no formula is available, see what is proved: existence, uniqueness and smoothness are separate questions, depending on whether the flow is steady and on the dimension. (6) For numbers, compute, after checking that the velocity and pressure spaces are compatible and that the convective term creates no energy. (7) Check the answer: insert the approximate flow in the equation and apply (1) below.

The table lists, for each question, the results to look at first and the place where they stop working.

**When it fails.** The table does not apply to compressible fluids, to fluids whose viscosity depends on temperature or on the rate of strain, to free surfaces, or to questions about averages of turbulent flow. Even when a row fits, the hypotheses of the cited entry have to be checked.

Two facts are used for checking. Let $n \in \{2, 3\}$; the settings (D), (P) and $V$, $H$, $\lambda_1$ are those of the spaces of solenoidal fields, and $b$, $c_n$, $\kappa$ those of part (1) of the entry on the trilinear form.

1. (Error of an approximate flow) Let $T > 0$, $f \in C([0, T]; \mathbf{L}^2(\Omega)^n)$, and let $U$ belong to both $C([0, T]; V)$ and $C^1([0, T]; H)$. For $s \in [0, T]$ and $v \in V$ put
   $$
   \begin{aligned}
   r_s(v) &= \langle U'(s), v \rangle \\
   &\quad + \nu\langle \mathsf{D}U(s), \mathsf{D}v \rangle \\
   &\quad + b(U(s), U(s), v) \\
   &\quad - \langle f(s), v \rangle, \\
   m(s) &= \sup\{|r_s(v)| : v \in V, \\
   &\qquad\quad \lVert \mathsf{D}v \rVert \le 1\}.
   \end{aligned}
   $$
   Then $m$ is continuous on $[0, T]$. If $u$ is a Leray–Hopf weak solution on $[0, T]$ with force $f$ and $w = u - U$, then for all $t \in [0, T]$
   $$
   \begin{aligned}
   &\lVert w(t) \rVert^2 \\
   &\ \le \Bigl(\lVert w(0) \rVert^2 + \frac{1}{\nu}\int_0^tm^2\,ds\Bigr) \\
   &\qquad \cdot \exp\Bigl(\int_0^t\beta\,ds\Bigr),
   \end{aligned}
   $$
   where $\beta = c_2^2\lVert \mathsf{D}U \rVert^2/\nu$ for $n = 2$ and $\beta = 27c_3^4\lVert \mathsf{D}U \rVert^4/(16\nu^3)$ for $n = 3$. If moreover a continuous $L : [0, T] \to [0, \infty)$ satisfies $|b(z, U(s), z)| \le L(s)\lVert z \rVert^2$ for all $s$ and $z \in V$, then
   $$
   \begin{aligned}
   &\lVert w(t) \rVert^2 \\
   &\ \le \Bigl(\lVert w(0) \rVert^2 + \frac{1}{2\nu}\int_0^tm^2\,ds\Bigr) \\
   &\qquad \cdot \exp\Bigl(2\int_0^tL\,ds\Bigr).
   \end{aligned}
   $$
2. (Error of replacing a steady flow by a Stokes flow) Let $\ell$ be a bounded linear functional on $V$ with norm $\lVert \ell \rVert_*$. There is exactly one $u_{\mathrm{S}} \in V$ with $\nu\langle \mathsf{D}u_{\mathrm{S}}, \mathsf{D}v \rangle = \ell(v)$ for all $v \in V$, and $\nu\lVert \mathsf{D}u_{\mathrm{S}} \rVert = \lVert \ell \rVert_*$. Put $\theta = \kappa\lVert \ell \rVert_*/\nu^2$. Every steady weak solution $u$ with force $\ell$ satisfies
   $$
   \lVert \mathsf{D}(u - u_{\mathrm{S}}) \rVert \le \theta\,\lVert \mathsf{D}u_{\mathrm{S}} \rVert,
   $$
   with no smallness assumed on $\theta$. If $\theta < 1$, then $u$ is unique and the iterates $u_m$ of the linear problem started from $u_0 = u_{\mathrm{S}}$ satisfy, for all $m \ge 0$,
   $$
   \lVert \mathsf{D}(u_m - u) \rVert \le \theta^{m+1}\lVert \mathsf{D}u_{\mathrm{S}} \rVert.
   $$
:::

## 직관

같은 방정식이지만 꿀이 흐르는 문제와 비행기 날개의 문제는 푸는 사람이 쓰는 도구가 다릅니다. 둘을 가르는 첫째 수가 레이놀즈 수입니다. 이 수가 작으면 마찰이 흐름을 이끌고, 크면 유체가 스스로를 실어 나르는 효과가 앞섭니다. 그래서 어느 항을 버려도 되는지를 이 수가 짐작하게 해 줍니다.

짐작은 증명이 아닙니다. 작은 항을 버려도 답이 조금만 변한다는 것은 따로 보여야 합니다. (2)는 유계 영역과 주기 상자의 정상 흐름에서 그 일을 합니다. $\theta$는 힘으로 적은 레이놀즈 수라고 볼 수 있습니다. $\theta$가 $0.01$이면 대류항을 버린 흐름의 기울기는 어느 정상해의 기울기와도 $1\%$ 안에서 맞습니다. 반대로 $\theta$가 $1$보다 크면 부등식은 참이지만 쓸모가 없습니다.

(1)은 답을 어떻게 얻었는지를 묻지 않습니다. 손으로 어림했든 컴퓨터로 계산했든, 흐름 $U$를 방정식에 넣어 남은 것의 크기만 있으면 진짜 해와의 거리를 잴 수 있습니다. 남은 것은 점성의 도움으로 평평해지고($1/\nu$), 이미 생긴 오차는 $U$의 기울기를 타고 자랍니다(지수). 진짜 해에 대해서는 약한 해라는 것과 에너지 부등식만 쓰므로, 3차원의 르레–호프 약한 해에도 통합니다. 쓰이는 성질은 모두 우리가 만든 $U$의 것입니다.

2차원과 3차원의 차이는 $\beta$에 있습니다. 2차원에서는 $\lVert \mathsf{D}U \rVert^2$이 들어가고, $U$가 해라면 이것의 시간 적분은 에너지가 눌러 줍니다. 3차원에서는 네제곱이 들어가고 그 적분은 에너지로 눌리지 않습니다. 계산한 흐름에서는 이 적분도 셈할 수 있는 수이지만, 쓸모 있게 작을지는 미리 알 수 없습니다.

## 왜 올바른가

**(1)의 준비.** $h \in \mathbf{L}^2(\Omega)^n$이면 발산이 없는 벡터장의 공간의 (2)의 (ii)에 의해 모든 $v \in V$에서 $|\langle h, v \rangle|$는 $\lambda_1^{-1/2}\lVert h \rVert\lVert \mathsf{D}v \rVert$ 이하이고, $|b(U, U, v) - b(U_1, U_1, v)|$은 $U_1 \in V$일 때 삼중선형 형식의 (1)과 (4)에 의해 $\kappa\lVert \mathsf{D}(U - U_1) \rVert(\lVert \mathsf{D}U \rVert + \lVert \mathsf{D}U_1 \rVert)\lVert \mathsf{D}v \rVert$ 이하이다. $U'$은 $H$에서, $\mathsf{D}U$와 $f$는 $\mathbf{L}^2$에서 연속이므로, 시각 $s$, $s'$의 두 $r$의 차의 크기는 $\eta\lVert \mathsf{D}v \rVert$ 이하이고 $s' \to s$일 때 $\eta \to 0$이다. 그러므로 $m$은 연속이고 유계이며, $r_s(v)$는 $(s, v)$의 연속함수이다.

**(1): 차의 에너지.** 거의 모든 $s$에서 $u(s) \in V$이다. [[weakly-continuous-functions-with-finite-dissipation|약하게 연속이고 소산이 유한한 함수]]의 (3)의 (iii)에 의해 아래의 적분은 모두 있다. 피적분함수가 $s$와 $u(s)$의 연속함수이고 크기가 $C(1 + \lVert \mathsf{D}u \rVert^2)$ 이하이기 때문이다. 세 식을 쓴다. 첫째, $u$의 에너지 부등식은
$$
\begin{aligned}
&\tfrac12\lVert u(t) \rVert^2 \le \tfrac12\lVert u(0) \rVert^2 \\
&\quad + \int_0^t\bigl(-\nu\lVert \mathsf{D}u \rVert^2 + \langle f, u \rangle\bigr)\,ds
\end{aligned}
$$
이다. 둘째, 시각의 힐베르트 공간 값 함수의 (2)의 (i)에 의해 $\tfrac12\lVert U \rVert^2$의 도함수는 $\langle U', U \rangle$이고, $b(U, U, U) = 0$이므로
$$
\begin{aligned}
&\tfrac12\lVert U(t) \rVert^2 = \tfrac12\lVert U(0) \rVert^2 \\
&\quad + \int_0^t\bigl(r_s(U) - \nu\lVert \mathsf{D}U \rVert^2 \\
&\qquad\quad + \langle f, U \rangle\bigr)\,ds
\end{aligned}
$$
이다. 셋째, 르레–호프 약한 해의 (4)를 시험장 $U$로 쓰고 $\langle u, U' \rangle = r_s(u) - \nu\langle \mathsf{D}U, \mathsf{D}u \rangle - b(U, U, u) + \langle f, u \rangle$을 넣으면
$$
\begin{aligned}
&\langle u(t), U(t) \rangle = \langle u(0), U(0) \rangle \\
&\quad + \int_0^t\bigl(-2\nu\langle \mathsf{D}u, \mathsf{D}U \rangle + r_s(u) \\
&\qquad\quad - b(u, u, U) - b(U, U, u) \\
&\qquad\quad + \langle f, u + U \rangle\bigr)\,ds
\end{aligned}
$$
이다. 첫째와 둘째를 더하고 셋째를 빼면 힘의 항이 지워진다. 삼중선형 형식의 (4)에 의해 $b(u, u, U) + b(U, U, u) = -b(w, U, w)$이므로
$$
\begin{aligned}
&\tfrac12\lVert w(t) \rVert^2 + \nu\int_0^t\lVert \mathsf{D}w \rVert^2\,ds \\
&\quad \le \tfrac12\lVert w(0) \rVert^2 \\
&\qquad - \int_0^t\bigl(r_s(w) + b(w, U, w)\bigr)\,ds \quad (\star)
\end{aligned}
$$
이다.

**(1): 남은 두 항.** $2|r_s(w)| \le 2m\lVert \mathsf{D}w \rVert \le \nu\lVert \mathsf{D}w \rVert^2 + m^2/\nu$이다. 삼중선형 형식의 (1)과 (4)에 의해
$$
\begin{aligned}
&2|b(w, U, w)| \\
&\ \le 2c_n\lVert w \rVert^{(4-n)/2}\lVert \mathsf{D}w \rVert^{n/2}\lVert \mathsf{D}U \rVert
\end{aligned}
$$
이다. $n = 2$이면 이것은 $\nu\lVert \mathsf{D}w \rVert^2 + \frac{c_2^2}{\nu}\lVert \mathsf{D}U \rVert^2\lVert w \rVert^2$ 이하이다. $n = 3$이면 $K = 2c_3\lVert w \rVert^{1/2}\lVert \mathsf{D}U \rVert$로 두자. $y \ge 0$의 함수 $Ky^{3/2} - \nu y^2$은 $y^{1/2} = \frac{3K}{4\nu}$에서 최댓값 $\frac{K}{4}\bigl(\frac{3K}{4\nu}\bigr)^3 = \frac{27K^4}{256\nu^3}$을 갖고, 이것은 $\frac{27c_3^4}{16\nu^3}\lVert \mathsf{D}U \rVert^4\lVert w \rVert^2$이다. 어느 경우에나 $(\star)$의 두 배에서
$$
\begin{aligned}
\lVert w(t) \rVert^2 &\le \lVert w(0) \rVert^2 + \frac1\nu\int_0^tm^2\,ds \\
&\quad + \int_0^t\beta\lVert w \rVert^2\,ds
\end{aligned}
$$
이다. $L$이 있으면 $2|b(w, U, w)| \le 2L\lVert w \rVert^2$이므로 점성을 모두 $r_s$에 쓸 수 있다. $2m\lVert \mathsf{D}w \rVert \le 2\nu\lVert \mathsf{D}w \rVert^2 + m^2/(2\nu)$이므로 $1/\nu$의 자리에 $1/(2\nu)$, $\beta$의 자리에 $2L$이 온다. $w$는 약하게 연속이고 소산이 유한하므로 $\lVert w \rVert^2$은 유계이고 [[energy-identity-for-coefficient-systems|계수로 적은 에너지 등식]]의 (1)의 (ii)에 의해 $\beta\lVert w \rVert^2$과 $L\lVert w \rVert^2$은 적분가능하다. 첫 두 항의 합은 $t$에 대하여 단조증가이므로 같은 항목의 (5)의 (i), 곧 그론월 부등식을 쓰면 적은 두 부등식을 얻는다.

**(2).** $V$는 $\langle \mathsf{D}u, \mathsf{D}v \rangle$를 내적으로 갖는 힐베르트 공간이므로 [[riesz-representation-in-hilbert-space|힐베르트 공간의 리스 표현 정리]]에 의해 $u_{\mathrm{S}}$가 정확히 하나 있고 $\nu\lVert \mathsf{D}u_{\mathrm{S}} \rVert = \lVert \ell \rVert_*$이다. $z = u - u_{\mathrm{S}}$로 두면 모든 $v \in V$에서 $\nu\langle \mathsf{D}z, \mathsf{D}v \rangle = -b(u, u, v)$이다. $v = z$로 두면 삼중선형 형식의 (1)과 정상해의 존재의 (1)에 의해
$$
\begin{aligned}
\nu\lVert \mathsf{D}z \rVert^2 &\le \kappa\lVert \mathsf{D}u \rVert^2\lVert \mathsf{D}z \rVert \\
&\le \frac{\kappa\lVert \ell \rVert_*^2}{\nu^2}\lVert \mathsf{D}z \rVert
\end{aligned}
$$
이므로 $\lVert \mathsf{D}z \rVert \le \kappa\lVert \ell \rVert_*^2/\nu^3 = \theta\lVert \mathsf{D}u_{\mathrm{S}} \rVert$이다. $\theta < 1$이면 작은 자료의 정상해의 (2)에 의해 $u$는 하나뿐이다. $\lVert \mathsf{D}u_{\mathrm{S}} \rVert = \lVert \ell \rVert_*/\nu$이므로 같은 항목의 (4)를 $u_0 = u_{\mathrm{S}}$로 쓸 수 있고, $\lVert \mathsf{D}(u_m - u) \rVert \le \theta^m\lVert \mathsf{D}(u_{\mathrm{S}} - u) \rVert$에 앞의 부등식을 넣는다.

**표에 대하여.** 표의 번호는 저마다의 항목에서 증명한 진술이다. 어느 것을 먼저 볼지는 정리가 아니라 권고이다.

## 예시와 반례

:::example[표를 따라 읽는 세 문제]
첫째, 동점성계수가 $10^{-2}$ m²/s인 걸쭉한 액체 속에서 반지름 $1$ mm인 구슬이 초속 $1$ cm로 가라앉습니다. $R = 10^{-2} \cdot 10^{-3}/10^{-2} = 10^{-3}$이므로 단계 3입니다. 공간이 3차원이므로 구를 지나는 느린 흐름이 있고, 항력은 $6\pi\mu aU$로 어림합니다. 이 식은 대류항을 버린 방정식의 것이고, 구의 밖은 유계가 아니므로 (2)는 이 어림의 오차를 재어 주지 않습니다.

둘째, 동점성계수가 $10^{-6}$ m²/s인 물이 폭 $2$ mm의 틈을 평균 초속 $10$ cm로 지납니다. 틈의 절반을 길이로 잡으면 $R$는 $100$쯤입니다. 작지 않지만 대칭이 있으므로 단계 2에서 끝납니다. 두 판 사이의 평행류는 $R$가 얼마이든 방정식의 정확한 해입니다. 다만 정확한 해라는 것이 흔들림에 견딘다는 뜻은 아닙니다. 이 $R$는 이 강의에서 에너지 방법으로 안정성을 확인하는 범위를 훨씬 넘습니다.

셋째, 같은 물이 길이 $10$ cm의 얇은 판 위를 초속 $1$ m로 지납니다. $R = 10^5$이고 벽이 있으므로 단계 4입니다. 블라시우스의 해를 쓰면 판의 끝에서 $\sqrt{\nu x/U_0} = \sqrt{10^{-6} \cdot 0.1} \approx 0.32$ mm이고, 경계층의 두께는 이 길이의 몇 배입니다. 여기서 얻는 것은 경계층 방정식의 정확한 해이지 나비에–스토크스 방정식의 해에 대한 정리가 아닙니다.
:::

:::example[두 해를 더한 흐름은 얼마나 틀리는가]
평면의 주기 상자에서 $\nu = 1$, $\varepsilon = 0.1$이라 하고
$$
\begin{aligned}
U(x, t) &= e^{-t}(0, \sin x_1) \\
&\quad + \varepsilon e^{-4t}(\sin 2x_2, 0)
\end{aligned}
$$
를 생각합시다. 두 항은 저마다 힘이 없는 방정식의 해이지만 합은 해가 아닙니다. 합을 어림한 해로 보고 (1)로 오차를 재어 봅니다.

두 항이 모두 $U' = \nu\operatorname{lap}U$를 만족하므로 나머지는 대류항뿐입니다. $(U \cdot \nabla)U$의 소용돌이도는 $g = 3\varepsilon e^{-5t}\sin x_1\sin 2x_2$이고 $-\operatorname{lap}g = 5g$입니다. 기울기를 빼고 남는 부분은 흐름 함수가 $g/5$인 흐름이므로, 그 $\mathsf{D}$의 크기는 $\lVert g \rVert = 3\pi\varepsilon e^{-5t}$입니다. $-\operatorname{lap}$의 고윳값이 $5$이므로 부분적분하면
$$
m(t) = \frac{3\pi\varepsilon}{5}e^{-5t}
$$
입니다. 또 $b(z, U, z)$는 $\langle e(U)z, z \rangle$의 적분이고, $e(U)$의 대각이 아닌 성분의 크기는 $L(t) = \frac12(e^{-t} + 2\varepsilon e^{-4t})$ 이하입니다. 처음 속도가 $U(\cdot, 0)$인 해를 $u$라 하면 (1)의 둘째 부등식은 모든 $t$에서
$$
\begin{aligned}
&\lVert u(t) - U(t) \rVert^2 \\
&\ \le \frac{9\pi^2\varepsilon^2}{500}(1 - e^{-10t}) \\
&\quad \cdot \exp\Bigl(1 - e^{-t} + \frac{\varepsilon}{2}(1 - e^{-4t})\Bigr)
\end{aligned}
$$
를 줍니다. 오른쪽은 언제나 $0.0713^2$보다 작습니다. 처음 속도의 크기는 $4.465$입니다.

소용돌이도 방정식을 푸리에 모드 $32 \times 32$개로 계산하면 차이는 $t \approx 0.20$에서 가장 크고 약 $0.0310$입니다. 그때 위의 상한은 $0.0435$입니다. 상한은 증명된 것이고 $0.0310$은 계산한 값입니다.
:::

:::example[정사각형 안의 느린 흐름]
한 변의 길이가 $\ell_0$인 정사각형에서 힘 $f$를 받는 정상 흐름을 봅시다. [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (2)에 의해 $\lambda_1 \ge 2\pi^2/\ell_0^2$이고 $c_2 = 2^{-1/2}$이므로
$$
\begin{gathered}
\kappa \le \frac{\ell_0}{2\pi}, \quad \lVert \ell \rVert_* \le \frac{\ell_0}{\sqrt2\,\pi}\lVert f \rVert, \\
\theta \le \frac{\lVert f \rVert\ell_0^2}{2\sqrt2\,\pi^2\nu^2} < 0.0359\,\frac{\lVert f \rVert\ell_0^2}{\nu^2}
\end{gathered}
$$
입니다. $\ell_0 = 1$, $\nu = 1$, $\lVert f \rVert = 1$이면 스토크스 방정식의 흐름은 기울기의 크기로 $3.6\%$ 안에서 맞고, 선형 문제를 두 번 더 풀면 오차는 $\theta^3 < 0.00005$배가 됩니다. $\nu = 0.1$로 줄이면 $\theta$의 상한은 약 $3.6$이 되어 (2)는 쓸모 있는 말을 하지 않습니다.
:::

:::counterexample[나머지가 작아도 3차원에서는 쓸모가 없을 수 있다]
(1)의 3차원의 지수에는 $\nu^{-3}$이 있습니다. 벽이 있는 영역에서 $c_3^4 = \frac{1}{27}$이므로 $\beta = \lVert \mathsf{D}U \rVert^4/(16\nu^3)$입니다. $\lVert \mathsf{D}U \rVert = 1$, $\nu = 0.01$이면 시각 $1$에서 지수는 $62500$입니다. 나머지를 아무리 줄여도 이 수를 이기기는 어렵습니다. $U$의 기울기가 점마다 유계이면 둘째 부등식을 쓰는 편이 낫습니다. 그 지수에는 $\nu$가 없습니다.
:::

:::counterexample[오차의 상한이 유일성을 주지는 않는다]
(1)에 의해 처음 속도와 힘이 같은 두 르레–호프 약한 해는 모두 $U$의 둘레의 같은 관 안에 듭니다. 그래서 둘의 거리는 (1)의 오른쪽의 제곱근의 두 배를 넘지 않습니다. 그러나 나머지가 $0$이 아니면 이 거리가 $0$이라고는 말할 수 없습니다. 둘이 같다는 결론은 $m = 0$이고 $U(0)$이 처음 속도일 때, 곧 $U$가 이미 해일 때에만 나옵니다.
:::

## 확인 질문

:::check[반지름이 1 cm 인 둥근 관에 동점성계수가 10⁻⁶ m²/s 인 물이 평균 초속 1 m 로 흐릅니다. 하겐–푸아죄유 법칙은 방정식의 해입니까? 관측한 흐름이 이 법칙을 따른다고 해도 됩니까?]
방정식의 정확한 해입니다. 관을 지나는 흐름의 (2)에는 레이놀즈 수의 조건이 없습니다. 그러나 $R = 1 \cdot 10^{-2}/10^{-6} = 10^4$입니다. 해가 있다는 것과 그 흐름이 실제로 나타난다는 것은 다른 말입니다. 속도의 기울기는 벽에서 초마다 $400$이므로 에너지로 재는 안정성의 (2)의 (i)이 주는 $\nu_E(U)$의 상한은 $200 \cdot 0.02^2/\pi^2 \approx 0.008$ m²/s이고, 물의 $\nu$보다 훨씬 큽니다. 그래서 그 항목의 (3)을 쓸 수 있는지 알 수 없고, 관측한 흐름이 이 법칙을 따르는지는 이 표로 답할 수 없습니다.
:::

:::check[(1)에서 U를 영벡터장으로 두면 무엇을 얻습니까?]
$r_s(v) = -\langle f, v \rangle$이고 $b(z, 0, z) = 0$이므로 $L = 0$으로 둘 수 있습니다. $m \le \lambda_1^{-1/2}\lVert f \rVert$이므로
$$
\begin{aligned}
&\lVert u(t) \rVert^2 \le \lVert u(0) \rVert^2 \\
&\quad + \frac{1}{2\nu\lambda_1}\int_0^t\lVert f \rVert^2\,ds
\end{aligned}
$$
입니다. 에너지 부등식에서 바로 나오는 크기의 어림입니다. 어림한 해로 정지한 유체를 고르면 오차는 해의 크기 그 자체입니다.
:::

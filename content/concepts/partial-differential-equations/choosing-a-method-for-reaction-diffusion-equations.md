---
title: 반응확산 방정식의 방법 고르기
title_en: Choosing a Method for a Reaction–Diffusion Equation
aliases: [반응확산 방정식의 풀이 절차, 반응확산 방정식의 방법 선택표, 어림한 해의 오차와 반응항, 구간을 자를 때의 오차, choosing a method for a reaction-diffusion equation]
kind: method
field: partial-differential-equations
msc: ["35K57", "35K58", "35B51", "65M15"]
level: grad
summary: "반응확산 방정식을 만났을 때 무엇부터 보고 어느 방법을 고를지를 절차와 표로 정리하고, 방법마다 막히는 곳을 적는다. 일차식으로 누르면 한 번에 끝나는 경우, 어림한 해의 오차를 재는 부등식, 계산하려고 공간을 구간으로 자를 때의 오차를 증명한다."
requires: [mild-solutions-of-reaction-diffusion-equations, reaction-diffusion-equation, scaling-of-reaction-diffusion-equations, types-of-scalar-reaction-terms, spatially-homogeneous-solutions, global-existence-for-reaction-diffusion-systems, invariant-rectangles-for-reaction-diffusion-systems, kaplan-eigenfunction-method, energy-method-for-blow-up, fujita-blow-up, small-data-global-existence-above-the-fujita-exponent, steady-state-as-a-threshold-for-blow-up, time-map-for-steady-states, monotone-flow-to-steady-states, monotone-iteration-for-steady-states, bifurcation-of-steady-states-by-shooting, linearized-stability-of-steady-states, convergence-to-steady-states, slope-equation-of-a-travelling-wave, minimal-speed-of-monostable-waves, unique-speed-of-bistable-waves, explicit-travelling-fronts, hair-trigger-effect, extinction-and-propagation-for-bistable-reactions, spreading-speed-of-compactly-supported-data, convergence-to-a-shifted-front, comparison-on-space-time-regions, comparison-for-reaction-diffusion-systems, large-diffusion-forces-homogeneity, lyapunov-functional-for-competition-diffusion, nonlinear-turing-instability, turing-bifurcation-in-the-schnakenberg-system, competition-diffusion-fronts, epidemic-waves, implicit-explicit-scheme-for-reaction-diffusion, convergence-of-implicit-explicit-schemes, lie-splitting-for-reaction-diffusion, strang-splitting-for-reaction-diffusion, discrete-energy-decay-for-reaction-diffusion, numerical-wave-speed, propagation-failure-on-a-lattice, regularity-and-limits-of-reaction-diffusion-solutions, connected-space, open-set-in-metric-space, boundary-continuity-by-barriers, dirichlet-eigenvalues-of-a-bounded-open-set, reaction-diffusion-on-bounded-domains, linear-reaction-and-critical-patch-size, reflection-method-for-reaction-diffusion, bistable-steady-states-on-an-interval, diffusive-logistic-equation]
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 13, Steady states, Linearized PDE (pp.69–70), Stability of the zero steady state (p.71), Time maps and linearized stability (pp.74–75)"
    checked: original
    note: "출처는 구간의 정상해의 안정성을 선형화한 작용소의 첫째 고윳값의 부호로 정하고(p.70), 길이 함수가 늘어나는지 줄어드는지로 그 부호를 판정한다(p.75). 표에서 정상해의 안정성을 묻는 줄이 이 가운데 첫째 것에 해당한다. 표는 길이 함수를 안정성이 아니라 정상해의 수를 세는 데 쓴다. 출처의 길이 함수는 왼쪽 끝의 기울기의 함수이고, 이 사이트의 것은 최댓값의 함수이다. p.69 에 X = π, f(y) = y 일 때의 정상해 sin x 가 있고, 반례 '등호에서는 누르기가 듣지 않는다'와 같은 대상이다. (1)–(3)의 진술과 증명은 이 사이트에서 썼다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "5.1.11절의 상자 'Explicit vs implicit treatment of nonlinear terms', p.435; 5.6.4절 pp.467–468"
    checked: original
    note: "p.435 는 반응항을 양함수로 다루면 대개 시각의 간격에 더 엄한 조건이 생긴다고 적는다. 5.6.4절은 확산을 θ-방법으로, 반응을 양함수 방법으로 나누어 푸는 차례를 적는다. 표의 수치 방법의 줄에서 견주는 두 길이다."
  - ref: krause-et-al-turing-systems
    loc: "2절 (a)의 끝, p.5"
    checked: original
    note: "선형 이론은 실수부가 양수인 물결이 처음에 자란다는 것까지 말해 주고 오랜 뒤의 모양은 예측하지 못한다고 적는다. 표에서 고른 상태가 무너져 무늬가 되는지를 묻는 줄의 막히는 곳에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $f : \mathbb{R} \to \mathbb{R}$는 [[mild-solutions-of-reaction-diffusion-equations|국소 립시츠]]이다. 방정식은 [[reaction-diffusion-equation|반응확산 방정식]] $\partial_tu = \operatorname{lap} u + f(u)$이고, 물질이 여럿이면 $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$이다. 확산계수가 $\kappa$이면 먼저 척도를 바꾸어 $1$로 맞춘다.

**쓸 수 있는 때.** 영역, 경계 조건, 처음 값, 반응항이 주어졌고 해가 어떻게 되는지를 물을 때이다.

**절차.**

- (단계 1) [[scaling-of-reaction-diffusion-equations|척도를 바꾸어]] 매개변수를 줄이고, 방정식이 하나이면 반응항의 [[types-of-scalar-reaction-terms|형]]을 적는다. 상수인 처음 값에서 해가 어디로 가는지도 상미분방정식으로 본다([[spatially-homogeneous-solutions|공간에 따르지 않는 해]]의 (1), (2)).
- (단계 2) 해가 모든 시각에 있는지 본다. 값을 가두는 구간이나 직사각형이 있으면 끝난다. 반응항이 일차식보다 빨리 커지면 폭발을 의심한다.
- (단계 3) 영역이 유계이고 경계값이 $0$이면 반응항을 일차식으로 눌러 본다((1)). 눌리지 않으면 정상해를 찾고, 그 안정성을 보고, 해가 그 가운데 어디로 가는지를 묻는다.
- (단계 4) 영역이 온 공간이면 해가 사라지는지 퍼지는지, 퍼진다면 얼마나 빨리, 어떤 모양으로 퍼지는지를 묻는다.
- (단계 5) 물질이 여럿이면 순서가 지켜지는지부터 본다. 지켜지지 않으면 에너지나 랴푸노프 함수를 찾고, 확산이 센 경우와 고른 상태가 무너지는 경우를 가려 본다.
- (단계 6) 값이 필요하면 계산한다. 시각의 간격과 자리의 간격을 반응항에 맞추어 잡는다.
- (단계 7) 답을 확인한다. 어림한 함수는 방정식에 넣어 남는 것을 재고((2)), 공간을 잘라 계산했으면 자른 끝의 영향을 잰다((3)).

| 물음 | 먼저 볼 방법 | 막히는 곳 |
|---|---|---|
| 해가 모든 시각에 있는가 | [[global-existence-for-reaction-diffusion-systems\|모든 시각의 해를 얻는 네 단계]]의 (1)–(4), [[invariant-rectangles-for-reaction-diffusion-systems\|지켜지는 직사각형]]의 (1), (2) | 반응항이 일차식보다 빨리 커지고 값을 가두는 직사각형이 없을 때 |
| 유계 영역에서 폭발하는가 | [[kaplan-eigenfunction-method\|캐플런의 고유함수 방법]]의 (2), 상자에서 거듭제곱 반응항이면 [[energy-method-for-blow-up\|에너지로 보이는 폭발]]의 (2) | 처음 값이 문턱에 못 미치면 둘 다 결론이 없다 |
| $\mathbb{R}^n$에서 거듭제곱 반응항이 폭발하는가 | [[fujita-blow-up\|후지타의 폭발 정리]]의 (2)–(4), [[small-data-global-existence-above-the-fujita-exponent\|후지타 지수 위의 작은 해]]의 (2) | 지수가 크고 처음 값이 작지도 크지도 않을 때 |
| 구간에서 사라짐과 폭발을 가르는 것 | [[steady-state-as-a-threshold-for-blow-up\|정상해가 가르는 사라짐과 폭발]]의 (3) | 처음 값의 그래프가 정상해와 엇갈릴 때 |
| 구간의 양의 정상해가 몇 개인가 | [[time-map-for-steady-states\|길이 함수로 정상해 세기]]의 (1) | 차원이 둘 이상이거나 반응항이 $x$에 따를 때 |
| 정상해가 있는가, 그 값은 | [[monotone-flow-to-steady-states\|아랫해에서 출발한 해]]의 (1), 구간이면 [[monotone-iteration-for-steady-states\|단조 반복법]]의 (2) | 순서가 맞는 아랫해와 윗해를 못 찾을 때, 가장 크지도 작지도 않은 정상해를 찾을 때 |
| 매개변수를 움직일 때 구간에서 새 정상해가 생기는가 | [[bifurcation-of-steady-states-by-shooting\|쏘기로 얻는 분기]]의 (2)–(5) | 핵이 이차원 이상일 때, 갈라진 곳에서 멀 때 |
| 정상해가 안정한가 | [[linearized-stability-of-steady-states\|정상해의 선형화 안정성]]의 (1)–(4) | 가장 작은 고윳값이 $0$일 때 |
| 구간에서 오래 지나면 어디로 가는가 | [[convergence-to-steady-states\|정상해로의 수렴]]의 (2) | 값의 범위 안에 정상해가 무한히 많을 때 |
| 진행파가 있는가, 빠르기는 | [[slope-equation-of-a-travelling-wave\|기울기 방정식]]의 (1), 단안정형은 [[minimal-speed-of-monostable-waves\|가장 느린 빠르기]]의 (1)–(4), 쌍안정형은 [[unique-speed-of-bistable-waves\|하나뿐인 빠르기]]의 (1), (2) | 빠르기를 식으로 적는 것은 [[explicit-travelling-fronts\|특별한 반응항]]에서만 된다 |
| 온 공간에서 퍼지는가, 얼마나 빨리 | 단안정형은 [[hair-trigger-effect\|작은 씨앗도 퍼진다]]의 (2), 쌍안정형은 [[extinction-and-propagation-for-bistable-reactions\|소멸과 퍼짐]]의 (1)–(3), 빠르기는 [[spreading-speed-of-compactly-supported-data\|퍼짐의 빠르기]]의 (4) | 쌍안정형에서 처음 값이 작지도 크지도 않을 때 |
| 직선에서 쌍안정형의 해가 진행파의 모양이 되는가 | [[convergence-to-a-shifted-front\|옮긴 진행파로의 수렴]]의 (1), (2) | 처음 값의 양쪽 먼 곳이 문턱의 반대쪽에 있지 않을 때 |
| 두 해의 순서가 지켜지는가 | 하나이면 [[comparison-on-space-time-regions\|시공간 영역 위의 비교 원리]]의 (4), (5), 여럿이면 [[comparison-for-reaction-diffusion-systems\|연립방정식의 비교]]의 (2), (3) | 여럿일 때 협력도 두 종의 경쟁도 아닐 때 |
| 노이만 상자에서 여러 물질이 고르게 되는가 | [[large-diffusion-forces-homogeneity\|센 확산]]의 (2), 경쟁하며 공존하면 [[lyapunov-functional-for-competition-diffusion\|랴푸노프 함수]]의 (2) | 확산이 약하고 랴푸노프 함수도 모를 때 |
| 고른 상태가 무너져 무늬가 되는가 | [[nonlinear-turing-instability\|비선형 방정식의 튜링 불안정성]]의 (2), 슈나켄베르크 모형이면 [[turing-bifurcation-in-the-schnakenberg-system\|튜링 분기]]의 (2), (3) | 선형으로 바꾼 방정식은 마지막 무늬를 말해 주지 않는다 |
| 두 물질의 진행파가 있는가 | [[competition-diffusion-fronts\|경쟁하는 두 종]]의 (3), [[epidemic-waves\|감염병]]의 (3) | 일반의 연립방정식에 통하는 방법은 여기에 없다 |
| 정해진 시각의 값 | [[implicit-explicit-scheme-for-reaction-diffusion\|음함수–양함수 차분법]]의 (2), (3)과 [[convergence-of-implicit-explicit-schemes\|그 오차]]의 (1), 나누어 풀려면 [[lie-splitting-for-reaction-diffusion\|리 분할]]의 (1)과 [[strang-splitting-for-reaction-diffusion\|스트랭 분할]]의 (1), (4) | 시각의 간격이 순서 조건을 어길 때, 디리클레 상자에서 반응항이 홀함수가 아닐 때의 스트랭 분할의 차수 |
| 오래 계산해 얻은 정상해 | [[discrete-energy-decay-for-reaction-diffusion\|에너지가 줄어드는 차분법]]의 (2), (4) | 분할을 쓰면 멈춘 모양이 어긋난다 |
| 계산한 퍼짐의 빠르기 | [[numerical-wave-speed\|차분법의 퍼짐 빠르기]]의 (2), (3) | 쌍안정형에서 격자가 성기면 멈춘다([[propagation-failure-on-a-lattice\|격자가 너무 성기면 진행파가 멈춘다]]의 (2)) |

**안 되는 때.** 확산계수가 $0$인 성분이 있거나, 확산이 $u$에 따라 달라지거나, 반응항이 $u$의 도함수에 따르는 방정식에는 표를 그대로 쓸 수 없다. 표의 한 줄이 맞더라도 그 항목의 가정은 따로 확인해야 한다.

확인에 쓰는 세 사실은 다음과 같다. 영역 $\Omega$에 대하여 $C^{2,1}$은 [[regularity-and-limits-of-reaction-diffusion-solutions|해의 매끄러움, 안쪽 추정, 해의 극한]]의 것이다.

1. (**일차식으로 누르기**) $\Omega \subseteq \mathbb{R}^n$은 공집합이 아닌 유계 [[connected-space|연결]] [[open-set-in-metric-space|열린집합]]이고 경계 $\partial\Omega$의 모든 점에서 [[boundary-continuity-by-barriers|바깥 공 조건]]을 만족하며, $\lambda_1$은 $\Omega$의 첫째 [[dirichlet-eigenvalues-of-a-bounded-open-set|디리클레 고윳값]]이다. $f(0) = 0$이고 실수 $r < \lambda_1$이 있어 모든 $s \ge 0$에서 $f(s) \le rs$라 하자. $u_0 \ge 0$이 $\overline{\Omega}$에서 연속이고 $\partial\Omega$에서 $0$이면, 처음 값이 $u_0$인 [[reaction-diffusion-on-bounded-domains|디리클레 문제]]의 해는 모든 시각에 있고, $t \to \infty$일 때 $\overline{\Omega}$에서 고르게 $0$으로 간다. 따라서 $0$ 이상인 정상해는 $0$뿐이다.
2. (**어림한 해의 오차**) $0 < T < \infty$이고 다음 셋 가운데 하나라 하자.
   - (가) $\Omega = \mathbb{R}^n$이고 $u$, $v$는 $\mathbb{R}^n \times [0, T]$에서 유계이고 연속이다.
   - (나) $\Omega$는 공집합이 아닌 유계 열린집합이고 $u$, $v$는 $\overline{\Omega} \times [0, T]$에서 연속이다.
   - (다) $\Omega$는 열린 상자이고 $u$, $v$는 $\overline{\Omega} \times [0, T]$에서 연속이며, $0 < t \le T$일 때 모든 면의 모든 점에서 바깥쪽 법선 도함수가 있고 $0$이다.

   $u, v \in C^{2,1}(\Omega \times (0, T])$이고 $\Omega \times (0, T]$에서 $\partial_tu = \operatorname{lap} u + f(u)$이며, $M \ge 0$이 있어
   $$
   |\partial_tv - \operatorname{lap} v - f(v)| \le M
   $$
   라 하자. 구간 $I$가 $u$와 $v$의 값을 모두 품고, $L \ge 0$이 있어 $I$의 $s \ge s'$마다 $f(s) - f(s') \le L(s - s')$라 하자. $t = 0$에서, (나)이면 $\partial\Omega \times (0, T]$에서도 $|v - u| \le \beta$이면, 모든 점에서
   $$
   \begin{aligned}
   &|v(x, t) - u(x, t)| \\
   &\quad \le e^{Lt}\beta + M\,g_L(t)
   \end{aligned}
   $$
   이다. $L > 0$이면 $g_L(t) = \dfrac{e^{Lt} - 1}{L}$이고 $g_0(t) = t$이다.
3. (**공간을 자를 때의 오차**) $\ell, T > 0$이고 $u$, $v$는 $[-\ell, \ell] \times [0, T]$에서 연속이며 $(-\ell, \ell) \times (0, T]$에서 $C^{2,1}$이고 거기서 둘 다 $\partial_tu = \partial_x^2u + f(u)$의 해라 하자. $I$와 $L \ge 0$은 (2)와 같다. $t = 0$에서 $u = v$이고 $x = \pm\ell$에서 $|u - v| \le B$이면, $|x| < \ell$, $0 < t \le T$에서
   $$
   \begin{aligned}
   &|u(x, t) - v(x, t)| \\
   &\quad \le 2B\exp\Bigl( Lt - \frac{(\ell - |x|)^2}{4t} \Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $n$ be a positive integer and let $f : \mathbb{R} \to \mathbb{R}$ be locally Lipschitz. The equation is $\partial_tu = \operatorname{lap} u + f(u)$, or $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$ for several substances. If the diffusivity is $\kappa$, first scale it to $1$.

**When it applies.** A domain, boundary conditions, initial data and a reaction term are given, and one asks what the solution does.

**Procedure.**

- (Step 1) Scale to reduce the number of parameters and, for a single equation, note the type of the reaction term. Use the ordinary differential equation to see where the solution goes when the initial data are constant.
- (Step 2) Ask whether the solution exists for all times. An interval or a rectangle that traps the values settles this. If the reaction term grows faster than linearly, suspect blow-up.
- (Step 3) If the domain is bounded with boundary value $0$, try to bound the reaction term by a linear one ((1)). If that fails, find the steady states, examine their stability, and ask to which of them the solution goes.
- (Step 4) If the domain is the whole space, ask whether the solution dies out or spreads, and if it spreads, how fast and with what profile.
- (Step 5) For several substances, first ask whether order is preserved. If not, look for an energy or a Lyapunov functional, and examine the cases of strong diffusion and of a homogeneous state losing stability.
- (Step 6) If values are needed, compute. Choose the time step and the mesh width to suit the reaction term.
- (Step 7) Check the answer. Insert an approximate function into the equation and measure what is left over ((2)); if space was truncated for the computation, measure the effect of the artificial ends ((3)).

| Question | Method to try first | Where it stops |
|---|---|---|
| Does the solution exist for all times? | the four steps towards global solutions, (1)–(4); invariant rectangles, (1), (2) | the reaction term grows faster than linearly and no rectangle traps the values |
| Blow-up on a bounded domain? | Kaplan's eigenfunction method, (2); for a power on a box, blow-up by the energy, (2) | neither says anything when the initial data are below the threshold |
| Blow-up for a power on $\mathbb{R}^n$? | Fujita's theorem, (2)–(4); small solutions above the Fujita exponent, (2) | the exponent is large and the data are neither small nor large |
| What separates decay from blow-up on an interval? | the steady state as a threshold, (3) | the graph of the initial data crosses the steady state |
| How many positive steady states on an interval? | the time map, (1) | dimension two or more, or a reaction term depending on $x$ |
| Is there a steady state, and what are its values? | the solution starting from a subsolution, (1); on an interval monotone iteration, (2) | no ordered sub- and supersolution is found, or a steady state that is neither largest nor smallest is wanted |
| Do new steady states appear on an interval as a parameter moves? | bifurcation by shooting, (2)–(5) | the kernel has dimension two or more, or one is far from the bifurcation point |
| Is a steady state stable? | linearized stability, (1)–(4) | the smallest eigenvalue is $0$ |
| Where does the solution go on an interval? | convergence to steady states, (2) | there are infinitely many steady states in the range of values |
| Is there a travelling wave, and what is its speed? | the slope equation, (1); monostable: the minimal speed, (1)–(4); bistable: the unique speed, (1), (2) | the speed is given by a formula only for special reaction terms |
| Does the solution spread in the whole space, and how fast? | monostable: small seeds spread, (2); bistable: extinction and propagation, (1)–(3); the speed: spreading speed, (4) | bistable and initial data neither small nor large |
| Does a bistable solution on the line take the shape of the wave? | convergence to a shifted wave, (1), (2) | the initial data are not on opposite sides of the threshold at the two far ends |
| Is the order of two solutions preserved? | one equation: comparison on space-time regions, (4), (5); several: comparison for systems, (2), (3) | a system that is neither cooperative nor a two-species competition |
| Do several substances in a Neumann box become homogeneous? | strong diffusion, (2); for coexistence under competition, the Lyapunov functional, (2) | diffusion is weak and no Lyapunov functional is known |
| Does a homogeneous state break up into a pattern? | nonlinear Turing instability, (2); for the Schnakenberg model the Turing bifurcation, (2), (3) | the linearized equation does not tell the final pattern |
| Is there a travelling wave of two substances? | two competing species, (3); epidemics, (3) | no method for general systems is given here |
| Values at a given time | the implicit–explicit scheme, (2), (3), and its error, (1); by splitting, Lie splitting, (1), and Strang splitting, (1), (4) | a time step violating the monotonicity condition; the order of Strang splitting on a Dirichlet box when the reaction term is not odd |
| A steady state obtained by computing for a long time | schemes with decaying energy, (2), (4) | with splitting the limiting profile is displaced |
| The computed spreading speed | the spreading speed of schemes, (2), (3) | in the bistable case a coarse lattice stops the wave (propagation failure, (2)) |

**When it fails.** The table cannot be used as it stands if some diffusivity is $0$, if the diffusion depends on $u$, or if the reaction term depends on derivatives of $u$. Even when a line of the table fits, the hypotheses of that entry must be checked separately.

The three facts used for checking are the following.

1. (Bounding by a linear term) Let $\Omega \subseteq \mathbb{R}^n$ be a nonempty bounded connected open set satisfying the exterior ball condition at every boundary point, and let $\lambda_1$ be its first Dirichlet eigenvalue. Let $f(0) = 0$ and suppose that $f(s) \le rs$ for all $s \ge 0$ with a real number $r < \lambda_1$. If $u_0 \ge 0$ is continuous on $\overline{\Omega}$ and vanishes on $\partial\Omega$, then the solution of the Dirichlet problem with initial data $u_0$ exists for all times and tends to $0$ uniformly on $\overline{\Omega}$ as $t \to \infty$. Hence $0$ is the only nonnegative steady state.
2. (Error of an approximate solution) Let $0 < T < \infty$ and let one of the following hold.
   - (a) $\Omega = \mathbb{R}^n$, and $u$, $v$ are bounded and continuous on $\mathbb{R}^n \times [0, T]$.
   - (b) $\Omega$ is a nonempty bounded open set, and $u$, $v$ are continuous on $\overline{\Omega} \times [0, T]$.
   - (c) $\Omega$ is an open box, $u$, $v$ are continuous on $\overline{\Omega} \times [0, T]$, and for $0 < t \le T$ the outward normal derivatives exist and vanish at every point of every face.

   Let $u, v \in C^{2,1}(\Omega \times (0, T])$, let $\partial_tu = \operatorname{lap} u + f(u)$ on $\Omega \times (0, T]$, and suppose that there
   $$
   |\partial_tv - \operatorname{lap} v - f(v)| \le M
   $$
   with $M \ge 0$. Let an interval $I$ contain all values of $u$ and $v$, and let $L \ge 0$ satisfy $f(s) - f(s') \le L(s - s')$ for $s \ge s'$ in $I$. If $|v - u| \le \beta$ at $t = 0$, and in case (b) also on $\partial\Omega \times (0, T]$, then everywhere
   $$
   \begin{aligned}
   &|v(x, t) - u(x, t)| \\
   &\quad \le e^{Lt}\beta + M\,g_L(t),
   \end{aligned}
   $$
   where $g_L(t) = \dfrac{e^{Lt} - 1}{L}$ for $L > 0$ and $g_0(t) = t$.
3. (Error from truncating space) Let $\ell, T > 0$, let $u$, $v$ be continuous on $[-\ell, \ell] \times [0, T]$ and $C^{2,1}$ on $(-\ell, \ell) \times (0, T]$, and let both solve $\partial_tu = \partial_x^2u + f(u)$ there. Let $I$ and $L \ge 0$ be as in (2). If $u = v$ at $t = 0$ and $|u - v| \le B$ at $x = \pm\ell$, then for $|x| < \ell$ and $0 < t \le T$
   $$
   \begin{aligned}
   &|u(x, t) - v(x, t)| \\
   &\quad \le 2B\exp\Bigl( Lt - \frac{(\ell - |x|)^2}{4t} \Bigr).
   \end{aligned}
   $$
:::

## 직관

반응확산 방정식에서는 해의 식을 얻는 일이 드뭅니다. 그래서 "어떻게 푸는가"보다 "무엇을 알고 싶은가"를 먼저 정합니다. 묻는 것이 사라지는지 여부라면 윗해 하나로 끝날 수 있고, 빠르기라면 상미분방정식 하나를 풀면 됩니다. 값이 필요할 때만 격자에서 계산합니다.

단계의 순서에는 까닭이 있습니다. 유한한 시각에 폭발하는 해에는 오랜 시간 뒤를 물을 수 없으므로 존재를 먼저 봅니다. 정상해의 목록이 없으면 해가 어디로 가는지를 말할 수 없으므로 정상해를 그다음에 찾습니다. 연립방정식에서 순서를 먼저 묻는 것은, 순서가 지켜지면 방정식이 하나일 때의 도구를 많이 되살릴 수 있기 때문입니다.

(1)은 되기만 하면 가장 값싼 판정입니다. 반응이 아무리 복잡해도, 한 개체당 늘어나는 빠르기 $\frac{f(s)}{s}$가 벽에서 잃는 빠르기 $\lambda_1$보다 늘 일정한 만큼 작으면 살아남을 길이 없습니다.

(2)는 답을 확인하는 부등식입니다. 어림한 함수를 방정식에 넣으면 정확히 맞지 않고 나머지가 남습니다. 나머지는 시각마다 새 오차를 만들고, 이미 생긴 오차는 반응 때문에 많아야 $e^{Lt}$의 비율로 자랍니다. $L$은 $f$의 기울기의 절댓값이 아니라 위쪽 한계입니다. 반응이 차이를 줄이는 곳에서는 $L = 0$으로 둘 수 있고, 그러면 오차는 처음의 오차에 시간에 비례하는 양을 더한 값을 넘지 않습니다.

(3)은 컴퓨터로 계산하려고 직선을 구간으로 자를 때 씁니다. 끝에서 잘못 준 값은 확산으로 안쪽에 번지면서 반응으로 커집니다. 지수를 보면 끝에서의 거리가 $2\sqrt{L}\,t$보다 넉넉히 클 때 오차가 작습니다. $2\sqrt{L}$은 반응이 $Ls$인 방정식이 퍼지는 빠르기와 같습니다.

## 왜 올바른가

**(1).** 상수 $0$은 $f(0) = 0$이므로 정상 아랫해이고, 디리클레 문제의 (5)에 의해 해가 있는 동안 $u \ge 0$이다. $u_0 = 0$이면 $u = 0$이므로 $u_0$이 영함수가 아니라 하자. $w$를 처음 값과 경계값이 같은 $\partial_tw = \operatorname{lap} w + rw$의 해라 하자([[linear-reaction-and-critical-patch-size|선형 반응과 임계 크기]]의 (2)). $w \ge 0$이므로
$$
\begin{aligned}
&\partial_tw - \operatorname{lap} w - f(w) \\
&\quad = rw - f(w) \ge 0
\end{aligned}
$$
이고, $w$는 고전적인 윗해이다. $0 < T < T^*(u_0)$이면 $\overline{\Omega} \times [0, T]$에서 $u$와 $w$가 연속이고(디리클레 문제의 (2)의 (iii)) 처음 시각과 경계에서 $u \le w$이므로, [[comparison-on-space-time-regions|비교 원리]]의 (1)과 (4)에 의해 $0 \le u \le w$이다. $r < \lambda_1$이면 $w$는 $t \to \infty$에서 고르게 $0$으로 가므로 유계이다. 따라서 $u$는 유계이고 디리클레 문제의 (3)에 의해 $T^* = \infty$이며, $u$도 고르게 $0$으로 간다. $0$ 이상인 정상해는 시각에 따르지 않는 해이므로 $0$이다.

**(2).** $w = v - u$, $R = \partial_tv - \operatorname{lap} v - f(v)$로 두고, $w \ne 0$인 점에서 $c = \dfrac{f(v) - f(u)}{v - u}$, $w = 0$인 점에서 $c = 0$으로 둔다. $u$와 $v$가 유계이고 $f$가 국소 립시츠이므로 $c$는 유계이며, $L$의 가정에서 $c \le L$이다. 그리고
$$
\partial_tw = \operatorname{lap} w + cw + R
$$
이다. $z(t) = e^{Lt}\beta + M\,g_L(t)$는 $z' = Lz + M$, $z(0) = \beta$를 만족하고 $z \ge \beta \ge 0$이므로
$$
\partial_tz = Lz + M \ge cz + R
$$
이다. 곧 $z$는 $w$가 만족하는 방정식의 고전적인 윗해이다. 비교 원리는 $c$와 $R$의 연속을 요구하지 않는다. $t = 0$과, (나)이면 $\partial\Omega$에서도 $w \le \beta \le z$이므로 비교 원리의 (4)에 의해 $w \le z$이다. (가)에서는 같은 항목의 (5)를 쓴다. (다)에서는 모든 면에서 $\partial_\nu w = 0 = \partial_\nu z$이므로 [[reflection-method-for-reaction-diffusion|반사법]]의 (5)의 (i)을 쓴다. $-w$는 $R$을 $-R$로 바꾼 방정식을 만족하므로 같은 계산으로 $-w \le z$이다.

**(3).** $w = u - v$로 두면 (2)에서처럼 유계인 함수 $c \le L$이 있어 $\partial_tw = \partial_x^2w + cw$이다. $\lambda > 0$일 때
$$
\begin{aligned}
Z(x, t) &= Be^{(L + \lambda^2)t} \\
&\quad \cdot \bigl( e^{-\lambda(\ell - x)} + e^{-\lambda(\ell + x)} \bigr)
\end{aligned}
$$
로 둔다. $B \ge 0$이고 $Z \ge 0$이며 $\partial_tZ - \partial_x^2Z = LZ \ge cZ$이므로 $Z$는 윗해이다. $t = 0$에서 $w = 0 \le Z$이고, $x = \pm\ell$에서 두 지수함수 가운데 하나가 $1$이므로 $|w| \le B \le Z$이다. 비교 원리의 (4)를 $w$와 $-w$에 쓰면 $|w| \le Z$이다. 점 $(x_0, t_0)$을 정하고 $\rho = \ell - |x_0|$이라 하면 두 지수함수는 모두 $e^{-\lambda\rho}$ 이하이므로
$$
|w(x_0, t_0)| \le 2Be^{Lt_0 + \lambda^2t_0 - \lambda\rho}
$$
이다. $\lambda = \dfrac{\rho}{2t_0}$로 두면 적은 부등식이다.

**표에 대하여.** 표의 번호는 저마다의 항목에서 증명한 진술이다. 어느 것을 먼저 볼지는 정리가 아니라 권고이다.

## 예시와 반례

:::example[새 한 종이 사는 숲]
밀도 $u$가 문턱 $a = 0.2$를 넘어야 늘어나는 새를 생각합시다. 길이가 $\ell$인 띠 모양의 숲에서
$$
\begin{aligned}
&\partial_tu = \tfrac{1}{2}\partial_x^2u \\
&\quad + 2u(1 - u)(u - a)
\end{aligned}
$$
를 따르고 숲 밖에서는 살지 못합니다. 숲의 길이가 $3$이면 어떻게 됩니까?

단계 1에서 길이의 단위를 $\sqrt{\kappa/r} = \sqrt{0.5/2} = \frac{1}{2}$로 잡으면 확산계수와 반응의 빠르기가 모두 $1$이 되고 숲의 길이는 $6$이 됩니다. 반응항은 쌍안정형입니다. 단계 2에서 처음 값이 $0$ 이상이면 값이 갇히므로 해는 모든 시각에 있습니다. 단계 3에서 일차식으로 눌러 봅니다. 모든 $s$에서
$$
\begin{aligned}
&(1 - s)(s - a) \\
&\quad = \Bigl( \frac{1 - a}{2} \Bigr)^2 - \Bigl( s - \frac{1 + a}{2} \Bigr)^2
\end{aligned}
$$
이고 이 값은 $0.16$ 이하이므로 $s \ge 0$에서 $f(s) \le 0.16s$입니다. $\lambda_1 = \frac{\pi^2}{36} \approx 0.274$이므로 (1)에 의해 새를 얼마나 풀어 놓든 사라집니다. 정상해를 찾을 필요가 없습니다.

숲의 길이가 $5$이면 새 단위로 $10$이고 $\lambda_1 \approx 0.0987$이므로 (1)은 말이 없습니다. 이때는 길이 함수를 봅니다. [[bistable-steady-states-on-an-interval|구간 위의 쌍안정형 정상해]]의 (2)와 (4)에 의해 계산한 최소 길이 $8.26$보다 긴 숲에서는 크기가 운명을 정합니다. 밀도가 어디서나 문턱 이하이면 사라지고, 가장 큰 정상해보다 많으면 살아남습니다.
:::

:::example[천천히 변하는 처음 값]
구간 $(0, 50)$의 노이만 문제 $\partial_tu = \partial_x^2u + u(1 - u)$에서 처음 값이 $u_0(x) = \frac{1}{2} + \frac{1}{10}\cos\frac{\pi x}{50}$이라 합시다. 처음 값이 아주 천천히 변하므로 확산을 잊고 자리마다 상미분방정식을 풀어
$$
v(x, t) = \frac{u_0(x)e^t}{1 - u_0(x) + u_0(x)e^t}
$$
로 어림해 봅니다. 양 끝에서 $u_0' = 0$이므로 $v$도 노이만 조건을 만족합니다. 나머지는 $-\partial_x^2v$뿐입니다. $0.4 \le q \le 0.6$일 때 $\frac{qe^t}{1 - q + qe^t}$을 $q$로 미분한 값은 $\frac{1}{4q(1 - q)} \le 1.042$ 이하이고 두 번 미분한 값의 크기는 $5.21$ 이하이므로
$$
\begin{aligned}
|\partial_x^2v| &\le \frac{\pi^2}{50^2}\Bigl( \frac{1.042}{10} + \frac{5.21}{100} \Bigr) \\
&< 6.2 \cdot 10^{-4}
\end{aligned}
$$
입니다. $u$와 $v$의 값은 $[0.4, 1]$에 들고, 거기서 $f(s) - f(s') = (s - s')(1 - s - s') \le 0.2(s - s')$입니다. (2)에서 $\beta = 0$, $L = 0.2$로 두면 $0 \le t \le 5$에서
$$
|u - v| \le 6.2 \cdot 10^{-4} \cdot \frac{e - 1}{0.2} < 0.0054
$$
입니다. 격자에서 계산해 견주면 실제 차이는 약 $0.0005$를 넘지 않습니다. 참해를 몰라도 어림이 쓸 만하다는 것을 알 수 있습니다.
:::

:::example[직선을 얼마나 길게 잘라야 하는가]
직선에서 $\partial_tu = \partial_x^2u + u(1 - u)$를 $t = 20$까지 풀고 $|x| \le 50$에서의 값을 $10^{-4}$까지 믿고 싶습니다. 처음 값은 $[0, 1]$에 들고 $|x| \le 1$ 밖에서는 $0$이라 합시다. 구간 $(-\ell, \ell)$로 자르고 끝값을 $0$으로 두면 두 해의 값이 모두 $[0, 1]$에 들므로 $B = 1$, $L = 1$로 둘 수 있습니다. (3)에 의해
$$
2\exp\Bigl( 20 - \frac{(\ell - 50)^2}{80} \Bigr) \le 10^{-4}
$$
이면 됩니다. (3)의 오른쪽은 $t$가 늘면 커지므로 $t = 20$만 보면 됩니다. 풀면 $(\ell - 50)^2 \ge 80(20 + \ln 20000) \approx 2392.3$, 곧 $\ell \ge 98.92$이므로 $\ell = 100$이면 넉넉합니다. 이 오차는 방정식을 정확히 푼다고 할 때의 것이고, 격자 때문에 생기는 오차는 따로 재야 합니다.
:::

:::counterexample[등호에서는 누르기가 듣지 않는다]
(1)에서 $r = \lambda_1$은 허용되지 않습니다. $\Omega = (0, \pi)$이고 $f(s) = s$이면 $\lambda_1 = 1 = r$이고, $u = \sin x$는 시각에 따르지 않는 해입니다. 사라지지 않습니다. 등호에서도 사라지는 반응항이 있지만([[diffusive-logistic-equation|확산 로지스틱 방정식]]의 (1)), 그것을 보이려면 $f$가 일차식보다 얼마나 작은지를 써야 합니다.
:::

:::counterexample[일차식으로 눌리지 않아도 폭발하지 않을 수 있다]
단계 2의 의심은 의심일 뿐입니다. $f(s) = s^2$은 어떤 일차식으로도 눌리지 않습니다. 그래도 반지름 $R$인 공에 든 영역의 디리클레 문제에서 처음 값이 $0$ 이상이고 $\frac{n}{2R^2}$ 이하이면 해는 모든 시각에 있습니다(후지타 지수 위의 작은 해의 (4)). 벽이 열을 빼앗는 빠르기가 반응보다 앞서기 때문입니다.
:::

## 확인 질문

:::check[구간 (0, 2)의 디리클레 문제에서 f(s) = 2s/(1 + s²)이고 처음 값이 0 이상이면 해는 오래 지난 뒤 어떻게 됩니까?]
$s \ge 0$에서 $f(s) \le 2s$이고 $f(0) = 0$입니다. $\lambda_1 = \frac{\pi^2}{4} \approx 2.467 > 2$이므로 (1)에 의해 해는 고르게 $0$으로 갑니다. 처음 값이 연속이고 양 끝에서 $0$이기만 하면 크기는 상관없습니다. 구간의 길이가 $3$이면 $\lambda_1 \approx 1.097 < 2$이므로 (1)로는 알 수 없습니다.
:::

:::check[(2)에서 f가 단조감소이면 오차는 어떻게 자랍니까? 립시츠 상수를 L로 쓰면 무엇을 잃습니까?]
$s \ge s'$이면 $f(s) - f(s') \le 0$이므로 $L = 0$으로 둘 수 있고, 오차는 $\beta + Mt$ 이하입니다. 지수함수가 없습니다. $|f(s) - f(s')| \le \mathcal{L}|s - s'|$의 $\mathcal{L}$을 $L$의 자리에 넣어도 부등식은 참이지만, $e^{\mathcal{L}t}$이 붙어 긴 시간에는 쓸모가 없어집니다. 예를 들어 $f(s) = -10s$이면 $\mathcal{L} = 10$이고 $t = 5$에서 $e^{50}$배의 차이가 납니다.
:::

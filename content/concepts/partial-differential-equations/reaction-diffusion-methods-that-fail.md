---
title: 반응확산 방정식에서 방법이 통하지 않는 예
title_en: Where Methods for Reaction–Diffusion Equations Fail
aliases: [방법이 듣지 않는 경우들, 반응확산 방정식의 반례 모음, 선형화가 틀리는 예, failure of methods for reaction-diffusion equations]
kind: proposition
field: partial-differential-equations
msc: ["35K57", "35B35", "35B44", "65M12"]
level: grad
summary: "선형화, 비교 원리, 고유함수 방법, 에너지, 겹치기, 차분법, 분할이 저마다 어떤 반응확산 방정식에서 무너지는지를 열한 가지 예로 증명한다. 예마다 깨진 가정이 무엇이고 대신 무엇을 쓰는지 적는다."
requires: [reaction-diffusion-equation, reaction-diffusion-on-bounded-domains, reflection-method-for-reaction-diffusion, maximal-solutions-of-reaction-diffusion-equations, implicit-explicit-scheme-for-reaction-diffusion, spreading-speed-of-compactly-supported-data, travelling-wave-of-reaction-diffusion, classical-reaction-diffusion-systems, kaplan-eigenfunction-method, energy-method-for-blow-up, lie-splitting-for-reaction-diffusion, slope-equation-of-a-travelling-wave, invariant-rectangles-for-reaction-diffusion-systems, energy-functional-for-reaction-diffusion, chafee-infante-problem, types-of-scalar-reaction-terms, pulled-and-pushed-fronts, hair-trigger-effect, linear-reaction-and-critical-patch-size, uniqueness-for-the-heat-equation-on-rn, spatially-homogeneous-solutions, propagation-failure-on-a-lattice, steady-state-as-a-threshold-for-blow-up, convexity-by-derivatives, time-map-for-steady-states, diffusive-logistic-equation, turing-bifurcation-in-the-schnakenberg-system, nonlinear-turing-instability, comparison-for-reaction-diffusion-systems, linearized-stability-of-steady-states]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 13, Linearized PDE (pp.69–70), Stability of the zero steady state (p.71)"
    checked: original
    note: "출처는 첫째 고윳값이 0 이상이면 선형화한 방정식의 해가 유계로 남으므로 정상해가 선형으로 안정하다고 부른다. (1)은 그 고윳값이 0 인 두 방정식으로, 원래 방정식에서는 이것만으로 안정한지 알 수 없다는 것을 보인다."
  - ref: garnier-giletti-hamel-roques-inside-dynamics
    loc: "1절의 (A) Monostable 의 예와 pulled, pushed 의 정의 (pp.2–3), 2.1절 Remark 1 의 b) (p.7)"
    checked: original
    note: "출처는 f(u) = u(1 − u)(1 + au) 를 단안정형의 예로 들고, 밀린 진행파의 빠르기는 앞쪽 끝의 움직임이 아니라 전체가 정한다고 설명한다. Remark 1 의 b) 는 이 반응항의 가장 느린 빠르기가 0 ≤ a ≤ 2 이면 2, a > 2 이면 √(2/a) + √(a/2) 라고 문헌에서 인용하여 적는다. (2)의 5/2 는 a = 8 일 때의 값이고, 반례 '방법이 무너져도 결론은 맞을 수 있다'의 반응항은 a = 2 인 것이다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "5.1.11절의 상자 'Explicit vs implicit treatment of nonlinear terms', p.435; 3.3.4절 식 (3.54)–(3.58), pp.280–281; 3.3.10절 p.288; 5.6.3절 pp.466–467"
    checked: original
    note: "p.435 는 반응항을 양함수로 다루면 대개 시각의 간격에 더 엄한 조건이 생긴다고 적고, pp.466–467 은 로지스틱 방정식을 나누어 풀면 오래 지난 뒤의 값이 어긋난다고 적는다. (3)과 (10)이 같은 종류의 일이다. 3.3.4절은 반응이 없는 확산 방정식을 양함수로 풀 때 물결 하나에 곱해지는 수 1 − 4F sin²p 를 구하고, 시각의 간격이 자리의 간격의 제곱의 절반(확산계수가 1 일 때) 이하여야 한다는 조건을 얻는다. 3.3.10절은 격자에서 가장 짧은 물결에 걸음마다 1 − 4F 가 곱해진다고 적는다. (4)의 b_m 이 이 물결의 크기이고, 곱해지는 수에 반응에서 온 항이 더해진다."
  - ref: krause-et-al-turing-systems
    loc: "2절 (a)의 끝, p.5"
    checked: original
    note: "출처는 아임계인 경우에 고르지 않은 평형해가 균일한 평형점에서 갈라져 나오지 않고 떨어진 곳에 있으며, 선형 분석은 어떤 무늬가 나타날지를 거의 알려 주지 않는다고 적는다. (11)이 슈나켄베르크 모형에서 이 경우이다. 출처는 계산 없이 설명한다."
  - ref: gambino-lupo-sammartino-schnakenberg
    loc: "1절 (p.2), 2.1절 (pp.10–11)"
    checked: original
    note: "교차확산이 있는 슈나켄베르크 모형에서 튜링 분기가 아임계이면 무늬의 크기가 0 에서 자라지 않고 유한한 크기로 뛴다고 적고(p.2), 이력 현상을 계산으로 보인다(pp.10–11). (11)은 교차확산이 없는 일차원의 경우에, 문턱 바로 위에서 평형점 가까이에 작은 무늬가 없다는 것을 말한다."
  - ref: muratov-zhong-threshold-phenomena
    loc: "1절, p.3"
    checked: original
    note: "온 직선에서 처음 값을 한 매개변수로 키울 때 해의 운명이 갈리는 값을 묻는다. 예시 '폭발의 문턱은 어디인가'와 같은 물음이다. 출처가 가르는 것은 사라짐과 번짐이고, 예시가 가르는 것은 구간에서의 사라짐과 폭발이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
방정식은 [[reaction-diffusion-equation|반응확산 방정식]]이다. 구간에서 경계값이 $0$인 해는 [[reaction-diffusion-on-bounded-domains|디리클레 문제]], 노이만 조건의 해는 [[reflection-method-for-reaction-diffusion|반사법]], $\mathbb{R}$에서의 해는 [[maximal-solutions-of-reaction-diffusion-equations|최대 존재 시각과 폭발의 양자택일]]의 것이다. (3)–(5)의 차분법은 거울 끝의 [[implicit-explicit-scheme-for-reaction-diffusion|음함수–양함수 차분법]]이고, $J$, $h$, $k$, $\theta$는 그 항목의 것이다. $\mathbf{1}$은 모든 성분이 $1$인 벡터이다.

1. (**선형화의 고윳값이 $0$일 때**) $(0, \pi)$의 디리클레 문제에서 반응항이 $s - s^3$인 방정식과 $s + s^3$인 방정식은 $0$에서 같은 방정식 $\partial_tv = \partial_x^2v + v$로 선형화되고, 그 가장 작은 고윳값은 $0$이다. $\varepsilon > 0$이고 처음 값이 $\varepsilon\sin x$이면, 앞의 방정식의 해는 고르게 $0$으로 가고 뒤의 방정식의 해는 $T^* \le \dfrac{8}{\pi^2\varepsilon^2}$인 시각 $T^*$에 폭발한다.
2. (**선형 방정식으로 잰 퍼짐의 빠르기**) $f(u) = u(1 - u)(1 + 8u)$이고, 연속함수 $u_0 : \mathbb{R} \to [0, 1]$은 받침이 콤팩트이고 영함수가 아니라 하자. $u$는 처음 값이 $u_0$인 $\partial_tu = \partial_x^2u + f(u)$의 해이고, $v$는 처음 값이 같은 $\partial_tv = \partial_x^2v + v$의 유계인 해라 하자. $f'(0) = 1$이므로 $v$의 방정식은 $0$에서 선형화한 것이다. $t \to \infty$일 때
   $$
   \begin{aligned}
   \inf_{|x| \le 9t/4} u(x, t) &\to 1, \\
   \sup_{|x| \ge 9t/4} v(x, t) &\to 0
   \end{aligned}
   $$
   이다. $u$의 [[spreading-speed-of-compactly-supported-data|퍼짐의 빠르기]]는 $2$가 아니라 $\dfrac{5}{2}$이다.
3. (**반응을 양함수로 풀 때의 큰 걸음**) $f(s) = s(1 - s)$, $k > 2$이고 $U^0 = y_0\mathbf{1}$, $0 < y_0 < 1$이라 하자. $\theta$와 $h$가 무엇이든 $U^m = y_m\mathbf{1}$이고, $y_m$이 어느 걸음에서 정확히 $1$이 되지 않는 한 $(y_m)$은 $1$로 수렴하지 않는다. $k = \dfrac{5}{2}$, $y_0 = \dfrac{3}{5}$이면 $y_m$은 $\dfrac{3}{5}$과 $\dfrac{6}{5}$을 번갈아 갖는다. 같은 처음 값의 방정식의 해는 $1$로 간다.
4. (**확산을 양함수로 풀 때의 큰 걸음**) $f(s) = s(1 - s)$, $\theta = 0$, $k \ge \dfrac{h^2}{2}$이고 $0 < \varepsilon < \dfrac{1}{2}$이며 $U^0_j = 1 - \varepsilon + (-1)^j\varepsilon$이라 하자. $U^m_j = a_m + (-1)^jb_m$인 실수 $a_m$, $b_m$이 있고, $b_m$이 어느 걸음에서 정확히 $0$이 되지 않는 한 $U^m$은 $\mathbf{1}$로 수렴하지 않는다. 처음 값이 $[1 - 2\varepsilon, 1]$에 드는 노이만 문제의 해는 고르게 $1$로 간다.
5. (**성긴 격자**) $f(s) = s(1 - s)\bigl(s - \frac{1}{4}\bigr)$, $h \ge 8$이고 $k$와 $\theta$가 $k\bigl( \frac{2(1 - \theta)}{h^2} + \frac{3}{4} \bigr) \le 1$을 만족한다고 하자. $0 \le j_0 \le J - 2$이고 $U^0_j$가 $j \le j_0$이면 $1$, $j > j_0$이면 $0$이면, 모든 $m$과 $j > j_0$에서 $U^m_j \le \dfrac{1}{8}$이다. 원래 방정식에는 빠르기 $\dfrac{\sqrt{2}}{4}$로 나아가는 [[travelling-wave-of-reaction-diffusion|진행파]]가 있다.
6. (**순서가 지켜지지 않는 연립방정식**) [[classical-reaction-diffusion-systems|슈나켄베르크 모형]]의 해는 처음에 $u \le \widetilde{u}$, $v \le \widetilde{v}$여도 조금 뒤에 $v > \widetilde{v}$일 수 있고, 처음에 $u \le \widetilde{u}$, $v \ge \widetilde{v}$여도 조금 뒤에 $u > \widetilde{u}$일 수 있다. 확산계수가 무엇이든 그렇고, 처음 값은 양의 상수로 잡을 수 있다.
7. (**고유함수 방법과 에너지가 모두 말이 없는 폭발**) $(0, \pi)$의 디리클레 문제 $\partial_tu = \partial_x^2u + |u|u$의 처음 값이 $u_0 = \frac{5}{4}\sin x$라 하자. [[kaplan-eigenfunction-method|캐플런의 고유함수 방법]]의 (3)의 조건과 [[energy-method-for-blow-up|에너지로 보이는 폭발]]의 (2)의 조건 $E(u_0) \le 0$은 모두 깨진다. 그래도 해는 유한한 시각에 폭발한다.
8. (**겹치기와 고유함수 전개**) 반응항이 $s(1 - s)$인 방정식에서 상수 $1$은 해이고 그 두 배는 해가 아니다. 또 $\varepsilon > 0$이고 $(0, \pi)$의 디리클레 문제의 처음 값이 $\varepsilon\sin x$이면, 해의 셋째 사인 계수 $b_3(t) = \frac{2}{\pi}\int_0^\pi u(x, t)\sin 3x\,dx$는 $b_3(0) = 0$이지만 모든 작은 $t > 0$에서 양수이다.
9. (**줄어드는 양이 없는 연립방정식**) $\ell, d_1, d_2 > 0$이고 $(0, \ell)$에서 노이만 조건을 준
   $$
   \begin{aligned}
   \partial_tu_1 &= d_1\partial_x^2u_1 - u_2, \\
   \partial_tu_2 &= d_2\partial_x^2u_2 + u_1
   \end{aligned}
   $$
   에 대하여, $[0, \ell]$에서 $\mathbb{R}^2$로 가는 연속함수에 실수를 주는 규칙 $\mathcal{E}$로서, 정상해가 아닌 모든 해에서 $t$에 대하여 순감소하는 것은 없다.
10. (**분할로 구한 정상해**) $(0, 5)$의 디리클레 문제에서 반응항이 $s(1 - s)$이면, 어떤 걸음 $k > 0$에서도 양의 정상해 $U$는 [[lie-splitting-for-reaction-diffusion|리 분할]]로 바뀌지 않는 함수가 아니다. $U$에서 시작한 리 분할의 값은 $U$가 아닌 함수로 수렴한다.
11. (**선형 계산으로 짐작한 무늬**) 슈나켄베르크 모형에서 $a = \frac{9}{20}$, $b = \frac{11}{20}$, $d_1 = 1$, $d_2 = d$라 하고, $q = \bigl(1, \frac{11}{20}\bigr)$, $\omega = \sqrt{1.1}$, $d_c = (\omega - 1)^{-2}$, $\ell = \pi(\omega - 1)^{-1/2}$으로 둔다. $(0, \ell)$의 노이만 문제에서 $\eta > 0$이 있어 $d_c < d < d_c + \eta$이면 다음 둘이 함께 성립한다. 평형점 $q$는 불안정하여, $q$에 얼마든지 가까운 처음 값에서 시작하면서 $q$에서 정해진 거리 이상 멀어지는 해가 있다. 그러나 모든 점에서 $q$와의 차가 $\eta$보다 작은 상수가 아닌 정상해는 없다.
:::

:::english
The equations are reaction–diffusion equations. Solutions on an interval with boundary value $0$ are those of the Dirichlet problem, solutions with Neumann conditions those of the reflection method, and solutions on $\mathbb{R}$ those of the entry on maximal solutions. The scheme in (3)–(5) is the implicit–explicit scheme with mirror ends, with $J$, $h$, $k$, $\theta$ as in that entry. $\mathbf{1}$ is the vector with all components $1$.

1. (When the eigenvalue of the linearization is $0$) For the Dirichlet problem on $(0, \pi)$, the equations with reaction terms $s - s^3$ and $s + s^3$ have the same linearization $\partial_tv = \partial_x^2v + v$ at $0$, whose smallest eigenvalue is $0$. If $\varepsilon > 0$ and the initial data are $\varepsilon\sin x$, the solution of the first tends uniformly to $0$, and the solution of the second blows up at a time $T^* \le \dfrac{8}{\pi^2\varepsilon^2}$.
2. (Spreading speed read off the linear equation) Let $f(u) = u(1 - u)(1 + 8u)$ and let the continuous function $u_0 : \mathbb{R} \to [0, 1]$ have compact support and not vanish identically. Let $u$ solve $\partial_tu = \partial_x^2u + f(u)$ with initial data $u_0$, and let $v$ be the bounded solution of $\partial_tv = \partial_x^2v + v$ with the same initial data. Since $f'(0) = 1$, the equation for $v$ is the linearization at $0$. As $t \to \infty$,
   $$
   \begin{aligned}
   \inf_{|x| \le 9t/4} u(x, t) &\to 1, \\
   \sup_{|x| \ge 9t/4} v(x, t) &\to 0.
   \end{aligned}
   $$
   The spreading speed of $u$ is $\dfrac{5}{2}$, not $2$.
3. (Large steps with explicit reaction) Let $f(s) = s(1 - s)$, $k > 2$ and $U^0 = y_0\mathbf{1}$ with $0 < y_0 < 1$. Whatever $\theta$ and $h$ are, $U^m = y_m\mathbf{1}$, and $(y_m)$ does not converge to $1$ unless $y_m$ equals $1$ exactly at some step. If $k = \dfrac{5}{2}$ and $y_0 = \dfrac{3}{5}$, then $y_m$ alternates between $\dfrac{3}{5}$ and $\dfrac{6}{5}$. The solution of the equation with the same initial data tends to $1$.
4. (Large steps with explicit diffusion) Let $f(s) = s(1 - s)$, $\theta = 0$, $k \ge \dfrac{h^2}{2}$, $0 < \varepsilon < \dfrac{1}{2}$ and $U^0_j = 1 - \varepsilon + (-1)^j\varepsilon$. There are real numbers $a_m$, $b_m$ with $U^m_j = a_m + (-1)^jb_m$, and $U^m$ does not converge to $\mathbf{1}$ unless $b_m$ equals $0$ exactly at some step. Solutions of the Neumann problem with initial data in $[1 - 2\varepsilon, 1]$ tend uniformly to $1$.
5. (Coarse lattice) Let $f(s) = s(1 - s)\bigl(s - \frac{1}{4}\bigr)$, $h \ge 8$, and let $k$ and $\theta$ satisfy $k\bigl( \frac{2(1 - \theta)}{h^2} + \frac{3}{4} \bigr) \le 1$. If $0 \le j_0 \le J - 2$ and $U^0_j$ is $1$ for $j \le j_0$ and $0$ for $j > j_0$, then $U^m_j \le \dfrac{1}{8}$ for all $m$ and all $j > j_0$. The original equation has a travelling wave advancing with speed $\dfrac{\sqrt{2}}{4}$.
6. (Systems without order) For solutions of the Schnakenberg model, $u \le \widetilde{u}$ and $v \le \widetilde{v}$ initially does not prevent $v > \widetilde{v}$ a little later, and $u \le \widetilde{u}$ and $v \ge \widetilde{v}$ initially does not prevent $u > \widetilde{u}$ a little later. This is so for all diffusivities, and the initial data can be taken to be positive constants.
7. (Blow-up on which the eigenfunction method and the energy are both silent) Let $u_0 = \frac{5}{4}\sin x$ be the initial data of the Dirichlet problem $\partial_tu = \partial_x^2u + |u|u$ on $(0, \pi)$. The condition in (3) of Kaplan's eigenfunction method and the condition $E(u_0) \le 0$ in (2) of blow-up by the energy both fail. Nevertheless the solution blows up in finite time.
8. (Superposition and eigenfunction expansion) For the reaction term $s(1 - s)$ the constant $1$ is a solution and twice it is not. Moreover, if $\varepsilon > 0$ and the Dirichlet problem on $(0, \pi)$ has initial data $\varepsilon\sin x$, then the third sine coefficient $b_3(t) = \frac{2}{\pi}\int_0^\pi u(x, t)\sin 3x\,dx$ of the solution satisfies $b_3(0) = 0$ but is positive for all small $t > 0$.
9. (A system without a decreasing quantity) Let $\ell, d_1, d_2 > 0$ and consider on $(0, \ell)$ with Neumann conditions
   $$
   \begin{aligned}
   \partial_tu_1 &= d_1\partial_x^2u_1 - u_2, \\
   \partial_tu_2 &= d_2\partial_x^2u_2 + u_1.
   \end{aligned}
   $$
   There is no rule $\mathcal{E}$ assigning real numbers to continuous functions from $[0, \ell]$ to $\mathbb{R}^2$ that is strictly decreasing in $t$ along every solution that is not a steady state.
10. (Steady states computed by splitting) For the Dirichlet problem on $(0, 5)$ with reaction term $s(1 - s)$, the positive steady state $U$ is not left unchanged by Lie splitting for any step $k > 0$. The values of Lie splitting started from $U$ converge to a function different from $U$.
11. (A pattern guessed from a linear computation) In the Schnakenberg model let $a = \frac{9}{20}$, $b = \frac{11}{20}$, $d_1 = 1$, $d_2 = d$, and put $q = \bigl(1, \frac{11}{20}\bigr)$, $\omega = \sqrt{1.1}$, $d_c = (\omega - 1)^{-2}$, $\ell = \pi(\omega - 1)^{-1/2}$. For the Neumann problem on $(0, \ell)$ there is $\eta > 0$ such that for $d_c < d < d_c + \eta$ the following two hold together. The equilibrium $q$ is unstable: there are solutions starting arbitrarily close to $q$ that move away from $q$ by at least a fixed distance. But there is no nonconstant steady state that differs from $q$ by less than $\eta$ at every point.
:::

## 직관

방법이 무너지는 자리에는 빠뜨린 가정이 있습니다. 열한 예를 깨진 가정과 대신할 방법으로 정리하면 다음과 같습니다.

| 예 | 깨진 가정 | 대신 볼 것 |
|---|---|---|
| (1) | 고윳값이 $0$이 아니어야 한다 | 나머지 항의 부호, 윗해와 아랫해 |
| (2) | 빠르기를 앞쪽 끝의 작은 값이 정해야 한다 | [[slope-equation-of-a-travelling-wave\|기울기 방정식]]으로 구한 가장 느린 빠르기 |
| (3) | 시각의 간격이 반응보다 짧아야 한다 | 순서 조건. 여기서는 $\theta = 1$이면 $k \le 1$ |
| (4) | 시각의 간격이 $\frac{h^2}{2}$보다 작아야 한다 | 확산을 음함수로 푼다 |
| (5) | 경계의 폭 안에 격자점이 여럿 있어야 한다 | 자리의 간격을 줄인다 |
| (6) | 성분끼리 돕거나, 두 종이 서로 누르기만 해야 한다 | [[invariant-rectangles-for-reaction-diffusion-systems\|지켜지는 직사각형]], 선형화 |
| (7) | 처음 값이 문턱을 넘어야 한다 | 정상해와 견준다 |
| (8) | 방정식이 선형이어야 한다 | 비교 원리, 분할 |
| (9) | 반응이 어떤 함수의 기울기여야 한다 | [[energy-functional-for-reaction-diffusion\|에너지]]의 (6)으로 에너지가 있는지부터 본다 |
| (10) | 확산과 반응이 같은 순간에 맞서야 한다 | 차분 정상해를 바로 구한다 |
| (11) | 갈라져 나온 무늬가 작게 남아야 한다 | 분기의 방향을 정하는 수를 계산한다 |

(1), (2), (11)은 모두 선형화에 관한 것이지만 까닭이 다릅니다. (1)에서는 선형 방정식이 이쪽도 저쪽도 아니라고 답했고, 그래서 버린 항이 결정합니다. (2)에서는 선형 방정식이 자신 있게 $2$라고 답했는데, 중간 밀도에서의 강한 성장이 앞쪽을 밀고 있어서 틀렸습니다. (11)에서는 "불안정하다"는 답이 맞았습니다. 틀린 것은 거기서 "그러므로 작은 무늬가 생긴다"고 넘겨짚은 것입니다.

(3)–(5)와 (10)은 계산이 그럴듯한 그림을 주면서 틀리는 경우입니다. (3)은 두 값을 오가고, (5)는 멈추어 있고, (10)은 얌전히 수렴합니다. (4)는 결국 눈에 띄게 폭주하지만 나머지 셋은 그렇지 않으므로, 화면만 보고는 알아차리기 어렵습니다.

## 증명

:::idea
대부분은 앞의 정리를 알맞은 수에 쓴다. (3)과 (4)는 격자에서 모양이 유지되는 두 성분짜리 식을 얻고, $1$에서의 어긋남에 곱해지는 수의 크기가 $1$보다 크다는 것을 본다. (7)은 정상해의 높이를 정하는 적분을 사다리꼴로 위에서 막아, $\frac{5}{4}\sin x$가 정상해의 $1$보다 큰 상수배보다 위에 있다는 것을 보인다.
:::

:::hint[1단계: (3)과 (4)의 되풀이]
$1 - y_{m+1}$을 $1 - y_m$의 곱으로 적어라. (4)에서는 $b_{m+1}$을 $b_m$의 곱으로 적어라.
:::

:::hint[2단계: (7)에서 견줄 함수]
$-U'' = U^2$의 양의 해 $U$와 $(\max U)\sin x$ 가운데 어느 쪽이 큰가? $U'\sin x - U\cos x$의 도함수를 보라.
:::

:::proof
**1의 증명.** 두 반응항은 $0$에서 미분계수가 $1$이고 $(0, \pi)$의 첫째 디리클레 고윳값은 $1$이므로 선형화는 같고 그 가장 작은 고윳값은 $1 - 1 = 0$이다. 앞의 것은 [[chafee-infante-problem|차피–인판테 문제]]의 (3)의 (i)에서 $\lambda = 1$인 경우이다. 뒤의 것에는 캐플런의 고유함수 방법의 (2)를 쓴다. $f(s) = s + s^3$은 $[0, \infty)$에서 볼록이고 $f(0) = 0$이며, $s > 0$에서 $f(s) > s$이므로 $s_1 = 0$으로 둘 수 있다. $e_1 = \frac{1}{2}\sin x$이므로 $y(0) = \frac{\varepsilon}{2}\int_0^\pi \sin^2x\,dx = \frac{\pi\varepsilon}{4} > 0$이고
$$
T^* \le \int_{y(0)}^\infty \frac{ds}{s^3} = \frac{1}{2y(0)^2} = \frac{8}{\pi^2\varepsilon^2}
$$
이다.

**2의 증명.** $f$는 [[types-of-scalar-reaction-terms|단안정형]]이고 $f'(0) = 1$이다. [[pulled-and-pushed-fronts|끌린 진행파와 밀린 진행파]]의 (1)에서 $\nu = 8$로 두면 가장 느린 빠르기는 $c^* = \sqrt{4} + \sqrt{\frac{1}{4}} = \frac{5}{2}$이다. $\frac{9}{4} < \frac{5}{2}$이므로 [[hair-trigger-effect|아주 작은 씨앗도 퍼진다]]의 (2)에서 첫째 극한과 퍼짐의 빠르기를 얻는다.

$u_0$의 받침이 $[-\rho, \rho]$에 든다고 하자. $v$는 $e^t$과 처음 값이 $u_0$인 열핵 적분의 곱이다([[linear-reaction-and-critical-patch-size|선형 반응과 임계 크기]]의 (1), [[uniqueness-for-the-heat-equation-on-rn|증가 조건과 유일성]]의 (3)). $|x| \ge \frac{9}{4}t > \rho$이고 $|y| \le \rho$이면 $|x - y| \ge \frac{9}{4}t - \rho$이므로
$$
\begin{aligned}
0 &\le v(x, t) \\
&\le \frac{2\rho}{\sqrt{4\pi t}}\exp\Bigl( t - \frac{(\frac{9}{4}t - \rho)^2}{4t} \Bigr)
\end{aligned}
$$
이다. 지수는 $-\frac{17}{64}t + \frac{9}{8}\rho - \frac{\rho^2}{4t}$이므로 오른쪽은 $0$으로 간다.

**3의 증명.** 거울 끝에서 $A\mathbf{1} = 0$이므로 $U^m = y_m\mathbf{1}$이면 $U^{m+1} = y_{m+1}\mathbf{1}$, $y_{m+1} = y_m + ky_m(1 - y_m)$이 차분법의 식을 만족하고, 값은 하나뿐이다. 이 식에서
$$
1 - y_{m+1} = (1 - y_m)(1 - ky_m)
$$
이다. $y_m \to 1$이면 $|1 - ky_m| \to k - 1 > 1$이므로 어느 걸음부터 $|1 - y_{m+1}| \ge |1 - y_m|$이다. 이것과 $y_m \to 1$이 함께 성립하려면 그때부터 $y_m = 1$이어야 한다. $k = \frac{5}{2}$이면 $\frac{3}{5} + \frac{5}{2}\cdot\frac{6}{25} = \frac{6}{5}$이고 $\frac{6}{5} - \frac{5}{2}\cdot\frac{6}{25} = \frac{3}{5}$이다. 처음 값이 상수 $y_0$인 해는 [[spatially-homogeneous-solutions|공간에 따르지 않는 해]]의 (2)의 (i)의 식이고 $1$로 간다.

**4의 증명.** $E_j = (-1)^j$이라 하면 거울 끝에서 $AE = 4E$, $A\mathbf{1} = 0$이다. $U = a\mathbf{1} + bE$의 성분마다의 제곱은 $(a^2 + b^2)\mathbf{1} + 2abE$이므로, $\theta = 0$인 한 걸음은 $(a, b)$를
$$
\begin{aligned}
a' &= a + k(a - a^2 - b^2), \\
b' &= b\Bigl( 1 - \frac{4k}{h^2} + k(1 - 2a) \Bigr)
\end{aligned}
$$
로 보낸다. $(a_0, b_0) = (1 - \varepsilon, \varepsilon)$이다. $U^m \to \mathbf{1}$이면 $a_m \to 1$, $b_m \to 0$이고, $b_m$에 곱해지는 수는 $1 - \frac{4k}{h^2} - k \le -1 - k$로 간다. 그러면 어느 걸음부터 $|b_{m+1}| \ge |b_m|$이므로 $b_m \to 0$이려면 그때부터 $b_m = 0$이어야 한다.

노이만 문제에서 상수 $1 - 2\varepsilon$과 $1$에서 출발한 해는 $x$에 따르지 않는 해이고 둘 다 $1$로 간다. 반사법의 (5)의 (i)에 의해 해는 그 둘 사이에 있다.

**5의 증명.** [[propagation-failure-on-a-lattice|격자가 너무 성기면 진행파가 멈춘다]]의 (3)을 $a = \frac{1}{4}$, $\alpha = \frac{1}{8}$로 쓴다. $\frac{1}{h^2} \le \frac{1}{64} = \alpha(a - \alpha)$이다. 진행파는 그 항목의 (4)이고 $c = \frac{1 - 2a}{\sqrt{2}} = \frac{\sqrt{2}}{4}$이다.

**6의 증명.** 처음 값이 상수인 해는 $x$에 따르지 않으며 $u' = a - u + u^2v$, $v' = b - u^2v$를 만족한다. 처음 값이 $(1, 1)$과 $(2, 1)$이면 $v(0) = \widetilde{v}(0)$이고 $v'(0) = b - 1 > b - 4 = \widetilde{v}'(0)$이므로 작은 $t > 0$에서 $v > \widetilde{v}$이다. 처음 값이 $(1, 2)$와 $(1, 1)$이면 $u(0) = \widetilde{u}(0)$이고 $u'(0) = a + 1 > a = \widetilde{u}'(0)$이므로 작은 $t > 0$에서 $u > \widetilde{u}$이다.

**7의 증명.** $y(0) = \frac{1}{2}\cdot\frac{5}{4}\int_0^\pi \sin^2x\,dx = \frac{5\pi}{16} < 1 = \lambda_1$이므로 캐플런의 조건 $y(0) > \lambda_1$이 깨진다. $A = \frac{5}{4}$로 쓰면
$$
\begin{aligned}
E(u_0) &= \frac{A^2}{2}\int_0^\pi \cos^2x\,dx \\
&\quad - \frac{A^3}{3}\int_0^\pi \sin^3x\,dx \\
&= A^2\Bigl( \frac{\pi}{4} - \frac{4A}{9} \Bigr) > 0
\end{aligned}
$$
이다($\frac{4A}{9} = \frac{5}{9} < \frac{\pi}{4}$).

$U$를 $-U'' = U^2$, $U(0) = U(\pi) = 0$의 하나뿐인 양의 해라 하자. [[steady-state-as-a-threshold-for-blow-up|정상해가 가르는 사라짐과 폭발]]의 (4)에서 $p = 2$, $L = \pi$로 두고 $s = 1 - y^2$으로 바꾸면
$$
\begin{aligned}
&\max U = \frac{6}{\pi^2}K^2, \\
&K = \int_0^1 h(y)\,dy, \\
&h(y) = \frac{2}{\sqrt{3 - 3y^2 + y^4}}
\end{aligned}
$$
이다. $1 - s^3 = y^2(3 - 3y^2 + y^4)$이기 때문이다. $Y = y^2$, $g = 3 - 3Y + Y^2$으로 쓰고 두 번 미분하면
$$
\begin{aligned}
h''(y) &= 6g^{-5/2}(1 - Y) \\
&\quad \cdot (3 + 3Y - 2Y^2) \ge 0
\end{aligned}
$$
이므로 $h$는 볼록이고([[convexity-by-derivatives|도함수로 보는 볼록]]의 (4)), 그래프는 이웃한 두 점을 잇는 선분 아래에 있다. 따라서 $K$는 네 등분한 사다리꼴의 합 이하이다.
$$
\begin{aligned}
K &\le \frac{1}{4}\Bigl( \frac{h(0) + h(1)}{2} \\
&\quad + h\bigl(\tfrac{1}{4}\bigr) + h\bigl(\tfrac{1}{2}\bigr) + h\bigl(\tfrac{3}{4}\bigr) \Bigr) \\
&< \frac{1}{4}(1.5774 + 1.1918 \\
&\quad + 1.3152 + 1.5671) < 1.413
\end{aligned}
$$
이므로 $\max U < \frac{6 \cdot 1.413^2}{\pi^2} < 1.22 < \frac{5}{4}$이다.

$D = U'\sin x - U\cos x$로 두면 $D' = (U'' + U)\sin x = U(1 - U)\sin x$이다. $U$는 $x = \frac{\pi}{2}$에 대하여 대칭이고 $[0, \frac{\pi}{2}]$에서 순증가하므로([[time-map-for-steady-states|길이 함수로 정상해 세기]]의 (1)의 (i)) $D(0) = D(\frac{\pi}{2}) = 0$이고, $D'$의 부호는 $[0, \frac{\pi}{2}]$에서 양수에서 음수로 많아야 한 번 바뀐다. 그러므로 거기서 $D \ge 0$이고 $\frac{U}{\sin x}$는 $(0, \frac{\pi}{2}]$에서 단조증가하여 $\max U$ 이하이다. 대칭에 의해 $[0, \pi]$에서 $U \le (\max U)\sin x$이다. $\lambda = \frac{5}{4\max U} > 1$로 두면 $u_0 \ge \lambda U$이므로 정상해가 가르는 사라짐과 폭발의 (2)에 의해 $T^* < \infty$이다.

**8의 증명.** $f(1) = 0$, $f(2) = -2 \ne 0$이므로 상수 $1$은 해이고 상수 $2$는 해가 아니다. 뒤의 말을 보자. 해는 $[0, \pi] \times [0, \infty)$에서 연속이고, 반사법의 (2)에 의해 $t > 0$에서 이계까지의 편도함수가 끝점까지 연속으로 늘어나며 양 끝에서 $0$이다. 그러므로 $b_3$은 $[0, \infty)$에서 연속이고, $t > 0$에서 적분 기호 아래에서 미분하고 부분적분을 두 번 하면
$$
\begin{aligned}
&b_3'(t) = -9b_3(t) \\
&\quad + \frac{2}{\pi}\int_0^\pi (u - u^2)\sin 3x\,dx
\end{aligned}
$$
이다. $t \to 0$이면 오른쪽은
$$
\begin{aligned}
&-\frac{2\varepsilon^2}{\pi}\int_0^\pi \sin^2x\sin 3x\,dx \\
&\quad = -\frac{2\varepsilon^2}{\pi}\cdot\Bigl( -\frac{4}{15} \Bigr) = \frac{8\varepsilon^2}{15\pi}
\end{aligned}
$$
으로 간다. 따라서 작은 $t > 0$에서 $b_3' > 0$이고, $b_3(0) = 0$이므로 평균값 정리에 의해 $b_3(t) > 0$이다.

**9의 증명.** $u(x, t) = (\cos t, \sin t)$는 $x$에 따르지 않으므로 노이만 조건을 만족하는 해이고 정상해가 아니다. 시각 $0$과 $2\pi$에서 같은 함수이므로 $\mathcal{E}$의 값도 같다. 순감소할 수 없다.

**10의 증명.** $5 > \pi$이므로 [[diffusive-logistic-equation|확산 로지스틱 방정식]]의 (2)와 (4)에 의해 양의 정상해 $U$가 하나 있고 $0 < U < 1$이다. $[0, 1]$에서 $f'' = -2 < 0$이고 $U$는 상수가 아니므로 리 분할의 (6)이다.

**11의 증명.** $S = a + b = 1$, $q = (1, b)$이고 $b - a = \frac{1}{10} < 1 = S^3$이므로 [[turing-bifurcation-in-the-schnakenberg-system|슈나켄베르크 모형의 튜링 분기]]의 가정이 성립하며, $\omega$와 $d_c$와 $N = 1$일 때의 $\ell$은 그 항목의 것이다. $\frac{b}{a + b} = 0.55 < 0.59$이므로 그 항목의 (4)에 의해 $\delta_2 < 0$이고, (3)에 의해 $\eta > 0$이 있어 $d_c < d < d_c + \eta$이면 $q$와의 차가 $\eta$보다 작은 상수가 아닌 정상해가 없다.

불안정을 보자. $\rho_* = \omega - 1 = (\pi/\ell)^2$이고 $J$의 첫 성분은 $b - a = \omega^2 - 1$이다([[classical-reaction-diffusion-systems|자주 쓰는 반응확산 연립방정식]]의 (3)의 (i)). $\det\bigl(J - \rho_*\operatorname{diag}(1, d)\bigr)$은 $d$의 일차식이고 $d = d_c$에서 $0$이며, $d$의 계수는
$$
\begin{aligned}
&-\rho_*(\omega^2 - 1) + \rho_*^2 \\
&\quad = -\rho_*^2(\omega + 1) + \rho_*^2 = -\omega\rho_*^2 < 0
\end{aligned}
$$
이다. 그러므로 $d > d_c$이면 행렬식이 음수이고 양의 고윳값이 있다. 곧 [[nonlinear-turing-instability|비선형 방정식의 튜링 불안정성]]의 $\Lambda_0$이 양수이고, 그 항목의 (2)가 적은 말이다.
:::

## 예시와 반례

:::example[잔물결이 커지는 계산]
(4)에서 $h = 0.1$, $k = 0.01$, $\varepsilon = 10^{-6}$으로 계산해 봅니다. 허용되는 $\frac{h^2}{2} = 0.005$의 두 배입니다. 잔물결의 크기 $b_m$에 곱해지는 수는 약 $-3.01$입니다.

| $m$ | $a_m$ | $b_m$ |
|---|---|---|
| $0$ | $0.999999$ | $0.000001$ |
| $5$ | $0.999999$ | $-0.000247$ |
| $10$ | $0.999994$ | $0.0610$ |
| $12$ | $0.99962$ | $0.553$ |

열 걸음 동안은 평균 $a_m$만 보면 멀쩡합니다. 처음에 백만분의 일이던 잔물결이 열두 걸음 만에 절반을 넘습니다. 실제 계산에서는 반올림의 오차가 이 잔물결의 씨앗이 됩니다.
:::

:::example[폭발의 문턱은 어디인가]
(7)의 문제에서 처음 값을 $A\sin x$로 두고 계산하면 문턱은 $A \approx 1.167$입니다. 세 방법이 폭발을 보장하는 범위는 다음과 같습니다.

- 에너지: $E(u_0) \le 0$은 $A \ge \frac{9\pi}{16} \approx 1.767$입니다.
- 고유함수: $A > \frac{4}{\pi} \approx 1.273$입니다.
- 정상해와 견주기: $A > \max U \approx 1.195$입니다.

$A = 1.25$일 때 계산한 폭발 시각은 약 $2.64$입니다. 정상해와 견주는 방법이 이 문제에서는 가장 멀리 갑니다. 대신 정상해를 알아야 하고, 처음 값이 정상해의 상수배보다 위에 있어야 합니다. 남은 틈 $1.167 < A \le 1.195$에서 폭발한다는 것은 이 항목에서 증명하지 않았고 계산으로만 압니다.
:::

:::counterexample[방법이 무너져도 결론은 맞을 수 있다]
(2)에서 반응항을 $u(1 - u)(1 + 2u)$로 바꾸면 한 개체당 늘어나는 빠르기가 중간 밀도에서 더 큽니다. $f(u) \le u$가 깨지므로 선형 방정식으로 위에서 막는 논증은 쓸 수 없습니다. 그래도 끌린 진행파와 밀린 진행파의 (1)에 의해 빠르기는 여전히 $2$입니다. 논증이 통하지 않는 것과 결론이 거짓인 것은 다릅니다. 결론이 거짓이라고 하려면 이 항목처럼 예를 들어 증명해야 합니다.
:::

:::counterexample[모든 연립방정식에서 순서가 깨지는 것은 아니다]
(6)은 슈나켄베르크 모형의 이야기입니다. 경쟁 모형에서는 한 성분의 순서를 뒤집어 놓으면 비교가 됩니다([[comparison-for-reaction-diffusion-systems|연립방정식의 비교]]의 (3)). 연립방정식을 만나면 포기하기 전에 편도함수 $\partial_2f_1$과 $\partial_1f_2$의 부호부터 봅니다. 슈나켄베르크 모형에서는 $u, v > 0$일 때 앞의 것이 양수, 뒤의 것이 음수여서 어느 쪽에도 들지 않습니다.
:::

## 확인 질문

:::check[(1)의 두 방정식을 길이 3 인 구간에서 풀면 달라집니까?]
$\lambda_1 = \frac{\pi^2}{9} \approx 1.097$이고 선형화의 가장 작은 고윳값은 $\lambda_1 - 1 \approx 0.097 > 0$입니다. [[linearized-stability-of-steady-states|정상해의 선형화 안정성]]의 (2)의 (i)에 의해 두 방정식 모두에서 $0$은 지수적으로 안정합니다. 처음 값이 충분히 작으면 두 해가 모두 사라집니다. 얼마나 작아야 하는지는 나머지 항에 달려 있어서, $s + s^3$에서는 처음 값이 크면 여전히 폭발합니다.
:::

:::check[(3)에서 k = 1.5 이면 어떻게 됩니까? 범위와 수렴을 나누어 말해 보십시오.]
$y_m$이 $1$에 가까울 때 $1 - y_m$에 곱해지는 수는 약 $1 - k = -0.5$입니다. 크기가 $1$보다 작으므로 $1$에 충분히 가까운 값에서는 수렴합니다. 그러나 부호가 음수라서 $1$을 넘나듭니다. 예를 들어 $0.9$는 $0.9 + 1.5 \cdot 0.09 = 1.035$로 갑니다. 순서 조건이 깨져 범위 $[0, 1]$이 지켜지지 않는 것과 수렴하지 않는 것은 서로 다른 일입니다.
:::

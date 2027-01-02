---
title: 상수가 아닌 노이만 정상해의 불안정성
title_en: Instability of Nonconstant Neumann Steady States
aliases: [노이만 정상해의 불안정성, 구간 위의 무늬의 불안정성, instability of nonconstant Neumann equilibria, no stable patterns on an interval]
kind: theorem
field: partial-differential-equations
msc: ["35B35", "35K57", "34B24", "35B40"]
level: grad
summary: "구간에서 노이만 조건을 가진 반응확산 방정식 하나의 상수가 아닌 정상해는 모두 불안정하다는 것을 증명한다. 정상해의 도함수와 쏘기로 음의 고윳값과 양의 고유함수를 찾고, 그 방향으로 밀린 해가 어디로 가는지 본다. 그래서 안정한 정상해는 상수뿐이다."
requires: [reaction-diffusion-equation, reflection-method-for-reaction-diffusion, monotone-flow-to-steady-states, comparison-on-space-time-regions, linearized-stability-of-steady-states, sturm-comparison-theorem, linear-system-existence-and-uniqueness, continuous-dependence-on-initial-values, higher-order-equation-as-system, uniform-continuity, time-map-for-steady-states, chafee-infante-problem, continuously-differentiable]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 13, Theorem 13.2와 그 뒤의 설명 (pp.73–74)"
    checked: original
    note: "출처는 디리클레 조건에서 부호가 바뀌는 정상해를 다루고, 정상해의 도함수 U′ 이 선형화한 방정식을 고윳값 0 으로 만족한다는 것에서 가장 작은 고윳값이 음수임을 얻는다. 여기서는 같은 U′ 을 노이만 조건에 쓴다. 쏘기로 고유함수를 찾는 (1)의 증명과 (2), (3)의 증명은 이 사이트에서 썼다."
  - ref: krause-et-al-turing-systems
    loc: "2절 첫머리의 둘째 문단 (p.3)"
    checked: original
    note: "출처는 볼록한 영역의 동차 노이만 조건에서 스칼라 반응확산 방정식에는 상수가 아닌 안정한 평형해가 없다는 것을 문헌을 가리키며 증명 없이 적는다. (3)은 그 가운데 구간의 경우에 해당한다. 디리클레 조건의 쌍안정 방정식에는 상수가 아닌 안정한 해가 있다는 말도 그곳에 있고, 반례 '경계값이 0 이면 상수가 아닌 안정한 정상해가 있다'와 같은 내용이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\ell > 0$이고 $f : \mathbb{R} \to \mathbb{R}$는 [[continuously-differentiable|연속미분가능]]하다. 구간 $(0, \ell)$에서 양 끝이 노이만 면인 [[reaction-diffusion-equation|반응확산 방정식]]
$$
\begin{gathered}
\partial_tu = \partial_x\partial_xu + f(u), \\
\partial_xu(0, t) = \partial_xu(\ell, t) = 0
\end{gathered}
$$
을 본다. 해는 [[reflection-method-for-reaction-diffusion|반사법]]의 (1)의 것이고, 정상해와 경계조건에 맞는 아랫해는 [[monotone-flow-to-steady-states|아랫해에서 출발한 해는 단조롭게 정상해로 간다]]의 문제 (N)의 것이며, 안정성은 [[linearized-stability-of-steady-states|정상해의 선형화 안정성]]의 것이다. $U$는 상수가 아닌 정상해이다.

다음이 성립한다.

1. (**음의 고윳값**) 실수 $\mu_1 < 0$과 두 번 연속미분가능한 $\varphi : [0, \ell] \to \mathbb{R}$가 있어 $[0, \ell]$의 모든 점에서 $\varphi > 0$이고
   $$
   \begin{gathered}
   -\varphi'' - f'(U)\varphi = \mu_1\varphi, \\
   \varphi'(0) = \varphi'(\ell) = 0
   \end{gathered}
   $$
   이다.
2. (**불안정성**) $U$는 불안정하다. 더 자세히, $\rho_0 > 0$이 있어 $0 < \varepsilon \le \rho_0$이면 처음 값이 $U + \varepsilon\varphi$인 해 $u$는 $t$에 대하여 단조증가이고, 해가 있는 동안
   $$
   \begin{aligned}
   &u(\cdot, t) \ge U \\
   &\quad + \min\{\varepsilon e^{|\mu_1|t/2},\ \rho_0\}\,\varphi
   \end{aligned}
   $$
   이다. 이 해는 위로 유계가 아니거나, $U + \rho_0\varphi$ 이상인 정상해로 고르게 수렴한다. $U - \varepsilon\varphi$에서 출발한 해에는 부등호와 방향을 뒤집은 말이 성립한다.
3. (**안정한 정상해는 상수이다**) 이 문제의 정상해가 안정하면 그것은 $f(p) = 0$이고 $f'(p) \le 0$인 상수 $p$이다.
:::

:::english
Let $\ell > 0$ and let $f : \mathbb{R} \to \mathbb{R}$ be continuously differentiable. Consider $\partial_tu = \partial_x\partial_xu + f(u)$ on $(0, \ell)$ with both ends Neumann, $\partial_xu(0, t) = \partial_xu(\ell, t) = 0$. Solutions are those given by (1) of the reflection method; steady states and subsolutions compatible with the boundary condition are those of problem (N) of the item on monotone flow; stability is that of the item on linearized stability. Let $U$ be a nonconstant steady state.

The following hold.

1. (**A negative eigenvalue**) There are a real number $\mu_1 < 0$ and a twice continuously differentiable $\varphi : [0, \ell] \to \mathbb{R}$ with $\varphi > 0$ at every point of $[0, \ell]$ such that $-\varphi'' - f'(U)\varphi = \mu_1\varphi$ and $\varphi'(0) = \varphi'(\ell) = 0$.
2. (**Instability**) $U$ is unstable. More precisely, there is $\rho_0 > 0$ such that for $0 < \varepsilon \le \rho_0$ the solution $u$ with initial datum $U + \varepsilon\varphi$ is nondecreasing in $t$ and satisfies $u(\cdot, t) \ge U + \min\{\varepsilon e^{|\mu_1|t/2}, \rho_0\}\,\varphi$ as long as it exists. This solution is either not bounded above or converges uniformly to a steady state $\ge U + \rho_0\varphi$. For the solution starting from $U - \varepsilon\varphi$ the same holds with inequalities and directions reversed.
3. (**Stable steady states are constant**) If a steady state of this problem is stable, it is a constant $p$ with $f(p) = 0$ and $f'(p) \le 0$.
:::

## 직관

벽으로 둘러싸인 가늘고 긴 그릇에서 한 물질이 퍼지고 반응합니다. 반응만 보면 안정한 상태가 둘일 때, 왼쪽은 한 상태로, 오른쪽은 다른 상태로 나뉜 채 머물 수 있을까요? 그렇게 나뉜 정상해는 있을 수 있습니다. 그러나 이 정리에 따르면 오래 버티지 못합니다. 아주 작은 흔들림에도 한쪽이 다른 쪽을 밀어내기 시작합니다. 물질 하나와 구간 하나로는 스스로 유지되는 무늬를 만들 수 없습니다.

까닭은 미끄러짐입니다. 벽이 없다면 나뉜 모양을 옆으로 조금 밀어도 여전히 정상해입니다. 미는 방향은 $U'$이고, 이 방향의 고윳값은 $0$입니다. 그런데 $U'$은 벽에서 $0$이 되어야 하므로 벽의 조건에 꼭 맞는 모양은 아닙니다. 벽에서 $0$으로 묶이지 않아도 되는 모양은 덜 휘어도 되므로 고윳값이 더 작고, $0$보다 작은 고윳값은 자라는 방향을 뜻합니다.

구간이 길면 벽이 멀어서 미끄러지는 힘이 아주 약합니다. 그래서 불안정하다고 해도 나뉜 모양이 대단히 오래 남아 있을 수 있습니다. 불안정과 빨리 무너짐은 다른 말입니다.

차원이 둘 이상이면 영역의 모양이 문제가 됩니다. 볼록한 영역에서는 같은 결론이 성립하고, 가는 목으로 이어진 아령 모양의 영역에서는 안정한 무늬가 있을 수 있다는 것이 알려져 있습니다. 이 사이트에서는 둘 다 증명하지 않습니다.

## 증명

:::idea
왼쪽 끝에서 기울기 $0$으로 쏜 선형방정식의 해를 고윳값의 자리에 놓인 수 $\mu$를 키우며 본다. $\mu$가 아주 작으면 해는 양수이고 오른쪽 끝에서 늘어난다. $\mu = 0$이면 $U'$과 견주어 이미 음수가 된 적이 있다. 그 사이에서 오른쪽 끝의 기울기가 처음으로 $0$이 되는 때가 $\mu_1$이다.
:::

:::hint
$\mu = 0$일 때의 해 $y$와 $V = U'$은 같은 방정식을 만족하므로 $yV' - y'V$가 상수이다. $V$의 첫 영점에서 이 상수를 읽는다.
:::

:::hint
(2)는 정상해의 선형화 안정성의 (4)와 같은 계산이다. $\varphi$가 끝점에서도 양수라 더 쉽다.
:::

:::proof
아래에서 "비교"는 [[comparison-on-space-time-regions|아랫해와 윗해, 시공간 영역 위의 비교 원리]], "스투름"은 [[sturm-comparison-theorem|스투름 비교 정리]], "단조 흐름"은 아랫해에서 출발한 해는 단조롭게 정상해로 간다는 항목을 가리킨다.

**1의 증명.** 실수 $\mu$마다 $y_\mu : [0, \ell] \to \mathbb{R}$를
$$
\begin{gathered}
y'' + (f'(U) + \mu)y = 0, \\
y(0) = 1, \quad y'(0) = 0
\end{gathered}
$$
의 해라 하자. [[higher-order-equation-as-system|연립으로 바꾸어]] [[linear-system-existence-and-uniqueness|선형 연립 방정식의 존재와 유일성]]의 (2)를 쓰면 정확히 하나 있다. [[continuous-dependence-on-initial-values|초깃값에 대한 연속 의존성]]의 (3)으로 값이 $0$인 해와 견주면 $|\mu - \mu'| \le 1$인 모든 $\mu$에서 $|y_\mu|$는 $\mu$에 따르지 않는 수 $B$ 이하이다. 두 연립방정식의 오른쪽은 이 해들의 그래프 위에서 $|\mu - \mu'|B$까지만 다르므로, 그 항목의 (2)에 의해 $\mu \to \mu'$이면 $y_\mu$와 $y_\mu'$은 $[0, \ell]$에서 고르게 $y_{\mu'}$과 $y_{\mu'}'$으로 간다. 집합
$$
\begin{aligned}
S = \{\mu \le 0 : {}&\text{모든 } \nu \le \mu\text{에서} \\
&[0, \ell]\text{ 위에서 } y_\nu > 0 \\
&\text{이고 } y_\nu'(\ell) > 0\}
\end{aligned}
$$
을 생각한다.

*$S$는 공집합이 아니다.* $[0, \ell]$에서 $|f'(U)|$의 최댓값을 $\mathcal{L}$이라 하고 $\nu \le -\mathcal{L} - 1$이라 하자. $y_\nu > 0$인 동안 $y_\nu'' = -(f'(U) + \nu)y_\nu \ge y_\nu > 0$이므로 $y_\nu'$은 순증가하고 $y_\nu \ge 1$이다. 그래서 $y_\nu$는 $[0, \ell]$에서 계속 $1$ 이상이고 $y_\nu'(\ell) > 0$이다.

*$y_0$은 음의 값을 갖는다.* $V = U'$으로 두자. $V' = -f(U)$는 연속미분가능하므로 $V'' + f'(U)V = 0$이고, $V(0) = V(\ell) = 0$이며 $U$가 상수가 아니므로 $V \ne 0$이다. 스투름의 (1)의 (iii)에 의해 $0$보다 큰 $V$의 영점 가운데 가장 작은 $z \in (0, \ell]$이 있다. 필요하면 $V$를 $-V$로 바꾸어 $(0, z)$에서 $V > 0$이라 하자. 스투름의 (1)의 (i)에 의해 $V'(0) > 0$이고 $V'(z) < 0$이다. $(y_0V' - y_0'V)' = y_0V'' - y_0''V = 0$이므로
$$
\begin{aligned}
y_0(z)V'(z) &= y_0(0)V'(0) \\
&= V'(0) > 0
\end{aligned}
$$
이고, 따라서 $y_0(z) < 0$이다.

*$\mu_1$.* $\mu_1 = \sup S$라 하자. $\nu < \mu_1$이면 $\nu \in S$이므로 연속에 의해 $y_{\mu_1} \ge 0$이고 $y_{\mu_1}'(\ell) \ge 0$이다. $y_0$은 음의 값을 가지므로 $\mu_1 < 0$이다. $y = y_{\mu_1}$로 쓰자. $y(x) = 0$인 $x$가 있다고 하자. $y(0) = 1$이므로 $x > 0$이다. $x < \ell$이면 $x$는 최솟점이라 $y'(x) = 0$이다. $x = \ell$이면 $y \ge 0$에서 $y'(\ell) \le 0$이므로 $y'(\ell) = 0$이다. 어느 경우에도 값과 미분계수가 함께 $0$이 되어 스투름의 (1)의 (i)에 어긋난다. 그러므로 $[0, \ell]$에서 $y > 0$이다.

$y'(\ell) > 0$이라 하자. $y$는 양의 최솟값을 가지므로, 고른 연속성에 의해 $\mu_1$에 충분히 가까운 모든 $\nu$에서 $y_\nu > 0$이고 $y_\nu'(\ell) > 0$이다. 그러면 $\mu_1$보다 큰 수가 $S$에 들어 모순이다. 따라서 $y'(\ell) = 0$이고 $\varphi = y$가 진술을 만족한다.

**2의 증명.** $m = \max\varphi$라 하고, $0 \le \rho \le 1$에서 $\omega(\rho)$를 $0 \le x \le \ell$, $|z| \le \rho$일 때의 $|f'(U(x) + z) - f'(U(x))|$의 상한이라 하자. $f'$은 유계 닫힌구간에서 [[uniform-continuity|고르게 연속]]이므로 $\rho \to 0$일 때 $\omega(\rho) \to 0$이고, 평균값 정리에 의해 $|z| \le 1$이면 $|f(U + z) - f(U) - f'(U)z| \le \omega(|z|)|z|$이다. $\nu = \frac{|\mu_1|}{2}$로 두고 $\rho_0m \le 1$, $\omega(\rho_0m) \le \nu$인 $\rho_0 > 0$을 잡는다. $0 < \theta(t) \le \rho_0$이고 $\zeta = \theta(t)\varphi$이면
$$
\begin{aligned}
&\partial_t(U + \zeta) - \partial_x\partial_x(U + \zeta) \\
&\qquad - f(U + \zeta) \\
&\quad \le \theta'\varphi + (\mu_1 + \nu)\zeta \\
&\quad = (\theta' - \nu\theta)\varphi
\end{aligned}
$$
이다. 양 끝에서 $\partial_x(U + \zeta) = 0$이다.

$\theta = \varepsilon$이 상수이면 오른쪽이 음수이므로 $U + \varepsilon\varphi$는 경계조건에 맞는 정상 아랫해이다. 단조 흐름의 (1)의 (i)에 의해 그 해 $u$는 $t$에 대하여 단조증가이고, 위로 유계이면 고르게 정상해로 수렴한다. $\theta = \varepsilon e^{\nu t}$이면 오른쪽이 $0$이므로, $\varepsilon e^{\nu t} \le \rho_0$인 동안 $U + \varepsilon e^{\nu t}\varphi$는 아랫해이고 반사법의 (5)의 (i)에 의해 $u \ge U + \varepsilon e^{\nu t}\varphi$이다. $u$가 단조증가이므로 그 뒤에는 $u \ge U + \rho_0\varphi$이고, 극한도 그렇다.

$\varepsilon$이 아무리 작아도 $u - U$의 최댓값은 $\rho_0m$ 이상이 되거나 해가 유한한 시각에 끝난다. 그러므로 $U$는 불안정하다. 아래쪽은 $-u$가 만족하는 방정식에 이것을 쓴 것이다.

**3의 증명.** 안정한 정상해는 (2)에 의해 상수 $p$이고, 상수가 정상해이므로 $f(p) = 0$이다. $f'(p) > 0$이면 정상해의 선형화 안정성의 (1)에 의해 불안정하므로 $f'(p) \le 0$이다.
:::

## 예시와 반례

:::example[두 상태로 나뉜 그릇은 얼마나 버티는가]
$f(u) = u - u^3$이면 상수 $1$과 $-1$은 안정하고 $0$은 불안정합니다. $\ell > \pi$이면 왼쪽 끝에서 $m$, 오른쪽 끝에서 $-m$이고 가운데에서 $0$을 지나는 정상해 $U$가 있습니다. [[time-map-for-steady-states|길이 함수]]가 $\Lambda_1(m) = \ell$인 높이 $m$의 양의 해를 반으로 잘라, 내려오는 반쪽 뒤에 부호를 바꾼 올라가는 반쪽을 이어 놓은 것입니다.

$m$과 $\mu_1$을 수치로 계산하면 다음과 같습니다. 마지막 줄은 작은 흔들림이 두 배가 되는 시간 $\ln 2/|\mu_1|$입니다.
$$
\begin{array}{c|ccc}
\ell & 4 & 6 & 10 \\ \hline
m & 0.706 & 0.940 & 0.9966 \\
|\mu_1| & 0.325 & 0.020 & 0.000069 \\
\text{두 배} & 2.1 & 35 & 10000
\end{array}
$$
셋 다 불안정하지만 사정은 전혀 다릅니다. $\ell = 4$이면 금방 무너지고, $\ell = 10$이면 만 단위의 시각이 지나야 흔들림이 두 배가 됩니다. 실험실에서 보는 사람은 안정한 무늬라고 할 것입니다.

$\ell = 4$에서 $U$에 $0.01$을 더해 놓고 계산하면, 시각 $10$에 왼쪽 끝은 $0.84$, 오른쪽 끝은 $-0.43$이고 시각 $15$에는 온 구간이 $0.996$을 넘어 상수 $1$로 갑니다.
:::

:::counterexample[경계값이 0 이면 상수가 아닌 안정한 정상해가 있다]
노이만 조건이 중요합니다. 경계값이 $0$인 [[chafee-infante-problem|차피–인판테 문제]]에서 $\lambda > 1$이면 상수가 아닌 $U_1$이 지수적으로 안정합니다(그 (3)). 이 문제에서도 $U_1'$은 고윳값 $0$의 방정식을 만족합니다. 그러나 $U_1'$은 안쪽에 영점이 하나뿐이고 양 끝에서 $0$이 아닙니다. 첫째 고유함수의 고윳값이 음수라는 결론은 영점 두 개 사이에서 견주어야 나오는데, 여기에는 그런 두 점이 없습니다. 경계가 모양을 붙들고 있어서 옆으로 미끄러질 수 없는 것입니다.
:::

:::counterexample[반응항이 자리에 따르면 무늬가 버틴다]
$[0, \pi]$의 노이만 조건에서 $\partial_tu = \partial_x\partial_xu - u + 2\cos x$를 봅시다. $U = \cos x$는 $U'' - U + 2\cos x = 0$이고 양 끝에서 기울기가 $0$이므로 상수가 아닌 정상해입니다. 다른 해와의 차 $z = u - U$는 $\partial_tz = \partial_x\partial_xz - z$를 만족하고, $\pm e^{-t}\max|z(\cdot, 0)|$가 윗해와 아랫해이므로 $|z| \le e^{-t}\max|z(\cdot, 0)|$입니다. $U$는 지수적으로 안정합니다. 반응항이 자리마다 다르면 $U'$이 더는 선형화한 방정식을 만족하지 않으므로 이 정리의 논증은 첫걸음에서 멈춥니다.
:::

## 확인 질문

:::check[구간에서 노이만 조건을 가진 ∂ₜu = ∂ₓ∂ₓu + sin u 의 안정한 정상해는 무엇입니까?]
(3)에 의해 상수 $p$이고 $\sin p = 0$, $\cos p \le 0$입니다. 그래서 $p$는 $\pi$의 홀수배입니다. 이때 $f'(p) = -1 < 0$이므로 정상해의 선형화 안정성의 (1)에 의해 실제로 지수적으로 안정합니다. $\pi$의 짝수배인 상수와 상수가 아닌 정상해는 모두 불안정합니다.
:::

:::check[직사각형 그릇에서 한 방향으로만 변하는 정상해 U(x₁) 은 안정할 수 있습니까? 모든 면은 노이만 조건입니다.]
없습니다. $U$가 상수가 아니라 합시다. 처음 값이 $x_1$에만 따르면, 구간 위의 해를 $x_2$에 관계없는 함수로 본 것이 직사각형 문제의 해이고, 해는 하나뿐이므로 그것이 바로 그 해입니다. 구간에서 $U$ 가까이에서 출발해 $U$를 떠나는 해가 있으므로 직사각형에서도 그런 해가 있습니다. 두 방향으로 모두 변하는 정상해에는 이 논증을 쓸 수 없습니다.
:::

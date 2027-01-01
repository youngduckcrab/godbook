---
title: 곡선의 에너지와 길이
title_en: Energy and Length of a Curve
aliases: [곡선의 에너지, 리만 계량에 대한 에너지, 에너지를 최소로 하는 곡선, energy of a curve, energy minimizing curve]
kind: theorem
field: differential-geometry
msc: ["53C22", "49Q20"]
level: undergrad
summary: 속력의 제곱의 반을 적분한 것을 곡선의 에너지라 한다. 길이의 제곱은 에너지에 시간의 두 배를 곱한 것 이하이고 등호는 속력이 일정할 때 성립한다. 끝점과 시간을 정했을 때 에너지를 가장 작게 하는 곡선은 정확히 속력이 일정한 가장 짧은 곡선이고, 그것은 측지선이다.
requires: [length-in-a-riemannian-metric, piecewise-c1-function, riemannian-distance, uniform-normal-radius, smooth-manifold-in-rn, riemannian-metric, isometry-of-riemannian-manifolds, connected-space]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Variations of arc length and energy 소절의 에너지의 정의와 첫 명제 (원고 1453–1484행)"
    checked: original
    note: "정의와, 에너지를 가장 작게 하는 곡선이 측지선이라는 명제가 있다. 출처의 증명의 첫 부등식에는 시간의 길이로 나누는 것이 빠져 있고 그다음 식은 맞다. 출처는 견주는 곡선의 속력이 일정하다고 두고, 이 항목은 속도가 0인 곳이 있는 곡선도 다루려고 (3)을 둔다."
  - ref: bishop-riemannian-geometry
    loc: "5.3 Length and Energy, Proposition 5.1, p.31"
    checked: original
    note: "부등식과 등호, (4)의 동치가 있다. 출처의 에너지에는 1/2이 없으므로 부등식의 상수가 다르다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
조각마다 연속미분가능한 곡선 $\gamma : [a, b] \to M$과 길이 $\ell_g(\gamma)$는 [[length-in-a-riemannian-metric|계량으로 잰 곡선의 길이]], 조각마다 연속인 함수의 적분과 "유한 개의 점을 빼고"는 [[piecewise-c1-function|조각마다 연속미분가능한 함수]], 거리 $d_g$는 [[riemannian-distance|리만 거리와 그 위상]], 가장 짧은 곡선은 [[uniform-normal-radius|콤팩트 집합 위의 고른 정규 반지름]]의 것이다. $N$, $m$은 자연수, $M \subseteq \mathbb{R}^N$은 $m$차원 [[smooth-manifold-in-rn|매끄러운 다양체]], $g$는 $M$ 위의 [[riemannian-metric|리만 계량]]이고 $|v|_g$는 그 노름이다. $a < b$는 실수이고 곡선은 모두 $M$ 안의 조각마다 연속미분가능한 곡선이다.

**에너지.** 곡선 $\gamma : [a, b] \to M$에 대하여
$$
E_g(\gamma) = \frac{1}{2}\int_a^b |\gamma'(t)|_g^2\,dt
$$
를 $\gamma$의 **에너지**(energy)라 한다. $|\gamma'|_g$가 조각마다 연속이므로 이 적분이 있다.

다음이 성립한다. (1)–(3)에서 $\gamma : [a, b] \to M$은 아무 곡선이다.

1. (기본 성질)
   - (i) $E_g(\gamma) \ge 0$이고, $E_g(\gamma) = 0$인 것은 정확히 $\gamma$가 상수 곡선일 때이다. $a < c < b$이면 $E_g(\gamma) = E_g(\gamma|_{[a, c]}) + E_g(\gamma|_{[c, b]})$이다.
   - (ii) $c < d$가 실수이고 $h : [c, d] \to [a, b]$가 일차식으로 주어진 전단사이면 $E_g(\gamma \circ h) = \frac{b - a}{d - c}E_g(\gamma)$이다.
   - (iii) $(M', g')$도 리만 다양체이고 $F : M \to M'$이 매끄럽고 [[isometry-of-riemannian-manifolds|계량을 보존]]하면 $E_{g'}(F \circ \gamma) = E_g(\gamma)$이다. $c > 0$이 실수이면 $E_{cg}(\gamma) = c\,E_g(\gamma)$이다.
2. (길이와 에너지)
   $$
   \ell_g(\gamma)^2 \le 2(b - a)E_g(\gamma)
   $$
   이다. 등호가 성립하는 것은 정확히 유한 개의 점을 빼고 $|\gamma'(t)|_g$가 일정할 때이다.
3. (다시 매겨 에너지 줄이기) 모든 양수 $\varepsilon$에 대하여, $\gamma$를 다시 매긴 곡선 $\sigma = \gamma \circ h : [a, b] \to M$이 있어 $\gamma$와 끝점이 같고 $\ell_g(\sigma) = \ell_g(\gamma)$이며
   $$
   E_g(\sigma) \le \frac{(\ell_g(\gamma) + \varepsilon)^2}{2(b - a)}
   $$
   이다. 여기서 $h : [a, b] \to [a, b]$는 [[piecewise-c1-function|조각마다 연속미분가능]]하고 순증가인 전단사이다.
4. (에너지의 최소) $M$이 공집합이 아니고 [[connected-space|연결]]이며 $\gamma$가 $p$에서 $q$로 가는 곡선이라 하자. 다음 둘은 서로 같다.
   - (가) $p$에서 $q$로 가는 모든 곡선 $\sigma : [a, b] \to M$에서 $E_g(\gamma) \le E_g(\sigma)$이다.
   - (나) $\gamma$는 가장 짧은 곡선이고, 유한 개의 점을 빼고 $|\gamma'(t)|_g$가 일정하다.

   이때 $\gamma$는 측지선이고 $E_g(\gamma) = \frac{d_g(p, q)^2}{2(b - a)}$이다. 또 (가)의 $\gamma$가 있든 없든 $p$에서 $q$로 가는 곡선 $[a, b] \to M$의 에너지의 하한은 $\frac{d_g(p, q)^2}{2(b - a)}$이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a smooth manifold of dimension $m \ge 1$ with a Riemannian metric $g$, and let $a < b$ be real. All curves are piecewise continuously differentiable curves in $M$.

**Energy.** For a curve $\gamma : [a, b] \to M$ the number $E_g(\gamma) = \frac{1}{2}\int_a^b |\gamma'(t)|_g^2\,dt$ is called the **energy** of $\gamma$. The integral exists because $|\gamma'|_g$ is piecewise continuous.

In (1)–(3) let $\gamma : [a, b] \to M$ be any curve.

1. (Basic properties)
   - (i) $E_g(\gamma) \ge 0$, and $E_g(\gamma) = 0$ if and only if $\gamma$ is constant. If $a < c < b$, then $E_g(\gamma) = E_g(\gamma|_{[a, c]}) + E_g(\gamma|_{[c, b]})$.
   - (ii) If $c < d$ are real and $h : [c, d] \to [a, b]$ is a bijection given by a polynomial of degree one, then $E_g(\gamma \circ h) = \frac{b - a}{d - c}E_g(\gamma)$.
   - (iii) If $(M', g')$ is also a Riemannian manifold and $F : M \to M'$ is smooth and preserves the metric, then $E_{g'}(F \circ \gamma) = E_g(\gamma)$. If $c > 0$ is real, then $E_{cg}(\gamma) = cE_g(\gamma)$.
2. (Length and energy) $\ell_g(\gamma)^2 \le 2(b - a)E_g(\gamma)$, with equality if and only if $|\gamma'(t)|_g$ is constant except at finitely many points.
3. (Lowering the energy by reparametrization) For every $\varepsilon > 0$ there is a reparametrization $\sigma = \gamma \circ h : [a, b] \to M$ with the same endpoints as $\gamma$, $\ell_g(\sigma) = \ell_g(\gamma)$ and $E_g(\sigma) \le \frac{(\ell_g(\gamma) + \varepsilon)^2}{2(b - a)}$. Here $h : [a, b] \to [a, b]$ is a piecewise continuously differentiable, strictly increasing bijection.
4. (Minimal energy) Let $M$ be nonempty and connected and let $\gamma$ be a curve from $p$ to $q$. The following two are equivalent.
   - (a) $E_g(\gamma) \le E_g(\sigma)$ for all curves $\sigma : [a, b] \to M$ from $p$ to $q$.
   - (b) $\gamma$ is a shortest curve, and $|\gamma'(t)|_g$ is constant except at finitely many points.

   In this case $\gamma$ is a geodesic and $E_g(\gamma) = \frac{d_g(p, q)^2}{2(b - a)}$. Moreover, whether or not a curve $\gamma$ as in (a) exists, the infimum of the energies of the curves $[a, b] \to M$ from $p$ to $q$ is $\frac{d_g(p, q)^2}{2(b - a)}$.
:::

## 직관

서울에서 부산까지 정해진 시간 안에 차로 간다고 합시다. 길이는 어떤 빠르기로 갔는지를 모릅니다. 천천히 가다가 급히 달려도 거리는 같습니다. 에너지는 빠르기의 제곱을 더하므로 급히 달린 구간에 큰 벌점을 줍니다. 같은 길이라면 처음부터 끝까지 같은 빠르기로 가는 것이 에너지가 가장 작습니다.

그래서 에너지를 가장 작게 하라는 요구에는 두 가지가 들어 있습니다. 짧은 길을 고르라는 것과 고르게 가라는 것입니다((4)). 길이만 가장 작게 하면 빠르기를 아무렇게나 바꾼 곡선이 모두 답이 되지만, 에너지를 쓰면 답이 측지선으로 좁혀집니다.

계산하기에도 에너지가 편합니다. 길이에는 제곱근이 있어서 속도가 $0$인 곳에서 미분하기 어렵습니다. 에너지에는 제곱근이 없습니다. 뒤에서 곡선을 조금 움직여 볼 때 에너지를 미분하고, 그 결과를 (2)로 길이에 옮깁니다.

## 증명

:::idea
(2)는 속력과 상수함수 $1$에 쓴 코시–슈바르츠 부등식이다. 속력이 고른 곡선으로 다시 매기면 등호에 가까워지는데, 속도가 $0$인 곳이 있으면 길이 함수의 역함수를 쓸 수 없으므로 길이 함수에 작은 일차식을 더한다.
:::

:::hint
(3)에서 $\varphi(t)$를 $s_{g,\gamma}(t) + \theta(t - a)$의 실수배에 상수를 더한 것으로 잡고 $h = \varphi^{-1}$로 두라. $\theta > 0$은 작은 수이다.
:::

:::hint
(4)에서 (나)를 보이려면 아무 곡선 $\sigma$를 (3)으로 다시 매긴 것과 $\gamma$의 에너지를 비교하라.
:::

:::proof
"조각 (n)"은 조각마다 연속미분가능한 함수, "길이 (n)"은 계량으로 잰 곡선의 길이의 번호이다.

**(1).** (i) 적분할 함수가 $0$ 이상이다. 적분이 $0$이면 유한 개의 점을 빼고 $|\gamma'(t)|_g = 0$이므로(조각 (4)) $\ell_g(\gamma) = 0$이고 $\gamma$는 상수 곡선이다(길이 (3)). 거꾸로는 분명하다. 나누는 식은 조각 (3)의 (ii)이다. (ii) $h$의 기울기를 $\mu$라 하면 $|\mu| = (b - a)/(d - c)$이고 $|(\gamma \circ h)'(s)|_g = |\mu||\gamma'(h(s))|_g$이다. 일차식으로 치환하면 $E_g(\gamma \circ h) = |\mu|E_g(\gamma)$이다. (iii) 유한 개의 점을 빼고 $(F \circ \gamma)'(t) = d_{\gamma(t)}F(\gamma'(t))$이고(길이 (4)) 그 노름은 $|\gamma'(t)|_g$이다. $|v|_{cg}^2 = c|v|_g^2$이므로 둘째 식도 나온다.

**(2).** 조각 (11)에서 $f = 1$과 $|\gamma'|_g$를 쓰면
$$
\begin{aligned}
\ell_g(\gamma)^2 &= \Bigl(\int_a^b 1 \cdot |\gamma'(t)|_g\,dt\Bigr)^2 \\
&\le (b - a)\int_a^b |\gamma'(t)|_g^2\,dt \\
&= 2(b - a)E_g(\gamma)
\end{aligned}
$$
이다. $\int_a^b 1 > 0$이므로 등호가 성립하는 것은 정확히 유한 개의 점을 빼고 $|\gamma'(t)|_g$가 일정할 때이다.

**(3).** $L = b - a$, $\ell = \ell_g(\gamma)$, $\theta = \varepsilon/L$이라 하자. $s_{g,\gamma}$가 길이 (6)의 길이 함수일 때
$$
\varphi(t) = a + \frac{L\bigl(s_{g,\gamma}(t) + \theta(t - a)\bigr)}{\ell + \varepsilon}
$$
로 둔다. $\varphi(a) = a$, $\varphi(b) = b$이다. $\varphi \in \mathsf{PC}^1[a, b]$이고 한쪽 값은
$$
\varphi'(t\pm) = \frac{L\bigl(|\gamma'(t\pm)|_g + \theta\bigr)}{\ell + \varepsilon} > 0
$$
이다. 조각 (12)에 의해 $\varphi$는 $[a, b]$에서 $[a, b]$로 가는 순증가인 전단사이고 $h = \varphi^{-1}$은 $\mathsf{PC}^1[a, b]$에 들며 $h'(\varphi(t)\pm) = 1/\varphi'(t\pm) > 0$이다. 길이 (2)의 (iv)에 의해 $\sigma = \gamma \circ h$는 조각마다 연속미분가능한 곡선이고 길이가 $\ell$이다. 유한 개의 점을 빼고
$$
\begin{aligned}
|\sigma'(\varphi(t))|_g &= \frac{|\gamma'(t)|_g}{\varphi'(t)} \\
&= \frac{\ell + \varepsilon}{L} \cdot \frac{|\gamma'(t)|_g}{|\gamma'(t)|_g + \theta} \\
&\le \frac{\ell + \varepsilon}{L}
\end{aligned}
$$
이므로 $E_g(\sigma) \le \frac{1}{2}L \cdot (\ell + \varepsilon)^2/L^2$이고, 이것이 (3)의 식이다.

**(4).** $\sigma : [a, b] \to M$이 $p$에서 $q$로 가는 아무 곡선이면 (2)와 리만 거리의 정의에 의해
$$
\frac{d_g(p, q)^2}{2(b - a)} \le \frac{\ell_g(\sigma)^2}{2(b - a)} \le E_g(\sigma)
$$
이다. 곡선의 길이는 $d_g(p, q)$에 얼마든지 가까울 수 있고, (3)에 의해 그 곡선을 다시 매겨 에너지를 길이의 제곱을 $2(b - a)$로 나눈 것에 얼마든지 가깝게 할 수 있다. 다른 닫힌구간에서 정한 곡선은 일차식으로 $[a, b]$로 옮기며, 이때 길이는 그대로이다(길이 (2)의 (iv)). 따라서 에너지의 하한은 $d_g(p, q)^2/(2(b - a))$이다.

그러므로 (가)는 $E_g(\gamma) = d_g(p, q)^2/(2(b - a))$와 같다. 위의 부등식을 $\sigma = \gamma$에 쓰면 이것은 두 부등호가 모두 등호라는 것과 같고, 곧 $\ell_g(\gamma) = d_g(p, q)$이고 (2)의 등호가 성립하는 것과 같다. 이것이 (나)이다.

(나)가 성립하면 $\gamma$는 측지선이다. $\ell_g(\gamma) > 0$이면 콤팩트 집합 위의 고른 정규 반지름의 (3)이고, $\ell_g(\gamma) = 0$이면 $\gamma$는 상수 곡선이다.
:::

## 예시와 반례

:::example[직선을 고르게 갈 때와 아닐 때]
$\mathbb{R}^1$에서 $0$부터 $1$까지 시간 $1$ 동안 간다고 합시다. $\gamma(t) = t$의 에너지는 $\frac{1}{2}$이고, $\sigma(t) = t^2$의 에너지는 $\frac{1}{2}\int_0^1 4t^2\,dt = \frac{2}{3}$입니다. 길이는 모두 $1$이고 (2)의 왼쪽은 $1$, 오른쪽은 각각 $1$과 $\frac{4}{3}$입니다.
:::

:::example[구면의 두 길]
단위구면 $\mathbb{S}^2$에서 적도의 $(1, 0, 0)$부터 $(0, 1, 0)$까지 시간 $1$ 동안 고르게 간다고 합시다. 짧은 호의 길이는 $\pi/2$이고 에너지는 $\pi^2/8$입니다. 긴 호의 길이는 $3\pi/2$이고 에너지는 $9\pi^2/8$입니다. 둘 다 속력이 일정한 측지선이지만 에너지를 가장 작게 하는 것은 짧은 호입니다.
:::

:::example[잠깐 멈추는 곡선]
$[0, 2]$에서 정한 $\gamma(t) = \max(0, t - 1) \in \mathbb{R}^1$은 앞의 반 동안 멈추어 있다가 속력 $1$로 갑니다. 길이는 $1$이고 에너지는 $\frac{1}{2}$입니다. 길이 함수가 $[0, 1]$에서 상수이므로 역함수가 없지만, (3)에서처럼 작은 일차식을 더하면 다시 매길 수 있습니다. 에너지의 하한은 $1^2/(2 \cdot 2) = \frac{1}{4}$이고, 이 값은 $t$에서의 값이 $t/2$인 곡선의 에너지입니다.
:::

:::counterexample[가장 짧은 곡선이 늘 에너지를 가장 작게 하지는 않는다]
첫 예의 $\sigma(t) = t^2$은 가장 짧은 곡선이지만 속력이 일정하지 않고, 에너지가 가장 작지 않습니다. (4)의 (나)에서 속력의 조건을 뺄 수 없습니다.
:::

:::counterexample[에너지를 가장 작게 하는 곡선이 없는 경우]
$\mathbb{R}^2 - \{0\}$의 유도 계량에서 $p = (-1, 0)$, $q = (1, 0)$이라 합시다. 원점을 조금 비켜 가는 곡선으로 길이를 $2$에 얼마든지 가깝게 할 수 있으므로 $d_g(p, q) = 2$이고, $[0, 1]$에서 정한 곡선의 에너지의 하한은 $2$입니다. 그러나 길이가 $2$인 곡선은 두 점을 잇는 선분을 지나야 하는데 그 선분에는 원점이 있습니다. 따라서 이 하한을 갖는 곡선은 없습니다.
:::

## 확인 질문

:::check[같은 길을 두 배 빠르게 가면 길이와 에너지는 어떻게 변하는가?]
걸리는 시간이 반으로 줄고 길이는 그대로입니다. (1)의 (ii)에서 $d - c = (b - a)/2$이므로 에너지는 두 배가 됩니다. 속력의 제곱은 네 배, 시간은 반이 되기 때문입니다.
:::

:::check[에너지를 비교할 때 시간 구간 $[a, b]$를 고정하는 까닭은 무엇인가?]
시간을 늘리면 에너지를 얼마든지 작게 할 수 있기 때문입니다. (1)의 (ii)에 의해 시간의 길이를 $n$배로 늘린 곡선의 에너지는 $1/n$배입니다. 시간을 고정하지 않으면 서로 다른 두 점을 잇는 곡선의 에너지에는 가장 작은 값이 없습니다.
:::

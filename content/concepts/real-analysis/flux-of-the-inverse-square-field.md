---
title: 역제곱 벡터장의 유량
title_en: Flux of the Inverse-Square Field
aliases: [가우스 법칙, 점전하의 유량, 역제곱 법칙의 유량, Gauss's law, flux of a point charge]
kind: theorem
field: real-analysis
msc: ["26B20", "31B05"]
level: undergrad
summary: "한 점에서 뻗어 나가며 세기가 거리의 제곱에 반비례하는 벡터장이 영역의 겉면을 지나는 유량은, 그 점이 영역 밖에 있으면 0 이고 안쪽에 있으면 4π 이다. 영역의 모양과 점의 자리에는 따르지 않는다. 특이점 가까이에서 벡터장을 고쳐 발산 정리를 바로 쓴다."
requires: [set-operations, real-number-arithmetic, order-properties-of-reals, finite-sum-of-reals, real-power, power-of-a-real-number, continuous-function, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, standard-inner-product, norm-in-inner-product-space, open-set-in-metric-space, open-ball, interior-and-closure, boundary, compact-metric-closed-and-bounded, euclidean-metric-on-rn, jordan-measurable-set, jordan-measurable-set-operations, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, definition-of-pi, curl-free-vector-field, rules-for-k-times-continuously-differentiable-maps, vector-fields-and-forms, chain-of-cubes, polar-cylindrical-and-spherical-cubes, integral-in-spherical-coordinates, areas-of-closed-surfaces, boundary-of-a-cube, parametrized-region, divergence-theorem-for-finite-unions, divergence-theorem-on-familiar-regions, divergence-theorem-examples, harmonic-function-in-rn]
proof: full
sources:
  - ref: guichard-calculus-online
    loc: "16.7 Surface Integrals, Exercise 16.7.12; 16.1 Vector Fields, 식 (16.1.1)과 그 앞의 문단, Exercise 16.1.7; 16.3 The Fundamental Theorem of Line Integrals, Example 16.3.2, Exercise 16.3.11"
    checked: original
    note: "전하가 만드는 전기장의 닫힌 겉면 위의 유량이 안에 든 전하에 비례한다는 가우스 법칙을 적고, 원점에서 뻗는 벡터장 ⟨x, y, z⟩ 와 정육면체에서 전하를 구하게 한다. (3)은 점전하 유한 개의 전기장에 해당하는 벡터장에서 가우스 법칙의 유량을 증명한 것이다. 예시 '정육면체의 한 면을 지나는 유량'은 같은 정육면체를 쓴다. 16.1절은 원점을 향하는 벡터장 −F_0 을 'inverse square law' 의 예로 들고 원점까지의 거리의 역수의 그래디언트로 적으며, Exercise 16.1.7 이 그것을 확인하게 한다. 확인 질문 'F_q 는 어떤 조화함수의 그래디언트와 관계있는가?'의 관계식과 같다. Example 16.3.2 와 Exercise 16.3.11 은 같은 벡터장의 선적분을 구한다."
  - ref: sadun-differential-forms
    loc: "2. Stokes' Theorem, 2절 뒤의 Exercise 8 (p.16)"
    checked: original
    note: "원점을 뺀 공간에서 이 벡터장의 유량 형식이 닫혔지만 완전하지 않음을 보이게 한다. (2)는 원점을 중심으로 하는 구면에서 0 이 아닌 유량을, 원점을 안쪽에 갖는 영역의 겉면으로 넓힌 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{R}^3$에는 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$와 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $m$은 자연수이고, $c_i : T_i \to \mathbb{R}^3$, $G_i$, $G = G_1 \cup \cdots \cup G_m$과 사슬 $D = \partial c_1 + \cdots + \partial c_m$은 $n = 3$일 때의 [[divergence-theorem-for-finite-unions|유한 합집합의 발산 정리]]의 것이다. $A$는 $D$와 적분이 같은 $2$-[[chain-of-cubes|입방체 사슬]]이고 $L$은 그 상이다. 유량 형식 ${\operatorname{fl}_F}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], $\pi$는 [[definition-of-pi|원주율]], 내부 $\operatorname{Int} G$는 [[interior-and-closure|내부와 폐포]], $\partial G$는 집합 $G$의 [[boundary|경계]]이다.

$q \in \mathbb{R}^3$에 대하여 $\mathbb{R}^3 - \{q\}$의 점 $x$에서
$$
F_q(x) = \lVert x - q \rVert^{-3}(x - q)
$$
로 정한 벡터장 $F_q$를 $q$를 중심으로 하는 **역제곱 벡터장**(inverse-square field)이라 한다. $\lVert F_q(x) \rVert = \lVert x - q \rVert^{-2}$이다.

1. (밖의 점) $q \notin G$이고 $q \notin L$이면 $\int_A {\operatorname{fl}_{F_q}} = 0$이다.
2. (안쪽의 점) $q \in \operatorname{Int} G$이고 $q \notin L$이면 $\int_A {\operatorname{fl}_{F_q}} = 4\pi$이다.
3. (여러 점) $k$가 자연수이고 $q_1, \dots, q_k$가 $L$에도 $\partial G$에도 들지 않는 점이며 $\mu_1, \dots, \mu_k$가 실수라 하자. $\mathbb{R}^3 - \{q_1, \dots, q_k\}$의 점 $x$에서 $F(x) = \sum_{i=1}^{k} \mu_iF_{q_i}(x)$로 두면
   $$
   \int_A {\operatorname{fl}_F} = 4\pi\sum_{i=1}^{k} \mu_i\varepsilon_i
   $$
   이다. 여기서 $\varepsilon_i$는 $q_i \in G$이면 $1$, $q_i \notin G$이면 $0$이다.
4. (익숙한 겉면) $q \in \mathbb{R}^3$이라 하자.
   - (i) $p \in \mathbb{R}^3$, $r > 0$이면 [[areas-of-closed-surfaces|구면 입방체]] $s_{p,r}$ 위의 $F_q$의 유량은 $\lVert q - p \rVert < r$일 때 $4\pi$, $\lVert q - p \rVert > r$일 때 $0$이다.
   - (ii) $T \subseteq \mathbb{R}^3$이 비퇴화 닫힌 상자이고 $i_T$가 포함 입방체이면, $\partial i_T$ 위의 $F_q$의 유량은 $q \in \operatorname{Int} T$일 때 $4\pi$, $q \notin T$일 때 $0$이다.
   - (iii) $0 < r < R$이고 $\tau = \bigl(\sqrt{q_1^2 + q_2^2} - R\bigr)^2 + q_3^2$이면, 원환면 입방체 $w_{R,r}$ 위의 $F_q$의 유량은 $\tau < r^2$일 때 $4\pi$, $\tau > r^2$일 때 $0$이다.

$q$가 $L$의 점이면 $F_q$가 $L$의 모든 점에서 정해지지 않으므로 유량을 정하지 않는다. (4)의 (iii)의 $q_1$, $q_2$, $q_3$은 $q$의 좌표이다.
:::

:::english
Let $c_1, \dots, c_m$ parametrize $G_1, \dots, G_m \subseteq \mathbb{R}^3$, with $G_i \cap G_j$ of content zero for $i \ne j$, and put $G = G_1 \cup \cdots \cup G_m$, $D = \partial c_1 + \cdots + \partial c_m$. Let $A$ be a chain of $2$-cubes with the same integrals as $D$, and let $L$ be its image. For $q \in \mathbb{R}^3$, the **inverse-square field** centered at $q$ is $F_q(x) = \lVert x - q \rVert^{-3}(x - q)$ on $\mathbb{R}^3 - \{q\}$; its norm is $\lVert x - q \rVert^{-2}$.

1. (A point outside) If $q \notin G$ and $q \notin L$, then $\int_A {\operatorname{fl}_{F_q}} = 0$.
2. (A point inside) If $q \in \operatorname{Int} G$ and $q \notin L$, then $\int_A {\operatorname{fl}_{F_q}} = 4\pi$.
3. (Several points) Let $q_1, \dots, q_k$ be points belonging neither to $L$ nor to $\partial G$, let $\mu_1, \dots, \mu_k$ be real and $F = \sum_{i=1}^{k} \mu_iF_{q_i}$ on $\mathbb{R}^3 - \{q_1, \dots, q_k\}$. Then $\int_A {\operatorname{fl}_F} = 4\pi\sum_{i=1}^{k} \mu_i\varepsilon_i$, where $\varepsilon_i$ is $1$ if $q_i \in G$ and $0$ if $q_i \notin G$.
4. (Familiar surfaces) Let $q \in \mathbb{R}^3$. (i) The flux of $F_q$ over the sphere cube $s_{p,r}$ is $4\pi$ if $\lVert q - p \rVert < r$ and $0$ if $\lVert q - p \rVert > r$. (ii) For a nondegenerate closed box $T \subseteq \mathbb{R}^3$ with inclusion cube $i_T$, the flux of $F_q$ over $\partial i_T$ is $4\pi$ if $q \in \operatorname{Int} T$ and $0$ if $q \notin T$. (iii) Let $0 < r < R$ and $\tau = (\sqrt{q_1^2 + q_2^2} - R)^2 + q_3^2$, where $q_1, q_2, q_3$ are the coordinates of $q$. The flux of $F_q$ over the torus cube $w_{R,r}$ is $4\pi$ if $\tau < r^2$ and $0$ if $\tau > r^2$.

If $q \in L$, the field $F_q$ is not defined at every point of $L$ and no flux is defined.
:::

## 직관

점 하나에서 물이 모든 방향으로 고르게 솟아 나온다고 합시다. 물은 어디에서도 새로 생기거나 사라지지 않으므로, 멀리 갈수록 넓은 구면에 퍼져 약해집니다. 구면의 넓이가 거리의 제곱에 비례하니 세기는 거리의 제곱에 반비례합니다. 이것이 역제곱 벡터장입니다.

이 샘을 자루로 감싸면 자루의 겉면을 지나는 물의 양은 샘에서 솟는 양과 같습니다. 자루가 둥글든 찌그러졌든, 샘이 한쪽에 치우쳐 있든 마찬가지입니다. 샘이 자루 밖에 있으면 한쪽으로 들어온 물이 다른 쪽으로 모두 나가므로 합이 $0$입니다. 여러 개의 샘이 있으면 자루 안에 든 것만 셉니다.

[[divergence-theorem-examples|발산 정리의 예]]의 (4)는 원점을 중심으로 하는 구면에서 이 양을 구했습니다. 여기서는 모양이 다른 겉면으로 넓힙니다. 샘이 안쪽에 있으면 그 점에서 벡터장이 정해지지 않아 발산 정리를 바로 쓸 수 없습니다. 작은 공을 파내는 대신, 샘 둘레의 작은 공 안에서만 벡터장을 매끄럽게 고칩니다. 겉면에서는 값이 그대로이므로 유량이 바뀌지 않고, 고친 벡터장의 발산은 그 작은 공 안에만 있습니다.

## 증명

:::idea
$q$의 둘레의 작은 공 안에서만 $F_q$를 고쳐 $\mathbb{R}^3$ 전체에서 연속미분가능한 벡터장을 만들고, 발산 정리를 쓴다.
:::

:::hint
- $F_\varepsilon(x) = h(\lVert x - q \rVert^2)(x - q)$ 꼴로 찾는다. $s \ge \varepsilon^2$에서 $h(s) = s^{-3/2}$이고, $s \le \varepsilon^2$에서는 같은 값과 같은 도함수로 이어지는 일차식이면 된다.
- $\operatorname{div} F_\varepsilon$을 $h$로 적는다.
- (2): $\varepsilon$을 $C(q, \varepsilon) \subseteq G$이고 $C(q, \varepsilon) \cap L = \emptyset$이 되게 잡는다.
:::

:::proof
**고친 벡터장.** $q \in \mathbb{R}^3$, $\varepsilon > 0$이라 하자. $s \ge 0$에서
$$
\begin{aligned}
g(s) &= -\tfrac{3}{2}\bigl(\max\{s, \varepsilon^2\}\bigr)^{-5/2}, \\
h(s) &= \varepsilon^{-3} + \int_{\varepsilon^2}^{s} g
\end{aligned}
$$
로 두자. $g$는 연속이므로 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $h : [0, \infty) \to \mathbb{R}$는 연속미분가능하고 $h' = g$이다. $s \ge \varepsilon^2$이면 $t^{-3/2}$의 도함수가 $-\frac{3}{2}t^{-5/2}$이므로([[real-power|양수의 실수 거듭제곱]]의 (7)의 (ii)) $h(s) = s^{-3/2}$이고, $0 \le s \le \varepsilon^2$이면 $g$가 상수 $-\frac{3}{2}\varepsilon^{-5}$이므로
$$
h(s) = \varepsilon^{-3}\Bigl(\frac{5}{2} - \frac{3s}{2\varepsilon^2}\Bigr)
$$
이다. 모든 $x \in \mathbb{R}^3$에서
$$
F_\varepsilon(x) = h(\lVert x - q \rVert^2)(x - q)
$$
로 정한다. $\lVert x - q \rVert^2$은 좌표의 다항식이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2), (6)에 의해 $F_\varepsilon$은 $\mathbb{R}^3$ 위의 연속미분가능한 벡터장이다. $\lVert x - q \rVert \ge \varepsilon$이면 $F_\varepsilon(x) = F_q(x)$이다.

$s = \lVert x - q \rVert^2$으로 쓰면 $h(\lVert x - q \rVert^2)$의 그래디언트는 $2h'(s)(x - q)$이므로, 벡터장과 형식: 그래디언트, 컬, 발산의 (7)의 (ii)에 의해
$$
\operatorname{div} F_\varepsilon(x) = 3h(s) + 2s\,h'(s)
$$
이다. $s \ge \varepsilon^2$이면 이 값은 $3s^{-3/2} - 3s^{-3/2} = 0$이고, $s \le \varepsilon^2$이면
$$
\operatorname{div} F_\varepsilon(x) = \frac{15}{2}\varepsilon^{-5}(\varepsilon^2 - s)
$$
이다.

**사슬 위의 유량.** $C(q, \varepsilon) \cap L = \emptyset$이라 하자. $L$의 모든 점에서 $F_q = F_\varepsilon$이므로 입방체 사슬의 (1)의 (iii)과 유한 합집합의 발산 정리의 (3)에 의해
$$
\begin{aligned}
\int_A {\operatorname{fl}_{F_q}} &= \int_A {\operatorname{fl}_{F_\varepsilon}} \\
&= \int_G \operatorname{div} F_\varepsilon
\end{aligned}
$$
이다.

**1의 증명.** $G$와 $L$은 콤팩트이므로(유한 합집합의 발산 정리의 (1)의 (ii)와 입방체 사슬의 (1)의 (i)) 닫힌집합이고([[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계이다]]의 (3)) $q$는 둘 다에 들지 않는다. 따라서 $C(q, \varepsilon)$이 $G$와도 $L$과도 만나지 않는 양수 $\varepsilon$이 있다. $G$의 모든 점 $x$에서 $\lVert x - q \rVert > \varepsilon$이므로 $\operatorname{div} F_\varepsilon(x) = 0$이고 유량은 $0$이다.

**2의 증명.** $q \in \operatorname{Int} G$이고 $q \notin L$이며 $L$이 닫힌집합이므로 $C(q, \varepsilon) \subseteq G$이고 $C(q, \varepsilon) \cap L = \emptyset$인 양수 $\varepsilon$이 있다. $G$를 $C(q, \varepsilon)$과 $G - C(q, \varepsilon)$으로 나누면 뒤의 집합에서 $\operatorname{div} F_\varepsilon = 0$이다. [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (4)와 [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (3)에 의해 유량은
$$
\begin{aligned}
&\int_{C(q,\varepsilon)} \operatorname{div} F_\varepsilon \\
&= 4\pi \cdot \frac{15}{2}\varepsilon^{-5}\int_0^\varepsilon \rho^2(\varepsilon^2 - \rho^2)\,d\rho \\
&= 4\pi \cdot \frac{15}{2}\Bigl(\frac{1}{3} - \frac{1}{5}\Bigr) = 4\pi
\end{aligned}
$$
이다.

**3의 증명.** 벡터장과 형식: 그래디언트, 컬, 발산의 (1)의 (iii)과 입방체 사슬의 (1)의 (ii)에 의해 $\int_A {\operatorname{fl}_F} = \sum_{i=1}^{k} \mu_i\int_A {\operatorname{fl}_{F_{q_i}}}$이다. $q_i \in G$이면 $q_i \notin \partial G$이므로 $q_i \in \operatorname{Int} G$이고(경계의 (2)) (2)를 쓴다. $q_i \notin G$이면 (1)을 쓴다.

**4의 증명.** 모두 $m = 1$이다. (i) $G = C(p, r)$, $A = s_{p,r}$로 둔다([[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (3)의 (ii)). $L$은 구면이다. $\lVert q - p \rVert < r$이면 $q \in B(p, r) \subseteq \operatorname{Int} G$이다. (ii) $G = T$, $A = \partial i_T$로 둔다(같은 항목의 (1)). $L = \partial T$이고([[boundary-of-a-cube|입방체의 경계]]의 (3)) $\operatorname{Int} T$의 점도 $T$ 밖의 점도 $\partial T$에 들지 않는다. (iii) $G$를 $v_{R,r}$의 상 $V$, $A = w_{R,r}$로 둔다(같은 항목의 (5)). [[polar-cylindrical-and-spherical-cubes|원판, 원기둥, 공, 원환면의 입방체]]의 (4)에 의해 $V$는 $\tau \le r^2$인 $q$의 집합이고, 구면과 원환면의 넓이의 (5)의 (i)에 의해 $L$은 $\tau = r^2$인 $q$의 집합이다. $\tau$는 $q$의 연속함수이므로 $\tau < r^2$인 $q$의 집합은 $V$에 포함되는 열린집합이고 $\operatorname{Int} V$에 포함된다.
:::

## 예시와 반례

:::example[정육면체의 한 면을 지나는 유량]
$T$를 모든 좌표가 $-1$과 $1$ 사이인 점의 정육면체라 하고 $q = 0$으로 둡시다. (4)의 (ii)에 의해 전체 유량은 $4\pi$입니다. 좌표를 바꾸거나 부호를 바꾸는 대칭으로 여섯 면의 유량이 모두 같으므로 한 면의 유량은 $\frac{2\pi}{3}$입니다. $x_1 = 1$인 면에서 직접 적으면
$$
\int_{-1}^{1}\int_{-1}^{1} \frac{dy\,dz}{(1 + y^2 + z^2)^{3/2}} = \frac{2\pi}{3}
$$
입니다. 이 이중적분의 원시함수를 찾지 않고 값을 얻었습니다.
:::

:::example[부호가 다른 두 중심]
$q = 0$, $q' = (3, 0, 0)$이고 $F = F_q - F_{q'}$이라 합시다. (3)과 (4)의 (i)에 의해 유량은 $s_{0,1}$에서 $4\pi$, $s_{q',1}$에서 $-4\pi$입니다. $s_{0,5}$는 두 점을 모두 감싸므로 유량이 $4\pi - 4\pi = 0$입니다. 이 구면 위의 벡터장이 $0$이어서가 아니라, 나가는 양과 들어오는 양이 맞먹기 때문입니다.
:::

:::counterexample[거리에 반비례하는 벡터장의 유량]
$\mathbb{R}^3 - \{0\}$에서 $F(x) = \lVert x \rVert^{-2}x$이면 세기가 $\lVert x \rVert^{-1}$입니다. $s_{0,r}$ 위의 유량은 세기 $r^{-1}$에 넓이 $4\pi r^2$을 곱한 $4\pi r$이고 반지름에 따라 바뀝니다. 발산이 $\lVert x \rVert^{-2}$으로 $0$이 아니기 때문입니다. 유량이 겉면의 모양에 따르지 않는다는 결론에는 역제곱이라는 것이 쓰입니다.
:::

## 확인 질문

:::check[원환면의 구멍 한가운데에 점을 두면 유량은 얼마인가?]
$q = 0$이면 $\tau = R^2 > r^2$이므로 (4)의 (iii)에 의해 $0$입니다. 원환면이 원점을 빙 둘러싸고 있는 것처럼 보여도 원점은 속이 찬 원환면 $V$의 밖에 있습니다. 유량을 정하는 것은 "둘러싼 모양"이 아니라 $q \in \operatorname{Int} V$인지입니다.
:::

:::check[F_q 는 어떤 조화함수의 그래디언트와 관계있는가?]
[[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)와 (3)의 (ii)에 의해 $u(x) = \lVert x - q \rVert^{-1}$은 $\mathbb{R}^3 - \{q\}$의 조화함수이고 $\operatorname{grad} u = -F_q$입니다. 따라서 $\operatorname{div} F_q = 0$입니다. 발산이 $0$인데 안쪽의 점에서 유량이 $4\pi$인 것은 $G$가 $u$의 정의역에 포함되지 않는 경우라 발산 정리와 어긋나지 않습니다.
:::

---
title: 디리클레 원리
title_en: Dirichlet Principle
aliases: [디리클레 에너지, 푸아송 방정식의 변분 원리, Dirichlet's principle, Dirichlet energy, variational characterization of Poisson's equation]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35A15", "49J40"]
level: undergrad
summary: "원판이나 정사각형에서 경계값을 정해 둔 두 번 연속미분가능한 함수들 가운데 lap u = g 를 만족하는 것은 에너지 ∫(½‖grad v‖² + gv) 를 가장 작게 하는 것과 정확히 같다. g = 0 이면 조화함수가 그래디언트의 제곱의 적분을 가장 작게 한다. 가장 작게 하는 함수가 늘 있다는 주장은 아니며, 그런 함수가 없는 예를 함께 든다."
requires: [real-number-arithmetic, order-properties-of-reals, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, open-ball, interior-and-closure, boundary, continuous-map, closed-box-in-rn, higher-derivative, partial-derivative, second-partial-derivatives, rules-for-k-times-continuously-differentiable-maps, vector-fields-and-forms, jordan-measurable-set, integral-over-a-jordan-measurable-set, properties-of-integral-over-jordan-sets, polar-cylindrical-and-spherical-cubes, chain-of-cubes, boundary-of-a-cube, divergence-theorem-on-familiar-regions, green-identities, uniqueness-for-the-dirichlet-problem, harmonic-function-in-rn, pigeonhole-principle, double-sine-series, poincare-inequality-on-a-square]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Introduction to Variational Methods 절의 Existence and uniqueness of the weak solution 부분, elliptic.tex:163–177"
    checked: original
    note: "출처는 구간 위의 문제 −u″ + u = f 의 약해가 함수 ½(적분 (v′)² + v²) − 적분 fv 를 소볼레프 공간에서 최소로 하는 하나뿐인 원소라고 적고 'This property is known as the' 로 시작하는 문장에서 디리클레 원리라 부른다. 그 존재는 랙스–밀그램 정리에서 얻는다. 이 항목은 평면의 원판과 정사각형에서 두 번 연속미분가능한 함수만으로 같은 원리를 증명하고, 최소로 하는 함수의 존재는 주장하지 않는다."
  - ref: laugesen-harmonic-analysis
    loc: "Assignment 2, Problem 16 (b)와 그 Aside (pp.154–155)"
    checked: original
    note: "단위원판 둘레까지 매끄러운 u 와, 단위원에서 u 와 같은 값을 갖는 조화함수 v 에 대하여 |∇v|² 의 적분이 |∇u|² 의 적분 이하임을 보이라는 문제이고, 이것을 디리클레 원리라 부른다. (4)의 부등식이 이것이다. 힌트는 u = v + (u − v)로 쓰고 그린의 공식을 쓰라는 것으로, (1)의 증명과 같은 길이다. Aside 는 이 결과가 다른 영역에서도 성립한다고 덧붙인다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 9, Eigenvalues as critical values of the Rayleigh quotient (pp.54–56)"
    checked: original
    note: "레일리 몫을 최소로 하는 u 에 u + εv 를 넣고 ε = 0 에서의 미분계수가 0 이라는 것에서 u 가 고유벡터라는 것을 얻는다. (2)의 증명은 레일리 몫 대신 에너지에 같은 논법을 쓴다."
  - ref: lebl-diffyqs
    loc: "4.10절 Dirichlet problem in the circle and the Poisson kernel, Exercise 4.10.6 (p.272)"
    checked: original
    note: "단위원에서 값이 xy 인 디리클레 문제의 해를 급수로 구해 직교좌표로 바꾸게 한다. 확인 질문 '단위원판에서 단위원 위의 값이 x₁x₂ 인 함수의 디리클레 에너지는 얼마 이상인가?'의 u 가 그 해이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$에 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$, 그 [[norm-in-inner-product-space|노름]]과 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $D$는 [[open-ball|닫힌 원판]] $C(p, R)$($p \in \mathbb{R}^2$, $R > 0$)이거나 정사각형
$$
\begin{aligned}
\{x \in \mathbb{R}^2 :\ &0 \le x_1 \le \pi, \\
&0 \le x_2 \le \pi\}
\end{aligned}
$$
이다. $\operatorname{Int} D$와 $\partial D$는 $D$의 [[interior-and-closure|내부]]와 [[boundary|경계]]이고, 원판의 경계는 원 $\{x : \lVert x - p \rVert = R\}$이다. $\operatorname{grad}$와 $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], $\int_D$는 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이다.

**$D$까지 매끄러운 함수.** 함수 $v : D \to \mathbb{R}$가 $D$를 포함하는 어떤 열린집합 위의 [[second-partial-derivatives|두 번 연속미분가능]]한 함수의 제한일 때 $v$가 **$D$까지 두 번 연속미분가능하다**고 하자. 이때 $D$의 점에서 $\operatorname{grad} v$와 $\operatorname{lap} v$는 넓힌 함수의 것으로 정하고, 이 값은 넓힌 함수를 어떻게 잡든 같다. $\operatorname{Int} D$에서는 $v$의 값이 편도함수를 정하고, $D$의 모든 점은 $\operatorname{Int} D$의 점으로 얼마든지 가까이 갈 수 있으며 편도함수가 연속이기 때문이다.

**경계값이 같은 함수들과 에너지.** $w : D \to \mathbb{R}$는 $D$까지 두 번 연속미분가능하고 $g : D \to \mathbb{R}$는 연속이라 하자. $D$까지 두 번 연속미분가능하고 $\partial D$의 모든 점에서 $v = w$인 $v : D \to \mathbb{R}$ 전체의 집합을 $\mathcal{C}_w$로 쓴다. $w \in \mathcal{C}_w$이다. $v \in \mathcal{C}_w$에 대하여
$$
\mathfrak{J}_g(v) = \int_D \Bigl(\frac{1}{2}\lVert \operatorname{grad} v \rVert^2 + gv\Bigr)
$$
를 $v$의 **에너지**(energy)라 한다. 적분하는 함수는 $D$에서 연속이다. $g = 0$일 때의 $\mathfrak{J}_0(v)$를 **디리클레 에너지**(Dirichlet energy)라 한다. $u \in \mathcal{C}_w$가 모든 $v \in \mathcal{C}_w$에서 $\mathfrak{J}_g(u) \le \mathfrak{J}_g(v)$를 만족하면 $u$가 $\mathcal{C}_w$에서 $\mathfrak{J}_g$를 **최소로 한다**고 한다.

1. (해는 에너지를 최소로 한다) $u \in \mathcal{C}_w$이고 $\operatorname{Int} D$의 모든 점에서 $\operatorname{lap} u = g$이면, 모든 $v \in \mathcal{C}_w$에서
   $$
   \begin{aligned}
   \mathfrak{J}_g(v) &= \mathfrak{J}_g(u) \\
   &\quad + \frac{1}{2}\int_D \lVert \operatorname{grad}(v - u) \rVert^2 \\
   &\ge \mathfrak{J}_g(u)
   \end{aligned}
   $$
   이다. $\mathfrak{J}_g(v) = \mathfrak{J}_g(u)$인 것은 정확히 $v = u$일 때이다.
2. (최소로 하는 함수는 해이다) $u \in \mathcal{C}_w$가 $\mathcal{C}_w$에서 $\mathfrak{J}_g$를 최소로 하면 $D$의 모든 점에서 $\operatorname{lap} u = g$이다.
3. (**디리클레 원리**, Dirichlet principle) $u \in \mathcal{C}_w$가 $\mathcal{C}_w$에서 $\mathfrak{J}_g$를 최소로 하는 것은 정확히 $\operatorname{Int} D$의 모든 점에서 $\operatorname{lap} u = g$일 때이다. 이런 $u$는 많아야 하나이다. $\mathcal{C}_w$에 이런 $u$가 없으면 $\mathfrak{J}_g$는 $\mathcal{C}_w$에서 최솟값을 갖지 않는다.
4. (조화함수) $u \in \mathcal{C}_w$가 $\operatorname{Int} D$에서 [[harmonic-function-in-rn|조화함수]]이면, 모든 $v \in \mathcal{C}_w$에서
   $$
   \begin{aligned}
   \int_D \lVert \operatorname{grad} u \rVert^2 \le \int_D \lVert \operatorname{grad} v \rVert^2
   \end{aligned}
   $$
   이고, 등호가 성립하는 것은 정확히 $v = u$일 때이다.

이 항목은 $\mathfrak{J}_g$를 최소로 하는 함수가 $\mathcal{C}_w$에 있다고 말하지 않는다. $\mathcal{C}_w$와 $\mathfrak{J}_g$는 이 항목의 이름이다. [[pigeonhole-principle|비둘기집 원리]]를 디리클레의 서랍 원리라고도 하지만, 디리클레 원리는 그것과 다른 정리이다.
:::

:::english
Let $D \subseteq \mathbb{R}^2$ be a closed disc $C(p, R)$ with $R > 0$ or the square $0 \le x_1 \le \pi$, $0 \le x_2 \le \pi$. A function on $D$ is twice continuously differentiable up to $D$ if it is the restriction of a twice continuously differentiable function on an open set containing $D$; its gradient and Laplacian on $D$ do not depend on the extension. Let $w$ be such a function, let $g : D \to \mathbb{R}$ be continuous, let $\mathcal{C}_w$ be the set of such functions $v$ with $v = w$ on $\partial D$, and define the **energy** $\mathfrak{J}_g(v) = \int_D \bigl(\frac{1}{2}\lVert \operatorname{grad} v \rVert^2 + gv\bigr)$.

1. If $u \in \mathcal{C}_w$ and $\operatorname{lap} u = g$ on $\operatorname{Int} D$, then $\mathfrak{J}_g(v) = \mathfrak{J}_g(u) + \frac{1}{2}\int_D \lVert \operatorname{grad}(v - u) \rVert^2 \ge \mathfrak{J}_g(u)$ for all $v \in \mathcal{C}_w$, with equality if and only if $v = u$.
2. If $u \in \mathcal{C}_w$ minimizes $\mathfrak{J}_g$ over $\mathcal{C}_w$, then $\operatorname{lap} u = g$ on $D$.
3. (**Dirichlet principle**) $u \in \mathcal{C}_w$ minimizes $\mathfrak{J}_g$ over $\mathcal{C}_w$ if and only if $\operatorname{lap} u = g$ on $\operatorname{Int} D$. There is at most one such $u$; if there is none, $\mathfrak{J}_g$ has no minimum on $\mathcal{C}_w$.
4. If $u \in \mathcal{C}_w$ is harmonic in $\operatorname{Int} D$, then $\int_D \lVert \operatorname{grad} u \rVert^2 \le \int_D \lVert \operatorname{grad} v \rVert^2$ for all $v \in \mathcal{C}_w$, with equality if and only if $v = u$.

The theorem does not assert that a minimizer exists.
:::

## 직관

변수가 하나일 때를 먼저 봅니다. 두 끝의 값을 정해 둔 함수 가운데 기울기의 제곱의 적분이 가장 작은 것은 두 점을 잇는 일차함수입니다. 중간에 흔들리면 가파른 곳이 생기고, 제곱하면 그 손해가 완만한 곳의 이득보다 크기 때문입니다. 일차함수는 이계도함수가 $0$인 함수이므로, 변수가 둘일 때 그 자리에 오는 것이 $\operatorname{lap} u = 0$인 조화함수입니다.

증명은 이차함수의 완전제곱과 닮았습니다. 해 $u$에서 벗어난 양을 $h = v - u$라 하면 에너지는 $h$의 일차항과 이차항만큼 달라집니다. $u$가 방정식을 만족하고 $h$가 경계에서 $0$이면 일차항이 사라지고, 남는 이차항 $\frac{1}{2}\int \lVert \operatorname{grad} h \rVert^2$은 음수가 될 수 없습니다. 거꾸로 $u$가 어떤 점에서 방정식을 어기면, 그 점 가까이만 살짝 밀어 일차항을 음수로 만들 수 있습니다. 조금만 밀면 이차항은 일차항보다 훨씬 작으므로 에너지가 줄어듭니다.

이 원리는 방정식을 푸는 문제를 가장 작은 값을 찾는 문제로 바꾸어 줍니다. 그러나 가장 작은 값이 정말로 있는지는 따로 따져야 하는 문제입니다. 아래의 둘째 반례에서는 에너지가 아래로 유계인데도 최솟값이 없습니다.

## 증명

:::idea
$v = u + h$로 두고 에너지를 $h$에 대해 펼칩니다. 그린의 첫째 항등식에서 경계 위의 적분은 $h = 0$이어서 사라집니다. (2)에서는 한 점의 작은 원판 밖에서 $0$인 함수 $\eta$를 만들어 $u + \tau\eta$의 에너지를 $\tau$의 이차식으로 봅니다.
:::

:::hint
원판과 정사각형 모두 입방체가 매개하는 영역이고, 그 경계 사슬을 상이 $\partial D$인 사슬로 바꿀 수 있습니다.
:::

:::hint
$\eta(x) = \max\{0, s^2 - \lVert x - a \rVert^2\}^3$은 두 번 연속미분가능합니다. 세제곱이 아니라 제곱이면 어디서 막히는지 보세요.
:::

:::proof
**준비.** $h$와 $u$가 $D$까지 두 번 연속미분가능하고 $\partial D$에서 $h = 0$이면
$$
\int_D \langle \operatorname{grad} u, \operatorname{grad} h \rangle = -\int_D h\operatorname{lap} u
$$
이다.

$u$와 $h$를 $D$를 포함하는 한 열린집합 $U$ 위의 두 번 연속미분가능한 함수로 넓혀 둔다(두 정의역의 교집합을 잡는다). [[divergence-theorem-on-familiar-regions|익숙한 영역의 발산 정리]]에 의해 $D$가 정사각형이면 그 (1)의 포함 입방체 $i_D$가, 원판이면 그 (2)의 (ii)의 $q_{p,R}$이 $D$를 매개한다. 정사각형일 때는 $A = \partial i_D$라 하자. 그 상은 [[boundary-of-a-cube|입방체의 경계]]의 (3)에 의해 $\partial D$이다. 원판일 때는 $A = \overline{c_{p,R}}$이라 하자. $A$와 $\partial q_{p,R}$의 적분이 같고, $A$의 상은 원 $\partial D$이다. [[green-identities|그린 항등식]]의 (1)과 (4)에 의해
$$
\begin{aligned}
&\int_D \bigl(h\operatorname{lap} u + \langle \operatorname{grad} h, \operatorname{grad} u \rangle\bigr) \\
&\quad = \int_A h\,{\operatorname{fl}_{\operatorname{grad} u}}
\end{aligned}
$$
이다. $A$의 상에서 $h = 0$이므로 형식 $h\,{\operatorname{fl}_{\operatorname{grad} u}}$의 값이 $0$이고, [[chain-of-cubes|입방체 사슬]]의 (1)의 (iii)에 의해 오른쪽은 $0$이다.

$u \in \mathcal{C}_w$이고 $\tau$가 실수이며 $h$가 준비의 가정을 만족하면 $u + \tau h \in \mathcal{C}_w$이다. $\lVert \operatorname{grad} u + \tau\operatorname{grad} h \rVert^2$을 펼치고 준비를 쓰면
$$
\begin{aligned}
&\mathfrak{J}_g(u + \tau h) \\
&\quad = \mathfrak{J}_g(u) + \tau\int_D h\,(g - \operatorname{lap} u) \\
&\qquad + \frac{\tau^2}{2}\int_D \lVert \operatorname{grad} h \rVert^2
\end{aligned}
$$
이다. 이 식을 이 증명에서 **에너지의 전개식**이라 부른다.

**1의 증명.** $\operatorname{lap} u$와 $g$는 $D$에서 연속이고 $\operatorname{Int} D$에서 같으므로 $D$에서 같다. $h = v - u$는 $D$까지 두 번 연속미분가능하고 $\partial D$에서 $0$이다. 에너지의 전개식에 $\tau = 1$을 넣으면 등식이 나오고, 부등식은 적분하는 함수가 $0$ 이상이라는 데서 나온다.

$\mathfrak{J}_g(v) = \mathfrak{J}_g(u)$라 하자. $\int_D \lVert \operatorname{grad} h \rVert^2 = 0$이므로 [[uniqueness-for-the-dirichlet-problem|경계값이 조화함수를 정한다]]의 (1)에 의해 $D$에서 $\operatorname{grad} h = 0$이다. 따라서 $\operatorname{Int} D$에서, 그리고 연속이므로 $D$에서 $\operatorname{lap} h = 0$이다. $\partial D$에서 $h = 0$이므로 그 항목의 (2)와 (5)의 (iii), (iv)에 의해 $D$에서 $h = 0$이다. 곧 $v = u$이다. 거꾸로 $v = u$이면 에너지는 같다.

**2의 증명.** $\rho = g - \operatorname{lap} u$라 하자. $\rho$는 $D$에서 연속이다. $\operatorname{Int} D$에서 $\rho = 0$임을 보이면 연속이므로 $D$에서도 $\rho = 0$이다. $a \in \operatorname{Int} D$이고 $\rho(a) \ne 0$이라고 하자. $C(a, s) \subseteq \operatorname{Int} D$이고 $C(a, s)$에서 $\rho$가 $\rho(a)$와 같은 부호인 양수 $s$가 있다.

$t \in \mathbb{R}$에서 $\theta(t) = \max\{0, t\}^3$이라 하자. $\theta$는 두 번 미분가능하고 $\theta'(t) = 3\max\{0, t\}^2$, $\theta''(t) = 6\max\{0, t\}$이다. $0$에서는 $|\theta(t)| \le |t|^3$과 $|\theta'(t)| \le 3t^2$에서 $\theta'(0) = \theta''(0) = 0$이 나온다. $\theta''$은 연속이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (6)에 의해
$$
\eta(x) = \theta(s^2 - \lVert x - a \rVert^2)
$$
으로 정한 $\eta : \mathbb{R}^2 \to \mathbb{R}$는 두 번 연속미분가능하다. $\lVert x - a \rVert < s$이면 $\eta(x) > 0$이고 $\lVert x - a \rVert \ge s$이면 $\eta(x) = 0$이다. $C(a, s) \subseteq \operatorname{Int} D$이므로 $\partial D$에서 $\eta = 0$이다. 따라서 모든 실수 $\tau$에서 $u + \tau\eta \in \mathcal{C}_w$이다.
$$
\begin{gathered}
\alpha = \int_D \eta\rho, \\
\beta = \int_D \lVert \operatorname{grad} \eta \rVert^2 \ge 0
\end{gathered}
$$
이라 하자. $\eta\rho$는 $D$에서 연속이고 $0$이 아닌 값이 모두 $\rho(a)$와 같은 부호이며 $a$에서 $0$이 아니다. 그러므로 경계값이 조화함수를 정한다의 (1)을 $\eta\rho$나 $-\eta\rho$에 쓰면 $\alpha \ne 0$이다. 에너지의 전개식에 $h = \eta$, $\tau = -\alpha/(\beta + 1)$을 넣으면
$$
\begin{aligned}
&\mathfrak{J}_g(u + \tau\eta) - \mathfrak{J}_g(u) \\
&\quad = -\frac{\alpha^2}{\beta + 1} + \frac{\alpha^2\beta}{2(\beta + 1)^2} \\
&\quad = -\frac{\alpha^2(\beta + 2)}{2(\beta + 1)^2} < 0
\end{aligned}
$$
이다. 이것은 $u$가 $\mathfrak{J}_g$를 최소로 한다는 것과 어긋난다.

**3과 4의 증명.** 동치는 (1)과 (2)이고, 그런 $u$가 둘 있으면 (1)의 등호의 조건에 의해 같다. 최솟값을 주는 함수가 있으면 (2)에 의해 $\operatorname{lap} u = g$를 만족하므로, 그런 함수가 없으면 최솟값이 없다. (4)는 $g = 0$일 때의 (1)이다.
:::

## 예시와 반례

:::example[단위원판에서 경계값이 x₁² 인 경우]
$D = C(0, 1)$, $w(x) = x_1^2$, $g = 0$이라 합니다. $u(x) = \frac{1}{2}(1 + x_1^2 - x_2^2)$은 조화함수이고, 단위원에서 $x_2^2 = 1 - x_1^2$이므로 $u = w$입니다. $\operatorname{grad} w(x) = (2x_1, 0)$, $\operatorname{grad} u(x) = (x_1, -x_2)$이고 $\int_D x_1^2 = \int_D x_2^2 = \pi/4$이므로
$$
\begin{gathered}
\int_D \lVert \operatorname{grad} w \rVert^2 = \pi, \\
\int_D \lVert \operatorname{grad} u \rVert^2 = \frac{\pi}{2}
\end{gathered}
$$
입니다. 차이 $\pi/2$는 $w - u = \frac{1}{2}(x_1^2 + x_2^2 - 1)$의 그래디언트의 제곱의 적분과 같습니다. (1)이 말하는 대로입니다.
:::

:::example[정사각형 위의 푸아송 방정식]
$D$가 정사각형이고 $s_{1,1}(x) = \sin x_1\sin x_2$([[double-sine-series|정사각형 위의 이중 사인 급수]]), $w = 0$, $g = -2s_{1,1}$이라 합니다. $u = s_{1,1}$은 변에서 $0$이고 $\operatorname{lap} u = g$입니다. $\int_D s_{1,1}^2 = \pi^2/4$이고 $\int_D \lVert \operatorname{grad} s_{1,1} \rVert^2 = \pi^2/2$이므로 실수 $\alpha$에서
$$
\mathfrak{J}_g(\alpha s_{1,1}) = \frac{\pi^2}{4}(\alpha^2 - 2\alpha)
$$
입니다. 이 이차식은 $\alpha = 1$에서 가장 작습니다. (1)은 $s_{1,1}$의 배수뿐 아니라 $\mathcal{C}_0$의 모든 함수와 견주어도 $s_{1,1}$의 에너지가 가장 작다고 말합니다.
:::

:::counterexample[경계값을 정하지 않은 경우]
$g = 1$이라 하고 경계값의 조건을 빼면, 값이 $-K$인 상수함수에서 에너지는 $-K\operatorname{vol}(D)$입니다. $K$를 크게 하면 한없이 작아지므로 최솟값이 없습니다. 경계값을 정해 두면 함수를 통째로 내릴 수 없습니다.
:::

:::counterexample[아래로 유계인데 최솟값이 없는 에너지]
$D$가 정사각형이고 $w = 0$, $g = 1$이라 합니다. $v \in \mathcal{C}_0$이면 [[poincare-inequality-on-a-square|정사각형 위의 푸앵카레 부등식]]의 (2)에 의해
$$
\begin{aligned}
\mathfrak{J}_1(v) &\ge \int_D (v^2 + v) \\
&\ge -\frac{\pi^2}{4}
\end{aligned}
$$
입니다. $t^2 + t \ge -\frac{1}{4}$이기 때문입니다. 그러나 최솟값은 없습니다. $u \in \mathcal{C}_0$이 최소로 한다면 (2)에 의해 꼭짓점 $(0, 0)$에서도 $\operatorname{lap} u = 1$이어야 합니다. 그런데 $u$는 두 변 $x_2 = 0$과 $x_1 = 0$에서 $0$이므로 꼭짓점에서 $\partial_1\partial_1 u = \partial_2\partial_2 u = 0$이고 $\operatorname{lap} u = 0$입니다.
:::

## 확인 질문

:::check[경계값이 0 일 때 최솟값은 g 와 u 로 어떻게 쓰이는가?]
$w = 0$이고 $u \in \mathcal{C}_0$이 $\operatorname{lap} u = g$를 만족하면, 증명의 준비에서 $h = u$로 두어 $\int_D \lVert \operatorname{grad} u \rVert^2 = -\int_D gu$입니다. 따라서
$$
\begin{aligned}
\mathfrak{J}_g(u) &= \frac{1}{2}\int_D gu \\
&= -\frac{1}{2}\int_D \lVert \operatorname{grad} u \rVert^2
\end{aligned}
$$
이고, 이 값은 $0$ 이하입니다. 영함수의 에너지가 $0$이라는 것과 맞습니다.
:::

:::check[단위원판에서 단위원 위의 값이 x₁x₂ 인 함수의 디리클레 에너지는 얼마 이상인가?]
$u(x) = x_1x_2$는 조화함수이고 $\lVert \operatorname{grad} u(x) \rVert^2 = x_1^2 + x_2^2$이므로 $\mathfrak{J}_0(u) = \frac{1}{2} \cdot \frac{\pi}{2} = \frac{\pi}{4}$입니다. (4)에 의해 원판까지 두 번 연속미분가능하고 단위원에서 값이 $x_1x_2$인 모든 함수의 디리클레 에너지는 $\pi/4$ 이상입니다.
:::

:::check[시험함수에서 세제곱 대신 제곱을 쓰면 무엇이 모자라는가?]
$\max\{0, t\}^2$의 도함수 $2\max\{0, t\}$는 $0$에서 미분가능하지 않습니다. 그래서 $\max\{0, s^2 - \lVert x - a \rVert^2\}^2$은 $\lVert x - a \rVert = s$인 점에서 이계 편도함수를 모두 갖지는 않고, $u + \tau\eta$가 $\mathcal{C}_w$에 든다고 할 수 없습니다.
:::

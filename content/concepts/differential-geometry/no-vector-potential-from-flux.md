---
title: 유량이 0 이 아니면 벡터 퍼텐셜이 없다
title_en: Nonzero Flux Rules Out a Vector Potential
aliases: [벡터 퍼텐셜이 없는 벡터장, 구면의 유량과 벡터 퍼텐셜, 역제곱 꼴 벡터장의 유량, obstruction to a vector potential, closed but not exact 2-form]
kind: theorem
field: differential-geometry
msc: ["26B20", "58A10"]
level: undergrad
summary: "경계가 없는 곡면을 지나는 유량이 0 이 아닌 벡터장은 벡터 퍼텐셜을 갖지 않는다는 것을 스토크스 정리로 증명한다. 원점을 뺀 공간에서 위치 벡터를 길이의 세제곱으로 나눈 벡터장은 발산이 0 이지만 모든 구면을 지나는 유량이 4π 이므로 벡터 퍼텐셜이 없다."
requires: [norm-in-inner-product-space, euclidean-metric-on-rn, chain-of-cubes, boundary-of-a-cube, flux-through-a-surface, vector-potential, areas-of-closed-surfaces, open-set-in-metric-space, real-power, closed-and-exact-forms, star-shaped-open-set-in-rn, vector-fields-and-forms, stokes-theorem, rules-for-k-times-continuously-differentiable-maps, real-number-arithmetic, order-properties-of-reals, partial-derivative, k-times-continuously-differentiable]
proof: full
sources:
  - ref: sadun-differential-forms
    loc: "2. Stokes' Theorem, 2절 뒤의 Exercise 8 (p.16); 5. de Rham Cohomology, 3절 Integration over a fiber and the Poincare Lemma, Exercise 3, Exercise 4 (p.37)"
    checked: original
    note: "Exercise 8 은 원점을 뺀 공간에서 (x dy∧dz − y dx∧dz + z dx∧dy)/(x² + y² + z²)^{3/2} 이 닫힌 형식이지만 완전 형식이 아님을 보이게 한다. (3)의 유량 형식이 이 형식이고, (i)–(iii)이 그 풀이이다. 5장의 Exercise 3 은 ℝ³ 전체에서는 발산이 0 인 것과 컬로 쓸 수 있는 것이 동치임을 보이게 하고, Exercise 4 는 3차원 원환면에서 발산이 0 이지만 컬이 아닌 벡터장을 만들게 한다. (3)은 원점을 뺀 공간에서 그 동치가 깨지는 경우이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{R}^3$에는 노름 $\lVert \cdot \rVert$([[norm-in-inner-product-space|내적공간의 노름]])와 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. 두 번 연속미분가능한 $2$-입방체 사슬, 그 상과 "적분이 같다"는 [[chain-of-cubes|입방체 사슬]], 경계는 [[boundary-of-a-cube|입방체의 경계]], 유량은 [[flux-through-a-surface|벡터장의 유량]], 벡터 퍼텐셜은 [[vector-potential|벡터 퍼텐셜]]의 것이다. 벡터 퍼텐셜은 연속미분가능한 벡터장 $G$로서 $\operatorname{curl} G$가 주어진 벡터장인 것이다. 구면 입방체 $s_{0,r}$은 [[areas-of-closed-surfaces|구면과 원환면의 넓이]]의 것이고, 첨자 $0$은 $0_{\mathbb{R}^3}$이다. $U$는 $\mathbb{R}^3$의 열린집합([[open-set-in-metric-space]])이고 $F$는 $U$ 위의 벡터장(연속인 사상)이다.

1. (퍼텐셜이 있으면 유량이 $0$이다) $F$가 $U$ 위의 벡터 퍼텐셜을 가지면, 상이 $U$에 포함되고 $\partial A$와 빈 사슬의 적분이 같은 두 번 연속미분가능한 모든 $2$-입방체 사슬 $A$에서
   $$
   \int_A {\operatorname{fl}_F} = 0
   $$
   이다.
2. (유량이 $0$이 아니면 퍼텐셜이 없다) $A$가 (1)과 같은 사슬이고 $\int_A {\operatorname{fl}_F} \ne 0$이면, $A$의 상을 포함하고 $U$에 포함되는 어떤 열린집합 $V$에서도 $F|_V$는 벡터 퍼텐셜을 갖지 않는다. 특히 $s_{p,r}$의 상이 $U$에 포함되고 $F$가 $s_{p,r}$를 지나는 유량이 $0$이 아니면 $A = s_{p,r}$로 이것을 쓸 수 있다.
3. (한 점을 뺀 공간의 예) $U_* = \mathbb{R}^3 - \{0_{\mathbb{R}^3}\}$이고 $x \in U_*$에서
   $$
   E(x) = \lVert x \rVert^{-3}x
   $$
   라 하자. $\lVert x \rVert^{-3}$은 [[real-power|양수의 실수 거듭제곱]]이다. 글자 $U_*$와 $E$는 이 항목 안의 이름이다.
   - (i) $E$는 연속미분가능하고 $U_*$에서 $\operatorname{div} E = 0$이다. 따라서 ${\operatorname{fl}_E}$는 $U_*$ 위의 닫힌 형식([[closed-and-exact-forms|닫힌 형식과 완전 형식]])이다.
   - (ii) 모든 $r > 0$에서 $E$가 $s_{0,r}$를 지나는 유량은 $4\pi$이다.
   - (iii) $V \subseteq U_*$가 열린집합이고 어떤 $r > 0$에서 구면 $\{x \in \mathbb{R}^3 : \lVert x \rVert = r\}$이 $V$의 부분집합이면, $E|_V$는 벡터 퍼텐셜을 갖지 않고 ${\operatorname{fl}_E}|_V$는 $V$ 위의 완전 형식이 아니다. 특히 $V = U_*$가 그렇다.
   - (iv) $V \subseteq U_*$가 별 모양 열린집합([[star-shaped-open-set-in-rn|ℝⁿ 의 별 모양 열린집합]])이면 $E|_V$는 벡터 퍼텐셜을 갖는다.

따라서 벡터 퍼텐셜의 (3)에서 별 모양이라는 가정을 빼면 결론이 거짓이 된다. $U_*$에서 $E$는 발산이 $0$이지만 벡터 퍼텐셜이 없다.
:::

:::english
Let $U \subseteq \mathbb{R}^3$ be open and $F$ a (continuous) vector field on $U$. A vector potential of $F$ is a continuously differentiable vector field $G$ with $\operatorname{curl} G = F$.

1. (A potential forces zero flux) If $F$ has a vector potential on $U$, then $\int_A {\operatorname{fl}_F} = 0$ for every twice continuously differentiable chain $A$ of $2$-cubes with image in $U$ such that $\partial A$ and the empty chain have the same integrals.
2. (Nonzero flux excludes a potential) If $A$ is a chain as in (1) and $\int_A {\operatorname{fl}_F} \ne 0$, then $F|_V$ has no vector potential on any open set $V \subseteq U$ containing the image of $A$. In particular this applies to $A = s_{p,r}$ if the image of $s_{p,r}$ is contained in $U$ and the flux of $F$ through $s_{p,r}$ is not $0$.
3. (An example on space without a point) Let $U_* = \mathbb{R}^3 - \{0\}$ and $E(x) = \lVert x \rVert^{-3}x$ for $x \in U_*$. (i) $E$ is continuously differentiable and $\operatorname{div} E = 0$ on $U_*$; hence ${\operatorname{fl}_E}$ is a closed form on $U_*$. (ii) For every $r > 0$ the flux of $E$ through $s_{0,r}$ is $4\pi$. (iii) If $V \subseteq U_*$ is open and contains the sphere $\{x : \lVert x \rVert = r\}$ for some $r > 0$, then $E|_V$ has no vector potential and ${\operatorname{fl}_E}|_V$ is not exact on $V$. In particular this holds for $V = U_*$. (iv) If $V \subseteq U_*$ is a star-shaped open set, then $E|_V$ has a vector potential.

Hence the conclusion of (3) of the item on vector potentials fails without the assumption that the set is star-shaped: on $U_*$ the field $E$ has divergence $0$ but no vector potential.
:::

## 직관

평면에서는 닫힌 곡선을 한 바퀴 도는 선적분이 $0$이 아니면 퍼텐셜이 없었습니다. 공간에서 벡터 퍼텐셜에 대해 같은 일을 하는 것은 닫힌 곡면을 지나는 유량입니다. 벡터장이 어떤 $G$의 컬이라면 그 유량은 곡면의 가장자리에서 $G$를 선적분한 값인데, 구면에는 가장자리가 없으니 $0$이어야 합니다.

$E$는 원점에서 사방으로 고르게 뿜어 나오는 흐름입니다. 크기가 거리의 제곱에 반비례하고 구면의 넓이는 거리의 제곱에 비례하므로, 어느 구면을 지나는 양도 같습니다. 원점 말고는 새로 생기거나 없어지는 곳이 없어서 발산은 $0$입니다. 원점은 정의역에 없으므로 $\operatorname{div} E = 0$이라는 조건은 원점에서 뿜어 나온다는 사실을 보지 못하지만, 원점을 둘러싼 구면의 유량은 봅니다.

별 모양 열린집합에는 원점을 둘러싼 구면이 들어갈 수 없습니다. 구면이 별 모양 집합에 들어 있으면 그 안쪽의 점도 기준점에서 구면의 점까지 그은 선분 위에 놓이기 때문입니다. 그래서 (iii)과 (iv)는 서로 어긋나지 않습니다.

## 증명

:::idea
$F = \operatorname{curl} G$이면 $F$의 유량은 $d({\operatorname{wk}_G})$의 적분이다. 스토크스 정리를 쓴다. $E$의 유량은 구면 위에서 피적분함수가 상수라 바로 나온다.
:::

:::hint
- $G$는 한 번만 연속미분가능하다. 스토크스 정리의 $\omega$에는 몇 번 연속미분가능한 형식을 넣을 수 있는가?
- 구면 위에서 $\langle E(x), x \rangle$는 얼마인가?
:::

:::proof
**1의 증명.** $G$가 $U$ 위의 $F$의 벡터 퍼텐셜이라 하자. 벡터 퍼텐셜의 (1)의 (i)에 의해 ${\operatorname{fl}_F} = d({\operatorname{wk}_G})$이고, ${\operatorname{wk}_G}$는 연속미분가능한 $1$-형식이다([[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 (1)의 (ii)). [[stokes-theorem|스토크스 정리]]의 (3)의 (ii)에 의해 $\int_A d({\operatorname{wk}_G}) = 0$이다. $F$가 연속미분가능할 필요도, $G$가 두 번 연속미분가능할 필요도 없다.

**2의 증명.** $V$ 위의 벡터장 $F|_V$가 $A$를 지나는 유량은 $\int_A {\operatorname{fl}_F}$와 같다([[chain-of-cubes|입방체 사슬]]의 (1)의 (iii)). $F|_V$가 벡터 퍼텐셜을 가지면 (1)을 $V$에 쓰면 그 유량이 $0$이 되어 모순이다. $s_{p,r}$는 두 번 연속미분가능하고 공의 입방체의 첫째 끝 면과 같으므로(벡터장의 유량의 (6)의 (i)) 입방체의 경계의 (7)의 (v)에 의해 그 경계와 빈 사슬의 적분이 같다.

**3의 증명.** (i) $\sigma(x) = x_1^2 + x_2^2 + x_3^2$은 $U_*$에서 연속미분가능하고 값이 양수이다. $\lVert x \rVert = \sigma(x)^{1/2}$이므로 양수의 실수 거듭제곱의 (3)과 (4)의 (iii)에 의해 $\lVert x \rVert^{-3} = \sigma(x)^{-3/2}$이다. $v > 0$에서의 값이 $v^{-3/2}$인 함수는 도함수가 $-\frac{3}{2}v^{-5/2}$이고 연속미분가능하다(같은 항목의 (7)의 (ii)). 따라서 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (6)과 (2)에 의해 $E$의 성분 $E_i(x) = \sigma(x)^{-3/2}x_i$는 연속미분가능하고
$$
\begin{aligned}
&\partial_iE_i(x) \\
&\ = \sigma(x)^{-3/2} - 3x_i^2\,\sigma(x)^{-5/2}
\end{aligned}
$$
이다. $i = 1, 2, 3$에서 더하면 $3\sigma(x)^{-3/2} - 3\sigma(x)\,\sigma(x)^{-5/2} = 0$이다. 닫힌 형식과 완전 형식의 (7)에 의해 ${\operatorname{fl}_E}$는 닫힌 형식이다.

(ii) 구면 $\lVert x \rVert = r$ 위에서 $\langle E(x), x \rangle = r^{-3} \cdot r^2 = r^{-1}$이다. 벡터장의 유량의 (6)의 (i)과 구면과 원환면의 넓이의 (4)의 (i)에 의해 유량은
$$
\frac{1}{r} \cdot \frac{1}{r} \cdot 4\pi r^2 = 4\pi
$$
이다.

(iii) (ii)와 (2)에서 나온다. ${\operatorname{fl}_E}|_V = {\operatorname{fl}_{E|_V}}$가 완전 형식이 아니라는 것은 벡터 퍼텐셜의 (1)의 (ii)이다.

(iv) $E|_V$는 연속미분가능하고 발산이 $0$이므로 벡터 퍼텐셜의 (3)의 (i)에서 나온다.
:::

## 예시와 반례

:::example[반직선을 뺀 공간에서의 벡터 퍼텐셜]
$V = \mathbb{R}^3 - \{(0, 0, a) : a \le 0\}$은 $(0, 0, 1)$에 대해 별 모양인 열린집합이므로 (3)의 (iv)에 의해 $E|_V$는 벡터 퍼텐셜을 갖습니다. 식으로 하나를 적을 수도 있습니다. $V$에서 $\lVert x \rVert + x_3 > 0$이므로
$$
G(x) = \frac{1}{\lVert x \rVert(\lVert x \rVert + x_3)}(-x_2, x_1, 0)
$$
이 정의되고, 미분해 보면 $\operatorname{curl} G = E|_V$입니다. $x_3$축의 음의 쪽으로 다가가면 $\lVert G(x) \rVert$가 한없이 커져서 $G$를 연속으로 $U_*$ 전체로 넓힐 수 없습니다. (iii)은 다른 $G$를 골라도 이런 자리를 피할 수 없다고 말합니다.
:::

:::counterexample[원점을 중심으로 하는 모든 구면의 유량이 0 인데 벡터 퍼텐셜이 없는 벡터장]
(2)의 사슬 몇 개에서 유량이 $0$이라고 해서 벡터 퍼텐셜이 있다고 말할 수는 없습니다. $\mathbb{R}^3$에서 $F(x) = (x_1^2, 0, 0)$은 모든 $r > 0$에서 $s_{0,r}$를 지나는 유량이 $r^{-1}\int_{s_{0,r}} x_1^3\,dA = 0$입니다. 구면의 두 점 $x$와 $(-x_1, x_2, x_3)$에서 값이 서로 지워지기 때문입니다. 그러나 $F$는 $\mathbb{R}^3$ 위의 벡터 퍼텐셜을 갖지 않습니다. 중심을 $p = (1, 0, 0)$으로 옮긴 $s_{p,1}$에서는 $x = p + y$로 쓸 때 유량이
$$
\begin{aligned}
&\int_{s_{0,1}} (1 + y_1)^2y_1\,dA \\
&\quad = 2\int_{s_{0,1}} y_1^2\,dA > 0
\end{aligned}
$$
이라 (2)를 쓸 수 있습니다.
:::

## 확인 질문

:::check[(3)의 (iv)의 V 에는 왜 원점을 중심으로 하는 구면이 들어갈 수 없는가?]
$V$가 $p$에 대해 별 모양이고 구면 $\lVert x \rVert = r$을 포함한다고 합시다. $p \ne 0$이므로 $x = -r\lVert p \rVert^{-1}p$는 구면의 점이고, $p$에서 $x$까지의 선분은 원점을 지납니다. 그러면 원점이 $V$에 들어 $V \subseteq U_*$와 어긋납니다.
:::

:::check[(1)의 증명에서 div(curl G) = 0 을 쓰면 안 되는가?]
쓸 수 없습니다. $G$는 연속미분가능하기만 하므로 $\operatorname{curl} G = F$가 미분가능한지 알 수 없고, 그러면 $\operatorname{div} F$라는 말이 뜻을 갖지 못합니다. 게다가 $\operatorname{div} F = 0$을 알아도 구면의 안쪽이 $U$에 들지 않으면 유량이 $0$이라는 결론이 나오지 않습니다. (3)의 $E$가 그런 경우입니다.
:::

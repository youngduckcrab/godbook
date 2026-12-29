---
title: 두 반공간 사이에 낀 공의 부피
title_en: Volume of a Ball between Two Half-Spaces
aliases: [초평면 두 개로 자른 공의 부피, 반공간과 공의 교집합의 부피, 부호가 갈리는 부분의 부피, volume of a lune in a ball, random hyperplane, sign disagreement volume]
kind: theorem
field: convex-geometry
msc: ["52A20", "28A75"]
level: undergrad
summary: "ℝⁿ 의 단위공 B 에서 ⟨x, a⟩ ≥ 0 이고 ⟨x, b⟩ < 0 인 점들의 부피는, 두 단위벡터 a, b 사이의 각이 θ 일 때 B 의 부피의 θ/(2π) 배이다. 두 내적의 부호가 갈리는 점들의 부피는 θ/π 배이다. 부피가 각만의 함수이고 각에 대하여 더해진다는 것을 보이고, 각을 q 등분해 유리수 배에서 값을 정한 뒤 단조성으로 마친다. 단위벡터 여러 개의 부호로 공을 나눈 조각들의 부피로도 적는다."
requires: [set, subset, set-operations, function, real-number-arithmetic, real-order-axioms, absolute-value, square-root-exists, finite-sum-of-reals, sum-over-a-finite-set, mathematical-induction, archimedean-property, floor-function, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, euclidean-metric-on-rn, open-ball, boundary, continuous-map, continuity-of-maps-into-rn, linear-map, orthonormal-list, orthonormal-basis, orthonormal-basis-exists, orthogonal-map, orthogonal-matrix, standard-basis, half-space, closed-box-in-rn, set-of-content-zero, jordan-measurable-set, jordan-measurable-set-operations, graph-of-integrable-function-has-content-zero, volume-under-linear-map, rn-identifications-and-concatenation, cosine-and-sine, trigonometric-addition-formulas, definition-of-pi, inverse-cosine]
proof: full
sources:
  - ref: bubeck-convex-optimization
    loc: "6.6 Convex relaxation and randomized rounding, Lemma 6.12 와 증명, pp.345–346"
    checked: original
    note: "출처 Lemma 6.12 는 대각성분이 1 인 공분산 Σ 의 정규분포를 따르는 벡터 ξ 의 부호 ζ 에 대하여 ζ_iζ_j 의 기댓값이 (2/π)arcsin(Σ_ij) 라는 것이다. arcsin 과 arccos 의 관계로 고쳐 쓰면 (4)의 (ii)의 오른쪽과 같은 수이다. 출처의 증명은 ξ 를 단위벡터 V_i 와 표준정규벡터의 내적으로 쓰고, V_i 와의 내적이 0 이상일 때 V_j 와의 내적이 음수일 조건부확률이 arccos(V_iᵀV_j)/π 라는 것을 'a quick picture shows' 라고 적고 계산은 싣지 않는다. 그 자리에서 정규분포를 노름으로 나누면 구면에 고르게 퍼진다는 것을 쓴다. 이 항목은 정규분포 대신 단위공의 조르당 부피로 적고, 그 조건부확률에 해당하는 (2)를 증명한다. (1)–(4)의 증명은 출처의 것이 아니다."
  - ref: khademi-azarshab-duality-zoo
    loc: "10.2 The Shor relaxation, Property 10.8 뒤의 문단, p.37"
    checked: original
    note: "출처는 원점을 지나는 무작위 초평면이 각이 θ 인 변을 가를 확률이 θ/π 라고 증명 없이 적는다. (3)이 그것을 부피의 비율로 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]], [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 조르당 가측과 부피 $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]], 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]]의 것이고, $\arccos$는 [[inverse-cosine|아크코사인]], $\pi$는 [[definition-of-pi|원주율]]의 것이다. $B = \{x \in \mathbb{R}^n : \lVert x \rVert \le 1\}$을 [[open-ball|닫힌 단위공]]이라 하자.

$a, b \in \mathbb{R}^n$이 단위벡터이면 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $-1 \le \langle a, b \rangle \le 1$이다. $\theta = \arccos \langle a, b \rangle$로 두면 $0 \le \theta \le \pi$이다. 또
$$
\begin{aligned}
W(a, b) = \{&x \in B : \\
&\langle x, a \rangle \ge 0,\ \langle x, b \rangle < 0\}
\end{aligned}
$$
로 쓴다. 다음이 성립한다.

1. (가측) $B$는 조르당 가측이고 $\operatorname{vol}(B) > 0$이다. $c \in \mathbb{R}^n$이 단위벡터이면 $\{x \in B : \langle x, c \rangle = 0\}$은 부피가 $0$이고, $\{x \in B : \langle x, c \rangle \ge 0\}$과 $\{x \in B : \langle x, c \rangle < 0\}$은 조르당 가측이며 부피가 각각 $\dfrac{1}{2}\operatorname{vol}(B)$이다.
2. (두 반공간 사이의 부피) $W(a, b)$는 조르당 가측이고
   $$
   \operatorname{vol}(W(a, b)) = \frac{\theta}{2\pi}\operatorname{vol}(B)
   $$
   이다.
3. (부호가 갈리는 부분) $\langle x, a \rangle \ge 0$과 $\langle x, b \rangle \ge 0$ 가운데 정확히 하나만 성립하는 $x \in B$ 전체의 집합은 조르당 가측이고, 그 부피는 $\dfrac{\theta}{\pi}\operatorname{vol}(B)$이다.
4. (여러 벡터의 부호로 나눈 조각) 실수 $t$에 대하여 $t \ge 0$이면 $\sigma(t) = 1$, $t < 0$이면 $\sigma(t) = -1$로 둔다. $m$이 자연수이고 $u_1, \dots, u_m$이 $\mathbb{R}^n$의 단위벡터의 열이라 하자. 각 항이 $1$이거나 $-1$인 길이 $m$인 열 전체의 집합을 $\{1, -1\}^m$으로 쓰고, $\varepsilon \in \{1, -1\}^m$마다
   $$
   \begin{aligned}
   B_\varepsilon = \{&x \in B : \text{모든 } i \text{에서} \\
   &\sigma(\langle x, u_i \rangle) = \varepsilon_i\}
   \end{aligned}
   $$
   라 하자.
   - (i) $B_\varepsilon$들은 조르당 가측이고 둘씩 서로소이며 합집합이 $B$이다. 따라서 $p_\varepsilon = \dfrac{\operatorname{vol}(B_\varepsilon)}{\operatorname{vol}(B)}$로 두면 $p_\varepsilon \ge 0$이고 $\sum_{\varepsilon \in \{1, -1\}^m} p_\varepsilon = 1$이다.
   - (ii) 모든 $i, j \in \{1, \dots, m\}$에서
     $$
     \begin{aligned}
     &\sum_{\varepsilon \in \{1, -1\}^m} p_\varepsilon\,\varepsilon_i\varepsilon_j \\
     &\quad = 1 - \frac{2}{\pi}\arccos \langle u_i, u_j \rangle
     \end{aligned}
     $$
     이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product, its norm and the euclidean metric. Jordan measurability, the volume $\operatorname{vol}$ and sets of content zero are as in their entries, $\arccos$ is as in the entry on the arccosine, and $\pi$ is as in the entry on that number. Let $B = \{x \in \mathbb{R}^n : \lVert x \rVert \le 1\}$ be the closed unit ball.

If $a, b \in \mathbb{R}^n$ are unit vectors, then $-1 \le \langle a, b \rangle \le 1$ by the Cauchy–Schwarz inequality. Put $\theta = \arccos \langle a, b \rangle$, so that $0 \le \theta \le \pi$. Also write
$$
\begin{aligned}
W(a, b) = \{&x \in B : \\
&\langle x, a \rangle \ge 0,\ \langle x, b \rangle < 0\}.
\end{aligned}
$$
The following hold.

1. (Measurability) $B$ is Jordan measurable and $\operatorname{vol}(B) > 0$. If $c \in \mathbb{R}^n$ is a unit vector, then $\{x \in B : \langle x, c \rangle = 0\}$ has content zero, and $\{x \in B : \langle x, c \rangle \ge 0\}$ and $\{x \in B : \langle x, c \rangle < 0\}$ are Jordan measurable, each of volume $\dfrac{1}{2}\operatorname{vol}(B)$.
2. (Volume between two half-spaces) $W(a, b)$ is Jordan measurable and
   $$
   \operatorname{vol}(W(a, b)) = \frac{\theta}{2\pi}\operatorname{vol}(B).
   $$
3. (Where the signs disagree) The set of all $x \in B$ for which exactly one of $\langle x, a \rangle \ge 0$ and $\langle x, b \rangle \ge 0$ holds is Jordan measurable, and its volume is $\dfrac{\theta}{\pi}\operatorname{vol}(B)$.
4. (Pieces given by the signs of several vectors) For a real number $t$ put $\sigma(t) = 1$ if $t \ge 0$ and $\sigma(t) = -1$ if $t < 0$. Let $m$ be a natural number and let $u_1, \dots, u_m$ be a sequence of unit vectors of $\mathbb{R}^n$. Write $\{1, -1\}^m$ for the set of all sequences of length $m$ whose terms are $1$ or $-1$, and for each $\varepsilon \in \{1, -1\}^m$ let
   $$
   \begin{aligned}
   B_\varepsilon = \{&x \in B : \sigma(\langle x, u_i \rangle) = \varepsilon_i \\
   &\text{for all } i\}.
   \end{aligned}
   $$
   - (i) The sets $B_\varepsilon$ are Jordan measurable and pairwise disjoint, and their union is $B$. Hence, with $p_\varepsilon = \dfrac{\operatorname{vol}(B_\varepsilon)}{\operatorname{vol}(B)}$, we have $p_\varepsilon \ge 0$ and $\sum_{\varepsilon \in \{1, -1\}^m} p_\varepsilon = 1$.
   - (ii) For all $i, j \in \{1, \dots, m\}$,
     $$
     \begin{aligned}
     &\sum_{\varepsilon \in \{1, -1\}^m} p_\varepsilon\,\varepsilon_i\varepsilon_j \\
     &\quad = 1 - \frac{2}{\pi}\arccos \langle u_i, u_j \rangle.
     \end{aligned}
     $$
:::

## 직관

원판을 피자라고 생각해 봅시다. 중심을 지나는 직선 하나로 자르면 두 쪽이 같습니다. 직선을 하나 더 그어 두 직선 사이의 각이 $\theta$가 되면, 두 직선 사이에 낀 조각은 한 바퀴 $2\pi$ 가운데 $\theta$만큼의 몫입니다. 정리는 차원이 높아져도 이 비율이 그대로라고 말합니다. 단위공을 두 초평면으로 자를 때 문제가 되는 방향은 $a$와 $b$가 놓인 평면뿐이고, 나머지 방향으로는 모든 조각이 똑같이 뻗어 있기 때문입니다.

증명은 적분을 계산하지 않습니다. 공은 돌려도 그대로이므로 조각의 부피는 각만으로 정해집니다. 각이 $s$인 조각과 $t$인 조각을 이어 붙이면 각이 $s + t$인 조각이 됩니다. 이 두 가지만으로 각을 $q$등분한 조각의 부피가 $\dfrac{1}{q}$배라는 것이 나오고, 나머지 각은 그 사이에 끼입니다.

(4)는 이 비율을 확률처럼 읽은 것입니다. 단위공에서 점 $x$를 고르게 하나 고르고 $\langle x, u_i \rangle$의 부호를 $i$에 붙입니다. 그러면 $u_i$와 $u_j$의 부호가 다를 몫은 두 벡터 사이의 각을 $\pi$로 나눈 수입니다. 가까운 벡터끼리는 같은 부호를 받기 쉽고, 반대쪽을 보는 벡터끼리는 다른 부호를 받기 쉽습니다.

## 증명

:::idea
직교행렬은 부피를 바꾸지 않으므로 $W(a, b)$의 부피는 각 $\theta$만의 함수 $w(\theta)$이다. $w$는 $0$ 이상이고, 각을 이어 붙이면 더해지며, $w(\pi) = \dfrac{1}{2}\operatorname{vol}(B)$이다. 그래서 $w\bigl(\tfrac{k\pi}{q}\bigr) = \tfrac{k}{q}w(\pi)$이고, 단조성으로 모든 $\theta$에서 $w(\theta) = \tfrac{\theta}{\pi}w(\pi)$를 얻는다.
:::

:::hint
단위구면은 연속함수 두 개의 그래프로 덮입니다. 이것으로 $B$의 경계의 부피가 $0$임을 보입니다.
:::

:::hint
한 평면 위에서 각이 $0$, $s$, $s + t$인 세 단위벡터 $a$, $b$, $c$를 잡으면 $\sin(s + t)\,b = \sin t\,a + \sin s\,c$입니다. $\langle x, a \rangle$, $\langle x, b \rangle$, $\langle x, c \rangle$의 부호를 이 식으로 견주어 봅니다.
:::

:::hint
모든 자연수 $q$에서 $|u - v| \le \dfrac{M}{q}$이면 $u = v$입니다.
:::

:::proof
**(1)의 증명.** $\Sigma = \{x \in \mathbb{R}^n : \lVert x \rVert = 1\}$이 부피가 $0$임을 먼저 보인다. $n = 1$이면 $\Sigma$는 원소가 둘인 유한집합이므로 부피가 $0$인 집합의 (1)의 (iii)에 의해 그렇다. $n \ge 2$이면 $R = \{y \in \mathbb{R}^{n-1} : \text{모든 } k \text{에서 } |y_k| \le 1\}$은 비퇴화 [[closed-box-in-rn|닫힌 상자]]이다. $y \in R$에서 $g(y) = \sqrt{\max\{0,\ 1 - \lVert y \rVert^2\}}$으로 두자. $0$ 이상인 실수 $u$, $v$에서 $|\sqrt{u} - \sqrt{v}|^2 \le |\sqrt{u} - \sqrt{v}|(\sqrt{u} + \sqrt{v}) = |u - v|$이고, 실수 $u$, $v$에서 $|\max\{0, u\} - \max\{0, v\}| \le |u - v|$이므로
$$
|g(y) - g(z)|^2 \le \bigl|\lVert y \rVert^2 - \lVert z \rVert^2\bigr|
$$
이다. [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)와 (2)에 의해 $y$에서의 값이 $\lVert y \rVert^2$인 함수가 연속이므로 $g$는 연속이고, $-g$도 연속이다. $x \in \Sigma$를 $y \in \mathbb{R}^{n-1}$과 실수 $t$로 [[rn-identifications-and-concatenation|이어 붙인 벡터]] $x = y \frown te_1$로 쓰면 $\lVert y \rVert^2 + t^2 = 1$이므로 $y \in R$이고 $t$는 $g(y)$이거나 $-g(y)$이다. 곧 $\Sigma$는 $g$와 $-g$의 그래프의 합집합에 포함된다. [[graph-of-integrable-function-has-content-zero|적분가능한 함수의 그래프는 부피가 0]]의 (2)에 의해 두 그래프는 부피가 $0$이고, 부피가 $0$인 집합의 (2)와 (1)에 의해 $\Sigma$는 부피가 $0$이다.

노름은 연속이므로 $\{x : \lVert x \rVert < 1\}$은 $B$에 포함되는 열린집합이고 $\{x : \lVert x \rVert > 1\}$은 $B$와 만나지 않는 열린집합이다. 따라서 [[boundary|경계]]의 (2)에 의해 $\partial B \subseteq \Sigma$이고, $B$는 유계이므로 조르당 가측 집합과 부피의 (5)에 의해 조르당 가측이다. 모든 $k$에서 $|x_k| \le \dfrac{1}{n}$인 $x$ 전체는 비퇴화 닫힌 상자이고, $\lVert x \rVert^2 \le n \cdot \dfrac{1}{n^2} \le 1$이므로 $B$에 포함된다. 같은 항목의 (4)와 (6)에 의해 $\operatorname{vol}(B) > 0$이다.

$c$가 단위벡터라 하자. $x$에서의 값이 $x - \langle x, c \rangle c$인 함수 $T : \mathbb{R}^n \to \mathbb{R}^n$은 [[linear-map|선형사상]]이고 $Tc = 0_{\mathbb{R}^n}$이므로 가역이 아니다. [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (3)의 (iii)에 의해 $T(B)$는 부피가 $0$이다. $\langle x, c \rangle = 0$인 $x \in B$는 $x = Tx \in T(B)$이므로 $E_c = \{x \in B : \langle x, c \rangle = 0\}$은 부피가 $0$이다.

$H_c = \{x \in B : \langle x, c \rangle \ge 0\}$은 유계이다. $x \in \partial H_c$라 하자. $\lVert x \rVert \le 1$이다. $\lVert x \rVert > 1$이면 $H_c$와 만나지 않는 근방이 있기 때문이다. $\lVert x \rVert < 1$이고 $\langle x, c \rangle > 0$이면 $\{y : \lVert y \rVert < 1,\ \langle y, c \rangle > 0\}$은 $H_c$에 포함되는 $x$의 근방이고, $\lVert x \rVert < 1$이고 $\langle x, c \rangle < 0$이면 $\{y : \langle y, c \rangle < 0\}$은 $H_c$와 만나지 않는 $x$의 근방이므로, 둘 다 $x \in \partial H_c$에 어긋난다. 따라서 $\partial H_c \subseteq \Sigma \cup E_c$이고, $H_c$는 조르당 가측이다. [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (2)에 의해 $H_c' = B - H_c = \{x \in B : \langle x, c \rangle < 0\}$도 조르당 가측이다.

$x$에서의 값이 $-x$인 선형사상은 행렬이 $-I_n$이고 행렬식이 $1$이거나 $-1$이므로 부피를 바꾸지 않고, $H_c'$을 $\{x \in B : \langle x, c \rangle > 0\} = H_c - E_c$로 옮긴다. 조르당 가측 집합의 연산의 (6)에 의해 $\operatorname{vol}(H_c') = \operatorname{vol}(H_c - E_c) = \operatorname{vol}(H_c)$이다. $H_c$와 $H_c'$은 서로소이고 합집합이 $B$이므로 같은 항목의 (3)에 의해 두 부피의 합은 $\operatorname{vol}(B)$이고, 둘은 각각 $\dfrac{1}{2}\operatorname{vol}(B)$이다.

**(2)의 증명.** $W(a, b) = H_a \cap H_b'$이므로 (1)과 조르당 가측 집합의 연산의 (2)에 의해 $W(a, b)$는 조르당 가측이다. $V = \operatorname{vol}(B)$로 쓴다.

*양 끝의 각.* $\theta = 0$이면 $\langle a, b \rangle = 1$이고 $\lVert a - b \rVert^2 = 2 - 2\langle a, b \rangle = 0$이므로 $a = b$이고 $W(a, b) = \emptyset$이다. $\theta = \pi$이면 $\langle a, b \rangle = -1$이고 $\lVert a + b \rVert^2 = 0$이므로 $b = -a$이고, $W(a, b) = \{x \in B : \langle x, a \rangle > 0\} = H_a - E_a$의 부피는 (1)에 의해 $\dfrac{1}{2}V$이다. 두 경우에 (2)의 식이 성립한다. $n = 1$이면 $\langle a, b \rangle$는 $1$이거나 $-1$이므로 여기서 끝난다. 아래에서 $n \ge 2$라 하자.

*각만의 함수.* $T : \mathbb{R}^n \to \mathbb{R}^n$이 [[orthogonal-map|직교사상]]이면 $T$는 단사이고 [[orthogonal-matrix|직교행렬]]의 (2)와 (5)에 의해 행렬식이 $1$이거나 $-1$인 가역 선형사상이다. $T(B) = B$이고 $\langle Tx, Ta \rangle = \langle x, a \rangle$이므로 $T(W(a, b)) = W(Ta, Tb)$이고, 선형사상이 바꾸는 부피의 (3)에 의해 $\operatorname{vol}(W(Ta, Tb)) = \operatorname{vol}(W(a, b))$이다.

[[standard-basis|표준기저]]의 $e_1$, $e_2$로 $p(r) = \cos r\, e_1 + \sin r\, e_2$라 하자. $r, r'$이 실수이면 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)에 의해 $\langle p(r), p(r') \rangle = \cos(r' - r)$이고, 특히 $p(r)$은 단위벡터이다. $0 \le r \le \pi$에서 $w(r) = \operatorname{vol}(W(e_1, p(r)))$로 둔다. $a$, $b$가 단위벡터이고 $\theta = \arccos \langle a, b \rangle$이면
$$
\operatorname{vol}(W(a, b)) = w(\theta)
$$
임을 보인다. $a$와 직교하는 단위벡터 $c$로 $b = \cos \theta\, a + \sin \theta\, c$라 쓸 수 있다. $0 < \theta < \pi$이면 $\sin \theta > 0$이고 $c = (\sin \theta)^{-1}(b - \cos \theta\, a)$로 두면 된다. $\langle b - \cos \theta\, a,\ a \rangle = \cos \theta - \cos \theta = 0$이고
$$
\begin{aligned}
&\lVert b - \cos \theta\, a \rVert^2 \\
&\quad = 1 - 2(\cos \theta)^2 + (\cos \theta)^2 \\
&\quad = (\sin \theta)^2
\end{aligned}
$$
이기 때문이다. $\theta$가 $0$이나 $\pi$이면 앞에서 본 대로 $b = \cos \theta\, a$이고 $\sin \theta = 0$이므로, $a$와 직교하는 아무 단위벡터 $c$나 된다. 그런 $c$는 [[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (2)로 $a$를 정규직교 기저로 늘리면 $n \ge 2$이므로 있다. 이제 정규직교 열 $a$, $c$를 같은 정리로 $\mathbb{R}^n$의 정규직교 기저로 늘린다. 직교사상의 (7)에 의해 표준기저의 각 항을 이 기저의 같은 번째 항으로 보내는 직교사상 $T$가 있고, $Te_1 = a$, $Tp(\theta) = \cos \theta\, a + \sin \theta\, c = b$이다. 따라서 $\operatorname{vol}(W(a, b)) = \operatorname{vol}(W(e_1, p(\theta))) = w(\theta)$이다.

*이어 붙이기.* $s > 0$, $t > 0$이고 $s + t \le \pi$이면
$$
w(s + t) = w(s) + w(t)
$$
임을 보인다. $a = p(0) = e_1$, $b = p(s)$, $c = p(s + t)$로 두자. $\langle a, b \rangle = \cos s$, $\langle b, c \rangle = \cos t$, $\langle a, c \rangle = \cos(s + t)$이고 $s$, $t$, $s + t$가 모두 $[0, \pi]$에 드므로, $W(a, b)$, $W(b, c)$, $W(a, c)$의 부피는 차례로 $w(s)$, $w(t)$, $w(s + t)$이다. 덧셈정리의 (2)에 의해
$$
\begin{aligned}
\sin t &= \sin(s + t)\cos s \\
&\qquad - \cos(s + t)\sin s
\end{aligned}
$$
이므로 두 성분을 견주면
$$
\sin(s + t)\, b = \sin t\, a + \sin s\, c
$$
이다. $0 < s < \pi$이고 $0 < t < \pi$이므로 아크코사인의 (1)의 (ii)에 의해 $\sin s > 0$, $\sin t > 0$, $\sin(s + t) \ge 0$이다. 모든 $x$에서
$$
\begin{aligned}
&\sin(s + t)\langle x, b \rangle \\
&\quad = \sin t\, \langle x, a \rangle + \sin s\, \langle x, c \rangle
\end{aligned}
$$
이다. 이 식을 (가)라 하자.

$W(a, b)$의 점에서는 $\langle x, b \rangle < 0$이고 $W(b, c)$의 점에서는 $\langle x, b \rangle \ge 0$이므로 둘은 서로소이다. $x \in W(a, c)$이면 $\langle x, b \rangle < 0$일 때 $x \in W(a, b)$이고 $\langle x, b \rangle \ge 0$일 때 $x \in W(b, c)$이므로 $W(a, c) \subseteq W(a, b) \cup W(b, c)$이다. 거꾸로 $x \in W(b, c)$이면 $\langle x, b \rangle \ge 0$이고 $\langle x, c \rangle < 0$이므로 (가)에 의해 $\sin t\, \langle x, a \rangle > 0$이고, $x \in W(a, c)$이다. $x \in W(a, b)$이면 $\langle x, a \rangle \ge 0$이고 $\langle x, b \rangle < 0$이므로 (가)에 의해 $\sin s\, \langle x, c \rangle \le 0$이고, $x$는 $W(a, c)$나 $E_c$에 든다. 그러므로
$$
\begin{aligned}
W(a, c) &\subseteq W(a, b) \cup W(b, c) \\
&\subseteq W(a, c) \cup E_c
\end{aligned}
$$
이다. $E_c$는 부피가 $0$이므로 조르당 가측 집합의 연산의 (6)과 조르당 가측 집합과 부피의 (6)에 의해 세 집합의 부피가 같고, 가운데 집합의 부피는 서로소인 두 집합의 부피의 합이다.

*마무리.* $w$의 값은 $0$ 이상이고, 양 끝의 각에서 본 대로 $w(0) = 0$, $w(\pi) = \dfrac{1}{2}V$이다. $0 \le s < s' \le \pi$이면 $s = 0$일 때 $w(s) = 0 \le w(s')$이고, $s > 0$일 때 $w(s') = w(s) + w(s' - s) \ge w(s)$이다. 곧 $w$는 단조증가이다. $q$를 자연수라 하자. 이어 붙이기의 식을 되풀이하면([[mathematical-induction|수학적 귀납법]]) $1 \le k \le q$인 모든 정수 $k$에서 $w\bigl(\tfrac{k\pi}{q}\bigr) = k\,w\bigl(\tfrac{\pi}{q}\bigr)$이다. $k = q$로 두면 $w\bigl(\tfrac{\pi}{q}\bigr) = \tfrac{1}{q}w(\pi)$이고, 따라서 $0 \le k \le q$인 모든 정수 $k$에서 $w\bigl(\tfrac{k\pi}{q}\bigr) = \tfrac{k}{q}w(\pi)$이다.

$0 < \theta < \pi$라 하자. $k$를 $\dfrac{q\theta}{\pi}$의 [[floor-function|바닥]]이라 하면 $0 \le k < q$이고 $\dfrac{k\pi}{q} \le \theta < \dfrac{(k + 1)\pi}{q} \le \pi$이다. $w$가 단조증가이므로
$$
\frac{k}{q}w(\pi) \le w(\theta) \le \frac{k + 1}{q}w(\pi)
$$
이고, $\dfrac{\theta}{\pi}w(\pi)$도 같은 두 수 사이에 있다. 따라서 모든 자연수 $q$에서 $\bigl|w(\theta) - \tfrac{\theta}{\pi}w(\pi)\bigr| \le \tfrac{1}{q}w(\pi)$이고, [[archimedean-property|아르키메데스 성질]]에 의해 왼쪽은 $0$이다. 곧 $w(\theta) = \dfrac{\theta}{\pi} \cdot \dfrac{1}{2}V = \dfrac{\theta}{2\pi}V$이다.

**(3)의 증명.** 그 집합은 $W(a, b) \cup W(b, a)$이고 두 집합은 서로소이다. $\langle b, a \rangle = \langle a, b \rangle$이므로 (2)에 의해 두 부피는 모두 $\dfrac{\theta}{2\pi}V$이고, 합집합의 부피는 그 합이다.

**(4)의 증명.** (i) $B_\varepsilon$은 $\varepsilon_i = 1$인 $i$마다 $H_{u_i}$를, $\varepsilon_i = -1$인 $i$마다 $H_{u_i}'$을 잡아 만든 집합 $m$개의 교집합이므로, (1)과 조르당 가측 집합의 연산의 (2)를 되풀이하면 조르당 가측이다. 점 $x \in B$는 $\varepsilon_i = \sigma(\langle x, u_i \rangle)$로 정한 $\varepsilon$ 하나에 대해서만 $B_\varepsilon$에 든다. 따라서 $B_\varepsilon$들은 둘씩 서로소이고 합집합이 $B$이다. 같은 항목의 (4)에 의해 부피의 합은 $V$이고, 부피는 $0$ 이상이다.

(ii) $\varepsilon_i\varepsilon_j$는 $\varepsilon_i = \varepsilon_j$이면 $1$, $\varepsilon_i \ne \varepsilon_j$이면 $-1$이므로, 곧 $1$에서 $\varepsilon_i \ne \varepsilon_j$일 때만 $2$를 뺀 수이다. (i)에 의해 왼쪽의 합은 $1$에서 $\varepsilon_i \ne \varepsilon_j$인 $\varepsilon$에 대한 $p_\varepsilon$의 합의 $2$배를 뺀 수이다. 그런 $B_\varepsilon$들의 합집합은 $\langle x, u_i \rangle \ge 0$과 $\langle x, u_j \rangle \ge 0$ 가운데 정확히 하나만 성립하는 $x \in B$ 전체의 집합이므로, (3)에 의해 그 $p_\varepsilon$의 합은 $\dfrac{1}{\pi}\arccos \langle u_i, u_j \rangle$이다.
:::

## 예시와 반례

:::example[직교하는 두 벡터]
$\mathbb{R}^2$에서 $a = (1, 0)$, $b = (0, 1)$이면 $\theta = \arccos 0 = \dfrac{\pi}{2}$이고, $W(a, b)$는 $x_1 \ge 0$, $x_2 < 0$인 사분원입니다. 부피는 원판의 $\dfrac{1}{4}$이고, 이것은 $\dfrac{\theta}{2\pi}$와 같습니다. $\mathbb{R}^{100}$에서도 직교하는 두 단위벡터의 부호가 갈리는 부분은 단위공의 정확히 절반입니다.
:::

:::example[평면에서 $120$도씩 벌어진 세 벡터]
$\mathbb{R}^2$의 단위벡터 $u_1$, $u_2$, $u_3$을 둘씩 이룬 각이 모두 $\dfrac{2\pi}{3}$이 되게 잡읍시다. (3)에 의해 $u_1$과 $u_2$의 부호가 갈리는 부분은 원판의 $\dfrac{2}{3}$이고, 다른 두 짝도 같습니다. 세 비율의 합은 $2$입니다. 실제로 $u_1 + u_2 + u_3 = 0$이므로 $\langle x, u_1 \rangle$, $\langle x, u_2 \rangle$, $\langle x, u_3 \rangle$이 모두 양수이거나 모두 음수일 수는 없습니다. 그래서 어느 값도 $0$이 아닌 점 $x$에서는 부호가 $2$개와 $1$개로 나뉘고, 갈리는 짝은 언제나 정확히 둘입니다.
:::

:::counterexample[각 대신 내적으로 재면]
부호가 갈리는 비율이 $\langle a, b \rangle = 1$일 때 $0$, $0$일 때 $\dfrac{1}{2}$, $-1$일 때 $1$이라는 것만 보면 비율이 $\dfrac{1 - \langle a, b \rangle}{2}$일 것 같습니다. 그러나 $\langle a, b \rangle = \dfrac{1}{2}$이면 $\theta = \dfrac{\pi}{3}$이므로 비율은 $\dfrac{1}{3}$이고, 이 식의 값은 $\dfrac{1}{4}$입니다. 비율은 내적이 아니라 각에 비례합니다.
:::

:::counterexample[공을 정사각형으로 바꾸면]
$Q = \{x \in \mathbb{R}^2 : |x_1| \le 1,\ |x_2| \le 1\}$은 돌리면 모양이 달라집니다. $a = (1, 0)$, $b = \dfrac{1}{2}(\sqrt{3}, 1)$이면 $\langle a, b \rangle = \dfrac{\sqrt{3}}{2}$이고 $\theta = \dfrac{\pi}{6}$입니다. $\langle x, a \rangle \ge 0$이고 $\langle x, b \rangle < 0$인 $x \in Q$는 $x_1 \ge 0$이고 $x_2 < -\sqrt{3}\,x_1$인 점이고, 꼭짓점이 $(0, 0)$, $(0, -1)$, $\bigl(\tfrac{1}{\sqrt{3}}, -1\bigr)$인 삼각형을 이룹니다(변 하나를 뺍니다). 넓이는 $\dfrac{1}{2\sqrt{3}}$이고 $Q$의 넓이 $4$의 $\dfrac{1}{8\sqrt{3}}$배입니다. $\dfrac{\theta}{2\pi} = \dfrac{1}{12}$보다 작습니다. $(8\sqrt{3})^2 = 192 > 144 = 12^2$이기 때문입니다.
:::

## 확인 질문

:::check[$W(a, b)$에서 $\langle x, b \rangle < 0$을 $\langle x, b \rangle \le 0$으로 바꾸면 부피가 달라지는가?]
달라지지 않습니다. 더해지는 점은 모두 $\{x \in B : \langle x, b \rangle = 0\}$에 들고, (1)에 의해 이 집합은 부피가 $0$입니다. 다만 $a = b$이면 $W(a, b)$는 공집합이지만 바꾼 집합은 $\{x \in B : \langle x, a \rangle = 0\}$입니다. 집합은 달라도 부피는 둘 다 $0$입니다.
:::

:::check[$B$를 반지름이 $r > 0$인 닫힌 공 $\{x : \lVert x \rVert \le r\}$로 바꾸면 비율은 어떻게 되는가?]
그대로입니다. $x$를 $rx$로 보내는 선형사상은 두 내적의 부호를 바꾸지 않고, 단위공의 각 조각을 반지름이 $r$인 공의 같은 조각으로 옮기며, 모든 부피에 같은 수 $r^n$을 곱합니다.
:::

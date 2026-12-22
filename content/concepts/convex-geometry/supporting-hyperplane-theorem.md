---
title: 받침 초평면 정리
title_en: Supporting Hyperplane Theorem
aliases: [받침 초평면, 볼록집합의 폐포와 내부, 볼록집합의 합, supporting hyperplane, supporting hyperplane theorem]
kind: theorem
field: convex-geometry
msc: ["52A20"]
level: undergrad
summary: ℝⁿ 의 볼록집합의 내부에 들지 않는 점 p 마다, 볼록집합 전체를 한쪽에 두고 p 를 지나는 초평면이 있다. 집합이 닫혀 있거나 내부가 있다는 가정은 필요 없다. 특히 볼록집합의 경계점마다 받침 초평면이 있고, 그런 점은 경계점뿐이다. 단위구면의 콤팩트성으로 유한집합의 경우로 줄여 증명한다. 볼록집합의 내부와 폐포가 볼록이라는 것도 보인다.
requires: [set, subset, function, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, convex-set, convex-hull-of-a-set, interior-and-closure, boundary, half-space, standard-basis, projection-onto-a-closed-convex-set, heine-borel-in-rn, image-of-finite-set, maximum-of-finite-set, cauchy-schwarz-inequality, lipschitz-map, convex-hull-of-compact-set, compact-space, separation-of-a-point-and-a-closed-convex-set, closure-in-a-metric-space, family-of-sets, finite-preimages-lemma, triangle-inequality-for-norm]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "3.2 Supporting Hyperplanes and Minkowski's Proposition, Proposition 3.17 과 증명, pp.34–35, Proposition 3.18, p.35"
    checked: original
    note: "출처는 공집합이 아닌 닫힌 볼록집합의 경계점마다 받침 초평면이 있다고 진술한다. 이 항목의 (2)는 닫혀 있다는 가정이 없고 점도 내부 밖의 아무 점이다. 출처의 증명은 내부가 비어 있으면 집합을 품는 초평면을 쓰고, 비어 있지 않으면 한–바나흐 정리로 내부와 점을 분리한다. 이 항목은 두 경우를 나누지 않고 단위구면의 콤팩트성으로 유한집합의 경우 (1)로 옮긴다. 출처의 3.1절 Theorem 3.15 뒤의 Remarks (1)(p.33)은 사영공간의 콤팩트성을 쓰는 분리 정리의 증명이 Berger 의 책에 있다고 적는다. 내부가 비어 있으면 집합을 품는 초평면이 모든 점에서 받침 초평면이라는 단계는 예시 '내부가 비어 있는 볼록집합'과 같은 상황이다. Proposition 3.18 은 거꾸로 내부가 공집합이 아닌 닫힌집합의 경계점마다 받침 초평면이 있으면 그 집합이 볼록이라고 진술하고 증명은 연습으로 남긴다. 반례 '볼록이 아닌 집합의 경계점'의 집합은 내부가 공집합이 아닌 닫힌집합이고, 받침 초평면이 없는 경계점을 갖는다."
  - ref: gallier-convex-sets
    loc: "2.3 Vertices, Extremal Points and Krein and Milman's Theorem, Definition 2.2 와 뒤의 문단, p.15, Figure 2.1 과 Definition 2.3, p.16"
    checked: original
    note: "출처의 받침 초평면은 집합의 점 a 를 지나고 a 와 집합을 분리하는 초평면이다. 이 항목은 폐포의 점에서도 정의한다. (3)의 한 방향, 곧 내부의 점에는 받침 초평면이 없다는 것을 출처는 열린 공으로 설명한다. 출처는 볼록이 아니면 받침 초평면이 없을 수 있고 하나가 아닐 수도 있다고 적는다. Figure 2.1 은 모서리의 점에서 받침 직선이 여럿인 그림이고, Definition 2.3 은 받침 초평면이 하나뿐인 경계점을 smooth 라 한다. 예시 '정사각형의 모서리와 변'이 두 경우를 정사각형에서 보인다."
  - ref: gallier-convex-sets
    loc: "3.1 Separation Theorems and Farkas Lemma, Corollary 3.2 와 Proposition 3.4, p.25"
    checked: original
    note: "볼록집합의 내부와 폐포가 볼록이라는 것((4)의 일부)이다. 출처는 폐포의 경우를 연습으로 남긴다."
  - ref: habring-convex-optimization
    loc: "3 subgradients, Lemma 3.9 와 증명, p.34; Lemma 3.10 과 증명, p.34; Theorem 3.11 과 증명, p.35"
    checked: original
    note: "출처의 Theorem 3.11 은 볼록집합의 경계점에서의 진술이고, 닫혀 있다는 가정이 없다. 증명은 내부가 비어 있는지로 경우를 나누고, 비어 있지 않을 때 분리 정리(Theorem 2.9, 출처에 증명이 없다)를 쓴다. (4)의 내부가 볼록이라는 증명은 출처의 Lemma 3.9 의 증명과 같은 계산이다. 출처의 받침 초평면 정리의 증명은 유한차원에서만 한다."
  - ref: habring-convex-optimization
    loc: "2.1 convex sets, Lemma 2.6 (ii), p.17 (증명을 연습으로 남긴다는 말은 p.18)"
    checked: original
    note: "볼록집합들에 실수를 곱해 더한 집합이 볼록이라는 진술이고 증명은 연습으로 남겼다. (4)의 합과 차가 그 경우이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]] $\langle x, y \rangle$와 [[norm-in-inner-product-space|노름]] $\lVert x \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 준다. 열린 공 $B(p, r)$와 닫힌 공 $C(p, r)$는 [[open-ball]]의 것이다. 볼록집합은 [[convex-set]]의 것이고, 볼록 껍질 $\operatorname{conv} A$는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 것이다. 내부 $\operatorname{Int} K$와 폐포 $\overline{K}$는 [[interior-and-closure]]의 것이고, 경계 $\partial K$는 [[boundary]]의 것이며, 초평면 $H(a, \beta)$는 [[half-space|초평면과 반공간]]의 것이다.

**받침 초평면.** $K \subseteq \mathbb{R}^n$이고 $p \in \overline{K}$라 하자. $a \in \mathbb{R}^n$, $a \ne 0_{\mathbb{R}^n}$이고 모든 $x \in K$에서 $\langle a, x \rangle \le \langle a, p \rangle$이면, 초평면 $H(a, \langle a, p \rangle)$를 $K$의 $p$에서의 **받침 초평면**(supporting hyperplane)이라 한다. 이 초평면은 $p$를 지난다.

다음이 성립한다. 아래에서 $p \in \mathbb{R}^n$이다.

1. (유한집합의 경우) $A \subseteq \mathbb{R}^n$이 공집합이 아닌 유한집합이고, $\lVert a \rVert = 1$인 모든 $a \in \mathbb{R}^n$에 대하여 $\langle a, x - p \rangle > 0$인 $x \in A$가 있다고 하자. 그러면 $p \in \operatorname{Int}(\operatorname{conv} A)$이다.
2. (내부에 들지 않는 점) $K \subseteq \mathbb{R}^n$이 볼록이고 $p \notin \operatorname{Int} K$이면, 모든 $x \in K$에서 $\langle a, x \rangle \le \langle a, p \rangle$인 $a \in \mathbb{R}^n$, $a \ne 0_{\mathbb{R}^n}$이 있다. $K$가 닫힌집합이라는 가정도, $\operatorname{Int} K$가 공집합이 아니라는 가정도 하지 않는다. $p$가 $K$나 $\overline{K}$에 들지 않아도 된다.
3. (받침 초평면 정리) $K \subseteq \mathbb{R}^n$이 볼록이고 $p \in \overline{K}$이면, $K$의 $p$에서의 받침 초평면이 있는 것은 정확히 $p \in \partial K$일 때이다.
4. (합, 내부, 폐포) $K$와 $D$가 $\mathbb{R}^n$의 볼록집합이면 $\{x + y : x \in K,\ y \in D\}$, $\{x - y : x \in K,\ y \in D\}$, $\operatorname{Int} K$, $\overline{K}$는 모두 볼록이다.
:::

:::english
$n$ is a natural number and $\mathbb{R}^n$ carries the standard inner product $\langle x, y \rangle$, the norm $\lVert x \rVert$, and the euclidean metric with its metric topology. The open ball $B(p, r)$ and the closed ball $C(p, r)$ are as in the entry on open balls. Convex sets, the convex hull $\operatorname{conv} A$, the interior $\operatorname{Int} K$, the closure $\overline{K}$ and the boundary $\partial K$ are as in their own entries, and the hyperplane $H(a, \beta)$ is as in the entry on hyperplanes and half-spaces.

**Supporting hyperplanes.** Let $K \subseteq \mathbb{R}^n$ and $p \in \overline{K}$. If $a \in \mathbb{R}^n$, $a \ne 0_{\mathbb{R}^n}$ and $\langle a, x \rangle \le \langle a, p \rangle$ for all $x \in K$, then the hyperplane $H(a, \langle a, p \rangle)$ is called a **supporting hyperplane** of $K$ at $p$. It passes through $p$.

The following hold. Below, $p \in \mathbb{R}^n$.

1. (Finite sets) Let $A \subseteq \mathbb{R}^n$ be a nonempty finite set such that for every $a \in \mathbb{R}^n$ with $\lVert a \rVert = 1$ there is $x \in A$ with $\langle a, x - p \rangle > 0$. Then $p \in \operatorname{Int}(\operatorname{conv} A)$.
2. (Points not in the interior) If $K \subseteq \mathbb{R}^n$ is convex and $p \notin \operatorname{Int} K$, then there is $a \in \mathbb{R}^n$, $a \ne 0_{\mathbb{R}^n}$, with $\langle a, x \rangle \le \langle a, p \rangle$ for all $x \in K$. It is not assumed that $K$ is closed, nor that $\operatorname{Int} K$ is nonempty. The point $p$ need not lie in $K$ or in $\overline{K}$.
3. (Supporting hyperplane theorem) If $K \subseteq \mathbb{R}^n$ is convex and $p \in \overline{K}$, then $K$ has a supporting hyperplane at $p$ if and only if $p \in \partial K$.
4. (Sums, interior and closure) If $K$ and $D$ are convex subsets of $\mathbb{R}^n$, then $\{x + y : x \in K,\ y \in D\}$, $\{x - y : x \in K,\ y \in D\}$, $\operatorname{Int} K$ and $\overline{K}$ are all convex.
:::

## 직관

볼록한 돌을 평평한 바닥에 놓으면, 돌은 바닥의 한쪽에 있으면서 바닥에 닿습니다. 바닥이 받침 초평면입니다. 정리는 돌의 경계의 어느 점이든 그 점에서 바닥에 닿게 놓을 수 있다고 말합니다. 정사각형의 모서리처럼 뾰족한 점에서는 놓는 방법이 여러 가지입니다. 옴폭한 곳이 있는 돌은 옴폭한 곳의 점을 바닥에 닿게 할 수 없습니다.

(2)를 대우로 읽어 봅시다. $p$를 지나는 어떤 초평면도 $K$를 한쪽에 두지 못한다고 합시다. 그러면 $p$에서 어느 방향 $a$로 보아도 그 방향으로 $p$보다 더 나아간 $K$의 점이 있습니다. 방향은 무한히 많지만 점 하나는 이웃한 방향들도 함께 맡으므로, 유한 개의 점으로 모든 방향을 맡길 수 있습니다. 이 유한 개의 점이 $p$를 사방에서 에워싸고, 그 볼록 껍질이 $p$ 둘레의 작은 공을 품습니다. 볼록 껍질은 $K$ 안에 있으므로 $p$는 $K$의 내부의 점입니다.

$K$가 초평면 하나에 통째로 들어 있어 내부가 비어 있을 때에도 이 논법은 그대로 통합니다. 그때는 $K$를 품는 그 초평면을 정하는 벡터 $a$와 $-a$ 가운데 적어도 하나가 답입니다.

## 증명

:::idea
(1)은 단위벡터 $a$에서의 값이 $\langle a, x - p \rangle$($x \in A$)의 최댓값인 함수가 연속이고 양수라는 것을 쓴다. 단위벡터 전체는 콤팩트이므로 그 최솟값 $\delta$는 양수이고, $B(p, \delta)$의 점이 $\operatorname{conv} A$ 밖에 있으면 점과 닫힌 볼록집합의 분리에 의해 모순이 생긴다. (2)는 그런 $a$가 없다고 가정하고, 단위벡터 전체를 덮는 열린집합들에서 유한 개를 골라 (1)로 옮긴다. (3)과 (4)는 공을 써서 직접 보인다.
:::

:::hint
(2)에서 $x \in K$마다 $U_x = \{a : \langle a, x - p \rangle > 0\}$은 열린집합입니다. 결론이 거짓이면 이 집합들은 단위벡터를 모두 덮습니다.
:::

:::hint
(1)에서 $y$가 $\operatorname{conv} A$ 밖의 점이면, 모든 $x \in A$에서 $\langle u, x \rangle < \langle u, y \rangle$인 단위벡터 $u$가 있습니다. 가정이 이 $u$에 대해 주는 점 $x$를 넣어 $\lVert y - p \rVert$를 아래에서 눌러 봅니다.
:::

:::proof
$\Sigma = \{a \in \mathbb{R}^n : \lVert a \rVert = 1\}$로 두자. [[standard-basis|표준기저]]의 첫째 항 $e_1$이 $\Sigma$에 들므로 $\Sigma \ne \emptyset$이다. $\Sigma \subseteq C(0_{\mathbb{R}^n}, 1)$이므로 $\Sigma$는 유계이고, [[projection-onto-a-closed-convex-set|닫힌 볼록집합으로의 사영]]의 (5)의 (i)에 의해 닫힌집합이다. [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 $\Sigma$는 콤팩트이다.

**(1)의 증명.** $a \in \mathbb{R}^n$이면 $\{\langle a, x - p \rangle : x \in A\}$는 [[image-of-finite-set|유한집합의 상]]의 1에 의해 공집합이 아닌 유한집합이므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 1에 의해 최댓값을 갖는다. 그 최댓값을 $h(a)$라 하고, $\{\lVert x - p \rVert : x \in A\}$의 최댓값을 $M$이라 하자. $a, b \in \mathbb{R}^n$이고 $h(a) = \langle a, x - p \rangle$인 $x \in A$를 잡으면, $h(b) \ge \langle b, x - p \rangle$이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해
$$
\begin{aligned}
h(a) - h(b) &\le \langle a - b, x - p \rangle \\
&\le M\lVert a - b \rVert
\end{aligned}
$$
이다. $a$와 $b$를 바꾸어도 같으므로 $|h(a) - h(b)| \le M\lVert a - b \rVert$이다. 곧 $h : \mathbb{R}^n \to \mathbb{R}$는 $M$-립시츠이고, [[lipschitz-map|거리공간 사이의 립시츠 사상]]의 (5)와 (3)에 의해 $h$의 $\Sigma$로의 제한은 연속이다. 하이네–보렐 정리의 (4)에 의해 모든 $a \in \Sigma$에서 $h(c) \le h(a)$인 $c \in \Sigma$가 있다. $\delta = h(c)$로 두면 가정에 의해 $\delta > 0$이다.

$B(p, \delta) \subseteq \operatorname{conv} A$임을 보인다. 그렇지 않다고 하고 $y \in B(p, \delta)$, $y \notin \operatorname{conv} A$인 $y$를 잡자. [[convex-hull-of-compact-set|콤팩트 집합과 열린집합의 볼록 껍질]]의 (1)과 [[compact-space|열린 덮개와 콤팩트 공간]]의 (8)의 (ii)에 의해 $\operatorname{conv} A$는 콤팩트이므로 닫힌집합이고, 볼록 껍질의 (2)의 (i)에 의해 $A$를 품는 볼록집합이며 $A \ne \emptyset$이므로 공집합이 아니다. [[separation-of-a-point-and-a-closed-convex-set|점과 닫힌 볼록집합의 분리]]의 (2)에 의해, $\lVert u \rVert = 1$이고 모든 $x \in A$에서 $\langle u, x \rangle < \langle u, y \rangle$인 $u$가 있다. $h(u) = \langle u, x - p \rangle$인 $x \in A$를 잡으면
$$
\begin{aligned}
\delta \le h(u) &= \langle u, x - p \rangle < \langle u, y - p \rangle \\
&\le \lVert u \rVert \lVert y - p \rVert < \delta
\end{aligned}
$$
이다. 이것은 모순이다. 따라서 $B(p, \delta) \subseteq \operatorname{conv} A$이고, [[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (2)에 의해 $p \in \operatorname{Int}(\operatorname{conv} A)$이다.

**(2)의 증명.** 그런 $a$가 없다고 가정하자. 그러면 영벡터가 아닌 모든 $a \in \mathbb{R}^n$에 대하여 $\langle a, x - p \rangle > 0$인 $x \in K$가 있다. $x \in K$마다
$$
U_x = \{a \in \mathbb{R}^n : \langle a, x - p \rangle > 0\}
$$
으로 두자. $U_x$는 $x \ne p$이면 초평면과 반공간의 (1)에 의해 열린집합이고, $x = p$이면 공집합이다. $\mathcal{U} = \{U_x : x \in K\}$는 [[family-of-sets|집합족]]이고 원소가 모두 열린집합이며, 가정에 의해 $\Sigma \subseteq \bigcup \mathcal{U}$이다. $\Sigma$가 콤팩트이므로 열린 덮개와 콤팩트 공간의 (3)에 의해 $\Sigma \subseteq \bigcup \mathcal{F}$인 유한집합 $\mathcal{F} \subseteq \mathcal{U}$가 있다.

$U \in \mathcal{F}$이면 $U = U_x$인 $x \in K$가 있다. $\mathcal{F}$는 유한집합이므로 [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (2)에 의해, 모든 $U \in \mathcal{F}$에서 $U = U_{\xi(U)}$인 함수 $\xi : \mathcal{F} \to K$가 있다. $A = \xi(\mathcal{F})$로 두면 유한집합의 상의 1에 의해 $A$는 $K$의 유한 부분집합이다. $\Sigma \ne \emptyset$이므로 $\mathcal{F} \ne \emptyset$이고 $A \ne \emptyset$이다. $a \in \Sigma$이면 $a \in U$인 $U \in \mathcal{F}$가 있고, $x = \xi(U) \in A$는 $\langle a, x - p \rangle > 0$을 만족한다. 따라서 (1)에 의해 $p \in \operatorname{Int}(\operatorname{conv} A)$이다. $K$가 볼록이고 $A \subseteq K$이므로 볼록 껍질의 (2)의 (ii)에 의해 $\operatorname{conv} A \subseteq K$이고, [[interior-and-closure|내부와 폐포]]의 (4)에 의해 $p \in \operatorname{Int} K$이다. 이것은 $p \notin \operatorname{Int} K$에 어긋난다.

**(3)의 증명.** $p \in \overline{K}$이면 거리공간의 폐포·내부·경계·집적점의 (1)–(3)에 의해 $p \in \partial K$인 것은 정확히 $p \notin \operatorname{Int} K$인 것이다. $p \notin \operatorname{Int} K$이면 (2)의 $a$가 $p$에서의 받침 초평면을 준다. 거꾸로 $p \in \operatorname{Int} K$이면 같은 항목의 (2)에 의해 $B(p, r) \subseteq K$인 $r > 0$이 있다. 영벡터가 아닌 $a$마다 $x = p + \tfrac{r}{2}\lVert a \rVert^{-1}a$는 $K$의 점이고 $\langle a, x \rangle = \langle a, p \rangle + \tfrac{r}{2}\lVert a \rVert > \langle a, p \rangle$이므로, $p$에서의 받침 초평면은 없다.

**(4)의 증명.** $x, x' \in K$, $y, y' \in D$이고 $0 \le t \le 1$이라 하자.
$$
\begin{aligned}
&(1 - t)(x + y) + t(x' + y') \\
&\quad = \bigl((1 - t)x + tx'\bigr) \\
&\qquad + \bigl((1 - t)y + ty'\bigr)
\end{aligned}
$$
이고 오른쪽의 두 괄호는 차례로 $K$와 $D$의 점이므로 첫째 집합은 볼록이다. 둘째 집합은 $K$와 $\{-y : y \in D\}$에 첫째 집합의 결과를 쓴 것이고, $\{-y : y \in D\}$는 볼록집합의 (2)의 (iii)에 의해 볼록이다.

$z = (1 - t)x + tx'$으로 두자. $x, x' \in \operatorname{Int} K$이면 $B(x, r) \subseteq K$이고 $B(x', r) \subseteq K$인 $r > 0$이 있다. $\lVert v \rVert < r$이면 $x + v, x' + v \in K$이므로 $z + v = (1 - t)(x + v) + t(x' + v) \in K$이다. 곧 $B(z, r) \subseteq K$이고 $z \in \operatorname{Int} K$이다.

이번에는 $x, x' \in \overline{K}$라 하고 $r > 0$이라 하자. $\lVert x - c \rVert < r$이고 $\lVert x' - c' \rVert < r$인 $c, c' \in K$가 있다. $(1 - t)c + tc' \in K$이고, [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (1)에 의해
$$
\begin{aligned}
&\lVert z - ((1 - t)c + tc') \rVert \\
&\quad \le (1 - t)\lVert x - c \rVert + t\lVert x' - c' \rVert \\
&\quad < r
\end{aligned}
$$
이다. 마지막 부등식은 $1 - t$와 $t$가 $0$ 이상이고 합이 $1$이라는 것에서 나온다. $r$은 임의의 양수이므로 $z \in \overline{K}$이다.
:::

## 예시와 반례

:::example[정사각형의 모서리와 변]
$\mathbb{R}^2$에서 $K = \{x : 0 \le x_1 \le 1,\ 0 \le x_2 \le 1\}$이라 합시다. 모서리 $p = (1, 1)$에서는 $a = (1, 0)$, $a = (0, 1)$, $a = (1, 1)$이 모두 받침 초평면을 줍니다. 받침 초평면은 점마다 하나라는 보장이 없습니다. 변 위의 점 $p = (1, \tfrac{1}{2})$에서는 직선 $x_1 = 1$ 하나뿐입니다. $a_2 \ne 0$이면 $x_1 = 1$인 채로 $x_2$를 $\tfrac{1}{2}$에서 늘리거나 줄여 $\langle a, x \rangle$를 더 크게 할 수 있기 때문입니다.
:::

:::example[내부가 비어 있는 볼록집합]
$\mathbb{R}^2$에서 선분 $K = \{(s, 0) : 0 \le s \le 1\}$의 내부는 공집합이므로 $K$의 모든 점이 경계점입니다. $p = (\tfrac{1}{2}, 0)$에서 $a = (0, 1)$로 두면 모든 $x \in K$에서 $\langle a, x \rangle = 0 = \langle a, p \rangle$입니다. 받침 초평면은 $K$를 통째로 품는 직선 $x_2 = 0$입니다. $K$가 한 점 집합 $\{p\}$이면 영벡터가 아닌 $a$가 모두 $p$에서의 받침 초평면을 줍니다.
:::

:::counterexample[볼록이 아닌 집합의 경계점]
$\mathbb{R}^2$에서 $K = \{x : x_1 \le 0 \text{ 또는 } x_2 \le 0\}$은 볼록이 아닙니다. $0_{\mathbb{R}^2}$은 $K$의 경계점이지만 이 점에서의 받침 초평면은 없습니다. $a \ne 0_{\mathbb{R}^2}$이면 $a_1$과 $a_2$ 가운데 $0$이 아닌 것이 있습니다. $a_1 \ne 0$이면 $(a_1, 0)$이 $K$의 점이고 $\langle a, (a_1, 0) \rangle = a_1^2 > 0$입니다. $a_2 \ne 0$이면 $(0, a_2)$가 그런 점입니다.
:::

## 확인 질문

:::check[(1)의 가정이 말하는 것]
$n = 1$일 때 (1)의 가정과 결론은 무엇입니까?

---

$\mathbb{R}^1$의 단위벡터는 $e_1$과 $-e_1$ 둘입니다. 가정은 $p$보다 성분이 큰 $x \in A$와 작은 $x' \in A$가 있다는 것이고, 결론은 $p$가 $A$의 볼록 껍질, 곧 가장 작은 점과 가장 큰 점을 잇는 선분의 내부에 든다는 것입니다. $A$가 한 점 집합이면 이 가정은 성립하지 않습니다.
:::

:::check[닫혀 있지 않은 볼록집합]
$K = B(0_{\mathbb{R}^2}, 1)$은 닫혀 있지 않습니다. $K$의 경계점 $p$는 $K$에 들지 않는데, $p$에서의 받침 초평면이 있습니까? 그 초평면은 $K$와 만납니까?

---

$\lVert p \rVert = 1$이면 $a = p$로 둡니다. $x \in K$이면 $\langle p, x \rangle \le \lVert x \rVert < 1 = \langle p, p \rangle$이므로 $H(p, 1)$이 받침 초평면입니다. 부등식이 엄격하므로 이 초평면은 $K$와 만나지 않습니다. 받침 초평면은 $p$를 지나지만, $p$가 $K$에 들지 않으면 $K$와 만나지 않을 수도 있습니다.
:::

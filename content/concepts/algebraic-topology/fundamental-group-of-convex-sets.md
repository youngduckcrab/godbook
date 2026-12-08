---
title: 선분을 품는 집합의 기본군
title_en: Fundamental Groups of Convex and Star-Shaped Sets
aliases: [볼록집합의 기본군, 별 모양 집합의 기본군, 복소평면의 기본군, fundamental group of a convex set, fundamental group of a star-shaped set, fundamental group of the plane]
kind: theorem
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: 복소평면이나 실수의 부분집합 S 가 두 점을 잇는 선분을 모두 품으면 S 의 모든 점에서 기본군의 원소는 하나뿐이다. 한 점 p 에서 모든 점으로 가는 선분만 품어도 S 위의 항등함수가 영호모토픽이어서 같은 결론이 나온다. 복소평면, 열린 공, 실수의 구간, 별 모양 열린집합이 그 예이다.
requires: [set, subset, function, real-number-arithmetic, order-properties-of-reals, interval, group, topological-space, continuous-map, subspace-topology, standard-topology-on-reals, complex-field, complex-plane-as-metric-space, star-shaped-open-set, continuous-path, homotopy-of-maps, straight-line-homotopy, path-homotopy, fundamental-group, homotopic-maps-and-induced-homomorphisms]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Introduction to homotopy theory 절의 The fundamental group 소절, Example fundemental-group-euclidean (content/homotopy.tex:188–195); exercises.tex 의 Set #4, 연습문제 4.3 (145), 4.9 (151)"
    checked: original
    note: "(1)은 출처 Example fundemental-group-euclidean 을 ℂ 와 ℝ 의 부분집합으로 옮긴 것이다. 출처는 앞의 Example euclidean-path-homotopy 에서 ℝⁿ 의 같은 두 점 사이의 두 경로가 경로 호모토픽임을 보였으므로 x 에서의 고리가 모두 상수 고리 e_x 와 경로 호모토픽이고 π₁(ℝⁿ, x) = {[e_x]} 라고 적는다(homotopy.tex:190–194). 이 항목의 (1)의 증명도 밑점의 상수 연속 경로로 가는 직선 호모토피를 쓴다. 출처 연습문제 4.3 은 ℝⁿ 의 부분집합 A 에 점 a 가 있어 모든 x ∈ A 에서 a 에서 x 로 가는 선분이 A 에 들 때 A 를 star-shaped 라 하고, star-shaped 집합이 simply-connected 임을 보이라고 한다. (2)의 조건은 그 조건을 ℂ 와 ℝ 의 부분집합에 대해 쓴 것이다. 출처 연습문제 4.9(exercises.tex:151)는 n ≥ 2 에서 ℝⁿ ∖ {0} 이 단일연결인지 묻고, 확인 질문 '원점을 뺀 평면 $\\mathbb{C} - \\{0\\}$에는 (2)의 조건을 만족하는 점 $p$가 있는가? 이 항목은 $\\pi_1(\\mathbb{C} - \\{0\\}, 1)$에 대해 무엇을 말하는가?' 는 그 n = 2 에 해당하는 공간을 다룬다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "Example 1.9 (cc.tex:445–451, p. 3), Corollary 1.14 뒤 문단 (cc.tex:575–576, p. 5)"
    checked: original
    note: "출처 Example 1.9 는 ℝⁿ 이 한 점 부분공간 {0} 으로 변형 수축되므로 π₁(ℝⁿ, 0) 이 원소 하나인 군이라고 하고, 한 점으로 변형 수축되는 공간은 모두 기본군이 자명하다고 덧붙인 뒤 축약 가능한 공간도 그런지 묻는다. 출처는 Corollary 1.14 뒤 문단(575–576)에서 그 물음에 축약 가능한 공간은 모두 기본군이 자명하다고 답한다. 이 항목의 (2)의 증명도 항등함수가 영호모토픽이라는 것을 거친다."
  - ref: beck-first-course-complex-analysis
    loc: "Antiderivatives Again 절, Example ex_simplyconn (source/sec_antiderivagain.ptx:70–83)"
    checked: original
    note: "출처 Example ex_simplyconn 은 모든 원판 D[a,r] 과 ℂ ∖ ℝ_{≤0} 이 출처의 뜻으로 simply connected 라고 적는다. 출처의 D[a,r] 은 열린 원판(sec_CIF.ptx:10–11)으로 이 사이트의 B(a, r) 이고, (3)이 B(a, r) 을 예로 든다. 출처의 simply connected 는 영역 안의 닫힌 경로가 모두 그 영역 안에서 축약 가능하다는 것이고(sec_antiderivagain.ptx:57–66), 끝점을 붙잡는 경로 호모토피로 정의한 이 사이트의 기본군과는 정의가 다르다. 같은 예는 ℂ ∖ {0} 이 출처의 뜻으로 simply connected 가 아니라고(단위원이 ℂ ∖ {0} 안에서 축약 가능하지 않다) 적고, 확인 질문의 ℂ − {0} 과 같은 대상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
연속 경로와 상수 연속 경로는 [[continuous-path]]의 것이고, 호모토피와 영호모토픽은 [[homotopy-of-maps]]의 것이며, 직선 호모토피는 [[straight-line-homotopy]]의 것이다. 경로 호모토픽과 경로류 $[\gamma]$는 [[path-homotopy]]의 것이고, 닫힌 연속 경로와 기본군 $\pi_1(S, x_0)$은 [[fundamental-group]]의 것이다. 복소수 전체 $\mathbb{C}$와 그 연산, 실수를 복소수로 옮기는 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이고, $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]와 그 거리위상을, $\mathbb{R}$에는 보통 위상([[standard-topology-on-reals]]의 (5))을, 그 부분집합에는 부분공간 위상([[subspace-topology]])을 준다. 열린 공 $B(a, r)$은 [[complex-plane-as-metric-space|복소평면의 거리]]의 것이고, 별 모양 열린집합은 [[star-shaped-open-set]]의 것이다. 아래에서 $S$는 $\mathbb{C}$의 부분집합이거나 $\mathbb{R}$의 부분집합이고, $S \subseteq \mathbb{C}$이면 실수 $1 - t$, $t$는 복소수 $\iota(1 - t)$, $\iota(t)$로 읽는다.

1. (두 점을 잇는 선분) 모든 $z, w \in S$와 모든 $t \in [0, 1]$에서
   $$
   (1 - t)z + tw \in S
   $$
   라 하자. 그러면 모든 $x_0 \in S$에서 $x_0$에서의 닫힌 연속 경로는 모두 $x_0$의 상수 연속 경로 $c$와 $S$에서 경로 호모토픽이고, $\pi_1(S, x_0) = \{[c]\}$이다.
2. (한 점으로 가는 선분) $S$의 점 $p$가 있어, 모든 $z \in S$와 모든 $t \in [0, 1]$에서
   $$
   (1 - t)z + tp \in S
   $$
   라 하자. 그러면 $(z, t)$에서의 값이 $(1 - t)z + tp$인 함수 $F : S \times [0, 1] \to S$는 $S$ 위의 항등함수 $i_S$에서 값이 $p$인 상수함수 $S \to S$로의 직선 호모토피이다. 따라서 $i_S$는 영호모토픽이고, 모든 $x_0 \in S$에서 $\pi_1(S, x_0)$의 원소는 하나뿐이다. 또 $S$가 공집합이 아니고 (1)의 조건을 만족하면 $S$의 모든 점 $p$가 이 조건을 만족한다.
3. (예) 다음 집합은 (1)의 조건을 만족한다.
   - (i) $\mathbb{C}$와, 모든 복소수 $a$와 양의 실수 $r$에 대한 열린 공 $B(a, r)$.
   - (ii) $\mathbb{R}$의 부분집합 가운데 [[straight-line-homotopy|직선 호모토피]]의 (2)의 조건($u$, $w \in S$이고 $u < y < w$이면 $y \in S$)을 만족하는 것. 특히 $\mathbb{R}$과 모든 구간.

   또 $G$가 점 $p$에 대해 별 모양인 열린집합이면 $G$와 $p$는 (2)의 조건을 만족한다. 따라서 이 집합들의 모든 점에서 기본군의 원소는 하나뿐이다.
:::

:::english
Paths and constant paths are as in the entry on paths in a topological space; homotopies and null-homotopic maps as in the entry on homotopies of maps; straight-line homotopies as in the corresponding entry. "Path homotopic" and path classes $[\gamma]$ are as in the entry on path homotopies, and loops and the fundamental group $\pi_1(S, x_0)$ as in the entry on the fundamental group. The complex numbers $\mathbb{C}$, the map $\iota$ and the convention of reading real numbers as complex numbers are as in the entry on the complex field; $\mathbb{C}$ carries the metric topology of the complex plane, $\mathbb{R}$ its usual topology, and their subsets the subspace topology. Open balls $B(a, r)$ and star-shaped open sets are as in the corresponding entries. Below, $S$ is a subset of $\mathbb{C}$ or of $\mathbb{R}$; when $S \subseteq \mathbb{C}$, the real numbers $1 - t$, $t$ are read as $\iota(1 - t)$, $\iota(t)$.

1. (Segments between two points) Suppose that
   $$
   (1 - t)z + tw \in S
   $$
   for all $z, w \in S$ and all $t \in [0, 1]$. Then for every $x_0 \in S$, every loop based at $x_0$ is path homotopic in $S$ to the constant path $c$ at $x_0$, and $\pi_1(S, x_0) = \{[c]\}$.
2. (Segments to one point) Suppose there is a point $p$ of $S$ such that
   $$
   (1 - t)z + tp \in S
   $$
   for all $z \in S$ and all $t \in [0, 1]$. Then the function $F : S \times [0, 1] \to S$ with value $(1 - t)z + tp$ at $(z, t)$ is the straight-line homotopy from the identity map $i_S$ of $S$ to the constant map $S \to S$ with value $p$. Hence $i_S$ is null-homotopic, and $\pi_1(S, x_0)$ has exactly one element for every $x_0 \in S$. Moreover, if $S$ is nonempty and satisfies the condition of (1), then every point $p$ of $S$ satisfies this condition.
3. (Examples) The following sets satisfy the condition of (1).
   - (i) $\mathbb{C}$, and the open ball $B(a, r)$ for every complex number $a$ and every positive real number $r$.
   - (ii) Subsets of $\mathbb{R}$ satisfying the condition of (2) in the entry on straight-line homotopies ($u$, $w \in S$ and $u < y < w$ imply $y \in S$); in particular $\mathbb{R}$ and every interval.

   Moreover, if $G$ is an open set star-shaped with respect to a point $p$, then $G$ and $p$ satisfy the condition of (2). Hence the fundamental group of each of these sets has exactly one element at every point.
:::

## 직관

$S$가 두 점을 잇는 선분을 모두 품으면 $x_0$에서의 닫힌 연속 경로 $\gamma$를 밑점 $x_0$을 향해 곧게 끌어당길 수 있습니다. 시각 $t$에 점 $\gamma(s)$를 $\gamma(s)$에서 $x_0$으로 가는 선분 위의 $(1 - t)\gamma(s) + t x_0$으로 옮기면, 선분이 $S$ 안에 있으므로 옮기는 동안 $S$를 벗어나지 않습니다. 시작점과 끝점은 처음부터 $x_0$이어서 움직이지 않으므로 이것은 경로 호모토피이고, 시각 $1$에는 모든 점이 $x_0$에 모입니다. 그래서 모든 닫힌 연속 경로가 상수 연속 경로와 경로 호모토픽이고 기본군의 원소는 하나뿐입니다. 이것이 (1)입니다.

$S$가 한 점 $p$에서 나가는 선분만 품을 때는 같은 방법을 $x_0$ 대신 $p$를 향해 써야 합니다. 그러면 밑점 $x_0$도 $x_0$에서 $p$로 가는 선분을 따라 움직이므로, 이 끌어당기기는 호모토피이지만 경로 호모토피가 아닙니다(아래 반례). 대신 공간 전체를 $p$로 끌어당기는 것으로 보면, 항등함수가 상수함수와 호모토픽이라는 말이 됩니다. [[homotopic-maps-and-induced-homomorphisms|호모토픽한 사상이 유도하는 준동형]]은 밑점의 자취를 따라 밑점을 바꾸는 동형사상으로 움직인 밑점을 보정하고, 그 결과 항등함수가 영호모토픽인 공간의 기본군은 원소가 하나뿐이라는 것을 그 항목의 (6)으로 이미 알려 줍니다. 이것이 (2)입니다.

## 증명

:::idea
(1)은 닫힌 연속 경로에서 밑점의 상수 연속 경로로 가는 직선 호모토피가 경로 호모토피라는 것이다. (2)는 항등함수에서 $p$의 상수함수로 가는 직선 호모토피로 항등함수가 영호모토픽임을 보이고, 호모토픽한 사상의 유도 준동형에 관한 정리를 쓴다.
:::

:::proof
아래에서 "경로 호모토피 (2)"처럼 쓴 것은 [[path-homotopy]]의 번호이고, "직선 (1)"은 [[straight-line-homotopy]]의, "기본군 (4)"는 [[fundamental-group]]의, "호모토픽 (6)"은 [[homotopic-maps-and-induced-homomorphisms]]의 번호이다.

**(1).** $x_0 \in S$이고 $\gamma$가 $x_0$에서의 닫힌 연속 경로라 하자. $x_0$의 상수 연속 경로 $c$도 $x_0$에서 $x_0$으로 가는 $S$의 연속 경로이다. $s$, $t \in [0, 1]$이면 $\gamma(s) \in S$이므로, 가정을 $z = \gamma(s)$, $w = x_0$으로 쓰면
$$
\begin{aligned}
&(1 - t)\gamma(s) + t\,c(s) \\
&\quad = (1 - t)\gamma(s) + t x_0 \in S
\end{aligned}
$$
이다. 경로 호모토피 (2)에 의해 $\gamma$는 $S$에서 $c$와 경로 호모토픽이다. $\gamma$는 $x_0$에서의 아무 닫힌 연속 경로였으므로 기본군 (4)에 의해 $\pi_1(S, x_0) = \{[c]\}$이다.

**(2).** $g : S \to S$를 값이 $p$인 상수함수라 하자. [[continuous-map|위상공간 사이의 연속함수]]의 (1)과 (2)에 의해 $i_S$와 $g$는 연속이다. $z \in S$와 $t \in [0, 1]$에서 $(1 - t)\,i_S(z) + t\,g(z) = (1 - t)z + tp$는 가정에 의해 $S$에 속한다. 따라서 $S \subseteq \mathbb{C}$이면 직선 (1)에 의해, $S \subseteq \mathbb{R}$이면 직선 (2)에 의해, $F$는 $i_S$에서 $g$로의 직선 호모토피이다. $i_S$가 모든 값이 $p$인 상수함수와 호모토픽이므로 [[homotopy-of-maps]]의 정의에 의해 $i_S$는 영호모토픽이다. 호모토픽 (6)을 $Z = S$로 쓰면 모든 $x_0 \in S$에서 $\pi_1(S, x_0)$의 원소는 하나뿐이다.

마지막 문장: $S$가 (1)의 조건을 만족하고 $p \in S$이면, 모든 $z \in S$와 $t \in [0, 1]$에서 (1)의 조건을 $w = p$로 쓴 것이 $(1 - t)z + tp \in S$이다.

**(3).** (i) $S = \mathbb{C}$이면 $(1 - t)z + tw$는 복소수이므로 조건이 성립한다. $z$, $w \in B(a, r)$이고 $t \in [0, 1]$이라 하자. [[complex-field]]의 (1)과 (2)에 의해 $\iota$는 환 준동형이고 $\mathbb{C}$는 체이므로 $\iota(1 - t) = 1 - \iota(t)$이고
$$
(1 - t)z + tw = z + t(w - z)
$$
이다. [[star-shaped-open-set|별 모양 열린집합]]의 (1)에 의해 $B(a, r)$은 그 모든 점, 특히 $z$에 대해 별 모양이므로, 별 모양의 정의를 점 $z$와 $w \in B(a, r)$에 쓰면 $z + t(w - z) \in B(a, r)$이다.

(ii) [[straight-line-homotopy|직선 호모토피]]의 (2)가 그 조건을 만족하는 $S \subseteq \mathbb{R}$에 대하여 $a$, $b \in S$이고 $t \in [0, 1]$이면 $(1 - t)a + tb \in S$라고 진술하고, $\mathbb{R}$과 모든 구간이 그 조건을 만족한다고 진술한다.

별 모양 열린집합: $G$가 $p$에 대해 별 모양이고 $z \in G$, $t \in [0, 1]$이라 하자. (i)과 같은 계산으로 $(1 - t)z + tp = p + (1 - t)(z - p)$이고, $0 \le 1 - t \le 1$이므로 별 모양의 정의를 실수 $1 - t$에 쓰면 이 값은 $G$에 속한다.

마지막 문장은 (1)과 (2)에서 나온다.
:::

## 예시와 반례

:::example[두 선분으로 된 십자]
$\mathbb{C}$의 부분집합
$$
\begin{aligned}
K = {} &\{\iota(x) : -1 \le x \le 1\} \\
&\cup \{\iota(y)\,i : -1 \le y \le 1\}
\end{aligned}
$$
을 보자. [[complex-field]]의 (4)에 의해 $\iota(x) = (x, 0)$이고 $\iota(y)\,i = (0, y)$이므로, $K$는 실수부가 $0$이거나 허수부가 $0$이고 실수부와 허수부가 모두 $-1$ 이상 $1$ 이하인 복소수 전체이다.

$K$는 $p = 0$에 대해 (2)의 조건을 만족한다. $z = (x, 0) \in K$이고 $t \in [0, 1]$이면 $(1 - t)z + t \cdot 0 = ((1 - t)x, 0)$이고 $|(1 - t)x| \le |x| \le 1$이므로 이 값은 $K$에 속한다. $z = (0, y)$일 때도 같다. 따라서 (2)에 의해 $K$의 모든 점 $x_0$에서 $\pi_1(K, x_0)$의 원소는 하나뿐이다.

그러나 $K$는 (1)의 조건을 만족하지 않는다. $z = 1 = (1, 0)$, $w = i = (0, 1)$, $t = \tfrac{1}{2}$이면 $(1 - t)z + tw = (\tfrac{1}{2}, \tfrac{1}{2})$이고, 실수부도 허수부도 $0$이 아니므로 $K$에 속하지 않는다. 그래서 $K$의 기본군은 (1)로는 얻을 수 없고 (2)로 얻는다.
:::

:::counterexample[중심으로 끌어당기는 직선 호모토피는 밑점을 움직인다]
위 예시의 십자 $K$와 $p = 0$, 밑점 $x_0 = 1$을 보자. $\gamma$가 $1$에서의 닫힌 연속 경로일 때 $H(s, t) = (1 - t)\gamma(s) + t \cdot 0$으로 정한 함수 $H : [0, 1] \times [0, 1] \to K$는 (2)의 $F$를 앞에서 $\gamma$와 합성한 것, 곧 $H(s, t) = F(\gamma(s), t)$이므로 [[homotopy-of-maps]]의 (4)에 의해 $\gamma$에서 $0$의 상수 연속 경로로의 호모토피이다. 그러나 $H(0, t) = (1 - t)\gamma(0) = \iota(1 - t)$는 $0 < t \le 1$에서 $1$과 다르므로 $H$는 [[path-homotopy]]의 경로 호모토피의 조건 (ii)를 만족하지 않는다. 시각 $t$의 연속 경로는 $\iota(1 - t)$에서의 닫힌 연속 경로이고, 밑점이 $1$에서 $0$까지 선분을 따라 미끄러진다. 그래서 (2)의 증명은 이 호모토피로 경로 호모토피를 만들지 않고, [[homotopic-maps-and-induced-homomorphisms|호모토픽한 사상이 유도하는 준동형]]처럼 밑점의 자취를 따라 밑점을 바꾸는 동형사상을 거친다.
:::

## 확인 질문

:::check[원점을 뺀 평면 $\mathbb{C} - \{0\}$에는 (2)의 조건을 만족하는 점 $p$가 있는가? 이 항목은 $\pi_1(\mathbb{C} - \{0\}, 1)$에 대해 무엇을 말하는가?]
없다. $p \in \mathbb{C} - \{0\}$이면 $p \ne 0$이므로 $z = -p$도 $\mathbb{C} - \{0\}$에 속하고, $t = \tfrac{1}{2}$이면 $(1 - t)z + tp = \tfrac{1}{2}(-p) + \tfrac{1}{2}p = 0$은 $\mathbb{C} - \{0\}$에 속하지 않는다. 같은 계산이 (1)의 조건도 깨뜨린다. 따라서 이 항목의 가정이 성립하지 않고, 이 항목은 $\pi_1(\mathbb{C} - \{0\}, 1)$에 대해 아무것도 말하지 않는다.
:::

:::check[예시의 십자 $K$에서 (2)의 조건을 만족하는 점 $p$는 어느 것인가?]
$p = 0$ 하나뿐이다. 예시에서 $0$이 조건을 만족함을 보였다. $p = (x, 0)$이고 $x \ne 0$이라 하자. $z = i = (0, 1)$이고 $0 < t < 1$이면 $(1 - t)z + tp = (tx, 1 - t)$의 실수부 $tx$와 허수부 $1 - t$가 모두 $0$이 아니므로 이 값은 $K$에 속하지 않는다. $p = (0, y)$이고 $y \ne 0$이면 $z = 1$로 같은 계산을 한다.
:::

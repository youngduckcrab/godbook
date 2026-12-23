---
title: 안정집합의 관성 한계
title_en: The Inertia Bound for Stable Sets
aliases: [관성 한계, 츠베트코비치 한계, inertia bound, Cvetković bound]
kind: theorem
field: combinatorics
msc: ["05C50", "05C69", "15A63"]
level: undergrad
summary: 변이 아닌 자리의 무게가 0 인 대칭 무게에서, 안정집합의 크기가 인접 사상의 0 이상인 고윳값의 개수와 0 이하인 고윳값의 개수를 넘지 않는다는 것을 증명한다. 그래프가 정칙이라는 가정은 필요 없고, 변의 무게를 바꾸어 한계를 줄일 수 있다.
requires: [set-operations, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, dimension, subspace, eigenvalue-and-eigenvector, inner-product-space, sylvester-law-of-inertia, matrix, orthogonal-matrix, graph, graph-homogeneous-set, symmetric-weight-operators, ordered-eigenvalues, courant-fischer-theorem, spectrum-closed-walks-and-diameter]
proof: full
sources:
  - ref: sinkovic-inertia-bound
    loc: "초록과 1절 Introduction 의 첫 식, p.1, 1절의 끝과 2절 Preliminaries, 식 (1)과 (2), p.2; 3절 Paley 17, Observation 4, p.3"
    checked: original
    note: "1절의 첫 식과 식 (1)이 이 항목의 (1)이다. 출처의 무게 행렬은 변이 아닌 자리의 성분이 0 인 실수 대칭행렬이고 변의 자리의 성분은 0 이어도 음수여도 된다. 출처는 이 한계를 다른 책의 보조정리로 인용하고 증명을 적지 않는다. 이 항목은 안정집합 밖에서 0 인 함수들의 부분공간을 쿠란트–피셔 정리에 넣어 증명한다. 이름과 'PhD thesis 1971' 이라는 귀속은 p.1 의 것이다. 식 (2)는 고윳값 0 의 겹침에 양수인 고윳값과 음수인 고윳값의 개수 가운데 작은 쪽을 더한 꼴이고, 0 이 고윳값이 아닌 경우가 확인 질문 '$\\mathrm{M}_{a^G}$의 고윳값에 $0$이 없으면 $\\alpha(G)$에 대해 무엇을 알 수 있는가?'의 어림을 준다. 초록과 p.2 는 꼭짓점이 10개 이하인 그래프에서는 등호가 되는 무게가 있다고 적고, 예시 '페테르센 그래프와 꼭짓점 다섯의 사이클'의 두 그래프가 이 범위에 든다. 꼭짓점이 17개인 페일리 그래프에서 안정집합의 크기가 3 이라는 것은 Observation 4 이고, 등호가 되는 무게가 없다는 것은 초록에 있다."
  - ref: vishwanathan-graham-pollak
    loc: "1절 Introduction, p.1"
    checked: original
    note: "안정집합에 관한 말은 아니다. 완전그래프의 분할에 관한 정리의 처음 증명이 실베스터의 관성 법칙을 썼다고 적는다. 양수인 고윳값과 음수인 고윳값의 개수로 그래프를 어림한다는 점이 이 항목과 닿는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대칭 무게 $a$와 인접 사상 $\mathrm{M}_a$, 지시함수 $e_S$, 그래프의 무게 $a^G$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\downarrow_k(\mathrm{M}_a)$는 [[ordered-eigenvalues|크기순 고윳값]]의 것이다. 그래프는 [[graph|그래프]], 안정집합과 $\alpha(G)$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 것이다.

$V$가 공집합이 아닌 유한집합이고 $n = |V|$이며 $a$가 $V$ 위의 대칭 무게라 하자. $1 \le k \le n$인 정수 $k$ 가운데 $\lambda^\downarrow_k(\mathrm{M}_a) > 0$인 것의 개수를 $p$, $\lambda^\downarrow_k(\mathrm{M}_a) < 0$인 것의 개수를 $q$로 쓴다. 겹친 고윳값은 겹친 만큼 센다. $n - p$는 $\lambda^\downarrow_k(\mathrm{M}_a) \le 0$인 $k$의 개수이고 $n - q$는 $\lambda^\downarrow_k(\mathrm{M}_a) \ge 0$인 $k$의 개수이다.

1. (**관성 한계**, inertia bound) $G = (V, E)$가 그래프이고, $a(x, y) \ne 0$인 모든 $x, y \in V$에서 $\{x, y\} \in E$라 하자. 그러면
   $$
   \begin{aligned}
   \alpha(G) &\le n - p, \\
   \alpha(G) &\le n - q
   \end{aligned}
   $$
   이다. $a = a^G$는 이 가정을 만족한다. $a$의 값은 음수여도 되고, $\{x, y\} \in E$이면서 $a(x, y) = 0$이어도 된다. 가정에 의해 모든 $a(x, x)$는 $0$이다.
2. (점의 집합 하나) $S \subseteq V$이고 모든 $x, y \in S$에서 $a(x, y) = 0$이면($x = y$일 때도 그렇다) $|S| \le n - p$이고 $|S| \le n - q$이다. 그래프와 무관하게 성립한다.
3. (관성지수로 쓰기) $V = \{1, \dots, n\}$이고 $A$가 $(x, y)$ 성분이 $a(x, y)$인 대칭행렬이면 $p$와 $q$는 [[sylvester-law-of-inertia|실베스터 관성 법칙]]의 $n_+(A)$와 $n_-(A)$이다.
:::

:::english
The symmetric weight $a$, the adjacency operator $\mathrm{M}_a$, the indicator function $e_S$ and the weight $a^G$ of a graph are those of "Two Operators Defined by a Symmetric Weight", and $\lambda^\downarrow_k(\mathrm{M}_a)$ is that of "Ordered Eigenvalues". Graphs, stable sets and $\alpha(G)$ are as defined in the corresponding entries.

Let $V$ be a nonempty finite set, $n = |V|$, and let $a$ be a symmetric weight on $V$. Among the integers $k$ with $1 \le k \le n$, let $p$ be the number of those with $\lambda^\downarrow_k(\mathrm{M}_a) > 0$, and $q$ the number of those with $\lambda^\downarrow_k(\mathrm{M}_a) < 0$. Repeated eigenvalues are counted with repetition. Then $n - p$ is the number of $k$ with $\lambda^\downarrow_k(\mathrm{M}_a) \le 0$, and $n - q$ the number of $k$ with $\lambda^\downarrow_k(\mathrm{M}_a) \ge 0$.

1. (Inertia bound) Let $G = (V, E)$ be a graph, and suppose that $\{x, y\} \in E$ for all $x, y \in V$ with $a(x, y) \ne 0$. Then $\alpha(G) \le n - p$ and $\alpha(G) \le n - q$. The weight $a = a^G$ satisfies the hypothesis. The values of $a$ may be negative, and $a(x, y) = 0$ is allowed when $\{x, y\} \in E$. By the hypothesis, every $a(x, x)$ is $0$.
2. (A single set of points) If $S \subseteq V$ and $a(x, y) = 0$ for all $x, y \in S$ (including $x = y$), then $|S| \le n - p$ and $|S| \le n - q$. This holds without reference to any graph.
3. (In terms of the indices of inertia) If $V = \{1, \dots, n\}$ and $A$ is the symmetric matrix with $(x, y)$ entry $a(x, y)$, then $p$ and $q$ are the numbers $n_+(A)$ and $n_-(A)$ of "Sylvester's Law of Inertia".
:::

## 직관

안정집합 $S$ 밖에서 $0$인 함수들만 모으면 차원이 $|S|$인 부분공간이 됩니다. 이런 $f$를 이차식 $\langle \mathrm{M}_a f, f \rangle = \sum_x \sum_y a(x, y) f(x) f(y)$에 넣으면 남는 항이 없습니다. $f(x)f(y) \ne 0$이면 $x$와 $y$가 모두 $S$에 있고, 그때는 $a(x, y) = 0$이기 때문입니다. 그러니 차원이 $|S|$인 부분공간 전체에서 이차식이 $0$입니다.

양수인 고윳값이 $p$개라는 것은 이차식이 양수만 갖는 $p$차원의 자리가 있다는 뜻입니다. 이차식이 $0$인 자리와 양수인 자리는 영벡터밖에 나누어 갖지 못하므로 두 차원의 합이 $n$을 넘지 못합니다. 음수인 쪽도 같습니다. 이차식이 $0$인 큰 부분공간이 있으면 고윳값이 양쪽 어느 한 부호로 몰릴 수 없다고 읽어도 됩니다.

$S$가 안정집합이라는 것은 이차식이 $0$이 된다는 곳에만 쓰입니다. 변의 무게가 얼마인지는 쓰이지 않으므로, 변마다 무게를 마음대로 바꾸어 $n - p$나 $n - q$가 작아지게 해도 됩니다. 같은 그래프에 여러 한계가 생기는 것입니다.

[[hoffman-ratio-bound|호프만의 안정집합 한계]]와 견주면, 그쪽은 가장 작은 고윳값의 크기와 정칙이라는 가정을 쓰고, 이쪽은 고윳값의 크기 대신 부호만 셉니다.

## 증명

:::idea
$S$ 밖에서 $0$인 함수의 부분공간에서 이차식이 $0$이다. 쿠란트–피셔 정리의 (2)와 (5)의 (i)을 $k = |S|$, $c = 0$으로 쓴다.
:::

:::hint
차원이 $s$인 부분공간에서 $\langle \mathrm{M}_a f, f \rangle \ge 0$이면 $s$번째로 큰 고윳값의 부호는 어떻게 됩니까?
:::

:::proof
$n - p$와 $n - q$에 관한 말은 실수 $t$마다 $t > 0$이거나 $t \le 0$이고 둘 다는 아니라는 것, $t < 0$이거나 $t \ge 0$이고 둘 다는 아니라는 것에서 나온다.

**(2).** $s = |S|$라 하자. $s = 0$이면 $p \le n$이고 $q \le n$이므로 성립한다. $s \ge 1$이라 하고, $V - S$ 위에서 $0$인 $f \in \mathbb{R}^V$ 전체의 부분공간을 $U$라 하자. 대칭 무게가 정하는 두 사상의 (5)의 (i)에 의해 $\dim U = s$이다. $f \in U$이면 같은 항목의 (3)의 (i)에 의해
$$
\langle \mathrm{M}_a f, f \rangle = \sum_{x \in V} \sum_{y \in V} a(x, y) f(x) f(y)
$$
이다. $x$나 $y$가 $V - S$에 있으면 $f(x)f(y) = 0$이고, 둘 다 $S$에 있으면 $a(x, y) = 0$이다. 그러므로 모든 항이 $0$이고 $\langle \mathrm{M}_a f, f \rangle = 0$이다.

[[courant-fischer-theorem|쿠란트–피셔 정리]]의 (2)를 $k = s$, $c = 0$으로 쓰면 $\lambda^\downarrow_s(\mathrm{M}_a) \ge 0$이다. 고윳값은 큰 것부터 늘어놓았으므로 $1 \le k \le s$인 모든 $k$에서 $\lambda^\downarrow_k(\mathrm{M}_a) \ge 0$이고, $s \le n - q$이다. 같은 정리의 (5)의 (i)을 $k = s$, $c = 0$으로 쓰면 $\lambda^\uparrow_s(\mathrm{M}_a) \le 0$이다. $1 \le k \le s$인 모든 $k$에서 $\lambda^\uparrow_k(\mathrm{M}_a) \le \lambda^\uparrow_s(\mathrm{M}_a) \le 0$이므로 $0$ 이하인 고윳값이 $s$개 이상이고, $s \le n - p$이다.

**(1).** 원소가 $\alpha(G)$개인 안정집합 $S$를 잡는다. $x, y \in S$이면 $\{x, y\} \notin E$이다. $x \ne y$이면 안정집합의 정의이고, $x = y$이면 $\{x, x\}$는 원소가 하나라 변이 아니다. 가정에 의해 $a(x, y) = 0$이므로 (2)를 쓴다. $a^G(x, y) \ne 0$인 것은 정확히 $\{x, y\} \in E$일 때이므로 $a^G$는 가정을 만족한다.

**(3).** 대칭 무게가 정하는 두 사상의 (1)의 (iii)과 (4)의 (ii)에 의해 $\mathrm{M}_a$는 표준내적을 준 $\mathbb{R}^n$ 위의 사상 $T_A$이다. $u_1, \dots, u_n$이 $\mathrm{M}_a$의 크기순 고윳값 기저이면 이 열을 열벡터로 갖는 행렬 $Q$는 [[orthogonal-matrix|직교행렬]]이고 $A = QDQ^T$이다. 여기서 $D$는 $k$번째 대각성분이 $\lambda^\downarrow_k(\mathrm{M}_a)$인 대각행렬이다. 실베스터 관성 법칙의 (4)에 의해 $n_+(A) = p$이고 $n_-(A) = q$이다.
:::

## 예시와 반례

:::example[페테르센 그래프와 꼭짓점 다섯의 사이클]
$\{1, 2, 3, 4, 5\}$의 원소가 둘인 부분집합 열 개를 꼭짓점으로 하고 서로소인 둘을 변으로 이은 그래프에서 $\mathrm{M}$의 고윳값은 $3$이 한 번, $1$이 다섯 번, $-2$가 네 번입니다. $p = 6$, $q = 4$이므로 $\alpha(G) \le \min(4, 6) = 4$이고, $1$을 품는 네 꼭짓점이 안정집합이라 등호입니다. 꼭짓점 다섯의 사이클에서는 고윳값이 $2$ 한 번, $\frac{-1 + \sqrt{5}}{2}$ 두 번, $\frac{-1 - \sqrt{5}}{2}$ 두 번이라 $p = 3$, $q = 2$이고 $\alpha(G) \le \min(2, 3) = 2$로 역시 등호입니다.
:::

:::example[무게를 바꾸어 한계를 줄이기]
$V = \{0, 1, 2, 3\}$이고 변이 $\{0, 1\}$, $\{1, 2\}$, $\{2, 3\}$, $\{3, 0\}$인 그래프에서 $\alpha(G) = 2$입니다. $a = a^G$이면 고윳값이 $2, 0, 0, -2$라 $p = q = 1$이고, 얻는 한계는 $3$입니다. 이제 $\{3, 0\}$의 무게만 $-1$로 바꾸고 나머지 변의 무게는 $1$로 둡니다. $0$에서 $2$로 가는 두 길의 무게의 곱이 $1$과 $-1$이라 $\mathrm{M}_a^2 e_2$의 $0$에서의 값은 $0$이고, $1$과 $3$ 사이에서도 그렇습니다. $\mathrm{M}_a^2 = 2i$가 되어 고윳값은 $\sqrt{2}$나 $-\sqrt{2}$이고, 대각합이 $0$이므로 둘씩입니다. $p = q = 2$이고 한계는 $2$로 줄어 등호가 됩니다.
:::

:::example[변이 없는 그래프와 완전그래프]
변이 없으면 $\mathrm{M}_{a^G}$는 영사상이고 $p = q = 0$이라 한계는 $n$이며, 꼭짓점 전체가 안정집합이므로 등호입니다. 꼭짓점이 $n \ge 2$개인 완전그래프에서는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 (5)에 의해 고윳값이 $n - 1$과 $-1$뿐이고 합이 $0$이므로, $n - 1$이 한 번, $-1$이 $n - 1$번입니다. $n - q = 1$로 등호입니다. 이때 $n - p = n - 1$은 $n \ge 3$이면 쓸모가 없으니, 두 한계 가운데 작은 쪽을 봅니다.
:::

:::counterexample[변이 아닌 자리에 무게를 주면]
$V = \{1, 2\}$이고 변이 없는 그래프에서 $a(1, 2) = a(2, 1) = 1$, $a(1, 1) = a(2, 2) = 0$으로 두면 고윳값은 $1$과 $-1$이라 $n - p = n - q = 1$입니다. 그런데 $\alpha(G) = 2$입니다. $\{1, 2\} \notin E$인 자리의 무게가 $0$이 아니어서 (1)의 가정에 맞지 않고, $\{1, 2\}$ 위에서 이차식 $2f(1)f(2)$는 $0$이 아닙니다.
:::

## 역사와 맥락

Sinkovic 의 논문은 이 한계를 츠베트코비치의 1971년 박사학위논문에 돌립니다. 같은 논문은 꼭짓점이 $17$개인 페일리 그래프에서는 무게 $a$를 어떻게 잡아도 (1)의 두 한계 가운데 작은 쪽이 $\alpha(G) = 3$보다 크다는 것을 증명합니다.

## 확인 질문

:::check[$\mathrm{M}_{a^G}$의 고윳값에 $0$이 없으면 $\alpha(G)$에 대해 무엇을 알 수 있는가?]
$p + q = n$이므로 $n - p = q$이고 $n - q = p$입니다. (1)에 의해 $2\alpha(G) \le p + q = n$이고, 안정집합의 원소는 꼭짓점의 절반을 넘지 못합니다.
:::

:::check[꼭짓점 $x$의 이웃이 모두 $y$ 하나뿐이고 $w \ne x$의 이웃도 $y$ 하나뿐이면, $0$이 $\mathrm{M}_{a^G}$의 고윳값인가?]
그렇습니다. $\mathrm{M} e_x = e_y = \mathrm{M} e_w$이므로 $e_x - e_w$는 고윳값 $0$에 속하는 고유벡터입니다. 이런 그래프에서는 $p + q < n$이라 앞의 물음의 어림을 쓸 수 없습니다. 이를테면 꼭짓점 셋을 한 줄로 이은 그래프에서 $\alpha(G) = 2 > \frac{3}{2}$입니다.
:::

---
title: 호프만의 채색수 하한
title_en: Hoffman's Bound on the Chromatic Number
aliases: [호프만의 색칠 한계, 가장 작은 고윳값에 의한 채색수의 하한, Hoffman's chromatic bound, Hoffman colouring bound]
kind: theorem
field: combinatorics
msc: ["05C50", "05C15"]
level: undergrad
summary: 변이 있는 그래프의 채색수는 가장 큰 고윳값을 가장 작은 고윳값의 절댓값으로 나눈 수에 1 을 더한 것 이상이다. 그래프가 정칙이 아니어도 되고, 변마다 무게를 바꾸어 더 나은 한계를 찾을 수도 있다. 정칙 그래프에서는 안정집합의 크기에 관한 호프만의 한계에서도 같은 부등식이 나온다.
requires: [set-operations, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, function-space-on-a-finite-set, norm-in-inner-product-space, orthonormal-list, orthonormal-basis, linear-combination-and-span, eigenvalue-and-eigenvector, determinant-and-trace-of-linear-map, graph, adjacency-matrix-and-walks, graph-coloring, graph-homogeneous-set, symmetric-weight-operators, ordered-eigenvalues, courant-fischer-theorem, cauchy-interlacing-theorem, spectrum-closed-walks-and-diameter, hoffman-ratio-bound, wilf-chromatic-bound, perron-theorem-for-symmetric-weights, largest-eigenvalue-and-degrees, spectra-of-cycles-and-paths]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "12절 가운데 Chromatic number and independence number, Theorem 12.2, p.81, 그 증명과 Exercise 12.3, p.82, Corollary 12.5 와 바로 뒤의 문단, Example 12.6, 12절의 Notes, p.83"
    checked: original
    note: "Theorem 12.2 가 이 항목의 (2)의 그래프의 꼴이다. 출처의 증명은 양수인 고유함수에서 색마다 그 색의 꼭짓점의 값만 바꾼 함수를 만들어 그 이차식을 모두 더한다. 이 항목은 고유벡터를 색마다 자른 조각들이 생성하는 부분공간에서 대각합을 본다. Exercise 12.3 은 두 조각으로 나눈 대칭행렬의 고윳값 부등식(Exercise 11.10, p.78)으로 다른 증명을 하라는 문제이고, Notes 는 그것이 호프만의 처음 길이라고 한다. Corollary 12.5 의 둘째 식이 (3)의 바깥의 부등식이고, 정칙이면 안정집합의 한계와 χ·ι ≥ n 에서 나온다는 말이 바로 뒤에 있다. Example 12.6 의 q = 5 인 경우가 예시 '꼭짓점 다섯의 사이클'의 한계이다."
  - ref: sason-strongly-regular-friendship
    loc: "2절 Preliminaries, Corollary 2.2 의 식 (15)와 Example 2.1 의 (1), p.7; 3.4절의 Remark 3.4, 식 (24)–(26), p.13"
    checked: original
    note: "식 (26)은 서로 다른 두 꼭짓점의 공통 이웃이 늘 ℓ ≥ 2 개인 그래프에서 채색수를 아래에서 어림한 것이다. 출처는 로바스의 세타 수와 채색수의 부등식으로 얻는다. 그 그래프는 정칙이고, (3)의 바깥의 부등식에 가장 작은 고윳값 −√(d − ℓ)를 넣은 꼴이다. 식 (15)는 강한 정칙 그래프에서 매개변수로 적은 채색수의 아래 어림이고, Example 2.1 의 (1)은 페테르센 그래프에서 그것이 채색수 3 과 맞는다고 적는다."
  - ref: haemers-hoffman-ratio-bound
    loc: "3절 History, p.3"
    checked: original
    note: "정칙 그래프에서는 색마다 꼭짓점이 많아야 α 개라 채색수가 n/α 이상이고, 안정집합의 한계를 넣으면 채색수의 한계 1 − k/λ_n 이 나온다고 적는다. 이 항목의 (3)의 두 부등식과 같은 길이다. 채색수의 한계는 호프만의 1970년 글에 돌린다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프는 [[graph|그래프]], $d$-정칙 그래프는 [[adjacency-matrix-and-walks|인접행렬과 걸음의 개수]], 올바른 색칠과 채색수 $\chi(G)$는 [[graph-coloring|꼭짓점 색칠과 채색수]], $\alpha(G)$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 것이다. 대칭 무게 $a$, 인접 사상 $\mathrm{M}_a$, 그래프의 무게 $a^G$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\downarrow_k(\mathrm{M}_a)$는 [[ordered-eigenvalues|크기순 고윳값]], $\lambda^\downarrow_k(G)$는 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 것이다.

$V$가 공집합이 아닌 유한집합이고 $n = |V|$라 하자. 다음이 성립한다.

1. (무게에 대한 꼴) $a$가 $V$ 위의 대칭 무게이고 $k$가 자연수이며, 함수 $c : V \to \{1, \dots, k\}$가 $c(x) = c(y)$인 모든 $x, y \in V$에서 $a(x, y) = 0$을 만족한다고 하자($x = y$일 때도 그렇다). 그러면 $\lambda^\downarrow_n(\mathrm{M}_a) \le 0$이고
   $$
   \begin{aligned}
   &\lambda^\downarrow_1(\mathrm{M}_a) \\
   &\quad + (k - 1)\, \lambda^\downarrow_n(\mathrm{M}_a) \le 0
   \end{aligned}
   $$
   이다. $a$의 값은 음수여도 된다.
2. (**호프만의 채색수 한계**, Hoffman's bound) $G = (V, E)$가 그래프이고 $a$가 $V$ 위의 대칭 무게이며, $\{x, y\} \notin E$인 모든 $x, y \in V$에서 $a(x, y) = 0$이고($x = y$일 때도 그렇다) $a$의 값 가운데 $0$이 아닌 것이 있다고 하자. 그러면 $\lambda^\downarrow_n(\mathrm{M}_a) < 0$이고
   $$
   \chi(G) \ge 1 + \frac{\lambda^\downarrow_1(\mathrm{M}_a)}{-\lambda^\downarrow_n(\mathrm{M}_a)}
   $$
   이다. 특히 $E \ne \emptyset$이면 $a = a^G$로 두어 $\lambda^\downarrow_n(G) < 0$이고
   $$
   \chi(G) \ge 1 + \frac{\lambda^\downarrow_1(G)}{-\lambda^\downarrow_n(G)}
   $$
   이다.
3. (정칙 그래프) $d \ge 1$이 정수이고 $G = (V, E)$가 $d$-정칙 그래프이며 $\tau = \lambda^\downarrow_n(G)$이면
   $$
   1 + \frac{d}{-\tau} \le \frac{n}{\alpha(G)} \le \chi(G)
   $$
   이다.
:::

:::english
Graphs, $d$-regular graphs, proper colorings and the chromatic number $\chi(G)$, and $\alpha(G)$ are as defined in the corresponding entries. The symmetric weight $a$, the adjacency operator $\mathrm{M}_a$ and the weight $a^G$ of a graph are those of "Two Operators Defined by a Symmetric Weight"; $\lambda^\downarrow_k(\mathrm{M}_a)$ is that of "Ordered Eigenvalues", and $\lambda^\downarrow_k(G)$ that of "Closed Walks, Diameter, and the Spectrum".

Let $V$ be a nonempty finite set and $n = |V|$. Then the following hold.

1. (Weighted form) Let $a$ be a symmetric weight on $V$, let $k$ be a positive integer, and let $c : V \to \{1, \dots, k\}$ be a function such that $a(x, y) = 0$ for all $x, y \in V$ with $c(x) = c(y)$ (including $x = y$). Then $\lambda^\downarrow_n(\mathrm{M}_a) \le 0$ and $\lambda^\downarrow_1(\mathrm{M}_a) + (k - 1)\, \lambda^\downarrow_n(\mathrm{M}_a) \le 0$. The values of $a$ may be negative.
2. (Hoffman's bound) Let $G = (V, E)$ be a graph and let $a$ be a symmetric weight on $V$ with $a(x, y) = 0$ for all $x, y \in V$ with $\{x, y\} \notin E$ (including $x = y$), some value of $a$ being nonzero. Then $\lambda^\downarrow_n(\mathrm{M}_a) < 0$ and $\chi(G) \ge 1 + \frac{\lambda^\downarrow_1(\mathrm{M}_a)}{-\lambda^\downarrow_n(\mathrm{M}_a)}$. In particular, if $E \ne \emptyset$, then taking $a = a^G$ gives $\lambda^\downarrow_n(G) < 0$ and $\chi(G) \ge 1 + \frac{\lambda^\downarrow_1(G)}{-\lambda^\downarrow_n(G)}$.
3. (Regular graphs) If $d \ge 1$ is an integer, $G = (V, E)$ is a $d$-regular graph and $\tau = \lambda^\downarrow_n(G)$, then $1 + \frac{d}{-\tau} \le \frac{n}{\alpha(G)} \le \chi(G)$.
:::

## 직관

색 $k$개로 올바르게 칠한 그래프에서 꼭짓점을 색에 따라 묶으면, 한 묶음 안에는 변이 없습니다. 가장 큰 고윳값 $\lambda$의 고유벡터 $\varphi$를 묶음마다 잘라 조각을 만듭시다. 조각들은 서로 겹치지 않으므로 직교하고, 그것들이 생성하는 공간은 차원이 $k$ 이하입니다. 인접 사상을 이 작은 공간으로 줄여 보면 두 가지를 알 수 있습니다.

첫째, 조각 하나를 이차식에 넣으면 묶음 안에 변이 없으므로 $0$입니다. 그래서 줄인 사상의 대각합이 $0$입니다. 둘째, 조각을 모두 더하면 $\varphi$이므로 $\lambda$는 줄인 사상의 고윳값으로 남습니다. 대각합이 $0$이 되려면 나머지 고윳값들이 합해서 $-\lambda$가 되어야 하는데, 나머지는 많아야 $k - 1$개이고 하나하나는 원래의 가장 작은 고윳값 $\tau$보다 작을 수 없습니다. 그러니 변이 있는 그래프에서 $k - 1$은 적어도 $\lambda / (-\tau)$입니다. 색이 적으려면 음수 쪽의 고윳값이 그만큼 깊이 내려가 있어야 합니다.

정칙이라는 가정은 (1)과 (2)에 쓰이지 않습니다. 정칙 그래프에서는 같은 색의 묶음이 저마다 안정집합이라 원소가 $\alpha(G)$개를 넘지 못한다는 것과 안정집합의 한계만으로도 같은 부등식이 나오고, (3)이 그것입니다. (1)에서 무게의 부호도 묻지 않으므로, 변마다 실수를 적어 보면서 더 나은 한계를 찾을 수 있습니다.

## 증명

:::idea
가장 큰 고윳값의 고유벡터를 색마다 자른 조각을 노름 $1$로 만들어 정규직교 열을 얻고, 그 열이 생성하는 $U$로 줄인 사상의 대각합이 $0$이라는 것과 고유벡터가 $U$에 있다는 것을 쓴다. 줄인 사상의 고윳값이 모두 가장 작은 고윳값 이상이라는 것은 코시의 끼임 정리이다. (3)은 호프만의 안정집합 한계와 $n \le \chi(G)\alpha(G)$이다.
:::

:::hint
$\varphi$가 가장 큰 고윳값의 고유벡터일 때, $c(x) = j$인 $x$에서만 $\varphi$와 같고 다른 점에서는 $0$인 함수를 $\varphi_j$라 하고 $\langle \mathrm{M}_a \varphi_j, \varphi_j \rangle$를 구해 보십시오.
:::

:::hint
줄인 사상의 고윳값의 합은 대각합입니다. 그 가운데 가장 큰 것은 무엇 이상이고, 나머지는 무엇 이상입니까?
:::

:::proof
**(1).** $\mathrm{M} = \mathrm{M}_a$, $\lambda = \lambda^\downarrow_1(\mathrm{M})$, $\tau = \lambda^\downarrow_n(\mathrm{M})$으로 줄여 쓴다. 가정에 의해 모든 $a(x, x) = 0$이므로 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 (7)에 의해 $\operatorname{tr} \mathrm{M} = 0$이다. [[ordered-eigenvalues|크기순 고윳값]]의 (5)에 의해 $\operatorname{tr} \mathrm{M}$은 $n$개의 크기순 고윳값의 합이므로 $n\tau \le 0$이고, $\tau \le 0$이다.

$\varphi$를 $\lambda$에 속하는 $\mathrm{M}$의 고유벡터라 하자. $1 \le j \le k$일 때 $V_j = \{x \in V : c(x) = j\}$라 하고, $V_j$ 위에서 $\varphi$와 같고 $V - V_j$ 위에서 $0$인 함수를 $\varphi_j$라 하자. $V$의 점은 저마다 꼭 하나의 $V_j$에 속하므로 $\varphi = \varphi_1 + \cdots + \varphi_k$이고, $i \ne j$이면 $\varphi_i$와 $\varphi_j$가 함께 $0$이 아닌 점이 없으므로 $\langle \varphi_i, \varphi_j \rangle = 0$이다. $\varphi_j \ne 0$인 $j$를 작은 것부터 $j_1 < \cdots < j_m$이라 하자. $\varphi \ne 0$이므로 $1 \le m \le k$이다. $\varphi_{j_l}$을 그 노름으로 나눈 것을 $y_l$이라 하면 $y_1, \dots, y_m$은 정규직교 열이고([[orthonormal-list|직교하는 열과 정규직교 열]]의 (4)), $U = \operatorname{span}(y_1, \dots, y_m)$의 정규직교 기저이다([[orthonormal-basis|정규직교 기저]]의 (6)). 특히 $\dim U = m$이고 $\varphi \in U$이다.

$T_U : U \to U$를 [[courant-fischer-theorem|쿠란트–피셔 정리]]에서 정한, $T = \mathrm{M}$을 $U$로 줄인 사상이라 하자. $T_U$는 자기수반이고 모든 $f, g \in U$에서 $\langle T_U f, g \rangle = \langle \mathrm{M} f, g \rangle$이다. 정규직교 기저 $y_1, \dots, y_m$에 관한 $T_U$의 행렬의 $(l, l)$ 성분은 $\langle T_U y_l, y_l \rangle = \langle \mathrm{M} y_l, y_l \rangle$이다(정규직교 기저의 (4)). $j = j_l$이라 하면, $y_l$은 $V_j$ 밖에서 $0$이고 $x, z \in V_j$이면 $a(x, z) = 0$이므로
$$
\begin{aligned}
&\langle \mathrm{M} y_l, y_l \rangle \\
&= \sum_{x \in V_j} \sum_{z \in V_j} a(x, z)\, y_l(x)\, y_l(z) \\
&= 0
\end{aligned}
$$
이다(대칭 무게가 정하는 두 사상의 (3)의 (i)). 따라서 $\operatorname{tr} T_U = 0$이다([[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]).

$\langle T_U \varphi, \varphi \rangle = \langle \mathrm{M} \varphi, \varphi \rangle = \lambda \lVert \varphi \rVert^2$이므로 크기순 고윳값의 (3)에 의해 $\lambda^\downarrow_1(T_U) \ge \lambda$이다. 또 [[cauchy-interlacing-theorem|코시의 끼임 정리]]의 (1)의 (i)에 의해 $1 \le l \le m$이면 $\lambda^\downarrow_l(T_U) \ge \lambda^\downarrow_{l + n - m}(\mathrm{M}) \ge \tau$이다. 크기순 고윳값의 (5)에 의해
$$
\begin{aligned}
0 &= \operatorname{tr} T_U = \sum_{l=1}^{m} \lambda^\downarrow_l(T_U) \\
&\ge \lambda + (m - 1)\tau
\end{aligned}
$$
이다. $\tau \le 0$이고 $m \le k$이므로 $(m - 1)\tau \ge (k - 1)\tau$이고, $\lambda + (k - 1)\tau \le 0$이다.

**(2).** $k = \chi(G)$라 하고 $c$를 $G$의 올바른 $k$-색칠이라 하자. $c(x) = c(y)$이면 $\{x, y\} \notin E$이므로($x = y$이면 $\{x, y\}$는 원소가 하나라 변이 아니다) $a(x, y) = 0$이다. 곧 (1)의 가정이 성립한다. $\tau = \lambda^\downarrow_n(\mathrm{M}_a)$라 하자. $\tau = 0$이면 크기순 고윳값이 모두 $0$ 이상이고 그 합이 $\operatorname{tr} \mathrm{M}_a = 0$이므로 모두 $0$이고, 크기순 고윳값의 (5)에 의해 $\mathrm{M}_a = 0$이다. 그런데 $a(x, y) \ne 0$인 $x$, $y$에서 $(\mathrm{M}_a e_y)(x) = a(x, y) \ne 0$이므로 모순이다. 따라서 $\tau < 0$이고, (1)의 부등식을 $-\tau > 0$으로 나누면
$$
\frac{\lambda^\downarrow_1(\mathrm{M}_a)}{-\tau} \le k - 1
$$
이다. $a^G$는 $\{x, y\} \notin E$이면 값이 $0$이고, $E \ne \emptyset$이면 값이 $1$인 곳이 있다.

**(3).** [[hoffman-ratio-bound|호프만의 안정집합 한계]]의 (3)에 의해 $\tau < 0$이고 $\alpha(G) \le \frac{-\tau}{d - \tau}\, n$이다. $\alpha(G) \ge 1$이므로
$$
1 + \frac{d}{-\tau} = \frac{d - \tau}{-\tau} \le \frac{n}{\alpha(G)}
$$
이다. [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 (5)에 의해 $n \le \chi(G)\alpha(G)$이므로 둘째 부등식이 성립한다.
:::

## 예시와 반례

:::example[꼭짓점 다섯의 사이클]
꼭짓점이 $1, \dots, 5$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$, $\{5, 1\}$인 그래프의 가장 큰 고윳값은 $2$, 가장 작은 고윳값은 $-\frac{1 + \sqrt{5}}{2}$입니다([[spectra-of-cycles-and-paths|사이클 그래프와 경로 그래프의 스펙트럼]]의 (6)). (2)는
$$
\chi(G) \ge 1 + \frac{4}{1 + \sqrt{5}} = \sqrt{5}
$$
를 줍니다. $\sqrt{5} > 2$이므로 $\chi(G) \ge 3$입니다. 서로 인접한 꼭짓점은 둘까지뿐이라 $\omega(G) \le \chi(G)$로는 알 수 없는 것입니다. 실제로 색 셋이면 됩니다.
:::

:::example[정칙이 아닌 바퀴 모양 그래프]
바로 앞의 사이클에 꼭짓점 $0$을 더하고 $0$을 다른 다섯 꼭짓점과 모두 이은 그래프를 $G$라 합시다. $s^2 + 2s = 5$이면 $0$에서 $s$이고 나머지에서 $1$인 함수는 $s + 2$에 속하는 고유벡터입니다. $s = -1 \pm \sqrt{6}$이므로 고윳값 $1 + \sqrt{6}$과 $1 - \sqrt{6}$이 나옵니다. 또 앞의 사이클의 고유벡터 가운데 값의 합이 $0$인 것에 $0$에서의 값 $0$을 붙이면 $G$의 고유벡터가 되고, 고윳값은 $\frac{-1 \pm \sqrt{5}}{2}$가 두 번씩 나옵니다. 이렇게 여섯 개가 다 찹니다. $\sqrt{6} - 1 < \frac{1 + \sqrt{5}}{2}$이므로 가장 작은 고윳값은 $-\frac{1 + \sqrt{5}}{2}$이고, (2)에 의해
$$
\begin{aligned}
\chi(G) &\ge 1 + \frac{2(1 + \sqrt{6})}{1 + \sqrt{5}} \\
&> 3
\end{aligned}
$$
입니다. 곧 $\chi(G) \ge 4$이고, 사이클에 색 셋, $0$에 넷째 색을 쓰면 되므로 $\chi(G) = 4$입니다. 이 그래프에서 $\omega(G) = 3$이고, $\alpha(G) = 2$라 $\frac{n}{\alpha(G)}$도 $3$입니다. 고윳값이 이 두 수보다 나은 한계를 줍니다.
:::

:::example[무게를 바꾸어 나아지는 경우]
삼각형 하나와, 가운데 꼭짓점이 다른 네 꼭짓점과 인접한 별 모양 그래프 하나를 나란히 놓은 그래프를 $G$라 합시다. 삼각형에서는 고윳값 $2, -1, -1$이, 별에서는 $2, 0, 0, 0, -2$가 나옵니다. 그래서 $a = a^G$이면 (2)는 $1 + \frac{2}{2} = 2$만 줍니다. 별의 변의 무게를 모두 $0$으로 바꾸면 고윳값은 $2, -1, -1$과 다섯 개의 $0$이 되고, (2)는 $1 + \frac{2}{1} = 3$을 줍니다. 삼각형에 색 셋을 쓰고 별을 그 가운데 둘로 칠할 수 있으므로 $\chi(G) = 3$이고, 이제 등호입니다.
:::

:::counterexample[대각의 무게를 빼먹으면]
$V$의 원소가 하나이고 그 점에서 $a(x, x) = 1$이면, $k = 1$일 때 (1)의 왼쪽은 $1$이라 $0$ 이하가 아닙니다. 서로 다른 두 점이 없으므로 $x \ne y$일 때의 조건만으로는 이런 무게를 막지 못합니다. $x = y$일 때의 조건 $a(x, x) = 0$은 대각합이 $0$이라는 곳에 쓰입니다.
:::

## 역사와 맥락

Nica 의 글에 따르면 (2)의 그래프의 꼴은 호프만이 1970년에 그래프의 고윳값과 색칠에 관한 글에서 보인 것입니다.

## 확인 질문

:::check[변이 있는 이분 그래프에서 (2)는 무엇을 말하는가?]
$\chi(G) = 2$이므로 $\lambda^\downarrow_1(G) \le -\lambda^\downarrow_n(G)$입니다. [[perron-theorem-for-symmetric-weights|대칭 무게의 페론 정리]]의 (1)에 의해 $-\lambda^\downarrow_n(G) \le \lambda^\downarrow_1(G)$이기도 하므로 두 수는 같습니다. 이분 그래프의 고윳값이 $0$을 가운데 두고 대칭이라는 것의 한 부분입니다.
:::

:::check[변이 있는 그래프의 가장 작은 고윳값이 $-1$보다 클 수 있는가?]
없습니다. [[wilf-chromatic-bound|윌프의 채색수 상한]]의 (2)와 이 항목의 (2)를 이으면 $1 + \frac{\lambda^\downarrow_1(G)}{-\lambda^\downarrow_n(G)} \le 1 + \lambda^\downarrow_1(G)$입니다. 변이 있으면 $\lambda^\downarrow_1(G) > 0$이므로([[largest-eigenvalue-and-degrees|가장 큰 고윳값과 차수]]의 (1)) $-\lambda^\downarrow_n(G) \ge 1$입니다.
:::

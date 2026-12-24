---
title: 인접행렬과 걸음의 개수
title_en: Adjacency Matrix and the Number of Walks
aliases: [인접행렬, 닫힌 걸음, 걸음의 개수, 인접행렬의 거듭제곱, 정칙 그래프, d-정칙 그래프, adjacency matrix, closed walk, number of walks, regular graph]
kind: theorem
field: combinatorics
msc: ["05C50", "05C38", "05A15"]
level: undergrad
summary: 그래프의 인접행렬과 정칙 그래프를 정의하고, 인접행렬의 거듭제곱의 성분이 두 꼭짓점 사이의 정해진 길이의 걸음의 개수라는 것을 증명한다. 길이 2인 걸음은 공통 이웃을 세고, 닫힌 걸음의 개수는 거듭제곱의 대각합이며, 길이 3인 닫힌 걸음은 삼각형을 여섯 번씩 센다. 대칭 무게에서는 무게의 곱의 합이 된다.
requires: [set-operations, function, injective-surjective-bijective, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, mathematical-induction, real-number-arithmetic, power-of-a-real-number, finite-product-of-reals, sum-over-a-finite-set, number-of-functions, counting-by-fibres, function-space-on-a-finite-set, matrix, transpose, matrix-vector-product, trace, determinant-and-trace-of-linear-map, power-of-linear-map, orthonormal-basis, self-adjoint-map, graph, degree-and-handshake-lemma, walk-and-path-in-a-graph, mantel-theorem, weighted-network, matrix-power-as-path-sum, symmetric-weight-operators]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "4.5.5 The adjacency matrix, Theorem 4.5.10 과 Remark 4.5.11, pp.120–121; 증명 pp.121–124, Exercise 4.7, p.124; 2.10. Closed walks and cycles, Definition 2.10.1 (a), p.47; 8.6. Regular bipartite graphs, Definition 8.6.1, p.354"
    checked: original
    note: "Theorem 4.5.10 은 꼭짓점 집합이 {1, …, n} 인 방향 다중그래프에서 행렬 C 의 k제곱의 (i, j) 성분이 i 에서 j 로 가는 길이 k 인 걸음의 개수라고 진술하고, Remark 4.5.11 이 C 를 'adjacency matrix' 라 부른다. 증명은 k 에 대한 귀납이고 귀납 단계에서 마지막 변을 떼어 낸다. 이 항목은 방향과 겹친 변이 없는 그래프에서 아무 유한집합을 꼭짓점 집합으로 두고, 첫걸음을 떼는 귀납으로 무게가 있는 꼴 (4)를 먼저 증명한 뒤 그래프의 경우를 얻는다. Exercise 4.7 은 꼭짓점이 셋인 방향 다중그래프에서 한 꼭짓점에서 자신으로 가는 길이 k 인 걸음의 개수를 묻는다. Definition 2.10.1 (a)는 첫 꼭짓점과 마지막 꼭짓점이 같은 걸음을 'closed walk' 라 하고, Definition 8.6.1 은 모든 차수가 k 인 다중그래프를 'k-regular' 라 한다."
  - ref: nica-spectral-graph-theory
    loc: "8절 Eigenvalues of graphs 의 First properties, 식 (5)와 그 아래 문단, p.48; 인접행렬의 정의 p.46; 1절 Graphs 의 정칙 그래프의 정의, p.4"
    checked: original
    note: "출처는 A^r 의 (u, v) 성분이 두 꼭짓점을 잇는 길이 r 인 경로의 개수라고 적고, 대각합이 닫힌 경로의 개수를 센다는 것과 r = 1, r = 2 의 값 0, 2|E| 를 적는다. 출처의 'path' 는 되돌아가는 것을 허락하므로(p.5) 이 사이트의 걸음이다. 같은 자리의 식 (5)는 이 대각합을 고윳값의 거듭제곱의 합으로 쓰는데, 그 부분은 이 단원의 마지막 항목에 있다. p.4 는 모든 꼭짓점의 차수가 같은 그래프를 'regular' 라 한다."
  - ref: mathlib4-spectral-graphs
    loc: "adjMatrix_pow_apply_eq_card_walk, AdjMatrix.lean:396; adjMatrix_mul_self_apply_self, AdjMatrix.lean:377; trace_adjMatrix, AdjMatrix.lean:374; adjMatrix_mulVec_const_apply_of_regular, AdjMatrix.lean:392"
    checked: original
    note: "차례로 (1), (2)의 대각성분의 경우, (3)의 길이 1 의 경우, 정칙 그래프의 정의에 이어 적은 등식의 형식 증명이다. 첫째 것은 이 항목처럼 인접행렬을 왼쪽에서 곱해 첫걸음을 떼는 귀납이다."
  - ref: sason-strongly-regular-friendship
    loc: "3.3절, Proposition 3.1 의 (3)과 그 증명, p.11"
    checked: original
    note: "강한 정칙 그래프의 삼각형의 개수를 셀 때 삼각형 하나가 꼭짓점 셋의 순서에 따라 여섯 번 세어진다고 적는다. (3)에서 k = 3 일 때의 6 과 같은 까닭이다."
  - ref: levin-discrete-mathematics
    loc: "2.1 Problems and Definitions, Preview Activity, source/sec_gt-intro.ptx:265"
    checked: original
    note: "행과 열이 꼭짓점에 대응하고 인접하면 1, 아니면 0 을 적은 표를 'adjacency matrix' 라 부르며 그래프 하나를 이 꼴로 준다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
대칭 무게 $a$와 인접 사상 $\mathrm{M}_a$, 함수 $e_x$와 $e_V$, 무게 $a^G$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]]의 것이고, 선형사상의 거듭제곱 $\mathrm{M}_a^k$($k$는 $0$ 이상인 정수, $\mathrm{M}_a^0 = i$)는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이다. 그래프와 $\Gamma_G(x)$는 [[graph|그래프]], 차수는 [[degree-and-handshake-lemma|차수와 악수 보조정리]], 걸음은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]], 삼각형은 [[mantel-theorem|만텔 정리]], 실수의 열의 곱은 [[finite-product-of-reals|실수의 유한 곱]]의 것이다.

**인접행렬.** $n$이 자연수이고 $G$가 꼭짓점 집합이 $\{1, \dots, n\}$인 그래프일 때, $(x, y)$ 성분이 $a^G(x, y)$인 $n \times n$ 행렬을 $G$의 **인접행렬**(adjacency matrix)이라 하고 $A_G$로 쓴다. 곧 $x$와 $y$가 인접하면 $1$, 인접하지 않으면 $0$이다. $A_G$는 [[self-adjoint-map|대칭행렬]]이고 대각성분이 모두 $0$이며, $T_{A_G} = \mathrm{M}_{a^G}$이다. 꼭짓점 집합이 이런 꼴이 아닌 그래프에서는 행렬 대신 사상 $\mathrm{M}_{a^G}$를 쓴다.

**정칙 그래프.** $d$가 $0$ 이상인 정수이고 그래프 $G = (V, E)$의 모든 꼭짓점의 차수가 $d$이면 $G$를 **$d$-정칙 그래프**($d$-regular graph)라 한다. 연결 그래프가 아니어도 된다. $a^G_x = \deg_G(x)$이므로 이때 모든 $x \in V$에서 $a^G_x = d$이고, 대칭 무게가 정하는 두 사상의 (2)의 (ii)에 의해 $\mathrm{M}_{a^G} e_V = d\, e_V$이다.

**닫힌 걸음.** 시작점과 끝점이 같은 걸음을 **닫힌 걸음**(closed walk)이라 한다. 걸음은 함수이므로, 같은 꼭짓점들을 같은 차례로 돌아도 시작점이 다르면 다른 닫힌 걸음이 될 수 있다. 길이 $0$인 걸음은 닫힌 걸음이다.

$G = (V, E)$가 그래프이고 $\mathrm{M} = \mathrm{M}_{a^G}$이며 $k$가 $0$ 이상인 정수라 하자. 다음이 성립한다.

1. (걸음의 개수) $x, y \in V$이면 $(\mathrm{M}^k e_y)(x)$는 $x$에서 $y$로 가는 길이 $k$인 걸음의 개수이다. $(\mathrm{M}^k e_V)(x)$는 $x$에서 시작하는 길이 $k$인 걸음의 개수이다. $V = \{1, \dots, n\}$이면 $(\mathrm{M}^k e_y)(x)$는 $A_G^k$의 $(x, y)$ 성분이다.
2. (길이 $2$) $x \ne y$이면 $(\mathrm{M}^2 e_y)(x) = |\Gamma_G(x) \cap \Gamma_G(y)|$이고, $(\mathrm{M}^2 e_x)(x) = \deg_G(x)$이다.
3. (닫힌 걸음) $G$의 길이 $k$인 닫힌 걸음의 개수는
   $$
   \sum_{x \in V} (\mathrm{M}^k e_x)(x) = \operatorname{tr} \mathrm{M}^k
   $$
   이다. $k = 0$이면 $|V|$, $k = 1$이면 $0$, $k = 2$이면 $2|E|$, $k = 3$이면 $G$의 삼각형의 개수의 $6$배이다.
4. (무게가 있을 때) $V$가 공집합이 아닌 유한집합이고 $a$가 $V$ 위의 대칭 무게라 하자. $x, y \in V$에 대하여 $\omega(0) = x$이고 $\omega(k) = y$인 함수 $\omega : \{0, \dots, k\} \to V$ 전체의 집합을 $\Omega_k(x, y)$라 하고, $h$번째 항이 $a(\omega(h - 1), \omega(h))$인 길이 $k$인 열의 곱을 $a(\omega)$로 쓴다($k = 0$이면 $1$이다). $\Omega_k(x, y)$는 유한집합이고
   $$
   (\mathrm{M}_a^k e_y)(x) = \sum_{\omega \in \Omega_k(x, y)} a(\omega)
   $$
   이다. $V$가 유한집합인 [[weighted-network|회로망]] $(V, c)$에서 $a = c$이면, 오른쪽은 $x$에서 $y$로 가는 $k$걸음 경로 $\omega$마다 지나는 전도도의 곱 $c(\omega)$를 더한 것과 같다.
:::

:::english
Symmetric weights $a$, the adjacency operator $\mathrm{M}_a$, the functions $e_x$ and $e_V$, and the weight $a^G$ are those of the entry on the two operators defined by a symmetric weight, and powers $\mathrm{M}_a^k$ of a linear map ($k$ a nonnegative integer, $\mathrm{M}_a^0 = i$) are as in the entry on powers of linear maps and matrices. Graphs and $\Gamma_G(x)$, degrees, walks, triangles, and products of finite sequences of real numbers are as in the entries on those notions.

**Adjacency matrix.** Let $n$ be a natural number and $G$ a graph with vertex set $\{1, \dots, n\}$. The $n \times n$ matrix whose $(x, y)$ entry is $a^G(x, y)$ is called the **adjacency matrix** of $G$ and is written $A_G$. The entry is $1$ if $x$ and $y$ are adjacent and $0$ if they are not. $A_G$ is a symmetric matrix, its diagonal entries are all $0$, and $T_{A_G} = \mathrm{M}_{a^G}$. For a graph whose vertex set is not of this form we use the operator $\mathrm{M}_{a^G}$ in place of a matrix.

**Regular graphs.** Let $d$ be a nonnegative integer. If every vertex of a graph $G = (V, E)$ has degree $d$, then $G$ is called a **$d$-regular graph**. It need not be connected. Since $a^G_x = \deg_G(x)$, we then have $a^G_x = d$ for all $x \in V$, and $\mathrm{M}_{a^G} e_V = d\, e_V$ by (2)(ii) of the entry on the two operators defined by a symmetric weight.

**Closed walks.** A walk whose starting point and end point coincide is called a **closed walk**. Since a walk is a function, going around the same vertices in the same order from a different starting point may give a different closed walk. A walk of length $0$ is a closed walk.

Let $G = (V, E)$ be a graph, $\mathrm{M} = \mathrm{M}_{a^G}$, and $k$ a nonnegative integer. The following hold.

1. (Number of walks) If $x, y \in V$, then $(\mathrm{M}^k e_y)(x)$ is the number of walks of length $k$ from $x$ to $y$. The value $(\mathrm{M}^k e_V)(x)$ is the number of walks of length $k$ starting at $x$. If $V = \{1, \dots, n\}$, then $(\mathrm{M}^k e_y)(x)$ is the $(x, y)$ entry of $A_G^k$.
2. (Length $2$) If $x \ne y$, then $(\mathrm{M}^2 e_y)(x) = |\Gamma_G(x) \cap \Gamma_G(y)|$, and $(\mathrm{M}^2 e_x)(x) = \deg_G(x)$.
3. (Closed walks) The number of closed walks of length $k$ in $G$ is
   $$
   \sum_{x \in V} (\mathrm{M}^k e_x)(x) = \operatorname{tr} \mathrm{M}^k .
   $$
   It is $|V|$ for $k = 0$, $0$ for $k = 1$, $2|E|$ for $k = 2$, and $6$ times the number of triangles of $G$ for $k = 3$.
4. (Weighted case) Let $V$ be a nonempty finite set and $a$ a symmetric weight on $V$. For $x, y \in V$ let $\Omega_k(x, y)$ be the set of all functions $\omega : \{0, \dots, k\} \to V$ with $\omega(0) = x$ and $\omega(k) = y$, and write $a(\omega)$ for the product of the sequence of length $k$ whose $h$th term is $a(\omega(h - 1), \omega(h))$ (it is $1$ if $k = 0$). Then $\Omega_k(x, y)$ is a finite set and
   $$
   (\mathrm{M}_a^k e_y)(x) = \sum_{\omega \in \Omega_k(x, y)} a(\omega).
   $$
   For a network $(V, c)$ with $V$ finite and $a = c$, the right-hand side equals the sum, over the $k$-step paths $\omega$ from $x$ to $y$, of the product $c(\omega)$ of the conductances along $\omega$.
:::

## 직관

$\mathrm{M}$을 한 번 쓰면 이웃의 값을 모읍니다. $e_y$에서 시작하면 첫 번째 결과는 $y$의 이웃에 $1$을 적은 함수이고, 한 번 더 쓰면 각 꼭짓점은 이웃들이 적어 둔 수를 더합니다. 이웃 $z$에 적힌 수가 "$z$에서 $y$로 가는 길이 $k$인 걸음의 개수"라면, $x$가 모은 합은 첫걸음을 $z$로 내디딘 다음 $y$까지 가는 걸음을 모든 $z$에 대하여 더한 것입니다. 그래서 $\mathrm{M}$을 쓸 때마다 걸음이 하나씩 길어집니다.

걸음은 온 길을 되돌아가도 됩니다. $(\mathrm{M}^2 e_x)(x)$가 차수인 것은 이웃으로 갔다가 바로 돌아오는 걸음이 이웃마다 하나씩 있기 때문입니다. 지나는 꼭짓점이 모두 다른 경로의 개수는 $\mathrm{M}$의 거듭제곱의 성분으로 바로 읽히지 않습니다.

길이 $3$인 닫힌 걸음은 되돌아갈 틈이 없어서 삼각형을 한 바퀴 도는 것뿐입니다. 시작하는 꼭짓점이 셋, 도는 방향이 둘이므로 삼각형 하나가 여섯 번 세어집니다. (3)이 유용한 것은 오른쪽의 대각합이 고윳값만으로 정해지는 수이기 때문입니다. 그 이야기는 이 단원의 마지막 항목에서 합니다.

## 증명

:::idea
무게가 있는 꼴 (4)를 $k$에 대한 귀납으로 먼저 증명한다. $\mathrm{M}_a^{k+1} = \mathrm{M}_a \circ \mathrm{M}_a^k$로 쓰면 바깥의 $\mathrm{M}_a$가 첫걸음을 내딛는 합이다. 그래프의 무게에서는 곱이 걸음일 때 $1$이고 아니면 $0$이므로 (4)의 합이 개수가 된다.
:::

:::hint
함수 $\omega : \{0, \dots, k + 1\} \to V$는 $\omega(1)$의 값과, 앞의 한 자리를 뗀 나머지로 정해집니다.
:::

:::hint
길이 $3$인 닫힌 걸음 $\omega$에서 $\omega(0)$, $\omega(1)$, $\omega(2)$는 둘씩 인접합니다. $\omega(0)$과 $\omega(2)$가 왜 인접한지 보십시오.
:::

:::proof
$A_G$에 관한 문장부터 본다. $a^G$가 대칭이므로 $A_G$는 대칭이고, $a^G(x, x) = 0$이므로 대각성분은 $0$이다. $T_{A_G} = \mathrm{M}_{a^G}$는 대칭 무게가 정하는 두 사상의 (4)의 (ii)이다.

**(4).** $\{0, \dots, k\}$는 유한집합이므로 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $\{0, \dots, k\}$에서 $V$로의 함수 전체의 집합은 유한집합이고, 그 부분집합 $\Omega_k(x, y)$도 유한집합이다. 등식을 $k$에 대한 귀납으로 모든 $x \in V$에서 증명한다($y$는 고정한다).

$k = 0$이면 $\mathrm{M}_a^0 e_y = e_y$이다. $x = y$이면 $\Omega_0(x, y)$의 원소는 $0$에서의 값이 $x$인 함수 하나이고 그 곱은 $1$이다. $x \ne y$이면 $\Omega_0(x, y) = \emptyset$이고 합은 $0$이다. 두 경우 모두 $e_y(x)$와 같다.

$k$에서 성립한다고 하자. 선형사상과 행렬의 거듭제곱의 (2)의 (i)에 의해 $\mathrm{M}_a^{k+1} = \mathrm{M}_a \circ \mathrm{M}_a^k$이므로
$$
\begin{aligned}
&(\mathrm{M}_a^{k+1} e_y)(x) \\
&= \sum_{z \in V} a(x, z) (\mathrm{M}_a^k e_y)(z) \\
&= \sum_{z \in V} \sum_{\eta \in \Omega_k(z, y)} a(x, z)\, a(\eta)
\end{aligned}
$$
이다. $\omega \in \Omega_{k+1}(x, y)$를 $\omega(1)$로 보내는 함수를 생각하면, $\omega(1) = z$인 $\omega$를 $\eta(h) = \omega(h + 1)$인 $\eta$로 보내는 함수는 $\{\omega \in \Omega_{k+1}(x, y) : \omega(1) = z\}$에서 $\Omega_k(z, y)$로의 전단사이다. 역은 앞에 $x$를 붙이는 것이다. 이때 실수의 유한 곱의 (6)에서 첫째 항을 떼면 $a(\omega) = a(x, z)\, a(\eta)$이다. 그러므로 유한집합 위의 합의 (3)과 (6)([[sum-over-a-finite-set|유한집합 위의 합]])에 의해 위의 합은 $\sum_{\omega \in \Omega_{k+1}(x, y)} a(\omega)$이다.

회로망에서 $\omega \in \Omega_k(x, y)$가 $k$걸음 경로가 아니면 $c(\omega(h - 1), \omega(h)) = 0$인 $h$가 있어 $c(\omega) = 0$이다. 그런 $\omega$를 합에서 빼도 값이 같다(유한집합 위의 합의 (5)의 (iii)).

**(1).** (4)를 $a = a^G$에 쓴다. $\omega \in \Omega_k(x, y)$가 $G$의 걸음이면 곱의 항이 모두 $1$이므로 $a^G(\omega) = 1$이고, 걸음이 아니면 $\{\omega(h - 1), \omega(h)\} \notin E$인 $h$가 있어 $a^G(\omega) = 0$이다. 따라서 합은 $x$에서 $y$로 가는 길이 $k$인 걸음의 개수이다. $e_V = \sum_{y \in V} e_y$이고 $\mathrm{M}^k$은 선형이므로 $(\mathrm{M}^k e_V)(x) = \sum_{y \in V} (\mathrm{M}^k e_y)(x)$이다. $x$에서 시작하는 길이 $k$인 걸음을 끝점에 따라 나누면([[counting-by-fibres|섬유로 나누어 세기]]의 (2)) 이 합은 그 전체의 개수이다. $V = \{1, \dots, n\}$이면 거듭제곱 항목의 (5)의 (i)에 의해 $\mathrm{M}^k = (T_{A_G})^k = T_{A_G^k}$이고, $T_{A_G^k} e_y$는 $A_G^k$의 $y$번째 열이다.

**(2).** $x$에서 $y$로 가는 길이 $2$인 걸음은 $z = \omega(1)$로 정해지고, $z$에 대한 조건은 $\{x, z\} \in E$이고 $\{z, y\} \in E$라는 것, 곧 $z \in \Gamma_G(x) \cap \Gamma_G(y)$이다. $x = y$이면 이 집합은 $\Gamma_G(x)$이고 원소가 $\deg_G(x)$개이다. (1)에 의해 두 등식이 성립한다.

**(3).** 길이 $k$인 닫힌 걸음을 시작점에 따라 나누면 (1)에 의해 그 개수는 $\sum_{x \in V} (\mathrm{M}^k e_x)(x)$이다. $h : \{1, \dots, n\} \to V$가 전단사이면 $e_{h(1)}, \dots, e_{h(n)}$은 정규직교 기저이고, 이 기저에 관한 $\mathrm{M}^k$의 행렬의 $j$번째 대각성분은 [[orthonormal-basis|정규직교 기저]]의 (4)에 의해 $\langle \mathrm{M}^k e_{h(j)}, e_{h(j)} \rangle = (\mathrm{M}^k e_{h(j)})(h(j))$이다. 이것들의 합이 $\operatorname{tr} \mathrm{M}^k$이다([[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]]).

$k = 0$이면 모든 항이 $1$이므로 합은 $|V|$이다. $k = 1$이면 $(\mathrm{M} e_x)(x) = a^G(x, x) = 0$이다. $k = 2$이면 (2)와 악수 보조정리(차수와 악수 보조정리의 (2))에 의해 $\sum_{x \in V} \deg_G(x) = 2|E|$이다.

$k = 3$이라 하자. $\omega$가 길이 $3$인 닫힌 걸음이면 $\{\omega(0), \omega(1)\}$, $\{\omega(1), \omega(2)\}$, $\{\omega(2), \omega(3)\} = \{\omega(2), \omega(0)\}$이 모두 변이므로 $\omega(0)$, $\omega(1)$, $\omega(2)$는 서로 다르고 둘씩 인접한다. 곧 $\{\omega(0), \omega(1), \omega(2)\}$는 $G$의 삼각형이다. 거꾸로 $\{p, q, r\}$이 삼각형이면 이 집합을 주는 닫힌 걸음은 $(\omega(0), \omega(1), \omega(2))$가 $p$, $q$, $r$을 한 번씩 늘어놓은 것이고, 그런 것은
$$
\begin{gathered}
(p, q, r),\ (p, r, q),\ (q, p, r), \\
(q, r, p),\ (r, p, q),\ (r, q, p)
\end{gathered}
$$
의 여섯이며 모두 걸음이다. 삼각형에 따라 나누어 세면 개수는 삼각형의 개수의 $6$배이다.
:::

:::remark[행렬의 거듭제곱과 경로의 합과의 관계]
$V = \{1, \dots, n\}$이고 $A$가 $(x, y)$ 성분이 $a(x, y)$인 행렬이면 $(\mathrm{M}_a^k e_y)(x)$는 $A^k$의 $(x, y)$ 성분이고, (4)는 [[matrix-power-as-path-sum|행렬의 거듭제곱과 경로의 합]]의 (3)을 이 $A$에 쓴 것과 같은 등식입니다. 그 항목의 "$n$단계 경로"는 여기서 합의 첨자로 쓴 함수 $\omega$이고, 그래프의 걸음이나 경로와는 다른 말입니다.
:::

## 예시와 반례

:::example[삼각형에 꼬리를 하나 붙인 그래프]
$V = \{1, 2, 3, 4\}$이고 변이 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$, $\{3, 4\}$인 그래프의 인접행렬과 그 제곱은
$$
\begin{aligned}
A_G &= \begin{pmatrix} 0 & 1 & 1 & 0 \\ 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 1 \\ 0 & 0 & 1 & 0 \end{pmatrix}, \\
A_G^2 &= \begin{pmatrix} 2 & 1 & 1 & 1 \\ 1 & 2 & 1 & 1 \\ 1 & 1 & 3 & 0 \\ 1 & 1 & 0 & 1 \end{pmatrix}
\end{aligned}
$$
입니다. 대각성분 $2, 2, 3, 1$은 차수이고 그 합 $8$은 변의 개수 $4$의 $2$배입니다. $(3, 4)$ 성분이 $0$인 것은 $3$과 $4$가 인접하지만 공통 이웃이 없기 때문입니다. $A_G^3$의 대각성분은 $2, 2, 2, 0$이고 합이 $6$이어서, 하나뿐인 삼각형 $\{1, 2, 3\}$이 여섯 번 세어졌습니다. 꼬리의 끝 $4$에서 시작하는 길이 $3$인 닫힌 걸음은 없습니다.
:::

:::example[모든 차수가 $d$인 그래프에서 한 점에서 시작하는 걸음]
모든 꼭짓점의 차수가 $d$이면 $\mathrm{M} e_V = d\, e_V$이므로 $\mathrm{M}^k e_V = d^k e_V$이고, (1)에 의해 어느 꼭짓점에서 시작하든 길이 $k$인 걸음은 $d^k$개입니다. 걸음마다 다음 이웃을 고르는 방법이 $d$가지라는 것과 맞습니다. $d = 0$이고 $k = 0$일 때도 $0^0 = 1$이어서 길이 $0$인 걸음 하나와 맞습니다.
:::

:::counterexample[네 꼭짓점을 도는 사이클에서 경로를 세려는 시도]
$V = \{1, 2, 3, 4\}$, $E = \{\{1, 2\}, \{2, 3\}, \{3, 4\}, \{1, 4\}\}$이라 합시다. $1$에서 $2$로 가는 길이 $3$인 걸음은 $(1, 2, 1, 2)$, $(1, 2, 3, 2)$, $(1, 4, 1, 2)$, $(1, 4, 3, 2)$의 넷이고, $A_G^3$의 $(1, 2)$ 성분도 $4$입니다. 이 가운데 경로, 곧 꼭짓점이 모두 다른 걸음은 $(1, 4, 3, 2)$ 하나입니다. (1)의 "걸음"을 "경로"로 바꾸면 이 그래프에서 거짓입니다.
:::

## 확인 질문

:::check[꼭짓점이 하나인 그래프에서 (1)은 무엇을 말하는가?]
$V = \{v\}$이고 변이 없으므로 $\mathrm{M}$은 영사상입니다. $k = 0$이면 $(\mathrm{M}^0 e_v)(v) = 1$이고 길이 $0$인 걸음이 하나 있습니다. $k \ge 1$이면 $\mathrm{M}^k = 0$이고, 변이 없으므로 길이 $k$인 걸음도 없습니다.
:::

:::check[$x \ne y$인 모든 $x, y$에서 $(\mathrm{M}^2 e_y)(x) = 0$인 그래프는 어떤 모양인가?]
(2)에 의해 서로 다른 두 꼭짓점에 공통 이웃이 없다는 뜻입니다. 한 꼭짓점의 이웃이 둘 이상이면 그 두 이웃이 공통 이웃을 가지므로, 모든 꼭짓점의 차수가 $1$ 이하입니다. 거꾸로 차수가 모두 $1$ 이하이면 두 꼭짓점의 공통 이웃 $z$는 차수가 $2$ 이상이어야 하므로 있을 수 없습니다. 곧 서로 끝점을 나누지 않는 변들과 고립된 꼭짓점들로 이루어진 그래프입니다.
:::

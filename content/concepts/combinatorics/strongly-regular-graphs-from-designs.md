---
title: 설계에서 얻는 강한 정칙 그래프
title_en: Strongly Regular Graphs from Designs
aliases: [strongly regular graphs from designs, 설계의 블록 그래프, block graph of a design, 라틴 방진 그래프, Latin square graph]
kind: theorem
field: combinatorics
msc: ["05E30", "05B05", "05B15"]
level: undergrad
summary: 두 점을 담은 블록이 하나인 설계에서 만나는 블록을 이으면 강한 정칙 그래프가 된다. 직교 배열에서 한 좌표가 같은 원소를 이어도 그렇다. 거꾸로 공통 이웃의 개수가 언제나 같은 강한 정칙 그래프는 이웃 집합으로 대칭 설계를 준다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, cartesian-product, finite-set, number-of-elements-is-unique, disjoint-union-count, number-of-functions, double-counting, graph, degree-and-handshake-lemma, adjacency-matrix-and-walks, strongly-regular-graph, block-design, fisher-inequality, symmetric-design, block-design-examples, latin-square, orthogonal-latin-squares, bound-on-orthogonal-latin-squares, steiner-triple-system, bose-construction]
proof: full
sources:
  - ref: potapov-perfect-combinatorial-structures
    loc: "17.4절 Systems of mutually orthogonal Latin squares, Proposition 17.9 와 그 증명, p.182–183. 20.2절, p.214. 20.6절 Problem 164, p.223"
    checked: original
    note: "Proposition 17.9 가 (2)이다. 출처는 직교 배열을 최소 거리가 정해진 부호로 적고 좌표의 개수를 n, 기호의 개수를 q 로 쓰며, 좌표가 하나 더 많으면 완전그래프라는 것도 적는다. p.182 의 증명은 거리가 n − 1 인 두 원소의 공통 이웃을 q − 2 개로 센다. 이것은 두 원소가 함께 갖는 항을 그대로 갖는 이웃만 센 것이고, 좌표가 셋 이상이면 두 원소와 서로 다른 좌표에서 만나는 이웃 (g − 1)(g − 2) 개가 더 있다. 이 항목의 (2)는 그것까지 센다. p.214 는 공통 이웃의 두 수가 같은 강한 정칙 그래프의 인접행렬의 행이 대칭 설계의 블록이고 거꾸로도 된다고 적으며, 이것이 (3)이다. Problem 164 는 서로 다른 두 꼭짓점의 공통 이웃의 수가 λ 와 λ + 2 인 강한 정칙 그래프에서 인접행렬에 단위행렬을 더해 대칭 설계를 얻는 문제이고, (3)의 (i)과 비슷하게 행을 블록으로 읽는다."
  - ref: nica-spectral-graph-theory
    loc: "Example 4.2, p.20; Example 4.4와 4.5, Theorem 4.8, p.21"
    checked: original
    note: "Example 4.4 의 룩 그래프는 (2)에서 g = 2 인 경우이고 매개변수가 같다. Example 4.5 는 K₄ × K₄ 의 두 공통 이웃 수가 모두 2 라고 적는다. '점이 열여섯 개인 대칭 설계'의 첫 그래프이다. Theorem 4.8 의 (i)은 군으로 만든 그래프의 매개변수 (n², 3n − 3, n, 6) 을 주고, 이것은 (2)에서 g = 3 인 때의 매개변수이다. Example 4.2 의 C₄ 는 n = 2, g = 2 인 확인 질문의 그래프이다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "2.3절 Example 2.3.2의 (ii), p.43"
    checked: original
    note: "위수 n 인 라틴 방진의 칸을 꼭짓점으로 하고 행, 열, 기호 가운데 하나가 같은 칸을 이은 그래프가 매개변수 (n², 3(n − 1), n, 6) 인 강한 정칙 그래프라고 적는다. (2)에서 g = 3 인 경우이다. 증명은 적지 않는다."
  - ref: sason-strongly-regular-friendship
    loc: "Example 3.1, p.14; Example 3.2, p.15"
    checked: original
    note: "Example 3.2 는 완전그래프 Kₙ 의 선그래프의 매개변수를 적는다. '두 점짜리 블록'의 블록 그래프와 같은 그래프이다. Example 3.1 은 K₄ □ K₄ 의 매개변수가 (16, 6, 2, 2) 라고 적는다. '점이 열여섯 개인 대칭 설계'의 첫 그래프이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
그래프, 인접, 이웃 집합 $\Gamma_G(x)$, 완전그래프는 [[graph|그래프]]의 것이고, 매개변수 $(n, k, a, c)$인 강한 정칙 그래프는 [[strongly-regular-graph|강한 정칙 그래프]]의 것이다. 네 수는 차례로 꼭짓점의 개수, 차수, 인접한 두 꼭짓점의 공통 이웃의 개수, 서로 다르고 인접하지 않은 두 꼭짓점의 공통 이웃의 개수이다. $2$-$(v, k, \lambda)$ 설계는 [[block-design|블록 설계]], 대칭 설계는 [[symmetric-design|대칭 설계]], 직교 배열은 [[orthogonal-latin-squares|직교하는 라틴 방진과 직교 배열]]의 것이다. 다음이 성립한다.

1. (**설계의 블록 그래프**) $(X, (B_t)_{t \in T})$가 $2$-$(v, k, 1)$ 설계이고, 블록이 $b$개, 한 점을 담은 블록이 $r$개라 하자. 꼭짓점 집합이 $T$이고, 서로 다른 $t, t' \in T$가 인접한 것이 정확히 $B_t \cap B_{t'} \ne \emptyset$일 때인 그래프를 $G$라 하자.
   - (i) $v > k^2 - k + 1$이면 $G$는 매개변수가
     $$
     \begin{aligned}
     (b,\ & k(r - 1), \\
     & r - 2 + (k - 1)^2,\ k^2)
     \end{aligned}
     $$
     인 강한 정칙 그래프이다.
   - (ii) $v \le k^2 - k + 1$이면 $v = k^2 - k + 1$이고, 어느 두 블록도 만나며 $G$는 완전그래프이다.
2. (직교 배열의 그래프) $n \ge 2$, $g \ge 2$가 정수이고 $\mathcal{A}$가 좌표가 $g$개이고 위수가 $n$인 직교 배열이라 하자. 꼭짓점 집합이 $\mathcal{A}$이고, 서로 다른 두 원소가 인접한 것이 정확히 어떤 좌표에서 같은 항을 가질 때인 그래프를 $G$라 하자.
   - (i) $g \le n$이면 $G$는 매개변수가
     $$
     \begin{aligned}
     (n^2,\ & g(n - 1), \\
     & n - 2 + (g - 1)(g - 2), \\
     & g(g - 1))
     \end{aligned}
     $$
     인 강한 정칙 그래프이다.
   - (ii) $g > n$이면 $g = n + 1$이고 $G$는 완전그래프이다.
3. (대칭 설계와 $a = c$)
   - (i) $G = (V, E)$가 매개변수 $(n, k, a, a)$인 강한 정칙 그래프이고 $a \ge 1$이면, $V$로 첨수가 붙은 족 $(\Gamma_G(x))_{x \in V}$에 대하여 $(V, (\Gamma_G(x))_{x \in V})$는 대칭 $2$-$(n, k, a)$ 설계이다.
   - (ii) 거꾸로 $(X, (B_x)_{x \in X})$가 $X$ 자신으로 첨수가 붙은 대칭 $2$-$(v, k, \lambda)$ 설계이고 $k \le v - 2$이며, 모든 $x, y \in X$에서 $x \notin B_x$이고 $x \in B_y$인 것과 $y \in B_x$인 것이 같다고 하자. 그러면 모든 $x$에서 $\Gamma_G(x) = B_x$인 $X$ 위의 그래프 $G$가 하나 있고, $G$는 매개변수 $(v, k, \lambda, \lambda)$인 강한 정칙 그래프이다.
   - (iii) $g \ge 2$가 정수이고 좌표가 $g$개이며 위수가 $2g$인 직교 배열이 있으면 대칭 $2$-$(4g^2, 2g^2 - g, g^2 - g)$ 설계가 있다.
:::

:::english
Graphs, adjacency, the neighbourhood $\Gamma_G(x)$ and complete graphs are those of the item on graphs, and strongly regular graphs with parameters $(n, k, a, c)$ are those of the item on strongly regular graphs. The four numbers are, in this order, the number of vertices, the degree, the number of common neighbours of two adjacent vertices, and the number of common neighbours of two distinct non-adjacent vertices. $2$-$(v, k, \lambda)$ designs, symmetric designs and orthogonal arrays are those of the respective items. The following hold.

1. (**Block graph of a design**) Let $(X, (B_t)_{t \in T})$ be a $2$-$(v, k, 1)$ design with $b$ blocks and with $r$ blocks containing each point. Let $G$ be the graph with vertex set $T$ in which distinct $t, t' \in T$ are adjacent if and only if $B_t \cap B_{t'} \ne \emptyset$.
   - (i) If $v > k^2 - k + 1$, then $G$ is a strongly regular graph with parameters
     $$
     \begin{aligned}
     (b,\ & k(r - 1), \\
     & r - 2 + (k - 1)^2,\ k^2).
     \end{aligned}
     $$
   - (ii) If $v \le k^2 - k + 1$, then $v = k^2 - k + 1$, any two blocks meet, and $G$ is a complete graph.
2. (Graph of an orthogonal array) Let $n \ge 2$ and $g \ge 2$ be integers, and let $\mathcal{A}$ be an orthogonal array with $g$ coordinates and order $n$. Let $G$ be the graph with vertex set $\mathcal{A}$ in which two distinct elements are adjacent if and only if they have the same entry in some coordinate.
   - (i) If $g \le n$, then $G$ is a strongly regular graph with parameters
     $$
     \begin{aligned}
     (n^2,\ & g(n - 1), \\
     & n - 2 + (g - 1)(g - 2), \\
     & g(g - 1)).
     \end{aligned}
     $$
   - (ii) If $g > n$, then $g = n + 1$ and $G$ is a complete graph.
3. (Symmetric designs and $a = c$)
   - (i) If $G = (V, E)$ is a strongly regular graph with parameters $(n, k, a, a)$ and $a \ge 1$, then for the family $(\Gamma_G(x))_{x \in V}$ indexed by $V$, $(V, (\Gamma_G(x))_{x \in V})$ is a symmetric $2$-$(n, k, a)$ design.
   - (ii) Conversely, let $(X, (B_x)_{x \in X})$ be a symmetric $2$-$(v, k, \lambda)$ design indexed by $X$ itself with $k \le v - 2$, and suppose that for all $x, y \in X$ we have $x \notin B_x$, and $x \in B_y$ if and only if $y \in B_x$. Then there is exactly one graph $G$ on $X$ with $\Gamma_G(x) = B_x$ for all $x$, and $G$ is a strongly regular graph with parameters $(v, k, \lambda, \lambda)$.
   - (iii) If $g \ge 2$ is an integer and there is an orthogonal array with $g$ coordinates and order $2g$, then there is a symmetric $2$-$(4g^2, 2g^2 - g, g^2 - g)$ design.
:::

## 직관

버스 노선이 여러 개 있는 도시를 생각합니다. 어느 두 정류장을 골라도 둘을 모두 지나는 노선이 꼭 하나 있습니다. 이제 정류장은 잊고 노선끼리의 관계만 봅니다. 두 노선이 어느 정류장에서 만나면 "환승할 수 있다"고 합시다. 두 노선 사이를 다른 노선 하나를 거쳐 갈아타는 방법은 몇 가지일까요? 두 노선이 만나지 않으면 이쪽 정류장 $k$개와 저쪽 정류장 $k$개를 하나씩 짝지을 때마다 노선이 하나씩 있으므로 $k^2$가지입니다. 만날 때의 개수도 정류장의 배치와 관계없이 정해집니다. 이렇게 두 꼭짓점이 인접한지만으로 공통 이웃의 수가 정해지는 것이 강한 정칙 그래프입니다.

(2)도 같은 셈입니다. $g = 2$이면 $n \times n$ 판의 칸들을 가로줄과 세로줄로 잇고, $g = 3$이면 라틴 방진에서 같은 기호가 적힌 칸도 잇습니다.

노선이 너무 많이 만나면 이야기가 싱거워집니다. 어느 두 노선도 만나면 모든 꼭짓점이 인접해 완전그래프가 됩니다. (1)의 (ii)와 (2)의 (ii)가 이 경우이고, 앞은 유한 사영평면, 뒤는 직교하는 라틴 방진이 가장 많은 경우입니다.

## 증명

:::idea
공통 이웃을 두 종류로 나누어 센다. 두 꼭짓점이 만나는 자리를 함께 지나는 것과, 두 꼭짓점과 서로 다른 자리에서 만나는 것이다.
:::

:::hint
$L$이 블록이고 $x \notin L$일 때, $x$를 담은 블록 $r$개 가운데 $L$과 만나는 것은 몇 개입니까?
:::

:::hint
직교 배열의 두 원소가 서로 다른 두 좌표에서 같으면 두 원소는 같습니다.
:::

:::proof
**(1).** 블록 설계의 (5)에 의해 서로 다른 두 블록은 많아야 한 점에서 만나고 블록이 서로 다르다. 블록 설계의 (1)에 의해 $r(k - 1) = v - 1$이므로, $v > k^2 - k + 1$인 것은 $r > k$인 것과 같다. [[fisher-inequality|피셔 부등식]]의 (2)에 의해 $r \ge k$이고 $r = k$이면 $v = k^2 - k + 1$이다.

$L$이 블록이고 $x$가 $L$에 들지 않은 점이면, $L$의 점 $y$마다 $x$와 $y$를 담은 블록이 하나 있고, $L$과 두 점에서 만나는 다른 블록은 없으므로 이 블록들은 서로 다르다. 따라서 $x$를 담은 블록 가운데 $L$과 만나는 것은 정확히 $k$개이다. 이것을 (ㄱ)이라 하자.

(ii) $r = k$이고 $L$, $M$이 서로 다른 블록이면, $|M| = |L|$이므로 $M$에는 $L$에 들지 않은 점 $x$가 있다. $x$를 담은 블록은 $k$개이고 (ㄱ)에 의해 모두 $L$과 만난다. 곧 $L \cap M \ne \emptyset$이다.

(i) $r > k$라 하자. 블록 $L$과 만나는 다른 블록은 $L$의 점 하나를 담은 $r - 1$개씩이고, 두 점에서 겹치지 않으므로 모두 $k(r - 1)$개이다. $r > k \ge 2$이므로 이것은 $1$ 이상이다. $v > k$이므로 $L$에 들지 않은 점이 있고, (ㄱ)에 의해 그 점을 담은 블록 가운데 $r - k > 0$개는 $L$과 만나지 않는다. 따라서 차수는 $b - 2$ 이하이다.

$L$과 $M$이 점 $z$에서 만난다고 하자. 두 블록과 모두 만나는 다른 블록은 두 종류이다. $z$를 담은 것은 $r - 2$개이다. $z$를 담지 않은 것은 $L - \{z\}$의 한 점과 $M - \{z\}$의 한 점을 담는다. 거꾸로 그런 두 점의 쌍은 $(k - 1)^2$개이고, 두 점은 서로 다르며 쌍마다 둘을 담은 블록이 하나 있다. 이 블록은 $L$도 $M$도 아니고 $z$를 담지 않는다. $L$이라면 $M$의 점을 $z$ 말고도 담게 되고, $z$를 담으면 $L$과 두 점에서 만나 $L$이 되기 때문이다. 이 블록이 $L$, $M$과 만나는 점은 하나씩이므로 쌍이 다르면 블록이 다르다. 따라서 공통 이웃은 $r - 2 + (k - 1)^2$개이다.

$L \cap M = \emptyset$이면 $L$의 점과 $M$의 점의 쌍 $k^2$개마다 둘을 담은 블록이 하나 있고, 이것은 $L$도 $M$도 아니며, 같은 까닭으로 쌍이 다르면 다르다. 공통 이웃은 모두 이렇게 나오므로 $k^2$개이다.

**(2).** 직교하는 라틴 방진과 직교 배열의 (3)의 (i)에 의해 $|\mathcal{A}| = n^2$이고, 서로 다른 두 좌표에서 항을 정하면 그런 항을 갖는 원소가 정확히 하나이다. 특히 서로 다른 두 원소가 같은 항을 갖는 좌표는 많아야 하나이다.

$p \in \mathcal{A}$이고 $i$가 좌표이면, $i$번째 항이 $p$와 같은 원소는 다른 좌표 하나의 항을 $n$가지로 정할 때마다 하나씩이므로 $n$개이고, $p$를 빼면 $n - 1$개이다. 좌표가 다르면 이 원소들도 다르므로 $p$의 차수는 $g(n - 1)$이다.

(ii) $g > n$이면 [[bound-on-orthogonal-latin-squares|직교하는 라틴 방진의 상한]]의 (1)에 의해 $g = n + 1$이고, 그 (2)에 의해 서로 다른 어느 두 원소도 한 좌표에서 같은 항을 가지므로 $G$는 완전그래프이다.

(i) $g \le n$이면
$$
\begin{aligned}
&n^2 - 1 - g(n - 1) \\
&\quad = (n - 1)(n + 1 - g) \ge 1
\end{aligned}
$$
이므로 $1 \le g(n - 1) \le n^2 - 2$이다. 서로 다른 $p, q \in \mathcal{A}$를 잡고, 서로 다른 두 좌표의 순서쌍 $(j, l)$에 대하여 $j$번째 항이 $p$와 같고 $l$번째 항이 $q$와 같은 하나뿐인 원소를 $w_{j,l}$이라 하자.

$p$와 $q$가 인접하지 않으면 모든 좌표에서 두 항이 다르다. $w_{j,l}$은 $l$번째 항이 $p$와 다르고 $j$번째 항이 $q$와 다르므로 $p$도 $q$도 아닌 공통 이웃이다. 거꾸로 공통 이웃 $w$가 $p$와 $j$번째 항이, $q$와 $l$번째 항이 같으면 $j \ne l$이고 $w = w_{j,l}$이다. $w$가 $p$, $q$와 같은 항을 갖는 좌표는 하나씩이므로 $(j, l)$은 $w$로 정해진다. 따라서 공통 이웃은 $g(g - 1)$개이다.

$p$와 $q$가 인접하고 $i$번째 항이 같다고 하자. 다른 좌표에서는 모두 다르다. $i$번째 항이 $p$, $q$와 같은 다른 원소는 $n - 2$개이고 모두 공통 이웃이다. $i$번째 항이 다른 공통 이웃 $w$는 $p$와 $j$번째, $q$와 $l$번째 항이 같고 $j, l \ne i$, $j \ne l$이므로 $w = w_{j,l}$이다. 거꾸로 $i$가 아닌 서로 다른 $j$, $l$에서 $w_{j,l}$은 앞에서와 같이 $p$도 $q$도 아닌 공통 이웃이고, $i$번째 항이 $p$와 같다면 $p$와 두 좌표에서 같아 $p$가 되므로 $i$번째 항은 다르다. $(j, l)$은 앞에서처럼 $w$로 정해지므로 이런 것은 $(g - 1)(g - 2)$개이다.

**(3).** (i) $B_x = \Gamma_G(x)$라 하자. $|B_x| = k$이다. $y, z \in V$가 서로 다르면 $y, z \in B_x$인 것은 $x$가 $y$와 $z$의 공통 이웃인 것이므로, 그런 $x$는 $y$와 $z$가 인접하든 아니든 $a$개이다. 강한 정칙 그래프의 정의와 (1)에 의해 $k \le n - 2$이고 $k \ge a + 1 \ge 2$이므로 $2$-$(n, k, a)$ 설계이다. 첨수가 $|V| = n$개이므로 대칭 설계이다.

(ii) $x$와 $y$가 인접한 것을 $y \in B_x$로 정하면, 가정에 의해 대칭이고 자신과 인접한 점이 없으므로 그래프 $G$가 되고 $\Gamma_G(x) = B_x$이다. 이웃 집합이 그래프를 정하므로 $G$는 하나이다. 차수는 $k$이고 $1 \le k \le v - 2$이다. 서로 다른 $y$, $z$의 공통 이웃은 $y, z \in B_x$인 $x$이므로 $\lambda$개이다.

(iii) (2)의 (i)에서 $n = 2g \ge g$이면 $a = 2g - 2 + (g - 1)(g - 2) = g^2 - g$이고 $c = g(g - 1)$이므로 $a = c \ge 2$이다. 차수는 $g(2g - 1)$이고 꼭짓점은 $4g^2$개이므로 (i)을 쓴다.
:::

## 예시와 반례

:::example[두 점짜리 블록]
$v \ge 4$이고 원소가 $2$개인 부분집합 전부를 블록으로 하면 $2$-$(v, 2, 1)$ 설계이고 $r = v - 1$입니다. $4 > 2^2 - 2 + 1 = 3$이므로 (1)에 의해 블록 그래프는 매개변수가 $\left(\frac{v(v-1)}{2},\ 2(v - 2),\ v - 2,\ 4\right)$인 강한 정칙 그래프입니다. $v = 4$이면 $(6, 4, 2, 4)$이고, 여섯 블록 가운데 서로 만나지 않는 것은 세 쌍입니다.
:::

:::example[점이 열여섯 개인 대칭 설계]
$g = 2$, $n = 4$이면 $4 \times 4$ 판에서 같은 줄의 칸을 이은 그래프이고 매개변수는 $(16, 6, 2, 2)$입니다. (3)의 대칭 $2$-$(16, 6, 2)$ 설계는 [[block-design-examples|블록 설계의 예]]의 (6)에 있는 것입니다. $g = 3$이면 위수 $6$인 라틴 방진 하나로 좌표가 셋인 직교 배열을 얻고, 매개변수 $(36, 15, 6, 6)$과 대칭 $2$-$(36, 15, 6)$ 설계가 나옵니다.
:::

:::example[위수 15인 슈타이너 삼중계]
[[bose-construction|보스의 구성]]에서 $m = 2$로 두면 $\operatorname{STS}(15)$가 있습니다. $k = 3$, $r = 7$, $b = 35$이므로 블록 그래프의 매개변수는 $(35, 18, 9, 9)$입니다. 여기서도 $a = c$이므로 (3)에 의해 대칭 $2$-$(35, 18, 9)$ 설계를 얻습니다.
:::

:::counterexample[a와 c가 다르면]
[[steiner-triple-system|슈타이너 삼중계]] $\operatorname{STS}(9)$의 블록 그래프는 $b = 12$, $r = 4$에서 매개변수가 $(12, 9, 6, 9)$입니다. 이웃 집합 $12$개는 모두 원소가 $9$개이지만, 두 꼭짓점을 함께 담은 이웃 집합은 두 꼭짓점이 인접하면 $6$개, 아니면 $9$개입니다. 개수가 일정하지 않으므로 $2$-설계가 아닙니다.
:::

## 확인 질문

:::check[$\operatorname{STS}(7)$의 블록 그래프는 강한 정칙 그래프입니까?]
아닙니다. $k = 3$이고 $7 = 3^2 - 3 + 1$이므로 어느 두 블록도 만나고 블록 그래프는 꼭짓점이 일곱 개인 완전그래프입니다. 강한 정칙 그래프의 정의는 완전그래프를 뺍니다.
:::

:::check[$n = 2$, $g = 2$이면 (2)의 그래프는 무엇입니까?]
$2 \times 2$ 판의 네 칸을 같은 줄끼리 이은 것으로 꼭짓점이 넷인 사이클입니다. 매개변수는 $(4, 2, 0, 2)$이고 식의 값 $n - 2 + (g - 1)(g - 2) = 0$, $g(g - 1) = 2$와 맞습니다.
:::

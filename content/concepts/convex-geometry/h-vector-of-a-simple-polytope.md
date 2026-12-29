---
title: 단순 다포체의 h-벡터
title_en: The h-Vector of a Simple Polytope
aliases: [h-벡터, 단순 다포체의 h-수, h-vector, h-numbers, h-vector of a simple polytope]
kind: definition
field: convex-geometry
msc: ["52B05", "52B11"]
level: undergrad
summary: "단순 다포체의 꼭짓점에서 값이 모두 다른 선형함수를 잡고, 내려가는 모서리가 i개인 꼭짓점의 수를 센다. 이 수들은 차원마다 센 면의 수로 적히므로 선형함수를 어떻게 잡아도 같다. 이것을 늘어놓은 것이 h-벡터이고, 거꾸로 면의 수는 h-벡터로 정해진다."
requires: [binomial-coefficient, binomial-coefficient-identities, number-of-subsets-of-given-size, counting-by-fibres, sum-over-a-finite-set, power-of-a-real-number, polytope, face-of-a-polytope, faces-by-active-inequalities, polytopes-in-the-plane, face-lattice-of-a-polytope, simple-and-simplicial-polytopes, euler-relation-for-polytopes, linear-functions-separating-vertices]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "7.3 절, p.124–126; Definition 7.5, p.126"
    checked: original
    note: "출처는 단체 복합체에서 면의 수로 적은 식으로 h-벡터를 정하고(Definition 7.5), 껍질 벗기기(shelling)로 h_i 가 무엇의 개수인지 읽는다. 이 항목은 극쌍대 쪽인 단순 다포체에서 선형함수로 센 개수를 정의로 삼고, 면의 수로 적은 식을 (3)으로 증명한다. 출처의 식과 잇는 것은 단체 다포체의 h-벡터 항목이다. (2)의 꼴은 출처의 p.125 의 식 (∗)에 대응한다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.3 절, 'h-vectors', p.87"
    checked: original
    note: "출처는 단체 다포체의 h-벡터를 면의 수로 정한다. 출처의 f_i 는 (i − 1)차원 면의 수이므로 이 항목의 f_{i−1} 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$, $m$은 자연수이고 $P \subseteq \mathbb{R}^n$은 $\dim P = d$인 [[simple-and-simplicial-polytopes|단순 다포체]]이다. $d < n$이어도 되고 $d = 0$이어도 된다. 면과 꼭짓점과 모서리와 패싯은 [[face-of-a-polytope|다포체의 면]]의 것이고 $\operatorname{ext} P$는 꼭짓점 전체의 집합이다. $f_k(P)$는 [[euler-relation-for-polytopes|다포체의 오일러 관계]]의 것으로 $P$의 $k$차원 면의 개수이다. $f_d(P) = 1$이고 $f_0(P) = |\operatorname{ext} P|$이다. $C(i, k)$는 [[binomial-coefficient|이항계수]]이고, $k > i$이면 $C(i, k) = 0$이다. 합은 [[sum-over-a-finite-set|유한집합 위의 합]], $(-1)^k$는 [[power-of-a-real-number|실수의 거듭제곱]]이다.

"$c$가 $\operatorname{ext} P$를 가른다"와 $\operatorname{down}_c(v, F)$는 [[linear-functions-separating-vertices|꼭짓점을 가르는 선형함수]]의 것이다. $\operatorname{down}_c(v, P)$는 $v$를 품는 $P$의 모서리 가운데 $v$에서 내려가는 것의 개수이다. $P$가 단순 다포체이므로 꼭짓점마다 그것을 품는 모서리가 정확히 $d$개이고, $0 \le \operatorname{down}_c(v, P) \le d$이다.

**$h$-벡터.** $c \in \mathbb{R}^n$이 $\operatorname{ext} P$를 가르고 $i \in \{0, 1, \dots, d\}$일 때
$$
\begin{aligned}
h_i^c(P) = |\{&v \in \operatorname{ext} P : \\
&\operatorname{down}_c(v, P) = i\}|
\end{aligned}
$$
로 둔다. $\operatorname{ext} P$를 가르는 $c$는 늘 있고, 아래 (3)에 의해 $h_i^c(P)$는 $c$를 어떻게 잡아도 같다. 이 수를 $h_i(P)$로 쓰고
$$
h(P) = (h_0(P), h_1(P), \dots, h_d(P))
$$
를 단순 다포체 $P$의 **$h$-벡터**($h$-vector)라 한다.

다음이 성립한다.

1. (수열의 뒤집기) $a_0, \dots, a_d$와 $b_0, \dots, b_d$가 실수라 하자. 다음 둘은 서로 같은 조건이다.
   - (i) 모든 $k \in \{0, \dots, d\}$에서 $a_k = \sum_{i=0}^{d} C(i, k)\,b_i$이다.
   - (ii) 모든 $i \in \{0, \dots, d\}$에서 $b_i = \sum_{k=i}^{d} (-1)^{k-i}\,C(k, i)\,a_k$이다.
2. (면의 수) $c$가 $\operatorname{ext} P$를 가르면 모든 $k \in \{0, \dots, d\}$에서
   $$
   f_k(P) = \sum_{i=0}^{d} C(i, k)\,h_i^c(P)
   $$
   이다.
3. ($c$와 상관없다) $c$가 $\operatorname{ext} P$를 가르면 모든 $i \in \{0, \dots, d\}$에서
   $$
   \begin{aligned}
   h_i^c(P) &= \sum_{k=i}^{d} (-1)^{k-i} \\
   &\qquad \cdot C(k, i)\,f_k(P)
   \end{aligned}
   $$
   이다. 오른쪽에는 $c$가 없다. 실수 $g_0, \dots, g_d$가 모든 $k \in \{0, \dots, d\}$에서 $f_k(P) = \sum_{i=0}^{d} C(i, k)\,g_i$를 만족하면 모든 $i$에서 $g_i = h_i(P)$이다.
4. (값)
   - (i) $h_i(P)$는 $0$ 이상인 정수이고 $h_0(P) = h_d(P) = 1$, $\sum_{i=0}^{d} h_i(P) = f_0(P)$이다.
   - (ii) $d \ge 1$이면 $h_{d-1}(P) = f_{d-1}(P) - d$이다. $f_{d-1}(P)$는 패싯의 수이다.
   - (iii) $d = 0$이면 $h(P) = (1)$, $d = 1$이면 $h(P) = (1, 1)$, $d = 2$이면 $h(P) = (1, f_0(P) - 2, 1)$이다.
5. (면의 $h$-벡터) $F$가 $P$의 공집합이 아닌 $k$차원 면이고 $c$가 $\operatorname{ext} P$를 가른다고 하자. $F$는 단순 다포체이고, 모든 $i \in \{0, \dots, k\}$에서
   $$
   \begin{aligned}
   h_i(F) = |\{&v \in \operatorname{ext} F : \\
   &\operatorname{down}_c(v, F) = i\}|
   \end{aligned}
   $$
   이다. 곧 $c$ 하나로 $P$의 모든 면의 $h$-벡터를 셀 수 있다.
6. (조합적으로 같은 다포체) $P' \subseteq \mathbb{R}^m$이 $P$와 [[face-lattice-of-a-polytope|조합적으로 같은]] 다포체이면 $P'$은 단순 다포체이고 $h(P') = h(P)$이다.
:::

:::english
$n$ and $m$ are natural numbers and $P \subseteq \mathbb{R}^n$ is a simple polytope with $\dim P = d$; $d < n$ and $d = 0$ are allowed. Faces, vertices, edges and facets are those of the entry on faces of a polytope, and $\operatorname{ext} P$ is the set of all vertices. $f_k(P)$, from the entry on Euler's relation for polytopes, is the number of $k$-dimensional faces of $P$; we have $f_d(P) = 1$ and $f_0(P) = |\operatorname{ext} P|$. $C(i, k)$ is a binomial coefficient, and $C(i, k) = 0$ for $k > i$. Sums are sums over finite sets and $(-1)^k$ is a power of a real number.

"$c$ separates the points of $\operatorname{ext} P$" and $\operatorname{down}_c(v, F)$ are those of the entry on linear functions separating the vertices. $\operatorname{down}_c(v, P)$ is the number of edges of $P$ containing $v$ that descend from $v$. Since $P$ is simple, every vertex is contained in exactly $d$ edges, and $0 \le \operatorname{down}_c(v, P) \le d$.

**$h$-vector.** If $c \in \mathbb{R}^n$ separates the points of $\operatorname{ext} P$ and $i \in \{0, 1, \dots, d\}$, put
$$
\begin{aligned}
h_i^c(P) = |\{&v \in \operatorname{ext} P : \\
&\operatorname{down}_c(v, P) = i\}|.
\end{aligned}
$$
A vector $c$ separating the points of $\operatorname{ext} P$ always exists, and by (3) below $h_i^c(P)$ is the same for every choice of $c$. We write $h_i(P)$ for this number and call
$$
h(P) = (h_0(P), h_1(P), \dots, h_d(P))
$$
the **$h$-vector** of the simple polytope $P$.

The following hold.

1. (Inverting a sequence) Let $a_0, \dots, a_d$ and $b_0, \dots, b_d$ be real numbers. The following two conditions are equivalent.
   - (i) $a_k = \sum_{i=0}^{d} C(i, k)\,b_i$ for all $k \in \{0, \dots, d\}$.
   - (ii) $b_i = \sum_{k=i}^{d} (-1)^{k-i}\,C(k, i)\,a_k$ for all $i \in \{0, \dots, d\}$.
2. (Numbers of faces) If $c$ separates the points of $\operatorname{ext} P$, then for all $k \in \{0, \dots, d\}$
   $$
   f_k(P) = \sum_{i=0}^{d} C(i, k)\,h_i^c(P).
   $$
3. (Independence of $c$) If $c$ separates the points of $\operatorname{ext} P$, then for all $i \in \{0, \dots, d\}$
   $$
   \begin{aligned}
   h_i^c(P) &= \sum_{k=i}^{d} (-1)^{k-i} \\
   &\qquad \cdot C(k, i)\,f_k(P).
   \end{aligned}
   $$
   The right-hand side does not involve $c$. If real numbers $g_0, \dots, g_d$ satisfy $f_k(P) = \sum_{i=0}^{d} C(i, k)\,g_i$ for all $k \in \{0, \dots, d\}$, then $g_i = h_i(P)$ for all $i$.
4. (Values)
   - (i) Each $h_i(P)$ is an integer $\ge 0$, and $h_0(P) = h_d(P) = 1$, $\sum_{i=0}^{d} h_i(P) = f_0(P)$.
   - (ii) If $d \ge 1$, then $h_{d-1}(P) = f_{d-1}(P) - d$. Here $f_{d-1}(P)$ is the number of facets.
   - (iii) If $d = 0$, then $h(P) = (1)$; if $d = 1$, then $h(P) = (1, 1)$; if $d = 2$, then $h(P) = (1, f_0(P) - 2, 1)$.
5. ($h$-vectors of faces) Let $F$ be a nonempty $k$-dimensional face of $P$ and let $c$ separate the points of $\operatorname{ext} P$. Then $F$ is a simple polytope, and for all $i \in \{0, \dots, k\}$
   $$
   \begin{aligned}
   h_i(F) = |\{&v \in \operatorname{ext} F : \\
   &\operatorname{down}_c(v, F) = i\}|.
   \end{aligned}
   $$
   That is, a single $c$ counts the $h$-vectors of all faces of $P$.
6. (Combinatorially isomorphic polytopes) If $P' \subseteq \mathbb{R}^m$ is a polytope combinatorially isomorphic to $P$, then $P'$ is a simple polytope and $h(P') = h(P)$.
:::

## 직관

꼭짓점마다 높이가 다르도록 다포체를 기울여 놓고, 면마다 가장 높은 꼭짓점에 깃발을 하나씩 꽂는다고 합시다. 깃발의 수는 면의 수입니다. 한 꼭짓점 $v$에 깃발이 몇 개 꽂히는지는 $v$에서 내려가는 모서리의 수만 알면 됩니다. 단순 다포체에서는 $v$를 품는 모서리를 몇 개 고르면 면이 하나 정해지고, 그 면의 가장 높은 꼭짓점이 $v$인 것은 고른 모서리가 모두 내려갈 때이기 때문입니다. 내려가는 모서리가 $i$개이면 $k$차원 면의 깃발은 $C(i, k)$개입니다.

그래서 꼭짓점을 내려가는 모서리의 수로 분류해 두면 모든 차원의 면의 수를 한꺼번에 알 수 있습니다. 이 분류표가 $h$-벡터입니다. (3)이 말하는 것은 다포체를 달리 기울이면 꼭짓점 하나하나의 처지는 바뀌어도 분류표의 숫자는 그대로라는 것입니다.

(1)은 다포체와 상관없는 계산입니다. 합 $\sum_i C(i, k)\,b_i$에서 $k = d$인 식에는 $b_d$만, $k = d - 1$인 식에는 $b_{d-1}$과 $b_d$만 나오므로 위에서부터 차례로 풀 수 있습니다. (ii)는 그 답을 한 번에 적은 식입니다.

$f_k$가 많은지 적은지를 묻는 문제는 $h_i$로 바꾸면 다루기 쉬워집니다. (2)의 계수 $C(i, k)$가 모두 $0$ 이상이라서, $h_i$마다 위 한계를 얻으면 $f_k$의 위 한계가 따라 나옵니다.

## 증명

:::idea
$k$차원 면 $F$를 맨 위 꼭짓점으로 보내는 함수의 섬유를 센다. 단순 꼭짓점 $v$를 품는 $k$차원 면은 $v$를 품는 모서리 $k$개를 고르는 것과 같고, $v$가 그 면의 맨 위 꼭짓점인 것은 고른 모서리가 모두 $v$에서 내려가는 것과 같다. 그래서 $v$ 위의 섬유의 크기는 이항계수이다.
:::

:::hint
$k$차원 면을 하나하나 세는 대신, 면마다 가장 높은 꼭짓점을 적어 두고 꼭짓점별로 모아 봅시다. 한 꼭짓점에 모이는 $k$차원 면은 몇 개입니까?
:::

:::hint
(1)에서는 원소가 $j$개인 집합 $A$에서 $C \subseteq B \subseteq A$, $|C| = i$, $|B| = k$인 쌍 $(B, C)$를 두 가지로 세어 봅시다.
:::

:::proof
**이항계수의 등식.** $0 \le i \le k \le j$인 정수에 대하여
$$
C(j, k)\,C(k, i) = C(j, i)\,C(j - i, k - i)
$$
이다. $A$가 원소가 $j$개인 집합일 때 $C \subseteq B \subseteq A$, $|C| = i$, $|B| = k$인 순서쌍 $(B, C)$의 수를 두 가지로 센다. [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)에 의해 $B$는 $C(j, k)$개이고 $B$마다 $C$는 $C(k, i)$개이다. 한편 $C$는 $C(j, i)$개이고, $C$마다 $B$를 $B - C$로 보내는 함수는 이런 $B$ 전체에서 원소가 $k - i$개인 $A - C$의 부분집합 전체로의 전단사이므로 $B$는 $C(j - i, k - i)$개이다. [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 두 곱은 모두 순서쌍의 수이다.

정수 $i, j \ge 0$에 대하여
$$
\delta_{i,j} = \sum_{k=i}^{j} (-1)^{k-i}\,C(j, k)\,C(k, i)
$$
로 두자. $j < i$이면 더할 항이 없으므로 $0$이다. $j \ge i$이면 위의 등식에 의해 이것은 $C(j, i)\sum_{l=0}^{j-i} (-1)^l\,C(j - i, l)$이고, [[binomial-coefficient-identities|이항계수의 항등식]]의 (1)에 의해 $j > i$이면 $0$, $j = i$이면 $1$이다. 곧 $\delta_{i,i} = 1$이고 $i \ne j$이면 $\delta_{i,j} = 0$이다. $i \le k \le j$이면 $(-1)^{j-k} = (-1)^{j-i}(-1)^{k-i}$이므로
$$
\begin{aligned}
&\sum_{k=i}^{j} (-1)^{j-k}\,C(j, k)\,C(k, i) \\
&\quad = (-1)^{j-i}\,\delta_{i,j} = \delta_{i,j}
\end{aligned}
$$
이다.

**(1)의 증명.** (i)을 가정한다. $0 \le i \le d$라 하자. $k > j$이면 $C(j, k) = 0$이므로, 유한집합 위의 합의 (7)과 (4)의 (i)로 더하는 차례를 바꾸면
$$
\begin{aligned}
&\sum_{k=i}^{d} (-1)^{k-i}\,C(k, i)\,a_k \\
&\quad = \sum_{j=0}^{d} b_j \sum_{k=i}^{d} (-1)^{k-i} \\
&\qquad\qquad \cdot C(j, k)\,C(k, i) \\
&\quad = \sum_{j=0}^{d} b_j\,\delta_{i,j} = b_i
\end{aligned}
$$
이다. 이것이 (ii)이다.

(ii)를 가정한다. $0 \le k \le d$라 하자. $i < k$이면 $C(i, k) = 0$이고 $i > j$이면 $C(j, i) = 0$이므로
$$
\begin{aligned}
&\sum_{i=0}^{d} C(i, k)\,b_i \\
&\quad = \sum_{j=0}^{d} a_j \sum_{i=k}^{j} (-1)^{j-i} \\
&\qquad\qquad \cdot C(j, i)\,C(i, k) \\
&\quad = \sum_{j=0}^{d} a_j\,\delta_{k,j} = a_k
\end{aligned}
$$
이다. 가운데 등호의 오른쪽은 $j < k$이면 안쪽 합이 빈 합이고, 그 밖에는 앞 문단 끝의 식에서 $i$와 $k$의 이름을 바꾼 것이다.

**(2)의 증명.** $d = 0$이면 $P$는 한 점이고 $\operatorname{down}_c = 0$이므로 $h_0^c(P) = 1$이고, $f_0(P) = 1 = C(0, 0) \cdot 1$이다.

$d \ge 1$이라 하고 $k \in \{0, \dots, d\}$를 정하자. $k$차원 면 $F$를 $c$에 대한 $F$의 맨 위 꼭짓점으로 보내는 함수를 $p$라 하자. $k \ge 0$이므로 $F \ne \emptyset$이고, 꼭짓점을 가르는 선형함수의 (3)의 (i)에 의해 맨 위 꼭짓점은 하나로 정해진다. $v \in \operatorname{ext} P$이고 $\operatorname{down}_c(v, P) = i$라 하자. 그 항목의 (3)의 (ii)에 의해 $p(F) = v$인 것은 정확히 $F$가 $v$를 품고 $\mathscr{E}_v(F)$의 모서리가 모두 $v$에서 내려갈 때이다. $v$는 단순 꼭짓점이므로 단순 다포체와 단체 다포체의 (2)의 (i)에 의해 $F$를 $\mathscr{E}_v(F)$로 보내는 함수는 $v$를 품는 $k$차원 면 전체에서, 원소가 $k$개인 $\mathscr{E}_v(P)$의 부분집합 전체로의 전단사이다. 따라서 $v$ 위의 섬유의 원소의 수는 $v$에서 내려가는 $i$개의 모서리 가운데 $k$개를 고르는 방법의 수 $C(i, k)$이다. 섬유로 나누어 세기의 (2)에 의해
$$
f_k(P) = \sum_{v \in \operatorname{ext} P} C(\operatorname{down}_c(v, P), k)
$$
이고, 유한집합 위의 합의 (6)과 (4)의 (iv)로 $\operatorname{down}_c(v, P)$의 값이 같은 꼭짓점끼리 묶으면 (2)이다.

**(3)의 증명.** (2)는 $a_k = f_k(P)$, $b_i = h_i^c(P)$가 (1)의 (i)을 만족한다는 말이다. 따라서 (1)의 (ii)가 성립하고 이것이 첫 문장이다. $c$는 꼭짓점을 가르는 선형함수의 (1)에 의해 있으므로 $h_i(P)$가 정해진다. $g_0, \dots, g_d$에도 (1)을 쓰면 $g_i = \sum_{k=i}^{d} (-1)^{k-i} C(k, i) f_k(P) = h_i(P)$이다.

**(4)의 증명.** $\operatorname{ext} P$를 가르는 $c$를 하나 잡는다. $h_i(P)$는 유한집합의 원소의 수이므로 $0$ 이상인 정수이다. 꼭짓점마다 $\operatorname{down}_c(v, P)$는 $0, \dots, d$ 가운데 꼭 하나이므로 합은 $f_0(P)$이다. $h_0(P)$는 $\operatorname{down}_c(v, P) = 0$인 꼭짓점의 수이고, $h_d(P)$는 $\operatorname{down}_c(v, P) = |\mathscr{E}_v(P)| = d$인 꼭짓점의 수이다. 꼭짓점을 가르는 선형함수의 (3)을 $F = P$에 쓰면 앞의 것은 맨 아래 꼭짓점 하나, 뒤의 것은 맨 위 꼭짓점 하나이다.

$d \ge 1$이라 하자. (2)에 $k = d - 1$을 넣으면 $i < d - 1$인 항은 $0$이고 $C(d, d - 1) = d$이므로 $f_{d-1}(P) = h_{d-1}(P) + d\,h_d(P) = h_{d-1}(P) + d$이다. $d = 0$, $d = 1$이면 (iii)은 (i)에서 바로 나온다. $d = 2$이면 (ii)에 의해 $h_1(P) = f_1(P) - 2$이고, [[polytopes-in-the-plane|볼록다각형]]의 (1)의 (ii)에 의해 $f_1(P) = f_0(P)$이다.

**(5)의 증명.** 단순 다포체와 단체 다포체의 (3)에 의해 $F$는 단순 다포체이다. 꼭짓점을 가르는 선형함수의 (3)의 (i)에 의해 $c$는 $\operatorname{ext} F$를 가른다. [[faces-by-active-inequalities|등호로 정하는 면]]의 (4)에 의해 $v$를 품는 다포체 $F$의 모서리는 정확히 $\mathscr{E}_v(F)$의 원소이므로, $v$를 품는 $F$의 모서리 가운데 $v$에서 내려가는 것의 수는 $\operatorname{down}_c(v, F)$이다. 따라서 오른쪽은 $h_i^c(F)$이고 (3)에 의해 $h_i(F)$이다.

**(6)의 증명.** 단순 다포체와 단체 다포체의 (5)의 (ii)에 의해 $P'$은 단순 다포체이다. [[face-lattice-of-a-polytope|면 순서격자]]의 (4)의 (i)에 의해 $\dim P' = d$이고 모든 $k$에서 $f_k(P') = f_k(P)$이다. (3)의 식에 의해 $h(P') = h(P)$이다.
:::

## 예시와 반례

:::example[삼각기둥을 두 방향으로 세기]
$P$를 $(0, 0, t)$, $(1, 0, t)$, $(0, 1, t)$($t \in \{0, 1\}$)의 여섯 점의 볼록 껍질인 삼각기둥이라 합시다. 꼭짓점마다 패싯이 셋 모이므로 단순 다포체입니다. 점을 $001$처럼 좌표를 이어 적고, 두 벡터 $c = (1, 2, 4)$, $c' = (3, -1, -5)$로 센 결과를 적으면 다음과 같습니다.

| 꼭짓점 | $\langle c, v \rangle$ | $\operatorname{down}_c$ | $\langle c', v \rangle$ | $\operatorname{down}_{c'}$ |
|---|---|---|---|---|
| $000$ | $0$ | $0$ | $0$ | $2$ |
| $100$ | $1$ | $1$ | $3$ | $3$ |
| $010$ | $2$ | $2$ | $-1$ | $1$ |
| $001$ | $4$ | $1$ | $-5$ | $1$ |
| $101$ | $5$ | $2$ | $-2$ | $2$ |
| $011$ | $6$ | $3$ | $-6$ | $0$ |

꼭짓점마다의 수는 달라졌지만 $0$, $1$, $2$, $3$이 나온 횟수는 두 경우 모두 $1$, $2$, $2$, $1$입니다. 따라서 $h(P) = (1, 2, 2, 1)$입니다. (2)로 되돌리면 $f_0 = 6$, $f_1 = 2 + 2 \cdot 2 + 3 = 9$, $f_2 = 2 + 3 = 5$입니다.
:::

:::counterexample[단순 다포체가 아닌 사각뿔]
$P$를 $[0, 1]^2 \times \{0\}$과 $(0, 0, 1)$의 볼록 껍질이라 합시다. 꼭대기 $(0, 0, 1)$에 모서리가 넷 모이므로 단순 다포체가 아닙니다. $c = (1, 2, 4)$이면 밑면의 네 꼭짓점에서 내려가는 모서리는 $0$, $1$, $1$, $2$개이고 꼭대기에서는 $4$개입니다. $c = (1, 2, -1)$이면 밑면에서 $1$, $2$, $2$, $3$개이고 꼭대기에서는 $0$개입니다. 내려가는 모서리가 $1$개인 꼭짓점은 앞에서는 둘, 뒤에서는 하나이므로 이 개수는 $c$에 따라 달라집니다.

(2)도 성립하지 않습니다. $c = (1, 2, 4)$일 때 꼭짓점마다 $C(\operatorname{down}_c(v, P), 2)$를 더하면 $1 + 6 = 7$이지만 $2$차원 면은 $5$개입니다. 꼭대기에서 모서리 둘을 고르는 방법 $6$가지 가운데 면을 주는 것은 $4$가지뿐이기 때문입니다.
:::

## 확인 질문

:::check[h-벡터에서 면의 수 읽기]
$P$가 $4$차원 단순 다포체이고 $h(P) = (1, 3, 4, 3, 1)$입니다. 꼭짓점, 모서리, $2$차원 면, 패싯은 각각 몇 개입니까?

---

$12$, $24$, $19$, $7$개입니다. (2)에 의해 $f_0 = 1 + 3 + 4 + 3 + 1 = 12$, $f_1 = 3 + 2 \cdot 4 + 3 \cdot 3 + 4 = 24$, $f_2 = 4 + 3 \cdot 3 + 6 = 19$, $f_3 = 3 + 4 = 7$입니다.
:::

:::check[오각형에서 중간 높이의 꼭짓점]
$P$가 볼록오각형이고 $c$가 $\operatorname{ext} P$를 가릅니다. 두 이웃 가운데 하나는 $v$보다 높고 하나는 낮은 꼭짓점 $v$는 몇 개입니까?

---

$3$개입니다. 그런 꼭짓점은 $\operatorname{down}_c(v, P) = 1$인 것이고, (4)의 (iii)에 의해 $h_1(P) = 5 - 2 = 3$입니다.
:::

---
title: 단체 다포체의 h-벡터
title_en: The h-Vector of a Simplicial Polytope
aliases: [단체 다포체의 h-수, 단체 다포체의 덴–서머빌 관계, h-vector of a simplicial polytope, h-numbers of a simplicial polytope]
kind: definition
field: convex-geometry
msc: ["52B05", "52B11"]
level: undergrad
summary: "단체 다포체의 h-벡터는 차원마다 센 면의 수의 교대합으로 정한다. 면 순서격자를 뒤집어 얻은 단순 다포체의 h-벡터와 같고, 그래서 성분은 0 이상이며 앞뒤로 대칭이다. 단순이면서 단체인 다포체에서는 두 정의가 같은 값을 준다."
requires: [strong-induction, power-of-a-real-number, binomial-coefficient, binomial-coefficient-identities, sum-over-a-finite-set, geometric-simplex, polytope, face-of-a-polytope, faces-by-active-inequalities, polytopes-in-the-plane, polytope-face-examples, face-lattice-of-a-polytope, polar-of-a-polytope, simple-and-simplicial-polytopes, face-lattice-examples, euler-relation-for-polytopes, linear-functions-separating-vertices, h-vector-of-a-simple-polytope, dehn-sommerville-relations]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "7.3 절, p.124–126; Definition 7.5, p.126; Theorem 7.8, p.127"
    checked: original
    note: "정의의 식은 Definition 7.5 와 같다. 출처의 이항계수의 아래 수는 d − k 이고 이 항목은 대칭인 k − i 로 적는다. 출처는 (d − 1)차원 단체 복합체에서 정하고 이 항목은 단체 다포체에서만 정한다. (1)의 첫 식은 p.125 의 식 (∗)이다. p.126 은 h₀ = 1, h₁ = f₀ − d 와 성분의 합이 f_{d−1} 이라는 것을 적으며, (4)에 있다. 성분이 0 이상이라는 것과 대칭을 출처는 껍질 벗기기(shelling)로 얻고, 이 항목은 면 순서격자를 뒤집어 단순 다포체에서 옮긴다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.3 절, 'h-vectors', p.87"
    checked: original
    note: "정의의 식과 (1)의 첫 식을 서로 같은 조건으로 함께 적는다. 출처의 f_i 는 (i − 1)차원 면의 수이고 공집합인 면을 f_0 으로 센다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$, $m$은 자연수이고 $P \subseteq \mathbb{R}^n$은 $\dim P = d$인 [[simple-and-simplicial-polytopes|단체 다포체]]이다. $d < n$이어도 되고 $d = 0$이어도 된다. 면과 패싯은 [[face-of-a-polytope|다포체의 면]]의 것이다. $-1 \le i \le d$일 때 $f_i(P)$는 [[euler-relation-for-polytopes|다포체의 오일러 관계]]의 것으로 $P$의 $i$차원 면의 개수이다. $\emptyset$은 차원이 $-1$인 단 하나의 면이므로 $f_{-1}(P) = 1$이다. $C(a, b)$는 [[binomial-coefficient|이항계수]], 합은 [[sum-over-a-finite-set|유한집합 위의 합]], $(-1)^k$는 [[power-of-a-real-number|실수의 거듭제곱]]이다.

**단체 다포체의 $h$-벡터.** $k \in \{0, 1, \dots, d\}$에 대하여
$$
\begin{aligned}
h_k(P) &= \sum_{i=0}^{k} (-1)^{k-i} \\
&\qquad \cdot C(d - i, k - i)\,f_{i-1}(P)
\end{aligned}
$$
로 두고, $h(P) = (h_0(P), h_1(P), \dots, h_d(P))$를 단체 다포체 $P$의 **$h$-벡터**($h$-vector)라 한다. $P$가 단순 다포체이기도 하면 [[h-vector-of-a-simple-polytope|단순 다포체의 h-벡터]]도 $h_k(P)$로 쓰는데, 아래 (2)에 의해 두 수는 같다.

다음이 성립한다.

1. (면의 수로 되돌리기) 모든 $k \in \{0, \dots, d\}$에서
   $$
   f_{k-1}(P) = \sum_{i=0}^{k} C(d - i, k - i)\,h_i(P)
   $$
   이다. $r \in \{0, \dots, d\}$이고 실수 $g_0, \dots, g_r$가 모든 $k \in \{0, \dots, r\}$에서 $f_{k-1}(P) = \sum_{i=0}^{k} C(d - i, k - i)\,g_i$를 만족하면, 모든 $k \in \{0, \dots, r\}$에서 $g_k = h_k(P)$이다.
2. (단순 다포체이기도 한 경우) $P$가 단순 다포체이기도 하면 $P$는 [[geometric-simplex|기하적 단체]]이거나 $d = 2$이다. 이때 위의 식으로 정한 $h_k(P)$는 단순 다포체로 본 $P$의 $h$-벡터의 성분과 같다. $P$가 기하적 단체이면 모든 $k$에서 $h_k(P) = 1$이고, $d = 2$이면 $h(P) = (1, f_0(P) - 2, 1)$이다.
3. (면 순서격자를 뒤집기) $d \ge 1$이라 하자. $P' \subseteq \mathbb{R}^m$이 다포체이고, [[face-lattice-of-a-polytope|면 순서격자]] 사이의 전단사 $\delta : \mathscr{F}(P) \to \mathscr{F}(P')$이 있어 $P$의 면 $F$, $G$에 대하여 $F \subseteq G$인 것이 정확히 $\delta(G) \subseteq \delta(F)$일 때라 하자. 그러면 $P'$은 $d$차원 단순 다포체이고, 모든 $i \in \{0, \dots, d\}$에서 $f_{i-1}(P) = f_{d-i}(P')$, 모든 $k \in \{0, \dots, d\}$에서
   $$
   h_k(P) = h_k(P')
   $$
   이다. 이런 $P'$과 $\delta$는 늘 있고 $P'$을 $\mathbb{R}^d$에서 잡을 수 있다. 특히 $d = n$이고 $0 \in \operatorname{Int} P$이면 $P'$으로 [[polar-of-a-polytope|극쌍대]] $P^{\triangle}$를 잡을 수 있다.
4. (값과 대칭) 모든 $k \in \{0, \dots, d\}$에서 $h_k(P)$는 $0$ 이상인 정수이고 $h_k(P) = h_{d-k}(P)$이다. $h_0(P) = h_d(P) = 1$이고 $\sum_{k=0}^{d} h_k(P) = f_{d-1}(P)$이다. $d \ge 1$이면 $h_1(P) = f_0(P) - d$이다.
5. (조합적으로 같은 다포체) $Q \subseteq \mathbb{R}^m$이 $P$와 [[face-lattice-of-a-polytope|조합적으로 같은]] 다포체이면 $Q$는 단체 다포체이고 $h(Q) = h(P)$이다.
:::

:::english
$n$ and $m$ are natural numbers and $P \subseteq \mathbb{R}^n$ is a simplicial polytope with $\dim P = d$; $d < n$ and $d = 0$ are allowed. Faces and facets are those of the entry on faces of a polytope. For $-1 \le i \le d$, $f_i(P)$, from the entry on Euler's relation for polytopes, is the number of $i$-dimensional faces of $P$. Since $\emptyset$ is the only face of dimension $-1$, $f_{-1}(P) = 1$. $C(a, b)$ is a binomial coefficient, sums are sums over finite sets, and $(-1)^k$ is a power of a real number.

**$h$-vector of a simplicial polytope.** For $k \in \{0, 1, \dots, d\}$ put
$$
\begin{aligned}
h_k(P) &= \sum_{i=0}^{k} (-1)^{k-i} \\
&\qquad \cdot C(d - i, k - i)\,f_{i-1}(P),
\end{aligned}
$$
and call $h(P) = (h_0(P), h_1(P), \dots, h_d(P))$ the **$h$-vector** of the simplicial polytope $P$. If $P$ is also a simple polytope, the entries of its $h$-vector as a simple polytope are denoted by $h_k(P)$ as well; by (2) below the two numbers agree.

The following hold.

1. (Recovering the numbers of faces) For all $k \in \{0, \dots, d\}$,
   $$
   f_{k-1}(P) = \sum_{i=0}^{k} C(d - i, k - i)\,h_i(P).
   $$
   If $r \in \{0, \dots, d\}$ and real numbers $g_0, \dots, g_r$ satisfy $f_{k-1}(P) = \sum_{i=0}^{k} C(d - i, k - i)\,g_i$ for all $k \in \{0, \dots, r\}$, then $g_k = h_k(P)$ for all $k \in \{0, \dots, r\}$.
2. (When $P$ is also simple) If $P$ is also a simple polytope, then $P$ is a geometric simplex or $d = 2$. In this case the numbers $h_k(P)$ defined by the formula above are equal to the entries of the $h$-vector of $P$ as a simple polytope. If $P$ is a geometric simplex, then $h_k(P) = 1$ for all $k$; if $d = 2$, then $h(P) = (1, f_0(P) - 2, 1)$.
3. (Reversing the face lattice) Let $d \ge 1$. Let $P' \subseteq \mathbb{R}^m$ be a polytope and $\delta : \mathscr{F}(P) \to \mathscr{F}(P')$ a bijection between the face lattices such that, for faces $F$, $G$ of $P$, $F \subseteq G$ if and only if $\delta(G) \subseteq \delta(F)$. Then $P'$ is a $d$-dimensional simple polytope, $f_{i-1}(P) = f_{d-i}(P')$ for all $i \in \{0, \dots, d\}$, and for all $k \in \{0, \dots, d\}$
   $$
   h_k(P) = h_k(P').
   $$
   Such $P'$ and $\delta$ always exist, and $P'$ can be chosen in $\mathbb{R}^d$. In particular, if $d = n$ and $0 \in \operatorname{Int} P$, the polar $P^{\triangle}$ can be taken as $P'$.
4. (Values and symmetry) For all $k \in \{0, \dots, d\}$, $h_k(P)$ is an integer $\ge 0$ and $h_k(P) = h_{d-k}(P)$. We have $h_0(P) = h_d(P) = 1$ and $\sum_{k=0}^{d} h_k(P) = f_{d-1}(P)$. If $d \ge 1$, then $h_1(P) = f_0(P) - d$.
5. (Combinatorially isomorphic polytopes) If $Q \subseteq \mathbb{R}^m$ is a polytope combinatorially isomorphic to $P$, then $Q$ is a simplicial polytope and $h(Q) = h(P)$.
:::

## 직관

단순 다포체의 $h$-벡터는 꼭짓점을 내려가는 모서리의 수로 분류한 표였습니다. 단체 다포체의 면 순서격자를 위아래로 뒤집으면 단순 다포체가 되고, 꼭짓점은 패싯으로, 패싯은 꼭짓점으로 바뀝니다. 그러니 단체 다포체의 $h$-벡터는 패싯을 분류한 표라고 생각할 수 있습니다. 성분의 합이 꼭짓점의 수가 아니라 패싯의 수인 것이 그 때문입니다.

정의를 분류표가 아니라 교대합의 식으로 적은 까닭은 뒤집은 다포체를 하나 정하지 않아도 되기 때문입니다. (3)은 어떻게 뒤집든 이 식이 분류표와 같은 수를 준다는 것입니다. 식만 보아서는 $h_k(P)$가 음수가 아니라는 것이 보이지 않지만, 분류표의 숫자라는 것을 알면 분명합니다.

(1)의 식은 장부의 두 가지 기록법과 같습니다. 날마다의 잔액을 알면 그날의 거래를 알 수 있고 거래를 알면 잔액을 알 수 있듯이, 면의 수와 $h$-벡터는 서로를 정합니다. $f_{k-1}$의 식에는 $h_0, \dots, h_k$만 나오고 $h_k$의 계수가 $1$이므로 $k = 0$부터 차례로 풀립니다. 단순 다포체에서 $k = d$부터 거꾸로 풀던 것과 방향이 반대입니다.

## 증명

:::idea
(1)은 단순 다포체의 h-벡터 항목에 있는 수열의 뒤집기를 번호를 거꾸로 붙여 쓴 것이다. (3)에서는 $f_{i-1}(P) = f_{d-i}(P')$을 식에 넣으면 $h_{d-k}(P')$이 나오고, 덴–서머빌 관계가 이것을 $h_k(P')$으로 바꾼다.
:::

:::hint
$\dim \delta(F) = d - 1 - \dim F$입니다. $P$의 $(i - 1)$차원 면은 $P'$의 몇 차원 면이 됩니까?
:::

:::hint
(2)에서 $d \ge 3$이면, 꼭짓점 $v$에서 나가는 두 모서리를 품는 $2$차원 면은 진면이므로 삼각형입니다. $v$의 두 이웃은 서로 이웃입니까?
:::

:::proof
(2)를 증명하기 전까지 $h_k(P)$는 이 항목의 식으로 정한 수를 뜻한다. [[binomial-coefficient|이항계수]]의 (3)에 의해 $0 \le i \le k \le d$이면
$$
\begin{aligned}
&C(d - i, k - i) \\
&\quad = C(d - i, d - k) \qquad \text{(가)}
\end{aligned}
$$
이다.

**(1)의 증명.** $0 \le j \le d$인 정수 $j$에 대하여 $a_j = f_{d-j-1}(P)$, $b_j = h_{d-j}(P)$로 두자. 정의의 식에서 $k$를 $d - j$로 바꾸고 더하는 번호 $i$를 $l = d - i$로 바꾸면, $l$은 $j$부터 $d$까지이고 (가)에 의해
$$
b_j = \sum_{l=j}^{d} (-1)^{l-j}\,C(l, j)\,a_l
$$
이다. 이것은 단순 다포체의 h-벡터의 (1)의 (ii)이므로 그 (i)이 성립한다. 곧 모든 $l \in \{0, \dots, d\}$에서 $a_l = \sum_{j=0}^{d} C(j, l)\,b_j$이다. $l = d - k$, $j = d - i$로 바꾸면
$$
f_{k-1}(P) = \sum_{i=0}^{d} C(d - i, d - k)\,h_i(P)
$$
이다. $i > k$이면 $d - k > d - i$이므로 항이 $0$이고, $i \le k$이면 (가)를 쓴다. 이것이 첫 식이다.

$g_0, \dots, g_r$가 둘째 문장과 같다고 하자. $k$에 대한 [[strong-induction|강한 귀납법]]으로 $g_k = h_k(P)$를 보인다. $k \in \{0, \dots, r\}$이고 $i < k$인 모든 $i \ge 0$에서 $g_i = h_i(P)$라 하자. 두 식을 빼면 $i < k$인 항이 모두 지워지고 $C(d - k, 0)\,(g_k - h_k(P)) = 0$이 남는다. $C(d - k, 0) = 1$이므로 $g_k = h_k(P)$이다.

**(2)의 증명.** $P$가 단순 다포체이기도 하다고 하자. $d = 0$이나 $d = 1$이면 다포체의 (2)에 의해 꼭짓점이 $d + 1$개이므로 [[polytope|다포체]]의 (3)의 (ii)에 의해 $P$는 기하적 단체이다.

$d \ge 3$이라 하자. 꼭짓점 $v$를 하나 잡는다. $v$는 단순 꼭짓점이므로 단순 다포체와 단체 다포체의 (1)에 의해 $v$의 이웃은 정확히 $d$개이다. 이것을 $w_1, \dots, w_d$라 하자. $i \ne j$이면 그 항목의 (2)의 (i)에 의해 $v$, $w_i$, $w_j$를 품는 $2$차원 면 $F$가 있다. $2 < d$이므로 $F$는 진면이고 기하적 단체이다. $F$의 꼭짓점은 $3$개이므로 $v$, $w_i$, $w_j$이고, [[polytope-face-examples|단체, 정육면체, 교차다포체의 면]]의 (1)에 의해 $\operatorname{conv}\{w_i, w_j\}$는 $F$의 모서리이다. [[faces-by-active-inequalities|등호로 정하는 면]]의 (4)에 의해 이것은 $P$의 모서리이므로 $w_i$와 $w_j$는 이웃이다. 따라서 $w_i$는 $v$와, $j \ne i$인 $d - 1$개의 $w_j$를 이웃으로 갖는다. $w_i$도 단순 꼭짓점이라 이웃이 정확히 $d$개이므로 이것이 $w_i$의 이웃 전부이다. 그러면 $S = \{v, w_1, \dots, w_d\}$의 점의 이웃은 모두 $S$의 점이고, [[linear-functions-separating-vertices|꼭짓점을 가르는 선형함수]]의 (4)에 의해 $S = \operatorname{ext} P$이다. 꼭짓점이 $d + 1$개이므로 $P$는 기하적 단체이다. 이로써 첫 문장이 증명되었다.

이제 단순 다포체로 본 $P$의 $h$-벡터의 성분을 $g_0, \dots, g_d$로 쓰자. 이것이 모든 $k \in \{0, \dots, d\}$에서
$$
\begin{aligned}
&f_{k-1}(P) \\
&\quad = \sum_{i=0}^{k} C(d - i, k - i)\,g_i \qquad \text{(나)}
\end{aligned}
$$
를 만족하면, $r = d$인 (1)에 의해 $g_k = h_k(P)$이다.

$P$가 기하적 단체라 하자. 단체, 정육면체, 교차다포체의 면의 (1)에 의해 $-1 \le k \le d$이면 $f_k(P) = C(d + 1, k + 1)$이다. $0 \le k \le d$이면 [[binomial-coefficient-identities|이항계수의 항등식]]의 (2)에 의해 $\sum_{i=0}^{d} C(i, k) = C(d + 1, k + 1) = f_k(P)$이므로 단순 다포체의 h-벡터의 (3)에 의해 $g_0 = \cdots = g_d = 1$이다. (나)의 오른쪽은 (가)와 같은 항등식에 의해
$$
\begin{aligned}
&\sum_{i=0}^{k} C(d - i, d - k) \\
&\quad = \sum_{j=d-k}^{d} C(j, d - k) \\
&\quad = C(d + 1, d - k + 1) = C(d + 1, k)
\end{aligned}
$$
이고 이것은 $f_{k-1}(P)$이다.

$d = 2$라 하고 $f_0(P) = q$라 하자. [[polytopes-in-the-plane|볼록다각형]]의 (1)의 (ii)에 의해 $f_1(P) = q$이다. 단순 다포체의 h-벡터의 (4)의 (iii)에 의해 $g_0 = 1$, $g_1 = q - 2$, $g_2 = 1$이다. (나)의 오른쪽은 $k = 0, 1, 2$에서 차례로 $1$, $2 + (q - 2) = q$, $1 + (q - 2) + 1 = q$이고, 이것은 $f_{-1}(P)$, $f_0(P)$, $f_1(P)$이다.

**(3)의 증명.** 단순 다포체와 단체 다포체의 (5)의 (i)에 의해 $\dim P' = d$이고 $\dim \delta(F) = d - 1 - \dim F$이며 $P'$은 단순 다포체이다. $0 \le i \le d$이면 $\delta$는 $P$의 $(i - 1)$차원 면을 $P'$의 $(d - i)$차원 면으로 일대일로 옮기므로 $f_{i-1}(P) = f_{d-i}(P')$이다. 정의의 식에 넣고 (가)를 쓴 다음 $j = d - i$로 바꾸면
$$
\begin{aligned}
&h_k(P) \\
&\quad = \sum_{i=0}^{k} (-1)^{k-i}\,C(d - i, d - k) \\
&\qquad\qquad \cdot f_{d-i}(P') \\
&\quad = \sum_{j=d-k}^{d} (-1)^{j-(d-k)} \\
&\qquad\qquad \cdot C(j, d - k)\,f_j(P')
\end{aligned}
$$
이다. 단순 다포체의 h-벡터의 (3)에 의해 이것은 $h_{d-k}(P')$이고, [[dehn-sommerville-relations|덴–서머빌 관계]]의 (1)에 의해 $h_k(P')$이다. $P'$과 $\delta$가 있다는 것은 극쌍대의 (5)의 (i)이고, 끝 문장은 극쌍대의 (3)이다.

**(4)의 증명.** $d = 0$이면 $h(P) = (f_{-1}(P)) = (1)$이고, 진술의 식은 $h_0(P) = 1 = f_{-1}(P)$뿐이다. $d \ge 1$이면 (3)의 $P'$을 잡는다. $h_k(P) = h_k(P')$이므로 단순 다포체의 h-벡터의 (4)의 (i)과 덴–서머빌 관계의 (1)에 의해 $h_k(P)$는 $0$ 이상인 정수이고 대칭이며 $h_0(P) = h_d(P) = 1$이다. (1)에 $k = d$를 넣으면 계수가 $C(d - i, d - i) = 1$이므로 합의 식이 나온다. 정의의 식에 $k = 1$을 넣으면 $h_1(P) = -C(d, 1)\,f_{-1}(P) + C(d - 1, 0)\,f_0(P) = f_0(P) - d$이다.

**(5)의 증명.** 단순 다포체와 단체 다포체의 (5)의 (ii)에 의해 $Q$는 단체 다포체이다. 면 순서격자의 (4)의 (i)에 의해 $\dim Q = d$이고 모든 $i$에서 $f_i(Q) = f_i(P)$이므로 정의의 식에 의해 $h(Q) = h(P)$이다.
:::

## 예시와 반례

:::example[쌍각뿔과 삼각기둥]
$P = \operatorname{conv}\{(1, 0, 0), (0, 1, 0), (-1, -1, 0), (0, 0, 1), (0, 0, -1)\}$은 삼각형의 위와 아래에 뿔을 하나씩 붙인 모양입니다. $(0, 0, 1)$과 $(0, 0, -1)$을 잇는 선분만 모서리가 아니고, 면은 모두 삼각형입니다. 꼭짓점 $5$개, 모서리 $9$개, 패싯 $6$개이므로
$$
\begin{aligned}
h_0 &= 1, \\
h_1 &= 5 - 3 = 2, \\
h_2 &= 9 - 2 \cdot 5 + 3 = 2, \\
h_3 &= 6 - 9 + 5 - 1 = 1
\end{aligned}
$$
입니다. $0$은 $P$의 내부에 있고, 극쌍대는 $y_1 \le 1$, $y_2 \le 1$, $-y_1 - y_2 \le 1$, $-1 \le y_3 \le 1$로 정해지는 삼각기둥입니다. 삼각기둥은 꼭짓점 $6$개, 모서리 $9$개, 패싯 $5$개인 단순 다포체이고, [[h-vector-of-a-simple-polytope|단순 다포체의 h-벡터]]로 센 것도 $(1, 2, 2, 1)$입니다.
:::

:::example[앞의 두 수에서 나머지를 얻기]
$T \subseteq \mathbb{R}$가 원소가 $7$개인 집합일 때 $4$차원 순환 다포체 $C_4(T)$는 단체 다포체이고, [[face-lattice-examples|면 순서격자의 예]]의 (4)에 의해 $f_0 = 7$, $f_1 = 21$입니다. $h_0 = 1$, $h_1 = 7 - 4 = 3$, $h_2 = 21 - 3 \cdot 7 + 6 = 6$입니다. 대칭에 의해 $h_3 = 3$, $h_4 = 1$입니다. 이제 (1)로 되돌리면
$$
\begin{aligned}
f_2 &= 4 \cdot 1 + 3 \cdot 3 + 2 \cdot 6 + 3 \\
&= 28, \\
f_3 &= 1 + 3 + 6 + 3 + 1 = 14
\end{aligned}
$$
입니다. 그 항목의 (4)가 준 $f_2 = 7 \cdot 4 = 28$, $f_3 = 14$와 맞습니다.
:::

:::counterexample[정육면체에 단체 다포체의 식을 넣으면]
정육면체는 패싯이 사각형이므로 단체 다포체가 아닙니다. $f_0 = 8$, $f_1 = 12$, $f_2 = 6$을 정의의 식에 넣으면 차례로 $1$, $8 - 3 = 5$, $12 - 2 \cdot 8 + 3 = -1$, $6 - 12 + 8 - 1 = 1$입니다. 음수가 나오고 대칭도 아니므로, (4)에서 단체 다포체라는 가정을 뺄 수 없습니다. 정육면체는 단순 다포체이므로 $h$-벡터는 단순 다포체의 정의로 구해야 합니다. (4)의 (ii)와 덴–서머빌 관계에 의해 $h_1 = h_2 = 6 - 3 = 3$이고 $h$-벡터는 $(1, 3, 3, 1)$입니다.
:::

## 확인 질문

:::check[4차원 단체 다포체의 패싯의 수]
$4$차원 단체 다포체 $P$의 꼭짓점이 $6$개, 모서리가 $14$개입니다. 패싯은 몇 개입니까?

---

$8$개입니다. $h_0 = 1$, $h_1 = 6 - 4 = 2$, $h_2 = 14 - 3 \cdot 6 + 6 = 2$이고 (4)의 대칭에 의해 $h_3 = 2$, $h_4 = 1$입니다. 패싯의 수는 성분의 합 $1 + 2 + 2 + 2 + 1 = 8$입니다.
:::

:::check[5차원에서 앞의 두 수가 같은 두 다포체]
$P$와 $Q$가 모두 $5$차원 단체 다포체이고 꼭짓점의 수가 같고 모서리의 수도 같습니다. 두 다포체의 패싯의 수는 같습니까?

---

같습니다. 정의의 식에서 $h_0$, $h_1$, $h_2$는 $f_{-1}$, $f_0$, $f_1$로 정해지므로 두 다포체에서 같습니다. (4)의 대칭에 의해 $h_3 = h_2$, $h_4 = h_1$, $h_5 = h_0$이므로 $h$-벡터 전체가 같고, (1)에 의해 모든 차원의 면의 수가 같습니다.
:::

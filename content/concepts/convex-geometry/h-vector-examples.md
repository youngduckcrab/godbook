---
title: h-벡터의 예
title_en: Examples of h-Vectors
aliases: [정육면체의 h-벡터, 교차다포체의 h-벡터, 5차원 순환 다포체의 면의 수, h-vector of the cube, h-vector of the cross-polytope]
kind: theorem
field: convex-geometry
msc: ["52B05", "52B11"]
level: undergrad
summary: "정육면체와 교차다포체의 h-벡터는 이항계수의 한 줄이다. 5차원 순환 다포체의 면의 수를 h-벡터로 모두 계산하고, 4차원 이상의 교차다포체는 꼭짓점의 수가 같은 순환 다포체보다 면이 적다는 것을 확인한다."
requires: [binomial-coefficient, number-of-subsets-of-given-size, sum-over-a-finite-set, polytope-face-examples, face-lattice-of-a-polytope, simple-and-simplicial-polytopes, cyclic-polytope, face-lattice-examples, euler-relation-for-polytopes, linear-functions-separating-vertices, h-vector-of-a-simple-polytope, h-vector-of-a-simplicial-polytope, upper-bound-theorem-for-simplicial-polytopes]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "7.3 절, Definition 7.5, p.126; 7.4 절, Theorem 7.14 와 Corollary 7.15, p.134"
    checked: original
    note: "단체 다포체의 h-벡터의 정의는 Definition 7.5 이다. (3)의 h₀, h₁, h₂ 는 Theorem 7.14 의 위 한계에 d = 5 를 넣은 값과 같고, 면의 수의 일반적인 식은 Corollary 7.15 에 있다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.1 절, Example 5.1.2, p.82"
    checked: original
    note: "출처는 정육면체와 교차다포체를 부등식과 볼록 껍질로 적는다. 출처의 정육면체는 [−1, 1]^d 이다."
  - ref: ziegler-extremal-constructions-f-vectors
    loc: "Lecture 3 의 Example 3.1, p.36; 4.1 절, p.49"
    checked: original
    note: "p.36 의 4차원 교차다포체의 면의 수 (8, 24, 32, 16) 과 p.49 의 4차원 순환 다포체의 면의 수의 식에 n = 8 을 넣은 것이 예시 '4차원에서 꼭짓점이 여덟 개인 두 다포체'의 표와 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$d$는 자연수이다. $[0, 1]^d$는 정육면체이고 $O_d = \operatorname{conv}\{e_1, -e_1, \dots, e_d, -e_d\}$는 교차다포체이다([[polytope-face-examples|단체, 정육면체, 교차다포체의 면]]). $C_d(T)$는 [[cyclic-polytope|순환 다포체]]이다. $f_k$는 [[euler-relation-for-polytopes|다포체의 오일러 관계]]의 것으로 $k$차원 면의 개수이고 $C(a, b)$는 [[binomial-coefficient|이항계수]]이다. [[simple-and-simplicial-polytopes|단순 다포체와 단체 다포체]]의 $h$-벡터는 [[h-vector-of-a-simple-polytope|단순 다포체의 h-벡터]]와 [[h-vector-of-a-simplicial-polytope|단체 다포체의 h-벡터]]의 것이다.

1. (정육면체) $[0, 1]^d$는 단순 다포체이고, 모든 $i \in \{0, \dots, d\}$에서 $h_i([0, 1]^d) = C(d, i)$이다.
2. (교차다포체) $O_d$는 단체 다포체이고, 모든 $i \in \{0, \dots, d\}$에서 $h_i(O_d) = C(d, i)$이다.
3. ($5$차원 순환 다포체) $T \subseteq \mathbb{R}$가 유한집합이고 $|T| = n \ge 6$이면
   $$
   \begin{aligned}
   h_0 = h_5 &= 1, \\
   h_1 = h_4 &= n - 5, \\
   h_2 = h_3 &= \tfrac{(n - 4)(n - 5)}{2}
   \end{aligned}
   $$
   가 $C_5(T)$의 $h$-벡터의 성분이고, $C_5(T)$의 면의 수는
   $$
   \begin{aligned}
   f_0 &= n, \\
   f_1 &= \tfrac{n(n - 1)}{2}, \\
   f_2 &= 2(n^2 - 6n + 10), \\
   f_3 &= \tfrac{5(n - 3)(n - 4)}{2}, \\
   f_4 &= (n - 3)(n - 4)
   \end{aligned}
   $$
   이다.
4. (교차다포체와 순환 다포체) $d \ge 4$이고 $T \subseteq \mathbb{R}$, $|T| = 2d$이면 $O_d$와 $C_d(T)$는 꼭짓점이 모두 $2d$개이고, 모든 $k \in \{1, \dots, d - 1\}$에서 $f_k(O_d) < f_k(C_d(T))$이다.
:::

:::english
$d$ is a natural number. $[0, 1]^d$ is the cube and $O_d = \operatorname{conv}\{e_1, -e_1, \dots, e_d, -e_d\}$ is the cross-polytope of the entry on the faces of simplices, cubes and cross-polytopes. $C_d(T)$ is the cyclic polytope. $f_k$, from the entry on Euler's relation for polytopes, is the number of $k$-dimensional faces, and $C(a, b)$ is a binomial coefficient. The $h$-vectors of simple and of simplicial polytopes are those of the respective entries.

1. (Cube) $[0, 1]^d$ is a simple polytope, and $h_i([0, 1]^d) = C(d, i)$ for all $i \in \{0, \dots, d\}$.
2. (Cross-polytope) $O_d$ is a simplicial polytope, and $h_i(O_d) = C(d, i)$ for all $i \in \{0, \dots, d\}$.
3. (Cyclic polytopes of dimension $5$) If $T \subseteq \mathbb{R}$ is a finite set with $|T| = n \ge 6$, then the entries of the $h$-vector of $C_5(T)$ are
   $$
   \begin{aligned}
   h_0 = h_5 &= 1, \\
   h_1 = h_4 &= n - 5, \\
   h_2 = h_3 &= \tfrac{(n - 4)(n - 5)}{2},
   \end{aligned}
   $$
   and the numbers of faces of $C_5(T)$ are
   $$
   \begin{aligned}
   f_0 &= n, \\
   f_1 &= \tfrac{n(n - 1)}{2}, \\
   f_2 &= 2(n^2 - 6n + 10), \\
   f_3 &= \tfrac{5(n - 3)(n - 4)}{2}, \\
   f_4 &= (n - 3)(n - 4).
   \end{aligned}
   $$
4. (Cross-polytopes and cyclic polytopes) If $d \ge 4$ and $T \subseteq \mathbb{R}$, $|T| = 2d$, then $O_d$ and $C_d(T)$ both have $2d$ vertices, and $f_k(O_d) < f_k(C_d(T))$ for all $k \in \{1, \dots, d - 1\}$.
:::

## 직관

정육면체의 꼭짓점은 $0$과 $1$을 $d$개 늘어놓은 것입니다. 모든 좌표에 양수를 곱해 높이를 재면, 꼭짓점에서 내려가는 길은 $1$을 $0$으로 끄는 것이고 올라가는 길은 $0$을 $1$로 켜는 것입니다. 스위치가 $d$개 달린 판을 떠올리면 됩니다. 내려가는 모서리의 수는 켜진 스위치의 수이므로, $h_i$는 $d$개 가운데 $i$개를 켜는 방법의 수입니다. 교차다포체는 정육면체의 면 순서격자를 뒤집은 것이라 같은 $h$-벡터를 가집니다.

교차다포체와 순환 다포체를 견주면 위 한계가 얼마나 큰지 느낄 수 있습니다. 둘 다 꼭짓점이 $2d$개입니다. 교차다포체에서는 꼭짓점마다 이어지지 않는 맞은편 꼭짓점이 하나 있습니다. $d \ge 4$이면 순환 다포체에서는 어느 두 꼭짓점도 모서리로 이어집니다. 이 차이가 $h_2$에서 나타나고, 그 뒤의 모든 차원의 면의 수에 이어집니다.

## 증명

:::idea
(1)은 성분이 모두 양수인 $c$로 내려가는 모서리를 센다. (2)는 극쌍대로 옮긴다. (3)과 (4)는 [[upper-bound-theorem-for-simplicial-polytopes|단체 다포체의 위 한계 정리]]의 (3)이 준 $h$-벡터를 면의 수로 바꾼다.
:::

:::hint
$[0, 1]^d$의 꼭짓점 $v$에서 모서리 하나를 따라가면 좌표가 몇 개 바뀝니까? 값 $\langle c, v \rangle$은 언제 줄어듭니까?
:::

:::hint
(4)에서는 $h_2$만 견주어 보고, $f_k$의 식에서 $h_2$의 계수가 $0$이 아닌 $k$를 찾아봅시다.
:::

:::proof
**(1)의 증명.** $K_d$를 모든 $i$에서 $-1 \le x_i \le 1$인 $x \in \mathbb{R}^d$ 전체의 집합이라 하자. $T_0(x) = 2x - (1, \dots, 1)$은 단사인 아핀 사상이고 $T_0([0, 1]^d) = K_d$이므로, [[face-lattice-of-a-polytope|면 순서격자]]의 (4)의 (ii)에 의해 $[0, 1]^d$와 $K_d$는 조합적으로 같다. [[face-lattice-examples|면 순서격자의 예]]의 (2)에 의해 $K_d$는 단순 다포체이므로 단순 다포체와 단체 다포체의 (5)의 (ii)에 의해 $[0, 1]^d$도 단순 다포체이다.

단체, 정육면체, 교차다포체의 면의 (2)에 의해 $[0, 1]^d$의 꼭짓점은 정확히 $\{0, 1\}^d$의 점이다. 모서리는 $j \in \{1, \dots, d\}$를 하나 골라 $x_j$만 $0$ 이상 $1$ 이하에서 움직이고 나머지 좌표는 $0$이나 $1$로 고정한 것이다. 따라서 꼭짓점 $v$를 품는 모서리는 $j$마다 하나씩 $d$개이고, 다른 끝점은 $v$의 $j$번째 좌표를 $1 - v_j$로 바꾼 점이다.

[[linear-functions-separating-vertices|꼭짓점을 가르는 선형함수]]의 (1)에 의해 $c_t = (1, t, \dots, t^{d-1})$이 $\{0, 1\}^d$를 가르는 자연수 $t$가 있다. $c = c_t$의 성분은 모두 양수이다. $j$번째 좌표를 바꾸는 모서리는 $v_j = 1$이면 $v$에서 내려가고 $v_j = 0$이면 올라간다. 곧 $v$에서 내려가는 모서리의 수는 $v_j = 1$인 $j$의 수이다. [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (2)에 의해 이 수가 $i$인 꼭짓점은 $C(d, i)$개이고, 단순 다포체의 h-벡터의 (3)에 의해 이것이 $h_i([0, 1]^d)$이다.

**(2)의 증명.** 면 순서격자의 예의 (2)에 의해 $O_d$는 원점을 내부에 품은 $d$차원 단체 다포체이고 $O_d^{\triangle} = K_d$이다. 단체 다포체의 h-벡터의 (3)에 의해 $h_i(O_d) = h_i(K_d)$이다. $K_d$와 $[0, 1]^d$는 조합적으로 같으므로 단순 다포체의 h-벡터의 (6)과 (1)에 의해 $h_i(K_d) = C(d, i)$이다.

**(3)의 증명.** $d = 5$이면 위 한계 정리의 (3)에 의해 $h_i(C_5(T)) = C(n - 6 + i^{\ast}, i^{\ast})$이고, 그 항목의 기호 $i^{\ast}$는 $i$와 $5 - i$ 가운데 크지 않은 것이므로 $i = 0, \dots, 5$에서 차례로 $0$, $1$, $2$, $2$, $1$, $0$이다. $C(n - 5, 1) = n - 5$이고, 이항계수의 (4)에 의해 $2\,C(n - 4, 2) = (n - 4)\,C(n - 5, 1)$이므로 $h_2 = \tfrac{(n - 4)(n - 5)}{2}$이다.

$n \ge 6$이므로 순환 다포체의 (4)를 $k = 1, 2$에 쓰면 $f_0 = n$, $f_1 = C(n, 2) = \tfrac{n(n - 1)}{2}$이다. 단체 다포체의 h-벡터의 (1)에 의해
$$
\begin{aligned}
f_2 &= C(5, 3)h_0 + C(4, 2)h_1 \\
&\quad + C(3, 1)h_2 + h_3 \\
&= 10 + 6(n - 5) \\
&\quad + 2(n - 4)(n - 5) \\
&= 2(n^2 - 6n + 10), \\
f_3 &= C(5, 4)h_0 + C(4, 3)h_1 \\
&\quad + C(3, 2)h_2 + C(2, 1)h_3 + h_4 \\
&= 5 + 5(n - 5) \\
&\quad + \tfrac{5(n - 4)(n - 5)}{2} \\
&= \tfrac{5(n - 3)(n - 4)}{2}
\end{aligned}
$$
이다. $f_3$의 마지막 등호는 $5 + 5(n - 5) = 5(n - 4)$이고 $(n - 4) + \tfrac{(n - 4)(n - 5)}{2} = \tfrac{(n - 4)(n - 3)}{2}$이라는 것이다. $f_4$는 성분의 합이므로 $2\bigl(1 + (n - 5)\bigr) + (n - 4)(n - 5) = (n - 4)(n - 3)$이다.

**(4)의 증명.** 단체, 정육면체, 교차다포체의 면의 (3)과 순환 다포체의 (3)에 의해 두 다포체는 꼭짓점이 $2d$개인 $d$차원 단체 다포체이다. $Q = C_d(T)$라 하자. $d \ge 4$이므로 $2 \le d - 2$이고, 위 한계 정리의 (3)에 의해 $h_2(Q) = C(d + 1, 2)$이다. (2)와 파스칼 규칙에 의해 $h_2(Q) - h_2(O_d) = C(d + 1, 2) - C(d, 2) = C(d, 1) = d > 0$이다. 또 위 한계 정리의 (3)에 의해 모든 $i$에서 $h_i(Q) \ge h_i(O_d)$이다.

$1 \le k \le d - 1$이라 하자. 단체 다포체의 h-벡터의 (1)에 의해
$$
\begin{aligned}
&f_k(Q) - f_k(O_d) \\
&\quad = \sum_{i=0}^{k+1} C(d - i, k + 1 - i) \\
&\qquad\qquad \cdot \bigl(h_i(Q) - h_i(O_d)\bigr)
\end{aligned}
$$
이고 모든 항이 $0$ 이상이다. $2 \le k + 1 \le d$이므로 $i = 2$인 항이 있고, 그 계수 $C(d - 2, k - 1)$은 $0 \le k - 1 \le d - 2$이므로 $1$ 이상이다. 따라서 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)에 의해 이 합은 $d$ 이상이고 양수이다.
:::

## 예시와 반례

:::example[4차원에서 꼭짓점이 여덟 개인 두 다포체]
$O_4$의 $h$-벡터는 $(1, 4, 6, 4, 1)$이고, $|T| = 8$일 때 $C_4(T)$의 $h$-벡터는 $(1, 4, 10, 4, 1)$입니다. 면의 수는 다음과 같습니다.

| | $f_0$ | $f_1$ | $f_2$ | $f_3$ |
|---|---|---|---|---|
| $O_4$ | $8$ | $24$ | $32$ | $16$ |
| $C_4(T)$ | $8$ | $28$ | $40$ | $20$ |

$h_2$의 차이 $4$에 $f_k$의 식의 계수 $1$, $2$, $1$을 곱한 $4$, $8$, $4$가 모서리, $2$차원 면, 패싯의 차이입니다.
:::

:::example[5차원에서 꼭짓점이 여덟 개인 순환 다포체]
$|T| = 8$이면 (3)에 의해 $C_5(T)$의 $h$-벡터는 $(1, 3, 6, 6, 3, 1)$이고 면의 수는 차례로 $8$, $28$, $52$, $50$, $20$입니다. 오일러 관계를 확인하면 $8 - 28 + 52 - 50 + 20 - 1 = 1$입니다.
:::

:::counterexample[단순도 단체도 아닌 사각뿔]
사각뿔은 꼭짓점 $5$개, 모서리 $8$개, 패싯 $5$개입니다. 꼭대기에 모서리가 넷 모이므로 단순 다포체가 아니고, 밑면이 사각형이므로 단체 다포체도 아닙니다. 이 수를 단체 다포체의 $h$-벡터의 식에 넣으면 $1$, $5 - 3 = 2$, $8 - 2 \cdot 5 + 3 = 1$, $5 - 8 + 5 - 1 = 1$입니다. $(1, 2, 1, 1)$은 음수가 없지만 대칭이 아닙니다. 사각뿔에는 두 $h$-벡터의 정의가 모두 해당하지 않습니다.
:::

:::counterexample[3차원에서는 차이가 없다]
(4)에서 $d \ge 4$를 뺄 수 없습니다. $d = 3$이면 $O_3$은 정팔면체이고 꼭짓점 $6$개, 모서리 $12$개, 패싯 $8$개입니다. $h$-벡터는 $(1, 3, 3, 1)$이고 $|T| = 6$일 때 $C_3(T)$의 $h$-벡터도 $(1, 3, 3, 1)$이므로 면의 수가 모두 같습니다.
:::

## 확인 질문

:::check[정육면체의 모서리의 수를 두 가지로]
$h_i([0, 1]^d) = C(d, i)$에서 $d$차원 정육면체의 모서리의 수를 구하십시오. 직접 센 수와 같습니까?

---

모서리의 수는 $\sum_{i=0}^{d} i\,C(d, i) = d \cdot 2^{d-1}$입니다. 직접 세면 꼭짓점 $2^d$개에 모서리가 $d$개씩 모이고 모서리마다 끝점이 둘이므로 $\tfrac{d \cdot 2^d}{2}$이고 같습니다.
:::

:::check[모서리의 수로 패싯의 수 정하기]
$4$차원 단체 다포체의 꼭짓점이 $8$개이고 모서리가 $26$개입니다. 패싯은 몇 개입니까?

---

$18$개입니다. $h_1 = 8 - 4 = 4$, $h_2 = 26 - 3 \cdot 8 + 6 = 8$이므로 $h$-벡터는 $(1, 4, 8, 4, 1)$이고 합은 $18$입니다. 이 수는 예시의 두 다포체의 패싯의 수 $16$과 $20$ 사이에 있습니다.
:::

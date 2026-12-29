---
title: 서로 직교하는 라틴 방진의 개수의 상한
title_en: The Upper Bound on the Number of Mutually Orthogonal Latin Squares
aliases: [직교하는 라틴 방진의 최대 개수, 서로 직교하는 라틴 방진은 많아야 n - 1개, at most n-1 mutually orthogonal Latin squares, complete set of MOLS]
kind: theorem
field: combinatorics
msc: ["05B15"]
level: undergrad
summary: 위수가 2 이상인 n이면 서로 직교하는 라틴 방진은 많아야 n − 1개이다. 직교 배열로 말하면 좌표가 많아야 n + 1개이고, 좌표가 꼭 n + 1개인 것은 서로 다른 두 원소가 언제나 꼭 한 좌표에서 같은 것과 같다.
requires: [set, set-operations, cartesian-product, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, counting-by-fibres, prime-number, integer-cancellation, latin-square, orthogonal-latin-squares]
proof: full
sources:
  - ref: potapov-perfect-combinatorial-structures
    loc: "17.3절, Proposition 17.4 와 증명, Corollary 17.1 과 증명 p.176"
    checked: original
    note: "Proposition 17.4 가 (1)의 상한이다. 출처의 증명은 기호의 이름을 바꾸어 방진들의 첫 행을 같게 맞추고, 둘째 행 첫 칸의 기호가 서로 다르고 0 이 아니어야 한다는 것을 쓴다. 이 항목의 증명은 배열의 한 원소와 한 좌표에서만 같은 원소를 센다. Corollary 17.1 은 좌표가 q + 1 개일 때 모든 좌표에서 다른 두 원소가 없다는 것으로, (2)의 한 방향이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "4.3 Latin Squares, Exercises 4.3 의 5 p.82"
    checked: original
    note: "위수 2 인 직교하는 라틴 방진이 없음을 보이라는 연습문제이다. (3)의 첫 문장이다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "부록 A, Proposition A.0.2 의 (iv)와 증명 pp.A-4–A-5; Theorem A.0.1 p.A-7; N(n) 의 목록 p.A-9"
    checked: original
    note: "묶음이 r 개인 위수 n 인 그물에서 n = 1 이거나 r ≤ n + 1 이라는 것을, 한 묶음의 두 직선 ℓ₀, ℓ₁ 을 잡고 ℓ₀ 의 한 점을 지나는 다른 묶음의 직선 r − 1 개가 ℓ₁ 과 만나는 점을 세어 보인다. 그물과 직교 배열의 대응(Theorem A.0.1)으로 (1)이 된다. p.A-9 의 목록에는 N(n) ≤ n − 1 이 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
라틴 방진은 [[latin-square|라틴 방진]]의 것이고, 직교 배열과 그 좌표, 서로 직교하는 라틴 방진, "위수 $n$인 서로 직교하는 라틴 방진 $s$개가 있다"는 [[orthogonal-latin-squares|직교하는 라틴 방진과 직교 배열]]의 것이다. 다음이 성립한다.

1. (상한) $n \ge 2$가 정수라 하자. 좌표가 $r$개이고 위수가 $n$인 직교 배열이 있으면 $r \le n + 1$이다. 따라서 위수 $n$인 서로 직교하는 라틴 방진 $s$개가 있으면 $s \le n - 1$이다.
2. (등호) $n \ge 2$가 정수이고 $\mathcal{A}$가 좌표가 $r$개이고 위수가 $n$인 직교 배열이라 하자. $\mathcal{A}$의 서로 다른 두 원소가 같은 항을 갖는 좌표는 많아야 하나이다. $r = n + 1$인 것은 정확히 $\mathcal{A}$의 서로 다른 모든 두 원소가 꼭 한 좌표에서 같은 항을 가질 때이다.
3. (작은 위수) 위수 $2$인 서로 직교하는 라틴 방진 $s$개가 있는 것은 정확히 $s \le 1$일 때이다. 위수 $1$에서는 모든 정수 $s \ge 0$에 대하여 $s$개가 있으므로 (1)의 $n \ge 2$는 뺄 수 없다.
:::

:::english
Latin squares are as in the entry on Latin squares; orthogonal arrays, their coordinates, mutually orthogonal Latin squares and the phrase "there are $s$ mutually orthogonal Latin squares of order $n$" are as in the entry on orthogonal Latin squares and orthogonal arrays.

1. (Upper bound) Let $n \ge 2$ be an integer. If there is an orthogonal array with $r$ coordinates and order $n$, then $r \le n + 1$. Hence, if there are $s$ mutually orthogonal Latin squares of order $n$, then $s \le n - 1$.
2. (Equality) Let $n \ge 2$ be an integer and let $\mathcal{A}$ be an orthogonal array with $r$ coordinates and order $n$. Two different elements of $\mathcal{A}$ have equal terms in at most one coordinate. We have $r = n + 1$ if and only if any two different elements of $\mathcal{A}$ have equal terms in exactly one coordinate.
3. (Small orders) There are $s$ mutually orthogonal Latin squares of order $2$ if and only if $s \le 1$. For order $1$ there are $s$ of them for every integer $s \ge 0$, so the hypothesis $n \ge 2$ in (1) cannot be dropped.
:::

## 직관

위수 $n$이 $2$ 이상이라 하고, 배열의 원소 하나 $u$를 붙들고 나머지 원소를 둘러봅시다. 첫째 좌표가 $u$와 같은 것, 둘째 좌표가 $u$와 같은 것, 이렇게 좌표마다 한 무리씩 모읍니다. 한 무리에는 원소가 $n - 1$개씩 있습니다. 두 좌표에서 함께 $u$와 같으면 $u$ 자신이므로 무리끼리는 겹치지 않습니다. $u$를 뺀 원소는 $n^2 - 1 = (n + 1)(n - 1)$개이므로 무리는 많아야 $n + 1$개입니다.

무리가 꼭 $n + 1$개이면 남는 원소가 없습니다. 이때는 어느 원소든 $u$와 꼭 한 좌표에서 만납니다. 평면에서 두 점을 지나는 직선이 꼭 하나인 것과 닮은 모양입니다.

## 증명

:::idea
원소 $u$를 고정하고, 한 좌표에서 $u$와 같은 다른 원소를 좌표마다 센다. 좌표마다 $n - 1$개이고, 좌표가 다르면 겹치지 않는다.
:::

:::hint
$i$번째 항이 $u_i$인 원소가 $n$개라는 것은 다른 좌표 $j$를 하나 골라 $j$번째 항으로 세면 된다. $r \ge 2$이므로 그런 $j$가 있다.
:::

:::proof
**(1)과 (2)의 증명.** $\mathcal{A}$가 기호의 집합이 $X_1, \dots, X_r$인 위수 $n$의 직교 배열이라 하자. [[orthogonal-latin-squares|직교하는 라틴 방진과 직교 배열]]의 (3)의 (i)에 의해 $\mathcal{A}$의 두 원소가 서로 다른 두 좌표에서 같으면 두 원소는 같다. 이것이 (2)의 첫 문장이다.

$u \in \mathcal{A}$라 하자. $1 \le i \le r$마다
$$
\begin{aligned}
B_i = \{v \in \mathcal{A} : {}&v \ne u, \\
&v_i = u_i\}
\end{aligned}
$$
로 둔다. $r \ge 2$이므로 $i$와 다른 좌표 $j$가 있다. 같은 (3)의 (i)에 의해 $b \in X_j$마다 $v_i = u_i$이고 $v_j = b$인 $v \in \mathcal{A}$가 정확히 하나 있으므로, $v_i = u_i$인 $v \in \mathcal{A}$ 전체의 집합은 $X_j$와 일대일로 대응하고 원소를 $n$개 갖는다. $u$가 그 가운데 하나이므로 $|B_i| = n - 1$이다. $i \ne j$이고 $v \in B_i \cap B_j$이면 $v$와 $u$가 두 좌표에서 같아 $v = u$인데 $v \ne u$이므로 모순이다. 곧 $B_1, \dots, B_r$은 둘씩 서로소이다. $U_u$를 이들의 합집합, 곧 $u$와 다르고 어떤 좌표에서 $u$와 같은 $\mathcal{A}$의 원소 전체의 집합이라 하면, [[counting-by-fibres|섬유로 나누어 세기]]의 (4)에 의해
$$|U_u| = r(n - 1)$$
이다. $U_u \subseteq \mathcal{A} - \{u\}$이고, $|\mathcal{A}| = n^2$이므로 $\mathcal{A} - \{u\}$의 원소는 $n^2 - 1 = (n + 1)(n - 1)$개이다([[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 2). [[subset-of-finite-set|유한집합의 부분집합]]의 1과 2에 의해
$$r(n - 1) \le (n + 1)(n - 1)$$
이고, 등호가 성립하는 것은 정확히 $U_u = \mathcal{A} - \{u\}$일 때이다.

$r \ge n + 2$이면 $n - 1 > 0$이므로 $r(n - 1) \ge (n + 2)(n - 1) > (n + 1)(n - 1)$이 되어 모순이다([[prime-number]]의 (Z3)). 따라서 $r \le n + 1$이다. 위수 $n$인 서로 직교하는 라틴 방진 $s$개가 있으면 직교하는 라틴 방진과 직교 배열의 (4)에 의해 좌표가 $s + 2$개인 직교 배열이 있으므로 $s + 2 \le n + 1$이다. 이로써 (1)이 증명되었다.

(2)의 둘째 문장을 보이자. $r = n + 1$이면 위의 부등식이 모든 $u \in \mathcal{A}$에서 등식이므로 $U_u = \mathcal{A} - \{u\}$이다. 곧 $u$와 다른 모든 원소가 $u$와 어떤 좌표에서 같고, 첫 문장에 의해 그런 좌표는 하나이다. 거꾸로 서로 다른 모든 두 원소가 꼭 한 좌표에서 같은 항을 갖는다고 하자. $\mathcal{A}$는 공집합이 아니므로 $u \in \mathcal{A}$를 하나 잡으면 $U_u = \mathcal{A} - \{u\}$이고 $r(n - 1) = (n + 1)(n - 1)$이다. $n - 1 \ne 0$이므로 $r = n + 1$이다([[integer-cancellation|정수 곱셈의 소거 법칙]]의 2).

**(3)의 증명.** $n = 2$이면 (1)에 의해 $s \le 1$이고, $s = 0$과 $s = 1$일 때 있는 것은 직교하는 라틴 방진과 직교 배열의 (4)이다. $n = 1$일 때 모든 $s \ge 0$에서 있다는 것도 같은 (4)이고, $s = 1$이면 $s \le n - 1$이 성립하지 않는다.
:::

## 예시와 반례

:::example[위수 3에서 등호]
[[orthogonal-latin-squares|직교하는 라틴 방진과 직교 배열]]의 예에 나온, $\mathbb{Z}_3$ 위의 $(x, y, x + y, x - y)$ 아홉 개는 좌표가 $4 = 3 + 1$개입니다. 원소 $0\,0\,0\,0$과 좌표마다 같은 다른 원소는
$$
\begin{matrix}
\text{첫째} & 0\,1\,1\,2, & 0\,2\,2\,1 \\
\text{둘째} & 1\,0\,1\,1, & 2\,0\,2\,2 \\
\text{셋째} & 1\,2\,0\,2, & 2\,1\,0\,1 \\
\text{넷째} & 1\,1\,2\,0, & 2\,2\,1\,0
\end{matrix}
$$
이고, 나머지 여덟 원소가 꼭 한 번씩 나옵니다. 위수 $3$에서는 셋째 방진을 더할 수 없습니다.
:::

:::counterexample[좌표가 모자라면 만나지 않는 두 원소]
$\mathbb{Z}_3$ 위의 $(x, y, x + y)$ 아홉 개는 좌표가 $3$개이고 $3 < 3 + 1$입니다. 두 원소 $0\,0\,0$과 $1\,1\,2$는 세 좌표에서 모두 다릅니다. (2)가 말하는 대로, 좌표가 $n + 1$개가 아니면 어떤 두 원소는 어느 좌표에서도 만나지 않습니다.
:::

## 확인 질문

:::check[라틴 방진 하나로 만든 좌표가 $3$개인 배열에서 $r = n + 1$이 되는 위수는 무엇일까요?]
$3 = n + 1$에서 $n = 2$입니다. 위수 $2$인 라틴 방진의 배열, 예를 들어 $\mathbb{Z}_2$ 위의 $(x, y, x + y)$는 네 원소 $0\,0\,0$, $0\,1\,1$, $1\,0\,1$, $1\,1\,0$을 갖고, 어느 두 원소도 꼭 한 좌표에서 같습니다.
:::

:::check[위수 $10$인 서로 직교하는 라틴 방진은 많아야 몇 개일까요?]
(1)에 의해 많아야 $9$개입니다. 이것은 상한일 뿐이고, 아홉 개가 있다는 뜻은 아닙니다.
:::

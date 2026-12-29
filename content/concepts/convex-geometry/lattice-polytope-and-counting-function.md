---
title: 격자 다포체와 세는 함수
title_en: Lattice Polytopes and the Counting Function
aliases: [격자 다포체, 정수 다포체, 격자점을 세는 함수, 늘린 다포체의 격자점, lattice polytope, integer polytope, lattice point enumerator, dilation of a polytope]
kind: definition
field: convex-geometry
msc: ["52B20", "52C07"]
level: undergrad
summary: "꼭짓점이 모두 격자점인 다포체를 격자 다포체라 한다. 다포체를 n 배로 늘릴 때 격자점의 수를 n 의 함수로 보고, 상대 내부의 격자점도 같은 방법으로 센다. 두 함수는 정수만큼의 평행이동과 정수 위의 가역행렬로 바뀌지 않고, 다포체를 한 차원 높은 뿔로 옮기면 뿔에서 높이가 n 인 격자점의 수가 된다."
requires: [polytope, extreme-point, direction-space-of-a-convex-set, convex-hull-of-a-set, face-of-a-polytope, relative-interior-of-a-polytope, polytopes-in-the-plane, lattice-points-on-a-segment, lattice-in-rn, invertible-matrix-over-a-domain, matrix-vector-product, rn-identifications-and-concatenation, injective-surjective-bijective, disjoint-union-count, pick-theorem, lattice-points-of-dilated-polygons]
proof: full
sources:
  - ref: braun-unimodality-ehrhart
    loc: "1 절, p.1; 2.1 절, p.3"
    checked: original
    note: "출처는 1 절에서 꼭짓점이 ℤⁿ 에 있는 다포체를 격자 다포체 또는 정수 다포체라 하고, 2.1 절에서는 ℤⁿ 의 유한 개의 점의 볼록 껍질이라는 조건으로 정한다. (1)의 (i)이 두 말이 같다는 것이다. 뿔은 (1, p) 꼴의 점이 생성하는 것으로 두고 뿔에서 첫 좌표가 t 인 점들이 tP 의 사본이라고 한다. 이 항목은 높이를 마지막 좌표에 둔다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.4 절 Theorem 5.4.1 의 1, p.88; 그 증명 개요, p.89–90; 5.1 절, 면의 성질의 목록, p.83; Proposition 5.4.2 의 증명 개요, p.91"
    checked: original
    note: "출처는 자연수 n 에 대하여 nP 와 그 내부의 격자점의 수를 L_P(n), L_{P°}(n) 으로 쓴다. 이 항목은 내부 대신 상대 내부를 쓰고, n = 0 에서의 값 L_P(0) = 1 을 정의에 넣는다. n = 0 에서의 값은 p.91 에 0P 의 격자점이 원점뿐이라는 말로 나온다. (5)는 다포체가 면의 상대 내부의 서로소인 합집합이라는 p.83 의 성질에서 나오는 셈이고, 출처는 p.90 에서 단체 분할의 면들에 같은 셈을 한다."
  - ref: beck-sottile-irrational-proofs
    loc: "1 절, p.3"
    checked: original
    note: "출처는 다포체 위의 뿔을 첫 좌표가 1, 2, 3 인 초평면으로 자르면 P, 2P, 3P 의 사본이 나온다고 하고, 뿔의 격자점의 생성함수를 1 과 L_P(n)tⁿ 의 합으로 적는다. (4)의 (i)이 이것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$N$은 자연수이다. 격자점과 $\mathbb{Z}^N$은 [[lattice-points-on-a-segment|선분 위의 격자점]]의 것이다. $P \subseteq \mathbb{R}^N$은 [[polytope|다포체]]이고, $\operatorname{ext} P$는 [[extreme-point|극점]] 전체의 집합, $\dim P$는 [[direction-space-of-a-convex-set|차원]], $\operatorname{conv}$는 [[convex-hull-of-a-set|볼록 껍질]], $\operatorname{relint}$는 [[relative-interior-of-a-polytope|상대 내부]]이다. 실수 $t > 0$과 $X \subseteq \mathbb{R}^N$에 대하여 $tX = \{tx : x \in X\}$로 둔다.

**격자 다포체.** $\operatorname{ext} P \subseteq \mathbb{Z}^N$이면 $P$를 **격자 다포체**(lattice polytope)라 한다.

**세는 함수.** $P$는 다포체이면 되고 격자 다포체가 아니어도 된다. $n$이 자연수이면 $nP$는 유계이므로 격자점이 유한 개이다. 자연수 $n$에 대하여
$$
\begin{aligned}
L_P(n) &= |\mathbb{Z}^N \cap nP|, \\
L_{P^\circ}(n) &= |\mathbb{Z}^N \cap \operatorname{relint}(nP)|
\end{aligned}
$$
로 두고, $L_P(0) = 1$로 정한다. $L_P$를 $P$의 격자점을 **세는 함수**(lattice point counting function)라 한다. $L_{P^\circ}$는 한 덩어리의 기호이고, $L_{P^\circ}(0)$은 정하지 않는다.

다음이 성립한다.

1. (격자 다포체의 판정과 면)
   - (i) $P$가 격자 다포체인 것은 정확히 $P = \operatorname{conv} S$인 공집합이 아닌 유한집합 $S \subseteq \mathbb{Z}^N$이 있을 때이다.
   - (ii) $P$가 격자 다포체이면 $P$의 공집합이 아닌 [[face-of-a-polytope|면]]도 격자 다포체이다.
2. (늘리기) $t > 0$이 실수이면 $tP$는 다포체이고 $\operatorname{ext}(tP) = t \operatorname{ext} P$, $\dim(tP) = \dim P$, $\operatorname{relint}(tP) = t \operatorname{relint} P$이다. $k$가 자연수이고 $P$가 격자 다포체이면 $kP$도 격자 다포체이다. 또 $k$가 자연수이면 $0$ 이상인 모든 정수 $n$에서 $L_{kP}(n) = L_P(kn)$이고, 모든 자연수 $n$에서 $L_{(kP)^\circ}(n) = L_{P^\circ}(kn)$이다.
3. (격자를 지키는 사상) $M \in GL_N(\mathbb{Z})$([[invertible-matrix-over-a-domain|정역 위의 가역행렬]])이고 $b \in \mathbb{Z}^N$이며 $x$에서의 값이 $Mx + b$인 함수를 $T : \mathbb{R}^N \to \mathbb{R}^N$이라 하자. $T(P)$는 차원이 $\dim P$인 다포체이고, $T(P)$가 격자 다포체인 것은 정확히 $P$가 격자 다포체일 때이다. $0$ 이상인 모든 정수 $n$에서 $L_{T(P)}(n) = L_P(n)$이고, 모든 자연수 $n$에서 $L_{T(P)^\circ}(n) = L_{P^\circ}(n)$이다.
4. (뿔의 높이로 읽기) $x \in \mathbb{R}^N$과 실수 $t$를 [[rn-identifications-and-concatenation|이어 붙인 벡터]] $x \frown te_1 \in \mathbb{R}^{N+1}$을 $(x, t)$로 쓰고 $t$를 그 **높이**(height)라 한다. $n$이 정수라 하자.
   - (i) $t \ge 0$이고 $x \in P$인 $(tx, t)$ 전체의 집합에서 높이가 $n$인 격자점은 $n \ge 0$이면 $L_P(n)$개이고 $n < 0$이면 없다. 높이가 $0$인 격자점은 원점 하나이다.
   - (ii) $t > 0$이고 $x \in \operatorname{relint} P$인 $(tx, t)$ 전체의 집합에서 높이가 $n$인 격자점은 $n \ge 1$이면 $L_{P^\circ}(n)$개이고 $n \le 0$이면 없다.
5. (면으로 나누어 세기) $n$이 자연수이면 $L_P(n)$은 $P$의 공집합이 아닌 면 $F$ 전체에 걸친 $L_{F^\circ}(n)$의 합이다.
6. (평면의 경우) $P \subseteq \mathbb{R}^2$이고 $\dim P = 2$이면, $P$가 격자 다포체인 것과 [[pick-theorem|볼록 격자다각형]]인 것은 같은 말이다. 이때 모든 자연수 $n$에서 $L_P(n) = I(nP) + B(nP)$이고 $L_{P^\circ}(n) = I(nP)$이며, $n \ge 0$인 모든 정수 $n$에서
   $$
   L_P(n) = \operatorname{vol}(P)\,n^2 + \frac{B(P)}{2}\,n + 1
   $$
   이다.
:::

:::english
$N$ is a natural number. Lattice points and $\mathbb{Z}^N$ are those of the entry on lattice points on a segment. $P \subseteq \mathbb{R}^N$ is a polytope, $\operatorname{ext} P$ is the set of all its extreme points, $\dim P$ the dimension, $\operatorname{conv}$ the convex hull and $\operatorname{relint}$ the relative interior. For real $t > 0$ and $X \subseteq \mathbb{R}^N$ put $tX = \{tx : x \in X\}$.

**Lattice polytopes.** If $\operatorname{ext} P \subseteq \mathbb{Z}^N$, then $P$ is called a **lattice polytope**.

**The counting function.** Here $P$ is any polytope and need not be a lattice polytope. If $n$ is a natural number, $nP$ is bounded and so has finitely many lattice points. For a natural number $n$ put
$$
\begin{aligned}
L_P(n) &= |\mathbb{Z}^N \cap nP|, \\
L_{P^\circ}(n) &= |\mathbb{Z}^N \cap \operatorname{relint}(nP)|,
\end{aligned}
$$
and define $L_P(0) = 1$. $L_P$ is called the **lattice point counting function** of $P$. $L_{P^\circ}$ is a single symbol, and $L_{P^\circ}(0)$ is not defined.

The following hold.

1. (Criterion and faces)
   - (i) $P$ is a lattice polytope exactly when there is a nonempty finite set $S \subseteq \mathbb{Z}^N$ with $P = \operatorname{conv} S$.
   - (ii) If $P$ is a lattice polytope, then every nonempty face of $P$ is a lattice polytope.
2. (Dilation) If $t > 0$ is real, then $tP$ is a polytope and $\operatorname{ext}(tP) = t \operatorname{ext} P$, $\dim(tP) = \dim P$, $\operatorname{relint}(tP) = t \operatorname{relint} P$. If $k$ is a natural number and $P$ is a lattice polytope, then $kP$ is a lattice polytope. Moreover, if $k$ is a natural number, then $L_{kP}(n) = L_P(kn)$ for all integers $n$ at least $0$, and $L_{(kP)^\circ}(n) = L_{P^\circ}(kn)$ for all natural numbers $n$.
3. (Maps preserving the lattice) Let $M \in GL_N(\mathbb{Z})$ and $b \in \mathbb{Z}^N$, and let $T : \mathbb{R}^N \to \mathbb{R}^N$ be the function whose value at $x$ is $Mx + b$. Then $T(P)$ is a polytope of dimension $\dim P$, and $T(P)$ is a lattice polytope exactly when $P$ is. We have $L_{T(P)}(n) = L_P(n)$ for all integers $n$ at least $0$, and $L_{T(P)^\circ}(n) = L_{P^\circ}(n)$ for all natural numbers $n$.
4. (Reading as heights in a cone) For $x \in \mathbb{R}^N$ and real $t$, write $(x, t)$ for the concatenated vector $x \frown te_1 \in \mathbb{R}^{N+1}$ and call $t$ its **height**. Let $n$ be an integer.
   - (i) In the set of all $(tx, t)$ with $t \ge 0$ and $x \in P$, the number of lattice points of height $n$ is $L_P(n)$ if $n \ge 0$, and there are none if $n < 0$. The only lattice point of height $0$ is the origin.
   - (ii) In the set of all $(tx, t)$ with $t > 0$ and $x \in \operatorname{relint} P$, the number of lattice points of height $n$ is $L_{P^\circ}(n)$ if $n \ge 1$, and there are none if $n \le 0$.
5. (Counting by faces) If $n$ is a natural number, $L_P(n)$ is the sum of $L_{F^\circ}(n)$ over all nonempty faces $F$ of $P$.
6. (The planar case) If $P \subseteq \mathbb{R}^2$ and $\dim P = 2$, then being a lattice polytope is the same as being a convex lattice polygon. In that case $L_P(n) = I(nP) + B(nP)$ and $L_{P^\circ}(n) = I(nP)$ for all natural numbers $n$, and for all integers $n$ with $n \ge 0$
   $$
   L_P(n) = \operatorname{vol}(P)\,n^2 + \frac{B(P)}{2}\,n + 1.
   $$
:::

## 직관

$nP$의 격자점을 세는 것은 $P$를 그대로 두고 격자를 촘촘하게 하는 것과 같습니다. $nx$가 격자점인 $x \in P$를 세면 같은 수가 나오기 때문입니다.

$L_P(0) = 1$은 약속입니다. $n = 0$일 때 $nP$의 자리에 원점 하나가 있다고 보는 것이고, (4)의 뿔에서는 실제로 높이 $0$에 원점 하나가 있습니다. 상대 내부 쪽에서는 뿔이 높이 $0$의 점을 갖지 않으므로 $n = 0$의 값을 정하지 않습니다.

(4)는 모든 $n$의 $nP$를 하나의 뿔 안에 높이별로 쌓아 놓은 것입니다. 늘린 다포체를 하나씩 세는 대신 뿔 하나의 격자점을 높이별로 셀 수 있습니다. 이때 다포체를 단체로 나누면 뿔도 단체 뿔로 나뉩니다.

$P$의 차원이 $N$보다 작으면 $\operatorname{relint} P$는 $\mathbb{R}^N$에서의 내부와 다릅니다. $L_{P^\circ}$는 언제나 상대 내부의 격자점을 셉니다.

## 증명

:::proof
**(1)의 증명.** (i) 다포체의 (1)의 (ii)에 의해 $\operatorname{ext} P$는 공집합이 아닌 유한집합이고 $P = \operatorname{conv}(\operatorname{ext} P)$이므로, $P$가 격자 다포체이면 $S = \operatorname{ext} P$로 둔다. 거꾸로 $P = \operatorname{conv} S$이고 $S \subseteq \mathbb{Z}^N$이 유한집합이면 같은 (ii)에 의해 $\operatorname{ext} P \subseteq S$이다. (ii) $F$가 공집합이 아닌 면이면 다포체의 면의 (1)의 (ii)에 의해 $F$는 다포체이고 $\operatorname{ext} F = F \cap \operatorname{ext} P \subseteq \mathbb{Z}^N$이다.

**(2)의 증명.** $x$를 $tx$로 보내는 함수는 단사인 아핀 사상이다. 다포체의 (4)의 (i), (ii)에 의해 $tP$는 다포체이고 $\operatorname{ext}(tP) = t \operatorname{ext} P$, $\dim(tP) = \dim P$이며, 상대 내부의 (6)에 의해 $\operatorname{relint}(tP) = t \operatorname{relint} P$이다. 다포체는 유계이고 $\mathbb{Z}^N$은 $\mathbb{R}^N$의 격자이므로 $\mathbb{Z}^N \cap nP$는 유한집합이다([[lattice-in-rn|ℝⁿ 의 격자와 여부피]]의 (1)의 (iii)과 (3)). $k$가 자연수이면 $k\mathbb{Z}^N \subseteq \mathbb{Z}^N$이므로 $P$가 격자 다포체일 때 $kP$도 그렇다. $n \ge 1$이면 $n(kP) = (kn)P$이므로 두 등식이 성립하고, $n = 0$이면 $L_{kP}(0) = 1 = L_P(0)$이다.

**(3)의 증명.** 정역 위의 가역행렬의 (8)에 의해 $M$은 실행렬로 가역이고 $M^{-1}$의 성분은 모두 정수이다. 따라서 $T$는 단사인 아핀 사상이고, 역함수는 $y$를 $M^{-1}y - M^{-1}b$로 보낸다. 행렬과 벡터의 곱의 좌표는 성분과 좌표의 곱의 합이므로([[matrix-vector-product|행렬과 벡터의 곱]]의 1) $T$와 역함수는 $\mathbb{Z}^N$을 $\mathbb{Z}^N$ 안으로 보낸다. 곧 $x \in \mathbb{Z}^N$인 것은 정확히 $T(x) \in \mathbb{Z}^N$일 때이다. 다포체의 (4)의 (ii)에 의해 $\dim T(P) = \dim P$이고 $\operatorname{ext} T(P) = T(\operatorname{ext} P)$이므로 격자 다포체에 관한 문장이 나온다.

$n$이 자연수라 하고 $T_n(x) = Mx + nb$로 두자. $nT(x) = T_n(nx)$이므로 $nT(P) = T_n(nP)$이다. $nb \in \mathbb{Z}^N$이므로 앞의 문단을 $T_n$에 쓰면 $T_n$은 $\mathbb{Z}^N \cap nP$에서 $\mathbb{Z}^N \cap nT(P)$로의 [[injective-surjective-bijective|전단사]]를 준다. 상대 내부의 (6)에 의해 $\operatorname{relint}(nT(P)) = T_n(\operatorname{relint}(nP))$이므로 상대 내부의 격자점도 일대일로 대응한다. $n = 0$이면 $L_{T(P)}(0) = 1 = L_P(0)$이다.

**(4)의 증명.** $(tx, t)$의 높이는 $t$이므로 $n < 0$이면 (i)의 집합에 높이가 $n$인 점이 없고, $n \le 0$이면 (ii)의 집합에 높이가 $n$인 점이 없다. $n = 0$이면 (i)의 집합의 점은 $(0, 0)$ 하나이고 $L_P(0) = 1$이다. $n \ge 1$이면 (i)의 집합에서 높이가 $n$인 점은 정확히 $y \in nP$인 $(y, n)$이고, $n$이 정수이므로 이것이 격자점인 것은 정확히 $y \in \mathbb{Z}^N$일 때이다. (ii)도 (2)의 $\operatorname{relint}(nP) = n \operatorname{relint} P$에 의해 같다.

**(5)의 증명.** 상대 내부의 (4)에 의해 $P$는 공집합이 아닌 면 $F$의 상대 내부의 서로소인 합집합이고, 면은 유한 개이다(다포체의 면의 (2)). $x$를 $nx$로 보내면 $nP$는 $n \operatorname{relint} F = \operatorname{relint}(nF)$들의 서로소인 합집합이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1을 되풀이해 쓴다.

**(6)의 증명.** [[polytopes-in-the-plane|볼록다각형]]은 $2$차원 다포체이고, 볼록 격자다각형은 극점이 모두 격자점인 볼록다각형이다. $I$와 $B$는 $\operatorname{relint}$와 그 나머지의 격자점을 세므로 첫 두 등식은 정의이다. $n \ge 1$에서 마지막 식은 [[lattice-points-of-dilated-polygons|늘린 다각형의 격자점]]의 (2)이고, $n = 0$이면 양쪽이 $1$이다.
:::

## 예시와 반례

:::example[밑변이 2 인 직각삼각형]
$P = \operatorname{conv}\{(0, 0), (2, 0), (0, 1)\}$은 격자 다포체입니다. $nP$는 $x_1 \ge 0$, $x_2 \ge 0$, $x_1 + 2x_2 \le 2n$인 점 전체입니다. $P$의 격자점은 $(0, 0)$, $(1, 0)$, $(2, 0)$, $(0, 1)$이므로 $L_P(1) = 4$이고, $2P$에서는 $x_2 = 0, 1, 2$일 때 차례로 $5$, $3$, $1$개이므로 $L_P(2) = 9$입니다. $P$의 상대 내부에는 격자점이 없고 $2P$의 상대 내부에는 $(1, 1)$ 하나가 있으므로 $L_{P^\circ}(1) = 0$, $L_{P^\circ}(2) = 1$입니다. 넓이가 $1$이고 $B(P) = 4$이므로 (6)의 식은 $n^2 + 2n + 1$이고, $n = 1, 2$에서 $4$, $9$입니다.
:::

:::example[평면에 놓인 선분]
$P = \operatorname{conv}\{(0, 0), (2, 2)\} \subseteq \mathbb{R}^2$는 $1$차원 격자 다포체입니다. $nP$의 격자점은 $0 \le k \le 2n$인 $(k, k)$이므로 $L_P(n) = 2n + 1$입니다. $\operatorname{relint}(nP)$는 두 끝점을 뺀 선분이므로 $L_{P^\circ}(n) = 2n - 1$입니다. $\mathbb{R}^2$에서 $P$의 내부는 공집합이므로, 내부의 격자점을 세었다면 $0$이 나왔을 것입니다.
:::

:::counterexample[행렬식이 2 인 정수 행렬]
$M$이 대각성분이 $2$, $1$인 $2 \times 2$ 대각행렬이면 성분이 정수이고 가역이지만 $M \notin GL_2(\mathbb{Z})$입니다. $P = [0, 1]^2$의 상은 $[0, 2] \times [0, 1]$이고, $L_P(1) = 4$인데 상의 격자점은 $6$개입니다. (3)에서 $M$의 역행렬도 성분이 정수라는 조건은 뺄 수 없습니다.
:::

## 확인 질문

:::check[한 점]
$P = \{v\}$가 $0$차원 다포체일 때 $L_P$와 $L_{P^\circ}$는 무엇입니까?

---

$v \in \mathbb{Z}^N$이면 $nv$가 언제나 격자점이므로 $L_P(n) = 1$이고, $\operatorname{relint} P = P$이므로 $n \ge 1$에서 $L_{P^\circ}(n) = 1$입니다. $v$가 격자점이 아니면 $n \ge 1$에서 $L_P(n)$은 $nv$가 격자점일 때 $1$, 아닐 때 $0$입니다. 예컨대 $N = 1$이고 $v = \tfrac{1}{3}$이면 $n$이 $3$의 배수일 때만 $1$입니다.
:::

:::check[면으로 나누어 세기]
(5)를 $P = [0, 1]^2$에 써서 $L_P(n)$을 구해 보세요.

---

꼭짓점 넷은 $1$개씩, 모서리 넷의 상대 내부는 $n - 1$개씩, 정사각형의 상대 내부는 $(n - 1)^2$개입니다. 합은 $4 + 4(n - 1) + (n - 1)^2 = (n + 1)^2$입니다.
:::

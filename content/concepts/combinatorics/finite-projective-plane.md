---
title: 유한 사영평면
title_en: Finite Projective Plane
aliases: [위수 n인 유한 사영평면, 유한 사영평면의 위수, 점과 직선의 결합행렬, finite projective plane, order of a projective plane]
kind: definition
field: combinatorics
msc: ["05B25", "51E15", "05B20"]
level: undergrad
summary: 점이 n²+n+1개이고 직선마다 점이 n+1개 있으며 서로 다른 두 점을 지나는 직선이 정확히 하나인 구조가 위수 n인 유한 사영평면이다. 점과 직선의 역할을 바꾸어도 되고, 점과 직선의 결합행렬 N은 NNᵀ = nI + J를 만족한다.
proof: full
requires: [set, subset, set-operations, cartesian-product, finite-set, number-of-elements-is-unique, disjoint-union-count, subset-of-finite-set, image-of-finite-set, injective-surjective-bijective, double-counting, counting-by-fibres, integers-modulo-n, prime-number, well-ordering-principle, rational-numbers-field, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, quadratic-form-over-a-field, equivalent-quadratic-forms]
sources:
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "4.1절, p.16. 결합 구조와 행렬은 1절, p.1–2"
    checked: original
    note: "출처는 직선마다 점이 n + 1개 있고 두 직선이 한 점에서 만난다는 말로 위수 n 인 사영평면을 정하고, 크기가 n² + n + 1 이고 MᵀM = nI + J 인 0, 1 행렬과 같은 것이라고 적는다. 증명은 적지 않는다. 이 항목은 점의 개수와, 두 점을 지나는 직선이 하나라는 조건으로 정의하고 두 직선이 한 점에서 만난다는 것을 (4)로 증명한다. 출처의 M 은 행이 직선이고 열이 점이므로 이 항목의 N 의 전치이다. p.1 은 직선마다 점이 k개이고 두 점을 함께 지나는 직선이 λ개인 구조를 2-design 이라 하고 MᵀM = (k − λ)I + λJ 라고 적는다. k = n + 1, λ = 1 로 두면 (나), (다)와 (7)의 (i)의 식이다. p.2 는 이런 등식을 두 이차형식이 기저를 바꾸어 서로 옮겨진다는 말로 읽는다. (7)의 (ii)에 해당한다."
  - ref: mathlib4-projective-planes
    loc: "ProjectivePlane, Configuration.lean:331–337. 쌍대는 343–347, 위수는 349–352와 401–411, 점과 직선의 개수는 438–467, 위수가 1보다 크다는 것은 415–424. 두 직선의 교점은 HasLines.hasPoints, 284–317"
    checked: original
    note: "출처는 점의 개수를 정하지 않고, 두 점을 지나는 직선과 두 직선의 교점이 있고 퇴화하지 않았다는 공리로 사영평면을 정한 뒤 위수를 정의하고 점과 직선이 n² + n + 1개라는 것을 증명한다. 이 항목의 정의와 출발점이 다르다. 점의 개수를 셀 때 한 점이 아닌 점을 그 점을 지나는 직선마다 나누는 것은 (2)의 증명의 셈과 같다. HasLines.hasPoints 는 점과 직선의 개수가 같고 두 점을 지나는 직선이 있으면 두 직선의 교점이 있다는 것을, 한 직선의 점마다 직선 밖의 점과 잇는 직선을 대응시키는 단사 함수가 전사라는 것으로 보인다. (4)의 증명과 같은 길이다."
  - ref: bright-et-al-lam-problem
    loc: "2.2절, p.2"
    checked: original
    note: "공리에서 시작해 직선마다 점이 n + 1개이면 위수가 n 이고 점과 직선이 n² + n + 1개씩이라고 적고, 결합행렬 A 에 대해 AAᵀ 와 AᵀA 의 대각성분이 아닌 성분이 모두 1 이라고 적는다. (3), (4)와 (7)의 (i)에 해당한다. 증명은 적지 않는다. 출처의 A 는 행이 직선이고 열이 점이다. 모든 점이나 하나를 뺀 모든 점이 한 직선에 있는 경우를 공리로 제외하는데, 뒤의 경우가 '크기가 다른 직선이 있는 결합 구조'이다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.1절 Introduction to finite projective planes and combinatorial designs, Definition 1.1, 1.2, p.5; 결합행렬, p.6; Example 1.1, 1.2, p.7; Example 1.4, p.8. 1.3.2절의 Example 1.8, p.12. 1.7절 Exercises 의 (8)의 풀이, p.26"
    checked: original
    note: "Definition 1.1 은 두 점을 지나는 직선, 두 직선의 교점, 어느 세 점도 한 직선에 있지 않은 네 점, 그리고 개수 n + 1 과 n² + n + 1 을 모두 조건으로 적고, 앞의 세 조건에서 직선 위의 점의 개수가 일정하다는 것과 개수의 조건이 쉽게 따라 나온다고 덧붙인다. 이 항목은 (가), (나), (다)만 조건으로 두고 나머지를 (2), (3), (4), (6)으로 증명한다. '점이 일곱 개인 평면'의 직선 일곱 개는 Example 1.1 의 것에서 점의 번호를 1씩 줄인 것이고, 그 행렬은 Example 1.8 에 적힌 결합행렬의 전치이다. '(가)를 뺀 조건'의 평면은 Example 1.2 의 위수 3인 아핀 평면이고, Example 1.4 가 그 일반적인 꼴이다. (8)의 풀이는 2-design 의 결합행렬에서 (r − λ)I + λJ 를 얻고 행렬식이 0 이 아님을 보인다. (7)의 (i), (iii)과 같은 내용이고, 이 항목은 가역이라는 것을 행렬식 대신 (ii)에서 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
집합, 부분집합, 교집합과 차집합은 [[set|집합]], [[subset|부분집합]], [[set-operations|집합 연산]]의 것이고, 유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

**유한 사영평면.** $n$이 $2$ 이상인 자연수라 하자. 유한집합 $X$와, $X$의 부분집합을 원소로 하는 집합 $\mathcal{L}$의 쌍 $(X, \mathcal{L})$이 다음 세 조건을 만족할 때 **위수 $n$인 유한 사영평면**(finite projective plane of order $n$)이라 한다.

- (가) $|X| = n^2 + n + 1$이다.
- (나) 모든 $L \in \mathcal{L}$에서 $|L| = n + 1$이다.
- (다) 서로 다른 $x, y \in X$마다, $x \in L$이고 $y \in L$인 $L \in \mathcal{L}$이 정확히 하나 있다.

$X$의 원소를 **점**, $\mathcal{L}$의 원소를 **직선**이라 한다. $x \in L$일 때 직선 $L$이 점 $x$를 지난다고 하고, $x$를 지나는 직선 전체의 집합을 $\mathcal{L}_x = \{L \in \mathcal{L} : x \in L\}$로 쓴다. 이 "위수"는 군이나 원소의 위수와 다른 말이다.

$(X, \mathcal{L})$이 위수 $n$인 유한 사영평면이고 $v = n^2 + n + 1$이라 하자. 다음이 성립한다.

1. (위수) $m \ge 2$이고 $(X, \mathcal{L})$이 위수 $m$인 유한 사영평면이기도 하면 $m = n$이다.
2. (한 점을 지나는 직선) 모든 $x \in X$에서 $|\mathcal{L}_x| = n + 1$이다.
3. (직선의 개수) $\mathcal{L}$은 유한집합이고 $|\mathcal{L}| = v$이다.
4. (두 직선) 서로 다른 $L, M \in \mathcal{L}$에 대하여 $L \cap M$은 원소를 정확히 하나 갖는다.
5. (쌍대) $x \ne y$이면 $\mathcal{L}_x \ne \mathcal{L}_y$이고, $\mathcal{L}$을 점의 집합으로, $\{\mathcal{L}_x : x \in X\}$를 직선의 집합으로 하는 쌍은 위수 $n$인 유한 사영평면이다.
6. (네 점) 서로 다른 네 점으로서, 그 가운데 서로 다른 어느 세 점도 한 직선에 함께 속하지 않는 것이 있다.
7. (**점과 직선의 결합행렬**, incidence matrix) $X$의 원소를 $x_1, \dots, x_v$로, $\mathcal{L}$의 원소를 $L_1, \dots, L_v$로 겹치지 않게 모두 늘어놓고, $x_i \in L_j$이면 $(i, j)$ 성분이 $1$이고 아니면 $0$인 $N \in M_{v \times v}(\mathbb{Q})$를 잡자. $I_v$는 단위행렬이고 $J_v \in M_{v \times v}(\mathbb{Q})$는 모든 성분이 $1$인 행렬이다. 행렬은 [[matrix-over-a-ring|환 위의 행렬]], 곱과 전치는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이다.
   - (i) $NN^T = N^T N = nI_v + J_v$이다.
   - (ii) 모든 $u \in \mathbb{Q}^v$에서
     $$
     \begin{aligned}
     &\sum_{j=1}^{v} (N^T u)_j^2 \\
     &\quad = n \sum_{i=1}^{v} u_i^2 + \Bigl(\sum_{i=1}^{v} u_i\Bigr)^2
     \end{aligned}
     $$
     이다.
   - (iii) $N$과 $N^T$은 [[invertible-matrix-over-a-field|가역행렬]]이다.
:::

:::english
**Finite projective plane.** Let $n$ be a natural number with $n \ge 2$. A pair $(X, \mathcal{L})$, where $X$ is a finite set and $\mathcal{L}$ is a set whose elements are subsets of $X$, is called a **finite projective plane of order $n$** if the following three conditions hold.

- (a) $|X| = n^2 + n + 1$.
- (b) $|L| = n + 1$ for every $L \in \mathcal{L}$.
- (c) For any distinct $x, y \in X$ there is exactly one $L \in \mathcal{L}$ with $x \in L$ and $y \in L$.

The elements of $X$ are called **points** and the elements of $\mathcal{L}$ are called **lines**. If $x \in L$ we say that the line $L$ passes through the point $x$, and we write $\mathcal{L}_x = \{L \in \mathcal{L} : x \in L\}$ for the set of lines through $x$. This "order" is a different notion from the order of a group or of an element.

Let $(X, \mathcal{L})$ be a finite projective plane of order $n$ and let $v = n^2 + n + 1$. The following hold.

1. (Order) If $m \ge 2$ and $(X, \mathcal{L})$ is also a finite projective plane of order $m$, then $m = n$.
2. (Lines through a point) $|\mathcal{L}_x| = n + 1$ for every $x \in X$.
3. (Number of lines) $\mathcal{L}$ is finite and $|\mathcal{L}| = v$.
4. (Two lines) For distinct $L, M \in \mathcal{L}$ the set $L \cap M$ has exactly one element.
5. (Duality) If $x \ne y$ then $\mathcal{L}_x \ne \mathcal{L}_y$, and the pair with $\mathcal{L}$ as set of points and $\{\mathcal{L}_x : x \in X\}$ as set of lines is a finite projective plane of order $n$.
6. (Four points) There are four distinct points such that no three distinct ones among them belong to a common line.
7. (**Incidence matrix** of points and lines) List the elements of $X$ as $x_1, \dots, x_v$ and those of $\mathcal{L}$ as $L_1, \dots, L_v$, each exactly once, and let $N \in M_{v \times v}(\mathbb{Q})$ have $(i, j)$ entry $1$ if $x_i \in L_j$ and $0$ otherwise. Here $I_v$ is the identity matrix and $J_v \in M_{v \times v}(\mathbb{Q})$ is the matrix all of whose entries are $1$.
   - (i) $NN^T = N^T N = nI_v + J_v$.
   - (ii) For every $u \in \mathbb{Q}^v$, $\sum_{j=1}^{v} (N^T u)_j^2 = n \sum_{i=1}^{v} u_i^2 + \bigl(\sum_{i=1}^{v} u_i\bigr)^2$.
   - (iii) $N$ and $N^T$ are invertible.
:::

## 직관

평면에서 서로 다른 두 점을 지나는 직선은 하나입니다. 서로 다른 두 직선은 대개 한 점에서 만나지만 평행하면 만나지 않습니다. 유한 사영평면은 점이 유한 개이면서 이 예외가 없는 세계입니다. 두 점은 직선 하나를 정하고, (4)에 의해 두 직선은 점 하나를 정합니다. 여기서 직선은 점 몇 개를 모은 집합일 뿐이고 길이나 방향이 없습니다. 위상수학에서 곡면의 이름으로 쓰는 "사영평면"과도 다른 대상입니다.

점의 개수 $n^2 + n + 1$은 다음 셈과 맞습니다. 한 점 $x$를 고르면 나머지 점은 모두 $x$를 지나는 직선 하나에만 놓입니다. 그런 직선마다 $x$가 아닌 점이 $n$개 있고 직선이 $n + 1$개이면, 나머지 점은 $(n + 1)n = n^2 + n$개입니다. (2)는 이 셈을 거꾸로 읽은 것입니다.

(5)는 점과 직선을 바꾸어 불러도 된다는 뜻입니다. 그래서 점에 관한 정리를 하나 증명하면 직선에 관한 정리도 얻습니다. (7)의 (i)에서 $NN^T$은 점의 쌍을, $N^T N$은 직선의 쌍을 셉니다. 둘이 같은 행렬이라는 것이 이 대칭을 보여 줍니다.

(7)의 (ii)는 이 셈을 이차형식으로 옮긴 것입니다. 왼쪽은 제곱의 합이고 오른쪽의 대부분은 제곱의 합의 $n$배입니다. 평면이 있으면 두 식이 유리수 계수로 서로 옮겨진다는 것이 위수를 제한하는 실마리가 됩니다.

점의 개수를 적지 않고 공리로 시작하는 정의도 있습니다. 서로 다른 두 점을 지나는 직선이 하나이고, 서로 다른 두 직선의 교점이 하나이며, 점이 거의 다 한 직선에 모인 경우를 뺀다는 공리입니다. 위의 세 조건에서 이런 공리가 (다), (4), (6)으로 따라 나온다는 것은 아래에서 증명하지만, 공리에서 거꾸로 (가)와 (나)를 얻는 증명은 싣지 않습니다.

## 증명

:::idea
한 점을 고정하고 나머지 점을 그 점을 지나는 직선에 나누어 센다. 두 직선의 교점은 한 직선 밖의 점에서 그 직선의 점마다 직선을 그어, 그것이 그 점을 지나는 직선 전부임을 보여 얻는다. 점과 직선의 결합행렬의 곱은 두 점을 함께 지나는 직선의 개수를 센 것이다.
:::

:::hint
$x$가 아닌 점은 $n^2 + n$개입니다. 이 점들을 $x$를 지나는 직선마다 나누어 담으면 한 직선에 몇 개씩 들어갑니까?
:::

:::hint
(4)에서 $x \in L$이고 $x \notin M$인 점을 잡으세요. $M$의 점은 $n + 1$개이고 $x$를 지나는 직선도 $n + 1$개입니다.
:::

:::proof
정수의 계산에는 [[prime-number|소수]]와 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙을 쓴다. $n \ge 2$이므로 $n + 1 \ge 3$이고 $v \ge 7$이다.

**(1)의 증명.** $X$에 서로 다른 두 점이 있으므로 (다)에 의해 $L \in \mathcal{L}$이 있다. (나)에 의해 $m + 1 = |L| = n + 1$이고 $m = n$이다.

**$\mathcal{L}$은 유한집합이다.** $P = \{(y, z) \in X \times X : y \ne z\}$라 하자. [[double-counting|두 가지로 세기]]의 (4)와 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $P$는 유한집합이다. $(y, z)$에 두 점을 지나는 하나뿐인 직선을 대응시키는 함수 $P \to \mathcal{L}$은 전사이다. 직선마다 점이 $2$개 이상 있기 때문이다. [[image-of-finite-set|유한집합의 상]]의 4에 의해 $\mathcal{L}$은 유한집합이고, 그 부분집합 $\mathcal{L}_x$도 그렇다.

**(2)의 증명.** $x \in X$라 하자. $A = X - \{x\}$는 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 2에 의해 원소가 $n^2 + n$개이다. $y \in A$에 $x$와 $y$를 지나는 하나뿐인 직선을 대응시키는 함수를 $p : A \to \mathcal{L}_x$라 하자. $L \in \mathcal{L}_x$ 위의 섬유는 $L - \{x\}$이다. $y \in L$이고 $y \ne x$이면 $L$이 두 점을 지나는 그 직선이기 때문이다. $|L - \{x\}| = n$이므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $(n + 1)n = |\mathcal{L}_x| \cdot n$이고, $|\mathcal{L}_x| = n + 1$이다.

**(3)의 증명.** $R = \{(x, L) \in X \times \mathcal{L} : x \in L\}$이라 하자. 점 $x$마다 $(x, L) \in R$인 $L$은 (2)에 의해 $n + 1$개이고, 직선 $L$마다 $(x, L) \in R$인 $x$는 (나)에 의해 $n + 1$개이다. 두 가지로 세기의 (5)에 의해 $v(n + 1) = |\mathcal{L}|(n + 1)$이고, $|\mathcal{L}| = v$이다.

**(4)의 증명.** $L \ne M$이라 하자. $L \cap M$에 서로 다른 두 점이 있으면 (다)에 의해 $L = M$이므로, $L \cap M$의 원소는 많아야 하나이다. 하나 있음을 보이자. $L \subseteq M$이면 $|L| = |M|$과 유한집합의 부분집합의 2에 의해 $L = M$이므로, $x \in L$이고 $x \notin M$인 점 $x$가 있다. $y \in M$이면 $y \ne x$이다. $x$와 $y$를 지나는 하나뿐인 직선을 $K_y$라 하자. $y, y' \in M$이고 $y \ne y'$이며 $K_y = K_{y'}$이면, 이 직선과 $M$이 모두 $y$와 $y'$을 지나므로 (다)에 의해 $K_y = M$이고 $x \in M$이 되어 모순이다. 따라서 $y$에 $K_y$를 대응시키는 함수 $M \to \mathcal{L}_x$는 단사이다. 유한집합의 상의 2에 의해 그 상은 원소가 $|M| = n + 1$개이고, (2)에 의해 $|\mathcal{L}_x| = n + 1$이므로 유한집합의 부분집합의 2에 의해 상은 $\mathcal{L}_x$ 전체이다. $L \in \mathcal{L}_x$이므로 $L = K_y$인 $y \in M$이 있고, $y \in L \cap M$이다.

**(5)의 증명.** $x \ne y$이고 $\mathcal{L}_x = \mathcal{L}_y$이면, 이 집합의 직선은 모두 $x$와 $y$를 지나므로 (다)에 의해 하나뿐인데 (2)에 의해 $3$개 이상이어서 모순이다. $\mathcal{L}$의 부분집합의 집합 $\{\mathcal{L}_x : x \in X\}$에 대하여 (가)는 (3)이고 (나)는 (2)이다. 서로 다른 $L, M \in \mathcal{L}$에 대하여 $L \in \mathcal{L}_x$이고 $M \in \mathcal{L}_x$인 것은 $x \in L \cap M$이라는 것과 같다. (4)에 의해 그런 $x$가 정확히 하나이므로 그런 집합 $\mathcal{L}_x$도 정확히 하나이고, (다)가 성립한다.

**(6)의 증명.** (3)에 의해 서로 다른 직선 $L$, $M$이 있고, (4)에 의해 $L \cap M = \{z\}$인 점 $z$가 있다. $n \ge 2$이므로 $L - \{z\}$에 서로 다른 두 점 $a$, $b$가, $M - \{z\}$에 서로 다른 두 점 $c$, $d$가 있다. $a, b \notin M$이고 $c, d \notin L$이므로 네 점은 서로 다르다. 네 점 가운데 세 점을 고르면 $a$, $b$가 모두 들거나 $c$, $d$가 모두 든다. $a$와 $b$를 지나는 직선은 (다)에 의해 $L$뿐이고 $L$은 $c$도 $d$도 지나지 않는다. $c$와 $d$를 지나는 직선은 $M$뿐이고 $M$은 $a$도 $b$도 지나지 않는다. 그러므로 어느 세 점도 한 직선에 함께 속하지 않는다.

**(7)의 증명.** (i) $NN^T$의 $(i, k)$ 성분은 $\sum_{j=1}^{v} N_{i,j} N_{k,j}$이고, $x_i$와 $x_k$를 모두 지나는 직선의 개수이다. $i = k$이면 (2)에 의해 $n + 1$이고, $i \ne k$이면 (다)에 의해 $1$이다. $N^T N$의 $(j, k)$ 성분은 $\sum_{i=1}^{v} N_{i,j} N_{i,k} = |L_j \cap L_k|$이고, $j = k$이면 (나)에 의해 $n + 1$, $j \ne k$이면 (4)에 의해 $1$이다. 두 행렬 모두 대각성분이 $n + 1$이고 나머지 성분이 $1$이므로 $nI_v + J_v$이다.

(ii) 대칭행렬 $A$에 대한 이차형식 $q_A$는 [[quadratic-form-over-a-field|체 위의 이차형식]]의 (5)의 것이다. $q_{I_v}(w) = \sum_{j=1}^{v} w_j^2$이므로, [[equivalent-quadratic-forms|이차형식의 동치]]의 (4)를 $A = I_v$, $S = N^T$에 쓰면 (i)에 의해
$$
\begin{aligned}
&\sum_{j=1}^{v} (N^T u)_j^2 = q_{NN^T}(u) \\
&\quad = \sum_{i=1}^{v} \sum_{k=1}^{v} (nI_v + J_v)_{i,k}\, u_i u_k
\end{aligned}
$$
이다. $nI_v$에서 $n \sum_{i=1}^{v} u_i^2$이, $J_v$에서 $\sum_{i=1}^{v} \sum_{k=1}^{v} u_i u_k = \bigl(\sum_{i=1}^{v} u_i\bigr)^2$이 나온다.

(iii) $u \in \mathbb{Q}^v$이고 $N^T u = 0$이라 하자. (ii)의 왼쪽이 $0$이고 오른쪽의 항은 모두 $0$ 이상인 [[rational-numbers-field|유리수]]이다. $n > 0$이므로 모든 $i$에서 $u_i = 0$이다. [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (4)에 의해 $N^T$은 가역이고, (5)의 (iv)에 의해 $N = (N^T)^T$도 가역이다.
:::

## 예시와 반례

:::example[점이 일곱 개인 평면]
$X = \{0, 1, 2, 3, 4, 5, 6\}$이고 직선은 다음 일곱 개라 합시다.

$$
\begin{aligned}
&\{0, 1, 3\},\ \{1, 2, 4\},\ \{2, 3, 5\}, \\
&\{3, 4, 6\},\ \{0, 4, 5\},\ \{1, 5, 6\}, \\
&\{0, 2, 6\}
\end{aligned}
$$

서로 다른 두 점의 쌍은 $21$개이고, 직선 일곱 개가 쌍을 $3$개씩 품으므로 합하면 $21$개입니다. 어느 쌍도 두 번 나오지 않는 것을 확인하면 (다)가 성립하고, 위수 $2$인 유한 사영평면입니다. 점 $0, 1, \dots, 6$을 행의 차례로, 위의 직선을 적은 차례대로 열의 차례로 하면 점과 직선의 결합행렬은 다음과 같습니다.

$$
N = \begin{pmatrix}
1 & 0 & 0 & 0 & 1 & 0 & 1 \\
1 & 1 & 0 & 0 & 0 & 1 & 0 \\
0 & 1 & 1 & 0 & 0 & 0 & 1 \\
1 & 0 & 1 & 1 & 0 & 0 & 0 \\
0 & 1 & 0 & 1 & 1 & 0 & 0 \\
0 & 0 & 1 & 0 & 1 & 1 & 0 \\
0 & 0 & 0 & 1 & 0 & 1 & 1
\end{pmatrix}
$$

행마다 $1$이 세 개이고 서로 다른 두 행이 함께 $1$인 열은 하나입니다. 열끼리도 그렇습니다. 네 점 $0$, $1$, $2$, $5$는 (6)의 네 점입니다.
:::

:::counterexample[n = 1로 둔 세 조건]
$n = 1$로 두고 (가), (나), (다)를 읽으면 점이 셋이고 직선이 두 점짜리 부분집합 세 개인 삼각형이 됩니다. $X = \{1, 2, 3\}$이고 $\mathcal{L} = \{\{1, 2\}, \{2, 3\}, \{1, 3\}\}$입니다. (다)도 성립하고 두 직선은 한 점에서 만나지만, 점이 셋뿐이어서 (6)이 성립하지 않습니다. 그래서 $n \ge 2$로 정합니다.
:::

:::counterexample[크기가 다른 직선이 있는 결합 구조]
$X = \{0, 1, \dots, 6\}$이고 직선이 $\{1, 2, 3, 4, 5, 6\}$과 $\{0, 1\}, \{0, 2\}, \dots, \{0, 6\}$의 일곱 개라 합시다. 점도 직선도 $2^2 + 2 + 1 = 7$개이고, 서로 다른 두 점을 지나는 직선은 하나이며, 서로 다른 두 직선은 한 점에서 만납니다. 그러나 직선 위의 점의 개수가 $6$개이거나 $2$개여서 (나)가 깨집니다. (6)도 성립하지 않습니다. 점 네 개를 고르면 적어도 세 개가 긴 직선에 있습니다.
:::

:::counterexample[(가)를 뺀 조건]
$\mathbb{Z}_3$은 [[integers-modulo-n|법 3의 정수]]입니다. $X = \mathbb{Z}_3 \times \mathbb{Z}_3$이고 직선이 $a, b \in \mathbb{Z}_3$에 대한 $\{(s, as + b) : s \in \mathbb{Z}_3\}$ 아홉 개와 $c \in \mathbb{Z}_3$에 대한 $\{(c, t) : t \in \mathbb{Z}_3\}$ 세 개라 합시다. 직선마다 점이 $3$개이고 서로 다른 두 점을 지나는 직선은 하나이므로 $n = 2$일 때의 (나)와 (다)가 성립합니다. 그런데 점이 $7$개가 아니라 $9$개입니다. 이때는 $b = [0]$과 $b = [1]$에 대한 두 직선 $\{(s, [0])\}$과 $\{(s, [1])\}$이 만나지 않아 (4)가 깨집니다.
:::

## 확인 질문

:::check[점이 $13$개인 유한 사영평면에서 한 점을 지나는 직선은 몇 개입니까?]
$n^2 + n + 1 = 13$인 자연수 $n$은 $3$뿐이므로 위수가 $3$입니다. (2)에 의해 한 점을 지나는 직선은 $4$개이고, 직선 하나에 있는 점도 $4$개이며, (3)에 의해 직선은 모두 $13$개입니다.
:::

:::check[점 $x$가 직선 $M$ 위에 있지 않을 때, $x$를 지나는 직선 가운데 $M$과 만나지 않는 것이 있습니까?]
없습니다. $x$를 지나는 직선 $L$은 $M$과 다르므로 (4)에 의해 $M$과 정확히 한 점에서 만납니다. $x$를 지나는 직선 $n + 1$개와 $M$의 점 $n + 1$개가 이렇게 하나씩 짝지어집니다. (4)의 증명이 쓴 것이 이 짝짓기입니다.
:::

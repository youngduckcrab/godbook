---
title: 강체 운동의 고정점과 평행이동 분해
title_en: Fixed Points and the Translation Part of a Rigid Motion
aliases: [고정 방향 성분, 강체 운동의 표준 분해, 고정점을 갖는 강체 운동, fixed-direction component, canonical decomposition of an isometry]
kind: theorem
field: geometry
msc: ["51N20", "51M04"]
level: undergrad
summary: "강체 운동 (A, b)에서 b 를, A 가 고정하는 벡터 전체의 부분공간 V 에 드는 부분 b₁ 과 V 에 수직인 부분 b₂ 로 나누면, 이 운동은 고정점을 가진 운동 (A, b₂)와 그것과 교환되는 평행이동 (I, b₁)의 곱이다. 이렇게 나누는 길은 하나뿐이고, 고정점이 있는 것은 정확히 b₁ = 0 일 때이다. b₁ 은 좌표를 바꾸면 함께 옮겨지고, 위수가 유한한지를 결정한다."
requires: [real-function-space, matrix-vector-product, matrix-product, standard-inner-product, norm-in-inner-product-space, orthogonal-matrix, subspace, kernel-and-range, dimension-of-subspace, rank-nullity-theorem, injective-iff-surjective-equal-dimension, orthogonal-complement, group, power-in-a-group, order-of-an-element, group-homomorphism, rigid-motion-of-rn, rotation-group, euclidean-group]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "4.4.2 Isometries of Euclidean space, Proposition 4.4.5, p.130"
    checked: original
    note: "출처는 고정점이 없는 등거리변환 Ax + b 에서는 Fix(A) ≠ {0} 이라는 것과, 평행이동으로 켤레하면 b 를 Fix(A)의 원소로 바꿀 수 있다는 것을 적는다. 그 증명에 (1)의 등식이 A − I 의 상과 Fix(A)의 직교 여공간의 같음으로 나온다. 여기서는 켤레 대신 교환되는 두 운동의 곱으로 진술하고, 유일성과 (5), (6)을 덧붙여 증명한다."
  - ref: judson-abstract-algebra
    loc: "12 Matrix Groups and Symmetry, 12.2 Symmetry, Theorem 12.15 의 증명, p.149; 12.4 Exercises, 12, p.156"
    checked: original
    note: "x ≠ 0 인 (A, x) ∈ E(2)의 위수가 늘 무한한지를 묻는 문제이다. (6)이 답을 준다. 위수가 유한한 것은 A 의 위수가 유한하고 고정 방향 성분이 0 일 때이므로, 예시 '평면의 회전에 평행이동을 붙인 것'처럼 b ≠ 0 이어도 위수가 유한할 수 있다. Theorem 12.15 의 증명은 평행이동과 미끄럼 반사의 위수가 무한하다고 증명 없이 적는다. (6)에서 고정 방향 성분이 0 이 아닌 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]을 준다. 강체 운동의 표기 $(A, b)$, 유클리드 군 $\operatorname{E}(n)$, $\operatorname{lin}$과 평행이동 $(I, b)$는 [[euclidean-group|유클리드 군]]의 것이고, $\operatorname{O}(n)$은 [[rotation-group|직교군]]이다. 직교 여공간 $V^\perp$는 [[orthogonal-complement|직교 여공간]]의 것이다. $p \in \mathbb{R}^n$이 $f$의 **고정점**이라는 것은 $f(p) = p$라는 뜻이다.

$f = (A, b) \in \operatorname{E}(n)$이라 하고
$$
V = \{x \in \mathbb{R}^n : Ax = x\}
$$
로 둔다. $V$는 $\mathbb{R}^n$의 [[subspace|부분공간]]이다. $b$는
$$
b = b_1 + b_2, \qquad b_1 \in V,\ b_2 \in V^\perp
$$
의 꼴로 정확히 한 가지로 쓰인다([[orthogonal-complement|직교 여공간]]의 (3)). 이 $b_1$을 $f$의 **고정 방향 성분**(fixed-direction component)이라 한다.

다음이 성립한다.

1. (**움직인 벡터 전체**)
   $$
   \{Ax - x : x \in \mathbb{R}^n\} = V^\perp
   $$
   이다.
2. (**분해**) $g = (A, b_2)$에는 고정점이 있고
   $$
   f = (I, b_1)\,g = g\,(I, b_1)
   $$
   이다.
3. (**유일성**) $c \in \mathbb{R}^n$이고 $g' \in \operatorname{E}(n)$에 고정점이 있으며 $f = (I, c)\,g' = g'\,(I, c)$이면 $c = b_1$이고 $g' = (A, b_2)$이다.
4. (**고정점**) $f$에 고정점이 있는 것은 정확히 $b_1 = 0$일 때, 곧 정확히 $b \in V^\perp$일 때이다. 그때 $p$가 $f$의 고정점 하나이면 $f$의 고정점 전체의 집합은 $\{p + v : v \in V\}$이다. $V = \{0\}$이면 $I - A$는 가역이고 $f$의 고정점은 $(I - A)^{-1}b$ 하나뿐이다.
5. (**켤레**) $h = (S, s) \in \operatorname{E}(n)$이면 $hfh^{-1}$의 고정 방향 성분은 $Sb_1$이다. 특히 원점을 옮기는 켤레 $(I, s)f(I, s)^{-1}$의 고정 방향 성분은 $b_1$ 그대로이다.
6. (**거듭제곱과 위수**) $k$가 자연수이면
   $$
   f^k = (I, kb_1)\,(A, b_2)^k
   $$
   이다. $A^k = I$이면 $(A, b_2)^k$은 항등함수이고 $f^k = (I, kb_1)$이다. $f$의 위수가 유한한 것은 정확히 $A$의 위수가 유한하고 $b_1 = 0$일 때이고, 그때 두 위수는 같다.
:::

:::english
Let $n$ be a positive integer and give $\mathbb{R}^n$ the standard inner product. The notation $(A, b)$ for rigid motions, the Euclidean group $\operatorname{E}(n)$, $\operatorname{lin}$ and the translations $(I, b)$ are as in "Euclidean Group", and $\operatorname{O}(n)$ is the orthogonal group. The orthogonal complement $V^\perp$ is as in "Orthogonal Complement". That $p \in \mathbb{R}^n$ is a **fixed point** of $f$ means $f(p) = p$.

Let $f = (A, b) \in \operatorname{E}(n)$ and put
$$
V = \{x \in \mathbb{R}^n : Ax = x\}.
$$
$V$ is a subspace of $\mathbb{R}^n$. The vector $b$ can be written in exactly one way as
$$
b = b_1 + b_2, \qquad b_1 \in V,\ b_2 \in V^\perp.
$$
We call $b_1$ the **fixed-direction component** of $f$.

The following hold.

1. (**Displacement vectors of $A$**)
   $$
   \{Ax - x : x \in \mathbb{R}^n\} = V^\perp.
   $$
2. (**Decomposition**) $g = (A, b_2)$ has a fixed point and
   $$
   f = (I, b_1)\,g = g\,(I, b_1).
   $$
3. (**Uniqueness**) If $c \in \mathbb{R}^n$, $g' \in \operatorname{E}(n)$ has a fixed point and $f = (I, c)\,g' = g'\,(I, c)$, then $c = b_1$ and $g' = (A, b_2)$.
4. (**Fixed points**) $f$ has a fixed point exactly when $b_1 = 0$, that is, exactly when $b \in V^\perp$. In that case, if $p$ is one fixed point of $f$, then the set of all fixed points of $f$ is $\{p + v : v \in V\}$. If $V = \{0\}$, then $I - A$ is invertible and $(I - A)^{-1}b$ is the only fixed point of $f$.
5. (**Conjugates**) If $h = (S, s) \in \operatorname{E}(n)$, then the fixed-direction component of $hfh^{-1}$ is $Sb_1$. In particular conjugation that moves the origin, $(I, s)f(I, s)^{-1}$, leaves the fixed-direction component $b_1$ unchanged.
6. (**Powers and order**) If $k$ is a positive integer, then
   $$
   f^k = (I, kb_1)\,(A, b_2)^k.
   $$
   If $A^k = I$, then $(A, b_2)^k$ is the identity function and $f^k = (I, kb_1)$. The order of $f$ is finite exactly when the order of $A$ is finite and $b_1 = 0$, and then the two orders are equal.
:::

## 직관

나사를 떠올려 봅시다. 나사는 축 둘레로 돌면서 축을 따라 나아갑니다. 돌기만 하면 축 위의 점은 제자리에 있고, 나아가기만 하면 평행이동입니다. 이 정리는 어떤 강체 운동이든 이렇게 "제자리에 있는 점이 있는 운동"과 "그 운동이 바꾸지 않는 방향으로 나아가기"로 나눌 수 있다고 말합니다.

왜 $b$를 둘로 나누면 될까요? 원점을 $s$로 옮기면 미는 벡터가 $s - As$만큼 바뀝니다. (1)에 의해 이 꼴의 벡터는 정확히 $V$에 수직인 벡터 전체입니다. 그래서 $b$에서 $V$에 수직인 부분 $b_2$는 원점을 잘 옮기면 사라집니다. 돌리는 중심을 잘못 잡아서 생긴 허상인 셈입니다. $V$에 드는 부분 $b_1$은 원점을 어디로 옮겨도 그대로입니다. 이것이 정말로 나아가는 양입니다.

두 극단을 보면 뜻이 뚜렷해집니다. $A = I$이면 $V$는 전체이고 $b_1 = b$입니다. 평행이동은 나아가기뿐입니다. $A$가 고정하는 벡터가 $0$뿐이면 $b_1 = 0$이고, 어떤 $b$를 붙여도 고정점이 정확히 하나 있습니다. 평면에서 돌린 다음 아무렇게나 밀어도 결국 어떤 점을 중심으로 한 회전이 되는 것이 이 경우입니다.

## 증명

:::idea
$A$가 내적을 보존하므로 $Ax - x$는 $V$의 모든 벡터와 수직이다. 두 부분공간의 차원이 같으므로 (1)이 나온다. 고정점을 찾는 일은 $Ap - p = -b$를 푸는 일이고, (1)은 언제 풀리는지를 말해 준다.
:::

:::hint[(1)]
$y \in V$이면 $y = Ay$이다. $\langle Ax - x, y \rangle$를 이것으로 바꾸어 써 보라.
:::

:::hint[(3)]
교환된다는 조건이 $c$에 대해 무엇을 말하는가? 고정점이 있다는 조건은 $g'$의 벡터 부분에 대해 무엇을 말하는가?
:::

:::hint[(6)]
$(A, b_2)$의 고정점은 그 거듭제곱의 고정점이기도 하다. 고정점이 있는 평행이동은 항등함수뿐이다.
:::

:::proof
$T(x) = Ax - x$로 정한 $T : \mathbb{R}^n \to \mathbb{R}^n$은 선형사상이고 $V = \operatorname{Ker} T$이다. 따라서 $V$는 부분공간이고([[kernel-and-range|핵과 상]]의 (1)), $\{Ax - x : x \in \mathbb{R}^n\}$은 $T$의 상 $\operatorname{Ran} T$이다.

**1의 증명.** $x \in \mathbb{R}^n$이고 $y \in V$라 하자. $y = Ay$이고 $A$는 내적을 보존하므로([[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (3))
$$
\begin{aligned}
\langle Ax - x, y \rangle &= \langle Ax, Ay \rangle - \langle x, y \rangle \\
&= 0
\end{aligned}
$$
이다. 곧 $\operatorname{Ran} T \subseteq V^\perp$이다. [[rank-nullity-theorem|차원 정리]]와 직교 여공간의 (4)에 의해 $\dim \operatorname{Ran} T = n - \dim V = \dim V^\perp$이므로 $\operatorname{Ran} T = V^\perp$이다([[dimension-of-subspace|부분공간의 차원]]의 (5)).

**2의 증명.** $-b_2 \in V^\perp$이므로 (1)에 의해 $Ap - p = -b_2$인 $p$가 있다. 이 $p$에서 $Ap + b_2 = p$이므로 $p$는 $g$의 고정점이다. $(I, b_1)(A, b_2) = (A, b_2 + b_1) = f$이고, $Ab_1 = b_1$이므로 $(A, b_2)(I, b_1) = (A, Ab_1 + b_2) = f$이다.

**3의 증명.** $f = (I, c)g'$에서 $\operatorname{lin}(g') = A$이므로 $g' = (A, b')$이고 $b' + c = b$이다. $(A, b')(I, c) = (A, Ac + b')$이 $f$와 같으므로 $Ac = c$, 곧 $c \in V$이다. $g'$의 고정점을 $q$라 하면 $b' = q - Aq$이므로 (1)에 의해 $b' \in V^\perp$이다. $b = c + b'$이 $b$를 $V$의 원소와 $V^\perp$의 원소의 합으로 쓴 것이므로, 그런 표현의 유일성에 의해 $c = b_1$, $b' = b_2$이다.

**4의 증명.** $f(p) = p$인 것은 정확히 $Ap - p = -b$일 때이다. 따라서 고정점이 있는 것은 정확히 $-b \in \operatorname{Ran} T = V^\perp$일 때, 곧 $b \in V^\perp$일 때이고, 이것은 $b_1 = 0$과 같다. $f(p) = p$일 때 $f(q) = q$인 것은 정확히 $T(q) = -b = T(p)$일 때, 곧 $q - p \in V$일 때이다. $V = \{0\}$이면 $T$는 단사이므로 [[injective-iff-surjective-equal-dimension|동형사상]]이고, $I - A$는 가역이며, 고정점의 조건 $(I - A)p = b$의 해는 $(I - A)^{-1}b$ 하나이다.

**5의 증명.** (2)의 $g$에 대하여
$$
\begin{aligned}
hfh^{-1} &= \bigl(h(I, b_1)h^{-1}\bigr)\bigl(hgh^{-1}\bigr) \\
&= \bigl(hgh^{-1}\bigr)\bigl(h(I, b_1)h^{-1}\bigr)
\end{aligned}
$$
이고, 유클리드 군의 (3)에 의해 $h(I, b_1)h^{-1} = (I, Sb_1)$이다. $p$가 $g$의 고정점이면 $h(p)$는 $hgh^{-1}$의 고정점이다. 따라서 $hfh^{-1}$에 (3)을 쓰면 그 고정 방향 성분은 $Sb_1$이다. $S = I$이면 $b_1$이다.

**6의 증명.** $(I, b_1)$과 $g = (A, b_2)$가 교환되므로 $f^k = (I, b_1)^k g^k = (I, kb_1)g^k$이다([[euclidean-group|유클리드 군]]의 (7)). $A^k = I$라 하자. $\operatorname{lin}(g^k) = A^k = I$이므로 $g^k$은 평행이동이다. $g$의 고정점 $p$는 $g^k$의 고정점이고, 고정점이 있는 평행이동은 $(I, 0)$이므로 $g^k = (I, 0)$이고 $f^k = (I, kb_1)$이다.

$f$의 위수가 유한하고 $m$이 그 위수라 하자. $A^m = \operatorname{lin}(f^m) = I$이므로 $A$의 위수는 유한하고, 방금 보인 것에 의해 $(I, 0) = f^m = (I, mb_1)$이므로 $b_1 = 0$이다. 거꾸로 $A$의 위수가 유한하고 $b_1 = 0$이라 하자. 자연수 $k$에 대하여 $f^k = (I, 0)$이면 $A^k = I$이고, $A^k = I$이면 $f^k = (I, kb_1) = (I, 0)$이다. 따라서 $f$의 위수는 유한하고 $A$의 위수와 같다.
:::

## 예시와 반례

:::example[평면의 회전에 평행이동을 붙인 것]
$J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이고 $f = (J, (4, 0))$이라 합시다. $Jx = x$인 벡터는 $0$뿐이므로 고정 방향 성분은 $0$이고, 고정점은 하나입니다. $p = (p_1, p_2)$로 두면 $-p_2 + 4 = p_1$, $p_1 = p_2$이므로 $p = (2, 2)$입니다. $J$의 위수가 $4$이므로 (6)에 의해 $f$의 위수도 $4$입니다.
:::

:::example[거울을 따라 미는 것과 가로질러 미는 것]
$M = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$이고 $f = (M, (3, 2))$라 합시다. $V$는 첫째 축이고 $V^\perp$는 둘째 축이므로 $b_1 = (3, 0)$, $b_2 = (0, 2)$입니다. $(M, (0, 2))$는 높이가 $1$인 점을 모두 고정하는 뒤집기이고, $f$는 그 뒤에 가로로 $3$만큼 미는 운동입니다. $f^2 = (I, (6, 0))$이므로 $f$의 위수는 무한합니다.
:::

:::counterexample[교환된다는 조건을 뺀 분해]
(3)에서 두 운동이 교환된다는 조건을 빼면 분해는 하나로 정해지지 않습니다. 앞의 예의 $f = (J, (4, 0))$은 고정점이 있는 $f$ 자신과 $(I, 0)$의 곱이고, 고정점이 있는 $(J, 0)$과 $(I, (4, 0))$의 곱이기도 합니다. 둘째 분해에서는 $(J, 0)(I, (4, 0)) = (J, (0, 4))$여서 교환되지 않습니다.
:::

## 확인 질문

:::check[$n = 1$이면 $V$는 무엇이고 고정점은 몇 개인가?]
$A = (1)$이면 $V = \mathbb{R}^1$이고 $x + b$입니다. $b = 0$이면 모든 점이 고정점이고 $b \ne 0$이면 고정점이 없습니다. $A = (-1)$이면 $V = \{0\}$이고 $-x + b$의 고정점은 $b/2$ 하나입니다.
:::

:::check[위수가 $2$인 강체 운동에는 고정점이 있는가?]
있습니다. 위수가 유한하므로 (6)에 의해 $b_1 = 0$이고, (4)에 의해 고정점이 있습니다. $A$의 위수도 $2$입니다.
:::

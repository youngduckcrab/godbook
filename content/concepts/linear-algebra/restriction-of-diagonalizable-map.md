---
title: 대각화 가능한 사상의 제한
title_en: Restriction of a Diagonalizable Map
aliases: [불변 부분공간 위의 대각화, 제한한 사상의 대각화, restriction of a diagonalizable operator]
kind: theorem
field: linear-algebra
msc: ["15A18"]
level: undergrad
summary: 대각화 가능한 선형사상을 0 이 아닌 불변 부분공간으로 제한한 사상은 대각화 가능하고, 그 불변 부분공간은 고유공간들과의 교집합들의 일차독립인 합이다. 공간이 0 이 아닌 불변 부분공간들의 합이면, 사상이 대각화 가능인 것은 정확히 각 조각으로 제한한 사상이 모두 대각화 가능일 때이다.
requires: [function, inverse-function, set-operations, vector-space, subspace, subspace-intersection-and-sum, linear-map, linear-maps-form-a-vector-space, linear-combination-and-span, standard-basis, basis, dimension, dimension-of-subspace, linear-map-determined-by-basis, matrix-in-bases, independent-subspaces, eigenvalue-and-eigenvector, eigenvalue-examples, diagonalizable, diagonalizable-iff-eigenbasis, diagonalizable-iff-eigenspace-dimensions, invariant-subspaces-of-self-adjoint-map, matrix, matrix-vector-product, polynomial-ring, finite-products-in-a-commutative-ring, coprime-polynomials-and-bezout, polynomial-of-linear-map, polynomial-on-eigenvectors-and-invariant-subspaces, minimal-polynomial-of-linear-map, matrix-of-map-with-invariant-subspace, kernel-decomposition, diagonalizable-iff-minimal-polynomial-has-distinct-roots]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 3.1 Invariant subspaces 의 Lemma 3.1 과 그 뒤 문단, p.259; 4장 2.7.3 A non-diagonalizable matrix, p.113"
    checked: original
    note: "출처 9장 3.1(p.259)은 Lemma 3.1 p(A|_E) = p(A)|_E 를 진술하고, E_1, …, E_r 이 A-불변 부분공간들의 기저(basis of subspaces)이면 제한 A_k = A|_{E_k} 들은 서로 섞이지 않으므로 A 의 작용을 A_k 들로 나눠 분석할 수 있다고 적는다. (3)은 그 생각을 대각화 가능이라는 성질에 대해 진술하고 증명한 것이다. 증명은 최소다항식에 의한 판정(diagonalizable-iff-minimal-polynomial-has-distinct-roots)과 Lemma 3.1 에 해당하는 polynomial-on-eigenvectors-and-invariant-subspaces 의 (3)의 (ii)로 이 사이트가 썼다. 반례 '불변 직선 하나에서만 대각화 가능한 예'의 N 은 출처 4장 2.7.3(p.113)의 대각화할 수 없는 행렬과 같고, 출처도 그 고유공간이 (1, 0)^T 로 생성된다고 적는다. 출처는 스칼라를 실수 또는 복소수로 두고, 이 항목은 실수만 쓴다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV.2 Jordan Canonical Form 의 연습문제, src/jc/jc4.tex:4568–4599"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. IV.2 의 연습문제(jc4.tex:4568–4599)는 t-불변성이 교집합, 합집합, 여집합, 부분공간의 합에서 보존되는지 묻고, 풀이는 두 t-불변 부분공간의 교집합과 합은 t-불변이라고 답한다. (2)의 E ∩ Ker(T − μ_j i_V) 는 두 T-불변 부분공간의 교집합이고, (2)는 그런 교집합들의 합이 E 라는 것을 진술한다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(베주로 나눈 두 조각이 각 핵에 드는지, 서로소 가정이 빠지면 거짓인 경우, E = {0} 의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$V$가 [[dimension|유한차원]] [[vector-space|벡터공간]]이고 $T \in L(V, V)$([[linear-maps-form-a-vector-space|선형사상의 공간]])라 하자. $T$-불변 부분공간과 제한한 사상 $T|_E$는 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 정의의 것이고, $V$의 부분공간은 [[subspace|(P1)]]의 제한한 연산으로 벡터공간으로 본다. 대각화 가능은 [[diagonalizable|대각화 가능]]의 것(차원이 $1$ 이상인 공간 위의 사상에 대한 것), 고윳값과 고유공간은 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 것, "고윳값을 빠짐없이 늘어놓은 열"은 [[diagonalizable-iff-eigenspace-dimensions|고유공간의 차원과 대각화]]의 것이다. 부분공간의 열의 합과 일차독립은 [[independent-subspaces|일차독립인 부분공간들]]의 것이다.

1. (제한) $T$가 대각화 가능이고 $E$가 $T$-불변 부분공간이며 $\dim E \ge 1$이면 $T|_E : E \to E$는 대각화 가능이다.
2. (불변 부분공간은 고유공간 조각들의 합) $T$가 대각화 가능이고 $\mu_1, \dots, \mu_r$이 $T$의 고윳값을 빠짐없이 늘어놓은 열이며 $E$가 $T$-불변 부분공간이라 하자($E = \{0_V\}$이어도 된다). $j$번째 값이 $E \cap \operatorname{Ker}(T - \mu_j\, i_V)$인 부분공간의 열에 대하여, 이 부분공간들은 일차독립이고
   $$
   \begin{aligned}
   E &= \bigl(E \cap \operatorname{Ker}(T - \mu_1 i_V)\bigr) \\
   &\quad + \cdots \\
   &\quad + \bigl(E \cap \operatorname{Ker}(T - \mu_r i_V)\bigr)
   \end{aligned}
   $$
   이다. 또 모든 $j$에서 $E \cap \operatorname{Ker}(T - \mu_j\, i_V) = \operatorname{Ker}(T|_E - \mu_j\, i_E)$이다.
3. (조각들로 판정하기) $p$가 자연수이고 $V_1, \dots, V_p$가 모두 $T$-불변이고 $\dim V_k \ge 1$인 부분공간의 열이며 $V_1 + \cdots + V_p = V$라 하자. 그러면 $T$가 대각화 가능인 것은 정확히 모든 $k \in \{1, \dots, p\}$에서 $T|_{V_k}$가 대각화 가능일 때이다. 여기서 부분공간들 $V_1, \dots, V_p$가 일차독립이라는 가정은 쓰지 않는다.
:::

:::english
Let $V$ be a finite-dimensional vector space and $T \in L(V, V)$. $T$-invariant subspaces and restrictions $T|_E$ are as defined in the entry on invariant subspaces of self-adjoint maps, and subspaces of $V$ are regarded as vector spaces with the restricted operations of (P1). Diagonalizability (for maps on spaces of dimension at least $1$), eigenvalues, eigenspaces, "a list of all eigenvalues without omission", and sums and linear independence of sequences of subspaces are those of the corresponding entries.

1. (Restriction) If $T$ is diagonalizable and $E$ is a $T$-invariant subspace with $\dim E \ge 1$, then $T|_E : E \to E$ is diagonalizable.
2. (An invariant subspace is the sum of its pieces in the eigenspaces) Let $T$ be diagonalizable, let $\mu_1, \dots, \mu_r$ be a list of all eigenvalues of $T$ without omission, and let $E$ be a $T$-invariant subspace ($E = \{0_V\}$ is allowed). For the sequence of subspaces whose $j$th value is $E \cap \operatorname{Ker}(T - \mu_j\, i_V)$, these subspaces are linearly independent and
   $$
   \begin{aligned}
   E &= \bigl(E \cap \operatorname{Ker}(T - \mu_1 i_V)\bigr) \\
   &\quad + \cdots \\
   &\quad + \bigl(E \cap \operatorname{Ker}(T - \mu_r i_V)\bigr).
   \end{aligned}
   $$
   Moreover $E \cap \operatorname{Ker}(T - \mu_j\, i_V) = \operatorname{Ker}(T|_E - \mu_j\, i_E)$ for every $j$.
3. (Deciding from the pieces) Let $p$ be a positive integer and $V_1, \dots, V_p$ a sequence of $T$-invariant subspaces with $\dim V_k \ge 1$ and $V_1 + \cdots + V_p = V$. Then $T$ is diagonalizable exactly when $T|_{V_k}$ is diagonalizable for every $k \in \{1, \dots, p\}$. Linear independence of the subspaces $V_1, \dots, V_p$ is not assumed.
:::

## 직관

대각화 가능한 사상은 서로 다른 일차식들의 곱 $(X - \mu_1) \cdots (X - \mu_r)$을 대입하면 영사상이 되는 사상입니다([[diagonalizable-iff-minimal-polynomial-has-distinct-roots|대각화 가능과 최소다항식]]). 불변 부분공간 $E$ 위에서 같은 곱을 $T|_E$에 대입한 것은 그 영사상을 $E$로 제한한 것이므로 역시 영사상이고, 그래서 $T|_E$도 대각화 가능합니다((1)). 고유벡터로 된 기저를 직접 찾아 $E$ 안으로 옮기려 하면 $E$가 고유벡터를 담고 있는지부터 따져야 하지만, 다항식으로 보면 이 문제가 한 줄로 끝납니다.

(2)는 그 결과를 공간의 모양으로 말합니다. 대각화 가능한 사상의 불변 부분공간은 고유공간들을 비스듬히 가로지르지 않고, 각 고유공간에서 잘라 낸 조각들을 모은 것입니다. 상자 여러 칸에 나뉘어 담긴 물건들에서, 칸막이를 존중하는 묶음(불변 부분공간)은 칸마다 일부를 골라 합친 것이라는 그림과 같습니다. 비유의 "칸"이 고유공간이고, "칸막이를 존중한다"가 $T$-불변입니다.

(3)은 거꾸로 공간이 불변 부분공간들로 덮여 있으면 조각마다 확인하면 된다는 것입니다. 조각들이 공간 전체를 덮지 않으면 이 판정은 쓸 수 없습니다. 아래 반례에서 한 불변 직선 위의 제한은 대각화 가능하지만 사상 자체는 대각화 가능이 아닙니다.

## 증명

:::idea
대각화 가능은 서로 다른 일차식들의 곱 $g$를 대입해 영사상이 되는 것과 같다. 제한한 사상에 $g$를 대입한 것은 $g(T)$의 제한이므로, (1)과 (2)는 $T|_E$에 핵의 분해를 쓰면 나온다. (3)의 거꾸로는 $T$의 고윳값들로 만든 $g$가 각 조각에서 영사상임을 조각의 고유벡터 기저로 보인다.
:::

:::hint
[[polynomial-on-eigenvectors-and-invariant-subspaces|고유벡터·불변 부분공간과 다항식]]의 (3)의 (ii)에 의해 $g(T|_E) = g(T)|_E$입니다.
:::

:::hint
(3)의 거꾸로에서 $V_k$의 고유벡터 기저의 각 벡터는 $T$의 고유벡터이고, 그 고윳값은 $T$의 고윳값을 늘어놓은 열의 어떤 항입니다.
:::

:::proof
아래에서 서로 다른 실수의 열 $\mu_1, \dots, \mu_r$에 대하여 $g_\mu = (X - \mu_1) \cdots (X - \mu_r)$은 [[diagonalizable-iff-minimal-polynomial-has-distinct-roots|대각화 가능과 최소다항식]]의 것이다.

**(2).** [[diagonalizable-iff-minimal-polynomial-has-distinct-roots|대각화 가능과 최소다항식]]의 (2)의 (iii)에 의해 $r \ge 1$이고 $m_T = g_\mu$이며, [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 (3)의 (i)에 의해 $g_\mu(T) = o$이다. $E$는 $T$-불변이므로 $T|_E \in L(E, E)$이고([[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 (2)), [[polynomial-on-eigenvectors-and-invariant-subspaces|고유벡터·불변 부분공간과 다항식]]의 (3)의 (ii)에 의해 $g_\mu(T|_E) = g_\mu(T)|_E$이며, 이것은 $E$의 모든 원소를 $0_V$로 보내므로 $E$ 위의 영사상이다.

$i \ne j$이면 $\mu_i \ne \mu_j$이므로 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (5)에 의해 $X - \mu_i$와 $X - \mu_j$는 서로소이다(같은 항목에서 $(X - \mu)^1 = X - \mu$, [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (i)). [[kernel-decomposition|서로소인 인수와 핵의 분해]]의 (3)을 벡터공간 $E$와 선형사상 $T|_E$, $f_j = X - \mu_j$에 쓰면, $K'_j = \operatorname{Ker}\bigl((X - \mu_j)(T|_E)\bigr)$인 $E$의 부분공간들은 일차독립이고 그 (iii)에 의해 $K'_1 + \cdots + K'_r = E$이다. [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (2)에 의해 $(X - \mu_j)(T|_E) = T|_E - \mu_j\, i_E$이고, $v \in E$에서 이 사상의 값은 $Tv - \mu_j v$이므로([[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (1))
$$
\begin{aligned}
K'_j &= \{v \in E : Tv = \mu_j v\} \\
&= E \cap \operatorname{Ker}(T - \mu_j\, i_V)
\end{aligned}
$$
이다. 마지막 등식은 고윳값과 고유벡터의 (1)에 의해 $\operatorname{Ker}(T - \mu_j\, i_V) = \{v \in V : Tv = \mu_j v\}$이기 때문이다. $E$의 덧셈은 $V$의 덧셈을 제한한 것이고 영벡터도 $0_V$이므로([[subspace|부분공간]]의 (P1)), $E$에서 계산한 합과 일차독립은 $V$에서 계산한 것과 같다. 따라서 (2)가 성립한다.

**(1).** $\mu_1, \dots, \mu_r$을 $T$의 고윳값을 빠짐없이 늘어놓은 열이라 하자([[diagonalizable-iff-eigenspace-dimensions|고유공간의 차원과 대각화]]의 (1)). (2)의 증명에서 보였듯이 $r \ge 1$이고 $g_\mu(T|_E)$는 $E$ 위의 영사상이다. [[dimension-of-subspace|부분공간의 차원]]의 (1)에 의해 $E$는 유한차원이고 $\dim E \ge 1$이므로, 대각화 가능과 최소다항식의 (1)의 (ii)에서 (i)로 가는 방향을 $T|_E$에 쓰면 $T|_E$는 대각화 가능이다.

**(3).** $T$가 대각화 가능이면 (1)에 의해 모든 $T|_{V_k}$가 대각화 가능이다.

거꾸로 모든 $T|_{V_k}$가 대각화 가능이라 하고, $\mu_1, \dots, \mu_r$을 $T$의 고윳값을 빠짐없이 늘어놓은 열이라 하자(고유공간의 차원과 대각화의 (1)). $k \in \{1, \dots, p\}$를 하나 잡자. [[diagonalizable-iff-eigenbasis|대각화와 고유벡터의 기저]]의 (2)에 의해 모든 항이 $T|_{V_k}$의 고유벡터인 $V_k$의 [[basis|기저]] $b_1, \dots, b_d$가 있다($d = \dim V_k \ge 1$). 자기수반사상의 고유벡터와 불변 부분공간의 (2)에 의해 각 $b_i$는 같은 고윳값 $\lambda$에 속하는 $T$의 고유벡터이므로, 열이 고윳값을 빠짐없이 늘어놓았다는 것에 의해 $\lambda = \mu_j$인 $j$가 있다. 특히 $d \ge 1$이므로 $T$에는 고윳값이 있고 $r \ge 1$이다. 서로소인 다항식과 베주 항등식의 (6)의 (iii)을 모든 지수가 $1$인 곱에 쓰면 $g_\mu(\mu_j) = 0$이므로, 고유벡터·불변 부분공간과 다항식의 (1)에 의해
$$
g_\mu(T|_{V_k})\, b_i = g_\mu(\mu_j)\, b_i = 0_V
$$
이다. 곧 선형사상 $g_\mu(T|_{V_k})$와 $V_k$ 위의 영사상은 기저의 모든 항에서 값이 같으므로 [[linear-map-determined-by-basis|기저에서의 값으로 정해지는 선형사상]]의 (1)에 의해 같다. 이것이 모든 $k$에서 성립하므로 선형사상의 최소다항식의 (6)의 (ii)에 의해 $g_\mu(T) = o$이다. $\dim V \ge \dim V_1 \ge 1$이고(부분공간의 차원의 (2)) $\mu$는 서로 다른 실수의 열이므로, 대각화 가능과 최소다항식의 (1)의 (ii)에서 (i)로 가는 방향에 의해 $T$는 대각화 가능이다. $\blacksquare$
:::

## 예시와 반례

:::example[대각행렬의 불변 평면을 고유공간 조각으로 나눈 예]
$$
A = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 5 \end{pmatrix}
$$
의 선형사상 $T_A$와 $u = (1, 1, 1)$, $E = \operatorname{span}(u, e_3)$을 생각합시다. $Au = (2, 2, 5) = 2u + 3e_3$이고 $Ae_3 = 5e_3$이므로 [[matrix-of-map-with-invariant-subspace|불변 부분공간에 맞춘 기저와 블록 꼴]]의 (1)에 의해 $E$는 $T_A$-불변입니다. $A$는 대각행렬이므로 대각화 가능이고, 고윳값은 $2$, $5$이며 고유공간은 $\{x : x_3 = 0\} = \operatorname{span}(e_1, e_2)$와 $\operatorname{span}(e_3)$입니다([[diagonalizable|대각화 가능]]의 (4)와 직접 계산).

$E$의 원소 $\alpha u + \beta e_3 = (\alpha, \alpha, \alpha + \beta)$가 첫 고유공간에 드는 것은 정확히 $\alpha + \beta = 0$일 때이므로 $E \cap \operatorname{span}(e_1, e_2) = \operatorname{span}((1, 1, 0))$이고, 둘째 고유공간에 드는 것은 정확히 $\alpha = 0$일 때이므로 $E \cap \operatorname{span}(e_3) = \operatorname{span}(e_3)$입니다. $u = (1, 1, 0) + e_3$이므로 두 조각의 합은 $E$이고, (2)와 맞습니다. 기저 $(1, 1, 0)$, $e_3$에서 $T_A|_E$의 행렬은 $\begin{pmatrix} 2 & 0 \\ 0 & 5 \end{pmatrix}$이고, $T_A|_E$는 대각화 가능입니다((1)).
:::

:::counterexample[불변 직선 하나에서만 대각화 가능한 예]
[[eigenvalue-examples|고윳값이 없는 행렬과 대각화할 수 없는 행렬]]의 (2)의 $N = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$에 대하여 $E = \operatorname{span}(e_1)$은 $1$에 대한 고유공간이므로 $T_N$-불변이고([[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 (1)), $T_N|_E$는 $E$ 위의 항등사상이라 대각화 가능입니다. 그러나 $N$은 대각화 가능이 아닙니다. (3)은 불변 부분공간들의 합이 공간 전체일 때만의 판정이고, 여기서 $E \ne \mathbb{R}^2$입니다. 직선 $\operatorname{span}(u)$($u \ne 0$)가 $T_N$-불변이면 $Nu = cu$인 실수 $c$가 있어 $u$는 고유벡터이고, 고유벡터는 모두 $E$에 들므로 그 직선은 $E$입니다. 그래서 $E$와 함께 $\mathbb{R}^2$를 덮는 다른 불변 직선은 없습니다.
:::

## 확인 질문

:::check[T = c i_V 이면 어떤 부분공간 E 에서 T|_E 가 대각화 가능인가?]
모든 $v$에서 $Tv = cv$이므로 $V$의 모든 부분공간이 $T$-불변이고, $\dim E \ge 1$인 모든 $E$에서 $T|_E = c\, i_E$입니다. 이 사상은 $E$의 아무 기저에서나 행렬이 $c$를 대각성분으로 하는 대각행렬이므로 대각화 가능이고, (1)과 맞습니다. (2)에서는 고윳값의 열이 $c$ 하나이고 $E \cap \operatorname{Ker}(T - c\, i_V) = E \cap V = E$입니다.
:::

:::check[대각화 가능한 T 의 불변 부분공간 E 가 0 이 아니면 E 에 T 의 고유벡터가 있는가?]
있습니다. (2)에 의해 $E$는 조각 $E \cap \operatorname{Ker}(T - \mu_j\, i_V)$들의 합이고 $E \ne \{0_V\}$이므로 어떤 조각에 $0_V$가 아닌 벡터 $v$가 있습니다(모든 조각이 $\{0_V\}$이면 합도 $\{0_V\}$입니다). 그 $v$는 $\operatorname{Ker}(T - \mu_j\, i_V)$에 들고 $0_V$가 아니므로 $\mu_j$에 속하는 고유벡터입니다.
:::

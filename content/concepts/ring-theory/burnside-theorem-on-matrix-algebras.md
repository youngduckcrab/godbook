---
title: 행렬대수에 관한 번사이드 정리
title_en: "Burnside's Theorem on Matrix Algebras"
aliases: [번사이드의 기약 행렬대수 정리, 기약인 행렬대수, 불변 부분공간과 행렬대수, 단순가군의 차원의 제곱의 합, "Burnside's theorem on irreducible matrix algebras", "Burnside's theorem", irreducible algebra of linear maps]
kind: theorem
field: ring-theory
msc: ["16D60", "15A30", "16S50"]
level: undergrad
summary: 대수적으로 닫힌 체 위의 유한차원 벡터공간에서, 항등함수를 품는 선형사상의 대수가 자명하지 않은 불변 부분공간을 갖지 않으면 그 대수는 선형사상 전체이다. 서로 동형이 아닌 유한차원 단순가군 여러 개에 한꺼번에 작용하는 사상도 전사이고, 유한차원 대수에서는 단순가군의 차원의 제곱의 합이 대수의 차원을 넘지 않는다.
requires: [left-module, direct-sum-of-left-modules, endomorphism-ring-of-a-left-module, composition-series-of-a-left-module, simple-left-module, semisimple-module, density-theorem, center-and-opposite-ring, matrix-ring-over-a-ring, algebraically-closed-field, matrices-and-linear-maps-over-a-field, dimension-over-a-field, rank-nullity-over-a-field]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "Corollary 1.17 아래의 Remark, p.9; Theorem 2.5, p.24; Theorem 2.12, Corollary 2.13, p.26; Example 2.14 의 2, p.27"
    checked: original
    note: "출처는 대수적으로 닫힌 체 위의 유한차원 기약 표현 하나와 서로 동형이 아닌 여러 개에서 대수가 선형사상 전체로 전사라는 것을 증명하고, 차원의 제곱의 합이 대수의 차원 이하라는 것을 이끌어 낸다. 출처는 표현의 직합의 부분표현의 꼴을 써서 증명하고, (1)과 (2)의 (i)은 자기준동형환을 셈한 다음 밀도 정리의 (3)을 써서 증명한다. (4)의 대수가 작용하는 평면은 Remark 의 실수체 위의 복소수와 같은 대상이다. 예시 '위삼각행렬의 대수'는 Example 2.14 의 2 에서 크기가 2 인 경우이다."
  - ref: mathlib4-noncommutative-algebra
    loc: "Mathlib/RingTheory/SimpleModule/Basic.lean:576"
    checked: original
    note: "자기준동형환 위에서 유한생성인 반단순가군에서 환이 이중 자기준동형환으로 전사라는 정리이다. 이 항목의 증명이 쓰는 도구이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $A$가 $k$-대수라 하자. $k$-대수와 부분대수에 관한 약속은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (6)의 것이다. $k$ 위의 벡터공간 $V$에서 자신으로 가는 선형사상 전체 $L(V, V)$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이고, $V \ne \{0\}$이면 [[left-module|왼쪽 가군]]의 (10)의 (ii)에 의해 합성을 곱셈으로 하는 $k$-대수이다. 단순가군은 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 것이고, 유한차원과 $\dim_k$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. 왼쪽 $A$-가군 $V$와 $a \in A$에 대하여 $v$를 $av$로 보내는 선형사상을 $\rho_V(a)$로 쓴다.

1. (번사이드 정리) $V$가 $k$ 위의 유한차원 벡터공간이고 $\dim_k V \ge 1$이라 하자. $B$가 $L(V, V)$의 부분대수이고, 모든 $T \in B$에서 $T(U) \subseteq U$인 $V$의 부분공간 $U$가 $\{0\}$과 $V$뿐이면 $B = L(V, V)$이다.
2. (여러 단순가군) $r$이 자연수이고 $V_1, \dots, V_r$이 $k$ 위에서 유한차원이며 어느 둘도 동형이 아닌 단순 왼쪽 $A$-가군이라 하자.
   - (i) $a$를 $i$번째 성분이 $\rho_{V_i}(a)$인 원소로 보내는 $k$-대수 준동형 $A \to \prod_{i=1}^{r} L(V_i, V_i)$는 전사이다.
   - (ii) $A$가 $k$ 위에서 유한차원이면 $\sum_{i=1}^{r} (\dim_k V_i)^2 \le \dim_k A$이다.
3. (단순가군의 종류) $A$가 $k$ 위에서 유한차원이라 하자. 자연수 $r$과 어느 둘도 동형이 아닌 단순 왼쪽 $A$-가군 $V_1, \dots, V_r$이 있어 모든 단순 왼쪽 $A$-가군은 이 가운데 정확히 하나와 동형이다. 이 $V_1, \dots, V_r$은 모두 유한차원이고 $r \le \sum_{i=1}^{r} (\dim_k V_i)^2 \le \dim_k A$이다.
4. (닫힌 체라는 가정) $\mathbb{R}$은 대수적으로 닫혀 있지 않고, $\mathbb{R}$ 위에서는 (1)의 결론이 성립하지 않는다. $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이고 $B = \{aI_2 + bJ : a, b \in \mathbb{R}\}$이면, $B$는 $M_{2 \times 2}(\mathbb{R})$의 $2$차원 부분대수이고 모든 $T \in B$에서 $T(U) \subseteq U$인 $\mathbb{R}^2$의 부분공간 $U$는 $\{0\}$과 $\mathbb{R}^2$뿐이다.
:::

:::english
Let $k$ be an algebraically closed field and $A$ a $k$-algebra. The conventions on $k$-algebras and subalgebras are those of (6) of the entry on the center and the opposite ring. For a vector space $V$ over $k$, the set $L(V, V)$ of linear maps from $V$ to itself is that of the entry on matrices and linear maps over a field; if $V \ne \{0\}$, it is a $k$-algebra with composition as multiplication by (10)(ii) of the entry on left modules. Simple modules are those of the entry on composition series of a left module, and finite-dimensionality and $\dim_k$ are those of the entry on dimension over a field. For a left $A$-module $V$ and $a \in A$, write $\rho_V(a)$ for the linear map sending $v$ to $av$.

1. (Burnside's theorem) Let $V$ be a finite-dimensional vector space over $k$ with $\dim_k V \ge 1$. If $B$ is a subalgebra of $L(V, V)$ and the only subspaces $U$ of $V$ with $T(U) \subseteq U$ for all $T \in B$ are $\{0\}$ and $V$, then $B = L(V, V)$.
2. (Several simple modules) Let $r$ be a natural number and $V_1, \dots, V_r$ simple left $A$-modules that are finite-dimensional over $k$, no two of them isomorphic.
   - (i) The $k$-algebra homomorphism $A \to \prod_{i=1}^{r} L(V_i, V_i)$ sending $a$ to the element with $i$th component $\rho_{V_i}(a)$ is surjective.
   - (ii) If $A$ is finite-dimensional over $k$, then $\sum_{i=1}^{r} (\dim_k V_i)^2 \le \dim_k A$.
3. (The types of simple modules) Let $A$ be finite-dimensional over $k$. There are a natural number $r$ and simple left $A$-modules $V_1, \dots, V_r$, no two of them isomorphic, such that every simple left $A$-module is isomorphic to exactly one of them. All of $V_1, \dots, V_r$ are finite-dimensional and $r \le \sum_{i=1}^{r} (\dim_k V_i)^2 \le \dim_k A$.
4. (The assumption that the field is closed) $\mathbb{R}$ is not algebraically closed, and the conclusion of (1) fails over $\mathbb{R}$. If $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ and $B = \{aI_2 + bJ : a, b \in \mathbb{R}\}$, then $B$ is a $2$-dimensional subalgebra of $M_{2 \times 2}(\mathbb{R})$, and the only subspaces $U$ of $\mathbb{R}^2$ with $T(U) \subseteq U$ for all $T \in B$ are $\{0\}$ and $\mathbb{R}^2$.
:::

## 직관

행렬 몇 개를 주고 이들의 곱과 일차결합을 모두 모으면 행렬대수가 하나 생깁니다. 언제 모든 행렬이 나올까요? 모든 행렬이 나오려면 공통으로 보존되는 부분공간이 $\{0\}$과 전체뿐이어야 합니다. 번사이드 정리는 대수적으로 닫힌 체 위에서는 이 필요조건이 충분조건이라고 말합니다. 그래서 행렬 두 개가 전체 행렬대수를 생성하는지는 공통으로 불변인 부분공간을 찾아보면 됩니다.

까닭은 밀도 정리입니다. 불변 부분공간이 없다는 것은 $V$가 단순가군이라는 말이고, 닫힌 체에서는 자기준동형이 스칼라배뿐이라는 것이 슈어 보조정리입니다. 스칼라배와 교환하는 선형사상은 모든 선형사상이므로 $B$가 모두를 차지합니다. (4)의 실수 예에서는 자기준동형이 스칼라배보다 많아서 $B$가 작아집니다.

(2)는 서로 다른 단순가군들이 서로를 간섭하지 않는다는 것입니다. $V_1$에서 하고 싶은 일과 $V_2$에서 하고 싶은 일을 따로 정해도, 두 일을 한꺼번에 하는 원소가 $A$에 있습니다. 그러려면 $A$가 충분히 커야 하므로 차원에 관한 부등식이 나옵니다.

번사이드의 이름이 붙은 정리는 여럿입니다. $p$-군의 생성원에 관한 [[burnside-basis-theorem|번사이드 기저 정리]], 위수가 $p^aq^b$인 군에 관한 [[burnside-paqb-theorem|번사이드의 p^a q^b 정리]], 궤도의 개수를 세는 [[burnside-orbit-counting|번사이드 보조정리]]는 이 항목과 다른 정리입니다.

## 증명

:::idea
$M = V_1 \oplus \cdots \oplus V_r$은 반단순가군이고 $k$ 위에서 유한차원이므로 밀도 정리의 (3)에 의해 $A \to \operatorname{End}_E(M)$은 전사이다. 슈어 보조정리에 의해 $E = \operatorname{End}_A(M)$은 성분마다의 스칼라배뿐이고, 성분마다 선형사상을 하나씩 고른 것은 모두 $E$와 교환한다.
:::

:::hint
$M$의 자기준동형을 $\operatorname{pr}_i \circ \varphi \circ \iota_j$로 나눈다. $i \ne j$이면 무엇인가?
:::

:::hint
(1)은 (2)의 (i)에서 $A = B$, $r = 1$인 경우이다.
:::

:::proof
**2의 증명.** (i) $M = \bigoplus_{i=1}^{r} V_i$는 [[semisimple-module|반단순가군]]이고 $k$ 위에서 유한차원이다. $E = \operatorname{End}_A(M)$이라 하자. [[simple-left-module|단순가군]]의 (3)의 (ii)에 의해 $i \ne j$이면 $\operatorname{ModHom}_A(V_j, V_i)$의 원소는 영 준동형뿐이고, 같은 항목의 (4)의 (iii)에 의해 $\operatorname{End}_A(V_i)$의 원소는 스칼라배뿐이다. 따라서 [[endomorphism-ring-of-a-left-module|왼쪽 가군의 자기준동형환]]의 (5)에 의해, $\varphi \in E$마다 $c_1, \dots, c_r \in k$가 있어 모든 $v \in M$에서 $\varphi(v)_i = c_iv_i$이다.

$T_i \in L(V_i, V_i)$를 $i$마다 하나씩 잡고, $v$를 $i$번째 성분이 $T_iv_i$인 원소로 보내는 함수를 $f : M \to M$이라 하자. $f$는 덧셈을 보존하고
$$
\begin{aligned}
f(\varphi(v))_i &= T_i(c_iv_i) = c_iT_iv_i \\
&= \varphi(f(v))_i
\end{aligned}
$$
이므로 $f \in \operatorname{End}_E(M)$이다. [[density-theorem|밀도 정리]]의 (3)에 의해 모든 $v \in M$에서 $f(v) = av$인 $a \in A$가 있다. $V_i$의 원소를 $i$번째 자리에 넣어 읽으면 $\rho_{V_i}(a) = T_i$이다.

(ii) $d_i = \dim_k V_i$라 하자. $V_i \cong k^{d_i}$이므로 자기준동형환 항목의 (1)의 (iii), (4)의 (iii), (6)에 의해 $L(V_i, V_i) = \operatorname{End}_k(V_i) \cong M_{d_i \times d_i}(k)$이고, [[matrix-ring-over-a-ring|환 위의 행렬환]]의 (8)에 의해 그 차원은 $d_i^2$이다. 직곱은 덧셈군과 스칼라배로는 직합이므로 [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (6)에 의해 차원이 $\sum_i d_i^2$이다. (i)의 준동형은 $k$-선형이고 전사이므로 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (4)의 (i)에 의해 $\sum_i d_i^2 \le \dim_k A$이다.

**1의 증명.** $V$는 $Tv = T(v)$로 왼쪽 $B$-가군이다. $B$는 $k$를 포함하므로 부분가군은 정확히 모든 $T \in B$로 보존되는 부분공간이고, 가정에 의해 $V$는 단순가군이다. (2)의 (i)을 $A = B$, $r = 1$, $V_1 = V$에 쓰면 포함 함수 $B \to L(V, V)$가 전사이다.

**3의 증명.** [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 (5)에 의해 왼쪽 $A$-가군 $A$는 유한 길이이므로 단순가군의 (2)의 (iii)에 의해 그런 $r$과 $V_1, \dots, V_r$이 있다. 단순가군의 (4)의 (i)에 의해 모두 유한차원이고, $\dim_k V_i \ge 1$이므로 첫 부등식이 성립한다. 둘째 부등식은 (2)의 (ii)이다.

**4의 증명.** $J^2 = -I_2$이므로 $B$는 곱에 닫혀 있고, $I_2$, $J$는 일차독립이다. $U$가 $J(U) \subseteq U$인 $1$차원 부분공간이면 $0$이 아닌 $v \in U$에서 $Jv = tv$인 실수 $t$가 있고 $-v = J^2v = t^2v$이므로 $t^2 = -1$이 되어 모순이다. $\dim_{\mathbb{R}} L(\mathbb{R}^2, \mathbb{R}^2) = 4$이므로 $B$는 전체가 아니다.
:::

## 예시와 반례

:::example[두 행렬이 생성하는 대수]
$k$가 대수적으로 닫힌 체이고
$$
P = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}, \qquad Q = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}
$$
이라 하겠습니다. $P$로 보존되는 $1$차원 부분공간은 $ke_1$과 $ke_2$뿐이고, $Q$는 이 둘을 서로 바꿉니다. 따라서 둘 다로 보존되는 부분공간은 $\{0\}$과 $k^2$뿐이고, (1)에 의해 $P$, $Q$를 원소로 갖는 부분대수는 $M_{2 \times 2}(k)$뿐입니다. 직접 확인할 수도 있습니다. $P = E_{1,1}$, $PQ = E_{1,2}$, $QP = E_{2,1}$, $QPQ = E_{2,2}$입니다. 이 계산은 닫힌 체가 아니어도 됩니다.
:::

:::example[위삼각행렬의 대수]
$k$가 대수적으로 닫힌 체이고 $A$가 $M_{2 \times 2}(k)$의 위삼각행렬 전체라 하겠습니다. $(1, 1)$ 성분을 읽는 사상과 $(2, 2)$ 성분을 읽는 사상은 둘 다 $k$-대수 준동형 $A \to k$이고, 이들이 $1$차원 단순가군 $V_1$, $V_2$를 줍니다. $E_{1,1}$이 $V_1$에서는 $1$배, $V_2$에서는 $0$배로 작용하므로 둘은 동형이 아닙니다. (2)의 (i)의 준동형은 대각성분을 읽는 $A \to k \times k$이고 전사입니다. $1^2 + 1^2 = 2 < 3 = \dim_k A$이므로 (2)의 (ii)에서 등호가 성립하지 않습니다.
:::

:::counterexample[항등함수를 품지 않으면 전체가 아닐 수 있다]
$V = k$이고 $B = \{0\}$이라 하겠습니다. $1$차원인 $V$의 부분공간은 $\{0\}$과 $V$뿐이므로 불변 부분공간에 관한 조건은 저절로 성립하지만 $B \ne L(V, V)$입니다. 부분대수는 항등함수를 원소로 갖는 것이므로 $B$는 부분대수가 아니고 (1)과 어긋나지 않습니다.
:::

## 확인 질문

:::check[$\dim_k V = 1$이면 (1)은 무엇을 말하는가?]
$L(V, V)$는 스칼라배 전체이고 $1$차원입니다. 부분대수는 항등함수의 스칼라배를 모두 원소로 가지므로 $B = L(V, V)$입니다. 불변 부분공간의 조건은 저절로 성립합니다.
:::

:::check[차원이 $5$인 대수에 차원이 $2$인 서로 다른 단순가군이 둘 있을 수 있는가?]
$k$가 대수적으로 닫혀 있으면 없습니다. (2)의 (ii)에 의해 $2^2 + 2^2 = 8 \le 5$여야 하기 때문입니다. 차원이 $2$인 것 하나와 차원이 $1$인 것 하나는 $4 + 1 = 5$로 가능하고, $M_{2 \times 2}(k) \times k$가 그 예입니다.
:::

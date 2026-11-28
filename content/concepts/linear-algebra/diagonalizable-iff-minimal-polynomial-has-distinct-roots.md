---
title: 대각화 가능과 최소다항식
title_en: Diagonalizability and the Minimal Polynomial
aliases: [최소다항식에 의한 대각화 판정, 대각화 가능의 판정, minimal polynomial criterion for diagonalizability]
kind: theorem
field: linear-algebra
msc: ["15A18"]
level: undergrad
summary: 유한차원 공간 위의 선형사상이 대각화 가능인 것은 정확히 서로 다른 실수들에 대한 일차식들의 곱을 대입하면 영사상이 될 때이고, 그것은 최소다항식이 서로 다른 일차식들의 곱인 것과 같다. 그때 그 일차식들의 근은 고윳값 전부이다. 특성다항식의 인수분해와 두 중복도로 하는 판정과의 관계도 진술한다.
requires: [function, inverse-function, real-number-arithmetic, vector-space, subspace, linear-map, linear-maps-form-a-vector-space, linear-independence, basis, dimension, dimension-of-subspace, linear-map-determined-by-basis, independent-subspaces, concatenating-bases, eigenvalue-and-eigenvector, diagonalizable, diagonalizable-iff-eigenbasis, diagonalizable-iff-eigenspace-dimensions, characteristic-polynomial, eigenvalue-iff-root, algebraic-multiplicity, split-characteristic-polynomial, diagonalizable-iff-split-and-multiplicities, matrix, matrix-vector-product, matrix-product, matrix-of-a-linear-map, power-of-linear-map, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, finite-products-in-a-commutative-ring, coprime-polynomials-and-bezout, polynomial-of-linear-map, polynomial-of-map-and-matrices, polynomial-on-eigenvectors-and-invariant-subspaces, minimal-polynomial-of-linear-map, roots-of-minimal-polynomial, minimal-polynomial-examples, kernel-decomposition]
proof: full
sources:
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV.2 Jordan Canonical Form 의 연습문제, src/jc/jc4.tex:4429–4439; IV.1 Polynomials of Maps and Matrices 의 연습문제, src/jc/jc4.tex:1374–1443, 1548–1568"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. IV.2 의 연습문제(jc4.tex:4429–4430)는 행렬이 대각화 가능인 것은 정확히 그 최소다항식이 일차 인수만 가질 때임을 보이라 하고, 풀이(jc4.tex:4432–4438)는 조르당 꼴의 유일성으로 답하며 일차 인수가 한 번보다 많이 나오면 조르당 꼴에 1 이 생긴다고 적는다. (1)의 (i)과 (iii)의 동치는 이 연습문제를 실수 위에서 '서로 다른 일차식들의 곱'으로 진술한 것이고, 증명은 조르당 꼴을 쓰지 않고 이 사이트가 썼다. IV.1 의 연습문제(jc4.tex:1374–1443)는 대각행렬의 최소다항식을 묻고, 풀이는 대각성분의 일차식 x − t_{i,i} 를 중복 없이 곱한 것이라고 답한다. (2)의 (iii)은 그것을 대각화 가능한 사상 일반에 대해 진술한 것과 같은 결론이다. IV.1 의 연습문제(jc4.tex:1548–1568)는 최소다항식의 차수가 n 이면 대각화 가능하냐고 묻고, 풀이는 N = (0 1; 0 0) 으로 거짓임을 보인다. 확인 질문 '유한차원 V ≠ {0} 위의 선형사상 T 가 T ∘ T = o 이고 T ≠ o 이면 대각화 가능인가?'는 그 풀이와 같은 발상이다."
  - ref: treil-linear-algebra-done-wrong
    loc: "4장 2절 연습문제 2.6, p.114; 연습문제 2.11, 2.12, p.115; 9장 3.1 Invariant subspaces, p.260"
    checked: original
    note: "출처 4장 연습문제 2.6(p.114)은 대각성분이 서로 다른 3 × 3 위삼각행렬의 고윳값을 계산 없이 구하고 대각화 가능한지 계산 없이 판단하라 한다. 예시 '서로 다른 대각성분을 가진 2 × 2 위삼각행렬의 예'는 같은 종류의 행렬이다. 연습문제 2.11(p.115)은 대각화할 수 없는 3 × 3 행렬의 예를 만들라 하는데, 반례 '최소다항식에 거듭된 인수가 있는 행렬의 예'의 C 가 그런 행렬의 하나이다. 연습문제 2.12(p.115)는 영이 아닌 멱영행렬이 대각화 가능하지 않음을 보이라 하고, 확인 질문 '유한차원 V ≠ {0} 위의 선형사상 T 가 T ∘ T = o 이고 T ≠ o 이면 대각화 가능인가?'는 그 경우(제곱이 영사상)와 같은 결론이다. 9장 3.1(p.260)은 고유공간들이 부분공간의 기저를 이루는 것은 정확히 A 를 대각화할 수 있을 때라고 4장 Theorem 2.1 을 가리키며 적는데, (1)의 (ii)에서 (i)로 가는 증명은 고유공간들의 합이 V 임을 핵의 분해로 보인 뒤 기저를 이어 붙인다. 출처는 스칼라를 실수 또는 복소수로 두고, 이 항목은 실수만 쓴다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(베주로 나눈 두 조각이 각 핵에 드는지, 서로소 가정이 빠지면 거짓인 경우, E = {0} 의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$V$가 [[dimension|유한차원]] [[vector-space|벡터공간]]이고 $\dim V = n \ge 1$이며 $T \in L(V, V)$([[linear-maps-form-a-vector-space|선형사상의 공간]])라 하자. 대각화 가능은 [[diagonalizable|대각화 가능]]의 것, 고윳값과 고유벡터는 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 것, "고윳값을 빠짐없이 늘어놓은 열"은 [[diagonalizable-iff-eigenspace-dimensions|고유공간의 차원과 대각화]]의 것이다. 최소다항식 $m_T$, $m_A$는 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 것이고, $f \in \mathbb{R}[X]$를 대입한 것 $f(T)$, $f(A)$는 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이다. 특성다항식 $p_T$, 완전히 인수분해된다와 완전 인수분해는 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 것이고, 대수적 중복도와 기하적 중복도는 [[algebraic-multiplicity|고윳값의 대수적 중복도와 기하적 중복도]]의 것이다.

**서로 다른 일차식들의 곱.** 자연수 $r$과 서로 다른 실수의 열 $\mu_1, \dots, \mu_r$(곧 $i \ne j$이면 $\mu_i \ne \mu_j$)에 대하여, $j$번째 항이 $X - \mu_j$인 $\mathbb{R}[X]$의 원소의 열의 곱([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]])을 $(X - \mu_1) \cdots (X - \mu_r)$로 쓴다. 같은 항목의 (6)의 (i)에 의해 $(X - \mu_j)^1 = X - \mu_j$이므로, 이것은 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (6)의 곱에서 모든 지수가 $1$인 것 $(X - \mu_1)^1 \cdots (X - \mu_r)^1$과 같다.

1. (판정) 다음 세 조건은 서로 동치이다.
   - (i) $T$는 대각화 가능이다.
   - (ii) 자연수 $r$과 서로 다른 실수의 열 $\mu_1, \dots, \mu_r$이 있어 $\bigl((X - \mu_1) \cdots (X - \mu_r)\bigr)(T) = o$이다.
   - (iii) 자연수 $r$과 서로 다른 실수의 열 $\mu_1, \dots, \mu_r$이 있어 $m_T = (X - \mu_1) \cdots (X - \mu_r)$이다.
2. (고윳값)
   - (i) (1)의 (ii)의 열 $\mu_1, \dots, \mu_r$에 대하여, $T$의 모든 고윳값은 어떤 $\mu_j$와 같다.
   - (ii) (1)의 (iii)의 열 $\mu_1, \dots, \mu_r$은 $T$의 고윳값을 빠짐없이 늘어놓은 열이다.
   - (iii) $T$가 대각화 가능이고 $\mu_1, \dots, \mu_r$이 $T$의 고윳값을 빠짐없이 늘어놓은 열이면 $r \ge 1$이고 $m_T = (X - \mu_1) \cdots (X - \mu_r)$이다.
3. (특성다항식에 의한 판정과의 관계) $T$가 대각화 가능인 것은 정확히 $p_T$가 완전히 인수분해되고, $p_T$의 완전 인수분해 $r$, $\mu$, $m$에 대하여 [[roots-of-minimal-polynomial|최소다항식의 근과 고윳값]]의 (4)의 열 $k_1, \dots, k_r$(곧 $m_T = (X - \mu_1)^{k_1} \cdots (X - \mu_r)^{k_r}$, $1 \le k_j \le m_j$인 하나뿐인 열)의 모든 항이 $1$일 때이다. [[diagonalizable-iff-split-and-multiplicities|대각화 가능의 판정: 인수분해와 중복도]]의 (1), (7)에 의해, 이 조건은 $p_T$가 완전히 인수분해되고 모든 $j$에서 $T$에서 $\mu_j$의 기하적 중복도가 $m_j$인 것과 동치이다. 곧 두 판정은 같은 사상들을 대각화 가능이라 한다.
4. (행렬) $A$가 $n \times n$ [[matrix|행렬]]이면, (1)–(3)은 $T$를 $A$로, $V$를 $\mathbb{R}^n$으로, $o$를 영행렬 $O$로 바꾸어도 성립한다.
:::

:::english
Let $V$ be a finite-dimensional vector space with $\dim V = n \ge 1$, and let $T \in L(V, V)$. Diagonalizability, eigenvalues and eigenvectors, and "a list of all eigenvalues without omission" are those of the corresponding entries; $m_T$, $m_A$ are minimal polynomials, $f(T)$, $f(A)$ denote evaluation of $f \in \mathbb{R}[X]$, and $p_T$, splitting, complete factorizations and the two multiplicities are those of the corresponding entries.

**Products of distinct linear factors.** For a positive integer $r$ and a sequence of distinct real numbers $\mu_1, \dots, \mu_r$ (that is, $\mu_i \ne \mu_j$ whenever $i \ne j$), write $(X - \mu_1) \cdots (X - \mu_r)$ for the product of the sequence in $\mathbb{R}[X]$ whose $j$th term is $X - \mu_j$. Since $(X - \mu_j)^1 = X - \mu_j$ by item (6)(i) of the entry on finite products, this equals the product $(X - \mu_1)^1 \cdots (X - \mu_r)^1$ of item (6) of the entry on Bézout's identity with all exponents $1$.

1. (Criterion) The following three conditions are equivalent.
   - (i) $T$ is diagonalizable.
   - (ii) There are a positive integer $r$ and a sequence of distinct real numbers $\mu_1, \dots, \mu_r$ with $\bigl((X - \mu_1) \cdots (X - \mu_r)\bigr)(T) = o$.
   - (iii) There are a positive integer $r$ and a sequence of distinct real numbers $\mu_1, \dots, \mu_r$ with $m_T = (X - \mu_1) \cdots (X - \mu_r)$.
2. (Eigenvalues)
   - (i) For a sequence $\mu_1, \dots, \mu_r$ as in (1)(ii), every eigenvalue of $T$ equals some $\mu_j$.
   - (ii) A sequence $\mu_1, \dots, \mu_r$ as in (1)(iii) is a list of all eigenvalues of $T$ without omission.
   - (iii) If $T$ is diagonalizable and $\mu_1, \dots, \mu_r$ is a list of all eigenvalues of $T$ without omission, then $r \ge 1$ and $m_T = (X - \mu_1) \cdots (X - \mu_r)$.
3. (Relation with the criterion by the characteristic polynomial) $T$ is diagonalizable exactly when $p_T$ splits and, for a complete factorization $r$, $\mu$, $m$ of $p_T$, every term of the sequence $k_1, \dots, k_r$ of item (4) of the entry on roots of the minimal polynomial (the unique sequence with $m_T = (X - \mu_1)^{k_1} \cdots (X - \mu_r)^{k_r}$ and $1 \le k_j \le m_j$) equals $1$. By items (1) and (7) of the criterion by factorization and multiplicities, this condition is equivalent to $p_T$ splitting with the geometric multiplicity of $\mu_j$ in $T$ equal to $m_j$ for every $j$.
4. (Matrices) If $A$ is an $n \times n$ matrix, (1)–(3) hold with $T$ replaced by $A$, $V$ by $\mathbb{R}^n$, and $o$ by the zero matrix $O$.
:::

## 직관

대각화 가능한 사상은 공간이 고유공간들로 나뉘고, 고유공간 $\operatorname{Ker}(T - \mu_j\, i_V)$ 위에서 $T$는 $\mu_j$배일 뿐입니다. 그래서 고유공간 하나 위에서는 $T - \mu_j\, i_V$ 하나만 걸어도 $0_V$가 되고, 모든 고윳값의 일차식을 하나씩 곱한 $(X - \mu_1) \cdots (X - \mu_r)$을 대입하면 공간 전체에서 $0_V$가 됩니다. 각 일차식이 한 번씩이면 충분하다는 것이 대각화 가능의 특징입니다.

거꾸로 서로 다른 일차식들의 곱을 대입해 영사상이 되면, 서로 다른 일차식은 서로소이므로 [[kernel-decomposition|서로소인 인수와 핵의 분해]]에 의해 공간이 $\operatorname{Ker}(T - \mu_j\, i_V)$들의 일차독립인 합으로 나뉘고, 그 핵들의 기저를 이어 붙이면 고유벡터로 된 기저가 됩니다. 반대로 최소다항식에 $(X - \lambda)^2$처럼 거듭된 일차식이 들어 있으면 그 고윳값에서는 $T - \lambda\, i_V$를 한 번 걸어서 $0_V$가 되지 않는 벡터가 있고, 이 사상은 대각화 가능이 아닙니다. 서랍 정리에 비유하면, 물건마다 들어갈 서랍이 하나씩 정해져 있고(고유공간), 서랍마다 한 번씩만 비우면(일차식 하나) 방 전체가 빈다는 것이 대각화 가능입니다.

강의 "선형대수 2"의 [[diagonalizable-iff-split-and-multiplicities|대각화 가능의 판정: 인수분해와 중복도]]는 같은 성질을 특성다항식의 인수분해와 고윳값마다의 두 중복도로 판정합니다. (3)은 두 판정이 같은 조건을 말한다는 것을, 특성다항식이 완전히 인수분해될 때 최소다항식의 지수가 모두 $1$인지로 적은 것입니다.

## 증명

:::idea
대각화 가능하면 고유벡터로 된 기저의 각 벡터가 고윳값들의 일차식의 곱에 의해 $0_V$로 가므로 그 곱이 영사상이고, 최소다항식은 그 곱의 모닉 약수이면서 모든 고윳값을 근으로 가지므로 그 곱과 같다. 거꾸로 서로 다른 일차식들은 둘씩 서로소이므로 핵의 분해로 공간이 고유공간들의 합이 된다.
:::

:::hint
$m_T$가 $(X - \mu_1) \cdots (X - \mu_r)$을 나누면 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (6)의 (i)에 의해 지수가 $0$ 또는 $1$인 곱입니다. 지수가 $0$인 자리가 없다는 것은 최소다항식의 근이 고윳값이라는 것으로 보이세요.
:::

:::hint
(ii)에서 (i)로 갈 때는 [[kernel-decomposition|서로소인 인수와 핵의 분해]]의 (3)과 [[concatenating-bases|이어 붙인 기저]]의 (4)를 씁니다.
:::

:::proof
아래에서 $\mu_1, \dots, \mu_r$이 서로 다른 실수의 열이면 $g_\mu = (X - \mu_1) \cdots (X - \mu_r)$로 쓴다. [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (6)의 (iii)을 모든 지수가 $1$인 경우에 쓰면, $g_\mu$는 모닉이고 실수 $x$가 $g_\mu$의 근인 것은 정확히 $x = \mu_j$인 $j$가 있을 때이다. 이것을 (가)라 부른다.

**(2)의 (i).** $\bigl(g_\mu\bigr)(T) = o$이고 $\lambda$가 $T$의 고윳값이면 [[polynomial-on-eigenvectors-and-invariant-subspaces|고유벡터·불변 부분공간과 다항식]]의 (2)에 의해 $g_\mu(\lambda) = 0$이고, (가)에 의해 $\lambda = \mu_j$인 $j$가 있다.

**(i)에서 (2)의 (iii)과 (1)의 (iii)으로.** $T$가 대각화 가능이고 $\mu_1, \dots, \mu_r$이 $T$의 고윳값을 빠짐없이 늘어놓은 열이라 하자. [[diagonalizable-iff-eigenspace-dimensions|고유공간의 차원과 대각화]]의 (2)에 의해 $r = 0$이면 $T$는 대각화 가능하지 않으므로 $r \ge 1$이다. [[diagonalizable-iff-eigenbasis|대각화와 고유벡터의 기저]]의 (2)에 의해 모든 항이 $T$의 고유벡터인 $V$의 기저 $b_1, \dots, b_n$이 있다. $b_k$가 속하는 고윳값을 $\lambda$라 하면, 열이 고윳값을 빠짐없이 늘어놓았으므로 $\lambda = \mu_j$인 $j$가 있고, (가)에 의해 $g_\mu(\lambda) = 0$이다. 고유벡터·불변 부분공간과 다항식의 (1)에 의해 $g_\mu(T)b_k = g_\mu(\lambda)\, b_k = 0_V$이다. 곧 $g_\mu(T)$와 영사상 $o$는 기저의 모든 항에서 값이 같으므로 [[linear-map-determined-by-basis|기저에서의 값으로 정해지는 선형사상]]의 (1)에 의해 $g_\mu(T) = o$이다.

[[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 (3)의 (ii)에 의해 $m_T \mid g_\mu$이다. $m_T$는 모닉이고 $g_\mu = 1 \cdot (X - \mu_1)^1 \cdots (X - \mu_r)^1$이므로, 베주 항등식의 (6)의 (i)에 의해 모든 $j$에서 $0 \le k_j \le 1$인 정수의 열 $k$가 있어 $m_T = (X - \mu_1)^{k_1} \cdots (X - \mu_r)^{k_r}$이다. 각 $\mu_j$는 $T$의 고윳값이므로 [[roots-of-minimal-polynomial|최소다항식의 근과 고윳값]]의 (1)에 의해 $m_T$의 근이고, 베주 항등식의 (6)의 (iii)에 의해 $k_j \ge 1$이다. 따라서 모든 $j$에서 $k_j = 1$이고 $m_T = g_\mu$이다. 이것이 (2)의 (iii)이다. 고유공간의 차원과 대각화의 (1)에 의해 고윳값을 빠짐없이 늘어놓은 열이 있으므로 (1)의 (iii)이 성립한다.

**(iii)에서 (ii)로.** $m_T = g_\mu$이면 최소다항식의 (3)의 (i)에 의해 $g_\mu(T) = m_T(T) = o$이다.

**(2)의 (ii).** $m_T = g_\mu$라 하자. 최소다항식의 근과 고윳값의 (1)에 의해 실수 $\lambda$가 $T$의 고윳값인 것은 정확히 $m_T$의 근일 때이고, (가)에 의해 그것은 정확히 $\lambda = \mu_j$인 $j$가 있을 때이다. 열 $\mu$는 서로 다르므로 고윳값을 빠짐없이 늘어놓은 열의 정의를 만족한다.

**(ii)에서 (i)로.** $g_\mu(T) = o$라 하자. $i \ne j$이면 $\mu_i \ne \mu_j$이므로 베주 항등식의 (5)에 의해 $(X - \mu_i)^1$과 $(X - \mu_j)^1$, 곧 $X - \mu_i$와 $X - \mu_j$는 서로소이다. [[kernel-decomposition|서로소인 인수와 핵의 분해]]의 (3)을 $f_j = X - \mu_j$에 쓰면, $K_j = \operatorname{Ker}(X - \mu_j)(T)$인 부분공간들 $K_1, \dots, K_r$은 일차독립이고 그 (iii)에 의해 $K_1 + \cdots + K_r = V$이다. [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (2)에 의해 $(X - \mu_j)(T) = T - \mu_j\, i_V$이므로 $K_j = \operatorname{Ker}(T - \mu_j\, i_V)$이다. [[dimension-of-subspace|부분공간의 차원]]의 (1)에 의해 모든 $K_j$는 유한차원이고, [[concatenating-bases|이어 붙인 기저]]의 (4)에 의해 $V$의 기저 $c$로서 모든 $(k, j) \in \Lambda$에서 $c_{s_{k-1}+j} \in K_k$인 것이 있고, 같은 항목의 (2)의 (ii)에 의해 $c$의 모든 항은 이런 꼴이므로 어떤 $K_k$에 속한다. 기저의 길이는 $n$이다([[dimension|유한차원과 차원]]). 기저는 일차독립이므로 [[linear-independence|일차독립]]의 (I1)에 의해 $c$의 모든 항 $c_i$는 $0_V$가 아니다. $c_i \in K_k$이면 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (1)에 의해 $c_i$는 $\mu_k$에 속하는 $T$의 고유벡터이다. 곧 $c$는 고유벡터로 된 기저이고, 대각화와 고유벡터의 기저의 (2)에 의해 $T$는 대각화 가능이다.

**(3).** $T$가 대각화 가능이라 하자. 대각화 가능의 판정: 인수분해와 중복도의 (1), (7)에 의해 $p_T$는 완전히 인수분해된다. $r$, $\mu$, $m$이 완전 인수분해이면 최소다항식의 근과 고윳값의 (4)에 의해 $T$의 고윳값은 정확히 $\mu_1, \dots, \mu_r$이고, 열 $\mu$는 서로 다르므로 $T$의 고윳값을 빠짐없이 늘어놓은 열이다. (2)의 (iii)에 의해 $m_T = (X - \mu_1)^1 \cdots (X - \mu_r)^1$이고, 같은 항목의 (4)의 열 $k$에 대하여 $m_T = (X - \mu_1)^{k_1} \cdots (X - \mu_r)^{k_r}$이므로 베주 항등식의 (6)의 (ii)에 의해 모든 $j$에서 $k_j = 1$이다. 거꾸로 $p_T$가 완전히 인수분해되고 모든 $k_j$가 $1$이면 $m_T = (X - \mu_1) \cdots (X - \mu_r)$이고 $r \ge 1$, $\mu$는 서로 다르므로 (1)의 (iii)이 성립하여 $T$는 대각화 가능이다. 마지막 문장은 대각화 가능의 판정: 인수분해와 중복도의 (1), (7)이 "$T$가 대각화 가능"을 "$p_T$가 완전히 인수분해되고 모든 $j$에서 기하적 중복도가 $m_j$"와 동치라고 하므로 앞 문장과 합쳐 나온다.

**(4).** $T_A$는 $\dim \mathbb{R}^n = n$인 공간 위의 선형사상이다. [[diagonalizable|대각화 가능]]의 (7)에 의해 $A$가 대각화 가능인 것은 정확히 $T_A$가 대각화 가능일 때이고, 선형사상의 최소다항식의 (2)의 (iv)에 의해 $m_A = m_{T_A}$이며, [[polynomial-of-map-and-matrices|기저·닮음·대각·삼각과 다항식 대입]]의 (2)에 의해 $f(T_A) = T_{f(A)}$이다. [[matrix-of-a-linear-map|선형사상의 행렬]]의 (2)에 의해 $f(A) = [T_{f(A)}]$이고, 모든 $x$에서 $Ox = 0$이므로([[matrix-vector-product|행렬과 벡터의 곱]]) $T_O = o$이고 $O = [T_O] = [o]$이다. 따라서 $f(T_A) = o$인 것은 정확히 $f(A) = O$일 때이다. $A$의 고윳값은 $T_A$의 고윳값이고([[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 정의), [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (7)에 의해 $p_{T_A} = p_A$이며, [[algebraic-multiplicity|고윳값의 대수적 중복도와 기하적 중복도]]의 (6)의 (i)에 의해 두 중복도도 같으므로 (1)–(3)을 $T_A$에 쓰면 된다. $\blacksquare$
:::

## 예시와 반례

:::example[서로 다른 대각성분을 가진 2 × 2 위삼각행렬의 예]
$$
A = \begin{pmatrix} 3 & 1 \\ 0 & 2 \end{pmatrix}
$$
에 대하여
$$
\begin{aligned}
&(A - 3I_2)(A - 2I_2) \\
&= \begin{pmatrix} 0 & 1 \\ 0 & -1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix} = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}
\end{aligned}
$$
입니다. [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (6)에 의해 왼쪽은 $\bigl((X - 3)(X - 2)\bigr)(A)$이고 $3 \ne 2$이므로, (1)의 (ii)와 (4)에 의해 $A$는 대각화 가능입니다. $A \ne 3I_2$이고 $A \ne 2I_2$이므로 $X - 3$도 $X - 2$도 대입해 영행렬이 되지 않고, $m_A$는 $(X - 3)(X - 2)$의 모닉 약수 가운데 차수가 $1$ 이상인 것이므로 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (6)의 (i)에 의해 $X - 3$, $X - 2$, $(X - 3)(X - 2)$ 가운데 하나이고, 따라서 $m_A = (X - 3)(X - 2)$입니다. (2)의 (ii)에 의해 $A$의 고윳값은 정확히 $3$과 $2$입니다.
:::

:::counterexample[최소다항식에 거듭된 인수가 있는 행렬의 예]
[[minimal-polynomial-examples|최소다항식의 예]]의 (2)의
$$
C = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 2 & 1 \\ 0 & 0 & 2 \end{pmatrix}
$$
는 $m_C = (X - 2)^3$입니다. $C$가 대각화 가능이라면 (1)의 (iii)과 (2)의 (ii)에 의해 $m_C$는 $C$의 고윳값을 빠짐없이 늘어놓은 열 $\mu_1, \dots, \mu_r$에 대한 $(X - \mu_1) \cdots (X - \mu_r)$이어야 합니다. 그런데 [[roots-of-minimal-polynomial|최소다항식의 근과 고윳값]]의 (5)에 의해 $C$의 고윳값은 $m_C$의 근, 곧 $2$뿐이므로 그 열은 $2$ 하나이고 $m_C = X - 2$가 되어 차수가 $3$인 것과 맞지 않습니다. 따라서 $C$는 대각화 가능이 아닙니다. 특성다항식은 완전히 인수분해되지만($\operatorname{ev}_{\mathbb{R}}^{-1}(p_C) = -(X - 2)^3$) (3)의 지수가 $3$입니다.
:::

## 확인 질문

:::check[n 이 자연수이고 n × n 행렬 A 가 AAA = A 를 만족하면 A 는 대각화 가능인가?]
네. $\mathbb{R}[X]$에서 $(X + 1)X(X - 1) = X^3 - X$이고, 이것을 대입하면 $AAA - A = O$입니다([[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (6), [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (5)). $-1$, $0$, $1$은 서로 다르므로 (1)의 (ii)와 (4)에 의해 $A$는 대각화 가능입니다.
:::

:::check[유한차원 V ≠ {0} 위의 선형사상 T 가 T ∘ T = o 이고 T ≠ o 이면 대각화 가능인가?]
아닙니다. $X^2$을 대입하면 $T \circ T = o$이고 $X$를 대입하면 $T \ne o$이므로 $m_T$는 $X^2$의 모닉 약수이고([[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 (3)의 (ii)), $V \ne \{0_V\}$이므로 $1$이 아니며(같은 항목의 (3)의 (v)) $X$도 아닙니다. 베주 항등식의 (6)의 (i)에 의해 $m_T = X^2$입니다. 대각화 가능이라면 (2)의 (ii)에 의해 $m_T$의 근 $0$만으로 된 열에 대해 $m_T = X$이어야 하는데, $X \ne X^2$입니다.
:::

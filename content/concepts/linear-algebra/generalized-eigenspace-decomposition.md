---
title: 일반화된 고유공간 분해
title_en: Generalized Eigenspace Decomposition
aliases: [일반화된 고유공간에 의한 직합 분해, 준소 분해, primary decomposition, decomposition into generalized eigenspaces]
kind: theorem
field: linear-algebra
msc: ["15A18"]
level: undergrad
summary: 유한차원 공간 위의 선형사상 T 의 특성다항식이 서로 다른 μ_1, …, μ_r 와 자연수 m_1, …, m_r 로 완전히 인수분해되면, μ_j 에 대한 일반화된 고유공간은 T − μ_j i 의 m_j 제곱의 핵과 같고, 이 r 개의 일반화된 고유공간은 일차독립이며 그 합이 공간 전체이다. 그 밖의 실수에 대한 일반화된 고유공간은 영벡터뿐이다.
requires: [function, vector-space, vector-space-basic-properties, subspace, finite-sum-of-vectors, linear-map, linear-maps-form-a-vector-space, kernel-and-range, injective-surjective-bijective, isomorphism, dimension, independent-subspaces, eigenvalue-and-eigenvector, eigenvalue-examples, invariant-subspaces-of-self-adjoint-map, matrix, matrix-vector-product, matrix-product, characteristic-polynomial, characteristic-polynomial-2x2, eigenvalue-iff-root, polynomial-function, product-of-polynomial-functions, split-characteristic-polynomial, algebraic-multiplicity, order-properties-of-reals, ring, finite-products-in-a-commutative-ring, polynomial-ring, coprime-polynomials-and-bezout, power-of-linear-map, polynomial-of-linear-map, characteristic-polynomial-as-polynomial, cayley-hamilton-theorem, block-triangular-determinant, kernel-decomposition, kernels-of-powers, generalized-eigenspace]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 3.2 Generalized eigenspaces 의 Theorem 3.4, Remark 3.5, Theorem 3.4 의 증명과 Lemma 3.6, p.262; Lemma 3.7 과 증명의 끝, pp.263–264; 4장 1.4 Complex vs real spaces, p.102"
    checked: original
    note: "출처 Theorem 3.4(p.262)는 스펙트럼 σ(A) 가 r 개의 점 λ_1, …, λ_r 로 되어 있을 때 그 일반화된 고유공간 E_1, …, E_r 이 V 의 부분공간의 기저(basis of subspaces)라고 진술한다. 출처는 스칼라를 복소수로 둘 수 있게 하고, 이 항목은 실수 스칼라에서 특성다항식이 완전히 인수분해된다는 가정을 두어 진술한다. 출처의 증명은 p_k = p/(z − λ_k)^{m_k}, q = p_1 + ⋯ + p_r 를 두고 스펙트럼 사상 정리(Corollary 2.2)로 B = q(A) 가 가역임을 보인 뒤 사영 P_k = B^{-1}p_k(A) 의 성질(Lemma 3.7, p.263)로 v = P_1v + ⋯ + P_rv 와 그 표현의 유일성을 얻는다. 이 항목은 그 길을 따르지 않고 케일리–해밀턴 정리와 서로소인 인수의 핵의 분해(kernel-decomposition 의 (3))로 증명한다. 출처 Lemma 3.6 의 (3.3) (A − λ_kI)^{m_k}|_{E_k} = 0 은 (1)과 (4)의 내용이다. 출처는 그 증명을 둘 적는데, 첫째는 m_k ≥ d_k(d_k 는 깊이)를 'notice' 한다고만 하고 등식 (A − λ_kI)^{d_k}|_{E_k} = (A_k − λ_kI_{E_k})^{m_k} 의 두 지수가 다르며(p.262 의 그림으로 확인했다), 둘째는 스펙트럼 사상 정리와 케일리–해밀턴 정리를 쓴다. (4)의 '깊이는 m_j 이하'가 m_k ≥ d_k 이다. Remark 3.5(p.262)는 E_k 들의 기저를 이어 붙이면 행렬이 블록 대각 꼴이 된다고 적는다. 반례 '특성다항식이 완전히 인수분해되지 않아 합이 ℝ³ 이 아닌 예'의 J 블록은 출처 4장 1.4(p.102)가 실고윳값이 없는 선형변환의 예로 드는 회전 R_α 의 α = π/2 인 경우이다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV.2 Jordan Canonical Form 의 예 ex:FirstJordForm, src/jc/jc4.tex:3024–3147"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. 예 ex:FirstJordForm(jc4.tex:3024–3147)은 특성다항식이 (x − 2)²(x − 6) 인 3 × 3 행렬에서 T − 2I 의 거듭제곱의 핵을 표로 계산해 차원 2 인 N_∞(t − 2) 를 얻고, 고윳값 6 에서는 특성다항식의 x − 6 의 지수가 1 이라는 것에서 t − 6 을 N_∞(t − 6) 으로 제한한 것의 멱영지수가 1 이라고 적는다. 예시 '특성다항식이 (t − 2)²(5 − t) 인 3 × 3 행렬의 분해'는 같은 발상이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(분해의 G_j ⊆ K_j 단계 통독 — 조각마다 (T − μ_j)ⁿ 이 0 이고 다른 조각 위에서 동형, λ 가 고윳값이 아닐 때와 dim V = 0 의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$V$가 [[dimension|유한차원]] [[vector-space|벡터공간]]이고 $\dim V = n \ge 1$이며 $T \in L(V, V)$([[linear-maps-form-a-vector-space|선형사상의 공간]])라 하자. 일반화된 고유공간 $G_\lambda(T)$와 고윳값의 깊이는 [[generalized-eigenspace|일반화된 고유공간]]의 것이고, 특성다항식 $p_T$는 [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 것이며, 완전히 인수분해된다와 완전 인수분해는 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 것이다. 거듭제곱 $(T - \mu\, i_V)^k$는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이고, $\operatorname{Ker}$는 [[kernel-and-range|핵과 상]]의 것이다. 부분공간의 열, 그 합과 일차독립, 표현은 [[independent-subspaces|일차독립인 부분공간들]]의 것이고, $T$-불변 부분공간과 제한한 사상 $T|_E$는 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 정의의 것이다.

$p_T$가 완전히 인수분해되고 $r$, $\mu$, $m$이 그 완전 인수분해라 하자. 곧 $r \ge 1$이고 $\mu_1, \dots, \mu_r$은 서로 다른 실수의 열, $m_1, \dots, m_r$은 자연수의 열이며
$$
p_T = (-1)^n (t - \mu_1)^{m_1} \cdots (t - \mu_r)^{m_r}
$$
이다. $j \in \{1, \dots, r\}$에 대하여 $G_j = G_{\mu_j}(T)$로 쓴다.

1. (일반화된 고유공간의 다른 꼴) 모든 $j$에서
   $$
   G_j = \operatorname{Ker}(T - \mu_j\, i_V)^{m_j}
   $$
   이다. 또 $G_j \ne \{0_V\}$이고 $G_j$는 $T$-불변이다.
2. (분해) $j$번째 값이 $G_j$인 길이 $r$인 부분공간의 열 $G_1, \dots, G_r$은 일차독립이고
   $$
   V = G_1 + \cdots + G_r
   $$
   이다. 곧 모든 $v \in V$는 모든 $j$에서 $v_j \in G_j$인 열로 $v = v_1 + \cdots + v_r$이라 쓸 수 있고, 이런 표현은 하나뿐이다.
3. (그 밖의 실수) 실수 $\lambda$가 $\mu_1, \dots, \mu_r$ 가운데 어느 것과도 같지 않으면 $G_\lambda(T) = \{0_V\}$이다.
4. (제한한 사상) $T_j = T|_{G_j}$라 하고 $i_{G_j}$를 $G_j$ 위의 항등함수라 하면, $(T_j - \mu_j\, i_{G_j})^{m_j}$는 $G_j$ 위의 영사상이다. 따라서 $T$에서 고윳값 $\mu_j$의 깊이는 $m_j$ 이하이다.
5. (행렬) $n$이 자연수이고 $A$가 $n \times n$ [[matrix|행렬]]이며 $p_A$가 완전히 인수분해되고 $r$, $\mu$, $m$이 그 완전 인수분해라 하자. 그러면 모든 $j$에서 $G_{\mu_j}(A) = \{x \in \mathbb{R}^n : (A - \mu_j I_n)^{m_j} x = 0\}$이고, 이 $r$개의 부분공간은 일차독립이며 그 합이 $\mathbb{R}^n$이다. $\mu_1, \dots, \mu_r$이 아닌 실수 $\lambda$에서는 $G_\lambda(A) = \{0\}$이다.
:::

:::english
Let $V$ be a finite-dimensional vector space with $\dim V = n \ge 1$ and let $T \in L(V, V)$. Generalized eigenspaces $G_\lambda(T)$ and depths of eigenvalues are those of the entry on generalized eigenspaces; the characteristic polynomial $p_T$ is that of the entry on eigenvalues and roots of the characteristic polynomial; "splits" and "factorization" are those of the entry on split characteristic polynomials. Powers $(T - \mu\, i_V)^k$ are those of the entry on powers of linear maps, and $\operatorname{Ker}$ is the kernel. Sequences of subspaces, their sums, linear independence and representations are those of the entry on linearly independent subspaces; $T$-invariant subspaces and restrictions $T|_E$ are as defined in the entry on invariant subspaces of self-adjoint maps.

Suppose $p_T$ splits and $r$, $\mu$, $m$ is its factorization; that is, $r \ge 1$, $\mu_1, \dots, \mu_r$ is a sequence of distinct real numbers, $m_1, \dots, m_r$ is a sequence of positive integers, and
$$
p_T = (-1)^n (t - \mu_1)^{m_1} \cdots (t - \mu_r)^{m_r}.
$$
For $j \in \{1, \dots, r\}$ write $G_j = G_{\mu_j}(T)$.

1. (Another form of the generalized eigenspaces) For every $j$,
   $$
   G_j = \operatorname{Ker}(T - \mu_j\, i_V)^{m_j}.
   $$
   Moreover $G_j \ne \{0_V\}$ and $G_j$ is $T$-invariant.
2. (Decomposition) The sequence of subspaces $G_1, \dots, G_r$ of length $r$ whose $j$th value is $G_j$ is linearly independent, and
   $$
   V = G_1 + \cdots + G_r.
   $$
   That is, every $v \in V$ can be written as $v = v_1 + \cdots + v_r$ with $v_j \in G_j$ for every $j$, and such a representation is unique.
3. (Other real numbers) If a real number $\lambda$ equals none of $\mu_1, \dots, \mu_r$, then $G_\lambda(T) = \{0_V\}$.
4. (The restrictions) Let $T_j = T|_{G_j}$ and let $i_{G_j}$ be the identity of $G_j$. Then $(T_j - \mu_j\, i_{G_j})^{m_j}$ is the zero map on $G_j$. Hence the depth of the eigenvalue $\mu_j$ of $T$ is at most $m_j$.
5. (Matrices) Let $n$ be a positive integer and $A$ an $n \times n$ matrix such that $p_A$ splits, with factorization $r$, $\mu$, $m$. Then $G_{\mu_j}(A) = \{x \in \mathbb{R}^n : (A - \mu_j I_n)^{m_j} x = 0\}$ for every $j$, these $r$ subspaces are linearly independent, and their sum is $\mathbb{R}^n$. For real $\lambda$ other than $\mu_1, \dots, \mu_r$, $G_\lambda(A) = \{0\}$.
:::

## 직관

특성다항식이 일차식들의 거듭제곱의 곱 $(-1)^n (t - \mu_1)^{m_1} \cdots (t - \mu_r)^{m_r}$로 쪼개지면, [[cayley-hamilton-theorem|케일리–해밀턴 정리]]에 의해 그 곱에 $T$를 대입한 것은 영사상입니다. 곱의 인수 $(X - \mu_j)^{m_j}$들은 둘씩 서로소이므로, [[kernel-decomposition|서로소인 인수와 핵의 분해]]가 공간을 인수마다의 핵으로 나눕니다. 이 항목이 더하는 것은 그 핵들이 바로 일반화된 고유공간이라는 것입니다((1)).

여러 재료가 섞인 반죽을 재료별 그릇에 나누는 것에 비유할 수 있습니다. 그릇이 고윳값마다 하나씩 있고, 반죽은 그릇별 몫으로 빠짐없이 나뉘며, 나누는 방법은 하나뿐입니다((2)). 비유의 "그릇"이 $G_j$이고, "빠짐없이"가 합이 $V$라는 것, "나누는 방법이 하나뿐"이 부분공간들이 일차독립이라는 것입니다. 한 재료로만 된 반죽은 한 그릇에 모두 들어가고 나머지 그릇은 비는데, 수학에서는 그 몫이 $0_V$입니다.

고유공간만으로는 이렇게 나눌 수 없을 수 있습니다. 대각화할 수 없는 사상에서는 고유공간들의 합이 공간 전체보다 작습니다. 고유공간을 일반화된 고유공간으로 넓히면, 특성다항식이 완전히 인수분해되기만 하면 언제나 공간 전체가 채워집니다. 완전히 인수분해되지 않으면 채워지지 않을 수 있습니다(반례).

## 증명

:::idea
$h = (X - \mu_1)^{m_1} \cdots (X - \mu_r)^{m_r}$이라 하면 케일리–해밀턴 정리에 의해 $h(T) = o$이고, 핵의 분해에 의해 $V$는 $K_j = \operatorname{Ker}(T - \mu_j i_V)^{m_j}$들의 일차독립인 합이다. $K_j \subseteq G_j$는 지수를 비교하면 되고, $G_j \subseteq K_j$는 $v \in G_j$의 분해 $v = \sum v_i$에 $(T - \mu_j i_V)^n$을 걸어 $i \ne j$인 조각이 $0_V$임을 보인다.
:::

:::hint
[[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 (4)와 (3)의 (iv)로 $p_T$에 대응하는 다항식이 $(-1)^n h$임을 적고, [[cayley-hamilton-theorem|케일리–해밀턴 정리]]의 (3)을 쓰세요.
:::

:::hint
$i \ne j$이면 $K_i \subseteq G_{\mu_i}(T)$이고, [[generalized-eigenspace|일반화된 고유공간]]의 (4)의 (ii)에 의해 $(T - \mu_j i_V)^n$은 $G_{\mu_i}(T)$ 위에서 단사입니다.
:::

:::proof
$h \in \mathbb{R}[X]$를 $j$번째 항이 $f_j = (X - \mu_j)^{m_j}$인 다항식의 열의 곱 $f_1 \cdots f_r = (X - \mu_1)^{m_1} \cdots (X - \mu_r)^{m_r}$로 둔다([[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (6)의 곱). 다항식에 대입하는 계산에는 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (4)의 (i), 곧 $\bigl((X - c)^k\bigr)(T) = (T - c\, i_V)^k$를 쓴다.

**$h(T) = o$.** [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 (4)에 의해 그 항목의 (3)의 (iv)는 $T$에 대해서도 성립하므로, $r$, $\mu$, $m$이 $p_T$의 완전 인수분해라는 것은 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T) = (-1)^n h$라는 것이다. $\mathbb{R}[X]$에서 $(-1)^n(-1)^n = 1$이므로 $h = (-1)^n \operatorname{ev}_{\mathbb{R}}^{-1}(p_T)$이고, 따라서 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T) \mid h$이다([[polynomial-ring|다항식환]]의 나누어떨어짐). [[cayley-hamilton-theorem|케일리–해밀턴 정리]]의 (3)에 의해 $h(T) = o$이다.

**핵의 분해.** $i \ne j$이면 $\mu_i \ne \mu_j$이므로 서로소인 다항식과 베주 항등식의 (5)에 의해 $f_i$와 $f_j$는 서로소이다. $K_j = \operatorname{Ker} f_j(T) = \operatorname{Ker}(T - \mu_j i_V)^{m_j}$로 두고 [[kernel-decomposition|서로소인 인수와 핵의 분해]]의 (3)을 쓰면, 부분공간들 $K_1, \dots, K_r$은 일차독립이고((i)), 각 $K_j$는 $T$-불변이며((ii)), $h(T) = (f_1 \cdots f_r)(T) = o$이므로 $V = K_1 + \cdots + K_r$이다((iii)). 또 같은 항목의 (1)에 의해 모든 $K_i$는 모든 $g \in \mathbb{R}[X]$에서 $g(T)$-불변이다.

**$K_j \subseteq G_j$.** [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 (2)의 (iii)에 의해 $T$에서 $\mu_j$의 대수적 중복도는 $m_j$이고, [[algebraic-multiplicity|고윳값의 대수적 중복도와 기하적 중복도]]의 (2)에 의해 $m_j \le n$이다. [[generalized-eigenspace|일반화된 고유공간]]의 (1)에 의해 모든 $0$ 이상인 정수 $k$에서 $\operatorname{Ker}(T - \mu_j i_V)^k \subseteq G_j$이므로 $K_j \subseteq G_j$이다. 같은 이유로 모든 $i$에서 $K_i \subseteq G_{\mu_i}(T)$이다.

**$G_j \subseteq K_j$.** $v \in G_j$라 하자. $V = K_1 + \cdots + K_r$이므로 모든 $i$에서 $v_i \in K_i$인 열로 $v = v_1 + \cdots + v_r$이다. $P = (T - \mu_j i_V)^n$으로 두면 $Pv = 0_V$이고, [[linear-map|선형사상]]의 (T4)에 의해
$$
0_V = Pv = Pv_1 + \cdots + Pv_r
$$
이다. $P = \bigl((X - \mu_j)^n\bigr)(T)$이므로 앞 문단의 불변성에 의해 모든 $i$에서 $Pv_i \in K_i$이다. 부분공간들 $K_1, \dots, K_r$이 일차독립이므로([[independent-subspaces|일차독립인 부분공간들]]의 정의) 모든 $i$에서 $Pv_i = 0_V$이다. $i \ne j$라 하자. $v_i \in K_i \subseteq G_{\mu_i}(T)$이고, 일반화된 고유공간의 (4)의 (ii)를 $\lambda = \mu_j$, $\mu = \mu_i$, $k = n$에 쓰면 $P$를 $G_{\mu_i}(T)$로 제한한 사상은 동형사상이므로 [[injective-surjective-bijective|단사]]이다. $Pv_i = 0_V = P0_V$([[linear-map|선형사상]]의 (T1))이므로 $v_i = 0_V$이다. 따라서 $i \ne j$인 모든 $i$에서 $v_i = 0_V$이고, [[finite-sum-of-vectors|벡터의 유한 합]]의 (H7)에 의해 $v = v_j \in K_j$이다.

**(1).** 앞의 두 문단에서 $G_j = K_j = \operatorname{Ker}(T - \mu_j i_V)^{m_j}$이다. 완전히 인수분해되는 특성다항식의 (2)의 (ii)에 의해 $\mu_j$는 $T$의 고윳값이므로, 일반화된 고유공간의 (3)에 의해 $G_j \ne \{0_V\}$이다. $G_j$가 $T$-불변인 것은 일반화된 고유공간의 (2)이다.

**(2).** $G_j = K_j$이므로 핵의 분해에서 얻은 것이 그대로 (2)의 앞 문장이다. 뒤 문장은 합의 정의와 [[independent-subspaces|일차독립인 부분공간들]]의 (3)이다.

**(3).** 완전히 인수분해되는 특성다항식의 (2)의 (ii)에 의해 $T$의 고윳값은 정확히 $\mu_1, \dots, \mu_r$이므로 $\lambda$는 고윳값이 아니고, 일반화된 고유공간의 (3)에 의해 $G_\lambda(T) = \{0_V\}$이다.

**(4).** 일반화된 고유공간의 (5)의 (i)에 의해 $(T_j - \mu_j i_{G_j})^{m_j} = (T - \mu_j i_V)^{m_j}|_{G_j}$이고, (1)에 의해 $G_j = \operatorname{Ker}(T - \mu_j i_V)^{m_j}$이므로 이 사상은 $G_j$의 모든 벡터를 $0_V$로 보낸다. $m_j$는 자연수이고 $\operatorname{Ker}(T - \mu_j i_V)^{m_j} = G_j$이므로, 일반화된 고유공간의 (6)의 (ii)에 의해 깊이는 $m_j$ 이하이다.

**(5).** [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (7)에 의해 $p_{T_A} = p_A$이므로 $r$, $\mu$, $m$은 $p_{T_A}$의 완전 인수분해이다. $\mathbb{R}^n$은 $n$차원이다([[dimension|유한차원과 차원]]의 (4)). (1)–(3)을 $T_A$에 쓰고, [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (4)에 의해 $T_A - \mu_j i_{\mathbb{R}^n} = T_{A - \mu_j I_n}$이며 [[kernels-of-powers|거듭제곱의 핵과 상의 사슬]]의 (6)에 의해 $\operatorname{Ker}(T_{A - \mu_j I_n})^{m_j} = \{x : (A - \mu_j I_n)^{m_j} x = 0\}$이다. $G_\lambda(A) = G_\lambda(T_A)$는 일반화된 고유공간의 정의이다. $\blacksquare$
:::

## 예시와 반례

:::example[특성다항식이 (t − 2)²(5 − t) 인 3 × 3 행렬의 분해]
$$
M = \begin{pmatrix} 3 & 1 & 0 \\ -1 & 1 & 0 \\ 1 & 1 & 5 \end{pmatrix}
$$
는 오른쪽 위 블록이 영행렬인 블록 아래삼각행렬이므로([[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 $g = 2$, $h = 1$), 그 항목의 (5)에 의해 $p_M$은 왼쪽 위 블록 $\begin{pmatrix} 3 & 1 \\ -1 & 1 \end{pmatrix}$의 특성다항식과 $(5)$의 특성다항식의 곱입니다. [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]에 의해 앞의 것은 $t^2 - 4t + 4 = (t - 2)^2$이고 뒤의 것은 $5 - t$이므로 $p_M = (t - 2)^2 (5 - t) = (-1)^3 (t - 2)^2 (t - 5)$입니다. 곧 $r = 2$, $\mu = (2, 5)$, $m = (2, 1)$이 완전 인수분해입니다.

(1)에 의해 $G_2(M)$은 $(M - 2I_3)^2$의 핵입니다.
$$
\begin{aligned}
M - 2I_3 &= \begin{pmatrix} 1 & 1 & 0 \\ -1 & -1 & 0 \\ 1 & 1 & 3 \end{pmatrix}, \\
(M - 2I_3)^2 &= \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 3 & 3 & 9 \end{pmatrix}
\end{aligned}
$$
이므로 $G_2(M)$은 평면 $x_1 + x_2 + 3x_3 = 0$입니다. $G_5(M)$은 $M - 5I_3$의 핵이고, $M - 5I_3$의 첫 두 행 $(-2, 1, 0)$, $(-1, -4, 0)$에서 $x_1 = x_2 = 0$이 나오며 셋째 행 $(1, 1, 0)$은 그때 저절로 $0$이므로 $G_5(M) = \operatorname{span}(e_3)$입니다. 예컨대 $e_1 = (1, 0, 0)$은
$$
e_1 = \bigl(1, 0, -\tfrac{1}{3}\bigr) + \bigl(0, 0, \tfrac{1}{3}\bigr)
$$
로 나뉘고, 앞 조각은 $1 + 0 + 3 \cdot (-\tfrac{1}{3}) = 0$이므로 $G_2(M)$에, 뒤 조각은 $G_5(M)$에 듭니다. (2)에 의해 이렇게 나누는 방법은 이것뿐입니다.
:::

:::counterexample[특성다항식이 완전히 인수분해되지 않아 합이 ℝ³ 이 아닌 예]
[[eigenvalue-examples|고윳값이 없는 행렬과 대각화할 수 없는 행렬]]의 (1)의 $J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$를 왼쪽 위 블록으로 하는
$$
L = \begin{pmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$
을 생각합시다. 블록 삼각행렬의 행렬식의 (5)와 2 × 2 행렬의 특성다항식에 의해 $p_L = (t^2 + 1)(1 - t)$입니다. 모든 실수 $x$에서 $0 \le xx$이고 $0 < 1$이어서 $x^2 + 1 > 0$이므로([[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (ii), (iii)과 (2)의 (iv)) $p_L$의 실근은 $1$뿐이고, [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (1)에 의해 $L$의 고윳값은 $1$뿐입니다. $G_1(L)$을 구하면 $L - I_3$의 왼쪽 위 블록은 $J - I_2$이고
$$
(J - I_2)^3 = \begin{pmatrix} 2 & -2 \\ 2 & 2 \end{pmatrix}
$$
이므로, 블록 삼각행렬의 행렬식의 (1)의 (iii)(블록 대각행렬의 곱)에 의해 $(L - I_3)^3$은 왼쪽 위 블록이 이 행렬이고 나머지 성분이 $0$인 행렬입니다. $(L - I_3)^3 x = 0$이면 $2x_1 - 2x_2 = 0$이고 $2x_1 + 2x_2 = 0$이어서 $x_1 = x_2 = 0$이고, $x_3$은 아무 실수여도 되므로 $G_1(L) = \operatorname{span}(e_3)$입니다. 다른 실수 $\lambda$에서는 [[generalized-eigenspace|일반화된 고유공간]]의 (3)에 의해 $G_\lambda(L) = \{0\}$입니다. 따라서 고윳값에 대한 일반화된 고유공간을 모두 더해도 $\operatorname{span}(e_3)$이고, $\mathbb{R}^3$이 되지 않습니다. $L$의 특성다항식은 완전히 인수분해되지 않습니다. 완전히 인수분해되었다면 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 (2)의 (ii)에 의해 그 완전 인수분해의 $\mu$는 고윳값 $1$ 하나뿐인 열이고, (2)의 (i)에 의해 $m_1 = 3$이어서 $p_L = -(t - 1)^3$이어야 합니다. 그런데 $x = -1$에서 $p_L(-1) = 2 \cdot 2 = 4$이고 $-(-1 - 1)^3 = 8$이므로 두 함수는 다릅니다.
:::

## 확인 질문

:::check[r = 1, 곧 p_T = (−1)ⁿ(t − μ)ⁿ 이면 분해는 어떻게 되는가?]
(2)에 의해 $V = G_\mu(T)$이고, (1)에 의해 $G_\mu(T) = \operatorname{Ker}(T - \mu\, i_V)^n$이므로 $(T - \mu\, i_V)^n$은 영사상입니다. 분해는 조각이 하나뿐이고, 모든 벡터가 $\mu$에 속하는 일반화된 고유벡터이거나 $0_V$입니다.
:::

:::check[v 가 μ_k 에 속하는 T 의 고유벡터이면 (2)의 표현 v = v₁ + ⋯ + v_r 은 무엇인가?]
$v \in \operatorname{Ker}(T - \mu_k i_V) \subseteq G_k$이므로, $k$번째 조각이 $v$이고 나머지가 모두 $0_V$인 열이 표현입니다([[finite-sum-of-vectors|벡터의 유한 합]]의 (H7)). (2)에 의해 표현은 이것뿐이므로 $v_k = v$이고 $i \ne k$이면 $v_i = 0_V$입니다.
:::

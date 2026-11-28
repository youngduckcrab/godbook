---
title: 일반화된 고유공간의 차원
title_en: Dimension of a Generalized Eigenspace
aliases: [대수적 중복도의 기하적 의미, 일반화된 고유공간의 차원과 대수적 중복도, geometric meaning of algebraic multiplicity]
kind: theorem
field: linear-algebra
msc: ["15A18"]
level: undergrad
summary: 특성다항식이 완전히 인수분해되는 선형사상 T 의 불변 부분공간으로 제한한 사상의 특성다항식도 같은 일차식들로 완전히 인수분해되고, 그 지수는 제한한 사상에서의 대수적 중복도이다. 이것으로 고윳값 μ 에 대한 일반화된 고유공간의 차원이 T 에서 μ 의 대수적 중복도와 같고, T 를 그 공간으로 제한한 사상의 특성다항식이 (−1)ᵐ(t − μ)ᵐ 이라는 것을 얻는다.
requires: [function, prime-number, well-ordering-principle, mathematical-induction, vector-space, subspace, finite-sum-of-vectors, linear-map, linear-maps-form-a-vector-space, dimension, dimension-of-subspace, independent-subspaces, eigenvalue-and-eigenvector, invariant-subspaces-of-self-adjoint-map, matrix, matrix-vector-product, matrix-product, characteristic-polynomial, eigenvalue-iff-root, polynomial-function, product-of-polynomial-functions, multiplicity-of-a-root, algebraic-multiplicity, split-characteristic-polynomial, ring, field, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, polynomials-and-polynomial-functions, coprime-polynomials-and-bezout, characteristic-polynomial-as-polynomial, consequences-of-cayley-hamilton, block-triangular-determinant, matrix-of-map-with-invariant-subspace, generalized-eigenspace, generalized-eigenspace-decomposition, characteristic-polynomial-of-triangular, diagonalizable, diagonalizable-iff-split-and-multiplicities, order-properties-of-reals, eigenvalue-examples, matrix-in-bases]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 3.3 Geometric meaning of algebraic multiplicity 의 Proposition 3.8 과 그 증명, p.264; 9장 3.2 의 Remark 3.5, p.262; 4장 1.4 Complex vs real spaces, p.102"
    checked: original
    note: "출처 Proposition 3.8(p.264)은 고윳값의 대수적 중복도가 그 일반화된 고유공간의 차원과 같다고 진술한다. 출처의 증명은 일반화된 고유공간의 기저를 이어 붙여 블록 대각 꼴을 만들고(Remark 3.5, p.262), 유한차원 공간 위의 사상은 중복도를 세어 정확히 dim V 개의 고윳값을 가진다는 것과 각 블록을 위삼각으로 하는 기저를 골라 det(A − λI) 를 곱하는 것으로 마친다. 이 둘은 복소수에 기댄다. 이 항목은 출처를 따르지 않고, (1)의 불변 부분공간의 특성다항식이 완전히 인수분해된다는 것(베주 항등식의 (6)의 모닉 약수)과 불변 부분공간 여럿의 직합에서 대수적 중복도가 더해진다는 것(matrix-of-map-with-invariant-subspace 의 (6))으로 증명한다. 출처의 증명은 A_k = N_k − λ_kI 라고 적는데 A_k = N_k + λ_kI 이어야 한다(p.264 의 그림으로 확인했다). 출처는 스칼라를 복소수로 둘 수 있게 하고, 이 항목은 특성다항식이 완전히 인수분해되는 실수 스칼라의 사상에 대하여 진술한다. 반례 '특성다항식이 완전히 인수분해되지 않는 사상의 불변 부분공간의 예'에서 E 위의 사상의 행렬 J 는 출처 4장 1.4(p.102)가 실고윳값이 없는 선형변환의 예로 드는 회전 R_α 의 α = π/2 인 경우이다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV.2 Jordan Canonical Form 의 예 ex:FirstJordForm, src/jc/jc4.tex:3024–3147; 예 ThirdJordanForm, src/jc/jc4.tex:3258–3375"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. 예 ex:FirstJordForm(jc4.tex:3024–3147)은 특성다항식 (x − 2)²(x − 6) 의 행렬에서 차원 2 인 N_∞(t − 2) 를 계산하고, x − 6 의 지수가 1 이므로 t − 6 을 N_∞(t − 6) 으로 제한한 것의 멱영지수가 1 이라고 적는다. 이 계산은 (2)와 같은 내용을 한 행렬에서 보인다. 예 ThirdJordanForm(jc4.tex:3258–3375)은 특성다항식이 (x − 3)³(x + 1)² 인 5 × 5 행렬에서 두 고윳값마다 거듭제곱의 핵을 표로 계산한다. 예시 '특성다항식이 (t − 1)³(3 − t) 인 4 × 4 행렬'은 이 두 예와 같은 발상이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(분해의 G_j ⊆ K_j 단계 통독 — 조각마다 (T − μ_j)ⁿ 이 0 이고 다른 조각 위에서 동형, λ 가 고윳값이 아닐 때와 dim V = 0 의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$V$가 [[dimension|유한차원]] [[vector-space|벡터공간]]이고 $\dim V = n \ge 1$이며 $T \in L(V, V)$([[linear-maps-form-a-vector-space|선형사상의 공간]])라 하자. 특성다항식 $p_T$와 차원이 $1$ 이상인 공간 위의 사상의 특성다항식은 [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 것이고, 완전히 인수분해된다와 완전 인수분해는 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]], 대수적 중복도와 기하적 중복도는 [[algebraic-multiplicity|고윳값의 대수적 중복도와 기하적 중복도]], 함수의 열의 곱과 거듭제곱은 [[product-of-polynomial-functions|다항함수의 곱]]의 것이다. $T$-불변 부분공간과 제한한 사상 $T|_E$는 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 정의의 것이고, $V$의 부분공간은 [[subspace|(P1)]]의 제한한 연산으로 벡터공간으로 본다. 일반화된 고유공간 $G_\lambda(T)$는 [[generalized-eigenspace|일반화된 고유공간]]의 것이다.

$p_T$가 완전히 인수분해되고 $r$, $\mu$, $m$이 그 완전 인수분해라 하자. 곧
$$
p_T = (-1)^n (t - \mu_1)^{m_1} \cdots (t - \mu_r)^{m_r}
$$
이고 $\mu_1, \dots, \mu_r$은 서로 다른 실수, $m_1, \dots, m_r$은 자연수이다.

1. (불변 부분공간의 특성다항식) $E$가 $T$-불변 부분공간이고 $\dim E = g \ge 1$이라 하자.
   - (i) 모든 $j \in \{1, \dots, r\}$에서 $0 \le k_j \le m_j$인 정수의 열 $k_1, \dots, k_r$이 있어
     $$
     \begin{aligned}
     p_{T|_E} &= (-1)^g (t - \mu_1)^{k_1} \\
     &\qquad \cdots (t - \mu_r)^{k_r}
     \end{aligned}
     $$
     이다. 이 열에서 $k_j$는 $T|_E$에서 $\mu_j$의 대수적 중복도이고(따라서 열 $k$는 하나뿐이다), $k_1 + \cdots + k_r = g$이다.
   - (ii) $p_{T|_E}$는 완전히 인수분해된다. $T|_E$의 고윳값은 모두 $\mu_1, \dots, \mu_r$ 가운데 있다.
2. (차원과 대수적 중복도) 모든 $j$에서 $\dim G_{\mu_j}(T) = m_j$이다. 일반적으로 모든 실수 $\lambda$에서 $\dim G_\lambda(T)$는 $T$에서 $\lambda$의 대수적 중복도와 같다. 따라서 $\dim G_{\mu_1}(T) + \cdots + \dim G_{\mu_r}(T) = n$이다.
3. (제한한 사상의 특성다항식) $T_j = T|_{G_{\mu_j}(T)}$라 하면
   $$
   p_{T_j} = (-1)^{m_j} (t - \mu_j)^{m_j}
   $$
   이다. 곧 $T_j$는 완전히 인수분해되고, 그 고윳값은 $\mu_j$ 하나이며 $T_j$에서 $\mu_j$의 대수적 중복도는 $m_j$이다.
4. (행렬) $n$이 자연수이고 $A$가 $n \times n$ [[matrix|행렬]]이며 $p_A$가 완전히 인수분해되면, 모든 실수 $\lambda$에서 $\dim G_\lambda(A)$는 $A$에서 $\lambda$의 대수적 중복도와 같다.
:::

:::english
Let $V$ be a finite-dimensional vector space with $\dim V = n \ge 1$ and let $T \in L(V, V)$. The characteristic polynomial $p_T$, and that of a map on a space of dimension at least $1$, are those of the entry on eigenvalues and roots of the characteristic polynomial; "splits" and "factorization" are those of the entry on split characteristic polynomials; algebraic and geometric multiplicities are those of the corresponding entry; products and powers of sequences of functions are those of the entry on products of polynomial functions. $T$-invariant subspaces and restrictions $T|_E$ are as defined in the entry on invariant subspaces of self-adjoint maps, and subspaces of $V$ are vector spaces with the restricted operations of (P1). Generalized eigenspaces $G_\lambda(T)$ are those of the entry on generalized eigenspaces.

Suppose $p_T$ splits and $r$, $\mu$, $m$ is its factorization; that is,
$$
p_T = (-1)^n (t - \mu_1)^{m_1} \cdots (t - \mu_r)^{m_r}
$$
with distinct real numbers $\mu_1, \dots, \mu_r$ and positive integers $m_1, \dots, m_r$.

1. (Characteristic polynomials of invariant subspaces) Let $E$ be a $T$-invariant subspace with $\dim E = g \ge 1$.
   - (i) There is a sequence of integers $k_1, \dots, k_r$ with $0 \le k_j \le m_j$ for every $j \in \{1, \dots, r\}$ such that
     $$
     \begin{aligned}
     p_{T|_E} &= (-1)^g (t - \mu_1)^{k_1} \\
     &\qquad \cdots (t - \mu_r)^{k_r}
     \end{aligned}.
     $$
     In this sequence $k_j$ is the algebraic multiplicity of $\mu_j$ in $T|_E$ (so the sequence $k$ is unique), and $k_1 + \cdots + k_r = g$.
   - (ii) $p_{T|_E}$ splits. Every eigenvalue of $T|_E$ is among $\mu_1, \dots, \mu_r$.
2. (Dimension and algebraic multiplicity) For every $j$, $\dim G_{\mu_j}(T) = m_j$. More generally, for every real $\lambda$, $\dim G_\lambda(T)$ equals the algebraic multiplicity of $\lambda$ in $T$. Hence $\dim G_{\mu_1}(T) + \cdots + \dim G_{\mu_r}(T) = n$.
3. (Characteristic polynomials of the restrictions) If $T_j = T|_{G_{\mu_j}(T)}$, then
   $$
   p_{T_j} = (-1)^{m_j} (t - \mu_j)^{m_j}.
   $$
   That is, $T_j$ splits, its only eigenvalue is $\mu_j$, and the algebraic multiplicity of $\mu_j$ in $T_j$ is $m_j$.
4. (Matrices) If $n$ is a positive integer, $A$ is an $n \times n$ matrix and $p_A$ splits, then for every real $\lambda$, $\dim G_\lambda(A)$ equals the algebraic multiplicity of $\lambda$ in $A$.
:::

## 직관

대수적 중복도는 특성다항식에서 $(t - \mu)$가 몇 번 곱해졌는지를 세는 수로 정의되었습니다. 이 항목은 특성다항식이 완전히 인수분해되면 그것이 공간 안의 수, 곧 $\mu$에 대한 일반화된 고유공간의 차원과 같다는 것을 보입니다((2)). 기하적 중복도(고유공간의 차원)는 대수적 중복도보다 작을 수 있는데, 그때 모자란 차원은 고유공간 밖의 일반화된 고유벡터가 채운다고 말할 수 있습니다.

증명의 줄기는 두 가지입니다. 첫째, 불변 부분공간의 특성다항식은 $p_T$를 나누므로, $p_T$가 일차식들의 곱이면 그 약수도 같은 일차식들의 곱입니다((1)). 둘째, $T$를 $G_{\mu_j}(T)$로 제한한 사상은 고윳값이 $\mu_j$뿐이므로 그 특성다항식에는 $(t - \mu_j)$만 남고((3)), 공간이 일반화된 고유공간들의 직합이므로 대수적 중복도는 조각마다 더해집니다. $\mu_j$가 고윳값인 조각은 $G_{\mu_j}(T)$ 하나뿐이므로 그 조각의 차원이 곧 $m_j$입니다.

이것은 상자의 구슬을 색깔별 칸에 나눠 담을 때 각 칸의 크기가 정해져 있다는 것에 비유할 수 있습니다. 비유의 "칸의 크기"가 일반화된 고유공간의 차원이고, "특성다항식에 적힌 지수"와 같다는 것이 (2)입니다.

## 증명

:::idea
불변 부분공간 $E$의 특성다항식은 $p_T$의 인수이므로, 대응하는 다항식을 모닉으로 고친 것이 $(X - \mu_1)^{m_1} \cdots (X - \mu_r)^{m_r}$을 나누고, 베주 항등식 항목의 모닉 약수의 꼴로 쓰인다. 이것을 $E = G_{\mu_j}(T)$에 쓰면 고윳값이 $\mu_j$뿐이라는 것에서 $p_{T_j} = (-1)^{d}(t - \mu_j)^{d}$($d = \dim G_{\mu_j}(T)$)가 나오고, 직합에서 대수적 중복도를 더하면 $d = m_j$이다.
:::

:::hint
[[matrix-of-map-with-invariant-subspace|불변 부분공간에 맞춘 기저와 블록 꼴]]의 (4)의 (iii)으로 $p_T = p_{T|_E}\, q$를 쓰고, [[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]의 (1)의 (ii)로 양변을 $\mathbb{R}[X]$로 옮기세요. 모닉 약수의 꼴은 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (6)의 (i)에 있습니다.
:::

:::hint
(2)에서는 [[matrix-of-map-with-invariant-subspace|불변 부분공간에 맞춘 기저와 블록 꼴]]의 (6)을 [[generalized-eigenspace-decomposition|일반화된 고유공간 분해]]의 $G_1, \dots, G_r$에 씁니다. $i \ne j$이면 $\mu_j$는 $T|_{G_{\mu_i}(T)}$의 고윳값이 아닙니다.
:::

:::proof
[[characteristic-polynomial-as-polynomial|다항식으로 옮긴 특성다항식]]을 "옮긴 특성다항식"으로 줄여 쓰고, 다항함수 $u$에 대응하는 다항식을 $\operatorname{ev}_{\mathbb{R}}^{-1}(u)$로 쓴다. $h = (X - \mu_1)^{m_1} \cdots (X - \mu_r)^{m_r}$로 두면, 옮긴 특성다항식의 (4)에 의해 그 항목의 (3)의 (iv)가 $T$에 대해서도 성립하므로 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_T) = (-1)^n h$이다.

**(1)의 (i).** [[matrix-of-map-with-invariant-subspace|불변 부분공간에 맞춘 기저와 블록 꼴]]의 (4)의 (iii)에 의해 $p_T = p_{T|_E}\, q$인 다항함수 $q$가 있다. 옮긴 특성다항식의 (1)의 (ii)에 의해
$$
(-1)^n h = \operatorname{ev}_{\mathbb{R}}^{-1}(p_{T|_E})\, \operatorname{ev}_{\mathbb{R}}^{-1}(q)
$$
이다. $T|_E$는 차원 $g \ge 1$인 공간 $E$ 위의 선형사상이므로(같은 정의의 (2)), 옮긴 특성다항식의 (4)에 의해 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_{T|_E})$는 차수가 $g$이고 최고차계수가 $(-1)^g$이다. $u = (-1)^g \operatorname{ev}_{\mathbb{R}}^{-1}(p_{T|_E})$로 두자. 상수 다항식 $(-1)^g$는 차수가 $0$이고 최고차계수가 $\mathbb{R}$의 가역원 $(-1)^g$이므로, [[degree-of-a-polynomial|다항식의 차수]]의 (5)에 의해 $u$는 차수가 $g$이고 최고차계수가 $(-1)^g (-1)^g = 1$인 모닉 다항식이다. 환 $\mathbb{R}[X]$에서 $(-1)^g(-1)^g = 1$, $(-1)^n(-1)^n = 1$이므로
$$
h = (-1)^n (-1)^g\, u\, \operatorname{ev}_{\mathbb{R}}^{-1}(q)
$$
이고, 따라서 $u \mid h$이다. [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (6)의 (i)을 $c = 1$에 쓰면 모든 $j$에서 $0 \le k_j \le m_j$인 정수의 열 $k$가 있어 $u = (X - \mu_1)^{k_1} \cdots (X - \mu_r)^{k_r}$이다. 따라서 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_{T|_E}) = (-1)^g u = (-1)^g (X - \mu_1)^{k_1} \cdots (X - \mu_r)^{k_r}$이다. 옮긴 특성다항식의 (1)의 (iii)에 의해 다항함수 $(-1)^g (t - \mu_1)^{k_1} \cdots (t - \mu_r)^{k_r}$에 대응하는 다항식도 이것이고, 같은 항목의 (1)의 (i)에 의해 $\operatorname{ev}_{\mathbb{R}}^{-1}$는 단사이므로 $p_{T|_E} = (-1)^g (t - \mu_1)^{k_1} \cdots (t - \mu_r)^{k_r}$이다.

$(-1)^g \ne 0$이므로 [[multiplicity-of-a-root|근의 중복도]]의 (5)의 (i)에 의해 $p_{T|_E}$에서 $\mu_j$의 중복도, 곧 $T|_E$에서 $\mu_j$의 대수적 중복도는 $k_j$이고, 같은 항목의 (5)의 (iii)과 [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (6)에 의해 $k_1 + \cdots + k_r = \deg p_{T|_E} = g$이다.

**(1)의 (ii).** 먼저 다음을 $r$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. "$0$ 이상인 정수 $r$, 실수의 열 $\mu_1, \dots, \mu_r$, $0$ 이상인 정수의 열 $k_1, \dots, k_r$에 대하여, $K = k_1 + \cdots + k_r$이라 하면 길이 $K$인 실수의 열 $c_1, \dots, c_K$가 있어 $\mathbb{R}[X]$에서 $(X - \mu_1)^{k_1} \cdots (X - \mu_r)^{k_r} = (X - c_1) \cdots (X - c_K)$이다." 이것을 (가)라 부른다. $r = 0$이면 $K = 0$이고 양쪽이 빈 곱 $1$이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (1)). $r \ge 1$이고 길이 $r - 1$에서 (가)가 성립한다고 하자. 처음 $r - 1$개의 곱과 합을 각각 $P'$, $K'$이라 하면 귀납 가정에 의해 $P' = (X - c_1) \cdots (X - c_{K'})$인 열 $c$가 있다. 가환환의 유한 곱의 (2)에 의해 $(X - \mu_1)^{k_1} \cdots (X - \mu_r)^{k_r} = P' (X - \mu_r)^{k_r}$이고, 거듭제곱의 정의에 의해 $(X - \mu_r)^{k_r}$은 모든 항이 $X - \mu_r$인 길이 $k_r$인 열의 곱이다. 같은 항목의 (3)에 의해 이 둘의 곱은 열 $c$에 모든 항이 $\mu_r$인 길이 $k_r$인 열을 이어 붙인 길이 $K' + k_r$인 열 $c'$에 대한 $(X - c'_1) \cdots (X - c'_{K' + k_r})$이다. [[finite-sum-of-vectors|벡터의 유한 합]]의 합의 정의에 의해 $K' + k_r = K$이다. 따라서 길이 $r$에서 (가)가 성립한다.

(i)의 열 $k$에 (가)를 쓰면 $K = g \ge 1$이므로 $u = (X - c_1) \cdots (X - c_g)$인 실수의 열 $c$가 있다. 옮긴 특성다항식의 (2)에 의해 정수 $s \ge 1$, 서로 다른 실수의 열 $\nu_1, \dots, \nu_s$, 자연수의 열 $l_1, \dots, l_s$가 있어 $u = (X - \nu_1)^{l_1} \cdots (X - \nu_s)^{l_s}$이고, 따라서 $\operatorname{ev}_{\mathbb{R}}^{-1}(p_{T|_E}) = (-1)^g (X - \nu_1)^{l_1} \cdots (X - \nu_s)^{l_s}$이다. 옮긴 특성다항식의 (4)에 의해 그 항목의 (3)의 (iv)가 $T|_E$에 대해 성립하므로 $s$, $\nu$, $l$은 $p_{T|_E}$의 완전 인수분해이고, $p_{T|_E}$는 완전히 인수분해된다. $T|_E$의 고윳값은 [[invariant-subspaces-of-self-adjoint-map|자기수반사상의 고유벡터와 불변 부분공간]]의 (2)에 의해 $T$의 고윳값이고, [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 (2)의 (ii)에 의해 $T$의 고윳값은 정확히 $\mu_1, \dots, \mu_r$이다.

**(3).** $G_j = G_{\mu_j}(T)$, $d_j = \dim G_j$로 두자. [[generalized-eigenspace-decomposition|일반화된 고유공간 분해]]의 (1)에 의해 $G_j$는 $T$-불변이고 $G_j \ne \{0_V\}$이다. [[dimension-of-subspace|부분공간의 차원]]의 (1)에 의해 $G_j$는 유한차원이고, $d_j = 0$이면 [[dimension|유한차원과 차원]]의 (3)에 의해 $G_j = \{0_V\}$이므로 $d_j \ge 1$이다((Z5), (Z1)). (1)의 (ii)를 $E = G_j$에 쓰면 $T_j$는 완전히 인수분해된다. [[generalized-eigenspace|일반화된 고유공간]]의 (5)의 (iii)에 의해 $T_j$의 고윳값은 정확히 $\mu_j$ 하나이다. [[consequences-of-cayley-hamilton|케일리–해밀턴의 따름정리]]의 (3)의 (iii)(선형사상에서도 (i)이 성립한다는 것)을 차원 $d_j$인 공간 $G_j$ 위의 $T_j$에 쓰면 $p_{T_j} = (-1)^{d_j}(t - \mu_j)^{d_j}$이다. [[multiplicity-of-a-root|근의 중복도]]의 (4)에 의해 $T_j$에서 $\mu_j$의 대수적 중복도는 $d_j$이고, $\mu_j$와 다른 실수의 대수적 중복도는 $0$이다. 이 문단은 (2)를 쓰지 않는다. 아래 (2)에서 $d_j = m_j$임을 보이면 (3)의 식이 나온다.

**(2).** 일반화된 고유공간 분해의 (2)에 의해 부분공간들 $G_1, \dots, G_r$은 일차독립이고 그 합이 $V$이며, 각각 $T$-불변이고 차원이 $1$ 이상이다. 불변 부분공간에 맞춘 기저와 블록 꼴의 (6)에 의해, $T$에서 $\mu_j$의 대수적 중복도는 $i$번째 항이 $T|_{G_i}$에서 $\mu_j$의 대수적 중복도인 정수의 열의 합이다. $i \ne j$이면 (3)의 앞 부분을 $i$에 쓴 것에 의해 $T|_{G_i}$에서 $\mu_j$($\ne \mu_i$)의 대수적 중복도는 $0$이고, $i = j$이면 $d_j$이다. [[finite-sum-of-vectors|벡터의 유한 합]]의 (H7)(실수의 합)에 의해 그 합은 $d_j$이다. 한편 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 (2)의 (iii)에 의해 $T$에서 $\mu_j$의 대수적 중복도는 $m_j$이다. 따라서 $d_j = m_j$이다.

$\lambda$가 $\mu_1, \dots, \mu_r$ 가운데 어느 것과도 같지 않으면, 일반화된 고유공간 분해의 (3)에 의해 $G_\lambda(T) = \{0_V\}$이므로 그 차원은 $0$이고([[dimension|유한차원과 차원]]의 (3)), 완전히 인수분해되는 특성다항식의 (2)의 (ii)에 의해 $\lambda$는 고윳값이 아니므로 대수적 중복도도 $0$이다([[algebraic-multiplicity|고윳값의 대수적 중복도와 기하적 중복도]]의 (1)). 마지막 문장은 완전히 인수분해되는 특성다항식의 (2)의 (i) $m_1 + \cdots + m_r = n$이다.

**(4).** [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (7)에 의해 $p_{T_A} = p_A$이므로 $T_A$는 완전히 인수분해되고, $G_\lambda(A) = G_\lambda(T_A)$이며, 고윳값의 대수적 중복도와 기하적 중복도의 (6)의 (i)에 의해 $A$와 $T_A$에서 $\lambda$의 대수적 중복도는 같다. (2)를 $T_A$에 쓴다. $\blacksquare$
:::

## 예시와 반례

:::example[특성다항식이 (t − 1)³(3 − t) 인 4 × 4 행렬]
$$
P = \begin{pmatrix} 1 & 1 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 1 & 0 & 0 & 3 \end{pmatrix}
$$
은 오른쪽 위의 $3 \times 1$ 블록이 영행렬인 블록 아래삼각행렬이고, 왼쪽 위 $3 \times 3$ 블록은 대각성분이 모두 $1$인 위삼각행렬입니다. [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (5)와 [[characteristic-polynomial-of-triangular|삼각행렬의 특성다항식]]에 의해 $p_P = (1 - t)^3 (3 - t) = (-1)^4 (t - 1)^3 (t - 3)$입니다. 곧 $\mu = (1, 3)$, $m = (3, 1)$이 완전 인수분해이고, (2)에 의해 $\dim G_1(P) = 3$, $\dim G_3(P) = 1$이어야 합니다.

직접 계산하면
$$
\begin{aligned}
P - I_4 &= \begin{pmatrix} 0 & 1 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 1 & 0 & 0 & 2 \end{pmatrix}, \\
(P - I_4)^2 &= \begin{pmatrix} 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 2 & 1 & 0 & 4 \end{pmatrix}
\end{aligned}
$$
이고 $(P - I_4)^3$의 넷째 행은 $(4, 2, 0, 8)$, 나머지 행은 $0$입니다. 지수 $2$와 $3$의 핵은 모두 $2x_1 + x_2 + 4x_4 = 0$인 $3$차원 부분공간이고, [[generalized-eigenspace-decomposition|일반화된 고유공간 분해]]의 (1)에 의해 이것이 $G_1(P) = \{x : (P - I_4)^3 x = 0\}$입니다. 차원이 $3$이어서 (2)와 맞습니다. 한편 고유공간 $\{x : (P - I_4)x = 0\}$은 $x_2 = 0$, $x_1 + 2x_4 = 0$인 $2$차원 부분공간이어서, 기하적 중복도 $2$는 $\dim G_1(P) = 3$보다 작습니다. $G_3(P)$는 $P - 3I_4$의 핵이고, 첫 두 행에서 $x_2 = 0$, $x_1 = 0$, 셋째 행에서 $x_3 = 0$이 나오므로 $\operatorname{span}(e_4)$, 차원 $1$입니다.
:::

:::counterexample[특성다항식이 완전히 인수분해되지 않는 사상의 불변 부분공간의 예]
(1)은 $p_T$가 완전히 인수분해된다는 가정이 없으면 성립하지 않을 수 있습니다.
$$
K = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 0 & -1 \\ 0 & 1 & 0 \end{pmatrix}
$$
이면 $Ke_2 = e_3$, $Ke_3 = -e_2$이므로 $E = \operatorname{span}(e_2, e_3)$은 $T_K$-불변이고, 기저 $e_2, e_3$에 관한 $T_K|_E$의 행렬은 [[eigenvalue-examples|고윳값이 없는 행렬과 대각화할 수 없는 행렬]]의 (1)의 $J$입니다. 따라서 $p_{T_K|_E} = p_J = t^2 + 1$입니다([[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (5)). 모든 실수 $x$에서 $x^2 + 1 > 0$이므로([[order-properties-of-reals|실수의 순서의 성질]]의 (5)와 (2)의 (iv)) 이것은 실근이 없고, $T_K|_E$에는 고윳값이 없습니다. 완전히 인수분해되었다면 그 완전 인수분해의 $\mu_1$이 고윳값이어야 하므로([[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 (2)의 (ii)) $p_{T_K|_E}$는 완전히 인수분해되지 않습니다. 그래서 (1)의 (ii)에 의해 $p_K = p_{T_K}$도 완전히 인수분해되지 않습니다. 실제로 블록 삼각행렬의 행렬식의 (5)에 의해 $p_K = (2 - t)(t^2 + 1)$입니다.
:::

## 확인 질문

:::check[p_T = (−1)ⁿ(t − μ₁)^{m₁}⋯(t − μ_r)^{m_r} 이고 E 가 T 의 고유벡터 하나로 생성된 직선이면 (1)의 k 는 무엇인가?]
$E = \operatorname{span}(v)$이고 $v$가 $\mu_i$에 속하는 고유벡터라 하면 $T|_E = \mu_i\, i_E$이고 $\dim E = 1$이므로 $p_{T|_E} = \mu_i - t = (-1)^1 (t - \mu_i)$입니다. 따라서 $k_i = 1$이고 나머지 $k_j$는 모두 $0$입니다. 합은 $1 = g$입니다.
:::

:::check[T 가 대각화 가능이고 μ_j 의 기하적 중복도가 g_j 이면 dim G_{μ_j}(T) 는 무엇인가?]
대각화 가능이면 $p_T$가 완전히 인수분해되고 기하적 중복도가 대수적 중복도와 같습니다([[diagonalizable-iff-split-and-multiplicities|대각화 가능의 판정: 인수분해와 중복도]]). (2)에 의해 $\dim G_{\mu_j}(T) = m_j = g_j$입니다. 한편 고유공간은 $G_{\mu_j}(T)$에 포함되고 차원이 같으므로 두 공간은 같습니다([[dimension-of-subspace|부분공간의 차원]]의 (5)).
:::

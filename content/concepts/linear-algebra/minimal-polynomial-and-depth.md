---
title: 최소다항식의 지수와 깊이
title_en: Exponents of the Minimal Polynomial and Depths
aliases: [최소다항식과 일반화된 고유공간, 깊이와 최소다항식, minimal polynomial and depth of eigenvalues]
kind: theorem
field: linear-algebra
msc: ["15A18"]
level: undergrad
summary: 특성다항식이 서로 다른 μ_1, …, μ_r 로 완전히 인수분해되는 선형사상 T 의 최소다항식은 (X − μ_1)^{e_1} ⋯ (X − μ_r)^{e_r} 이고, 지수 e_j 는 고윳값 μ_j 의 깊이, 곧 T − μ_j i 의 거듭제곱의 핵이 일반화된 고유공간에 이르는 가장 작은 지수이다. T 를 일반화된 고유공간으로 제한한 사상의 최소다항식은 (X − μ_j)^{e_j} 이고, T 가 대각화 가능인 것은 정확히 특성다항식이 완전히 인수분해되고 모든 일반화된 고유공간이 고유공간과 같을 때이다.
requires: [function, prime-number, well-ordering-principle, vector-space, vector-space-basic-properties, subspace, linear-map, linear-maps-form-a-vector-space, kernel-and-range, injective-surjective-bijective, isomorphism, dimension, eigenvalue-and-eigenvector, eigenvalue-examples, invariant-subspaces-of-self-adjoint-map, diagonalizable, matrix, matrix-vector-product, matrix-product, minor-matrix, determinant, cofactor-expansion, characteristic-polynomial, characteristic-polynomial-2x2, eigenvalue-iff-root, polynomial-function, product-of-polynomial-functions, order-properties-of-reals, split-characteristic-polynomial, ring, finite-products-in-a-commutative-ring, polynomial-ring, coprime-polynomials-and-bezout, power-of-linear-map, polynomial-of-linear-map, minimal-polynomial-of-linear-map, roots-of-minimal-polynomial, block-triangular-determinant, kernel-decomposition, diagonalizable-iff-minimal-polynomial-has-distinct-roots, diagonalizable-iff-split-and-multiplicities, generalized-eigenspace, generalized-eigenspace-decomposition, dimension-of-generalized-eigenspace]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 3.2 Generalized eigenspaces 의 Definition(depth)과 성질 b), p.261; Theorem 3.4 의 증명의 Lemma 3.6, p.262; 4장 1.4 Complex vs real spaces, p.102"
    checked: original
    note: "출처는 깊이 d(λ) 를 정의하고(p.261) ((A − λI)|_{E_λ})^{d(λ)} = 0 이라 적는다(성질 b)). 출처 Lemma 3.6 의 첫째 증명(p.262)은 대수적 중복도 m_k 가 깊이 d_k 이상이라는 것을 'notice' 한다고만 적고 쓴다. 이 항목의 (2)는 그 부등식을 일반화된 고유공간의 차원(dimension-of-generalized-eigenspace 의 (2))으로 보인다. 출처의 이 장에서 최소다항식이라는 낱말은 쓰이지 않고, 이 항목은 이 사이트의 선형사상의 최소다항식(minimal-polynomial-of-linear-map)과 출처의 깊이를 잇는다. 출처는 스칼라를 복소수로 둘 수 있게 하고, 이 항목은 특성다항식이 완전히 인수분해되는 실수 스칼라의 사상에 대하여 진술한다. 반례 '깊이가 모두 1 이어도 대각화 가능이 아닌 3 × 3 행렬'의 J 블록은 출처 4장 1.4(p.102)가 실고윳값이 없는 선형변환의 예로 드는 회전 R_α 의 α = π/2 인 경우이다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV.1 Polynomials of Maps and Matrices 의 Theorem th:CayHam, src/jc/jc4.tex:344–358; IV.1 연습문제, src/jc/jc4.tex:617–652, 729–1101; IV.2 Jordan Canonical Form 의 예 SecJordanForm, src/jc/jc4.tex:3149–3256; IV.2 연습문제, src/jc/jc4.tex:4108–4133, 4429–4439"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. th:CayHam(jc4.tex:344–358)은 특성다항식이 k(x − λ_1)^{p_1} ⋯ (x − λ_z)^{p_z} 로 인수분해되면 최소다항식이 (x − λ_1)^{q_1} ⋯ (x − λ_z)^{q_z}, 1 ≤ q_i ≤ p_i 로 인수분해된다고 진술한다. 이 항목의 (1)은 그 지수 q_i 가 깊이라는 것이다. IV.2 의 연습문제(jc4.tex:4108–4133)의 풀이는 최소다항식에서 x − 2 의 거듭제곱 때문에 t − 2 의 사슬 기저의 가장 긴 사슬의 길이가 2 라고 적는데, 이것은 (1)이 말하는 지수와 깊이의 관계를 쓴 것이다. 예 SecJordanForm(jc4.tex:3149–3256)은 특성다항식이 (x − 2)²(x − 6) 이고 최소다항식이 (x − 2)(x − 6) 인 행렬을 계산한다. 연습문제(jc4.tex:4429–4439)는 행렬이 대각화 가능인 것이 정확히 최소다항식이 일차 인수만 가질 때임을 보이라 하며, (5)는 그 실수판을 깊이로 말한 것이다. 확인 질문 'dim V = 3, p_T = −(t − 4)²(t + 1) 이고 T 가 대각화 가능이 아니면 m_T 는 무엇인가?'는 IV.1 연습문제(jc4.tex:617–652, 주어진 특성다항식에 대해 가능한 최소다항식을 묻는 것)와 같은 발상이다. 예시 '고윳값이 2 하나이고 깊이가 2 인 3 × 3 행렬'에서 최소다항식을 구하는 것은 IV.1 연습문제(jc4.tex:729–1101, 주어진 행렬들의 최소다항식을 구하는 것)와 같은 종류의 계산이고, 그 (b)는 고윳값이 3 하나이고 최소다항식이 (x − 3)² 인 3 × 3 행렬이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(분해의 G_j ⊆ K_j 단계 통독 — 조각마다 (T − μ_j)ⁿ 이 0 이고 다른 조각 위에서 동형, λ 가 고윳값이 아닐 때와 dim V = 0 의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$V$가 [[dimension|유한차원]] [[vector-space|벡터공간]]이고 $\dim V = n \ge 1$이며 $T \in L(V, V)$([[linear-maps-form-a-vector-space|선형사상의 공간]])라 하자. 최소다항식 $m_T$, $m_A$는 [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 것이고, 일반화된 고유공간 $G_\lambda(T)$와 고윳값의 깊이는 [[generalized-eigenspace|일반화된 고유공간]]의 것이다. 특성다항식 $p_T$는 [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 것이고, 완전히 인수분해된다와 완전 인수분해는 [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 것이다. $f \in \mathbb{R}[X]$를 대입한 것 $f(T)$는 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 것이고, 서로 다른 실수의 열 $\mu_1, \dots, \mu_r$과 $0$ 이상인 정수의 열 $l_1, \dots, l_r$에 대한 곱 $(X - \mu_1)^{l_1} \cdots (X - \mu_r)^{l_r}$은 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (6)의 것이다. 대각화 가능은 [[diagonalizable|대각화 가능]]의 것이다.

(1)–(4)에서는 $p_T$가 완전히 인수분해되고 $r$, $\mu$, $m$이 그 완전 인수분해라 하자. [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 (2)의 (ii)에 의해 각 $\mu_j$는 $T$의 고윳값이므로, $T$에서 $\mu_j$의 깊이 $e_j$가 정해진다. $G_j = G_{\mu_j}(T)$, $T_j = T|_{G_j}$로 쓴다.

1. (최소다항식의 꼴)
   $$
   m_T = (X - \mu_1)^{e_1} \cdots (X - \mu_r)^{e_r}
   $$
   이다. 곧 [[roots-of-minimal-polynomial|최소다항식의 근과 고윳값]]의 (4)의 하나뿐인 열 $k_1, \dots, k_r$은 깊이의 열 $e_1, \dots, e_r$이다.
2. (지수의 범위) 모든 $j$에서 $1 \le e_j \le m_j$이다.
3. (제한한 사상의 최소다항식) 모든 $j$에서 $m_{T_j} = (X - \mu_j)^{e_j}$이다.
4. (대입하면 영사상이 되는 판정) $l_1, \dots, l_r$이 $0$ 이상인 정수의 열이고 $f = (X - \mu_1)^{l_1} \cdots (X - \mu_r)^{l_r}$이면, $f(T) = o$인 것은 정확히 모든 $j$에서 $l_j \ge e_j$일 때이다.
5. (대각화 가능) 이 문항은 $p_T$가 완전히 인수분해된다고 가정하지 않는다. 다음 세 조건은 서로 동치이다.
   - (i) $T$는 대각화 가능이다.
   - (ii) $p_T$가 완전히 인수분해되고, $T$의 모든 고윳값의 깊이가 $1$이다.
   - (iii) $p_T$가 완전히 인수분해되고, 모든 실수 $\lambda$에서 $G_\lambda(T) = \operatorname{Ker}(T - \lambda i_V)$이다.
6. (행렬) $n$이 자연수이고 $A$가 $n \times n$ [[matrix|행렬]]이면, (1)–(5)는 $T$를 $A$로, $V$를 $\mathbb{R}^n$으로, $o$를 영행렬로, $\operatorname{Ker}(T - \lambda i_V)$를 $\{x : (A - \lambda I_n)x = 0\}$으로 바꾸어 성립한다(제한한 사상 $T_j$는 $T_A$를 $G_{\mu_j}(A)$로 제한한 것이다).
:::

:::english
Let $V$ be a finite-dimensional vector space with $\dim V = n \ge 1$ and let $T \in L(V, V)$. Minimal polynomials $m_T$, $m_A$ are those of the entry on minimal polynomials of linear maps, and generalized eigenspaces $G_\lambda(T)$ and depths of eigenvalues are those of the entry on generalized eigenspaces. The characteristic polynomial $p_T$ is that of the entry on eigenvalues and roots of the characteristic polynomial, and "splits" and "factorization" are those of the entry on split characteristic polynomials. The evaluation $f(T)$ of $f \in \mathbb{R}[X]$ is that of the entry on polynomials of linear maps, and for a sequence of distinct reals $\mu_1, \dots, \mu_r$ and a sequence of nonnegative integers $l_1, \dots, l_r$ the product $(X - \mu_1)^{l_1} \cdots (X - \mu_r)^{l_r}$ is that of item (6) of the entry on coprime polynomials and Bézout's identity. Diagonalizability is that of the entry on diagonalizable matrices.

In (1)–(4), suppose $p_T$ splits and $r$, $\mu$, $m$ is its factorization. By item (2)(ii) of the entry on split characteristic polynomials each $\mu_j$ is an eigenvalue of $T$, so the depth $e_j$ of $\mu_j$ in $T$ is defined. Write $G_j = G_{\mu_j}(T)$ and $T_j = T|_{G_j}$.

1. (Form of the minimal polynomial)
   $$
   m_T = (X - \mu_1)^{e_1} \cdots (X - \mu_r)^{e_r}.
   $$
   That is, the unique sequence $k_1, \dots, k_r$ of item (4) of the entry on roots of the minimal polynomial is the sequence of depths $e_1, \dots, e_r$.
2. (Range of the exponents) For every $j$, $1 \le e_j \le m_j$.
3. (Minimal polynomials of the restrictions) For every $j$, $m_{T_j} = (X - \mu_j)^{e_j}$.
4. (When the evaluation is the zero map) If $l_1, \dots, l_r$ is a sequence of nonnegative integers and $f = (X - \mu_1)^{l_1} \cdots (X - \mu_r)^{l_r}$, then $f(T) = o$ exactly when $l_j \ge e_j$ for every $j$.
5. (Diagonalizability) This item does not assume that $p_T$ splits. The following three conditions are equivalent.
   - (i) $T$ is diagonalizable.
   - (ii) $p_T$ splits and every eigenvalue of $T$ has depth $1$.
   - (iii) $p_T$ splits and $G_\lambda(T) = \operatorname{Ker}(T - \lambda i_V)$ for every real $\lambda$.
6. (Matrices) If $n$ is a positive integer and $A$ is an $n \times n$ matrix, then (1)–(5) hold with $T$ replaced by $A$, $V$ by $\mathbb{R}^n$, $o$ by the zero matrix, and $\operatorname{Ker}(T - \lambda i_V)$ by $\{x : (A - \lambda I_n)x = 0\}$ (the restriction $T_j$ being the restriction of $T_A$ to $G_{\mu_j}(A)$).
:::

## 직관

[[roots-of-minimal-polynomial|최소다항식의 근과 고윳값]]은 특성다항식이 완전히 인수분해되면 최소다항식이 같은 일차식들의 거듭제곱의 곱이고 지수가 $1$ 이상 $m_j$ 이하라는 것까지 말합니다. 이 항목은 그 지수가 무엇인지를 공간 안에서 읽습니다. $(X - \mu_j)^{l}$을 대입한 것이 $G_j$ 위에서 영사상이 되려면 $l$이 깊이 $e_j$ 이상이어야 하고, 다른 인수 $(X - \mu_i)^{l_i}$($i \ne j$)는 $G_j$ 위에서 되돌릴 수 있는 사상이라 아무것도 지우지 못합니다. 그래서 최소다항식의 $(X - \mu_j)$ 지수는 정확히 $e_j$입니다((1), (4)).

여러 개의 자물쇠가 달린 문에 비유할 수 있습니다. 칸 $G_j$마다 자물쇠가 하나씩 있고, 칸 $G_j$의 자물쇠는 열쇠 $T - \mu_j i_V$를 $e_j$번 돌려야 열립니다. 다른 칸의 열쇠는 이 자물쇠를 돌리지 못합니다. 모든 칸을 여는 가장 짧은 열쇠 꾸러미가 최소다항식입니다. 비유의 "다른 칸의 열쇠가 돌리지 못한다"가 [[generalized-eigenspace|일반화된 고유공간]]의 (4)의 동형사상이고, "$e_j$번 돌려야 열린다"가 깊이의 정의입니다.

대각화 가능은 모든 자물쇠가 한 번에 열리는 경우입니다. 곧 특성다항식이 완전히 인수분해되고 모든 깊이가 $1$, 다시 말해 모든 일반화된 고유공간이 고유공간과 같을 때입니다((5)). 특성다항식이 완전히 인수분해되지 않으면 깊이가 모두 $1$이어도 대각화 가능이 아닐 수 있습니다(반례).

## 증명

:::idea
$V$가 $T$-불변인 $G_1, \dots, G_r$의 합이므로 $f(T) = o$인 것은 정확히 모든 $j$에서 $f(T_j) = o$일 때이다. $f$를 $(X - \mu_j)^{l_j}$와 나머지 인수의 곱으로 나누면 나머지는 $G_j$ 위에서 동형사상이므로, $f(T_j) = o$인 것은 정확히 $(T_j - \mu_j i_{G_j})^{l_j} = o$, 곧 $l_j \ge e_j$일 때이다. 최소다항식은 이 꼴의 다항식 가운데 나누어떨어짐으로 가장 작은 것이다.
:::

:::hint
$f$의 곱에서 $j$번째 인수를 앞으로 빼내는 데는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (2), (3)과 곱의 교환법칙을 씁니다. 나머지 인수의 곱이 $(X - \mu_j)^n$과 서로소인 것은 [[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (3), (5)입니다.
:::

:::hint
(4)를 얻은 뒤 (1)에서는 $m_T(T) = o$와, $f = (X - \mu_1)^{e_1} \cdots (X - \mu_r)^{e_r}$에서 $f(T) = o$, 곧 $m_T \mid f$라는 것을 함께 씁니다.
:::

:::proof
[[generalized-eigenspace|일반화된 고유공간]]을 "일반화된 고유공간 항목"으로, [[generalized-eigenspace-decomposition|일반화된 고유공간 분해]]를 "분해"로 줄여 쓴다. 다항식에 대입하는 계산에는 [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 (3)의 (ii) $(fg)(R) = f(R) \circ g(R)$와 (4)의 (i) $\bigl((X - c)^k\bigr)(R) = (R - c\, i)^k$를 쓴다. 여기서 $R$는 $T$이든 $T_j$이든 된다.

**준비: 인수 하나 빼내기.** $R'$이 단위원을 갖는 가환환이고 $a_1, \dots, a_r$이 $R'$의 원소의 열이며 $j \in \{1, \dots, r\}$이라 하자. $b_1, \dots, b_{r-1}$을 $j$번째 항을 지운 열, 곧 처음 $j - 1$개 $a_1, \dots, a_{j-1}$에 $a_{j+1}, \dots, a_r$을 이어 붙인 열이라 하면
$$
a_1 \cdots a_r = a_j\, (b_1 \cdots b_{r-1})
$$
이다. 이것을 (가)라 부른다. 실제로 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (3)에 의해 $a_1 \cdots a_r = (a_1 \cdots a_j)(a_{j+1} \cdots a_r)$이고, 같은 항목의 (2)에 의해 $a_1 \cdots a_j = (a_1 \cdots a_{j-1})\, a_j$이며, 곱의 결합·교환법칙으로 $a_j \bigl((a_1 \cdots a_{j-1})(a_{j+1} \cdots a_r)\bigr)$이 되고, 다시 (3)에 의해 괄호 안은 $b_1 \cdots b_{r-1}$이다.

**(4).** 분해의 (1), (2)에 의해 각 $G_j$는 $T$-불변이고 $G_j \ne \{0_V\}$이며 $V = G_1 + \cdots + G_r$이다. [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 (6)의 (ii)에 의해 $f(T) = o$인 것은 정확히 모든 $j$에서 $f(T_j)$가 $G_j$ 위의 영사상일 때이다. $j$를 하나 정하자.

(가)를 $\mathbb{R}[X]$에서 $a_i = (X - \mu_i)^{l_i}$에 쓰고, $j$번째 항을 지운 열의 곱을 $g$라 하면 $f = (X - \mu_j)^{l_j} g$이다. $g$는 $i \ne j$인 $(X - \mu_i)^{l_i}$들의 곱이고, $\mu_i \ne \mu_j$이므로 서로소인 다항식과 베주 항등식의 (5)에 의해 각 $(X - \mu_i)^{l_i}$는 $(X - \mu_j)^n$과 서로소이며, 같은 항목의 (3)과 (2)의 (i)에 의해 $(X - \mu_j)^n$과 $g$는 서로소이다. 같은 항목의 (1)로 $a(X - \mu_j)^n + bg = 1$인 $a$, $b$를 잡고 [[kernel-decomposition|서로소인 인수와 핵의 분해]]의 (2)의 (iv)를 $K = \operatorname{Ker}\bigl((X - \mu_j)^n\bigr)(T)$에 쓰면, $g(T|_K) : K \to K$는 동형사상이다. 일반화된 고유공간 항목의 (2)에 의해 $K = G_j$이므로 $g(T_j)$는 $G_j$ 위의 동형사상이다.

$f(T_j) = g(T_j) \circ (T_j - \mu_j i_{G_j})^{l_j}$이다. $g(T_j)$는 [[injective-surjective-bijective|단사]]이고 선형이므로, $w \in G_j$에서 $g(T_j)w = 0_V$인 것은 정확히 $w = 0_V$일 때이다([[linear-map|선형사상]]의 (T1)). 따라서 $f(T_j)$가 $G_j$ 위의 영사상인 것은 정확히 $(T_j - \mu_j i_{G_j})^{l_j}$가 $G_j$ 위의 영사상일 때이다. $l_j \ge 1$이면 일반화된 고유공간 항목의 (6)의 (ii)에 의해 이것은 정확히 $l_j \ge e_j$일 때이다. $l_j = 0$이면 $(T_j - \mu_j i_{G_j})^0 = i_{G_j}$이고 $G_j \ne \{0_V\}$이므로 영사상이 아니며, $e_j \ge 1$이므로 $l_j \ge e_j$도 거짓이다. 어느 경우에나 $f(T_j)$가 영사상인 것은 정확히 $l_j \ge e_j$일 때이고, 이것이 모든 $j$에서 성립하는 것이 $f(T) = o$와 동치이다.

**(1).** [[roots-of-minimal-polynomial|최소다항식의 근과 고윳값]]의 (4)에 의해 모든 $j$에서 $1 \le k_j \le m_j$인 하나뿐인 정수의 열 $k$로 $m_T = (X - \mu_1)^{k_1} \cdots (X - \mu_r)^{k_r}$이다. 최소다항식의 (3)의 (i)에 의해 $m_T(T) = o$이므로 (4)에 의해 모든 $j$에서 $k_j \ge e_j$이다. 거꾸로 $f = (X - \mu_1)^{e_1} \cdots (X - \mu_r)^{e_r}$이라 하면 (4)에 의해 $f(T) = o$이고, 최소다항식의 (3)의 (ii)에 의해 $m_T \mid f$이다. $m_T$는 모닉이므로 서로소인 다항식과 베주 항등식의 (6)의 (i)을 $c = 1$, $h = f$에 쓰면 모든 $j$에서 $0 \le k'_j \le e_j$인 열 $k'$로 $m_T = (X - \mu_1)^{k'_1} \cdots (X - \mu_r)^{k'_r}$이고, 같은 항목의 (6)의 (ii)에 의해 $k' = k$이다. 따라서 모든 $j$에서 $k_j \le e_j$이고, $k_j = e_j$이다([[well-ordering-principle|정렬 원리]]의 (L2)).

**(2).** $e_j$는 자연수이므로 $e_j \ge 1$이다([[prime-number|소수]]의 (Z1)). 일반화된 고유공간 항목의 (6)의 (i)에 의해 $e_j \le \dim G_j$이고, [[dimension-of-generalized-eigenspace|일반화된 고유공간의 차원]]의 (2)에 의해 $\dim G_j = m_j$이다.

**(3).** $T_j$는 유한차원 공간 $G_j$ 위의 선형사상이므로(최소다항식의 (6)의 (i)) $m_{T_j}$가 정해진다. $h_j = (X - \mu_j)^{e_j}$로 두면 $h_j(T_j) = (T_j - \mu_j i_{G_j})^{e_j}$는 일반화된 고유공간 항목의 (6)의 (ii)에 의해 영사상이므로 $m_{T_j} \mid h_j$이다. 서로소인 다항식과 베주 항등식의 (6)의 (i)을 길이 $1$인 열 $\mu_j$와 $c = 1$에 쓰면(길이 $1$인 열의 곱은 그 항이다, 가환환의 유한 곱의 (1)) 어떤 정수 $0 \le k \le e_j$로 $m_{T_j} = (X - \mu_j)^k$이다. $m_{T_j}(T_j) = (T_j - \mu_j i_{G_j})^k$가 영사상이므로, (4)의 증명의 마지막 문단과 같은 이유로 $k \ge e_j$이다. 따라서 $k = e_j$이다.

**(5).** (i)과 (ii): [[diagonalizable-iff-minimal-polynomial-has-distinct-roots|대각화 가능과 최소다항식]]의 (3)에 의해 $T$가 대각화 가능인 것은 정확히 $p_T$가 완전히 인수분해되고 최소다항식의 근과 고윳값의 (4)의 열 $k$의 모든 항이 $1$일 때이다. $p_T$가 완전히 인수분해되면 (1)에 의해 그 열은 깊이의 열이고, 완전히 인수분해되는 특성다항식의 (2)의 (ii)에 의해 $\mu_1, \dots, \mu_r$은 $T$의 고윳값 전부이므로, 이 조건은 (ii)와 같다.

(ii)와 (iii): $p_T$가 완전히 인수분해된다고 하자. $\lambda$가 $T$의 고윳값이면 일반화된 고유공간 항목의 (6)의 (iv)에 의해 그 깊이가 $1$인 것은 정확히 $G_\lambda(T) = \operatorname{Ker}(T - \lambda i_V)$일 때이다. $\lambda$가 고윳값이 아니면 같은 항목의 (3)에 의해 $G_\lambda(T) = \{0_V\}$이고 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 (2)에 의해 $\operatorname{Ker}(T - \lambda i_V) = \{0_V\}$이므로, 이 실수에서는 등식이 늘 성립한다. 따라서 (ii)와 (iii)은 동치이다.

**(6).** 최소다항식의 (2)의 (iv)에 의해 $m_A = m_{T_A}$이고, [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (7)에 의해 $p_{T_A} = p_A$이며, 일반화된 고유공간과 깊이는 정의에 의해 $T_A$의 것이다. [[diagonalizable|대각화 가능]]의 (7)에 의해 $A$가 대각화 가능인 것은 정확히 $T_A$가 대각화 가능일 때이다. $\{x : (A - \lambda I_n)x = 0\} = \operatorname{Ker}(T_A - \lambda i_{\mathbb{R}^n})$은 고윳값과 고유벡터의 (4)이다. 나머지는 (1)–(5)를 $T_A$에 쓴 것이다. $\blacksquare$
:::

## 예시와 반례

:::example[고윳값이 2 하나이고 깊이가 2 인 3 × 3 행렬]
$$
Q = \begin{pmatrix} 3 & 1 & -1 \\ 0 & 2 & 0 \\ 1 & 1 & 1 \end{pmatrix}
$$
에서 $Q - xI_3$의 둘째 행은 $(0,\ 2 - x,\ 0)$이므로, [[cofactor-expansion|여인수 전개]]의 (2)(행 전개)와 [[characteristic-polynomial-2x2|2 × 2 행렬의 특성다항식]]의 (1)의 $2 \times 2$ 행렬식의 식에 의해 모든 실수 $x$에서 $p_Q(x) = (2 - x)\bigl((3 - x)(1 - x) + 1\bigr) = (2 - x)(x - 2)^2$입니다. 따라서 $p_Q = (-1)^3 (t - 2)^3$이고, $r = 1$, $\mu_1 = 2$, $m_1 = 3$이 완전 인수분해입니다.
$$
Q - 2I_3 = \begin{pmatrix} 1 & 1 & -1 \\ 0 & 0 & 0 \\ 1 & 1 & -1 \end{pmatrix}
$$
이고, 첫째 행 $(1, 1, -1)$과 첫째 열 $(1, 0, 1)$의 곱은 $1 + 0 - 1 = 0$, 셋째 열 $(-1, 0, -1)$과의 곱은 $-1 + 0 + 1 = 0$이어서 $(Q - 2I_3)^2$은 영행렬입니다. $\{x : (Q - 2I_3)x = 0\}$은 평면 $x_1 + x_2 - x_3 = 0$이므로 $\mathbb{R}^3$이 아니고, $\{x : (Q - 2I_3)^2 x = 0\} = \mathbb{R}^3 = G_2(Q)$입니다. 따라서 깊이는 $2$이고, (1)에 의해 $m_Q = (X - 2)^2$입니다. 최소다항식의 지수 $2$는 대수적 중복도 $3$보다 작고, (5)에 의해 $Q$는 대각화 가능이 아닙니다.
:::

:::counterexample[깊이가 모두 1 이어도 대각화 가능이 아닌 3 × 3 행렬]
(5)의 (ii)에서 "완전히 인수분해된다"를 빼면 거짓이 될 수 있습니다. [[eigenvalue-examples|고윳값이 없는 행렬과 대각화할 수 없는 행렬]]의 (1)의 $J$를 오른쪽 아래 블록으로 하는
$$
H = \begin{pmatrix} -1 & 0 & 0 \\ 0 & 0 & -1 \\ 0 & 1 & 0 \end{pmatrix}
$$
은 [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (5)에 의해 $p_H = (-1 - t)(t^2 + 1)$이고, 모든 실수 $x$에서 $x^2 + 1 > 0$이므로([[order-properties-of-reals|실수의 순서의 성질]]의 (5)와 (2)의 (iv)) 고윳값은 $-1$뿐입니다. $H + I_3$의 오른쪽 아래 블록 $J + I_2 = \begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}$의 세제곱은 $\begin{pmatrix} -2 & -2 \\ 2 & -2 \end{pmatrix}$이어서, $(H + I_3)^3 x = 0$이면 $-2x_2 - 2x_3 = 0$, $2x_2 - 2x_3 = 0$에서 $x_2 = x_3 = 0$이고 $G_{-1}(H) = \operatorname{span}((1, 0, 0))$입니다. $(H + I_3)x = (0,\ x_2 - x_3,\ x_2 + x_3)$이므로 고유공간도 $\operatorname{span}((1, 0, 0))$이고, 고윳값 $-1$의 깊이는 $1$입니다. 그런데 $H$는 대각화 가능이 아닙니다. 대각화 가능이면 [[diagonalizable-iff-split-and-multiplicities|대각화 가능의 판정: 인수분해와 중복도]]의 (1)에 의해 $p_H$가 완전히 인수분해되고, [[split-characteristic-polynomial|완전히 인수분해되는 특성다항식]]의 (2)의 (i), (ii)에 의해 고윳값이 $-1$뿐이므로 $p_H = -(t + 1)^3$이어야 합니다. 그러나 $x = 1$에서 $p_H(1) = (-2) \cdot 2 = -4$이고 $-(1 + 1)^3 = -8$입니다.
:::

## 확인 질문

:::check[p_T = (−1)ⁿ(t − μ)ⁿ 이고 (T − μ i_V)² = o 이지만 T ≠ μ i_V 이면 m_T 와 μ 의 깊이는 무엇인가?]
$f = (X - \mu)^2$에서 $f(T) = (T - \mu\, i_V)^2 = o$이므로 (4)에 의해 깊이 $e$는 $2$ 이하입니다. $e = 1$이었다면 (4)에 의해 $(X - \mu)(T) = T - \mu\, i_V = o$, 곧 $T = \mu\, i_V$가 되어 가정과 어긋납니다. 따라서 $e = 2$이고, (1)에 의해 $m_T = (X - \mu)^2$입니다.
:::

:::check[dim V = 3, p_T = −(t − 4)²(t + 1) 이고 T 가 대각화 가능이 아니면 m_T 는 무엇인가?]
(2)에 의해 $4$의 깊이는 $1$ 또는 $2$이고 $-1$의 깊이는 $1$입니다. $4$의 깊이도 $1$이면 (5)에 의해 $T$가 대각화 가능이 되므로, $4$의 깊이는 $2$입니다. (1)에 의해 $m_T = (X - 4)^2 (X + 1)$입니다.
:::

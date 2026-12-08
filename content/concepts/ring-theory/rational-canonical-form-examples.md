---
title: 유리 표준형의 예
title_en: Examples of the Rational Canonical Form
aliases: [유리 표준형의 계산 예, 불변 인자와 최소다항식의 계산 예, examples of the rational canonical form, rational canonical form examples]
kind: proposition
field: ring-theory
msc: ["15A21"]
level: undergrad
summary: 유리 표준형을 구체적인 행렬에서 구한다. ℚ 위의 두 조르당 행렬에서 기본 인자를 읽어 불변 인자로 모으고, 서로소인 인수는 한 동반행렬로 합쳐진다는 것을 본다. 아무 체 위의 2 × 2 행렬 K 가 C_{X²+1} 과 닮았다는 것과, ℤ₂ 위에서는 K 가 조르당 블록과도 닮았다는 것을 보이고, K 를 블록으로 갖는 실행렬이 유리 표준형은 있지만 조르당 행렬과는 닮지 않았다는 것을 보인다.
requires: [set, function, ring, field, integral-domain, ideal, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, divisibility-in-integral-domains, euclidean-domain, rational-numbers-field, ring-examples, order-properties-of-reals, integers-modulo-n, finite-integral-domain-is-a-field, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, matrix-in-bases-over-a-field, characteristic-polynomial-over-a-field, jordan-block-over-a-ring, polynomial-of-linear-map-over-a-field, companion-matrix, module, module-homomorphism, quotient-module, direct-sum-of-modules, structure-theorem-invariant-factor-form, uniqueness-of-invariant-factors-of-modules, elementary-divisors-of-modules, module-of-a-linear-map, similarity-and-isomorphism-of-modules, invariant-factors-and-minimal-polynomial, rational-canonical-form, rational-and-jordan-normal-forms]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Canonical Forms 장, Rational Canonical Form 절, Theorem 'Rational Canonical Form'(thm-rcf)의 증명, source/main.ptx:17882; Example 'Back to $\\Mat_{2\\times 2}(\\Q)$'(exe-back-to-mat_2times-2q), 17913–17927; Jordan Canonical Form 절, Example 'Finding JCF'(exe-finding-jcf), 18501–18523; Qualifying Exams 부록, January 2023 절, Problem 6, 23869–23901; January 2022 절, Problem 6, 24929–25014; January 2021 절, Problem 7 (*), 25971–25994; May 2018 절, Problem 6, 28310–28363; May 2016 절, Problem 7, 29512–29658; May 2017 절, Problem 5, 28735–28749; January 2015 절, Problem 7, 30277–30309"
    checked: original
    note: "(1)은 출처 Example 'Back to $\\Mat_{2\\times 2}(\\Q)$'(17913–17927)가 ℚ 위의 행렬 A(행이 (1, 1), (0, 1))에서 ℚ^2_A ≅ ℚ[x]/(x^2 − 2x + 1) 을 쓰고 유리 표준형을 동반행렬 하나 C(x^2 − 2x + 1) 로 읽는 것과 같은 발상을, 블록이 둘인 조르당 행렬에 쓴 것이다. 출처의 C(f) 는 기저 1, x, …, x^{deg f − 1} 에 관한 l_x 의 행렬(17882)이라 1 이 대각선 바로 아래에 오고, 17921 은 C(x^2 − 2x + 1) 을 행이 (0, −1), (1, 2) 인 행렬로 적는다. 이 사이트의 C_f 는 그 전치이다. 그래서 (3)의 K 는 출처의 뜻의 C(x^2 + 1) 이고, (3)은 그것이 이 사이트의 C_{X^2+1} 과 닮았다는 것을 Q 로 직접 보인다. (2)와 (4)에서 서로소인 두 몫을 하나로 모으는 계산은 출처 Example 'Finding JCF'(18501–18523)가 Sunzi Remainder Theorem 으로 ℚ[x]/(x^2 − 1) 을 ℚ[x]/(x − 1) ⊕ ℚ[x]/(x + 1) 로 나누는 것(18515–18517)을 거꾸로 하는 방향이다. 출처 부록 Qualifying Exams 의 May 2018 Problem 6(28310–28363)은 ℝ 위의 3 × 3 행렬의 특성다항식 −x(x + 1)^2 에서 불변 인자의 후보를 따진 뒤 최소다항식으로 불변 인자가 하나뿐임을 정해 유리 표준형 C(−x^3 − 2x^2 − x)(28348. 그 행렬은 마지막 열을 (0, 1, 2) 로 적는데 x^3 + 2x^2 + x 의 출처 꼴 동반행렬이면 (0, −1, −2) 이다)와 조르당 표준형 J_1(0) ⊕ J_2(−1)(28355–28356)을 구한다. (1)의 블록 J_1(−1), J_2(−1) 과 확인 질문 '(1)의 A₁에서 (1, 1) 성분을 1로 바꾼 행렬의 유리 표준형은 무엇인가?' 의 블록 J_1(1), J_2(−1) 은 그 조르당 행렬과 같은 꼴이고, 확인 질문은 서로소인 두 기본 인자가 불변 인자 하나로 모인다는 같은 결론을 기본 인자 꼴의 (1)로 얻는다. 같은 부록 January 2021 Problem 7 (*)(25971–25994)의 첫 물음은 ℚ[x]/(x^4 − 1) ⊕ ℚ[x]/x^2(x − 1) 에서 x 곱하기의 유리 표준형을 묻는데, 기본 인자로 나눈 뒤 불변 인자로 모으는 (2)와 같은 발상의 문제이다. 반례 '최소다항식, 특성다항식, 블록의 개수가 모두 같아도 닮지 않은 두 7 × 7 조르당 행렬' 은 같은 부록 January 2022 Problem 6(24929–25014)과 같은 발상이다. 그 문제는 3 × 3 행렬에서는 특성다항식과 최소다항식이 같으면 닮는다는 것을 보이게 하고, 4 × 4 에서는 그렇지 않다는 예로 불변 인자가 x^2, x^2 인 행렬과 x, x, x^2 인 행렬을 든다(24996–25004). January 2023 Problem 6(23869–23901)도 불변 인자가 (x − 2)^2, (x − 2)^2 인 행렬과 x − 2, x − 2, (x − 2)^2 인 행렬이 닮지 않았다고 푼다. 이 반례는 거기에 블록의 개수까지 같은 두 행렬을 든 것이다. 같은 부록 May 2016 Problem 7 의 셋째 물음(29512–29658)은 계수가 같은데 닮지 않은 두 4 × 4 멱영행렬을 들라고 하며, 이 반례의 두 멱영행렬도 계수가 같다는 점에서 같은 발상이다. 확인 질문 '2 × 2 영행렬과 C_{X²}는 닮았는가?'는 부록 May 2017 Problem 5(28735–28749)가 특성다항식이 f 인 행렬이 모두 닮는 것은 정확히 f 에 거듭된 기약 인수가 없을 때임을 보이라는 것의 f = x^2 인 경우와 같은 발상이다. (3)에서 K 가 C_{X^2+1}, 곧 그 전치와 닮았음을 순서를 뒤집는 Q 로 보이는 것은 부록 January 2015 Problem 7(30277–30309)의 풀이가 조르당 블록마다 단위행렬의 행 순서를 뒤집은 행렬로 J_i 와 그 전치가 닮았음을 보이는 것과 같은 발상이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$\mathbb{Q}$는 [[rational-numbers-field|유리수체]]의 것, $\mathbb{R}$는 [[ring-examples|환의 예]]의 것, 환 $\mathbb{Z}_2$와 $[k]$는 [[integers-modulo-n|법 n의 정수]]의 것이다. 다항식환 $F[X]$와 부정원 $X$는 [[polynomial-ring|다항식환]]의 것이고, 행렬과 단위행렬 $I_n$은 [[matrix-over-a-ring|환 위의 행렬]]의 것, 행렬의 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 가역과 $Q^{-1}$은 [[invertible-matrix-over-a-field|체 위의 가역행렬]], 닮음은 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]], 특성다항식 $\det(A - XI_n)$은 [[characteristic-polynomial-over-a-field|체 위의 특성다항식]]의 것이다. 조르당 블록 $J_p(\lambda)$와 조르당 행렬은 [[jordan-block-over-a-ring|환 위의 조르당 블록]]의 것, 동반행렬 $C_f$는 [[companion-matrix|체 위의 동반행렬]]의 것, 최소다항식 $m_A$는 [[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 것이다. 블록 대각행렬, 유리 표준형 꼴, 행렬의 유리 표준형은 [[rational-canonical-form|유리 표준형]]의 것이고, 모든 항이 모닉인 $F^n_A$의 불변 인자의 열은 [[invariant-factors-and-minimal-polynomial|불변 인자와 특성다항식·최소다항식]]의 것, 기본 인자의 열은 [[elementary-divisors-of-modules|기본 인자 꼴]]의 것이다. 행렬은 행을 차례로 적어 나타낸다.

1. ($\mathbb{Q}$, 블록이 둘인 유리 표준형) 행이 차례로 $(-1, 0, 0)$, $(0, -1, 1)$, $(0, 0, -1)$인 $A_1 \in M_{3 \times 3}(\mathbb{Q})$는 블록이 차례로 $J_1(-1), J_2(-1)$인 조르당 행렬이다. 모든 항이 모닉인 $\mathbb{Q}^3_{A_1}$의 불변 인자의 열은 $X + 1, X^2 + 2X + 1$이고, $m_{A_1} = X^2 + 2X + 1$, $\det(A_1 - XI_3) = -(X + 1)^3$이다. $A_1$의 유리 표준형은 행이 차례로 $(-1, 0, 0)$, $(0, 0, 1)$, $(0, -1, -2)$인 행렬, 곧 블록이 차례로 $C_{X+1}, C_{X^2+2X+1}$인 블록 대각행렬이다.
2. ($\mathbb{Q}$, 서로소인 인수를 모으기) 행이 차례로 $(1, 1, 0, 0)$, $(0, 1, 0, 0)$, $(0, 0, 1, 0)$, $(0, 0, 0, 2)$인 $A_2 \in M_{4 \times 4}(\mathbb{Q})$는 블록이 차례로 $J_2(1), J_1(1), J_1(2)$인 조르당 행렬이고, $(X - 1)^2, X - 1, X - 2$는 $\mathbb{Q}^4_{A_2}$의 기본 인자의 열이다. $h = X^3 - 4X^2 + 5X - 2$로 두면 $h = (X - 1)^2(X - 2)$이고, 모든 항이 모닉인 $\mathbb{Q}^4_{A_2}$의 불변 인자의 열은 $X - 1, h$이다. $m_{A_2} = h$이고 $\det(A_2 - XI_4) = (X - 1)^3(X - 2)$이다. $A_2$의 유리 표준형은 행이 차례로 $(1, 0, 0, 0)$, $(0, 0, 1, 0)$, $(0, 0, 0, 1)$, $(0, 2, -5, 4)$인 행렬, 곧 블록이 차례로 $C_{X-1}, C_h$인 블록 대각행렬이다.
3. (아무 체, $\mathbb{Z}_2$) $F$가 [[field|체]]이고, $K \in M_{2 \times 2}(F)$의 행이 차례로 $(0, -1)$, $(1, 0)$이며 $Q \in M_{2 \times 2}(F)$의 행이 차례로 $(0, 1)$, $(1, 0)$이라 하자. $C_{X^2+1}$의 행은 차례로 $(0, 1)$, $(-1, 0)$이다. $Q$는 가역이고 $Q^{-1} = Q$이며 $K = Q^{-1}C_{X^2+1}Q$이다. 따라서 $K$의 유리 표준형은 $C_{X^2+1}$이고, 모든 항이 모닉인 $F^2_K$의 불변 인자의 열은 $X^2 + 1$ 하나이며, $m_K = X^2 + 1$이다. $F = \mathbb{Z}_2$이면 $\mathbb{Z}_2$는 체이고 $\mathbb{Z}_2[X]$에서 $X^2 + [1] = (X - [1])^2$이며, $K$는 $J_2([1])$과 닮았다.
4. ($\mathbb{R}$, 조르당 행렬과 닮지 않은 행렬) 행이 차례로 $(0, -1, 0)$, $(1, 0, 0)$, $(0, 0, 1)$인 $A_3 \in M_{3 \times 3}(\mathbb{R})$은 블록이 차례로 $K, (1)$인 블록 대각행렬이다. 여기서 $K$는 (3)을 $F = \mathbb{R}$에 쓴 행렬이다. $g = X^3 - X^2 + X - 1$로 두면 $g = (X - 1)(X^2 + 1)$이고, 모든 항이 모닉인 $\mathbb{R}^3_{A_3}$의 불변 인자의 열은 $g$ 하나이며, $m_{A_3} = g$, $\det(A_3 - XI_3) = -g$이다. $A_3$의 유리 표준형은 행이 차례로 $(0, 1, 0)$, $(0, 0, 1)$, $(1, -1, 1)$인 $C_g$이다. 한편 실수 $\lambda_k$로 정한 어떤 조르당 행렬도 $A_3$과 닮지 않았다.
:::

:::english
$\mathbb{Q}$ is that of the entry on the field of rationals, $\mathbb{R}$ that of the entry on examples of rings, and the ring $\mathbb{Z}_2$ and $[k]$ those of the entry on integers modulo $n$. Polynomial rings $F[X]$ and the indeterminate $X$ are those of the entry on polynomial rings; matrices and the identity matrix $I_n$ are those of the entry on matrices over a ring, products of matrices those of the entry on products and transposes, invertibility and $Q^{-1}$ those of the entry on invertible matrices over a field, similarity that of the entry on matrices in bases over a field, and the characteristic polynomial $\det(A - XI_n)$ that of the entry on the characteristic polynomial over a field. Jordan blocks $J_p(\lambda)$ and Jordan matrices are those of the entry on Jordan blocks over a ring, companion matrices $C_f$ those of the entry on companion matrices over a field, and minimal polynomials $m_A$ those of the entry on substituting a linear map into a polynomial over a field. Block diagonal matrices, the rational canonical shape and the rational canonical form of a matrix are those of the entry on the rational canonical form; the sequence of invariant factors of $F^n_A$ all of whose terms are monic is that of the entry on invariant factors and the characteristic and minimal polynomials, and sequences of elementary divisors are those of the entry on the elementary divisor form. Matrices are given by listing their rows in order.

1. ($\mathbb{Q}$, a rational canonical form with two blocks) $A_1 \in M_{3 \times 3}(\mathbb{Q})$ with rows $(-1, 0, 0)$, $(0, -1, 1)$, $(0, 0, -1)$ is the Jordan matrix with blocks $J_1(-1), J_2(-1)$ in order. The sequence of invariant factors of $\mathbb{Q}^3_{A_1}$ with all terms monic is $X + 1, X^2 + 2X + 1$, $m_{A_1} = X^2 + 2X + 1$, and $\det(A_1 - XI_3) = -(X + 1)^3$. The rational canonical form of $A_1$ is the matrix with rows $(-1, 0, 0)$, $(0, 0, 1)$, $(0, -1, -2)$, that is, the block diagonal matrix with blocks $C_{X+1}, C_{X^2+2X+1}$ in order.
2. ($\mathbb{Q}$, collecting coprime factors) $A_2 \in M_{4 \times 4}(\mathbb{Q})$ with rows $(1, 1, 0, 0)$, $(0, 1, 0, 0)$, $(0, 0, 1, 0)$, $(0, 0, 0, 2)$ is the Jordan matrix with blocks $J_2(1), J_1(1), J_1(2)$ in order, and $(X - 1)^2, X - 1, X - 2$ is a sequence of elementary divisors of $\mathbb{Q}^4_{A_2}$. Put $h = X^3 - 4X^2 + 5X - 2$; then $h = (X - 1)^2(X - 2)$, and the sequence of invariant factors of $\mathbb{Q}^4_{A_2}$ with all terms monic is $X - 1, h$. Also $m_{A_2} = h$ and $\det(A_2 - XI_4) = (X - 1)^3(X - 2)$. The rational canonical form of $A_2$ is the matrix with rows $(1, 0, 0, 0)$, $(0, 0, 1, 0)$, $(0, 0, 0, 1)$, $(0, 2, -5, 4)$, that is, the block diagonal matrix with blocks $C_{X-1}, C_h$ in order.
3. (Any field, $\mathbb{Z}_2$) Let $F$ be a field, let $K \in M_{2 \times 2}(F)$ have rows $(0, -1)$, $(1, 0)$, and let $Q \in M_{2 \times 2}(F)$ have rows $(0, 1)$, $(1, 0)$. The rows of $C_{X^2+1}$ are $(0, 1)$, $(-1, 0)$. $Q$ is invertible, $Q^{-1} = Q$, and $K = Q^{-1}C_{X^2+1}Q$. Hence the rational canonical form of $K$ is $C_{X^2+1}$, the sequence of invariant factors of $F^2_K$ with all terms monic is the single term $X^2 + 1$, and $m_K = X^2 + 1$. If $F = \mathbb{Z}_2$, then $\mathbb{Z}_2$ is a field, $X^2 + [1] = (X - [1])^2$ in $\mathbb{Z}_2[X]$, and $K$ is similar to $J_2([1])$.
4. ($\mathbb{R}$, a matrix not similar to a Jordan matrix) $A_3 \in M_{3 \times 3}(\mathbb{R})$ with rows $(0, -1, 0)$, $(1, 0, 0)$, $(0, 0, 1)$ is the block diagonal matrix with blocks $K, (1)$ in order, where $K$ is the matrix of (3) for $F = \mathbb{R}$. Put $g = X^3 - X^2 + X - 1$; then $g = (X - 1)(X^2 + 1)$, the sequence of invariant factors of $\mathbb{R}^3_{A_3}$ with all terms monic is the single term $g$, $m_{A_3} = g$, and $\det(A_3 - XI_3) = -g$. The rational canonical form of $A_3$ is $C_g$, with rows $(0, 1, 0)$, $(0, 0, 1)$, $(1, -1, 1)$. On the other hand, no Jordan matrix defined by real $\lambda_k$ is similar to $A_3$.
:::

## 직관

유리 표준형을 손으로 구할 때는 가군을 서로소인 조각으로 나눠 놓고 다시 모읍니다. 조르당 행렬이면 블록마다 $F[X]/(X - \lambda)^e$가 하나씩 나오므로 기본 인자가 바로 보이고, 기약 인수가 다른 조각들은 한 몫 $F[X]/hF[X]$로 합쳐집니다. 그래서 대각성분이 모두 $-1$인 (1)은 블록이 둘인 채 남고, 고윳값이 $1$과 $2$로 나뉘는 (2)에서는 $(X - 1)^2$과 $X - 2$가 한 동반행렬 $C_h$로 합쳐집니다.

유리 표준형은 특성다항식이 일차식으로 쪼개지지 않아도 언제나 있습니다. (4)의 $A_3$은 특성다항식이 실수 위에서 일차식의 곱으로 쪼개지지 않아 조르당 행렬과 닮지 않지만, 유리 표준형은 동반행렬 하나 $C_g$입니다. 같은 $K$라도 $\mathbb{Z}_2$ 위에서는 $X^2 + [1]$이 $(X - [1])^2$로 쪼개져 조르당 블록과 닮습니다(3). 조르당 행렬과 닮는지는 계수의 체에 달려 있다는 뜻입니다.

## 증명

:::proof
아래 네 증명은 다음 사실을 쓴다. $n$이 자연수이고 $A \in M_{n \times n}(F)$이며, $g_1, \dots, g_t$가 유리 표준형 꼴의 정의의 열(차수가 $1$ 이상인 모닉 다항식이고 $g_i \mid g_{i+1}$)이고 $R'$이 블록이 차례로 $C_{g_1}, \dots, C_{g_t}$인 블록 대각행렬이라 하자. [[direct-sum-of-modules|가군의 유한 직합]]의 직합을 써서
$$
F^n_A \cong \bigoplus_{k=1}^{t} F[X]/g_kF[X]
$$
라 하자. [[similarity-and-isomorphism-of-modules|닮음과 가군의 동형]]의 (5)에 의해 각 $k$에서 $F^{\deg g_k}_{C_{g_k}} \cong F[X]/g_kF[X]$이므로, 가군의 유한 직합의 (6)과 유리 표준형의 (2)의 (iii)에 의해 위 직합은 $F^n_{R'}$과 동형이다. [[module-homomorphism|가군 준동형]]의 동형사상을 합성하면 $F^n_A \cong F^n_{R'}$이고, 닮음과 가군의 동형의 (3)에 의해 $A$는 $R'$과 닮았다. 그러면 유리 표준형의 (4)에 의해, 불변 인자와 특성다항식·최소다항식의 열 $f_1, \dots, f_s$에 대하여 $t = s$이고 모든 $i$에서 $g_i = f_i$이며 $R'$은 $A$의 유리 표준형이다. 곧 $g_1, \dots, g_t$는 모든 항이 모닉인 $F^n_A$의 불변 인자의 열이고, 불변 인자와 특성다항식·최소다항식의 (2)와 (3)에 의해 $m_A = g_t$, $\det(A - XI_n) = (-1)^n g_1 \cdots g_t$이다.

각 증명에서 동반행렬은 [[companion-matrix|체 위의 동반행렬]]의 정의대로 마지막 행에 $-a_0, \dots, -a_{n-1}$을 적어 계산하고, $1 \times 1$인 $C_{X-c}$는 그 (1)에 의해 성분이 $c$ 하나인 행렬 $(c)$이다. 블록 대각행렬의 성분은 유리 표준형의 블록 대각행렬의 정의대로 읽는다.

**(1)의 증명.** 환 위의 조르당 블록의 (3)의 (i), (ii)에 의해 블록이 차례로 $J_1(-1), J_2(-1)$인 조르당 행렬은 대각성분이 모두 $-1$이고, 첫째·둘째 열이 $-e_1$, $-e_2$이며 셋째 열이 $e_2 - e_3$인 행렬이므로 $A_1$이다. $X - (-1) = X + 1$이므로 [[rational-and-jordan-normal-forms|유리 표준형과 조르당 표준형]]의 (2)에 의해
$$
\begin{aligned}
\mathbb{Q}^3_{A_1} \cong{} &\mathbb{Q}[X]/(X + 1)\mathbb{Q}[X] \\
&\oplus \mathbb{Q}[X]/(X + 1)^2\mathbb{Q}[X]
\end{aligned}
$$
이다. $g_1 = X + 1$, $g_2 = (X + 1)^2 = X^2 + 2X + 1$은 [[degree-of-a-polynomial|다항식의 차수]]에 의해 차수가 $1$, $2$인 모닉 다항식이고 $g_2 = g_1 \cdot (X + 1)$이므로 $g_1 \mid g_2$이다. 위 사실에 의해 불변 인자의 열은 $X + 1, X^2 + 2X + 1$이고, $m_{A_1} = X^2 + 2X + 1$, $\det(A_1 - XI_3) = (-1)^3(X + 1)(X + 1)^2 = -(X + 1)^3$이다. $C_{X+1} = (-1)$이고, $X^2 + 2X + 1$의 $a_0 = 1$, $a_1 = 2$이므로 $C_{X^2+2X+1}$의 행은 $(0, 1)$, $(-1, -2)$이다. 이 두 블록으로 만든 블록 대각행렬이 적힌 행렬이다.

**(2)의 증명.** (1)과 같이 환 위의 조르당 블록의 (3)의 (i), (ii)로 $A_2$가 블록이 차례로 $J_2(1), J_1(1), J_1(2)$인 조르당 행렬임을 확인한다(넷째 열은 $2e_4$이다). 유리 표준형과 조르당 표준형의 (2)에 의해 $(X - 1)^2, X - 1, X - 2$는 $\mathbb{Q}^4_{A_2}$의 기본 인자의 열이고, $P_1 = \mathbb{Q}[X]/(X - 1)^2\mathbb{Q}[X]$, $P_2 = \mathbb{Q}[X]/(X - 1)\mathbb{Q}[X]$, $P_3 = \mathbb{Q}[X]/(X - 2)\mathbb{Q}[X]$로 두면 $\mathbb{Q}^4_{A_2} \cong P_1 \oplus P_2 \oplus P_3$이다.

전개하면 $(X - 1)^2 = X^2 - 2X + 1$이고 $(X - 1)^2(X - 2) = X^3 - 4X^2 + 5X - 2 = h$이다. 또
$$
\begin{aligned}
&1 \cdot (X - 1)^2 + (-X)(X - 2) \\
&\quad = X^2 - 2X + 1 - X^2 + 2X = 1
\end{aligned}
$$
이므로 [[ideal|아이디얼]]의 합으로 $(X - 1)^2\mathbb{Q}[X] + (X - 2)\mathbb{Q}[X] = \mathbb{Q}[X]$이다. [[euclidean-domain|유클리드 정역]]의 (3)에 의해 $\mathbb{Q}[X]$는 유클리드 정역이므로, 기본 인자 꼴의 (1)에 의해 $\mathbb{Q}[X]/h\mathbb{Q}[X] \cong P_1 \oplus P_3$이다. 가군의 유한 직합의 (10)으로 $P_1 \oplus P_2 \oplus P_3 \cong P_2 \oplus P_1 \oplus P_3$이고, (9)의 (ii)로 뒤의 두 성분을 직합 $P_1 \oplus P_3$ 하나로 묶은 뒤 (6)으로 그것을 $\mathbb{Q}[X]/h\mathbb{Q}[X]$로 바꾸면
$$
\mathbb{Q}^4_{A_2} \cong P_2 \oplus \mathbb{Q}[X]/h\mathbb{Q}[X]
$$
이다. $g_1 = X - 1$, $g_2 = h$는 차수가 $1$, $3$인 모닉 다항식이고 $h = (X - 1) \cdot (X - 1)(X - 2)$이므로 $g_1 \mid g_2$이다. 위 사실에 의해 불변 인자의 열은 $X - 1, h$이고 $m_{A_2} = h$이며
$$
\begin{aligned}
&\det(A_2 - XI_4) \\
&\quad = (-1)^4 (X - 1)(X - 1)^2(X - 2) \\
&\quad = (X - 1)^3(X - 2)
\end{aligned}
$$
이다. $C_{X-1} = (1)$이고, $h$의 $a_0 = -2$, $a_1 = 5$, $a_2 = -4$이므로 $C_h$의 행은 $(0, 1, 0)$, $(0, 0, 1)$, $(2, -5, 4)$이다. 이 두 블록으로 만든 블록 대각행렬이 적힌 행렬이다.

**(3)의 증명.** $X^2 + 1$은 $a_0 = 1$, $a_1 = 0$인 차수 $2$의 모닉 다항식이므로 $C_{X^2+1}$의 행은 $(0, 1)$, $(-1, 0)$이다. 행렬의 곱을 계산하면 $QQ = I_2$이므로 $Q$는 자기 자신을 왼쪽 역이자 오른쪽 역으로 갖고, 체 위의 가역행렬의 (1)에 의해 가역이며 $Q^{-1} = Q$이다. 또 $C_{X^2+1}Q$의 행은 $(1, 0)$, $(0, -1)$이고, 여기에 왼쪽에서 $Q$를 곱한 $Q(C_{X^2+1}Q)$의 행은 $(0, -1)$, $(1, 0)$이므로 $K = Q^{-1}C_{X^2+1}Q$이다. 따라서 $K$는 $C_{X^2+1}$과 닮았다.

$t = 1$, $g_1 = X^2 + 1$은 유리 표준형 꼴의 정의의 열이고(나누어떨어짐 조건은 $1 \le i < 1$인 $i$가 없어 비어 있다), 유리 표준형의 (1)의 (ii)에 의해 블록이 $C_{X^2+1}$ 하나인 블록 대각행렬은 $C_{X^2+1}$ 자신이다. 그래서 $C_{X^2+1}$은 유리 표준형 꼴이고, 유리 표준형의 (4)에 의해 $K$의 유리 표준형이며 $s = 1$, $f_1 = X^2 + 1$이다. 불변 인자와 특성다항식·최소다항식의 (2)에 의해 $m_K = X^2 + 1$이다.

$F = \mathbb{Z}_2$라 하자. [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 $\mathbb{Z}_2$는 체이고, 그 $1$은 $[1]$이다. $\mathbb{Z}_2$에서 $-[1] = [1]$이고 $[2] = [0]$이므로
$$
\begin{aligned}
(X - [1])^2 &= X^2 - [2]X + [1] \\
&= X^2 + [1]
\end{aligned}
$$
이다. 유리 표준형과 조르당 표준형의 (1)을 $\lambda = [1]$, $e = 2$에 쓰면 $J_2([1])$은 $C_{(X - [1])^2} = C_{X^2+[1]}$과 닮았다. 앞 문단에서 $K$는 $C_{X^2+[1]}$과 닮았으므로, 체 위의 기저에 관한 행렬과 닮음의 (7)에 의해 닮음은 동치관계이고 $K$는 $J_2([1])$과 닮았다.

**(4)의 증명.** $p_1 = 2$, $p_2 = 1$로 두면 블록이 차례로 $K, (1)$인 블록 대각행렬의 $(1, 1), (1, 2), (2, 1), (2, 2)$ 성분은 $K$의 성분 $0, -1, 1, 0$이고, $(3, 3)$ 성분은 $1$이며, 나머지 성분은 $0$이므로 그 행렬은 $A_3$이다. 유리 표준형의 (2)의 (iii)에 의해 $\mathbb{R}^2_K \oplus \mathbb{R}^1_{(1)} \cong \mathbb{R}^3_{A_3}$이다. (3)에서 $K$는 $C_{X^2+1}$과 닮았으므로 닮음과 가군의 동형의 (3)과 (5)에 의해 $\mathbb{R}^2_K \cong \mathbb{R}[X]/(X^2 + 1)\mathbb{R}[X]$이다. $(1) = C_{X-1}$이므로 같은 (5)에 의해 $\mathbb{R}^1_{(1)} \cong \mathbb{R}[X]/(X - 1)\mathbb{R}[X]$이다.

전개하면 $(X - 1)(X^2 + 1) = X^3 - X^2 + X - 1 = g$이다. 또
$$
\begin{aligned}
&\tfrac{1}{2}(X^2 + 1) - \tfrac{1}{2}(X + 1)(X - 1) \\
&\quad = \tfrac{1}{2}(X^2 + 1 - X^2 + 1) = 1
\end{aligned}
$$
이므로 $(X^2 + 1)\mathbb{R}[X] + (X - 1)\mathbb{R}[X] = \mathbb{R}[X]$이고, 기본 인자 꼴의 (1)에 의해
$$
\begin{aligned}
&\mathbb{R}[X]/g\mathbb{R}[X] \\
&\quad \cong \mathbb{R}[X]/(X^2 + 1)\mathbb{R}[X] \\
&\qquad \oplus \mathbb{R}[X]/(X - 1)\mathbb{R}[X]
\end{aligned}
$$
이다. 가군의 유한 직합의 (6)과 (2)로 동형사상을 합성하면 $\mathbb{R}^3_{A_3}$은 성분이 $\mathbb{R}[X]/g\mathbb{R}[X]$ 하나인 직합과 동형이다. $t = 1$, $g_1 = g$는 차수 $3$인 모닉 다항식이므로 위 사실에 의해 불변 인자의 열은 $g$ 하나이고, $m_{A_3} = g$, $\det(A_3 - XI_3) = (-1)^3 g = -g$이며, $A_3$의 유리 표준형은 블록이 $C_g$ 하나인 블록 대각행렬, 곧 유리 표준형의 (1)의 (ii)에 의해 $C_g$이다. $g$의 $a_0 = -1$, $a_1 = 1$, $a_2 = -1$이므로 $C_g$의 행은 $(0, 1, 0)$, $(0, 0, 1)$, $(1, -1, 1)$이다.

마지막 주장을 보이자. 유리 표준형과 조르당 표준형의 (3)에 의해, 실수 $\lambda_k$로 정한 어떤 조르당 행렬과 $A_3$이 닮았다면 $-g = (c_1 - X)(c_2 - X)(c_3 - X)$인 실수 $c_1$, $c_2$, $c_3$이 있다. $j \in \{1, 2, 3\}$이라 하자. [[evaluation-homomorphism|대입 준동형]]의 (1), (2)에 의해 양쪽에 $c_j$를 대입하면, 오른쪽은 인수 $c_j - X$의 값 $c_j - c_j = 0$을 포함한 곱이라 $0$이고 왼쪽은 $-(c_j - 1)(c_jc_j + 1)$이다. 그래서 $(c_j - 1)(c_jc_j + 1) = 0$이고, [[integral-domain|영인자와 정역]]의 (2)에 의해 $\mathbb{R}$는 정역이므로 $c_j - 1 = 0$이거나 $c_jc_j + 1 \cdot 1 = 0$이다. 뒤의 것이면 [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (iv)에 의해 $1 = 0$이 되어 어긋나므로 $c_j = 1$이다. 따라서
$$
\begin{aligned}
-g &= (1 - X)^3 \\
&= -X^3 + 3X^2 - 3X + 1
\end{aligned}
$$
이어야 하는데, $-g = -X^3 + X^2 - X + 1$이므로 [[polynomial-ring|다항식환]]에서 두 다항식이 같다는 것을 $X^2$의 계수로 보면 $1 = 3$, 곧 $\mathbb{R}$에서 $2 = 0$이 되어 어긋난다. 따라서 그런 조르당 행렬은 없다.
:::

## 예시와 반례

:::counterexample[최소다항식, 특성다항식, 블록의 개수가 모두 같아도 닮지 않은 두 7 × 7 조르당 행렬]
$\mathbb{Q}$ 위에서 블록이 차례로 $J_3(0), J_3(0), J_1(0)$인 조르당 행렬을 $M_1$, 블록이 차례로 $J_3(0), J_2(0), J_2(0)$인 조르당 행렬을 $M_2$라 합시다. [[rational-and-jordan-normal-forms|유리 표준형과 조르당 표준형]]의 (2)에 의해 $X^3, X^3, X$는 $\mathbb{Q}^7_{M_1}$의, $X^3, X^2, X^2$는 $\mathbb{Q}^7_{M_2}$의 기본 인자의 열입니다. [[direct-sum-of-modules|가군의 유한 직합]]의 (10)으로 성분의 순서를 바꾸면 $\mathbb{Q}^7_{M_1}$은 $\mathbb{Q}[X]/X\mathbb{Q}[X]$, $\mathbb{Q}[X]/X^3\mathbb{Q}[X]$, $\mathbb{Q}[X]/X^3\mathbb{Q}[X]$의 직합과, $\mathbb{Q}^7_{M_2}$는 $\mathbb{Q}[X]/X^2\mathbb{Q}[X]$, $\mathbb{Q}[X]/X^2\mathbb{Q}[X]$, $\mathbb{Q}[X]/X^3\mathbb{Q}[X]$의 직합과 동형입니다. 두 열 $X, X^3, X^3$과 $X^2, X^2, X^3$은 차수가 $1$ 이상인 모닉 다항식의 열로서 앞 항이 뒤 항을 나누므로, [[uniqueness-of-invariant-factors-of-modules|가군의 불변 인자의 유일성]]의 (4)의 뜻에서 각각의 불변 인자의 열이고, 모든 항이 모닉이므로 [[invariant-factors-and-minimal-polynomial|불변 인자와 특성다항식·최소다항식]]의 (1)에 의해 그 항목의 $f_1, \dots, f_s$입니다. 그 항목의 (2)와 (3)에 의해 두 행렬 모두 최소다항식이 $X^3$이고 특성다항식이 $(-1)^7 X^7 = -X^7$입니다. 블록의 개수도 둘 다 $3$이고, 유리 표준형과 조르당 표준형의 (4)의 개수로 말하면 대각성분이 $0$이고 크기가 $1$ 이상인 블록이 둘 다 $3$개입니다.

그러나 크기가 $2$ 이상인 블록은 $M_1$에 둘, $M_2$에 셋이므로 유리 표준형과 조르당 표준형의 (4)에 의해 $M_1$과 $M_2$는 닮지 않았습니다. 불변 인자의 열이 다르므로 [[rational-canonical-form|유리 표준형]]의 (5)로 보아도 같습니다. 최소다항식과 특성다항식과 블록의 개수가 모두 같다는 것만으로는 두 조르당 행렬이 닮았다고 할 수 없고, 크기마다의 개수까지 같아야 닮습니다.
:::

## 확인 질문

:::check[(1)의 A₁에서 (1, 1) 성분을 1로 바꾼 행렬의 유리 표준형은 무엇인가?]
그 행렬은 블록이 차례로 $J_1(1), J_2(-1)$인 조르당 행렬이므로, 유리 표준형과 조르당 표준형의 (2)에 의해 그 가군은 $\mathbb{Q}[X]/(X - 1)\mathbb{Q}[X]$와 $\mathbb{Q}[X]/(X + 1)^2\mathbb{Q}[X]$의 직합과 동형입니다. $\tfrac{1}{4}(X + 1)^2 - \tfrac{1}{4}(X + 3)(X - 1) = 1$이라 두 인수는 서로소이고, (2)의 증명과 같이 기본 인자 꼴의 (1)로 한 몫 $\mathbb{Q}[X]/h'\mathbb{Q}[X]$로 모입니다. 여기서 $h' = (X - 1)(X + 1)^2 = X^3 + X^2 - X - 1$입니다. 그래서 불변 인자는 $h'$ 하나이고, 유리 표준형은 행이 $(0, 1, 0)$, $(0, 0, 1)$, $(1, 1, -1)$인 $C_{h'}$입니다. 대각성분이 모두 $-1$인 (1)에서는 블록이 둘로 남았던 것과 다릅니다.
:::

:::check[2 × 2 영행렬과 C_{X²}는 닮았는가?]
$C_X$는 성분이 $0$ 하나인 $1 \times 1$ 행렬이고 $X \mid X$이므로, $2 \times 2$ 영행렬은 블록이 차례로 $C_X, C_X$인 블록 대각행렬, 곧 유리 표준형 꼴입니다. $C_{X^2}$는 블록이 $C_{X^2}$ 하나인 유리 표준형 꼴입니다. 유리 표준형의 (4)에 의해 유리 표준형 꼴의 행렬의 유리 표준형은 그 행렬 자신이므로, 두 행렬의 유리 표준형은 서로 다르고 유리 표준형의 (5)에 의해 닮지 않았습니다. 최소다항식도 $X$와 $X^2$로 다릅니다.
:::

---
title: 거듭제곱 기저의 판별식
title_en: Discriminant of a Power Basis
aliases: [Vandermonde determinant, discriminant of a polynomial, power basis, monogenic, 방데르몽드 행렬식, "disc(1, γ, …, γ^{n−1})"]
kind: theorem
field: number-theory
msc: ["11R29", "11C20", "12F05"]
level: undergrad
summary: "원소 하나의 거듭제곱으로 된 열 1, γ, …, γ^{n−1} 의 판별식은 γ 의 매장의 값의 차를 모두 곱한 것의 제곱이고, γ 가 원시원이면 최소다항식의 도함수에 γ 를 넣은 값의 노름과 부호만 다를 수 있다. 차수가 2 와 3 이면 이차식과 삼차식의 판별식과 같다."
requires: [number-field, embeddings-of-a-number-field, norm-and-trace-in-a-number-field, discriminant-of-a-basis, ring-of-integers-of-a-number-field, splitting-fields-in-complex-numbers, integral-basis, formal-derivative, determinant-over-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, field, invertibility-of-vandermonde-matrix, discriminant-of-a-cubic, subrings-z-sqrt-d-in-ring-of-integers, determinant-function-over-a-commutative-ring, finite-products-in-a-commutative-ring, determinant-over-a-field, minor-ideals-are-invariant, algebraic-integer, evaluation-homomorphism]
proof: full
sources:
  - ref: wright-theory-of-algebraic-numbers
    loc: "5장 Trace, Norm, and Discriminant, Proposition 19 (i)과 증명 pp.26–27, Examples (1) Quadratic number fields p.27, Proposition 20 과 증명 pp.28–29"
    checked: original
    note: "Proposition 19 의 (i)은 원시원의 거듭제곱의 열의 판별식이 켤레의 차의 제곱의 곱이라는 것으로 (2)이다. 증명은 매장의 값의 행렬을 방데르몽드 행렬식으로 셈하고, 그 행렬식의 값은 증명 없이 쓴다. 이 항목은 (1)에서 증명한다. Examples 의 (1)은 이차 수체에서 1, √m 의 판별식 4m 을 셈한다. '이차 수체에서 1, √d 의 판별식을 세 가지로 셈하면 무엇이 나올까요?'와 겹친다. Proposition 20 은 p 가 홀수인 소수일 때 p번째 원분체의 거듭제곱의 열의 판별식이다. 최소다항식에서 얻은 식으로 근의 차의 곱을 셈하고 부호 (−1)^{(p−1)(p−2)/2} 를 따로 센다. (3)과 이어진다."
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, The discriminant of a number field 절, 이차 다항식의 판별식에 관한 문단 alg-NT/classgrp.tex:260–271; More properties of the discriminant 장, Problem [Root representation of Δ_K] alg-NT/discriminant.tex:51–64"
    checked: original
    note: "Problem 은 정수 계수 다항식의 판별식을 근의 차의 제곱의 곱에 최고차계수의 2n − 2 제곱을 곱한 것으로 정의하고(모닉이면 차의 제곱의 곱이다), 정수환이 원소 하나의 거듭제곱으로 만들어지면 수체의 판별식이 최소다항식의 판별식과 같다는 것을 묻는다. (2)와 (5)의 경우이고, 힌트는 방데르몽드 행렬이다. classgrp.tex 의 문단은 이차 수체의 판별식이 이차식의 판별식 B² − 4AC 와 맞는다고 적는다. (5)의 (ii)이다."
  - ref: stein-algebraic-number-theory
    loc: "6.2절 Discriminants, Remark 6.2.3 p.72, Example 6.2.9 p.74"
    checked: original
    note: "Remark 6.2.3 은 ℤ[α] 의 판별식이 최소다항식의 판별식과 같고 두 수가 같은 방데르몽드 행렬식의 제곱이라고 적는다. 출처는 다항식의 판별식을 'the product of the differences of the roots' 라 적는다. (2)의 식에서는 i < j 인 차를 제곱하여 곱한다. Example 6.2.9 는 2 의 세제곱근의 거듭제곱의 열에서 대각합의 행렬로 판별식을 셈한다. '2 의 세제곱근'은 같은 열을 (3)으로 셈한다. 출처는 값을 108 로 적으나 적혀 있는 행렬의 행렬식은 −108 이다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/RingTheory/Discriminant.lean:150–157, discr_powerBasis_eq_prod; :197–200, discr_powerBasis_eq_norm"
    checked: original
    note: "discr_powerBasis_eq_prod 는 (2), discr_powerBasis_eq_norm 은 (3)을 체의 분리 확대에 대해 적은 것이다. 부호 (−1)^{n(n−1)/2} 도 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수, 원시원, 최소다항식은 [[number-field|수체]]의 것이고, $\operatorname{Emb}(K)$와 매장의 값은 [[embeddings-of-a-number-field|수체의 매장]], $\operatorname{Nm}_K$는 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]], $\operatorname{disc}_K$는 [[discriminant-of-a-basis|수체의 원소의 열의 판별식]], $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]]의 것이다. $\iota$, $g^{\iota}$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이고, $\operatorname{span}_{\mathbb{Z}}$는 [[integral-basis|정수 기저의 존재]]의 것이다. 도함수 $f'$은 [[formal-derivative|형식적 도함수]], 행렬식은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이다.

자연수 $n$에 대하여 $1 \le i < j \le n$인 정수의 순서쌍 $(i, j)$ 전체의 집합 위의 곱([[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]])을 $\prod_{1 \le i < j \le n}$으로 쓴다. 이런 순서쌍은 $\frac{n(n-1)}{2}$개이고, $n = 1$이면 하나도 없으므로 곱은 $1$이다.

1. (방데르몽드 행렬식) $F$가 [[field|가역원과 체]]이고 $r_1, \dots, r_n \in F$라 하자. $(j, k)$ 성분이 $r_j^{\,k-1}$인 $n \times n$ 행렬 $V(r_1, \dots, r_n)$에 대하여
   $$
   \begin{aligned}
   &\det V(r_1, \dots, r_n) \\
   &\quad = \prod_{1 \le i < j \le n} (r_j - r_i)
   \end{aligned}
   $$
   이다. 이 행렬은 [[invertibility-of-vandermonde-matrix|방데르몽드 행렬의 가역성]]의 $\operatorname{Vand}(r_1, \dots, r_n)$의 전치행렬이고, 두 행렬의 행렬식은 같다.

아래에서 $K$는 차수가 $n$인 수체이고 $\gamma \in K$이다. $\operatorname{Emb}(K)$의 원소를 겹치지 않게 모두 늘어놓은 열을 $\sigma_1, \dots, \sigma_n$이라 하고 $r_j = \sigma_j(\gamma)$로 둔다.

2. (매장의 값의 차)
   $$
   \begin{aligned}
   &\iota\bigl(\operatorname{disc}_K(1, \gamma, \dots, \gamma^{n-1})\bigr) \\
   &\quad = \prod_{1 \le i < j \le n} (r_i - r_j)^2
   \end{aligned}
   $$
   이다.
3. (도함수의 노름) $\gamma$가 $K$의 원시원이고 $f$가 그 최소다항식이면 $f'(\gamma) \in K$이고
   $$
   \begin{aligned}
   &\operatorname{disc}_K(1, \gamma, \dots, \gamma^{n-1}) \\
   &\quad = (-1)^{\frac{n(n-1)}{2}} \\
   &\qquad \cdot \operatorname{Nm}_K(f'(\gamma))
   \end{aligned}
   $$
   이다.
4. (옮기기와 스칼라배) $q$가 유리수이면, $\gamma + \iota(q)$의 거듭제곱의 열 $1, \gamma + \iota(q), \dots, (\gamma + \iota(q))^{n-1}$의 판별식은 $\operatorname{disc}_K(1, \gamma, \dots, \gamma^{n-1})$과 같고, $\iota(q)\gamma$의 거듭제곱의 열의 판별식은 거기에 $q^{n(n-1)}$을 곱한 것이다.
5. (작은 차수) $\gamma$가 $K$의 원시원이고 그 최소다항식이 $g^{\iota}$($g \in \mathbb{Q}[X]$는 모닉)라 하자.
   - (i) $n = 1$이면 $\operatorname{disc}_K(1) = 1$이다.
   - (ii) $n = 2$이고 $g = X^2 + bX + c$이면 $\operatorname{disc}_K(1, \gamma) = b^2 - 4c$이다.
   - (iii) $n = 3$이면 $\operatorname{disc}_K(1, \gamma, \gamma^2) = \mathfrak{D}(g)$이다. 오른쪽은 [[discriminant-of-a-cubic|삼차식의 판별식]]이다. 특히 $g = X^3 + pX + q$이면 $-4p^3 - 27q^2$이다.
6. (정수 계수 다항식의 값) $\gamma \in \mathcal{O}_K$가 $K$의 원시원이면
   $$
   \begin{aligned}
   &\operatorname{span}_{\mathbb{Z}}(1, \gamma, \dots, \gamma^{n-1}) \\
   &\quad = \{u^{\iota}(\gamma) : u \in \mathbb{Z}[X]\}
   \end{aligned}
   $$
   이고 이것은 $1$과 $\gamma$를 품는 $\mathcal{O}_K$의 부분환이다. 이 부분환을 $\iota(\mathbb{Z})[\gamma]$로 쓴다. $1, \gamma, \dots, \gamma^{n-1}$은 $\iota(\mathbb{Z})[\gamma]$의 $\mathbb{Z}$-기저이다. $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $\gamma = \sqrt{d}$이면 이것은 [[subrings-z-sqrt-d-in-ring-of-integers|√d 가 생성하는 부분환과 정수환]]의 $\iota(\mathbb{Z})[\sqrt{d}]$와 같다.
:::

:::english
Number fields, primitive elements, minimal polynomials, embeddings, the norm $\operatorname{Nm}_K$, the discriminant $\operatorname{disc}_K$, the ring of integers $\mathcal{O}_K$ and $\operatorname{span}_{\mathbb{Z}}$ are as in the corresponding entries, and $f'$ is the formal derivative.

For a natural number $n$, $\prod_{1 \le i < j \le n}$ denotes the product over the finite set of pairs of integers $(i, j)$ with $1 \le i < j \le n$. There are $\frac{n(n-1)}{2}$ such pairs; for $n = 1$ there are none and the product is $1$.

1. (Vandermonde determinant) Let $F$ be a field and $r_1, \dots, r_n \in F$. For the $n \times n$ matrix $V(r_1, \dots, r_n)$ with $(j, k)$ entry $r_j^{\,k-1}$,
   $$
   \begin{aligned}
   &\det V(r_1, \dots, r_n) \\
   &\quad = \prod_{1 \le i < j \le n} (r_j - r_i) .
   \end{aligned}
   $$
   This matrix is the transpose of the Vandermonde matrix $\operatorname{Vand}(r_1, \dots, r_n)$, and the two have the same determinant.

Below, $K$ is a number field of degree $n$ and $\gamma \in K$. Let $\sigma_1, \dots, \sigma_n$ be a list of all elements of $\operatorname{Emb}(K)$ without repetition and put $r_j = \sigma_j(\gamma)$.

2. (Differences of the values under embeddings)
   $$
   \begin{aligned}
   &\iota\bigl(\operatorname{disc}_K(1, \gamma, \dots, \gamma^{n-1})\bigr) \\
   &\quad = \prod_{1 \le i < j \le n} (r_i - r_j)^2 .
   \end{aligned}
   $$
3. (Norm of the derivative) If $\gamma$ is a primitive element of $K$ with minimal polynomial $f$, then $f'(\gamma) \in K$ and
   $$
   \begin{aligned}
   &\operatorname{disc}_K(1, \gamma, \dots, \gamma^{n-1}) \\
   &\quad = (-1)^{\frac{n(n-1)}{2}} \\
   &\qquad \cdot \operatorname{Nm}_K(f'(\gamma)) .
   \end{aligned}
   $$
4. (Translation and scaling) If $q$ is rational, the discriminant of the powers $1, \gamma + \iota(q), \dots, (\gamma + \iota(q))^{n-1}$ equals $\operatorname{disc}_K(1, \gamma, \dots, \gamma^{n-1})$, and the discriminant of the powers of $\iota(q)\gamma$ is $q^{n(n-1)}$ times it.
5. (Small degrees) Let $\gamma$ be a primitive element of $K$ with minimal polynomial $g^{\iota}$, where $g \in \mathbb{Q}[X]$ is monic.
   - (i) If $n = 1$, then $\operatorname{disc}_K(1) = 1$.
   - (ii) If $n = 2$ and $g = X^2 + bX + c$, then $\operatorname{disc}_K(1, \gamma) = b^2 - 4c$.
   - (iii) If $n = 3$, then $\operatorname{disc}_K(1, \gamma, \gamma^2) = \mathfrak{D}(g)$, the discriminant of the cubic. In particular it is $-4p^3 - 27q^2$ if $g = X^3 + pX + q$.
6. (Values of polynomials with integer coefficients) If $\gamma \in \mathcal{O}_K$ is a primitive element of $K$, then
   $$
   \begin{aligned}
   &\operatorname{span}_{\mathbb{Z}}(1, \gamma, \dots, \gamma^{n-1}) \\
   &\quad = \{u^{\iota}(\gamma) : u \in \mathbb{Z}[X]\} ,
   \end{aligned}
   $$
   and this is a subring of $\mathcal{O}_K$ containing $1$ and $\gamma$. It is written $\iota(\mathbb{Z})[\gamma]$, and $1, \gamma, \dots, \gamma^{n-1}$ is a $\mathbb{Z}$-basis of it. If $d \ne 1$ is a squarefree integer and $\gamma = \sqrt{d}$, this is the ring $\iota(\mathbb{Z})[\sqrt{d}]$ defined for quadratic fields.
:::

## 직관

수체의 정수환을 찾을 때 가장 먼저 해 보는 기저는 원시원 하나의 거듭제곱 $1, \gamma, \dots, \gamma^{n-1}$입니다. 이 기저의 판별식은 $\gamma$의 최소다항식만 알면 구할 수 있습니다. 매장의 값으로 만든 행렬에서 각 행이 한 근의 거듭제곱이 되고, 그 행렬식은 근의 차를 모두 곱한 것이기 때문입니다.

이차식 $X^2 + bX + c$의 판별식 $b^2 - 4c$도 두 근의 차의 제곱이었습니다. 삼차식의 판별식도 근의 차의 제곱을 모두 곱한 것이었습니다. 이 정리는 수체의 판별식과 다항식의 판별식이 같은 이름을 쓰는 까닭을 알려 줍니다.

근을 직접 구하지 않고 셈하려면 (3)이 편합니다. $f'$에 근 $r_j$를 넣으면 그 근과 다른 근들의 차의 곱이 됩니다. 이것을 모든 근에 대해 곱하면 차가 두 번씩, 부호가 반대로 나옵니다. 그래서 쌍의 개수만큼 $-1$이 생깁니다.

## 증명

:::idea
방데르몽드 행렬의 각 행에서 첫째 행을 빼고 $r_j - r_1$을 묶어 내면 크기가 하나 작은 방데르몽드 행렬이 나온다. (2)는 그것을 매장의 값에 쓴 것이고, (3)은 $f = \prod_j (X - r_j)$를 곱의 법칙으로 미분한 것이다.
:::

:::hint
$r^k - s^k = (r - s)\sum_{i=0}^{k-1} r^i s^{k-1-i}$이다. 이 합들을 성분으로 하는 행렬은 방데르몽드 행렬에 대각성분이 $1$인 위삼각행렬을 곱한 것이다.
:::

:::proof
순서쌍의 개수를 $n$에 대한 귀납으로 센다. $n = 1$이면 $0$개이다. $1 \le i < j \le n + 1$인 순서쌍은 $j \le n$인 것과 $j = n + 1$인 것 $n$개로 나뉘므로 $\frac{n(n-1)}{2} + n = \frac{(n+1)n}{2}$개이다.

**(1)** $n$에 대한 귀납으로 증명한다. $n = 1$이면 행렬은 $(1)$이고 행렬식은 $1$이다. $n \ge 2$라 하고 $V = V(r_1, \dots, r_n)$이라 하자. 첫째 행의 $-1$배를 다른 모든 행에 더해도 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (4)와 (2)의 (iii)에 의해 행렬식은 같다. 새 행렬의 첫째 열은 $e_1$이므로 (5)의 (i)에 의해 $\det V = \det W$이다. 여기서 $W$는 $1 \le j, k \le n - 1$에서 $(j, k)$ 성분이 $r_{j+1}^{\,k} - r_1^{\,k}$인 행렬이다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (11)의 (i)에 의해
$$
\begin{aligned}
&r_{j+1}^{\,k} - r_1^{\,k} = (r_{j+1} - r_1) \\
&\quad \cdot \sum_{i=0}^{k-1} r_{j+1}^{\,i}\, r_1^{\,k-1-i}
\end{aligned}
$$
이다. 행마다 $r_{j+1} - r_1$을 묶어 내면((1)의 (ii)) $\det W = \bigl(\prod_{j=2}^{n} (r_j - r_1)\bigr) \det W'$이고, $W'$의 $(j, k)$ 성분은 $\sum_{i=1}^{k} r_{j+1}^{\,i-1}\, r_1^{\,k-i}$이다. $i \le k$이면 $r_1^{\,k-i}$, $i > k$이면 $0$을 $(i, k)$ 성분으로 하는 위삼각행렬 $U$에 대하여 $W' = V(r_2, \dots, r_n)\,U$이고, $U$의 대각성분은 모두 $1$이므로 (5)의 (ii)에 의해 $\det U = 1$이다. [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (3)과 귀납 가정에 의해 $\det W' = \prod_{2 \le i < j \le n} (r_j - r_i)$이다. $i = 1$인 순서쌍과 $i \ge 2$인 순서쌍으로 나누어 곱하면 원하는 등식이다. 전치행렬에 관한 문장은 [[minor-ideals-are-invariant|동치인 행렬의 소행렬식 아이디얼]]의 (1)의 (ii)이다.

**(2)** 열 $1, \gamma, \dots, \gamma^{n-1}$에 대하여 $(j, k)$ 성분이 $\sigma_j(\gamma^{k-1}) = r_j^{\,k-1}$인 행렬은 $V(r_1, \dots, r_n)$이다. 판별식의 (1)의 (i)과 (1)에 의해 왼쪽은 $\prod_{i<j} (r_j - r_i)^2$이고 $(r_j - r_i)^2 = (r_i - r_j)^2$이다.

**(3)** 수체의 노름과 대각합의 (5)의 (i)에 의해 $\mathbb{C}[X]$에서 $f = \prod_{j=1}^{n} (X - r_j)$이다. $j$를 고정하고 $f = (X - r_j)\,g_j$, $g_j = \prod_{i \ne j} (X - r_i)$로 쓰면 형식적 도함수의 (3)에 의해 $f' = g_j + (X - r_j)\,g_j'$이므로
$$
f'(r_j) = g_j(r_j) = \prod_{i \ne j} (r_j - r_i)
$$
이다. 형식적 도함수의 (7)에 의해 $f'$은 $\iota(\mathbb{Q})[X]$에서 셈한 것과 같으므로 $f'(\gamma) \in K$이고, 수체의 매장의 (1)의 (ii)에 의해 $\sigma_j(f'(\gamma)) = f'(r_j)$이다. 노름은 매장의 값의 곱이므로
$$
\begin{aligned}
&\iota\bigl(\operatorname{Nm}_K(f'(\gamma))\bigr) \\
&\quad = \prod_{j=1}^{n} \prod_{i \ne j} (r_j - r_i)
\end{aligned}
$$
이다. 이것은 $i \ne j$인 모든 순서쌍 $(i, j)$에 걸친 곱이고, $i < j$인 것과 $i > j$인 것으로 나누면
$$
\begin{aligned}
&\prod_{1 \le i < j \le n} (r_j - r_i)(r_i - r_j) \\
&\quad = (-1)^{\frac{n(n-1)}{2}} \\
&\qquad \cdot \prod_{1 \le i < j \le n} (r_i - r_j)^2
\end{aligned}
$$
이다. (2)를 쓰고 양변에 $(-1)^{\frac{n(n-1)}{2}}$을 곱한다. $\iota$는 단사이다.

**(4)** $\sigma_j(\gamma + \iota(q)) = r_j + \iota(q)$이므로 차 $r_i - r_j$가 그대로이고, $\sigma_j(\iota(q)\gamma) = \iota(q)\,r_j$이므로 차마다 $\iota(q)$가 곱해진다. (2)의 곱에는 차의 제곱이 $\frac{n(n-1)}{2}$개 있으므로 $q^{n(n-1)}$이 나온다.

**(5)** (i)은 $\operatorname{Tr}_K(1) = 1$이다. (ii), (iii) $g^{\iota} = \prod_j (X - r_j)$이다. $n = 2$이면 삼차식의 판별식의 (7)에 의해 $\iota(b^2 - 4c) = (r_1 - r_2)^2$이고, $n = 3$이면 그 항목의 (2)에 의해 $\iota(\mathfrak{D}(g)) = (r_1 - r_2)^2 (r_2 - r_3)^2 (r_3 - r_1)^2$이다. (2)와 견준다. 마지막 식은 그 항목의 (3)의 (i)이다.

**(6)** 왼쪽을 $A$라 하자. $A$의 원소는 차수가 $n - 1$ 이하인 $u \in \mathbb{Z}[X]$의 값이므로 오른쪽에 속한다. 거꾸로를 보인다. [[ring-of-integers-of-a-number-field|수체의 정수환]]의 (4)에 의해 $\gamma$의 최소다항식의 계수는 $\iota(\mathbb{Z})$에 속하므로 $\gamma^n$은 $1, \gamma, \dots, \gamma^{n-1}$의 정수 계수 일차결합이다. 따라서 $0 \le k \le n - 1$인 모든 $k$에서 $\gamma \cdot \gamma^k \in A$이고, [[algebraic-integer|대수적 정수]]의 (4)의 (i)에 의해 $x \in A$이면 $\gamma x \in A$이다. $1 \in A$에서 시작하는 귀납으로 모든 $k \ge 0$에서 $\gamma^k \in A$이고, 그 정수 계수 일차결합인 $u^{\iota}(\gamma)$도 $A$에 속한다. 오른쪽은 $u$에 $u^{\iota}(\gamma)$를 대응시키는 환 준동형([[evaluation-homomorphism|대입 준동형]]의 (6))의 상이므로 부분환이고, $\gamma \in \mathcal{O}_K$이므로 $\mathcal{O}_K$에 포함된다. $1, \gamma, \dots, \gamma^{n-1}$은 $K$의 기저이므로 정수 계수로도 일차독립이고, $A$의 $\mathbb{Z}$-기저이다. $\gamma = \sqrt{d}$이면 $n = 2$이고 $A = \{\iota(x) + \iota(y)\sqrt{d} : x, y \in \mathbb{Z}\}$이므로 마지막 문장은 두 정의를 견준 것이다.
:::

## 예시와 반례

:::example[2 의 세제곱근]
$\theta = \iota(\sqrt[3]{2})$이고 $K = \iota(\mathbb{Q})(\theta)$라 합시다. $X^3 - 2$는 $\mathbb{Q}$ 위에서 기약이고 $f'(\theta) = \iota(3)\theta^2$입니다. $\operatorname{Nm}_K(\theta) = 2$이므로 $\operatorname{Nm}_K(f'(\theta)) = 3^3 \cdot 2^2 = 108$이고, $n = 3$일 때 부호는 $(-1)^3 = -1$이므로 판별식은 $-108$입니다. (5)의 (iii)으로 셈해도 $-27 \cdot (-2)^2 = -108$입니다.
:::

:::example[차수가 4 인 예]
$1$의 원시 $8$제곱근 $\omega_8$은 $X^4 + 1$의 근이고 $K = \iota(\mathbb{Q})(\omega_8)$의 차수는 $4$입니다. $f'(\omega_8) = \iota(4)\omega_8^3$이고 $\operatorname{Nm}_K(\omega_8) = 1$이므로 노름은 $4^4 = 256$입니다. 순서쌍이 $6$개이므로 부호는 $(-1)^6 = 1$이고, $\operatorname{disc}_K(1, \omega_8, \omega_8^2, \omega_8^3) = 256$입니다. 네 근을 직접 빼어 곱하는 것보다 셈이 짧습니다.
:::

:::counterexample[원시원이 정수환에 들지 않으면 판별식이 Δ_K 보다 작을 수 있다]
(2)–(5)는 $\gamma$가 대수적 정수가 아니어도 성립합니다. 그러나 그때의 값은 $\Delta_K$와 견줄 수 없습니다. $K = \iota(\mathbb{Q})(\sqrt{3})$에서 $\gamma = \frac{\sqrt{3}}{2}$의 최소다항식은 $X^2 - \frac{3}{4}$이므로 판별식은 $3$입니다. $\Delta_K = 12$보다 작습니다. (4)로도 $\bigl(\frac{1}{2}\bigr)^2 \cdot 12 = 3$입니다. (6)의 등식도 깨집니다. $\gamma^2 = \iota\bigl(\tfrac{3}{4}\bigr)$은 $1$과 $\gamma$의 정수 계수 일차결합이 아닙니다.
:::

:::counterexample[원시원이 아니면 (3)의 식이 맞지 않는다]
$K = \iota(\mathbb{Q})(\sqrt{2})$에서 $\gamma = \iota(5)$는 원시원이 아닙니다. 그 최소다항식은 $X - \iota(5)$이고 도함수는 $1$이므로 $-\operatorname{Nm}_K(1) = -1$입니다. 그러나 $\operatorname{disc}_K(1, \iota(5)) = 0$입니다. (2)는 그대로 성립합니다. 두 매장의 값이 모두 $5$여서 차가 $0$입니다.
:::

## 확인 질문

:::check[이차 수체에서 1, √d 의 판별식을 세 가지로 셈하면 무엇이 나올까요?]
근의 차로는 $(\sqrt{d} - (-\sqrt{d}))^2 = (2\sqrt{d})^2 = 4d$, 도함수로는 $(-1)^1 \operatorname{Nm}_K(2\sqrt{d}) = -(4 \cdot (-d)) = 4d$, 계수로는 $0^2 - 4 \cdot (-d) = 4d$입니다.
:::

:::check[γ 를 γ + 1 로 바꾸면 ι(ℤ)[γ] 는 달라질까요?]
$\gamma \in \mathcal{O}_K$가 원시원이면 달라지지 않습니다. $\gamma + 1 \in \iota(\mathbb{Z})[\gamma]$이고 $\gamma = (\gamma + 1) - 1$이므로 두 부분환이 서로를 포함합니다. 판별식이 같다는 (4)와도 맞습니다. 최소다항식은 달라지므로, 다루기 쉬운 다항식을 얻으려고 이렇게 옮길 때가 있습니다.
:::

:::check[f 의 근 가운데 같은 것이 있을 수 있을까요?]
$\gamma$가 원시원이면 없습니다. 최소다항식은 $\iota(\mathbb{Q})$ 위에서 기약이고 서로 다른 매장이 $\gamma$를 서로 다른 값으로 보냅니다. 그래서 (2)의 오른쪽이 $0$이 아니고, 이것은 $1, \gamma, \dots, \gamma^{n-1}$이 기저라는 것과 맞습니다.
:::

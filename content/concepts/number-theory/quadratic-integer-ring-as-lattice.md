---
title: 이차 수체의 정수 기저
title_en: Integral Basis of a Quadratic Field
aliases: [표준 정수 기저, 정수환의 덧셈 구조, 정수환은 자유 ℤ-가군, integral basis, ring of integers as a free ℤ-module, 곱셈 행렬]
kind: proposition
field: number-theory
msc: ["11R11", "11R04", "13C10"]
level: undergrad
summary: 정수환 𝒪_d 의 덧셈군을 ℤ-가군으로 보면 정수배는 ι(n) 을 곱하는 것이고, 1, √d(d 를 4 로 나눈 나머지가 2, 3) 또는 1, (1 + √d)/2(나머지가 1)가 그 기저이므로 𝒪_d 는 자유 계수 2 인 자유 ℤ-가군이다. 이 기저의 좌표로 켤레, 노름, 대각합, 곱셈을 정수의 식으로 쓰고, α 를 곱하는 것이 정수 행렬 A_α 를 곱하는 것이며 그 행렬식이 노름임을 보인다. α 를 자연수 n 으로 나눈 것이 정수환에 드는 것은 정확히 n 이 두 좌표를 나눌 때이고, 체의 모든 원소는 어떤 자연수를 곱하면 정수환에 든다.
requires: [divisibility, rational-numbers-field, complex-field, ring-basic-properties, power-in-a-group, subring, integral-domain, module, modules-vector-spaces-and-abelian-groups, direct-sum-of-modules, independence-and-basis-of-modules, free-module, rank-of-free-module-over-a-domain, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, splitting-fields-in-complex-numbers, squarefree-integer-for-quadratic-fields, quadratic-field, conjugation-on-quadratic-field, norm-and-trace-in-quadratic-field, ring-of-integers-of-quadratic-field, integral-basis-of-quadratic-field]
proof: full
sources:
  - ref: chen-napkin
    loc: "The ring of integers 장, The ring of integers 절, Example [Rationalizing the denominator] alg-NT/norm-trace.tex:310–316, Theorem [K = ℚ·O_K] :319–330, Theorem [O_K is a free ℤ-module of rank n] :399–410 와 그 뒤 문단 :412–419"
    checked: original
    note: "319–330행의 정리는 수체 K 의 모든 원소 x 에 nx ∈ O_K 인 정수 n 이 있다고 진술하고, 증명은 최소다항식이나 노름을 써 보라는 연습문제로 남긴다. 310–316행의 예는 1/(4 + √3) = (4 − √3)/13 으로 그 경우를 보인다. 예시 '분모 없애기' 는 같은 계산을 1/(5 + √3) 에서 한 것이다. 이 항목의 (6)은 그 정리를 이차 수체에서 진술하고 기저의 좌표로 증명한 것이다. 399–408행의 정리는 차수 n 인 수체의 O_K 가 자유 계수 n 인 자유 ℤ-가군이라고 진술하고 증명을 뒤 장으로 미룬다. 이 항목의 (2)는 n = 2 의 경우를 정수환의 꼴로 직접 보인 것이다. 412–419행은 O_K 를 K 안의 격자로 본다고 적는다."
  - ref: stein-algebraic-number-theory
    loc: "2.3.2절, Lemma 2.3.19, p.32; 2.4절, Proposition 2.4.5, p.35; Definition 2.4.2, p.33; 2.3.2절, Example 2.3.15, p.30"
    checked: original
    note: "Lemma 2.3.19 는 ℚO_K = K 를, 최소다항식의 계수의 분모의 최소공배수 d 에 대하여 dα 의 최소다항식이 정수 계수라는 것으로 증명한다. 이 항목의 (6)은 같은 사실을 좌표의 공분모로 증명했다. Proposition 2.4.5 는 O_K 가 K 안의 격자, 곧 ℚO_K = K 이고 계수가 [K : ℚ] 인 아벨군이라고 진술한다. Definition 2.4.2 는 원소의 노름과 대각합을 그 원소를 곱하는 ℚ-선형사상의 행렬식과 대각합으로 정의하고, Example 2.3.15 는 ℚ(√5) 의 기저 1, √5 에서 a + b√5 의 행렬이 a, 5b / b, a 라고 적는다. 이 항목의 (4)는 같은 행렬을 정수환의 기저에서 만든 것이고, 정수 성분이 된다는 것과 행렬식이 노름이라는 것을 진술한다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자 확인. 출처 오기 주장을 원문과 대조했다"
updated: 2026-12-16
---

:::statement
$\iota(\mathbb{Q})$, $\iota(\mathbb{Z})$, $\sqrt{d}$, 이차 수체 $\iota(\mathbb{Q})(\sqrt{d})$, 유리수를 복소수 자리에 쓰는 약속, $\sigma_d$, $\operatorname{Nm}_d$, $\operatorname{Tr}_d$, 정수환 $\mathcal{O}_d$는 [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 것이다. 가군과 스칼라배는 [[module|가군]], 아벨군을 $\mathbb{Z}$-가군으로 보는 약속은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2), $R^n$은 [[direct-sum-of-modules|가군의 유한 직합]]의 (3), 일차독립, 기저, 좌표벡터 $[\alpha]_{\mathcal{B}}$, 표준기저 $e_1$, $e_2$는 [[independence-and-basis-of-modules|가군의 일차독립과 기저]], 자유 가군은 [[free-module|자유 가군과 기저의 보편 성질]], 자유 계수와 $\cong$은 [[rank-of-free-module-over-a-domain|정역 위의 자유 가군의 자유 계수]]의 것이다. 정수 성분의 행렬과 $M_{2 \times 2}(\mathbb{Z})$는 [[matrix-over-a-ring|가환환 위의 행렬]], 행렬과 열의 곱 $Mx$와 행렬의 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이다. 나누어떨어짐 $n \mid a$는 [[divisibility|나누어떨어짐]]의 것이다.

**설정.** $d$는 $1$이 아닌 제곱 인수가 없는 정수이다([[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]). $d \equiv 1 \pmod 4$이면 $k = \frac{d - 1}{4}$로 둔다. [[integral-basis-of-quadratic-field|이차 수체의 정수환의 꼴]]의 (2)의 (ii)에 의해 $k$는 정수이다.

**표준 정수 기저.** $\mathcal{O}_d$의 원소의 길이 $2$인 열을, $d \equiv 2$이거나 $d \equiv 3 \pmod 4$이면 $1, \sqrt{d}$로, $d \equiv 1 \pmod 4$이면 $1, \frac{1 + \sqrt{d}}{2}$로 정하고, 이것을 $\mathcal{O}_d$의 **표준 정수 기저**라 하여 $\mathcal{E}_d$로 쓴다. 아래 (1)의 $\mathbb{Z}$-가군 $\mathcal{O}_d$의 아무 기저는 **$\mathcal{O}_d$의 $\mathbb{Z}$-기저**라 한다.

1. ($\mathbb{Z}$-가군) $(\mathcal{O}_d, +)$는 아벨군이고, 가군과 벡터공간·아벨군의 (2)의 약속으로 $\mathbb{Z}$-가군이다. 이 $\mathbb{Z}$-가군에서 정수 $n$과 $\alpha \in \mathcal{O}_d$의 스칼라배는
   $$
   n\alpha = n \cdot \alpha = \iota(n)\,\alpha
   $$
   이다. 여기서 맨 오른쪽은 $\mathbb{C}$에서의 곱이다.
2. (자유 가군) $\mathcal{E}_d$는 $\mathbb{Z}$-가군 $\mathcal{O}_d$의 기저이다. 따라서 $\mathcal{O}_d$는 자유 계수 $2$인 자유 $\mathbb{Z}$-가군이고 $\mathbb{Z}^2 \cong \mathcal{O}_d$이며, $\mathcal{O}_d$의 $\mathbb{Z}$-기저는 모두 길이가 $2$이다. $\alpha \in \mathcal{O}_d$의 좌표벡터 $[\alpha]_{\mathcal{E}_d} = (m, n) \in \mathbb{Z}^2$는 $d \equiv 2$이거나 $d \equiv 3 \pmod 4$이면 $\alpha = m + n\sqrt{d}$, $d \equiv 1 \pmod 4$이면 $\alpha = m + n \cdot \frac{1 + \sqrt{d}}{2}$인 하나뿐인 정수의 쌍이다. $\alpha, \beta \in \mathcal{O}_d$이고 $c$가 정수이면 $[\alpha + \beta]_{\mathcal{E}_d} = [\alpha]_{\mathcal{E}_d} + [\beta]_{\mathcal{E}_d}$이고 $[\iota(c)\alpha]_{\mathcal{E}_d} = c\,[\alpha]_{\mathcal{E}_d}$이다.
3. (좌표로 쓴 켤레, 노름, 대각합) $\alpha \in \mathcal{O}_d$이고 $[\alpha]_{\mathcal{E}_d} = (m, n)$이라 하자.
   - (i) $d \equiv 2$이거나 $d \equiv 3 \pmod 4$이면 $[\sigma_d(\alpha)]_{\mathcal{E}_d} = (m, -n)$이고
     $$
     \begin{aligned}
     \operatorname{Nm}_d(\alpha) &= m^2 - dn^2, \\
     \operatorname{Tr}_d(\alpha) &= 2m
     \end{aligned}
     $$
     이다.
   - (ii) $d \equiv 1 \pmod 4$이면 $[\sigma_d(\alpha)]_{\mathcal{E}_d} = (m + n, -n)$이고
     $$
     \begin{aligned}
     \operatorname{Nm}_d(\alpha) &= m^2 + mn - kn^2, \\
     \operatorname{Tr}_d(\alpha) &= 2m + n
     \end{aligned}
     $$
     이다.
4. (곱셈의 행렬) $\alpha \in \mathcal{O}_d$이고 $[\alpha]_{\mathcal{E}_d} = (m, n)$이라 하자. 정수 성분의 행렬 $A_\alpha \in M_{2 \times 2}(\mathbb{Z})$를 $d \equiv 2, 3 \pmod 4$이면
   $$
   A_\alpha = \begin{pmatrix} m & dn \\ n & m \end{pmatrix},
   $$
   $d \equiv 1 \pmod 4$이면
   $$
   A_\alpha = \begin{pmatrix} m & kn \\ n & m + n \end{pmatrix}
   $$
   로 둔다. 그러면 다음이 성립한다.
   - (i) 모든 $\beta \in \mathcal{O}_d$에서 $[\alpha\beta]_{\mathcal{E}_d} = A_\alpha\,[\beta]_{\mathcal{E}_d}$이다. 특히 $\mathcal{E}_d$의 첫째 항과 둘째 항에 $\alpha$를 곱한 두 원소의 좌표벡터는 각각 $A_\alpha$의 첫째 열과 둘째 열이다. $\beta$에서의 값이 $\alpha\beta$인 함수 $\mathcal{O}_d \to \mathcal{O}_d$는 $\mathbb{Z}$-준동형이다.
   - (ii) $\det A_\alpha = \operatorname{Nm}_d(\alpha)$이고, $A_\alpha$의 두 대각성분의 합은 $\operatorname{Tr}_d(\alpha)$이다.
5. (자연수로 나누기) $n$이 자연수이고 $\alpha \in \mathcal{O}_d$이며 $[\alpha]_{\mathcal{E}_d} = (r_1, r_2)$라 하자. $\alpha = \iota(n)\beta$인 $\beta \in \mathcal{O}_d$가 있는 것은 정확히 $n \mid r_1$이고 $n \mid r_2$일 때이다. 이때 그런 $\beta$는 하나뿐이고, $r_1 = nc_1$, $r_2 = nc_2$인 정수 $c_1$, $c_2$에 대하여 $[\beta]_{\mathcal{E}_d} = (c_1, c_2)$이다.
6. (분모 없애기) 모든 $\gamma \in \iota(\mathbb{Q})(\sqrt{d})$에 대하여 $\iota(n)\gamma \in \mathcal{O}_d$인 자연수 $n$이 있다.
:::

:::english
$\iota(\mathbb{Q})$, $\iota(\mathbb{Z})$, $\sqrt{d}$, the quadratic field $\iota(\mathbb{Q})(\sqrt{d})$ with the convention for rational numbers, $\sigma_d$, $\operatorname{Nm}_d$, $\operatorname{Tr}_d$ and the ring of integers $\mathcal{O}_d$ are as in the entry on the ring of integers of a quadratic field. Modules and scalar multiplication, the convention regarding abelian groups as $\mathbb{Z}$-modules, $R^n$, linear independence, bases, coordinate vectors $[\alpha]_{\mathcal{B}}$, the standard basis $e_1$, $e_2$, free modules, rank and $\cong$, integer matrices and $M_{2 \times 2}(\mathbb{Z})$, products of matrices and columns, determinants and divisibility are as in the respective entries.

**Setting.** $d$ is a squarefree integer other than $1$. If $d \equiv 1 \pmod 4$, put $k = \frac{d - 1}{4}$, which is an integer.

**Standard integral basis.** The sequence of length $2$ of elements of $\mathcal{O}_d$ given by $1, \sqrt{d}$ if $d \equiv 2$ or $d \equiv 3 \pmod 4$, and by $1, \frac{1 + \sqrt{d}}{2}$ if $d \equiv 1 \pmod 4$, is called the **standard integral basis** of $\mathcal{O}_d$ and written $\mathcal{E}_d$. Any basis of the $\mathbb{Z}$-module $\mathcal{O}_d$ of (1) below is called a **$\mathbb{Z}$-basis of $\mathcal{O}_d$**.

1. ($\mathbb{Z}$-module) $(\mathcal{O}_d, +)$ is an abelian group and, by the convention of (2) of the entry on modules, vector spaces and abelian groups, a $\mathbb{Z}$-module. In this $\mathbb{Z}$-module the scalar multiple of $\alpha \in \mathcal{O}_d$ by an integer $n$ is
   $$
   n\alpha = n \cdot \alpha = \iota(n)\,\alpha,
   $$
   where the right-hand side is the product in $\mathbb{C}$.
2. (Free module) $\mathcal{E}_d$ is a basis of the $\mathbb{Z}$-module $\mathcal{O}_d$. Hence $\mathcal{O}_d$ is a free $\mathbb{Z}$-module of rank $2$, $\mathbb{Z}^2 \cong \mathcal{O}_d$, and every $\mathbb{Z}$-basis of $\mathcal{O}_d$ has length $2$. The coordinate vector $[\alpha]_{\mathcal{E}_d} = (m, n) \in \mathbb{Z}^2$ of $\alpha \in \mathcal{O}_d$ is the unique pair of integers with $\alpha = m + n\sqrt{d}$ if $d \equiv 2$ or $d \equiv 3 \pmod 4$, and with $\alpha = m + n \cdot \frac{1 + \sqrt{d}}{2}$ if $d \equiv 1 \pmod 4$. For $\alpha, \beta \in \mathcal{O}_d$ and an integer $c$, $[\alpha + \beta]_{\mathcal{E}_d} = [\alpha]_{\mathcal{E}_d} + [\beta]_{\mathcal{E}_d}$ and $[\iota(c)\alpha]_{\mathcal{E}_d} = c\,[\alpha]_{\mathcal{E}_d}$.
3. (Conjugate, norm and trace in coordinates) Let $\alpha \in \mathcal{O}_d$ with $[\alpha]_{\mathcal{E}_d} = (m, n)$.
   - (i) If $d \equiv 2$ or $d \equiv 3 \pmod 4$, then $[\sigma_d(\alpha)]_{\mathcal{E}_d} = (m, -n)$ and
     $$
     \begin{aligned}
     \operatorname{Nm}_d(\alpha) &= m^2 - dn^2, \\
     \operatorname{Tr}_d(\alpha) &= 2m.
     \end{aligned}
     $$
   - (ii) If $d \equiv 1 \pmod 4$, then $[\sigma_d(\alpha)]_{\mathcal{E}_d} = (m + n, -n)$ and
     $$
     \begin{aligned}
     \operatorname{Nm}_d(\alpha) &= m^2 + mn - kn^2, \\
     \operatorname{Tr}_d(\alpha) &= 2m + n.
     \end{aligned}
     $$
4. (Multiplication matrix) Let $\alpha \in \mathcal{O}_d$ with $[\alpha]_{\mathcal{E}_d} = (m, n)$, and let $A_\alpha \in M_{2 \times 2}(\mathbb{Z})$ be
   $$
   A_\alpha = \begin{pmatrix} m & dn \\ n & m \end{pmatrix}
   $$
   if $d \equiv 2, 3 \pmod 4$, and
   $$
   A_\alpha = \begin{pmatrix} m & kn \\ n & m + n \end{pmatrix}
   $$
   if $d \equiv 1 \pmod 4$.
   Then:
   - (i) For every $\beta \in \mathcal{O}_d$, $[\alpha\beta]_{\mathcal{E}_d} = A_\alpha\,[\beta]_{\mathcal{E}_d}$. In particular, the coordinate vectors of $\alpha$ times the first and second terms of $\mathcal{E}_d$ are the first and second columns of $A_\alpha$. The function $\mathcal{O}_d \to \mathcal{O}_d$ with value $\alpha\beta$ at $\beta$ is a $\mathbb{Z}$-homomorphism.
   - (ii) $\det A_\alpha = \operatorname{Nm}_d(\alpha)$, and the sum of the two diagonal entries of $A_\alpha$ is $\operatorname{Tr}_d(\alpha)$.
5. (Dividing by a natural number) Let $n$ be a natural number, $\alpha \in \mathcal{O}_d$ and $[\alpha]_{\mathcal{E}_d} = (r_1, r_2)$. There is $\beta \in \mathcal{O}_d$ with $\alpha = \iota(n)\beta$ exactly when $n \mid r_1$ and $n \mid r_2$. In that case such $\beta$ is unique, and $[\beta]_{\mathcal{E}_d} = (c_1, c_2)$ for the integers $c_1$, $c_2$ with $r_1 = nc_1$, $r_2 = nc_2$.
6. (Clearing denominators) For every $\gamma \in \iota(\mathbb{Q})(\sqrt{d})$ there is a natural number $n$ with $\iota(n)\gamma \in \mathcal{O}_d$.
:::

## 직관

정수환의 꼴의 항목은 $\mathcal{O}_d$의 원소를 정수 두 개 $(m, n)$로 정확히 한 가지로 적을 수 있다고 말합니다. 이것을 가군의 말로 옮기면 $\mathcal{O}_d$가 $\mathbb{Z}^2$과 같은 모양의 자유 $\mathbb{Z}$-가군이라는 것이고, 그 좌표를 평면의 격자점으로 그리면 $\mathcal{O}_d$는 이차 수체 안에 놓인 격자처럼 보입니다.

좌표가 생기면 정수환의 계산이 모두 정수의 계산이 됩니다. $\alpha$를 곱하는 것은 정수 행렬 $A_\alpha$를 곱하는 것이고, 그 행렬식이 노름입니다. 이것은 노름과 대각합의 항목의 (7)의 유리수 행렬과 같은 생각인데, 기저를 $1, \sqrt{d}$ 대신 표준 정수 기저로 잡았기 때문에 성분이 정수가 됩니다. $d \equiv 1 \pmod 4$에서 $1, \sqrt{d}$로 잡으면 $\frac{1 + \sqrt{d}}{2}$의 행렬은 성분이 $\frac{1}{2}$인 유리수 행렬입니다.

## 증명

:::idea
덧셈군의 $n$배는 환 $\mathbb{C}$에서 $n \cdot 1 = \iota(n)$을 곱하는 것이다. 그러면 기저라는 것은 정수환의 꼴의 "정수 $m$, $n$이 하나뿐이다"를 다시 말한 것이고, 나머지는 $\frac{1 + \sqrt{d}}{2}$의 제곱과 켤레를 정수환의 꼴의 (3)으로 바꿔 계산한 것이다.
:::

:::hint
$d \equiv 1 \pmod 4$에서 둘째 기저 원소를 이 증명 안에서 $\theta$로 쓰면 $\theta^2 = \theta + \iota(k)$이고 $\sigma_d(\theta) = 1 - \theta$이다.
:::

:::hint
(5)는 $\beta = \iota(n)^{-1}\alpha$를 정수환의 꼴의 (2)의 (iii)의 유리수 좌표로 적어 판정한다.
:::

:::proof
**쓰는 이름.** 이 증명 안에서 $\mathcal{E}_d$의 둘째 항을 $\theta$로 쓴다. 곧 $d \equiv 2, 3 \pmod 4$이면 $\theta = \sqrt{d}$, $d \equiv 1 \pmod 4$이면 $\theta = \frac{1 + \sqrt{d}}{2}$이다. [[integral-basis-of-quadratic-field|이차 수체의 정수환의 꼴]]의 (1)의 (iii)과 (3)에 의해 $\theta \in \mathcal{O}_d$이고, [[ring-of-integers-of-quadratic-field|이차 수체의 정수환]]의 (1)에 의해 $1 \in \mathcal{O}_d$이다.

**(1)** 이차 수체의 정수환의 (1)에 의해 $\mathcal{O}_d$는 $\mathbb{C}$의 부분환이므로 [[subring|부분환]]의 (1)에 의해 $(\mathcal{O}_d, +)$는 $(\mathbb{C}, +)$의 부분군이고 아벨군이다. [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)의 (i), (ii)에 의해 $\mathcal{O}_d$는 정수배 $n \cdot \alpha$를 스칼라배로 하는 $\mathbb{Z}$-가군이고 $n\alpha = n \cdot \alpha$이다. [[power-in-a-group|군의 거듭제곱]]의 (4), (5)에 의해 군 $(\mathcal{O}_d, +)$에서의 $n \cdot \alpha$는 군 $(\mathbb{C}, +)$에서의 $n \cdot \alpha$와 같다. [[ring-basic-properties|환의 기본 성질]]의 (6)에 의해 환 $\mathbb{C}$에서 $n \cdot \alpha = (n \cdot 1)\alpha$이고, [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 (1)의 (i)을 $\mathbb{C}$ 자신에 쓰면 $n \cdot 1 = \iota(n)$이다.

**(2)** (1)에 의해 정수 $r_1$, $r_2$에 대하여 $\mathbb{Z}$-가군의 합 $r_1 1 + r_2 \theta$는 $\mathbb{C}$에서의 $\iota(r_1) + \iota(r_2)\theta = r_1 + r_2\theta$이다. 이차 수체의 정수환의 꼴의 (2)의 (i), (ii)와 (iii)의 마지막 문장에 의해, 모든 $\alpha \in \mathcal{O}_d$마다 $\alpha = r_1 + r_2\theta$인 $(r_1, r_2) \in \mathbb{Z}^2$이 정확히 하나 있다. [[independence-and-basis-of-modules|가군의 일차독립과 기저]]의 (2)에 의해 $\mathcal{E}_d$는 $\mathcal{O}_d$의 기저이고, 같은 항목의 (3)에 의해 $[\alpha]_{\mathcal{E}_d}$는 그 $(r_1, r_2)$이며 좌표벡터는 합과 스칼라배를 지킨다. 스칼라배 $c\alpha$는 (1)에 의해 $\iota(c)\alpha$이다.

[[free-module|자유 가군과 기저의 보편 성질]]의 정의에 의해 $\mathcal{O}_d$는 자유 가군이다. [[integral-domain|정역]]의 (2)에 의해 $\mathbb{Z}$는 정역이므로 [[rank-of-free-module-over-a-domain|정역 위의 자유 가군의 자유 계수]]의 (3)에 의해 $\mathcal{O}_d$의 기저는 모두 길이가 같아 $2$이고, 자유 계수가 $2$이며, 같은 항목의 (4)의 (i)에 의해 $\mathcal{O}_d \cong \mathbb{Z}^2$이다.

**(3)** [[conjugation-on-quadratic-field|이차 수체의 켤레]]의 (1)의 (i), (iii)에 의해 $\sigma_d$는 합과 곱을 지키고 $\iota(\mathbb{Q})$의 원소를 고정하므로 $\sigma_d(m + n\theta) = m + n\,\sigma_d(\theta)$이다.

(i) $\sigma_d(\sqrt{d}) = -\sqrt{d}$이므로 $\sigma_d(\alpha) = m + (-n)\sqrt{d}$이고, 좌표는 $(m, -n)$이다. 노름과 대각합은 [[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (1)이다.

(ii) 정수환의 꼴의 (3)에 의해 $\sigma_d(\theta) = 1 - \theta$이므로 $\sigma_d(\alpha) = m + n(1 - \theta) = (m + n) + (-n)\theta$이고 좌표는 $(m + n, -n)$이다. 같은 (3)의 $\theta^2 = \theta + \iota(k)$를 쓰면
$$
\begin{aligned}
\alpha\,\sigma_d(\alpha) &= (m + n\theta)\bigl((m + n) - n\theta\bigr) \\
&= m(m + n) + n^2\theta - n^2\theta^2 \\
&= m^2 + mn - kn^2
\end{aligned}
$$
이고 $\alpha + \sigma_d(\alpha) = 2m + n$이다. 둘째 줄에서 $\theta$의 계수는 $-mn + n(m + n) = n^2$이다. 노름과 대각합의 정의에 의해 노름과 대각합은 이 정수이다.

**(4)** (i) $[\beta]_{\mathcal{E}_d} = (u, v)$라 하자. $d \equiv 2, 3 \pmod 4$이면 [[quadratic-field|이차 수체]]의 (2)의 곱의 식에 의해
$$
\alpha\beta = (mu + dnv) + (mv + nu)\sqrt{d}
$$
이다. $d \equiv 1 \pmod 4$이면 $\theta^2 = \theta + \iota(k)$에 의해
$$
\begin{aligned}
\alpha\beta &= mu + (mv + nu)\theta + nv\,\theta^2 \\
&= (mu + knv) + (mv + nu + nv)\theta
\end{aligned}
$$
이다. (2)의 좌표의 유일성에 의해 $[\alpha\beta]_{\mathcal{E}_d}$는 각각 $(mu + dnv, nu + mv)$와 $(mu + knv, nu + (m + n)v)$이고, [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 행렬과 열의 곱의 정의에 의해 이것은 $A_\alpha(u, v)$이다. $[1]_{\mathcal{E}_d} = e_1$, $[\theta]_{\mathcal{E}_d} = e_2$이므로(가군의 일차독립과 기저의 (3)) $A_\alpha e_1$과 $A_\alpha e_2$, 곧 $A_\alpha$의 두 열이 $\alpha \cdot 1$과 $\alpha\theta$의 좌표벡터이다. $\alpha(\beta + \beta') = \alpha\beta + \alpha\beta'$이고 (1)에 의해 $\alpha(c\beta) = \alpha\,\iota(c)\beta = c(\alpha\beta)$이므로 $\beta$를 $\alpha\beta$로 보내는 함수는 $\mathbb{Z}$-준동형이다.

(ii) [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (3)에 의해 $\det A_\alpha$는 $d \equiv 2, 3 \pmod 4$이면 $m^2 - dn^2$, $d \equiv 1 \pmod 4$이면 $m(m + n) - kn^2$이고, 대각성분의 합은 각각 $2m$과 $2m + n$이다. (3)에 의해 이것이 노름과 대각합이다.

**(5)** $n$은 $0$이 아니므로 $\iota(n) \ne 0$이다(ℂ 안의 분해체의 (1)의 (ii)에 의해 $\iota_{\mathbb{Q}}$는 단사이다). $\alpha = \iota(n)\beta$이면 $\beta = \iota(n)^{-1}\alpha = \iota(\tfrac{1}{n})\alpha$이므로 그런 $\beta$는 많아야 하나이고, $\iota(\frac{1}{n})\alpha = \frac{r_1}{n} + \frac{r_2}{n}\theta$이다. 정수환의 꼴의 (2)의 (iii)에 의해 이 원소가 $\mathcal{O}_d$에 드는 것은 정확히 유리수 $\frac{r_1}{n}$, $\frac{r_2}{n}$이 정수일 때, 곧 $r_1 = nc_1$, $r_2 = nc_2$인 정수 $c_1$, $c_2$가 있을 때이고, 이것이 [[divisibility|나누어떨어짐]]의 정의에 의해 $n \mid r_1$이고 $n \mid r_2$라는 것이다. 이때 그 좌표는 $(c_1, c_2)$이다.

**(6)** 정수환의 꼴의 (2)의 (iii)에 의해 $\gamma = u + v\theta$인 유리수 $u$, $v$가 있다. [[rational-numbers-field|유리수체]]의 (3)에 의해 $nu$와 $nv$가 정수인 자연수 $n$이 있다. 그러면 $\iota(n)\gamma = nu + nv\,\theta$이고, 정수환의 꼴의 (2)의 (iii)에 의해 이것은 $\mathcal{O}_d$의 원소이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = −7 에서의 곱셈 행렬]
$d = -7 \equiv 1 \pmod 4$이고 $k = -2$입니다. $\alpha = \frac{1 + \sqrt{-7}}{2}$는 좌표가 $(0, 1)$이므로
$$
A_\alpha = \begin{pmatrix} 0 & -2 \\ 1 & 1 \end{pmatrix}
$$
이고 $\det A_\alpha = 2$, 대각성분의 합은 $1$입니다. 실제로 $\operatorname{Nm}_{-7}(\alpha) = \frac{1}{4} + \frac{7}{4} = 2$입니다. $A_\alpha$의 둘째 열 $(-2, 1)$은 $\alpha^2 = -2 + \alpha$의 좌표입니다.
:::

:::example[분모 없애기]
$d = 3$에서 $\gamma = \frac{1}{5 + \sqrt{3}}$은 $\operatorname{Nm}_3(5 + \sqrt{3}) = 25 - 3 = 22$이므로 노름과 대각합의 (2)의 (iii)에 의해 $\frac{5 - \sqrt{3}}{22}$이고, $n = 22$로 $\iota(22)\gamma = 5 - \sqrt{3} \in \mathcal{O}_3$입니다. $5 - \sqrt{3}$의 좌표 $(5, -1)$에서 $22 \nmid 5$이므로, (5)에 의해 $\gamma$ 자신은 $\mathcal{O}_3$에 들지 않습니다.
:::

:::counterexample[1 과 √5 의 계수로 판정하면 틀린다]
$d = 5$에서 $\alpha = 1 + \sqrt{5}$는 $\mathcal{O}_5$에 들고 $\iota(2)$로 나눈 $\frac{1 + \sqrt{5}}{2}$도 $\mathcal{O}_5$에 듭니다. 표준 정수 기저의 좌표로는 $1 + \sqrt{5} = 0 + 2 \cdot \frac{1 + \sqrt{5}}{2}$이라 $(0, 2)$이고 두 좌표가 $2$의 배수이니 (5)와 맞습니다. $1, \sqrt{5}$의 계수 $(1, 1)$로 판정하면 $2$로 나눌 수 없다는 틀린 결론이 나옵니다. (5)는 표준 정수 기저의 좌표에 대한 것입니다.
:::

## 확인 질문

:::check[$d = -1$에서 $\alpha = 2 + i$의 $A_\alpha$와 그 행렬식은?]
$-1 \equiv 3 \pmod 4$이므로 $A_\alpha = \begin{pmatrix} 2 & -1 \\ 1 & 2 \end{pmatrix}$이고 $\det A_\alpha = 4 + 1 = 5 = \operatorname{Nm}_{-1}(2 + i)$입니다.
:::

:::check[$\mathcal{O}_d$에 길이 $3$인 $\mathbb{Z}$-기저가 있을 수 있는가?]
없습니다. (2)에 의해 $\mathcal{O}_d$의 $\mathbb{Z}$-기저는 모두 길이가 $2$입니다.
:::

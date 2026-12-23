---
title: 수체의 판별식
title_en: Discriminant of a Number Field
aliases: [discriminant of a number field, field discriminant, absolute discriminant, Δ_K, 판별식]
kind: definition
field: number-theory
msc: ["11R29", "11R04"]
level: undergrad
summary: "수체의 판별식은 정수 기저의 판별식이고, 어느 정수 기저로 셈해도 같은 0 이 아닌 정수이다. 정수환의 원소 n 개의 열의 판별식은 이 수에 정수의 제곱을 곱한 것이며, 이차 수체에서는 앞서 정한 이차 수체의 판별식과 같다."
requires: [number-field, embeddings-of-a-number-field, ring-of-integers-of-a-number-field, discriminant-of-a-basis, integral-basis, splitting-fields-in-complex-numbers, quadratic-field, discriminant-of-quadratic-field, determinant-over-a-commutative-ring, quadratic-integer-ring-as-lattice]
proof: full
sources:
  - ref: wright-theory-of-algebraic-numbers
    loc: "7장 Integral Bases, Proposition 32 와 증명 pp.38–39, N.B. 와 판별식의 정의, Examples (1) Quadratic Number Fields p.39"
    checked: original
    note: "출처는 정수 기저의 판별식이 모두 같다는 것을 보이고 그 공통의 값을 수체의 판별식이라 한다. 이 항목의 정의와 (1)의 (i)이다. N.B. 는 정수 기저가 정확히 판별식의 절댓값이 가장 작은 기저라는 것으로 (1)의 (ii)에 해당한다. Examples 의 (1)은 이차 수체의 판별식을 매장의 값의 행렬식으로 셈한다. (6)과 같은 값이다."
  - ref: stein-algebraic-number-theory
    loc: "6.2절 Discriminants, 첫머리의 계산 p.71, Definition 6.2.2 와 Example 6.2.5 p.72, Example 6.2.8 p.74"
    checked: original
    note: "출처는 수체의 판별식을 정수환의 ℤ-기저의 판별식으로 정의하고 d_K 와 Disc(K) 로 쓴다. 첫머리는 기저를 바꾸면 행렬식이 ±1 배가 되므로 제곱이 기저에 따라 달라지지 않는다고 적는다. Example 6.2.5 와 6.2.8 은 같은 이차 수체의 판별식 5 를 셈하고, '이차 수체의 판별식'에 같은 수가 있다."
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, The discriminant of a number field 절, definition alg-NT/classgrp.tex:185–196, 뒤의 문장 :197–198, 예 [Discriminant of K = ℚ(√2)] :199–206, [Discriminant of ℚ(i)] :207–228, [Discriminant of ℚ(√5)] :229–247, exercise :248–258; Problem [Trace representation of Δ_K] alg-NT/discriminant.tex:28–48"
    checked: original
    note: "출처는 정수환의 ℤ-기저의 매장의 값으로 만든 행렬의 행렬식의 제곱을 Δ_K 로 쓴다. (4)의 식이다. 기저에 따라 달라지지 않는다는 것은 증명하지 않는다고 적는다('we will not prove this here'). 예들의 값은 '이차 수체의 판별식'의 값과 겹치고, exercise 는 (6)이다. discriminant.tex 의 Problem 은 대각합의 행렬의 행렬식과 같다는 것이다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/Discriminant/Defs.lean:36–37, discr; :42–44, discr_ne_zero; :46–49, discr_eq_discr; :64–66, discr_eq_discr_of_ringEquiv; :76–88, numberField_discr"
    checked: original
    note: "discr_ne_zero 는 (2)의 앞부분, discr_eq_discr 는 (1)의 (i)이다. discr_eq_discr_of_ringEquiv 는 환으로 동형인 두 수체의 판별식이 같다는 것으로 (5)를 품는다. numberField_discr 는 유리수체의 판별식이 1 이라는 것으로 (2)의 끝 문장이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수, 기저는 [[number-field|수체]]의 것이고, 매장은 [[embeddings-of-a-number-field|수체의 매장]], 정수환 $\mathcal{O}_K$는 [[ring-of-integers-of-a-number-field|수체의 정수환]], 열의 판별식 $\operatorname{disc}_K$는 [[discriminant-of-a-basis|수체의 원소의 열의 판별식]], 정수 기저는 [[integral-basis|정수 기저의 존재]]의 것이다. $\iota$, $\iota(\mathbb{Q})$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이다.

**정의.** $K$가 차수가 $n$인 수체라 하자. $K$의 정수 기저 $w_1, \dots, w_n$에 대하여
$$
\Delta_K = \operatorname{disc}_K(w_1, \dots, w_n)
$$
을 수체 $K$의 **판별식**(discriminant)이라 한다. 정수 기저의 존재의 (4)의 (i)에 의해 정수 기저가 있고, 아래 (1)의 (i)에 의해 이 값은 정수 기저에 따라 달라지지 않는다. $\Delta_K$는 늘 아래첨자에 수체를 적는다. 아래첨자가 정수 $d$인 이차 수체의 판별식 $\Delta_d$와의 관계는 (6)이다.

다음이 성립한다. 아래에서 $K$는 차수가 $n$인 수체이다.

1. (정수 기저와의 관계)
   - (i) $w_1, \dots, w_n$과 $w'_1, \dots, w'_n$이 $K$의 정수 기저이면 $\operatorname{disc}_K(w_1, \dots, w_n) = \operatorname{disc}_K(w'_1, \dots, w'_n)$이다.
   - (ii) $\mathcal{O}_K$의 원소의 길이 $n$인 열 $a_1, \dots, a_n$에 대하여 다음 세 조건은 서로 동치이다: $a_1, \dots, a_n$이 정수 기저이다, $\operatorname{disc}_K(a_1, \dots, a_n) = \Delta_K$이다, $|\operatorname{disc}_K(a_1, \dots, a_n)| = |\Delta_K|$이다.
2. ($0$이 아닌 정수) $\Delta_K$는 $0$이 아닌 정수이고, 음수일 수도 있다. $K$의 모든 기저의 판별식은 $\Delta_K$와 부호가 같다. $n = 1$이면, 곧 $K = \iota(\mathbb{Q})$이면 $\Delta_K = 1$이다.
3. (정수환의 원소의 열) $w_1, \dots, w_n$이 정수 기저이고 $a_1, \dots, a_n \in \mathcal{O}_K$라 하자. $a_k = \sum_{j=1}^{n} \iota(c_{j,k})\,w_j$인 정수 $c_{j,k}$를 $(j, k)$ 성분으로 하는 행렬 $C$에 대하여
   $$
   \begin{aligned}
   &\operatorname{disc}_K(a_1, \dots, a_n) \\
   &\quad = (\det C)^2\,\Delta_K
   \end{aligned}
   $$
   이다. 특히 $\Delta_K$는 정수 $\operatorname{disc}_K(a_1, \dots, a_n)$을 나누고, 그 몫은 정수의 제곱이다.
4. (매장의 값) $\operatorname{Emb}(K)$의 원소를 겹치지 않게 모두 늘어놓은 열 $\sigma_1, \dots, \sigma_n$과 정수 기저 $w_1, \dots, w_n$에 대하여, $(j, k)$ 성분이 $\sigma_j(w_k)$인 $S \in M_{n \times n}(\mathbb{C})$를 두면 $\iota(\Delta_K) = (\det S)^2$이다.
5. (매장의 상) $\sigma \in \operatorname{Emb}(K)$이면 $\Delta_{\sigma(K)} = \Delta_K$이다.
6. (이차 수체) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이면 $\Delta_K = \Delta_d$이다. 오른쪽은 [[discriminant-of-quadratic-field|이차 수체의 판별식]]의 것이다. 곧 $\Delta_K$는 $d \equiv 1 \pmod 4$이면 $d$이고, $d \equiv 2$이거나 $d \equiv 3 \pmod 4$이면 $4d$이다.
:::

:::english
Number fields, embeddings, the ring of integers $\mathcal{O}_K$, the discriminant $\operatorname{disc}_K$ of a sequence, and integral bases are as in the corresponding entries.

**Definition.** Let $K$ be a number field of degree $n$. For an integral basis $w_1, \dots, w_n$ of $K$,
$$
\Delta_K = \operatorname{disc}_K(w_1, \dots, w_n)
$$
is called the **discriminant** of the number field $K$. An integral basis exists, and by (1)(i) below the value does not depend on it. The subscript of $\Delta_K$ is always a number field; (6) relates it to the discriminant $\Delta_d$ of a quadratic field, whose subscript is an integer $d$.

Below, $K$ is a number field of degree $n$.

1. (Relation to integral bases)
   - (i) If $w_1, \dots, w_n$ and $w'_1, \dots, w'_n$ are integral bases of $K$, then $\operatorname{disc}_K(w_1, \dots, w_n) = \operatorname{disc}_K(w'_1, \dots, w'_n)$.
   - (ii) For a sequence $a_1, \dots, a_n$ of length $n$ in $\mathcal{O}_K$ the following are equivalent: $a_1, \dots, a_n$ is an integral basis; $\operatorname{disc}_K(a_1, \dots, a_n) = \Delta_K$; $|\operatorname{disc}_K(a_1, \dots, a_n)| = |\Delta_K|$.
2. (A nonzero integer) $\Delta_K$ is a nonzero integer, and it may be negative. The discriminant of every basis of $K$ has the same sign as $\Delta_K$. If $n = 1$, that is, $K = \iota(\mathbb{Q})$, then $\Delta_K = 1$.
3. (Sequences in the ring of integers) Let $w_1, \dots, w_n$ be an integral basis and let $a_1, \dots, a_n \in \mathcal{O}_K$. For the matrix $C$ whose $(j, k)$ entry is the integer $c_{j,k}$ with $a_k = \sum_{j=1}^{n} \iota(c_{j,k})\,w_j$,
   $$
   \begin{aligned}
   &\operatorname{disc}_K(a_1, \dots, a_n) \\
   &\quad = (\det C)^2\,\Delta_K .
   \end{aligned}
   $$
   In particular $\Delta_K$ divides the integer $\operatorname{disc}_K(a_1, \dots, a_n)$, and the quotient is the square of an integer.
4. (In terms of embeddings) Let $\sigma_1, \dots, \sigma_n$ be a list of all elements of $\operatorname{Emb}(K)$ without repetition, and let $w_1, \dots, w_n$ be an integral basis. If $S \in M_{n \times n}(\mathbb{C})$ has $(j, k)$ entry $\sigma_j(w_k)$, then $\iota(\Delta_K) = (\det S)^2$.
5. (Images under embeddings) If $\sigma \in \operatorname{Emb}(K)$, then $\Delta_{\sigma(K)} = \Delta_K$.
6. (Quadratic fields) If $d \ne 1$ is a squarefree integer and $K = \iota(\mathbb{Q})(\sqrt{d})$, then $\Delta_K = \Delta_d$, the discriminant of the quadratic field. That is, $\Delta_K$ is $d$ if $d \equiv 1 \pmod 4$, and $4d$ if $d \equiv 2$ or $d \equiv 3 \pmod 4$.
:::

## 직관

원소 $n$개의 열마다 판별식이 있고, 기저를 바꾸면 판별식도 바뀝니다. 그런데 정수 기저끼리는 바꿈 행렬의 행렬식이 $1$이거나 $-1$이어서 제곱이 $1$입니다. 그래서 정수 기저의 판별식은 기저가 아니라 수체에 딸린 수가 됩니다. 수체마다 정수 하나를 붙여 주는 셈입니다.

이 정수는 정수환이 얼마나 촘촘한지를 잽니다. 정수환의 원소로 만든 다른 기저는 정수 기저보다 성기거나 같고, 판별식은 $\Delta_K$에 정수의 제곱을 곱한 것입니다. 거꾸로 어떤 기저의 판별식을 알면 $\Delta_K$의 후보는 몇 개로 줄어듭니다. 제곱을 떼어 내는 방법만큼만 있기 때문입니다.

이차 수체에서는 $d$를 $4$로 나눈 나머지에 따라 $d$이거나 $4d$로 정했습니다. 그 까닭 모를 $4$가 여기서는 $1, \sqrt{d}$가 정수 기저인지 아닌지에서 저절로 나옵니다.

## 증명

:::idea
모두 정수 기저의 존재와 열의 판별식의 성질을 옮겨 적은 것이다. (3)은 열을 바꾸는 공식이고, (6)은 이차 수체의 표준 정수 기저로 셈한 값이다.
:::

:::hint
(5)는 $\sigma$가 정수 기저를 $\sigma(K)$의 정수 기저로 보낸다는 것과, 매장의 상에서 판별식이 같다는 것을 함께 쓴다.
:::

:::proof
**(1)** (i) 정수 기저의 존재의 (3)의 (i)을 $M = \mathcal{O}_K$에 쓴 것이다.

(ii) 정수 기저이면 (i)에 의해 판별식이 $\Delta_K$이고, 그러면 절댓값도 같다. 절댓값이 같으면 정수 기저의 존재의 (3)의 (ii)에 의해 정수 기저이다.

**(2)** 정수 기저는 $K$의 기저이고 항이 모두 대수적 정수이므로, 수체의 원소의 열의 판별식의 (3)과 (4)에 의해 $\Delta_K$는 $0$이 아닌 정수이다. 음수인 예는 (6)에서 $d = -1$일 때의 $-4$이다. $a_1, \dots, a_n$이 $K$의 기저이면 $a_k = \sum_j \iota(c_{j,k})\,w_j$인 유리수 행렬 $C$가 있고, 판별식의 (2)의 (i)에 의해 $\operatorname{disc}_K(a_1, \dots, a_n) = (\det C)^2 \Delta_K$이다. 왼쪽이 $0$이 아니므로 $(\det C)^2 > 0$이고 두 판별식의 부호가 같다. $K = \iota(\mathbb{Q})$이면 $1$이 정수 기저이고 $\operatorname{Tr}_K(1) = 1$이므로 $\Delta_K = 1$이다.

**(3)** 판별식의 (2)의 (i)이다. $C$는 정수 행렬이므로 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (4)를 포함 함수 $\mathbb{Z} \to \mathbb{Q}$에 써서 $\det C$는 정수이다.

**(4)** 판별식의 (1)의 (i)이다.

**(5)** 정수 기저 $w_1, \dots, w_n$에 대하여 정수 기저의 존재의 (6)에 의해 $\sigma(w_1), \dots, \sigma(w_n)$은 $\sigma(K)$의 정수 기저이다. 판별식의 (1)의 (ii)에 의해 두 열의 판별식이 같다.

**(6)** 정수 기저의 존재의 (7)에 의해 표준 정수 기저 $\mathcal{E}_d$로 셈하면 된다. $\mathcal{E}_d$는 $d \equiv 2, 3 \pmod 4$이면 $1, \sqrt{d}$이고 $d \equiv 1 \pmod 4$이면 $1, \frac{1 + \sqrt{d}}{2}$이다([[quadratic-integer-ring-as-lattice|이차 수체의 정수 기저]]). 판별식의 (7)에 의해 그 판별식은 $\Delta_d$이다.
:::

## 예시와 반례

:::example[이차 수체의 판별식]
$\iota(\mathbb{Q})(i)$의 판별식은 $-4$, $\iota(\mathbb{Q})(\sqrt{-3})$은 $-3$, $\iota(\mathbb{Q})(\sqrt{2})$는 $8$, $\iota(\mathbb{Q})(\sqrt{5})$는 $5$입니다. $\iota(\mathbb{Q})(\sqrt{-3})$에서 정수환의 원소로 된 기저 $1, \sqrt{-3}$의 판별식은 $-12 = 2^2 \cdot (-3)$입니다. (3)의 $\det C$가 $2$이거나 $-2$인 것이고, 실제로 $\sqrt{-3} = -1 + 2 \cdot \frac{1 + \sqrt{-3}}{2}$이므로 $C = \begin{pmatrix} 1 & -1 \\ 0 & 2 \end{pmatrix}$입니다.
:::

:::example[판별식이 −23 인 삼차 수체]
$c^3 = c + 1$이고 $K = \iota(\mathbb{Q})(c)$일 때 $1, c, c^2$은 정수 기저이고 그 판별식은 $-23$이었습니다([[integral-basis|정수 기저의 존재]]의 예). 따라서 $\Delta_K = -23$입니다. $X^3 - X - 1$의 다른 근 $c'$으로 만든 $\iota(\mathbb{Q})(c')$은 $K$의 매장의 상이므로 (5)에 의해 판별식이 역시 $-23$입니다.
:::

:::counterexample[판별식이 같아도 다른 수체일 수 있다]
이차 수체에서는 판별식 $\Delta_d$로 $d$가 정해지고, 따라서 수체도 정해졌습니다. 차수가 $3$이면 그렇지 않을 수 있습니다. $\theta = \iota(\sqrt[3]{2})$이고 $\omega = \omega_3$이라 합시다. $\theta$를 $\omega\theta$로 보내는 $\iota(\mathbb{Q})(\theta)$의 매장이 있고 그 상이 $\iota(\mathbb{Q})(\omega\theta)$이므로 (5)에 의해 두 수체의 판별식은 같습니다. 그러나 앞의 것은 $\iota(\mathbb{R})$에 포함되고 뒤의 것은 실수인 복소수가 아닌 $\omega\theta$를 원소로 가지므로 서로 다른 집합입니다.
:::

:::counterexample[정수환의 원소가 아닌 기저의 판별식은 더 작을 수 있다]
(3)에서 $a_k \in \mathcal{O}_K$라는 가정을 빼면 $|\Delta_K| \le |\operatorname{disc}_K(a_1, \dots, a_n)|$도 성립하지 않을 수 있습니다. $K = \iota(\mathbb{Q})(i)$의 기저 $1, \frac{i}{2}$의 판별식은 $\bigl(\frac{1}{2}\bigr)^2 \cdot (-4) = -1$입니다. $|\Delta_K| = 4$보다 절댓값이 작지만 $\frac{i}{2}$는 정수환의 원소가 아닙니다.
:::

## 확인 질문

:::check[정수환의 원소로 된 기저의 판별식이 45 이면 Δ_K 는 무엇일 수 있을까요?]
(3)에 의해 $45 = c^2 \Delta_K$인 정수 $c$가 있습니다. $45 = 3^2 \cdot 5$이므로 $\Delta_K$는 $45$이거나 $5$입니다. $\iota(\mathbb{Q})(\sqrt{5})$의 기저 $1, 3 \cdot \frac{1 + \sqrt{5}}{2}$가 뒤의 경우의 예입니다.
:::

:::check[정수 기저의 두 항을 맞바꾸면 매장의 값으로 만든 행렬식과 판별식은 어떻게 될까요?]
두 항을 맞바꾸면 $S$의 두 열이 바뀌므로 $\det S$의 부호가 바뀝니다. 제곱인 $\Delta_K$는 그대로입니다. $\det S$만으로는 수체에 딸린 수를 정할 수 없고, 제곱해야 하는 까닭입니다.
:::

---
title: 수체의 원소의 열의 판별식
title_en: Discriminant of a Sequence of Elements of a Number Field
aliases: [discriminant of a basis, discriminant of an n-tuple, "disc_K", 기저의 판별식, 대각합 행렬의 행렬식, trace pairing]
kind: definition
field: number-theory
msc: ["11R29", "11R04"]
level: undergrad
summary: "차수가 n 인 수체의 원소 n 개를 늘어놓은 열의 판별식은 두 원소의 곱의 대각합을 성분으로 하는 행렬의 행렬식이다. 매장의 값으로 만든 행렬의 행렬식의 제곱과 같고, 열을 유리수 행렬로 바꾸면 그 행렬식의 제곱이 곱해진다. 판별식이 0 이 아닌 것은 정확히 그 열이 기저일 때이고, 대수적 정수의 열이면 판별식은 정수이다."
requires: [number-field, embeddings-of-a-number-field, norm-and-trace-in-a-number-field, splitting-fields-in-complex-numbers, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, algebraic-integer, quadratic-field, discriminant-of-quadratic-field, minor-ideals-are-invariant, determinant-over-a-field, basis-extension-over-a-field, algebraic-integers-form-a-ring, primitive-element, rational-algebraic-integers]
proof: full
sources:
  - ref: wright-theory-of-algebraic-numbers
    loc: "5장 Trace, Norm, and Discriminant, Δ 의 정의 (ii)와 N.B. (2) pp.24–25, Proposition 16 p.25, Proposition 17 p.25, Corollary 18 pp.25–26, Proposition 19 (ii) p.26, Examples (1) p.27; 6장 Algebraic Integers and Number Rings, Proposition 26 (ii) p.34"
    checked: original
    note: "출처는 원소의 열의 판별식을 매장의 값으로 만든 행렬의 행렬식의 제곱으로 정의하고, 대각합의 행렬의 행렬식과 같다는 것을 Proposition 16 에서 보인다. 이 항목은 거꾸로 대각합의 행렬로 정의한다. N.B. (2)는 원시원을 다르게 잡거나 원소의 차례를 바꾸어도 값이 같다는 것으로 (1)의 (i)과 (2)의 (ii)에 해당한다. Corollary 18 은 판별식이 0 이 아닌 것과 기저인 것이 같다는 것이고, 출처의 증명은 T(αα_j) = 0 인 α ≠ 0 에서 β = 1/α 를 넣어 n = 0 을 얻는다. (3)과 (5)의 증명이 이 길을 따른다. Proposition 19 의 (ii)는 (2)의 (i), Proposition 26 의 (ii)는 (4)이다. p.27 의 Examples (1)은 이차 수체에서 m 의 제곱근의 거듭제곱의 열의 판별식 4m 을 셈한다. (7)과 이어진다."
  - ref: stein-algebraic-number-theory
    loc: "6.2절 Discriminants, 첫머리의 계산 p.71, Lemma 6.2.1 과 증명 pp.71–72, Definition 6.2.2 p.72; Example 6.2.8, Example 6.2.9 p.74"
    checked: original
    note: "Definition 6.2.2 는 K 의 ℚ-기저의 판별식을 대각합의 행렬의 행렬식으로 정의한다. 이 항목의 정의와 같은 꼴이고, 이 항목은 기저가 아닌 열에도 정의한다. 첫머리의 계산은 매장의 값의 행렬 A 에 대하여 det(A)² 이 대각합의 행렬의 행렬식이라는 것이다. Lemma 6.2.1 은 대각합이 주는 쌍선형 형식이 퇴화하지 않는다는 것으로 (5)의 (i)이고, 증명은 b = a⁻¹ 을 넣는다. Example 6.2.8 은 기저 1, √5 의 판별식 20 을 셈한다. '판별식이 정수라고 열이 대수적 정수로 이루어진 것은 아니다'의 첫 계산과 같다. Example 6.2.9 는 2 의 세제곱근의 거듭제곱의 열에서 대각합의 행렬을 적는다. '삼차 수체의 거듭제곱 기저'와 같은 발상이다. 출처는 그 행렬식을 108 로 적는데, 적혀 있는 행렬의 행렬식은 −108 이다."
  - ref: chen-napkin
    loc: "Minkowski bound and class groups 장, The discriminant of a number field 절, definition alg-NT/classgrp.tex:185–196, 예 [Discriminant of ℚ(i)] :207–228, exercise :248–258; More properties of the discriminant 장, Problem [Trace representation of Δ_K] alg-NT/discriminant.tex:28–48"
    checked: original
    note: "출처는 정수환의 ℤ-기저의 매장의 값으로 만든 행렬의 행렬식의 제곱을 수체의 판별식으로 정의한다. (1)의 (i)의 오른쪽을 정수환의 ℤ-기저에 쓴 것이다. ℚ(i) 의 예는 판별식이 음수일 수 있다는 것을 보인다. exercise 는 이차 수체의 판별식을 d 를 4 로 나눈 나머지에 따라 셈하는 것으로 (7)에 해당한다. discriminant.tex 의 Problem 은 매장의 값으로 정한 판별식이 대각합의 행렬의 행렬식과 같다는 것을 묻고, 행렬 M 과 그 전치의 곱을 보라는 힌트를 붙인다. (1)의 (i)과 같은 내용이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수, 기저, 원시원은 [[number-field|수체]]의 것이고, $\operatorname{Emb}(K)$는 [[embeddings-of-a-number-field|수체의 매장]], $\operatorname{Nm}_K$와 $\operatorname{Tr}_K$는 [[norm-and-trace-in-a-number-field|수체의 노름과 대각합]]의 것이다. $\iota(\mathbb{Q})$는 [[splitting-fields-in-complex-numbers|ℂ 안의 분해체]]의 것이다. 행렬과 그 성분, $\mathbb{Q}^n$, 성분마다 옮긴 행렬 $\iota(A)$는 [[matrix-over-a-ring|환 위의 행렬]], 곱과 전치는 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]], 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이다. 대수적 정수는 [[algebraic-integer|대수적 정수]]의 것이다.

**정의.** $K$가 차수가 $n$인 수체이고 $a_1, \dots, a_n$이 $K$의 원소의 길이가 꼭 $n$인 열이라 하자. $(j, k)$ 성분이 유리수 $\operatorname{Tr}_K(a_j a_k)$인 $n \times n$ 행렬의 행렬식
$$
\begin{aligned}
&\operatorname{disc}_K(a_1, \dots, a_n) \\
&\quad = \det\bigl(\operatorname{Tr}_K(a_j a_k)\bigr)_{1 \le j, k \le n}
\end{aligned}
$$
을 열 $a_1, \dots, a_n$의 $K$에서의 **판별식**(discriminant)이라 한다. 이것은 유리수이다. 길이가 $n$이 아닌 열의 판별식은 정의하지 않는다.

다음이 성립한다. 아래에서 $a_1, \dots, a_n$은 위의 열이다.

1. (매장의 값으로 쓴 판별식)
   - (i) $\operatorname{Emb}(K)$의 원소를 겹치지 않게 모두 늘어놓은 열을 $\sigma_1, \dots, \sigma_n$이라 하고, $(j, k)$ 성분이 $\sigma_j(a_k)$인 $S \in M_{n \times n}(\mathbb{C})$를 두면
     $$
     \begin{aligned}
     &\iota\bigl(\operatorname{disc}_K(a_1, \dots, a_n)\bigr) \\
     &\quad = (\det S)^2
     \end{aligned}
     $$
     이다. 특히 $(\det S)^2$은 매장을 늘어놓는 차례와 상관없다.
   - (ii) $\sigma \in \operatorname{Emb}(K)$이면 $\operatorname{disc}_{\sigma(K)}(\sigma(a_1), \dots, \sigma(a_n)) = \operatorname{disc}_K(a_1, \dots, a_n)$이다.
2. (열을 바꾸기)
   - (i) $C \in M_{n \times n}(\mathbb{Q})$의 $(j, k)$ 성분을 $c_{j,k}$라 하고 $b_k = \sum_{j=1}^{n} \iota(c_{j,k})\,a_j$로 두면
     $$
     \begin{aligned}
     &\operatorname{disc}_K(b_1, \dots, b_n) \\
     &\quad = (\det C)^2 \\
     &\qquad \cdot \operatorname{disc}_K(a_1, \dots, a_n)
     \end{aligned}
     $$
     이다.
   - (ii) $\pi : \{1, \dots, n\} \to \{1, \dots, n\}$이 전단사이면 $\operatorname{disc}_K(a_{\pi(1)}, \dots, a_{\pi(n)}) = \operatorname{disc}_K(a_1, \dots, a_n)$이다.
3. (기저의 판정) $\operatorname{disc}_K(a_1, \dots, a_n) \ne 0$인 것은 정확히 $a_1, \dots, a_n$이 $K$의 $\iota(\mathbb{Q})$ 위의 기저일 때이다.
4. (대수적 정수) $a_1, \dots, a_n$이 모두 대수적 정수이면 $\operatorname{disc}_K(a_1, \dots, a_n)$은 정수이다.
5. (대각합은 퇴화하지 않는다)
   - (i) $x \in K$가 모든 $y \in K$에서 $\operatorname{Tr}_K(xy) = 0$이면 $x = 0$이다.
   - (ii) $a_1, \dots, a_n$이 $K$의 기저이면, 유리수의 길이 $n$인 열 $q_1, \dots, q_n$마다 모든 $j \in \{1, \dots, n\}$에서 $\operatorname{Tr}_K(a_j x) = q_j$인 $x \in K$가 정확히 하나 있다. 이 $x$를 $x = \sum_{k=1}^{n} \iota(x_k)a_k$($x_k \in \mathbb{Q}$)로 쓰면 $(x_1, \dots, x_n) \in \mathbb{Q}^n$은 $(j, k)$ 성분이 $\operatorname{Tr}_K(a_j a_k)$인 행렬 $T$에 대하여 $T(x_1, \dots, x_n) = (q_1, \dots, q_n)$을 만족한다.
6. (거듭제곱의 열) $\gamma \in K$에 대하여, $\operatorname{disc}_K(1, \gamma, \dots, \gamma^{n-1}) \ne 0$인 것은 정확히 $\gamma$가 $K$의 원시원일 때이다.
7. (이차 수체) $d$가 $1$이 아닌 제곱 인수가 없는 정수이고 $K$가 [[quadratic-field|이차 수체]]의 $\iota(\mathbb{Q})(\sqrt{d})$이면 $\operatorname{disc}_K(1, \sqrt{d}) = 4d$이다. [[discriminant-of-quadratic-field|이차 수체의 판별식]] $\Delta_d$는, $d \equiv 2$이거나 $d \equiv 3 \pmod 4$이면 $\operatorname{disc}_K(1, \sqrt{d})$와 같고, $d \equiv 1 \pmod 4$이면 $\operatorname{disc}_K\bigl(1, \frac{1 + \sqrt{d}}{2}\bigr)$와 같다.
:::

:::english
Number fields, embeddings, and the trace $\operatorname{Tr}_K$ are as in the entries on number fields, on embeddings of a number field, and on norm and trace in a number field.

**Definition.** Let $K$ be a number field of degree $n$ and let $a_1, \dots, a_n$ be a sequence of elements of $K$ of length exactly $n$. The determinant
$$
\begin{aligned}
&\operatorname{disc}_K(a_1, \dots, a_n) \\
&\quad = \det\bigl(\operatorname{Tr}_K(a_j a_k)\bigr)_{1 \le j, k \le n}
\end{aligned}
$$
of the $n \times n$ matrix whose $(j, k)$ entry is the rational number $\operatorname{Tr}_K(a_j a_k)$ is called the **discriminant** of $a_1, \dots, a_n$ in $K$. It is a rational number. It is not defined for sequences whose length is not $n$.

1. (In terms of embeddings)
   - (i) Let $\sigma_1, \dots, \sigma_n$ be a list of all elements of $\operatorname{Emb}(K)$ without repetition, and let $S \in M_{n \times n}(\mathbb{C})$ have $(j, k)$ entry $\sigma_j(a_k)$. Then
     $$
     \begin{aligned}
     &\iota\bigl(\operatorname{disc}_K(a_1, \dots, a_n)\bigr) \\
     &\quad = (\det S)^2
     \end{aligned}
     $$
     In particular $(\det S)^2$ does not depend on the order in which the embeddings are listed.
   - (ii) If $\sigma \in \operatorname{Emb}(K)$, then $\operatorname{disc}_{\sigma(K)}(\sigma(a_1), \dots, \sigma(a_n)) = \operatorname{disc}_K(a_1, \dots, a_n)$.
2. (Changing the sequence)
   - (i) Let $C \in M_{n \times n}(\mathbb{Q})$ have $(j, k)$ entry $c_{j,k}$ and put $b_k = \sum_{j=1}^{n} \iota(c_{j,k})\,a_j$. Then
     $$
     \begin{aligned}
     &\operatorname{disc}_K(b_1, \dots, b_n) \\
     &\quad = (\det C)^2 \\
     &\qquad \cdot \operatorname{disc}_K(a_1, \dots, a_n) .
     \end{aligned}
     $$
   - (ii) If $\pi : \{1, \dots, n\} \to \{1, \dots, n\}$ is a bijection, then $\operatorname{disc}_K(a_{\pi(1)}, \dots, a_{\pi(n)}) = \operatorname{disc}_K(a_1, \dots, a_n)$.
3. (Criterion for a basis) $\operatorname{disc}_K(a_1, \dots, a_n) \ne 0$ exactly when $a_1, \dots, a_n$ is a basis of $K$ over $\iota(\mathbb{Q})$.
4. (Algebraic integers) If all of $a_1, \dots, a_n$ are algebraic integers, then $\operatorname{disc}_K(a_1, \dots, a_n)$ is an integer.
5. (The trace is nondegenerate)
   - (i) If $x \in K$ satisfies $\operatorname{Tr}_K(xy) = 0$ for every $y \in K$, then $x = 0$.
   - (ii) If $a_1, \dots, a_n$ is a basis of $K$, then for every sequence $q_1, \dots, q_n$ of rational numbers there is exactly one $x \in K$ with $\operatorname{Tr}_K(a_j x) = q_j$ for all $j \in \{1, \dots, n\}$. If $x = \sum_{k=1}^{n} \iota(x_k)a_k$ with $x_k \in \mathbb{Q}$, then $T(x_1, \dots, x_n) = (q_1, \dots, q_n)$, where $T$ is the matrix with $(j, k)$ entry $\operatorname{Tr}_K(a_j a_k)$.
6. (Powers of one element) For $\gamma \in K$, $\operatorname{disc}_K(1, \gamma, \dots, \gamma^{n-1}) \ne 0$ exactly when $\gamma$ is a primitive element of $K$.
7. (Quadratic fields) If $d \ne 1$ is a squarefree integer and $K$ is the quadratic field $\iota(\mathbb{Q})(\sqrt{d})$, then $\operatorname{disc}_K(1, \sqrt{d}) = 4d$. The discriminant $\Delta_d$ of the quadratic field equals $\operatorname{disc}_K(1, \sqrt{d})$ if $d \equiv 2$ or $d \equiv 3 \pmod 4$, and equals $\operatorname{disc}_K\bigl(1, \frac{1 + \sqrt{d}}{2}\bigr)$ if $d \equiv 1 \pmod 4$.
:::

## 직관

원소 $n$개가 수체의 기저인지를 수 하나로 알아보고 싶습니다. 원소마다 매장의 값 $n$개를 세로로 적으면 $n \times n$ 행렬 $S$가 되고, 그 행렬식이 $0$이 아닌지를 보면 됩니다. 그런데 $\det S$는 유리수가 아닐 수 있고, 매장을 늘어놓는 차례를 바꾸면 부호가 바뀔 수 있습니다. 제곱하면 두 가지 흠이 함께 사라집니다. 대각합으로 쓴 정의는 이 제곱을 처음부터 유리수로 적은 것입니다.

판별식은 기저가 얼마나 성긴지도 잽니다. 열을 행렬 $C$로 바꾸면 판별식에 $(\det C)^2$이 곱해집니다. 원소 하나를 두 배로 하면 판별식은 네 배가 됩니다. 대수적 정수로 이루어진 기저의 판별식은 $0$이 아닌 정수이므로, 절댓값이 가장 작은 것을 찾는 일에 뜻이 있습니다.

판별식은 음수일 수도 있습니다. $\det S$가 복소수이기 때문입니다. 실수의 제곱과 달리 복소수의 제곱은 음의 실수가 될 수 있습니다.

## 증명

:::idea
$S^T S$의 성분을 셈하면 대각합의 행렬이 나온다. 그래서 (1)과 (2)는 행렬식의 곱셈 법칙이다. (3)과 (5)는 한 가지 관찰에서 나온다. $x \ne 0$이면 $y = x^{-1}$에서 $\operatorname{Tr}_K(xy) = n \ne 0$이다.
:::

:::hint
(3)에서는 대각합의 행렬 $T$에 대하여 $Tv = 0$인 $v \in \mathbb{Q}^n$을 원소 $\sum \iota(v_k)a_k$로 읽는다. (2)의 (ii)는 $C^T C = I_n$인 행렬 $C$를 (i)에 쓴다.
:::

:::proof
$(j, k)$ 성분이 $\operatorname{Tr}_K(a_j a_k)$인 행렬을 $T \in M_{n \times n}(\mathbb{Q})$로 쓴다. 체 위의 정사각행렬 $A$에 대하여 $\det A^T = \det A$라는 것은 [[minor-ideals-are-invariant|동치인 행렬의 소행렬식 아이디얼]]의 (1)의 (ii)이고, 곱의 행렬식은 [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (3)이다.

**(1)** (i) $S^T S$의 $(j, k)$ 성분은 수체의 노름과 대각합의 (1)에 의해
$$
\begin{aligned}
\sum_{i=1}^{n} \sigma_i(a_j)\sigma_i(a_k) &= \sum_{i=1}^{n} \sigma_i(a_j a_k) \\
&= \iota(\operatorname{Tr}_K(a_j a_k))
\end{aligned}
$$
이다. 곧 $S^T S = \iota(T)$이다. 가환환 위의 행렬식의 (4)에 의해 $\iota(\det T) = \det \iota(T) = \det S^T \cdot \det S = (\det S)^2$이다. 왼쪽에는 매장의 차례가 나오지 않는다.

(ii) 수체의 노름과 대각합의 (4)의 (ii)에 의해 $\operatorname{Tr}_{\sigma(K)}(\sigma(a_j)\sigma(a_k)) = \operatorname{Tr}_{\sigma(K)}(\sigma(a_j a_k)) = \operatorname{Tr}_K(a_j a_k)$이므로 두 행렬이 같다.

**(2)** (i) (1)의 매장의 열을 하나 잡고, $b_1, \dots, b_n$으로 만든 행렬을 $S'$이라 하자. 매장은 $\iota(\mathbb{Q})$의 원소를 고정하므로 $S'$의 $(i, k)$ 성분은 $\sigma_i(b_k) = \sum_{j=1}^{n} \sigma_i(a_j)\iota(c_{j,k})$이다. 곧 $S' = S\,\iota(C)$이고 $\det S' = \det S \cdot \iota(\det C)$이다. 제곱하고 (1)을 쓰면 된다. $\iota$는 단사이다.

(ii) $j = \pi(k)$일 때 $1$이고 아닐 때 $0$인 $c_{j,k}$를 성분으로 하는 행렬 $C$를 두면 $\sum_{j} \iota(c_{j,k})a_j = a_{\pi(k)}$이다. $C^T C$의 $(k, l)$ 성분 $\sum_{j} c_{j,k}c_{j,l}$은 $\pi(k) = \pi(l)$, 곧 $k = l$일 때 $1$이고 아닐 때 $0$이다. 그러므로 $C^T C = I_n$이고 $(\det C)^2 = \det C^T \cdot \det C = 1$이다. (i)을 쓴다.

**(5)** (i) $x \ne 0$이면 $y = x^{-1} \in K$에서 $\operatorname{Tr}_K(xy) = \operatorname{Tr}_K(1) = n \ne 0$이다.

**(3)** $a_1, \dots, a_n$이 기저가 아니라고 하자. 길이가 $n = \dim_{\iota(\mathbb{Q})} K$이므로 [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (3)에 의해 이 열은 일차종속이다. 따라서 모두 $0$은 아닌 유리수 $v_1, \dots, v_n$이 있어 $\sum_{k} \iota(v_k)a_k = 0$이다. $j$마다
$$
\begin{aligned}
&\sum_{k=1}^{n} \operatorname{Tr}_K(a_j a_k)v_k \\
&\quad = \operatorname{Tr}_K\Bigl(a_j \sum_{k=1}^{n} \iota(v_k)a_k\Bigr) = 0
\end{aligned}
$$
이므로 $v = (v_1, \dots, v_n) \ne 0$에 대하여 $Tv = 0$이다. 체 위의 행렬식의 유일성, 곱, 가역성의 (4)에 의해 $\det T = 0$이다.

$a_1, \dots, a_n$이 기저라 하고 $Tv = 0$인 $v \in \mathbb{Q}^n$을 보자. $x = \sum_{k} \iota(v_k)a_k$로 두면 같은 계산에 의해 모든 $j$에서 $\operatorname{Tr}_K(a_j x) = 0$이다. $y \in K$를 $y = \sum_j \iota(y_j)a_j$로 쓰면 $\operatorname{Tr}_K(xy) = \sum_j y_j \operatorname{Tr}_K(a_j x) = 0$이므로 (5)의 (i)에 의해 $x = 0$이고, 기저이므로 $v = 0$이다. 같은 (4)에 의해 $\det T \ne 0$이다.

**(5)** (ii) (3)과 체 위의 행렬식의 유일성, 곱, 가역성의 (4)에 의해 $T$는 가역이다. $x = \sum_k \iota(x_k)a_k$이면 위의 계산에 의해 $\operatorname{Tr}_K(a_j x)$는 $T(x_1, \dots, x_n)$의 $j$번째 성분이다. 따라서 조건은 $T(x_1, \dots, x_n) = (q_1, \dots, q_n)$과 같고, $T$가 가역이므로 그런 $(x_1, \dots, x_n)$은 정확히 하나 있다. 기저이므로 $x$도 하나이다.

**(4)** [[algebraic-integers-form-a-ring|대수적 정수의 합과 곱]]의 (1)에 의해 $a_j a_k$는 대수적 정수이고, 수체의 노름과 대각합의 (6)의 (i)에 의해 $T$의 성분은 모두 정수이다. $\mathbb{Z} \subseteq \mathbb{Q}$는 부분환이므로 포함 함수에 가환환 위의 행렬식의 (4)를 쓰면 $\det T$는 정수이다.

**(6)** $\gamma$가 원시원이면 수체의 (4)의 (i)에 의해 $1, \gamma, \dots, \gamma^{n-1}$은 기저이고 (3)에 의해 판별식이 $0$이 아니다. 원시원이 아니면 $\gamma$의 차수 $m$은 수체의 (1)과 [[primitive-element|원시원]]의 (3)에 의해 $n$보다 작다. 최소다항식에 $\gamma$를 대입한 식은 $1, \gamma, \dots, \gamma^m$의 자명하지 않은 일차 관계식이고 $m \le n - 1$이므로 $1, \gamma, \dots, \gamma^{n-1}$은 일차종속이다. (3)에 의해 판별식은 $0$이다.

**(7)** 수체의 노름과 대각합의 (7)에 의해 $\operatorname{Tr}_K = \operatorname{Tr}_d$이다. $\operatorname{Tr}_K(1) = 2$, $\operatorname{Tr}_K(\sqrt{d}) = 0$, $\operatorname{Tr}_K(\sqrt{d}\sqrt{d}) = 2d$이므로 판별식은 $2 \cdot 2d - 0 \cdot 0 = 4d$이다. 나머지는 이차 수체의 판별식의 (4)의 (i), (ii)의 행렬식이다.
:::

## 예시와 반례

:::example[삼차 수체의 거듭제곱 기저]
$c$가 $c^3 = c + 1$인 복소수이고 $K = \iota(\mathbb{Q})(c)$라 합시다. $X^3 - X - 1$은 $\mathbb{Q}$ 위에서 기약이므로([[norm-and-trace-in-a-number-field|수체의 노름과 대각합]]의 예) $K$의 차수는 $3$입니다. $c$의 매장의 값은 이 다항식의 세 근이고, $\operatorname{Tr}_K(1) = 3$, $\operatorname{Tr}_K(c) = 0$입니다. 기저 $1, c, c^2$에 $c^2$을 곱하면 $c^2$, $c + 1$, $c^2 + c$이므로 $\operatorname{Tr}_K(c^2) = 0 + 1 + 1 = 2$입니다. 또 $\operatorname{Tr}_K(c^3) = \operatorname{Tr}_K(c + 1) = 3$, $\operatorname{Tr}_K(c^4) = \operatorname{Tr}_K(c^2 + c) = 2$입니다. 따라서
$$
\begin{aligned}
&\operatorname{disc}_K(1, c, c^2) \\
&\quad = \det \begin{pmatrix} 3 & 0 & 2 \\ 0 & 2 & 3 \\ 2 & 3 & 2 \end{pmatrix} \\
&\quad = 3(4 - 9) + 2(0 - 4) = -23
\end{aligned}
$$
입니다. $0$이 아니라는 것은 (3)이 말한 대로이고, 음수라는 것에서 $\det S$가 실수인 복소수가 아님을 알 수 있습니다. 실수인 복소수라면 그 제곱은 음의 실수를 옮긴 수가 아니기 때문입니다.
:::

:::example[원소 하나를 두 배로 하기]
같은 $K$에서 열 $1, \iota(2)c, c^2$은 $C = \operatorname{diag}(1, 2, 1)$로 바꾼 것이므로 (2)에 의해 판별식이 $2^2 \cdot (-23) = -92$입니다. 이 열도 기저이지만, 정수 계수로 쓸 수 있는 원소는 줄어듭니다. 예컨대 $c$를 이 열의 정수 계수 일차결합으로 쓸 수 없습니다. 한편 $1, c, 1 + c$는 일차종속이므로 판별식이 $0$입니다.
:::

:::counterexample[판별식이 정수라고 열이 대수적 정수로 이루어진 것은 아니다]
(4)의 역은 성립하지 않습니다. $K = \iota(\mathbb{Q})(\sqrt{5})$에서 $\operatorname{disc}_K(1, \sqrt{5}) = 20$입니다. 열 $\iota\bigl(\tfrac{1}{2}\bigr), \iota(2)\sqrt{5}$는 $C = \operatorname{diag}\bigl(\tfrac{1}{2}, 2\bigr)$로 바꾼 것이고 $\det C = 1$이므로 판별식이 똑같이 $20$입니다. 그러나 [[rational-algebraic-integers|유리수인 대수적 정수]]의 (1)에 의해 $\iota\bigl(\tfrac{1}{2}\bigr)$은 대수적 정수가 아닙니다. 판별식은 열 전체의 부피만 재므로, 한쪽을 줄이고 다른 쪽을 늘인 것을 구별하지 못합니다.
:::

## 확인 질문

:::check[차수가 1 인 수체에서 판별식은 무엇일까요?]
$K = \iota(\mathbb{Q})$이고 열은 원소 하나 $\iota(q)$로 이루어집니다. $\operatorname{Tr}_K(\iota(q)\iota(q)) = q^2$이므로 $\operatorname{disc}_K(\iota(q)) = q^2$입니다. (3)대로 이것이 $0$이 아닌 것은 정확히 $q \ne 0$일 때, 곧 $\iota(q)$가 기저일 때입니다. 특히 $\operatorname{disc}_K(1) = 1$입니다.
:::

:::check[두 기저의 판별식의 비는 어떤 수일까요?]
$0$이 아닌 유리수의 제곱입니다. $b_1, \dots, b_n$도 기저이면 $b_k$를 기저 $a_1, \dots, a_n$으로 쓴 계수로 $C$를 만들 수 있고, (2)에 의해 비는 $(\det C)^2$입니다. (3)에 의해 두 판별식이 모두 $0$이 아니므로 $\det C \ne 0$입니다. 따라서 한 수체의 기저의 판별식은 모두 부호가 같습니다.
:::

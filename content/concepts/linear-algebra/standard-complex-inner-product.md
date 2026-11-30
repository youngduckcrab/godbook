---
title: ℂⁿ 의 표준내적
title_en: The Standard Inner Product on ℂⁿ
aliases: [복소 표준내적, ℂⁿ 의 내적, 표준 에르미트 내적, standard inner product on C^n, standard Hermitian inner product]
kind: proposition
field: linear-algebra
msc: ["15A63"]
level: undergrad
summary: ℂⁿ 의 두 원소 z, w 의 표준내적은 성분 z_k 와 w_k 의 켤레를 곱해 더한 복소수이다. 이것은 ℂⁿ 위의 복소 내적이고, 자기 자신과의 표준내적은 성분의 절댓값의 제곱의 합을 옮긴 복소수이며, 표준기저와의 내적으로 성분과 그 켤레를 꺼낸다. 실수 성분의 두 벡터를 복소수로 옮기면 그 표준내적은 ℝⁿ 의 표준내적을 옮긴 값이고, n = 1 의 판으로 ℂ 자신 위의 내적 z w̄ 를 둔다.
requires: [function, real-function-space, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, ring, ring-basic-properties, field, ring-homomorphism, finite-sums-in-a-ring, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, vector-space-over-a-field, basis-over-a-field, matrix-over-a-ring, standard-inner-product, complex-inner-product-space]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: 5장 1절, 1.2 Inner product and norm in Cn, p.118; 1.2 끝의 Remark, p.119; 1.3 Inner product spaces 의 첫 문장, p.119; 1.3.1 Examples 의 Example 1.1, p.119; 1절 연습문제 1.2, p.124; 2절 연습문제 2.1, p.128; 8절 8.1.2 Decomplexification of an inner product, p.154; 8.2 Complexification, p.155
    checked: original
    note: "출처는 1.2(p.118)에서 ℂⁿ 의 z 의 노름을 ‖z‖² = Σ|z_k|² 로 정하고, ‖z‖² = (z, z) 가 되도록 표준내적을 (z, w) = z₁\\overline{w₁} + … + z_n\\overline{w_n} 으로 정의하며, 켤레전치로 (z, w) = w*z 라고 쓴다. 같은 쪽 끝의 Remark(p.119, PDF 그림으로 확인)는 켤레를 첫째 자리에 붙인 (z, w)₁ = \\overline{z₁}w₁ + … + \\overline{z_n}w_n 도 ‖z‖² = (z, z) 를 주고 (z, w)₁ = (w, z) 라서 두 선택이 본질적으로 같으며, 앞의 선택이 더 널리 쓰이므로 그것을 쓴다고 적는다. 반례 '켤레를 첫째 자리에 붙인 합'은 이 (z, w)₁ 이 이 사이트의 조건 (ii)를 만족하지 않는다는 것을 n = 1 에서 보인 것이다. 출처는 1.3(p.119)의 첫 문장에서 ℝⁿ 과 ℂⁿ 에 정의한 내적이 성질 1–4 를 만족한다고 적고, Example 1.1(p.119)에서 ℝⁿ 과 ℂⁿ 에 같은 식 Σ x_k \\overline{y_k} 를 적어 이것을 ℝⁿ 또는 ℂⁿ 의 standard inner product 라 부른다. (3)은 출처 8.2(p.155, PDF 그림으로 확인)가 실내적공간 ℝⁿ 에 복소 좌표를 허락해 ℂⁿ 을 얻고(두 쪽 모두 표준내적) ℝⁿ 을 실수 좌표를 가진 ℂⁿ 의 벡터 전체로 보는 것과 같은 내용이다. 이 항목은 ℝⁿ 을 ℂⁿ 의 부분집합이라 하지 않고 성분마다 ι 로 옮긴 ι(x) 로 쓴다. 출처 8.1.2(p.154)는 ℂⁿ 을 ℝ^{2n} 과 같은 것으로 보면 ℝ^{2n} 의 표준내적이 ℂⁿ 의 표준내적의 실수부라고 적는다((8.1)). 직관 절의 '2n 개의 실수 좌표로 보았을 때 원점까지의 유클리드 거리'와 같은 관찰이다. 켤레전치로 쓴 꼴 w*z 는 이 항목이 싣지 않는다. 예시 'ℂ² 의 두 벡터의 표준내적'의 계산은 출처 1절 연습문제 1.2 a)(p.124)가 ℂ³ 의 두 벡터 (1, 2i, 1 + i), (i, 2 − i, 3) 의 내적을 계산하게 하는 것과 같은 종류의 계산이다. 확인 질문 'ℂ² 의 z = (1, i) 에 대하여 표준내적 ⟨z, w⟩ 가 0 인 w = (1, c) 의 c 를 구하라.'는 출처 2절 연습문제 2.1(p.128)이 주어진 벡터들과의 내적이 0 인 ℝ⁴ 의 벡터를 모두 찾게 하는 것과 같은 발상이다."
  - ref: lebl-basic-analysis-2
    loc: 11.8.3절 Orthonormal systems, Remark 11.8.6, p.197
    checked: original
    note: "출처의 Remark 11.8.6(p.197, PDF 그림으로 확인)은 ℂ^d 의 z, w 에 ⟨z, w⟩ := Σ_{n=1}^{d} z_n \\overline{w_n} 으로 정하고, 노름의 제곱이 ⟨z, z⟩ = Σ|z_n|² 이며 이것이 원점까지의 유클리드 거리라고 적는다. 이 항목의 정의와 (1)의 둘째 문장과 같다. 같은 절 앞부분은 적분으로 정한 함수의 내적에도 켤레를 둘째 자리에 붙인다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(극화 항등식의 출처 주장 대조, 실수판 극화식의 경계). 독립 검토 없음"
added: 2026-11-29
---

:::statement
$n$이 자연수라 하자. $\mathbb{C}^n$은 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 $F^n$에서 $F = \mathbb{C}$로 둔 것이고, $z \in \mathbb{C}^n$의 $k$번째 값을 $z_k$로 써서 $z = (z_1, \dots, z_n)$으로 나타낸다. 복소 내적, 복소 내적의 조건 (i)–(iv), 읽는 약속은 [[complex-inner-product-space|복소 내적과 복소 내적공간]]의 것이다. 켤레 $\overline{z_k}$는 [[complex-conjugate]], 복소수의 절댓값 $|z_k|$는 [[modulus-of-complex-number]], 합의 기호 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다.

$z, w \in \mathbb{C}^n$에 대하여 복소수
$$
\langle z, w \rangle = \sum_{k=1}^{n} z_k \overline{w_k}
$$
를 $z$와 $w$의 **표준내적**(standard inner product)이라 하고, $(z, w)$에서의 값이 $\langle z, w \rangle$인 함수 $\mathbb{C}^n \times \mathbb{C}^n \to \mathbb{C}$도 표준내적이라 한다. $\mathbb{C}^n$을 복소 내적공간으로 볼 때 다른 말이 없으면 이 내적을 쓴다.

1. (내적이다) 표준내적은 $\mathbb{C}^n$ 위의 복소 내적이다. 모든 $z \in \mathbb{C}^n$에서
   $$
   \langle z, z \rangle = \iota\Bigl(\sum_{k=1}^{n} |z_k|^2\Bigr)
   $$
   이다. 오른쪽의 합은 환 $\mathbb{R}$에서의 실수의 합이고 $0$ 이상이다.
2. (표준기저) $e_1, \dots, e_n$은 [[basis-over-a-field|체 위의 기저와 좌표]]의 (4)의 표준기저이다. 모든 $z \in \mathbb{C}^n$과 $k \in \{1, \dots, n\}$에서 $\langle z, e_k \rangle = z_k$이고 $\langle e_k, z \rangle = \overline{z_k}$이다. $j, k \in \{1, \dots, n\}$이면 $\langle e_j, e_k \rangle$는 $j = k$일 때 $1$이고 $j \ne k$일 때 $0$이다.
3. (실수의 경우) $\mathbb{R}^n$은 [[real-function-space|실숫값 함수의 공간과 ℝⁿ]]의 것이다. $x \in \mathbb{R}^n$이면 $\iota(x)$는 [[matrix-over-a-ring|환 위의 행렬]]의 (6), (8)의 복소수로 옮긴 열, 곧 $k$번째 값이 $\iota(x_k)$인 $\mathbb{C}^n$의 원소이다. $x, y \in \mathbb{R}^n$이면
   $$
   \langle \iota(x), \iota(y) \rangle = \iota(\langle x, y \rangle)
   $$
   이다. 왼쪽은 이 항목의 표준내적이고, 오른쪽의 $\langle x, y \rangle$는 [[standard-inner-product|ℝⁿ 의 표준내적]]이다.
4. ($n = 1$과 $\mathbb{C}$) $n = 1$이면 $\langle z, w \rangle = z_1 \overline{w_1}$이다. 또 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (iv)의 벡터공간 $\mathbb{C}$ 위에서, $(z, w) \in \mathbb{C} \times \mathbb{C}$에서의 값이 $z \overline{w}$인 함수는 복소 내적이다. $\mathbb{C}$를 복소 내적공간으로 볼 때 다른 말이 없으면 이 내적을 쓴다. ($\mathbb{C}$와 $\mathbb{C}^1$은 다른 집합이다.)
:::

:::english
Let $n$ be a natural number. $\mathbb{C}^n$ is $F^n$ of item (3) of the entry on vector spaces over a field with $F = \mathbb{C}$, and we write the $k$-th value of $z \in \mathbb{C}^n$ as $z_k$, so that $z = (z_1, \dots, z_n)$. Complex inner products, the conditions (i)–(iv) for a complex inner product, and the reading convention are those of the entry on complex inner products. The conjugate $\overline{z_k}$, the modulus $|z_k|$ of a complex number and the summation symbol $\sum$ are those of the entries on complex conjugates, on the modulus, and on finite sums in a ring.

For $z, w \in \mathbb{C}^n$ the complex number
$$
\langle z, w \rangle = \sum_{k=1}^{n} z_k \overline{w_k}
$$
is called the **standard inner product** of $z$ and $w$, and the function $\mathbb{C}^n \times \mathbb{C}^n \to \mathbb{C}$ whose value at $(z, w)$ is $\langle z, w \rangle$ is also called the standard inner product. When $\mathbb{C}^n$ is regarded as a complex inner product space, this inner product is used unless stated otherwise.

1. (It is an inner product) The standard inner product is a complex inner product on $\mathbb{C}^n$. For every $z \in \mathbb{C}^n$,
   $$
   \langle z, z \rangle = \iota\Bigl(\sum_{k=1}^{n} |z_k|^2\Bigr).
   $$
   The sum on the right is a sum of real numbers in the ring $\mathbb{R}$, and it is at least $0$.
2. (Standard basis) $e_1, \dots, e_n$ is the standard basis of item (4) of the entry on bases over a field. For every $z \in \mathbb{C}^n$ and $k \in \{1, \dots, n\}$, $\langle z, e_k \rangle = z_k$ and $\langle e_k, z \rangle = \overline{z_k}$. For $j, k \in \{1, \dots, n\}$, $\langle e_j, e_k \rangle$ is $1$ if $j = k$ and $0$ if $j \ne k$.
3. (The real case) $\mathbb{R}^n$ is that of the entry on real function spaces. If $x \in \mathbb{R}^n$, then $\iota(x)$ is the sequence carried to the complex numbers of items (6) and (8) of the entry on matrices over a ring, that is, the element of $\mathbb{C}^n$ whose $k$-th value is $\iota(x_k)$. If $x, y \in \mathbb{R}^n$, then
   $$
   \langle \iota(x), \iota(y) \rangle = \iota(\langle x, y \rangle).
   $$
   The left side is the standard inner product of this entry, and $\langle x, y \rangle$ on the right is the standard inner product on $\mathbb{R}^n$.
4. ($n = 1$ and $\mathbb{C}$) If $n = 1$, then $\langle z, w \rangle = z_1 \overline{w_1}$. Moreover, on the vector space $\mathbb{C}$ of item (3)(iv) of the entry on vector spaces over a field, the function whose value at $(z, w) \in \mathbb{C} \times \mathbb{C}$ is $z \overline{w}$ is a complex inner product. When $\mathbb{C}$ is regarded as a complex inner product space, this inner product is used unless stated otherwise. ($\mathbb{C}$ and $\mathbb{C}^1$ are different sets.)
:::

## 직관

$\mathbb{R}^n$의 표준내적은 성분끼리 곱해 더한 것이었습니다. $\mathbb{C}^n$에서는 둘째 벡터의 성분에 켤레를 붙여 곱합니다. 그러면 $z$와 자기 자신의 표준내적에서 각 항이 $z_k \overline{z_k} = |z_k|^2$이 되어, 성분의 절댓값의 제곱의 합, 곧 $0$ 이상인 실수가 나옵니다((1)). $\mathbb{C}$를 실수부와 허수부의 평면으로 보면 $|z_k|^2$은 그 평면에서 원점까지의 거리의 제곱이므로, 이 합은 $\mathbb{C}^n$을 $2n$개의 실수 좌표로 보았을 때 원점까지의 유클리드 거리의 제곱입니다.

켤레를 둘째 자리에 붙인 것은 [[complex-inner-product-space|복소 내적]]이 첫째 자리에 선형이도록 정했기 때문입니다. 켤레를 첫째 자리에 붙인 합도 자기 자신과의 값은 같지만, 첫째 자리에서 스칼라가 켤레가 되어 나와서 이 사이트의 조건 (ii)를 만족하지 않습니다(아래 반례). 같은 이유로 표준기저와의 내적은 $e_k$를 둘째 자리에 두면 성분 $z_k$를, 첫째 자리에 두면 그 켤레를 꺼냅니다((2)).

두 벡터의 성분이 모두 실수인 복소수이면 켤레가 아무것도 바꾸지 않으므로, 표준내적은 $\mathbb{R}^n$의 표준내적을 $\iota$로 옮긴 값입니다((3)). 다만 강의 "복소수"처럼 $\mathbb{R}^n$의 원소를 그대로 $\mathbb{C}^n$의 원소라 하지 않고, 성분마다 $\iota$로 옮긴 $\iota(x)$로 씁니다.

## 증명

:::idea
조건 (i)–(iv)를 성분마다 확인한다. 켤레가 합과 곱을 지나가고, $z_k \overline{z_k} = |z_k|^2$이며, 실수의 제곱의 합이 $0$ 이상이고 영벡터에서만 $0$이라는 것은 $\mathbb{R}^n$의 표준내적이 이미 보였다.
:::

:::hint
$\langle z, z \rangle$의 실수 $\sum_{k=1}^{n} |z_k|^2$은 $\mathbb{R}^n$의 원소 $(|z_1|, \dots, |z_n|)$과 자기 자신의 표준내적이다.
:::

:::proof
아래에서 "켤레의 ($n$)", "절댓값의 ($n$)", "복소수체의 ($n$)", "합의 ($n$)", "내적의 ($n$)"은 [[complex-conjugate|켤레복소수]], [[modulus-of-complex-number|복소수의 절댓값]], [[complex-field|복소수체]], [[finite-sums-in-a-ring|환의 유한 합]], [[complex-inner-product-space|복소 내적과 복소 내적공간]]의 번호이다. 복소수체의 (1)에 의해 $\mathbb{C}$는 [[field|체]]이므로, 복소수끼리의 계산에 가환환의 결합법칙·교환법칙·분배법칙과 [[ring-basic-properties|환의 기본 성질]]을 쓴다. 켤레의 (6)과 복소수체의 (2)에 의해 켤레를 취하는 함수와 $\iota$는 환 준동형이므로, [[ring-homomorphism|환 준동형]]의 (1)에 의해 덧셈군의 군 준동형이고 합의 (7)을 쓸 수 있다. 켤레의 (4)에 의해 실수인 복소수 $0 = \iota(0)$, $1 = \iota(1)$에서 $\overline{0} = 0$, $\overline{1} = 1$이다. [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)에 의해 $\mathbb{C}^n$에서 $z + w$와 $\alpha z$의 $k$번째 값은 $z_k + w_k$와 $\alpha z_k$이다.

**(1)의 증명.** $z, w, u \in \mathbb{C}^n$이고 $\alpha, \beta \in \mathbb{C}$라 하자.

조건 (i): 합의 (7)을 켤레에 쓰고, 켤레의 (2)와 (1), 곱셈의 교환법칙을 쓰면
$$
\begin{aligned}
\overline{\langle w, z \rangle} &= \sum_{k=1}^{n} \overline{w_k \overline{z_k}} \\
&= \sum_{k=1}^{n} \overline{w_k}\, z_k = \sum_{k=1}^{n} z_k \overline{w_k}
\end{aligned}
$$
이다. 마지막 등호는 각 항이 같으므로 합의 (3)에 의해 성립한다. 이것이 $\langle z, w \rangle$이다.

조건 (ii): $\alpha z + \beta w$의 $k$번째 값은 $\alpha z_k + \beta w_k$이므로, 분배법칙과 결합법칙에 의해 $\langle \alpha z + \beta w, u \rangle$의 $k$번째 항은 $\alpha (z_k \overline{u_k}) + \beta (w_k \overline{u_k})$이다. 합의 (6)의 (i)과 (9)에 의해 이 합은 $\alpha \sum_{k=1}^{n} z_k \overline{u_k} + \beta \sum_{k=1}^{n} w_k \overline{u_k} = \alpha \langle z, u \rangle + \beta \langle w, u \rangle$이다.

둘째 문장과 조건 (iii): 절댓값의 (2)에 의해 $z_k \overline{z_k} = \iota(|z_k|^2)$이므로, 합의 (3)과 합의 (7)을 $\iota$에 쓰면
$$
\langle z, z \rangle = \sum_{k=1}^{n} \iota(|z_k|^2) = \iota\Bigl(\sum_{k=1}^{n} |z_k|^2\Bigr)
$$
이다. $s = \sum_{k=1}^{n} |z_k|^2$로 두자. [[real-function-space|(G)]]에 의해 $k$번째 값이 $|z_k|$인 $a \in \mathbb{R}^n$이 있다. [[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 $|z_k|^2 = |z_k||z_k|$이므로, 합의 (1)과 (10)에 의해 $s$는 [[standard-inner-product|ℝⁿ 의 표준내적]]의 $\langle a, a \rangle = |z_1||z_1| + \cdots + |z_n||z_n|$과 같은 실수이다. 그 항목의 (1)에 의해 $0 \le s$이므로 조건 (iii)이 $r = s$로 성립한다.

조건 (iv): $\langle z, z \rangle = 0$이면 $\iota(s) = 0 = \iota(0)$이고 $\iota$가 단사이므로 $s = 0$, 곧 $\langle a, a \rangle = 0$이다. ℝⁿ 의 표준내적의 (1)에 의해 $a = (0, \dots, 0)$이므로 모든 $k$에서 $|z_k| = 0$이고, 절댓값의 (1)에 의해 $z_k = 0$이다. 따라서 $z$는 $\mathbb{C}^n$의 영벡터 $(0, \dots, 0)$이다.

**(2)의 증명.** $e_k$의 $j$번째 값은 $j = k$이면 $1$, 아니면 $0$이므로 $\overline{(e_k)_j}$도 그렇다. 따라서 $\langle z, e_k \rangle$의 $j$번째 항은 $j \ne k$이면 $z_j \cdot 0 = 0$이고(환의 기본 성질 (1)) $j = k$이면 $z_k \cdot 1 = z_k$이므로, 합의 (6)의 (v)에 의해 $\langle z, e_k \rangle = z_k$이다. (1)에 의해 표준내적은 복소 내적이므로 조건 (i)에 의해 $\langle e_k, z \rangle = \overline{\langle z, e_k \rangle} = \overline{z_k}$이다. 마지막 문장은 첫 등식에서 $z = e_j$로 두면 $\langle e_j, e_k \rangle$가 $e_j$의 $k$번째 값이라는 것이다.

**(3)의 증명.** [[matrix-over-a-ring|환 위의 행렬]]의 (1)의 (v)에 의해 그 항목의 $\mathbb{R}^n$은 [[real-function-space|실숫값 함수의 공간]]의 $\mathbb{R}^n$과 같고, 그 항목의 (6), (8)에 의해 $\iota(x)$는 $k$번째 값이 $\iota(x_k)$인 $\mathbb{C}^n$의 원소이다. 켤레의 (4)에 의해 $\overline{\iota(y_k)} = \iota(y_k)$이고, $\iota$가 환 준동형이므로 $\iota(x_k)\iota(y_k) = \iota(x_k y_k)$이다. 따라서 합의 (3)과 (7)에 의해
$$
\begin{aligned}
\langle \iota(x), \iota(y) \rangle &= \sum_{k=1}^{n} \iota(x_k y_k) \\
&= \iota\Bigl(\sum_{k=1}^{n} x_k y_k\Bigr)
\end{aligned}
$$
이다. 합의 (1)과 (10)에 의해 오른쪽의 합은 ℝⁿ 의 표준내적의 정의의 $x_1 y_1 + \cdots + x_n y_n = \langle x, y \rangle$와 같다.

**(4)의 증명.** $n = 1$이면 합의 (1)에 의해 $\sum_{k=1}^{1} z_k \overline{w_k} = z_1 \overline{w_1}$이다.

$\mathbb{C}$ 위의 내적: 벡터공간 $\mathbb{C}$의 덧셈과 스칼라배는 복소수의 합과 곱이다. $z, w, u, \alpha, \beta \in \mathbb{C}$이면 켤레의 (2), (1)과 교환법칙에 의해 $\overline{w\overline{z}} = \overline{w}z = z\overline{w}$이므로 조건 (i)이 성립하고, 분배법칙과 결합법칙에 의해 $(\alpha z + \beta w)\overline{u} = \alpha(z\overline{u}) + \beta(w\overline{u})$이므로 조건 (ii)가 성립한다. 절댓값의 (2)에 의해 $z\overline{z} = \iota(|z|^2)$이고, 절댓값의 (1)과 [[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (iv)에 의해 $0 \le |z||z| = |z|^2$이므로 조건 (iii)이 성립한다. $z\overline{z} = 0$이면 켤레의 (5)에 의해 $z = 0$이므로 조건 (iv)가 성립한다. $\blacksquare$
:::

## 예시와 반례

:::example[ℂ² 의 두 벡터의 표준내적]
$z = (1 + i, 2)$, $w = (i, 1 - i)$이면
$$
\begin{aligned}
\langle z, w \rangle &= (1 + i)\overline{i} + 2\,\overline{1 - i} \\
&= (1 + i)(-i) + 2(1 + i) \\
&= (1 - i) + (2 + 2i) = 3 + i
\end{aligned}
$$
입니다. 순서를 바꾸면 $\langle w, z \rangle = i(1 - i) + (1 - i) \cdot 2 = (1 + i) + (2 - 2i) = 3 - i$이어서 조건 (i)대로 켤레입니다. 자기 자신과의 표준내적은 (1)과 [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $\langle z, z \rangle = |1 + i|^2 + |2|^2 = (1 + 1) + 4 = 6$이고, 직접 계산해도 $(1 + i)(1 - i) + 2 \cdot 2 = 2 + 4 = 6$입니다.
:::

:::counterexample[켤레를 첫째 자리에 붙인 합]
$\mathbb{C}^n$ 위에서 값이 $\sum_{k=1}^{n} \overline{z_k} w_k$인 함수도 $z = w$이면 표준내적과 같은 값 $\sum_{k=1}^{n} |z_k|^2$을 주지만, 이 항목의 뜻에서 복소 내적이 아닙니다. $n = 1$에서 이 함수의 $(z, w)$에서의 값은 $\overline{z_1} w_1$이므로, 조건 (ii)에서 $x = y = z = (1)$, $\alpha = i$, $\beta = 0$으로 두면 왼쪽은 $\alpha x + \beta y = (i)$와 $(1)$에서의 값 $\overline{i} \cdot 1 = -i$이지만 오른쪽은 $i \cdot (\overline{1} \cdot 1) + 0 = i$입니다. 여기서 $(1)$, $(i)$는 $\mathbb{C}^1$의 원소입니다. 이 함수의 값은 표준내적의 두 자리를 바꾼 $\langle w, z \rangle$와 같아서 첫째 자리에서 스칼라가 켤레로 나옵니다.
:::

## 확인 질문

:::check[ℂ² 의 z = (1, i) 에 대하여 표준내적 ⟨z, w⟩ 가 0 인 w = (1, c) 의 c 를 구하라.]
$\langle z, w \rangle = 1 \cdot \overline{1} + i\,\overline{c} = 1 + i\overline{c}$이므로 $i\overline{c} = -1$이어야 합니다. 양변에 $-i$를 곱하면 $\overline{c} = i$이고, 켤레의 (1)에 의해 $c = \overline{i} = -i$입니다. 확인하면 $1 + i\,\overline{(-i)} = 1 + ii = 0$입니다. 켤레를 잊고 $1 + ic = 0$을 풀어 얻는 $c = i$는 $\langle z, (1, i) \rangle = 1 + i\overline{i} = 2$여서 답이 아닙니다.
:::

:::check[ℂ¹ 위의 표준내적과 ℂ 위의 내적 z w̄ 는 같은 함수인가?]
아닙니다. 앞의 것은 $\mathbb{C}^1 \times \mathbb{C}^1$에서, 뒤의 것은 $\mathbb{C} \times \mathbb{C}$에서 정의된 함수이고, $\mathbb{C}^1$의 원소는 $\{1\}$에서 $\mathbb{C}$로의 함수이지 복소수가 아닙니다. 다만 (4)에 의해 $\mathbb{C}^1$의 두 원소 $(z_1)$, $(w_1)$의 표준내적은 복소수 $z_1$, $w_1$의 내적 $z_1 \overline{w_1}$과 같은 값입니다.
:::

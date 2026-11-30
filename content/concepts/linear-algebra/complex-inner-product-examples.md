---
title: 복소 내적의 예
title_en: Examples of Complex Inner Products
aliases: [가중 복소 내적, 가중치를 곱한 복소 내적, 옮긴 복소 내적, examples of complex inner products, weighted complex inner product]
kind: proposition
field: linear-algebra
msc: ["15A63"]
level: undergrad
summary: ℂⁿ 위에서 성분마다 실수 가중치를 곱한 합이 복소 내적인 것은 정확히 가중치가 모두 양수일 때이다. 단사인 ℂ-선형사상으로 복소 내적을 끌어와도 복소 내적이다. 켤레가 없는 합 z₁w₁ + z₂w₂ 는 복소 내적이 아니고, ℂ 위의 복소 내적은 정확히 양수 c 에 대한 c z w̄ 꼴이다.
requires: [function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, real-function-space, power-of-a-real-number, ring, ring-basic-properties, field, ring-homomorphism, finite-sums-in-a-ring, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, vector-space-over-a-field, basis-over-a-field, linear-maps-over-a-field, inner-product-examples, complex-inner-product-space, standard-complex-inner-product]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: 5장 1절 연습문제 1.5, pp.124–125; 5장 2절 연습문제 2.4, p.129; 5장 8.1.2 Decomplexification of an inner product, p.154; 6장 1절 Theorem 1.1 뒤의 셋째 Remark, p.164
    checked: original
    note: "(2)는 출처 2절 연습문제 2.4(p.129)가 기저 v₁, …, v_n 의 좌표로 x = Σα_k v_k, y = Σβ_k v_k 에 ⟨x, y⟩ := Σα_k \\overline{β_k} 를 정하고 이것이 내적임을 보이게 하는 것과 같은 발상이다(출처 6장 Theorem 1.1 뒤의 셋째 Remark(p.164)는 이것을 기저를 고정하고 정규직교라고 선언하는 것이라 부른다). 그 내적은 좌표를 주는 사상으로 ℂⁿ 의 표준내적을 끌어온 것이고, (2)에서 S 를 그 좌표 사상으로 둔 경우이다. 반례 '가중치가 (1, −1) 인 합'과 (3)은 출처 1절 연습문제 1.5(pp.124–125)가 내적이 아닌 함수를 들어 그 까닭을 설명하게 하는 것과 같은 발상이고, 특히 1.5 a)의 ℝ² 위의 x₁y₁ − x₂y₂ 는 반례의 가중치 (1, −1) 를 실수에 둔 것과 같은 식이다. 확인 질문 'ℂ 위의 복소 내적 g 에서 g(1, 1) = 5 이면 g(2i, 1 + i) 는 무엇인가?'는 출처 1절 연습문제 1.3(p.124)이 주어진 값에서 내적의 성질만으로 다른 값을 계산하게 하는 것과 같은 발상이다. 확인 질문 'ℂ 위에서 값이 z w̄ + w z̄ 인 함수는 복소 내적인가?'의 함수는 2 Re(z w̄) 이고, 출처 5장 8.1.2(p.154)의 (8.1)이 복소 내적의 실수부 Re(x, y)_ℂ 를 ℂⁿ 을 ℝ^{2n} 으로 본 실내적이라고 적는 것과 같은 대상(n = 1)의 두 배이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(등호 조건·실수판 반례의 경계, ι 표기 통일의 word-diff). 독립 검토 없음"
added: 2026-11-30
---

:::statement
복소 내적, 복소 내적의 조건 (i)–(iv), 읽는 약속은 [[complex-inner-product-space|복소 내적과 복소 내적공간]]의 것이고, $\mathbb{C}^n$의 표준내적 $\langle z, w \rangle$는 [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 것이다. $z \in \mathbb{C}^n$의 $k$번째 값을 $z_k$로 쓰고, $e_1, \dots, e_n$은 [[basis-over-a-field|체 위의 기저와 좌표]]의 (4)의 표준기저이다. 아래의 $\langle \cdot, \cdot \rangle_c$, $\langle \cdot, \cdot \rangle_S$, $\beta$는 이 항목 안에서만 쓰는 이름이다.

1. (가중치를 곱한 합) $n$이 자연수이고 $c_1, \dots, c_n$이 길이 $n$인 실수의 열이라 하자. $z, w \in \mathbb{C}^n$에 대하여
   $$
   \langle z, w \rangle_c = \sum_{k=1}^{n} c_k z_k \overline{w_k}
   $$
   로 쓴다($c_k z_k \overline{w_k}$는 $\iota(c_k) z_k \overline{w_k}$이다).
   - (i) 모든 실수의 열 $c$에 대하여, $(z, w)$에서의 값이 $\langle z, w \rangle_c$인 함수 $\mathbb{C}^n \times \mathbb{C}^n \to \mathbb{C}$는 복소 내적의 조건 (i)과 (ii)를 만족한다.
   - (ii) 모든 $k \in \{1, \dots, n\}$에서 $\langle e_k, e_k \rangle_c = c_k$이다.
   - (iii) 이 함수가 $\mathbb{C}^n$ 위의 복소 내적인 것은 정확히 모든 $k$에서 $0 < c_k$일 때이다. 어떤 $k$에서 $c_k = 0$이면 $e_k$는 영벡터가 아닌데 $\langle e_k, e_k \rangle_c = 0$이고, 어떤 $k$에서 $c_k < 0$이면 $\langle e_k, e_k \rangle_c = \iota(r)$인 실수 $r$은 음수 $c_k$뿐이다.
   - (iv) 모든 $k$에서 $c_k = 1$이면 $\langle z, w \rangle_c = \langle z, w \rangle$이다.
2. (단사인 선형사상으로 끌어온 내적) $U$가 $\mathbb{C}$ 위의 [[vector-space-over-a-field|벡터공간]]이고 $V$가 복소 내적공간이며 $S : U \to V$가 단사인 $\mathbb{C}$-[[linear-maps-over-a-field|선형사상]]이면, $(u, u')$에서의 값이 $\langle u, u' \rangle_S = \langle Su, Su' \rangle$인 함수 $U \times U \to \mathbb{C}$는 $U$ 위의 복소 내적이다.
3. (켤레가 없는 합) $\mathbb{C}^2$ 위에서 $(z, w)$에서의 값이 $\beta(z, w) = z_1 w_1 + z_2 w_2$인 함수는 모든 $z$, $w$에서 $\beta(z, w) = \beta(w, z)$이고 복소 내적의 조건 (ii)를 만족하지만 복소 내적이 아니다. 영벡터가 아닌 $(1, i)$에서 $\beta((1, i), (1, i)) = 0$이고, $\beta(ie_1, ie_1) = -1$이며, $\beta(ie_1, e_1) = i$이지만 $\overline{\beta(e_1, ie_1)} = -i$이다.
4. ($\mathbb{C}$ 위의 복소 내적) [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (iv)의 벡터공간 $\mathbb{C}$ 위의 함수 $g : \mathbb{C} \times \mathbb{C} \to \mathbb{C}$가 복소 내적인 것은 정확히 $0 < c$인 실수 $c$가 있어 모든 $z$, $w$에서 $g(z, w) = c z \overline{w}$일 때이다. 이때 $c$는 $g(1, 1) = \iota(c)$인 실수 하나뿐이다.
:::

:::english
Complex inner products, the conditions (i)–(iv) for a complex inner product, and the reading convention are those of the entry on complex inner products, and the standard inner product $\langle z, w \rangle$ on $\mathbb{C}^n$ is that of the entry on the standard inner product on $\mathbb{C}^n$. We write the $k$-th value of $z \in \mathbb{C}^n$ as $z_k$, and $e_1, \dots, e_n$ is the standard basis of item (4) of the entry on bases over a field. The names $\langle \cdot, \cdot \rangle_c$, $\langle \cdot, \cdot \rangle_S$ and $\beta$ below are used only in this entry.

1. (Weighted sums) Let $n$ be a natural number and let $c_1, \dots, c_n$ be a sequence of $n$ real numbers. For $z, w \in \mathbb{C}^n$ write
   $$
   \langle z, w \rangle_c = \sum_{k=1}^{n} c_k z_k \overline{w_k}
   $$
   ($c_k z_k \overline{w_k}$ is $\iota(c_k) z_k \overline{w_k}$).
   - (i) For every sequence $c$ of real numbers, the function $\mathbb{C}^n \times \mathbb{C}^n \to \mathbb{C}$ whose value at $(z, w)$ is $\langle z, w \rangle_c$ satisfies conditions (i) and (ii) for a complex inner product.
   - (ii) $\langle e_k, e_k \rangle_c = c_k$ for every $k \in \{1, \dots, n\}$.
   - (iii) This function is a complex inner product on $\mathbb{C}^n$ exactly when $0 < c_k$ for every $k$. If $c_k = 0$ for some $k$, then $e_k$ is not the zero vector but $\langle e_k, e_k \rangle_c = 0$; if $c_k < 0$ for some $k$, then the only real number $r$ with $\langle e_k, e_k \rangle_c = \iota(r)$ is the negative number $c_k$.
   - (iv) If $c_k = 1$ for every $k$, then $\langle z, w \rangle_c = \langle z, w \rangle$.
2. (Inner products pulled back by injective linear maps) If $U$ is a vector space over $\mathbb{C}$, $V$ is a complex inner product space and $S : U \to V$ is an injective $\mathbb{C}$-linear map, then the function $U \times U \to \mathbb{C}$ whose value at $(u, u')$ is $\langle u, u' \rangle_S = \langle Su, Su' \rangle$ is a complex inner product on $U$.
3. (A sum without conjugates) On $\mathbb{C}^2$, the function whose value at $(z, w)$ is $\beta(z, w) = z_1 w_1 + z_2 w_2$ satisfies $\beta(z, w) = \beta(w, z)$ for all $z$, $w$ and condition (ii) for a complex inner product, but it is not a complex inner product: at the nonzero vector $(1, i)$ we have $\beta((1, i), (1, i)) = 0$, also $\beta(ie_1, ie_1) = -1$, and $\beta(ie_1, e_1) = i$ while $\overline{\beta(e_1, ie_1)} = -i$.
4. (Complex inner products on $\mathbb{C}$) A function $g : \mathbb{C} \times \mathbb{C} \to \mathbb{C}$ on the vector space $\mathbb{C}$ of item (3)(iv) of the entry on vector spaces over a field is a complex inner product exactly when there is a real number $c$ with $0 < c$ such that $g(z, w) = c z \overline{w}$ for all $z$, $w$. In that case $c$ is the unique real number with $g(1, 1) = \iota(c)$.
:::

## 직관

같은 $\mathbb{C}^n$ 위에도 복소 내적은 여럿 있습니다. 성분마다 양의 실수 가중치를 곱하면 축마다 다른 축척으로 길이를 재는 셈이고, 그래도 네 조건은 그대로 성립합니다((1)). 가중치는 실수여야 합니다. 자기 자신과의 값 $\sum_{k} c_k |z_k|^2$이 실수를 옮긴 것이어야 하기 때문입니다. 가중치에 $0$이 있으면 그 축의 영이 아닌 벡터가 길이 $0$을 갖고, 음수가 있으면 그 축의 벡터와 자기 자신과의 값이 음수를 옮긴 것이 됩니다.

(2)는 내적을 다른 공간으로 끌어오는 방법입니다. $U$의 두 원소의 내적을 $S$로 보낸 상들의 내적으로 정합니다. $S$가 단사여야 하는 것은 조건 (iv) 때문입니다. $Su = 0_V$인 영이 아닌 $u$가 있으면 $\langle u, u \rangle_S = 0$이 됩니다.

(3)은 실수의 경우의 표준내적을 켤레 없이 그대로 $\mathbb{C}^2$에 옮기면 내적이 되지 못한다는 것입니다. $(1, i)$는 영벡터가 아닌데 자기 자신과의 값이 $1 + ii = 0$입니다. (4)는 $1$차원인 $\mathbb{C}$에서는 복소 내적이 양의 상수배를 빼고 하나뿐이라는 것입니다. 모든 복소 내적에서 $g(z, w)$는 $g(1, 1)$에 $z \overline{w}$를 곱한 값으로 정해집니다.

## 증명

:::idea
(1)과 (4)는 조건마다 계산하고, (1)의 조건 (iii)과 (iv)는 실수의 가중치 합에 대한 [[inner-product-examples|내적의 예]]의 (1)로 옮긴다. (2)는 $S$의 선형성과 단사성으로 조건을 옮긴다.
:::

:::hint
$\langle z, z \rangle_c = \iota\bigl(\sum_{k=1}^{n} c_k |z_k|^2\bigr)$이고, 오른쪽의 실수는 $\mathbb{R}^n$의 원소 $(|z_1|, \dots, |z_n|)$에 가중치 $c$를 곱한 실내적의 값입니다.
:::

:::hint
(4)에서 $g(z, w) = g(z \cdot 1, w \cdot 1)$에 복소 내적의 (1)을 쓰면 $z \overline{w}\, g(1, 1)$이 됩니다.
:::

:::proof
아래에서 "순서의 ($n$)"은 [[order-properties-of-reals|실수의 순서의 성질]], "절댓값의 ($n$)"은 [[modulus-of-complex-number|복소수의 절댓값]], "켤레의 ($n$)"은 [[complex-conjugate|켤레복소수]], "복소수체의 ($n$)"은 [[complex-field|복소수체]], "합의 ($n$)"은 [[finite-sums-in-a-ring|환의 유한 합]], "내적의 ($n$)"은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], "선형사상의 ($n$)"은 [[linear-maps-over-a-field|체 위의 선형사상]]의 번호이다. 복소수체의 (1)에 의해 $\mathbb{C}$는 [[field|체]]이므로 복소수끼리의 계산에 가환환의 법칙과 [[ring-basic-properties|환의 기본 성질]]을 쓰고, 복소수체의 (2)에 의해 $\iota$는 단사인 [[ring-homomorphism|환 준동형]]이며, 켤레의 (6)에 의해 켤레를 취하는 함수도 환 준동형이다. 켤레의 (4)에 의해 실수 $x$에서 $\overline{\iota(x)} = \iota(x)$이다. 각 값으로 정한 함수가 있다는 것은 [[real-function-space|(G)]]이다.

**(1)의 (i)의 증명.** 조건 (i): 합의 (7)을 켤레에 쓰고 켤레의 (2), (1)과 교환법칙을 쓰면 $\overline{\langle w, z \rangle_c} = \sum_{k=1}^{n} \iota(c_k)\, \overline{w_k}\, z_k = \langle z, w \rangle_c$이다(합의 (3)). 조건 (ii): $\alpha z + \beta' w$의 $k$번째 값은 $\alpha z_k + \beta' w_k$이므로([[vector-space-over-a-field|체 위의 벡터공간]]의 (3)) 분배법칙과 합의 (6)의 (i), (9)에 의해 $\langle \alpha z + \beta' w, u \rangle_c = \alpha \langle z, u \rangle_c + \beta' \langle w, u \rangle_c$이다. 여기서 $\alpha$, $\beta'$은 복소수이고 $u \in \mathbb{C}^n$이다.

**(1)의 (ii)의 증명.** $e_k$의 $j$번째 값은 $j = k$이면 $1$, 아니면 $0$이므로 $\langle e_k, e_k \rangle_c$의 $j$번째 항은 $j \ne k$이면 $0$이고 $j = k$이면 $\iota(c_k) \cdot 1 \cdot \overline{1} = \iota(c_k)$이다. 합의 (6)의 (v)에 의해 $\langle e_k, e_k \rangle_c = \iota(c_k)$이다.

**(1)의 (iii)의 증명.** 모든 $k$에서 $0 < c_k$라 하자. $z \in \mathbb{C}^n$이면 절댓값의 (2)에 의해 $z_k \overline{z_k} = \iota(|z_k|^2)$이므로 합의 (3), (7)에 의해 $\langle z, z \rangle_c = \iota(s)$이고 $s = \sum_{k=1}^{n} c_k |z_k|^2$이다. (G)에 의해 $k$번째 값이 $|z_k|$인 $a \in \mathbb{R}^n$이 있다. [[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 $c_k |z_k|^2 = c_k(|z_k||z_k|)$이므로, 합의 (1)과 (10)에 의해 $s$는 [[inner-product-examples|내적의 예]]의 (1)에서 가중치를 $w_k = c_k$로 둔 $\langle a, a \rangle_w$와 같다. 그 항목의 (1)의 (iii)에 의해 그 함수는 $\mathbb{R}^n$ 위의 내적이므로 $0 \le s$이고, $s = 0$이면 $a = (0, \dots, 0)$이다. 따라서 조건 (iii)이 $r = s$로 성립한다. $\langle z, z \rangle_c = 0$이면 $\iota(s) = \iota(0)$이므로 $s = 0$, 곧 모든 $k$에서 $|z_k| = 0$이고 절댓값의 (1)에 의해 $z_k = 0$이므로 조건 (iv)가 성립한다. (i)과 함께 이 함수는 복소 내적이다.

거꾸로 어떤 $k$에서 $0 < c_k$가 아니라 하자. 순서의 (1)의 (iii)에 의해 $c_k \le 0$이므로 $c_k = 0$이거나 $c_k < 0$이다. $e_k$의 $k$번째 값은 $1 \ne 0$이므로 $e_k$는 영벡터가 아니다. $c_k = 0$이면 (ii)에 의해 $\langle e_k, e_k \rangle_c = \iota(0) = 0$이어서 조건 (iv)가 깨진다. $c_k < 0$이면 $\langle e_k, e_k \rangle_c = \iota(r)$인 실수는 $\iota$가 단사이므로 $r = c_k$뿐이고, $c_k < 0$이므로 조건 (iii)이 깨진다. 따라서 복소 내적이 아니다.

**(1)의 (iv)의 증명.** $c_k = 1$이면 $\iota(1) = 1$이므로 각 항이 $z_k \overline{w_k}$이고, 합의 (3)에 의해 표준내적과 같다.

**(2)의 증명.** (G)에 의해 함수 $h(u, u') = \langle Su, Su' \rangle$가 있다. $u, u', u'' \in U$이고 $\alpha$, $\beta'$이 복소수라 하자. 조건 (i): $h(u, u') = \langle Su, Su' \rangle = \overline{\langle Su', Su \rangle} = \overline{h(u', u)}$이다. 조건 (ii): $S$가 선형이므로 $S(\alpha u + \beta' u') = \alpha Su + \beta' Su'$이고, $V$의 조건 (ii)에 의해 $h(\alpha u + \beta' u', u'') = \alpha h(u, u'') + \beta' h(u', u'')$이다. 조건 (iii): $h(u, u) = \langle Su, Su \rangle = \iota(r)$이고 $0 \le r$인 실수 $r$이 $V$의 조건 (iii)에 의해 있다. 조건 (iv): $h(u, u) = 0$이면 $V$의 조건 (iv)에 의해 $Su = 0_V$이고, 선형사상의 (1)에 의해 $S0_U = 0_V$이므로 $S$가 단사라는 것에서 $u = 0_U$이다.

**(3)의 증명.** 교환법칙과 덧셈의 교환법칙에 의해 $\beta(z, w) = \beta(w, z)$이고, 분배법칙에 의해 $\beta(\alpha z + \beta' w, u) = \alpha \beta(z, u) + \beta' \beta(w, u)$이다. $(1, i)$는 첫 값이 $1 \ne 0$이어서 영벡터가 아니고, [[complex-number|복소수]]의 곱셈에 의해 $ii = -1$이므로 $\beta((1, i), (1, i)) = 1 + ii = 0$이다. 따라서 조건 (iv)가 깨진다. $ie_1 = (i, 0)$이므로 $\beta(ie_1, ie_1) = ii = -1$이고 $\beta(ie_1, e_1) = i$, $\beta(e_1, ie_1) = i$이며 켤레의 (1)에 의해 $\overline{i} = -i \ne i$이다.

**(4)의 증명.** $g$가 복소 내적이라 하자. 내적의 (1)에 의해 $g(z, w) = g(z \cdot 1, w \cdot 1) = z \overline{w}\, g(1, 1)$이다. 조건 (iii)에 의해 $g(1, 1) = \iota(c)$이고 $0 \le c$인 실수 $c$가 있고, $1 \ne 0$이므로 조건 (iv)에 의해 $g(1, 1) \ne 0$, 곧 $c \ne 0$이다. 따라서 $0 < c$이고 $g(z, w) = \iota(c) z \overline{w}$이다. $c$는 $\iota$가 단사이므로 하나뿐이다. 거꾸로 $0 < c$이고 $g(z, w) = \iota(c) z \overline{w}$이면, 조건 (i)은 $\overline{\iota(c) w \overline{z}} = \iota(c) \overline{w} z$에서, 조건 (ii)는 분배법칙에서 나온다. 절댓값의 (2)에 의해 $g(z, z) = \iota(c)\iota(|z|^2) = \iota(c|z|^2)$이고 순서의 (4)의 (iv)와 절댓값의 (1)에 의해 $0 \le c|z|^2$이다. $g(z, z) = 0$이면 $\iota(c) \ne 0$의 역원을 곱해 $z \overline{z} = 0$이고 켤레의 (5)에 의해 $z = 0$이다. $\blacksquare$
:::

## 예시와 반례

:::example[가중치가 (2, 3) 인 내적]
$\mathbb{C}^2$에서 $c = (2, 3)$이면 (1)의 (iii)에 의해 $\langle \cdot, \cdot \rangle_c$는 복소 내적입니다. $z = (1, i)$, $w = (i, 1)$이면 $\langle z, w \rangle_c = 2 \cdot 1 \cdot \overline{i} + 3 \cdot i \cdot \overline{1} = -2i + 3i = i$이고, 표준내적은 $\langle z, w \rangle = \overline{i} + i = 0$입니다. 같은 두 벡터의 내적이 내적에 따라 $0$이 되기도 하고 $0$이 아니기도 합니다. 자기 자신과의 값은 $\langle z, z \rangle_c = 2 \cdot 1 + 3 \cdot 1 = 5$이고 표준내적으로는 $2$입니다.
:::

:::counterexample[가중치가 (1, −1) 인 합]
$c = (1, -1)$이면 $\langle (1, 1), (1, 1) \rangle_c = 1 - 1 = 0$인데 $(1, 1)$은 영벡터가 아니고, $\langle e_2, e_2 \rangle_c = -1$입니다. (1)의 (i)에 의해 조건 (i)과 (ii)는 성립하지만 조건 (iii)과 (iv)가 깨져 복소 내적이 아닙니다.
:::

:::example[ℂ 에서 ℂ² 로 가는 단사 사상으로 끌어온 내적]
$S : \mathbb{C} \to \mathbb{C}^2$를 $Sz = (z, (1 + i)z)$로 두면 $S$는 $\mathbb{C}$-선형사상이고, $Sz = (0, 0)$이면 첫 값에서 $z = 0$이므로 단사입니다. (2)에 의해 $\langle z, w \rangle_S = z\overline{w} + (1 + i) z\, \overline{(1 + i) w} = z \overline{w}\,(1 + |1 + i|^2) = 3 z \overline{w}$는 $\mathbb{C}$ 위의 복소 내적이고, (4)의 $c = 3$인 경우입니다. 여기서 $(1 + i)\overline{(1 + i)} = |1 + i|^2 = 2$는 절댓값의 (2)와 (1)입니다.
:::

## 확인 질문

:::check[ℂ 위의 복소 내적 g 에서 g(1, 1) = 5 이면 g(2i, 1 + i) 는 무엇인가?]
(4)에 의해 $g(z, w) = 5 z \overline{w}$이므로 $g(2i, 1 + i) = 5 \cdot 2i \cdot (1 - i) = 10i - 10ii = 10 + 10i$입니다.
:::

:::check[ℂ 위에서 값이 z w̄ + w z̄ 인 함수는 복소 내적인가?]
아닙니다. 이 함수의 $(i, 1)$에서의 값은 $i \cdot \overline{1} + 1 \cdot \overline{i} = i - i = 0$입니다. (4)에 의해 복소 내적이라면 어떤 양수 $c$로 $g(z, w) = c z \overline{w}$이어야 하고, 그러면 $g(i, 1) = ci \ne 0$입니다. 조건 (ii)로 직접 보아도, 이 함수의 $(1, 1)$에서의 값은 $2$이므로 $i$배 한 $i \cdot 2 = 2i$는 $(i \cdot 1, 1)$에서의 값 $0$과 다릅니다.
:::

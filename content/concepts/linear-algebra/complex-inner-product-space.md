---
title: 복소 내적과 복소 내적공간
title_en: Complex Inner Product and Complex Inner Product Space
aliases: [복소 내적, 복소 내적공간, 에르미트 내적, 켤레대칭, 켤레선형, complex inner product, complex inner product space, Hermitian inner product, conjugate symmetry, conjugate linearity]
kind: definition
field: linear-algebra
msc: ["15A63"]
level: undergrad
summary: 복소 벡터공간 V 위의 복소 내적은 V × V 에서 ℂ 로의 함수로 켤레대칭이고 첫째 자리에 대해 선형이며, 자기 자신과의 값이 0 이상인 실수를 옮긴 복소수이고 그 값이 0 인 것은 영벡터뿐인 것이다. 둘째 자리에 대해서는 켤레선형이어서 스칼라를 꺼내면 켤레가 붙는다. 부분공간에 제한해도 내적이고, 모든 벡터와의 내적으로 벡터와 함수가 정해진다.
requires: [set, cartesian-product, function, adding-or-removing-an-element, real-function-space, real-number-arithmetic, real-order-axioms, order-properties-of-reals, group, ring, ring-basic-properties, field, ring-homomorphism, finite-sums-in-a-ring, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, vector-space-over-a-field, span-and-independence-over-a-field, linear-maps-over-a-field, inner-product-space]
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: 5장 1절, 1.3 Inner product spaces 의 성질 1–4 와 정의, p.119; 1.4 Properties of inner product 의 성질 2′, (0, x) = (x, 0) = 0, Lemma 1.4, Corollary 1.5, Corollary 1.6, pp.120–121; 1절 연습문제 1.2, 1.3, 1.5, 1.8, pp.124–125; 2절 Lemma 2.5 의 증명, p.126
    checked: original
    note: "출처는 1.3(p.119, PDF 그림으로 확인)에서 실 또는 복소 벡터공간 위의 내적을 성질 1–4((Conjugate) symmetry (x, y) = \\overline{(y, x)}, 첫째 자리의 Linearity, Non-negativity (x, x) ≥ 0, Non-degeneracy '(x, x) = 0 인 것은 정확히 x = 0 일 때')를 만족하는 함수로 정하고, 복소 공간에서는 내적의 값이 복소수일 수 있다고 적는다. 출처의 성질 3 은 복소수 (x, x) 에 부등식 ≥ 를 쓴다. 이 항목은 실수 사이에만 부등식을 쓰는 약속에 따라 조건 (iii)을 '⟨x, x⟩ = ι(r) 이고 0 ≤ r 인 실수 r 이 있다'로 쓰고, 성질 4 의 한 방향을 조건 (iv)로 두었다(다른 방향은 (2)이다). (4)의 첫 문장은 이 항목이 성질 1 에 y = x 를 넣어 얻었다. 출처는 내적을 (x, y) 로 쓰고, 이 사이트는 늘 ⟨x, y⟩ 로 쓴다. (1)의 첫 등식은 출처 1.4(p.120, PDF 그림으로 확인)의 성질 2′ (x, αy + βz) = \\overline{α}(x, y) + \\overline{β}(x, z) 이고 증명도 같다(성질 1, 2, 1 의 순서로 계산). (2)의 첫 문장은 출처 p.120 이 '성질 2 에서 나온다'고 적는 (0, x) = (x, 0) = 0 이다. (3)의 (ii)는 출처 2절 Lemma 2.5 의 증명(p.126, PDF 그림으로 확인)이 (Σα_k v_k, Σα_j v_j) = Σ_k Σ_j α_k \\overline{α_j} (v_k, v_j) 로 계산하는 것과 같은 식이다. (6)의 첫 문장은 출처 Lemma 1.4(p.120)이고 증명도 같다(y = x 를 넣는다). (6)의 첫 문장은 출처 1절 연습문제 1.8 a)(p.125)와도 같고, (6)의 둘째 문장과 (7)의 둘째 문장은 같은 연습문제의 b), c)와 같다. (7)의 첫 문장은 출처 Corollary 1.5(p.121), 셋째 문장은 출처 Corollary 1.6(p.121)을 넓힌 것이다. 출처 Corollary 1.6 은 두 연산자 A, B : X → Y 에 대해 '모든 x ∈ X, y ∈ Y 에서 (Ax, y) = (Bx, y) 이면 A = B' 라고 하고, 이 항목은 정의역이 아무 집합이고 선형이 아닌 함수에도, 내적의 두 자리를 바꾼 꼴에도 진술한다. 확인 질문 '복소 내적공간의 벡터 $x$, $y$에서 $\\langle x, y \\rangle = 1 + 2i$이면 $\\langle 2iy, x \\rangle$와 $\\langle x, 2iy \\rangle$는 무엇인가?'는 출처 1절 연습문제 1.3(p.124)이 주어진 노름과 내적의 값에서 성질만으로 (u + 3iv, 4iu) 같은 값을 계산하게 하는 것, 연습문제 1.2 b)(p.124)가 (x, y) 의 값을 안 뒤 (3x, 2iy) 를 내적의 성질만으로 계산하게 하는 것과 같은 발상이다. 반례 'ℂ 위에서 값이 zw 인 함수'와 확인 질문 '조건 (i), (ii)를 만족하지만 복소 내적이 아닌 함수 ℂ × ℂ → ℂ 가 있는가?'는 출처 1절 연습문제 1.5(pp.124–125)가 내적이 아닌 함수를 들어 그 까닭을 설명하게 하는 것과 같은 발상이고, 특히 1.5 a)의 ℝ² 위의 x₁y₁ − x₂y₂ 는 자기 자신과의 값이 음수가 되는 벡터가 있어 깨지는 예이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(극화 항등식의 출처 주장 대조, 실수판 극화식의 경계). 독립 검토 없음"
added: 2026-11-29
---

:::statement
$V$가 [[vector-space-over-a-field|체 위의 벡터공간]]의 뜻에서 체 $\mathbb{C}$([[complex-field]]의 (1)) 위의 벡터공간이라 하자. 영벡터 $0_V$, 스칼라배, 벡터의 열과 스칼라의 열, 합의 기호 $\sum$은 그 항목의 것이다. 체 $\mathbb{C}$의 연산과 표기, 함수 $\iota : \mathbb{R} \to \mathbb{C}$, 실수인 복소수는 [[complex-field]]의 것이고, 켤레 $\overline{z}$는 [[complex-conjugate]]의 것이다.

**읽는 약속.** 이 항목과, 이 항목을 선행으로 하는 항목에서는 [[complex-field]]의 (3)의 약속을 따른다. 곧 복소수가 와야 할 자리에 쓴 실수 $x$는 $\iota(x)$를 뜻하고, 부등식 $<$, $\le$은 실수 사이에만 쓰며, $\mathbb{R} \subseteq \mathbb{C}$라고 쓰지 않는다.

**정의.** [[cartesian-product|곱집합]] $V \times V$에서 $\mathbb{C}$로의 [[function|함수]]가 주어졌을 때 그 $(x, y)$에서의 값을 $\langle x, y \rangle$로 쓰고, 이 함수를 $\langle \cdot, \cdot \rangle$으로 쓴다. 함수 $\langle \cdot, \cdot \rangle : V \times V \to \mathbb{C}$가 $V$ 위의 **복소 내적**(complex inner product)인 것은 정확히 다음 네 조건이 모두 성립할 때이다. 이 넷을 **복소 내적의 조건** (i)–(iv)라 부른다. 아래에서 $x$, $y$, $z$는 $V$의 임의의 원소이고 $\alpha$, $\beta$는 임의의 복소수이다.

- (i) (켤레대칭) $\langle x, y \rangle = \overline{\langle y, x \rangle}$이다.
- (ii) (첫째 자리에 대한 선형성) $\langle \alpha x + \beta y, z \rangle = \alpha \langle x, z \rangle + \beta \langle y, z \rangle$이다.
- (iii) (음이 아님) $\langle x, x \rangle = \iota(r)$이고 $0 \le r$인 실수 $r$이 있다.
- (iv) (영벡터에서만 $0$) $\langle x, x \rangle = 0$이면 $x = 0_V$이다.

$\mathbb{C}$ 위의 벡터공간 $V$와 $V$ 위의 복소 내적의 순서쌍을 **복소 내적공간**(complex inner product space)이라 한다. 내적이 문맥에서 분명하면 "복소 내적공간 $V$"라고 줄여 말하고, 복소 내적을 줄여 **내적**이라고도 한다. 꺾쇠 기호는 [[inner-product-space|내적과 내적공간]]의 실벡터공간 위의 내적과 같은 글자이지만, 꺾쇠 안의 두 원소가 $\mathbb{C}$ 위의 벡터공간의 원소이면 이 항목의 뜻이다.

다음이 성립한다. 아래에서 $V$는 복소 내적공간이고 $x$, $x'$, $y$, $z$는 $V$의 임의의 원소, $\alpha$, $\beta$는 임의의 복소수이다. $\mathbb{C}$는 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (iv)에 의해 $\mathbb{C}$ 위의 벡터공간이다.

1. (둘째 자리에 대한 켤레선형성) $\langle z, \alpha x + \beta y \rangle = \overline{\alpha} \langle z, x \rangle + \overline{\beta} \langle z, y \rangle$이다. $y$를 고정하면, $x$에서의 값이 $\langle x, y \rangle$인 함수 $V \to \mathbb{C}$는 [[linear-maps-over-a-field|체 위의 선형사상]]의 뜻에서 $\mathbb{C}$-선형사상이다. 특히 $\langle x + x', y \rangle = \langle x, y \rangle + \langle x', y \rangle$, $\langle \alpha x, y \rangle = \alpha \langle x, y \rangle$, $\langle y, x + x' \rangle = \langle y, x \rangle + \langle y, x' \rangle$, $\langle y, \alpha x \rangle = \overline{\alpha} \langle y, x \rangle$이다.
2. (영벡터, 음수, 차) $\langle 0_V, y \rangle = \langle y, 0_V \rangle = 0$이다. $\langle -x, y \rangle = \langle x, -y \rangle = -\langle x, y \rangle$이다. $\langle x - x', y \rangle = \langle x, y \rangle - \langle x', y \rangle$이고 $\langle y, x - x' \rangle = \langle y, x \rangle - \langle y, x' \rangle$이다.
3. (일차결합의 내적) $n \ge 0$, $m \ge 0$이 정수이고 $\alpha_1, \dots, \alpha_n$과 $\beta_1, \dots, \beta_m$이 스칼라의 열, $v_1, \dots, v_n$과 $w_1, \dots, w_m$이 $V$의 벡터의 열이라 하자.
   - (i) $\bigl\langle \sum_{k=1}^{n} \alpha_k v_k, y \bigr\rangle = \sum_{k=1}^{n} \alpha_k \langle v_k, y \rangle$이고 $\bigl\langle y, \sum_{k=1}^{n} \alpha_k v_k \bigr\rangle = \sum_{k=1}^{n} \overline{\alpha_k} \langle y, v_k \rangle$이다.
   - (ii) (두 자리 모두 일차결합)
   $$
   \begin{aligned}
   &\Bigl\langle \sum_{j=1}^{n} \alpha_j v_j, \sum_{k=1}^{m} \beta_k w_k \Bigr\rangle \\
   &\quad = \sum_{j=1}^{n} \sum_{k=1}^{m} \alpha_j \overline{\beta_k} \langle v_j, w_k \rangle
   \end{aligned}
   $$
   이다.
4. (자기 자신과의 내적) $\langle x, x \rangle$는 실수인 복소수이다. 조건 (iii)의 실수 $r$은 하나뿐이고 $r = \operatorname{Re} \langle x, x \rangle$이다. 곧 $\langle x, x \rangle = \iota(\operatorname{Re} \langle x, x \rangle)$이고 $0 \le \operatorname{Re} \langle x, x \rangle$이다. $\langle x, x \rangle = 0$인 것은 정확히 $x = 0_V$일 때이다. 또 $\langle x, y \rangle + \langle y, x \rangle = 2 \operatorname{Re} \langle x, y \rangle$이고 $\langle x, y \rangle - \langle y, x \rangle = 2 (\operatorname{Im} \langle x, y \rangle) i$이다.
5. (부분공간에 제한한 내적) $W$가 $V$의 [[span-and-independence-over-a-field|부분공간]]이면 $W \times W \subseteq V \times V$이고, 내적의 $W \times W$로의 [[adding-or-removing-an-element|제한]]은 ([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (1)의 (ii)의 연산으로 본) $\mathbb{C}$ 위의 벡터공간 $W$ 위의 복소 내적이다. 이 내적의 $(x, y)$에서의 값은 $\langle x, y \rangle$이므로 같은 기호로 쓴다. 부분공간을 복소 내적공간으로 볼 때는 언제나 이 내적을 쓴다.
6. (영벡터의 판정) $x = 0_V$인 것은 정확히 모든 $y \in V$에서 $\langle x, y \rangle = 0$일 때이다. 또 $V$를 생성하는 길이 $n \ge 0$인 열 $v_1, \dots, v_n$이 있으면, $x = 0_V$인 것은 정확히 모든 $k \in \{1, \dots, n\}$에서 $\langle x, v_k \rangle = 0$일 때이다. 두 문장에서 $\langle x, y \rangle$, $\langle x, v_k \rangle$를 $\langle y, x \rangle$, $\langle v_k, x \rangle$로 바꾸어도 된다.
7. (같음의 판정) $x = x'$인 것은 정확히 모든 $y \in V$에서 $\langle x, y \rangle = \langle x', y \rangle$일 때이다. $V$를 생성하는 열 $v_1, \dots, v_n$이 있으면, $x = x'$인 것은 정확히 모든 $k$에서 $\langle x, v_k \rangle = \langle x', v_k \rangle$일 때이다. 또 $U$가 집합이고 $S, T : U \to V$가 함수이며 모든 $u \in U$와 모든 $y \in V$에서 $\langle S(u), y \rangle = \langle T(u), y \rangle$이면 $S = T$이다. 세 문장에서 내적의 두 자리를 바꾼 등식($\langle y, x \rangle = \langle y, x' \rangle$, $\langle v_k, x \rangle = \langle v_k, x' \rangle$, $\langle y, S(u) \rangle = \langle y, T(u) \rangle$)을 써도 된다.
8. (영공간) $V = \{0_V\}$인 $\mathbb{C}$ 위의 벡터공간 위에는 복소 내적이 정확히 하나 있다. 그것은 하나뿐인 원소 $(0_V, 0_V)$에서의 값이 $0$인 함수이다.
:::

:::english
Let $V$ be a vector space over the field $\mathbb{C}$ in the sense of the entry on vector spaces over a field. The zero vector $0_V$, scalar multiplication, sequences of vectors and of scalars, and the summation symbol $\sum$ are those of that entry. The operations and notation of the field $\mathbb{C}$, the function $\iota : \mathbb{R} \to \mathbb{C}$ and real complex numbers are those of the entry on the field of complex numbers, and the conjugate $\overline{z}$ is that of the entry on complex conjugates.

**Reading convention.** In this entry and in the entries that have it as a prerequisite, we follow the convention of item (3) of the entry on the field of complex numbers: a real number $x$ written where a complex number is expected means $\iota(x)$, the inequalities $<$, $\le$ are used only between real numbers, and we do not write $\mathbb{R} \subseteq \mathbb{C}$.

**Definition.** Given a function from the Cartesian product $V \times V$ to $\mathbb{C}$, write its value at $(x, y)$ as $\langle x, y \rangle$ and write the function as $\langle \cdot, \cdot \rangle$. The function $\langle \cdot, \cdot \rangle : V \times V \to \mathbb{C}$ is a **complex inner product** on $V$ exactly when the following four conditions all hold. We call them the **conditions for a complex inner product** (i)–(iv). Below, $x$, $y$, $z$ are arbitrary elements of $V$ and $\alpha$, $\beta$ are arbitrary complex numbers.

- (i) (Conjugate symmetry) $\langle x, y \rangle = \overline{\langle y, x \rangle}$.
- (ii) (Linearity in the first argument) $\langle \alpha x + \beta y, z \rangle = \alpha \langle x, z \rangle + \beta \langle y, z \rangle$.
- (iii) (Non-negativity) There is a real number $r$ with $\langle x, x \rangle = \iota(r)$ and $0 \le r$.
- (iv) (Zero only at the zero vector) If $\langle x, x \rangle = 0$, then $x = 0_V$.

An ordered pair consisting of a vector space $V$ over $\mathbb{C}$ and a complex inner product on $V$ is called a **complex inner product space**. When the inner product is clear from the context we simply say "the complex inner product space $V$", and a complex inner product is also called an **inner product** for short. The angle brackets are the same symbol as for inner products on real vector spaces in the entry on inner products, but when the two elements inside are elements of a vector space over $\mathbb{C}$ they have the meaning of this entry.

The following hold. Below, $V$ is a complex inner product space, $x$, $x'$, $y$, $z$ are arbitrary elements of $V$, and $\alpha$, $\beta$ are arbitrary complex numbers. By item (3)(iv) of the entry on vector spaces over a field, $\mathbb{C}$ is a vector space over $\mathbb{C}$.

1. (Conjugate linearity in the second argument) $\langle z, \alpha x + \beta y \rangle = \overline{\alpha} \langle z, x \rangle + \overline{\beta} \langle z, y \rangle$. If $y$ is fixed, the function $V \to \mathbb{C}$ whose value at $x$ is $\langle x, y \rangle$ is a $\mathbb{C}$-linear map in the sense of the entry on linear maps over a field. In particular $\langle x + x', y \rangle = \langle x, y \rangle + \langle x', y \rangle$, $\langle \alpha x, y \rangle = \alpha \langle x, y \rangle$, $\langle y, x + x' \rangle = \langle y, x \rangle + \langle y, x' \rangle$ and $\langle y, \alpha x \rangle = \overline{\alpha} \langle y, x \rangle$.
2. (Zero vector, negatives, differences) $\langle 0_V, y \rangle = \langle y, 0_V \rangle = 0$. $\langle -x, y \rangle = \langle x, -y \rangle = -\langle x, y \rangle$. $\langle x - x', y \rangle = \langle x, y \rangle - \langle x', y \rangle$ and $\langle y, x - x' \rangle = \langle y, x \rangle - \langle y, x' \rangle$.
3. (Inner products of linear combinations) Let $n \ge 0$ and $m \ge 0$ be integers, let $\alpha_1, \dots, \alpha_n$ and $\beta_1, \dots, \beta_m$ be sequences of scalars, and let $v_1, \dots, v_n$ and $w_1, \dots, w_m$ be sequences of vectors in $V$.
   - (i) $\bigl\langle \sum_{k=1}^{n} \alpha_k v_k, y \bigr\rangle = \sum_{k=1}^{n} \alpha_k \langle v_k, y \rangle$ and $\bigl\langle y, \sum_{k=1}^{n} \alpha_k v_k \bigr\rangle = \sum_{k=1}^{n} \overline{\alpha_k} \langle y, v_k \rangle$.
   - (ii) (Linear combinations in both arguments)
   $$
   \begin{aligned}
   &\Bigl\langle \sum_{j=1}^{n} \alpha_j v_j, \sum_{k=1}^{m} \beta_k w_k \Bigr\rangle \\
   &\quad = \sum_{j=1}^{n} \sum_{k=1}^{m} \alpha_j \overline{\beta_k} \langle v_j, w_k \rangle.
   \end{aligned}
   $$
4. (Inner product of a vector with itself) $\langle x, x \rangle$ is a real complex number. The real number $r$ in condition (iii) is unique and $r = \operatorname{Re} \langle x, x \rangle$; that is, $\langle x, x \rangle = \iota(\operatorname{Re} \langle x, x \rangle)$ and $0 \le \operatorname{Re} \langle x, x \rangle$. $\langle x, x \rangle = 0$ exactly when $x = 0_V$. Moreover $\langle x, y \rangle + \langle y, x \rangle = 2 \operatorname{Re} \langle x, y \rangle$ and $\langle x, y \rangle - \langle y, x \rangle = 2 (\operatorname{Im} \langle x, y \rangle) i$.
5. (Restriction to a subspace) If $W$ is a subspace of $V$, then $W \times W \subseteq V \times V$, and the restriction of the inner product to $W \times W$ is a complex inner product on the vector space $W$ over $\mathbb{C}$ (with the operations of item (1)(ii) of the entry on span and linear independence over a field). Its value at $(x, y)$ is $\langle x, y \rangle$, so we use the same symbol. Whenever a subspace is regarded as a complex inner product space, this inner product is used.
6. (Test for the zero vector) $x = 0_V$ exactly when $\langle x, y \rangle = 0$ for every $y \in V$. Moreover, if there is a sequence $v_1, \dots, v_n$ of length $n \ge 0$ spanning $V$, then $x = 0_V$ exactly when $\langle x, v_k \rangle = 0$ for every $k \in \{1, \dots, n\}$. In both sentences $\langle x, y \rangle$ and $\langle x, v_k \rangle$ may be replaced by $\langle y, x \rangle$ and $\langle v_k, x \rangle$.
7. (Test for equality) $x = x'$ exactly when $\langle x, y \rangle = \langle x', y \rangle$ for every $y \in V$. If there is a sequence $v_1, \dots, v_n$ spanning $V$, then $x = x'$ exactly when $\langle x, v_k \rangle = \langle x', v_k \rangle$ for every $k$. Moreover, if $U$ is a set, $S, T : U \to V$ are functions, and $\langle S(u), y \rangle = \langle T(u), y \rangle$ for every $u \in U$ and every $y \in V$, then $S = T$. In the three sentences the equalities with the two arguments of the inner product swapped ($\langle y, x \rangle = \langle y, x' \rangle$, $\langle v_k, x \rangle = \langle v_k, x' \rangle$, $\langle y, S(u) \rangle = \langle y, T(u) \rangle$) may be used instead.
8. (The zero space) On a vector space $V = \{0_V\}$ over $\mathbb{C}$ there is exactly one complex inner product: the function whose value at the only element $(0_V, 0_V)$ is $0$.
:::

## 직관

[[inner-product-space|실벡터공간 위의 내적]]을 복소 벡터공간으로 옮기려고 성분끼리 곱해 더하는 식을 그대로 쓰면 곤란해집니다. $\mathbb{C}$ 자신에서 $z$와 $w$의 곱 $zw$를 "내적"으로 삼으면 $i$와 자기 자신의 값이 $ii = -1$이어서, 자기 자신과의 내적으로 길이를 재려던 계획이 무너집니다. 둘째 자리에 켤레를 붙인 $z\overline{w}$는 $z = w$일 때 $|z|^2$이 되어 $0$ 이상인 실수를 옮긴 것이 됩니다. 정의의 네 조건은 이 식에서 성질만 뽑은 것입니다.

그 대가로 대칭이 켤레대칭 (i)로 바뀝니다. 두 자리를 바꾸면 값이 켤레가 되므로, 첫째 자리에서는 스칼라가 그대로 나오지만 둘째 자리에서는 켤레가 되어 나옵니다((1)). 예를 들어 $\langle y, ix \rangle = -i \langle y, x \rangle$입니다. 비유로, 두 사람이 서로를 평가한 점수가 같다는 보장은 없고 서로 "거울에 비친 점수"(켤레)라고 생각할 수 있습니다. 비유와 맞아떨어지는 곳은 조건 (i)뿐이고, 자기 자신을 평가한 점수가 거울에 비쳐도 그대로라는 것이 (4)의 "$\langle x, x \rangle$는 실수인 복소수"입니다.

조건 (iii)은 복소수에 부등식을 쓰지 않으려고 "$0$ 이상인 실수 $r$을 $\iota$로 옮긴 것"이라고 적었습니다. 이 $r$은 $\langle x, x \rangle$의 실수부이고 하나로 정해지므로((4)), 뒤에서 노름을 이 실수의 제곱근으로 정할 수 있습니다. 조건 (iv)는 [[inner-product-space|내적과 내적공간]]의 조건 (iii)의 뒤쪽 절반의 한 방향만 적은 것이고, 다른 방향 "$x = 0_V$이면 $\langle x, x \rangle = 0$"은 (ii)에서 나옵니다((2)).

(6)과 (7)은 실수의 경우와 같이 "모든 벡터와의 내적을 알면 벡터가 정해진다"는 뜻입니다. 켤레대칭 때문에 첫째 자리를 재든 둘째 자리를 재든 같은 결론이 나옵니다. $V = \{0_V\}$이면 조건 (iv)는 늘 참인 문장이 되고 값이 $0$인 함수 하나가 내적입니다((8)).

## 성질의 증명

:::proof
아래에서 "켤레의 ($n$)"은 [[complex-conjugate|켤레복소수]]의 번호, "복소수체의 ($n$)"은 [[complex-field|복소수체]]의 번호, "합의 ($n$)"은 [[finite-sums-in-a-ring|환의 유한 합]]의 번호, "벡터공간의 ($n$)"은 [[vector-space-over-a-field|체 위의 벡터공간]]의 번호, "선형사상의 ($n$)"은 [[linear-maps-over-a-field|체 위의 선형사상]]의 번호이다. 복소수체의 (1)에 의해 $\mathbb{C}$는 [[field|체]]이므로 단위원을 갖는 가환환이다. 복소수끼리의 계산에서 덧셈과 곱셈의 결합법칙·교환법칙·분배법칙은 [[ring|환]]의 정의와 가환환의 정의로, 영을 곱하기와 부호는 [[ring-basic-properties|환의 기본 성질]]의 (1), (2)로 쓴다. 켤레의 (6)에 의해 켤레를 취하는 함수는 환 준동형이므로 [[ring-homomorphism|환 준동형]]의 (1)에 의해 덧셈군 $(\mathbb{C}, +)$의 [[group|군]] 준동형이고 $\overline{0} = 0$이다. 복소수체의 (2)에 의해 $\iota$도 환 준동형이다. 켤레의 (4)에 의해 $\iota(1) = 1$은 실수인 복소수이므로 $\overline{1} = 1$이다. 조건 (i)을 두 원소의 자리를 바꾸어 쓰면 $\langle y, x \rangle = \overline{\langle x, y \rangle}$이고, 이것을 "(i)의 바꾼 꼴"이라 부른다.

**(1)의 증명.** 조건 (i), (ii)와 켤레의 (2)에 의해
$$
\begin{aligned}
\langle z, \alpha x + \beta y \rangle &= \overline{\langle \alpha x + \beta y, z \rangle} \\
&= \overline{\alpha \langle x, z \rangle + \beta \langle y, z \rangle} \\
&= \overline{\alpha}\, \overline{\langle x, z \rangle} + \overline{\beta}\, \overline{\langle y, z \rangle}
\end{aligned}
$$
이다. (i)의 바꾼 꼴과 켤레의 (1)에 의해 $\overline{\langle x, z \rangle} = \overline{\overline{\langle z, x \rangle}} = \langle z, x \rangle$이고 같은 이유로 $\overline{\langle y, z \rangle} = \langle z, y \rangle$이므로 첫 등식이 성립한다.

$y$를 고정하자. 각 $x \in V$에 복소수 $\langle x, y \rangle$가 하나씩 정해지므로 [[real-function-space|(G)]]에 의해 $x$에서의 값이 $\langle x, y \rangle$인 함수 $L : V \to \mathbb{C}$가 있다. $u, v \in V$이고 $\alpha \in \mathbb{C}$라 하자. 벡터공간의 정의의 (iv)에 의해 $u + v = 1u + 1v$이므로 조건 (ii)에 의해 $L(u + v) = 1 \langle u, y \rangle + 1 \langle v, y \rangle = L(u) + L(v)$이다. 벡터공간의 (1)의 (i)에 의해 $0v = 0_V$이므로 $\alpha v = \alpha v + 0v$이고, 조건 (ii)와 환의 기본 성질 (1)에 의해 $L(\alpha v) = \alpha \langle v, y \rangle + 0 \langle v, y \rangle = \alpha L(v)$이다. 벡터공간 $\mathbb{C}$의 덧셈과 스칼라배는 복소수의 합과 곱이므로, 이 두 등식은 $L$이 $\mathbb{C}$-선형사상이라는 것이다. 마지막 문장의 앞 두 등식은 이 두 등식이다. 뒤의 두 등식은 첫 등식에 $x + x' = 1x + 1x'$, $\alpha x = \alpha x + 0x$를 넣고 $\overline{1} = 1$, $\overline{0} = 0$을 쓰면 나온다.

**(2)의 증명.** (1)의 선형사상 $L$에 선형사상의 (1)을 쓰면 $L(0_V) = 0$, $L(-x) = -L(x)$, $L(x - x') = L(x) - L(x')$이다. 곧 $\langle 0_V, y \rangle = 0$, $\langle -x, y \rangle = -\langle x, y \rangle$, $\langle x - x', y \rangle = \langle x, y \rangle - \langle x', y \rangle$이다. 둘째 자리는 (i)의 바꾼 꼴과 켤레의 (2)로 옮긴다:
$$
\begin{aligned}
\langle y, 0_V \rangle &= \overline{\langle 0_V, y \rangle} = \overline{0} = 0, \\
\langle y, -x \rangle &= \overline{-\langle x, y \rangle} \\
&= -\overline{\langle x, y \rangle} = -\langle y, x \rangle, \\
\langle y, x - x' \rangle &= \overline{\langle x, y \rangle - \langle x', y \rangle} \\
&= \langle y, x \rangle - \langle y, x' \rangle.
\end{aligned}
$$
둘째 줄에서 $x$와 $y$의 역할을 바꾸면 $\langle x, -y \rangle = -\langle x, y \rangle$이다.

**(3)의 증명.** (i) 첫 등식은 (1)의 선형사상 $L$에 선형사상의 (1)의 일차결합의 식을 쓴 것이다. 둘째 등식은 (i)의 바꾼 꼴과 첫 등식, 켤레가 덧셈군의 준동형이라는 것과 합의 (7), 켤레의 (2)와 (i)의 바꾼 꼴에 의해
$$
\begin{aligned}
\Bigl\langle y, \sum_{k=1}^{n} \alpha_k v_k \Bigr\rangle &= \overline{\sum_{k=1}^{n} \alpha_k \langle v_k, y \rangle} \\
&= \sum_{k=1}^{n} \overline{\alpha_k \langle v_k, y \rangle} \\
&= \sum_{k=1}^{n} \overline{\alpha_k}\, \langle y, v_k \rangle
\end{aligned}
$$
이다. 마지막 등호는 각 항이 같으므로 합의 (3)에 의해 성립한다. $n = 0$이면 양쪽이 모두 빈 합 $0$이고, 이 경우도 위의 계산에 들어 있다.

(ii) $w = \sum_{k=1}^{m} \beta_k w_k$로 두자. (i)의 첫 등식에 의해 왼쪽은 $\sum_{j=1}^{n} \alpha_j \langle v_j, w \rangle$이다. 각 $j$에서 (i)의 둘째 등식에 의해 $\langle v_j, w \rangle = \sum_{k=1}^{m} \overline{\beta_k} \langle v_j, w_k \rangle$이고, 합의 (9)와 곱셈의 결합법칙에 의해 $\alpha_j \langle v_j, w \rangle = \sum_{k=1}^{m} \alpha_j \overline{\beta_k} \langle v_j, w_k \rangle$이다. 바깥 합의 각 항이 같으므로 합의 (3)에 의해 등식이 성립한다.

**(4)의 증명.** 조건 (i)에서 $y = x$로 두면 $\langle x, x \rangle = \overline{\langle x, x \rangle}$이므로 켤레의 (4)에 의해 $\langle x, x \rangle$는 실수인 복소수이다. 조건 (iii)의 $r$은 $\langle x, x \rangle = \iota(r)$을 만족하므로 복소수체의 (2)의 (ii)에 의해 $\operatorname{Re} \langle x, x \rangle = \operatorname{Re} \iota(r) = r$이다. 따라서 그런 $r$은 $\operatorname{Re} \langle x, x \rangle$ 하나뿐이고, $\langle x, x \rangle = \iota(\operatorname{Re} \langle x, x \rangle)$, $0 \le \operatorname{Re} \langle x, x \rangle$이다. $\langle x, x \rangle = 0$이면 조건 (iv)에 의해 $x = 0_V$이고, $x = 0_V$이면 (2)에 의해 $\langle x, x \rangle = 0$이다. 마지막으로 $p = \langle x, y \rangle$로 두면 (i)의 바꾼 꼴에 의해 $\langle y, x \rangle = \overline{p}$이므로, 켤레의 (3)에 의해 $\langle x, y \rangle + \langle y, x \rangle = p + \overline{p} = 2 \operatorname{Re} p$이고 $\langle x, y \rangle - \langle y, x \rangle = p - \overline{p} = 2 (\operatorname{Im} p) i$이다.

**(5)의 증명.** $(x, y) \in W \times W$이면 곱집합의 정의에 의해 $x, y \in W \subseteq V$이므로 $(x, y) \in V \times V$이다. [[adding-or-removing-an-element|함수의 제한]]에 의해 $g = \langle \cdot, \cdot \rangle|_{W \times W}$는 $W \times W$에서 $\mathbb{C}$로의 함수이고 $g(x, y) = \langle x, y \rangle$이다. [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (1)의 (ii)에 의해 $W$는 제한한 연산으로 $\mathbb{C}$ 위의 벡터공간이고, 그 연산의 값은 $V$에서의 값과 같으며, 그 영벡터는 $0_V$이다. $x, y, z \in W$이고 $\alpha, \beta \in \mathbb{C}$라 하자.

- (i) $g(x, y) = \langle x, y \rangle = \overline{\langle y, x \rangle} = \overline{g(y, x)}$이다.
- (ii) $W$에서 계산한 $\alpha x + \beta y$는 $V$에서 계산한 것과 같은 벡터이고 $W$에 속하므로, $g$의 그 점에서의 값은 $\langle \alpha x + \beta y, z \rangle = \alpha g(x, z) + \beta g(y, z)$이다.
- (iii) $g(x, x) = \langle x, x \rangle = \iota(r)$이고 $0 \le r$인 실수 $r$이 있다.
- (iv) $g(x, x) = 0$이면 $\langle x, x \rangle = 0$이므로 $x = 0_V$이고, $0_V$는 $W$의 영벡터이다.

따라서 $g$는 $W$ 위의 복소 내적이다.

**(6)의 증명.** $x = 0_V$이면 (2)에 의해 모든 $y$에서 $\langle x, y \rangle = 0$이다. 거꾸로 모든 $y$에서 $\langle x, y \rangle = 0$이면 $y = x$로 두어 $\langle x, x \rangle = 0$이고 조건 (iv)에 의해 $x = 0_V$이다.

생성하는 열의 경우: $x = 0_V$이면 (2)에 의해 모든 $k$에서 $\langle x, v_k \rangle = 0$이다. 거꾸로 모든 $k$에서 $\langle x, v_k \rangle = 0$이라 하고 $y \in V$라 하자. 열이 $V$를 생성하므로 [[span-and-independence-over-a-field|생성]]의 정의에 의해 $y = \sum_{k=1}^{n} \beta_k v_k$인 스칼라의 열 $\beta$가 있다. (3)의 (i)의 둘째 등식에 의해 $\langle x, y \rangle = \sum_{k=1}^{n} \overline{\beta_k} \langle x, v_k \rangle$이고, 환의 기본 성질 (1)에 의해 모든 항이 $\overline{\beta_k} \cdot 0 = 0$이므로 합의 (6)의 (iv)에 의해 $\langle x, y \rangle = 0$이다($n = 0$이면 빈 합 $0$이다). $y$는 임의였으므로 앞 문단에 의해 $x = 0_V$이다.

두 자리를 바꾼 꼴: (i)의 바꾼 꼴에 의해 $\langle y, x \rangle = \overline{\langle x, y \rangle}$이고 조건 (i)에 의해 $\langle x, y \rangle = \overline{\langle y, x \rangle}$이다. $\overline{0} = 0$이므로 $\langle y, x \rangle = 0$인 것은 정확히 $\langle x, y \rangle = 0$일 때이다. $\langle v_k, x \rangle$도 같다.

**(7)의 증명.** $x = x'$이면 두 쪽은 같은 함수의 같은 점에서의 값이다. 거꾸로 모든 $y$에서 $\langle x, y \rangle = \langle x', y \rangle$이면 (2)에 의해 $\langle x - x', y \rangle = \langle x, y \rangle - \langle x', y \rangle = 0$이므로 (6)에 의해 $x - x' = 0_V$이고, 군 $(V, +)$에서 $x = (x - x') + x' = 0_V + x' = x'$이다. 생성하는 열의 경우도 같다: 모든 $k$에서 $\langle x - x', v_k \rangle = 0$이므로 (6)의 둘째 문장에 의해 $x = x'$이다. 함수의 경우: 각 $u \in U$에서 첫 문장에 의해 $S(u) = T(u)$이고, $S$와 $T$는 정의역이 같으므로 [[function|함수]]의 같음에 의해 $S = T$이다.

두 자리를 바꾼 등식이 주어지면 켤레를 취해 조건 (i)을 쓴다. 예컨대 모든 $y$에서 $\langle y, x \rangle = \langle y, x' \rangle$이면 $\langle x, y \rangle = \overline{\langle y, x \rangle} = \overline{\langle y, x' \rangle} = \langle x', y \rangle$이므로 첫 문장의 가정이 성립한다. 나머지 둘도 같다.

**(8)의 증명.** $V = \{0_V\}$이면 $V \times V$의 원소는 $(0_V, 0_V)$ 하나뿐이고, (G)에 의해 그 점에서의 값이 $0$인 함수 $g : V \times V \to \mathbb{C}$가 있다. $V$의 원소는 모두 $0_V$이므로 $g$의 값은 늘 $0$이다. 조건 (i)은 $0 = \overline{0}$이다. 조건 (ii)의 오른쪽은 $\alpha \cdot 0 + \beta \cdot 0 = 0$이다(환의 기본 성질 (1)). 조건 (iii)은 $r = 0$으로 성립한다: 복소수체의 (2)의 (i)에 의해 $\iota(0) = 0$이고 [[order-properties-of-reals|실수의 순서의 성질]]의 (1)의 (iv)에 의해 $0 \le 0$이다. 조건 (iv)의 결론 $x = 0_V$는 모든 $x \in V$에서 참이다. 따라서 $g$는 복소 내적이다. 거꾸로 $\langle \cdot, \cdot \rangle$이 $V$ 위의 복소 내적이면 (2)에 의해 $\langle 0_V, 0_V \rangle = 0$이므로 $g$와 정의역이 같고 하나뿐인 원소에서 값이 같아 같은 함수이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℂ 위에서 값이 2zw̄ 인 함수]
$\mathbb{C}$를 $\mathbb{C}$ 위의 벡터공간으로 보고, $(z, w)$에서의 값이 $2z\overline{w}$인 함수를 생각합니다. 켤레의 (2), (1), (4)와 곱셈의 교환법칙에 의해 $\overline{2w\overline{z}} = \overline{2}\,\overline{w}\,\overline{\overline{z}} = 2z\overline{w}$이므로 조건 (i)이 성립합니다. 분배법칙과 결합법칙·교환법칙에 의해 $2(\alpha z + \beta z')\overline{w} = \alpha(2z\overline{w}) + \beta(2z'\overline{w})$이므로 조건 (ii)가 성립합니다. [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 $z\overline{z} = \iota(|z|^2)$이므로 $2z\overline{z} = \iota(2|z|^2)$이고, 절댓값의 (1)과 [[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (iv)에 의해 $0 \le 2|z|^2$이어서 조건 (iii)이 성립합니다. $2z\overline{z} = 0$이라 합시다. [[complex-field|복소수체]]의 (2)의 (i)에 의해 $2 = \iota(2) \ne 0$이므로 체 $\mathbb{C}$에서 역원 $2^{-1}$이 있고, 양변에 곱하면 $z\overline{z} = 2^{-1} \cdot 0 = 0$이며, 켤레의 (5)에 의해 $z = 0$입니다. 따라서 이 함수는 $\mathbb{C}$ 위의 복소 내적입니다.

이 내적에서 $\langle i, 1 \rangle = 2i\overline{1} = 2i$이고 $\langle 1, i \rangle = 2 \cdot 1 \cdot \overline{i} = -2i$입니다. 두 자리를 바꾸면 값이 달라지고, 서로 켤레입니다.
:::

:::counterexample[ℂ 위에서 값이 zw 인 함수]
$\mathbb{C}$ 위에서 $(z, w)$에서의 값이 곱 $zw$인 함수는 분배법칙에 의해 조건 (ii)를 만족합니다. 그러나 $z = w = i$에서 값은 $ii = -1 = \iota(-1)$입니다. $\iota(r) = \iota(-1)$이면 $\iota$가 단사이므로 $r = -1 < 0$이어서, 조건 (iii)의 $0$ 이상인 실수 $r$이 없습니다. 조건 (i)도 깨집니다. $z = i$, $w = 1$에서 값은 $i$이지만 $\overline{1 \cdot i} = -i$입니다.
:::

:::counterexample[둘째 자리의 i 를 그대로 꺼내는 계산]
첫째 자리처럼 둘째 자리에서도 스칼라를 그대로 꺼내면 틀립니다. 위의 예시의 내적(값 $2z\overline{w}$)에서 $\langle 1, i \cdot 1 \rangle = 2 \cdot 1 \cdot \overline{i} = -2i$인데, $i \langle 1, 1 \rangle = i \cdot 2 = 2i$입니다. (1)대로 켤레를 붙여 꺼낸 $\overline{i} \langle 1, 1 \rangle = -2i$가 맞습니다.
:::

## 확인 질문

:::check[복소 내적공간의 벡터 $x$, $y$에서 $\langle x, y \rangle = 1 + 2i$이면 $\langle 2iy, x \rangle$와 $\langle x, 2iy \rangle$는 무엇인가?]
조건 (i)에 의해 $\langle y, x \rangle = \overline{1 + 2i} = 1 - 2i$입니다. (1)에 의해 $\langle 2iy, x \rangle = 2i(1 - 2i) = 2i - 4ii = 4 + 2i$이고, $\langle x, 2iy \rangle = \overline{2i}(1 + 2i) = -2i(1 + 2i) = -2i - 4ii = 4 - 2i$입니다. 두 값은 서로 켤레이고, 이것은 조건 (i)과 맞습니다.
:::

:::check[조건 (i), (ii)를 만족하지만 복소 내적이 아닌 함수 ℂ × ℂ → ℂ 가 있는가?]
있습니다. $(z, w)$에서의 값이 $-z\overline{w}$인 함수는 첫째 예시와 같은 계산으로 조건 (i), (ii)를 만족합니다. 그러나 $\langle 1, 1 \rangle = -1 = \iota(-1)$이고, 이 값을 $\iota(r)$로 쓰는 실수는 $r = -1$뿐이므로 조건 (iii)이 깨집니다. 조건 (i)만으로는 $\langle x, x \rangle$가 실수인 복소수라는 것((4)의 첫 문장)까지만 나오고, 그 실수가 $0$ 이상이라는 것은 조건 (iii)이 따로 요구합니다.
:::

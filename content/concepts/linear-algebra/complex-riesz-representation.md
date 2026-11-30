---
title: 복소 리스 표현 정리
title_en: Riesz Representation Theorem for Complex Inner Product Spaces
aliases: [리스 표현 정리, 복소 리스 표현 정리, 나타내는 벡터, 켤레선형 대응, Riesz representation theorem, representing vector, conjugate-linear correspondence]
kind: theorem
field: linear-algebra
msc: ["15A63", "46C05"]
level: undergrad
summary: 유한차원 복소 내적공간 V 에서 ℂ 로의 ℂ-선형사상 f 는 어떤 벡터 u 와의 내적 ⟨x, u⟩ 로 쓰인다. 그런 u 는 하나뿐이고, 정규직교 기저 b₁, …, bₙ 이 있으면 u 는 f(bₖ) 의 켤레를 계수로 한 일차결합이다. u 에 x 에서의 값이 ⟨x, u⟩ 인 함수를 대응시키는 것은 전단사이고 합은 지키지만 스칼라배는 켤레가 되어 나온다. 자리를 바꾼 ⟨u, x⟩ 는 ℂ-선형이 아니다.
requires: [function, injective-surjective-bijective, square-root-exists, ring, ring-basic-properties, field, complex-number, complex-field, complex-conjugate, finite-sums-in-a-ring, vector-space-over-a-field, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, dimension-over-a-field, riesz-representation-theorem, complex-inner-product-space, standard-complex-inner-product, norm-in-complex-inner-product-space, orthonormal-basis-of-complex-inner-product-space, complex-gram-schmidt-process]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: 8장 2절 Dual of an inner product space 의 첫머리, 2.1 Riesz representation theorem 의 Theorem 2.1 과 증명, pp.224–225; 2.2 Is an inner product space a dual to itself? 의 식 (2.3), (2.4), pp.225–226; 3절 첫머리, p.227
    checked: original
    note: "(1)은 출처 Theorem 2.1(p.224)이다. 출처 Theorem 2.1 의 가정은 'Let H be an inner product space' 이고, 증명에서 H 의 정규직교 기저를 잡는다. 이 항목은 유한차원을 가정으로 적었다. (2)는 출처의 증명이 쓰는 식 (2.2) y := Σ \\overline{L_k} e_k(pp.224–225, '\\overline{L_k} denotes the complex conjugate of L_k', PDF 그림으로 확인)이고, 출처의 유일성 증명도 (y, e_k) = \\overline{L_k} 와 정규직교 기저의 분해로 한다. 출처는 [L] 을 L 의 행렬로 쓰고 L(v) = [L][v] 로 계산하며, 이 항목은 선형성으로 L(v) = Σ ⟨v, b_k⟩ f(b_k) 를 직접 계산했다. (3)은 출처 2.2절(pp.225–226)의 L_{y₁+y₂} = L_{y₁} + L_{y₂}(2.3), L_{αy} = ᾱ L_y(2.4)와, y 에 L_y 를 대응시키는 사상이 단사이고 Theorem 2.1 에 의해 전사라는 문장, 그리고 이런 사상을 conjugate linear 라 부른다는 문장이다. (4)는 출처 3절 첫머리(p.227)가 ⟨v, L⟩ 은 두 자리에 모두 선형이어서 둘째 자리에 켤레선형인 내적과 다르다고 적는 것과 같은 대비를, 내적의 첫째 자리에 u 를 둔 함수에서 보인 것이다. 출처는 2절 첫머리(p.224)에 '아무 체 위의 내적공간은 없다'고 적는다. 예시 'ℂ² 의 두 정규직교 기저로 구한 같은 벡터'는 출처 p.225 의 Remark 가 나타내는 벡터는 기저의 선택에 의존하지 않는다고 적는 것을 구체적인 기저 둘에서 확인한다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(출처 주장 대조, 예 항목 메모의 부정 주장 삭제를 돌려보냄). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$V$가 [[dimension-over-a-field|체 위의 차원]]의 뜻에서 $\mathbb{C}$ 위에서 유한차원인 [[complex-inner-product-space|복소 내적공간]]이라 하고, 그 항목의 읽는 약속을 따른다. $\mathbb{C}$는 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (iv)에 의해 $\mathbb{C}$ 위의 벡터공간이고, $f : V \to \mathbb{C}$는 [[linear-maps-over-a-field|체 위의 선형사상]]의 뜻에서 $\mathbb{C}$-선형사상이다. 정규직교 기저는 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]]의 것이다. $u \in V$마다, $x \in V$에서의 값이 $\langle x, u \rangle$인 함수 $V \to \mathbb{C}$를 $f_u$로 쓴다.

1. (존재와 유일성) 모든 $x \in V$에서
   $$
   f(x) = \langle x, u \rangle
   $$
   인 $u \in V$가 정확히 하나 있다. 이 $u$를 $f$를 **나타내는 벡터**(representing vector)라 한다. $V = \{0_V\}$이면 $u = 0_V$이다.
2. (정규직교 기저로 쓴 식) $n \ge 0$이 정수이고 $b_1, \dots, b_n$이 $V$의 정규직교 기저이면 $f$를 나타내는 벡터는
   $$
   u = \sum_{k=1}^{n} \overline{f(b_k)}\, b_k
   $$
   이다. 계수는 $f(b_k)$가 아니라 그 켤레이다. $n = 0$이면 오른쪽은 빈 합 $0_V$이다.
3. (켤레선형 대응) 모든 $u \in V$에서 $f_u$는 $\mathbb{C}$-선형사상이다. $u, u' \in V$이고 $\alpha \in \mathbb{C}$이면 모든 $x \in V$에서
   $$
   \begin{aligned}
   f_{u + u'}(x) &= f_u(x) + f_{u'}(x), \\
   f_{\alpha u}(x) &= \overline{\alpha}\, f_u(x)
   \end{aligned}
   $$
   이다. [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 선형사상의 공간 $L(V, \mathbb{C})$에서 이것은 $f_{u + u'} = f_u + f_{u'}$이고 $f_{\alpha u} = \overline{\alpha} f_u$라는 것이다. $u \in V$에서의 값이 $f_u$인 함수 $V \to L(V, \mathbb{C})$는 [[injective-surjective-bijective|전단사]]이다.
4. (자리를 바꾼 함수) $u \in V$가 $u \ne 0_V$이면, $x \in V$에서의 값이 $\langle u, x \rangle$인 함수 $g : V \to \mathbb{C}$는 모든 $x$와 $\alpha \in \mathbb{C}$에서 $g(\alpha x) = \overline{\alpha}\, g(x)$를 만족하고 $\mathbb{C}$-선형사상이 아니다. 실제로 $g(iu) = -i \lVert u \rVert^2$이고 $i\, g(u) = i \lVert u \rVert^2$이며 두 값은 다르다.
:::

:::english
Let $V$ be a complex inner product space that is finite-dimensional over $\mathbb{C}$ in the sense of dimension over a field, and follow the reading convention of that entry. By (3)(iv) of vector spaces over a field, $\mathbb{C}$ is a vector space over $\mathbb{C}$, and $f : V \to \mathbb{C}$ is a $\mathbb{C}$-linear map in the sense of linear maps over a field. Orthonormal bases are those of orthonormal bases of a complex inner product space. For each $u \in V$, write $f_u$ for the function $V \to \mathbb{C}$ whose value at $x \in V$ is $\langle x, u \rangle$.

1. (Existence and uniqueness) There is exactly one $u \in V$ such that for every $x \in V$
   $$
   f(x) = \langle x, u \rangle.
   $$
   This $u$ is called the **representing vector** of $f$. If $V = \{0_V\}$, then $u = 0_V$.
2. (Formula in an orthonormal basis) If $n \ge 0$ is an integer and $b_1, \dots, b_n$ is an orthonormal basis of $V$, then the representing vector of $f$ is
   $$
   u = \sum_{k=1}^{n} \overline{f(b_k)}\, b_k.
   $$
   The coefficients are the conjugates of $f(b_k)$, not $f(b_k)$ themselves. If $n = 0$, the right-hand side is the empty sum $0_V$.
3. (Conjugate-linear correspondence) For every $u \in V$, $f_u$ is a $\mathbb{C}$-linear map. If $u, u' \in V$ and $\alpha \in \mathbb{C}$, then for every $x \in V$
   $$
   \begin{aligned}
   f_{u + u'}(x) &= f_u(x) + f_{u'}(x), \\
   f_{\alpha u}(x) &= \overline{\alpha}\, f_u(x).
   \end{aligned}
   $$
   In the space $L(V, \mathbb{C})$ of linear maps from matrices and linear maps over a field, this says $f_{u + u'} = f_u + f_{u'}$ and $f_{\alpha u} = \overline{\alpha} f_u$. The function $V \to L(V, \mathbb{C})$ whose value at $u \in V$ is $f_u$ is a bijection.
4. (The function with the slots exchanged) If $u \in V$ and $u \ne 0_V$, then the function $g : V \to \mathbb{C}$ whose value at $x \in V$ is $\langle u, x \rangle$ satisfies $g(\alpha x) = \overline{\alpha}\, g(x)$ for all $x$ and $\alpha \in \mathbb{C}$, and is not a $\mathbb{C}$-linear map. Indeed, $g(iu) = -i \lVert u \rVert^2$ and $i\, g(u) = i \lVert u \rVert^2$, and the two values differ.
:::

## 직관

실내적공간의 [[riesz-representation-theorem|리스 표현 정리]]처럼, 유한차원 복소 내적공간 위의 선형 함수 $V \to \mathbb{C}$는 모두 "어떤 고정된 벡터 $u$와의 내적"입니다. 비유로, 상품마다 값을 매기는 선형 계산법이 있으면 그것은 "단가표 $u$와 맞대어 곱해 더하기" 하나로 적힌다는 것입니다. 비유가 맞아떨어지는 곳은 (2)입니다. 정규직교 기저의 각 방향에서 함수의 값을 재면 단가표가 정해집니다.

복소수에서 달라지는 것은 단가표의 계수에 켤레가 붙는다는 것입니다. 내적 $\langle x, u \rangle$는 둘째 자리 $u$에서 켤레선형이므로, $\langle b_k, u \rangle$가 $f(b_k)$가 되려면 $u$의 $b_k$ 방향 좌표가 $\overline{f(b_k)}$여야 합니다. 같은 까닭으로 $u$를 $\alpha$배하면 함수는 $\overline{\alpha}$배가 됩니다((3)). 그래서 $u$와 함수의 대응은 전단사이지만, $V \ne \{0_V\}$이면 선형사상이 아닙니다. $u \ne 0_V$를 첫째 자리에 둔 $\langle u, x \rangle$는 $x$에 대해 켤레선형이어서 선형 함수가 아닙니다((4)).

## 증명

:::idea
정규직교 기저 $b_1, \dots, b_n$을 하나 잡아 $u = \sum \overline{f(b_k)} b_k$로 두면, 푸리에 전개 $x = \sum \langle x, b_k \rangle b_k$와 $f$의 선형성으로 $f(x)$와 $\langle x, u \rangle$가 같은 합이 된다. 유일성은 모든 $x$와의 내적으로 벡터가 정해진다는 것에서 나온다.
:::

:::hint
$\langle x, u \rangle$를 내적의 둘째 자리의 켤레선형성으로 펼치면 계수 $\overline{f(b_k)}$의 켤레, 곧 $f(b_k)$가 나옵니다.
:::

:::proof
아래에서 "내적의 ($n$)"은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], "정규직교 기저의 ($n$)"은 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]], "선형사상의 ($n$)"은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], "켤레의 ($n$)"은 [[complex-conjugate|켤레복소수]]의 번호이다. 복소수끼리의 계산에는 [[complex-field|복소수체]]의 (1)에 의해 체 $\mathbb{C}$의 법칙과 [[ring-basic-properties|환의 기본 성질]]을 쓴다.

**(2)의 식이 나타내는 벡터라는 것.** $b_1, \dots, b_n$이 정규직교 기저이고 $u = \sum_{k=1}^{n} \overline{f(b_k)} b_k$라 하자. $x \in V$이면 내적의 (3)의 (i)의 둘째 등식과 켤레의 (1)에 의해
$$
\begin{aligned}
\langle x, u \rangle &= \sum_{k=1}^{n} \overline{\overline{f(b_k)}}\, \langle x, b_k \rangle \\
&= \sum_{k=1}^{n} f(b_k) \langle x, b_k \rangle
\end{aligned}
$$
이다. 한편 정규직교 기저의 (2)에 의해 $x = \sum_{k=1}^{n} \langle x, b_k \rangle b_k$이고, 선형사상의 (1)과 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 (iv)(스칼라배가 $\mathbb{C}$의 곱셈)에 의해 $f(x) = \sum_{k=1}^{n} \langle x, b_k \rangle f(b_k)$이다. $\mathbb{C}$의 곱셈은 교환법칙을 만족하므로 [[finite-sums-in-a-ring|환의 유한 합]]의 (3)에 의해 두 합은 같다. 따라서 모든 $x$에서 $f(x) = \langle x, u \rangle$이다.

**(1)의 증명.** 존재: [[complex-gram-schmidt-process|복소 그람–슈미트 과정과 정규직교 기저의 존재]]의 (6)에 의해 $V$에는 정규직교 기저가 있고, 앞 문단에 의해 그것으로 만든 $u$가 조건을 만족한다. 유일성: $u$와 $u'$이 둘 다 조건을 만족하면 모든 $x$에서 $\langle x, u \rangle = f(x) = \langle x, u' \rangle$이므로, 내적의 (7)의 첫 문장을 자리를 바꾼 등식으로 쓰면 $u = u'$이다. $V = \{0_V\}$이면 $u \in V$이므로 $u = 0_V$이다.

**(2)의 증명.** 첫 문단에 의해 식의 $u$가 조건을 만족하고, (1)의 유일성에 의해 그것이 나타내는 벡터이다. $n = 0$이면 빈 합의 정의에 의해 $0_V$이다.

**(3)의 증명.** 내적의 (1)의 둘째 문장에 의해 $f_u$는 $\mathbb{C}$-선형사상이다. 같은 항목의 (1)의 첫 문장에서 $\alpha = \beta = 1$, $\overline{1} = 1$(켤레의 (4))로 두면 $\langle x, u + u' \rangle = \langle x, u \rangle + \langle x, u' \rangle$이고, $\beta = 0$으로 두고 $0 \cdot \langle x, u' \rangle = 0$, $\alpha u + 0 u' = \alpha u$를 쓰면 $\langle x, \alpha u \rangle = \overline{\alpha} \langle x, u \rangle$이다. 이것이 두 등식이다. [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 정의에 의해 $L(V, \mathbb{C})$의 덧셈과 스칼라배는 값마다의 덧셈과 곱이므로, 두 등식은 모든 $x$에서 두 함수의 값이 같다는 것이고, 함수의 같음에 의해 $f_{u + u'} = f_u + f_{u'}$, $f_{\alpha u} = \overline{\alpha} f_u$이다.

단사: $f_u = f_{u'}$이면 모든 $x$에서 $\langle x, u \rangle = \langle x, u' \rangle$이므로 (1)의 유일성 증명과 같이 $u = u'$이다. 전사: $f \in L(V, \mathbb{C})$이면 (1)에 의해 모든 $x$에서 $f(x) = \langle x, u \rangle$인 $u$가 있고, 이것은 $f = f_u$라는 것이다.

**(4)의 증명.** 내적의 (1)에 의해 $g(\alpha x) = \langle u, \alpha x \rangle = \overline{\alpha} \langle u, x \rangle = \overline{\alpha} g(x)$이다. $x = u$, $\alpha = i$로 두면 켤레의 (1)에 의해 $\overline{i} = -i$이므로 $g(iu) = -i \langle u, u \rangle$이고, [[norm-in-complex-inner-product-space|복소 내적공간의 노름]]의 (2)에 의해 $\langle u, u \rangle = \lVert u \rVert^2$이다. 같은 항목의 (1)에 의해 $u \ne 0_V$이면 $\lVert u \rVert^2 \ne 0$이다. $g(iu) = i\, g(u)$라면 $-i \lVert u \rVert^2 = i \lVert u \rVert^2$이므로 $2i \lVert u \rVert^2 = 0$이고, 체에서 $2i \ne 0$이므로 $\lVert u \rVert^2 = 0$이 되어 모순이다. 따라서 $g(iu) \ne i\, g(u)$이고, 선형사상의 정의의 둘째 등식이 깨지므로 $g$는 $\mathbb{C}$-선형사상이 아니다. $\blacksquare$
:::

## 예시와 반례

:::example[ℂ² 의 두 정규직교 기저로 구한 같은 벡터]
표준내적을 준 $\mathbb{C}^2$에서 $f(z_1, z_2) = z_1 + i z_2$라 합시다. 표준기저로 (2)를 쓰면 $f(e_1) = 1$, $f(e_2) = i$이므로 $u = \overline{1}\, e_1 + \overline{i}\, e_2 = (1, -i)$입니다. 실제로 $\langle z, (1, -i) \rangle = z_1 + z_2 \overline{-i} = z_1 + i z_2$입니다. 정규직교 기저 $b_1 = \tfrac{1}{\sqrt{2}}(1, 1)$, $b_2 = \tfrac{1}{\sqrt{2}}(1, -1)$로 구해도 $f(b_1) = \tfrac{1 + i}{\sqrt{2}}$, $f(b_2) = \tfrac{1 - i}{\sqrt{2}}$이므로
$$
\begin{aligned}
u &= \tfrac{1}{2}\bigl((1 - i)(1, 1) \\
&\qquad + (1 + i)(1, -1)\bigr) \\
&= \tfrac{1}{2}(2, -2i) = (1, -i)
\end{aligned}
$$
로 같습니다. (1)의 유일성이 말하는 대로입니다.
:::

:::counterexample[켤레를 빼고 구한 벡터가 f 를 나타내지 않는 예]
위 예시에서 켤레를 빼고 $u' = f(e_1) e_1 + f(e_2) e_2 = (1, i)$로 두면 $\langle z, (1, i) \rangle = z_1 + z_2\, \overline{i} = z_1 - i z_2$입니다. $z = (0, 1)$에서 이 값은 $-i$이지만 $f(0, 1) = i$이므로 $u'$은 $f$를 나타내지 않습니다.
:::

## 확인 질문

:::check[표준내적을 준 $\mathbb{C}^3$에서 $f(z) = 2z_1 - i z_3$을 나타내는 벡터는 무엇인가?]
표준기저로 (2)를 쓰면 $f(e_1) = 2$, $f(e_2) = 0$, $f(e_3) = -i$이므로 $u = 2e_1 + \overline{-i}\, e_3 = (2, 0, i)$입니다. 확인하면 $\langle z, (2, 0, i) \rangle = 2z_1 + z_3\, \overline{i} = 2z_1 - i z_3$입니다.
:::

:::check[복소 내적공간 $\mathbb{C}$에서 $f(z) = (3 - 4i) z$를 나타내는 벡터는 무엇인가?]
[[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (4)의 내적은 $\langle z, w \rangle = z \overline{w}$이고, [[orthonormal-basis-of-complex-inner-product-space|정규직교 기저]]의 (4)에 의해 $1$ 하나로 된 열은 $\mathbb{C}$의 정규직교 기저입니다. (2)에 의해 $u = \overline{f(1)} \cdot 1 = \overline{3 - 4i} = 3 + 4i$이고, 실제로 $z\, \overline{3 + 4i} = (3 - 4i) z$입니다.
:::

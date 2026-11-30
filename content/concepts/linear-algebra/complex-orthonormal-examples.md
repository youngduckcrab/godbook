---
title: 복소 정규직교 기저의 예
title_en: Examples of Orthonormal Bases of Complex Inner Product Spaces
aliases: [이산 푸리에 기저, 이산 푸리에 변환의 기저, discrete Fourier basis, complex orthonormal basis examples]
kind: proposition
field: linear-algebra
msc: ["15A63"]
level: undergrad
summary: 1 의 n제곱근 ω_n 의 거듭제곱을 성분으로 하는 n 개의 벡터를 √n 으로 나눈 것은 표준내적을 준 ℂⁿ 의 정규직교 기저(이산 푸리에 기저)이고, n = 4 이면 성분이 1, i, −1, −i 이다. 영벡터가 아닌 x 와 ix 는 피타고라스 식을 만족하지만 직교하지 않는다. ℂ² 에서 하나의 단위벡터를 정규직교 기저로 늘리는 둘째 벡터는 절댓값이 1 인 복소수배만큼 여럿이다.
requires: [function, real-number-arithmetic, square-root-exists, power-of-a-real-number, ring, ring-basic-properties, field, power-in-a-group, finite-sums-in-a-ring, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, power-of-a-complex-number, complex-finite-sum, periodicity-of-trigonometric-functions, unit-circle-parametrization, roots-of-unity, polynomials-and-polynomial-functions, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, complex-inner-product-space, standard-complex-inner-product, norm-in-complex-inner-product-space, orthogonality-in-complex-inner-product-space, orthonormal-basis-of-complex-inner-product-space, complex-orthogonal-complement]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: 5장 2절 Orthogonality. Orthogonal and orthonormal bases 의 식 (2.2) 뒤의 문단, p.128; 3절 연습문제 3.3, pp.133–134
    checked: original
    note: "출처 p.128 은 식 (2.2)를 abstract orthogonal Fourier decomposition 의 baby version 이라 부르고, 고전적인 푸리에 분해는 사인과 코사인 또는 complex exponentials 로 된 무한 정규직교계를 다룬다고 적는다. (1)의 기저는 그 유한판에 해당하는 이산 푸리에 기저이다. (4)는 출처 연습문제 3.3(pp.133–134)이 정규직교계를 정규직교 기저로 늘리는 방법을 ℂⁿ 에서 묻는 것과 같은 상황에서, 늘리는 방법이 하나가 아니라는 것을 보인다."
  - ref: lebl-basic-analysis-2
    loc: 11.8절, 11.8.3 Orthonormal systems 의 내적의 정의, Remark 11.8.6, Definition 11.8.7 과 그 뒤의 문단, p.197
    checked: original
    note: "출처 11.8.3 은 함수의 복소 지수 e^{inx} 의 정규직교계를 적분으로 정의한 내적으로 다루고, Remark 11.8.6 은 ℂ^d 의 내적을 ⟨z, w⟩ = Σ z_n \\overline{w_n} 으로 적는다. (1)은 그 지수 대신 1 의 n제곱근의 거듭제곱을 성분으로 쓴 ℂⁿ 의 판이다. 적분 내적은 이 강의에서 다루지 않는다. 출처는 Definition 11.8.7 뒤(p.197)에서 1/√(2π) 을 곱한 e^{inx} 들이 [−π, π] 위의 정규직교계이고 앞의 인수는 노름을 1 로 만들기 위한 것이라 적는데, (1)의 (√n)^{-1} 도 같은 일을 한다. 반례 '성분의 켤레를 빼고 계산하면 f₂ 와 f₄ 가 직교하지 않아 보이는 예'는 출처 11.8.3(p.197)이 복소수를 다루므로 내적에 켤레를 넣어야 한다고 적는 것과 같은 점을 보인다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(출처 주장 대조, 예 항목 메모의 부정 주장 삭제를 돌려보냄). 독립 검토 없음"
added: 2026-11-30
---

:::statement
복소 내적과 읽는 약속은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], $\mathbb{C}^n$의 표준내적은 [[standard-complex-inner-product|ℂⁿ 의 표준내적]], 노름은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], 직교와 정규직교 열은 [[orthogonality-in-complex-inner-product-space|복소 내적공간의 직교와 직교하는 열]], 정규직교 기저는 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]], 직교 여공간은 [[complex-orthogonal-complement|복소 내적공간의 직교 여공간]]의 것이다. $\omega_n$은 [[roots-of-unity|1 의 n제곱근]]의 것이고, 복소수의 정수 거듭제곱은 [[power-of-a-complex-number|복소수의 거듭제곱]]의 것이다. $\sqrt{n}$은 [[square-root-exists|제곱근의 존재]]의 것이다.

1. (이산 푸리에 기저) $n$이 자연수이고 $\omega = \omega_n$이라 하자. $j \in \{1, \dots, n\}$마다 $f_j \in \mathbb{C}^n$을 $k$번째 값이
   $$
   (f_j)_k = (\sqrt{n})^{-1}\, \omega^{(j-1)(k-1)}
   $$
   인 원소로 정한다. 그러면 $f_1, \dots, f_n$은 표준내적을 준 $\mathbb{C}^n$의 정규직교 기저이다. 따라서 모든 $v \in \mathbb{C}^n$에서 $v = \sum_{j=1}^{n} \langle v, f_j \rangle f_j$이고
   $$
   \begin{aligned}
   &\langle v, f_j \rangle \\
   &\quad = (\sqrt{n})^{-1} \sum_{k=1}^{n} v_k\, \omega^{-(j-1)(k-1)}
   \end{aligned}
   $$
   이다.
2. ($n = 4$) $\omega_4 = i$이다. 따라서 (1)의 기저는 $n = 4$에서
   $$
   \begin{aligned}
   f_1 &= \tfrac{1}{2}(1, 1, 1, 1), \\
   f_2 &= \tfrac{1}{2}(1, i, -1, -i), \\
   f_3 &= \tfrac{1}{2}(1, -1, 1, -1), \\
   f_4 &= \tfrac{1}{2}(1, -i, -1, i)
   \end{aligned}
   $$
   이다.
3. (피타고라스 식은 성립하지만 직교하지 않는 쌍) $V$가 복소 내적공간이고 $x \in V$가 $x \ne 0_V$이면
   $$
   \begin{aligned}
   \lVert x + ix \rVert^2 &= 2 \lVert x \rVert^2 \\
   &= \lVert x \rVert^2 + \lVert ix \rVert^2, \\
   \langle x, ix \rangle &= -i \lVert x \rVert^2 \ne 0
   \end{aligned}
   $$
   이다. 곧 $x$와 $ix$는 직교하지 않지만 피타고라스 식을 만족한다.
4. (정규직교 기저로 늘리는 방법이 여럿인 것) 표준내적을 준 $\mathbb{C}^2$에서 $u = (\sqrt{2})^{-1}(1, i)$는 단위벡터이고 $\operatorname{span}_{\mathbb{C}}(u)^\perp = \operatorname{span}_{\mathbb{C}}((i, 1))$이다. 길이 $2$인 열 $u, w$가 $\mathbb{C}^2$의 정규직교 기저인 것은 정확히 $|c| = 1$인 복소수 $c$가 있어 $w = c\,(\sqrt{2})^{-1}(i, 1)$일 때이다.
:::

:::english
Complex inner products and the reading convention are those of complex inner products and complex inner product spaces; the standard inner product on $\mathbb{C}^n$ is that of the standard inner product on $\mathbb{C}^n$; the norm is that of the norm in a complex inner product space; orthogonality and orthonormal sequences are those of orthogonality and orthogonal sequences in a complex inner product space; orthonormal bases are those of orthonormal bases of a complex inner product space; and orthogonal complements are those of orthogonal complements in a complex inner product space. $\omega_n$ is that of the $n$th roots of unity, integer powers of complex numbers are those of powers of a complex number, and $\sqrt{n}$ is that of the existence of square roots.

1. (Discrete Fourier basis) Let $n$ be a natural number and $\omega = \omega_n$. For each $j \in \{1, \dots, n\}$ define $f_j \in \mathbb{C}^n$ by its $k$-th value
   $$
   (f_j)_k = (\sqrt{n})^{-1}\, \omega^{(j-1)(k-1)}.
   $$
   Then $f_1, \dots, f_n$ is an orthonormal basis of $\mathbb{C}^n$ with the standard inner product. Hence for every $v \in \mathbb{C}^n$, $v = \sum_{j=1}^{n} \langle v, f_j \rangle f_j$ and
   $$
   \begin{aligned}
   &\langle v, f_j \rangle \\
   &\quad = (\sqrt{n})^{-1} \sum_{k=1}^{n} v_k\, \omega^{-(j-1)(k-1)}.
   \end{aligned}
   $$
2. ($n = 4$) $\omega_4 = i$. Hence for $n = 4$ the basis of (1) is
   $$
   \begin{aligned}
   f_1 &= \tfrac{1}{2}(1, 1, 1, 1), \\
   f_2 &= \tfrac{1}{2}(1, i, -1, -i), \\
   f_3 &= \tfrac{1}{2}(1, -1, 1, -1), \\
   f_4 &= \tfrac{1}{2}(1, -i, -1, i).
   \end{aligned}
   $$
3. (A pair satisfying the Pythagorean identity without being orthogonal) If $V$ is a complex inner product space and $x \in V$ with $x \ne 0_V$, then
   $$
   \begin{aligned}
   \lVert x + ix \rVert^2 &= 2 \lVert x \rVert^2 \\
   &= \lVert x \rVert^2 + \lVert ix \rVert^2, \\
   \langle x, ix \rangle &= -i \lVert x \rVert^2 \ne 0.
   \end{aligned}
   $$
   That is, $x$ and $ix$ are not orthogonal but satisfy the Pythagorean identity.
4. (Several ways to extend to an orthonormal basis) In $\mathbb{C}^2$ with the standard inner product, $u = (\sqrt{2})^{-1}(1, i)$ is a unit vector and $\operatorname{span}_{\mathbb{C}}(u)^\perp = \operatorname{span}_{\mathbb{C}}((i, 1))$. The sequence $u, w$ of length $2$ is an orthonormal basis of $\mathbb{C}^2$ exactly when there is a complex number $c$ with $|c| = 1$ and $w = c\,(\sqrt{2})^{-1}(i, 1)$.
:::

## 직관

(1)의 기저는 $\mathbb{C}^n$에서 "한 바퀴를 $n$등분한 회전"의 거듭제곱으로 만든 벡터들입니다. $f_j$의 성분은 $1$에서 시작해 한 칸 갈 때마다 $\omega^{j-1}$을 곱한 것이어서, $j$마다 한 칸에 원 위를 도는 양이 다른 수열입니다. 비유로, 서로 다른 빠르기로 도는 시계바늘들이 한 바퀴의 평균으로는 서로 상쇄된다는 것입니다. 비유가 맞아떨어지는 곳은 증명의 핵심인 등비합 $\sum_{k} z^{k-1} = 0$($z \ne 1$, $z^n = 1$)입니다.

$n = 2$이면 $\omega_2 = -1$이어서 두 벡터가 모두 실수 성분이고, $n = 4$이면 $i$와 $-i$가 성분에 나옵니다((2)). 좌표 $\langle v, f_j \rangle$에는 둘째 자리의 켤레 때문에 $\omega$의 음의 거듭제곱이 나옵니다.

(3)은 [[orthogonality-in-complex-inner-product-space|직교]]의 (5)의 (iv)의 반례를 모든 복소 내적공간으로 넓힌 것입니다. (4)는 정규직교 열을 정규직교 기저로 늘리는 방법이 하나로 정해지지 않는다는 것을 $\mathbb{C}^2$에서 보입니다. 정해지는 것은 덧붙일 벡터들이 생성하는 공간, 곧 직교 여공간입니다.

## 증명

:::idea
(1)은 $\langle f_j, f_l \rangle$을 계산하면 $z = \omega^{j-l}$의 등비합이 되고, $j \ne l$이면 $z \ne 1$, $z^n = 1$이어서 합이 $0$이라는 것이다. 길이가 $n$인 정규직교 열이므로 기저이다.
:::

:::hint
절댓값이 $1$인 복소수 $z$에서 $\overline{z} = z^{-1}$입니다. 그래서 $\omega^a \overline{\omega^b} = \omega^{a-b}$입니다.
:::

:::proof
아래에서 "거듭제곱의 ($n$)"은 [[power-of-a-complex-number|복소수의 거듭제곱]], "근의 ($n$)"은 [[roots-of-unity|1 의 n제곱근]], "복소 합의 ($n$)"은 [[complex-finite-sum|복소수의 유한 합]], "절댓값의 ($n$)"은 [[modulus-of-complex-number|복소수의 절댓값]], "켤레의 ($n$)"은 [[complex-conjugate|켤레복소수]], "노름의 ($n$)"은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], "정규직교 기저의 ($n$)"은 [[orthonormal-basis-of-complex-inner-product-space|복소 내적공간의 정규직교 기저]]의 번호이다. 복소수끼리의 계산에는 [[complex-field|복소수체]]의 (1)에 의해 체 $\mathbb{C}$의 법칙과 [[ring-basic-properties|환의 기본 성질]]을 쓴다. [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (5)의 (iii)에 의해 표준내적의 정의에 쓴 [[finite-sums-in-a-ring|환의 유한 합]]은 복소수의 유한 합과 같으므로 복소 합의 번호를 쓸 수 있다.

**절댓값이 1인 복소수.** 근의 (2)에 의해 $\mu_n$의 원소는 원 $\mathbb{T}$([[unit-circle-parametrization|원 𝕋 의 매개화]])에 속하므로 절댓값이 $1$이고 $0$이 아니다. 근의 (1)에 의해 모든 정수 $a$에서 $\omega^a \in \mu_n$이다. $|z| = 1$이면 절댓값의 (4)에 의해 $z^{-1} = \iota(1^{-1})\,\overline{z} = \overline{z}$이다. 따라서 정수 $a$, $b$에서 거듭제곱의 (3)의 (ii)에 의해
$$
\omega^a\, \overline{\omega^b} = \omega^a (\omega^b)^{-1} = \omega^{a-b}
$$
이다.

**(1)의 증명.** $c = (\sqrt{n})^{-1}$로 두면 $c$는 양의 실수이고 [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $c\,c = (\sqrt{n}\sqrt{n})^{-1} = n^{-1}$이다. $j, l \in \{1, \dots, n\}$이면 표준내적의 정의, 켤레의 (2), (4)와 앞 문단에 의해
$$
\begin{aligned}
\langle f_j, f_l \rangle &= \sum_{k=1}^{n} c\,\omega^{(j-1)(k-1)} \\
&\qquad \cdot c\, \overline{\omega^{(l-1)(k-1)}} \\
&= n^{-1} \sum_{k=1}^{n} \omega^{(j-l)(k-1)}
\end{aligned}
$$
이다(정수 계산 $(j-1)(k-1) - (l-1)(k-1) = (j-l)(k-1)$). $z = \omega^{j-l}$로 두면 거듭제곱의 (3)의 (ii)에 의해 $\omega^{(j-l)(k-1)} = z^{k-1}$이고, 복소 합의 0부터의 합의 정의에 의해 $\sum_{k=1}^{n} z^{k-1} = \sum_{m=0}^{n-1} z^m$이다.

$j = l$이면 $z = \omega^0 = 1$이고 모든 항이 $1$이므로 복소 합의 (4)에 의해 합은 $n$이며, $\langle f_j, f_j \rangle = n^{-1} n = 1$이다. $j \ne l$이면 $1 \le |j - l| \le n - 1$이므로 $n$은 $j - l$을 나누지 않고, 근의 (2)와 (1)에 의해 $\omega^{j-l} \ne \omega^0 = 1$이다. 또 근의 (2)에 의해 $\omega^n = 1$이므로 $z^n = (\omega^n)^{j-l} = 1$이다(거듭제곱의 (3)의 (ii)). 복소 합의 (9)에 의해 $\sum_{m=0}^{n-1} z^m = (1 - z^n)/(1 - z) = 0$이고 $\langle f_j, f_l \rangle = 0$이다. 따라서 $f_1, \dots, f_n$은 정규직교 열이다. [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $\mathbb{C}^n$은 $n$차원이므로 정규직교 기저의 (1)에 의해 정규직교 기저이다.

정규직교 기저의 (2)에 의해 $v = \sum_j \langle v, f_j \rangle f_j$이다. 표준내적의 정의와 앞 문단과 같은 계산(켤레의 (2), (4), $\overline{\omega^{(j-1)(k-1)}} = \omega^{-(j-1)(k-1)}$)으로 $\langle v, f_j \rangle = \sum_k v_k\, c\, \omega^{-(j-1)(k-1)}$이고, [[finite-sums-in-a-ring|환의 유한 합]]의 (9)로 $c$를 앞으로 꺼낸다.

**(2)의 증명.** 근의 정의에 의해 $\omega_4 = \exp(2\pi i / 4) = \exp(i\, \iota(\pi / 2))$이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 이것은 $i$이다. $2 \cdot 2 = 4$이고 $0 \le 2$이므로 제곱근의 존재의 (1)의 유일성에 의해 $\sqrt{4} = 2$이다. 거듭제곱의 (6)에 의해 $i^0 = 1$, $i^1 = i$, $i^2 = -1$, $i^3 = -i$이고, 지수 $(j-1)(k-1)$을 $4$로 나눈 나머지로 $i$의 거듭제곱을 줄이면 네 벡터가 나온다. 예컨대 $f_4$의 지수는 $0, 3, 6, 9$이고 나머지는 $0, 3, 2, 1$이므로 성분은 $\tfrac{1}{2}(1, -i, -1, i)$이다.

**(3)의 증명.** 노름의 (3)에 의해 $\lVert ix \rVert = |i|\,\lVert x \rVert = \lVert x \rVert$이고, [[vector-space-over-a-field|체 위의 벡터공간]]의 스칼라배의 조건 (ii), (iv)에 의해 $x + ix = (1 + i)x$이므로 $\lVert x + ix \rVert = |1 + i|\,\lVert x \rVert$이다. 절댓값의 (1)에 의해 $|1 + i|^2 = 1 + 1 = 2$이므로 $\lVert x + ix \rVert^2 = 2\lVert x \rVert^2 = \lVert x \rVert^2 + \lVert ix \rVert^2$이다. [[complex-inner-product-space|복소 내적]]의 (1)과 켤레의 (1)에 의해 $\langle x, ix \rangle = \overline{i}\, \langle x, x \rangle = -i\, \lVert x \rVert^2$이고(노름의 (2)), $x \ne 0_V$이면 노름의 (1)에 의해 $\lVert x \rVert^2 \ne 0$이며 $-i \ne 0$이므로 체에서 이 곱은 $0$이 아니다.

**(4)의 증명.** $a = (\sqrt{2})^{-1}$로 두면 $a$는 양의 실수이고 $a\,a = 2^{-1}$이다. $\lVert u \rVert^2 = a\,a\,(|1|^2 + |i|^2) = 2^{-1} \cdot 2 = 1$이므로 $u$는 단위벡터이다. $(p, q) \in \mathbb{C}^2$에서 $\langle (p, q), u \rangle = a\,(p + q\,\overline{i}) = a\,(p - iq)$이므로, [[complex-orthogonal-complement|직교 여공간]]의 (1)에 의해 $(p, q) \in \operatorname{span}_{\mathbb{C}}(u)^\perp$인 것은 정확히 $p = iq$일 때, 곧 $(p, q) = q\,(i, 1)$일 때이다. 따라서 $\operatorname{span}_{\mathbb{C}}(u)^\perp = \operatorname{span}_{\mathbb{C}}((i, 1))$이다.

$u, w$가 정규직교 기저이면 $\langle w, u \rangle = 0$이므로 $w = q\,(i, 1)$인 $q$가 있고, $\lVert w \rVert^2 = |q|^2 \cdot 2 = 1$이다. $c = \sqrt{2}\, q$로 두면 $|c|^2 = 2|q|^2 = 1$이고 절댓값의 (1)에 의해 $|c| = 1$이며 $w = c\,a\,(i, 1)$이다. 거꾸로 $|c| = 1$이고 $w = c\,a\,(i, 1)$이면 $w \in \operatorname{span}_{\mathbb{C}}(u)^\perp$이므로 $w \perp u$이고, [[orthogonality-in-complex-inner-product-space|직교]]의 (1)에 의해 $u \perp w$이며, $\lVert w \rVert^2 = |c|^2 a\,a \cdot 2 = 1$이다. 따라서 $u, w$는 길이 $2$인 정규직교 열이고, $\mathbb{C}^2$는 $2$차원이므로 정규직교 기저의 (1)에 의해 정규직교 기저이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℂ⁴ 의 벡터를 이산 푸리에 기저로 전개하기]
(2)의 기저에서 $v = (0, 1, 0, 0)$의 좌표는 (1)에 의해 $\langle v, f_j \rangle = \overline{(f_j)_2}$이므로 차례로 $\tfrac{1}{2}$, $\tfrac{1}{2}\overline{i} = -\tfrac{i}{2}$, $-\tfrac{1}{2}$, $\tfrac{1}{2}\overline{-i} = \tfrac{i}{2}$입니다. 전개의 둘째 성분을 계산하면 $\tfrac{1}{2} \cdot \tfrac{1}{2} + (-\tfrac{i}{2}) \cdot \tfrac{i}{2} + (-\tfrac{1}{2}) \cdot (-\tfrac{1}{2}) + \tfrac{i}{2} \cdot (-\tfrac{i}{2}) = \tfrac{1}{4} + \tfrac{1}{4} + \tfrac{1}{4} + \tfrac{1}{4} = 1$이고, 첫째 성분은 $\tfrac{1}{4}(1 - i - 1 + i) = 0$입니다. 파스발 항등식도 맞습니다. 네 좌표의 절댓값의 제곱의 합은 $4 \cdot \tfrac{1}{4} = 1 = \lVert v \rVert^2$입니다.
:::

:::counterexample[성분의 켤레를 빼고 계산하면 f₂ 와 f₄ 가 직교하지 않아 보이는 예]
(2)의 $f_2$와 $f_4$에서 표준내적은 $\tfrac{1}{4}(1 \cdot 1 + i\,\overline{-i} + (-1)\overline{-1} + (-i)\,\overline{i}) = \tfrac{1}{4}(1 - 1 + 1 - 1) = 0$입니다. 켤레를 빼고 성분끼리 곱해 더하면 $\tfrac{1}{4}(1 + i(-i) + (-1)(-1) + (-i)i) = \tfrac{1}{4}(1 + 1 + 1 + 1) = 1$이 되어, 직교하는 두 벡터를 직교하지 않는다고 잘못 판정합니다.
:::

## 확인 질문

:::check[$n = 1$과 $n = 2$에서 (1)의 기저는 무엇인가?]
$n = 1$이면 근의 (5)에 의해 $\mu_1 = \{1\}$이므로 $\omega_1 = 1$이고, $f_1 = (1)$입니다. $n = 2$이면 $\omega_2 \in \mu_2 = \{1, -1\}$이고 근의 (2)에 의해 위수가 $2$이므로 $\omega_2 = -1$이며, $f_1 = (\sqrt{2})^{-1}(1, 1)$, $f_2 = (\sqrt{2})^{-1}(1, -1)$입니다. 둘 다 실수 성분만 있습니다.
:::

:::check[(4)의 $u$에서 정규직교 기저를 만드는 $w$ 가운데 둘째 성분이 양의 실수인 것은 무엇인가?]
$w = c\,(\sqrt{2})^{-1}(i, 1)$의 둘째 성분은 $c\,(\sqrt{2})^{-1}$이므로 이것이 양의 실수이려면 $c$가 양의 실수여야 하고, $|c| = 1$이므로 $c = 1$입니다. 곧 $w = (\sqrt{2})^{-1}(i, 1)$입니다.
:::

---
title: 복소 내적공간의 삼각부등식
title_en: Triangle Inequality in a Complex Inner Product Space
aliases: [복소 노름의 삼각부등식, 복소 내적공간의 역삼각부등식, triangle inequality for complex inner product spaces, reverse triangle inequality in a complex inner product space]
kind: theorem
field: linear-algebra
msc: ["15A63"]
level: undergrad
summary: 복소 내적공간의 노름은 삼각부등식 ‖x + y‖ ≤ ‖x‖ + ‖y‖ 를 만족한다. 등호는 ⟨x, y⟩ 가 실수 ‖x‖‖y‖ 를 옮긴 복소수일 때, 곧 한쪽이 다른 쪽의 0 이상인 실수배일 때 정확히 성립하고, 복소수배 y = ix 는 등호가 아니다. 세 벡터의 꼴, 역삼각부등식, 유한 합의 꼴도 둔다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, mathematical-induction, ring, ring-basic-properties, field, ring-homomorphism, finite-sums-in-a-ring, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, vector-space-over-a-field, complex-inner-product-space, norm-in-complex-inner-product-space, complex-cauchy-schwarz-inequality]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: 5장 1절, 1.4 Properties of inner product 의 Lemma 1.8 과 그 증명, p.122; 1.5 Norm. Normed spaces 의 첫 문단, p.123
    checked: original
    note: "(1)은 출처 Lemma 1.8(p.122)이고 증명도 같은 길이다: ‖x + y‖² = ‖x‖² + ‖y‖² + (x, y) + (y, x) ≤ ‖x‖² + ‖y‖² + 2|(x, y)| ≤ (‖x‖ + ‖y‖)² (PDF 그림으로 확인). 출처의 첫 부등식은 복소수 (x, y) + (y, x) 와 실수 사이의 부등식으로 적혀 있고, 이 항목은 (x, y) + (y, x) = 2 Re(x, y) 로 바꾼 뒤 실수 사이의 부등식 Re⟨x, y⟩ ≤ ‖x‖‖y‖(코시–슈바르츠 부등식의 (2))를 썼다. 출처 1.5(p.123)는 삼각부등식을 노름의 네 성질 가운데 하나로 적는다. 확인 질문 '$x \\ne 0_V$이고 $y = ix$이면 $\\lVert x + y \\rVert$는 $\\lVert x \\rVert + \\lVert y \\rVert$와 같은가?'는 출처 1절 연습문제 1.6(p.125)의 코시–슈바르츠 등호 조건('한 벡터가 다른 벡터의 배수')과 이 항목의 (2)를 같은 쌍에서 견준 것이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(등호 조건·실수판 반례의 경계, ι 표기 통일의 word-diff). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$V$가 [[complex-inner-product-space|복소 내적공간]]이고 $\lVert \cdot \rVert$가 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]]이라 하자. 읽는 약속은 복소 내적공간의 것이다. $x$, $y$, $z$는 $V$의 임의의 원소이다.

1. (삼각부등식) $\lVert x + y \rVert \le \lVert x \rVert + \lVert y \rVert$이다.
2. (등호) $\lVert x + y \rVert = \lVert x \rVert + \lVert y \rVert$인 것은 정확히 $\operatorname{Re} \langle x, y \rangle = \lVert x \rVert \lVert y \rVert$일 때이고, 정확히 $\langle x, y \rangle = \lVert x \rVert \lVert y \rVert$(곧 $\iota(\lVert x \rVert \lVert y \rVert)$)일 때이며, 또 정확히 $0 \le c$이고 $y = cx$인 실수 $c$가 있거나 $0 \le c$이고 $x = cy$인 실수 $c$가 있을 때이다($cx$는 $\iota(c)x$이다).
3. (세 벡터의 꼴) $\lVert x - z \rVert \le \lVert x - y \rVert + \lVert y - z \rVert$이다.
4. (역삼각부등식) $\bigl|\lVert x \rVert - \lVert y \rVert\bigr| \le \lVert x - y \rVert$이다. 곧 $\lVert x \rVert - \lVert y \rVert \le \lVert x - y \rVert$이고 $\lVert y \rVert - \lVert x \rVert \le \lVert x - y \rVert$이다. 왼쪽의 막대는 [[absolute-value|실수의 절댓값]]이다.
5. (유한 합) $n \ge 0$이 정수이고 $v_1, \dots, v_n$이 $V$의 벡터의 열이면
   $$
   \Bigl\lVert \sum_{k=1}^{n} v_k \Bigr\rVert \le \sum_{k=1}^{n} \lVert v_k \rVert
   $$
   이다. 왼쪽의 합은 덧셈군 $(V, +)$에서의, 오른쪽의 합은 환 $\mathbb{R}$에서의 [[finite-sums-in-a-ring|환의 유한 합]]이다.
:::

:::english
Let $V$ be a complex inner product space and let $\lVert \cdot \rVert$ be the norm of the entry on norms in complex inner product spaces. The reading convention is that of complex inner product spaces. $x$, $y$, $z$ are arbitrary elements of $V$.

1. (Triangle inequality) $\lVert x + y \rVert \le \lVert x \rVert + \lVert y \rVert$.
2. (Equality) $\lVert x + y \rVert = \lVert x \rVert + \lVert y \rVert$ exactly when $\operatorname{Re} \langle x, y \rangle = \lVert x \rVert \lVert y \rVert$, exactly when $\langle x, y \rangle = \lVert x \rVert \lVert y \rVert$ (that is, $\iota(\lVert x \rVert \lVert y \rVert)$), and also exactly when there is a real number $c$ with $0 \le c$ and $y = cx$ or a real number $c$ with $0 \le c$ and $x = cy$ (here $cx$ is $\iota(c)x$).
3. (Three-vector form) $\lVert x - z \rVert \le \lVert x - y \rVert + \lVert y - z \rVert$.
4. (Reverse triangle inequality) $\bigl|\lVert x \rVert - \lVert y \rVert\bigr| \le \lVert x - y \rVert$; that is, $\lVert x \rVert - \lVert y \rVert \le \lVert x - y \rVert$ and $\lVert y \rVert - \lVert x \rVert \le \lVert x - y \rVert$. The bars on the left are the absolute value of a real number.
5. (Finite sums) If $n \ge 0$ is an integer and $v_1, \dots, v_n$ is a sequence of vectors in $V$, then
   $$
   \Bigl\lVert \sum_{k=1}^{n} v_k \Bigr\rVert \le \sum_{k=1}^{n} \lVert v_k \rVert.
   $$
   The sum on the left is a finite sum in the additive group $(V, +)$ and the sum on the right a finite sum in the ring $\mathbb{R}$, in the sense of the entry on finite sums in a ring.
:::

## 직관

두 화살표를 이어 붙인 길이는 각각의 길이의 합을 넘지 못한다는, [[triangle-inequality-for-norm|노름의 삼각부등식]]의 복소판입니다. 증명도 같습니다. 합의 노름의 제곱을 펼치면 가운데 항이 $2 \operatorname{Re} \langle x, y \rangle$이고, [[complex-cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)로 이것을 $2\lVert x \rVert \lVert y \rVert$로 누르면 $(\lVert x \rVert + \lVert y \rVert)^2$이 됩니다.

등호의 경우에서 복소수가 드러납니다. 코시–슈바르츠의 등호는 한쪽이 다른 쪽의 복소수배이면 성립하지만, 삼각부등식의 등호에는 실수부 $\operatorname{Re} \langle x, y \rangle$가 $\lVert x \rVert \lVert y \rVert$까지 차야 합니다. 그러려면 $\langle x, y \rangle$의 허수부가 $0$이고 실수부가 $0$ 이상이어야 하므로, 한쪽이 다른 쪽의 $0$ 이상인 **실수배**인 경우만 남습니다. 예컨대 $x \ne 0_V$이고 $y = ix$이면 코시–슈바르츠의 등호이지만 $\lVert x + y \rVert = |1 + i| \lVert x \rVert$이고 $|1 + i|^2 = 2 < 4$이므로 삼각부등식의 등호가 아닙니다. 한쪽이 영벡터이면 그 벡터는 다른 쪽의 $0$배이므로 등호의 경우에 듭니다.

## 증명

:::idea
$\lVert x + y \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2 + 2 \operatorname{Re} \langle x, y \rangle$에서 실수부를 코시–슈바르츠 부등식으로 누르고, 두 쪽이 $0$ 이상이므로 제곱근을 비교한다.
:::

:::hint
등호이면 $\operatorname{Re} \langle x, y \rangle = \lVert x \rVert \lVert y \rVert \ge |\langle x, y \rangle|$이므로, $|\langle x, y \rangle|^2 = (\operatorname{Re} \langle x, y \rangle)^2 + (\operatorname{Im} \langle x, y \rangle)^2$에서 허수부가 $0$입니다.
:::

:::proof
아래에서 (K1)–(K12)는 [[real-number-arithmetic|실수의 계산 법칙]], "순서의 ($n$)"은 [[order-properties-of-reals|실수의 순서의 성질]], "실수의 절댓값의 ($n$)"은 [[absolute-value|절댓값]], "절댓값의 ($n$)"은 [[modulus-of-complex-number|복소수의 절댓값]], "복소수체의 ($n$)"은 [[complex-field|복소수체]], "내적의 ($n$)"은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], "노름의 ($n$)"은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], "코시–슈바르츠의 ($n$)"은 [[complex-cauchy-schwarz-inequality|복소 내적공간의 코시–슈바르츠 부등식]], "합의 ($n$)"은 [[finite-sums-in-a-ring|환의 유한 합]]의 번호이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 실수 $c$에서 $c^2 = cc$이다. $s = \lVert x \rVert$, $u = \lVert y \rVert$, $p = \langle x, y \rangle$로 두면 노름의 (1)에 의해 $0 \le s$, $0 \le u$이다.

**(1)의 증명.** 노름의 (5)에 의해 $\lVert x + y \rVert^2 = s^2 + u^2 + 2 \operatorname{Re} p$이다. 코시–슈바르츠의 (2)에 의해 $\operatorname{Re} p \le su$이므로, 순서의 (4)의 (iii)과 (2)의 (i)에 의해
$$
\begin{aligned}
\lVert x + y \rVert^2 &\le s^2 + u^2 + 2su \\
&= (s + u)^2
\end{aligned}
$$
이다(등호는 (K1), (K2), (K12)의 (i)로 펼친 것). 순서의 (2)의 (iii)에 의해 $0 \le s + u$이고 노름의 (1)에 의해 $0 \le \lVert x + y \rVert$이므로, 순서의 (7)의 (iii)에 의해 $\lVert x + y \rVert \le s + u$이다.

**(2)의 증명.** 첫째 동치: $\lVert x + y \rVert = s + u$이면 제곱해 $s^2 + u^2 + 2\operatorname{Re} p = (s + u)^2 = s^2 + u^2 + 2su$이므로 (K8), (K12)로 $\operatorname{Re} p = su$이다. 거꾸로 $\operatorname{Re} p = su$이면 $\lVert x + y \rVert^2 = (s + u)^2$이고, 두 쪽이 $0$ 이상이므로 순서의 (7)의 (iv)에 의해 $\lVert x + y \rVert = s + u$이다.

둘째 동치: $p = \iota(su)$이면 복소수체의 (2)의 (ii)에 의해 $\operatorname{Re} p = su$이다. 거꾸로 $\operatorname{Re} p = su$라 하자. 절댓값의 (1)에 의해 $|p|^2 = (\operatorname{Re} p)^2 + (\operatorname{Im} p)^2$이고, 코시–슈바르츠의 (1)에 의해 $|p|^2 \le s^2 u^2 = (su)^2 = (\operatorname{Re} p)^2$이다((K1), (K2)). 따라서 순서의 (2)의 (ii)에 의해 $(\operatorname{Im} p)^2 \le 0$이고, 순서의 (5)의 (iii)과 (1)의 (ii)에 의해 $(\operatorname{Im} p)(\operatorname{Im} p) = 0$이며 (K10)에 의해 $\operatorname{Im} p = 0$이다. 복소수체의 (2)의 (iii)에 의해 $p = \iota(\operatorname{Re} p) = \iota(su)$이다.

셋째 동치. $p = \iota(su)$라 하자. $x = 0_V$이면 $x = 0y$이고 $0 \le 0$이다. $x \ne 0_V$이면 $0 < s$이다. 절댓값의 (5)와 실수의 절댓값의 (1)에 의해 $|p| = |su| = su$이므로 코시–슈바르츠의 (3)의 (ii)가 성립하고, 그 (3)의 마지막 문장을 $x$와 $y$의 자리를 바꾸어 쓰면 $y = \bigl(\langle y, x \rangle \iota(s^{-2})\bigr) x$이다. 내적의 조건 (i)과 [[complex-conjugate|켤레복소수]]의 (4)에 의해 $\langle y, x \rangle = \overline{p} = \iota(su)$이므로 $y = \iota(su s^{-2}) x = \iota(u s^{-1}) x$이고((K2), (K8)), 순서의 (6)의 (i)과 (4)의 (iv)에 의해 $c = u s^{-1}$은 $0$ 이상이다.

거꾸로 $0 \le c$이고 $y = \iota(c) x$라 하자. 내적의 (1)과 켤레복소수의 (4), 노름의 (2)에 의해 $p = \overline{\iota(c)} \langle x, x \rangle = \iota(c)\iota(s^2) = \iota(c s^2)$이다. 노름의 (3)과 실수의 절댓값의 (1)에 의해 $u = |c| s = cs$이므로 $su = c s^2$이고((K1), (K2)) $p = \iota(su)$이다. $0 \le c$이고 $x = \iota(c) y$이면 내적의 (1)에 의해 $p = \iota(c) \langle y, y \rangle = \iota(c u^2)$이고 $s = cu$이므로 $su = cu^2$, 곧 $p = \iota(su)$이다.

**(3)의 증명.** 군 $(V, +)$에서 $x - z = (x - y) + (y - z)$이므로 (1)에 의해 성립한다.

**(4)의 증명.** $x = (x - y) + y$이므로 (1)에 의해 $s \le \lVert x - y \rVert + u$이고, 순서의 (2)의 (ii)에 의해 $s - u \le \lVert x - y \rVert$이다. 자리를 바꾸면 $u - s \le \lVert y - x \rVert$이고 노름의 (3)에 의해 $\lVert y - x \rVert = \lVert x - y \rVert$이다. 순서의 (3)의 (iii)에 의해 $-\lVert x - y \rVert \le s - u$이므로 실수의 절댓값의 (7)에 의해 $|s - u| \le \lVert x - y \rVert$이다.

**(5)의 증명.** $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 0$이면 합의 (1)에 의해 두 합이 모두 빈 합이고, 왼쪽은 $\lVert 0_V \rVert = 0$(노름의 (1)), 오른쪽은 $0$이므로 순서의 (1)의 (iv)에 의해 성립한다. $n$에서 성립하고 $v_1, \dots, v_{n+1}$이 열이면, 합의 (2)에 의해 $\sum_{k=1}^{n+1} v_k = \sum_{k=1}^{n} v_k + v_{n+1}$이므로 (1)과 귀납 가정, 순서의 (2)의 (i)과 (1)의 (v)에 의해
$$
\begin{aligned}
\Bigl\lVert \sum_{k=1}^{n+1} v_k \Bigr\rVert &\le \Bigl\lVert \sum_{k=1}^{n} v_k \Bigr\rVert + \lVert v_{n+1} \rVert \\
&\le \sum_{k=1}^{n} \lVert v_k \rVert + \lVert v_{n+1} \rVert
\end{aligned}
$$
이고, 합의 (2)에 의해 마지막 식은 $\sum_{k=1}^{n+1} \lVert v_k \rVert$이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℂ 에서 본 삼각부등식]
[[norm-in-complex-inner-product-space|노름]]의 (8)에 의해 복소 내적공간 $\mathbb{C}$에서 노름은 복소수의 절댓값이므로, (1)은 $|z + w| \le |z| + |w|$입니다. $z = 1 + i$, $w = 3 + 3i$이면 $w = 3z$이고 $0 \le 3$이므로 (2)에 의해 등호입니다. 실제로 $|4 + 4i| = 4|1 + i|$이고 $|1 + i| + |3 + 3i| = 4|1 + i|$입니다. $z = 1$, $w = i$이면 $\langle z, w \rangle = 1 \cdot \overline{i} = -i$는 실수 $|z||w| = 1$이 아니므로 (2)에 의해 등호가 아닙니다. 실제로 $|1 + i|^2 = 2 < 4 = (|1| + |i|)^2$입니다.
:::

:::counterexample[영벡터가 아닌 x 와 y = −x]
$x \ne 0_V$이고 $y = -x$이면 코시–슈바르츠 부등식의 등호이지만 $\lVert x + y \rVert = \lVert 0_V \rVert = 0$이고 $\lVert x \rVert + \lVert y \rVert = 2\lVert x \rVert > 0$입니다. $y = cx$인 실수는 $c = -1$뿐이고(실수 $c'$에서 $-x = c'x$이면 $(c' + 1)x = 0_V$이고 $x \ne 0_V$이므로 $c' = -1$), $-1 < 0$이므로 (2)의 조건이 깨지는 것과 맞습니다. 이 경우 $\langle x, y \rangle = -\lVert x \rVert^2$은 실수인 복소수이지만 $\lVert x \rVert \lVert y \rVert = \lVert x \rVert^2$과 부호가 다릅니다.
:::

## 확인 질문

:::check[복소 내적공간에서 $\lVert x \rVert = 3$, $\lVert y \rVert = 4$이면 $\lVert x + y \rVert$가 될 수 있는 값의 범위는?]
(1)에 의해 $\lVert x + y \rVert \le 7$이고, (4)를 $x$와 $-y$에 쓰면 $|3 - 4| \le \lVert x + y \rVert$, 곧 $1 \le \lVert x + y \rVert$입니다(노름의 (3)에 의해 $\lVert -y \rVert = 4$). 두 끝은 실제로 나옵니다. $x \ne 0_V$에 대해 $y = 4 \cdot 3^{-1} x$이면 (2)에 의해 $7$이고, $y = -4 \cdot 3^{-1} x$이면 $\lVert x + y \rVert = \lVert -3^{-1} x \rVert = 1$입니다.
:::

:::check[$x \ne 0_V$이고 $y = ix$이면 $\lVert x + y \rVert$는 $\lVert x \rVert + \lVert y \rVert$와 같은가?]
아닙니다. $\langle x, ix \rangle = \overline{i} \lVert x \rVert^2 = -i \lVert x \rVert^2$의 실수부는 $0$인데 $\lVert x \rVert \lVert y \rVert = \lVert x \rVert^2 > 0$이므로 (2)의 첫 조건이 깨집니다. 노름의 (5)로 직접 계산해도 $\lVert x + ix \rVert^2 = 2\lVert x \rVert^2 < 4 \lVert x \rVert^2$입니다. 한편 [[complex-cauchy-schwarz-inequality|코시–슈바르츠 부등식]]은 이 쌍에서 등호입니다.
:::

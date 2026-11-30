---
title: 복소 내적공간의 코시–슈바르츠 부등식
title_en: Cauchy–Schwarz Inequality in a Complex Inner Product Space
aliases: [복소 코시–슈바르츠 부등식, 복소 코시-슈바르츠 부등식, Cauchy-Schwarz inequality for complex inner products, complex Cauchy–Schwarz inequality]
kind: theorem
field: linear-algebra
msc: ["15A63"]
level: undergrad
summary: 복소 내적공간의 두 벡터 x, y 에 대하여 |⟨x, y⟩| ≤ ‖x‖‖y‖ 이고, 특히 ⟨x, y⟩ 의 실수부도 ‖x‖‖y‖ 를 넘지 못한다. 등호는 두 벡터가 ℂ 위에서 일차종속일 때, 곧 한쪽이 다른 쪽의 복소수배일 때 정확히 성립한다. 실수배가 아닌 복소수배, 예컨대 y = ix 에서도 등호이다. ℂⁿ 의 성분으로 쓴 꼴과 ℂ 자신에서의 꼴도 둔다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, power-of-a-real-number, ring, ring-basic-properties, field, ring-homomorphism, finite-sums-in-a-ring, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, vector-space-over-a-field, span-and-independence-over-a-field, complex-inner-product-space, standard-complex-inner-product, norm-in-complex-inner-product-space]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: 5장 1절, 1.4 Properties of inner product 의 Theorem 1.7 과 그 증명, pp.121–122; Lemma 1.8 의 증명, p.122; 1절 연습문제 1.6, p.125
    checked: original
    note: "(2)의 첫 부등식은 출처 Theorem 1.7(p.121)이다. 출처는 실수의 경우를 먼저 보이며 'y = 0 이면 자명하다'고 하고 y ≠ 0 을 가정한다(p.121). 복소수의 경우에 두 길을 적는데, 둘째 길이 이 항목의 증명과 같다: 0 ≤ ‖x − ty‖² = (x, x − ty) − t(y, x − ty) = ‖x‖² − t(y, x) − \\overline{t}(x, y) + |t|²‖y‖² 에 t = (x, y)/‖y‖² 를 넣는다(pp.121–122, PDF 그림으로 확인). 출처는 이 대입 단락에서 y ≠ 0 을 다시 적지 않고, 0 ≤ 다음에 복소수 항 t(y, x), \\overline{t}(x, y) 가 든 식을 쓴다. 이 항목은 y = 0_V 를 따로 다루고, 펼친 식이 실수 a − |p|²‖y‖⁻² 를 ι 로 옮긴 것임을 계산한 뒤 ι 가 단사라는 것으로 실수의 부등식으로 옮겼다. 출처의 첫째 길(|α| = 1 인 α 를 곱해 (αx, y) 를 실수로 만든 뒤 실수의 경우를 되풀이한다)은 쓰지 않았다. (3)은 출처 1절 연습문제 1.6(p.125)이 등호가 '한 벡터가 다른 벡터의 배수일 때'와 같다는 것을 증명하게 하는 것과 같고, 이 항목은 그 배수를 복소수배로, 조건을 ℂ 위의 일차종속으로 적었다. (2)의 둘째 문장(실수부의 부등식)은 출처 Lemma 1.8(p.122)의 증명이 (x, y) + (y, x) ≤ 2|(x, y)| 로 쓰는 단계를 이 항목이 진술에 올린 것이다. 예시 '실수배가 아닌 복소수배에서 성립하는 등호'는 출처 연습문제 1.6 의 '배수'에 복소수배가 들어간다는 것을 구체적인 벡터로 보인 것이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(등호 조건·실수판 반례의 경계, ι 표기 통일의 word-diff). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$V$가 [[complex-inner-product-space|복소 내적공간]]이고 $x, y \in V$라 하자. 읽는 약속은 그 항목의 것이고, $\lVert \cdot \rVert$는 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], 복소수의 절댓값 $|\cdot|$은 [[modulus-of-complex-number|복소수의 절댓값]], 실수의 절댓값은 [[absolute-value|절댓값]]의 것이다. 부등식은 모두 실수 사이의 부등식이다.

1. (제곱 꼴) $|\langle x, y \rangle|^2 \le \lVert x \rVert^2 \lVert y \rVert^2$이다.
2. (절댓값 꼴) $|\langle x, y \rangle| \le \lVert x \rVert \lVert y \rVert$이다. 또 $|\operatorname{Re} \langle x, y \rangle| \le \lVert x \rVert \lVert y \rVert$, 곧 $-\lVert x \rVert \lVert y \rVert \le \operatorname{Re} \langle x, y \rangle \le \lVert x \rVert \lVert y \rVert$이다.
3. (등호) 다음 세 조건은 서로 같다. 곧 하나가 성립하는 것은 정확히 다른 둘이 성립할 때이다.
   - (i) $|\langle x, y \rangle|^2 = \lVert x \rVert^2 \lVert y \rVert^2$이다.
   - (ii) $|\langle x, y \rangle| = \lVert x \rVert \lVert y \rVert$이다.
   - (iii) 길이 $2$인 열 $x, y$가 $\mathbb{C}$ 위에서 [[span-and-independence-over-a-field|일차종속]]이다.

   또 (iii)이 성립하는 것은 정확히 $x = \alpha y$인 복소수 $\alpha$가 있거나 $y = \beta x$인 복소수 $\beta$가 있을 때이다. $y \ne 0_V$이고 (i)이 성립하면 $x = \bigl(\langle x, y \rangle \lVert y \rVert^{-2}\bigr) y$이다(괄호 안은 $\langle x, y \rangle \iota(\lVert y \rVert^{-2})$이다).
4. ($\mathbb{C}^n$의 성분 꼴) $n$이 자연수이고 $z, w \in \mathbb{C}^n$이면, [[standard-complex-inner-product|ℂⁿ 의 표준내적]]에 대한 (1)은
   $$
   \begin{aligned}
   &\Bigl|\sum_{k=1}^{n} z_k \overline{w_k}\Bigr|^2 \\
   &\quad \le \Bigl(\sum_{k=1}^{n} |z_k|^2\Bigr) \Bigl(\sum_{k=1}^{n} |w_k|^2\Bigr)
   \end{aligned}
   $$
   이다. 오른쪽의 두 합은 환 $\mathbb{R}$에서의 실수의 합이다.
5. ($\mathbb{C}$) [[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (4)의 복소 내적공간 $\mathbb{C}$에서는 모든 복소수 $z$, $w$에 대하여 (2)의 첫 부등식이 등식 $|z \overline{w}| = |z|\,|w|$이고, 길이 $2$인 열 $z, w$는 언제나 일차종속이다.
:::

:::english
Let $V$ be a complex inner product space and let $x, y \in V$. The reading convention is that of the entry on complex inner products; $\lVert \cdot \rVert$ is the norm of the entry on norms in complex inner product spaces, the modulus $|\cdot|$ of a complex number is that of the entry on the modulus, and the absolute value of a real number is that of the entry on absolute values. All inequalities are inequalities between real numbers.

1. (Squared form) $|\langle x, y \rangle|^2 \le \lVert x \rVert^2 \lVert y \rVert^2$.
2. (Modulus form) $|\langle x, y \rangle| \le \lVert x \rVert \lVert y \rVert$. Moreover $|\operatorname{Re} \langle x, y \rangle| \le \lVert x \rVert \lVert y \rVert$, that is, $-\lVert x \rVert \lVert y \rVert \le \operatorname{Re} \langle x, y \rangle \le \lVert x \rVert \lVert y \rVert$.
3. (Equality) The following three conditions are equivalent; that is, one of them holds exactly when the other two hold.
   - (i) $|\langle x, y \rangle|^2 = \lVert x \rVert^2 \lVert y \rVert^2$.
   - (ii) $|\langle x, y \rangle| = \lVert x \rVert \lVert y \rVert$.
   - (iii) The sequence $x, y$ of length $2$ is linearly dependent over $\mathbb{C}$.

   Moreover, (iii) holds exactly when there is a complex number $\alpha$ with $x = \alpha y$ or a complex number $\beta$ with $y = \beta x$. If $y \ne 0_V$ and (i) holds, then $x = \bigl(\langle x, y \rangle \lVert y \rVert^{-2}\bigr) y$ (the factor in parentheses is $\langle x, y \rangle \iota(\lVert y \rVert^{-2})$).
4. (Coordinate form on $\mathbb{C}^n$) If $n$ is a natural number and $z, w \in \mathbb{C}^n$, then (1) for the standard inner product on $\mathbb{C}^n$ reads
   $$
   \begin{aligned}
   &\Bigl|\sum_{k=1}^{n} z_k \overline{w_k}\Bigr|^2 \\
   &\quad \le \Bigl(\sum_{k=1}^{n} |z_k|^2\Bigr) \Bigl(\sum_{k=1}^{n} |w_k|^2\Bigr).
   \end{aligned}
   $$
   The two sums on the right are sums of real numbers in the ring $\mathbb{R}$.
5. ($\mathbb{C}$) In the complex inner product space $\mathbb{C}$ of item (4) of the entry on the standard inner product on $\mathbb{C}^n$, for all complex numbers $z$, $w$ the first inequality of (2) is the equality $|z \overline{w}| = |z|\,|w|$, and the sequence $z, w$ of length $2$ is always linearly dependent.
:::

## 직관

[[cauchy-schwarz-inequality|실내적공간의 코시–슈바르츠 부등식]]과 같은 말입니다. 내적의 크기는 두 길이의 곱을 넘지 못합니다. 다른 점은 내적이 복소수라서 "크기"가 복소수의 절댓값이라는 것입니다. 실수부는 절댓값 이하이므로 실수부도 두 길이의 곱을 넘지 못하고((2)의 둘째 문장), 이것이 다음 항목의 삼각부등식에서 쓰입니다.

증명은 실수의 경우와 같은 생각입니다. $y \ne 0_V$이면 $x$에서 $y$의 복소수배 $ty$를 빼 $\lVert x - ty \rVert^2 \ge 0$을 쓰고, $t$를 $\langle x, y \rangle \lVert y \rVert^{-2}$로 고르면 $\lVert x - ty \rVert^2 = \lVert x \rVert^2 - |\langle x, y \rangle|^2 \lVert y \rVert^{-2}$가 됩니다. 실수의 경우와 달리 $t$가 복소수이고 펼친 식의 각 항도 복소수이므로, 부등식을 쓰기 전에 그 합이 실수를 $\iota$로 옮긴 것임을 먼저 계산합니다. $y = 0_V$이면 두 변이 모두 $0$입니다.

등호는 한쪽이 다른 쪽의 **복소수배**일 때입니다. 실수배만이 아닙니다. 예컨대 $x \ne 0_V$이고 $y = ix$이면 $\langle x, y \rangle = -i \lVert x \rVert^2$이고 그 절댓값은 $\lVert x \rVert \lVert y \rVert$와 같습니다(아래 예시). $x \ne 0_V$이면 $ix$는 $x$의 실수배가 아니므로(실수 $c$에서 $ix = cx$이면 $(i - c)x = 0_V$이고 $i - c \ne 0$이어서 $x = 0_V$입니다), 이 등호의 경우는 실수판의 "한쪽이 다른 쪽의 실수배"보다 넓습니다.

## 증명

:::idea
$y \ne 0_V$이면 $\langle x - ty, x - ty \rangle$를 펼쳐 $t = \langle x, y \rangle \iota(\lVert y \rVert^{-2})$를 넣으면 실수 $\lVert x \rVert^2 - |\langle x, y \rangle|^2 \lVert y \rVert^{-2}$를 옮긴 복소수가 되고, 이 실수는 $\lVert x - ty \rVert^2$이므로 $0$ 이상이다.
:::

:::hint
$p = \langle x, y \rangle$, $b = \lVert y \rVert^2$으로 두면 $\overline{t} = \overline{p}\, \iota(b^{-1})$이고, $p \overline{p} = \iota(|p|^2)$입니다.
:::

:::hint
등호이면 $\lVert x - ty \rVert^2 = 0$이므로 $x = ty$입니다. 거꾸로 $x = \gamma y$이면 두 변을 $|\gamma|$와 $\lVert y \rVert$로 직접 계산합니다.
:::

:::proof
아래에서 (K1)–(K12)는 [[real-number-arithmetic|실수의 계산 법칙]], "순서의 ($n$)"은 [[order-properties-of-reals|실수의 순서의 성질]], "실수의 절댓값의 ($n$)"은 [[absolute-value|절댓값]], "절댓값의 ($n$)"은 [[modulus-of-complex-number|복소수의 절댓값]], "켤레의 ($n$)"은 [[complex-conjugate|켤레복소수]], "복소수체의 ($n$)"은 [[complex-field|복소수체]], "내적의 ($n$)"은 [[complex-inner-product-space|복소 내적과 복소 내적공간]], "노름의 ($n$)"은 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]], "일차독립의 ($n$)"은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 번호이다. 복소수체의 (1)에 의해 $\mathbb{C}$는 [[field|체]]이므로 복소수끼리의 계산에 가환환의 법칙과 [[ring-basic-properties|환의 기본 성질]]을 쓰고, 복소수체의 (2)에 의해 $\iota$는 단사인 [[ring-homomorphism|환 준동형]]이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 실수 $c$에서 $c^2 = cc$이다. $p = \langle x, y \rangle$, $a = \lVert x \rVert^2$, $b = \lVert y \rVert^2$으로 두면 노름의 (2)에 의해 $\langle x, x \rangle = \iota(a)$, $\langle y, y \rangle = \iota(b)$이다.

**$y \ne 0_V$일 때의 계산.** $y \ne 0_V$라 하자. 노름의 (1)에 의해 $0 < \lVert y \rVert$이므로 순서의 (4)의 (i)과 (K9)에 의해 $0 = 0 \cdot \lVert y \rVert < \lVert y \rVert \lVert y \rVert = b$이고, 순서의 (6)의 (i)에 의해 $0 < b^{-1}$이다. $t = p\, \iota(b^{-1})$로 두자. 켤레의 (2)와 (4)에 의해 $\overline{t} = \overline{p}\, \iota(b^{-1})$이고, 절댓값의 (2)에 의해 $p \overline{p} = \overline{p} p = \iota(|p|^2)$이다. 내적의 (2)와 (1)을 쓰면
$$
\begin{aligned}
&\langle x - ty, x - ty \rangle \\
&\quad = \langle x, x - ty \rangle - t \langle y, x - ty \rangle \\
&\quad = \langle x, x \rangle - \overline{t} \langle x, y \rangle \\
&\qquad - t \langle y, x \rangle + t \overline{t} \langle y, y \rangle
\end{aligned}
$$
이다. 내적의 조건 (i)에 의해 $\langle y, x \rangle = \overline{p}$이다. $c = |p|^2 b^{-1}$로 두면, $\iota$가 환 준동형이므로
$$
\begin{aligned}
\overline{t} p &= \overline{p} p\, \iota(b^{-1}) \\
&= \iota(|p|^2 b^{-1}) = \iota(c), \\
t \overline{p} &= p \overline{p}\, \iota(b^{-1}) = \iota(c), \\
t \overline{t}\, \iota(b) &= p \overline{p}\, \iota(b^{-1} b^{-1} b) = \iota(c)
\end{aligned}
$$
이다((K2), (K8)로 $b^{-1} b^{-1} b = b^{-1}$). 따라서 $\langle x - ty, x - ty \rangle = \iota(a) - \iota(c) - \iota(c) + \iota(c) = \iota(a - c)$이다. 왼쪽은 노름의 (2)에 의해 $\iota(\lVert x - ty \rVert^2)$이므로, $\iota$가 단사라는 것에서
$$
\lVert x - ty \rVert^2 = a - |p|^2 b^{-1}
$$
이다. 이것을 (가)라 부른다. 노름의 (1)과 순서의 (4)의 (iv)에 의해 왼쪽은 $0$ 이상이다.

**(1)의 증명.** $y = 0_V$이면 내적의 (2)에 의해 $p = 0$이므로 절댓값의 (1)에 의해 $|p| = 0$이고, 노름의 (1)에 의해 $b = 0$이다. 두 변이 모두 $0$이므로 순서의 (1)의 (iv)에 의해 부등식이 성립한다. $y \ne 0_V$이면 (가)와 순서의 (3)의 (i)에 의해 $|p|^2 b^{-1} \le a$이고, $0 < b$이므로 순서의 (6)의 (iv)에 의해 $|p|^2 = (|p|^2 b^{-1}) b \le ab$이다. $ab = \lVert x \rVert^2 \lVert y \rVert^2$이다.

**(2)의 증명.** 절댓값의 (1)과 노름의 (1), 순서의 (4)의 (iv)에 의해 $|p|$와 $\lVert x \rVert \lVert y \rVert$는 $0$ 이상이고, (K1), (K2)에 의해 $(\lVert x \rVert \lVert y \rVert)(\lVert x \rVert \lVert y \rVert) = ab$이다. (1)과 순서의 (7)의 (iii)에 의해 $|p| \le \lVert x \rVert \lVert y \rVert$이다. 절댓값의 (6)에 의해 $|\operatorname{Re} p| \le |p|$이므로 순서의 (1)의 (v)에 의해 $|\operatorname{Re} p| \le \lVert x \rVert \lVert y \rVert$이고, 실수의 절댓값의 (7)에 의해 이것은 $-\lVert x \rVert \lVert y \rVert \le \operatorname{Re} p \le \lVert x \rVert \lVert y \rVert$와 같다.

**(3)의 증명.** (i)과 (ii)가 같은 것: (ii)이면 두 변을 제곱해 (i)이고, (i)이면 두 변이 $0$ 이상이므로 순서의 (7)의 (iv)에 의해 (ii)이다.

또의 문장: 길이 $2$인 열의 합은 [[finite-sums-in-a-ring|환의 유한 합]]의 (1)에 의해 두 항의 합이다. 열 $x, y$가 일차종속이면 일차독립의 정의에 의해 $\lambda x + \mu y = 0_V$이고 $\lambda \ne 0$이거나 $\mu \ne 0$인 복소수 $\lambda$, $\mu$가 있다. $\lambda \ne 0$이면 $x = (-\lambda^{-1}\mu) y$이고, $\lambda = 0$이면 $\mu \ne 0$이고 $\mu y = 0_V$이므로 [[vector-space-over-a-field|체 위의 벡터공간]]의 (1)의 (ii)에 의해 $y = 0_V = 0x$이다. 거꾸로 $x = \alpha y$이면 $1x + (-\alpha) y = 0_V$이고 $1 \ne 0$이며, $y = \beta x$이면 $(-\beta) x + 1y = 0_V$이므로 열은 일차종속이다. 여기서 체 위의 벡터공간의 (1)의 (iii)과 정의의 (iv)를 썼다.

(iii)이면 (ii): 방금 본 것에 의해 $x = \alpha y$이거나 $y = \beta x$이다. $x = \alpha y$이면 내적의 (1)과 노름의 (2), 절댓값의 (3)에 의해 $|p| = |\alpha \langle y, y \rangle| = |\alpha|\, |\iota(b)| = |\alpha| b$이고(절댓값의 (5)와 실수의 절댓값의 (1)로 $|\iota(b)| = b$), 노름의 (3)에 의해 $\lVert x \rVert \lVert y \rVert = |\alpha| \lVert y \rVert \lVert y \rVert = |\alpha| b$이다. $y = \beta x$이면 내적의 (1)에 의해 $p = \overline{\beta} \langle x, x \rangle$이고 같은 계산과 $|\overline{\beta}| = |\beta|$(절댓값의 (2))로 $|p| = |\beta| a = \lVert x \rVert \lVert y \rVert$이다.

(i)이면 (iii): $y = 0_V$이면 일차독립의 (3)의 (i)에 의해 열 $x, y$는 일차종속이다. $y \ne 0_V$이면 (i)에서 $|p|^2 = ab$이므로 $|p|^2 b^{-1} = a$이고, (가)에 의해 $\lVert x - ty \rVert^2 = 0$이다. 노름의 (1)에 의해 $x - ty = 0_V$, 곧 $x = ty$이다. 이것이 마지막 문장이고, 앞 문단에 의해 열은 일차종속이다.

**(4)의 증명.** 표준내적의 정의에 의해 $\langle z, w \rangle = \sum_{k=1}^{n} z_k \overline{w_k}$이고, 노름의 (8)과 [[power-of-a-real-number|거듭제곱]]의 (1)에 의해 $\lVert z \rVert^2 = \sum_{k=1}^{n} |z_k|^2$, $\lVert w \rVert^2 = \sum_{k=1}^{n} |w_k|^2$이다. 이것을 (1)에 넣는다.

**(5)의 증명.** $\mathbb{C}$의 내적은 $(z, w)$에서 $z \overline{w}$이고([[standard-complex-inner-product|ℂⁿ 의 표준내적]]의 (4)), 절댓값의 (3)과 (2)에 의해 $|z \overline{w}| = |z|\, |\overline{w}| = |z|\, |w|$이며, 노름의 (8)에 의해 $\lVert z \rVert = |z|$, $\lVert w \rVert = |w|$이다. 따라서 (2)의 첫 부등식은 등식이고, (3)에 의해 열 $z, w$는 일차종속이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℂ² 에서 확인하는 부등식]
$z = (1, i)$, $w = (2, 1 + i)$이면 $\langle z, w \rangle = 1 \cdot 2 + i\,\overline{(1 + i)} = 2 + i(1 - i) = 3 + i$이고, [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $|3 + i|^2 = 9 + 1 = 10$입니다. 한편 $\lVert z \rVert^2 = 1 + 1 = 2$이고 $\lVert w \rVert^2 = 4 + 2 = 6$이므로 (1)의 오른쪽은 $12$입니다. $10 < 12$이므로 등호가 아니고, (3)에 의해 $z$, $w$는 일차독립입니다. 실제로 $w = \beta z$이면 첫 성분에서 $\beta = 2$인데 둘째 성분 $2i \ne 1 + i$입니다.
:::

:::example[실수배가 아닌 복소수배에서 성립하는 등호]
$x = (1, i) \in \mathbb{C}^2$와 $y = ix = (i, -1)$을 생각합니다. $\langle x, y \rangle = 1 \cdot \overline{i} + i \cdot \overline{(-1)} = -i - i = -2i$이므로 $|\langle x, y \rangle| = 2$이고, $\lVert x \rVert^2 = \lVert y \rVert^2 = 2$이므로 $\lVert x \rVert \lVert y \rVert = 2$입니다. 등호가 성립합니다. 그런데 $y$는 $x$의 실수배가 아닙니다. 실수 $c$에서 $y = \iota(c) x$이면 첫 성분에서 $\iota(c) = i$이어야 하는데, $i$의 허수부는 $1$이어서 실수인 복소수가 아닙니다. 등호를 주는 것은 복소수배 $y = ix$입니다.
:::

## 확인 질문

:::check[복소 내적공간에서 $\lVert x \rVert = 1$, $\lVert y \rVert = 2$이면 $\langle x, y \rangle = 1 + 2i$일 수 있는가? $\langle x, y \rangle = 2i$는?]
$|1 + 2i|^2 = 1 + 4 = 5 > 4 = \lVert x \rVert^2 \lVert y \rVert^2$이므로 (1)에 의해 $1 + 2i$일 수 없습니다. $|2i| = 2 = \lVert x \rVert \lVert y \rVert$는 (2)를 깨지 않습니다. 실제로 $y = -2ix$로 두면 노름의 (3)에 의해 $\lVert y \rVert = |-2i| \cdot 1 = 2$이고, 복소 내적의 (1)에 의해 $\langle x, y \rangle = \overline{-2i} \langle x, x \rangle = 2i$입니다. (3)에 의해 이렇게 등호가 되는 $y$는 $x$의 복소수배뿐입니다.
:::

:::check[ℂ² 의 x = (1, c) 와 y = (1, 1) 에서 |⟨x, y⟩| = ‖x‖‖y‖ 가 되는 복소수 c 는?]
(3)에 의해 등호는 정확히 열 $x, y$가 일차종속일 때입니다. $y \ne 0$이므로 그것은 $x = \alpha y$인 복소수 $\alpha$가 있을 때이거나 $y = \beta x$일 때인데, 첫 성분에서 $\alpha = 1$, $\beta = 1$이어야 하므로 두 경우 모두 $c = 1$입니다. 확인하면 $c = 1$일 때 $|\langle x, y \rangle| = 2 = \sqrt{2}\sqrt{2}$입니다. 예컨대 $c = i$이면 $|1 + i|^2 = 2 < 4$입니다.
:::

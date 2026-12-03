---
title: 가우스 정수의 노름
title_en: Norm of a Gaussian Integer
aliases: [노름, 가우스 정수의 크기, norm of a Gaussian integer, N(a + bi)]
kind: definition
field: ring-theory
msc: ["13F07", "11R11"]
level: undergrad
summary: 가우스 정수 a + bi 의 노름 N(a + bi) 를 정수 a² + b² 로 정한다. N(α) 를 ι 로 옮기면 α 와 그 켤레의 곱이고, 노름은 곱을 지키며 0 이상이고 0 에서만 0 이다. 노름이 1 인 것은 정확히 가역원 1, −1, i, −i 이고, α 의 연관원은 α, −α, iα, −iα 넷이며, 노름이 소수인 가우스 정수는 기약원이다.
requires: [divisibility, prime-number, well-ordering-principle, even-and-odd, integer-cancellation, quadratic-residue, ring, ring-basic-properties, field, polynomial-ring, divisibility-in-integral-domains, euclidean-domain, complex-field, complex-conjugate, modulus-of-complex-number, gaussian-integers]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "16.2절 Integral Domains and Fields, Example 16.12 (p.194); 18.2절 Factorization in Integral Domains, Example 18.10 (p.229)과 Euclidean Domains 소절의 Example 18.20 (p.231); 18.4절 Exercises, 연습문제 1, 2 (p.235), 15 (p.236); Appendix B, 18.4.1 의 Hint (p.330), 18.4.2 와 18.4.15 의 Hint (p.331)"
    checked: original
    note: "출처는 가우스 정수의 '노름'이라는 이름과 기호 N 을 쓰지 않는다. Example 18.20(p.231)은 ν(a + bi) = a² + b² 를 유클리드 함수로 두고 ν(zw) = |zw|² = |z|²|w|² = ν(z)ν(w) 라고 적으며, 이 항목의 N(α) 는 그 ν 와 같은 함수를 0 에서도 정한 것이다. 이 항목의 (1)의 N(α) = |α|² 과 (2)의 첫 등식이 이 계산이고, 이 항목은 (2)를 정수의 등식으로 직접 증명한다. Example 16.12(p.194)는 α = a + bi 가 가역원이면 켤레 ᾱ 도 가역원이고 αβ = 1, β = c + di 에서 1 = αβᾱβ̄ = (a² + b²)(c² + d²) 이므로 a² + b² 가 1 이거나 −1 이어야 하고, 따라서 가역원이 ±1, ±i 라고 적는다(PDF 그림으로 대조했다). a² + b² 는 0 이상이므로 −1 은 될 수 없다. 출처는 이어서 'hence, the Gaussian integers are not a field' 라고 적는다. 이 항목의 (4)는 같은 결론을 같은 길(노름이 곱을 지킨다는 것)로 보이고, 노름이 1 인 가우스 정수가 정확히 ±1, ±i 라는 것도 진술한다. Example 18.10(p.229)은 Z[√3 i] 에서 ν(z) = |z|² = a² + 3b² 로 두고 ν(z) ≥ 0 이고 'with equality when z = 0' 이라는 것, ν(zw) = ν(z)ν(w), ν(z) = 1 이면 가역원이라는 것을 적은 뒤, 노름이 2 인 원소가 없다는 것으로 2 가 기약원임을 보인다. 이 항목의 (2), (3), (4)와 반례 '노름이 $9$인 기약원 $\\iota(3)$'은 같은 발상을 ℤ[i] 에서 한 것이다. 출처 18.4절 연습문제 1(p.235)은 Z[√3 i] 에서 a² + 3b² = 1 이면 가역원임을 보이고 가역원이 1, −1 뿐임을 보이라고 하며, (4)와 같은 발상이다. 그 Hint(p.330)는 a² + 3b² = 1 의 정수해가 a = ±1, b = 0 뿐이라고 적는다. 연습문제 15(p.236)는 유클리드 정역에서 연관원 a, b 이면 ν(a) = ν(b) 임을 보이라 하고 Hint(p.331)는 a = ub 에서 두 부등식으로 보이며, (5)의 마지막 문장은 그것을 ℤ[i] 의 N 에서 진술한 것이다. 반례 '노름이 같은 $2 + i$와 $2 - i$' 는 그 역이 성립하지 않는 예이고, 두 원소는 18.4.2 의 Hint 의 5 = −i(1 + 2i)(2 + i) 에 (1 + 2i = i(2 − i) 로) 함께 들어 있다. 연습문제 2(p.235)는 ℤ[i] 에서 5, 1 + 3i, 6 + 8i, 2 를 기약원의 곱으로 나타내라고 하며, (d) 2 에 대한 답의 한 꼴이 (7)의 ι(2) = −i(1 + i)² 이다. 같은 연습문제의 Hint(p.331)는 5 = −i(1 + 2i)(2 + i) 라고 적고, 확인 질문 '노름이 $5$인 가우스 정수는 몇 개인가?'는 같은 원소 1 + 2i, 2 + i 를 노름으로 찾는다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 ℤ[i] 가 체가 아니라는 출처 문장(L9699)을 원문으로 확인하고 노름 진술을 따졌다."
added: 2026-12-03
---

:::statement
가우스 정수와 $\mathbb{Z}[i]$, 정수 $n$을 옮긴 $\iota(n)$은 [[gaussian-integers|가우스 정수]]의 것이고, 켤레복소수 $\overline{z}$는 [[complex-conjugate|켤레복소수]], 복소수의 절댓값 $|z|$는 [[modulus-of-complex-number|복소수의 절댓값]]의 것이다. 가역원과 $\mathbb{Z}[i]^{\times}$, 체는 [[field|가역원과 체]]의 것이고, 나누어떨어짐 $\alpha \mid \beta$는 [[polynomial-ring|다항식환]]의 (6)의 것이며, 연관원과 기약원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이다.

**노름.** 가우스 정수 $\alpha$에 대하여, [[gaussian-integers|가우스 정수]]의 (3)에 의해 $\alpha = a + bi$인 정수의 쌍 $(a, b)$가 하나 정해진다. 정수
$$
N(\alpha) = a^2 + b^2
$$
을 $\alpha$의 **노름**(norm)이라 한다. 기호 $N$은 늘 인수와 함께 $N(\alpha)$로 쓴다. 이 노름은 정수이고, 내적이 정하는 노름 $\lVert x \rVert$와는 다른 것이다.

다음이 성립한다. 아래에서 $\alpha$, $\beta$는 가우스 정수이고 $a$, $b$, $c$, $d$, $n$은 정수이다.

1. (켤레와 절댓값) $\iota(N(\alpha)) = \alpha \overline{\alpha}$이다. 또 $N(\alpha) = |\alpha|^2$이다(왼쪽의 정수를 실수로 본다).
2. (곱) 정수의 등식
   $$
   \begin{aligned}
   &(a^2 + b^2)(c^2 + d^2) \\
   &\quad = (ac - bd)^2 + (ad + bc)^2
   \end{aligned}
   $$
   이 성립한다. 따라서 $N(\alpha\beta) = N(\alpha) N(\beta)$이다. 또 $N(\overline{\alpha}) = N(\alpha)$, $N(\iota(n)) = n^2$, $N(i) = 1$이다. $\mathbb{Z}[i]$에서 $\alpha \mid \beta$이면 $\mathbb{Z}$에서 $N(\alpha) \mid N(\beta)$이다.
3. (부호와 $0$) $N(\alpha) \ge 0$이다. $N(\alpha) = 0$인 것은 정확히 $\alpha = 0$일 때이다. 따라서 $\alpha \ne 0$이면 $N(\alpha) \ge 1$이다.
4. (가역원) 다음 세 조건은 서로 동치이다: $\alpha$가 $\mathbb{Z}[i]$의 가역원이다, $N(\alpha) = 1$이다, $\alpha$는 $1$, $-1$, $i$, $-i$ 가운데 하나이다. 곧 $\mathbb{Z}[i]^{\times} = \{1, -1, i, -i\}$이고, $1^{-1} = 1$, $(-1)^{-1} = -1$, $i^{-1} = -i$, $(-i)^{-1} = i$이다. 특히 $\mathbb{Z}[i]$는 체가 아니다.
5. (연관원) $\alpha = a + bi$와 연관원인 가우스 정수는 정확히
   $$
   \begin{aligned}
   \alpha &= a + bi, \\
   -\alpha &= (-a) + (-b)i, \\
   i\alpha &= (-b) + ai, \\
   -i\alpha &= b + (-a)i
   \end{aligned}
   $$
   이다. $\alpha$와 $\beta$가 연관원이면 $N(\alpha) = N(\beta)$이다.
6. (노름이 소수인 원소) $N(\alpha)$가 [[prime-number|소수]]이면 $\alpha$는 $\mathbb{Z}[i]$의 기약원이다.
7. (노름이 $2$인 원소) $N(\alpha) = 2$인 가우스 정수 $\alpha$는 정확히 $1 + i$, $1 - i$, $-1 + i$, $-1 - i$의 넷이다. 넷은 모두 $1 + i$의 연관원이고 기약원이다. 또 $\iota(2) = (1 + i)(1 - i) = -i(1 + i)^2$이다.
:::

:::english
Gaussian integers, $\mathbb{Z}[i]$ and $\iota(n)$ for an integer $n$ are those of the entry on Gaussian integers; the complex conjugate $\overline{z}$ is that of the entry on complex conjugates, and the modulus $|z|$ of a complex number is that of the entry on the modulus of complex numbers. Units, $\mathbb{Z}[i]^{\times}$ and fields are those of the entry on units and fields; divisibility $\alpha \mid \beta$ is that of item (6) of the entry on polynomial rings; associates and irreducible elements are those of the entry on divisibility in integral domains.

**Norm.** For a Gaussian integer $\alpha$, item (3) of the entry on Gaussian integers determines one pair of integers $(a, b)$ with $\alpha = a + bi$. The integer
$$
N(\alpha) = a^2 + b^2
$$
is called the **norm** of $\alpha$. The symbol $N$ is always written with its argument, as $N(\alpha)$. This norm is an integer and is different from the norm $\lVert x \rVert$ determined by an inner product.

The following hold. Below, $\alpha$, $\beta$ are Gaussian integers and $a$, $b$, $c$, $d$, $n$ are integers.

1. (Conjugate and modulus) $\iota(N(\alpha)) = \alpha \overline{\alpha}$. Also $N(\alpha) = |\alpha|^2$ (regarding the integer on the left as a real number).
2. (Products) The identity of integers
   $$
   \begin{aligned}
   &(a^2 + b^2)(c^2 + d^2) \\
   &\quad = (ac - bd)^2 + (ad + bc)^2
   \end{aligned}
   $$
   holds. Hence $N(\alpha\beta) = N(\alpha) N(\beta)$. Also $N(\overline{\alpha}) = N(\alpha)$, $N(\iota(n)) = n^2$ and $N(i) = 1$. If $\alpha \mid \beta$ in $\mathbb{Z}[i]$, then $N(\alpha) \mid N(\beta)$ in $\mathbb{Z}$.
3. (Sign and zero) $N(\alpha) \ge 0$. $N(\alpha) = 0$ if and only if $\alpha = 0$. Hence if $\alpha \ne 0$, then $N(\alpha) \ge 1$.
4. (Units) The following three conditions are equivalent: $\alpha$ is a unit of $\mathbb{Z}[i]$; $N(\alpha) = 1$; $\alpha$ is one of $1$, $-1$, $i$, $-i$. That is, $\mathbb{Z}[i]^{\times} = \{1, -1, i, -i\}$, and $1^{-1} = 1$, $(-1)^{-1} = -1$, $i^{-1} = -i$, $(-i)^{-1} = i$. In particular, $\mathbb{Z}[i]$ is not a field.
5. (Associates) The Gaussian integers associate to $\alpha = a + bi$ are exactly
   $$
   \begin{aligned}
   \alpha &= a + bi, \\
   -\alpha &= (-a) + (-b)i, \\
   i\alpha &= (-b) + ai, \\
   -i\alpha &= b + (-a)i.
   \end{aligned}
   $$
   If $\alpha$ and $\beta$ are associates, then $N(\alpha) = N(\beta)$.
6. (Elements of prime norm) If $N(\alpha)$ is a prime, then $\alpha$ is an irreducible element of $\mathbb{Z}[i]$.
7. (Elements of norm $2$) The Gaussian integers $\alpha$ with $N(\alpha) = 2$ are exactly the four elements $1 + i$, $1 - i$, $-1 + i$, $-1 - i$. All four are associates of $1 + i$ and irreducible. Also $\iota(2) = (1 + i)(1 - i) = -i(1 + i)^2$.
:::

## 직관

정수에서는 크기를 절댓값이나 제곱으로 재고, 곱하면 크기도 곱해집니다. 가우스 정수의 크기는 원점에서의 거리 $|\alpha|$로 잴 수 있지만 그 값은 정수가 아닐 수 있습니다. 그래서 그 제곱인 $N(\alpha) = a^2 + b^2$, 곧 바둑판의 교차점 $(a, b)$에서 원점까지 거리의 제곱을 씁니다. 이 수는 늘 정수이고 (1)에 의해 $\alpha\overline{\alpha}$를 옮긴 것이어서, 곱하면 노름도 곱해집니다((2)).

노름의 쓸모는 가우스 정수에 관한 물음을 정수에 관한 물음으로 바꾸는 데 있습니다. $\alpha$가 $\beta$를 나누면 $N(\alpha)$가 $N(\beta)$를 나누므로, 노름이 맞지 않으면 나누어떨어지지 않는다는 것을 정수만 보고 알 수 있습니다. $\alpha$가 가역원이면 그 노름은 $1$을 나누는 $0$ 이상인 정수, 곧 $1$이고, 노름이 $1$인 교차점은 원점에서 한 칸 떨어진 네 점 $\pm 1$, $\pm i$뿐입니다((4)).

(6)도 같은 생각입니다. $\alpha = \beta\gamma$로 쪼개면 노름이 $N(\beta)N(\gamma)$로 쪼개지는데, 노름이 소수이면 한쪽 노름은 $1$이어야 하고 그쪽은 가역원입니다. 다만 노름은 연관원을 가르지 못하고((5)), 노름이 같은 두 원소가 연관원이 아닐 수도 있으며(아래 첫 반례), 노름이 소수가 아닌 기약원도 있습니다(아래 둘째 반례).

## 증명

:::idea
(1)은 켤레복소수와 절댓값의 진술에서 바로 나온다. (2)는 정수의 등식을 전개해 보이고 (1)의 곱셈 공식과 맞춘다. (3), (4)는 정수의 제곱이 $0$이거나 $1$ 이상이라는 것으로 따진다. (5)는 (4)의 네 가역원을 곱한 것이고, (6)은 노름의 곱을 소수의 약수로 가른다.
:::

:::hint
(4)에서 $\alpha\beta = 1$이면 (2)에 의해 $N(\alpha)N(\beta) = N(1) = 1$입니다. $N(\alpha)$는 $1$의 양의 약수가 됩니다.
:::

:::hint
(6)에서 $\alpha = \beta\gamma$이면 $N(\beta)$는 소수 $N(\alpha)$의 양의 약수입니다. $N(\beta) = N(\alpha)$인 경우에 $N(\gamma)$가 무엇이어야 하는지 보세요.
:::

:::proof
**쓰는 사실.** 정수의 순서는 [[prime-number|소수]]의 (Z1)–(Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z8), (L1), (L2)를 쓰고, 정수의 계산 법칙은 정렬 원리의 진술에서 받아들인 것을, 정수끼리의 합·곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 것을 쓴다. [[euclidean-domain|유클리드 정역]]의 (2)에 의해 $0$이 아닌 정수 $n$은 $n^2 \ge 1$이다. 이것과 $0^2 = 0$에서, 모든 정수 $n$은 $n^2 \ge 0$이다((Z8)과 (Z6)). "가우스 정수의 ($k$)"는 [[gaussian-integers|가우스 정수]]의 ($k$)이다. $\alpha = a + bi$, $\beta = c + di$로 둔다.

**1.** [[complex-field|복소수체]]의 (4)에 의해 $\operatorname{Re} \alpha = a$, $\operatorname{Im} \alpha = b$이다. [[complex-conjugate|켤레복소수]]의 (5)에 의해 $\alpha\overline{\alpha}$는 실수 $a^2 + b^2$을 $\iota$로 옮긴 것이고, 가우스 정수의 진술 앞머리에 적은 대로 실수의 덧셈과 곱셈을 $\mathbb{Z}$로 제한한 것이 정수의 덧셈과 곱셈이므로 그 실수는 정수 $N(\alpha)$이고 $\alpha\overline{\alpha} = \iota(N(\alpha))$이다. [[modulus-of-complex-number|복소수의 절댓값]]의 (1)에 의해 $|\alpha|^2 = a^2 + b^2 = N(\alpha)$이다.

**2.** 정수의 계산으로
$$
\begin{aligned}
&(ac - bd)^2 + (ad + bc)^2 \\
&\quad = (a^2c^2 - 2abcd + b^2d^2) \\
&\qquad + (a^2d^2 + 2abcd + b^2c^2) \\
&\quad = a^2c^2 + a^2d^2 \\
&\qquad + b^2c^2 + b^2d^2 \\
&\quad = (a^2 + b^2)(c^2 + d^2)
\end{aligned}
$$
이다. 가우스 정수의 (1)에 의해 $\alpha\beta = (ac - bd) + (ad + bc)i$이므로 노름의 정의에 의해 $N(\alpha\beta) = (ac - bd)^2 + (ad + bc)^2 = N(\alpha)N(\beta)$이다. 가우스 정수의 (4)에 의해 $\overline{\alpha} = a + (-b)i$이므로 $N(\overline{\alpha}) = a^2 + (-b)^2 = a^2 + b^2 = N(\alpha)$이다. 가우스 정수의 (5)에 의해 $\iota(n) = n + 0i$이므로 $N(\iota(n)) = n^2 + 0^2 = n^2$이다. [[complex-field|복소수체]]의 (4)에 의해 $i = 0 + 1i$이므로 $N(i) = 0^2 + 1^2 = 1$이다. $\alpha \mid \beta$이면 $\beta = \alpha\gamma$인 $\gamma \in \mathbb{Z}[i]$가 있고, $N(\beta) = N(\alpha)N(\gamma)$에서 $N(\gamma)$는 정수이므로 $\mathbb{Z}$에서 $N(\alpha) \mid N(\beta)$이다.

**3.** $a^2 \ge 0$, $b^2 \ge 0$이므로 (Z7)을 두 번 쓰고 (Z6)을 쓰면 $N(\alpha) = a^2 + b^2 \ge 0 + 0 = 0$이다. $\alpha = 0$이면 가우스 정수의 (2)의 증명대로 $0 = 0 + 0i$이고 가우스 정수의 (3)에 의해 $a = b = 0$이므로 $N(\alpha) = 0$이다. 거꾸로 $\alpha \ne 0$이라 하자. 가우스 정수의 (3)에 의해 $a \ne 0$이거나 $b \ne 0$이다. $a \ne 0$이면 $a^2 \ge 1$이고 $b^2 \ge 0$이므로 (Z7)과 (Z6)에 의해 $N(\alpha) = a^2 + b^2 \ge 1 + 0 = 1$이고, $b \ne 0$이면 같은 방법으로 $N(\alpha) \ge 1$이다. (Z8)과 (Z6)에 의해 $N(\alpha) > 0$이므로 $N(\alpha) \ne 0$이다.

**4.** *가역원이면 노름이 $1$이다.* $\alpha\beta = 1$인 $\beta \in \mathbb{Z}[i]$가 있다고 하자. (2)에 의해 $N(\alpha)N(\beta) = N(1) = N(\iota(1)) = 1$이다. $N(\alpha) = 0$이면 $0 \cdot N(\beta) = 0 \ne 1$이므로((L3)) $N(\alpha) \ne 0$이고, (3)에 의해 $N(\alpha) \ge 1$이다. 따라서 $N(\alpha)$는 $1$의 양의 약수이고, [[prime-number|소수]]의 진술에 의해 $N(\alpha) \le 1$이다. (L2)에 의해 $N(\alpha) = 1$이다.

*노름이 $1$이면 $\pm 1$, $\pm i$이다.* $a^2 + b^2 = 1$이라 하자. $a \ne 0$이고 $b \ne 0$이면 $a^2 \ge 1$, $b^2 \ge 1$이므로 $a^2 + b^2 \ge 2$가 되어 (L1)과 어긋난다($1 < 2$). 따라서 $a = 0$이거나 $b = 0$이다. $b = 0$이면 $a \cdot a = 1$이므로 $a$는 환 $\mathbb{Z}$의 가역원이고, [[field|가역원과 체]]의 (2)의 (i)에 의해 $a = 1$이거나 $a = -1$이다. 이때 $\alpha = 1 + 0i = 1$이거나 $\alpha = (-1) + 0i = -1$이다. $a = 0$이면 같은 방법으로 $b = 1$이거나 $b = -1$이고, $\alpha = 0 + 1i = i$이거나 $\alpha = 0 + (-1)i = -i$이다([[complex-field|복소수체]]의 (4)).

*$\pm 1$, $\pm i$는 가역원이다.* $1 \cdot 1 = 1$이고 [[ring-basic-properties|환의 기본 성질]]의 (6)에 의해 $(-1)(-1) = 1$이다. [[complex-field|복소수체]]의 (5)에 의해 $ii = -1$이므로, 환의 기본 성질의 (2)와 [[ring|환]]의 덧셈의 역원의 성질에 의해 $i(-i) = -(ii) = -(-1) = 1$이고 $(-i)i = -(ii) = 1$이다. 따라서 넷은 가역원이고 역원은 진술에 적은 대로이다. $\mathbb{Z}[i]$는 가환환이므로 [[field|가역원과 체]]의 가역원의 정의에서 한쪽 곱만 보면 된다.

세 조건이 동치이므로 $\mathbb{Z}[i]^{\times} = \{1, -1, i, -i\}$이다. $\iota(2) \ne 0$이고 $N(\iota(2)) = 4 \ne 1$이므로 $\iota(2)$는 $0$이 아닌데 가역원이 아니고, $\mathbb{Z}[i]$는 체가 아니다.

**5.** 연관원의 정의에 의해 $\beta$가 $\alpha$와 연관원인 것은 정확히 $\beta = u\alpha$인 $u \in \mathbb{Z}[i]^{\times}$가 있을 때이고, (4)에 의해 $u$는 $1$, $-1$, $i$, $-i$ 가운데 하나이다. 가우스 정수의 (1)의 곱셈 공식으로 $(-1 + 0i)(a + bi) = (-a) + (-b)i$, $(0 + 1i)(a + bi) = (-b) + ai$, $(0 + (-1)i)(a + bi) = b + (-a)i$이다. $\beta = u\alpha$이면 (2)와 (4)에 의해 $N(\beta) = N(u)N(\alpha) = N(\alpha)$이다.

**6.** $p = N(\alpha)$가 소수라 하자. $p \ne 0$이므로 (3)에 의해 $\alpha \ne 0$이고, $p \ne 1$이므로 (4)에 의해 $\alpha \notin \mathbb{Z}[i]^{\times}$이다. $\alpha = \beta\gamma$인 $\beta, \gamma \in \mathbb{Z}[i]$를 잡자. (2)에 의해 $p = N(\beta)N(\gamma)$이다. $N(\beta) = 0$이면 $p = 0$이 되므로 $N(\beta) \ne 0$이고, (3)에 의해 $N(\beta) \ge 1$이다. 따라서 $N(\beta)$는 $p$의 양의 약수이고, 소수의 정의에 의해 $N(\beta) = 1$이거나 $N(\beta) = p$이다. $N(\beta) = 1$이면 (4)에 의해 $\beta$는 가역원이다. $N(\beta) = p$이면 $p \cdot 1 = p = p N(\gamma)$이고 $p \ne 0$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 $N(\gamma) = 1$이며, (4)에 의해 $\gamma$는 가역원이다. 따라서 $\alpha$는 기약원이다.

**7.** $a^2 + b^2 = 2$라 하자. $a = 0$이면 $b^2 = 2$이다. $b = 0$이면 $b^2 = 0$이고, $b \ne 0$이면 $b \in \{1, -1\}$일 때 $b^2 = 1$, 그 밖에는 $b \ge 2$이거나 $b \le -2$이다((Z1)). $b \ge 2$이면 (Z3)을 두 번 써서 $b^2 \ge 2b \ge 4$이고, $b \le -2$이면 $-b \ge 2$이므로 같은 방법으로 $b^2 = (-b)^2 \ge 4$이다. 어느 쪽도 $2$가 아니므로 $a \ne 0$이고, 같은 방법으로 $b \ne 0$이다. 그러면 $a^2 \ge 1$, $b^2 \ge 1$이고, $a^2 \ge 2$이면 $a^2 + b^2 \ge 3$이 되므로 $a^2 = 1$이고 같은 방법으로 $b^2 = 1$이다. $a^2 = 1$이면 $a \cdot a = 1$이므로 [[field|가역원과 체]]의 (2)의 (i)에 의해 $a \in \{1, -1\}$이고, $b$도 같다. 거꾸로 이 네 원소의 노름은 $1 + 1 = 2$이다. (5)에 의해 $1 + i$의 연관원은 $1 + i$, $(-1) + (-1)i$, $(-1) + 1i$, $1 + (-1)i$이고 이것이 바로 넷이다. $2$는 소수이므로 (6)에 의해 넷은 기약원이다. 가우스 정수의 (1)로 $(1 + i)(1 - i) = (1 + 1) + (-1 + 1)i = 2 + 0i = \iota(2)$이고, $(1 + i)^2 = (1 - 1) + (1 + 1)i = 2i$이므로 $-i(1 + i)^2 = -i \cdot 2i = -(2(ii)) = 2$이다([[complex-field|복소수체]]의 (5)). $\blacksquare$
:::

## 예시와 반례

:::example[$(2 + 5i)(1 - 3i)$의 노름]
$N(2 + 5i) = 4 + 25 = 29$이고 $N(1 - 3i) = 1 + 9 = 10$입니다. 곱은 [[gaussian-integers|가우스 정수]]의 (1)로 $(2 + 5i)(1 - 3i) = (2 + 15) + (-6 + 5)i = 17 - i$이고, $N(17 - i) = 289 + 1 = 290 = 29 \cdot 10$입니다. (2)의 등식에 $a = 2$, $b = 5$, $c = 1$, $d = -3$을 넣은 $(4 + 25)(1 + 9) = 17^2 + (-1)^2$과 같은 계산입니다.

$29 = 2 \cdot 14 + 1 = 3 \cdot 9 + 2 = 5 \cdot 5 + 4$이고 $4 \cdot 7 = 28$이므로 $29 = 4 \cdot 7 + 1$이며 $6^2 = 36 > 29$입니다. $2 \le a \le 5$인 $a$마다 $29$를 $a$로 나눈 나머지가 $0$이 아니므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $29$는 소수입니다. (6)에 의해 $2 + 5i$는 $\mathbb{Z}[i]$의 기약원입니다.
:::

:::counterexample[노름이 같은 $2 + i$와 $2 - i$]
$N(2 + i) = 5 = N(2 - i)$입니다. (5)에 의해 $2 + i$의 연관원은 $2 + i$, $-2 - i$, $-1 + 2i$, $1 - 2i$의 넷이고, [[gaussian-integers|가우스 정수]]의 (3)에 의해 $2 - i$는 이 가운데 어느 것과도 같지 않습니다. 그러므로 노름이 같아도 연관원이 아닐 수 있고, (5)의 둘째 문장의 거꾸로는 성립하지 않습니다.
:::

:::counterexample[노름이 $9$인 기약원 $\iota(3)$]
$N(\iota(3)) = 9$는 소수가 아니지만 $\iota(3)$은 기약원입니다. $\iota(3) \ne 0$이고 노름이 $1$이 아니므로 가역원도 아닙니다. $\iota(3) = \beta\gamma$이고 둘 다 가역원이 아니라 합시다. $N(\beta)N(\gamma) = 9$이고 (3), (4)에 의해 $N(\beta) \ge 2$, $N(\gamma) \ge 2$입니다. $N(\beta)$는 $9$의 양의 약수이므로 $1$, $3$, $9$ 가운데 하나이고, $N(\beta) = 9$이면 $N(\gamma) = 1$이 되므로 $N(\beta) = 3$입니다. 그런데 $\beta = c + di$에서 $c^2 + d^2 = 3$이 되려면 $c^2 \le 3$, $d^2 \le 3$이어야 하고, $c$, $d$는 $-1$, $0$, $1$ 가운데 있어야 하므로($|c| \ge 2$이면 $c^2 \ge 4$) $c^2 + d^2 \le 2$입니다. 그런 $\beta$는 없으므로 $\iota(3)$은 기약원입니다. (6)의 거꾸로는 성립하지 않습니다.
:::

## 확인 질문

:::check[$\mathbb{Z}[i]$에서 $2 + 2i$는 $3 + 4i$를 나누는가?]
나누지 않습니다. $N(2 + 2i) = 8$이고 $N(3 + 4i) = 25$입니다. $2 + 2i \mid 3 + 4i$라면 (2)에 의해 $8 \mid 25$이어야 하는데, $25 = 3 \cdot 8 + 1$이고 $0 < 1 < 8$이므로 [[quadratic-residue|이차잉여]]의 (8)의 (i)에 의해 $8 \nmid 25$입니다.
:::

:::check[노름이 $5$인 가우스 정수는 몇 개인가?]
여덟 개입니다. $a^2 + b^2 = 5$에서 $a^2$과 $b^2$은 $0$, $1$, $4$ 가운데 있어야 하고($3^2 = 9 > 5$), 합이 $5$가 되는 것은 $\{a^2, b^2\} = \{1, 4\}$뿐입니다. 그래서 $\pm 1 \pm 2i$의 넷과 $\pm 2 \pm i$의 넷입니다. (5)에 의해 $1 + 2i$의 연관원은 $1 + 2i$, $-1 - 2i$, $-2 + i$, $2 - i$이고, $1 - 2i$의 연관원은 $1 - 2i$, $-1 + 2i$, $2 + i$, $-2 - i$이므로 여덟 개는 연관원끼리 두 묶음으로 나뉩니다.
:::

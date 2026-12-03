---
title: 가우스 정수
title_en: Gaussian Integers
aliases: [가우스 정수환, "Z[i]", "ℤ[i]", Gaussian integers]
kind: definition
field: ring-theory
msc: ["13F07", "11R11"]
level: undergrad
summary: 실수부와 허수부가 모두 정수인 복소수 a + bi 를 가우스 정수라 하고 그 전체를 ℤ[i] 로 쓴다. ℤ[i] 는 1 을 포함하는 ℂ 의 부분환이고 정역이며, 가우스 정수는 정수의 쌍으로 하나뿐인 방법으로 쓰이고 켤레를 취해도 가우스 정수이다. 정수 n 을 ι(n) 으로 옮기는 함수는 단사인 환 준동형이고, ι(m) 이 a + bi 를 나누는 것은 정확히 m 이 a 와 b 를 모두 나눌 때이다.
requires: [divisibility, prime-number, well-ordering-principle, even-and-odd, quadratic-residue, ring, ring-basic-properties, ring-examples, subring, integral-domain, field, ring-homomorphism, polynomial-ring, divisibility-in-integral-domains, complex-number, complex-field, complex-conjugate]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "16.2절 Integral Domains and Fields, Example 16.12 (p.194); 16.7절 Exercises, 연습문제 1 (g) (p.204), 연습문제 11 (p.205); 18.2절 Factorization in Integral Domains, Euclidean Domains 소절의 Example 18.20 첫머리 (p.231); 4.2절 Multiplicative Group of Complex Numbers, Example 4.16 (p.49); 4.5절 Exercises, 연습문제 15 (p.56); 18.4절 Exercises, 연습문제 4 (p.235)와 Appendix B, 18.4.4 의 Hint (p.331)"
    checked: original
    note: "출처 Example 16.12(p.194)는 'If i² = −1' 이라 두고 Z[i] = {m + ni : m, n ∈ Z} 를 Gaussian integers 라 하며, 덧셈과 곱셈에 닫혀 있으므로 복소수의 부분환이라는 것이 'easily seen' 이라고 적는다. 정역이라는 것은 연습문제로 남기고, 그것이 연습문제 11(p.205)이다. 연습문제 1 (g)(p.204)는 Z[i] 가 보통의 연산으로 환인지, 체인지를 묻는다. 출처는 Z ⊆ C 로 보고 정수 m 을 그대로 복소수로 쓰지만, 이 항목은 복소수체의 약속대로 정수 a 를 ι(a) 로 옮겨 a + bi = ι(a) + ι(b)i 로 정의하고 Z ⊆ C 라고 쓰지 않는다. 출처는 부분환임을 덧셈과 곱셈에 닫혀 있다는 것으로만 말하는데, 이 항목의 (2)는 부분환의 판정법((2), 공집합이 아니고 뺄셈과 곱셈에 닫혀 있다)으로 보이고 정역임은 정역의 부분환이라는 것으로 보인다. (1)의 덧셈과 곱셈 공식은 출처 4.2절(p.49)의 (a + bi) + (c + di) = (a + c) + (b + d)i, (a + bi)(c + di) = (ac − bd) + (ad + bc)i 와 같은 식이다. 출처 18.4절 연습문제 4(p.235)는 체의 부분환으로 1 을 포함하는 것이 정역인지 묻고 Hint(p.331)는 True 라고 답하며, (2)의 정역임의 증명(정역의 부분환은 정역)과 같은 발상이다. (3), (5), (6)은 출처에 명제로 적혀 있지 않은 것을 이 사이트가 진술하고 증명했다. (4)는 출처 Example 16.12 가 'Then ᾱ = a − bi is also a unit' 라고 쓸 때 ᾱ 가 ℤ[i] 의 원소라는 것을 명제로 적지 않고 쓰는 사실이다. (6)은 이 단원 뒤 항목들이 정수의 나누어떨어짐을 가우스 정수의 나누어떨어짐과 오가는 데 쓴다. 예시 '$(3 - 2i)(1 + 4i)$의 계산'은 출처 Example 4.16(p.49)이 (2 + 3i)(1 − 2i) = 8 − i 를, 연습문제 15 (c)(p.56)가 (5 − 4i)(7 + 2i) 를 계산하게 하는 것과 같은 발상(정수 계수 복소수의 곱을 곱셈 공식으로 계산하기)이다. Example 18.20 첫머리(p.231)는 Example 16.12 를 가리켜 Z[i] = {a + bi : a, b ∈ Z} 를 다시 적는다. 반례 '$\\mathbb{C}$에서는 가역원이지만 $\\mathbb{Z}[i]$에서는 아닌 $\\iota(2)$' 의 결론(ℤ[i] 는 체가 아니다)은 출처 Example 16.12 의 'hence, the Gaussian integers are not a field' 와 같은 결론이고, 출처 연습문제 1 (g) 가 묻는 '체인가' 의 답이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 ℤ[i] 가 체가 아니라는 출처 문장(L9699)을 원문으로 확인하고 노름 진술을 따졌다."
added: 2026-12-03
---

:::statement
복소수, 허수단위 $i$, $\operatorname{Re}$, $\operatorname{Im}$은 [[complex-number|복소수]]의 것이고, 체 $\mathbb{C}$의 연산과 표기, 함수 $\iota : \mathbb{R} \to \mathbb{C}$, 실수를 복소수 자리에 쓰는 약속, $a + bi$ 꼴은 [[complex-field|복소수체]]의 것이며, 켤레복소수 $\overline{z}$는 [[complex-conjugate|켤레복소수]]의 것이다. [[subring|부분환]]의 (4)에 의해 $\mathbb{Z}$는 환 $\mathbb{R}$의 부분환이고, 실수의 덧셈과 곱셈을 $\mathbb{Z}$로 제한한 연산은 정수의 덧셈과 곱셈이다. 부분환, 정역, 가역원, 체, 환 준동형은 [[subring|부분환]], [[integral-domain|영인자와 정역]], [[field|가역원과 체]], [[ring-homomorphism|환 준동형]]의 뜻이고, 단위원을 갖는 가환환에서의 나누어떨어짐 $\alpha \mid \beta$, $\alpha \nmid \beta$는 [[polynomial-ring|다항식환]]의 (6)의 것이다.

**가우스 정수.** 복소수의 집합
$$
\mathbb{Z}[i] = \{a + bi : a, b \in \mathbb{Z}\}
$$
의 원소를 **가우스 정수**(Gaussian integer)라 한다. 여기서 정수 $a$, $b$에 대한 $a + bi$는 [[complex-field|복소수체]]의 (4)대로 복소수 $\iota(a) + \iota(b) i$, 곧 $(a, b)$이다. $\mathbb{Z} \subseteq \mathbb{C}$가 아니므로 $\mathbb{Z}[i]$는 다항식환과 체 강의의 $F[\alpha]$(체 $F$의 원소를 계수로 하는 값의 집합)와 꼴만 같은 기호이고, 이 정의가 그 뜻이다. 정수 $n$을 가우스 정수로 쓸 때는 $\iota(n)$으로 적는다.

다음이 성립한다. 아래에서 $a$, $b$, $c$, $d$, $m$, $n$은 정수이다.

1. (연산) 다음이 성립한다. 오른쪽의 계수는 정수의 계산이다.
   $$
   \begin{aligned}
   &(a + bi) + (c + di) \\
   &\quad = (a + c) + (b + d)i, \\
   &(a + bi) - (c + di) \\
   &\quad = (a - c) + (b - d)i, \\
   &(a + bi)(c + di) \\
   &\quad = (ac - bd) + (ad + bc)i.
   \end{aligned}
   $$
2. (정역) $\mathbb{Z}[i]$는 $0$, $1$, $i$를 원소로 갖는 $\mathbb{C}$의 부분환이다. $\mathbb{C}$의 덧셈과 곱셈을 $\mathbb{Z}[i]$로 제한한 연산으로 $\mathbb{Z}[i]$는 단위원 $1$을 갖는 가환환이고 정역이다. 이후 $\mathbb{Z}[i]$는 늘 이 정역이다.
3. (표현이 하나뿐) $a + bi = c + di$인 것은 정확히 $a = c$이고 $b = d$일 때이다. 따라서 가우스 정수 $\alpha$마다 $\alpha = a + bi$인 정수의 쌍 $(a, b)$가 정확히 하나 있고, 그 $a$, $b$는 $\operatorname{Re} \alpha$, $\operatorname{Im} \alpha$이다. 복소수 $z$가 가우스 정수인 것은 정확히 $\operatorname{Re} z$와 $\operatorname{Im} z$가 모두 정수일 때이다.
4. (켤레) $\overline{a + bi} = a + (-b)i$이다. 따라서 $\alpha \in \mathbb{Z}[i]$이면 $\overline{\alpha} \in \mathbb{Z}[i]$이다.
5. (정수를 옮기기) $\iota(n) = n + 0i \in \mathbb{Z}[i]$이다. 각 정수 $n$에 $\iota(n)$을 대응시키는 함수 $\mathbb{Z} \to \mathbb{Z}[i]$는 환 $\mathbb{Z}$에서 환 $\mathbb{Z}[i]$로의 단사인 환 준동형이고, $\iota(0) = 0$, $\iota(1) = 1$이다.
6. (정수가 나누는 가우스 정수) $\mathbb{Z}[i]$에서 $\iota(m) \mid a + bi$인 것은 정확히 $\mathbb{Z}$에서 $m \mid a$이고 $m \mid b$일 때이다. 특히 $\mathbb{Z}[i]$에서 $\iota(m) \mid \iota(n)$인 것은 정확히 $\mathbb{Z}$에서 $m \mid n$일 때이다.
:::

:::english
Complex numbers, the imaginary unit $i$, $\operatorname{Re}$ and $\operatorname{Im}$ are those of the entry on complex numbers; the operations and notation of the field $\mathbb{C}$, the function $\iota : \mathbb{R} \to \mathbb{C}$, the convention of writing real numbers in places of complex numbers, and the form $a + bi$ are those of the entry on the complex field; the complex conjugate $\overline{z}$ is that of the entry on complex conjugates. By item (4) of the entry on subrings, $\mathbb{Z}$ is a subring of the ring $\mathbb{R}$, and the addition and multiplication of real numbers restricted to $\mathbb{Z}$ are the addition and multiplication of integers. Subrings, integral domains, units, fields and ring homomorphisms are in the sense of the respective entries, and divisibility $\alpha \mid \beta$, $\alpha \nmid \beta$ in a commutative ring with unity is that of item (6) of the entry on polynomial rings.

**Gaussian integers.** The elements of the set of complex numbers
$$
\mathbb{Z}[i] = \{a + bi : a, b \in \mathbb{Z}\}
$$
are called **Gaussian integers**. Here, for integers $a$, $b$, $a + bi$ is the complex number $\iota(a) + \iota(b) i$, that is, $(a, b)$, as in item (4) of the entry on the complex field. Since $\mathbb{Z} \subseteq \mathbb{C}$ does not hold, $\mathbb{Z}[i]$ only has the same shape as the notation $F[\alpha]$ of the course on polynomial rings and fields (a set of values with coefficients in a field $F$), and its meaning is this definition. When an integer $n$ is written as a Gaussian integer, we write $\iota(n)$.

The following hold. Below, $a$, $b$, $c$, $d$, $m$, $n$ are integers.

1. (Operations) The following hold, where the coefficients on the right are computed in the integers.
   $$
   \begin{aligned}
   &(a + bi) + (c + di) \\
   &\quad = (a + c) + (b + d)i, \\
   &(a + bi) - (c + di) \\
   &\quad = (a - c) + (b - d)i, \\
   &(a + bi)(c + di) \\
   &\quad = (ac - bd) + (ad + bc)i.
   \end{aligned}
   $$
2. (Integral domain) $\mathbb{Z}[i]$ is a subring of $\mathbb{C}$ having $0$, $1$ and $i$ as elements. With the addition and multiplication of $\mathbb{C}$ restricted to $\mathbb{Z}[i]$, $\mathbb{Z}[i]$ is a commutative ring with unity $1$ and an integral domain. From now on $\mathbb{Z}[i]$ always denotes this integral domain.
3. (Unique representation) $a + bi = c + di$ if and only if $a = c$ and $b = d$. Hence for each Gaussian integer $\alpha$ there is exactly one pair of integers $(a, b)$ with $\alpha = a + bi$, and these $a$, $b$ are $\operatorname{Re} \alpha$, $\operatorname{Im} \alpha$. A complex number $z$ is a Gaussian integer if and only if $\operatorname{Re} z$ and $\operatorname{Im} z$ are both integers.
4. (Conjugates) $\overline{a + bi} = a + (-b)i$. Hence if $\alpha \in \mathbb{Z}[i]$, then $\overline{\alpha} \in \mathbb{Z}[i]$.
5. (Carrying integers over) $\iota(n) = n + 0i \in \mathbb{Z}[i]$. The function $\mathbb{Z} \to \mathbb{Z}[i]$ assigning $\iota(n)$ to each integer $n$ is an injective ring homomorphism from the ring $\mathbb{Z}$ to the ring $\mathbb{Z}[i]$, and $\iota(0) = 0$, $\iota(1) = 1$.
6. (Gaussian integers divisible by an integer) In $\mathbb{Z}[i]$, $\iota(m) \mid a + bi$ if and only if $m \mid a$ and $m \mid b$ in $\mathbb{Z}$. In particular, $\iota(m) \mid \iota(n)$ in $\mathbb{Z}[i]$ if and only if $m \mid n$ in $\mathbb{Z}$.
:::

## 직관

복소평면에서 실수부와 허수부가 모두 정수인 점은 바둑판의 교차점처럼 가로세로 한 칸 간격으로 놓여 있습니다. 가우스 정수는 바로 이 점들입니다. 정수가 수직선 위의 눈금이라면, 가우스 정수는 평면 위의 눈금입니다. 바둑판의 교차점끼리 더하고 빼면 다시 교차점이 되고, (1)의 곱셈 공식을 보면 곱해도 실수부 $ac - bd$와 허수부 $ad + bc$가 정수이므로 교차점에 머뭅니다. 이것이 (2)의 "부분환"입니다.

교차점끼리 나눈 몫은 교차점이 아닐 수 있습니다. 체 $\mathbb{C}$에서는 $\iota(2)$에 역원이 있지만 그 역원의 실수부는 정수가 아니어서, $\mathbb{Z}[i]$ 안에서는 $\iota(2)$가 가역원이 아닙니다(아래 반례). 그래서 $\mathbb{Z}[i]$는 체가 아닌 정역이고, 정수에서처럼 "나누어떨어지는가"를 물을 수 있습니다.

정수 $n$은 수직선의 눈금이고 가우스 정수 $\iota(n) = n + 0i$는 평면의 가로축 위의 교차점이어서, 둘은 같은 것이 아닙니다. (5)는 이 옮기기가 덧셈과 곱셈을 지킨다는 것이고, (6)은 정수 $m$이 가우스 정수 $a + bi$를 나누는 것이 실수부와 허수부를 따로 나누는 것과 같다는 것입니다. 이 단원의 뒤 항목들은 정수에 관한 물음을 $\mathbb{Z}[i]$로 옮겨 풀고 (6)으로 다시 정수로 돌아옵니다.

## 증명

:::idea
(1)은 복소수의 연산의 실수부·허수부 공식에 정수를 넣은 것이다. (2)는 (1)로 부분환의 판정법을 쓰고, 체 $\mathbb{C}$가 정역이라는 것을 부분환으로 물려받는다. (3), (4)는 복소수체와 켤레복소수의 진술에서 바로 나오고, (5)는 $\iota$를 $\mathbb{Z}$로 제한한 것이다. (6)은 (1)의 곱셈 공식과 (3)으로 성분을 비교한다.
:::

:::hint
(1)에서 $z = a + bi$이면 [[complex-field|복소수체]]의 (4)에 의해 $\operatorname{Re} z = a$, $\operatorname{Im} z = b$입니다. [[complex-number|복소수]]의 (2)에 넣어 보세요.
:::

:::hint
(6)의 "거꾸로"에서는 $a + bi = \iota(m)\gamma$인 $\gamma$를 (3)으로 $c + di$라 쓰고, $\iota(m) = m + 0i$에 (1)의 곱셈 공식을 쓴 뒤 (3)으로 성분을 비교합니다.
:::

:::proof
**쓰는 사실.** 정수끼리 더하고 빼고 곱한 결과가 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실이고, 정수의 계산 법칙은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것을 쓴다. [[subring|부분환]]의 (4)에 의해 정수 $a$, $c$의 합 $a + c$, 차 $a - c$, 곱 $ac$는 실수로 계산해도 정수로 계산해도 같다. 이 항목의 앞에 적은 대로 정수 $a$, $b$에 대하여 $a + bi = \iota(a) + \iota(b)i$이고, [[complex-field|복소수체]]의 (4)에 의해 $\operatorname{Re}(a + bi) = a$, $\operatorname{Im}(a + bi) = b$이며, 모든 복소수 $z$는 $z = \operatorname{Re} z + (\operatorname{Im} z) i$이다.

**1.** $z = a + bi$, $w = c + di$라 하자. [[complex-number|복소수]]의 (2)와 [[complex-field|복소수체]]의 (1)에 의해
$$
\begin{aligned}
\operatorname{Re}(z + w) &= a + c, \\ \operatorname{Im}(z + w) &= b + d, \\
\operatorname{Re}(z - w) &= a - c, \\ \operatorname{Im}(z - w) &= b - d, \\
\operatorname{Re}(zw) &= ac - bd, \\ \operatorname{Im}(zw) &= ad + bc
\end{aligned}
$$
이다. 오른쪽은 모두 정수이다. 복소수체의 (4)의 $z + w = \operatorname{Re}(z + w) + (\operatorname{Im}(z + w)) i$에 넣으면 $z + w = (a + c) + (b + d)i$이고, $z - w$, $zw$도 같다.

**2.** 복소수체의 (4)에 의해 $0 + 0i = 0$이고 $1 + 0i = 1$, $0 + 1i = 1i = i$이다($0$, $1$은 복소수체의 (3)의 (ii)에 의해 $\iota(0)$, $\iota(1)$이다). 따라서 $0$, $1$, $i$는 $\mathbb{Z}[i]$의 원소이고 $\mathbb{Z}[i] \ne \emptyset$이다. $\alpha, \beta \in \mathbb{Z}[i]$이면 $\alpha = a + bi$, $\beta = c + di$인 정수 $a$, $b$, $c$, $d$가 있고, (1)에 의해 $\alpha - \beta = (a - c) + (b - d)i$, $\alpha\beta = (ac - bd) + (ad + bc)i$이며 계수가 정수이므로 둘 다 $\mathbb{Z}[i]$에 든다. [[subring|부분환]]의 (2)에 의해 $\mathbb{Z}[i]$는 $\mathbb{C}$의 부분환이다.

복소수체의 (1)에 의해 $\mathbb{C}$는 체이고, [[field|가역원과 체]]의 (3)에 의해 체는 정역이다. $1 \in \mathbb{Z}[i]$이므로 [[integral-domain|영인자와 정역]]의 (4)에 의해 $\mathbb{Z}[i]$는 정역이고, 정역의 정의에 의해 단위원을 갖는 가환환이다. [[subring|부분환]]의 (5)의 (i)에 의해 그 단위원은 $1$이다.

**3.** 첫 문장은 복소수체의 (4)이다. 가우스 정수 $\alpha$는 정의에 의해 어떤 정수 $a$, $b$로 $a + bi$이고, 정수 $c$, $d$가 $\alpha = c + di$이면 첫 문장에 의해 $(c, d) = (a, b)$이다. 또 $\operatorname{Re} \alpha = a$, $\operatorname{Im} \alpha = b$이다. 복소수 $z$에 대하여, $z \in \mathbb{Z}[i]$이면 방금 본 대로 $\operatorname{Re} z$와 $\operatorname{Im} z$는 정수이다. 거꾸로 $\operatorname{Re} z$와 $\operatorname{Im} z$가 정수이면 $z = \operatorname{Re} z + (\operatorname{Im} z) i$는 정의에 의해 $\mathbb{Z}[i]$의 원소이다.

**4.** [[complex-conjugate|켤레복소수]]의 (1)에 의해 $\overline{a + bi} = a - bi$이고, 복소수체의 (4)에 의해 $a - bi = a + (-b)i$이다. $-b$는 정수이므로 이것은 가우스 정수이다.

**5.** 복소수체의 (4)에 의해 $n + 0i = n$, 곧 $\iota(n) + \iota(0) i = \iota(n)$이므로 $\iota(n) = n + 0i \in \mathbb{Z}[i]$이다. 복소수체의 (2)에 의해 $\iota : \mathbb{R} \to \mathbb{C}$는 단사인 환 준동형이다. $\mathbb{Z}$는 $\mathbb{R}$의 부분환이므로 [[ring-homomorphism|환 준동형]]의 (3)의 (ii)에 의해 그 제한 $\mathbb{Z} \to \mathbb{C}$는 환 준동형이고, 값이 모두 $\mathbb{C}$의 부분환 $\mathbb{Z}[i]$에 들므로 같은 (3)의 (iii)에 의해 $\mathbb{Z} \to \mathbb{Z}[i]$로 선언한 함수도 환 준동형이다. 정수 $m$, $n$에서 $\iota(m) = \iota(n)$이면 $\iota$가 단사이므로 $m = n$이다. 복소수체의 (2)의 (i)에 의해 $\iota(0) = 0$, $\iota(1) = 1$이다.

**6.** (5)에 의해 $\iota(m) = m + 0i$이다. 정수 $c$, $d$에 대하여 (1)의 곱셈 공식으로
$$
\begin{aligned}
&\iota(m)(c + di) \\
&\quad = (mc - 0d) + (md + 0c)i \\
&\quad = mc + (md)i
\end{aligned}
$$
이다.

$m \mid a$이고 $m \mid b$라 하자. [[divisibility|나누어떨어짐]]의 정의에 의해 $a = mc$, $b = md$인 정수 $c$, $d$가 있고, 위 식에 의해 $a + bi = \iota(m)(c + di)$이다. $c + di \in \mathbb{Z}[i]$이므로 $\mathbb{Z}[i]$에서 $\iota(m) \mid a + bi$이다.

거꾸로 $\mathbb{Z}[i]$에서 $\iota(m) \mid a + bi$라 하자. $a + bi = \iota(m)\gamma$인 $\gamma \in \mathbb{Z}[i]$가 있고, (3)에 의해 $\gamma = c + di$인 정수 $c$, $d$가 있다. 위 식에 의해 $a + bi = mc + (md)i$이고, (3)에 의해 $a = mc$, $b = md$이다. 따라서 $m \mid a$이고 $m \mid b$이다.

$\iota(n) = n + 0i$이고 $0 = m \cdot 0$이므로 $m \mid 0$은 늘 성립한다. 앞 두 문단을 $a = n$, $b = 0$에 쓰면 $\iota(m) \mid \iota(n)$인 것은 정확히 $m \mid n$일 때이다. $\blacksquare$
:::

## 예시와 반례

:::example[$(3 - 2i)(1 + 4i)$의 계산]
$3 - 2i = 3 + (-2)i$이므로 (1)의 곱셈 공식에 $a = 3$, $b = -2$, $c = 1$, $d = 4$를 넣으면
$$
\begin{aligned}
&(3 - 2i)(1 + 4i) \\
&\quad = (3 \cdot 1 - (-2) \cdot 4) \\
&\qquad + (3 \cdot 4 + (-2) \cdot 1)i \\
&\quad = 11 + 10i
\end{aligned}
$$
입니다. (4)에 의해 $\overline{3 - 2i} = 3 + 2i$이고, $(3 + 2i)(1 - 4i) = (3 + 8) + (-12 + 2)i = 11 - 10i = \overline{11 + 10i}$입니다. 이것은 [[complex-conjugate|켤레복소수]]의 (2)의 $\overline{zw} = \overline{z}\,\overline{w}$와 맞습니다.
:::

:::example[$\iota(3)$이 나누는 $6 + 9i$와 나누지 않는 $6 + 4i$]
$6 = 3 \cdot 2$, $9 = 3 \cdot 3$이므로 (6)에 의해 $\mathbb{Z}[i]$에서 $\iota(3) \mid 6 + 9i$이고, 실제로 $\iota(3)(2 + 3i) = 6 + 9i$입니다. 한편 $4 = 1 \cdot 3 + 1$이고 $0 < 1 < 3$이므로 [[quadratic-residue|이차잉여]]의 (8)의 (i)에 의해 $3 \nmid 4$입니다. (6)에 의해 $\iota(3) \nmid 6 + 4i$입니다. 실수부 $6$은 $3$으로 나누어떨어지지만 허수부가 그렇지 않으면 나누어떨어지지 않습니다.
:::

:::counterexample[$\mathbb{C}$에서는 가역원이지만 $\mathbb{Z}[i]$에서는 아닌 $\iota(2)$]
[[complex-field|복소수체]]의 (1)에 의해 $\mathbb{C}$는 체이고 $\iota(2) \ne 0$이므로 $\iota(2)$는 $\mathbb{C}$의 가역원입니다. 그러나 $\mathbb{Z}[i]$에서 $\iota(2)\gamma = 1$인 $\gamma$가 있다면 $1 = 1 + 0i$이므로 (6)에 의해 $2 \mid 1$이어야 합니다. [[prime-number|소수]]의 진술에 의해 $1$의 양의 약수 $d$는 $d \le 1$이므로 $2 \nmid 1$이고, 그런 $\gamma$는 없습니다. 따라서 $\iota(2)$는 $\mathbb{Z}[i]$의 가역원이 아니고, $\mathbb{Z}[i]$는 체가 아닙니다. [[field|가역원과 체]]의 (6)이 말하듯 체의 부분환은 $1$을 포함해도 체가 아닐 수 있습니다.
:::

## 확인 질문

:::check[$\mathbb{Z}[i]$에서 $1 + i$는 $3 + i$를 나누는가?]
나눕니다. (1)의 곱셈 공식으로 $(1 + i)(2 - i) = (1 \cdot 2 - 1 \cdot (-1)) + (1 \cdot (-1) + 1 \cdot 2)i = 3 + i$이고 $2 - i \in \mathbb{Z}[i]$입니다.
:::

:::check[$\mathbb{Z}[i]$에서 $\iota(5)$는 $10 + 4i$를 나누는가?]
나누지 않습니다. $4 = 0 \cdot 5 + 4$이고 $0 < 4 < 5$이므로 [[quadratic-residue|이차잉여]]의 (8)의 (i)에 의해 $5 \nmid 4$이고, (6)에 의해 $\iota(5) \nmid 10 + 4i$입니다. 실수부 $10$이 $5$의 배수라는 것만으로는 모자랍니다.
:::

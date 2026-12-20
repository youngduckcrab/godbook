---
title: BCH 부호의 예
title_en: Examples of BCH Codes
aliases: [길이 15인 이진 BCH 부호, 원소가 16개인 체, binary BCH codes of length 15, examples of BCH codes]
kind: proposition
proof: full
field: information-theory
msc: ["94B15", "11T71"]
level: undergrad
summary: X⁴ + X + 1 은 ℤ₂ 위에서 기약이고, 이것으로 만든 원소가 16 개인 체에서 그 근 α 는 위수가 15 이다. 위수가 15 인 원소 ω 의 거듭제곱들의 최소다항식은 X + 1, X⁴ + X + 1, X⁴ + X³ + X² + X + 1, X² + X + 1, X⁴ + X³ + 1 의 다섯이고 그 곱이 X¹⁵ − 1 이다. 이것으로 길이 15 인 이진 BCH 부호(b = 1)를 모두 구하면 차원과 최소 거리가 (11, 3), (7, 5), (5, 7), (1, 15) 이다. 끝으로 원소가 다섯인 체 위의 리드–솔로몬 부호 하나를 적는다.
requires: [set, function, finite-set, number-of-elements-is-unique, field, integers-modulo-n, ring-homomorphism, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, irreducible-polynomial, ideal, quotient-ring, kronecker-theorem, order-of-an-element, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, extension-field, order-of-a-finite-field, element-of-order-n-in-extension-of-finite-field, least-common-multiple-of-polynomials, hamming-weight, block-code-and-minimum-distance, linear-code, minimum-distance-of-linear-code, cyclic-shift-and-cyclic-code, vectors-as-residues-mod-xn-minus-one, generator-polynomial-of-cyclic-code, dimension-of-cyclic-code, check-polynomial-of-cyclic-code, roots-of-cyclic-code, bch-bound, bch-code, designed-distance-of-bch-code, reed-solomon-code]
sources:
  - ref: judson-abstract-algebra
    loc: "22장 Finite Fields, 22.2절 Polynomial Codes 의 BCH Codes 소절, Example 22.23, pp.288–289; 22.5절 Additional Exercises, Exercise 3·4, p.291; 22.1절 Structure of a Finite Field, Example 22.13, pp.281–282; 22.4절 Exercise 11, p.289; Hints and Answers 의 22.4.11, p.334"
    checked: original
    note: "출처의 Example 22.23 은 x¹⁵ − 1 이 ℤ₂[x] 에서 (x + 1)(x² + x + 1)(x⁴ + x + 1)(x⁴ + x³ + 1)(x⁴ + x³ + x² + x + 1) 로 인수분해되고 각 인수가 기약이라는 것을 'It is easy to verify' 라고만 적는다. 이 항목의 (2)는 같은 분해를 근으로 정한 순환 부호의 (1)의 (viii)로 증명한 것이다. 출처는 1 + x + x⁴ 의 근 ω 를 잡고 'By Example 22.8, ω is a primitive 15th root of unity' 라고 하는데, 출처의 Example 22.8(p.280)은 GF(p²⁴) 의 부분체의 격자 그림이고 α 의 거듭제곱 표를 주는 것은 Example 22.13(pp.281–282)이다. 이 항목의 (1)은 그 원소의 위수가 15 라는 것을 표 없이 보인 것이다. 출처는 ω 의 최소다항식을 m₁(x), ω³ 의 최소다항식을 m₂(x) = 1 + x + x² + x³ + x⁴ 로 적는데, 출처의 BCH 부호의 정의(p.287)는 m_i(x) 를 ω^i 의 최소다항식으로 두므로 그 정의대로라면 ω³ 의 최소다항식은 m₃(x) 이다. 출처의 g(x) = m₁(x)m₂(x) = 1 + x⁴ + x⁶ + x⁷ + x⁸ 은 (3)의 δ = 5 인 생성 다항식과 같고, 출처의 '(15, 7)-code' 와 h(x) = 1 + x⁴ + x⁶ + x⁷ 은 이 항목의 예시 '설계 거리 5인 길이 15인 이진 BCH 부호의 검사 다항식'이 다룬다. 22.5절 Additional Exercises 의 Exercise 3(p.291)은 'Recall the (15, 7)-block bch code in Example 22.19' 라 하고 Theorem 8.13 으로 이 BCH 부호가 오류를 두 개까지 정정한다고 적으며, Exercise 4 는 같은 BCH 부호에서 받은 단어를 복호하게 한다. 출처의 Example 22.19(p.285)는 길이 7 인 Example 22.17 의 이어짐이므로, 이 연습문제가 가리키는 BCH 부호는 Example 22.23 의 BCH 부호로 읽었다. (3)은 이 BCH 부호의 최소 거리가 정확히 5 라는 것을 BCH 부호의 최소 거리와 생성 다항식의 무게로 보이고, 확인 질문 '(3)에서 오류를 두 개까지 정정하는 BCH 부호 가운데 차원이 가장 큰 것은?'이 그 정정 능력을 쓴다. Example 22.13 은 GF(2⁴) 를 'the field Z2/⟨1+x+x⁴⟩' 로 적는데 ℤ₂[x]/⟨1 + x + x⁴⟩ 를 뜻하는 것으로 읽었다(이 항목의 (1)은 크로네커 정리의 몫환으로 만든다). 22.4절 Exercise 11(p.289)은 '(a) length 7 (b) length 15' 인 BCH 부호를 모두 만들라고 하고, (3)이 (b)의 b = 1 인 경우에 답한다. 그 힌트(Hints and Answers 의 22.4.11, p.334)는 (a)의 x⁷ − 1 의 분해만 준다. (4)의 리드–솔로몬 부호는 출처에 없다(Reed, Solomon, MDS 로 22장과 8장을 찾았다)."
  - ref: sudan-algebra-algorithmic-coding-theory
    loc: "3절 The Reed-Solomon Codes, Definition 3.1, p.5"
    checked: original
    note: "(4)의 값의 꼴 (a + b, a + 2b, a + 4b, a + 3b) 는 출처의 Definition 3.1 을 q = n + 1 = 5, k = 2, S = {1, 2, 4, 3} 에 쓴 것이고, 이 항목은 S 의 원소를 2 의 거듭제곱의 차례로 늘어놓았다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{Z}_2$의 원소 $[0], [1]$을 $0, 1$로, $\mathbb{Z}_5$의 원소 $[a]$를 $a$로 줄여 쓴다. 크로네커의 구성 $L$, $\iota$, $\alpha$는 [[kronecker-theorem|크로네커 정리]]의 설정의 것이고, 위수가 $n$인 원소는 [[element-of-order-n-in-extension-of-finite-field|유한체의 확대에서 위수가 n인 원소]]의 것이며, $\mathbb{Z}_2$ 위의 최소다항식 $m_\beta$는 [[roots-of-cyclic-code|근으로 정한 순환 부호]]의 것이다. BCH 부호, 리드–솔로몬 부호, 최소 거리 $d_{\min}$, 차원은 [[bch-code|BCH 부호]], [[reed-solomon-code|리드–솔로몬 부호]], [[block-code-and-minimum-distance|블록 부호와 최소 거리]], [[linear-code|선형 부호]]의 것이다. 이 항목에서
$$
\begin{aligned}
h_1 &= X^4 + X + 1, \\
h_3 &= X^4 + X^3 + X^2 + X + 1, \\
h_5 &= X^2 + X + 1, \\
h_7 &= X^4 + X^3 + 1
\end{aligned}
$$
은 $\mathbb{Z}_2[X]$의 원소이다(이 항목 안의 이름이다).

1. (원소가 $16$개인 체) $h_1$은 $\mathbb{Z}_2$ 위에서 기약이다. 크로네커 정리의 설정을 $K = \mathbb{Z}_2$, $h = h_1$에 쓴 $L$, $\iota$, $\alpha$에서 $L$은 원소가 $16$개인 체이고 $\alpha^4 = \alpha + 1$이며, $\alpha$는 $L$의 위수가 $15$인 원소이고, $\iota$에 대하여 $m_\alpha = h_1$이다.
2. (최소다항식과 $X^{15} - 1$의 분해) $E$가 유한체이고 $\iota : \mathbb{Z}_2 \to E$가 $\iota(1) = 1$인 단사인 환 준동형이며, $\omega$가 $E$의 위수가 $15$인 원소로서 $m_\omega = h_1$이라 하자((1)의 $L$, $\iota$, $\alpha$가 그런 예이다). $0 \le i \le 14$인 $i$에서 $m_{\omega^i}$는 다음과 같다.
   - $m_{\omega^0} = X + 1$,
   - $i \in \{1, 2, 4, 8\}$이면 $m_{\omega^i} = h_1$,
   - $i \in \{3, 6, 12, 9\}$이면 $m_{\omega^i} = h_3$,
   - $i \in \{5, 10\}$이면 $m_{\omega^i} = h_5$,
   - $i \in \{7, 14, 13, 11\}$이면 $m_{\omega^i} = h_7$.

   따라서 $X + 1$, $h_1$, $h_3$, $h_5$, $h_7$은 $\mathbb{Z}_2$ 위의 서로 다른 모닉 기약 다항식이고, $\mathbb{Z}_2[X]$에서
   $$
   X^{15} - 1 = (X + 1)\, h_1 h_3 h_5 h_7
   $$
   이다.
3. (길이 $15$인 이진 BCH 부호) (2)의 $\omega$와 $b = 1$, $2 \le \delta \le 15$로 정한 $\mathbb{Z}_2$ 위의 길이 $15$인 BCH 부호를 $C_\delta$라 하자. 그 생성 다항식 $g_\delta$, 차원 $k$, 최소 거리는 다음과 같다.
   - $\delta = 2, 3$: $g_\delta = h_1$이고 $k = 11$, $d_{\min}(C_\delta) = 3$이다.
   - $\delta = 4, 5$: $g_\delta = h_1 h_3 = X^8 + X^7 + X^6 + X^4 + 1$이고 $k = 7$, $d_{\min}(C_\delta) = 5$이다.
   - $\delta = 6, 7$: $g_\delta = h_1 h_3 h_5 = X^{10} + X^8 + X^5 + X^4 + X^2 + X + 1$이고 $k = 5$, $d_{\min}(C_\delta) = 7$이다.
   - $8 \le \delta \le 15$: $g_\delta = h_1 h_3 h_5 h_7 = 1 + X + X^2 + \dots + X^{14}$이고 $k = 1$, $C_\delta = \{0, \mathbf{1}\}$($\mathbf{1}$은 성분이 모두 $1$인 단어), $d_{\min}(C_\delta) = 15$이다.
4. (원소가 다섯인 체 위의 리드–솔로몬 부호) $\mathbb{Z}_5$에서 $2$는 위수가 $4$인 원소이다. $\omega = 2$, $b = 1$, $\delta = 3$으로 정한 $\mathbb{Z}_5$ 위의 길이 $4$인 리드–솔로몬 부호를 $C$라 하면, 그 생성 다항식은 $X^2 + 4X + 3$이고 차원은 $2$, 최소 거리는 $3$이며
   $$
   \begin{aligned}
   C = \{&(a + b,\ a + 2b, \\
   &\ \ a + 4b,\ a + 3b) \\
   &: a, b \in \mathbb{Z}_5\}
   \end{aligned}
   $$
   이다.
:::

:::english
Write $h_1 = X^4 + X + 1$, $h_3 = X^4 + X^3 + X^2 + X + 1$, $h_5 = X^2 + X + 1$, $h_7 = X^4 + X^3 + 1$ in $\mathbb{Z}_2[X]$.

1. $h_1$ is irreducible over $\mathbb{Z}_2$. In Kronecker's construction with $K = \mathbb{Z}_2$, $h = h_1$, the field $L$ has $16$ elements, $\alpha^4 = \alpha + 1$, $\alpha$ has order $15$, and $m_\alpha = h_1$.
2. Let $\iota : \mathbb{Z}_2 \to E$ be an embedding into a finite field and $\omega \in E$ an element of order $15$ with $m_\omega = h_1$. Then $m_{\omega^0} = X + 1$, $m_{\omega^i} = h_1$ for $i \in \{1, 2, 4, 8\}$, $h_3$ for $i \in \{3, 6, 12, 9\}$, $h_5$ for $i \in \{5, 10\}$, and $h_7$ for $i \in \{7, 14, 13, 11\}$. These five polynomials are distinct monic irreducibles and $X^{15} - 1 = (X + 1) h_1 h_3 h_5 h_7$.
3. For the binary BCH code $C_\delta$ of length $15$ determined by $\omega$, $b = 1$ and $\delta$: for $\delta = 2, 3$ the generator is $h_1$, $k = 11$, $d_{\min} = 3$; for $\delta = 4, 5$ it is $h_1 h_3 = X^8 + X^7 + X^6 + X^4 + 1$, $k = 7$, $d_{\min} = 5$; for $\delta = 6, 7$ it is $h_1 h_3 h_5 = X^{10} + X^8 + X^5 + X^4 + X^2 + X + 1$, $k = 5$, $d_{\min} = 7$; for $8 \le \delta \le 15$ it is $1 + X + \dots + X^{14}$, $C_\delta = \{0, \mathbf{1}\}$, $d_{\min} = 15$.
4. In $\mathbb{Z}_5$, $2$ has order $4$, and the Reed–Solomon code determined by $\omega = 2$, $b = 1$, $\delta = 3$ has generator $X^2 + 4X + 3$, dimension $2$, minimum distance $3$, and equals $\{(a + b, a + 2b, a + 4b, a + 3b) : a, b \in \mathbb{Z}_5\}$.
:::

## 직관

BCH 부호를 실제로 손에 쥐려면 세 가지가 필요합니다. 위수가 $n$인 원소를 품은 유한체, 그 거듭제곱들의 최소다항식, 그리고 그것들의 곱입니다. 길이 $15$에서는 $\mathbb{Z}_2[X]/(X^4 + X + 1)$이 원소가 $16$개인 체이고, $X$의 상 $\alpha$가 그 곱셈군 전체를 돕니다((1)).

최소다항식은 지수의 "두 배 하기 묶음"마다 하나씩 나옵니다. $\omega$의 최소다항식은 $\omega^2, \omega^4, \omega^8$의 최소다항식이기도 하고([[roots-of-cyclic-code|근으로 정한 순환 부호]]의 (1)의 (vi)), 그 근은 정확히 이 넷이어서 차수가 $4$입니다(같은 항목의 (1)의 (viii)). 지수 $0, \dots, 14$를 $15$로 나눈 나머지에서 두 배 하기로 묶으면 $\{0\}$, $\{1, 2, 4, 8\}$, $\{3, 6, 12, 9\}$, $\{5, 10\}$, $\{7, 14, 13, 11\}$의 다섯 묶음이 나오고, 묶음의 크기가 최소다항식의 차수입니다. 크기의 합 $1 + 4 + 4 + 2 + 4 = 15$가 $X^{15} - 1$의 차수와 맞습니다((2)).

BCH 부호의 생성 다항식은 지수 $1, \dots, \delta - 1$이 걸친 묶음의 다항식을 곱한 것입니다. $\delta$를 하나 늘려도 새 묶음에 걸치지 않으면 BCH 부호는 그대로이고, 그래서 서로 다른 BCH 부호는 넷뿐입니다((3)). 설계 거리 $4$와 $5$가 같은 BCH 부호를 주는 것처럼, 설계 거리는 BCH 부호의 최소 거리보다 작을 수 있습니다.

## 증명

:::idea
(1)은 근이 없고 기약인 이차식 $X^2 + X + 1$의 제곱도 아니라는 것으로 기약성을 보이고, 위수는 $15$의 약수 $1, 3, 5$를 하나씩 지운다. (2)는 묶음마다 근으로 정한 순환 부호의 (1)의 (viii)로 차수를 세고, 그 차수의 다항식 가운데 $\omega^i$를 근으로 갖는 모닉 다항식을 찾는다. (3)은 BCH 부호의 최소 거리와 차원의 (4)로 생성 다항식을 정하고, 최소 거리는 BCH 한계와 생성 다항식 자신의 무게로 위아래를 맞춘다.
:::

:::proof
[[roots-of-cyclic-code|근으로 정한 순환 부호]]를 "근 항목", [[designed-distance-of-bch-code|BCH 부호의 최소 거리와 차원]]을 "최소 거리 항목", [[element-of-order-n-in-extension-of-finite-field|유한체의 확대에서 위수가 n인 원소]]를 "위수 항목", [[kronecker-theorem|크로네커 정리]]를 "크로네커 항목"으로 줄여 부른다. $\mathbb{Z}_2$에서 $-1 = 1$이므로 $\mathbb{Z}_2[X]$에서 $X + 1 = X - 1$이고, 표수가 $2$인 체에서 $x - y = x + y$이다.

**(1).** *기약.* $h_1(0) = 1$, $h_1(1) = 1 + 1 + 1 = 1$이므로 $h_1$은 $\mathbb{Z}_2$ 안에 근이 없다. $h_1$이 기약이 아니라면 [[irreducible-polynomial|기약 다항식]]의 (2)에 의해 $h_1 = uv$이고 $\deg u, \deg v \ge 1$이며, [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $\deg u + \deg v = 4$이다. $\deg u = 1$이면 $u = cX + e$($c \ne 0$, 곧 $c = 1$)이고 $u(e) = 0$이어서 $e$가 $h_1$의 근이 되므로 그럴 수 없고, $\deg v = 1$도 마찬가지이다. 따라서 $\deg u = \deg v = 2$이다. $\mathbb{Z}_2$의 $0$이 아닌 원소는 $1$뿐이므로 $u$, $v$는 모닉이고, $u$의 근은 $h_1$의 근이므로 $u$는 $\mathbb{Z}_2$ 안에 근이 없다. 모닉 이차식 $X^2 + cX + e$가 근이 없으면 $e \ne 0$($0$이 근이 아님)이므로 $e = 1$이고, $c = 0$이면 $X^2 + 1$은 $1$을 근으로 가지므로 $c = 1$이다. 따라서 $u = v = X^2 + X + 1$이고 $h_1 = (X^2 + X + 1)^2 = X^4 + X^2 + 1$이 되어야 하는데, $X^2$의 계수를 보면 $h_1$과 다르다. 그러므로 $h_1$은 기약이다.

*체와 $\alpha^4$.* 크로네커 항목의 (1)의 (i)과 (4)에 의해 $L$은 원소가 $2^4 = 16$개인 체이다. 크로네커 항목의 (1)의 (iv)에 의해 $h_1^{\iota}(\alpha) = \alpha^4 + \alpha + 1 = 0$이므로 $\alpha^4 = -\alpha - 1 = \alpha + 1$이다($L$의 표수는 $\mathbb{Z}_2$의 것과 같이 $2$이다. $\iota(1) + \iota(1) = \iota(1 + 1) = 0$).

*위수.* 크로네커 항목의 (2)의 (ii)에 의해 $L$의 원소는 $\iota(a_0) + \iota(a_1)\alpha + \iota(a_2)\alpha^2 + \iota(a_3)\alpha^3$의 꼴로 정확히 한 가지로 쓰인다. $\alpha$는 $a_1 = 1$, 나머지 $0$인 꼴이고 $0$은 모두 $0$인 꼴이므로 $\alpha \ne 0$이다. [[order-of-a-finite-field|유한체의 원소 개수]]의 (6)에 의해 $\alpha^{15} = 1$이고, $L^{\times}$는 유한군이므로 [[order-of-an-element|원소의 위수]]의 (6), (2)에 의해 $\alpha$의 위수는 $15$의 약수 $1$, $3$, $5$, $15$ 가운데 하나이다. 그런데 $\alpha^5 = \alpha\,\alpha^4 = \alpha(\alpha + 1)$이므로
$$
\alpha^1 = \alpha, \quad \alpha^3, \quad \alpha^5 = \alpha^2 + \alpha
$$
는 모두 위의 꼴에서 $a_0 = 0$이고, $1$은 $a_0 = 1$인 꼴이므로 셋 다 $1$이 아니다. 따라서 $\alpha$의 위수는 $15$이다.

*최소다항식.* $h_1$은 모닉 기약이고 $h_1^{\iota}(\alpha) = 0$이므로 근 항목의 (1)의 (iv)에 의해 $m_\alpha = h_1$이다.

**(2).** *묶음.* 근 항목의 (1)의 (vi)에 의해 $m_{\beta^2} = m_\beta$이다. 위수 항목의 (2)의 (i)에 의해 지수는 $15$로 나눈 나머지로 보면 되므로, $\omega^{2 \cdot 8} = \omega^{1}$, $\omega^{2 \cdot 12} = \omega^{9}$, $\omega^{2 \cdot 9} = \omega^{3}$, $\omega^{2 \cdot 14} = \omega^{13}$, $\omega^{2 \cdot 13} = \omega^{11}$이다. 따라서 차례로 두 배 하면
$$
\begin{aligned}
&m_{\omega} = m_{\omega^2} = m_{\omega^4} = m_{\omega^8}, \\
&m_{\omega^3} = m_{\omega^6} = m_{\omega^{12}} = m_{\omega^9}, \\
&m_{\omega^5} = m_{\omega^{10}}, \\
&m_{\omega^7} = m_{\omega^{14}} = m_{\omega^{13}} = m_{\omega^{11}}
\end{aligned}
$$
이다. 근 항목의 (1)의 (v)에 의해 $m_{\omega^0} = m_1 = X - 1 = X + 1$이다.

*차수.* 근 항목의 (1)의 (viii)을 $q = 2$, $\beta = \omega^j$에 쓰자. 위수 항목의 (2)의 (i)에 의해 $(\omega^j)^{2^d} = \omega^j$인 것은 정확히 $15 \mid j(2^d - 1)$일 때이다. $d = 1, 2, 3, 4$에서 $2^d - 1 = 1, 3, 7, 15$이므로, 이 조건을 만족하는 가장 작은 자연수 $d$는 $j = 1$과 $j = 7$에서 $4$($15 \mid 2^d - 1$이어야 한다), $j = 3$에서 $4$($5 \mid 2^d - 1$이어야 한다), $j = 5$에서 $2$($3 \mid 2^d - 1$이어야 한다)이다. 따라서 $\deg m_\omega = \deg m_{\omega^3} = \deg m_{\omega^7} = 4$, $\deg m_{\omega^5} = 2$이다.

*다항식 찾기.* 다음을 쓴다: $u \in \mathbb{Z}_2[X]$가 모닉이고 $\deg u = \deg m_\beta$이며 $u^{\iota}(\beta) = 0$이면 $u = m_\beta$이다. 실제로 근 항목의 (1)의 (iii)에 의해 $u = m_\beta w$인 $w$가 있고, 다항식의 차수의 (6)에 의해 $\deg w = 0$이며, 최고차계수를 비교하면 $w = 1$이다.

- $\beta = \omega$: 가정에서 $m_\omega = h_1$이다.
- $\beta = \omega^3$: $x = \omega^3$이라 하면 $x^5 = \omega^{15} = 1$이고 $x \ne 1$이다(위수 항목의 (2)의 (i)). [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (11)의 (i)에 의해 $(x - 1)(x^4 + x^3 + x^2 + x + 1) = x^5 - 1 = 0$이고 $x - 1 \ne 0$이므로 $h_3^{\iota}(x) = 0$이다. 따라서 $m_{\omega^3} = h_3$이다.
- $\beta = \omega^5$: $x = \omega^5$이면 $x^3 = 1$, $x \ne 1$이고 같은 방식으로 $(x - 1)(x^2 + x + 1) = 0$이므로 $h_5^{\iota}(x) = 0$이다. 따라서 $m_{\omega^5} = h_5$이다.
- $\beta = \omega^{14}$: $x = \omega^{14}$이면 $x\omega = \omega^{15} = 1$이므로 $x^4 \omega^4 = 1$이고
  $$
  \begin{aligned}
  \omega^4 h_7^{\iota}(x) &= \omega^4 x^4 + \omega\,(\omega x)^3 + \omega^4 \\
  &= 1 + \omega + \omega^4 \\
  &= h_1^{\iota}(\omega) = 0
  \end{aligned}
  $$
  이다. $\omega^4 \ne 0$이므로 $h_7^{\iota}(\omega^{14}) = 0$이고, $\deg m_{\omega^{14}} = \deg m_{\omega^7} = 4$이므로 $m_{\omega^{14}} = h_7$이다. 위의 묶음에 의해 $m_{\omega^7} = h_7$이다.

이로써 표가 맞다. 다섯 다항식은 근 항목의 (1)의 (ii)에 의해 모닉 기약이고, 계수가 서로 다르므로 서로 다르다.

*분해.* 위수 항목의 (2)의 (ii), (iii)에 의해 $G = \{\omega^i : 0 \le i \le 14\}$는 원소가 $15$개이고 $E[X]$에서 $X^{15} - 1 = \prod_{x \in G} (X - x)$이다. 근 항목의 (1)의 (viii)에 의해 $\beta = \omega^0, \omega, \omega^3, \omega^5, \omega^7$의 근의 집합 $S_\beta$는 각각 위의 묶음의 지수로 이루어진 $\{1\}$, $\{\omega, \omega^2, \omega^4, \omega^8\}$, $\{\omega^3, \omega^6, \omega^{12}, \omega^9\}$, $\{\omega^5, \omega^{10}\}$, $\{\omega^7, \omega^{14}, \omega^{13}, \omega^{11}\}$이고, 이 다섯 집합은 서로소이며 그 합집합이 $G$이다. [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (6)의 (i)을 거듭 쓰고 근 항목의 (1)의 (viii)의 등식을 쓰면
$$
X^{15} - 1 = \bigl((X + 1)\, h_1 h_3 h_5 h_7\bigr)^{\iota}
$$
이다. [[evaluation-homomorphism|대입 준동형]]의 (3)에 의해 계수 사상은 환 준동형이고 계수를 $\iota$로 옮기므로, $\iota$가 단사이고 $(X^{15} - 1)^{\iota} = X^{15} - 1$이라는 것과 [[polynomial-ring|다항식환]]의 (5)의 (iii)에 의해 $\mathbb{Z}_2[X]$에서 $X^{15} - 1 = (X + 1)h_1 h_3 h_5 h_7$이다.

**(3).** 최소 거리 항목의 (4)를 $q = 2$에 쓰면 $C_\delta$의 생성 다항식은 $T_\delta = \{m_{\omega^i} : 1 \le i \le \delta - 1,\ i \text{ 는 홀수}\}$의 곱이고, (2)의 표에 의해
- $\delta = 2, 3$이면 홀수 지수는 $1$이고 $T_\delta = \{h_1\}$,
- $\delta = 4, 5$이면 $1, 3$이고 $T_\delta = \{h_1, h_3\}$,
- $\delta = 6, 7$이면 $1, 3, 5$이고 $T_\delta = \{h_1, h_3, h_5\}$,
- $8 \le \delta \le 15$이면 홀수 지수는 $1, 3, 5, 7$을 포함하고 그 밖의 $9, 11, 13$은 $h_3$, $h_7$, $h_7$을 주므로 $T_\delta = \{h_1, h_3, h_5, h_7\}$

이다. 이 원소들은 서로 다르므로 최소 거리 항목의 (2)와 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 (3), (2)의 (i)에 의해 $g_\delta$는 그 다항식들을 차례로 곱한 것이다. 곱을 전개하면($\mathbb{Z}_2$에서 $1 + 1 = 0$)
$$
\begin{aligned}
h_1 h_3 &= X^8 + X^7 + X^6 + X^4 + 1, \\
h_1 h_3 h_5 &= X^{10} + X^8 + X^5 + X^4 \\
&\qquad + X^2 + X + 1
\end{aligned}
$$
이다. 또 (2)와 가환환의 유한 곱과 거듭제곱의 (11)의 (i)에 의해 $(X + 1)h_1 h_3 h_5 h_7 = X^{15} - 1 = (X + 1)(1 + X + \dots + X^{14})$이고, $\mathbb{Z}_2[X]$는 정역이므로(다항식의 차수의 (6)) $h_1 h_3 h_5 h_7 = 1 + X + \dots + X^{14}$이다.

차원은 BCH 부호의 (2)의 (i)에 의해 $15 - \deg g_\delta$이므로 차례로 $15 - 4 = 11$, $15 - 8 = 7$, $15 - 10 = 5$, $15 - 14 = 1$이다. 모두 $1$ 이상이므로 $C_\delta \ne \{0\}$이다.

최소 거리의 아래 한계: 같은 BCH 부호가 $\delta = 3, 5, 7, 15$로도 정해지므로(위에서 $g_\delta$가 같다) 최소 거리 항목의 (1)에 의해 차례로 $d_{\min} \ge 3, 5, 7, 15$이다. 위 한계: $g_\delta$의 계수를 $X^0$부터 늘어놓은 단어 $x$는 [[vectors-as-residues-mod-xn-minus-one|단어와 Xⁿ − 1 로 나눈 나머지의 대응]]에 의해 $\operatorname{pol}(x) = g_\delta$이므로 [[generator-polynomial-of-cyclic-code|순환 부호의 생성 다항식]]의 (2)의 (ii)에 의해 부호어이고, 그 무게는 $g_\delta$의 $0$이 아닌 계수의 개수 $3, 5, 7, 15$이다. [[minimum-distance-of-linear-code|선형 부호의 최소 거리]]의 (2)의 (ii)에 의해 $d_{\min} \le 3, 5, 7, 15$이다. 끝으로 $8 \le \delta$이면 그 단어는 $\mathbf{1}$이고, 차원이 $1$이므로 [[linear-code|선형 부호]]의 (1)의 (iii)에 의해 $|C_\delta| = 2$, 곧 $C_\delta = \{0, \mathbf{1}\}$이다.

**(4).** $2^1 = 2$, $2^2 = 4$, $2^3 = 8 = 3$, $2^4 = 16 = 1$이므로 $2$의 위수는 $4 = 5 - 1$이다. [[reed-solomon-code|리드–솔로몬 부호]]의 (2)에 의해 생성 다항식은 $(X - 2)(X - 4) = X^2 - 6X + 8 = X^2 + 4X + 3$이고 차원은 $4 - 3 + 1 = 2$이며, 같은 항목의 (3)에 의해 최소 거리는 $3$이다. 같은 항목의 (4)에 의해 $C$는 $P = a + bX$($a, b \in \mathbb{Z}_5$, $L_2$의 원소 전부)의 값의 열 $(P(1), P(2), P(4), P(3))$ 전체이고, 이것이 $(a + b, a + 2b, a + 4b, a + 3b)$이다.
:::

## 예시와 반례

:::example[설계 거리 5인 길이 15인 이진 BCH 부호의 검사 다항식]
(3)의 $\delta = 5$인 BCH 부호의 생성 다항식은 $g_5 = h_1 h_3$입니다. (2)에 의해 $X^{15} - 1 = g_5 \cdot (X + 1)h_5 h_7$이므로, [[check-polynomial-of-cyclic-code|순환 부호의 검사 다항식]]의 정의에 의해 검사 다항식은
$$
\begin{aligned}
&(X + 1)h_5 h_7 \\
&\quad= (X^3 + 1)(X^4 + X^3 + 1) \\
&\quad= X^7 + X^6 + X^4 + 1
\end{aligned}
$$
입니다. 첫 등호는 $(X + 1)(X^2 + X + 1) = X^3 + 1$입니다. 검사 다항식의 차수 $7$이 이 BCH 부호의 차원과 같습니다.
:::

:::example[부호어가 아닌 단어 하나]
(3)의 $\delta = 5$인 BCH 부호에서 첫 자리만 $1$이고 나머지가 $0$인 단어 $x$는 $\operatorname{pol}(x) = 1$입니다. [[bch-code|BCH 부호]]의 (2)의 (ii)의 판정에서 $i = 1$일 때 값은 $1 \ne 0$이므로 $x$는 부호어가 아닙니다. 무게가 $1$인 $0$이 아닌 단어가 부호어가 아니라는 것은 최소 거리가 $5$라는 것과도 맞습니다.
:::

:::counterexample[설계 거리를 늘려도 바뀌지 않는 BCH 부호]
(3)에서 $\delta = 4$와 $\delta = 5$는 같은 BCH 부호를 줍니다. 지수 $4$는 묶음 $\{1, 2, 4, 8\}$에 들어 생성 다항식에 새 인수를 더하지 않기 때문입니다. 설계 거리 $4$인 BCH 부호의 최소 거리는 $5$이므로, 설계 거리가 최소 거리와 같다고 할 수 없습니다. 마찬가지로 $\delta = 8, \dots, 15$는 모두 반복 부호 $\{0, \mathbf{1}\}$을 줍니다.
:::

## 확인 질문

:::check[(3)에서 오류를 두 개까지 정정하는 BCH 부호 가운데 차원이 가장 큰 것은?]
오류를 두 개까지 정정하려면 [[minimum-distance-of-linear-code|선형 부호의 최소 거리]]의 (3)의 (ii)에 의해 $0$이 아닌 부호어의 무게가 모두 $5$ 이상이어야 한다. (3)의 BCH 부호 가운데 그런 것은 최소 거리가 $5$, $7$, $15$인 것이고, 그 가운데 차원이 가장 큰 것은 $\delta = 4, 5$인 BCH 부호로 차원이 $7$이다.
:::

:::check[(4)의 리드–솔로몬 부호에서 $a = 1$, $b = 1$인 부호어의 무게는?]
$(1 + 1, 1 + 2, 1 + 4, 1 + 3) = (2, 3, 0, 4)$이므로 무게는 $3$이고, 최소 거리 $3$과 맞는다.
:::

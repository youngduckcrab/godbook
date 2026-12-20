---
title: BCH 부호의 최소 거리와 차원
title_en: Minimum Distance and Dimension of BCH Codes
aliases: [BCH 부호의 최소 거리, BCH 부호의 차원, 설계 거리의 한계, minimum distance of BCH codes, dimension of BCH codes, BCH bound for BCH codes]
kind: theorem
proof: full
field: information-theory
msc: ["94B15", "94B65"]
level: undergrad
summary: "설계 거리가 δ 인 BCH 부호가 영부호가 아니면 최소 거리는 δ 이상이고 차원은 n − δ + 1 이하이다. 생성 다항식은 서로 다른 최소다항식 몇 개(δ − 1 개 이하)의 곱이어서 그 차수는 (δ − 1)[E : ι(F)] 이하이고, 차원은 n − (δ − 1)[E : ι(F)] 이상이다. b = 1 이면 q 의 배수인 지수는 빼도 되고, 이진에서 설계 거리가 2t + 1 이면 홀수 지수 t 개만 남는다."
requires: [set, function, finite-set, number-of-elements-is-unique, image-of-finite-set, subset-of-finite-set, division-theorem, field, ring-homomorphism, polynomial-ring, degree-of-a-polynomial, irreducible-polynomial, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, extension-field, element-of-order-n-in-extension-of-finite-field, least-common-multiple-of-polynomials, hamming-weight, block-code-and-minimum-distance, linear-code, minimum-distance-of-linear-code, error-detecting-and-correcting-capability, singleton-bound, cyclic-shift-and-cyclic-code, generator-polynomial-of-cyclic-code, dimension-of-cyclic-code, roots-of-cyclic-code, bch-bound, bch-code]
sources:
  - ref: judson-abstract-algebra
    loc: "22장 Finite Fields, 22.2절 Polynomial Codes 의 BCH Codes 소절, 정의 문단과 그 앞 문단, p.287; 22.2절 Polynomial Codes 소절의 Theorem 22.21, pp.286–287; Example 22.23, pp.288–289"
    checked: original
    note: "출처는 BCH 부호를 정의한 바로 뒤에 'By Theorem 22.21, the minimum distance of C is at least d' 라고 한 줄로 적는다(p.287). 이 항목의 (1)의 d_min(C) ≥ δ 가 이것이다. 22.2절의 BCH Codes 소절 앞에 있는 출처의 Theorem 22.21 은 생성 다항식이 ω 의 연속한 s 개의 거듭제곱을 근으로 가지면 최소 거리가 s + 1 이상이라고 진술한다. 같은 소절의 머리 문단(p.287)은 정보 단어의 길이가 231 이고 차수 24 인 다항식이 생성하는 (255, 231)-block code 인 BCH 부호를 들고 'This bch code will detect six errors' 라고 적는다. 예시 '길이 255인 설계 거리 7인 이진 BCH 부호'는 길이 255, 설계 거리 7 인 이진 BCH 부호의 차원이 231 이고 생성 다항식의 차수가 24 라는 것을 (5)와 근으로 정한 순환 부호의 (1)의 (viii)로 계산해, 출처의 수 (255, 231), 24 와 'will detect six errors' 에 맞춘 것이다. 출처의 정의는 d = 2r + 1 로 두고 g(x) = lcm[m₁(x), …, m_{2r}(x)] 를 잡는데, 이 항목의 (5)가 이 꼴에서 짝수 지수를 뺄 수 있다는 것이다. Example 22.23(pp.288–289)은 ω² 과 ω⁴ 가 m₁(x) 의 근이라고 적고 ω, ω³ 의 최소다항식만 곱해 g(x) 를 얻는데, 이것이 (5)의 t = 2 인 경우이다. 차원의 한계 (3)과 싱글턴 한계를 쓴 윗한계는 출처의 BCH Codes 소절에 진술로 나오지 않는다(검색어 dimension, degree, at most, lcm 으로 22장을 찾고 22.4절과 22.5절의 연습문제를 처음부터 읽었다)."
  - ref: sudan-algebra-algorithmic-coding-theory
    loc: "2절, Theorem 2.1 (Singleton bound)과 그 증명, pp.4–5"
    checked: original
    note: "(3)의 마지막 문장이 쓰는 싱글턴 한계는 이 사이트의 싱글턴 한계 항목의 (2)를 인용한 것이고, 그 항목은 이 출처의 Theorem 2.1 을 근거로 한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
최소 거리 $d_{\min}(C)$는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것이고, 해밍 무게 $\operatorname{wt}$는 [[hamming-weight|해밍 무게]]의 것이며, 선형 부호와 그 차원은 [[linear-code|선형 부호]]의 것이다. "$t$개 이하의 오류를 검출한다", "정정한다"는 [[error-detecting-and-correcting-capability|오류 검출과 정정의 능력]]의 것이다. $F$ 위의 최소다항식 $m_\beta$는 [[roots-of-cyclic-code|근으로 정한 순환 부호]]의 것이고, 최소공배수 $\operatorname{lcm}$은 [[least-common-multiple-of-polynomials|다항식의 최소공배수]]의 것이며, 유한집합 위의 곱 $\prod_{f \in T}$는 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이다. 차수 $\deg$와 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것이고, 차수 $[E : \iota(F)]$는 [[extension-field|확대체]]의 것이며, 원소의 개수 $|T|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

**설정.** $F$, $E$, $\iota$, $n$, $\omega$, $b$, $\delta$는 [[bch-code|BCH 부호]]의 정의의 것이고, $C$는 $\omega$, $b$, $\delta$로 정한 $F$ 위의 길이 $n$인 BCH 부호, $g = \operatorname{lcm}\{m_{\omega^i} : b \le i \le b + \delta - 2\}$는 그 생성 다항식이다. $q = |F|$, $K = [E : \iota(F)]$라 하고
$$
T = \{m_{\omega^i} : b \le i \le b + \delta - 2\}
$$
로 둔다($\omega$, $b$, $\delta$에 따라 정해지는, 이 항목 안의 이름이다). $k$는 $C$의 차원이다.

1. (최소 거리) $C$의 $0$이 아닌 모든 부호어 $c$에서 $\operatorname{wt}(c) \ge \delta$이다. $C \ne \{0\}$이라 하자. 그러면 $d_{\min}(C) \ge \delta$이고, $0$ 이상인 정수 $t$에 대하여 $\delta \ge 2t + 1$이면 $C$는 $t$개 이하의 오류를 정정하며, $\delta \ge t + 1$이면 $C$는 $t$개 이하의 오류를 검출한다.
2. (생성 다항식은 곱이다) $T$는 $F$ 위의 모닉 기약 다항식으로 이루어진 공집합이 아닌 유한집합이고 $|T| \le \delta - 1$이며,
   $$
   g = \prod_{f \in T} f
   $$
   이다.
3. (차수와 차원의 한계) $K \ge 1$이고, $T$의 모든 원소 $f$에서 $1 \le \deg f \le K$이며,
   $$
   \deg g \le |T| \cdot K \le (\delta - 1) K
   $$
   이다. 따라서 $k = n - \deg g$이고 $k \ge n - |T| \cdot K \ge n - (\delta - 1)K$이다. 또 $C \ne \{0\}$이면 $k \le n - \delta + 1$이다.
4. ($b = 1$이면 $q$의 배수인 지수를 뺀다) $b = 1$이면
   $$
   T = \{m_{\omega^i} : 1 \le i \le \delta - 1,\ q \nmid i\}
   $$
   이다.
5. (이진, 설계 거리 $2t + 1$) $F = \mathbb{Z}_2$이고 $b = 1$이며, $t$가 자연수이고 $\delta = 2t + 1$이라 하자. 그러면 $T = \{m_{\omega^{2j-1}} : 1 \le j \le t\}$이고 $|T| \le t$이며, $\deg g \le tK$, $k \ge n - tK$이다. $C \ne \{0\}$이면 $C$는 $t$개 이하의 오류를 정정하고 $2t$개 이하의 오류를 검출한다.
:::

:::english
Let $F$, $E$, $\iota$, $n$, $\omega$, $b$, $\delta$ be as in the definition of BCH codes, $C$ the BCH code determined by $\omega$, $b$, $\delta$, and $g = \operatorname{lcm}\{m_{\omega^i} : b \le i \le b + \delta - 2\}$ its generator polynomial. Put $q = |F|$, $K = [E : \iota(F)]$, $T = \{m_{\omega^i} : b \le i \le b + \delta - 2\}$, and let $k$ be the dimension of $C$.

1. (Minimum distance) Every nonzero codeword of $C$ has weight at least $\delta$. Suppose $C \ne \{0\}$. Then $d_{\min}(C) \ge \delta$, and for an integer $t \ge 0$, if $\delta \ge 2t + 1$ then $C$ corrects up to $t$ errors, and if $\delta \ge t + 1$ then $C$ detects up to $t$ errors.
2. (The generator polynomial is a product) $T$ is a nonempty finite set of monic irreducible polynomials over $F$ with $|T| \le \delta - 1$, and $g = \prod_{f \in T} f$.
3. (Bounds on degree and dimension) $K \ge 1$, $1 \le \deg f \le K$ for every $f \in T$, and $\deg g \le |T| K \le (\delta - 1)K$. Hence $k = n - \deg g \ge n - |T|K \ge n - (\delta - 1)K$. If $C \ne \{0\}$, then $k \le n - \delta + 1$.
4. (For $b = 1$, drop exponents divisible by $q$) If $b = 1$, then $T = \{m_{\omega^i} : 1 \le i \le \delta - 1,\ q \nmid i\}$.
5. (Binary, designed distance $2t + 1$) If $F = \mathbb{Z}_2$, $b = 1$, $t$ is a natural number and $\delta = 2t + 1$, then $T = \{m_{\omega^{2j-1}} : 1 \le j \le t\}$, $|T| \le t$, $\deg g \le tK$ and $k \ge n - tK$. If $C \ne \{0\}$, then $C$ corrects up to $t$ errors and detects up to $2t$ errors.
:::

## 직관

BCH 부호는 연속한 근 $\delta - 1$개를 요구해 만든 순환 부호이므로, [[bch-bound|BCH 한계]]가 곧바로 최소 거리를 $\delta$ 이상으로 보장합니다((1)). 남는 물음은 "그 대가로 차원을 얼마나 잃는가"입니다. 차원은 $n - \deg g$이므로 생성 다항식의 차수를 위에서 누르면 됩니다.

생성 다항식은 근마다 최소다항식을 모아 최소공배수를 잡은 것인데, 최소다항식은 모두 모닉 기약 다항식이어서 서로 다른 것들의 최소공배수는 그냥 곱입니다((2)). 최소다항식 하나의 차수는 $[E : \iota(F)]$를 넘지 않고, 곱하는 개수는 근의 개수 $\delta - 1$을 넘지 않으므로 $\deg g \le (\delta - 1)[E : \iota(F)]$입니다((3)).

이 한계는 근을 하나씩 따로 셀 때의 것이고, 실제로는 여러 근이 같은 최소다항식을 나눠 가집니다. $\beta$와 $\beta^q$의 최소다항식이 같으므로 $b = 1$이면 지수 $i$와 $qi$는 같은 다항식을 줍니다. 그래서 $q$의 배수인 지수는 빼도 됩니다((4)). 이진에서 설계 거리를 $2t + 1$로 잡으면 지수 $1, \dots, 2t$ 가운데 홀수 $t$개만 남아 $\deg g \le t[E : \iota(F)]$가 됩니다((5)). 설계 거리를 둘 늘릴 때마다 곱하는 최소다항식이 많아야 하나 늘어서 차원을 많아야 $[E : \iota(F)]$만큼 잃고, (1)이 보장하는 정정할 수 있는 오류의 개수는 하나 늘어납니다.

반대쪽으로 [[singleton-bound|싱글턴 한계]]는 최소 거리가 $\delta$ 이상인 선형 부호의 차원을 $n - \delta + 1$ 이하로 누릅니다((3)의 마지막 문장). 아래 예시의 길이 $255$, 설계 거리 $7$인 이진 BCH 부호는 차원이 $231$이어서 이 윗한계 $255 - 7 + 1 = 249$보다 작습니다. 윗한계와 같아지는 예가 다음 항목의 리드–솔로몬 부호이고, 거기서는 최소다항식이 모두 일차식입니다.

## 증명

:::idea
(1)은 BCH 한계를 그대로 쓴 것이다. (2)는 서로 다른 모닉 기약 다항식의 최소공배수가 곱이라는 것, (3)은 곱의 차수를 원소 수에 대한 귀납으로 누르는 것이다. (4)는 지수 $i$가 $q$의 배수이면 $i/q$로 내려가도 최소다항식이 같다는 것을 강한 귀납으로 되풀이한 것이다.
:::

:::proof
[[roots-of-cyclic-code|근으로 정한 순환 부호]]를 "근 항목", [[bch-code|BCH 부호]]를 "BCH 항목", [[least-common-multiple-of-polynomials|다항식의 최소공배수]]를 "lcm 항목", [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]을 "곱 항목", [[degree-of-a-polynomial|다항식의 차수]]를 "차수 항목"으로 줄여 부른다. $A = \{i \in \mathbb{Z} : b \le i \le b + \delta - 2\}$로 두면 $A$는 원소를 $\delta - 1$개 갖는 유한집합이고 $\delta \ge 2$이므로 공집합이 아니다. $T$는 $i \in A$에 $m_{\omega^i}$를 대응시키는 함수에 의한 $A$의 상이다.

**(1).** BCH 항목의 (2)의 (i)에 의해 $C$의 생성 다항식 $g$는 $b \le i \le b + \delta - 2$인 모든 $i$에서 $g^{\iota}(\omega^i) = 0$을 만족한다. [[bch-bound|BCH 한계]]의 (2)에 의해 $C$의 $0$이 아닌 모든 부호어의 무게는 $\delta$ 이상이고, $C \ne \{0\}$이면 $d_{\min}(C) \ge \delta$이다. 이제 $C \ne \{0\}$이라 하자. $C$는 선형 부호이고([[cyclic-shift-and-cyclic-code|순환 자리옮김과 순환 부호]]의 정의) [[linear-code|선형 부호]]의 (1)의 (iv)에 의해 차원이 $1$ 이상이므로 [[minimum-distance-of-linear-code|선형 부호의 최소 거리]]를 쓸 수 있다. $\delta \ge 2t + 1$이면 $0$이 아닌 모든 부호어의 무게가 $2t + 1$ 이상이므로 그 항목의 (3)의 (ii)에 의해 $C$는 $t$개 이하의 오류를 정정한다. $\delta \ge t + 1$이면 같은 (3)의 (i)에 의해 $t$개 이하의 오류를 검출한다.

**(2).** [[image-of-finite-set|유한집합의 상]]의 (1)에 의해 $T$는 유한집합이고 $|T| \le |A| = \delta - 1$이며, $A$가 공집합이 아니므로 $T$도 그렇다. 근 항목의 (1)의 (ii)에 의해 $T$의 원소는 모두 $F$ 위의 모닉 기약 다항식이고, 기약 다항식은 영다항식이 아니다. 따라서 $T$는 lcm 항목의 (1)의 조건을 만족하고, lcm 항목의 (5)에 의해 $g = \operatorname{lcm} T = \prod_{f \in T} f$이다.

**(3).** 근 항목의 (1)의 (ii)에 의해 모든 $i$에서 $1 \le \deg m_{\omega^i} \le K$이고, 특히 $K \ge 1$이다. 다음을 $|U|$에 대한 귀납으로 보인다.

> $U$가 유한집합이고 그 원소가 모두 차수가 $K$ 이하인 $F[X]$의 모닉 다항식이면, $\prod_{f \in U} f$는 모닉이고 그 차수는 $|U| \cdot K$ 이하이다.

$|U| = 0$이면 $U = \emptyset$이고 곱 항목의 (1)의 (ii)에 의해 곱은 $1$이며, $1$은 차수가 $0$인 모닉 다항식이다. $|U| = m + 1$이고 원소가 $m$개인 집합에서 주장이 성립한다고 하자. $U$는 공집합이 아니므로 $h \in U$가 있고, 곱 항목의 (6)의 (iii)에 의해 $\prod_{f \in U} f = \bigl(\prod_{f \in U - \{h\}} f\bigr)\, h$이다. $U - \{h\}$는 원소가 $m$개이므로 가정에 의해 앞의 곱은 차수가 $mK$ 이하인 모닉 다항식이고, 차수 항목의 (5)에 의해 두 모닉 다항식의 곱은 모닉이며 그 차수는 $mK + \deg h \le (m + 1)K$ 이하이다.

이것을 $U = T$에 쓰면 (2)에 의해 $\deg g \le |T| \cdot K$이고, (2)의 $|T| \le \delta - 1$과 $K \ge 1$에서 $|T| \cdot K \le (\delta - 1)K$이다. BCH 항목의 (2)의 (i)에 의해 $k = n - \deg g$이므로 $k \ge n - |T| \cdot K \ge n - (\delta - 1)K$이다. $C \ne \{0\}$이면 선형 부호의 (1)의 (iv)에 의해 $k \ge 1$이고, [[singleton-bound|싱글턴 한계]]의 (2)와 (1)에 의해 $k \le n - d_{\min}(C) + 1 \le n - \delta + 1$이다.

**(4).** $b = 1$이므로 $A = \{1, \dots, \delta - 1\}$이다. $T' = \{m_{\omega^i} : 1 \le i \le \delta - 1,\ q \nmid i\}$라 하면 $T' \subseteq T$이다. 거꾸로 다음을 $i$에 대한 강한 귀납으로 보인다.

> $i$가 자연수이면 $1 \le i' \le i$이고 $q \nmid i'$이며 $m_{\omega^{i'}} = m_{\omega^i}$인 정수 $i'$이 있다.

$q \nmid i$이면 $i' = i$로 된다. $q \mid i$이면 $i = q i''$인 정수 $i''$이 있고, $i \ge 1$, $q \ge 2$이므로 $1 \le i'' < i$이다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)의 (iii)에 의해 $\omega^i = (\omega^{i''})^q$이고, 근 항목의 (1)의 (vi)에 의해 $m_{\omega^i} = m_{\omega^{i''}}$이다. 귀납 가정을 $i''$에 쓰면 $1 \le i' \le i''$이고 $q \nmid i'$이며 $m_{\omega^{i'}} = m_{\omega^{i''}} = m_{\omega^i}$인 $i'$이 있다. 이제 $1 \le i \le \delta - 1$이면 그 $i'$도 $1 \le i' \le \delta - 1$이므로 $m_{\omega^i} = m_{\omega^{i'}} \in T'$이다. 따라서 $T \subseteq T'$이고 $T = T'$이다.

**(5).** (4)를 $q = 2$, $\delta - 1 = 2t$에 쓰면 $T = \{m_{\omega^i} : 1 \le i \le 2t,\ 2 \nmid i\}$이다. [[division-theorem|나눗셈 정리]]에 의해 $i = 2s + r$, $0 \le r < 2$인 정수 $s$, $r$이 하나뿐이다. $r = 0$이면 $2 \mid i$이고, $r = 1$인데 $i = 2s'$인 정수 $s'$이 있으면 $i = 2s' + 0$이 되어 나머지가 하나뿐이라는 것에 어긋나므로 $2 \nmid i$이다. 따라서 $2 \nmid i$인 것은 정확히 $i = 2j - 1$인 정수 $j$($j = s + 1$)가 있는 것이고, $1 \le 2j - 1 \le 2t$인 것은 $1 \le j \le t$인 것과 같다. 따라서 $T = \{m_{\omega^{2j-1}} : 1 \le j \le t\}$이고, 유한집합의 상의 (1)을 $\{1, \dots, t\}$에 쓰면 $|T| \le t$이다. (3)의 귀납 주장을 $U = T$에 쓰면 $\deg g \le tK$이고 $k = n - \deg g \ge n - tK$이다. $\delta = 2t + 1$이므로 마지막 문장은 (1)을 $t$와 $2t$에 쓴 것이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_2$의 원소 $[0], [1]$을 $0, 1$로 줄여 쓰고, [[roots-of-cyclic-code|근으로 정한 순환 부호]]를 "근 항목"으로 부릅니다.

:::example[길이 255인 설계 거리 7인 이진 BCH 부호]
$F = \mathbb{Z}_2$, $n = 255$라 합시다. $255$는 홀수이므로 $\mathbb{Z}_2$에서 $255 \cdot 1 = 1 \ne 0$이고, [[bch-code|BCH 부호]]의 (1)에 의해 위수가 $255$인 원소 $\omega$를 갖는 유한체 $E$와 $\iota$가 있습니다. $b = 1$, $t = 3$, $\delta = 7$로 잡으면 (5)에 의해 $T = \{m_\omega, m_{\omega^3}, m_{\omega^5}\}$입니다.

각 최소다항식의 차수는 근 항목의 (1)의 (viii)로 셉니다. $(\omega^j)^{2^d} = \omega^j$인 것은 [[element-of-order-n-in-extension-of-finite-field|유한체의 확대에서 위수가 n인 원소]]의 (2)의 (i)에 의해 $255 \mid j(2^d - 1)$인 것이고, $255 = 3 \cdot 5 \cdot 17$이므로 $j = 1, 3, 5$이면 이것은 각각 $255$, $85 = 5 \cdot 17$, $51 = 3 \cdot 17$이 $2^d - 1$을 나누는 것입니다. $1 \le d \le 7$에서 $2^d - 1$은 $1, 3, 7, 15, 31, 63, 127$이어서 $17$로 나누어떨어지지 않으므로, $j = 1, 3, 5$ 모두에서 그런 가장 작은 자연수는 $d = 8$입니다($2^8 - 1 = 255$). 따라서 $\deg m_\omega = \deg m_{\omega^3} = \deg m_{\omega^5} = 8$입니다.

세 다항식은 서로 다릅니다. 근 항목의 (1)의 (viii)에 의해 $m_{\omega^3} = m_\omega$이려면 $\omega^3 = \omega^{2^k}$인 $0 \le k \le 7$이 있어야 하고, 이것은 $3 \equiv 2^k \pmod{255}$이라는 뜻인데 $2^k$는 $1, 2, 4, \dots, 128$이어서 그렇지 않습니다. 같은 방식으로 $5$는 $2^k$와도, $3 \cdot 2^k$를 $255$로 나눈 나머지 $3, 6, 12, 24, 48, 96, 192, 129$와도 다릅니다. 그러면 (2)와 [[degree-of-a-polynomial|다항식의 차수]]의 (5)에 의해 $\deg g = 24$이고 차원은 $255 - 24 = 231$입니다. (1)에 의해 이 BCH 부호는 최소 거리가 $7$ 이상이어서 오류를 $3$개까지 정정하고 $6$개까지 검출합니다. 길이 $255$, 차원 $231$, 생성 다항식의 차수 $24$, 오류 $6$개의 검출은 출처가 BCH 부호의 쓰임으로 드는 블록 부호의 수와 같습니다.
:::

:::counterexample[설계 거리보다 최소 거리가 큰 BCH 부호]
[[bch-code|BCH 부호]]의 예시 '설계 거리 4인 길이 7인 이진 BCH 부호'의 생성 다항식은 $(X^3 + X + 1)(X^3 + X^2 + 1)$이고, 이것은 [[cyclic-code-examples|순환 부호의 예]]의 (1)에서 차원 $1$인 순환 부호의 생성 다항식입니다. 곱을 전개하면 $1 + X + X^2 + \dots + X^6$이므로 부호어 $1111111$이 들어 있고, 차원이 $1$이라 원소가 $2$개이므로 이 순환 부호는 $\{0000000, 1111111\}$이어서 최소 거리가 $7$입니다. 설계 거리 $4$는 최소 거리의 아래 한계일 뿐이고, (1)의 부등식은 등호가 아닐 수 있습니다.
:::

## 확인 질문

:::check[(3)의 한계 $k \ge n - (\delta - 1)K$가 아무 말도 하지 않는 경우는?]
$(\delta - 1)K \ge n$이면 오른쪽이 $0$ 이하이므로, 늘 참인 $k \ge 0$보다 나은 것을 주지 않는다. 예를 들어 위의 예시 '길이 255인 설계 거리 7인 이진 BCH 부호'처럼 $n = 255$이고 $\deg m_\omega = 8$이면 (3)에 의해 $K \ge 8$이므로, $\delta \ge 33$이면 $(\delta - 1)K \ge 256 > 255$이다.
:::

:::check[(5)에서 $t = 1$이면 무엇을 말하는가?]
$\delta = 3$이고 $T = \{m_\omega\}$이므로 $g = m_\omega$이다. 차원은 $n - \deg m_\omega \ge n - K$이고, $C \ne \{0\}$이면 오류를 하나까지 정정한다.
:::

---
title: 위수에서 인수 찾기
title_en: Factoring from the Order of an Element
aliases: [위수로 인수분해하기, 위수에서 실패하는 밑, 인수분해를 위수 찾기로 바꾸기, factoring by order finding, reduction of factoring to order finding]
kind: theorem
field: number-theory
msc: ["11Y05", "11A07", "81P68"]
level: undergrad
summary: 홀수 n ≥ 3 과 서로소인 a 의 위수 r 이 짝수 2h 이고 aʰ 이 법 n 에서 −1 과 합동이 아니면 gcd(aʰ − 1, n) 과 gcd(aʰ + 1, n) 은 1 과 n 사이의 약수이다. 이렇게 약수가 나오지 않는 a 는, n 의 서로 다른 소인수의 개수가 s 일 때 1 이상 n − 1 이하인 정수 가운데 많아야 φ(n)/2ˢ⁻¹ 개이다. s 가 1 이면 n 과 서로소인 모든 a 가 그런 a 이다.
requires: [prime-number, well-ordering-principle, even-and-odd, integer-cancellation, divisibility, greatest-common-divisor, coprime-divides-product, congruence-modulo-n, congruence-arithmetic, coprime-to-modulus, prime-power-divisors, integers-modulo-n, group-of-units-modulo-n, euler-phi-function, euler-phi-is-multiplicative, order-modulo-n, subset-of-finite-set, number-of-elements-is-unique, distinct-prime-factors-bound, square-roots-modulo-n, miller-rabin-bound, factoring-from-exponent-multiple]
proof: full
sources:
  - ref: watrous-quantum-information
    loc: "Lesson 7, 7.3절 Shor's algorithm, Factoring by order finding 소절, pp.227–229"
    checked: original
    note: "출처의 절차(p.228)는 a 를 2 이상 N − 1 이하에서 고르고, 위수 r 이 짝수이면 gcd(a^{r/2} − 1, N) 을 구한다. 출처는 실패하는 두 경우를 r 이 홀수인 것과, r 이 짝수이고 그 최대공약수가 1 인 것으로 적는다. (2)에 의해 이것은 이 항목의 위수에서 실패하는 밑과 같다. p.229 는 a^{r/2} − 1 과 a^{r/2} + 1 의 곱이 N 의 배수라는 것에서 약수가 나오는 까닭을 설명한다. 실패할 확률이 서로 다른 소인수의 개수 m 에 대하여 2^{−(m−1)} 이하라는 것(p.228)은 기초 정수론으로 증명할 수 있다고만 적고 증명하지 않는다. 같은 쪽에 소수의 거듭제곱에는 이 방법이 도움이 되지 않고 홀수라는 가정이 필요하다는 말이 있다. 반례 '소수의 거듭제곱 $n = 27$'과 '짝수 $n = 10$'이 그 경우이다."
  - ref: de-wolf-quantum-computing
    loc: "5.2절 Reduction from factoring to period-finding, pp.37–38"
    checked: original
    note: "홀수이고 소수의 거듭제곱이 아닌 수에서 위수가 짝수이고 두 수 x^{r/2} ± 1 이 모두 그 수의 배수가 아닐 확률이 1/2 이상이라는 것을 다른 책을 가리켜 적고 증명하지 않는다. p.38 은 그때 두 최대공약수가 1 도 그 수 자신도 아닌 약수라는 것을 이끌어 낸다. (2)의 (i)가 같은 내용이다."
  - ref: sqir-verified-quantum-algorithms
    loc: "examples/shor/Reduction.v:2398, reduction_factor_order_finding"
    checked: original
    note: "출처의 형식 증명은 n = p^k · q(p 는 홀수인 소수, q > 2, 서로소)에서 약수를 얻는 a 가 절반 이상이라는 것이다. 증명은 두 법 p^k 와 q 에서의 위수를 나누는 2 의 거듭제곱을 견준다(같은 파일의 831행 d2p_neq_sufficient, 2186행 d2p_half). 이 항목은 그 길 대신 (3)으로 위수의 조건을 φ(n) 의 홀수 부분에 대한 조건으로 바꾸고, 밀러–라빈 판정에서 센 부분군의 크기를 쓴다. 그래서 상수가 1/2 이 아니라 1/2^{s−1} 로 나온다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
합성수는 [[prime-number|소수]], 합동은 [[congruence-modulo-n|합동]], $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것이고, $0$ 이상인 정수를 지수로 하는 정수의 거듭제곱은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. $\operatorname{ord}_n(a)$는 [[order-modulo-n|법 n에서의 위수]], $\varphi$는 [[euler-phi-function|오일러 피 함수]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이고, 서로 다른 소인수의 개수는 [[distinct-prime-factors-bound|서로 다른 소인수의 개수]]의 (1)의 것이다.

$n \ge 3$이 홀수이고, $n$의 서로 다른 소인수의 개수가 $s$라 하자. $s \ge 1$이다.

**정의.** $a$가 $\gcd(a, n) = 1$인 정수이고 $r = \operatorname{ord}_n(a)$라 하자. 다음 둘 가운데 하나가 성립할 때, 그리고 그때에만, $a$를 $n$에 대하여 **위수에서 실패하는 밑**이라 한다.
- $r$이 홀수이다.
- $r = 2h$인 자연수 $h$가 있고 $a^h \equiv -1 \pmod n$이다.

$1 \le a \le n - 1$이고 $\gcd(a, n) = 1$이며 위수에서 실패하는 밑인 정수 $a$ 전체의 집합을 $W_n$이라 하자. 다음이 성립한다.

1. (합동인 밑) $\gcd(a, n) = 1$이고 $b \equiv a \pmod n$이면 $\gcd(b, n) = 1$이고, $b$가 위수에서 실패하는 밑인 것은 정확히 $a$가 위수에서 실패하는 밑일 때이다.
2. (약수) $\gcd(a, n) = 1$이고 $\operatorname{ord}_n(a) = 2h$인 자연수 $h$가 있다고 하자.
   - (i) $a$가 위수에서 실패하는 밑이 아니면
     $$
     \begin{gathered}
     1 < \gcd(a^h - 1, n) < n, \\
     1 < \gcd(a^h + 1, n) < n
     \end{gathered}
     $$
     이다. 따라서 이때 $n$은 합성수이다.
   - (ii) $a$가 위수에서 실패하는 밑이면 $\gcd(a^h - 1, n) = 1$이고 $\gcd(a^h + 1, n) = n$이다.
3. ($\varphi(n)$의 홀수 부분) $\varphi(n) = 2^K u$인 자연수 $K$와 홀수인 자연수 $u$가 하나씩 있다. $\gcd(a, n) = 1$인 정수 $a$가 위수에서 실패하는 밑인 것은 정확히 $a^u \equiv 1 \pmod n$이거나, $a^{2^i u} \equiv -1 \pmod n$인 정수 $0 \le i \le K - 1$이 있을 때이다. 따라서 $W_n$은 [[factoring-from-exponent-multiple|모든 단원에 통하는 지수로 인수분해하기]]의 (2)에서 $M = \varphi(n)$으로 둘 때의 실패하는 밑 전체의 집합과 같다.
4. (개수) $W_n$은 유한집합이고
   $$
   2^{s-1}\,|W_n| \le \varphi(n) \le n - 1
   $$
   이다. 특히 $s \ge 2$이면 $2|W_n| \le \varphi(n)$이다.
5. (소수의 거듭제곱) $s = 1$이면 $\gcd(a, n) = 1$인 모든 정수 $a$가 위수에서 실패하는 밑이고 $|W_n| = \varphi(n)$이다.
:::

:::english
Let $n \ge 3$ be odd, and let $s$ be the number of distinct prime factors of $n$, so that $s \ge 1$.

**Definition.** Let $a$ be an integer with $\gcd(a, n) = 1$ and let $r = \operatorname{ord}_n(a)$. We say that $a$ **fails at the order** (for $n$) if and only if one of the following holds.
- $r$ is odd.
- $r = 2h$ for a positive integer $h$, and $a^h \equiv -1 \pmod n$.

Let $W_n$ be the set of integers $a$ with $1 \le a \le n - 1$ and $\gcd(a, n) = 1$ that fail at the order. Then the following hold.

1. (Congruent bases) If $\gcd(a, n) = 1$ and $b \equiv a \pmod n$, then $\gcd(b, n) = 1$, and $b$ fails at the order if and only if $a$ does.
2. (Factors) Suppose $\gcd(a, n) = 1$ and $\operatorname{ord}_n(a) = 2h$ for a positive integer $h$.
   - (i) If $a$ does not fail at the order, then
     $$
     \begin{gathered}
     1 < \gcd(a^h - 1, n) < n, \\
     1 < \gcd(a^h + 1, n) < n.
     \end{gathered}
     $$
     Hence $n$ is composite in this case.
   - (ii) If $a$ fails at the order, then $\gcd(a^h - 1, n) = 1$ and $\gcd(a^h + 1, n) = n$.
3. (The odd part of $\varphi(n)$) There are a unique positive integer $K$ and a unique odd positive integer $u$ with $\varphi(n) = 2^K u$. An integer $a$ with $\gcd(a, n) = 1$ fails at the order if and only if $a^u \equiv 1 \pmod n$ or $a^{2^i u} \equiv -1 \pmod n$ for some integer $0 \le i \le K - 1$. Hence $W_n$ is the set of all failing bases of part (2) of the theorem on factoring from a universal exponent, taken with $M = \varphi(n)$.
4. (Counting) $W_n$ is finite and
   $$
   2^{s-1}\,|W_n| \le \varphi(n) \le n - 1.
   $$
   In particular $2|W_n| \le \varphi(n)$ if $s \ge 2$.
5. (Prime powers) If $s = 1$, then every integer $a$ with $\gcd(a, n) = 1$ fails at the order, and $|W_n| = \varphi(n)$.
:::

## 직관

$a$의 위수가 $r = 2h$이면 $n$은 $a^{2h} - 1 = (a^h - 1)(a^h + 1)$을 나눕니다. 위수의 뜻에 의해 $n$은 앞의 인수 $a^h - 1$을 나누지 않습니다. 뒤의 인수 $a^h + 1$도 나누지 않는다면 $n$의 소인수들이 두 인수에 갈라져 들어가 있고, 최대공약수를 구하면 그 갈라진 조각이 나옵니다. 곧 위수를 아는 것이 법 $n$에서 $1$의 제곱근 $a^h$ 하나를 주고, 그것이 $\pm 1$이 아니면 $n$의 약수가 됩니다.

운이 나쁜 경우는 둘입니다. 위수가 홀수여서 반으로 나눌 수 없거나, 반으로 나눈 거듭제곱이 하필 $-1$인 경우입니다. (4)는 이런 $a$가 얼마나 되는지를 셉니다. $n$과 서로소인 $a$ 가운데 실패하는 것의 비율은 서로 다른 소인수가 둘이면 $\tfrac{1}{2}$ 이하, 셋이면 $\tfrac{1}{4}$ 이하입니다.

세는 방법은 새로 만들지 않아도 됩니다. (3)에 의해 실패한다는 것은 $a$를 $\varphi(n)$의 홀수 부분 $u$만큼 거듭제곱한 뒤 제곱을 되풀이할 때 처음부터 $1$이거나 도중에 $-1$을 지난다는 것과 같습니다. 이것은 밀러–라빈 판정을 통과하는 밑의 모양이고, 그런 밑이 얼마나 적은지는 [[miller-rabin-bound|강한 판정을 통과하는 밑은 넷 가운데 하나를 넘지 않는다]]에서 이미 세었습니다.

[[factoring-from-exponent-multiple|모든 단원에 통하는 지수로 인수분해하기]]와 견주면, 그 항목의 절차에는 $n$과 서로소인 모든 $a$에 통하는 지수 $M$ 하나가 필요하고, 여기서는 고른 $a$ 하나의 위수만 필요합니다. (3)은 두 방법이 실패하는 밑이 $M = \varphi(n)$일 때 똑같다고 말합니다.

## 증명

:::idea
(2)는 $x = a^h$가 $1$의 제곱근이면서 $\pm 1$이 아니라는 것이다. (4)는 $\varphi(n) = 2^K u$로 쓸 때 위수에서 실패하는 밑이 모두 밀러–라빈 어림의 부분군 $D_u(n)$에 들고, 그 부분군의 크기가 $\varphi(n)$의 $2^{s-1}$분의 $1$ 이하라는 것이다.
:::

:::hint
$r$은 $\varphi(n) = 2^K u$를 나눕니다. $r$에서 $2$를 모두 떼어 낸 홀수는 $u$를 나눕니다.
:::

:::hint
$y^2 \equiv 1$이고 $w$가 홀수이면 $y^w \equiv y$입니다. $y = a^h$에 쓰면 (3)의 두 방향이 모두 나옵니다.
:::

:::proof
합동은 따로 적지 않으면 법 $n$의 것이다. 정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것이고, 모든 정수가 짝수와 홀수 가운데 정확히 하나라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. 지수법칙은 소수의 거듭제곱과 그 약수의 (1)의 것이다. $n \ne 1$이므로 서로 다른 소인수의 개수의 (1)에 의해 $s \ge 1$이다. $n \ge 3$은 $2$를 나누지 않으므로 $1 \not\equiv -1$이다.

**홀수 제곱.** $y$가 $y^2 \equiv 1$인 정수이고 $w$가 홀수인 자연수이면 $y^w \equiv y$이다. $w = 2c + 1$, $c \ge 0$으로 쓰면 $y^w = (y^2)^c \cdot y$이고, [[congruence-arithmetic|합동의 계산]]의 (5)와 (2)에 의해 이것은 $1^c \cdot y = y$와 합동이기 때문이다($c = 0$이면 $y^w = y$이다). 이것을 "홀수 제곱"이라 부르며 쓴다.

**(1)** 법 n에서의 위수의 (5)에 의해 $\gcd(b, n) = 1$이고 $\operatorname{ord}_n(b) = \operatorname{ord}_n(a)$이다. 이 위수가 $2h$이면 합동의 계산의 (5)에 의해 $b^h \equiv a^h$이다. 따라서 정의의 두 조건은 $a$와 $b$에서 같다.

**(2)** $r = 2h = \operatorname{ord}_n(a)$이고 $x = a^h$라 하자. 법 n에서의 위수의 (1)에 의해 $x^2 = a^{2h} \equiv 1$이다. $h \ge 1$이므로 $h < 2h = r$이고, 같은 (1)에 의해 $x = a^h \not\equiv 1$이다. $r$은 짝수이므로 홀수가 아니고, $r = 2h$인 $h$는 하나뿐이다([[integer-cancellation|정수의 소거]]의 2). 따라서 $a$가 위수에서 실패하는 밑인 것은 정확히 $x \equiv -1$일 때이다.

(i) $x \not\equiv -1$이므로 [[square-roots-modulo-n|법 n의 제곱근의 개수]]의 (6)에 의해 두 줄의 부등식이 성립하고 $n$은 합성수이다.

(ii) $x \equiv -1$이므로 $n \mid x + 1$이다. $n$은 $x + 1$과 $n$의 공약수이고 $n$의 양의 약수는 $n$ 이하이므로 $\gcd(x + 1, n) = n$이다. $d = \gcd(x - 1, n)$이라 하자. $d \mid n$이고 $n \mid x + 1$이므로 $d$는 $(x + 1) - (x - 1) = 2$를 나눈다. 따라서 $d$는 $1$이거나 $2$이다. $n$은 홀수이므로 $2 \nmid n$이고, $d = 1$이다.

**(3)** $n \ge 3$이므로 [[euler-phi-is-multiplicative|오일러 피 함수는 곱셈적이다]]의 (5)에 의해 $\varphi(n)$은 짝수이다. 소수의 거듭제곱과 그 약수의 (5)를 $p = 2$로 쓰면 $\varphi(n) = 2^K u$이고 $u$가 홀수인 정수 $K \ge 0$과 자연수 $u$가 하나씩 있고, $\varphi(n)$이 짝수이므로 $K \ge 1$이다.

$r = \operatorname{ord}_n(a)$라 하고, 같은 (5)로 $r = 2^j r'$($j \ge 0$, $r'$은 홀수인 자연수)이라 쓰자. 먼저 $l \ge 0$이고 $r \mid 2^l u$이면 $j \le l$이고, $u = r'w$인 홀수인 자연수 $w$가 있음을 보인다. 이것을 "홀수 부분의 나눔"이라 부른다. $2^j \mid r$이므로 $2^j \mid 2^l u$이고, 소수의 거듭제곱과 그 약수의 (5)를 자연수 $2^l u$에 쓰면 $j \le l$이다. $r' \mid 2^l u$이고 같은 항목의 (4)에 의해 $\gcd(2^l, r') = 1$이므로, [[coprime-divides-product|서로소인 수와 곱의 약수]]에 의해 $r' \mid u$이다. $u = r'w$로 쓰면 $u$, $r'$이 양수이므로 $w$는 자연수이고((Z2), (Z5)), $w$가 짝수이면 $u$가 짝수가 되므로 $w$는 홀수이다.

*위수에서 실패하는 밑이면 조건이 성립한다.* 법 n에서의 위수의 (4)에 의해 $r \mid \varphi(n) = 2^K u$이다. 홀수 부분의 나눔을 $l = K$로 써서 $j \le K$와 $u = r'w$를 얻는다. $r$이 홀수이면 $j = 0$이고 $r = r'$이므로 $r \mid u$이고, 법 n에서의 위수의 (2)에 의해 $a^u \equiv 1$이다. $r = 2h$이고 $a^h \equiv -1$이면 $r$이 짝수이므로 $j \ge 1$이고, $2h = 2 \cdot 2^{j-1}r'$에서 $h = 2^{j-1}r'$이다(정수의 소거의 2). $(a^h)^2 \equiv 1$이고 $w$는 홀수이므로 홀수 제곱에 의해
$$
a^{2^{j-1}u} = a^{hw} = (a^h)^w \equiv a^h \equiv -1
$$
이다. $i = j - 1$로 두면 $0 \le i \le K - 1$이다.

*조건이 성립하면 위수에서 실패하는 밑이다.* $a^u \equiv 1$이면 법 n에서의 위수의 (2)에 의해 $r \mid u$이다. $u$가 홀수이므로 $r$도 홀수이다. 이제 $0 \le i \le K - 1$이고 $a^{2^i u} \equiv -1$이라 하자. 제곱하면 $a^{2^{i+1}u} \equiv 1$이므로 $r \mid 2^{i+1}u$이고, $-1 \not\equiv 1$이므로 $r \nmid 2^i u$이다(법 n에서의 위수의 (2)). 홀수 부분의 나눔을 $l = i + 1$로 써서 $j \le i + 1$과 $u = r'w$를 얻는다. $j \le i$이면
$$
2^i u = 2^{i-j} \cdot 2^j r' \cdot w = r \cdot 2^{i-j}w
$$
이므로 $r \mid 2^i u$가 되어 어긋난다. 따라서 $j = i + 1$이고, $h = 2^i r'$으로 두면 $r = 2h$이고 $2^i u = hw$이다. $(a^h)^2 = a^r \equiv 1$이고 $w$는 홀수이므로 홀수 제곱에 의해 $a^h \equiv (a^h)^w = a^{2^i u} \equiv -1$이다. 따라서 $a$는 위수에서 실패하는 밑이다.

*마지막 문장.* 법 n에서의 위수의 (4)와 (2)에 의해 $\gcd(a, n) = 1$인 모든 $a$에서 $a^{\varphi(n)} \equiv 1$이므로, 모든 단원에 통하는 지수로 인수분해하기의 (2)를 $M = \varphi(n)$으로 쓸 수 있고 그 $K$, $u$는 여기의 $K$, $u$이다. 그 (2)에 의해 $1 \le a \le n - 1$인 $a$가 실패하는 밑인 것은 정확히 $\gcd(a, n) = 1$이고 위의 조건이 성립할 때이다. 이것은 $a \in W_n$이라는 것과 같다.

**(4)** $W_n \subseteq \{1, \dots, n - 1\}$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $W_n$은 유한집합이다. (3)의 $u$로 [[miller-rabin-bound|강한 판정을 통과하는 밑은 넷 가운데 하나를 넘지 않는다]]의 집합 $D_u(n) \subseteq U(n)$을 잡는다. $a \in W_n$이면 (3)에 의해 $a^u \equiv 1$이거나 $a^{2^i u} \equiv -1$인 $i \ge 0$이 있으므로, 그 항목의 (2)에 의해 $[a] \in D_u(n)$이다. $a$에 $[a]$를 대응시키는 함수 $W_n \to D_u(n)$은 단사이다. $a, b \in W_n$이고 $[a] = [b]$이면 $a \equiv b$이고(법 n에서의 위수의 (10)), 둘 다 $1$ 이상 $n - 1$ 이하이므로 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 5에 의해 $a = b$이기 때문이다. 따라서 원소의 개수의 유일성의 3에 의해 $|W_n| \le |D_u(n)|$이다.

같은 항목의 (3)에 의해 $\varphi(n) = 2^{s-1}C\,|D_u(n)|$인 자연수 $C$가 있다(그 항목의 $s$도 $n$의 소인수 전체를 겹치지 않게 늘어놓은 것의 길이이고, $C = c_1 c_2 \cdots c_s$이다). $C \ge 1$이므로 (Z3)에 의해
$$
2^{s-1}|W_n| \le 2^{s-1}|D_u(n)| \le \varphi(n)
$$
이다. $n \ge 2$이므로 오일러 피 함수의 (3)에 의해 $P_n \subseteq \{1, \dots, n - 1\}$이고, 유한집합의 부분집합의 1에 의해 $\varphi(n) = |P_n| \le n - 1$이다. $s \ge 2$이면 $2 \le 2^{s-1}$이므로 $2|W_n| \le \varphi(n)$이다.

**(5)** $s = 1$이고 $\gcd(a, n) = 1$이라 하자. $r = \operatorname{ord}_n(a)$가 홀수이면 $a$는 위수에서 실패하는 밑이다. $r$이 짝수이면 $r = 2h$인 자연수 $h$가 있고, (2)의 증명 첫머리에서 본 것처럼 $x = a^h$는 $x^2 \equiv 1$, $x \not\equiv 1$이다. 법 n의 제곱근의 개수의 (5)의 (i)에 의해 $x \equiv -1$이므로 $a$는 위수에서 실패하는 밑이다. 따라서 $W_n = \{a : 1 \le a \le n - 1,\ \gcd(a, n) = 1\}$이고, 이것은 오일러 피 함수의 (3)에 의해 $P_n$이므로 $|W_n| = \varphi(n)$이다.
:::

## 예시와 반례

:::example[$n = 35$에서 밑 $2$, $11$, $19$]
$2$의 거듭제곱을 $35$로 나눈 나머지는 $2, 4, 8, 16, 32, 29, 23, 11, 22, 9, 18, 1$이므로 $\operatorname{ord}_{35}(2) = 12$, $h = 6$입니다. $2^6 \equiv 29$는 $-1 \equiv 34$와 합동이 아니므로 (2)의 (i)에 의해 약수가 나옵니다. 실제로 $\gcd(28, 35) = 7$이고 $\gcd(30, 35) = 5$입니다.

$11^2 = 121 \equiv 16$, $11^3 \equiv 176 \equiv 1$이므로 $\operatorname{ord}_{35}(11) = 3$은 홀수입니다. $19^2 = 361 \equiv 11$, $19^3 \equiv 209 \equiv 34 \equiv -1$이므로 $\operatorname{ord}_{35}(19) = 6$이고 $19^3 \equiv -1$입니다. $11$과 $19$는 위수에서 실패하는 밑입니다.

$\varphi(35) = 24 = 2^3 \cdot 3$이므로 (3)의 $u$는 $3$이고, 실패하는 밑은 $a^3 \equiv 1$, $a^3 \equiv -1$, $a^6 \equiv -1$, $a^{12} \equiv -1$ 가운데 하나를 만족하는 $a$입니다. 하나씩 계산하면 $W_{35} = \{1, 11, 16, 19, 24, 34\}$입니다. $s = 2$이고 $2 \cdot 6 = 12 \le 24$입니다.
:::

:::example[$n = 33$에서 (4)의 등호]
$\varphi(33) = 20 = 2^2 \cdot 5$이고 $u = 5$입니다. $a^5 \equiv 1 \pmod{33}$인 것은 $1, 4, 16, 25, 31$이고, $a^5 \equiv -1$인 것은 그 부호를 바꾼 $32, 29, 17, 8, 2$입니다. $a^{10} \equiv -1 \pmod{33}$이면 $3$으로 나눈 나머지에서 제곱수 $(a^5)^2$이 $2$와 합동이어야 하는데, 제곱수를 $3$으로 나눈 나머지는 $0$이나 $1$이므로 그런 $a$는 없습니다. 따라서 $|W_{33}| = 10$이고 $2^{s-1}|W_{33}| = 20 = \varphi(33)$입니다. (4)의 상수 $2^{s-1}$은 $s = 2$일 때 더 큰 수로 바꿀 수 없습니다.
:::

:::counterexample[소수의 거듭제곱 $n = 27$]
$s = 1$이면 위수를 알아도 약수를 얻지 못합니다. $\operatorname{ord}_{27}(2) = 18$이고 $2^9 = 512 = 18 \cdot 27 + 26 \equiv -1 \pmod{27}$입니다. (5)에 의해 $27$과 서로소인 $18$개의 밑이 모두 위수에서 실패합니다. $27$은 합성수이므로, $n$이 홀수인 합성수라는 것만으로는 위수에서 실패하지 않는 밑이 있다고 할 수 없습니다.
:::

:::counterexample[짝수 $n = 10$]
$n$이 홀수라는 가정은 뺄 수 없습니다. $10 = 2 \cdot 5$의 서로 다른 소인수는 둘이지만, $10$과 서로소인 $1, 3, 7, 9$의 위수는 차례로 $1, 4, 4, 2$이고 $3^2 \equiv 7^2 \equiv 9^1 \equiv -1 \pmod{10}$입니다. 같은 정의를 쓰면 넷이 모두 실패하고, $2 \cdot 4 = 8$은 $\varphi(10) = 4$ 이하가 아닙니다.
:::

## 확인 질문

:::check[$a = n - 1$은 왜 언제나 위수에서 실패하는 밑입니까?]
$a \equiv -1$이고 $1 \not\equiv -1$이므로 위수는 $2$입니다. $h = 1$이고 $a^1 \equiv -1$이므로 정의의 둘째 조건이 성립합니다. $a = 1$은 위수가 $1$, 곧 홀수여서 역시 실패합니다.
:::

:::check[$n = 105$에서 $W_{105}$의 원소는 많아야 몇 개입니까?]
$105 = 3 \cdot 5 \cdot 7$이므로 $s = 3$이고 $\varphi(105) = 2 \cdot 4 \cdot 6 = 48$입니다. (4)에 의해 $4|W_{105}| \le 48$, 곧 $12$개 이하입니다. 실제로는 $1, 16, 46, 59, 89, 104$의 여섯 개입니다.
:::

:::check[$\gcd(a, n) > 1$인 $a$를 고르면 어떻게 됩니까?]
$1 \le a \le n - 1$이면 위수를 볼 것도 없이 $\gcd(a, n)$이 $1$보다 크고 $n$보다 작은 약수입니다. 그래서 $s \ge 2$일 때 $1$ 이상 $n - 1$ 이하인 $a$ 가운데 약수를 주지 못하는 것은 $W_n$의 원소뿐이고, 그 개수는 (4)에 의해 $\tfrac{n - 1}{2}$ 이하입니다.
:::

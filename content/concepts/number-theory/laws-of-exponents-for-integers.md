---
title: 정수의 지수법칙
title_en: Laws of Exponents for Integers
aliases: [정수의 거듭제곱의 지수법칙, 거듭제곱의 곱, 거듭제곱의 거듭제곱, 곱의 거듭제곱, laws of exponents for integers]
kind: theorem
field: number-theory
msc: ["11"]
level: undergrad
summary: 정수 a, b와 자연수 m, k에 대하여 거듭제곱이 a^(k+1) = aᵏ·a, a^(m+k) = aᵐ·aᵏ, (aᵐ)ᵏ = a^(mk), (ab)ᵏ = aᵏbᵏ를 만족하고, aᵐ이 법 n에 대해 c와 합동이면 a^(mk)는 cᵏ와 합동이라는 것을 귀납법으로 증명한다.
requires: [congruence-arithmetic, finite-product, mathematical-induction, prime-number, well-ordering-principle, even-and-odd, congruence-modulo-n, congruence-is-an-equivalence-relation, division-theorem]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 2.3.2절 How to Compute a^m (mod n), 첫 문단(p.34), Algorithm 2.3.13 과 Example 2.3.14 (pp.35–36). 2.1절 Definition 2.1.16 뒤의 문단(p.25)과 SAGE Example 2.1.17 (p.26)
    checked: original
    note: "출처는 음이 아닌 정수 m 에 대한 a^m 을 a · a · · · a 로 적고(p.34), Algorithm 2.3.13(p.35)에서 a^m 을 a^(2^i) 들의 곱으로 쓰고 a^(2^2) = (a^2)^2, a^(2^3) = (a^(2^2))^2 로 계산한다. Example 2.3.14(p.35)는 7^40 ≡ 1 (mod 100) 에서 7^91 ≡ 7^(40+40+11) ≡ 7^11 (mod 100) 을 얻는다. 이 계산들이 쓰는 지수법칙((2), (3), (6))을 출처는 명제로 진술하거나 증명하지 않는다(검색어 'exponent' 8건은 이산 로그, RSA 의 공개 지수, 'exponentially', 소인수분해의 지수, 페르마의 마지막 정리의 지수 4 를 가리키고, 'laws of', 'rules of', 'power of a product', 'a^m a^n' 꼴은 0건이며, 2.6절 연습문제 2.1–2.33 을 처음부터 읽었다). 이 항목의 진술과 귀납법 증명은 이 사이트가 썼다. 출처는 지수 0 을 허락하지만 이 항목은 정수론 입문의 거듭제곱을 따라 자연수 지수만 다룬다. 2.1절의 Definition 2.1.16 뒤의 문단(p.25)도 x^j ≡ x^i (mod n) 에서 x 들을 소거해 x^(j−i) ≡ 1 을 얻는데, 여기에 x^j = x^i · x^(j−i) 꼴((2))이 말없이 쓰인다. 예시 '법 7에서 2의 거듭제곱'의 2^14 ≡ 2^2 (mod 7) 과 확인 질문 '$5^2 \\equiv 1 \\pmod 8$을 써서 $5^{11}$을 $8$로 나눈 나머지를 구하라.'는 Example 2.3.14 의 7^91 ≡ 7^11 (mod 100) 과 같은 발상이다(1 과 합동인 거듭제곱을 지수에서 떼어 낸다). 같은 현상(거듭제곱의 나머지가 되풀이된다)을 SAGE Example 2.1.17(p.26)은 법 10 에서 3 의 거듭제곱으로 보이고, 연습문제 2.30(p.47, 3^45 의 끝 두 자리)도 같은 종류의 계산을 묻는다."
  - ref: hammack-book-of-proof
    loc: 8장 연습문제 19 (p.171)와 그 풀이 (Solutions, p.330)
    checked: original
    note: "출처의 풀이(p.330)는 정수 n 에 대하여 9^n = (3^2)^n = 3^(2n) 이라고 쓴다. 이 항목의 (3)과 같은 꼴의 지수법칙을 증명 없이 쓰는 곳이다(출처의 n 은 음의 정수일 수도 있고, 이 항목은 자연수 지수만 다룬다). 검색어 'exponent' 0건, 'laws of'(논리의 법칙 1건뿐), 'power of a product' 0건, 'integer power' 2건(이항정리 p.92 와 이 풀이)."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(지수 범위를 자연수로 둔 결정, 예의 합동 계산). 독립 검토 없음"
added: 2026-12-01
---

:::statement
정수 $a$와 자연수 $k$에 대한 **거듭제곱** $a^k$는 [[congruence-arithmetic|합동의 계산]]의 진술에서 정한 것, 곧 모든 자리가 $a$인 길이 $k$인 열의 [[finite-product|유한 곱]]이다. $a^0$은 여기서도 정의하지 않는다. 아래에서 $a$, $b$는 정수이고 $m$, $k$는 자연수이다. 그러면 $m + k$와 $mk$는 자연수이고 다음이 성립한다.

1. $a^1 = a$이고 $a^{k+1} = a^k \cdot a$이다. $a^k$는 정수이다.
2. $a^{m+k} = a^m \cdot a^k$이다.
3. $(a^m)^k = a^{mk}$이다.
4. $(ab)^k = a^k b^k$이다.
5. $1^k = 1$이다. $a$가 자연수이면 $a^k$도 자연수이다.
6. (합동) $n$이 자연수이고 $c$가 정수이며 $a^m \equiv c \pmod n$이면 $a^{mk} \equiv c^k \pmod n$이다([[congruence-modulo-n|합동]]). 특히 $a^m \equiv 1 \pmod n$이면 $a^{mk} \equiv 1 \pmod n$이고, 모든 자연수 $j$에 대하여 $a^{mk + j} \equiv a^j \pmod n$이다.
:::

:::english
For an integer $a$ and a natural number $k$, the **power** $a^k$ is the one defined in the statement of the entry on congruence arithmetic, namely the finite product of the sequence of length $k$ all of whose terms are $a$. We do not define $a^0$ here either. Below, $a$ and $b$ are integers and $m$ and $k$ are natural numbers. Then $m + k$ and $mk$ are natural numbers, and the following hold.

1. $a^1 = a$ and $a^{k+1} = a^k \cdot a$. The power $a^k$ is an integer.
2. $a^{m+k} = a^m \cdot a^k$.
3. $(a^m)^k = a^{mk}$.
4. $(ab)^k = a^k b^k$.
5. $1^k = 1$. If $a$ is a natural number, then so is $a^k$.
6. (Congruences) If $n$ is a natural number, $c$ is an integer, and $a^m \equiv c \pmod n$, then $a^{mk} \equiv c^k \pmod n$. In particular, if $a^m \equiv 1 \pmod n$, then $a^{mk} \equiv 1 \pmod n$, and $a^{mk + j} \equiv a^j \pmod n$ for every natural number $j$.
:::

## 직관

$a^m$은 $a$를 $m$번 곱한 것입니다. 상자에 같은 구슬을 $m$개 넣고 이어서 $k$개를 더 넣으면 구슬은 $m + k$개이듯, $a$를 $m$번 곱한 뒤 $k$번 더 곱하면 $a$를 $m + k$번 곱한 것이 됩니다((2)). 구슬 $m$개짜리 묶음을 $k$개 모으면 구슬이 $mk$개인 것이 (3)입니다. 비유가 정의와 맞는 곳은 "구슬을 넣는 순서"가 유한 곱의 정의에서 오른쪽 끝에 한 항씩 곱해 나가는 규칙에 해당한다는 점입니다.

그런데 거듭제곱은 "앞의 곱에 $a$를 하나 더 곱한다"는 재귀로 정해져 있으므로, "$m$번 곱한 것과 $k$번 곱한 것의 곱"이 "$m + k$번 곱한 것"과 같다는 것은 정의를 그대로 읽어서는 나오지 않습니다. 그래서 (2)–(4)와 (5)의 앞부분은 $k$에 대한 귀납법으로 한 항씩 늘려 가며 증명합니다. 이때 정수의 곱셈의 결합법칙과 교환법칙이 쓰입니다.

(6)은 합동식에서 큰 지수를 줄일 때 쓰는 꼴입니다. $a^m$이 법 $n$에 대해 $1$과 합동이면 지수에서 $m$의 배수를 떼어 낼 수 있습니다.

이 항목은 정수론 입문의 거듭제곱을 따라 지수를 자연수로만 둡니다. $0$ 이상인 지수와 $a^0 = 1$은 "군의 작용과 실로우 정리" 강의의 항목 "소수의 거듭제곱과 그 약수"에서 정하고, 그 항목은 이 항목의 (1)의 앞 문장, (2), (3), (5)를 $0$ 이상인 지수로 증명합니다.

## 증명

:::idea
(1)은 유한 곱의 정의를 읽은 것이다. (2), (4)와 (5)의 $1^k = 1$은 $k$에 대한 귀납법으로, (3)은 (1)과 (2)를 써서 $k$에 대한 귀납법으로 보인다. (6)은 (3)과 [[congruence-arithmetic|합동의 계산]]의 (5)를 합친 것이다.
:::

:::hint
(2)에서 $m$을 고정하고 $k$에 대해 귀납합니다. $a^{m+(k+1)}$은 $a^{(m+k)+1}$이므로 (1)을 지수 $m + k$에 쓸 수 있습니다.
:::

:::hint
(4)의 귀납 단계에서는 $(ab)^{k+1} = (ab)^k \cdot (ab)$에 귀납 가정을 넣은 뒤, 네 정수 $a^k$, $b^k$, $a$, $b$의 곱을 교환법칙과 결합법칙으로 다시 묶습니다.
:::

:::proof
정수의 계산(교환·결합·분배법칙, $1 \cdot x = x$)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙으로 쓰고, 정수끼리의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓴다. 부등식은 [[prime-number|소수]]의 진술의 (Z1), (Z3)과 정렬 원리의 진술의 (Z6), (Z7)을 인용한다. 귀납법은 [[mathematical-induction|수학적 귀납법]]의 틀이다.

**$m + k$와 $mk$.** $0 < k$의 양변에 $m$을 더하면 (Z7)에 의해 $m < m + k$이고, $0 < m$이므로 (Z6)에 의해 $0 < m + k$이다. 따라서 $m + k$는 양의 정수, 곧 자연수이다. 또 (Z1)에 의해 $1 \le m$이고 $k > 0$이므로 (Z3)에 의해 $1 \cdot k \le m \cdot k$, 곧 $k \le mk$이며, $0 < k$이므로 (Z6)에 의해 $0 < mk$이다. 따라서 $mk$도 자연수이다.

**(1)** [[finite-product|유한 곱]]의 정의의 첫째 줄에 의해 길이 $1$인 열의 곱은 그 항이므로 $a^1 = a$이다. 모든 자리가 $a$인 길이 $k + 1$인 열의 곱은 유한 곱의 정의의 둘째 줄에 의해 (처음 $k$개로 이루어진 열의 곱)$\cdot a$이다. 처음 $k$개로 이루어진 열은 모든 자리가 $a$인 길이 $k$인 열이므로 그 곱은 $a^k$이다. 따라서 $a^{k+1} = a^k \cdot a$이다. $a^k$가 정수라는 것은 유한 곱의 (P1)이다.

**(2)** $m$을 고정하고, 자연수 $k$에 대한 명제 $S_k$를 "$a^{m+k} = a^m \cdot a^k$"로 두어 귀납법으로 증명한다.

*기초 단계.* (1)을 지수 $m$에 쓰면 $a^{m+1} = a^m \cdot a$이고, (1)에 의해 $a = a^1$이므로 $a^{m+1} = a^m \cdot a^1$이다. 따라서 $S_1$이 참이다.

*귀납 단계.* 자연수 $k$에 대하여 $S_k$가 참이라 하자. 결합법칙에 의해 $m + (k + 1) = (m + k) + 1$이고, 위에서 $m + k$는 자연수이므로 (1)을 지수 $m + k$에 쓸 수 있다. 따라서
$$
\begin{aligned}
a^{m+(k+1)} &= a^{(m+k)+1} \\
&= a^{m+k} \cdot a \\
&= (a^m \cdot a^k) \cdot a \\
&= a^m \cdot (a^k \cdot a) \\
&= a^m \cdot a^{k+1}
\end{aligned}
$$
이다. 셋째 등호는 귀납 가정, 넷째는 결합법칙, 다섯째는 (1)이다. 따라서 $S_{k+1}$이 참이다. 귀납법에 의해 모든 자연수 $k$에서 $S_k$가 참이다.

**(3)** $m$을 고정하고, 자연수 $k$에 대한 명제 $T_k$를 "$(a^m)^k = a^{mk}$"로 두어 귀납법으로 증명한다. (1)에 의해 $a^m$은 정수이므로 $(a^m)^k$가 정해진다.

*기초 단계.* (1)을 정수 $a^m$에 쓰면 $(a^m)^1 = a^m$이고, $m \cdot 1 = m$이므로 $T_1$이 참이다.

*귀납 단계.* $T_k$가 참이라 하자. (1)을 정수 $a^m$과 지수 $k$에 쓰면 $(a^m)^{k+1} = (a^m)^k \cdot a^m$이고, 귀납 가정에 의해 이것은 $a^{mk} \cdot a^m$이다. 위에서 $mk$는 자연수이므로 (2)를 지수 $mk$와 $m$에 쓰면 $a^{mk} \cdot a^m = a^{mk + m}$이다. 분배법칙에 의해 $mk + m = m(k + 1)$이므로 $(a^m)^{k+1} = a^{m(k+1)}$이고 $T_{k+1}$이 참이다. 귀납법에 의해 모든 자연수 $k$에서 $T_k$가 참이다.

**(4)** 자연수 $k$에 대한 명제 $U_k$를 "$(ab)^k = a^k b^k$"로 두어 귀납법으로 증명한다. $ab$는 정수이므로 $(ab)^k$가 정해진다.

*기초 단계.* (1)에 의해 $(ab)^1 = ab$이고 $a^1 b^1 = ab$이므로 $U_1$이 참이다.

*귀납 단계.* $U_k$가 참이라 하자. (1)을 정수 $ab$에 쓰고 귀납 가정을 넣으면 $(ab)^{k+1} = (ab)^k \cdot (ab) = (a^k b^k)(ab)$이다. 네 정수 $a^k$, $b^k$, $a$, $b$에 교환법칙과 결합법칙을 쓰면 $(a^k b^k)(ab) = (a^k \cdot a)(b^k \cdot b)$이고, (1)에 의해 이것은 $a^{k+1} b^{k+1}$이다. 따라서 $U_{k+1}$이 참이다. 귀납법에 의해 모든 자연수 $k$에서 $U_k$가 참이다.

**(5)** (1)에 의해 $1^1 = 1$이다. 자연수 $k$에서 $1^k = 1$이면 (1)에 의해 $1^{k+1} = 1^k \cdot 1 = 1 \cdot 1 = 1$이다. 귀납법에 의해 모든 자연수 $k$에서 $1^k = 1$이다. $a$가 자연수이면 $a^k$는 모든 항이 양의 정수 $a$인 열의 곱이므로 유한 곱의 (P5)에 의해 양의 정수, 곧 자연수이다.

**(6)** $a^m$과 $c$는 정수이고 $a^m \equiv c \pmod n$이므로 [[congruence-arithmetic|합동의 계산]]의 (5)를 두 정수 $a^m$, $c$와 자연수 $k$에 쓰면 $(a^m)^k \equiv c^k \pmod n$이다. (3)에 의해 $(a^m)^k = a^{mk}$이므로 $a^{mk} \equiv c^k \pmod n$이다.

$c = 1$이면 (5)에 의해 $c^k = 1$이므로 $a^{mk} \equiv 1 \pmod n$이다. $j$가 자연수이면 $mk$와 $j$가 자연수이므로, 증명 첫머리의 "$m + k$와 $mk$" 문단의 논법을 $mk$와 $j$에 쓰면 $mk + j$도 자연수이고, (2)를 지수 $mk$와 $j$에 쓰면 $a^{mk+j} = a^{mk} \cdot a^j$이다. [[congruence-is-an-equivalence-relation|합동은 동치관계이다]]의 1에 의해 $a^j \equiv a^j \pmod n$이므로, 합동의 계산의 (2)를 $a^{mk} \equiv 1$과 $a^j \equiv a^j$에 쓰면 $a^{mk} \cdot a^j \equiv 1 \cdot a^j = a^j \pmod n$이다. 따라서 $a^{mk+j} \equiv a^j \pmod n$이다. $\blacksquare$
:::

## 예시와 반례

:::example[밑이 음수인 경우]
$a = -2$, $m = 2$, $k = 3$이라 합시다. 거듭제곱의 정의(앞에서부터 하나씩 곱한다)로 계산하면 $a^2 = (-2)(-2) = 4$, $a^3 = 4 \cdot (-2) = -8$, $a^4 = (-8)(-2) = 16$, $a^5 = 16 \cdot (-2) = -32$입니다. (2)대로 $a^2 \cdot a^3 = 4 \cdot (-8) = -32 = a^5$입니다. (3)대로 $(a^2)^3 = 4^3 = 64$이고, $a^6 = a^5 \cdot a = (-32)(-2) = 64$입니다.

(4)로 $b = 3$이면 $(ab)^3 = (-6)^3 = (36)(-6) = -216$이고 $a^3 b^3 = (-8) \cdot 27 = -216$입니다.
:::

:::example[법 7에서 2의 거듭제곱]
$2^3 = 8 = 7 \cdot 1 + 1$이므로 $2^3 \equiv 1 \pmod 7$입니다. (6)을 $a = 2$, $m = 3$, $k = 4$, $j = 2$에 쓰면 $2^{14} = 2^{3 \cdot 4 + 2} \equiv 2^2 = 4 \pmod 7$입니다. 직접 계산하면 $2^{14} = 16384 = 7 \cdot 2340 + 4$여서 같은 답이 나옵니다.
:::

:::counterexample[지수끼리 거듭제곱하는 착각]
(3)의 오른쪽 지수는 곱 $mk$이고, $m$의 $k$제곱이 아닙니다. $a = 2$, $m = 3$, $k = 2$이면 $(2^3)^2 = 8^2 = 64 = 2^6$이지만, $3$의 제곱 $9$를 지수로 쓴 $2^9 = 512$는 $64$와 다릅니다. 두 값이 같아지는 경우도 있습니다. 예를 들어 $k = 1$이면 $m \cdot 1 = m$이 $m$의 $1$제곱과 같습니다.
:::

## 확인 질문

:::check[정수 $a$와 자연수 $k$에 대하여 $(a^k)^2 = (a^2)^k$임을 이 항목의 번호로 보여라.]
(3)을 $m = k$와 지수 $2$에 쓰면 $(a^k)^2 = a^{k \cdot 2}$이고, (3)을 $m = 2$와 지수 $k$에 쓰면 $(a^2)^k = a^{2k}$입니다. 곱셈의 교환법칙에 의해 $k \cdot 2 = 2k$이므로 두 값은 같습니다.
:::

:::check[$5^2 \equiv 1 \pmod 8$을 써서 $5^{11}$을 $8$로 나눈 나머지를 구하라.]
$5^2 = 25 = 8 \cdot 3 + 1$이므로 $5^2 \equiv 1 \pmod 8$입니다. $11 = 2 \cdot 5 + 1$이므로 (6)을 $m = 2$, $k = 5$, $j = 1$에 쓰면 $5^{11} \equiv 5^1 = 5 \pmod 8$입니다. [[congruence-modulo-n|합동]]의 정의에 의해 $5^{11} - 5 = 8q$인 정수 $q$가 있으므로 $5^{11} = 8q + 5$이고 $0 \le 5 < 8$입니다. [[division-theorem|나눗셈 정리]]에서 그런 쌍 $(q, r)$은 하나뿐이므로 나머지는 $5$입니다.
:::

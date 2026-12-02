---
title: 이차잉여에 관한 가우스 보조정리
title_en: Gauss's Lemma on Quadratic Residues
aliases: [가우스의 보조정리 (이차잉여), 이차잉여의 가우스 보조정리, Gauss's lemma (quadratic residues)]
kind: theorem
field: number-theory
msc: ["11A15"]
level: undergrad
summary: 홀수인 소수 p = 2m + 1 과 p 로 나누어떨어지지 않는 정수 a 에 대하여, a, 2a, …, ma 를 p 로 나눈 나머지 가운데 m 보다 큰 것의 개수를 ν 라 하면 a 의 르장드르 기호가 −1 의 ν제곱이라는 것을, 나머지를 ±1 부터 ±m 까지와 짝지어 곱을 비교하는 방법으로 증명한다.
requires: [legendre-symbol, legendre-symbol-of-minus-one, euler-criterion, quadratic-residue, prime-number, divisibility, even-and-odd, well-ordering-principle, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, residues-modulo-n, euclids-lemma, finite-product, finite-product-of-products, rearranging-a-finite-product, factorial, prime-power-divisors, mathematical-induction, function, injective-surjective-bijective, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, image-of-finite-set, subset-of-finite-set]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 4.3절 First Proof of Quadratic Reciprocity, 머리 문단 (p.75), Lemma 4.3.1 (Gauss's Lemma) 의 진술 (pp.75–76)과 증명 (p.76), SAGE Example 4.3.2 (pp.76–77)
    checked: original
    note: "출처 Lemma 4.3.1(pp.75–76)은 홀수인 소수 p 와 p 로 나누어떨어지지 않는 정수 a 에 대하여 a, 2a, …, ((p−1)/2)a 를 구간 (−p/2, p/2) 안의 수로 줄이고, 그 가운데 음수의 개수를 ν 라 하면 (a/p) = (−1)^ν 라고 진술한다. 이 항목은 유리수 구간을 쓰지 않고 ka 를 p 로 나눈 나머지 r_k 가 m 보다 큰 k 의 개수를 ν 로 썼다. 나머지 r 이 m < r < p 이면 r − p 가 (−p/2, 0) 에 들므로 두 ν 는 같은 수이다. 출처의 증명(p.76)은 같은 절댓값이 두 번 나오지 않는다는 것을 소거와 'k + j ≡ 0 (mod p), a contradiction' 으로 보이고, 줄인 수들이 T = {ε₁·1, ε₂·2, …} 꼴이라고 적은 뒤 S 와 T 의 곱을 비교해 'so a^((p−1)/2) ≡ ε₁·ε₂⋯' 로 넘어간다. 그 사이에서 양변의 ((p − 1)/2)! 을 약분하는 단계와 그것이 p 로 나누어떨어지지 않는다는 것을 적지 않는다(이 항목의 (1)과 (4)의 증명이 그 단계이다). 또 끝에서 'since (a/p) = a^((p−1)/2)' 라고 합동을 등식으로 쓰고(그 쪽을 그림으로 확인했다), ε 들의 곱과 (−1)^ν 가 같다는 것을 따로 말하지 않는다(이 항목의 (2)). 출처는 S, T 를 집합이라 부르지만 이 항목은 곱을 세는 대상을 열로 다루었고, 줄인 수의 절댓값이 1 부터 m 까지를 한 번씩 지난다는 것을 (3)의 전단사로 진술했다. 출처 4.3절 머리 문단(p.75)은 이 보조정리의 증명을 상호법칙의 첫 증명의 첫 단계라 하고, 그 상호법칙 증명이 [Dav99] 를 가깝게 따른다고 적는다. 증명의 마지막 단계는 출처의 Proposition 4.2.1(오일러 판정법)에 해당하는 르장드르 기호의 (3)을 쓴다. 예시 '법 13에서 a = 7'은 출처 SAGE Example 4.3.2(p.77)가 법 13 에서 a = 2, 4 의 줄인 수를 늘어놓아 음수를 센 것과 같은 발상이다. 반례 'p로 나누어떨어지는 a = 11, p = 11'의 (11/11) = 0 은 출처 Definition 4.1.2 뒤의 예 (5/5) = 0(p.70)과 같은 발상이다. 확인 질문 '$p = 3$이면 (4)는 무엇을 말하는가?'의 결론은 출처 SAGE Example 4.1.3(p.71)의 legendre_symbol(2,3) = −1, legendre_symbol(1,3) = 1 과 같은 값이고, 출처 연습문제 2.18(p.46)의 답(p.151)이 쓰는 'p² ≡ 1 (mod 3)' 과 같은 사실이다. 확인 질문 '$a$를 $a + p$로 바꾸면 $\\nu$는 어떻게 되는가?'의 끝 문장은 출처 p.71 의 '(a/p) only depends on a (mod p)' 와 p.72 의 'The symbol (a/p) only depends on the residue class of a modulo p' 와 같은 내용이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인((−2/p) 의 출처 주장 대조, p = 3 경계, 400 미만 소수의 전수 확인 기록). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$p$가 [[prime-number|소수]]라 하자. 정수의 열의 곱 $a_1 a_2 \cdots a_n$은 [[finite-product|유한 곱]]의 것이고, 자연수 $n$의 계승 $n!$은 [[factorial|계승]]의 것이며, 유한집합 $A$의 원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이다. 정수 $b$와 $0$ 이상인 정수 $k$의 거듭제곱 $b^k$는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 진술에서 정한 것이다($b^0 = 1$이고, $k \ge 1$이면 [[congruence-arithmetic|합동의 계산]]의 거듭제곱과 같다). 르장드르 기호 $\left(\frac{a}{p}\right)$는 [[legendre-symbol|르장드르 기호]]의 것이고, 분수가 아니라 $-1$, $0$, $1$ 가운데 하나인 정수이다.

1. (계승과 소수) $n$이 $n < p$인 자연수이면 $p \nmid n!$이다.
2. ($\pm 1$의 곱) $n$이 자연수이고 $c_1, \dots, c_n$이 모든 항이 $1$이거나 $-1$인 길이 $n$인 정수의 열이라 하자. 집합 $\{k \in \{1, \dots, n\} : c_k = -1\}$은 유한집합이고, 그 원소의 개수를 $\ell$이라 하면 $c_1 c_2 \cdots c_n = (-1)^\ell$이다.

아래에서 $p$는 홀수이고, [[quadratic-residue|이차잉여]]의 (5)에 의해 $p = 2m + 1$인 자연수 $m$이 하나 정해진다. $a$는 $p \nmid a$인 정수이다. $k \in \{1, \dots, m\}$마다 $ka$를 $p$로 나눈 나머지([[residues-modulo-n|법 n에 대한 나머지]])를 $r_k$라 하고, $r_k \le m$이면 $u_k = r_k$, $\varepsilon_k = 1$로, $r_k > m$이면 $u_k = p - r_k$, $\varepsilon_k = -1$로 정한다.

3. (짝짓기) 모든 $k \in \{1, \dots, m\}$에 대하여 $1 \le r_k \le p - 1$이고 $u_k \in \{1, \dots, m\}$이며
   $$ka \equiv \varepsilon_k u_k \pmod p$$
   이다. 또 $k$를 $u_k$로 보내는 함수 $u : \{1, \dots, m\} \to \{1, \dots, m\}$은 전단사이다.
4. (가우스 보조정리) $N = \{k \in \{1, \dots, m\} : r_k > m\}$이라 하고 $\nu = |N|$이라 하면
   $$\left(\frac{a}{p}\right) = (-1)^\nu$$
   이다.
:::

:::english
Let $p$ be a prime. The product $a_1 a_2 \cdots a_n$ of a finite sequence of integers is as in the entry on finite products, the factorial $n!$ of a natural number $n$ is as in the entry on factorials, and the number of elements $|A|$ of a finite set $A$ is as in the entry on the number of elements. For an integer $b$ and an integer $k \ge 0$, the power $b^k$ is the one defined in the statement of the entry on prime powers and their divisors ($b^0 = 1$, and for $k \ge 1$ it agrees with the power of the entry on congruence arithmetic). The Legendre symbol $\left(\frac{a}{p}\right)$ is as in the entry on the Legendre symbol; it is not a fraction but an integer equal to one of $-1$, $0$, $1$.

1. (Factorials and primes) If $n$ is a natural number with $n < p$, then $p \nmid n!$.
2. (Products of $\pm 1$) Let $n$ be a natural number and let $c_1, \dots, c_n$ be a sequence of integers of length $n$ all of whose terms are $1$ or $-1$. The set $\{k \in \{1, \dots, n\} : c_k = -1\}$ is finite, and if $\ell$ is its number of elements, then $c_1 c_2 \cdots c_n = (-1)^\ell$.

Below, $p$ is odd, and $m$ is the natural number with $p = 2m + 1$, determined by item (5) of the entry on quadratic residues. Let $a$ be an integer with $p \nmid a$. For each $k \in \{1, \dots, m\}$ let $r_k$ be the remainder of $ka$ on division by $p$ (entry on residues modulo $n$), and put $u_k = r_k$, $\varepsilon_k = 1$ if $r_k \le m$, and $u_k = p - r_k$, $\varepsilon_k = -1$ if $r_k > m$.

3. (Pairing) For every $k \in \{1, \dots, m\}$ we have $1 \le r_k \le p - 1$, $u_k \in \{1, \dots, m\}$, and
   $$ka \equiv \varepsilon_k u_k \pmod p.$$
   Moreover, the function $u : \{1, \dots, m\} \to \{1, \dots, m\}$ sending $k$ to $u_k$ is a bijection.
4. (**Gauss's lemma**) If $N = \{k \in \{1, \dots, m\} : r_k > m\}$ and $\nu = |N|$, then
   $$\left(\frac{a}{p}\right) = (-1)^\nu.$$
:::

## 직관

[[euler-criterion|오일러 판정법]]은 $\left(\frac{a}{p}\right)$를 $a^m$의 나머지로 알려 줍니다. 가우스 보조정리는 그 $a^m$을 거듭제곱하지 않고 셈 하나로 바꿉니다. $a, 2a, \dots, ma$를 $p$로 나눈 나머지 가운데 $p$의 절반보다 큰 것, 곧 $m$보다 큰 것이 몇 개인지만 세면 됩니다. 그 개수가 짝수이면 기호는 $1$, 홀수이면 $-1$입니다.

까닭은 (3)의 짝짓기에 있습니다. $m$보다 큰 나머지 $r$은 $r - p$, 곧 $-(p - r)$와 합동이므로, 나머지 $m$개를 모두 $\pm 1, \pm 2, \dots, \pm m$ 가운데 하나로 바꿔 적을 수 있습니다. (3)은 이때 부호를 뗀 수 $u_1, \dots, u_m$이 $1, \dots, m$을 한 번씩 지난다고 말합니다. 그러면 $(1a)(2a)\cdots(ma) = a^m \cdot m!$과 $(\varepsilon_1 u_1) \cdots (\varepsilon_m u_m) = (\varepsilon_1 \cdots \varepsilon_m) \cdot m!$이 법 $p$로 합동이고, $m!$을 약분하면 $a^m$이 부호의 곱 $(-1)^\nu$와 합동입니다. 카드 $m$장을 뒤집어 늘어놓았는데 숫자는 $1$부터 $m$까지 한 장씩이고 그 가운데 몇 장(한 장도 없을 수도, 모두일 수도 있습니다)이 뒷면(음수)을 위로 하고 있다고 생각하면, 곱의 부호는 뒷면인 카드의 장수의 홀짝으로 정해집니다. 카드의 숫자가 $u_k$이고 뒷면인 카드가 $N$의 원소입니다.

가정이 쓰이는 곳은 다음과 같습니다. $p \nmid a$는 $r_k \ne 0$(그래서 $u_k \ge 1$)과, 짝짓기가 단사라는 것에서 $a$를 약분하는 데 쓰입니다. $p$가 소수라는 것은 유클리드 보조정리를 쓰는 곳, 곧 $r_k \ne 0$을 보일 때와 $a$를 약분할 때와 마지막에 $m!$을 약분할 때((1))에 쓰입니다. $p$가 홀수라는 것은 $m$을 정하는 데와 르장드르 기호가 정의되는 데 쓰입니다.

## 증명

:::idea
나머지를 $\pm u_k$로 바꿔 적으면 $u$가 $\{1, \dots, m\}$의 전단사가 되므로, $(1a)\cdots(ma) \equiv (\varepsilon_1 u_1)\cdots(\varepsilon_m u_m)$의 양변이 $a^m \cdot m!$과 $(-1)^\nu \cdot m!$이 된다. $m!$을 약분하고 오일러 판정법을 쓴다.
:::

:::hint
$u_k = u_l$이면 $\varepsilon_k ka \equiv u_k$와 $\varepsilon_l la \equiv u_l$에서 $\varepsilon_k k \equiv \varepsilon_l l \pmod p$가 나옵니다. 부호가 같은 경우와 다른 경우에 $k$와 $l$의 크기는 무엇을 말해 주나요?
:::

:::hint
$u_1 u_2 \cdots u_m$은 $1, 2, \dots, m$을 다른 순서로 곱한 것입니다. [[rearranging-a-finite-product|유한 곱의 재배열]]의 (2)를 쓰세요.
:::

:::proof
아래에서 정수와 부등식에 관하여 [[prime-number|소수]]의 (Z1), (Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7), (L1)을 인용하고, 정수의 계산 법칙은 정렬 원리의 진술에서 받아들인 것을 쓴다. "소수의 약수 부등식"은 [[prime-number|소수]]의 진술의 "자연수 $n$의 양의 약수 $d$는 $1 \le d \le n$을 만족한다"를 가리킨다. 합동의 반사성·대칭성·추이성은 [[congruence-is-an-equivalence-relation|합동은 동치관계]]의 것이고, "지수법칙의 ($k$)"는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)의 ($k$)이다.

**(1)** $p \mid n!$이라 하자. [[factorial|계승]]의 정의에 의해 $n!$은 $i$번째 항이 $i$인 길이 $n$인 열 $1, 2, \dots, n$의 곱이므로, [[euclids-lemma|유클리드 보조정리]]의 (2)에 의해 $p \mid i$인 $i \in \{1, \dots, n\}$이 있다. $i$는 자연수이고 $p$는 양의 정수이므로 소수의 약수 부등식에 의해 $p \le i$이다. 그런데 $i \le n < p$이므로 (Z6)에 의해 $i < p$이고, 이것은 $p \le i$와 함께 (L1)에 어긋난다. 따라서 $p \nmid n!$이다.

**(2)** $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로, "모든 항이 $\pm 1$인 길이 $n$인 정수의 열 $c$마다 $C = \{k \in \{1, \dots, n\} : c_k = -1\}$은 유한집합이고 $c_1 \cdots c_n = (-1)^{|C|}$이다"를 보인다. $C$는 원소를 $n$개 갖는 집합 $\{1, \dots, n\}$([[finite-set|유한집합]]의 (F2))의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이다.

기초 단계($n = 1$): [[finite-product|유한 곱]]의 정의에 의해 $c_1$이 곱이다. $c_1 = 1$이면 $1 \ne -1$이므로 $C = \emptyset$이고, 유한집합의 (F2)에 의해 $|C| = 0$이며 $(-1)^0 = 1 = c_1$이다. $c_1 = -1$이면 $C = \{1\} = \{1, \dots, 1\}$이므로 (F2)에 의해 $|C| = 1$이고, 지수법칙의 (i)에 의해 $(-1)^1 = -1 = c_1$이다.

귀납 단계: 길이 $n$인 열에 대해 성립한다고 하고, $c_1, \dots, c_{n+1}$이 모든 항이 $\pm 1$인 열이라 하자. 처음 $n$개의 열에 대한 집합을 $C' = \{k \in \{1, \dots, n\} : c_k = -1\}$이라 하면 귀납 가정에 의해 $c_1 \cdots c_n = (-1)^{|C'|}$이다. 유한집합의 (F1)에 의해 $\{1, \dots, n+1\} = \{1, \dots, n\} \cup \{n+1\}$이고 $n + 1 \notin \{1, \dots, n\}$이다. 유한 곱의 정의에 의해 $c_1 \cdots c_{n+1} = (c_1 \cdots c_n) \cdot c_{n+1} = (-1)^{|C'|} \cdot c_{n+1}$이다.
- $c_{n+1} = 1$이면 $n + 1 \notin C$이므로 $C = C'$이고 곱은 $(-1)^{|C'|} = (-1)^{|C|}$이다.
- $c_{n+1} = -1$이면 $C = C' \cup \{n+1\}$이고 $n + 1 \notin C'$이므로, [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 $C$는 원소를 $|C'| + 1$개 갖는다. 지수법칙의 (i)에 의해 곱은 $(-1)^{|C'|} \cdot (-1) = (-1)^{|C'| + 1} = (-1)^{|C|}$이다.

따라서 모든 자연수 $n$에서 성립하고, $\ell = |C|$이다.

**(3)** $k \in \{1, \dots, m\}$이라 하자. [[residues-modulo-n|법 n에 대한 나머지]]의 (1)에 의해 $ka \equiv r_k \pmod p$이고 $0 \le r_k \le p - 1$이다. $r_k = 0$이면 $p \mid ka$이고 유클리드 보조정리의 (1)에 의해 $p \mid k$이거나 $p \mid a$이다. $p \nmid a$이고, $p \mid k$이면 소수의 약수 부등식에 의해 $p \le k$인데, 이차잉여의 (5)에 의해 $k \le m < p$이고 (Z6)에 의해 $k < p$이므로 (L1)에 어긋난다. 따라서 $r_k \ne 0$이고, (Z5)와 (Z1)에 의해 $r_k \ge 1$이다. (Z5)에 의해 $r_k \le m$과 $r_k > m$ 가운데 정확히 하나가 성립하므로 $u_k$와 $\varepsilon_k$는 하나씩 정해진다.
- $r_k \le m$이면 $u_k = r_k$이므로 $1 \le u_k \le m$이고, 대칭성에 의해 $ka \equiv r_k = 1 \cdot u_k$이다.
- $r_k > m$이면 (Z1)에 의해 $m + 1 \le r_k$이고 $r_k \le p - 1 = 2m$이다. (Z7)에 의해 $u_k = 2m + 1 - r_k$는 $1$ 이상 $m$ 이하이다. 또 $r_k - (-u_k) = r_k + p - r_k = p = p \cdot 1$이므로 $r_k \equiv -u_k \pmod p$이고, 추이성에 의해 $ka \equiv -u_k = \varepsilon_k u_k$이다.

어느 경우든 $\varepsilon_k$는 $1$이거나 $-1$이므로 $\varepsilon_k \varepsilon_k = 1$이다. [[congruence-arithmetic|합동의 계산]]의 (2)를 $ka \equiv \varepsilon_k u_k$와 $\varepsilon_k \equiv \varepsilon_k$에 쓰면 $\varepsilon_k k a \equiv \varepsilon_k \varepsilon_k u_k = u_k \pmod p$이다. 이것을 (가)라 부른다.

단사: $k, l \in \{1, \dots, m\}$이고 $u_k = u_l$이라 하자. (가)와 대칭성·추이성에 의해 $(\varepsilon_k k)a \equiv (\varepsilon_l l)a$, 곧 $p \mid (\varepsilon_k k - \varepsilon_l l)a$이다. 유클리드 보조정리의 (1)과 $p \nmid a$에 의해 $p \mid \varepsilon_k k - \varepsilon_l l$이다.
- $\varepsilon_k = \varepsilon_l$이면 $\varepsilon_k k - \varepsilon_l l = \varepsilon_k (k - l)$이다. $\varepsilon_k(k - l) = pd$인 정수 $d$가 있고 양변에 $\varepsilon_k$를 곱하면 $k - l = p(\varepsilon_k d)$이므로 $p \mid k - l$, 곧 $k \equiv l \pmod p$이다. $k$와 $l$은 $0$ 이상 $p - 1$ 이하이고 $l \equiv l$, $l \equiv k$이므로 나머지의 (1)의 유일성에 의해 $k = l$이다.
- $\varepsilon_k \ne \varepsilon_l$이면 $\varepsilon_l = -\varepsilon_k$이고 $\varepsilon_k k - \varepsilon_l l = \varepsilon_k (k + l)$이다. 같은 계산으로 $p \mid k + l$이다. $k + l$은 자연수이므로 소수의 약수 부등식에 의해 $p \le k + l$인데, (Z7)과 (Z6)에 의해 $k + l \le 2m < 2m + 1 = p$이므로 (L1)에 어긋난다. 따라서 이 경우는 없다.

곧 $u$는 단사이다. $S = \{1, \dots, m\}$은 원소를 $m$개 갖고 $u$는 $S$ 위에서 단사이므로 [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 $|u(S)| = m$이다. $u(S) \subseteq \{1, \dots, m\}$이므로 유한집합의 부분집합의 (2)에 의해 $u(S) = \{1, \dots, m\}$, 곧 $u$는 전사이다. 따라서 $u$는 [[injective-surjective-bijective|전단사]]이다.

**(4)** $N \subseteq \{1, \dots, m\}$이므로 유한집합의 부분집합의 (1)에 의해 $N$은 유한집합이고 $\nu = |N|$은 $0$ 이상인 정수이다. (3)과 합동의 계산의 (3)에 의해
$$
\begin{aligned}
&(1 \cdot a)(2 \cdot a) \cdots (m \cdot a) \\
&\quad \equiv (\varepsilon_1 u_1)(\varepsilon_2 u_2) \cdots (\varepsilon_m u_m) \\
&\qquad \pmod p
\end{aligned}
$$
이다. 왼쪽의 열의 $k$번째 항 $k \cdot a$는 곱셈의 교환법칙에 의해 $a \cdot k$와 같으므로 왼쪽은 열 $a \cdot 1, a \cdot 2, \dots, a \cdot m$의 곱이고, [[finite-product-of-products|곱의 곱]]의 (2)와 계승의 정의에 의해 $a^m \cdot (1 \cdot 2 \cdots m) = a^m \cdot m!$이다. 오른쪽은 곱의 곱의 (1)에 의해 $(\varepsilon_1 \cdots \varepsilon_m)(u_1 \cdots u_m)$이다.

$\varepsilon_k = -1$인 것은 정확히 $r_k > m$일 때이므로($1 \ne -1$) $\{k \in \{1, \dots, m\} : \varepsilon_k = -1\} = N$이고, (2)에 의해 $\varepsilon_1 \cdots \varepsilon_m = (-1)^\nu$이다. $i$번째 항이 $i$인 열 $1, \dots, m$에 (3)의 전단사 $u$로 [[rearranging-a-finite-product|유한 곱의 재배열]]의 (2)를 쓰면 $u_1 u_2 \cdots u_m = 1 \cdot 2 \cdots m = m!$이다. 따라서 $a^m \cdot m! \equiv (-1)^\nu \cdot m! \pmod p$, 곧 $p \mid \bigl(a^m - (-1)^\nu\bigr) \cdot m!$이다.

$m < p$이므로 (1)에 의해 $p \nmid m!$이고, 유클리드 보조정리의 (1)에 의해 $p \mid a^m - (-1)^\nu$, 곧 $(-1)^\nu \equiv a^m \pmod p$이다. [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (1)에 의해 $(-1)^\nu$는 $1$이거나 $-1$이다. [[legendre-symbol|르장드르 기호]]의 (3)에 의해 $\left(\frac{a}{p}\right)$는 $-1$, $0$, $1$ 가운데 법 $p$로 $a^m$과 합동인 하나뿐인 수이므로 $\left(\frac{a}{p}\right) = (-1)^\nu$이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 13에서 a = 7]
($13 = 2 \cdot 6 + 1 = 3 \cdot 4 + 1$이고 $4^2 > 13$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $13$은 소수입니다.) $13 = 2 \cdot 6 + 1$이므로 $m = 6$입니다. $7, 14, 21, 28, 35, 42$를 $13$으로 나눈 나머지는 $r_1, \dots, r_6 = 7, 1, 8, 2, 9, 3$이고, $6$보다 큰 것은 $r_1 = 7$, $r_3 = 8$, $r_5 = 9$입니다. 그래서 $N = \{1, 3, 5\}$, $\nu = 3$이고 (4)에 의해 $\left(\frac{7}{13}\right) = (-1)^3 = -1$입니다. (3)의 $u_k$는 $6, 1, 5, 2, 4, 3$이고 $1$부터 $6$까지를 한 번씩 지납니다.
:::

:::counterexample[p로 나누어떨어지는 a = 11, p = 11]
($11 = 2 \cdot 5 + 1 = 3 \cdot 3 + 2$이고 $4^2 > 11$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $11$은 소수입니다.) $p \mid a$이면 결론이 성립하지 않습니다. $a = p = 11$이면 $m = 5$이고 $11, 22, \dots, 55$를 $11$로 나눈 나머지는 모두 $0$이므로 $N = \emptyset$, $\nu = 0$이고 $(-1)^0 = 1$입니다. 그런데 $11 \mid 11$이므로 [[legendre-symbol|르장드르 기호]]의 (1)에 의해 $\left(\frac{11}{11}\right) = 0$입니다. 이때 $r_k = 0$이어서 (3)의 $1 \le r_k$도 깨집니다.
:::

## 역사와 맥락

Stein은 4.3절의 첫 번째 상호법칙 증명에서 이 보조정리를 첫 단계로 증명하고, 그 증명이 Davenport의 *The Higher Arithmetic*(7판)을 가깝게 따른다고 적고 있습니다.

## 확인 질문

:::check[$p = 3$이면 (4)는 무엇을 말하는가?]
($2^2 > 3$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $3$은 소수입니다.) $3 = 2 \cdot 1 + 1$이므로 $m = 1$이고 $k$는 $1$뿐입니다. $r_1$은 $a$를 $3$으로 나눈 나머지이고, $3 \nmid a$이므로 $1$이나 $2$입니다. $r_1 = 1$이면 $\nu = 0$이고 $\left(\frac{a}{3}\right) = 1$, $r_1 = 2$이면 $\nu = 1$이고 $\left(\frac{a}{3}\right) = -1$입니다. 곧 $a \equiv 1 \pmod 3$이면 이차잉여, $a \equiv 2 \pmod 3$이면 이차비잉여라는 것이고, [[euler-criterion|오일러 판정법]]의 (2)를 $p = 3$에 쓴 것과 같습니다.
:::

:::check[$a$를 $a + p$로 바꾸면 $\nu$는 어떻게 되는가?]
$k(a + p) = ka + kp$이고 $kp = p \cdot k$이므로 $k(a + p) \equiv ka \pmod p$입니다. [[residues-modulo-n|법 n에 대한 나머지]]의 (2)에 의해 두 수를 $p$로 나눈 나머지는 같으므로 모든 $r_k$가 그대로이고, $N$과 $\nu$도 그대로입니다. 이것은 [[legendre-symbol|르장드르 기호]]의 (2)가 말하는 $\left(\frac{a + p}{p}\right) = \left(\frac{a}{p}\right)$와 맞습니다.
:::

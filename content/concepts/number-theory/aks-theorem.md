---
title: AKS 정리
title_en: The AKS Theorem
aliases: [AKS 판정의 정리, 아그라왈–카얄–삭세나 정리, Agrawal-Kayal-Saxena theorem]
kind: theorem
field: number-theory
msc: ["11Y11", "11A51"]
level: undergrad
summary: "r 이하의 소수가 n 을 나누지 않고 법 r 에서 n 의 위수가 ln n / ln 2 의 제곱보다 클 때, 1의 r제곱근 ζ 를 붙인 환에서 r − 1개의 등식 (ζ + j)ⁿ = ζⁿ + j 가 모두 성립하면 n 은 소수의 거듭제곱이라는 것을 비둘기집 원리로 증명한다. n 이 완전 거듭제곱이 아니면 이 등식들이 소수를 정확히 가려낸다."
requires: [divisibility, prime-number, congruence-modulo-n, congruence-arithmetic, prime-factorization-exists, prime-power-divisors, laws-of-exponents-for-integers, integer-cancellation, well-ordering-principle, order-modulo-n, integers-modulo-n, natural-logarithm, power-of-a-real-number, finite-set, number-of-elements-is-unique, double-counting, pigeonhole-principle, ring-homomorphism, perfect-power-test, aks-cyclotomic-quotient-ring, aks-group-size-bounds]
proof: full
sources:
  - ref: schoof-four-primality-testing-algorithms
    loc: "2절 A deterministic polynomial time primality test, Theorem 2.1, p.5; 그 증명의 첫 문단(p 를 고르는 곳), p.5, 비둘기집 원리를 쓰는 끝부분, pp.6–7; Algorithm 2.2 와 Proof of correctness, p.8"
    checked: original
    note: "(1)은 출처의 Theorem 2.1 이고 증명도 그 길을 따른다. 출처는 n 을 홀수인 양의 정수로 두고 조건 (iii)을 0 ≤ j < r 에서 요구한다. 이 사이트는 0 ≤ j ≤ r − 2 에서만 요구하고(출처의 Algorithm 2.2 의 (iii)도 0 ≤ j < r − 1 이다), n 이 홀수라는 것은 r ≥ 3 과 (i)에서 나오므로 따로 가정하지 않는다. 출처의 조건 (ii)는 위수가 (log n/ log 2)² 'at least' 이고, 이 사이트는 증명의 끝(p.8)이 쓰는 대로 크다고 둔다. 비둘기집 원리를 쓰는 곱을 출처는 자기동형 σ_p, σ_q (q = n/p)의 곱으로, 이 사이트는 정수 p^i m^j (n = pm)의 법 r 의 동치류로 적는다. (2)와 (3)은 출처의 'Proof of correctness'(p.8)가 하는 말을 진술로 옮긴 것이다."
  - ref: menon-understanding-the-aks-algorithm
    loc: "3.3절 Proof of Correctness, 소인수 p 를 고르는 문단, p.13, Lemma 3.3.7, pp.16–17, Lemma 3.3.8, pp.17–18"
    checked: original
    note: "p.13 은 O_r(n) > 1 에서 O_r(p) > 1 인 소인수 p 를 잡고, p ≤ r 이면 앞의 단계에서 합성수로 드러나므로 p > r 로 둔다. (1)의 증명의 첫 단계와 같다. Lemma 3.3.7 도 (n/p)^i p^j (0 ≤ i, j ≤ √t) 꼴의 수들에 비둘기집 원리를 쓴다. 출처는 n 이 p 의 거듭제곱이 아니면 이 수들이 서로 다르다는 데서 군의 크기의 위쪽 어림을 얻고, Lemma 3.3.8 에서 아래쪽 어림과 견주어 모순을 얻는다. 이 사이트는 법 s 의 합동을 등식으로 바꾸어 n 이 p 의 거듭제곱임을 바로 얻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n \ge 2$가 정수이고 $r$이 [[prime-number|소수]]라 하자. $L = \dfrac{\ln n}{\ln 2}$이고($\ln$은 [[natural-logarithm|자연로그]]), 환 $A_{n,r}$과 그 원소 $\zeta$는 [[aks-cyclotomic-quotient-ring|법 n의 정수에 1의 r제곱근을 붙인 환]]의 것이다. 다음 세 조건을 생각한다.

- (i) $r$ 이하의 소수는 어느 것도 $n$을 나누지 않는다.
- (ii) $\operatorname{ord}_r(n) > L^2$이다. (i)에 의해 $r \nmid n$이므로 [[order-modulo-n|법 r에서 n의 위수]]가 정해진다.
- (iii) $0 \le j \le r - 2$인 모든 정수 $j$에서 $A_{n,r}$의 등식
  $$
  (\zeta + j)^n = \zeta^n + j
  $$
  가 성립한다.

그러면 다음이 성립한다.

1. (소수의 거듭제곱) $n$이 (i), (ii), (iii)을 모두 만족하면 $n = p^e$인 소수 $p$와 자연수 $e$가 있다.
2. (소수) $n$이 (i), (ii), (iii)을 모두 만족하고 [[perfect-power-test|완전 거듭제곱]]이 아니면 $n$은 소수이다.
3. (판정) $n$이 (i), (ii)를 만족하고 완전 거듭제곱이 아니라 하자. $n$이 소수인 것은 정확히 $n$이 (iii)을 만족할 때이다.
:::

:::english
Let $n \ge 2$ be an integer and let $r$ be a prime. Let $L = \dfrac{\ln n}{\ln 2}$, and let the ring $A_{n,r}$ and its element $\zeta$ be as in the entry on adjoining an $r$th root of $1$ to the integers modulo $n$. Consider the following three conditions.

- (i) No prime less than or equal to $r$ divides $n$.
- (ii) $\operatorname{ord}_r(n) > L^2$. By (i) we have $r \nmid n$, so the order of $n$ modulo $r$ is defined.
- (iii) For every integer $j$ with $0 \le j \le r - 2$ the equality
  $$
  (\zeta + j)^n = \zeta^n + j
  $$
  holds in $A_{n,r}$.

Then the following hold.

1. (Prime power) If $n$ satisfies (i), (ii) and (iii), then $n = p^e$ for some prime $p$ and some natural number $e$.
2. (Prime) If $n$ satisfies (i), (ii) and (iii) and is not a perfect power, then $n$ is prime.
3. (Criterion) Suppose that $n$ satisfies (i) and (ii) and is not a perfect power. Then $n$ is prime exactly when $n$ satisfies (iii).
:::

## 직관

$n$의 소인수 $p$를 하나 잡고 $n = pm$으로 씁니다. 두 수 $p$와 $m$으로 $p^i m^j$ 꼴의 수를 많이 만들면, 법 $r$에서는 볼 수 있는 값이 몇 개뿐이므로 두 수가 겹칩니다. 여기까지는 어떤 $n$에서도 일어나는 일이고, 겹친 두 수는 법 $r$에서 합동일 뿐 서로 다른 정수일 수 있습니다.

조건 (iii)이 하는 일은 이 합동을 훨씬 큰 법으로 옮기는 것입니다. [[aks-group-size-bounds|n제곱과 자기동형이 같은 원소들의 군의 크기]]의 (3)에 의해 법 $r$의 합동은 법 $s$의 합동이 되고, (iii)과 (ii)가 있으면 $s$는 겹친 두 수보다 큽니다. 큰 법에서 합동인 작은 두 수는 같은 수입니다. 그래서 $p^i m^j = p^{i'} m^{j'}$이라는 정수의 등식을 얻고, 이것은 $m$이 $p$의 거듭제곱이라는 뜻입니다.

겹치는 두 수를 얻으려면 지수의 상자가 넉넉해야 하고, 두 수가 $s$보다 작으려면 상자가 너무 크지 않아야 합니다. 상자의 한 변을 $w + 1$로 두면, 앞의 요구는 $(w+1)^2$이 겹칠 수 있는 값의 개수 $t$보다 크다는 것이고 뒤의 요구는 $n^w < s$입니다. $w^2 \le t < (w+1)^2$인 $w$에서 두 요구가 함께 채워집니다.

## 증명

:::idea
$p \not\equiv 1 \pmod r$인 소인수 $p$를 잡아 $n = pm$으로 쓰고 등식 (iii)을 $A_{p,r}$로 옮긴다. $0 \le i, j \le w$인 $p^i m^j$에 비둘기집 원리를 쓰면 법 $r$에서, 따라서 법 $s$에서 합동인 두 수가 있고, 둘 다 $s$보다 작으므로 같은 정수이다.
:::

:::hint
$n$의 소인수가 모두 법 $r$에서 $1$과 합동이면 $n$도 그렇다. (ii)는 그럴 수 없다고 말한다.
:::

:::hint
$0 \le i, j \le w$이면 $p^i m^j \le p^w m^w = n^w$이다.
:::

:::hint
$p^i m^j = p^{i'} m^{j'}$이고 $j > j'$이면 양변을 $m^{j'}$으로 약분한다.
:::

:::proof
**(1)의 증명.** (i), (ii), (iii)을 가정한다.

*소인수 $p$.* $n \ge 2$이므로 $L \ge 1$이고, (ii)에 의해 $\operatorname{ord}_r(n) > 1$이다. 법 n에서의 위수의 (9)에 의해 $n \not\equiv 1 \pmod r$이다. [[prime-factorization-exists|소인수분해의 존재]]에 의해 $n$은 소수들의 곱이다. 그 소수가 모두 법 $r$에서 $1$과 합동이면 [[congruence-arithmetic|합동의 계산]]의 (6)에 의해 $n \equiv 1 \pmod r$이 되어 모순이므로, $p \mid n$이고 $p \not\equiv 1 \pmod r$인 소수 $p$가 있다. (i)에 의해 $p > r$이고 $r \nmid n$이다. $n = pm$인 자연수 $m$을 잡는다.

*등식 옮기기.* 법 $n$의 정수에 $1$의 $r$제곱근을 붙인 환의 (4)에 의해, $1$을 $1$로, $\zeta$를 $\zeta$로, 정수 $j$를 $j$로 보내는 [[ring-homomorphism|환 준동형]] $A_{n,r} \to A_{p,r}$이 있다. 이것을 (iii)의 등식에 쓰면 $0 \le j \le r - 2$인 모든 정수 $j$에서 $A_{p,r}$의 등식 $(\zeta + j)^n = \zeta^n + j$를 얻는다.

이제 [[aks-group-size-bounds|n제곱과 자기동형이 같은 원소들의 군의 크기]]의 가정이 (5)와 (7)의 것까지 모두 성립한다. 그 항목의 기호 $\Gamma$, $t = |\Gamma|$, $s$를 쓴다. 그 항목의 (7)에 의해 $t > L^2 \ge 1$이다.

*상자.* $0$과 $1$은 제곱이 $t$ 이하인 정수이고, $0$ 이상인 정수 $c$가 $c^2 \le t$이면 $c \le c^2 \le t$이다. 그러므로 [[well-ordering-principle|정렬 원리]]의 (나)에 의해 제곱이 $t$ 이하인 $0$ 이상인 정수 가운데 가장 큰 것이 있다. 그것을 $w$라 하면 $w \ge 1$이고 $w^2 \le t < (w+1)^2$이다. 그 항목의 (7)에 의해
$$
n^w < s
$$
이다. $W = \{0, 1, \dots, w\}$는 원소를 $w + 1$개 가지므로 [[double-counting|두 가지로 세기 (곱의 원리)]]의 (4)에 의해 $W \times W$는 원소를 $(w+1)^2$개 갖는다. $(i, j) \in W \times W$에 $[p^i m^j] \in \Gamma$를 대응시키는 함수를 생각하면 $(w+1)^2 > t$이므로 [[pigeonhole-principle|비둘기집 원리]]의 2에 의해 서로 다른 두 쌍 $(i, j)$, $(i', j')$이 있어 $[p^i m^j] = [p^{i'} m^{j'}]$, 곧
$$
p^i m^j \equiv p^{i'} m^{j'} \pmod r
$$
이다.

*합동에서 등식으로.* 그 항목의 (3)에 의해 $p^i m^j \equiv p^{i'} m^{j'} \pmod s$이다. $p$와 $m$은 자연수이고 $i, j \le w$이므로 $p^i \le p^w$, $m^j \le m^w$이고, [[laws-of-exponents-for-integers|정수의 지수법칙]]의 (4)에 의해
$$
1 \le p^i m^j \le p^w m^w = n^w < s
$$
이다. $p^{i'} m^{j'}$도 그렇다. 따라서 두 수의 차는 절댓값이 $s$보다 작은 $s$의 배수이므로 $0$이고
$$
p^i m^j = p^{i'} m^{j'}
$$
이다.

*끝.* $j = j'$이면 $m^j \ne 0$을 [[integer-cancellation|정수 곱셈의 소거 법칙]]으로 약분해 $p^i = p^{i'}$이고, [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)에 의해 $i = i'$이 되어 두 쌍이 다르다는 것과 어긋난다. 따라서 $j \ne j'$이고, 필요하면 두 쌍의 이름을 바꾸어 $j > j'$이라 해도 된다. $m^j = m^{j'} m^{j - j'}$이므로 $m^{j'}$을 약분하면
$$
p^i m^{j - j'} = p^{i'}
$$
이다. $j - j' \ge 1$이므로 $m \mid p^{i'}$이고, 같은 항목의 (3)에 의해 $m = p^f$인 $0$ 이상인 정수 $f$가 있다. 그러므로 $n = pm = p^{f+1}$이고, $e = f + 1$로 두면 된다.

**(2)의 증명.** (1)에 의해 $n = p^e$이고, $n$이 완전 거듭제곱이 아니므로 [[perfect-power-test|완전 거듭제곱의 판정]]의 (5)에 의해 $e = 1$이고 $n$은 소수이다.

**(3)의 증명.** $n$이 (iii)을 만족하면 (2)에 의해 소수이다. 거꾸로 $n$이 소수이면 법 $n$의 정수에 $1$의 $r$제곱근을 붙인 환의 (2)에 의해 모든 정수 $j$에서 $(\zeta + j)^n = \zeta^n + j$이므로 (iii)이 성립한다.
:::

## 예시와 반례

:::example[$n = 31$, $r = 29$]
$31$을 나누는 $29$ 이하의 소수는 없으므로 (i)이 성립합니다. $31 \equiv 2 \pmod{29}$이고 $2^5 = 32 \equiv 3$이므로 $2^{14} = 2^5 \cdot 2^5 \cdot 2^4 \equiv 9 \cdot 16 = 144 \equiv -1 \pmod{29}$입니다. 또 $2^4 = 16 \not\equiv 1$입니다. 위수는 $28$의 약수인데 $14$의 약수도 $4$의 약수도 아니므로 $\operatorname{ord}_{29}(31) = 28$입니다. 한편 $31 < 2^5$이므로 $L < 5$이고 $L^2 < 25 < 28$이어서 (ii)도 성립합니다.

$31$은 완전 거듭제곱이 아니므로 (3)을 쓸 수 있습니다. $A_{31,29}$에서 $j = 0, 1, \dots, 27$의 등식 스물여덟 개가 모두 성립한다는 것이 $31$이 소수라는 것과 같은 말입니다.
:::

:::example[증명을 따라가 보는 지수의 상자]
$t = 28$이면 $5^2 \le 28 < 6^2$이므로 $w = 5$입니다. $0 \le i, j \le 5$인 순서쌍은 $36$개이고 $\Gamma$의 원소는 $28$개이므로, 서로 다른 두 쌍이 $\Gamma$의 같은 원소를 줍니다. $n = 31$처럼 $n$이 소수이면 $p = 31$, $m = 1$이므로 $i$가 같은 쌍들은 $j$가 달라도 모두 $31^i$입니다. 이때 증명의 끝에서 $m = 1 = p^0$이고 $n = p^1$을 얻습니다.
:::

:::counterexample[(ii)가 빠졌을 때의 $n = 77$, $r = 3$]
$77 = 7 \cdot 11$은 $2$로도 $3$으로도 나누어지지 않으므로 (i)이 성립합니다. $A_{77,3}$에서는 $1 + \zeta + \zeta^2 = 0$이고 $\zeta^3 = 1$이며, (iii)에서 볼 것은 $j = 0$과 $j = 1$뿐입니다. $j = 0$의 등식은 $\zeta^{77} = \zeta^{77}$입니다. $j = 1$이면 $\zeta + 1 = -\zeta^2$이고 $154 = 3 \cdot 51 + 1$, $77 = 3 \cdot 25 + 2$이므로
$$
\begin{aligned}
(\zeta + 1)^{77} &= -\zeta^{154} = -\zeta, \\
\zeta^{77} + 1 &= \zeta^2 + 1 = -\zeta
\end{aligned}
$$
입니다. (i)과 (iii)이 성립하는데 $77$은 소수의 거듭제곱이 아닙니다. 어긋나는 것은 (ii)입니다. $77 \equiv 2 \pmod 3$이므로 $\operatorname{ord}_3(77) = 2$이고, $77 > 2^6$이므로 $L^2 > 36$입니다.
:::

## 확인 질문

:::check[$r = 3$이고 $n = 55$이면 (i), (ii), (iii) 가운데 무엇이 성립합니까?]
$55 = 5 \cdot 11$이므로 (i)이 성립합니다. $55 \equiv 1 \pmod 3$이므로 $\operatorname{ord}_3(55) = 1$이고 $L^2 > 1$이어서 (ii)는 성립하지 않습니다. (iii)은 성립합니다. $j = 1$일 때 $(\zeta + 1)^{55} = (-\zeta^2)^{55} = -\zeta^{110} = -\zeta^2 = \zeta + 1$이고 $\zeta^{55} = \zeta$이기 때문입니다. $110 = 3 \cdot 36 + 2$입니다.
:::

:::check[증명에서 (i)은 어디에 쓰였습니까?]
$p \not\equiv 1 \pmod r$인 소인수 $p$를 고른 뒤 $p > r$이라는 것을 (i)에서 얻었습니다. 이 부등식은 [[aks-group-size-bounds|n제곱과 자기동형이 같은 원소들의 군의 크기]]의 가정입니다. $r \nmid n$이라는 것도 (i)에서 나옵니다.
:::

:::check[(iii)의 등식이 $j$ 하나에서 깨지면 무엇을 알 수 있습니까?]
$n$이 소수가 아니라는 것을 압니다. $n$이 소수이면 (i), (ii)가 없어도 [[aks-cyclotomic-quotient-ring|법 n의 정수에 1의 r제곱근을 붙인 환]]의 (2)에 의해 모든 $j$에서 등식이 성립하기 때문입니다. $n$의 약수는 알려 주지 않습니다.
:::

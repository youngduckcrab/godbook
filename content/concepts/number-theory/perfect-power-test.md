---
title: 완전 거듭제곱의 판정
title_en: Testing for Perfect Powers
aliases: [완전 거듭제곱, 거듭제곱수, 이분법으로 거듭제곱근 구하기, perfect power, perfect power test]
kind: theorem
field: number-theory
msc: ["11Y16", "11A51"]
level: undergrad
summary: 자연수가 2 이상인 자연수의 k 제곱(k 는 2 이상)일 때 완전 거듭제곱이라 한다. 수 n 이 완전 거듭제곱인지 알려면 2 의 k 제곱이 n 이하인 지수 k 만 보면 되고, 지수마다 k 제곱이 n 이하인 가장 큰 자연수를 이분법으로 정해진 횟수 만에 찾을 수 있다. 완전 거듭제곱이 아닌 소수의 거듭제곱은 소수이다.
requires: [prime-number, well-ordering-principle, division-theorem, prime-power-divisors, power-of-a-real-number, squarefree-number, double-and-add, mathematical-induction]
proof: full
sources:
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "4.6.1절 Perfect powers, Definition 4.5, Lemma 4.7 과 그 증명, Algorithm 9, p.145"
    checked: original
    note: "출처 Definition 4.5 는 m > 1 이고 n = x^m 인 자연수 x, m 이 있을 때 n 을 perfect power 라 하고, x ≥ 2 를 따로 적지 않는다. 이 항목은 밑을 2 이상으로 두어 1 을 뺀다. (1)은 출처 Lemma 4.7 의 증명 첫 줄(n = x^m ≥ 2^m)과 같고, (4)는 출처 Algorithm 9 의 짜임(지수 2, 3, … 마다 이분법으로 밑을 찾아 견준다)과 같다. 출처는 이분법의 구간을 [1, y] 로 적고 횟수를 'time polylogarithmic in n' 이라고 한다. 이 항목은 구간을 식으로 정하고 견주는 횟수를 센다. 출처의 증명은 지수의 범위를 보이는 데서 끝나고, (2)와 (3)은 이 항목이 따로 증명한다."
  - ref: schoof-four-primality-testing-algorithms
    loc: "2절, Algorithm 2.2 의 (i)과 'Proof of correctness', 'Running time analysis', p.8"
    checked: original
    note: "출처 Algorithm 2.2 의 첫 단계는 n 이 정수의 거듭제곱이 아닌지 보는 것이고('First check that n is not a proper power of an integer.'), 지수는 2 와 log n/log 2 사이만 본다고 적는다. 이것이 (4)의 범위이다. 'Proof of correctness' 는 n 이 소수의 거듭제곱이고 첫 단계를 통과했으므로 소수라고 맺는데, 그 추론이 (5)이다."
  - ref: menon-understanding-the-aks-algorithm
    loc: "4.1절 Testing for perfect-power, p.19; 5.1절 Perfect Power Checking, p.22"
    checked: original
    note: "출처는 n = a^b 이면 b 가 log n(밑 2) 이하라는 것에서 b 를 2 부터 log n 까지 보며, b 마다 2^{log_b n} 으로 적은 식으로 a 를 구해 a^b = n 인지 견준다. 지수의 범위와 마지막에 견주는 짜임이 (4)와 같다. a 를 찾는 방법은 이 항목의 (3)과 다르다."
  - ref: planetmath-dynamical-systems
    loc: "perfect power, 11D61-PerfectPower.tex:54–59; Achilles number, 11A51-AchillesNumber.tex:41–45"
    checked: original
    note: "첫 문서는 m 과 n 이 모두 1 보다 큰 정수일 때 m^n 을 perfect power 라 한다. 밑을 2 이상으로 두는 이 항목의 정의와 같고, 2^6 = 4^3 = 8^2 처럼 한 수를 여러 꼴로 적은 것은 확인 질문 '(4)에서 지수 $k$를 소수만 보아도 됩니까?'의 끝과 겹친다. 둘째 문서는 소인수마다 지수가 2 이상이지만 거듭제곱이 아닌 수를 Achilles number 라 하고 1323 = 3^3·7^2 을 2제곱근, 3제곱근, … 의 어림으로 살핀다. 반례 '소인수마다 지수가 $2$ 이상이지만 완전 거듭제곱이 아닌 $72$'와 같은 종류의 수이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
정수의 거듭제곱 $a^k$($k \ge 0$, $a^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다.

**정의.** 자연수 $n$이 **완전 거듭제곱**(perfect power)인 것은 정확히 $b \ge 2$, $k \ge 2$이고 $n = b^k$인 자연수 $b$, $k$가 있을 때이다.

다음이 성립한다. 아래에서 $n$은 자연수이다. [[double-and-add|두 배와 더하기로 스칼라배 구하기]]의 (가)에 의해 $2^r \le n < 2^{r+1}$인 $0$ 이상인 정수 $r$이 있다. 이 $r$을 쓴다.

1. (지수의 범위) $b \ge 2$와 $k$가 자연수이고 $b^k \le n$이면 $2^k \le n$이고 $k \le r$이다. 특히 $n \le 3$이면 $n$은 완전 거듭제곱이 아니다.
2. ($k$제곱이 $n$ 이하인 가장 큰 수) 자연수 $k$에 대하여 $b^k \le n$인 자연수 $b$ 가운데 가장 큰 것이 있다. 그것을 $w$라 하면 $w$는 $w^k \le n < (w + 1)^k$인 하나뿐인 자연수이다. $n$이 어떤 자연수의 $k$제곱인 것은 정확히 $w^k = n$일 때이다.
3. (이분법) $k$, $h$가 $n < 2^{hk}$인 자연수라 하자. $u_0 = 0$, $v_0 = 2^h$으로 두고 $i = 0, 1, \dots, h - 1$에서 차례로, $z_i = u_i + 2^{h-1-i}$이라 할 때 $z_i^k \le n$이면 $(u_{i+1}, v_{i+1}) = (z_i, v_i)$, $z_i^k > n$이면 $(u_{i+1}, v_{i+1}) = (u_i, z_i)$로 정한다. 그러면 $0 \le i \le h$인 모든 $i$에서
   $$
   v_i - u_i = 2^{h-i}, \qquad u_i^k \le n < v_i^k
   $$
   이고, $u_h$는 (2)의 $w$이다. $k$제곱을 $n$과 견주는 일은 정확히 $h$번 한다. $r$을 $k$로 나눈 몫을 $q$라 하면 $h = q + 1$은 $n < 2^{hk}$을 만족한다.
4. (판정) $n$이 완전 거듭제곱인 것은 정확히 $2 \le k \le r$이고 (2)의 $w$가 $w^k = n$을 만족하는 정수 $k$가 있을 때이다. $r \ge 2$이면, $2 \le k \le r$인 모든 $k$에서 (3)을 $h = q + 1$로 써서 $w$를 구할 때 견주는 횟수의 합은 $r(r - 1)$번을 넘지 않는다.
5. (소수의 거듭제곱) $p$가 [[prime-number|소수]]이고 $e$가 자연수라 하자. $p^e$이 완전 거듭제곱인 것은 정확히 $e \ge 2$일 때이다. 따라서 $p^e$이 완전 거듭제곱이 아니면 $e = 1$이고 $p^e$은 소수이다.
:::

:::english
The integer powers $a^k$ ($k \ge 0$, $a^0 = 1$) are those of the entry on prime powers and their divisors.

**Definition.** A natural number $n$ is a **perfect power** exactly when there are natural numbers $b$, $k$ with $b \ge 2$, $k \ge 2$ and $n = b^k$.

The following hold. Below, $n$ is a natural number. By (a) of the entry on double-and-add there is an integer $r \ge 0$ with $2^r \le n < 2^{r+1}$. We use this $r$.

1. (Range of the exponent) If $b \ge 2$ and $k$ are natural numbers with $b^k \le n$, then $2^k \le n$ and $k \le r$. In particular, if $n \le 3$, then $n$ is not a perfect power.
2. (The largest number whose $k$-th power is at most $n$) For a natural number $k$ there is a largest natural number $b$ with $b^k \le n$. If it is called $w$, then $w$ is the unique natural number with $w^k \le n < (w + 1)^k$. The number $n$ is the $k$-th power of some natural number exactly when $w^k = n$.
3. (Bisection) Let $k$, $h$ be natural numbers with $n < 2^{hk}$. Put $u_0 = 0$, $v_0 = 2^h$, and for $i = 0, 1, \dots, h - 1$ in turn, with $z_i = u_i + 2^{h-1-i}$, set $(u_{i+1}, v_{i+1}) = (z_i, v_i)$ if $z_i^k \le n$, and $(u_{i+1}, v_{i+1}) = (u_i, z_i)$ if $z_i^k > n$. Then for all $i$ with $0 \le i \le h$
   $$
   v_i - u_i = 2^{h-i}, \qquad u_i^k \le n < v_i^k,
   $$
   and $u_h$ is the $w$ of (2). A $k$-th power is compared with $n$ exactly $h$ times. If $q$ is the quotient of $r$ on division by $k$, then $h = q + 1$ satisfies $n < 2^{hk}$.
4. (Test) The number $n$ is a perfect power exactly when there is an integer $k$ with $2 \le k \le r$ for which the $w$ of (2) satisfies $w^k = n$. If $r \ge 2$ and $w$ is found for every $k$ with $2 \le k \le r$ by (3) with $h = q + 1$, then the total number of comparisons is at most $r(r - 1)$.
5. (Prime powers) Let $p$ be a prime and $e$ a natural number. Then $p^e$ is a perfect power exactly when $e \ge 2$. Hence, if $p^e$ is not a perfect power, then $e = 1$ and $p^e$ is prime.
:::

## 직관

$n = b^k$의 꼴을 찾으려면 두 수 $b$와 $k$를 알아내야 합니다. 그런데 $b$가 $2$ 이상이면 $b^k$는 $2^k$ 이상이므로, 지수 $k$는 $2^k \le n$인 것만 보면 됩니다. $n$이 십진법으로 여러 자리여도 볼 지수는 이진 자릿수보다 적습니다. 이것이 (1)입니다.

지수 $k$를 하나 정하고 나면 $b$는 어림해서 좁힐 수 있습니다. $b$가 커지면 $b^k$도 커지므로, 가운데 수를 하나 시험해 볼 때마다 찾는 수가 있는 구간이 절반이 됩니다. (3)은 구간의 길이를 처음부터 $2$의 거듭제곱으로 잡아서 매번 정확히 절반이 되게 한 것입니다. 구간의 길이가 $1$이 되면 왼쪽 끝이 답입니다. $k$제곱해서 $n$이 되는 자연수가 없어도 이 과정은 끝까지 가고, 마지막에 $w^k$과 $n$을 견주어 판정합니다.

(5)는 어떤 판정으로 $n$이 소수의 거듭제곱이라는 것까지 알았을 때 쓰입니다. 그때 $n$이 완전 거듭제곱이 아니라는 것만 더 확인하면 $n$은 소수입니다. 소수의 거듭제곱 $p^e$에서는 남은 가능성이 $e = 1$과 $e \ge 2$ 둘뿐이고 뒤의 것이 바로 완전 거듭제곱이기 때문입니다. 소수의 거듭제곱이라는 가정이 없으면 이 결론은 나오지 않습니다(아래 반례 '완전 거듭제곱도 소수도 아닌 $15$').

## 증명

:::idea
(1)과 (2)는 $k$제곱이 순서를 지킨다는 것에서 나온다. (3)은 "$u_i^k \le n < v_i^k$이고 길이가 $2^{h-i}$이다"를 $i$에 대한 귀납법으로 보인다. (5)는 소수의 양의 약수가 둘뿐이라는 것을 쓴다.
:::

:::hint
(3)에서 $z_i$는 구간의 한가운데이다. 두 경우에 새 구간의 길이는 얼마인가?
:::

:::hint
(4)의 횟수: $k \ge 2$이고 $r = qk + \rho$, $\rho \ge 0$이면 $2q \le r$이다.
:::

:::proof
(Z1), (Z3)은 [[prime-number|소수]]의 진술, (Z5)–(Z7)은 [[well-ordering-principle|정렬 원리]]의 진술의 것이다. "거듭제곱의 ($n$)"은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 ($n$)이다.

**순서.** $0 \le a < b$인 정수 $a$, $b$와 자연수 $k$에 대하여 $a^k < b^k$이다. [[squarefree-number|제곱 인수가 없는 수]]의 (4)에 의해 정수의 거듭제곱은 실수의 거듭제곱과 같은 수이므로, 이것은 [[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (ii)이다. 따라서 $0$ 이상인 정수 $a$, $b$에 대하여 $a \le b$인 것은 정확히 $a^k \le b^k$일 때이다($a > b$이면 $a^k > b^k$이다). 또 거듭제곱의 (2)를 소수 $2$에 쓰면 $0 \le i < j$일 때 $2^i < 2^j$이다($2$가 소수인 것은 $2$의 양의 약수가 $1$ 이상 $2$ 이하여서 $1$과 $2$뿐이기 때문이다).

**(1)** $2 \le b$이므로 $2^k \le b^k \le n < 2^{r+1}$이다. $k \ge r + 1$이면 $2^k \ge 2^{r+1}$이 되므로 $k < r + 1$이고 (Z1)에 의해 $k \le r$이다. $n \le 3$이면 $n < 2^2$이다. $b, k \ge 2$이고 $n = b^k$이면 방금 보인 것에서 $2^k \le n < 2^2$이어서 $k < 2$가 되므로 그런 $b$, $k$는 없다.

**(2)** $b^k \le n$인 자연수 $b$ 전체의 집합을 $B$라 하자. $1^k = 1 \le n$이므로 $1 \in B$이다. $b \in B$이면 거듭제곱의 (1)에 의해 $b^k = b \cdot b^{k-1}$이고 $b^{k-1} \ge 1$이므로 (Z3)에 의해 $b \le b^k \le n$이다. 따라서 $B$는 공집합이 아니고 위로 유계이며, 정렬 원리의 (나)에 의해 최대 원소 $w$를 갖는다. $w + 1 \notin B$이므로 $w^k \le n < (w + 1)^k$이다. 거꾸로 자연수 $w'$이 $w'^k \le n < (w' + 1)^k$을 만족하면 $w' \in B$이고, $w' + 1$ 이상인 수는 순서에 의해 $B$에 들지 않으므로 $w'$은 $B$의 최대 원소이다. 곧 $w' = w$이다.

$w^k = n$이면 $n$은 자연수의 $k$제곱이다. 거꾸로 $n = b^k$인 자연수 $b$가 있으면 $b \in B$이므로 $b \le w$이고 $n = b^k \le w^k \le n$이다. 따라서 $w^k = n$이다.

**(3)** $i$에 대한 [[mathematical-induction|수학적 귀납법]]으로 "$u_i$, $v_i$는 $0$ 이상인 정수이고 $v_i - u_i = 2^{h-i}$, $u_i^k \le n < v_i^k$이다"를 보인다. $i = 0$이면 $v_0 - u_0 = 2^h$이고, $k \ge 1$이므로 $0^k = 0 \le n$이며, 거듭제곱의 (1)의 (iii)에 의해 $v_0^k = 2^{hk} > n$이다. $i < h$이고 $i$에서 참이라 하자. $2^{h-i} = 2 \cdot 2^{h-1-i}$이므로 $z_i - u_i = 2^{h-1-i}$이고 $v_i - z_i = 2^{h-1-i}$이다. $z_i^k \le n$이면 $(u_{i+1}, v_{i+1}) = (z_i, v_i)$이고 $z_i^k \le n < v_i^k$이다. $z_i^k > n$이면 $(u_{i+1}, v_{i+1}) = (u_i, z_i)$이고 $u_i^k \le n < z_i^k$이다. 어느 경우에나 길이는 $2^{h-(i+1)}$이므로 $i + 1$에서 참이다.

$i = h$이면 $v_h = u_h + 1$이고 $u_h^k \le n < (u_h + 1)^k$이다. $u_h = 0$이면 $n < 1^k = 1$이 되므로 $u_h \ge 1$이다. (2)의 유일성에 의해 $u_h = w$이다. 견주는 일은 $i = 0, \dots, h - 1$에서 한 번씩 $h$번 한다.

$r = qk + \rho$, $0 \le \rho < k$라 하자([[division-theorem|나눗셈 정리]]). $r \ge 0$이므로 $q \ge 0$이고 $h = q + 1$은 자연수이다. $hk = qk + k > qk + \rho = r$이므로 (Z1)에 의해 $hk \ge r + 1$이고 $2^{hk} \ge 2^{r+1} > n$이다.

**(4)** $n = b^k$이고 $b, k \ge 2$이면 (1)에 의해 $2 \le k \le r$이고, (2)에 의해 그 $k$의 $w$는 $w^k = n$을 만족한다. 거꾸로 $2 \le k \le r$이고 $w^k = n$이라 하자. $r \ge 2$이므로 $n \ge 2^2 > 1 = 1^k$이다. 따라서 $w \ne 1$이고 $w \ge 2$이므로 $n$은 완전 거듭제곱이다.

횟수: $2 \le k \le r$이면 $r = qk + \rho$에서 $q \ge 1$이다($q \le 0$이면 $r \le \rho < k$이다). $q + 1 \le 2q \le qk \le r$이므로 (3)에서 견주는 횟수 $h = q + 1$은 $r$ 이하이다. $2 \le k \le r$인 $k$는 $r - 1$개이므로 합은 $r(r - 1)$ 이하이다.

**(5)** $e \ge 2$이면 $p \ge 2$이므로 $b = p$, $k = e$가 정의의 조건을 만족한다. $e = 1$이라 하고 $p = b^k$, $b, k \ge 2$인 자연수 $b$, $k$가 있다고 하자. $b^k = b \cdot b^{k-1}$이므로 $b$는 $p$의 양의 약수이고, $b \ne 1$이므로 소수의 정의에 의해 $b = p$이다. 그러면 $p^1 = p^k$인데, 거듭제곱의 (2)에 의해 $1 = k$가 되어 $k \ge 2$에 어긋난다. 따라서 $p$는 완전 거듭제곱이 아니다. 마지막 문장은 이 두 경우에서 나오고, $e = 1$이면 $p^e = p$는 소수이다.
:::

## 예시와 반례

:::example[$n = 216$]
$2^7 = 128 \le 216 < 256 = 2^8$이므로 $r = 7$이고, 볼 지수는 $2, 3, \dots, 7$입니다.

$k = 2$이면 $7 = 3 \cdot 2 + 1$이므로 $h = 4$입니다. $u_0 = 0$, $v_0 = 16$에서 시작해 $8^2 = 64 \le 216$, $12^2 = 144 \le 216$, $14^2 = 196 \le 216$, $15^2 = 225 > 216$이므로 $w = 14$이고, $14^2 = 196 \ne 216$입니다.

$k = 3$이면 $7 = 2 \cdot 3 + 1$이므로 $h = 3$입니다. $u_0 = 0$, $v_0 = 8$에서 시작해 $4^3 = 64 \le 216$, $6^3 = 216 \le 216$, $7^3 = 343 > 216$이므로 $w = 6$이고, $6^3 = 216$입니다. 따라서 $216$은 완전 거듭제곱입니다.
:::

:::counterexample[완전 거듭제곱도 소수도 아닌 $15$]
$2^3 \le 15 < 2^4$이므로 볼 지수는 $2$와 $3$입니다. $3^2 = 9 < 15 < 16 = 4^2$이고 $2^3 = 8 < 15 < 27 = 3^3$이므로 $15$는 완전 거듭제곱이 아닙니다. 그러나 $15 = 3 \cdot 5$는 소수가 아닙니다. (5)의 마지막 문장은 소수의 거듭제곱에 대해서만 말합니다.
:::

:::counterexample[소인수마다 지수가 $2$ 이상이지만 완전 거듭제곱이 아닌 $72$]
$72 = 2^3 \cdot 3^2$에서 $2$와 $3$은 모두 두 번 이상 나옵니다. 그러나 $2^6 \le 72 < 2^7$이고
$$
\begin{aligned}
8^2 &= 64 < 72 < 81 = 9^2, \\
4^3 &= 64 < 72 < 125 = 5^3, \\
2^4 &= 16 < 72 < 81 = 3^4, \\
2^5 &= 32 < 72 < 243 = 3^5, \\
2^6 &= 64 < 72 < 729 = 3^6
\end{aligned}
$$
이므로 (4)에 의해 $72$는 완전 거듭제곱이 아닙니다.
:::

## 확인 질문

:::check[(4)에서 지수 $k$를 소수만 보아도 됩니까?]
됩니다. $n = b^k$이고 $b, k \ge 2$라 합시다. $k$는 $2$ 이상이므로 소수 $\ell$과 자연수 $m$이 있어 $k = m\ell$입니다([[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (iii)). 지수법칙에 의해 $n = (b^m)^\ell$이고 $b^m \ge b \ge 2$이므로, $n$은 지수가 소수 $\ell$인 완전 거듭제곱이기도 합니다. $\ell \le k \le r$이므로 볼 범위도 그대로입니다. 예를 들어 $64 = 2^6 = 8^2 = 4^3$입니다.
:::

:::check[$1$은 완전 거듭제곱입니까?]
이 항목의 정의로는 아닙니다. $b \ge 2$이고 $k \ge 2$이면 $b^k \ge 2^2 = 4$이기 때문입니다. $1 = 1^2$이지만 밑이 $1$인 것은 정의에서 뺐습니다. 밑 $1$을 허락하면 (1)의 지수의 범위도 $n = 1$에서 깨집니다. $1 = 1^k$이 모든 $k$에서 성립하기 때문입니다.
:::

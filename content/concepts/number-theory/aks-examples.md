---
title: AKS 판정의 계산
title_en: Examples of the AKS Test
aliases: [AKS 판정의 예, AKS test examples]
kind: proposition
field: number-theory
msc: ["11Y11", "11A51"]
level: undergrad
summary: "AKS 판정을 몇 개의 수에 써서 어느 단계에서 끝나는지 본다. 환에서 등식을 확인하는 4단계까지 가는 가장 작은 n 은 31이고, 4단계까지 가는 가장 작은 합성수는 95477 = 307 · 311 이다. n = 251 에서는 r = 67 이고, 4단계에서 하는 곱셈의 횟수를 센다."
requires: [divisibility, prime-number, congruence-modulo-n, congruence-arithmetic, euclids-lemma, prime-factorization-exists, prime-power-divisors, quadratic-residue, fermats-little-theorem, order-modulo-n, legendre-symbol, legendre-symbol-of-two, quadratic-reciprocity, power-by-repeated-squaring-in-a-ring, perfect-power-test, aks-algorithm]
proof: full
sources:
  - ref: schoof-four-primality-testing-algorithms
    loc: "2절 A deterministic polynomial time primality test, Algorithm 2.2, p.8, Running time analysis, pp.8–9, Remark 1, p.9"
    checked: original
    note: "이 항목이 따라가는 절차의 근거이다. 출처는 r 이 위수보다 크므로 r > (log n/ log 2)² 이고 세 번째 확인(이 사이트의 4단계)이 셈의 대부분을 차지한다고 적는다. (1), (2)는 r > b² 이라는 같은 까닭에서 나온다. Remark 1 은 실제로는 (log n)² 쯤 되는 크기의 r 을 쉽게 찾는다고 적는다. (4)의 n = 251 에서 b² = 64 이고 r = 67 이다."
  - ref: menon-understanding-the-aks-algorithm
    loc: "5장 Results, 5.2 Finding the appropriate r와 Table 5.2, 5.3 Testing AKS(n)와 Table 5.3, pp.22–24"
    checked: original
    note: "출처는 자기 프로그램으로 구한 r 의 표(5부터 7000000000000037 까지)와 판정 결과의 표(5, 33, 861 등 열한 개)를 싣는다. 출처의 r 은 소수가 아니어도 되고 문턱도 달라서 이 항목의 r 과 직접 견줄 수 없다. 표에서 n = 5 와 n = 41 의 r 은 n 자신이다. 작은 소수에서 r 을 정하기 전에 a 가 n 에 이르는 것((1), 확인 질문 '$n = 37$에서는 4단계로 갑니까?')과 닮았다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[aks-algorithm|AKS 판정]]을 $n$에 쓴다. $b$는 $2^{b-1} \le n < 2^b$인 자연수이고, 4단계로 가면 $r$은 3단계에서 정한 소수이다.

1. (4단계로 가는 가장 작은 수) $2 \le n \le 30$이면 4단계로 가지 않고 끝난다. $n = 31$이면 $b = 5$이고 $r = 29$로 4단계로 가며, '소수'를 출력한다.
2. (4단계로 가는 합성수의 크기) $n$이 소수가 아니고 4단계로 가면 $b \ge 17$이고 $n \ge 95477$이다.
3. ($n = 95477$) $95477 = 307 \cdot 311$이고 두 인수는 소수이다. $b = 17$이고 $r = 293$으로 4단계로 가며, 4단계에서 '합성수'를 출력한다. 따라서 $95477$은 4단계로 가는 가장 작은 합성수이다.
4. ($n = 251$) $251$은 소수이고 $b = 8$, $r = 67$로 4단계로 간다. [[power-by-repeated-squaring-in-a-ring|환에서 반복 제곱으로 거듭제곱 구하기]]를 쓰면 $A_{251,67}$의 곱셈을 모두 $845$번 하고, 곱셈 하나를 AKS 판정의 (라)처럼 하면 계수끼리의 정수 곱셈은 모두 $3680820$번이다.
:::

:::english
Apply the AKS primality test to $n$. Let $b$ be the natural number with $2^{b-1} \le n < 2^b$, and, if the procedure reaches step 4, let $r$ be the prime fixed in step 3.

1. (The smallest number reaching step 4) If $2 \le n \le 30$, the procedure finishes without reaching step 4. For $n = 31$ we have $b = 5$, the procedure reaches step 4 with $r = 29$, and it outputs 'prime'.
2. (The size of composite numbers reaching step 4) If $n$ is not prime and the procedure reaches step 4, then $b \ge 17$ and $n \ge 95477$.
3. ($n = 95477$) We have $95477 = 307 \cdot 311$, and both factors are prime. Here $b = 17$, the procedure reaches step 4 with $r = 293$, and it outputs 'composite' in step 4. Hence $95477$ is the smallest composite number reaching step 4.
4. ($n = 251$) The number $251$ is prime, $b = 8$, and the procedure reaches step 4 with $r = 67$. Using powers by repeated squaring it carries out $845$ multiplications in $A_{251,67}$ altogether, and if each of them is done as in (d) of the entry on the AKS test, there are $3680820$ integer multiplications of coefficients altogether.
:::

## 직관

$r$은 $b^2$보다 크고, 4단계로 가려면 $n$이 $r$보다 커야 합니다. $n$이 작을 때는 $b^2$이 $n$보다 커서 이런 일이 생길 수 없습니다. 이때 절차는 $a$를 하나씩 늘려 나누어 보다가 끝납니다.

합성수가 4단계까지 가기는 더 어렵습니다. $r$ 이하의 약수가 있으면 3단계에서 드러나므로, 4단계에 온 합성수는 소인수가 모두 $r$보다 큽니다. 그런 소인수가 적어도 둘이니 $n$은 $r^2$보다, 따라서 $b^4$보다 큽니다. $n < 2^b$이므로 $2^b$이 $b^4$보다 커야 하고, $2$ 이상인 $b$ 가운데 이것이 처음 일어나는 것은 $17$입니다.

(4)의 셈은 이 절차의 뜻이 작은 수의 계산에 있지 않다는 것을 보여 줍니다. $251$이 소수인지는 $2$부터 $15$까지의 수로 나누어 보면 알 수 있습니다. AKS 판정의 내용은 어떤 $n$에서도 답이 맞고, 셈의 횟수가 $n$이 아니라 이진 자릿수 $b$의 거듭제곱으로 눌린다는 데 있습니다.

## 증명

:::idea
4단계로 가면 $b^2 < r < n$이고 $r$ 이하의 소인수가 없다는 것에서 크기를 얻는다. $r$을 찾을 때는 $a - 1 \le b^2$인 소수 $a$를 건너뛰고, 남은 소수에서 $a - 1$의 약수를 살펴 위수를 정한다.
:::

:::hint
소수 $a \nmid n$에서 $\operatorname{ord}_a(n) \le a - 1$이다. 위수가 $b^2$보다 크려면 $a > b^2 + 1$이어야 한다.
:::

:::hint
$\operatorname{ord}_a(n)$이 $a - 1$의 약수이면서 $a - 1$이 아니면, $a - 1$을 소인수 하나로 줄인 수를 나눈다.
:::

:::proof
AKS 판정의 성질은 (가)–(라)로 인용한다. 소수 $a$가 $a \nmid n$이면 [[fermats-little-theorem|페르마의 소정리]]의 (1)과 [[order-modulo-n|법 n에서의 위수]]의 (2)에 의해 $\operatorname{ord}_a(n) \mid a - 1$이다. 따라서 $\operatorname{ord}_a(n) > b^2$이면 $a > b^2 + 1$이다. 이것을 **후보 조건**이라 하자. 3단계에서 4단계로 넘어가는 $a$는 $a \nmid n$이고 $\operatorname{ord}_a(n) > b^2$인 소수 가운데 가장 작은 것이다((다)).

**(1)의 증명.** $n \le 30$이고 4단계로 간다고 하자. (다)에 의해 $b^2 < r < n$이다. $b = 2, 3, 4$이면 $n < 2^b \le b^2$이 되어($4 \le 4$, $8 \le 9$, $16 \le 16$) 모순이다. $n < 32$이므로 남은 것은 $b = 5$이고, 후보 조건에 의해 $r > 26$이므로 $r \ge 29$이다. 그러면 $29 < n \le 30$에서 $n = 30$인데, $30$은 짝수이므로 3단계의 $a = 2$에서 끝난다. 모순이다.

$n = 31$이면 $2^4 \le 31 < 2^5$이므로 $b = 5$이다. $31$은 소수이므로 완전 거듭제곱이 아니고, $2 \le a \le 30$이면 $a \nmid 31$이다. 후보 조건을 만족하는 가장 작은 소수는 $29$이다. $31 \equiv 2 \pmod{29}$이고 $2^5 = 32 \equiv 3$이므로 $2^{14} = 2^5 \cdot 2^5 \cdot 2^4 \equiv 9 \cdot 16 = 144 \equiv -1$이고, $2^4 = 16 \not\equiv 1 \pmod{29}$이다. $28 = 2^2 \cdot 7$의 양의 약수 가운데 $28$이 아닌 것 $1, 2, 4, 7, 14$는 $4$나 $14$를 나누므로 위수의 (2)에 의해 $\operatorname{ord}_{29}(31) = 28 > 25$이다. 따라서 $r = 29$로 4단계로 가고, (나)에 의해 '소수'를 출력한다.

**(2)의 증명.** $n$이 소수가 아니고 4단계로 간다고 하자. 3단계에서 $2 \le a \le r$인 $a$는 모두 $a \nmid n$이었으므로 $n$의 소인수는 모두 $r$보다 크다. [[prime-factorization-exists|소인수분해의 존재]]에 의해 $n$의 소인수가 있다. $n$의 소인수가 $p$ 하나뿐이면 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (6)에 의해 $n = p^e$이고, $n$이 소수가 아니므로 $e \ge 2$여서 $n$은 [[perfect-power-test|완전 거듭제곱]]이고 2단계에서 끝난다. 이것은 모순이므로 $p < q$인 두 소인수 $p$, $q$가 있다. $n = pm$으로 쓰면 $q \mid pm$이고 $q \nmid p$이므로 [[euclids-lemma|유클리드 보조정리]]에 의해 $q \mid m$이고, $n \ge pq > r^2$이다.

(다)에 의해 $r > b^2$이므로 $2^b > n > r^2 > b^4$이다. 그런데 $2 \le b \le 16$이면 $2^b \le b^4$이다. 실제로
$$
\begin{aligned}
2 \le b \le 4 &: \; 2^b \le 16 = 2^4, \\
5 \le b \le 8 &: \; 2^b \le 256 < 5^4, \\
9 \le b \le 12 &: \; 2^b \le 4096 < 9^4, \\
13 \le b \le 14 &: \; 2^b \le 16384 < 13^4, \\
b = 15 &: \; 2^b = 32768 < 15^4, \\
b = 16 &: \; 2^b = 65536 = 16^4
\end{aligned}
$$
이다($5^4 = 625$, $9^4 = 6561$, $13^4 = 28561$, $15^4 = 50625$). 따라서 $b \ge 17$이다.

$b^2 \ge 289$이므로 후보 조건에 의해 $r > 290$이다. $291 = 3 \cdot 97$이고 $292$는 짝수이므로 $r \ge 293$이다. $294$부터 $306$까지의 홀수는
$$
\begin{aligned}
295 &= 5 \cdot 59, & 297 &= 3 \cdot 99, \\
299 &= 13 \cdot 23, & 301 &= 7 \cdot 43, \\
303 &= 3 \cdot 101, & 305 &= 5 \cdot 61
\end{aligned}
$$
이므로 이 사이에 소수가 없고 $p \ge 307$이다. $308$, $310$은 짝수이고 $309 = 3 \cdot 103$이므로 $q \ge 311$이다. 따라서 $n \ge pq \ge 307 \cdot 311 = 95477$이다.

**(3)의 증명.** $18^2 = 324$이므로 [[quadratic-residue|이차잉여]]의 (8)을 $k = 17$로 쓴다. $2 \le a \le 17$인 정수 $a$는 $2, 3, 5, 7, 11, 13, 17$ 가운데 하나로 나누어지므로 이 일곱 수로 나누어 보면 된다. 세 수 $293$, $307$, $311$은 홀수이고, $3, 5, 7, 11, 13, 17$로 나눈 나머지는 차례로
$$
\begin{aligned}
293 &: \; 2, 3, 6, 7, 7, 4, \\
307 &: \; 1, 2, 6, 10, 8, 1, \\
311 &: \; 2, 1, 3, 3, 12, 5
\end{aligned}
$$
이므로 셋 모두 소수이다.

$n = 95477 = 307 \cdot 311$이라 하자. $2^{16} = 65536 \le n < 131072 = 2^{17}$이므로 $b = 17$, $b^2 = 289$이다. $n = c^k$이고 $c, k \ge 2$이면 유클리드 보조정리에 의해 $307 \mid c$이므로 $307^2 \mid n$이고 $307 \mid 311$이 되어 모순이다. 따라서 $n$은 완전 거듭제곱이 아니다. $a \ge 2$가 $n$의 약수이면 $a$의 소인수는 $307$이나 $311$을 나누므로 $a \ge 307$이다. 그러므로 $2 \le a \le 293$이면 $a \nmid n$이다. 후보 조건에 의해 $a > 290$인 소수만 $r$이 될 수 있고, 그 가운데 가장 작은 것은 $293$이다.

$\operatorname{ord}_{293}(n)$을 구한다. $95477 = 325 \cdot 293 + 252$이므로 $n \equiv 252 \pmod{293}$이다. $252^2 = 63504 = 216 \cdot 293 + 216$이고 $216^2 = 46656 = 159 \cdot 293 + 69$이므로 $n^4 \equiv 69 \not\equiv 1 \pmod{293}$이다. $293 = 2 \cdot 146 + 1$이고 $252 = 6^2 \cdot 7$이므로 [[legendre-symbol|르장드르 기호]]의 (3)과 (5)에 의해
$$
n^{146} \equiv \left(\frac{252}{293}\right) = \left(\frac{7}{293}\right)
$$
이다(법 $293$). $293 \equiv 1 \pmod 4$이고 $293 = 41 \cdot 7 + 6$이므로 [[quadratic-reciprocity|이차 상호법칙]]의 (3)에 의해 이 기호는 $\left(\frac{293}{7}\right) = \left(\frac{6}{7}\right)$이다. $1^2, 2^2, 3^2$은 법 $7$에서 $1, 4, 2$와 합동이므로 이차잉여의 (6)의 (ii)에 의해 $6$은 이차비잉여이고 기호는 $-1$이다. 곧 $n^{146} \not\equiv 1 \pmod{293}$이다. $292 = 2^2 \cdot 73$의 양의 약수 가운데 $292$가 아닌 것 $1, 2, 4, 73, 146$은 $4$나 $146$을 나누므로 $\operatorname{ord}_{293}(n) = 292 > 289$이다.

따라서 $r = 293$으로 4단계로 간다. $n$은 소수가 아니므로 (나)에 의해 '합성수'를 출력하고, 5단계는 '소수'만 출력하므로 그 출력은 4단계에서 나온다. (2)와 합치면 $95477$은 4단계로 가는 가장 작은 합성수이다.

**(4)의 증명.** $16^2 = 256 > 251$이고 $251$을 $2, 3, 5, 7, 11, 13$으로 나눈 나머지는 $1, 2, 1, 6, 9, 4$이므로 이차잉여의 (8)에 의해 $251$은 소수이다. $2^7 \le 251 < 2^8$이므로 $b = 8$, $b^2 = 64$이다. $251$은 소수이므로 완전 거듭제곱이 아니고 $2 \le a \le 250$이면 $a \nmid 251$이다. 후보 조건에 의해 $a > 65$인 소수만 $r$이 될 수 있고 가장 작은 것은 $67$이다.

$251 = 3 \cdot 67 + 50$이고 $50 \equiv -17 \pmod{67}$이다. 법 $67$에서 $17^2 = 289 \equiv 21$, $17^4 \equiv 21^2 = 441 \equiv 39$, $17^6 \equiv 39 \cdot 21 = 819 \equiv 15$이므로 $251^6 \equiv 15 \not\equiv 1$이다. $17^8 \equiv 39^2 = 1521 \equiv 47$이고 $17^{16} \equiv 47^2 = 2209 \equiv -2$이므로 $251^{22} \equiv 17^{16} \cdot 17^6 \equiv -30 \not\equiv 1$이다. $67 = 2 \cdot 33 + 1$이고 $50 = 5^2 \cdot 2$이며 $67 \equiv 3 \pmod 8$이므로 르장드르 기호의 (3), (5)와 [[legendre-symbol-of-two|2의 르장드르 기호]]의 (3)에 의해 $251^{33} \equiv \left(\frac{2}{67}\right) = -1$이다. $66 = 2 \cdot 3 \cdot 11$의 양의 약수 가운데 $66$이 아닌 것은 $6$, $22$, $33$ 가운데 하나를 나누므로 $\operatorname{ord}_{67}(251) = 66 > 64$이다. 따라서 $r = 67$로 4단계로 간다.

$n = 251$은 소수이므로 (나)에 의해 4단계의 등식은 모두 맞고, $j = 1, \dots, 65$의 $65$개를 모두 확인한다. $251 = 128 + 64 + 32 + 16 + 8 + 2 + 1$이므로 이진 자리는 $1, 1, 1, 1, 1, 0, 1, 1$이다. 맨 앞자리를 뺀 일곱 자리에 $1$이 $6$개 있으므로, 환에서 반복 제곱으로 거듭제곱 구하기의 (나)에 의해 등식 하나에 곱셈을 $7 + 6 = 13$번 한다. 모두 $65 \cdot 13 = 845$번이다. (라)에 의해 곱셈 하나는 계수끼리의 곱셈 $66^2 = 4356$번이므로 모두 $845 \cdot 4356 = 3680820$번이다.
:::

## 예시와 반례

:::example[카마이클 수 $561$과 $1729$]
$561 = 3 \cdot 11 \cdot 17$은 $2$로 나누어지지 않으므로 3단계의 $a = 3$에서 '합성수'가 나옵니다. $1729 = 7 \cdot 13 \cdot 19$에서는 $2^{10} \le 1729 < 2^{11}$이므로 $b = 11$이고 $r$은 $121$보다 커야 합니다. $a = 2, \dots, 6$은 $1729$를 나누지 않고 $a = 7$에서 '합성수'가 나옵니다.
:::

:::example[소인수가 작지 않은 $n = 2047$]
$2047 = 23 \cdot 89$이고 $2^{10} \le 2047 < 2^{11}$이므로 여기서도 $r > 121$입니다. $23$보다 작은 약수는 $1$뿐이므로 $a = 23$에서 '합성수'를 출력하고 끝납니다.
:::

:::counterexample[소인수가 모두 큰데도 4단계로 가지 않는 $n = 96983$]
$96983 = 293 \cdot 331$이고 두 인수는 소수입니다. $2^{16} \le 96983 < 2^{17}$이므로 $b = 17$이고, $a - 1 > 289$인 소수만 $r$이 될 수 있습니다. 그런 소수 가운데 가장 작은 $293$이 $n$을 나누므로 $r$을 정하기 전에 $a = 293$에서 '합성수'를 출력합니다. 두 소수의 곱이 $95477$보다 크더라도 작은 쪽의 소인수가 $r$보다 커야 4단계로 갑니다.
:::

## 확인 질문

:::check[$n = 257$이면 $r$은 얼마입니까?]
$2^8 \le 257 < 2^9$이므로 $b = 9$이고 $b^2 = 81$입니다. $r$이 되려면 $a - 1 > 81$이어야 하므로 가장 작은 후보는 소수 $83$입니다. $257 = 3 \cdot 83 + 8$이고 $82 = 2 \cdot 41$입니다. $8^2 = 64 \not\equiv 1$이고, $83 \equiv 3 \pmod 8$이므로 $8^{41} \equiv \left(\frac{8}{83}\right) = \left(\frac{2}{83}\right) = -1 \pmod{83}$입니다. 따라서 위수는 $82$이고, $257$은 소수여서 $83$ 이하의 약수를 만나지 않으므로 $r = 83$입니다.
:::

:::check[$n = 37$에서는 4단계로 갑니까?]
가지 않습니다. $2^5 \le 37 < 2^6$이므로 $b = 6$이고 $r > 36$이어야 합니다. 더 정확히는 $a - 1 > 36$인 소수만 $r$이 될 수 있는데, $a = 37$에 이르면 $a = n$이므로 '소수'를 출력하고 끝납니다.
:::

---
title: −1의 르장드르 기호
title_en: Legendre Symbol of −1
aliases: [제1 보충 법칙, first supplementary law, −1이 이차잉여일 조건, (−1/p)]
kind: theorem
field: number-theory
msc: ["11A15"]
level: undergrad
summary: 홀수인 소수 p = 2m + 1 에서 −1 의 르장드르 기호가 (−1)ᵐ 이고, −1 이 법 p 의 이차잉여인 것이 정확히 p 를 4 로 나눈 나머지가 1 일 때라는 것을 오일러 판정법으로 보이며, 그 준비로 (−1)ᵏ 의 값이 k 의 홀짝으로 정해진다는 것을 진술한다.
requires: [legendre-symbol, quadratic-residue, prime-number, divisibility, even-and-odd, well-ordering-principle, integer-cancellation, congruence-modulo-n, congruence-arithmetic, division-theorem, residues-modulo-n, prime-power-divisors]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 4.1절 Statement of the Quadratic Reciprocity Law, Theorem 4.1.7 의 둘째 문단 (p.72). 4.4절 Proposition 4.4.5 의 증명 (p.84). 5.7절 Sums of Two Squares, Lemma 5.7.4 의 증명 (p.118)
    checked: original
    note: "출처는 Theorem 4.1.7(p.72)에서 상호법칙과 함께 'Also (−1/p) = (−1)^((p−1)/2)' 라고 진술하고, 이 등식에 따로 증명을 두지 않고 쓰는 자리에서 오일러 판정법으로 한 줄씩 얻는다. Proposition 4.4.5 의 증명(p.84)은 '(−1/p) … = (−1)^((p−1)/2)' 의 근거로 'Proposition 4.2.1 and that (a/p) ∈ {±1}' 을 들고, Lemma 5.7.4 의 증명(p.118)은 'by Proposition 4.2.1, (−1/p) = (−1)^((p−1)/2) so (−1/p) = 1 if and only if (p − 1)/2 is even, which is to say p ≡ 1 (mod 4)' 라고 쓴다. 이 항목의 (2)(3)은 이 두 줄과 같은 길이고, (p − 1)/2 를 p = 2m + 1 의 m 으로 썼다. 출처는 '(p − 1)/2 가 짝수인 것은 p ≡ 1 (mod 4) 와 같다'를 한 문장으로 쓰고, 이 항목은 p 를 4 로 나눈 나머지가 1 이나 3 이라는 것과 m 의 홀짝을 잇는 계산으로 보였다. (1)은 출처가 (−1)^((p−1)/2) 를 ±1 로 다룰 때(p.84, p.118) 쓰는 사실이다. 5.7절 Theorem 5.7.1 (⇐) 의 증명(pp.119–120)도 p ≡ 1 (mod 4) 이면 r² ≡ −1 (mod p) 인 r 이 있다는 (3)의 끝 문장을 Proposition 4.2.1 로 얻는다. 확인 질문 '$x^2 \\equiv -1 \\pmod{29}$인 정수 $x$를 하나 찾아라.'는 그 증명이 쓰는 r 을 법 29 에서 찾는 것과 같은 대상이고, 출처 SAGE Example 5.7.7(p.120)의 함수가 Mod(-1,p).sqrt() 로 구하는 수와 같은 것이다. 출처 연습문제 4.9(b)의 ii(p.91, '(−1/n) ≡ n (mod 4)')는 (2)(3)과 같은 꼴을 야코비 기호에 대하여 묻는다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(예의 합동식 해 재계산, 작은 소수 판정을 진술로 올려 빈틈을 메움). 독립 검토 없음"
added: 2026-12-01
---

:::statement
정수 $a$와 $0$ 이상인 정수 $k$의 거듭제곱 $a^k$는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 진술에서 정한 것이다($a^0 = 1$이고, $k \ge 1$이면 [[congruence-arithmetic|합동의 계산]]의 거듭제곱과 같다). 이차잉여는 [[quadratic-residue|이차잉여]]의 뜻이고 르장드르 기호 $\left(\frac{a}{p}\right)$는 [[legendre-symbol|르장드르 기호]]의 것이다.

1. ($(-1)^k$의 홀짝) $0$ 이상인 정수 $j$, $k$에 대하여 $(-1)^j (-1)^k = (-1)^{j+k}$이다. $k$가 짝수이면 $(-1)^k = 1$이고, $k$가 홀수이면 $(-1)^k = -1$이다. 따라서 $(-1)^k$는 $1$이거나 $-1$이고, $(-1)^k = 1$인 것은 정확히 $k$가 짝수일 때이며, $(-1)^k = -1$인 것은 정확히 $k$가 홀수일 때이다.

아래에서 $p$는 홀수인 [[prime-number|소수]]이고, 이차잉여의 (5)에 의해 $p = 2m + 1$인 자연수 $m$이 하나 정해진다.

2. ($-1$의 기호) $\left(\frac{-1}{p}\right) = (-1)^m$이다.
3. ($p$를 $4$로 나눈 나머지) $p \equiv 1 \pmod 4$이거나 $p \equiv 3 \pmod 4$이고, 둘이 함께 성립하지는 않는다. $\left(\frac{-1}{p}\right) = 1$인 것은 정확히 $p \equiv 1 \pmod 4$일 때이고, $\left(\frac{-1}{p}\right) = -1$인 것은 정확히 $p \equiv 3 \pmod 4$일 때이다. 따라서 $x^2 \equiv -1 \pmod p$인 정수 $x$가 있는 것은 정확히 $p \equiv 1 \pmod 4$일 때이다.
:::

:::english
For an integer $a$ and an integer $k \ge 0$, the power $a^k$ is the one defined in the statement of the entry on prime powers and their divisors ($a^0 = 1$, and for $k \ge 1$ it agrees with the power of the entry on congruence arithmetic). Quadratic residues are as in the entry on quadratic residues, and the Legendre symbol $\left(\frac{a}{p}\right)$ is as in the entry on the Legendre symbol.

1. (Parity of $(-1)^k$) For integers $j, k \ge 0$, $(-1)^j (-1)^k = (-1)^{j+k}$. If $k$ is even then $(-1)^k = 1$, and if $k$ is odd then $(-1)^k = -1$. Hence $(-1)^k$ is $1$ or $-1$; $(-1)^k = 1$ exactly when $k$ is even, and $(-1)^k = -1$ exactly when $k$ is odd.

Below, $p$ is an odd prime, and $m$ is the natural number with $p = 2m + 1$, determined by item (5) of the entry on quadratic residues.

2. (Symbol of $-1$) $\left(\frac{-1}{p}\right) = (-1)^m$.
3. (Residue of $p$ modulo $4$) Either $p \equiv 1 \pmod 4$ or $p \equiv 3 \pmod 4$, and not both. We have $\left(\frac{-1}{p}\right) = 1$ exactly when $p \equiv 1 \pmod 4$, and $\left(\frac{-1}{p}\right) = -1$ exactly when $p \equiv 3 \pmod 4$. Hence there is an integer $x$ with $x^2 \equiv -1 \pmod p$ exactly when $p \equiv 1 \pmod 4$.
:::

## 직관

[[legendre-symbol|르장드르 기호]]의 (3)은 기호를 $a^m$의 나머지로 계산하게 해 줍니다. $a = -1$이면 $a^m = (-1)^m$이고, 이 수는 이미 $1$이거나 $-1$이어서 계산할 것이 남지 않습니다. 그래서 $-1$이 법 $p$의 제곱과 합동인지는 $m$의 홀짝 하나로 정해집니다. 계단을 한 칸씩 오르내리며 $-1$을 곱할 때마다 위아래가 바뀐다고 생각하면, 짝수 번 곱한 뒤에는 제자리($1$), 홀수 번 곱한 뒤에는 반대편($-1$)에 있습니다. 이것이 (1)이고, 비유의 "한 번 곱하기"가 지수법칙의 $a^{k+1} = a^k \cdot a$에 해당합니다.

$p = 2m + 1$에서 $m$이 짝수인 것은 $p$가 $4$의 배수보다 $1$ 큰 것과 같고, $m$이 홀수인 것은 $p$가 $4$의 배수보다 $3$ 큰 것과 같습니다. 그래서 (3)은 $p$를 $4$로 나눈 나머지만 보면 $-1$이 제곱인지 알 수 있다고 말합니다. $p$가 홀수라는 가정은 $m$을 정하는 데와, 나머지가 $1$이나 $3$이라는 데 쓰입니다. $p = 2$에서는 결론이 다릅니다. 반례에서 봅니다.

## 증명

:::idea
(1)은 $(-1)^2 = 1$과 지수법칙으로 $(-1)^{2t} = 1$, $(-1)^{2t+1} = -1$을 계산한 것이다. (2)는 르장드르 기호의 (3)의 유일성에 $(-1)^m \in \{1, -1\}$을 넣은 것이고, (3)은 $p$를 $4$로 나눈 나머지와 $m$의 홀짝을 잇는 계산이다.
:::

:::hint
$(-1)^m$은 $-1$, $0$, $1$ 가운데 하나이고 법 $p$로 자기 자신과 합동입니다. [[legendre-symbol|르장드르 기호]]의 (3)의 둘째 문장이 무엇을 말해 주나요?
:::

:::hint
$p = 4q + r$이고 $0 \le r \le 3$이면 $r$은 왜 $1$이나 $3$인가요? $r = 1$이면 $2m = 4q$입니다.
:::

:::proof
아래에서 "지수법칙의 ($k$)"는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)의 ($k$)이고, 짝수와 홀수는 [[even-and-odd|짝수와 홀수]]의 것이다. 그 항목에서 받아들인 사실에 의해 모든 정수는 짝수이거나 홀수이고 둘 다인 정수는 없다. (Z1), (Z3)은 [[prime-number|소수]]의 진술에서, (L1)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이다.

**(1)** 지수법칙의 (ii)에 의해 $(-1)^j(-1)^k = (-1)^{j+k}$이다. 지수법칙의 (i)에 의해 $(-1)^1 = -1$이고 $(-1)^2 = (-1)^1 \cdot (-1) = 1$이다.

$k$가 짝수이면 $k = 2t$인 정수 $t$가 있다. $t < 0$이면 (Z1)에 의해 $t \le -1$이고 $2t \le -2 < 0$이 되어 $k \ge 0$에 어긋나므로((L1)) $t \ge 0$이다. 지수법칙의 (iii)과 (iv)에 의해 $(-1)^k = (-1)^{2t} = \bigl((-1)^2\bigr)^t = 1^t = 1$이다. $k$가 홀수이면 $k = 2t + 1$인 정수 $t$가 있고, $t \le -1$이면 $k \le -1$이 되어 $k \ge 0$에 어긋나므로 $t \ge 0$이다. 그러면 첫 문장과 방금 본 것에 의해 $(-1)^k = (-1)^{2t}(-1)^1 = 1 \cdot (-1) = -1$이다.

$k$는 짝수이거나 홀수이므로 $(-1)^k$는 $1$이거나 $-1$이다. $1 \ne -1$이고 $k$가 짝수이면서 홀수일 수는 없으므로, $(-1)^k = 1$이면 $k$는 홀수가 아니어서 짝수이고, $(-1)^k = -1$이면 $k$는 짝수가 아니어서 홀수이다. 거꾸로는 앞 문단이다.

**(2)** $m$은 자연수이므로 진술 첫머리에 의해 $(-1)^m$은 [[congruence-arithmetic|합동의 계산]]의 거듭제곱과 같다. [[legendre-symbol|르장드르 기호]]의 (3)에 의해 $\left(\frac{-1}{p}\right)$는 $-1$, $0$, $1$ 가운데 법 $p$로 $(-1)^m$과 합동인 하나뿐인 수이다. (1)에 의해 $(-1)^m$은 $1$이거나 $-1$이고, 합동의 반사성에 의해 $(-1)^m \equiv (-1)^m \pmod p$이다. 따라서 $\left(\frac{-1}{p}\right) = (-1)^m$이다.

**(3)** $p$를 $4$로 나눈 나머지를 $r$이라 하자. [[residues-modulo-n|법 n에 대한 나머지]]의 (1)에 의해 $p \equiv r \pmod 4$이고 $0 \le r \le 3$이며, 그런 $r$은 하나뿐이다. [[division-theorem|나눗셈 정리]]의 뜻으로 $p = 4q + r$인 정수 $q$가 있다. $r = 0$이면 $p = 2(2q)$, $r = 2$이면 $p = 2(2q + 1)$이 되어 $p$가 짝수인데 $p$는 홀수이므로 그럴 수 없다. 따라서 $r = 1$이거나 $r = 3$이고, 나머지가 하나뿐이므로 $p \equiv 1$과 $p \equiv 3 \pmod 4$가 함께 성립하지는 않는다.

$r = 1$이면 $2m + 1 = 4q + 1$이므로 $2m = 2(2q)$이고, [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 $m = 2q$, 곧 $m$은 짝수이다. (1)과 (2)에 의해 $\left(\frac{-1}{p}\right) = 1$이다. $r = 3$이면 $2m + 1 = 4q + 3$이므로 $2m = 2(2q + 1)$이고 $m = 2q + 1$은 홀수이다. 따라서 $\left(\frac{-1}{p}\right) = -1$이다.

이제 $\left(\frac{-1}{p}\right) = 1$이면 $r = 3$일 수 없으므로($1 \ne -1$) $r = 1$, 곧 $p \equiv 1 \pmod 4$이다. $\left(\frac{-1}{p}\right) = -1$이면 같은 까닭으로 $r = 1$일 수 없으므로 $r = 3$, 곧 $p \equiv 3 \pmod 4$이다. 거꾸로는 앞 문단이다.

마지막 문장: $p \mid -1$이면 $p \mid 1$이고 [[prime-number|소수]]의 진술의 "자연수 $n$의 양의 약수 $d$는 $d \le n$"에 의해 $p \le 1$이 되어 $p \ge 3$(이차잉여의 (5))에 어긋나므로 $p \nmid -1$이다. 따라서 이차잉여의 정의에 의해 $x^2 \equiv -1$인 정수 $x$가 있는 것은 정확히 $-1$이 법 $p$의 이차잉여일 때이고, 르장드르 기호의 (1)에 의해 이것은 정확히 $\left(\frac{-1}{p}\right) = 1$일 때, 곧 $p \equiv 1 \pmod 4$일 때이다. $\blacksquare$
:::

## 예시와 반례

:::example[p = 41과 p = 43]
($41 = 2 \cdot 20 + 1 = 3 \cdot 13 + 2 = 4 \cdot 10 + 1 = 5 \cdot 8 + 1 = 6 \cdot 6 + 5$이고 $7^2 > 41$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $41$은 소수입니다.) ($43 = 2 \cdot 21 + 1 = 3 \cdot 14 + 1 = 4 \cdot 10 + 3 = 5 \cdot 8 + 3 = 6 \cdot 7 + 1$이고 $7^2 > 43$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $43$은 소수입니다.) $41 = 4 \cdot 10 + 1$이므로 (3)에 의해 $\left(\frac{-1}{41}\right) = 1$입니다. 실제로 $9^2 = 81 = 2 \cdot 41 - 1$이므로 $9^2 \equiv -1 \pmod{41}$입니다. 여기서 $m = 20$은 짝수입니다. $43 = 4 \cdot 10 + 3$이므로 $\left(\frac{-1}{43}\right) = -1$이고, $m = 21$은 홀수이며, $x^2 \equiv -1 \pmod{43}$인 정수 $x$는 없습니다.
:::

:::counterexample[p = 2에서의 −1]
($2^2 > 2$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $2$는 소수입니다.) (3)은 $p$가 홀수일 때의 이야기입니다. $p = 2$이면 $-1 = 2 \cdot (-1) + 1$은 홀수이므로 [[quadratic-residue|이차잉여]]의 (7)에 의해 법 $2$의 이차잉여이고, 실제로 $1^2 = 1 \equiv -1 \pmod 2$입니다. 그런데 $2$는 $4$로 나눈 나머지가 $2$이므로 $2 \not\equiv 1 \pmod 4$입니다. "$-1$이 이차잉여이면 $p \equiv 1 \pmod 4$"는 $p = 2$에서 성립하지 않습니다. 르장드르 기호도 $p = 2$에는 정의하지 않았습니다.
:::

## 확인 질문

:::check[$x^2 \equiv -1 \pmod{29}$인 정수 $x$를 하나 찾아라.]
($29 = 2 \cdot 14 + 1 = 3 \cdot 9 + 2 = 4 \cdot 7 + 1 = 5 \cdot 5 + 4$이고 $6^2 > 29$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $29$는 소수입니다.) $29 = 4 \cdot 7 + 1$이므로 (3)에 의해 그런 $x$가 있습니다. $12^2 = 144 = 5 \cdot 29 - 1$이므로 $x = 12$가 하나이고, $-12$와 합동인 $17$도 그렇습니다($17^2 = 289 = 10 \cdot 29 - 1$).
:::

:::check[$\left(\frac{-4}{19}\right)$을 구하라.]
($19 = 2 \cdot 9 + 1 = 3 \cdot 6 + 1 = 4 \cdot 4 + 3$이고 $5^2 > 19$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $19$는 소수입니다.) $-4 = 2^2 \cdot (-1)$이고 $19 \nmid 2$이므로 [[legendre-symbol|르장드르 기호]]의 (5)에 의해 $\left(\frac{-4}{19}\right) = \left(\frac{-1}{19}\right)$입니다. $19 = 4 \cdot 4 + 3$이므로 (3)에 의해 이 값은 $-1$입니다.
:::

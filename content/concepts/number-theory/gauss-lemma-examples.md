---
title: 가우스 보조정리의 예
title_en: Examples of Gauss's Lemma
aliases: [이차잉여에 관한 가우스 보조정리의 예, 가우스 보조정리로 르장드르 기호 계산]
kind: proposition
field: number-theory
msc: ["11A15"]
level: undergrad
summary: 이차잉여에 관한 가우스 보조정리로 법 23 에서 10 의 르장드르 기호와 법 19 에서 −3 의 르장드르 기호를 나머지를 세어 구하고, a = −1 에 쓰면 −1 의 르장드르 기호의 공식이 다시 나온다는 것을 보인다.
requires: [gauss-lemma-for-quadratic-residues, legendre-symbol, legendre-symbol-of-minus-one, legendre-symbol-examples, quadratic-residue, prime-number, divisibility, well-ordering-principle, congruence-modulo-n, congruence-is-an-equivalence-relation, residues-modulo-n, finite-set, number-of-elements-is-unique]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 4.3절 First Proof of Quadratic Reciprocity, Lemma 4.3.1 (pp.75–76)과 SAGE Example 4.3.2 (pp.76–77)
    checked: original
    note: "출처 SAGE Example 4.3.2(pp.76–77)는 가우스 보조정리의 줄인 수들을 출력하는 함수 gauss 를 만들어 (a, p) = (2, 13), (4, 13), (2, 31) 에서 (−1)^ν 와 legendre_symbol 이 같음을 보인다. 이 항목의 (1)과 (2)는 같은 발상(줄인 수를 늘어놓아 음수, 곧 m 보다 큰 나머지를 세고 기호와 맞춰 보기)을 다른 (a, p) 에서 손으로 한 것이다. 확인 질문 '제곱수 $a = 4$이면 $\\nu$가 짝수임을 법 $23$에서 확인하라.'는 출처의 gauss(4, 13) 이 제곱수 4 에서 1 을 얻는 것과 같은 발상이다. (3)은 출처 Theorem 4.1.7(p.72)이 진술하고 Proposition 4.4.5 의 증명(p.84)이 오일러 판정법으로 얻는 (−1/p) = (−1)^((p−1)/2) 와 같은 결론이다. (2)의 (−3/19) = 1 은 출처 연습문제 4.4(p.90, p ≡ 1 (mod 3) 이면 (−3/p) = 1)의 한 경우이다(19 = 3·6 + 1). 예시 '법 23에서 a = 10의 짝짓기'는 출처 Lemma 4.3.1 의 증명(p.76)이 줄인 수를 T = {ε₁·1, ε₂·2, …} 꼴로 적는 것을 법 23, a = 10 에서 늘어놓은 것이다. 확인 질문 '가우스 보조정리로 $\\left(\\frac{7}{11}\\right)$을 구하라.'의 끝에 늘어놓은 법 11 의 제곱 1, 4, 9, 5, 3 은 출처 Example 4.2.4(p.74)의 'the squares modulo 11 are {1, 3, 4, 5, 9}' 와 같은 대상이고, 결론 (7/11) = −1 은 같은 예(p.75)의 7⁵ = −1 과 같다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인((−2/p) 의 출처 주장 대조, p = 3 경계, 400 미만 소수의 전수 확인 기록). 독립 검토 없음"
added: 2026-12-01
---

:::statement
르장드르 기호 $\left(\frac{a}{p}\right)$는 [[legendre-symbol|르장드르 기호]]의 것이고, 분수가 아니라 $-1$, $0$, $1$ 가운데 하나인 정수이다. 홀수인 소수 $p = 2m + 1$과 $p \nmid a$인 정수 $a$에 대한 $r_k$, $N$, $\nu$는 [[gauss-lemma-for-quadratic-residues|이차잉여에 관한 가우스 보조정리]]의 진술의 것이다. $19$와 $23$은 [[prime-number|소수]]이다.

1. (법 $23$에서 $10$) $p = 23$, $a = 10$이면 $m = 11$이고 $r_1, \dots, r_{11}$은 차례로 $10, 20, 7, 17, 4, 14, 1, 11, 21, 8, 18$이다. $N = \{2, 4, 6, 9, 11\}$, $\nu = 5$이고 $\left(\frac{10}{23}\right) = -1$이다.
2. (법 $19$에서 $-3$) $p = 19$, $a = -3$이면 $m = 9$이고 $r_1, \dots, r_9$는 차례로 $16, 13, 10, 7, 4, 1, 17, 14, 11$이다. $N = \{1, 2, 3, 7, 8, 9\}$, $\nu = 6$이고 $\left(\frac{-3}{19}\right) = 1$이다. 실제로 $4^2 \equiv -3 \pmod{19}$이다.
3. ($a = -1$) 모든 홀수인 소수 $p = 2m + 1$에 대하여 $a = -1$이면 모든 $k \in \{1, \dots, m\}$에서 $r_k = p - k$이고, $N = \{1, \dots, m\}$, $\nu = m$이다. 따라서 가우스 보조정리는 $\left(\frac{-1}{p}\right) = (-1)^m$을 준다.
:::

:::english
The Legendre symbol $\left(\frac{a}{p}\right)$ is as in the entry on the Legendre symbol; it is not a fraction but an integer equal to one of $-1$, $0$, $1$. For an odd prime $p = 2m + 1$ and an integer $a$ with $p \nmid a$, the numbers $r_k$, the set $N$ and the number $\nu$ are as in the statement of Gauss's lemma on quadratic residues. The numbers $19$ and $23$ are primes.

1. ($10$ modulo $23$) If $p = 23$ and $a = 10$, then $m = 11$ and $r_1, \dots, r_{11}$ are $10, 20, 7, 17, 4, 14, 1, 11, 21, 8, 18$ in order. We have $N = \{2, 4, 6, 9, 11\}$, $\nu = 5$, and $\left(\frac{10}{23}\right) = -1$.
2. ($-3$ modulo $19$) If $p = 19$ and $a = -3$, then $m = 9$ and $r_1, \dots, r_9$ are $16, 13, 10, 7, 4, 1, 17, 14, 11$ in order. We have $N = \{1, 2, 3, 7, 8, 9\}$, $\nu = 6$, and $\left(\frac{-3}{19}\right) = 1$. Indeed $4^2 \equiv -3 \pmod{19}$.
3. ($a = -1$) For every odd prime $p = 2m + 1$, if $a = -1$ then $r_k = p - k$ for every $k \in \{1, \dots, m\}$, $N = \{1, \dots, m\}$, and $\nu = m$. Hence Gauss's lemma gives $\left(\frac{-1}{p}\right) = (-1)^m$.
:::

## 직관

[[gauss-lemma-for-quadratic-residues|이차잉여에 관한 가우스 보조정리]]로 기호를 구하는 일은 나머지를 늘어놓고 $m$보다 큰 것에 표시하는 일입니다. (1)과 (2)는 그 표를 두 번 만듭니다. $a$가 음수여도 나머지는 $0$ 이상 $p - 1$ 이하이므로 셈은 같습니다.

(3)은 이 셈이 이미 아는 결과와 맞는지 보는 것입니다. $a = -1$이면 $-k$의 나머지는 $p - k$이고, $k \le m$이면 이것은 언제나 $m$보다 큽니다. 그래서 $m$개가 모두 표시되고 $\nu = m$입니다. 이것은 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (2)와 같은 공식입니다.

## 증명

:::proof
아래에서 정수와 부등식에 관하여 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7)을 인용한다. 합동의 계산은 정수의 계산과 [[congruence-modulo-n|합동]]의 정의로 확인하고, 반사성·대칭성·추이성은 [[congruence-is-an-equivalence-relation|합동은 동치관계]]의 것이다. 나머지 $r_k$를 정할 때는 각 수가 $0$ 이상 $p - 1$ 이하이고 $ka$와 합동임을 보인 뒤 [[residues-modulo-n|법 n에 대한 나머지]]의 (1)의 유일성을 쓴다.

**소수.** $19 = 2 \cdot 9 + 1 = 3 \cdot 6 + 1 = 4 \cdot 4 + 3$이고 $5^2 > 19$이다. $23 = 2 \cdot 11 + 1 = 3 \cdot 7 + 2 = 4 \cdot 5 + 3$이고 $5^2 > 23$이다. [[quadratic-residue|이차잉여]]의 (8)의 (i)에 의해 $2, 3, 4$는 두 수를 나누지 않고, (8)의 (ii)에 의해 두 수는 소수이다. 두 수는 홀수이고 $19 = 2 \cdot 9 + 1$, $23 = 2 \cdot 11 + 1$이므로 이차잉여의 (5)의 $m$은 차례로 $9$와 $11$이다. 또 $19 \mid -3$이면 $19 \mid 3$이고, $23 \mid 10$이면 소수의 진술의 "자연수 $n$의 양의 약수 $d$는 $d \le n$"에 의해 $23 \le 10$이 되며, 같은 까닭으로 $19 \le 3$이 되어 어긋나므로 $19 \nmid -3$, $23 \nmid 10$이다.

**(1)** $k = 1, \dots, 11$의 $10k$는 $10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110$이고
$$
\begin{aligned}
&30 = 23 + 7,\ 40 = 23 + 17, \\
&50 = 46 + 4,\ 60 = 46 + 14, \\
&70 = 69 + 1,\ 80 = 69 + 11, \\
&90 = 69 + 21,\ 100 = 92 + 8, \\
&110 = 92 + 18
\end{aligned}
$$
이다. 따라서 $r_1, \dots, r_{11}$은 진술의 열이다. 이 가운데 $11$보다 큰 것은 $r_2 = 20$, $r_4 = 17$, $r_6 = 14$, $r_9 = 21$, $r_{11} = 18$이고 나머지 여섯은 $11$ 이하이므로 $N = \{2, 4, 6, 9, 11\}$이다. $N$을 $1, 2, 3, 4, 5$와 차례로 짝지으면 전단사이므로 [[finite-set|유한집합]]의 정의와 [[number-of-elements-is-unique|원소의 개수]]에 의해 $\nu = 5$이다. 가우스 보조정리의 (4)와 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (1)에 의해 $\left(\frac{10}{23}\right) = (-1)^5 = -1$이다. 이것은 [[legendre-symbol-examples|르장드르 기호의 예]]의 (1)의 목록에 $10$이 없다는 것과 맞는다.

**(2)** $k = 1, \dots, 9$의 $-3k$는 $-3, -6, \dots, -27$이고, $-3k + 19$($k = 1, \dots, 6$)는 $16, 13, 10, 7, 4, 1$, $-3k + 38$($k = 7, 8, 9$)은 $17, 14, 11$이다. 이 수들은 $0$ 이상 $18$ 이하이고 $-3k$와 법 $19$로 합동이므로 $r_1, \dots, r_9$는 진술의 열이다. $9$보다 큰 것은 $r_1, r_2, r_3, r_7, r_8, r_9$이고 $r_4 = 7$, $r_5 = 4$, $r_6 = 1$은 $9$ 이하이므로 $N = \{1, 2, 3, 7, 8, 9\}$이고, (1)과 같이 $\nu = 6$이다. 가우스 보조정리의 (4)와 −1의 르장드르 기호의 (1)에 의해 $\left(\frac{-3}{19}\right) = (-1)^6 = 1$이다. 또 $4^2 = 16$이고 $16 - (-3) = 19$이므로 $4^2 \equiv -3 \pmod{19}$이다.

**(3)** $p$가 홀수인 소수이면 $p \nmid -1$이다($p \mid -1$이면 $p \mid 1$이고 소수의 진술의 "자연수 $n$의 양의 약수 $d$는 $d \le n$"에 의해 $p \le 1$인데 이차잉여의 (5)에 의해 $p \ge 3$이다). $k \in \{1, \dots, m\}$이라 하자. $(-k) - (p - k) = -p = p \cdot (-1)$이므로 $-k \equiv p - k \pmod p$이다. 이차잉여의 (5)에 의해 $k \le m < p$이므로 (Z7)에 의해 $p - k \ge p - m = m + 1 \ge 1$이고, $k \ge 1$이므로 $p - k \le p - 1$이다. 따라서 나머지의 (1)의 유일성에 의해 $r_k = p - k$이고, $p - k \ge m + 1 > m$이다. 곧 모든 $k \in \{1, \dots, m\}$이 $N$에 들어 $N = \{1, \dots, m\}$이고, 유한집합의 (F2)에 의해 $\nu = m$이다. 가우스 보조정리의 (4)에 의해 $\left(\frac{-1}{p}\right) = (-1)^m$이다. 이것은 −1의 르장드르 기호의 (2)와 같다. $\blacksquare$
:::

## 예시와 반례

:::example[법 23에서 a = 10의 짝짓기]
(1)의 나머지에 가우스 보조정리의 (3)의 $u_k$를 붙이면, $11$보다 큰 나머지 $20, 17, 14, 21, 18$은 $23$에서 빼어 $3, 6, 9, 2, 5$가 되고 나머지 여섯 $10, 7, 4, 1, 11, 8$은 그대로입니다. 그래서 $u_1, \dots, u_{11}$은 $10, 3, 7, 6, 4, 9, 1, 11, 2, 8, 5$이고 $1$부터 $11$까지를 한 번씩 지납니다. 부호가 $-1$인 자리가 다섯이므로 부호의 곱은 $-1$입니다.
:::

:::counterexample[법 7에서 k를 6까지 센 개수]
($7 = 2 \cdot 3 + 1$이고 $3^2 > 7$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $7$은 소수입니다.) 가우스 보조정리는 $k$를 $1$부터 $m$까지만 씁니다. $p = 7$, $a = 1$에서 $k$를 $1$부터 $p - 1 = 6$까지 모두 쓰면 나머지는 $1, 2, 3, 4, 5, 6$이고 $m = 3$보다 큰 것은 $4, 5, 6$의 세 개이므로 $(-1)^3 = -1$이 나옵니다. 그런데 [[legendre-symbol|르장드르 기호]]의 (5)에 의해 $\left(\frac{1}{7}\right) = 1$입니다. $k$를 $m$까지만 쓰면 나머지는 $1, 2, 3$이고 $\nu = 0$이어서 맞습니다.
:::

## 확인 질문

:::check[가우스 보조정리로 $\left(\frac{7}{11}\right)$을 구하라.]
($11 = 2 \cdot 5 + 1 = 3 \cdot 3 + 2$이고 $4^2 > 11$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $11$은 소수입니다.) $m = 5$이고 $7, 14, 21, 28, 35$를 $11$로 나눈 나머지는 $7, 3, 10, 6, 2$입니다. $5$보다 큰 것은 $7, 10, 6$의 세 개이므로 $\nu = 3$이고 $\left(\frac{7}{11}\right) = -1$입니다. 실제로 $1^2, \dots, 5^2$을 $11$로 나눈 나머지는 $1, 4, 9, 5, 3$이어서 $7$이 없습니다.
:::

:::check[제곱수 $a = 4$이면 $\nu$가 짝수임을 법 $23$에서 확인하라.]
$m = 11$이고 $4, 8, \dots, 44$를 $23$으로 나눈 나머지는 $4, 8, 12, 16, 20, 1, 5, 9, 13, 17, 21$입니다. $11$보다 큰 것은 $12, 16, 20, 13, 17, 21$의 여섯 개이므로 $\nu = 6$은 짝수이고 $(-1)^6 = 1$입니다. $23 \nmid 2$이므로 [[legendre-symbol|르장드르 기호]]의 (5)에 의해 $\left(\frac{4}{23}\right) = \left(\frac{2^2}{23}\right) = 1$이고, 가우스 보조정리의 (4)와 맞습니다.
:::

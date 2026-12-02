---
written_by: Claude
status: reviewed
sources:
  - ref: stein-elementary-number-theory
    loc: "4.6절, 연습문제 4.1 (p.89) — 문제 '법 131에서 −70의 기호를 두 길로'와 같은 종류의 계산(르장드르 기호를 손으로 계산한다)"
  - ref: stein-elementary-number-theory
    loc: "1.3절, 연습문제 1.3 (p.19) — 문제 '3으로 나눈 나머지가 1인 소수'와 같은 종류의 물음(정해진 꼴의 소수가 끝없이 많음을 보인다. 출처는 6x − 1 꼴의 소수를 묻는다)"
  - ref: stein-elementary-number-theory
    loc: "4.6절, 연습문제 4.10 (p.91) — 문제 '3으로 나눈 나머지가 1인 소수'가 쓰는 식 n² + n + 1 과 같은 식(출처는 이 식의 양의 약수가 6k − 1 꼴이 아님을 보이게 한다)"
added: 2026-12-01
---

:::exercise[법 131에서 −70의 기호를 두 길로]
1. $131$이 소수임을 확인하라.
2. $-70$을 $-1$, $2$, $5$, $7$의 곱으로 쪼개어 $\left(\frac{-70}{131}\right)$과 $\left(\frac{70}{131}\right)$을 구하라.
3. $-70 \equiv 61 \pmod{131}$이고 $61$이 소수임을 써서, 쪼개지 않고 한 번 뒤집는 길로 $\left(\frac{-70}{131}\right)$을 다시 구하라.
4. $42^2 \equiv -70 \pmod{131}$임을 확인하라. $x^2 \equiv 70 \pmod{131}$인 정수 $x$가 있는가?
:::

:::solution
르장드르 기호는 [[legendre-symbol|르장드르 기호]]의 것이고 분수가 아니라 정수이다. "기호의 ($k$)"는 그 항목의 ($k$)이다.

**1.**
$$
\begin{aligned}
131 &= 2 \cdot 65 + 1 = 3 \cdot 43 + 2 \\
&= 4 \cdot 32 + 3 = 5 \cdot 26 + 1 \\
&= 6 \cdot 21 + 5 = 7 \cdot 18 + 5 \\
&= 8 \cdot 16 + 3 = 9 \cdot 14 + 5 \\
&= 10 \cdot 13 + 1 = 11 \cdot 11 + 10
\end{aligned}
$$
이고 $12^2 = 144 > 131$이므로, [[quadratic-residue|이차잉여]]의 (8)의 (i)에 의해 $2, \dots, 11$은 $131$을 나누지 않고, (8)의 (ii)($n = 131$, $k = 11$)에 의해 $131$은 소수이다.

**2.** $-70 = (-1) \cdot 2 \cdot 5 \cdot 7$이므로 기호의 (4)를 세 번 쓰면
$$
\begin{aligned}
\left(\frac{-70}{131}\right) &= \left(\frac{-1}{131}\right)\left(\frac{2}{131}\right) \\
&\qquad \cdot \left(\frac{5}{131}\right)\left(\frac{7}{131}\right)
\end{aligned}
$$
이다. 네 기호를 차례로 구한다. 아래의 합동은 [[congruence-modulo-n|합동]]의 정의로 확인한다.

- $131 = 4 \cdot 32 + 3$이므로 $131 \equiv 3 \pmod 4$이고, [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)에 의해 $\left(\frac{-1}{131}\right) = -1$이다.
- $131 = 8 \cdot 16 + 3$이므로 $131 \equiv 3 \pmod 8$이고, [[legendre-symbol-of-two|2의 르장드르 기호]]의 (3)에 의해 $\left(\frac{2}{131}\right) = -1$이다.
- $131 \ne 5$이고 $131 = 5 \cdot 26 + 1$이므로 $131 \equiv 1 \pmod 5$이고, [[legendre-symbol-of-three-and-five|3, 5, −3의 르장드르 기호]]의 (2)에 의해 $\left(\frac{5}{131}\right) = 1$이다.
- $7$은 소수이다($7 = 2 \cdot 3 + 1$, $3^2 > 7$이므로 이차잉여의 (8)). $7 = 4 \cdot 1 + 3$이고 $131 \equiv 3 \pmod 4$이므로 [[quadratic-reciprocity|이차 상호법칙]]의 (3)에 의해 $\left(\frac{7}{131}\right) = -\left(\frac{131}{7}\right)$이다. $131 = 7 \cdot 18 + 5$이므로 기호의 (2)에 의해 $\left(\frac{131}{7}\right) = \left(\frac{5}{7}\right)$이다. $7 \ne 5$이고 $7 = 5 \cdot 1 + 2$이므로 $7 \equiv 2 \pmod 5$이고, 3, 5, −3의 르장드르 기호의 (2)에 의해 $\left(\frac{5}{7}\right) = -1$이다. 따라서 $\left(\frac{7}{131}\right) = -(-1) = 1$이다.

그러므로 $\left(\frac{-70}{131}\right) = (-1)(-1) \cdot 1 \cdot 1 = 1$이다. 또 $70 = 2 \cdot 5 \cdot 7$이므로 같은 방법으로 $\left(\frac{70}{131}\right) = (-1) \cdot 1 \cdot 1 = -1$이다.

**3.** $-70 - 61 = -131 = 131 \cdot (-1)$이므로 $-70 \equiv 61 \pmod{131}$이고, 기호의 (2)에 의해 $\left(\frac{-70}{131}\right) = \left(\frac{61}{131}\right)$이다. $61 = 2 \cdot 30 + 1 = 3 \cdot 20 + 1 = 4 \cdot 15 + 1 = 5 \cdot 12 + 1 = 6 \cdot 10 + 1 = 7 \cdot 8 + 5$이고 $8^2 = 64 > 61$이므로 이차잉여의 (8)에 의해 $61$은 소수이다. $61 = 4 \cdot 15 + 1$이므로 $61 \equiv 1 \pmod 4$이고, 이차 상호법칙의 (3)에 의해 $\left(\frac{61}{131}\right) = \left(\frac{131}{61}\right)$이다. $131 = 2 \cdot 61 + 9$이므로 기호의 (2)에 의해 이것은 $\left(\frac{9}{61}\right) = \left(\frac{3^2}{61}\right)$이고, $61 \nmid 3$이므로($61 \mid 3$이면 [[prime-number|소수]]의 진술에 의해 $61 \le 3$) 기호의 (5)에 의해 $1$이다. 2와 같은 값이다.

**4.** $42^2 = 1764$이고 $1764 - (-70) = 1834 = 131 \cdot 14$이므로 $42^2 \equiv -70 \pmod{131}$이다. 이것은 2와 3의 $\left(\frac{-70}{131}\right) = 1$과 맞는다. 한편 $\left(\frac{70}{131}\right) = -1$이므로 기호의 (1)에 의해 $70$은 법 $131$의 이차비잉여이고, 이차잉여의 정의에 의해 $x^2 \equiv 70 \pmod{131}$인 정수 $x$는 없다.
:::

:::exercise[소인수분해 없이 구하는 143과 257의 기호]
$143 = 11 \cdot 13$은 소수가 아니다.

1. [[jacobi-reciprocity|야코비 기호의 상호법칙]]과 [[jacobi-symbol|야코비 기호]]의 성질만으로, 윗수를 소인수분해하지 않고 $\left(\frac{143}{257}\right)$을 구하라. 상호법칙을 쓰는 단계마다 두 수의 최대공약수가 $1$임을 보여라.
2. $257$이 소수임을 확인하라. 그다음 $143 = 11 \cdot 13$으로 쪼개어 르장드르 기호로 $\left(\frac{143}{257}\right)$을 다시 구해 1과 맞춰 보라.
3. $143$이 법 $257$의 이차잉여임을 보이고, $20^2 \equiv 143 \pmod{257}$으로 확인하라.
:::

:::solution
기호 $\left(\frac{a}{n}\right)$은 [[jacobi-symbol|야코비 기호]]이고 분수가 아니라 정수이다. "야코비 기호의 ($k$)"와 "상호법칙의 ($k$)"는 [[jacobi-symbol|야코비 기호]]와 [[jacobi-reciprocity|야코비 기호의 상호법칙]]의 ($k$)이다. 아래의 합동은 [[congruence-modulo-n|합동]]의 정의로 확인한다.

**최대공약수.** 둘 다 $0$은 아닌 정수 $x$, $y$와 정수 $t$에 대하여 [[gcd-subtract-multiple|한 수에서 다른 수의 배수를 빼도 최대공약수는 같다]]에 의해 $\gcd(x, y) = \gcd(x, y - xt)$이고, [[greatest-common-divisor|최대공약수]]의 (ii)에 의해 $\gcd(x, y) = \gcd(y, x)$이다. 또 정수 $x$에 대하여 $\gcd(x, 1)$은 최대공약수의 (i)에 의해 $1$ 이상이고 $1$을 나누므로 $1$의 양의 약수이며, [[prime-number|소수]]의 진술의 "자연수 $n$의 양의 약수 $d$는 $1 \le d \le n$"에 의해 $\gcd(x, 1) = 1$이다. 이것으로 $\gcd(143, 257) = \gcd(143, 114) = \gcd(114, 143) = \gcd(114, 29) = \gcd(29, 114) = \gcd(29, 27) = \gcd(27, 29) = \gcd(27, 2) = \gcd(2, 27) = \gcd(2, 1) = 1$이다($257 - 143 = 114$, $143 - 114 = 29$, $114 - 3 \cdot 29 = 27$, $29 - 27 = 2$, $27 - 13 \cdot 2 = 1$). 같은 방법으로 $\gcd(57, 143) = \gcd(57, 29) = \gcd(29, 57) = \gcd(29, 28) = \gcd(28, 29) = \gcd(28, 1) = 1$이고 $\gcd(7, 29) = \gcd(7, 1) = 1$이다($143 - 2 \cdot 57 = 29$, $57 - 29 = 28$, $29 - 28 = 1$, $29 - 4 \cdot 7 = 1$). 앞의 줄에서 $\gcd(29, 57) = 1$도 나왔다.

**1.** 아래의 $143, 257, 57, 29, 7$은 모두 홀수인 자연수이다.

- $257 = 4 \cdot 64 + 1$이므로 $257 \equiv 1 \pmod 4$이고, $\gcd(143, 257) = 1$이므로 상호법칙의 (5)에 의해 $\left(\frac{143}{257}\right) = \left(\frac{257}{143}\right)$이다.
- $257 = 143 + 114$이므로 $257 \equiv 114 \pmod{143}$이고, 야코비 기호의 (5)의 (i), (ii)와 $114 = 2 \cdot 57$에 의해 $\left(\frac{257}{143}\right) = \left(\frac{114}{143}\right) = \left(\frac{2}{143}\right)\left(\frac{57}{143}\right)$이다.
- $143 = 8 \cdot 17 + 7$이고 $7 - (-1) = 8$이므로 $143 \equiv -1 \pmod 8$이며, 상호법칙의 (4)에 의해 $\left(\frac{2}{143}\right) = 1$이다.
- $57 = 4 \cdot 14 + 1$이고 $\gcd(57, 143) = 1$이므로 상호법칙의 (5)에 의해 $\left(\frac{57}{143}\right) = \left(\frac{143}{57}\right)$이고, $143 = 2 \cdot 57 + 29$이므로 야코비 기호의 (5)의 (i)에 의해 이것은 $\left(\frac{29}{57}\right)$이다.
- $29 = 4 \cdot 7 + 1$이고 $\gcd(29, 57) = 1$이므로 $\left(\frac{29}{57}\right) = \left(\frac{57}{29}\right)$이고, $57 = 29 + 28$이므로 이것은 $\left(\frac{28}{29}\right)$이다.
- $29 = 8 \cdot 3 + 5$이고 $5 - (-3) = 8$이므로 $29 \equiv -3 \pmod 8$이며, 상호법칙의 (4)에 의해 $\left(\frac{2}{29}\right) = -1 \ne 0$이다. $28 = 2^2 \cdot 7$이므로 야코비 기호의 (5)의 (iv)에 의해 $\left(\frac{28}{29}\right) = \left(\frac{7}{29}\right)$이다.
- $29 \equiv 1 \pmod 4$이고 $\gcd(7, 29) = 1$이므로 $\left(\frac{7}{29}\right) = \left(\frac{29}{7}\right)$이고, $29 = 4 \cdot 7 + 1$이므로 야코비 기호의 (5)의 (i), (iv)에 의해 이것은 $\left(\frac{1}{7}\right) = 1$이다.

모두 모으면 $\left(\frac{143}{257}\right) = 1 \cdot 1 = 1$이다. 중간의 $143$, $57$은 소수가 아니지만 상호법칙의 (5)는 홀수인 자연수에 대한 것이므로 그대로 쓸 수 있다.

**2.**
$$
\begin{aligned}
257 &= 2 \cdot 128 + 1 = 3 \cdot 85 + 2 \\
&= 4 \cdot 64 + 1 = 5 \cdot 51 + 2 \\
&= 6 \cdot 42 + 5 = 7 \cdot 36 + 5 \\
&= 8 \cdot 32 + 1 = 9 \cdot 28 + 5 \\
&= 10 \cdot 25 + 7 = 11 \cdot 23 + 4 \\
&= 12 \cdot 21 + 5 = 13 \cdot 19 + 10 \\
&= 14 \cdot 18 + 5 = 15 \cdot 17 + 2 \\
&= 16 \cdot 16 + 1
\end{aligned}
$$
이고 $17^2 = 289 > 257$이므로, [[quadratic-residue|이차잉여]]의 (8)에 의해 $257$은 소수이다. $257$은 홀수인 소수이므로 야코비 기호의 (2)에 의해 1의 값은 르장드르 기호 $\left(\frac{143}{257}\right)$과 같다.

쪼개는 길로 계산한다. "기호의 ($k$)"는 [[legendre-symbol|르장드르 기호]]의 ($k$)이다. $11$과 $13$은 소수이다($11 = 2 \cdot 5 + 1 = 3 \cdot 3 + 2$, $4^2 > 11$; $13 = 2 \cdot 6 + 1 = 3 \cdot 4 + 1$, $4^2 > 13$; 이차잉여의 (8)). 기호의 (4)에 의해 $\left(\frac{143}{257}\right) = \left(\frac{11}{257}\right)\left(\frac{13}{257}\right)$이다.

- $257 \equiv 1 \pmod 4$이므로 [[quadratic-reciprocity|이차 상호법칙]]의 (3)에 의해 $\left(\frac{11}{257}\right) = \left(\frac{257}{11}\right)$이고, $257 = 11 \cdot 23 + 4$이므로 기호의 (2)와 (5)($11 \nmid 2$)에 의해 이것은 $\left(\frac{2^2}{11}\right) = 1$이다.
- 같은 까닭으로 $\left(\frac{13}{257}\right) = \left(\frac{257}{13}\right)$이고, $257 = 13 \cdot 19 + 10$이므로 기호의 (2)와 (4)에 의해 이것은 $\left(\frac{10}{13}\right) = \left(\frac{2}{13}\right)\left(\frac{5}{13}\right)$이다. $13 = 8 \cdot 1 + 5$이므로 [[legendre-symbol-of-two|2의 르장드르 기호]]의 (3)에 의해 $\left(\frac{2}{13}\right) = -1$이고, $13 = 5 \cdot 2 + 3$이므로 [[legendre-symbol-of-three-and-five|3, 5, −3의 르장드르 기호]]의 (2)에 의해 $\left(\frac{5}{13}\right) = -1$이다. 따라서 $\left(\frac{13}{257}\right) = (-1)(-1) = 1$이다.

그러므로 $\left(\frac{143}{257}\right) = 1 \cdot 1 = 1$이고 1과 같다. ($11 \nmid 2$는 $11 \mid 2$이면 [[prime-number|소수]]의 진술에 의해 $11 \le 2$가 되기 때문이다.)

**3.** 2에 의해 $\left(\frac{143}{257}\right) = 1$인 르장드르 기호이므로, 기호의 (1)에 의해 $143$은 법 $257$의 이차잉여이다. 확인하면 $20^2 = 400$이고 $400 - 143 = 257$이므로 $20^2 \equiv 143 \pmod{257}$이다.
:::

:::exercise[−3의 야코비 기호]
$n$이 $3 \nmid n$인 홀수인 자연수라 하자. 기호는 [[jacobi-symbol|야코비 기호]]의 것이다.

1. $\left(\frac{-3}{n}\right) = \left(\frac{n}{3}\right)$임을 보여라.
2. $\left(\frac{-3}{n}\right) = 1$인 것은 정확히 $n \equiv 1 \pmod 3$일 때임을 보여라.
3. $n = 35$에서 야코비 기호의 정의로 $\left(\frac{-3}{35}\right)$을 계산해 1과 맞춰 보라.
:::

:::solution
"야코비 기호의 ($k$)"와 "상호법칙의 ($k$)"는 [[jacobi-symbol|야코비 기호]]와 [[jacobi-reciprocity|야코비 기호의 상호법칙]]의 ($k$)이다. 정수 $(-1)^t$($t \ge 0$)는 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 진술의 것이다.

**준비.** $3$은 소수이다([[legendre-symbol-of-three-and-five|3, 5, −3의 르장드르 기호]]의 (4)). $\gcd(3, n)$은 $3$의 양의 약수이므로 $1$이거나 $3$이고, $3$이면 $3 \mid n$이 되어 가정에 어긋나므로 $\gcd(3, n) = 1$이다. 야코비 기호의 (2)에 의해 $\left(\frac{n}{3}\right)$은 르장드르 기호이고, $3 \nmid n$이므로 [[legendre-symbol|르장드르 기호]]의 (1)에 의해 $1$이거나 $-1$이다. 따라서 $\left(\frac{n}{3}\right)\left(\frac{n}{3}\right) = 1$이다.

**1.** 상호법칙의 (1)에 의해 $n = 2k + 1$인 정수 $k \ge 0$이 있고, $3 = 2 \cdot 1 + 1$이다. 상호법칙의 (5)를 $a = 3$($j = 1$)과 $n$에 쓰면 $\gcd(3, n) = 1$이므로 $\left(\frac{3}{n}\right)\left(\frac{n}{3}\right) = (-1)^{k}$이다. 양변에 $\left(\frac{n}{3}\right)$을 곱하면 준비에 의해 $\left(\frac{3}{n}\right) = (-1)^k \left(\frac{n}{3}\right)$이다. 상호법칙의 (3)에 의해 $\left(\frac{-1}{n}\right) = (-1)^k$이고, 야코비 기호의 (5)의 (ii)에 의해
$$
\begin{aligned}
\left(\frac{-3}{n}\right) &= \left(\frac{-1}{n}\right)\left(\frac{3}{n}\right) \\
&= (-1)^k (-1)^k \left(\frac{n}{3}\right)
\end{aligned}
$$
이다. −1의 르장드르 기호의 (1)에 의해 $(-1)^k(-1)^k = (-1)^{2k}$이고 $2k$는 짝수이므로 이것은 $1$이다. 따라서 $\left(\frac{-3}{n}\right) = \left(\frac{n}{3}\right)$이다.

**2.** $3 \nmid n$이므로 $n$을 $3$으로 나눈 나머지 $r$은 $1$이나 $2$이다([[residues-modulo-n|법 n에 대한 나머지]]의 (1). $r = 0$이면 $n \equiv 0$이 되어 $3 \mid n$이다). 나머지의 (2)에 의해 $n \equiv 1 \pmod 3$과 $n \equiv 2 \pmod 3$ 가운데 정확히 하나가 성립한다. 르장드르 기호의 (2)와 3, 5, −3의 르장드르 기호의 (4)에 의해, $n \equiv 1$이면 $\left(\frac{n}{3}\right) = \left(\frac{1}{3}\right) = 1$이고 $n \equiv 2$이면 $\left(\frac{n}{3}\right) = \left(\frac{2}{3}\right) = -1$이다. 1과 $1 \ne -1$에 의해 결론이 나온다.

**3.** $35 = 5 \cdot 7$이고 $5$, $7$은 소수이며($5 = 2 \cdot 2 + 1$, $3^2 > 5$; $7 = 2 \cdot 3 + 1$, $3^2 > 7$; [[quadratic-residue|이차잉여]]의 (8)) 열 $5, 7$은 작은 것부터 늘어놓인 소수의 열이다. 야코비 기호의 정의에 의해 $\left(\frac{-3}{35}\right) = \left(\frac{-3}{5}\right)\left(\frac{-3}{7}\right)$이다. $-3 \equiv 2 \pmod 5$이므로 르장드르 기호의 (2)와 3, 5, −3의 르장드르 기호의 (4)에 의해 $\left(\frac{-3}{5}\right) = \left(\frac{2}{5}\right) = -1$이다. $-3 \equiv 4 = 2^2 \pmod 7$이고 $7 \nmid 2$이므로 르장드르 기호의 (2), (5)에 의해 $\left(\frac{-3}{7}\right) = 1$이다. 따라서 $\left(\frac{-3}{35}\right) = -1$이다. 한편 $35 = 3 \cdot 11 + 2$이므로 $35 \equiv 2 \pmod 3$이고 $\left(\frac{35}{3}\right) = -1$이어서 1과 맞는다.
:::

:::exercise[x² + y² = pz²의 정수해]
1. $p$가 $p \equiv 3 \pmod 4$인 소수이고 정수 $x$, $y$, $z$가 $x^2 + y^2 = pz^2$을 만족하면 $x = y = z = 0$임을 보여라.
2. $p = 2$와 $p = 5$이면 $x^2 + y^2 = pz^2$에 $0$이 아닌 정수 $z$를 갖는 해가 있음을 보여라.
:::

:::solution
아래에서 정수와 부등식에 관하여 [[prime-number|소수]]의 (Z1)–(Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7), (L1)을 인용하고, 정수의 계산 법칙은 정렬 원리의 진술에서 받아들인 것을 쓴다. 정수의 제곱 $t^2 = t \cdot t$는 [[congruence-arithmetic|합동의 계산]]의 진술의 것이다.

**작은 사실.** 정수 $t$에 대하여 $t^2 \ge 0$이고, $t \ne 0$이면 $t^2 \ge 1$이다. (Z5)에 의해 $t > 0$, $t = 0$, $t < 0$ 가운데 하나가 성립한다. $t > 0$이면 (Z1)에 의해 $t \ge 1$이고 (Z3)에 의해 $t \cdot t \ge 1 \cdot t = t \ge 1$이다. $t < 0$이면 (Z7)에 의해 $-t > 0$이므로 같은 방법으로 $t^2 = (-t)(-t) \ge 1$이다. $t = 0$이면 $t^2 = 0$이다. 따라서 세 정수 $x$, $y$, $z$ 가운데 $0$이 아닌 것이 있으면 (Z7)에 의해 $x^2 + y^2 + z^2 \ge 1$이고, 모두 $0$이면 $x^2 + y^2 + z^2 = 0$이다.

**1.** 자연수의 집합
$$
\begin{aligned}
S = \{&s \in \mathbb{N} : s = x^2 + y^2 + z^2, \\
&x^2 + y^2 = pz^2 \text{인 정수 } x, y, z \\
&\text{가 있다}\}
\end{aligned}
$$
를 생각한다. 작은 사실에 의해, $S = \emptyset$이면 $x^2 + y^2 = pz^2$의 해에서 $x^2 + y^2 + z^2$은 자연수가 아니므로 $1$ 이상이 아니고, 따라서 $x = y = z = 0$이다. 그러므로 $S = \emptyset$임을 보이면 된다.

[[proof-by-contradiction|귀류법]]으로 $S \ne \emptyset$이라 하자. 정렬 원리의 (2)에 의해 $S$는 최소 원소 $s$를 갖고, $s = x^2 + y^2 + z^2$, $x^2 + y^2 = pz^2$인 정수 $x$, $y$, $z$가 있다. $p \mid pz^2 = x^2 + y^2$이므로 [[sum-of-two-squares-obstruction|두 제곱수의 합과 4k + 3 꼴의 소수]]의 (1)에 의해 $p \mid x$이고 $p \mid y$이다. $x = px'$, $y = py'$인 정수 $x'$, $y'$을 잡으면 $p \cdot \bigl(p(x'^2 + y'^2)\bigr) = x^2 + y^2 = p \cdot z^2$이고, $p \ne 0$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 $z \cdot z = p(x'^2 + y'^2)$이다. 따라서 $p \mid z \cdot z$이고 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \mid z$이다. $z = pz'$인 정수 $z'$을 잡으면 $p \cdot (pz'^2) = p(x'^2 + y'^2)$이고, 다시 소거 법칙에 의해
$$
x'^2 + y'^2 = pz'^2
$$
이다. $s' = x'^2 + y'^2 + z'^2$으로 두면 $s = p^2 s'$이다. 작은 사실에 의해 $s' = 0$이거나 $s' \ge 1$인데, $s' = 0$이면 $s = 0$이 되어 $s \ge 1$에 어긋나므로 $s' \ge 1$이고 $s' \in S$이다. 한편 $p \ge 2$이므로 (Z3)에 의해 $p^2 = p \cdot p \ge 2p \ge 4$이고 $s = p^2 s' \ge 4s' = s' + 3s'$이며, $3s' > 0$이므로 (Z7)에 의해 $s > s'$이다. 이것은 $s$가 $S$의 최소 원소라는 것과 (L1)에 의해 함께 성립할 수 없다. 따라서 $S = \emptyset$이다.

**2.** $1^2 + 1^2 = 2 = 2 \cdot 1^2$이고 $1^2 + 2^2 = 5 = 5 \cdot 1^2$이다. $2 = 4 \cdot 0 + 2$, $5 = 4 \cdot 1 + 1$은 $4$로 나눈 나머지가 $3$이 아니므로 1의 가정을 만족하지 않는다. 1의 증명에서 가정 $p \equiv 3 \pmod 4$는 $p \mid x^2 + y^2$에서 $p \mid x$, $p \mid y$를 얻는 단계에 쓰였고, $p = 5$이면 $5 \mid 1^2 + 2^2$이지만 $5 \nmid 1$이다.
:::

:::exercise[3으로 나눈 나머지가 1인 소수]
$k$가 자연수이고 $p_1, \dots, p_k$가 소수라 하자. $p_1, \dots, p_k$ 어느 것과도 다르고 $q \equiv 1 \pmod 3$인 소수 $q$가 있음을 보여라.
:::

:::solution
아래에서 정수와 부등식에 관하여 [[prime-number|소수]]의 (Z1)–(Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z7), (L1)을 인용한다.

**작은 사실.** (가) 정수 $\ell$이 $\ell \mid a$, $\ell \mid b$를 만족하면 $\ell \mid a - b$이다. $a = \ell c$, $b = \ell e$이면 $a - b = \ell(c - e)$이기 때문이다. (나) 소수 $\ell$이 $\ell \mid 1$이면 소수의 진술의 "자연수 $n$의 양의 약수 $d$는 $d \le n$"에 의해 $\ell \le 1$인데, (Z1)에 의해 $\ell \ge 2$이므로 (L1)에 어긋난다. 곧 소수는 $1$을 나누지 않는다.

$P = p_1 p_2 \cdots p_k$([[finite-product|유한 곱]])로 두고 $n = 3P$, $N = n^2 + n + 1$이라 하자. (Z1)에 의해 모든 소수는 $2$ 이상이므로 유한 곱의 (P5)에 의해 $P$는 양의 정수이고, (Z3)에 의해 $n \ge 3$, $n^2 = n \cdot n \ge 3n \ge 9$이므로 $N \ge 13$, 특히 $N \ge 2$이다. [[prime-factorization-exists|소인수분해의 존재]]에 의해 소수 $\ell_1, \dots, \ell_s$가 있어 $N = \ell_1 \cdots \ell_s$이고, 유한 곱의 (P4)에 의해 $q = \ell_1$은 $N$을 나누는 소수이다.

[[prime-divisors-of-quadratic-values|이차식의 값의 소인수]]의 (2)에 의해 $q = 3$이거나 $q \equiv 1 \pmod 3$이다. $N = n(n + 1) + 1 = 3\bigl(P(n + 1)\bigr) + 1$이므로, $3 \mid N$이면 $3 \mid 3P(n + 1)$과 (가)에 의해 $3 \mid 1$이 되어 (나)에 어긋난다. 따라서 $q \ne 3$이고 $q \equiv 1 \pmod 3$이다.

$q = p_i$인 $i$가 있다고 하자. 유한 곱의 (P4)에 의해 $p_i \mid P$이므로 $P = qv$인 정수 $v$가 있고, $n^2 + n = n(n + 1) = q\bigl(3v(n + 1)\bigr)$이므로 $q \mid n^2 + n$이다. $q \mid N$이므로 (가)에 의해 $q \mid N - (n^2 + n) = 1$이 되어 (나)에 어긋난다. 따라서 모든 $i \in \{1, \dots, k\}$에 대하여 $q \ne p_i$이다.

예를 들어 $k = 1$, $p_1 = 2$이면 $n = 6$, $N = 43$이고, $43$은 소수이며($43 = 2 \cdot 21 + 1 = 3 \cdot 14 + 1 = 4 \cdot 10 + 3 = 5 \cdot 8 + 3 = 6 \cdot 7 + 1$, $7^2 > 43$이므로 [[quadratic-residue|이차잉여]]의 (8)) $43 = 3 \cdot 14 + 1$이다.
:::

:::exercise[x² + x − 1의 법 p 해의 개수]
소수 $p$에 대하여
$$
\begin{aligned}
M_p = \{&x \in \mathbb{Z} : 0 \le x \le p - 1 \text{이고} \\
&x^2 + x - 1 \equiv 0 \pmod p\}
\end{aligned}
$$
라 하자.

1. $|M_p|$는 $p = 5$이면 $1$이고, $p \equiv 1$이거나 $p \equiv 4 \pmod 5$이면 $2$이며, $p \equiv 2$이거나 $p \equiv 3 \pmod 5$이면 $0$임을 보여라. $p = 2$도 빼지 않는다.
2. $p = 11$과 $p = 19$에서 $M_p$를 구하라.
:::

:::solution
아래의 합동은 [[congruence-modulo-n|합동]]의 정의로 확인한다. 르장드르 기호는 [[legendre-symbol|르장드르 기호]]의 것이다.

**1.** *$p = 2$.* $2 = 5 \cdot 0 + 2$이므로 $2 \equiv 2 \pmod 5$이고, $|M_2| = 0$을 보이면 된다. 정수 $x$가 짝수이면 $x = 2s$이고 $x(x + 1) = 2\bigl(s(x + 1)\bigr)$, 홀수이면 $x = 2s + 1$이고 $x(x + 1) = 2\bigl(x(s + 1)\bigr)$이므로, 어느 경우든 $x^2 + x = x(x + 1) = 2u$인 정수 $u$가 있고 $x^2 + x - 1 = 2(u - 1) + 1$은 홀수이다([[even-and-odd|짝수와 홀수]]). $x^2 + x - 1 \equiv 0 \pmod 2$이면 $x^2 + x - 1$이 짝수가 되어 짝수와 홀수 항목에서 받아들인 사실에 어긋나므로 $M_2 = \emptyset$이다.

*$p$가 홀수일 때.* [[quadratic-congruences-modulo-p|법 p의 이차 합동식]]을 $a = 1$, $b = 1$, $c = -1$에 쓴다. $p \nmid 1$이고($p \mid 1$이면 [[prime-number|소수]]의 진술에 의해 $p \le 1$) $D = 1^2 - 4 \cdot 1 \cdot (-1) = 5$이며, 그 항목의 $M$이 $M_p$이므로 (2)에 의해 $|M_p| = 1 + \left(\frac{5}{p}\right)$이다.

- $p = 5$이면 $5 \mid 5$이므로 르장드르 기호의 (1)에 의해 $\left(\frac{5}{5}\right) = 0$이고 $|M_5| = 1$이다.
- $p \ne 5$이면 [[legendre-symbol-of-three-and-five|3, 5, −3의 르장드르 기호]]의 (2)에 의해 $p$는 법 $5$로 $1, 2, 3, 4$ 가운데 정확히 하나와 합동이고, $p \equiv 1$이거나 $p \equiv 4$이면 $\left(\frac{5}{p}\right) = 1$이어서 $|M_p| = 2$, $p \equiv 2$이거나 $p \equiv 3$이면 $\left(\frac{5}{p}\right) = -1$이어서 $|M_p| = 0$이다.

**2.** $11 = 2 \cdot 5 + 1 = 3 \cdot 3 + 2$이고 $4^2 > 11$, $19 = 2 \cdot 9 + 1 = 3 \cdot 6 + 1 = 4 \cdot 4 + 3$이고 $5^2 > 19$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 두 수는 소수이다. $11 = 5 \cdot 2 + 1$이므로 $11 \equiv 1 \pmod 5$이고, 1에 의해 $|M_{11}| = 2$이다. $3^2 + 3 - 1 = 11 = 11 \cdot 1$이고 $7^2 + 7 - 1 = 55 = 11 \cdot 5$이므로 $3, 7 \in M_{11}$이고, $3 \ne 7$이므로 $M_{11} = \{3, 7\}$이다. $19 = 5 \cdot 3 + 4$이므로 $19 \equiv 4 \pmod 5$이고 $|M_{19}| = 2$이다. $4^2 + 4 - 1 = 19$이고 $14^2 + 14 - 1 = 209 = 19 \cdot 11$이므로 $M_{19} = \{4, 14\}$이다.

($M_p$가 원소를 $2$개 갖고 서로 다른 두 원소를 품으면 그 둘뿐이다. $\{3, 7\} \subseteq M_{11}$이고 $\{3, 7\}$이 원소를 $2$개 가지므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\{3, 7\} = M_{11}$이다. $M_{19}$도 같다.)
:::

:::exercise[법 33에서 2의 16제곱과 야코비 기호]
$n = 33 = 2 \cdot 16 + 1$이라 하자. 기호는 [[jacobi-symbol|야코비 기호]]의 것이다.

1. $\left(\frac{2}{33}\right) = 1$임을 두 가지로 보여라. 하나는 [[jacobi-reciprocity|야코비 기호의 상호법칙]]의 (4)로, 다른 하나는 야코비 기호의 정의로 한다.
2. $2^{16} \equiv 31 \pmod{33}$임을 보이고, $2^{16}$은 법 $33$으로 $1$과도 $-1$과도 합동이 아님을 보여라.
3. [[legendre-symbol|르장드르 기호]]의 (3)은 홀수인 소수 $p = 2m + 1$에서 $\left(\frac{a}{p}\right) \equiv a^m \pmod p$라고 말한다. 이것을 야코비 기호로 옮긴 "홀수인 자연수 $n = 2k + 1$과 $\gcd(a, n) = 1$인 $a$에서 $\left(\frac{a}{n}\right) \equiv a^k \pmod n$"이 성립하지 않는 예를 들어라.
:::

:::solution
아래의 합동은 [[congruence-modulo-n|합동]]의 정의로 확인한다. "지수법칙의 ($k$)"는 [[laws-of-exponents-for-integers|정수의 지수법칙]]의 ($k$)이다.

**1.** $33 = 8 \cdot 4 + 1$이므로 $33 \equiv 1 \pmod 8$이고, 야코비 기호의 상호법칙의 (4)에 의해 $\left(\frac{2}{33}\right) = 1$이다.

정의로 계산한다. $33 = 3 \cdot 11$이고 $3$, $11$은 소수이며($2^2 > 3$; $11 = 2 \cdot 5 + 1 = 3 \cdot 3 + 2$, $4^2 > 11$; [[quadratic-residue|이차잉여]]의 (8)) 열 $3, 11$은 작은 것부터 늘어놓인 소수의 열이므로 $\left(\frac{2}{33}\right) = \left(\frac{2}{3}\right)\left(\frac{2}{11}\right)$이다. $3 = 8 \cdot 0 + 3$, $11 = 8 \cdot 1 + 3$이므로 [[legendre-symbol-of-two|2의 르장드르 기호]]의 (3)에 의해 두 기호는 모두 $-1$이고, $\left(\frac{2}{33}\right) = (-1)(-1) = 1$이다.

**2.** 지수법칙의 (1)로 차례로 계산하면 $2^5 = 32$이고 $32 - (-1) = 33$이므로 $2^5 \equiv -1 \pmod{33}$이다. 지수법칙의 (6)을 $m = 5$, $c = -1$, $k = 2$에 쓰면 $2^{10} \equiv (-1)^2 = 1 \pmod{33}$이다. 지수법칙의 (2)에 의해 $2^{16} = 2^{10} \cdot 2^5 \cdot 2^1$이고, [[congruence-arithmetic|합동의 계산]]의 (3)에 의해
$$
\begin{aligned}
2^{16} &\equiv 1 \cdot (-1) \cdot 2 \\
&= -2 \pmod{33}
\end{aligned}
$$
이다. $-2 - 31 = -33 = 33 \cdot (-1)$이므로 $-2 \equiv 31$이고, 합동의 추이성([[congruence-is-an-equivalence-relation|합동은 동치관계]])에 의해 $2^{16} \equiv 31 \pmod{33}$이다.

$31$, $1$, $32$는 $0$ 이상 $32$ 이하이므로 [[residues-modulo-n|법 n에 대한 나머지]]의 (1)에 의해 차례로 $2^{16}$, $1$, $-1$을 $33$으로 나눈 나머지이다($-1 - 32 = -33$). 세 나머지 가운데 $31$은 $1$과도 $32$와도 다르므로, 나머지의 (2)에 의해 $2^{16} \not\equiv 1$이고 $2^{16} \not\equiv -1 \pmod{33}$이다.

**3.** $n = 33 = 2 \cdot 16 + 1$($k = 16$), $a = 2$가 그런 예이다. $\gcd(2, 33)$은 $2$의 양의 약수이므로 $1$이거나 $2$이고, $33 = 2 \cdot 16 + 1$이므로 이차잉여의 (8)의 (i)에 의해 $2 \nmid 33$이어서 $\gcd(2, 33) = 1$이다. 1에 의해 $\left(\frac{2}{33}\right) = 1$이지만, 2에 의해 $2^{16} \not\equiv 1 \pmod{33}$이다. 르장드르 기호의 (3)은 법이 소수일 때의 이야기이다.
:::

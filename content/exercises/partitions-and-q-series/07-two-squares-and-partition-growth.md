---
written_by: Claude
status: reviewed
sources:
  - ref: nathanson-erdos-partitions
    loc: "Theorem 4, pp. 13–14 — 문제 '항이 서로 다른 분할의 개수의 상한'과 같은 수를 다룬다(출처는 로그가 π√(n/3) 과 같은 크기라는 것을, 모든 항이 홀수인 분할의 개수로 바꾸어 Theorem 3 에서 얻는다)"
added: 2026-12-29
---

:::exercise[1105를 두 제곱수의 합으로 쓰기]
$r_2(n)$은 $a^2 + b^2 = n$인 정수의 순서쌍 $(a, b)$의 개수이다. $1105 = 5 \cdot 13 \cdot 17$이다.

1. $r_2(1105)$, $r_2(2210)$, $r_2(3315)$를 구하여라.
2. $a \ge b \ge 0$인 정수로 $1105 = a^2 + b^2$으로 쓰는 방법을 모두 구하여라.
:::

:::solution
[[jacobi-two-square-theorem|야코비의 두 제곱수 정리]]의 $d_1$, $d_3$을 쓴다.

**1.** $1105$의 양의 약수는 $5$, $13$, $17$ 가운데 몇 개를 골라 곱한 $8$개의 수이다. 세 수가 모두 $4$로 나누어 $1$이 남으므로 약수도 모두 그렇다. 따라서 $d_1(1105) = 8$, $d_3(1105) = 0$이고 야코비의 두 제곱수 정리의 (2)에 의해 $r_2(1105) = 32$이다. $2210 = 2 \cdot 1105$이므로 그 정리의 (4)의 (ii)에 의해 $r_2(2210) = 32$이다. $3315 = 3 \cdot 1105$이고 $1105 \equiv 1 \pmod 4$이므로 $3315 \equiv 3 \pmod 4$이다. 그 정리의 (4)의 (iii)에 의해 $r_2(3315) = 0$이다.

**2.** 다음 네 등식은 계산으로 확인된다.
$$
\begin{aligned}
33^2 + 4^2 &= 1089 + 16, \\
32^2 + 9^2 &= 1024 + 81, \\
31^2 + 12^2 &= 961 + 144, \\
24^2 + 23^2 &= 576 + 529
\end{aligned}
$$
오른쪽은 모두 $1105$이다. $a > b > 0$이고 $a^2 + b^2 = 1105$이면 순서와 부호를 바꾼 $(\pm a, \pm b)$, $(\pm b, \pm a)$의 여덟 쌍이 서로 다르고 모두 $r_2(1105)$에 들어간다. 위의 네 가지에서 나오는 쌍은 $4 \cdot 8 = 32 = r_2(1105)$개이므로 다른 쌍은 없다. 따라서 방법은 위의 네 가지뿐이다.
:::

:::exercise[원판 안의 정수점 세기]
$N$이 $0$ 이상인 정수라 하자.

1. $a^2 + b^2 \le N$인 정수의 순서쌍 $(a, b)$의 개수가
   $$
   \begin{aligned}
   1 + 4 \sum_{j=0}^{N} \Bigl( &\left\lfloor \frac{N}{4j+1} \right\rfloor \\
   &- \left\lfloor \frac{N}{4j+3} \right\rfloor \Bigr)
   \end{aligned}
   $$
   임을 보여라.
2. $N = 10$일 때 1의 수를 구하고, 직접 세어 확인하여라.
:::

:::solution
**1.** 구하는 개수는 $\sum_{n=0}^{N} r_2(n)$이고 $r_2(0) = 1$이다. [[jacobi-two-square-theorem|야코비의 두 제곱수 정리]]의 (2)에 의해
$$
\begin{aligned}
&\sum_{n=0}^{N} r_2(n) \\
&\quad = 1 + 4 \sum_{n=1}^{N} \bigl( d_1(n) - d_3(n) \bigr)
\end{aligned}
$$
이다. $\sum_{n=1}^{N} d_1(n)$은 $1 \le n \le N$이고 $d$가 $n$의 양의 약수이며 $4$로 나누어 $1$이 남는 쌍 $(n, d)$의 개수이다. $d$를 정하면 $n$은 $N$ 이하인 $d$의 양의 배수이고, 그 개수는 $\left\lfloor \frac{N}{d} \right\rfloor$이다($dm \le N$인 자연수 $m$을 세는 것이므로 [[floor-function|바닥 함수]]의 (1)의 (i)에서 나온다). $d > N$이면 이 수는 $0$이다. $d = 4j + 1$이고 $j > N$이면 $d > N$이므로
$$
\sum_{n=1}^{N} d_1(n) = \sum_{j=0}^{N} \left\lfloor \frac{N}{4j+1} \right\rfloor
$$
이다. $d_3$에서도 $d = 4j + 3$으로 두면 같다. 두 식을 빼면 결론이다. $N = 0$이면 $j = 0$인 항이 $0$이어서 값은 $1$이다.

**2.** $4j + 1$과 $4j + 3$ 가운데 $10$ 이하인 것은 $1, 5, 9$와 $3, 7$이다. 따라서 합은
$$
10 + 2 + 1 - 3 - 1 = 9
$$
이고 개수는 $1 + 36 = 37$이다.

직접 세면, $a$를 정했을 때 $b^2 \le 10 - a^2$인 $b$의 개수는 $a = 0$이면 $7$, $a = \pm 1$이면 $7$, $a = \pm 2$이면 $5$, $a = \pm 3$이면 $3$이다. 합은 $7 + 14 + 10 + 6 = 37$이다.
:::

:::exercise[두 삼각수의 합으로 쓰는 방법]
$0$ 이상인 정수 $x$에 대하여 $t_x = \frac{x(x+1)}{2}$라 하고, $0$ 이상인 정수 $n$에 대하여 $t_x + t_y = n$인 $0$ 이상인 정수의 순서쌍 $(x, y)$의 개수를 $s(n)$이라 하자.

1. $r_2(8n + 2) = 4s(n)$임을 보여라.
2. [[jacobi-two-square-theorem|야코비의 두 제곱수 정리]]의 $d_1$, $d_3$에 대하여 $s(n) = d_1(4n + 1) - d_3(4n + 1)$임을 보여라.
3. $s(5)$와 $s(16)$을 구하여라.
:::

:::solution
**1.** $a^2 + b^2 = 8n + 2$인 정수 $a, b$를 생각한다. $a$와 $b$의 홀짝이 다르면 $a^2 + b^2$은 홀수이고, 둘 다 짝수이면 $4$의 배수이다. $8n + 2$는 짝수이고 $4$의 배수가 아니므로 둘 다 홀수이다. 따라서 $|a| = 2x + 1$, $|b| = 2y + 1$인 $0$ 이상인 정수 $x, y$가 있다. $(2x + 1)^2 = 8t_x + 1$이므로
$$
\begin{aligned}
&(2x + 1)^2 + (2y + 1)^2 \\
&\quad = 8(t_x + t_y) + 2
\end{aligned}
$$
이고, 이것이 $8n + 2$인 것은 정확히 $t_x + t_y = n$일 때이다. $(x, y)$마다 부호를 고르는 네 가지로 $(a, b)$가 네 개씩 나온다($2x + 1$과 $2y + 1$은 $0$이 아니다). 그러므로 $r_2(8n + 2) = 4s(n)$이다.

**2.** 야코비의 두 제곱수 정리의 (4)의 (ii)와 (2)에 의해
$$
\begin{aligned}
4s(n) &= r_2\bigl( 2(4n + 1) \bigr) = r_2(4n + 1) \\
&= 4 \bigl( d_1(4n + 1) - d_3(4n + 1) \bigr)
\end{aligned}
$$
이다. $4$로 나누면 된다.

**3.** $n = 5$이면 $4n + 1 = 21$이고 약수 $1, 3, 7, 21$ 가운데 $4$로 나누어 $1$이 남는 것은 $1$과 $21$, $3$이 남는 것은 $3$과 $7$이다. 따라서 $s(5) = 0$이다. 실제로 $5$ 이하인 삼각수 $0, 1, 3$ 가운데 두 수의 합이 $5$인 것은 없다. $n = 16$이면 $4n + 1 = 65$이고 약수 $1, 5, 13, 65$는 모두 $4$로 나누어 $1$이 남으므로 $s(16) = 4$이다. $16 = 15 + 1 = 10 + 6$에서 순서를 바꾼 것까지 네 가지이다.
:::

:::exercise[오각수 정리로 무한곱의 값 어림하기]
$A = \prod_{n=1}^{\infty} \left( 1 - \frac{1}{3^n} \right)$이라 하자.

1. 다음을 보여라.
   $$
   \left| A - \frac{1225}{2187} \right| \le \frac{3}{2} \cdot \frac{1}{3^{12}}
   $$
2. $0.5601 < A < 0.5602$임을 보여라.
3. $1.785 < \sum_{n=0}^{\infty} \operatorname{pt}(n)\, 3^{-n} < 1.786$임을 보여라.
:::

:::solution
**1.** $x = \frac{1}{3}$, $E = (q; q)_{\infty}$라 하자. [[values-of-formal-infinite-products|형식적 무한곱의 값]]의 (4)에서 $c = 1$, $j = k = 1$로 두면 $\operatorname{val}_x(E) = A$이다. 한편 값의 정의에 의해 $E$의 $n$차 계수를 $c_n$이라 하면 $A = \sum_{n=0}^{\infty} c_n 3^{-n}$이고 이 급수는 절대수렴한다. [[euler-pentagonal-number-theorem|오일러의 오각수 정리]]의 (2)와 [[generalized-pentagonal-numbers|오각수]]의 (3)에 의해 $n \le 11$에서 $0$이 아닌 $c_n$은 $c_0 = 1$, $c_1 = c_2 = -1$, $c_5 = c_7 = 1$뿐이다. $3^7 = 2187$이므로 이 다섯 항의 합은
$$
\begin{aligned}
&1 - \frac{1}{3} - \frac{1}{9} + \frac{1}{243} + \frac{1}{2187} \\
&\quad = \frac{2187 - 729 - 243 + 9 + 1}{2187} \\
&\quad = \frac{1225}{2187}
\end{aligned}
$$
이다. 모든 $n$에서 $|c_n| \le 1$이므로 나머지 항의 합의 절댓값은 [[geometric-series|등비급수]]의 합 $\sum_{n=12}^{\infty} 3^{-n} = \frac{3^{-12}}{1 - \frac{1}{3}} = \frac{3}{2} \cdot 3^{-12}$ 이하이다.

**2.** $3^{12} = 531441$이므로 1의 오른쪽은 $0.000003$보다 작다. 또 $\frac{1225}{2187}$은 $0.56012$보다 크고 $0.56013$보다 작다($2187 \cdot 0.56012 = 1224.98\ldots$, $2187 \cdot 0.56013 = 1225.004\ldots$). 따라서 $0.560117 < A < 0.560133$이고 결론이 나온다.

**3.** 형식적 무한곱의 값의 (5)에 의해 문제의 급수의 합은 $\frac{1}{A}$이다. 2에 의해 $\frac{1}{0.5602} < \frac{1}{A} < \frac{1}{0.5601}$이다. $1.785 \cdot 0.5602 = 0.999957 < 1$이고 $1.786 \cdot 0.5601 = 1.0003386 > 1$이므로 $1.785 < \frac{1}{A} < 1.786$이다.
:::

:::exercise[제곱수의 급수와 부호를 바꾼 급수의 곱]
$\mathbb{Z}[[{q}]]$에서 $P = \sum_{n \in \mathbb{Z}} q^{n^2}$이라 하자.

1. $P \cdot P(-q) = P(-q^2)^2$임을 보여라.
2. 1의 계수를 비교하여, $0$ 이상인 모든 정수 $n$에서 $r_2(2n) = r_2(n)$임을 다시 증명하여라.
3. $z$가 상반평면의 점이면 $\mathbf{\Theta}(z)\, \mathbf{\Theta}(z + 1) = \mathbf{\Theta}(2z + 1)^2$임을 보여라.
:::

:::solution
**1.** [[gauss-square-and-triangular-identities|가우스의 제곱수와 삼각수 등식]]의 (2)에 의해 $P = (q^2; q^2)_{\infty} (-q; q^2)_{\infty}^2$이다. $q$에 $-q$를 넣으면 [[q-shifted-factorial|q-포흐하머 기호]]의 (6)에 의해 $P(-q) = (q^2; q^2)_{\infty} (q; q^2)_{\infty}^2$이다. q-포흐하머 기호의 (5)에서 $a = q$, $m = 2$로 두면 $(q; q^2)_{\infty} (-q; q^2)_{\infty} = (q^2; q^4)_{\infty}$이므로
$$
P \cdot P(-q) = (q^2; q^2)_{\infty}^2\, (q^2; q^4)_{\infty}^2
$$
이다.

한편 가우스의 제곱수와 삼각수 등식의 (1)과 (4)에 의해 $P(-q) = \frac{(q; q)_{\infty}}{(-q; q)_{\infty}}$이고, q-포흐하머 기호의 (5)에 의해 $\frac{1}{(-q; q)_{\infty}} = (q; q^2)_{\infty}$이므로 $P(-q) = (q; q)_{\infty} (q; q^2)_{\infty}$이다. 양변의 $q$에 $q^2$을 넣으면, [[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 (4)와 q-포흐하머 기호의 (6)에 의해 $P(-q^2) = (q^2; q^2)_{\infty} (q^2; q^4)_{\infty}$이다. 제곱하면 위의 식의 오른쪽이다.

**2.** $P(-q) = \sum_{b \in \mathbb{Z}} (-1)^b q^{b^2}$이다($(-1)^{b^2} = (-1)^b$). [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (5)의 (iii)에 의해 1의 왼쪽은 $(-1)^b q^{a^2 + b^2}$의 $(a, b) \in \mathbb{Z} \times \mathbb{Z}$에 걸친 합이다. 오른쪽의 $P(-q^2)^2$은 같은 까닭으로 $(-1)^{a+b} q^{2(a^2 + b^2)}$의 합이고, $a + b$와 $a^2 + b^2$의 홀짝이 같으므로 그 $2n$차 계수는 $(-1)^n r_2(n)$이다. 따라서 $2n$차 계수를 비교하면
$$
\sum_{\substack{(a, b) \in \mathbb{Z} \times \mathbb{Z} \\ a^2 + b^2 = 2n}} (-1)^b = (-1)^n r_2(n)
$$
이다.

$a^2 + b^2 = 2n$이면 $a$와 $b$의 홀짝이 같다. 둘 다 홀수이면 $a^2 + b^2$을 $4$로 나눈 나머지가 $2$이고, 둘 다 짝수이면 $a^2 + b^2$은 $4$의 배수이다. 그러므로 $n$이 홀수이면 왼쪽의 모든 항에서 $b$가 홀수여서 왼쪽은 $-r_2(2n)$이고, 오른쪽은 $-r_2(n)$이다. $n$이 짝수이면 모든 항에서 $b$가 짝수여서 왼쪽은 $r_2(2n)$이고, 오른쪽은 $r_2(n)$이다. 두 경우 모두 $r_2(2n) = r_2(n)$이다.

**3.** $\mathsf{r} = \exp(\pi i z)$라 하면 $0 < |\mathsf{r}| < 1$이다([[theta-function-on-upper-half-plane|상반평면의 세타 함수]]의 (1)). $P$의 $n$차 계수는 $x^2 = n$인 정수 $x$의 개수 $r_1(n)$이고 $P(-q)$의 $n$차 계수는 $(-1)^n r_1(n)$이다. 상반평면의 세타 함수의 (6)에서 $s = 1$로 두면 이 두 계수로 만든 급수는 $\mathsf{r}$에서 절대수렴하고
$$
\begin{aligned}
\operatorname{val}_{\mathsf{r}}(P) &= \mathbf{\Theta}(z), \\
\operatorname{val}_{\mathsf{r}}\bigl( P(-q) \bigr) &= \mathbf{\Theta}(z + 1)
\end{aligned}
$$
이다. $2z$도 상반평면의 점이고 $\exp(\pi i \cdot 2z) = \mathsf{r}^2$이므로, 둘째 식을 $2z$에서 쓰면 $\mathbf{\Theta}(2z + 1) = \sum_{n=0}^{\infty} (-1)^n r_1(n)\, \mathsf{r}^{2n}$이다. $P(-q^2)$의 $2n$차 계수는 $(-1)^n r_1(n)$이고 홀수 차수의 계수는 $0$이므로 이 수는 $\operatorname{val}_{\mathsf{r}}\bigl( P(-q^2) \bigr)$이다. [[values-of-formal-infinite-products|형식적 무한곱의 값]]의 (1)에 의해 곱의 값은 값의 곱이므로, 1의 양변의 $\mathsf{r}$에서의 값을 비교하면 결론이다.
:::

:::exercise[항이 서로 다른 분할의 개수의 상한]
$0$ 이상인 정수 $n$에 대하여 항이 서로 다른 $n$의 분할의 개수를 $s(n)$이라 하자. $L(t)$는 [[growth-of-partition-generating-function|분할의 생성함수의 크기]]의 것이다.

1. $t > 0$이고 $n \ge 0$이면 $s(n) \le \exp\bigl( tn + L(t) - L(2t) \bigr)$임을 보여라.
2. $n \ge 4$이면 다음이 성립함을 보여라.
   $$
   \ln s(n) \le \pi \sqrt{\frac{n}{3}} + \frac{5}{2} + \sqrt{\frac{\sqrt{3n}}{\pi}}
   $$
3. $\lim_{n \to \infty} \frac{s(n)}{\operatorname{pt}(n)} = 0$임을 보여라.
:::

:::solution
**1.** $x = \exp(-t)$라 하면 $0 < x < 1$이다. [[partition-generating-function|분할의 개수와 생성함수]]의 (3)의 (iii)과 [[q-shifted-factorial|q-포흐하머 기호]]의 (5)에 의해
$$
\sum_{n \ge 0} s(n) q^n = (-q; q)_{\infty} = \frac{(q^2; q^2)_{\infty}}{(q; q)_{\infty}}
$$
이다. 양변의 $x$에서의 값을 비교한다. [[values-of-formal-infinite-products|형식적 무한곱의 값]]의 (4), (5), (1)에 의해 $(q^2; q^2)_{\infty}$의 값은 $\prod_{k=1}^{\infty} (1 - x^{2k})$이고, $\frac{1}{(q; q)_{\infty}}$의 값은 $\sum_{m=0}^{\infty} \operatorname{pt}(m) x^m$이다. 형식적 무한곱의 값의 (5)를 $x^2 = \exp(-2t)$에서 쓰면 앞의 것은 $\sum_{m=0}^{\infty} \operatorname{pt}(m) x^{2m}$의 역수이다. 따라서 $L$의 정의에 의해
$$
\sum_{m=0}^{\infty} s(m) x^m = \exp\bigl( L(t) - L(2t) \bigr)
$$
이다. 왼쪽의 항은 모두 $0$ 이상이므로 $s(n) x^n$은 이 합 이하이다. $x^{-n} = \exp(tn)$을 곱하면 결론이다.

**2.** $t = \frac{\pi}{2\sqrt{3n}}$으로 둔다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $\pi^2 < \frac{256}{25} < 12 \le 3n$이므로 $\pi < \sqrt{3n}$이고 $0 < 2t < 1$이다. 분할의 생성함수의 크기의 (2)에 의해 $L(t) \le \frac{\pi^2}{6t}$이다. 그 항목의 (3)을 $2t$에서 쓰면 $2t L(2t) \ge \frac{\pi^2}{6} - 5t - \sqrt{2t}$이고, $2t$로 나누면
$$
L(2t) \ge \frac{\pi^2}{12t} - \frac{5}{2} - \frac{1}{\sqrt{2t}}
$$
이다. $n \ge 4$이면 $(n)$이 있으므로 $s(n) \ge 1$이고, 1에 의해
$$
\ln s(n) \le tn + \frac{\pi^2}{12t} + \frac{5}{2} + \frac{1}{\sqrt{2t}}
$$
이다. $tn = \frac{\pi\sqrt{n}}{2\sqrt{3}}$이고 $\frac{\pi^2}{12t} = \frac{\pi\sqrt{3n}}{6} = \frac{\pi\sqrt{n}}{2\sqrt{3}}$이므로 앞의 두 항의 합은 $\pi\sqrt{\frac{n}{3}}$이다. 또 $\frac{1}{2t} = \frac{\sqrt{3n}}{\pi}$이다.

**3.** $\kappa = \frac{(\sqrt{2} - 1)\pi}{2\sqrt{3}} > 0$으로 둔다. $\pi\sqrt{\frac{2}{3}} = \frac{\sqrt{2}\,\pi}{\sqrt{3}}$이므로 $\pi\sqrt{\frac{2}{3}} - \frac{\pi}{\sqrt{3}} = 2\kappa$이다. [[logarithmic-growth-of-partition-numbers|분할의 개수의 로그의 크기]]의 (2)를 $\delta = \kappa$로 쓰면, 어떤 $N$이 있어 $n \ge N$이면 $\ln \operatorname{pt}(n) \ge \bigl( \pi\sqrt{\frac{2}{3}} - \kappa \bigr) \sqrt{n}$이다. $\frac{\sqrt{3n}}{\pi} < \sqrt{n}$이므로($\sqrt{3} < \pi$), $n \ge N$이고 $n \ge 4$이면 2에 의해
$$
\ln \frac{s(n)}{\operatorname{pt}(n)} \le -\kappa\sqrt{n} + \frac{5}{2} + \sqrt{\sqrt{n}}
$$
이다. $\sqrt{\sqrt{n}} \ge \frac{4}{\kappa}$이면 $\sqrt{\sqrt{n}} \le \frac{\kappa}{4}\sqrt{n}$이고, $\sqrt{n} \ge \frac{10}{\kappa}$이면 $\frac{5}{2} \le \frac{\kappa}{4}\sqrt{n}$이다. 따라서 충분히 큰 모든 $n$에서 오른쪽은 $-\frac{\kappa}{2}\sqrt{n}$ 이하이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (2)와 (4)에 의해 $y > 0$이면 $\exp(-y) \le \frac{1}{1 + y} < \frac{1}{y}$이므로
$$
0 < \frac{s(n)}{\operatorname{pt}(n)} \le \frac{2}{\kappa\sqrt{n}}
$$
이다. 오른쪽은 $0$으로 수렴하므로 [[squeeze-lemma|조임 정리]]에 의해 결론이 나온다.
:::

:::exercise[분할의 개수의 크기와 이웃한 비]
1. $k$가 자연수이고 $\delta$가 양의 실수이면, 자연수 $N$이 있어 $N$ 이상인 모든 자연수 $n$에서 $n^k \le \operatorname{pt}(n) \le \exp(\delta n)$임을 보여라.
2. 자연수 $n$에 대하여 $n$이 홀수이면 $a_n = \operatorname{pt}(n)$, 짝수이면 $a_n = 2\operatorname{pt}(n)$이라 하자. $\frac{\ln a_n}{\sqrt{n}}$은 $\frac{\ln \operatorname{pt}(n)}{\sqrt{n}}$과 같은 극한을 갖지만 $\frac{a_{n+1}}{a_n}$은 수렴하지 않음을 보여라.
:::

:::solution
$c = \pi\sqrt{\frac{2}{3}}$으로 둔다. $\pi > 3$이고 $\sqrt{\frac{2}{3}} > \frac{2}{3}$이므로 $c > 2$이다.

**1.** *위의 부등식.* [[logarithmic-growth-of-partition-numbers|분할의 개수의 로그의 크기]]의 (1)에 의해 $\ln \operatorname{pt}(n) \le c\sqrt{n}$이다. $\sqrt{n} \ge \frac{c}{\delta}$이면 $c\sqrt{n} \le \delta n$이다.

*아래의 부등식.* 그 항목의 (2)를 양의 실수 $c - 1$에 쓰면, 충분히 큰 모든 $n$에서 $\ln \operatorname{pt}(n) \ge \sqrt{n}$이다. $u = \sqrt{\sqrt{n}}$이라 하면 $n = u^4$이고, [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln u \le u - 1 < u$이다. 따라서 $k \ln n = 4k \ln u \le 4ku$이고, $u \ge 4k$이면 이것은 $u^2 = \sqrt{n}$ 이하이다. 그러므로 충분히 큰 모든 $n$에서 $k \ln n \le \sqrt{n} \le \ln \operatorname{pt}(n)$이고 $n^k \le \operatorname{pt}(n)$이다.

두 부등식이 성립하기 시작하는 번호 가운데 큰 것을 $N$으로 잡는다.

**2.** *극한.* $0 \le \ln a_n - \ln \operatorname{pt}(n) \le \ln 2$이고 $\frac{\ln 2}{\sqrt{n}}$은 $0$으로 수렴한다. 분할의 개수의 로그의 크기의 (3)과 [[squeeze-lemma|조임 정리]]에 의해 $\frac{\ln a_n}{\sqrt{n}}$도 $c$로 수렴한다.

*이웃한 비.* $\frac{a_{n+1}}{a_n}$이 실수 $L$로 수렴한다고 하자. $n$이 홀수이면 [[elementary-bounds-for-partition-numbers|분할의 개수의 초등적인 어림]]의 (1)에 의해
$$
\frac{a_{n+1}}{a_n} = \frac{2\operatorname{pt}(n+1)}{\operatorname{pt}(n)} \ge 2
$$
이다. 그런 $n$은 얼마든지 크므로 $L \ge 2$이다. $n$과 $n + 2$는 홀짝이 같으므로
$$
\frac{\operatorname{pt}(n+2)}{\operatorname{pt}(n)} = \frac{a_{n+2}}{a_{n+1}} \cdot \frac{a_{n+1}}{a_n}
$$
이고, 오른쪽은 $L^2 \ge 4$로 수렴한다. 따라서 자연수 $M$이 있어 $n \ge M$이면 $\operatorname{pt}(n + 2) \ge 3\operatorname{pt}(n)$이다. $m$에 대한 귀납에 의해 $0$ 이상인 모든 정수 $m$에서 $\operatorname{pt}(M + 2m) \ge 3^m$이다. 한편 1에서 $\delta = \frac{1}{4}$로 두면 충분히 큰 모든 $m$에서
$$
\begin{aligned}
3^m &\le \operatorname{pt}(M + 2m) \\
&\le \exp\left( \frac{M}{4} + \frac{m}{2} \right)
\end{aligned}
$$
이고, 로그를 취하면 $m \left( \ln 3 - \frac{1}{2} \right) \le \frac{M}{4}$이다. $\ln 3 > \ln 2 > \frac{1}{2}$이므로(자연로그의 (3)과 (6)) 왼쪽은 $m$이 커지면 얼마든지 커진다. 이것은 모순이다.

곧 (3)의 극한의 값만으로는 이웃한 비가 수렴한다는 결론을 얻을 수 없다.
:::

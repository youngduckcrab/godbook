---
written_by: Claude
status: reviewed
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "A.3.4. q-binomial coefficients, Exercise A.3.4.14 (b), p. 557 — 문제 '두 q-이항급수의 곱을 두 가지로 읽기'의 등식의 양변에 (q; q)ₙ 을 곱하면 출처의 등식에서 (a, b, c) 자리에 (−ab, 1, b) 를 넣은 것이 된다(출처는 Qₙ(a, b) 를 q-이항계수로 전개하는 꼴로 진술한다)"
added: 2026-12-29
---

:::exercise[13의 두 목록과 가장 큰 항의 제한]
1. $13$의 분할 가운데 이웃한 두 항의 차가 모두 $2$ 이상인 것과, 모든 항이 $5$로 나누어 $1$이나 $4$가 남는 것을 모두 적고 개수를 비교하여라.
2. 1의 첫째 목록에서 $1$인 항이 없는 것을 고르고, 모든 항이 $5$로 나누어 $2$나 $3$이 남는 $13$의 분할을 모두 적어 개수를 비교하여라.
3. $N$이 자연수라 하자. 두 종류의 분할을 모두 가장 큰 항이 $N$ 이하인 것으로 제한하면, 두 개수가 다른 $n$이 있음을 보여라.
:::

:::solution
**1.** 이웃한 두 항의 차가 모두 $2$ 이상인 분할의 길이가 $k$이면 크기는 적어도 $1 + 3 + \cdots + (2k - 1) = k^2$이다. $13 < 16$이므로 길이는 $3$ 이하이다. 길이에 따라 적으면
$$
\begin{gathered}
(13), \\
(12, 1),\ (11, 2),\ (10, 3), \\
(9, 4),\ (8, 5), \\
(9, 3, 1),\ (8, 4, 1), \\
(7, 5, 1),\ (7, 4, 2)
\end{gathered}
$$
의 $10$개이다. 길이가 $3$인 것은, 마지막 항이 $1$이면 앞의 두 항의 합이 $12$이고 둘째 항이 $3$ 이상 $5$ 이하이며, 마지막 항이 $2$이면 앞의 두 항의 합이 $11$이고 둘째 항이 $4$이다. 마지막 항이 $3$ 이상이면 크기가 $3 + 5 + 7 = 15$ 이상이다.

$13$ 이하인 자연수 가운데 $5$로 나누어 $1$이나 $4$가 남는 것은 $1, 4, 6, 9, 11$이다. 가장 큰 항에 따라 적으면
$$
\begin{gathered}
(11, 1^2),\ (9, 4),\ (9, 1^4), \\
(6^2, 1),\ (6, 4, 1^3),\ (6, 1^7), \\
(4^3, 1),\ (4^2, 1^5),\ (4, 1^9), \\
(1^{13})
\end{gathered}
$$
의 $10$개이다. [[rogers-ramanujan-partition-theorem|로저스–라마누잔의 분할 정리]]의 (1)이 말하는 대로 두 개수가 같다.

**2.** 첫째 목록에서 $1$인 항이 없는 것은 $(13)$, $(11, 2)$, $(10, 3)$, $(9, 4)$, $(8, 5)$, $(7, 4, 2)$의 $6$개이다. $13$ 이하인 자연수 가운데 $5$로 나누어 $2$나 $3$이 남는 것은 $2, 3, 7, 8, 12, 13$이고, 이것만 항으로 갖는 $13$의 분할은
$$
\begin{gathered}
(13),\ (8, 3, 2),\ (7, 3^2), \\
(7, 2^3),\ (3^3, 2^2),\ (3, 2^5)
\end{gathered}
$$
의 $6$개이다. $12$를 쓰면 $1$이 남으므로 $12$는 나오지 않는다. 로저스–라마누잔의 분할 정리의 (2)와 맞는다.

**3.** $n = N^2 + 1$로 둔다. $(1^n)$은 모든 항이 $5$로 나누어 $1$이 남고 가장 큰 항이 $N$ 이하인 $n$의 분할이므로 둘째 종류는 적어도 하나이다. 한편 이웃한 두 항의 차가 모두 $2$ 이상이고 $\lambda_1 \le N$인 분할 $\lambda$에서는 항이 서로 다르므로 길이가 $N$ 이하이고, 따라서 $|\lambda| \le N \cdot N < n$이다. 그러므로 첫째 종류는 하나도 없다.
:::

:::exercise[길이가 짝수인 서로 다른 항의 분할]
$0$ 이상인 정수 $n$에 대하여 항이 서로 다른 $n$의 분할 가운데 길이가 짝수인 것의 개수를 $e(n)$, 홀수인 것의 개수를 $o(n)$이라 하자.

1. $\mathbb{Z}[[{q}]]$에서 다음 두 등식을 보여라.
   $$
   \begin{aligned}
   &\sum_{n \ge 0} e(n) q^n = \sum_{k \ge 0} \frac{q^{k(2k+1)}}{(q; q)_{2k}}, \\
   &2 \sum_{n \ge 0} e(n) q^n \\
   &\quad = (-q; q)_{\infty} + (q; q)_{\infty}
   \end{aligned}
   $$
2. $\omega(j) = \frac{j(3j-1)}{2}$라 하자. $n$이 [[generalized-pentagonal-numbers|오각수]]가 아니면 $e(n) = o(n)$이고, $n = \omega(j)$이면 $e(n) - o(n) = (-1)^j$임을 1에서 이끌어 내어라.
3. $n = 7$일 때 두 종류의 분할을 모두 적어라.
:::

:::solution
**1.** [[partitions-with-bounded-length|길이를 제한한 분할]]의 (4)의 (i)에 의해, 길이가 $l$이고 항이 서로 다른 $n$의 분할의 개수를 $n$차 계수로 갖는 멱급수는 $F_l = \frac{q^{l(l+1)/2}}{(q; q)_l}$이다. $F_l$의 계수는 $\frac{l(l+1)}{2}$차 미만에서 $0$이므로 족 $(F_l)_{l \ge 0}$은 합산 가능하다([[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (2)의 (i)). $n$의 분할의 길이는 $n$ 이하이므로 $n$차 계수를 비교하면, 길이가 짝수인 것만 모은 합이 첫째 등식이다. $l = 2k$이면 $\frac{l(l+1)}{2} = k(2k + 1)$이기 때문이다.

[[euler-q-exponential-identities|오일러의 두 q-급수]]의 (2)와 (3)에서 $z = 1$로 두면
$$
\begin{aligned}
\sum_{l \ge 0} F_l &= (-q; q)_{\infty} \\
\sum_{l \ge 0} (-1)^l F_l &= (q; q)_{\infty}
\end{aligned}
$$
이다. 두 식을 항별로 더하면(합산 가능한 멱급수의 족의 (5)의 (i)) $l$이 홀수인 항은 지워지고 짝수인 항은 두 배가 된다. 이것이 둘째 등식이다.

**2.** 1의 둘째 등식의 $n$차 계수를 본다. $(-q; q)_{\infty}$의 $n$차 계수는 항이 서로 다른 $n$의 분할의 개수 $e(n) + o(n)$이다([[partition-generating-function|분할의 개수와 생성함수]]의 (3)의 (iii)). 따라서
$$
\begin{aligned}
&e(n) - o(n) \\
&\quad = 2e(n) - \bigl( e(n) + o(n) \bigr) \\
&\quad = \operatorname{coef}_n\bigl( (q; q)_{\infty} \bigr)
\end{aligned}
$$
이고, [[euler-pentagonal-number-theorem|오일러의 오각수 정리]]의 (2)에 의해 이 수는 $n = \omega(j)$이면 $(-1)^j$, 그런 $j$가 없으면 $0$이다.

**3.** 길이가 짝수인 것은 $(6, 1)$, $(5, 2)$, $(4, 3)$이고 홀수인 것은 $(7)$, $(4, 2, 1)$이다. $1 + 2 + 3 + 4 > 7$이므로 길이는 $3$ 이하이다. $7 = \omega(-2)$이고 $3 - 2 = 1 = (-1)^{-2}$이다.
:::

:::exercise[서로 다른 항의 분할과 짝지은 분할의 점화식]
$\mu$의 항이 서로 다르고 $|\lambda| + |\mu| = n$인 수의 분할의 순서쌍 $(\lambda, \mu)$의 개수를 $u(n)$이라 하자($\lambda$에는 조건이 없다). $n < 0$이면 $u(n) = 0$으로 둔다.

1. $\mathbb{Z}[[{q}]]$에서 다음을 보여라.
   $$
   \sum_{n \ge 0} u(n) q^n = \sum_{m \ge 0} \frac{(-1; q)_m}{(q; q)_m}\, q^m
   $$
2. $n \ge 1$이면 다음이 성립함을 보여라. 합은 $j^2 \le n$인 자연수 $j$에 걸친 것이다.
   $$
   u(n) = 2 \sum_{j} (-1)^{j-1} u(n - j^2)
   $$
3. $u(1), \dots, u(6)$을 구하고, $n \ge 1$이면 $u(n)$이 짝수임을 보여라.
:::

:::solution
**1.** 크기가 $i$인 $\lambda$와 크기가 $n - i$이고 항이 서로 다른 $\mu$를 고르는 것이므로, $u(n)$은 [[partition-generating-function|분할의 개수와 생성함수]]의 (2)의 급수와 (3)의 (iii)의 급수의 곱의 $n$차 계수이다. 곧
$$
U = \sum_{n \ge 0} u(n) q^n = \frac{(-q; q)_{\infty}}{(q; q)_{\infty}}
$$
이다. [[q-binomial-series|q-이항급수의 합 공식]]의 (2)에서 $a = -1$, $z = 1$로 두면 오른쪽은 $\sum_{m \ge 0} \frac{(-1; q)_m}{(q; q)_m} q^m$이다.

**2.** [[gauss-square-and-triangular-identities|가우스의 제곱수와 삼각수 등식]]의 (1)에 의해 $\sum_{j \in \mathbb{Z}} (-1)^j q^{j^2} = \frac{(q; q)_{\infty}}{(-q; q)_{\infty}}$이다. 따라서
$$
U \cdot \sum_{j \in \mathbb{Z}} (-1)^j q^{j^2} = 1
$$
이다. [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (5)의 (ii)로 $U$를 합 안에 넣고 $n \ge 1$인 $n$차 계수를 비교하면 $\sum_{j} (-1)^j u(n - j^2) = 0$이다($j$는 $j^2 \le n$인 정수). $j = 0$인 항은 $u(n)$이고, $j$와 $-j$인 항은 같으므로
$$
u(n) + 2 \sum_{j} (-1)^j u(n - j^2) = 0
$$
이다(이번에는 $j$가 $j^2 \le n$인 자연수이다). 옮기면 결론이다.

**3.** $u(0) = 1$이고
$$
\begin{aligned}
u(1) &= 2u(0) = 2, \\
u(2) &= 2u(1) = 4, \\
u(3) &= 2u(2) = 8, \\
u(4) &= 2\bigl( u(3) - u(0) \bigr) = 14, \\
u(5) &= 2\bigl( u(4) - u(1) \bigr) = 24, \\
u(6) &= 2\bigl( u(5) - u(2) \bigr) = 40
\end{aligned}
$$
이다. $n \ge 1$이면 2의 오른쪽이 정수의 두 배이므로 $u(n)$은 짝수이다.
:::

:::exercise[z를 넣은 급수의 점화식]
$R$이 단위원을 갖는 가환환이고 $z \in R[[{q}]]$라 하자.
$$
F(z) = \sum_{k \ge 0} \frac{z^k q^{k^2}}{(q; q)_k}
$$
으로 둔다.

1. 오른쪽의 족이 합산 가능하고 $F(z) = F(zq) + zq\,F(zq^2)$임을 보여라.
2. $\mathbb{Z}[[{q}]]$에서 $z = 1$인 1의 등식을, 이웃한 두 항의 차가 모두 $2$ 이상인 분할에 $1$인 항이 있는지로 나누어 세어 다시 보여라.
3. $n \ge 0$인 정수라 하자. 이웃한 두 항의 차가 모두 $2$ 이상이고 모든 항이 $3$ 이상인 $n$의 분할의 개수를 $g(n)$, 모든 항이 $5$로 나누어 $1$이나 $4$가 남는 $n$의 분할의 개수를 $A(n)$, 모든 항이 $5$로 나누어 $2$나 $3$이 남는 $n$의 분할의 개수를 $B(n)$이라 하면 $g(n) = A(n + 1) - B(n + 1)$임을 보여라.
:::

:::solution
**1.** $k$번째 항은 $q^{k^2}$의 배수이므로 $k^2$차 미만의 계수가 $0$이다. 따라서 족은 합산 가능하다([[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (2)의 (i)). $z$ 자리에 $zq$를 넣으면 $k$번째 항에 $q^k$이 더 곱해지므로, 합산 가능한 멱급수의 족의 (5)의 (i)에 의해
$$
F(z) - F(zq) = \sum_{k \ge 0} \frac{z^k q^{k^2} (1 - q^k)}{(q; q)_k}
$$
이다. $k = 0$인 항은 $0$이고, $k \ge 1$이면 [[q-shifted-factorial|q-포흐하머 기호]]의 (1)에 의해 $(q; q)_k = (q; q)_{k-1} (1 - q^k)$이다. $k = l + 1$로 바꾸면 $k^2 = l^2 + 2l + 1$이므로 오른쪽은
$$
\begin{aligned}
&\sum_{l \ge 0} \frac{z^{l+1} q^{l^2 + 2l + 1}}{(q; q)_l} \\
&\quad = zq \sum_{l \ge 0} \frac{(zq^2)^l q^{l^2}}{(q; q)_l} \\
&\quad = zq\,F(zq^2)
\end{aligned}
$$
이다. 첨자를 바꾸는 것과 $zq$를 꺼내는 것은 합산 가능한 멱급수의 족의 (3)과 (5)의 (ii)이다.

**2.** 이웃한 두 항의 차가 모두 $2$ 이상인 분할을 차가 큰 분할이라 부르자. $s \ge 1$인 정수에 대하여 모든 항이 $s$ 이상인 차가 큰 분할을 크기에 따라 센 멱급수를 $G_s$라 하면, [[partitions-with-bounded-length|길이를 제한한 분할]]의 (3)에서 $e = 2$로 두고 길이 $k$에 대하여 더하여
$$
\begin{aligned}
G_s &= \sum_{k \ge 0} \frac{q^{sk + k(k-1)}}{(q; q)_k} \\
&= \sum_{k \ge 0} \frac{(q^{s-1})^k q^{k^2}}{(q; q)_k} \\
&= F(q^{s-1})
\end{aligned}
$$
을 얻는다. $s = 1, 2, 3$이면 차례로 $F(1)$, $F(q)$, $F(q^2)$이다.

차가 큰 $n$의 분할 가운데 $1$인 항이 없는 것은 모든 항이 $2$ 이상인 것이므로 $G_2$가 센다. $1$인 항이 있는 것은 마지막 항이 $1$이고 하나뿐이다. 그 항을 떼면 나머지 항은 모두 $3$ 이상이고, 거꾸로 모든 항이 $3$ 이상인 차가 큰 $n - 1$의 분할 끝에 $1$을 붙이면 차가 큰 $n$의 분할이 된다. 따라서 이런 것은 $q\,G_3$이 센다. 그러므로 $G_1 = G_2 + q\,G_3$이고, 이것이 $z = 1$인 1의 등식이다.

**3.** 2에 의해 $\sum_{n \ge 0} g(n) q^n = G_3$이고 $q\,G_3 = G_1 - G_2$이다. [[rogers-ramanujan-partition-theorem|로저스–라마누잔의 분할 정리]]의 (1)과 (2)에 의해 $G_1$과 $G_2$의 $m$차 계수는 각각 $A(m)$과 $B(m)$이다. $q\,G_3$의 $n + 1$차 계수가 $g(n)$이므로 $g(n) = A(n + 1) - B(n + 1)$이다.

예를 들어 $n = 12$이면 앞의 문제 '13의 두 목록과 가장 큰 항의 제한'에서 $10 - 6 = 4$이고, 실제로 $(12)$, $(9, 3)$, $(8, 4)$, $(7, 5)$의 네 개이다.
:::

:::exercise[하이네의 변환과 홀수인 항]
$R$이 단위원을 갖는 가환환이고 $c \in R[[{q}]]$라 하자.

1. $R[[{q}]]$에서 다음을 보여라.
   $$
   \begin{aligned}
   &\sum_{n \ge 0} \frac{q^n}{(q; q)_n\, (cq; q)_n} \\
   &\quad = \frac{1}{(q; q)_{\infty}\, (cq; q)_{\infty}} \\
   &\qquad \cdot \sum_{m \ge 0} (-1)^m c^m q^{m(m+1)/2}
   \end{aligned}
   $$
2. $c = -1$일 때 1에서 다음을 이끌어 내어라.
   $$
   \sum_{n \ge 0} \frac{q^n}{(q^2; q^2)_n} = \frac{1}{(q; q^2)_{\infty}}
   $$
3. $\mathbb{Z}[[{q}]]$에서 2의 왼쪽의 $n$번째 항이 어떤 분할을 세는지 밝혀, 2를 분할로 설명하여라.
:::

:::solution
**1.** [[heine-transformation|하이네의 변환 공식]]의 (1)에서 $a = b = 0$, $z = 1$로 둔다. $(0; q)_n = (0; q)_{\infty} = 1$이므로 왼쪽은 문제의 왼쪽이고, 오른쪽의 앞의 인수는 $\frac{1}{(cq; q)_{\infty} (q; q)_{\infty}}$이다. 뒤의 합에서 $(zq; q)_m = (q; q)_m$은 분모와 지워지고 $(azq; q)_m = 1$이며
$$
\begin{aligned}
&\prod_{i=0}^{m-1} (0 - cq^i) \\
&\quad = (-1)^m c^m q^{0 + 1 + \cdots + (m-1)} \\
&\quad = (-1)^m c^m q^{m(m-1)/2}
\end{aligned}
$$
이다. 여기에 $q^m$을 곱하면 지수가 $\frac{m(m-1)}{2} + m = \frac{m(m+1)}{2}$이 된다.

**2.** $c = -1$이면 [[q-shifted-factorial|q-포흐하머 기호]]의 (5)에 의해 $(q; q)_n (-q; q)_n = (q^2; q^2)_n$이고 $(q; q)_{\infty} (-q; q)_{\infty} = (q^2; q^2)_{\infty}$이다. $(-1)^m (-1)^m = 1$이므로 1은
$$
\begin{aligned}
&\sum_{n \ge 0} \frac{q^n}{(q^2; q^2)_n} \\
&\quad = \frac{1}{(q^2; q^2)_{\infty}} \sum_{m \ge 0} q^{m(m+1)/2}
\end{aligned}
$$
이다. [[gauss-square-and-triangular-identities|가우스의 제곱수와 삼각수 등식]]의 (3)에 의해 오른쪽의 합은 $\frac{(q^2; q^2)_{\infty}}{(q; q^2)_{\infty}}$이고, 곱하면 $\frac{1}{(q; q^2)_{\infty}}$이다.

**3.** $n$번째 항은 길이가 $n$이고 모든 항이 홀수인 분할을 크기에 따라 센다. 모든 항이 홀수인 길이 $n$인 분할 $\lambda$에 $\lambda_i = 2\mu_i + 1$($1 \le i \le n$)인 $\mu$를 대응시키면, 길이가 $n$ 이하인 분할 전체로 가는 전단사가 되고 $|\lambda| = 2|\mu| + n$이다. [[partitions-with-bounded-length|길이를 제한한 분할]]의 (1)에 의해 길이가 $n$ 이하인 분할을 센 멱급수는 $\frac{1}{(q; q)_n}$이고, 크기를 두 배로 하면 [[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]에 의해 $\frac{1}{(q^2; q^2)_n}$이 된다. 여기에 $q^n$을 곱한 것이 $n$번째 항이다.

따라서 왼쪽 전체는 모든 항이 홀수인 분할을 길이로 나누어 센 것이고, 오른쪽은 [[odd-and-distinct-parts|홀수 항의 분할과 서로 다른 항의 분할]]의 (2)에 의해 같은 분할을 한꺼번에 센 멱급수이다.
:::

:::exercise[차가 큰 분할과 랭크의 제한]
$n$을 자연수라 하고, 이웃한 두 항의 차가 모두 $2$ 이상이며 랭크가 $n - 1$ 이하인 수의 분할 전체의 집합을 $\mathcal{S}_n$이라 하자. 크기에는 조건을 두지 않는다.

1. $\mathcal{S}_n$에 속하는 분할의 길이는 $n$ 이하임을 보여라.
2. $\mathbb{Z}[q]$에서 다음을 보여라. 오른쪽은 [[finite-rogers-ramanujan-identities|로저스–라마누잔 항등식의 유한한 꼴]]의 (1)의 왼쪽이다.
   $$
   \sum_{\lambda \in \mathcal{S}_n} q^{|\lambda|} = \sum_{k=0}^{n} q^{k^2} \genfrac{[}{]}{0pt}{}{n}{k}
   $$
3. $\mathcal{S}_n$의 원소는 $2^n$개임을 보이고, $\mathcal{S}_3$의 원소를 모두 적어라.
:::

:::solution
**1.** $\lambda \in \mathcal{S}_n$의 길이를 $k$라 하자. $k = 0$이면 $k \le n$이다. $k \ge 1$이면 마지막 항이 $1$ 이상이고 이웃한 차가 $2$ 이상이므로 $\lambda_1 \ge 1 + 2(k - 1) = 2k - 1$이다. 따라서 [[rank-of-a-partition|분할의 랭크]]는 $\lambda_1 - k \ge k - 1$이고, 이것이 $n - 1$ 이하이므로 $k \le n$이다.

**2.** 길이 $k$를 정하고 센다. $k = 0$이면 빈 분할 하나이고 그 랭크는 $0 \le n - 1$이므로 $\mathcal{S}_n$에 속한다. 오른쪽의 $k = 0$인 항도 $\genfrac{[}{]}{0pt}{}{n}{0} = 1$이다([[q-binomial-coefficient|q-이항계수]]의 (2)).

$1 \le k \le n$이라 하자. [[partitions-with-bounded-length|길이를 제한한 분할]]의 (3)에서 $s = 1$, $e = 2$로 두면
$$
\lambda_i = \mu_i + 1 + 2(k - i) \quad (1 \le i \le k)
$$
가 길이 $k$ 이하인 분할 $\mu$와 길이가 $k$이고 이웃한 차가 $2$ 이상인 분할 $\lambda$ 사이의 전단사를 주고, $|\lambda| = |\mu| + k + k(k - 1) = |\mu| + k^2$이다. 랭크는 $\lambda_1 - k = \mu_1 + k - 1$이므로 랭크가 $n - 1$ 이하인 것은 정확히 $\mu_1 \le n - k$일 때이다. 곧 $\mu$는 $\operatorname{Part}(k, n - k)$의 원소이고, q-이항계수의 정의에 의해 길이가 $k$인 $\lambda \in \mathcal{S}_n$에 걸친 $q^{|\lambda|}$의 합은 $q^{k^2} \genfrac{[}{]}{0pt}{}{n}{k}$이다. 1에 의해 $k$는 $0$부터 $n$까지이므로 모두 더하면 결론이다. 특히 $\mathcal{S}_n$은 유한집합이다.

**3.** 2의 양변의 $1$에서의 값을 비교한다(q-이항계수의 (1)의 (ii)). 왼쪽은 $|\mathcal{S}_n|$이다. 오른쪽은 [[q-pascal-identities|q-파스칼 등식]]의 (3)에 의해 $\sum_{k=0}^{n} C(n, k)$이고, [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (3)에 의해 $2^n$이다.

$n = 3$이면 다음 여덟 개이다.
$$
\begin{gathered}
\emptyset,\ (1),\ (2),\ (3), \\
(3, 1),\ (4, 1),\ (4, 2),\ (5, 3, 1)
\end{gathered}
$$
길이가 $1$이면 $\lambda_1 \le 3$, 길이가 $2$이면 $\lambda_1 \le 4$, 길이가 $3$이면 $\lambda_1 \le 5$이다.
:::

:::exercise[두 q-이항급수의 곱을 두 가지로 읽기]
$R$이 단위원을 갖는 가환환이고 $a, b \in R$라 하자.

1. $0$ 이상인 모든 정수 $n$에서, $R[[{q}]]$의 등식
   $$
   \begin{aligned}
   &\frac{(ab; q)_n}{(q; q)_n} \\
   &\quad = \sum_{k=0}^{n} b^k\, \frac{(a; q)_k}{(q; q)_k} \cdot \frac{(b; q)_{n-k}}{(q; q)_{n-k}}
   \end{aligned}
   $$
   이 성립함을 보여라.
2. $n \ge 1$이면 $\mathbb{Z}[[{q}]]$에서 다음을 보여라.
   $$
   \begin{aligned}
   &\sum_{k=0}^{n} (-1)^k\, \frac{(-1; q)_k\, (-1; q)_{n-k}}{(q; q)_k\, (q; q)_{n-k}} \\
   &\quad = 0
   \end{aligned}
   $$
:::

:::solution
**1.** $m \ge 0$과 $x \in R$에 대하여 $P_m(x) = \frac{(x; q)_m}{(q; q)_m} \in R[[{q}]]$로 쓴다. 다항식환 $R[X]$는 단위원을 갖는 가환환이므로 $R[X][[{q}]]$에서 [[q-binomial-series|q-이항급수의 합 공식]]을 쓸 수 있다. $R[[{q}]]$의 원소는 계수를 상수 다항식으로 보아 $R[X][[{q}]]$의 원소로 읽는다. 그 공식의 (2)에서 $(a, z)$를 차례로 $(ab, X)$, $(b, X)$, $(a, bX)$로 두면
$$
\begin{aligned}
\sum_{m \ge 0} P_m(ab)\, X^m q^m &= \frac{(abXq; q)_{\infty}}{(Xq; q)_{\infty}}, \\
\sum_{m \ge 0} P_m(b)\, X^m q^m &= \frac{(bXq; q)_{\infty}}{(Xq; q)_{\infty}}, \\
\sum_{m \ge 0} P_m(a)\, b^m X^m q^m &= \frac{(abXq; q)_{\infty}}{(bXq; q)_{\infty}}
\end{aligned}
$$
이다. 둘째와 셋째의 오른쪽을 곱하면 첫째의 오른쪽이다. [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (5)의 (iii)에 의해
$$
\begin{aligned}
&\sum_{m \ge 0} P_m(ab)\, X^m q^m \\
&\quad = \sum_{k, l \ge 0} b^k P_k(a) P_l(b)\, X^{k+l} q^{k+l}
\end{aligned}
$$
이다. 오른쪽은 $0$ 이상인 정수의 쌍 $(k, l)$ 전체에 걸친 합이다.

$n$을 정한다. $R[X]$의 원소에 그 $n$차 계수를 대응시키는 함수 $\varphi : R[X] \to R$는 덧셈군의 준동형이다. $f \in R[[{q}]]$이면 $f X^m$의 계수를 $\varphi$로 옮긴 것은 $m = n$이면 $f$, 아니면 $0$이다. 위의 등식의 계수를 $\varphi$로 옮기면(합산 가능한 멱급수의 족의 (8)) 왼쪽에서는 $m = n$인 항만, 오른쪽에서는 $k + l = n$인 유한 개의 항만 남아
$$
\begin{aligned}
&P_n(ab)\, q^n \\
&\quad = \sum_{k=0}^{n} b^k P_k(a) P_{n-k}(b)\, q^n
\end{aligned}
$$
이다. [[formal-power-series|형식적 멱급수환]]의 (4)에 의해 $q^n f = q^n g$이면 모든 계수가 같아 $f = g$이므로 $q^n$을 지울 수 있다.

**2.** 1에서 $R = \mathbb{Z}$, $a = b = -1$로 두면 오른쪽이 문제의 합이고 왼쪽은 $\frac{(1; q)_n}{(q; q)_n}$이다. $n \ge 1$이면 $(1; q)_n$의 첫 인수가 $1 - 1 = 0$이므로 왼쪽은 $0$이다.
:::

---
written_by: Claude
status: reviewed
sources:
  - ref: gnang-zeilberger-ramanujan-congruences
    loc: "Extending Hirschhorn’s Method, p. 4 — 문제 '분할의 순서쌍과 법 5'의 합동식(출처의 p₋₂(5n+2), p₋₂(5n+3), p₋₂(5n+4) ≡ 0 (mod 5))이 증명 없이 목록에 있다. 세제곱의 나머지 부분을 쓰는 방법은 p(5n+4) is divisible by 5, pp. 1–2 의 것과 같은 발상"
added: 2026-12-29
---

:::exercise[법 3에서 만나는 두 급수]
$\mathbb{Z}[[{q}]]$에서 생각한다.

1. $(q; q)_{\infty}^3$과 $(q^3; q^3)_{\infty}$의 계수를 $15$차까지 구하고, $15$차까지의 계수가 법 $3$으로 합동임을 확인하여라.
2. [[power-series-congruences-modulo-a-prime|소수를 법으로 한 멱급수의 거듭제곱]]의 (3)을 쓰지 않고, 야코비의 세제곱 등식과 오각수 정리만으로 $(q; q)_{\infty}^3 \equiv (q^3; q^3)_{\infty} \pmod 3$임을 보여라.
:::

:::solution
$\omega(j) = \frac{j(3j-1)}{2}$는 [[generalized-pentagonal-numbers|오각수]]의 것이다.

**1.** [[jacobi-cube-identity|야코비의 세제곱 등식]]의 (2)에서 $n = 0, 1, \dots, 5$인 항의 지수는 $0, 1, 3, 6, 10, 15$이고 그 뒤의 항은 $21$차 이상이다. [[euler-pentagonal-number-theorem|오일러의 오각수 정리]]의 (3)에서 $k = 3$으로 두면 지수는 오각수 $0, 1, 2, 5, 7, \dots$의 $3$배이다. 따라서 $15$차까지 다음과 같다.
$$
\begin{aligned}
(q; q)_{\infty}^3 ={}& 1 - 3q + 5q^3 - 7q^6 \\
& + 9q^{10} - 11q^{15} + \cdots \\
(q^3; q^3)_{\infty} ={}& 1 - q^3 - q^6 + q^{15} + \cdots
\end{aligned}
$$
$1$차와 $10$차 계수 $-3$, $9$는 $3$의 배수이고 아래 줄의 같은 차수의 계수는 $0$이다. 나머지는 $5 \equiv -1$, $-7 \equiv -1$, $-11 \equiv 1 \pmod 3$이므로 모두 맞는다.

**2.** 야코비의 세제곱 등식의 (2)의 $n$번째 항 $(-1)^n (2n + 1) q^{n(n+1)/2}$을 $n$을 $3$으로 나눈 나머지에 따라 본다. $k \ge 0$은 정수이다.

- $n = 3k$: $2n + 1 = 6k + 1 \equiv 1$이고 $(-1)^{3k} = (-1)^k$이다. 지수는 $\frac{3k(3k+1)}{2}$이고, 오각수의 (1)에 의해 이것은 $3\omega(-k)$이다. 계수는 $(-1)^k$과 합동이다.
- $n = 3k + 1$: $2n + 1 = 6k + 3 \equiv 0$이므로 계수는 $3$의 배수이다.
- $n = 3k + 2$: $2n + 1 = 6k + 5 \equiv -1$이고 $(-1)^{3k+2} = (-1)^k$이므로 계수는 $(-1)^{k+1}$과 합동이다. 지수는
  $$
  \begin{aligned}
  &\frac{(3k + 2)(3k + 3)}{2} \\
  &\quad = 3 \cdot \frac{(k + 1)(3k + 2)}{2} \\
  &\quad = 3\omega(k + 1)
  \end{aligned}
  $$
  이다.

$n(n+1)/2$는 $n \ge 0$에서 순증가하므로 야코비의 세제곱 등식의 (2)에서 서로 다른 항의 지수는 다르다. 따라서 $(q; q)_{\infty}^3$의 $m$차 계수는, $m = 3\omega(-k)$($k \ge 0$)이면 $(-1)^k$과, $m = 3\omega(k + 1)$($k \ge 0$)이면 $(-1)^{k+1}$과, 그 밖의 $m$에서는 $0$과 법 $3$으로 합동이다. 정수 $j$는 $-k$이거나 $k + 1$($k \ge 0$)인 꼴로 정확히 한 번씩 나온다. 그러므로 이 계수는 $m = 3\omega(j)$인 $j$가 있으면 $(-1)^j$과, 없으면 $0$과 합동이다. 오각수의 (4)에 의해 그런 $j$는 많아야 하나이므로, 오일러의 오각수 정리의 (3)에 의해 이것은 $(q^3; q^3)_{\infty}$의 $m$차 계수이다.
:::

:::exercise[ℓ의 배수인 항이 없는 분할]
$\ell$이 $5$, $7$, $11$ 가운데 하나이고, $r$은 차례로 $4$, $5$, $6$이라 하자. $0$ 이상인 정수 $n$에 대하여 $\ell$로 나누어떨어지는 항이 없는 $n$의 분할의 개수를 $b_\ell(n)$이라 하자.

1. $b_5(4)$, $b_5(5)$, $b_5(9)$를 구하여라.
2. $n \ge 0$이고 $n \equiv r \pmod{\ell}$이면 $\ell \mid b_\ell(n)$임을 보여라.
3. $n \ge 0$이고 $n \equiv r \pmod{\ell}$이면, 같은 항이 $\ell$개 이상 나오지 않는 $n$의 분할의 개수도 $\ell$로 나누어떨어짐을 보여라.
:::

:::solution
$P = \sum_{n \ge 0} \operatorname{pt}(n) q^n$으로 두면 [[partition-generating-function|분할의 개수와 생성함수]]의 (2)에 의해 $P = \frac{1}{(q; q)_{\infty}}$이다. [[glaisher-bijection|글레이셔의 전단사]]의 (4)에서 $d = \ell$로 두면
$$
\sum_{n \ge 0} b_\ell(n) q^n = P \cdot (q^{\ell}; q^{\ell})_{\infty}
$$
이다.

**1.** [[euler-pentagonal-number-theorem|오일러의 오각수 정리]]의 (3)에 의해 $(q^5; q^5)_{\infty} = 1 - q^5 - q^{10} + \cdots$이므로 $n \le 9$이면 $b_5(n) = \operatorname{pt}(n) - \operatorname{pt}(n - 5)$이다($n < 5$이면 뒤의 항은 $0$이다). 분할의 개수와 생성함수의 (6)의 값을 넣으면
$$
\begin{aligned}
b_5(4) &= 5, \\
b_5(5) &= 7 - 1 = 6, \\
b_5(9) &= 30 - 5 = 25
\end{aligned}
$$
이다. $4$와 $9$에서는 $5$의 배수이고 $5$에서는 아니다.

**2.** 나머지 부분은 모두 법 $\ell$에 대한 것이라 하자. $h = (q; q)_{\infty}$로 두면 [[q-shifted-factorial|q-포흐하머 기호]]의 (6)에 의해 $h(q^{\ell}) = (q^{\ell}; q^{\ell})_{\infty}$이다. [[power-series-congruences-modulo-a-prime|소수를 법으로 한 멱급수의 거듭제곱]]의 (4)의 (iii)에 의해
$$
\bigl( P \cdot h(q^{\ell}) \bigr)_{\langle r \rangle} = P_{\langle r \rangle} \cdot h(q^{\ell})
$$
이다. $P_{\langle r \rangle}$의 계수는 $n \equiv r \pmod{\ell}$인 $\operatorname{pt}(n)$이거나 $0$이고, 앞의 것은 [[ramanujan-congruence-modulo-5|라마누잔 합동식: 법 5]]의 (1), [[ramanujan-congruence-modulo-7|라마누잔 합동식: 법 7]]의 (1), [[ramanujan-congruence-modulo-11|라마누잔 합동식: 법 11]]의 (1)에 의해 $\ell$의 배수이다. 그러므로 $P_{\langle r \rangle} \equiv 0 \pmod{\ell}$이고, 소수를 법으로 한 멱급수의 거듭제곱의 (2)의 (i)에 의해 $P_{\langle r \rangle} \cdot h(q^{\ell}) \equiv 0 \pmod{\ell}$이다. $n \equiv r \pmod{\ell}$일 때 왼쪽의 $n$차 계수가 $b_\ell(n)$이므로 $\ell \mid b_\ell(n)$이다.

**3.** 글레이셔의 전단사의 (4)에 의해 이 개수는 $b_\ell(n)$과 같다. 따라서 2에서 나온다.
:::

:::exercise[분할의 순서쌍과 법 5]
$0$ 이상인 정수 $n$에 대하여 $|\lambda| + |\mu| = n$인 수의 분할의 순서쌍 $(\lambda, \mu)$의 개수를 $c(n)$이라 하자.

1. $\sum_{n \ge 0} c(n) q^n = \frac{1}{(q; q)_{\infty}^2}$임을 보이고, $c(0), c(1), \dots, c(5)$를 구하여라.
2. $n$을 $5$로 나눈 나머지가 $2$, $3$, $4$ 가운데 하나이면 $5 \mid c(n)$임을 보여라.
:::

:::solution
**1.** $|\lambda| = k$, $|\mu| = n - k$인 쌍은 $\operatorname{pt}(k) \operatorname{pt}(n - k)$개이므로
$$
c(n) = \sum_{k=0}^{n} \operatorname{pt}(k) \operatorname{pt}(n - k)
$$
이다. 이것은 $P = \sum_{n \ge 0} \operatorname{pt}(n) q^n$의 제곱의 $n$차 계수이고([[formal-power-series|형식적 멱급수환]]의 곱의 정의), [[partition-generating-function|분할의 개수와 생성함수]]의 (2)에 의해 $P = \frac{1}{(q; q)_{\infty}}$이다. $\operatorname{pt}(0), \dots, \operatorname{pt}(5)$가 $1, 1, 2, 3, 5, 7$이므로
$$
\begin{aligned}
c(0) &= 1, \qquad c(1) = 2, \\
c(2) &= 2 + 1 + 2 = 5, \\
c(3) &= 3 + 2 + 2 + 3 = 10, \\
c(4) &= 5 + 3 + 4 + 3 + 5 = 20, \\
c(5) &= 7 + 5 + 6 + 6 + 5 + 7 = 36
\end{aligned}
$$
이다.

**2.** $E = (q; q)_{\infty}$로 쓴다. [[power-series-congruences-modulo-a-prime|소수를 법으로 한 멱급수의 거듭제곱]]의 (3)에 의해 $E^5 \equiv E(q^5) \pmod 5$이고, 두 상수항이 $1$이므로 그 항목의 (2)의 (iii)에 의해 역원도 합동이다. [[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 (2)의 (iv)에 의해 $E(q^5)$의 역원은 $P(q^5)$이다. 따라서
$$
\begin{aligned}
P^2 &= E^3 \cdot (E^5)^{-1} \\
&\equiv E^3 \cdot P(q^5) \pmod 5
\end{aligned}
$$
이다(소수를 법으로 한 멱급수의 거듭제곱의 (2)의 (i)).

[[jacobi-cube-identity|야코비의 세제곱 등식]]의 (2)에 의해 $E^3$의 $0$이 아닌 항은 $(-1)^i (2i + 1) q^{i(i+1)/2}$($i \ge 0$)이다. $i$를 $5$로 나눈 나머지가 $0, 1, 2, 3, 4$일 때 $\frac{i(i+1)}{2}$을 $5$로 나눈 나머지를 구한다. $\frac{(i+5)(i+6)}{2} - \frac{i(i+1)}{2} = 5i + 15$는 $5$의 배수이므로 $i = 0, 1, 2, 3, 4$에서만 보면 되고, 차례로 $0, 1, 3, 1, 0$이다. 나머지가 $3$인 것은 $i \equiv 2 \pmod 5$일 때뿐이고 이때 계수의 $2i + 1$이 $5$의 배수이다. 나머지가 $2$나 $4$인 것은 없다.

그러므로 $s$가 $2$, $3$, $4$ 가운데 하나이면 법 $5$에 대한 나머지 부분 $(E^3)_{\langle s \rangle}$의 계수는 모두 $5$의 배수이다. 소수를 법으로 한 멱급수의 거듭제곱의 (4)의 (iii)에 의해
$$
\begin{aligned}
\bigl( E^3 \cdot P(q^5) \bigr)_{\langle s \rangle} &= (E^3)_{\langle s \rangle} \cdot P(q^5) \\
&\equiv 0 \pmod 5
\end{aligned}
$$
이다. $n \equiv s \pmod 5$이면 $c(n)$은 $P^2$의 $n$차 계수이고, 이것은 $E^3 \cdot P(q^5)$의 $n$차 계수와 합동이므로 $5 \mid c(n)$이다.
:::

:::exercise[분할의 개수의 홀짝과 삼각수]
$\omega(j) = \frac{j(3j-1)}{2}$라 하고, $n < 0$이면 $\operatorname{pt}(n) = 0$이라는 약속을 쓴다.

1. $\mathbb{Z}[[{q}]]$에서 $(q; q)_{\infty}^4 \equiv (q^4; q^4)_{\infty} \pmod 2$임을 보여라.
2. $n \ge 0$인 정수라 하자. $\sum_{j} \operatorname{pt}(n - 4\omega(j))$가 홀수인 것은 정확히 $n = \frac{k(k+1)}{2}$인 정수 $k \ge 0$이 있을 때임을 보여라. 합은 $4\omega(j) \le n$인 정수 $j$에 걸친 것이다.
3. $n = 6$, $9$, $10$에서 2를 확인하여라.
:::

:::solution
$E = (q; q)_{\infty}$로 쓴다.

**1.** [[power-series-congruences-modulo-a-prime|소수를 법으로 한 멱급수의 거듭제곱]]의 (3)에서 $\ell = 2$로 두면 $E^2 \equiv E(q^2)$이고, 그 항목의 (2)의 (i)에 의해 $E^4 \equiv E(q^2)^2$이다. $f = E(q^2)$에 다시 (3)을 쓰면 $f^2 \equiv f(q^2)$이고, [[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 (4)에 의해 $f(q^2) = E(q^4)$이다. [[q-shifted-factorial|q-포흐하머 기호]]의 (6)에 의해 $E(q^4) = (q^4; q^4)_{\infty}$이다.

**2.** $P = \sum_{n \ge 0} \operatorname{pt}(n) q^n$이라 하면 [[partition-generating-function|분할의 개수와 생성함수]]의 (2)에 의해 $P E = 1$이다. 1에 의해
$$
P \cdot (q^4; q^4)_{\infty} \equiv P E^4 = E^3 \pmod 2
$$
이다.

왼쪽의 $n$차 계수를 구한다. [[euler-pentagonal-number-theorem|오일러의 오각수 정리]]의 (3)에 의해 $(q^4; q^4)_{\infty} = \sum_{j \in \mathbb{Z}} (-1)^j q^{4\omega(j)}$이므로, [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (5)의 (ii)에 의해 왼쪽은 $\sum_{j \in \mathbb{Z}} (-1)^j q^{4\omega(j)} P$이고 그 $n$차 계수는 $\sum_j (-1)^j \operatorname{pt}(n - 4\omega(j))$이다. $\omega(j) \ge |j|$이므로([[generalized-pentagonal-numbers|오각수]]의 (4)) $4\omega(j) \le n$인 $j$는 유한 개이다. 부호를 바꾸어도 홀짝은 바뀌지 않으므로 이 수는 문제의 합과 법 $2$로 합동이다.

오른쪽은 [[jacobi-cube-identity|야코비의 세제곱 등식]]의 (2)에 의해 $\sum_{k \ge 0} (-1)^k (2k + 1) q^{k(k+1)/2}$이다. $k(k+1)/2$는 $k \ge 0$에서 순증가하므로 $n$차 계수는 $n = \frac{k(k+1)}{2}$인 $k$가 있으면 홀수 $(-1)^k (2k + 1)$이고, 없으면 $0$이다. 두 계수의 홀짝이 같으므로 결론을 얻는다.

**3.** $4\omega(j)$의 값은 작은 것부터 $0, 4, 8, 20, \dots$이다. [[partition-generating-function|분할의 개수와 생성함수]]의 (6)의 값을 쓰면
$$
\begin{aligned}
&\operatorname{pt}(6) + \operatorname{pt}(2) = 11 + 2 = 13, \\
&\operatorname{pt}(9) + \operatorname{pt}(5) + \operatorname{pt}(1) \\
&\quad = 30 + 7 + 1 = 38, \\
&\operatorname{pt}(10) + \operatorname{pt}(6) + \operatorname{pt}(2) \\
&\quad = 42 + 11 + 2 = 55
\end{aligned}
$$
이다. $6 = \frac{3 \cdot 4}{2}$과 $10 = \frac{4 \cdot 5}{2}$에서 홀수이고, 그런 꼴이 아닌 $9$에서 짝수이다.
:::

:::exercise[랭크가 큰 분할의 개수]
$n \ge 1$과 $d \ge 0$이 $2(d - 1) \le n$인 정수라 하자. 랭크가 $n - 1 - d$인 $n$의 분할의 개수를 $N$이라 하자.

1. $d = 0$이면 $N = 1$임을 보여라.
2. $d \ge 1$이면 $N = \operatorname{pt}(d) - \operatorname{pt}(d - 1)$임을 보여라.
3. $2(d - 1) \le n$이라는 가정을 빼면 2의 등식이 성립하지 않을 수 있음을 $n = 6$, $d = 5$에서 확인하여라.
:::

:::solution
$n$의 분할 $\lambda$에서 가장 큰 항 $\lambda_1$을 떼고 남은 분할을 $\mu = (\lambda_2, \dots, \lambda_{\ell(\lambda)})$라 하자. $\lambda_1 = n - |\mu|$이고 $\ell(\lambda) = \ell(\mu) + 1$이므로 [[rank-of-a-partition|분할의 랭크]]의 정의에 의해
$$
\operatorname{Rk}(\lambda) = n - 1 - \bigl( |\mu| + \ell(\mu) \bigr)
$$
이다. 따라서 $\operatorname{Rk}(\lambda) = n - 1 - d$인 것은 정확히 $|\mu| + \ell(\mu) = d$일 때이다.

**1.** $|\mu| + \ell(\mu) = 0$인 분할은 $\mu = \emptyset$뿐이고, 이때 $\lambda = (n)$이다. 거꾸로 $(n)$의 랭크는 $n - 1$이다. 따라서 $N = 1$이다.

**2.** $\mu$의 모든 항에 $1$을 더한 분할을 $\nu$라 하면 $|\nu| = |\mu| + \ell(\mu) = d$이고 $\nu$에는 $1$인 항이 없다. 이렇게 하여 랭크가 $n - 1 - d$인 $n$의 분할 $\lambda$에 $1$인 항이 없는 $d$의 분할 $\nu$를 대응시킨다. $\nu$에서 $\mu$가, $\mu$에서 $\lambda$가 정해지므로 이 대응은 단사이다.

전사임을 보인다. $\nu$가 $1$인 항이 없는 $d$의 분할이라 하고 $\ell = \ell(\nu)$라 하자. $d \ge 1$이므로 $\ell \ge 1$이다. 모든 항에서 $1$을 빼면 길이가 $\ell$인 분할 $\mu$가 되고 $|\mu| = d - \ell$이다. $a = n - |\mu| = n - d + \ell$로 둔다. $a \ge \mu_1$이면 $a \ge \mu_1 \ge 1$이고 $\lambda = (a, \mu_1, \dots, \mu_\ell)$은 $n$의 분할이며, 여기에 대응하는 것이 $\nu$이다. 그러므로 $a \ge \mu_1$만 보이면 된다. $\nu$의 둘째 항부터는 모두 $2$ 이상이므로 $\nu_1 \le d - 2(\ell - 1)$이고
$$
\begin{aligned}
a - \mu_1 &= n - d + \ell - \nu_1 + 1 \\
&\ge n - 2d + 3\ell - 1 \\
&\ge n - 2(d - 1) \ge 0
\end{aligned}
$$
이다. 둘째 줄에서 셋째 줄로 갈 때 $\ell \ge 1$을 썼다.

따라서 $N$은 $1$인 항이 없는 $d$의 분할의 개수이고, $d \ge 1$이므로 [[elementary-bounds-for-partition-numbers|분할의 개수의 초등적인 어림]]의 (1)에 의해 $\operatorname{pt}(d) - \operatorname{pt}(d - 1)$이다.

**3.** $n = 6$, $d = 5$이면 $2(d - 1) = 8 > 6$이고 $\operatorname{pt}(5) - \operatorname{pt}(4) = 7 - 5 = 2$이다. 그런데 랭크가 $6 - 1 - 5 = 0$인 $6$의 분할은 하나이다. $\lambda_1 = \ell(\lambda) = k$라 하자. $k \le 2$이면 $|\lambda| \le k^2 \le 4$이다. $k \ge 4$이면 $|\lambda| \ge k + (k - 1) \ge 7$이다. 따라서 $k = 3$이고, 나머지 두 항의 합이 $3$이므로 $\lambda = (3, 2, 1)$이다. 빠진 것은 $1$인 항이 없는 $5$의 분할 $(5)$이다. 여기서 $\mu = (4)$이고 $a = 6 - 4 = 2$인데 $2 < 4$여서 $\lambda$를 만들 수 없다.
:::

:::exercise[소수의 제곱을 법으로 한 비교]
$\ell$이 소수이고 $f, g \in \mathbb{Z}[[{q}]]$라 하자.

1. $f \equiv g \pmod{\ell}$이면 $f^{\ell} \equiv g^{\ell} \pmod{\ell^2}$임을 보여라.
2. $(q; q)_{\infty}^{25} \equiv (q^5; q^5)_{\infty}^5 \pmod{25}$임을 보여라.
3. $(q; q)_{\infty}^{25} \equiv (q^{25}; q^{25})_{\infty} \pmod{25}$는 성립하지 않음을 보여라.
:::

:::solution
**1.** $\mathbb{Z}[[{q}]]$는 가환환이므로([[formal-power-series|형식적 멱급수환]]의 (1))
$$
f^{\ell} - g^{\ell} = (f - g) \sum_{i=0}^{\ell-1} f^i g^{\ell-1-i}
$$
이다(오른쪽을 펼치면 이웃한 항이 지워진다). $f - g$의 계수는 모두 $\ell$의 배수이다. 또 [[power-series-congruences-modulo-a-prime|소수를 법으로 한 멱급수의 거듭제곱]]의 (2)의 (i)에 의해 $f^i g^{\ell-1-i} \equiv g^{\ell-1} \pmod{\ell}$이므로 항이 $\ell$개인 뒤의 합은 $\ell g^{\ell-1} \equiv 0 \pmod{\ell}$이다. 곧 뒤의 합의 계수도 모두 $\ell$의 배수이다. 계수가 모두 $\ell$의 배수인 두 멱급수의 곱은 계수가 $\ell^2$의 배수의 합이므로 모두 $\ell^2$의 배수이다. 따라서 $f^{\ell} \equiv g^{\ell} \pmod{\ell^2}$이다.

**2.** $E = (q; q)_{\infty}$라 하자. 소수를 법으로 한 멱급수의 거듭제곱의 (3)에 의해 $E^5 \equiv (q^5; q^5)_{\infty} \pmod 5$이다. $\ell = 5$, $f = E^5$, $g = (q^5; q^5)_{\infty}$로 1을 쓰면 된다.

**3.** $E = 1 - q - q^2 + \cdots$이므로([[euler-pentagonal-number-theorem|오일러의 오각수 정리]]의 (1)) $E^5$의 상수항은 $1$이고 $1$차 계수는 $-5$이다. $h = E^5$이라 하면 [[q-shifted-factorial|q-포흐하머 기호]]의 (6)과 [[rescaling-substitution-of-power-series|q 에 cqᵏ 를 넣는 대입]]의 (1)에 의해 $(q^5; q^5)_{\infty}^5 = h(q^5)$이고, 그 $5$차 계수는 $-5$이다. 2에 의해 $E^{25}$의 $5$차 계수는 법 $25$로 $-5$와 합동이다. 한편 $(q^{25}; q^{25})_{\infty}$에는 $25$의 배수인 차수의 항만 있으므로 $5$차 계수가 $0$이다. $25 \nmid 5$이므로 두 멱급수는 법 $25$로 합동이 아니다.

소수 $\ell$에 대한 합동 $f^{\ell} \equiv f(q^{\ell}) \pmod{\ell}$에서 $\ell$ 자리에 $25$를 넣은 문장은 이 예에서 거짓이다.
:::

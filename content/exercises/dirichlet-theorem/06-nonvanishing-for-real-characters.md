---
written_by: Claude
status: reviewed
sources:
  - ref: veklych-nonvanishing-real-characters
    loc: "main.tex:30–31 (p.2)"
    note: "문제 '제곱수에서의 약수 합의 홀짝'과 같은 발상: 출처는 n 에서 소수 p 의 지수 a 가 짝수이면 p 의 몫 1 + χ(p) + ⋯ + χ(p)^a 가 1 + a 나 1 이라고 적는다. 문제는 이 두 값이 모두 홀수라는 것으로 r(n²) 의 홀짝을 묻는다."
added: 2026-12-17
---

:::exercise[법 5 의 약수 합 몇 개]
$\chi$는 법 $5$의 실수값 디리클레 지표로서 $\chi(2) = -1$인 것이고, $s$와 약수 합 $r(n)$은 [[divisor-sum-of-real-character|실수값 디리클레 지표의 약수 합]]의 것이다.

1. 소수 $p = 2, 3, 5, 7, 11, 13, 19, 29$에서 $s(p)$를 구하라.
2. $r(20)$을 약수 위의 합으로 직접 구하고, 곱셈성으로 다시 구하라.
3. $r(91)$, $r(32625)$, $r(101156)$을 구하라. ($32625 = 3^2 \cdot 5^3 \cdot 29$, $101156 = 2^2 \cdot 11^3 \cdot 19$이다.)
:::

:::solution
**1.** [[dirichlet-characters-examples|디리클레 지표의 예]]의 (3)을 $\omega = -1$에 쓰면 $\chi(n)$은 $n$이 법 $5$로 $1, 2, 3, 4, 0$이면 차례로 $1, -1, (-1)^3 = -1, (-1)^2 = 1, 0$이다. $s$는 $\chi = \iota \circ s$인 정수값 함수이므로 $s(n)$도 같은 값이다. $7 \equiv 2$, $11 \equiv 1$, $13 \equiv 3$, $19 \equiv 4$, $29 \equiv 4 \pmod 5$이므로
$$
\begin{gathered}
s(2) = s(3) = s(7) = s(13) = -1, \\
s(11) = s(19) = s(29) = 1, \\
s(5) = 0
\end{gathered}
$$
이다.

**2.** $20$의 양의 약수는 $1, 2, 4, 5, 10, 20$이고, 1의 값과 $4 \equiv 4$, $10 \equiv 20 \equiv 0 \pmod 5$로 그 $s$의 값은 $1, -1, 1, 0, 0, 0$이다. 따라서 $r(20) = 1 - 1 + 1 = 1$이다.

곱셈성으로는, $20 = 2^2 \cdot 5$이고 $2 \nmid 5$이므로 [[arithmetic-function|산술함수와 곱셈적 함수]]의 (4)와 약수 합의 (2)에 의해 $r(20) = r(2^2)\, r(5)$이다. 약수 합의 (3)의 (iii)에서 $s(2) = -1$이고 지수 $2$가 짝수이므로 $r(2^2) = 1$, (3)의 (ii)에서 $s(5) = 0$이므로 $r(5) = 1$이다. 따라서 $r(20) = 1$이다.

**3.** 아래에서 소수의 거듭제곱을 떼어 내는 것은 모두 산술함수의 (4)이고(떼는 소수가 나머지를 나누지 않는다), 소수의 거듭제곱에서의 값은 약수 합의 (3)이다.

- $91 = 7 \cdot 13$이고 $s(7) = -1$, 지수 $1$은 홀수이므로 $r(7) = 0$이다. 따라서 $r(91) = r(7)\, r(13) = 0$이다.
- $32625 = 3^2 \cdot 5^3 \cdot 29$이다. $s(3) = -1$이고 지수 $2$는 짝수이므로 $r(3^2) = 1$, $s(5) = 0$이므로 $r(5^3) = 1$, $s(29) = 1$이므로 $r(29) = 2$이다. 따라서
$$
\begin{aligned}
r(32625) &= r(3^2)\, r(5^3)\, r(29) \\
&= 1 \cdot 1 \cdot 2 = 2
\end{aligned}
$$
이다.
- $101156 = 2^2 \cdot 11^3 \cdot 19$이다. $r(2^2) = 1$이고, $s(11) = 1$이므로 $r(11^3) = 3 + 1 = 4$, $s(19) = 1$이므로 $r(19) = 2$이다. 따라서
$$
r(101156) = 1 \cdot 4 \cdot 2 = 8
$$
이다.

$r(101156) = 8$은 $101156$의 양의 약수 가운데 $s$의 값이 $1$인 것이 $-1$인 것보다 $8$개 많다는 뜻이다.
:::

:::exercise[약수 합의 합을 바깥 합으로]
$q$는 자연수이고 $\chi$는 법 $q$의 실수값 디리클레 지표이며, $s$와 $r(n)$은 [[divisor-sum-of-real-character|실수값 디리클레 지표의 약수 합]]의 것이다.

1. 모든 자연수 $N$에서
   $$
   \sum_{n=1}^{N} r(n) = \sum_{a=1}^{N} s(a) \Bigl\lfloor \frac{N}{a} \Bigr\rfloor
   $$
   임을 보여라.
2. 모든 자연수 $N$에서 $\sum_{n=1}^{N} r(n) \ge \lfloor \sqrt{N} \rfloor$임을 보여라.
3. 앞 문제의 법 $5$의 지표와 $N = 20$에서 1의 두 쪽을 계산해 같음을 확인하고, 2의 아래 한계와 비교하라.
:::

:::solution
**1.** 약수 합의 (5)를 $x = N$과 상수함수 $g(n) = 1$에 쓰면 $\lfloor N \rfloor = N$이고
$$
\sum_{n=1}^{N} r(n) = \sum_{(a, b) \in H(N)} s(a)
$$
이다. [[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 (5)의 둘째 등식에 의해 오른쪽은 $\sum_{a=1}^{N} \sum_{b=1}^{\lfloor N/a \rfloor} s(a)$이고, 안쪽 합은 같은 수 $s(a)$를 $\lfloor N/a \rfloor$번 더한 것이므로 $s(a) \lfloor N/a \rfloor$이다([[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iv)와 (2)의 (i)).

**2.** $K = \lfloor \sqrt{N} \rfloor$로 두면 $N \ge 1$이므로 $K$는 자연수이고 $K \le \sqrt{N}$이다([[floor-function|바닥 함수]]의 (1)). $1 \le m \le K$이면 $m \cdot m \le K \cdot K \le N$이고, $m < m'$이면 $m \cdot m < m' \cdot m'$이므로 $m \cdot m$($m = 1, \dots, K$)은 $\{1, \dots, N\}$의 서로 다른 원소이다. 이들의 집합을 $E$라 하면 약수 합의 (4)에 의해 모든 $n$에서 $r(n) \ge 0$이고 $E$ 위에서 $r \ge 1$이므로, 유한집합 위의 합의 (5)의 (iii), (3)($m$에서의 값이 $m \cdot m$인 전단사로 옮기기), (4)의 (ii), (iv)에 의해
$$
\begin{aligned}
\sum_{n=1}^{N} r(n) &\ge \sum_{n \in E} r(n) \\
&= \sum_{m=1}^{K} r(m \cdot m) \ge K
\end{aligned}
$$
이다.

**3.** 앞 문제의 1의 값과 법 $5$의 주기([[dirichlet-character|법 q 의 디리클레 지표]]의 (2)의 (ii))로 $a = 1, \dots, 20$에서 $s(a)$는
$$
\begin{aligned}
&1, -1, -1, 1, 0, \ 1, -1, -1, 1, 0, \\
&1, -1, -1, 1, 0, \ 1, -1, -1, 1, 0
\end{aligned}
$$
이고, $\lfloor 20/a \rfloor$는
$$
\begin{aligned}
&20, 10, 6, 5, 4, \ 3, 2, 2, 2, 2, \\
&1, 1, 1, 1, 1, \ 1, 1, 1, 1, 1
\end{aligned}
$$
이다. 곱을 더하면 $a = 1, \dots, 10$에서 $20 - 10 - 6 + 5 + 3 - 2 - 2 + 2 = 10$이고, $a = 11, \dots, 20$에서 $1 - 1 - 1 + 1 + 1 - 1 - 1 + 1 = 0$이므로 오른쪽은 $10$이다.

왼쪽은 약수 합의 (2), (3)과 산술함수의 (4)로 $r(1), \dots, r(20)$을 구해 더한다. 소수 $p \le 20$에서 $s(p) = 1$인 것은 $11, 19$뿐이고 $s(5) = 0$이다. 따라서 $r(n) \ne 0$인 $n \le 20$은 $s(p) = -1$인 소수의 지수가 모두 짝수인 것이고, 그 값은
$$
\begin{gathered}
r(1) = r(4) = r(5) = 1, \\
r(9) = r(16) = r(20) = 1, \\
r(11) = r(19) = 2
\end{gathered}
$$
이며 나머지 $r(n)$은 $0$이다. 합은 $6 + 4 = 10$이고 오른쪽과 같다. 2의 아래 한계는 $\lfloor \sqrt{20} \rfloor = 4$이고($16 \le 20 < 25$), 그 넷은 $r(1), r(4), r(9), r(16)$에서 온다.
:::

:::exercise[제곱수에서의 약수 합의 홀짝]
$q$는 자연수이고 $\chi$는 법 $q$의 실수값 디리클레 지표이며, $r(n)$은 [[divisor-sum-of-real-character|실수값 디리클레 지표의 약수 합]]의 것이다. 모든 자연수 $n$에서 $r(n \cdot n)$이 [[even-and-odd|홀수]]임을 보여라. 이것으로 약수 합의 (4)의 둘째 문장 $r(n \cdot n) \ge 1$을 다시 얻어라.
:::

:::solution
자연수 $n$에 대한 명제 "$r(n \cdot n)$은 홀수이다"를 [[strong-induction|강한 귀납법]]으로 보인다.

*$n = 1$.* 약수 합의 (2)에 의해 $r(1) = 1 = 2 \cdot 0 + 1$은 홀수이다.

*$n \ge 2$.* $1 \le m < n$인 모든 $m$에서 $r(m \cdot m)$이 홀수라고 하자. [[prime-factorization-exists|소인수분해의 존재]]에 의해 $n = p_1 \cdots p_\ell$인 소수들이 있으므로 소수 $p = p_1$은 $n$을 나눈다. [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (5)에 의해 $n = p^k m$이고 $p \nmid m$인 $0$ 이상인 정수 $k$와 자연수 $m$이 있고, $p \mid n$이므로 $k \ge 1$이다. 그러면 $p^k \ge p \ge 2$(같은 항목의 (2))이므로 $m = n / p^k \le n/2 < n$이다.

같은 항목의 (1)(지수법칙)에 의해 $n \cdot n = p^{2k} \cdot (m \cdot m)$이다. $p \mid m \cdot m$이면 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \mid m$이 되어 어긋나므로 $p \nmid m \cdot m$이다. 약수 합의 (2)에 의해 $r$는 곱셈적이므로 [[arithmetic-function|산술함수와 곱셈적 함수]]의 (4)에 의해
$$
r(n \cdot n) = r(p^{2k})\, r(m \cdot m)
$$
이다. 약수 합의 (3)에 의해 $r(p^{2k})$는 $s(p) = 1$이면 $2k + 1$, $s(p) = 0$이면 $1$, $s(p) = -1$이면 지수 $2k$가 짝수이므로 $1$이다. 어느 경우든 $r(p^{2k}) = 2t + 1$인 정수 $t$가 있다. 귀납 가정에 의해 $r(m \cdot m) = 2u + 1$인 정수 $u$가 있으므로
$$
\begin{aligned}
r(n \cdot n) &= (2t + 1)(2u + 1) \\
&= 2(2tu + t + u) + 1
\end{aligned}
$$
이고, $2tu + t + u$는 정수이므로 $r(n \cdot n)$은 홀수이다.

약수 합의 (4)의 첫 문장에 의해 $r(n \cdot n) \ge 0$이다. 홀수는 $0$이 아니므로($0 = 2 \cdot 0$은 짝수이고, 짝수이면서 홀수인 정수는 없다) $r(n \cdot n) \ge 1$이다.
:::

:::exercise[부분합이 양수가 되는 곳]
$q$는 자연수이고 $\chi$는 법 $q$의 주 지표가 아닌 실수값 디리클레 지표이며, $\chi = \iota \circ s$이다. 실수 $y \ge 1$에서 $t(y) = \sum_{n=1}^{\lfloor y \rfloor} s(n)/n$으로 두면 $T_\chi(y) = \iota(t(y))$이다.

1. $y \ge 2\varphi(q) \exp\bigl(6\varphi(q) + 3\bigr)$인 모든 실수 $y$에서 $t(y) > 0$임을 보여라.
2. $q = 4$이면 $y \ge 1$인 모든 실수 $y$에서 $t(y) > 0$임을 보여라.
:::

:::solution
**1.** $Y = 2\varphi(q)\exp\bigl(6\varphi(q) + 3\bigr)$로 두고 $c = \sum_{n=1}^{\infty} s(n)/n$으로 두면 [[dirichlet-l-value-at-one|L(1, χ)]]의 (4)에 의해 $L(1, \chi) = \iota(c)$이다. [[nonvanishing-for-real-characters|실 지표의 L(1, χ) 는 0 이 아니다]]의 (1)에 의해
$$
c > \frac{1}{2\exp\bigl(6\varphi(q) + 3\bigr)} = \frac{\varphi(q)}{Y}
$$
이다. $y \ge Y$이면 $y > 0$이므로 L(1, χ)의 (3)과 [[modulus-of-complex-number|복소수의 절댓값]]의 (5)에 의해
$$
\begin{aligned}
|c - t(y)| &= \bigl|L(1, \chi) - T_\chi(y)\bigr| \\
&< \frac{\varphi(q)}{y} \le \frac{\varphi(q)}{Y}
\end{aligned}
$$
이다. 따라서 $t(y) > c - \varphi(q)/Y > 0$이다.

**2.** $\varphi(4) = 2$이고 [[dirichlet-characters-examples|디리클레 지표의 예]]의 (2)에 의해 $s(1) = 1$, $s(2) = 0$, $s(3) = -1$이다.

*$1 \le y < 3$.* $\lfloor y \rfloor$는 $1$이나 $2$이고, $t(y)$는 $1$이나 $1 + 0/2 = 1$이므로 $t(y) = 1 > 0$이다.

*$y \ge 3$.* $\lfloor y \rfloor \ge 3$이므로 $\lfloor y \rfloor + 1 \ge 4$이다. [[dirichlet-l-values-examples|L(1, χ) 의 예]]의 (2)에 의해 $L(1, \chi) = \iota(\pi/4)$이고, L(1, χ)의 (3)의 첫 부등식과 절댓값의 (5)에 의해
$$
\Bigl|\frac{\pi}{4} - t(y)\Bigr| \le \frac{2}{\lfloor y \rfloor + 1} \le \frac12
$$
이다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $\pi > 3$이므로
$$
t(y) \ge \frac{\pi}{4} - \frac12 > \frac34 - \frac12 = \frac14 > 0
$$
이다.

$q = 4$에서 1의 문턱은 $Y = 4\exp(15)$이다. $\exp(15) > 1$이므로 $Y > 4$이고, 2는 1보다 훨씬 작은 $y$부터 같은 결론을 준다. 1의 문턱은 모든 법에 같은 꼴로 듣는 대신 크다.
:::

:::exercise[법 1 에서는 B 가 유계가 아니다]
$q = 1$이고 $\chi = \chi_0$(값이 늘 $1$, [[dirichlet-character|법 q 의 디리클레 지표]]의 (4))이면 $s(n) = 1$이다. $x \ge 1$이고 $K = \lfloor \sqrt{x} \rfloor$일 때 [[hyperbola-estimate-for-real-character|실 지표의 약수 합과 쌍곡선 나누기]]의 (1)과 같은 식으로
$$
B(x) = \sum_{b=1}^{K} \frac{1}{\sqrt{b}} \sum_{a=K+1}^{\lfloor x/b \rfloor} \frac{1}{\sqrt{a}}
$$
로 두자(안쪽 합은 $\lfloor x/b \rfloor = K$이면 빈 합 $0$이다).

1. $B(9) > 2 = 2\varphi(1)$임을 보여라. 곧 그 항목의 (2)의 부등식 $|B| < 2\varphi(q)$는 주 지표에서는 성립하지 않을 수 있다.
2. 모든 자연수 $K$에서 $B(K^2) > K\ln(K + 1) - K - 1$임을 보이고, $K \ge 15$이면 $B(K^2) > K - 1$임을 보여라. 따라서 $B$는 위로 유계가 아니다.
:::

:::solution
**1.** $x = 9$이면 $K = 3$이다. $b = 1$의 안쪽 합은 $a = 4, \dots, 9$의 $6$개 항이고, $a \le 9$이면 $\sqrt{a} \le 3$이므로 각 항은 $1/3$ 이상이다. 따라서 그 합은 $6 \cdot \frac13 = 2$ 이상이다. $b = 2$이면 $\lfloor 9/2 \rfloor = 4$이므로 안쪽 합은 $a = 4$의 항 $\frac12$ 하나이고 바깥 항은 $\frac{1}{\sqrt{2}} \cdot \frac12 > 0$이다. $b = 3$이면 $\lfloor 9/3 \rfloor = 3 = K$이므로 빈 합이다. 따라서
$$
B(9) \ge 2 + \frac{1}{2\sqrt{2}} > 2
$$
이다. 쌍곡선 나누기 항목의 (2)는 주 지표가 아닌 지표에서 안쪽 합이 [[dirichlet-l-value-at-one|L(1, χ)]]의 꼴의 구간합 어림으로 작아진다는 것에 기댄다. $s \equiv 1$이면 안쪽 합의 항이 모두 양수라서 서로 지워지지 않는다.

**2.** $x = K^2$이면 $\sqrt{x} = K$이고 $K = \lfloor \sqrt{x} \rfloor$이다. $1 \le b \le K$인 $b$를 고정하고 $M_b = \lfloor K^2/b \rfloor$로 두자. $K^2/b \ge K$이므로 $M_b \ge K$이다([[floor-function|바닥 함수]]의 (1)). $K + 1 \le a \le M_b$이면 $a \le K^2/b$이므로 $\sqrt{a} \le K/\sqrt{b}$이고 $1/\sqrt{a} \ge \sqrt{b}/K$이다. 안쪽 합의 항은 $M_b - K$개이므로
$$
\begin{aligned}
\frac{1}{\sqrt{b}} \sum_{a=K+1}^{M_b} \frac{1}{\sqrt{a}} &\ge \frac{1}{\sqrt{b}} \cdot (M_b - K)\frac{\sqrt{b}}{K} \\
&= \frac{M_b - K}{K}
\end{aligned}
$$
이다. 바닥 함수의 (1)에 의해 $M_b > K^2/b - 1$이므로 오른쪽은 $\dfrac{K}{b} - \dfrac{K + 1}{K}$보다 크다. $b = 1, \dots, K$에서 더하면
$$
B(K^2) > K \sum_{b=1}^{K} \frac{1}{b} - (K + 1)
$$
이고, [[lower-bound-for-real-character-divisor-sums|실 지표의 약수 합의 아래 어림]]의 (1)에 의해 $\sum_{b=1}^{K} 1/b > \ln(K + 1)$이므로 $B(K^2) > K\ln(K + 1) - K - 1$이다.

$K \ge 15$이면 [[natural-logarithm|자연로그]]의 (3)과 [[laws-of-logarithm|로그의 법칙]]의 (3), 자연로그의 (6)의 $\ln 2 > \frac12$에 의해
$$
\ln(K + 1) \ge \ln 16 = 4\ln 2 > 2
$$
이므로 $B(K^2) > 2K - K - 1 = K - 1$이다. 실수 $M$이 주어지면 [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $\max(M, 15) + 1 < K$인 자연수 $K$가 있고, 그 $K$에서 $K \ge 15$이므로 $B(K^2) > K - 1 > M$이다. 따라서 $B$는 위로 유계가 아니다.
:::

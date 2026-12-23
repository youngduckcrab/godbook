---
title: e 의 유리수 근사
title_en: Rational Approximations of e
aliases: [e 는 리우빌 수가 아니다, e 의 근사 지수, e 는 이차 무리수가 아니다, rational approximation of e, irrationality measure of e]
kind: corollary
field: number-theory
msc: ["11J82", "11A55"]
level: undergrad
summary: "e 의 연분수의 항이 유계가 아니라는 것에서 e 가 이차 무리수가 아님을 얻는다. 항이 번호에 견주어 천천히 커진다는 것에서는 모든 분수 p/q 와 e 의 거리의 아래 어림을 얻는다. 따라서 e 는 지수 2 로는 근사되지만 2 보다 큰 지수로는 근사되지 않고, 리우빌 수가 아니다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, prime-number, well-ordering-principle, mathematical-induction, power-of-a-real-number, natural-logarithm, real-power, fibonacci-numbers, rational-and-irrational-numbers, infinite-continued-fraction, convergent-determinant-identity, uniqueness-of-continued-fraction-expansion, convergent-error-bounds, convergents-are-best-approximations, periodic-continued-fraction, quadratic-irrational, lagrange-continued-fraction-theorem, algebraic-number, exponent-of-rational-approximation, liouville-approximation-theorem, liouville-number, irrationality-of-e, transcendence-of-e, continued-fraction-of-e]
proof: full
sources:
  - ref: sondow-e-is-irrational
    loc: "5. A KNOWN IRRATIONALITY MEASURE FOR e, 식 (13)과 그 뒤 문단 (p.4); 6. PARTIAL SUMS VS. CONVERGENTS (p.4)"
    checked: original
    note: "출처는 모든 ε > 0 에 대하여 양의 상수 q(ε) 가 있어 q ≥ q(ε) 인 모든 p, q 에서 |e − p/q| > 1/q^{2+ε} 이라는 것이 잘 알려져 있다고 적고, 'This follows easily from the continued fraction expansion of e.' 라고 덧붙인 뒤 다른 문헌을 든다. (3)에서 2 보다 큰 지수로 근사되지 않는다는 것이 이 내용이다. 출처는 증명을 적지 않으며, (2)의 식과 상수, 그 증명은 이 항목이 쓴 것이다. 출처는 식 (13)이 자기 글의 식 (4)보다 보통은 더 셀 것이라고 하면서도 어떤 q 에서는 (4)가 더 세다고 적는다. 6절은 거의 모든 n 에서 급수의 n번째 부분합이 e 의 수렴분수가 아니라는 것을 다룬다. 반례 'q = 2 와 q = 3 에서 두 어림의 크기' 는 (4)와 다른 어림을 가지고 같은 물음을 다룬다."
  - ref: cohn-continued-fraction-of-e
    loc: "2절 PROOF OF THE EXPANSION, Theorem 1 (PDF p.3); 3절 MOTIVATION (PDF p.3–6)"
    checked: original
    note: "이 항목이 쓰는 e 의 연분수 전개의 출처이다. 3절은 e 의 급수의 파데 근사에 z = 1 을 넣으면 e 의 수렴분수가 나오는 것을 다룬다. (2)와 같은 오차의 아래 어림은 이 글이 다루는 것이 아니다."
  - ref: stein-elementary-number-theory
    loc: "5.3절, Example 5.3.4 (p.103); 5.4절 The Continued Fraction of e 의 첫 문단 (p.107), Table 5.1 (p.109); 5.5절 Quadratic Irrationals 첫머리 (pp.110–111), Theorem 5.5.5 (p.112)"
    checked: original
    note: "5.4절 첫 문단은 오일러가 e 의 연분수가 무한하다는 것에서 e 가 무리수라는 증명을 얻었다고 적으며 (1)의 (ii)의 앞 절반이다. 5.5절 첫머리는 수의 연분수 전개가 어느 항부터 되풀이되는 것은 정확히 그 수가 이차 무리수일 때라고 적고, (1)의 (ii)의 뒤 절반은 이 정리(Theorem 5.5.5)를 e 에 쓴 것이다. 예시 'q = 1, 7, 71 에서의 거리' 와 반례 '로그를 뺀 아래 어림 c/q²' 의 분수 3/1, 19/7, 193/71, 2721/1001 은 Table 5.1 의 것이다. Example 5.3.4 는 87/32 와 e 의 거리 0.000468… 이 1/32² 보다 작다는 것을 확인한다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "连分数, 用渐近分数逼近实数 소절, 정리(Dirichlet)와 증명 및 그 뒤 문단, continued-fraction.md:601–619"
    checked: original
    note: "출처는 무리수마다 |x − p/q| < 1/q² 인 기약분수가 무한히 많다는 것을 보이고, 지수 2 를 더 키울 수 없다고 적는다. (3)에서 μ ≤ 2 이면 e 가 지수 μ 로 근사된다는 쪽이 앞의 사실이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수 $e$와 양수 $q$의 실수 거듭제곱 $q^{\mu}$는 [[real-power|양수의 실수 거듭제곱]]의 것, $\ln$은 [[natural-logarithm|자연로그]]의 것, 이차 무리수는 [[quadratic-irrational|이차 무리수]]의 것, 주기적이라는 말은 [[periodic-continued-fraction|주기 연분수]]의 것이다. "지수 $\mu$로 근사된다"는 [[exponent-of-rational-approximation|지수 μ 로 근사되는 수]]의 것, 리우빌 수는 [[liouville-number|리우빌 수]]의 것, 초월수는 [[algebraic-number|대수적 수와 초월수]]의 것이다.

1. (이차 무리수가 아니다)
   - (i) [[continued-fraction-of-e|e 의 연분수 전개]]의 무한 단순 연분수 $2, 1, 2, 1, 1, 4, \dots$는 주기적이 아니다.
   - (ii) $e$는 무리수이고, 이차 무리수가 아니다.
2. (분수와의 거리) 모든 정수 $p$와 모든 자연수 $q$에 대하여
   $$
   \Bigl| e - \frac{p}{q} \Bigr| > \frac{3}{\Bigl( \dfrac{4 \ln q}{\ln 2} + 12 \Bigr)\, q^2}
   $$
   이다.
3. (근사되는 지수) 양의 실수 $\mu$에 대하여, $e$가 지수 $\mu$로 근사되는 것은 정확히 $\mu \le 2$일 때이다. 따라서 $e$는 리우빌 수가 아닌 초월수이다.
:::

:::english
Here $\ln$ is the natural logarithm, and "quadratic irrational", "periodic", "approximable with exponent $\mu$", "Liouville number" and "transcendental number" are as in the corresponding entries.

1. (Not a quadratic irrational)
   - (i) The infinite simple continued fraction $2, 1, 2, 1, 1, 4, \dots$ of the entry on the continued fraction expansion of $e$ is not periodic.
   - (ii) $e$ is irrational, and it is not a quadratic irrational.
2. (Distance to fractions) For every integer $p$ and every natural number $q$,
   $$
   \Bigl| e - \frac{p}{q} \Bigr| > \frac{3}{\Bigl( \dfrac{4 \ln q}{\ln 2} + 12 \Bigr)\, q^2} .
   $$
3. (Exponents) For a positive real number $\mu$, the number $e$ is approximable with exponent $\mu$ exactly when $\mu \le 2$. Hence $e$ is a transcendental number that is not a Liouville number.
:::

## 직관

연분수의 항 $a_{n+1}$은 $n$번째 수렴분수가 얼마나 좋은 근사인지 알려 줍니다. $p_n/q_n$과의 거리는 대략 $\dfrac{1}{a_{n+1} q_n^2}$이므로, 항이 크면 바로 앞의 수렴분수가 유난히 가깝습니다. $e$의 항에는 $2, 4, 6, \dots$이 들어 있어 얼마든지 커집니다. 그래서 항이 유계인 이차 무리수와는 다릅니다. 하지만 커지는 속도는 번호에 비례하는 정도이고, 분모 $q_n$은 번호가 커질 때 적어도 $\sqrt{2}$의 거듭제곱만큼 빨리 커집니다. 그러니 항 $a_{n+1}$은 $\ln q_n$에 상수를 곱하고 상수를 더한 정도를 넘지 못합니다. (2)의 분모에 있는 $\ln q$가 여기서 나옵니다.

로그는 $q$의 어떤 양의 거듭제곱보다도 느리게 커집니다. 그래서 $e$는 지수 $2$보다 조금이라도 큰 지수로는 근사되지 않습니다. 셋째 단원에서 직접 만든 초월수는 유리수로 너무 잘 근사되는 리우빌 수였습니다. $e$는 그런 까닭으로 초월수인 것이 아니며, 넷째 단원의 다른 방법이 필요했습니다.

(1)의 "이차 무리수가 아니다"는 $e$가 정수 계수 이차방정식의 근이 아니라는 말입니다. [[transcendence-of-e|e 는 초월수이다]]는 모든 차수에서 그렇다는 더 센 정리이고, (1)은 이차까지의 결론을 연분수만으로 따로 얻은 것입니다.

## 증명

:::idea
(1)은 항이 유계가 아니라는 것과 라그랑주의 연분수 정리이다. (2)는 분모가 $q$인 분수를 $q_n \le q < q_{n+1}$인 수렴분수와 견주고, $a_{n+1}$을 $n$으로, $n$을 $\ln q$로 어림한다. (3)은 (2)에서 $\ln q$를 $q$의 작은 거듭제곱으로 어림한다.
:::

:::hint[(2)에서 $n$과 $q$의 관계]
$q_n$은 피보나치 수 $F_{n+1}$ 이상이다. 피보나치 수는 두 칸마다 두 배 이상이 된다. 그러면 $q \ge q_n$에서 $n$의 위 끝이 나온다.
:::

:::hint[(3)의 상수]
$s > 0$일 때 $\ln q \le \dfrac{q^s}{s}$이다. $t - 1 \ge \ln t$에 $t = q^s$을 넣어 보라.
:::

:::proof
$a_k$, $p_k$, $q_k$는 [[continued-fraction-of-e|e 의 연분수 전개]]의 것이다. 곧 $a_0 = 2$이고 $m \ge 1$에서 $a_{3m-2} = a_{3m} = 1$, $a_{3m-1} = 2m$이며, 그 항목의 (2)에 의해 이 연분수의 값은 $e$이다. "행렬식"은 [[convergent-determinant-identity|수렴분수의 행렬식 항등식과 기약성]]을 가리키고, 그 (6)에 의해 (5)를 이 연분수에 쓴다.

**(1)의 증명.** (i) 이 연분수가 $n_0$부터 주기 $\ell$을 갖는다고 가정하자. [[periodic-continued-fraction|주기 연분수]]의 (1)에 의해 $k \ge n_0$인 모든 $a_k$는 $a_{n_0}, \dots, a_{n_0 + \ell - 1}$ 가운데 하나와 같다. 이 유한 개의 수보다 큰 자연수 $M$을 잡고 $m \ge M$이며 $3m - 1 \ge n_0$인 자연수 $m$을 잡으면 $a_{3m-1} = 2m > M$이므로 모순이다.

(ii) [[uniqueness-of-continued-fraction-expansion|무한 단순 연분수 표현의 유일성]]의 (2)에 의해 유리수를 값으로 갖는 무한 단순 연분수는 없으므로 $e$는 무리수이다. 같은 항목의 (1)에 의해 $e$의 연분수 전개는 위의 연분수이고, (i)에 의해 주기적이 아니다. [[lagrange-continued-fraction-theorem|라그랑주의 연분수 정리]]의 (8)에 의해 $e$는 이차 무리수가 아니다.

**(2)의 증명.** $p$를 정수, $q$를 자연수라 하자. $q_0 = 1 \le q$이고, 행렬식 (5)의 (iii)에 의해 $q_n \ge n$이므로 $q_n \le q$인 $n$은 $q$ 이하이다. 따라서 [[well-ordering-principle|정렬 원리]]의 (4)에 의해 $q_n \le q$인 $0$ 이상의 정수 $n$ 가운데 가장 큰 것이 있다. 그것을 $n$이라 하면 $q_n \le q < q_{n+1}$이다. $e$는 무리수이므로 [[convergents-are-best-approximations|수렴분수와 최선 근사]]의 (1)과 [[convergent-error-bounds|수렴분수의 오차 어림]]의 (1)에 의해
$$
\begin{aligned}
|qe - p| &\ge |q_n e - p_n| \\
&> \frac{1}{(a_{n+1} + 2)\, q_n} \\
&\ge \frac{1}{(a_{n+1} + 2)\, q}
\end{aligned}
$$
이다. $q$로 나누면
$$
\Bigl| e - \frac{p}{q} \Bigr| > \frac{1}{(a_{n+1} + 2)\, q^2} \qquad (*)
$$
이다.

*$a_{n+1}$의 어림.* $a_{n+1} \le \dfrac{2(n + 2)}{3}$이다. $n + 1 = 3m - 1$이면 $a_{n+1} = 2m$이고 $3m = n + 2$이므로 등호가 성립한다. 그렇지 않으면 $n + 1 \ge 1$이므로 $a_{n+1} = 1 < \dfrac{4}{3} \le \dfrac{2(n + 2)}{3}$이다.

*$n$의 어림.* $0$ 이상인 모든 정수 $j$에서 $F_{j+1} \ge 2^{(j-1)/2}$이다. $j = 0$이면 $1 \ge 2^{-1/2}$이고 $j = 1$이면 $1 \ge 1$이다. [[fibonacci-numbers|피보나치 수]]의 (2)에 의해 $F_{j+2} \ge F_{j+1}$이므로 $F_{j+3} = F_{j+2} + F_{j+1} \ge 2F_{j+1}$이고, 따라서 $j$에서 성립하면 $j + 2$에서도 성립한다. 행렬식 (5)의 (iii)에 의해
$$
q \ge q_n \ge F_{n+1} \ge 2^{(n-1)/2}
$$
이다. [[natural-logarithm|자연로그]]의 (3)과 [[real-power|양수의 실수 거듭제곱]]의 (4)의 (i)에 의해 $\ln q \ge \dfrac{n - 1}{2} \ln 2$이고, $\ln 2 > 0$이므로 $n \le \dfrac{2 \ln q}{\ln 2} + 1$이다.

두 어림을 합하면
$$
\begin{aligned}
a_{n+1} + 2 &\le \frac{2}{3}\Bigl( \frac{2 \ln q}{\ln 2} + 3 \Bigr) + 2 \\
&= \frac{1}{3}\Bigl( \frac{4 \ln q}{\ln 2} + 12 \Bigr)
\end{aligned}
$$
이다. $(*)$에 넣으면 (2)를 얻는다.

**(3)의 증명.** (1)에 의해 $e$는 무리수이므로 [[exponent-of-rational-approximation|지수 μ 로 근사되는 수]]의 (5)의 (ii)에 의해 $2$ 이하인 모든 양의 지수로 근사된다.

$\mu > 2$라 하자. $2 < \nu < \mu$인 실수 $\nu$를 잡고 $s = \nu - 2$로 둔다. $q$를 자연수라 하면 자연로그의 (6)과 양수의 실수 거듭제곱의 (4)의 (i)에 의해 $s \ln q = \ln(q^s) \le q^s - 1 < q^s$이다. 또 $q \ge 1$이고 $s > 0$이므로 양수의 실수 거듭제곱의 (6)의 (ii)와 (4)의 (iv)에 의해 $q^s \ge 1$이다. $K = \dfrac{4}{s \ln 2} + 12$로 두면 $K > 0$이고
$$
\frac{4 \ln q}{\ln 2} + 12 \le K q^s
$$
이다. (2)와 $q^s q^2 = q^{\nu}$에 의해 모든 정수 $p$와 모든 자연수 $q$에서
$$
\Bigl| e - \frac{p}{q} \Bigr| > \frac{3/K}{q^{\nu}}
$$
이다. 지수 μ 로 근사되는 수의 (3)을 $c = 3/K$, $N_0 = 1$에 쓰면 $e$는 지수 $\mu$로 근사되지 않는다.

특히 $e$는 지수 $3$으로 근사되지 않으므로 [[liouville-number|리우빌 수]]의 (2)에 의해 리우빌 수가 아니다. [[transcendence-of-e|e 는 초월수이다]]의 (2)에 의해 $e$는 초월수이다.
:::

## 예시와 반례

:::example[q = 1, 7, 71 에서의 거리]
각 분모에서 $e$에 가장 가까운 분수와의 거리를 (2)의 아래 끝과 견줍니다. 값은 유효숫자 둘로 반올림했습니다($0.25$는 정확한 값입니다).

| $p/q$ | 거리 | 아래 끝 |
|---|---|---|
| $3/1$ | $0.28$ | $0.25$ |
| $19/7$ | $0.0040$ | $0.0026$ |
| $193/71$ | $0.000028$ | $0.000016$ |

$q = 1$이면 $\ln 1 = 0$이므로 아래 끝은 $3/12 = 1/4$입니다. 세 분수는 큰 항 $a_2 = 2$, $a_5 = 4$, $a_8 = 6$의 바로 앞 수렴분수입니다.
:::

:::counterexample[로그를 뺀 아래 어림 c/q²]
"어떤 양의 실수 $c$가 있어 모든 분수에서 $|e - p/q| \ge c/q^2$"은 거짓입니다. $m \ge 1$이고 $k = 3m - 2$이면 $a_{k+1} = 2m$이므로 [[convergent-error-bounds|수렴분수의 오차 어림]]의 (1)에 의해 $|e - p_k/q_k| < \dfrac{1}{2m\,q_k^2}$입니다. $2m > 1/c$로 잡으면 어긋납니다. 실제로 $q^2\,|e - p/q|$의 값은 $19/7$에서 $0.195\cdots$, $193/71$에서 $0.141\cdots$, $2721/1001$에서 $0.110\cdots$으로 줄어듭니다. 그래서 (2)의 분모에는 $q$와 함께 끝없이 커지는 인수가 필요합니다.
:::

:::counterexample[q = 2 와 q = 3 에서 두 어림의 크기]
[[irrationality-of-e|e 는 무리수이다]]의 (3)은 $q \ge 2$에서 $|e - p/q| > \dfrac{1}{(q + 1)!}$이라고 말합니다. $q = 2$이면 이 아래 끝은 $1/6 = 0.166\cdots$이고 (2)의 아래 끝은 $3/64 = 0.0468\cdots$입니다. $q = 3$에서도 $1/24 = 0.0416\cdots$과 $0.0181\cdots$이어서 계승을 쓴 쪽이 더 셉니다. $q = 4$에서는 $1/120 = 0.00833\cdots$과 $3/320 = 0.00937\cdots$로 (2)가 더 세고, 그 뒤로는 계승이 훨씬 빨리 커지므로 계속 그렇습니다.
:::

## 확인 질문

:::check[분모가 1000 이하인 분수는 e 에 얼마나 가까울 수 있는가?]
(2)의 아래 끝은 $q$가 커지면 작아지므로, $q \le 1000$이면 거리는 $q = 1000$일 때의 아래 끝보다 큽니다. 그 값은 $0.0000000578\cdots$입니다. 따라서 이런 분수로는 $e$를 소수 여덟째 자리까지 맞힐 수 없습니다. 거기까지 맞으면 거리가 $0.00000001$보다 작아야 하기 때문입니다.
:::

:::check[(3)은 e 가 초월수라는 것에서 바로 나오는가?]
나오지 않습니다. 리우빌 수도 초월수이지만 모든 양의 지수로 근사됩니다. 거꾸로, $2$보다 큰 지수로 근사되지 않는다고 해서 초월수인 것도 아닙니다. $\sqrt{2}$가 그런 대수적 수입니다([[liouville-approximation-theorem|리우빌의 근사 정리]]의 (3)에서 차수가 $2$인 경우). (3)은 $e$의 연분수의 항이 천천히 커진다는 구체적인 정보에서 나왔습니다.
:::

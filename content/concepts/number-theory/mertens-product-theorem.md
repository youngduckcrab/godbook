---
title: 메르텐스의 곱 정리
title_en: Mertens' Product Theorem
aliases: [메르텐스의 셋째 정리, 메르텐스의 제3 정리, 소수에 걸친 곱과 로그, Mertens' third theorem, Mertens' product formula]
kind: theorem
field: number-theory
msc: ["11N05"]
level: undergrad
summary: 2 이상인 정수 N 에서 곱 ∏_{p≤N}(1 − 1/p) 에 ln N 을 곱한 수가 양의 상수 c = exp(−B − H) 의 exp(±9/ln N) 배 사이에 있음을 증명한다. 여기서 B 는 메르텐스의 제2 정리의 상수이고 H 는 소수에 걸친 −ln(1 − 1/p) − 1/p 의 급수의 합이다. 따라서 그 수열은 c 로 수렴한다.
requires: [set, function, finite-set, prime-number, mathematical-induction, absolute-value, real-number-arithmetic, real-order-axioms, order-properties-of-reals, archimedean-property, sequence, limit-of-sequence, limit-of-sum-and-product, finite-sum-of-reals, splitting-and-shifting-finite-sums, linearity-and-order-of-finite-sums, telescoping-sum, sum-over-a-finite-set, sum-of-a-series, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, sequences-and-continuity, prime-counting, euler-product-inequality, mertens-second-theorem]
proof: full
sources:
  - ref: villarino-mertens-proof
    loc: 1.3절 'Mertens' 의 Theorem 2 와 각주 2 (pp. 3–4), 3.3절의 (3.3.4) (p. 10), 3.7절 'The Formula for the Constant H' (pp. 24–25)
    checked: original
    note: "출처의 각주 2 는 메르텐스가 같은 논문에서 ∏_{p⩽G} (1 − 1/p)^{-1} = e^{γ + δ′} ln G 이고 |δ′| < 4/ln(G + 1) + 2/(G ln G) + 1/(2G) 임을 보였다고 적고(G 의 범위는 적지 않는다), 그 다룸에 출처가 다루는 정리에 없는 새로운 것이 없으므로 이 글에서는 논하지 않는다고 적는다(p. 4). 이 항목은 같은 곱을 역수 없이 다루어 ∏_{p≤N}(1 − 1/p) ln N 을 c = exp(−B − H) 의 exp(±9/ln N) 배 사이에 둔다. 출처의 상수 e^{γ} 에 해당하는 c = e^{−γ} 는 이 항목이 증명하지 않는다. 출처 (3.3.4)는 H 를 Σ_{k⩾2} (1/k) Σ_p p^{−k} 로 정의하는데(p. 10), 이것은 −ln(1 − 1/p) − 1/p 를 1/(kp^k) 의 급수로 펼쳐 소수에 걸쳐 더한 것이어서 이 항목의 H 와 같은 수이다. 이 항목은 그 펼침을 쓰지 않고 자연로그의 어림으로 0 < h_p < 1/(p(p − 1)) 만 쓴다. 출처 3.7절은 H ≈ 0.31571845205 와 B = γ − H ≈ 0.2614972128 을 적는다(p. 25). 예시 '수치로 본 곱'은 이 두 값으로 c 를 어림한다."
  - ref: mestrovic-infinitude-of-primes-survey
    loc: 2.4절, 메르텐스의 셋째 정리를 소개하는 문단 (p. 20)
    checked: original
    note: "출처는 2.4절의 Remarks 에서 메르텐스의 셋째 정리를 ∏_{p≤n}(1 − 1/p) 가 e^{−γ}/log n 과 점근적으로 같다는 꼴로 적고, 1954년 야글롬 형제가 e^{−γ} 대신 다른 상수 c 를 둔 꼴을 초등적인 기하적 방법으로 증명했다고 소개한다. 이 항목의 (5)도 극한을 e^{−γ} 로 정하지 않고 상수 c 로 두는 같은 종류의 진술이다. 출처는 증명을 적지 않는다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. N = 2…10⁵ 에서 세 정리의 어림 재계산, 조건부 정리의 출처 주장 원문 검색."
added: 2026-12-15
---

:::statement
소수, 소수 위의 합 $\sum_{p \le N}$은 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, 곱 $\prod_{p \le N} \bigl(1 - \frac{1}{p}\bigr)$은 [[euler-product-inequality|오일러 곱의 부등식]]의 것이며, $\ln$, $\exp$는 [[natural-logarithm|자연로그]]와 [[exponential-function|지수함수]]의 것이다. 급수의 합 $\sum_{n=m}^{\infty}$와 1부터 다시 번호 붙인 수열은 [[sum-of-a-series|급수의 합]]의 것이다. $B$는 [[mertens-second-theorem|메르텐스의 제2 정리]]의 (3)의 실수이고, $S(N) = \sum_{p \le N} \frac{1}{p}$이다.

소수 $p$에 대하여
$$
h_p = -\ln\Bigl(1 - \frac{1}{p}\Bigr) - \frac{1}{p}
$$
로 두고, 정수 $n \ge 2$에 대하여 $n$이 소수이면 $\eta_n = h_n$, 아니면 $\eta_n = 0$으로 둔다. 또 정수 $N \ge 2$에 대하여
$$
Q_N = \prod_{p \le N} \Bigl(1 - \frac{1}{p}\Bigr) \cdot \ln N
$$
로 둔다. 이름 $S(N)$, $h_p$, $\eta_n$, $Q_N$은 이 진술 안에서 쓰는 이름이다. 다음이 성립한다. 아래에서 $N$은 $2$ 이상인 정수이다.

1. (한 소수의 몫) 소수 $p$에서 $0 < h_p < \dfrac{1}{p(p - 1)}$이다.
2. (상수 $H$) $\sum_{n=2}^{N} \eta_n = \sum_{p \le N} h_p$이다. $n \ge 2$에서 정해진 항 $\eta_n$의 급수는 수렴한다. 실수
   $$
   H = \sum_{n=2}^{\infty} \eta_n
   $$
   로 두면 $0 < H \le 1$이고
   $$
   0 \le H - \sum_{p \le N} h_p \le \frac{1}{N}
   $$
   이다. 이름 $H$는 이 항목과 이 항목을 인용하는 항목에서 이 수를 가리킨다.
3. (로그의 등식과 어림)
   $$
   \begin{aligned}
   \ln Q_N &= -\bigl(S(N) - \ln \ln N\bigr) \\
   &\qquad - \sum_{p \le N} h_p
   \end{aligned}
   $$
   이고
   $$
   \bigl| \ln Q_N + B + H \bigr| < \frac{9}{\ln N}
   $$
   이다.
4. (**메르텐스의 곱 정리**, Mertens' product theorem) 양의 실수 $c = \exp(-B - H)$에 대하여
   $$
   \begin{aligned}
   c \exp\Bigl(-\frac{9}{\ln N}\Bigr) &< Q_N \\
   &< c \exp\Bigl(\frac{9}{\ln N}\Bigr)
   \end{aligned}
   $$
   이다. 이름 $c$는 이 항목과 이 항목을 인용하는 항목에서 이 수를 가리킨다.
5. (극한) $n \ge 2$에서 정해진 항 $Q_n$을 1부터 다시 번호 붙인 수열은 $c$로 수렴한다.
:::

:::english
Primes and sums over primes $\sum_{p \le N}$ are as in the entry on the set and number of primes up to $x$; the product $\prod_{p \le N} \bigl(1 - \frac{1}{p}\bigr)$ is as in the entry on the Euler product inequality; $\ln$ and $\exp$ are the natural logarithm and the exponential function. The sum of a series $\sum_{n=m}^{\infty}$ and the sequence renumbered from 1 are as in the entry on sums of series. $B$ is the real number of (3) of Mertens' second theorem, and $S(N) = \sum_{p \le N} \frac{1}{p}$.

For a prime $p$ put
$$
h_p = -\ln\Bigl(1 - \frac{1}{p}\Bigr) - \frac{1}{p},
$$
and for an integer $n \ge 2$ put $\eta_n = h_n$ if $n$ is prime and $\eta_n = 0$ otherwise. For an integer $N \ge 2$ put
$$
Q_N = \prod_{p \le N} \Bigl(1 - \frac{1}{p}\Bigr) \cdot \ln N.
$$
The names $S(N)$, $h_p$, $\eta_n$, $Q_N$ are used only within this statement. Then the following hold, where $N$ is an integer with $N \ge 2$.

1. (The contribution of one prime) For a prime $p$, $0 < h_p < \dfrac{1}{p(p - 1)}$.
2. (The constant $H$) $\sum_{n=2}^{N} \eta_n = \sum_{p \le N} h_p$. The series of the terms $\eta_n$, defined for $n \ge 2$, converges. Putting
   $$
   H = \sum_{n=2}^{\infty} \eta_n,
   $$
   we have $0 < H \le 1$ and
   $$
   0 \le H - \sum_{p \le N} h_p \le \frac{1}{N}.
   $$
   The name $H$ denotes this number in this entry and in the entries that cite it.
3. (An identity and an estimate for the logarithm)
   $$
   \begin{aligned}
   \ln Q_N &= -\bigl(S(N) - \ln \ln N\bigr) \\
   &\qquad - \sum_{p \le N} h_p,
   \end{aligned}
   $$
   and
   $$
   \bigl| \ln Q_N + B + H \bigr| < \frac{9}{\ln N}.
   $$
4. (**Mertens' product theorem**) For the positive real number $c = \exp(-B - H)$,
   $$
   \begin{aligned}
   c \exp\Bigl(-\frac{9}{\ln N}\Bigr) &< Q_N \\
   &< c \exp\Bigl(\frac{9}{\ln N}\Bigr).
   \end{aligned}
   $$
   The name $c$ denotes this number in this entry and in the entries that cite it.
5. (The limit) The sequence obtained by renumbering from 1 the terms $Q_n$, defined for $n \ge 2$, converges to $c$.
:::

## 직관

$1 - \frac1p$의 곱은 로그를 취하면 $\ln\bigl(1 - \frac1p\bigr)$의 합이 되고, 이것은 거의 $-\frac1p$입니다. 그래서 곱의 로그는 거의 $-S(N)$이고, 메르텐스의 제2 정리에 의해 $-S(N)$은 $-\ln \ln N - B$에 가깝습니다. 지수를 취하면 곱은 대략 $e^{-B}/\ln N$입니다.

"거의"의 차이가 $h_p$입니다. $h_p$는 $1/p^2$ 정도로 작아서 모든 소수에 걸쳐 더해도 유한한 수 $H$가 되고, 이 차이가 상수에 $e^{-H}$를 한 번 더 곱합니다. 그래서 극한은 $e^{-B}$가 아니라 그보다 작은 $c = e^{-B-H}$입니다. 제2 정리의 오차 $8/\ln N$에 $H$의 꼬리 $1/N$이 더해져 로그의 오차가 $9/\ln N$이 됩니다.

## 증명

:::idea
곱의 로그를 소수 위의 합으로 바꾸고, $\ln\bigl(1 - \frac1p\bigr) = -\frac1p - h_p$로 나눈 뒤 제2 정리와 $H$의 꼬리 어림을 더한다.
:::

:::hint
$x = 1 - \frac1p$에 자연로그의 어림 $1 - \frac1x < \ln x < x - 1$을 쓰면 $h_p$의 두 쪽이 나옵니다.
:::

:::proof
**(1)** 소수 $p$에서 $p \ge 2$이므로 $x = 1 - \frac1p$는 $0 < x < 1$이고 $x \ne 1$이다. [[natural-logarithm|자연로그]]의 (6)에 의해 $1 - \frac1x < \ln x < x - 1$이다. $x - 1 = -\frac1p$이므로 $\ln x < -\frac1p$, 곧 $0 < h_p$이다. $\frac1x = \frac{p}{p-1}$이므로 $1 - \frac1x = -\frac{1}{p - 1}$이고, $-\ln x < \frac{1}{p-1}$에서
$$
h_p < \frac{1}{p - 1} - \frac{1}{p} = \frac{1}{p(p - 1)}
$$
이다.

**(2)** 첫 등식은 $N$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $N = 2$이면 $2$는 소수이고 $\operatorname{Pr}(1) = \emptyset$이므로 [[prime-counting|x 이하인 소수의 집합과 개수]]의 (4)의 (i), (ii)에 의해 $\sum_{p \le 2} h_p = h_2 = \eta_2$이다. $N$에서 성립하면, 같은 (4)의 (ii)를 $n = N + 1$에 쓰고 [[finite-sum-of-reals|실수의 유한 합]]의 정의 $\sum_{n=2}^{N+1} \eta_n = \sum_{n=2}^{N} \eta_n + \eta_{N+1}$을 쓰면, $N + 1$이 소수이든 아니든 $N + 1$에서도 성립한다.

$n \ge 2$에서 (1)에 의해 $0 \le \eta_n < \frac{1}{n(n - 1)} = \frac{1}{n-1} - \frac1n$이다(소수가 아니면 $\eta_n = 0$). [[telescoping-sum|망원 합]]의 (2)와 [[splitting-and-shifting-finite-sums|유한 합의 쪼개기와 첨자 옮기기]]의 (2)로, 정수 $a \ge 2$와 $k \ge a - 1$에서
$$
\begin{aligned}
\sum_{n=a}^{k} \Bigl(\frac{1}{n - 1} - \frac{1}{n}\Bigr) &= \frac{1}{a - 1} - \frac{1}{k} \\
&\le \frac{1}{a - 1}
\end{aligned}
$$
이다($k = a - 1$이면 빈 합 $0$). [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (3)에 의해 $\sum_{n=a}^{k} \eta_n \le \frac{1}{a - 1}$이다.

$a = 2$로 두면 부분합이 모두 $1$ 이하이므로, [[sum-of-a-series|급수의 합]]의 (4)의 (ii)에 의해 $\eta_n$의 급수는 수렴하고 $H \le 1$이다. 급수의 합의 (2)를 $m = 2$, $K = N$에 쓰면 $H - \sum_{n=2}^{N} \eta_n = \sum_{n=N+1}^{\infty} \eta_n$이고, $a = N + 1$로 둔 위의 어림과 급수의 합의 (4)의 (ii)에 의해 이 꼬리는 $0$ 이상 $\frac1N$ 이하이다. 첫 등식으로 $\sum_{n=2}^{N} \eta_n$을 $\sum_{p \le N} h_p$로 바꾸면 둘째 부등식이다. $N = 2$에서 $H \ge \eta_2 = h_2 > 0$이다.

**(3)** 오일러 곱의 부등식의 (1)에 의해 곱 $P = \prod_{p \le N} \bigl(1 - \frac1p\bigr)$은 양수이고, $N \ge 2$이므로 $0 < \ln N$이다. $Q_N = P \ln N$이다. [[laws-of-logarithm|로그의 성질]]의 (1)과 오일러 곱의 부등식의 (2)에 의해
$$
\begin{aligned}
\ln Q_N &= \ln P + \ln \ln N \\
&= \sum_{p \le N} \ln\Bigl(1 - \frac1p\Bigr) \\
&\qquad + \ln \ln N
\end{aligned}
$$
이다. 소수 $p$마다 $\ln\bigl(1 - \frac1p\bigr) = -\frac1p - h_p$이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i)에 의해 $\sum_{p \le N} \ln\bigl(1 - \frac1p\bigr) = -S(N) - \sum_{p \le N} h_p$이고, 첫 등식이 나온다.

그러면
$$
\begin{aligned}
&\ln Q_N + B + H \\
&\quad = -\bigl(S(N) - \ln \ln N - B\bigr) \\
&\qquad + \Bigl(H - \sum_{p \le N} h_p\Bigr)
\end{aligned}
$$
이다. 메르텐스의 제2 정리의 (4)에 의해 첫 괄호의 절댓값은 $\frac{8}{\ln N}$보다 작고, (2)에 의해 둘째 괄호는 $0$ 이상 $\frac1N$ 이하이다. 자연로그의 (6)에 의해 $\ln N \le N - 1 < N$이므로 $\frac1N < \frac{1}{\ln N}$이다. [[absolute-value|절댓값]]의 삼각부등식으로 $|\ln Q_N + B + H| < \frac{8}{\ln N} + \frac{1}{\ln N} = \frac{9}{\ln N}$이다.

**(4)** [[exponential-function|지수함수]]의 (1)에 의해 $0 < c$이다. $\delta = \ln Q_N + B + H$로 두면 (3)에 의해 $-\frac{9}{\ln N} < \delta < \frac{9}{\ln N}$이다. 지수함수의 (1)과 [[laws-of-exponential-function|지수함수의 법칙]]의 (1)에 의해
$$
\begin{aligned}
Q_N &= \exp(\ln Q_N) \\
&= \exp\bigl((-B - H) + \delta\bigr) \\
&= c \exp(\delta)
\end{aligned}
$$
이다. 지수함수의 (2)에 의해 $\exp\bigl(-\frac{9}{\ln N}\bigr) < \exp(\delta) < \exp\bigl(\frac{9}{\ln N}\bigr)$이고, 양수 $c$를 곱하면 (4)이다.

**(5)** 자연수 $j$에서 $N = j + 1$로 둔 (4)의 $\delta$를 $\delta_j$라 하면, 1부터 다시 번호 붙인 수열의 $j$번째 항은 $c \exp(\delta_j)$이고 $|\delta_j| < \frac{9}{\ln(j + 1)}$이다. 메르텐스의 제2 정리의 (5)의 증명과 같이, 양의 실수 $\varepsilon$마다 [[laws-of-logarithm|로그의 성질]]의 (5)와 [[archimedean-property|아르키메데스 성질]]의 (1)로 자연수 $J$를 잡으면 $j \ge J$에서 $\frac{9}{\varepsilon} < \ln(j + 1)$이므로 $|\delta_j| < \varepsilon$이다. 따라서 $(\delta_j)$는 $0$으로 수렴한다. 지수함수의 (2)에 의해 $\exp$는 $0$에서 연속이므로 [[sequences-and-continuity|수열과 연속]]의 (2)에 의해 $(\exp(\delta_j))$는 $\exp(0) = 1$로 수렴하고, [[limit-of-sum-and-product|합과 곱의 극한]]의 (5)에 의해 $(c \exp(\delta_j))$는 $c$로 수렴한다.
:::

## 예시와 반례

:::example[수치로 본 곱]
계산하면 $Q_N = \prod_{p \le N} \bigl(1 - \frac1p\bigr) \cdot \ln N$은 $N = 10$에서 약 $0.5263$, $N = 100$에서 약 $0.5541$, $N = 1000$에서 약 $0.5593$, $N = 10^6$에서 약 $0.5614$입니다. Villarino 의 해설이 적는 값 $B \approx 0.2614972$, $H \approx 0.3157185$를 넣으면 $c = \exp(-B - H) \approx 0.5615$입니다. (4)가 주는 구간은 $N = 10^6$에서도 $\exp(\pm 9/\ln 10^6) \approx \exp(\pm 0.651)$배로 넓어서, 실제의 가까움은 이 부등식보다 훨씬 좋습니다.
:::

:::counterexample[1 − 1/p 를 exp(−1/p) 로 바꾸면]
$1 - \frac1p$와 $\exp(-\frac1p)$는 $p$가 클 때 거의 같으므로 곱의 극한도 같으리라 생각하기 쉽습니다. 그러나 $1 - \frac1p$ 대신 $\exp(-\frac1p)$를 같은 재귀로 곱해 가면, [[laws-of-exponential-function|지수함수의 법칙]]의 (1)을 한 칸씩 써서 그 곱은 $\exp(-S(N))$이 되고, 여기에 $\ln N = \exp(\ln \ln N)$을 곱하면 $\exp\bigl(-(S(N) - \ln \ln N)\bigr)$입니다. 메르텐스의 제2 정리의 (5)와 지수함수의 연속에 의해 이것은 $\exp(-B) = c \exp(H)$로 수렴하고, (2)의 $H > 0$ 때문에 $c$보다 큽니다. 소수마다의 작은 차이 $h_p$가 모여 극한을 $e^{H}$배 바꿉니다.
:::

## 역사와 맥락

Villarino 의 해설에 따르면 메르텐스는 1874년의 같은 논문에서 이 곱의 역수가 $e^{\gamma} \ln G$ 정도라는 것을 명시적인 오차와 함께 보였고, Meštrović 는 이것을 메르텐스의 셋째 정리라 부르며 $e^{-\gamma}/\log n$과 점근적으로 같다는 꼴로 소개합니다. 여기서 $\gamma$는 오일러–마스케로니 상수입니다. 이 항목의 $c$가 $e^{-\gamma}$와 같다는 것은 증명하지 않았습니다. 이것을 보이려면 $B$와 $H$를 $\gamma$와 잇는 별도의 계산이 필요하고, Villarino 는 메르텐스가 그 계산을 제타 함수로 했다고 소개합니다.

## 확인 질문

:::check[$N = 3$ 에서 곱에 $\ln N$ 을 곱한 값은?]
$\bigl(1 - \frac12\bigr)\bigl(1 - \frac13\bigr) = \frac13$이므로 $\frac{\ln 3}{3} \approx 0.3662$입니다. $c \approx 0.5615$와 꽤 떨어져 있지만 (4)의 구간 $c\exp(\pm 9/\ln 3)$은 이것을 넉넉히 품습니다.
:::

:::check[$H \le 1$ 은 어디서 오는가?]
(1)에 의해 소수 $p$의 몫 $h_p$는 $\frac{1}{p-1} - \frac1p$보다 작고, 소수가 아닌 $n$의 몫은 $0$입니다. 그래서 부분합은 $\sum_{n=2}^{k} \bigl(\frac{1}{n-1} - \frac1n\bigr) = 1 - \frac1k$ 이하이고, 극한 $H$는 $1$ 이하입니다. 실제 값은 약 $0.3157$입니다.
:::

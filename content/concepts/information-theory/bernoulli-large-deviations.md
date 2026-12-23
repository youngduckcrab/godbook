---
title: 베르누이 시행의 큰 편차
title_en: Large Deviations for Bernoulli Trials
aliases: [이항분포의 꼬리 어림, 동전 던지기의 큰 편차, large deviations for coin tossing, exponential tail bound for the binomial distribution]
kind: theorem
field: information-theory
msc: ["60F10", "94A15"]
level: undergrad
summary: 성공 확률이 p 인 시행을 n번 할 때 성공의 비율이 p 보다 큰 c 이상일 확률은, 성공 확률이 c 와 p 인 두 점 분포의 상대 엔트로피의 n 배에 음의 부호를 붙여 지수로 올린 수를 넘지 않는다. 비율이 p 보다 작은 c 이하일 확률도 같다. 확률의 로그를 n 으로 나눈 값은 그 상대 엔트로피에 음의 부호를 붙인 수로 수렴한다.
requires: [set, injective-surjective-bijective, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, finite-product-of-reals, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, upper-bound-and-supremum, basic-limits, limit-is-unique, open-ball, interior-and-closure, closure-in-a-metric-space, discrete-probability-space, properties-of-probability, product-probability-space, uniform-distribution, entropy-of-a-finite-distribution, binary-entropy-function, relative-entropy, self-information-and-aep, type-of-a-string, sanov-theorem]
proof: full
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "3절 (3.17) (p.33), 5절 (5.10)–(5.13)과 (5.13) 다음 문장 (p.43), 7절 Exercise 7.1 (p.64), Theorem 7.2 (7.6), (7.7), Exercise 7.3, Proposition 7.4 (p.65)"
    checked: original
    note: "출처는 공평한 동전에서 LN ≥ x(x > 1/2)인 확률의 로그를 N 으로 나눈 것의 극한이 −I(x)임을 Corollary 5.3 의 예로 적는다. I(x)(5.12)는 이 항목의 (1)의 (ii)의 식이다. 7절의 Exercise 7.1 (7.3)도 같은 식이고, (3.17)은 아무 알파벳의 균등 분포에서 적은 것이다. (5.13)은 끝에 '> 0' 을 붙이는데, I(x)가 양수이므로 −I(x)는 음수이다. 이 항목의 (4)는 7절의 크라메르 정리 (7.6), (7.7)에서 A = {0, 1} 이고 E(a) = a 인 경우이다. Exercise 7.3 은 공평한 동전에서 이 극한을 이항계수의 합과 스털링 공식으로 증명하는 길을 적는다. (1)의 (iii)의 끝 문장은 Proposition 7.4 의 넷째 문장에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
성공 확률이 $p$인 $n$번의 베르누이 시행의 확률공간과 성공 횟수 $k(\omega)$는 [[product-probability-space|곱 확률공간과 베르누이 시행]]의 것이다. $\operatorname{PM}(\{0, 1\})$은 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, $\operatorname{D}$는 [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 것이며, $\operatorname{h}$는 [[binary-entropy-function|이진 엔트로피 함수]]이다. $\ln$과 $\exp$는 [[natural-logarithm|자연로그]]와 [[exponential-function|지수함수]]이다. $p$는 $0 < p < 1$인 실수이고 $n$은 자연수이다.

$0 \le c \le 1$인 실수 $c$에 대하여 $\beta_c(1) = c$, $\beta_c(0) = 1 - c$로 정한 함수를 $\beta_c \in \operatorname{PM}(\{0, 1\})$로 쓴다. $\beta_p$의 값은 모두 양수이므로 $\beta_c$는 $\beta_p$로 지배된다. $n$번의 시행의 확률을 $P_n$으로 쓴다. $c$가 실수일 때 $P_n(k \ge nc)$와 $P_n(k \le nc)$는 성공 횟수가 $nc$ 이상일 확률과 $nc$ 이하일 확률이다.

다음이 성립한다.

1. (두 점 분포의 상대 엔트로피)
   - (i) $0 < c < 1$이면
     $$
     \begin{aligned}
     &\operatorname{D}(\beta_c \,\|\, \beta_p) \\
     &= c \ln \frac{c}{p} + (1 - c) \ln \frac{1 - c}{1 - p}
     \end{aligned}
     $$
     이고, $\operatorname{D}(\beta_1 \,\|\, \beta_p) = -\ln p$, $\operatorname{D}(\beta_0 \,\|\, \beta_p) = -\ln(1 - p)$이다. $c \ne p$이면 $\operatorname{D}(\beta_c \,\|\, \beta_p) > 0$이다.
   - (ii) $p = 1/2$이면 $\operatorname{D}(\beta_c \,\|\, \beta_p) = \ln 2 - \operatorname{h}(c)$이다.
   - (iii) $0 < c < 1$이고 $0 \le y \le 1$이면
     $$
     \begin{aligned}
     &\operatorname{D}(\beta_y \,\|\, \beta_p) \\
     &= \operatorname{D}(\beta_c \,\|\, \beta_p) + \operatorname{D}(\beta_y \,\|\, \beta_c) \\
     &\quad + (y - c) \ln \frac{c(1 - p)}{p(1 - c)}
     \end{aligned}
     $$
     이다. 따라서 $p \le c \le y$이거나 $y \le c \le p$이면 $\operatorname{D}(\beta_y \,\|\, \beta_p) \ge \operatorname{D}(\beta_c \,\|\, \beta_p)$이다.
2. (위쪽 꼬리) $p < c \le 1$이면
   $$
   \begin{aligned}
   &P_n(k \ge nc) \\
   &\quad \le \exp(-n\operatorname{D}(\beta_c \,\|\, \beta_p))
   \end{aligned}
   $$
   이다.
3. (아래쪽 꼬리) $0 \le c < p$이면
   $$
   \begin{aligned}
   &P_n(k \le nc) \\
   &\quad \le \exp(-n\operatorname{D}(\beta_c \,\|\, \beta_p))
   \end{aligned}
   $$
   이다.
4. (극한) $p < c \le 1$이면 모든 $n$에서 $P_n(k \ge nc) > 0$이고
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \frac{1}{n} \ln P_n(k \ge nc) \\
   &\quad = -\operatorname{D}(\beta_c \,\|\, \beta_p)
   \end{aligned}
   $$
   이다. $0 \le c < p$이면 모든 $n$에서 $P_n(k \le nc) > 0$이고
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \frac{1}{n} \ln P_n(k \le nc) \\
   &\quad = -\operatorname{D}(\beta_c \,\|\, \beta_p)
   \end{aligned}
   $$
   이다.
:::

:::english
The probability space of $n$ Bernoulli trials with success probability $p$ and the number of successes $k(\omega)$ are as in the entry on product probability spaces. $\operatorname{PM}(\{0, 1\})$ is as in the entry on the entropy of a finite distribution, $\operatorname{D}$ is the relative entropy, $\operatorname{h}$ is the binary entropy function, and $\ln$ and $\exp$ are the natural logarithm and the exponential function. $p$ is a real number with $0 < p < 1$ and $n$ is a natural number.

For a real number $c$ with $0 \le c \le 1$ we write $\beta_c \in \operatorname{PM}(\{0, 1\})$ for the function with $\beta_c(1) = c$ and $\beta_c(0) = 1 - c$. The values of $\beta_p$ are positive, so $\beta_c$ is dominated by $\beta_p$. The probability for $n$ trials is written $P_n$. For a real number $c$, $P_n(k \ge nc)$ and $P_n(k \le nc)$ are the probabilities that the number of successes is at least $nc$ and at most $nc$.

1. (Relative entropy of two-point distributions)
   - (i) If $0 < c < 1$, then
     $$
     \begin{aligned}
     &\operatorname{D}(\beta_c \,\|\, \beta_p) \\
     &= c \ln \frac{c}{p} + (1 - c) \ln \frac{1 - c}{1 - p},
     \end{aligned}
     $$
     and $\operatorname{D}(\beta_1 \,\|\, \beta_p) = -\ln p$, $\operatorname{D}(\beta_0 \,\|\, \beta_p) = -\ln(1 - p)$. If $c \ne p$, then $\operatorname{D}(\beta_c \,\|\, \beta_p) > 0$.
   - (ii) If $p = 1/2$, then $\operatorname{D}(\beta_c \,\|\, \beta_p) = \ln 2 - \operatorname{h}(c)$.
   - (iii) If $0 < c < 1$ and $0 \le y \le 1$, then
     $$
     \begin{aligned}
     &\operatorname{D}(\beta_y \,\|\, \beta_p) \\
     &= \operatorname{D}(\beta_c \,\|\, \beta_p) + \operatorname{D}(\beta_y \,\|\, \beta_c) \\
     &\quad + (y - c) \ln \frac{c(1 - p)}{p(1 - c)}.
     \end{aligned}
     $$
     Hence $\operatorname{D}(\beta_y \,\|\, \beta_p) \ge \operatorname{D}(\beta_c \,\|\, \beta_p)$ if $p \le c \le y$ or $y \le c \le p$.
2. (Upper tail) If $p < c \le 1$, then
   $$
   \begin{aligned}
   &P_n(k \ge nc) \\
   &\quad \le \exp(-n\operatorname{D}(\beta_c \,\|\, \beta_p)).
   \end{aligned}
   $$
3. (Lower tail) If $0 \le c < p$, then
   $$
   \begin{aligned}
   &P_n(k \le nc) \\
   &\quad \le \exp(-n\operatorname{D}(\beta_c \,\|\, \beta_p)).
   \end{aligned}
   $$
4. (Limits) If $p < c \le 1$, then $P_n(k \ge nc) > 0$ for all $n$ and
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \frac{1}{n} \ln P_n(k \ge nc) \\
   &\quad = -\operatorname{D}(\beta_c \,\|\, \beta_p).
   \end{aligned}
   $$
   If $0 \le c < p$, then $P_n(k \le nc) > 0$ for all $n$ and
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \frac{1}{n} \ln P_n(k \le nc) \\
   &\quad = -\operatorname{D}(\beta_c \,\|\, \beta_p).
   \end{aligned}
   $$
:::

## 직관

공평한 동전을 $n$번 던지면 앞면의 비율은 $1/2$ 근처에 있기 마련입니다. 비율이 $3/4$ 이상일 확률은 $n$이 커지면 $0$으로 가는데, 얼마나 빨리 갈까요? 큰 수의 법칙을 증명할 때 쓴 분산의 어림은 $1/n$에 비례하는 한계를 줍니다. (2)는 훨씬 강하게, 던질 때마다 일정한 비율로 한계가 줄어든다고 말합니다. 그 비율을 정하는 수가 상대 엔트로피입니다.

(2)의 증명은 "성공 확률이 $c$였다면"이라고 바꾸어 생각합니다. 성공이 $nc$번 이상인 결과 $\omega$를 하나 잡으면, 성공 확률이 $p$일 때 $\omega$가 나올 확률은 $c$일 때 나올 확률의 $\exp(-n\operatorname{D}(\beta_c \,\|\, \beta_p))$배 이하입니다. 그런 $\omega$를 모두 더해도, $c$일 때의 확률의 합은 $1$을 넘지 못합니다.

[[sanov-theorem|사노프 정리]]의 (1)을 써도 위의 한계를 얻지만 앞에 $(n + 1)^2$이 붙습니다. 여기서는 그 인수가 필요 없습니다. (4)는 이 한계의 지수가 더 나아질 수 없다는 뜻입니다.

## 증명

:::idea
(1)의 (iii)은 정의를 펼친 식이다. (2)는 결과마다 두 확률의 비를 (1)의 식으로 어림한다. (3)은 성공과 실패를 바꾸면 (2)이다. (4)는 두 글자의 사노프 정리이다.
:::

:::hint
$\omega$에서 성공 횟수가 $k$이면 두 확률의 비는 $\frac{p^k(1 - p)^{n-k}}{c^k(1 - c)^{n-k}}$이다. $k \ge nc$일 때 이 비가 가장 큰 것은 언제인가?
:::

:::proof
$D_c = \operatorname{D}(\beta_c \,\|\, \beta_p)$로 줄여 쓰고, $0 < c < 1$이면 $\lambda_c = \ln \frac{c(1 - p)}{p(1 - c)}$로 둔다. [[laws-of-logarithm|로그의 성질]]의 (1), (2)에 의해
$$
\lambda_c = \ln \frac{c}{p} - \ln \frac{1 - c}{1 - p}
$$
이다. $p \le c$이면 $p(1 - c) \le c(1 - p)$이므로 $\lambda_c \ge 0$이고, $c \le p$이면 $\lambda_c \le 0$이다.

**(1)의 증명.** (i) 식은 상대 엔트로피의 정의이다. $\operatorname{supp} \beta_1 = \{1\}$이고 $\operatorname{supp} \beta_0 = \{0\}$이다. $c \ne p$이면 $\beta_c \ne \beta_p$이므로 상대 엔트로피의 (2)에 의해 값이 양수이다. (ii) $\beta_{1/2}$는 $\{0, 1\}$ 위의 균등 분포이므로 상대 엔트로피의 (3)과 이진 엔트로피 함수의 (2)의 (i)에 의해 성립한다. (iii) $0 < c < 1$이므로 $\beta_y$는 $\beta_c$로 지배된다. 상대 엔트로피의 (2)에 의해
$$
\begin{aligned}
&\operatorname{D}(\beta_y \,\|\, \beta_p) - \operatorname{D}(\beta_y \,\|\, \beta_c) \\
&= y \ln \frac{c}{p} + (1 - y) \ln \frac{1 - c}{1 - p}
\end{aligned}
$$
이다($y$가 $0$이나 $1$이어도 계수가 $0$인 항이 더해질 뿐이다). 여기서 $y = c$일 때의 값 $D_c$를 빼면
$$
\begin{aligned}
&(y - c) \ln \frac{c}{p} - (y - c) \ln \frac{1 - c}{1 - p} \\
&= (y - c) \lambda_c
\end{aligned}
$$
이다. 끝 문장의 두 경우에 $(y - c)\lambda_c \ge 0$이고 $\operatorname{D}(\beta_y \,\|\, \beta_c) \ge 0$이다.

**(2)의 증명.** $c = 1$이면 $k(\omega) \ge n$인 $\omega$는 모든 값이 $1$인 열 하나이고 확률은 $p^n = \exp(-nD_1)$이다. $p < c < 1$이라 하자. 성공 확률이 $p$, $c$인 $n$번의 베르누이 시행의 확률 질량 함수를 $m_p$, $m_c$로 쓰자. $k = k(\omega) \ge nc$이면 [[product-probability-space|곱 확률공간과 베르누이 시행]]의 (5)의 (ii)에 의해
$$
\begin{aligned}
&\ln \frac{m_p(\omega)}{m_c(\omega)} \\
&= -k \ln \frac{c}{p} - (n - k) \ln \frac{1 - c}{1 - p} \\
&= -nD_c - (k - nc)\lambda_c \\
&\le -nD_c
\end{aligned}
$$
이다. 곧 $m_p(\omega) \le \exp(-nD_c)\,m_c(\omega)$이다. 이런 $\omega$에 대해 더하면, $m_c$의 값의 합은 $1$ 이하이므로 주장이 나온다.

**(3)의 증명.** $\omega$에, $i$에서의 값이 $1 - \omega(i)$인 $\omega'$을 대응시키는 것은 $\{0, 1\}^{\{1, \dots, n\}}$에서 자신으로의 전단사이고 $k(\omega') = n - k(\omega)$이다. 성공 확률이 $p$일 때 $\omega$의 확률은 성공 확률이 $1 - p$일 때 $\omega'$의 확률과 같다. 따라서 $P_n(k \le nc)$는 성공 확률이 $1 - p$일 때 성공 횟수가 $n(1 - c)$ 이상일 확률이다. $1 - p < 1 - c \le 1$이므로 (2)를 쓰면 이 확률은 $\exp(-n\operatorname{D}(\beta_{1-c} \,\|\, \beta_{1-p}))$ 이하이고, 상대 엔트로피의 (4)의 (ii)에 의해 $\operatorname{D}(\beta_{1-c} \,\|\, \beta_{1-p}) = D_c$이다.

**(4)의 증명.** (3)의 증명에서처럼 $0 \le c < p$인 경우는 성공과 실패를 바꾸어 $p < c \le 1$인 경우로 옮겨진다. 그러므로 $p < c \le 1$이라 하자. 모든 값이 $1$인 열이 있으므로 $P_n(k \ge nc) \ge p^n > 0$이다. $c = 1$이면 로그의 성질의 (3)에 의해 모든 $n$에서 $\frac{1}{n}\ln P_n(k \ge n) = \ln p = -D_1$이다.

$p < c < 1$이라 하자. $A = \{0, 1\}$, $q = \beta_p$로 두면 $(A^n, q^n)$은 $n$번의 베르누이 시행의 확률공간이고, $\omega$의 [[type-of-a-string|유형]]은 $t_\omega(1) = k(\omega)/n$을 만족한다. 따라서 $E = \{t \in \operatorname{PM}(A) : t(1) \ge c\}$로 두면 $k(\omega) \ge nc$인 것은 정확히 $t_\omega \in E$일 때이다. $\operatorname{PM}(A)$의 원소는 모두 $\beta_y$ 꼴이고, 사노프 정리의 거리에서 $d(\beta_y, \beta_z) = |y - z|$이다. $y > c$이면 $d(\beta_y, \beta_z) < y - c$인 $\beta_z$는 모두 $E$에 들므로 [[closure-in-a-metric-space|거리공간에서의 폐포]]의 (2)에 의해 $\beta_y \in \operatorname{Int} E$이다. $c < 1$이므로 모든 $\rho > 0$에 대하여 $c < y < c + \rho$, $y \le 1$인 $y$가 있고, 같은 항목의 (1)에 의해 $\beta_c \in \overline{\operatorname{Int} E}$이다. 따라서 $\operatorname{Int} E \ne \emptyset$이고 $E \subseteq \overline{\operatorname{Int} E}$이다. (1)의 (iii)에 의해 $E$에서 $\operatorname{D}(t \,\|\, q)$의 최솟값은 $\beta_c$에서의 값 $D_c$이므로 하한은 $D_c$이다. 사노프 정리의 (4)가 극한을 준다.
:::

## 예시와 반례

:::example[공평한 동전에서 앞면의 비율이 3/4 이상일 확률]
$p = 1/2$, $c = 3/4$이면 상대 엔트로피는
$$
\begin{aligned}
\ln 2 - \operatorname{h}(3/4) &= \tfrac{3}{4}\ln 3 - \ln 2 \\
&\approx 0.1308
\end{aligned}
$$
입니다. $n = 20$이면 앞면이 $15$번 이상 나올 확률은 약 $0.0207$이고 (2)의 한계는 약 $0.0731$입니다. 체비쇼프 부등식으로 얻는 한계 $\frac{1}{4 \cdot 20 \cdot (1/4)^2} = 0.2$보다 좋습니다. $n = 100$이면 실제 확률은 약 $2.8 \times 10^{-7}$, (2)의 한계는 약 $2.1 \times 10^{-6}$입니다.
:::

:::example[주사위에서 6 이 많이 나올 확률]
공평한 주사위를 $600$번 던져 $6$이 $150$번 이상 나올 확률을 어림합시다. $p = 1/6$, $c = 1/4$이고
$$
\begin{aligned}
&\tfrac{1}{4}\ln\tfrac{3}{2} + \tfrac{3}{4}\ln\tfrac{9}{10} \\
&\quad \approx 0.02235
\end{aligned}
$$
이므로 (2)의 한계는 약 $1.5 \times 10^{-6}$입니다. 실제 확률은 약 $1.4 \times 10^{-7}$입니다.
:::

:::counterexample[기준이 성공 확률보다 작은 쪽의 확률]
$p = 1/2$, $c = 1/4$, $n = 4$라 합시다. $P_4(k \ge 1) = 15/16$이지만 $\exp(-4\operatorname{D}(\beta_c \,\|\, \beta_p)) = 16/27 \approx 0.593$입니다. (2)에서 $p < c$라는 가정을 빼면 부등식이 깨집니다. $c < p$일 때 작은 것은 $k \le nc$일 확률입니다.
:::

## 확인 질문

:::check[$c = p$이면 (2)의 한계는 무엇을 말하는가?]
상대 엔트로피가 $0$이므로 오른쪽이 $1$이고, 아무것도 알려 주지 않습니다. 실제로 $p = 1/2$이고 $n$이 홀수이면 $P_n(k \ge n/2) = 1/2$이어서 $n$이 커져도 작아지지 않습니다.
:::

:::check[$n = 1$이고 $p < c < 1$이면 (2)는 무엇인가?]
$k \ge c$인 것은 $k = 1$일 때이므로 왼쪽은 $p$입니다. (1)의 (iii)에서 $y = 1$로 두면 $\operatorname{D}(\beta_c \,\|\, \beta_p) \le \operatorname{D}(\beta_1 \,\|\, \beta_p) = -\ln p$이므로 오른쪽은 $p$ 이상입니다.
:::

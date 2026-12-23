---
title: 채널 부호화 정리
title_en: Channel Coding Theorem
aliases: [섀넌의 채널 부호화 정리, 잡음 있는 채널의 부호화 정리, 섀넌의 제2 정리, noisy-channel coding theorem, channel coding theorem, achievability]
kind: theorem
proof: full
field: information-theory
msc: ["94A24", "94A40"]
level: undergrad
summary: 용량보다 작은 전송률 R 를 정하면, 채널을 충분히 많이 쓸 때 메시지가 exp(nR)개까지인 채널 부호로서 평균 오류 확률이 원하는 만큼 작은 것이 있음을 증명한다. 먼저 n 하나에서의 명시적인 어림을 약한 큰 수의 법칙으로 얻고, 필요한 n 의 문턱을 채널과 R 와 허락하는 오류로 적는다.
requires: [function, finite-set, real-number-arithmetic, order-properties-of-reals, archimedean-property, floor-function, finite-sum-of-reals, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, discrete-probability-space, properties-of-probability, product-probability-space, random-variable-and-its-distribution, independent-random-variables, expectation, variance, weak-law-of-large-numbers, discrete-memoryless-channel, channel-code-and-error-probability, random-coding-bound, mutual-information-of-a-channel, channel-capacity, capacity-of-symmetric-channels]
sources:
  - ref: infotheo-rocq-formalization
    loc: "information_theory/channel_coding_direct.v:673–679, 810–815; information_theory/channel_code.v:117–119"
    checked: original
    note: "출처의 정리(810줄)는 용량보다 작은 전송률과 양수 epsilon 마다 그 전송률이고 평균 오류 확률이 epsilon 보다 작은 채널 부호가 어떤 n, M 에서 있다는 꼴이다. 이 항목의 (2)는 문턱 이상인 모든 n 과 exp(nR) 이하인 모든 M 에서 말한다. 출처의 전송률은 자연수의 로그(밑 2)를 자연수로 나눈 꼴의 수로 한정되어 있고(channel_code.v:117–119), 이 항목은 아무 실수 R ≥ 0 을 놓고 M 을 부등식으로 둔다. 출처의 증명에서 메시지의 개수는 2 의 rn 제곱을 넘지 않는 가장 큰 정수이다(channel_coding_direct.v:677). 증명의 얼개는 같다. 출처도 상호정보량이 전송률보다 큰 입력 분포를 잡고 부호책에 걸친 평균을 어림한다. 출처는 결합 전형 집합으로 복호하고, 이 항목은 무작위 부호책의 오류 어림의 문턱 복호에 약한 큰 수의 법칙을 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
채널, 입력 분포, 결합분포, $n$번 쓰는 채널은 [[discrete-memoryless-channel|유한 채널과 n번 쓰는 채널]]의 것이고, 채널 부호, 메시지, 평균 오류 확률 $\operatorname{Err}$, 전송률은 [[channel-code-and-error-probability|채널 부호와 오류 확률]]의 것이다. $\operatorname{I}(p; W)$와 함수 $\iota_{p,W}$는 [[mutual-information-of-a-channel|입력 분포와 채널의 상호정보량]]의 것이고, $\operatorname{Cap}(W)$와 용량에 닿는 입력 분포는 [[channel-capacity|채널 용량]]의 것이다. $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]이고, $\exp$와 $\ln$은 [[exponential-function|지수함수]]와 [[natural-logarithm|자연로그]]이다. 아래에서 $A$, $B$는 공집합이 아닌 유한집합, $W$는 $A$에서 $B$로의 채널이다. 입력 분포 $p$에 대하여 $r$를 $p$와 채널 $W$의 결합분포라 하고, $(A \times B, r)$ 위의 확률변수 $\iota_{p,W}$의 [[variance|분산]]을 $v_p$로 쓴다.

다음이 성립한다. 아래에서 $n$과 $M$은 자연수이고 $\delta$와 $\lambda$는 양의 실수이다.

1. ($n$ 하나에서의 어림) $p$가 입력 분포이고
   $$
   M \le \exp\bigl(n(\operatorname{I}(p; W) - 2\delta)\bigr)
   $$
   이면, 모든 메시지 $m$과 $1 \le i \le n$인 모든 $i$에서 $p(f(m)_i) > 0$이고
   $$
   \operatorname{Err}(f, g) \le \frac{v_p}{n\delta^2} + \exp(-n\delta)
   $$
   인, 채널 $W$를 $n$번 쓰는 메시지가 $M$개인 채널 부호 $(f, g)$가 있다.
2. (**채널 부호화 정리**) $R$가 $0 \le R < \operatorname{Cap}(W)$인 실수이면, 자연수 $N$이 있어 $n \ge N$인 모든 $n$과 $M \le \exp(nR)$인 모든 $M$에 대하여 $\operatorname{Err}(f, g) \le \lambda$인, 채널 $W$를 $n$번 쓰는 메시지가 $M$개인 채널 부호 $(f, g)$가 있다. $p$가 용량에 닿는 입력 분포이고 $\delta = (\operatorname{Cap}(W) - R)/2$이면
   $$
   \begin{gathered}
   N \ge \frac{2v_p}{\lambda\delta^2}, \\
   N \ge \frac{\ln(2/\lambda)}{\delta}
   \end{gathered}
   $$
   인 자연수 $N$은 모두 이 성질을 갖는다.
3. (전송률) $R$가 $0$ 이상인 실수이고 $M = \lfloor \exp(nR) \rfloor$이면 $M$은 자연수이고
   $$
   R - \frac{\ln 2}{n} < \frac{\ln M}{n} \le R
   $$
   이다. 따라서 (2)의 $R$, $\lambda$, $N$과 $n \ge N$인 모든 $n$에서, 평균 오류 확률이 $\lambda$ 이하이고 전송률이 $R - (\ln 2)/n$보다 크고 $R$ 이하인, 채널 $W$를 $n$번 쓰는 채널 부호가 있다.
:::

:::english
Channels, input distributions, joint distributions and the channel of $n$ uses are as in the entry on finite channels and $n$ uses of a channel, and channel codes, messages, the average error probability $\operatorname{Err}$ and the rate are as in the entry on channel codes and error probability. $\operatorname{I}(p; W)$ and the function $\iota_{p,W}$ are as in the entry on the mutual information of an input distribution and a channel, and $\operatorname{Cap}(W)$ and capacity-achieving input distributions are as in the entry on channel capacity. $\lfloor x \rfloor$ is the floor function, and $\exp$ and $\ln$ are the exponential function and the natural logarithm. Below, $A$ and $B$ are nonempty finite sets and $W$ is a channel from $A$ to $B$. For an input distribution $p$, let $r$ be the joint distribution of $p$ and the channel $W$, and write $v_p$ for the variance of the random variable $\iota_{p,W}$ on $(A \times B, r)$.

The following hold. Below, $n$ and $M$ are natural numbers and $\delta$ and $\lambda$ are positive real numbers.

1. (A bound for a single $n$) If $p$ is an input distribution and
   $$
   M \le \exp\bigl(n(\operatorname{I}(p; W) - 2\delta)\bigr),
   $$
   then there is a channel code $(f, g)$ with $M$ messages using the channel $W$ $n$ times such that $p(f(m)_i) > 0$ for all messages $m$ and all $i$ with $1 \le i \le n$, and
   $$
   \operatorname{Err}(f, g) \le \frac{v_p}{n\delta^2} + \exp(-n\delta).
   $$
2. (**Channel coding theorem**) If $R$ is a real number with $0 \le R < \operatorname{Cap}(W)$, then there is a natural number $N$ such that for all $n \ge N$ and all $M \le \exp(nR)$ there is a channel code $(f, g)$ with $M$ messages using the channel $W$ $n$ times with $\operatorname{Err}(f, g) \le \lambda$. If $p$ is a capacity-achieving input distribution and $\delta = (\operatorname{Cap}(W) - R)/2$, then every natural number $N$ with
   $$
   \begin{gathered}
   N \ge \frac{2v_p}{\lambda\delta^2}, \\
   N \ge \frac{\ln(2/\lambda)}{\delta}
   \end{gathered}
   $$
   has this property.
3. (Rate) If $R$ is a real number with $R \ge 0$ and $M = \lfloor \exp(nR) \rfloor$, then $M$ is a natural number and
   $$
   R - \frac{\ln 2}{n} < \frac{\ln M}{n} \le R.
   $$
   Hence, for $R$, $\lambda$ and $N$ as in (2) and every $n \ge N$, there is a channel code using the channel $W$ $n$ times whose average error probability is at most $\lambda$ and whose rate is greater than $R - (\ln 2)/n$ and at most $R$.
:::

## 직관

채널이 글자를 자주 틀린다면, 오류 확률을 줄이는 값으로 전송률을 끝없이 낮춰야 할 것 같습니다. 이 정리는 그렇지 않다고 말합니다. 용량보다 작은 전송률을 하나 정해 두고 그대로 지키면서도, 채널을 많이 쓰기만 하면 오류 확률을 얼마든지 작게 할 수 있습니다.

[[random-coding-bound|무작위 부호책의 오류 어림]]은 오류를 두 수의 합으로 누릅니다. 하나는 합 $L_1 + \cdots + L_n$이 문턱 $t$를 넘지 못할 확률이고, 다른 하나는 $(M - 1)\exp(-t)$입니다. 큰 수의 법칙에 의해 이 합은 $n\operatorname{I}(p; W)$ 근처에 모이므로, 문턱을 그보다 $n\delta$만큼 낮게 잡으면 첫째 수가 작습니다. 둘째 수가 작으려면 $M$이 $\exp(t)$보다 훨씬 작아야 하고, 그래서 $M$의 지수를 $n\delta$만큼 더 낮춥니다. 두 번 낮춘 것이 $2\delta$입니다.

$R < \operatorname{Cap}(W)$라는 가정은 $\delta$를 양수로 잡는 데 쓰입니다. 용량에 닿는 입력 분포를 쓰면 $\operatorname{I}(p; W) - 2\delta$가 꼭 $R$가 됩니다. 문턱 $N$은 채널 부호를 고르기 전에 정해집니다. $n$마다 알맞은 채널 부호가 있다는 말이고, $n$이 다르면 채널 부호도 다릅니다.

## 증명

:::idea
무작위 부호책의 오류 어림에 $t = n(\operatorname{I}(p; W) - \delta)$를 넣고 첫째 항을 약한 큰 수의 법칙으로 누른다. (2)는 용량에 닿는 $p$와 $\delta = (\operatorname{Cap}(W) - R)/2$로 (1)을 쓰고, 두 항을 저마다 $\lambda/2$ 이하로 만든다.
:::

:::hint
$L_1, \dots, L_n$의 평균이 $\operatorname{I}(p; W) - \delta$ 이하이면, 그 평균은 기댓값에서 $\delta$ 이상 떨어져 있다.
:::

:::hint
(3)에서는 $x \ge 1$이면 $\lfloor x \rfloor > x/2$라는 것을 쓴다.
:::

:::proof
**1의 증명.** $I = \operatorname{I}(p; W)$, $t = n(I - \delta)$로 두자. 곱 확률공간 $((A \times B)^n, r^n)$의 확률을 $Q$로 쓰고, $L_k(z) = \iota_{p,W}(z_k)$로 두자. [[random-coding-bound|무작위 부호책의 오류 어림]]의 (3), (4)에 의해 모든 $p(f(m)_i)$가 양수이고
$$
\begin{aligned}
\operatorname{Err}(f, g) &\le Q\Bigl(\sum_{k=1}^{n} L_k \le t\Bigr) \\
&\quad + (M - 1)\exp(-t)
\end{aligned}
$$
인, 메시지가 $M$개인 채널 부호 $(f, g)$가 있다.

둘째 항을 보자. $M - 1 \le M \le \exp(n(I - 2\delta))$이므로 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해
$$
\begin{aligned}
&(M - 1)\exp(-t) \\
&\quad \le \exp\bigl(n(I - 2\delta) - n(I - \delta)\bigr) \\
&\quad = \exp(-n\delta)
\end{aligned}
$$
이다.

첫째 항을 보자. $A \times B$는 유한집합이므로 [[variance|분산]]의 (1)의 (ii)에 의해 $\iota_{p,W}$의 분산이 있고, [[mutual-information-of-a-channel|입력 분포와 채널의 상호정보량]]의 (3)에 의해 기댓값은 $I$이다. $(T, \nu)$를 $\iota_{p,W}$의 값 전체의 집합과 그 분포라 하자. 무작위 부호책의 오류 어림의 (4)에 의해 $L_1, \dots, L_n$은 서로 독립이고 모두 $\iota_{p,W}$과 같은 분포를 가지므로 모두 $(T, \nu)$를 따른다. 이것은 모든 자연수 $n$에서 그렇다. 분산의 (5)에 의해 $\sum_{s \in T} s^2\,\nu(s) < \infty$이고, $(T, \nu)$로 정해지는 평균과 분산은 $I$와 $v_p$이다. 그러므로 [[weak-law-of-large-numbers|약한 큰 수의 법칙]]의 (3)에 의해
$$
\begin{aligned}
&Q\Bigl(\Bigl|\frac{1}{n}\sum_{k=1}^{n} L_k - I\Bigr| \ge \delta\Bigr) \\
&\quad \le \frac{v_p}{n\delta^2}
\end{aligned}
$$
이다. $\sum_{k=1}^{n} L_k(z) \le t$이면 $\frac{1}{n}\sum_{k=1}^{n} L_k(z) \le I - \delta$이므로 $z$는 왼쪽의 사건에 든다. [[properties-of-probability|확률의 기본 성질]]의 (1)에 의해 첫째 항은 $v_p/(n\delta^2)$ 이하이다.

**2의 증명.** [[channel-capacity|채널 용량]]의 (1)에 의해 용량에 닿는 입력 분포 $p$가 있다. $\delta = (\operatorname{Cap}(W) - R)/2$는 양수이고 $\operatorname{I}(p; W) - 2\delta = R$이다. 진술의 두 부등식을 만족하는 자연수 $N$은 [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 있다. 그런 $N$과 $n \ge N$, $M \le \exp(nR)$을 잡으면 (1)에 의해
$$
\operatorname{Err}(f, g) \le \frac{v_p}{n\delta^2} + \exp(-n\delta)
$$
인 채널 부호 $(f, g)$가 있다. $n \ge 2v_p/(\lambda\delta^2)$이므로 첫째 항은 $\lambda/2$ 이하이다. $n \ge \ln(2/\lambda)/\delta$이므로 [[laws-of-logarithm|로그의 성질]]의 (2)에 의해 $-n\delta \le -\ln(2/\lambda) = \ln(\lambda/2)$이고, [[exponential-function|지수함수]]의 (1), (2)에 의해 둘째 항도 $\lambda/2$ 이하이다.

**3의 증명.** $x = \exp(nR)$로 두자. $nR \ge 0$이므로 지수함수의 (1), (2)에 의해 $x \ge 1$이고, [[floor-function|바닥 함수]]의 (1)에 의해 $M = \lfloor x \rfloor \ge 1$이다. 같은 항목의 (1)에 의해 $M \le x < M + 1 \le 2M$이다. [[natural-logarithm|자연로그]]의 (3)과 로그의 성질의 (1)에 의해
$$
\ln M \le nR < \ln M + \ln 2
$$
이고, $n$으로 나누면 두 부등식이 나온다. 끝 문장은 이 $M$에 (2)를 쓴 것이다. $M \le \exp(nR)$이기 때문이다.
:::

## 예시와 반례

:::example[이진 대칭 채널에서 0.4비트로 보내기]
채널을 $\operatorname{BSC}_{1/10}$이라 합시다. [[capacity-of-symmetric-channels|대칭 채널의 용량]]의 (4)에 의해 균등한 입력 분포 $p$가 용량에 닿고, $\operatorname{Cap}(W) \approx 0.36806$은 비트로 약 $0.531$입니다. $\iota_{p,W}$의 값은 확률 $9/10$로 $\ln(9/5)$, 확률 $1/10$로 $\ln(1/5)$이므로 $v_p = \frac{9}{100}(\ln 9)^2 \approx 0.4345$입니다.

전송률을 $0.4$비트, 곧 $R = 0.4 \ln 2$로 정하고 $\lambda = 1/10$이라 합시다. $\delta \approx 0.0454$이고 (2)의 두 문턱은 약 $4215.6$과 $66.0$입니다. 따라서 $n = 4216$이면 $2^{1686}$개의 메시지를 평균 오류 확률 $0.1$ 이하로 보내는 채널 부호가 있습니다. 전송률을 $0.5$비트로 올리면 $\delta$가 약 $0.0107$로 줄어, 같은 $\lambda$에서 첫 문턱이 약 $75263$으로 커집니다.
:::

:::example[분산이 0인 경우]
$|A| = k \ge 2$인 잡음 없는 채널에서 $p$를 균등 분포라 하면, 결합분포의 값이 양수인 자리에서 $\iota_{p,W}$의 값은 모두 $\ln k$이므로 $v_p = 0$입니다. (1)의 어림은 $\exp(-n\delta)$만 남습니다. 실제로는 $M \le k^n$이면 메시지마다 서로 다른 열을 주어 오류 없이 보낼 수 있습니다. (1)은 이 채널에서도 참이지만 가장 좋은 답은 아닙니다.
:::

:::counterexample[용량이 0인 채널에서 메시지 둘 보내기]
채널 $\operatorname{BSC}_{1/2}$의 용량은 $0$이므로 (2)를 쓸 수 있는 $R$가 없습니다. $R = \ln 2$로 두고 (2)의 결론을 적어 보면 거짓입니다. $M = 2$는 모든 $n$에서 $M \le \exp(nR)$을 만족하지만, [[maximum-likelihood-decoding|최대 우도 복호]]의 (4)의 (iii)에 의해 평균 오류 확률은 $n$이 무엇이든 $1/2$입니다. (2)에서 $R < \operatorname{Cap}(W)$라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$R = 0$이면 (2)는 무엇을 말하는가?]
$\exp(nR) = 1$이므로 메시지가 하나인 경우만 말합니다. 그때는 [[channel-code-and-error-probability|채널 부호와 오류 확률]]의 (1)의 (iv)에 의해 아무 채널 부호나 오류 확률이 $0$이므로 새로운 내용이 없습니다. 메시지가 둘 이상이면서 오류 확률이 작은 채널 부호를 얻으려면 양수인 $R$로 (2)를 씁니다.
:::

:::check[$\operatorname{I}(p; W) < 2\delta$이면 (1)은 무엇을 말하는가?]
아무것도 말하지 않습니다. 오른쪽의 지수가 음수이므로 $\exp$의 값이 $1$보다 작고, 그 이하인 자연수 $M$이 없습니다. $\operatorname{I}(p; W) = 2\delta$이면 $M = 1$만 남습니다.
:::

:::check[이 정리의 증명은 좋은 채널 부호를 찾아 주는가?]
찾아 주지 않습니다. 있다는 것은 부호책에 걸친 평균이 작다는 데서 나왔습니다. $n$과 $M$이 정해지면 부호책은 유한 개이므로 원리로는 모두 살펴볼 수 있지만, 그 개수는 위의 예시에서 $2^{4216 \cdot 2^{1686}}$입니다.
:::

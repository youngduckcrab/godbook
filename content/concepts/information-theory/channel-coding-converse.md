---
title: 채널 부호화 정리의 역
title_en: Converse of the Channel Coding Theorem
aliases: [채널 부호화 정리의 약한 역, 약한 역, 용량보다 큰 전송률, weak converse, converse to the channel coding theorem]
kind: theorem
proof: full
field: information-theory
msc: ["94A24", "94A40"]
level: undergrad
summary: 어떤 채널 부호에서나 평균 오류 확률은 1 − (n·Cap(W) + ln 2)/ln M 이상임을 파노 부등식으로 증명한다. 그래서 전송률이 용량보다 큰 정해진 수 이상이면, 문턱보다 큰 n 에서 오류 확률이 정해진 양수 아래로 내려가지 못한다. 용량이 0 인 채널에서는 모든 채널 부호의 평균 오류 확률이 1 − 1/M 이다.
requires: [function, finite-set, real-number-arithmetic, order-properties-of-reals, finite-product-of-reals, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, exponential-function, laws-of-exponential-function, discrete-probability-space, random-variable-and-its-distribution, mutual-information, fano-inequality, discrete-memoryless-channel, channel-code-and-error-probability, channel-capacity, capacity-of-product-channel]
sources:
  - ref: infotheo-rocq-formalization
    loc: "information_theory/channel_coding_converse.v:48–51, 99–101"
    checked: original
    note: "출처의 정리(99줄)는 전송률이 용량보다 큰 정해진 수 이상이면, n 이 충분히 클 때 맞게 되찾을 확률의 평균이 주어진 양수보다 작다는 것이다. 곧 오류 확률이 1 로 간다는 강한 꼴이고, 유형의 방법으로 얻은 어림(48줄)에서 나온다. 이 항목의 (3)은 오류 확률이 양수인 정해진 수 이상이라는 약한 꼴이다. 증명은 출처와 다르게 파노 부등식으로 이 사이트가 썼다."
  - ref: peters-fano-type-learning-bounds
    loc: "1.1.1절, 식 (1), p.2"
    checked: original
    note: "증명에 쓰는 파노 부등식의 진술이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
채널과 $n$번 쓰는 채널은 [[discrete-memoryless-channel|유한 채널과 n번 쓰는 채널]]의 것이고, 채널 부호, $\operatorname{Err}$, $\operatorname{Err}_{\max}$, 전송률은 [[channel-code-and-error-probability|채널 부호와 오류 확률]]의 것이며, $\operatorname{Cap}(W)$는 [[channel-capacity|채널 용량]]의 것이다. $\exp$와 $\ln$은 [[exponential-function|지수함수]]와 [[natural-logarithm|자연로그]]이다. 아래에서 $A$, $B$는 공집합이 아닌 유한집합, $W$는 $A$에서 $B$로의 채널, $n$과 $M$은 자연수이고, $(f, g)$는 채널 $W$를 $n$번 쓰는 메시지가 $M$개인 채널 부호이다. $f$가 단사라고 가정하지 않는다.

다음이 성립한다.

1. (오류 확률의 아래 끝)
   $$
   \begin{aligned}
   &\bigl(1 - \operatorname{Err}(f, g)\bigr) \ln M \\
   &\quad \le n \operatorname{Cap}(W) + \ln 2
   \end{aligned}
   $$
   이다. 따라서 $M \ge 2$이면
   $$
   \begin{aligned}
   &\operatorname{Err}(f, g) \\
   &\quad \ge 1 - \frac{n \operatorname{Cap}(W) + \ln 2}{\ln M}
   \end{aligned}
   $$
   이다.
2. (전송률로 쓴 꼴) $R$가 양의 실수이고 $M \ge \exp(nR)$이면
   $$
   \operatorname{Err}(f, g) \ge 1 - \frac{\operatorname{Cap}(W)}{R} - \frac{\ln 2}{nR}
   $$
   이다.
3. (**용량보다 큰 전송률**) $R$가 $R > \operatorname{Cap}(W)$인 실수이고
   $$
   n \ge \frac{2 \ln 2}{R - \operatorname{Cap}(W)}
   $$
   이며 $M \ge \exp(nR)$이면
   $$
   \operatorname{Err}(f, g) \ge \frac{R - \operatorname{Cap}(W)}{2R} > 0
   $$
   이다. 오른쪽은 $n$, $M$, $f$, $g$에 달리지 않는 수이다.
4. (용량이 $0$인 채널) $\operatorname{Cap}(W) = 0$이면 $\operatorname{Err}(f, g) = 1 - 1/M$이다.

$\operatorname{Err}(f, g) \le \operatorname{Err}_{\max}(f, g)$이므로, (1)의 둘째 부등식과 (2), (3)은 $\operatorname{Err}(f, g)$를 $\operatorname{Err}_{\max}(f, g)$로 바꾸어도 성립한다.
:::

:::english
Channels and the channel of $n$ uses are as in the entry on finite channels and $n$ uses of a channel, channel codes, $\operatorname{Err}$, $\operatorname{Err}_{\max}$ and the rate are as in the entry on channel codes and error probability, and $\operatorname{Cap}(W)$ is as in the entry on channel capacity. $\exp$ and $\ln$ are the exponential function and the natural logarithm. Below, $A$ and $B$ are nonempty finite sets, $W$ is a channel from $A$ to $B$, $n$ and $M$ are natural numbers, and $(f, g)$ is a channel code with $M$ messages using the channel $W$ $n$ times. We do not assume that $f$ is injective.

The following hold.

1. (A lower bound for the error probability)
   $$
   \begin{aligned}
   &\bigl(1 - \operatorname{Err}(f, g)\bigr) \ln M \\
   &\quad \le n \operatorname{Cap}(W) + \ln 2.
   \end{aligned}
   $$
   Hence, if $M \ge 2$,
   $$
   \begin{aligned}
   &\operatorname{Err}(f, g) \\
   &\quad \ge 1 - \frac{n \operatorname{Cap}(W) + \ln 2}{\ln M}.
   \end{aligned}
   $$
2. (In terms of the rate) If $R$ is a positive real number and $M \ge \exp(nR)$, then
   $$
   \operatorname{Err}(f, g) \ge 1 - \frac{\operatorname{Cap}(W)}{R} - \frac{\ln 2}{nR}.
   $$
3. (**Rates above capacity**) If $R$ is a real number with $R > \operatorname{Cap}(W)$,
   $$
   n \ge \frac{2 \ln 2}{R - \operatorname{Cap}(W)}
   $$
   and $M \ge \exp(nR)$, then
   $$
   \operatorname{Err}(f, g) \ge \frac{R - \operatorname{Cap}(W)}{2R} > 0.
   $$
   The right-hand side does not depend on $n$, $M$, $f$ or $g$.
4. (Channels of capacity $0$) If $\operatorname{Cap}(W) = 0$, then $\operatorname{Err}(f, g) = 1 - 1/M$.

Since $\operatorname{Err}(f, g) \le \operatorname{Err}_{\max}(f, g)$, the second inequality of (1) and the inequalities of (2) and (3) remain true with $\operatorname{Err}(f, g)$ replaced by $\operatorname{Err}_{\max}(f, g)$.
:::

## 직관

메시지를 $M$개 가운데 하나로 고르게 뽑으면 그 엔트로피는 $\ln M$입니다. 받은 열을 보고 메시지를 거의 틀림없이 되찾으려면, 받은 열이 메시지에 대해 거의 $\ln M$만큼을 알려 주어야 합니다. 그런데 채널을 $n$번 써서 얻는 상호정보량은 $n \operatorname{Cap}(W)$를 넘지 못합니다. 모자라는 만큼은 틀릴 수밖에 없고, 얼마나 틀리는지를 파노 부등식이 말해 줍니다.

[[channel-coding-theorem|채널 부호화 정리]]와 함께 읽으면 용량이라는 이름의 뜻이 드러납니다. 전송률이 용량보다 작은 수 $R$이면 $n$을 키워 오류 확률을 원하는 만큼 줄일 수 있습니다. 전송률을 용량보다 큰 수 $R$ 이상으로 유지하면, $n$이 (3)의 조건을 만족할 만큼 커진 뒤로는 오류 확률이 $(R - \operatorname{Cap}(W))/(2R)$ 아래로 내려가지 않습니다. 앞의 정리는 좋은 채널 부호가 있다는 말이고, 이 정리는 모든 채널 부호에 대한 말입니다.

$R > \operatorname{Cap}(W)$라는 가정은 (3)의 오른쪽을 양수로 만듭니다. $n$에 관한 조건은 (2)의 끝 항 $(\ln 2)/(nR)$을 절반까지 줄이는 데 쓰입니다. $R = \operatorname{Cap}(W)$이면 (2)의 오른쪽이 음수라서 이 정리는 아무것도 말하지 않습니다.

## 증명

:::idea
메시지를 고르게 뽑는 확률공간에서 보낸 메시지 $U$와 받은 열 $Y$의 상호정보량은 $n \operatorname{Cap}(W)$ 이하이다. 파노 부등식의 아래 끝에 이것을 넣는다. 나머지는 부등식을 고쳐 쓰는 일이다.
:::

:::hint
파노 부등식은 $|A| \ge 2$인 집합의 원소를 추측할 때의 아래 끝을 준다. $M = 1$은 $\ln M = 0$이라 따로 본다.
:::

:::hint
(4)에서는 행이 모두 같으므로 채널 $W^n$의 행도 모두 같다. 맞게 되찾을 확률을 받은 열마다의 합으로 쓴다.
:::

:::proof
**1의 증명.** $M = 1$이면 $\ln M = 0$이고, [[channel-capacity|채널 용량]]의 (2)에 의해 $\operatorname{Cap}(W) \ge 0$이므로 부등식이 성립한다.

$M \ge 2$라 하자. [[channel-code-and-error-probability|채널 부호와 오류 확률]]의 (2)를 채널 $W^n$에 쓴다. $\Omega = \{1, \dots, M\} \times B^n$ 위의 확률 질량 함수를 $\mu(m, y) = M^{-1}\,W^n(f(m), y)$로 두고 $U(m, y) = m$, $Y(m, y) = y$로 두면, $U$는 $\{1, \dots, M\}$ 위의 균등 분포를 따르고 $g(Y) \ne U$일 확률은 $\operatorname{Err}(f, g)$이다. $B^n$은 유한집합이므로 [[fano-inequality|파노 부등식]]의 (5)를 $X = U$, $\hat{X} = g(Y)$로 쓸 수 있고
$$
\begin{aligned}
&\operatorname{Err}(f, g) \\
&\quad \ge 1 - \frac{\operatorname{I}(U; Y) + \ln 2}{\ln M}
\end{aligned}
$$
이다. 이 확률공간의 확률을 $P$라 하면 $P(U = m, Y = y) = M^{-1}\,W^n(f(m), y)$이므로, [[capacity-of-product-channel|n번 쓰는 채널의 용량]]의 (6)을 $C = \{1, \dots, M\}$과 그 위의 균등 분포에 쓰면 $\operatorname{I}(U; Y) \le n \operatorname{Cap}(W)$이다. $\ln M > 0$이므로 둘째 부등식이 나오고, 양변에 $\ln M$을 곱해 정리하면 첫 부등식이다.

**2의 증명.** $nR > 0$이므로 [[exponential-function|지수함수]]의 (1), (2)에 의해 $M \ge \exp(nR) > 1$이고, 따라서 $M \ge 2$이다. [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln M \ge nR > 0$이다. $n \operatorname{Cap}(W) + \ln 2 > 0$이므로 (1)에서 $\ln M$을 $nR$로 바꾸면 오른쪽은 커지지 않는다. 그래서
$$
\operatorname{Err}(f, g) \ge 1 - \frac{n \operatorname{Cap}(W) + \ln 2}{nR}
$$
이고, 오른쪽이 진술의 식이다.

**3의 증명.** $\operatorname{Cap}(W) \ge 0$이므로 $R > 0$이고 (2)를 쓸 수 있다. $n$에 관한 가정에서 $(\ln 2)/n \le (R - \operatorname{Cap}(W))/2$이므로
$$
\begin{aligned}
\operatorname{Err}(f, g) &\ge \frac{R - \operatorname{Cap}(W)}{R} - \frac{\ln 2}{nR} \\
&\ge \frac{R - \operatorname{Cap}(W)}{R} \\
&\quad - \frac{R - \operatorname{Cap}(W)}{2R} \\
&= \frac{R - \operatorname{Cap}(W)}{2R}
\end{aligned}
$$
이고, 이 수는 양수이다.

**4의 증명.** 채널 용량의 (3)에 의해 모든 행 $W(a, \cdot)$가 같다. 그 공통의 행을 $w$로 쓰면 모든 $x \in A^n$, $y \in B^n$에서 $W^n(x, y) = w(y_1) \cdots w(y_n)$이다. 오른쪽은 $x$에 달리지 않으므로 $u(y)$로 쓰자. $W^n$은 채널이므로([[discrete-memoryless-channel|유한 채널과 n번 쓰는 채널]]의 (3)의 (i)) $u$의 값의 합은 $1$이다. 채널 부호와 오류 확률의 (1)의 (iii)에 의해
$$
\begin{aligned}
1 - \operatorname{Err}(f, g) &= \frac{1}{M} \sum_{y \in B^n} u(y) \\
&= \frac{1}{M}
\end{aligned}
$$
이다.

끝 문장은 채널 부호와 오류 확률의 (1)의 (ii)에서 나온다.
:::

## 예시와 반례

:::example[이진 대칭 채널에서 0.6비트로 보내기]
채널 $\operatorname{BSC}_{1/10}$의 용량은 [[capacity-of-symmetric-channels|대칭 채널의 용량]]의 (4)에 의해 $\ln 2 - \operatorname{h}(1/10)$이고, 비트로 약 $0.531$입니다. 전송률을 $0.6$비트 이상으로 하면, 곧 $R = 0.6 \ln 2$이고 $M \ge \exp(nR)$이면 (2)의 오른쪽은 약 $0.115 - 1/(0.6\,n)$입니다. $n = 100$이면 평균 오류 확률이 $0.098$보다 크고, $n = 1000$이면 $0.113$보다 큽니다. $n = 10$이면 오른쪽이 음수라서 얻는 것이 없습니다.
:::

:::example[메시지가 둘일 때]
$M = 2$이면 (1)의 둘째 부등식의 오른쪽은 $-n \operatorname{Cap}(W)/\ln 2$이고 $0$ 이하입니다. 메시지를 둘로 묶어 두고 $n$을 키우면 전송률 $(\ln 2)/n$이 $0$으로 가므로, 용량이 양수인 채널에서는 이 정리가 오류 확률을 막지 않습니다.
:::

:::counterexample[채널을 한 번만 쓸 때]
채널 $\operatorname{BSC}_{1/10}$을 한 번 쓰고 두 메시지를 $0$과 $1$로 그대로 보내면 전송률은 $1$비트로 용량보다 크고, 평균 오류 확률은 $1/10$입니다. $R = \ln 2$일 때 (3)의 오른쪽은 약 $0.234$이므로 (3)의 부등식이 성립하지 않습니다. (3)의 $n$에 관한 조건은 이때 $n \ge 5$이고, 이 조건을 빼면 (3)은 틀립니다.
:::

## 확인 질문

:::check[(3)은 용량보다 큰 전송률에서 오류 확률이 $1$에 가까워진다고 말하는가?]
말하지 않습니다. (3)의 오른쪽은 $1/2$ 이하이고, (2)의 오른쪽도 $1 - \operatorname{Cap}(W)/R$보다 작습니다. 이 정리가 주는 것은 오류 확률이 어떤 양수보다 작아질 수 없다는 것입니다.
:::

:::check[$\operatorname{Cap}(W) = 0$이고 $M = 1$이면 (4)는 무엇을 말하는가?]
오류 확률이 $0$이라는 것입니다. 메시지가 하나뿐이면 받은 것을 보지 않아도 맞힙니다. $M \ge 2$이면 (4)의 값은 $M$개 가운데 하나를 아무렇게나 답할 때의 틀릴 확률과 같습니다.
:::

:::check[부호화 $f$가 두 메시지에 같은 부호어를 주어도 (1)이 성립하는 까닭은 무엇인가?]
상호정보량을 메시지 $U$와 받은 열 $Y$ 사이에서 재기 때문입니다. $n$번 쓰는 채널의 용량의 (6)은 메시지를 부호어로 옮기는 함수가 무엇이든 $\operatorname{I}(U; Y) \le n \operatorname{Cap}(W)$라고 말합니다.
:::

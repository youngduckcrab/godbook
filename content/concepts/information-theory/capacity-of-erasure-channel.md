---
title: 지움 채널과 Z 채널의 용량
title_en: Capacity of the Erasure Channel and the Z-Channel
aliases: [지움 채널의 용량, 이진 지움 채널, Z 채널의 용량, capacity of the erasure channel, binary erasure channel, capacity of the Z-channel]
kind: theorem
proof: full
field: information-theory
msc: ["94A15", "94A40"]
level: undergrad
summary: 지움 확률이 e 인 지움 채널에서 상호정보량이 입력의 엔트로피의 1 − e 배이고 용량이 (1 − e) ln |A| 임을 증명한다. 한쪽 글자만 틀리게 전해지는 Z 채널에서는 용량의 판정으로 용량과 용량에 닿는 입력 분포를 구하고, 오류가 1/2 이면 두 글자를 3 대 2 로 보내는 것이 가장 좋다는 것을 본다.
requires: [set, function, finite-set, number-of-elements-is-unique, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, exponential-function, uniform-distribution, integers-modulo-n, x-log-x-function, entropy-of-a-finite-distribution, bounds-of-entropy, binary-entropy-function, relative-entropy, discrete-memoryless-channel, mutual-information-of-a-channel, channel-capacity, capacity-criterion, capacity-of-symmetric-channels]
sources:
  - ref: infotheo-rocq-formalization
    loc: "information_theory/erasure_channel.v:10–17, 28–69; information_theory/channel.v:328–329, 346–347"
    checked: original
    note: "erasure_channel.v 는 지움 채널의 정의(EC.c, 67줄)의 근거이고, 상호정보량과 용량의 정의는 channel.v 의 것이다. 두 용량의 계산은 이 사이트가 썼다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
지움 채널과 Z 채널, 출력 분포 $pW$는 [[discrete-memoryless-channel|유한 채널과 n번 쓰는 채널]]의 것이고, $\operatorname{PM}(A)$와 엔트로피 $\operatorname{H}$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이다. $\operatorname{I}(p; W)$는 [[mutual-information-of-a-channel|입력 분포와 채널의 상호정보량]]의 것이고, 용량 $\operatorname{Cap}(W)$와 용량에 닿는 입력 분포는 [[channel-capacity|채널 용량]]의 것이며, $\operatorname{h}$는 [[binary-entropy-function|이진 엔트로피 함수]]이다. 지수함수 $\exp$는 [[exponential-function|지수함수]]의 것이다. $e$는 $0 \le e \le 1$인 실수이고 채널을 정하는 수이다. 자연로그의 밑이 아니다.

1. (지움 채널의 상호정보량) $A$가 공집합이 아닌 유한집합이고 $W$가 $A$에서 $A \cup \{*\}$로의 지움 확률이 $e$인 지움 채널이면, 모든 $p \in \operatorname{PM}(A)$에서
   $$
   \begin{aligned}
   \operatorname{H}(pW) &= \operatorname{h}(e) + (1 - e)\operatorname{H}(p), \\
   \operatorname{I}(p; W) &= (1 - e)\operatorname{H}(p)
   \end{aligned}
   $$
   이다.
2. (지움 채널의 용량) (1)의 채널에서
   $$
   \operatorname{Cap}(W) = (1 - e) \ln |A|
   $$
   이다. $e < 1$이면 용량에 닿는 입력 분포는 $A$ 위의 균등 분포 하나뿐이다. $e = 1$이면 용량은 $0$이고 모든 입력 분포가 용량에 닿는다.
3. (Z 채널의 용량) $W$가 $W(1, 0) = e$인 Z 채널이고 $e < 1$이라 하자.
   $$
   \kappa = \exp\Bigl(-\frac{\operatorname{h}(e)}{1 - e}\Bigr)
   $$
   로 두면 $0 < \kappa \le 1 - e$이고
   $$
   \operatorname{Cap}(W) = \ln (1 + \kappa)
   $$
   이다. 용량에 닿는 입력 분포 $p$는 하나뿐이고
   $$
   p(1) = \frac{\kappa}{(1 - e)(1 + \kappa)}
   $$
   이다. $e = 1$인 Z 채널의 용량은 $0$이다.
:::

:::english
The erasure channel, the Z-channel and output distributions $pW$ are as in the entry on finite channels and $n$ uses of a channel; $\operatorname{PM}(A)$ and the entropy $\operatorname{H}$ are as in the entry on the entropy of a finite probability distribution. $\operatorname{I}(p; W)$ is as in the entry on the mutual information of an input distribution and a channel, the capacity $\operatorname{Cap}(W)$ and capacity-achieving input distributions are as in the entry on channel capacity, and $\operatorname{h}$ is the binary entropy function. The exponential function is written $\exp$. Here $e$ is a real number with $0 \le e \le 1$ that determines the channel; it is not the base of the natural logarithm.

1. (Mutual information of the erasure channel) Let $A$ be a nonempty finite set and $W$ the erasure channel from $A$ to $A \cup \{*\}$ with erasure probability $e$. Then for all $p \in \operatorname{PM}(A)$
   $$
   \begin{aligned}
   \operatorname{H}(pW) &= \operatorname{h}(e) + (1 - e)\operatorname{H}(p), \\
   \operatorname{I}(p; W) &= (1 - e)\operatorname{H}(p).
   \end{aligned}
   $$
2. (Capacity of the erasure channel) For the channel in (1),
   $$
   \operatorname{Cap}(W) = (1 - e) \ln |A|.
   $$
   If $e < 1$, the uniform distribution on $A$ is the only capacity-achieving input distribution. If $e = 1$, the capacity is $0$ and every input distribution achieves it.
3. (Capacity of the Z-channel) Let $W$ be the Z-channel with $W(1, 0) = e$ and let $e < 1$. Put
   $$
   \kappa = \exp\Bigl(-\frac{\operatorname{h}(e)}{1 - e}\Bigr).
   $$
   Then $0 < \kappa \le 1 - e$ and
   $$
   \operatorname{Cap}(W) = \ln (1 + \kappa).
   $$
   There is exactly one capacity-achieving input distribution $p$, and
   $$
   p(1) = \frac{\kappa}{(1 - e)(1 + \kappa)}.
   $$
   The Z-channel with $e = 1$ has capacity $0$.
:::

## 직관

지움 채널에서는 글자가 틀리게 도착하는 일이 없습니다. 바르게 도착하거나, 지워졌다는 표시가 도착합니다. 받는 쪽은 지워지지 않은 $1 - e$의 비율만큼에서 보낸 글자를 온전히 알고, 지워진 $e$의 비율에서는 아무것도 모릅니다. 그래서 상호정보량이 $\operatorname{H}(p)$의 꼭 $1 - e$배입니다.

Z 채널에서는 두 글자의 처지가 다릅니다. $0$은 늘 바르게 가지만 $1$은 $e$의 확률로 $0$으로 바뀝니다. $1$을 보내면 잡음이 생기므로 $1$을 조금 아껴 쓰는 편이 나을 수 있습니다. 그렇다고 너무 아끼면 출력이 거의 $0$뿐이 되어 전할 것이 없어집니다. 가장 좋은 자리는 용량의 판정이 정해 줍니다. 두 글자를 보냈을 때의 행이 출력 분포에서 같은 만큼 떨어져 있어야 합니다.

## 증명

:::idea
지움 채널은 곱에 대한 $\operatorname{nlog}$의 식으로 출력의 엔트로피를 바로 셈한다. Z 채널은 출력 분포에서 두 행까지의 상대 엔트로피가 같다는 조건을 풀어 입력 분포를 찾고, 그것이 정말로 확률분포인지 확인한 뒤 용량의 판정을 쓴다.
:::

:::hint
Z 채널에서 출력 분포의 $1$에서의 값을 $x$라 하면 두 상대 엔트로피가 같다는 식은 $x/(1 - x)$의 로그를 정한다.
:::

:::proof
$\operatorname{nlog}$는 [[x-log-x-function|함수 −x ln x]]의 것이다. [[bounds-of-entropy|엔트로피의 범위]]의 번호를 "범위의 (2)"처럼 쓴다.

**(1)의 증명.** $a \in A$이면 $(pW)(a) = (1 - e)p(a)$이고, $(pW)(*) = \sum_{a \in A} p(a)\,e = e$이다. 함수 $-x \ln x$의 (4)에 의해
$$
\begin{aligned}
&\operatorname{nlog}\bigl((1 - e)p(a)\bigr) \\
&\quad = p(a) \operatorname{nlog}(1 - e) \\
&\qquad + (1 - e) \operatorname{nlog}(p(a))
\end{aligned}
$$
이다. $a \in A$에서 더하고 $*$의 항 $\operatorname{nlog}(e)$를 더하면
$$
\begin{aligned}
\operatorname{H}(pW) &= \operatorname{nlog}(1 - e) + \operatorname{nlog}(e) \\
&\quad + (1 - e)\operatorname{H}(p) \\
&= \operatorname{h}(e) + (1 - e)\operatorname{H}(p)
\end{aligned}
$$
이다. $a$의 행은 $a$에서 $1 - e$, $*$에서 $e$이고 나머지에서 $0$이며 $\operatorname{nlog}(0) = 0$이므로 엔트로피가 $\operatorname{h}(e)$이다. $p$에 대한 평균 $\operatorname{h}(e)$를 빼면 둘째 식이다.

**(2)의 증명.** 범위의 (2)에 의해 $\operatorname{H}(p) \le \ln |A|$이고 등호는 정확히 $p$가 균등 분포일 때 성립한다. $1 - e \ge 0$이므로 (1)에 의해 $\operatorname{I}(p; W)$의 최댓값은 $(1 - e)\ln |A|$이고, $1 - e > 0$이면 균등 분포에서만 이 값이 된다. $e = 1$이면 모든 $p$에서 $\operatorname{I}(p; W) = 0$이다.

**(3)의 증명.** $e = 1$이면 두 행이 모두 $0$에 몰린 분포이므로 [[channel-capacity|채널 용량]]의 (3)에 의해 용량은 $0$이다. $e < 1$이라 하자. 지수함수의 (1)에 의해 $\kappa > 0$이다. 함수 $-x \ln x$의 (1)에 의해 $\operatorname{nlog}(e) \ge 0$이므로 $\operatorname{h}(e) \ge \operatorname{nlog}(1 - e) = -(1 - e)\ln (1 - e)$이고, $1 - e > 0$으로 나누면 $-\operatorname{h}(e)/(1 - e) \le \ln (1 - e)$이다. 지수함수의 (1), (2)에 의해 $\kappa \le \exp(\ln (1 - e)) = 1 - e$이다.

$x = \kappa/(1 + \kappa)$라 하자. $0 < x < 1$이고 $1 - x = 1/(1 + \kappa)$이며 $x \le \kappa \le 1 - e$이다. 따라서 $p(1) = x/(1 - e)$, $p(0) = 1 - p(1)$로 정한 $p$는 $\operatorname{PM}(\mathbb{Z}_2)$의 원소이다. 이것이 진술의 $p$이다. $q = pW$라 하면 $q(1) = p(1)(1 - e) = x$이고 $q(0) = 1 - x$이다. 두 값이 모두 양수이므로 모든 행이 $q$로 지배된다. [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 (2)에 의해 두 행의 상대 엔트로피는
$$
\begin{aligned}
&\operatorname{D}(W(0, \cdot) \,\|\, q) = -\ln (1 - x), \\
&\operatorname{D}(W(1, \cdot) \,\|\, q) = -\operatorname{h}(e) \\
&\qquad - e \ln (1 - x) - (1 - e) \ln x
\end{aligned}
$$
이다($e = 0$이면 가운데 항은 $0$이고 합에 들어가지 않아도 값은 같다). $x = \kappa(1 - x)$이므로 [[laws-of-logarithm|로그의 성질]]의 (1)에 의해 $\ln x = -\operatorname{h}(e)/(1 - e) + \ln (1 - x)$이고, 이것을 둘째 식에 넣으면 $\operatorname{h}(e)$가 지워져 $-\ln (1 - x)$가 된다. 두 상대 엔트로피가 모두 $c = -\ln (1 - x) = \ln (1 + \kappa)$이므로 [[capacity-criterion|용량의 판정]]의 (3)에 의해 $p$는 용량에 닿고 $\operatorname{Cap}(W) = \ln (1 + \kappa)$이다.

$p'$도 용량에 닿으면 용량의 판정의 (4)의 (i)에 의해 $p'W = q$이다. 그러면 $p'(1)(1 - e) = q(1) = x$이므로 $p'(1) = p(1)$, 곧 $p' = p$이다.
:::

## 예시와 반례

:::example[반이 지워지는 이진 지움 채널]
$A = \mathbb{Z}_2$이고 $e = 1/2$이면 용량은 $\frac{1}{2} \ln 2 \approx 0.3466$, 비트로 $1/2$입니다. 이것과 용량이 거의 같은 이진 대칭 채널은 오류가 약 $0.11$인 것입니다. $\ln 2 - \operatorname{h}(0.11) \approx 0.3466$입니다. 지워졌다는 것을 알려 주는 채널은 절반을 잃어도, 모르게 열에 하나 남짓을 뒤집는 채널과 견줄 만합니다.
:::

:::example[오류가 1/2인 Z 채널]
$\operatorname{h}(1/2) = \ln 2$이므로 $\kappa = \exp(-2 \ln 2) = 1/4$입니다. 따라서 용량은 $\ln \frac{5}{4} \approx 0.2231$, 비트로 약 $0.322$이고, 용량에 닿는 입력 분포는
$$
p(1) = \frac{1/4}{(1/2)(5/4)} = \frac{2}{5}
$$
입니다. 곧 $p = (3/5, 2/5)$이고 출력 분포는 $(4/5, 1/5)$입니다.
:::

:::counterexample[균등한 입력 분포가 용량에 닿지 않는 채널]
오류가 $1/2$인 Z 채널에 균등한 입력 분포를 쓰면 상호정보량은 $\operatorname{h}(1/4) - \frac{1}{2} \ln 2 \approx 0.2158$로 용량 $0.2231$보다 작습니다. 차이는 작지만 있습니다. 균등한 입력 분포가 가장 좋다는 것은 [[capacity-of-symmetric-channels|대칭 채널]]처럼 조건이 있을 때의 말입니다.
:::

## 확인 질문

:::check[$e = 0$이면 (2)와 (3)은 무엇이 되는가?]
두 채널 모두 틀리는 일이 없습니다. (2)는 $\ln |A|$이고, (3)은 $\operatorname{h}(0) = 0$이어서 $\kappa = 1$, 용량 $\ln 2$, $p(1) = 1/2$입니다. 잡음 없는 채널의 용량과 같습니다.
:::

:::check[$|A| = 1$이면 (2)는 맞는가?]
맞습니다. $\ln 1 = 0$이므로 용량은 $0$이고, 입력 분포는 하나뿐이며 그것이 균등 분포입니다.
:::

:::check[지움 채널은 대칭 채널인가?]
행은 서로 자리바꿈입니다. $a$와 $a'$을 맞바꾸면 됩니다. 열의 합은 $A$의 글자에서 $1 - e$이고 $*$에서 $|A|e$이므로, 대칭인 것은 정확히 $1 - e = |A|e$, 곧 $e = 1/(|A| + 1)$일 때입니다. 그때는 대칭 채널의 식 $\ln (|A| + 1) - \operatorname{h}(e)$와 (2)의 식이 같은 수를 줍니다. $|A| = 2$, $e = 1/3$이면 둘 다 $\frac{2}{3} \ln 2$입니다.
:::

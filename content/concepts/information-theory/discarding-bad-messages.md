---
title: 최대 오류 확률 꼴
title_en: Channel Coding Theorem for the Maximal Error Probability
aliases: [나쁜 메시지 버리기, 최대 오류 확률 꼴의 채널 부호화 정리, 부호어 솎아내기, expurgation, maximal error probability]
kind: theorem
proof: full
field: information-theory
msc: ["94A24", "94A40"]
level: undergrad
summary: 메시지가 2M 개이고 평균 오류 확률이 λ 이하인 채널 부호에서 메시지의 절반을 버려, 메시지가 M 개이고 모든 메시지의 오류 확률이 2λ 이하인 채널 부호를 만든다. 이것으로 채널 부호화 정리를 평균 대신 최대 오류 확률로 다시 증명한다. 절반을 버려 생기는 전송률의 손해는 채널을 많이 쓸수록 작아진다.
requires: [function, function-composition, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, real-number-arithmetic, order-properties-of-reals, archimedean-property, sum-over-a-finite-set, natural-logarithm, exponential-function, laws-of-exponential-function, variance, discrete-memoryless-channel, channel-code-and-error-probability, mutual-information-of-a-channel, channel-capacity, channel-coding-theorem]
sources:
  - ref: infotheo-rocq-formalization
    loc: "information_theory/channel_code.v:62–68; channel_coding_direct.v:810–813"
    checked: original
    note: "메시지마다의 오류 확률(62줄)과 평균 오류 확률(67줄)의 정의, 평균 오류 확률로 적은 채널 부호화 정리(810줄)의 근거이다. 이 항목은 그 정리의 평균을 최댓값으로 바꾼다. 증명은 이 사이트가 썼다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
채널과 $n$번 쓰는 채널은 [[discrete-memoryless-channel|유한 채널과 n번 쓰는 채널]]의 것이고, 채널 부호, 메시지, $\operatorname{err}_m$, $\operatorname{Err}$, $\operatorname{Err}_{\max}$는 [[channel-code-and-error-probability|채널 부호와 오류 확률]]의 것이다. $\operatorname{I}(p; W)$는 [[mutual-information-of-a-channel|입력 분포와 채널의 상호정보량]]의 것, $\operatorname{Cap}(W)$는 [[channel-capacity|채널 용량]]의 것이고, 입력 분포 $p$에 대한 수 $v_p$는 [[channel-coding-theorem|채널 부호화 정리]]의 것이다. 아래에서 $A$, $B$는 공집합이 아닌 유한집합, $W$는 $A$에서 $B$로의 채널이고 $n$과 $M$은 자연수이다.

다음이 성립한다.

1. (메시지의 절반 버리기) $\lambda$가 $0$ 이상인 실수이고 $(f, g)$가 채널 $W$의 메시지가 $2M$개인 채널 부호이며 $\operatorname{Err}(f, g) \le \lambda$라 하자. 그러면 단사 $h : \{1, \dots, M\} \to \{1, \dots, 2M\}$과 함수 $g' : B \to \{1, \dots, M\}$이 있어, 메시지가 $M$개인 채널 부호 $(f \circ h, g')$에서 모든 $k \in \{1, \dots, M\}$에 대하여
   $$
   \begin{aligned}
   \operatorname{err}_k(f \circ h, g') &\le \operatorname{err}_{h(k)}(f, g) \\
   &\le 2\lambda
   \end{aligned}
   $$
   이다. 따라서 $\operatorname{Err}_{\max}(f \circ h, g') \le 2\lambda$이다.
2. ($n$ 하나에서의 어림) $p$가 입력 분포이고 $\delta$가 양의 실수이며
   $$
   2M \le \exp\bigl(n(\operatorname{I}(p; W) - 2\delta)\bigr)
   $$
   이면, 모든 메시지 $m$과 $1 \le i \le n$인 모든 $i$에서 $p(f(m)_i) > 0$이고
   $$
   \begin{aligned}
   &\operatorname{Err}_{\max}(f, g) \\
   &\quad \le \frac{2v_p}{n\delta^2} + 2\exp(-n\delta)
   \end{aligned}
   $$
   인, 채널 $W$를 $n$번 쓰는 메시지가 $M$개인 채널 부호 $(f, g)$가 있다.
3. (**최대 오류 확률로 쓴 채널 부호화 정리**) $R$가 $0 \le R < \operatorname{Cap}(W)$인 실수이고 $\lambda$가 양의 실수이면, 자연수 $N$이 있어 $n \ge N$인 모든 $n$과 $M \le \exp(nR)$인 모든 $M$에 대하여 $\operatorname{Err}_{\max}(f, g) \le \lambda$인, 채널 $W$를 $n$번 쓰는 메시지가 $M$개인 채널 부호 $(f, g)$가 있다.
:::

:::english
Channels and the channel of $n$ uses are as in the entry on finite channels and $n$ uses of a channel, and channel codes, messages, $\operatorname{err}_m$, $\operatorname{Err}$ and $\operatorname{Err}_{\max}$ are as in the entry on channel codes and error probability. $\operatorname{I}(p; W)$ is as in the entry on the mutual information of an input distribution and a channel, $\operatorname{Cap}(W)$ is as in the entry on channel capacity, and for an input distribution $p$ the number $v_p$ is as in the channel coding theorem. Below, $A$ and $B$ are nonempty finite sets, $W$ is a channel from $A$ to $B$, and $n$ and $M$ are natural numbers.

The following hold.

1. (Discarding half of the messages) Let $\lambda$ be a real number with $\lambda \ge 0$, let $(f, g)$ be a channel code with $2M$ messages for the channel $W$, and suppose $\operatorname{Err}(f, g) \le \lambda$. Then there are an injection $h : \{1, \dots, M\} \to \{1, \dots, 2M\}$ and a function $g' : B \to \{1, \dots, M\}$ such that, for the channel code $(f \circ h, g')$ with $M$ messages and all $k \in \{1, \dots, M\}$,
   $$
   \begin{aligned}
   \operatorname{err}_k(f \circ h, g') &\le \operatorname{err}_{h(k)}(f, g) \\
   &\le 2\lambda.
   \end{aligned}
   $$
   Hence $\operatorname{Err}_{\max}(f \circ h, g') \le 2\lambda$.
2. (A bound for a single $n$) If $p$ is an input distribution, $\delta$ is a positive real number and
   $$
   2M \le \exp\bigl(n(\operatorname{I}(p; W) - 2\delta)\bigr),
   $$
   then there is a channel code $(f, g)$ with $M$ messages using the channel $W$ $n$ times such that $p(f(m)_i) > 0$ for all messages $m$ and all $i$ with $1 \le i \le n$, and
   $$
   \begin{aligned}
   &\operatorname{Err}_{\max}(f, g) \\
   &\quad \le \frac{2v_p}{n\delta^2} + 2\exp(-n\delta).
   \end{aligned}
   $$
3. (**Channel coding theorem for the maximal error probability**) If $R$ is a real number with $0 \le R < \operatorname{Cap}(W)$ and $\lambda$ is a positive real number, then there is a natural number $N$ such that for all $n \ge N$ and all $M \le \exp(nR)$ there is a channel code $(f, g)$ with $M$ messages using the channel $W$ $n$ times with $\operatorname{Err}_{\max}(f, g) \le \lambda$.
:::

## 직관

평균 오류 확률이 작아도 몇몇 메시지는 자주 틀릴 수 있습니다. 어느 메시지를 보내든 믿을 수 있기를 바란다면 최댓값이 작아야 합니다. 자주 틀리는 메시지를 쓰지 않기로 하면 됩니다.

얼마나 버려야 할까요? 값이 $0$ 이상인 수들의 평균이 $\lambda$ 이하이면, $2\lambda$보다 큰 것은 절반이 되지 않습니다. 절반 이상이 $2\lambda$보다 크다면 그것들만으로도 평균이 $\lambda$를 넘기 때문입니다. 그러니 오류 확률이 $2\lambda$ 이하인 메시지가 적어도 절반은 남습니다.

버린 메시지로 되찾던 열은 이제 남은 메시지 가운데 아무것으로나 되찾아도 됩니다. 남은 메시지를 보냈는데 버린 메시지로 되찾았다면 어차피 틀린 것이었으므로, 답을 바꾸어 틀림이 늘어날 수는 없습니다.

메시지가 절반이 되면 전송률은 $(\ln 2)/n$만큼 줄어듭니다. $R$와 용량 사이에 조금 더 큰 전송률 $R'$을 끼워 두면, $n$이 클 때 이 손해를 메울 수 있습니다. $R < \operatorname{Cap}(W)$라는 가정은 이 자리를 만드는 데 쓰입니다.

## 증명

:::idea
오류 확률이 $2\lambda$보다 큰 메시지는 $M$개보다 적다. 남은 메시지에서 $M$개를 골라 $1$부터 $M$까지 번호를 다시 매기고, 고르지 않은 메시지로 되찾던 열은 $1$로 보낸다. (3)은 $R$와 용량의 가운데 수에 채널 부호화 정리를 쓴다.
:::

:::hint
$g'(y) \ne k$이면 $g(y) \ne h(k)$임을 보인다.
:::

:::hint
(3)에서 $R' = (R + \operatorname{Cap}(W))/2$로 두면, $n$이 클 때 $2\exp(nR) \le \exp(nR')$이다.
:::

:::proof
**1의 증명.** $D$를 $\operatorname{err}_m(f, g) > 2\lambda$인 메시지 $m \in \{1, \dots, 2M\}$ 전체의 집합이라 하자. $|D| \ge M$이라고 가정하자. $M \ge 1$이므로 $D$는 공집합이 아니고, $\operatorname{err}_m(f, g) - 2\lambda$는 $D$에서 모두 양수이므로 그 합도 양수이다. 오류 확률은 $0$ 이상이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4), (5)의 (iii)에 의해
$$
\begin{aligned}
&2M \cdot \operatorname{Err}(f, g) \\
&\quad = \sum_{m \in \{1, \dots, 2M\}} \operatorname{err}_m(f, g) \\
&\quad \ge \sum_{m \in D} \operatorname{err}_m(f, g) \\
&\quad > 2\lambda |D| \ge 2M\lambda
\end{aligned}
$$
이다. 이것은 $\operatorname{Err}(f, g) \le \lambda$와 어긋난다. 따라서 $|D| \le M - 1$이고, $G = \{1, \dots, 2M\} - D$의 원소는 $M + 1$개 이상이다.

[[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 3에 의해 단사 $h : \{1, \dots, M\} \to G$가 있다. 이것을 $\{1, \dots, 2M\}$으로 가는 함수로 본다. $y \in B$에 대하여 $g(y) = h(k)$인 $k$가 있으면 $h$가 단사이므로 그런 $k$는 하나뿐이고, $g'(y)$를 그 $k$로 정한다. 그런 $k$가 없으면 $g'(y) = 1$로 정한다.

$k \in \{1, \dots, M\}$을 잡자. $g(y) = h(k)$이면 $g'(y) = k$이므로, $g'(y) \ne k$인 $y$에서는 $g(y) \ne h(k)$이다. 채널 $W$의 값은 $0$ 이상이므로 합의 (5)의 (iii)에 의해
$$
\begin{aligned}
&\operatorname{err}_k(f \circ h, g') \\
&\quad = \sum_{\substack{y \in B \\ g'(y) \ne k}} W(f(h(k)), y) \\
&\quad \le \sum_{\substack{y \in B \\ g(y) \ne h(k)}} W(f(h(k)), y) \\
&\quad = \operatorname{err}_{h(k)}(f, g)
\end{aligned}
$$
이다. $h(k) \notin D$이므로 마지막 수는 $2\lambda$ 이하이다.

**2의 증명.** [[channel-coding-theorem|채널 부호화 정리]]의 (1)을 메시지 $2M$개에 쓰면, 부호어의 글자가 모두 $p$의 값이 양수인 글자이고 평균 오류 확률이 $\lambda = v_p/(n\delta^2) + \exp(-n\delta)$ 이하인, 채널 $W$를 $n$번 쓰는 채널 부호가 있다. 채널 $W^n$에 (1)을 쓴다. 새 채널 부호의 부호어는 앞의 부호어 가운데 일부이므로 글자에 관한 조건도 그대로 성립한다.

**3의 증명.** $R' = (R + \operatorname{Cap}(W))/2$로 두면 $0 \le R < R' < \operatorname{Cap}(W)$이다. 채널 부호화 정리의 (2)를 $R'$과 $\lambda/2$에 써서 얻은 자연수를 $N_0$이라 하자. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $N \ge N_0$이고 $N \ge (\ln 2)/(R' - R)$인 자연수 $N$이 있다. $n \ge N$이고 $M \le \exp(nR)$이라 하자. $\ln 2 \le n(R' - R)$이므로 [[exponential-function|지수함수]]의 (1), (2)와 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해
$$
\begin{aligned}
2M &\le \exp(\ln 2)\exp(nR) \\
&= \exp(\ln 2 + nR) \\
&\le \exp(nR')
\end{aligned}
$$
이다. 그러므로 채널 $W$를 $n$번 쓰는, 메시지가 $2M$개이고 평균 오류 확률이 $\lambda/2$ 이하인 채널 부호가 있다. 채널 $W^n$에 (1)을 쓰면 최대 오류 확률이 $\lambda$ 이하인 메시지가 $M$개인 채널 부호를 얻는다.
:::

## 예시와 반례

:::example[메시지 넷에서 둘 남기기]
$A = B = \{a, b, c\}$인 잡음 없는 채널에서 네 메시지의 부호어를 차례로 $a$, $c$, $c$, $b$로 두고 $g(a) = 1$, $g(b) = 4$, $g(c) = 2$로 되찾는다고 합시다. 메시지 $3$은 늘 $2$로 되찾으므로 오류 확률이 $1$이고, 나머지 셋은 $0$입니다. 평균 오류 확률은 $1/4$이므로 $\lambda = 1/4$, $2\lambda = 1/2$이고 $D = \{3\}$입니다.

$h(1) = 1$, $h(2) = 4$로 둘을 남기면 새 부호어는 $a$와 $b$입니다. $g'(a) = 1$, $g'(b) = 2$이고, 버린 메시지 $2$로 되찾던 $c$는 $g'(c) = 1$로 보냅니다. 새 채널 부호는 오류가 없습니다.
:::

:::example[전송률의 손해]
채널을 $1000$번 쓰고 메시지가 $2^{500}$개인 채널 부호의 전송률은 $0.5$비트입니다. 메시지의 절반을 버리면 $2^{499}$개가 남고 전송률은 $0.499$비트입니다. 채널을 $10$번 쓰고 메시지가 $2^5$개였다면 $0.5$비트에서 $0.4$비트로 줄어듭니다.
:::

:::counterexample[평균 오류 확률은 작지만 최대 오류 확률이 1인 채널 부호]
$|A| = 999$인 잡음 없는 채널에서 메시지가 $1000$개라 합시다. 처음 $999$개의 메시지에 서로 다른 부호어를 주고, 메시지 $1000$에는 메시지 $999$와 같은 부호어를 줍니다. 그 부호어를 받으면 $999$로 되찾습니다. 평균 오류 확률은 $1/1000$이지만 메시지 $1000$의 오류 확률은 $1$입니다. 평균이 작다는 것만으로는 최대 오류 확률에 대해 말할 수 없고, (1)에서도 메시지를 버리지 않으면 결론이 나오지 않습니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $g(y)$가 버린 메시지일 때 $g'(y)$를 $1$이 아닌 다른 값으로 정해도 되는가?]
됩니다. 증명이 쓰는 것은 $g(y) = h(k)$이면 $g'(y) = k$라는 것뿐입니다. 나머지 $y$에서는 $g'(y)$를 $\{1, \dots, M\}$의 어느 원소로 정해도 같은 부등식이 나옵니다.
:::

:::check[$\lambda = 0$이면 (1)은 무엇을 말하는가?]
평균 오류 확률이 $0$이면 모든 메시지의 오류 확률이 $0$이고, 메시지를 아무렇게나 $M$개 남겨도 오류가 없다는 것입니다. 이때 $D$는 공집합입니다.
:::

:::check[$2\lambda \ge 1$일 때 (1)의 결론 가운데 쓸모가 있는 것은 어느 부분인가?]
$\operatorname{Err}_{\max}(f \circ h, g') \le 2\lambda$는 오류 확률이 늘 $1$ 이하이므로 새로운 내용이 없습니다. $\operatorname{err}_k(f \circ h, g') \le \operatorname{err}_{h(k)}(f, g)$는 $\lambda$와 상관없이 뜻이 있습니다. 메시지를 버리고 번호를 다시 매겨도 남은 메시지의 오류 확률이 커지지 않는다는 말입니다.
:::

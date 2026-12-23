---
title: 대칭 채널의 용량
title_en: Capacity of Symmetric Channels
aliases: [대칭 채널, 이진 대칭 채널의 용량, 더하기 잡음 채널, symmetric channel, capacity of the binary symmetric channel, additive noise channel modulo k]
kind: theorem
proof: full
field: information-theory
msc: ["94A15", "94A40"]
level: undergrad
summary: 행들이 서로 자리만 바꾼 것이고 열의 합이 모두 같은 채널을 대칭 채널이라 정의하고, 그 용량이 출력 알파벳의 크기의 로그에서 행의 엔트로피를 뺀 수이며 균등한 입력 분포가 용량에 닿는다는 것을 증명한다. 오류 확률이 e 인 이진 대칭 채널의 용량 ln 2 − h(e)와, 법 k 로 잡음을 더하는 채널의 용량을 얻는다.
requires: [set, function, function-composition, injective-surjective-bijective, finite-set, number-of-elements-is-unique, real-number-arithmetic, sum-over-a-finite-set, natural-logarithm, uniform-distribution, integers-modulo-n, entropy-of-a-finite-distribution, bounds-of-entropy, binary-entropy-function, discrete-memoryless-channel, mutual-information-of-a-channel, channel-capacity]
sources:
  - ref: infotheo-rocq-formalization
    loc: "information_theory/binary_symmetric_channel.v:15–23, 48–147, 172–224"
    checked: original
    note: "출처의 정리 BSC_capacity(183줄)는 0 < p < 1 일 때 이진 대칭 채널의 용량이 1 − H2(p)라는 것이다. 로그의 밑이 2 이므로 이 항목의 식 ln 2 − h(e)를 ln 2 로 나눈 것과 같다. 증명은 상호정보량을 출력의 엔트로피에서 H2(p)를 뺀 것으로 적고(IPW), 출력의 엔트로피의 위 끝(H_out_max)과 균등한 입력(H_out_binary_uniform)을 쓴다. (2)와 (3)의 증명은 같은 길을 행이 자리바꿈인 채널로 넓힌 것이다. 이 항목은 e = 0 과 e = 1 도 다룬다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
채널, 행 $W(a, \cdot)$, 출력 분포 $pW$, 이진 대칭 채널 $\operatorname{BSC}_e$는 [[discrete-memoryless-channel|유한 채널과 n번 쓰는 채널]]의 것이고, $\operatorname{PM}(A)$와 엔트로피 $\operatorname{H}$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이다. $\operatorname{I}(p; W)$는 [[mutual-information-of-a-channel|입력 분포와 채널의 상호정보량]]의 것이고, 용량 $\operatorname{Cap}(W)$와 용량에 닿는 입력 분포는 [[channel-capacity|채널 용량]]의 것이며, $\operatorname{h}$는 [[binary-entropy-function|이진 엔트로피 함수]]이다. 균등 분포는 [[uniform-distribution|균등 분포]]의 것이고, 원소의 개수는 실수로 본다. 아래에서 $A$, $B$는 공집합이 아닌 유한집합이고 $W$는 $A$에서 $B$로의 채널이다.

**대칭 채널.** 채널 $W$가 **대칭**(symmetric)인 것은 정확히 다음 둘이 모두 성립할 때이다.

- (가) 모든 $a, a' \in A$에 대하여 $W(a', \cdot) = W(a, \cdot) \circ \sigma$인 전단사 $\sigma : B \to B$가 있다.
- (나) $\sum_{a \in A} W(a, b)$는 모든 $b \in B$에서 같은 수이다.

$A = B$일 필요는 없고, 모든 $a$, $b$에서 $W(a, b) = W(b, a)$라는 뜻도 아니다.

다음이 성립한다.

1. (열의 합) (나)가 성립하면 그 수는 $|A|/|B|$이다. (나)가 성립하는 것은 정확히 $A$ 위의 균등 분포의 출력 분포가 $B$ 위의 균등 분포일 때이다.
2. (행이 자리바꿈인 채널) (가)가 성립한다고 하자. 그러면 $\operatorname{H}(W(a, \cdot))$는 모든 $a \in A$에서 같은 수이다. 이 수를 $\eta$라 하면, 모든 $p \in \operatorname{PM}(A)$에서
   $$
   \operatorname{I}(p; W) = \operatorname{H}(pW) - \eta
   $$
   이고 $\operatorname{Cap}(W) \le \ln |B| - \eta$이다. $\operatorname{I}(p; W) = \ln |B| - \eta$인 것은 정확히 $pW$가 $B$ 위의 균등 분포일 때이다.
3. (대칭 채널의 용량) 채널 $W$가 대칭이고 $\eta$가 (2)의 수이면
   $$
   \operatorname{Cap}(W) = \ln |B| - \eta
   $$
   이다. $A$ 위의 균등 분포는 용량에 닿는다. $p \in \operatorname{PM}(A)$가 용량에 닿는 것은 정확히 $pW$가 $B$ 위의 균등 분포일 때이다.
4. (이진 대칭 채널) $0 \le e \le 1$이면 채널 $\operatorname{BSC}_e$는 대칭이고
   $$
   \operatorname{Cap}(\operatorname{BSC}_e) = \ln 2 - \operatorname{h}(e)
   $$
   이다. 특히 $\operatorname{Cap}(\operatorname{BSC}_e) = \operatorname{Cap}(\operatorname{BSC}_{1-e})$이다. 용량이 $\ln 2$인 것은 정확히 $e = 0$이거나 $e = 1$일 때이고, $0$인 것은 정확히 $e = 1/2$일 때이다. $e \ne 1/2$이면 용량에 닿는 입력 분포는 균등 분포 하나뿐이다.
5. (법 $k$로 더하는 잡음) $k$가 자연수이고 $\mu \in \operatorname{PM}(\mathbb{Z}_k)$라 하자([[integers-modulo-n|법 n의 정수]]의 $n = k$인 경우). $W(a, b) = \mu(b - a)$로 정한 $W$는 $\mathbb{Z}_k$에서 $\mathbb{Z}_k$로의 대칭인 채널이고
   $$
   \operatorname{Cap}(W) = \ln k - \operatorname{H}(\mu)
   $$
   이다. 여기서 $b - a$는 $b$에 $a$의 덧셈에 대한 역원을 더한 것이다.
:::

:::english
Channels, rows $W(a, \cdot)$, output distributions $pW$ and the binary symmetric channel $\operatorname{BSC}_e$ are as in the entry on finite channels and $n$ uses of a channel; $\operatorname{PM}(A)$ and the entropy $\operatorname{H}$ are as in the entry on the entropy of a finite probability distribution. $\operatorname{I}(p; W)$ is as in the entry on the mutual information of an input distribution and a channel, the capacity $\operatorname{Cap}(W)$ and capacity-achieving input distributions are as in the entry on channel capacity, and $\operatorname{h}$ is the binary entropy function. Uniform distributions are as in the entry of that name, and numbers of elements are regarded as real numbers. Below, $A$, $B$ are nonempty finite sets and $W$ is a channel from $A$ to $B$.

**Symmetric channels.** The channel $W$ is **symmetric** exactly when both of the following hold.

- (a) For all $a, a' \in A$ there is a bijection $\sigma : B \to B$ with $W(a', \cdot) = W(a, \cdot) \circ \sigma$.
- (b) $\sum_{a \in A} W(a, b)$ is the same number for all $b \in B$.

It is not required that $A = B$, nor does the word mean that $W(a, b) = W(b, a)$ for all $a$, $b$.

The following hold.

1. (Column sums) If (b) holds, then that number is $|A|/|B|$. Condition (b) holds exactly when the output distribution of the uniform distribution on $A$ is the uniform distribution on $B$.
2. (Channels whose rows are rearrangements) Suppose that (a) holds. Then $\operatorname{H}(W(a, \cdot))$ is the same number for all $a \in A$. Calling it $\eta$, we have
   $$
   \operatorname{I}(p; W) = \operatorname{H}(pW) - \eta
   $$
   for all $p \in \operatorname{PM}(A)$, and $\operatorname{Cap}(W) \le \ln |B| - \eta$. We have $\operatorname{I}(p; W) = \ln |B| - \eta$ exactly when $pW$ is the uniform distribution on $B$.
3. (Capacity of a symmetric channel) If the channel $W$ is symmetric and $\eta$ is the number in (2), then
   $$
   \operatorname{Cap}(W) = \ln |B| - \eta.
   $$
   The uniform distribution on $A$ achieves the capacity. An input distribution $p \in \operatorname{PM}(A)$ achieves the capacity exactly when $pW$ is the uniform distribution on $B$.
4. (Binary symmetric channel) If $0 \le e \le 1$, then the channel $\operatorname{BSC}_e$ is symmetric and
   $$
   \operatorname{Cap}(\operatorname{BSC}_e) = \ln 2 - \operatorname{h}(e).
   $$
   In particular $\operatorname{Cap}(\operatorname{BSC}_e) = \operatorname{Cap}(\operatorname{BSC}_{1-e})$. The capacity is $\ln 2$ exactly when $e = 0$ or $e = 1$, and it is $0$ exactly when $e = 1/2$. If $e \ne 1/2$, the uniform distribution is the only capacity-achieving input distribution.
5. (Noise added modulo $k$) Let $k$ be a natural number and $\mu \in \operatorname{PM}(\mathbb{Z}_k)$ (the entry on integers modulo $n$). Then $W(a, b) = \mu(b - a)$ defines a symmetric channel $W$ from $\mathbb{Z}_k$ to $\mathbb{Z}_k$, and
   $$
   \operatorname{Cap}(W) = \ln k - \operatorname{H}(\mu).
   $$
   Here $b - a$ is the sum of $b$ and the additive inverse of $a$.
:::

## 직관

용량을 구하기 어려운 까닭은 상호정보량 $\operatorname{H}(pW) - \sum_{a} p(a) \operatorname{H}(W(a, \cdot))$의 두 항이 서로 다른 것을 바라기 때문입니다. 첫 항은 출력이 고르게 흩어지기를 바라고, 둘째 항은 잡음이 적은 글자를 자주 보내기를 바랍니다. 행들이 서로 자리만 바꾼 것이면 모든 글자의 잡음이 똑같이 크므로 둘째 항은 입력 분포와 상관없는 상수가 됩니다. 남는 일은 출력을 고르게 만드는 것뿐입니다.

출력이 완전히 고르게 되는 입력 분포가 있으면 그것으로 끝입니다. 열의 합이 모두 같으면 균등한 입력 분포가 그 일을 합니다.

이진 대칭 채널의 식은 셈으로 읽을 수 있습니다. 한 번 쓸 때 받는 쪽은 많아야 $\ln 2$만큼의 정보를 얻는데, 그 가운데 $\operatorname{h}(e)$는 어디서 오류가 났는지에 관한 것이어서 보낸 글자를 알리는 데 쓰이지 못합니다.

## 증명

:::idea
(가)가 있으면 행의 엔트로피를 상수로 빼낼 수 있고, 출력의 엔트로피는 $\ln |B|$ 이하이다. (나)는 균등한 입력에서 그 위 끝에 닿는다는 조건이다.
:::

:::hint
(4)의 마지막 문장은 출력 분포가 $(1/2, 1/2)$이라는 식을 $p(1)$에 대하여 푼다.
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (4)"처럼, [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 번호를 "엔트로피의 (2)"처럼, [[bounds-of-entropy|엔트로피의 범위]]의 번호를 "범위의 (2)"처럼 쓴다. $\hat{p}$를 $A$ 위의 균등 분포라 하자.

**(1)의 증명.** 열의 합이 모두 $s$라 하자. 합의 (7)과 행의 합이 $1$이라는 것에 의해
$$
\begin{aligned}
|B|\,s &= \sum_{b \in B} \sum_{a \in A} W(a, b) \\
&= \sum_{a \in A} \sum_{b \in B} W(a, b) = |A|
\end{aligned}
$$
이므로 $s = |A|/|B|$이다. 모든 $b$에서 $(\hat{p}W)(b) = |A|^{-1} \sum_{a \in A} W(a, b)$이다. 그래서 (나)이면 $(\hat{p}W)(b) = 1/|B|$이고, 거꾸로 $\hat{p}W$가 균등 분포이면 열의 합은 모두 $|A|/|B|$이다.

**(2)의 증명.** (가)와 엔트로피의 (2)에 의해 행의 엔트로피는 모두 같다. 정의에 의해
$$
\begin{aligned}
\operatorname{I}(p; W) &= \operatorname{H}(pW) - \sum_{a \in A} p(a)\,\eta \\
&= \operatorname{H}(pW) - \eta
\end{aligned}
$$
이다. 범위의 (2)에 의해 $\operatorname{H}(pW) \le \ln |B|$이고 등호는 정확히 $pW$가 균등 분포일 때 성립한다. $\operatorname{Cap}(W)$는 $\operatorname{I}(p; W)$의 최댓값이므로 $\ln |B| - \eta$ 이하이다.

**(3)의 증명.** (나)와 (1)에 의해 $\hat{p}W$는 균등 분포이므로, (2)에 의해 $\operatorname{I}(\hat{p}; W) = \ln |B| - \eta$이고 이것이 위 끝이다. 마지막 문장은 (2)의 등호 조건이다.

**(4)의 증명.** $B = \mathbb{Z}_2$이고 두 행은 $(1 - e, e)$와 $(e, 1 - e)$이다. $\sigma$로 항등함수나 두 원소를 맞바꾸는 함수를 잡으면 (가)가 성립하고, 열의 합은 모두 $1$이다. 이진 엔트로피 함수의 (2)의 (i)에 의해 $\eta = \operatorname{h}(e)$이므로 (3)에서 식이 나온다. 이진 엔트로피 함수의 (1)에 의해 $\operatorname{h}(1 - e) = \operatorname{h}(e)$이고, $\operatorname{h}(e) = 0$인 것은 정확히 $e$가 $0$이나 $1$일 때이다. 같은 항목의 (6)에 의해 $\operatorname{h}(e) = \ln 2$인 것은 정확히 $e = 1/2$일 때이다. 끝으로 $x = p(1)$이라 하면
$$
\begin{aligned}
&(pW)(1) - \tfrac{1}{2} \\
&\quad = (1 - x)e + x(1 - e) - \tfrac{1}{2} \\
&\quad = (1 - 2e)\bigl(x - \tfrac{1}{2}\bigr)
\end{aligned}
$$
이다. $e \ne 1/2$이면 이것이 $0$인 것은 정확히 $x = 1/2$일 때이므로 (3)의 마지막 문장에 의해 용량에 닿는 $p$는 균등 분포뿐이다.

**(5)의 증명.** $\mathbb{Z}_k$에서 $c \in \mathbb{Z}_k$를 정할 때 $b$에 $b - c$를 대응시키는 함수는 전단사이고(역함수는 $b$에 $b + c$를 대응시킨다), $a$에 $b - a$를 대응시키는 함수도 전단사이다(자기 자신이 역함수이다). 앞의 것과 합의 (3)에 의해 행의 합은 $\mu$의 합 $1$이고 값은 $0$ 이상이므로 $W$는 채널이다. $W(a', b) = \mu(b - a') = W(a, b - (a' - a))$이므로 (가)가 성립한다. 뒤의 것과 합의 (3)에 의해 모든 $b$에서 $\sum_{a} \mu(b - a) = 1$이므로 (나)가 성립한다. $[0]$의 행은 $\mu$이므로 $\eta = \operatorname{H}(\mu)$이고, $|\mathbb{Z}_k| = k$이므로 (3)에서 식이 나온다.
:::

## 예시와 반례

:::example[오류가 1/10인 이진 대칭 채널]
$\operatorname{h}(1/10) \approx 0.3251$이므로 용량은 $\ln 2 - 0.3251 \approx 0.3681$이고, 비트로 세면 약 $0.531$입니다. 열 번에 한 번 틀릴 뿐이지만 용량은 잡음 없는 채널의 절반을 조금 넘습니다. 오류가 $1/4$이면 약 $0.1308$, 비트로 약 $0.189$로 줄어듭니다.
:::

:::example[세 글자를 한 칸씩 미는 채널]
$\mu = (1/2, 1/3, 1/6)$을 $\mathbb{Z}_3$ 위의 분포로 보고 (5)의 채널을 만들면 행은
$$
\begin{aligned}
&(1/2,\ 1/3,\ 1/6), \\
&(1/6,\ 1/2,\ 1/3), \\
&(1/3,\ 1/6,\ 1/2)
\end{aligned}
$$
입니다. $\operatorname{H}(\mu) = \frac{2}{3} \ln 2 + \frac{1}{2} \ln 3$이므로 용량은 $\frac{1}{2} \ln 3 - \frac{2}{3} \ln 2 \approx 0.0872$입니다.
:::

:::example[입력이 둘이고 출력이 넷인 대칭 채널]
두 행이 $(1/3, 1/3, 1/6, 1/6)$과 $(1/6, 1/6, 1/3, 1/3)$인 채널은 $A \ne B$이지만 대칭입니다. 열의 합은 모두 $1/2 = |A|/|B|$입니다. 용량은
$$
\begin{aligned}
&\ln 4 - \Bigl(\frac{2}{3} \ln 3 + \frac{1}{3} \ln 6\Bigr) \\
&\quad = \frac{5}{3} \ln 2 - \ln 3 \approx 0.0566
\end{aligned}
$$
입니다.
:::

:::counterexample[행은 자리바꿈이지만 열의 합이 다른 채널]
$B = \{1, 2, 3\}$이고 두 행이 $(1/2, 0, 1/2)$, $(0, 1/2, 1/2)$인 채널은 (가)를 만족하지만 열의 합은 $1/2$, $1/2$, $1$입니다. (2)의 위 끝은 $\ln 3 - \ln 2 \approx 0.4055$입니다. 그러나 어떤 입력 분포를 써도 $3$을 받을 확률은 $1/2$이므로 출력 분포가 균등할 수 없고, 용량은 이보다 작습니다. $p(1) = x$이면 출력 분포는 $(x/2, (1 - x)/2, 1/2)$이고 상호정보량은 $\frac{1}{2} \operatorname{h}(x)$이므로 용량은 $\frac{1}{2} \ln 2 \approx 0.3466$입니다.
:::

## 확인 질문

:::check[잡음 없는 채널은 대칭인가?]
그렇습니다. 행은 모두 한 점에 몰린 분포이므로 두 점을 맞바꾸면 서로 옮겨지고, 열의 합은 모두 $1$입니다. $\eta = 0$이므로 용량은 $\ln |A|$입니다.
:::

:::check[행이 모두 $B$ 위의 균등 분포인 채널의 용량은 얼마인가?]
대칭이고 $\eta = \ln |B|$이므로 $0$입니다. 이때는 모든 입력 분포가 용량에 닿습니다.
:::

:::check[오류가 $e = 1/2$인 이진 대칭 채널에서 (4)의 마지막 문장이 빠진 까닭은 무엇인가?]
$1 - 2e = 0$이어서 출력 분포가 입력 분포와 상관없이 늘 $(1/2, 1/2)$이기 때문입니다. 모든 입력 분포가 용량 $0$에 닿습니다.
:::

:::check[오류가 $4/5$인 이진 대칭 채널과 $1/4$인 이진 대칭 채널 가운데 어느 쪽의 용량이 큰가?]
$4/5$인 쪽입니다. $\operatorname{h}(4/5) = \operatorname{h}(1/5)$이고 $\operatorname{h}$는 $[0, 1/2]$에서 순증가이므로 $\operatorname{h}(1/5) < \operatorname{h}(1/4)$입니다. 틀리는 일이 많아도 어느 쪽으로 틀리는지 믿을 만하면 뒤집어 읽을 수 있습니다.
:::

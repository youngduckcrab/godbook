---
title: 최대 우도 복호
title_en: Maximum-Likelihood Decoding
aliases: [최우 복호, 최대 우도 복호기, 우도, ML 복호, maximum-likelihood decoder, ML decoding, 최대 가능도 복호, maximum-likelihood decoding]
kind: theorem
proof: full
field: information-theory
msc: ["94A24", "94B35"]
level: undergrad
summary: 받은 글자 y마다 그것을 받을 확률이 가장 큰 메시지를 내는 복호를 최대 우도 복호라 정의하고, 부호화를 정해 두었을 때 평균 오류 확률을 가장 작게 하는 복호가 정확히 이것임을 증명한다. 오류가 0보다 크고 1/2보다 작은 이진 대칭 채널에서는 받은 단어에 가장 가까운 부호어로 복호하는 것과 같다.
requires: [set, function, finite-set, number-of-elements-is-unique, well-ordering-principle, image-of-finite-set, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, maximum-of-finite-set, sum-over-a-finite-set, integers-modulo-n, finite-integral-domain-is-a-field, hamming-distance, block-code-and-minimum-distance, nearest-codeword-decoding, discrete-memoryless-channel, channel-code-and-error-probability]
sources:
  - ref: infotheo-rocq-formalization
    loc: "ecc_classic/decoding.v:144–181, 201–214, 225–295, 299–355, 359–419; information_theory/binary_symmetric_channel.v:260–295"
    checked: original
    note: "출처는 유한체 위의 선형 부호 C 에서 W(y | x) 가 C 의 원소 가운데 가장 큰 x 를 내는 복호를 ML_decoding 이라 부르고(209–212줄), 주어진 입력 분포에서 받을 확률이 0 이 아닌 y 에만 조건을 둔다. 이 항목은 아무 채널과 아무 부호화에서 메시지를 내는 복호로 정하고 모든 y 에 조건을 둔다. 입력 분포가 C 위의 균등 분포이면, 받을 확률이 0 인 y 에서는 비교할 값이 모두 0 이므로 이 차이로 조건이 달라지지 않는다. (2)의 첫 부등식은 ML_smallest_err_rate(250–295줄)에 해당한다. 등호가 성립하는 경우는 이 보조정리의 진술에 들어 있지 않다. (4)의 (i)에서 가장 가까운 부호어로 복호하면 최대 우도 복호가 된다는 방향은 MD_implies_ML(315–355줄)이고, 거리가 커지면 확률이 커지지 않는다는 것은 bsc_prob_prop(281–294줄)이다. 이 항목은 e > 0 일 때의 순부등식으로 거꾸로 가는 방향도 증명한다. 출처는 받은 글자를 알 때 보낸 부호어의 확률이 가장 큰 것을 내는 복호(MAP_decoding, 359–369줄)를 따로 정의하고, 입력 분포가 C 위의 균등 분포이면 그것이 최대 우도 복호라는 것(MAP_implies_ML, 379–419줄)을 증명한다. 두 확률의 구별은 직관의 셋째 문단에 있고, 입력 분포가 균등하지 않은 경우가 반례 '메시지가 똑같은 확률로 나오지 않는 경우'이다."
  - ref: judson-abstract-algebra
    loc: "8.1절 Example 8.4 와 Table 8.5, Maximum-Likelihood Decoding 소절 첫 문단, p.94"
    checked: original
    note: "출처는 받은 n-튜플을 가장 가까운 부호어로 복호하는 것을 'maximum-likelihood decoding' 이라 부른다. 이 사이트는 그것을 '가장 가까운 부호어로 복호하기' 라는 이름으로 정의했고, 이 항목의 최대 우도 복호는 채널의 확률로 정한 것이다. 두 말이 같아지는 조건이 (4)의 (i)이다. 출처의 문단은 오류가 드물고 자리마다 독립으로 일어난다고 가정한다. 첫째 확인 질문의 두 부호어 000, 111 은 Example 8.4 의 것이고, Table 8.5 는 받은 세 자리마다 두 부호어와 다른 자리의 개수를 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
채널과 $n$번 쓰는 채널 $W^n$, 이진 대칭 채널 $\operatorname{BSC}_e$는 [[discrete-memoryless-channel|유한 채널과 n번 쓰는 채널]]의 것이고, 메시지, 부호화, 복호, 평균 오류 확률 $\operatorname{Err}(f, g)$는 [[channel-code-and-error-probability|채널 부호와 오류 확률]]의 것이다. 최댓값은 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이고, $C$에서 $y$에 가장 가까운 부호어는 [[nearest-codeword-decoding|가장 가까운 부호어로 복호하기]]의 것이다. 아래에서 $A$, $B$는 공집합이 아닌 유한집합, $W$는 $A$에서 $B$로의 채널, $M$은 자연수이고 $f : \{1, \dots, M\} \to A$는 부호화이다.

**최대 우도 복호.** $y \in B$를 받았을 때 메시지 $m$에 대한 수 $W(f(m), y)$를 $m$의 **우도**(likelihood)라 한다. 복호 $g : B \to \{1, \dots, M\}$가 $f$의 **최대 우도 복호**(maximum-likelihood decoder)인 것은 정확히 모든 $y \in B$와 모든 메시지 $m$에서
$$
W(f(m), y) \le W\bigl(f(g(y)), y\bigr)
$$
일 때이다. 채널 $W$를 $n$번 쓰는 채널 부호에서는 $W$, $A$, $B$ 자리에 $W^n$, $A^n$, $B^n$이 온다.

다음이 성립한다. 아래에서 $y \in B$마다
$$
\begin{aligned}
&L_f(y) \\
&= \max\{W(f(m), y) : 1 \le m \le M\}
\end{aligned}
$$
로 쓴다.

1. (존재) $y \in B$마다 $W(f(m), y) = L_f(y)$인 메시지 $m$ 가운데 가장 작은 것을 $g_f(y)$로 정하면, $g_f$는 $f$의 최대 우도 복호이다.
2. (가장 작은 평균 오류 확률) $g : B \to \{1, \dots, M\}$이 아무 복호이면
   $$
   \operatorname{Err}(f, g) \ge 1 - \frac{1}{M} \sum_{y \in B} L_f(y)
   $$
   이고, 등호가 성립하는 것은 정확히 $g$가 $f$의 최대 우도 복호일 때이다. 따라서 $g^*$가 $f$의 최대 우도 복호이면 모든 복호 $g$에서 $\operatorname{Err}(f, g^*) \le \operatorname{Err}(f, g)$이다.
3. (위쪽 한계) $g^*$가 $f$의 최대 우도 복호이면 $\operatorname{Err}(f, g^*) \le 1 - 1/M$이고, 등호가 성립하는 것은 정확히 모든 $y \in B$에서 $W(f(1), y), \dots, W(f(M), y)$가 모두 같을 때이다.
4. (이진 대칭 채널) $e$가 $0 \le e \le 1$인 실수, $n$이 자연수이고, 채널이 $\operatorname{BSC}_e$를 $n$번 쓰는 채널이라 하자. $f : \{1, \dots, M\} \to \mathbb{Z}_2^n$, $g : \mathbb{Z}_2^n \to \{1, \dots, M\}$이고 $C = f(\{1, \dots, M\})$이라 하자. $d_{\mathrm{H}}$는 [[hamming-distance|해밍 거리]]이다.
   - (i) $0 < e < 1/2$이면, $g$가 $f$의 최대 우도 복호인 것은 정확히 모든 $y \in \mathbb{Z}_2^n$에서 $f(g(y))$가 $C$에서 $y$에 가장 가까운 부호어일 때이다.
   - (ii) $1/2 < e < 1$이면, $g$가 $f$의 최대 우도 복호인 것은 정확히 모든 $y \in \mathbb{Z}_2^n$과 모든 $c \in C$에서 $d_{\mathrm{H}}(y, c) \le d_{\mathrm{H}}(y, f(g(y)))$일 때이다.
   - (iii) $e = 1/2$이면 모든 $g$가 $f$의 최대 우도 복호이고 $\operatorname{Err}(f, g) = 1 - 1/M$이다.
   - (iv) $e = 0$이면, $g$가 $f$의 최대 우도 복호인 것은 정확히 모든 $y \in C$에서 $f(g(y)) = y$일 때이고, 이때 $\operatorname{Err}(f, g) = 1 - |C|/M$이다.
:::

:::english
Channels, the channel $W^n$ of $n$ uses, and the binary symmetric channel $\operatorname{BSC}_e$ are as in the entry on finite channels and $n$ uses of a channel; messages, encoders, decoders, and the average error probability $\operatorname{Err}(f, g)$ are as in the entry on channel codes and error probability. Maxima are as in the entry on maxima and minima of finite sets, and a nearest codeword to $y$ in $C$ is as in the entry on nearest-codeword decoding. Below, $A$ and $B$ are nonempty finite sets, $W$ is a channel from $A$ to $B$, $M$ is a natural number, and $f : \{1, \dots, M\} \to A$ is an encoder.

**Maximum-likelihood decoder.** When $y \in B$ is received, the number $W(f(m), y)$ is called the **likelihood** of the message $m$. A decoder $g : B \to \{1, \dots, M\}$ is a **maximum-likelihood decoder** of $f$ exactly when
$$
W(f(m), y) \le W\bigl(f(g(y)), y\bigr)
$$
for all $y \in B$ and all messages $m$. For channel codes using the channel $W$ $n$ times, $W^n$, $A^n$, $B^n$ take the places of $W$, $A$, $B$.

The following hold, where for $y \in B$ we write
$$
\begin{aligned}
&L_f(y) \\
&= \max\{W(f(m), y) : 1 \le m \le M\}.
\end{aligned}
$$

1. (Existence) If for each $y \in B$ we let $g_f(y)$ be the least message $m$ with $W(f(m), y) = L_f(y)$, then $g_f$ is a maximum-likelihood decoder of $f$.
2. (Least average error probability) For every decoder $g : B \to \{1, \dots, M\}$,
   $$
   \operatorname{Err}(f, g) \ge 1 - \frac{1}{M} \sum_{y \in B} L_f(y),
   $$
   with equality exactly when $g$ is a maximum-likelihood decoder of $f$. Hence, if $g^*$ is a maximum-likelihood decoder of $f$, then $\operatorname{Err}(f, g^*) \le \operatorname{Err}(f, g)$ for every decoder $g$.
3. (Upper limit) If $g^*$ is a maximum-likelihood decoder of $f$, then $\operatorname{Err}(f, g^*) \le 1 - 1/M$, with equality exactly when $W(f(1), y), \dots, W(f(M), y)$ are all equal for every $y \in B$.
4. (Binary symmetric channel) Let $e$ be a real number with $0 \le e \le 1$, $n$ a natural number, and let the channel be that of $n$ uses of $\operatorname{BSC}_e$. Let $f : \{1, \dots, M\} \to \mathbb{Z}_2^n$, $g : \mathbb{Z}_2^n \to \{1, \dots, M\}$, and $C = f(\{1, \dots, M\})$. Here $d_{\mathrm{H}}$ is the Hamming distance.
   - (i) If $0 < e < 1/2$, then $g$ is a maximum-likelihood decoder of $f$ exactly when $f(g(y))$ is a nearest codeword to $y$ in $C$ for every $y \in \mathbb{Z}_2^n$.
   - (ii) If $1/2 < e < 1$, then $g$ is a maximum-likelihood decoder of $f$ exactly when $d_{\mathrm{H}}(y, c) \le d_{\mathrm{H}}(y, f(g(y)))$ for all $y \in \mathbb{Z}_2^n$ and all $c \in C$.
   - (iii) If $e = 1/2$, then every $g$ is a maximum-likelihood decoder of $f$ and $\operatorname{Err}(f, g) = 1 - 1/M$.
   - (iv) If $e = 0$, then $g$ is a maximum-likelihood decoder of $f$ exactly when $f(g(y)) = y$ for all $y \in C$, and in that case $\operatorname{Err}(f, g) = 1 - |C|/M$.
:::

## 직관

$y$를 받았습니다. 어느 메시지였을까요? 메시지마다 "그 메시지를 보냈다면 $y$를 받을 확률"을 채널의 표에서 읽을 수 있습니다. 이 값이 가장 큰 메시지를 답하는 것이 최대 우도 복호입니다.

왜 이것이 평균 오류 확률을 가장 작게 할까요? 메시지를 똑같은 확률로 고르면, 맞게 되찾을 확률은 $y$마다 하나씩 정한 답 $g(y)$에 대한 $W(f(g(y)), y)$를 모두 더해 $M$으로 나눈 것입니다. 이 합의 항은 $y$마다 따로 정할 수 있으므로, 항마다 가장 큰 값을 고르면 합도 가장 커집니다. (2)의 핵심은 받은 글자마다 따로 고르면 된다는 것입니다.

우도 $W(f(m), y)$는 $y$를 받았을 때 메시지가 $m$이었을 확률이 아닙니다. $y$를 정해 두고 $m$에 대해 더해도 $1$이 되지 않을 수 있습니다.

오류가 드문 이진 대칭 채널에서는 적게 바뀐 쪽이 더 그럴듯하므로 가장 가까운 부호어를 고르게 됩니다. 부호 이론 강의가 거리만으로 정한 복호가 여기서 확률의 뜻을 얻습니다. 오류의 확률이 $1/2$보다 크고 $1$보다 작으면 바뀌는 쪽이 더 흔하므로 거꾸로 가장 먼 부호어를 고릅니다.

## 증명

:::idea
맞게 되찾을 확률의 식은 받은 글자마다 항이 하나인 합이다. 항마다 최댓값 $L_f(y)$ 이하이고, 합이 같으려면 모든 항이 같아야 한다. 이진 대칭 채널에서는 우도가 해밍 거리의 단조인 함수이다.
:::

:::hint
모든 $y$에 걸친 $W(f(m), y)$의 합은 $1$이다. (3)은 $M$개의 수의 최댓값이 평균 이상이라는 것에서 나온다.
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (4)"처럼, [[order-properties-of-reals]]의 번호를 "순서의 (4)"처럼 쓴다. $y \in B$마다 집합 $\{W(f(m), y) : 1 \le m \le M\}$은 [[image-of-finite-set|유한집합의 상]]의 1에 의해 유한집합이고 공집합이 아니므로 $L_f(y)$가 정해진다. 최댓값의 정의에 의해 복호 $g$가 $f$의 최대 우도 복호인 것은 정확히 모든 $y \in B$에서 $W(f(g(y)), y) = L_f(y)$일 때이다. 이것을 (가)라 하자.

**1의 증명.** 최댓값은 집합의 원소이므로 $W(f(m), y) = L_f(y)$인 메시지 $m$이 있고, [[well-ordering-principle]]의 (2)에 의해 그 가운데 가장 작은 것이 있다. (가)에 의해 $g_f$는 최대 우도 복호이다.

**2의 증명.** [[channel-code-and-error-probability|채널 부호와 오류 확률]]의 (1)의 (iii)에 의해
$$
\begin{aligned}
&\operatorname{Err}(f, g) - \Bigl(1 - \frac{1}{M} \sum_{y \in B} L_f(y)\Bigr) \\
&= \frac{1}{M} \sum_{y \in B} \bigl(L_f(y) - W(f(g(y)), y)\bigr)
\end{aligned}
$$
이다. 오른쪽 합의 항은 모두 $0$ 이상이므로 합도 $0$ 이상이다. 합이 $0$이면 합의 (5)의 (iii)에 의해 각 항은 합 $0$ 이하이므로 모두 $0$이고, 모든 항이 $0$이면 합도 $0$이다. 그래서 등호가 성립하는 것은 정확히 모든 $y$에서 $W(f(g(y)), y) = L_f(y)$일 때이고, (가)에 의해 $g$가 최대 우도 복호일 때이다. 마지막 문장은 $\operatorname{Err}(f, g^*)$가 오른쪽의 값과 같다는 것에서 나온다.

**3의 증명.** $y \in B$를 정하자. 모든 $m$에서 $W(f(m), y) \le L_f(y)$이므로 $m$에 대해 더하면 $\sum_{m} W(f(m), y) \le M \cdot L_f(y)$이고, 2의 증명과 같은 까닭으로 등호는 정확히 모든 $m$에서 $W(f(m), y) = L_f(y)$일 때, 곧 $M$개의 수가 모두 같을 때 성립한다. $y$에 대해 더하고 합의 (7)로 순서를 바꾸면
$$
\begin{aligned}
M \sum_{y \in B} L_f(y) &\ge \sum_{m} \sum_{y \in B} W(f(m), y) \\
&= M
\end{aligned}
$$
이다. 따라서 $\sum_{y \in B} L_f(y) \ge 1$이고, 등호는 다시 같은 까닭으로 정확히 모든 $y$에서 $M$개의 수가 모두 같을 때 성립한다. (2)에 의해 $\operatorname{Err}(f, g^*) = 1 - M^{-1} \sum_{y \in B} L_f(y)$이므로 결론이 나온다.

**4의 증명.** [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 $\mathbb{Z}_2$는 원소가 둘인 체이고, $C$는 [[block-code-and-minimum-distance|블록 부호]]이며 공집합이 아니다. $0$ 이상 $n$ 이하인 정수 $d$에 대하여 $h(d) = e^{d}(1 - e)^{n - d}$로 두자. 유한 채널과 n번 쓰는 채널의 (6)과 해밍 거리의 (2)의 (ii)에 의해 메시지 $m$의 우도는 $h(d_{\mathrm{H}}(y, f(m)))$이다.

(i) $0 \le d < d' \le n$이라 하자. $0 < e < 1 - e$이므로 [[power-of-a-real-number]]의 (6)의 (ii)에 의해 $e^{d' - d} < (1 - e)^{d' - d}$이고, 같은 항목의 (6)의 (i)에 의해 $e^{d}(1 - e)^{n - d'} > 0$이다. 지수법칙과 순서의 (4)의 (i)에 의해
$$
\begin{aligned}
h(d') &= e^{d}(1 - e)^{n - d'}\,e^{d' - d} \\
&< e^{d}(1 - e)^{n - d'}(1 - e)^{d' - d} \\
&= h(d)
\end{aligned}
$$
이다. 곧 $h$는 거리가 커지면 순전히 작아진다. 그래서 $h(d) \le h(d')$인 것은 정확히 $d' \le d$일 때이다. $C$의 원소는 $f(m)$ 전체이므로, "모든 $m$에서 $h(d_{\mathrm{H}}(y, f(m))) \le h(d_{\mathrm{H}}(y, f(g(y))))$"는 "모든 $c \in C$에서 $d_{\mathrm{H}}(y, f(g(y))) \le d_{\mathrm{H}}(y, c)$"와 같다. 이것이 $f(g(y))$가 $C$에서 $y$에 가장 가까운 부호어라는 정의이다.

(ii) 이번에는 $0 < 1 - e < e$이므로 위의 셈에서 부등호가 뒤집혀 $d < d'$이면 $h(d) < h(d')$이다. 그래서 $h(d) \le h(d')$인 것은 정확히 $d \le d'$일 때이고, 나머지는 (i)과 같다.

(iii) $h(d) = (1/2)^d (1/2)^{n - d} = (1/2)^n$이어서 모든 우도가 같다. 그래서 모든 $g$가 최대 우도 복호이고, (3)의 등호 조건이 성립하므로 $\operatorname{Err}(f, g) = 1 - 1/M$이다.

(iv) $0^0 = 1$이고 $d \ge 1$이면 $0^d = 0$이므로 $h(0) = 1$이고 $d \ge 1$이면 $h(d) = 0$이다. $y \in C$이면 $L_f(y) = 1$이고, 우도가 $1$인 메시지는 해밍 거리의 (2)의 (i)에 의해 $f(m) = y$인 $m$이다. $y \notin C$이면 모든 우도가 $0$이고 $L_f(y) = 0$이다. (가)에 의해 $g$가 최대 우도 복호인 것은 정확히 모든 $y \in C$에서 $f(g(y)) = y$일 때이다. $\sum_{y} L_f(y) = |C|$이므로 (2)에서 오류 확률의 값이 나온다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_2^n$의 원소 $(a_1, \dots, a_n)$을 $a_1 \cdots a_n$으로 줄여 쓴다.

:::example[Z 채널의 최대 우도 복호]
오류가 $1/2$인 Z 채널을 한 번 쓰고 $M = 2$, $f(1) = 0$, $f(2) = 1$이라 합시다. $0$을 받았을 때 두 메시지의 우도는 $1$과 $1/2$이고, $1$을 받았을 때는 $0$과 $1/2$입니다. 그래서 최대 우도 복호는 $g(0) = 1$, $g(1) = 2$ 하나뿐이고, (2)에 의해 평균 오류 확률은 $1 - (1 + 1/2)/2 = 1/4$입니다. $0$을 받았을 때의 우도의 합은 $3/2$로 $1$이 아닙니다.
:::

:::example[두 번 되풀이하기]
오류가 $1/10$인 이진 대칭 채널을 $2$번 쓰고 $f(1) = 00$, $f(2) = 11$이라 합시다. $L_f(00) = L_f(11) = 81/100$이고 $L_f(01) = L_f(10) = 9/100$이므로 가장 작은 평균 오류 확률은
$$
1 - \frac{1}{2} \cdot \frac{180}{100} = \frac{1}{10}
$$
입니다. 한 번만 보내는 것과 같은 값입니다. 두 번 되풀이하면 오류가 났다는 것을 알아챌 때가 있지만 어느 쪽이 맞는지는 알 수 없습니다.
:::

:::counterexample[최대 오류 확률이 서로 다른 두 최대 우도 복호]
바로 위의 두 번 되풀이하기에서 $01$과 $10$의 두 우도는 같으므로 둘을 어떻게 되찾아도 최대 우도 복호입니다. 둘 다 $1$로 되찾으면 $\operatorname{err}_1 = 1/100$, $\operatorname{err}_2 = 19/100$이고, $01$은 $1$로, $10$은 $2$로 되찾으면 두 오류 확률이 모두 $1/10$입니다. 평균은 둘 다 $1/10$이지만 최대 오류 확률은 $19/100$과 $1/10$으로 다릅니다. 이 정리가 말하는 것은 평균 오류 확률입니다.
:::

:::counterexample[메시지가 똑같은 확률로 나오지 않는 경우]
오류가 $1/10$인 이진 대칭 채널을 한 번 쓰고 $f(1) = 0$, $f(2) = 1$이라 합시다. 메시지 $1$이 $99/100$, $2$가 $1/100$의 확률로 나온다면, 받은 글자를 그대로 믿는 최대 우도 복호는 $1/10$의 확률로 틀리지만, 늘 $1$이라 답하면 $1/100$의 확률로만 틀립니다. 평균 오류 확률 $\operatorname{Err}(f, g)$는 메시지가 똑같은 확률로 나올 때의 수입니다.
:::

## 확인 질문

:::check[오류가 $1/10$인 이진 대칭 채널을 $3$번 쓰고 $f(1) = 000$, $f(2) = 111$이면 최대 우도 복호는 몇 개인가?]
하나입니다. $y$에서 두 부호어까지의 거리의 합은 $3$이므로 두 거리는 같을 수 없습니다. (4)의 (i)에 의해 받은 세 글자 가운데 더 많은 쪽을 따르는 복호 하나만 최대 우도 복호입니다.
:::

:::check[(4)의 (i)은 왜 $e = 0$을 빼고 있는가?]
$e = 0$이면 부호어가 아닌 $y$에서는 모든 우도가 $0$이어서 아무 메시지를 내도 최대 우도 복호이기 때문입니다. $f(1) = 000$, $f(2) = 111$이고 $g(001) = 2$여도 됩니다. 가장 가까운 부호어로 복호하는 것이 최대 우도 복호라는 방향은 $e = 0$에서도 참이지만, 거꾸로는 참이 아닙니다.
:::

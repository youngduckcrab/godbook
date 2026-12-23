---
title: n번 쓰는 채널의 용량
title_en: Capacity of n Uses of a Channel
aliases: [곱 채널의 용량, 채널을 여러 번 쓸 때의 용량, capacity of a product channel, additivity of channel capacity, single-letter bound]
kind: theorem
proof: full
field: information-theory
msc: ["94A15", "94A40"]
level: undergrad
summary: 채널 W 를 n번 쓸 때의 상호정보량이 자리마다의 상호정보량의 합 이하라는 것을, 보내는 열의 글자들이 독립이 아닌 경우까지 증명한다. 따라서 어떤 입력 분포로도 n Cap(W)를 넘지 못하고, 글자를 독립으로 고르면 닿으므로 n번 쓰는 채널의 용량은 n Cap(W)이다.
requires: [set, function, finite-set, number-of-elements-is-unique, number-of-functions, real-number-arithmetic, order-properties-of-reals, finite-product-of-reals, sum-over-a-finite-set, natural-logarithm, discrete-probability-space, uniform-distribution, product-probability-space, random-variable-and-its-distribution, joint-distribution, independent-random-variables, integers-modulo-n, entropy-of-a-finite-distribution, grouping-property-of-entropy, conditioning-reduces-entropy, discrete-memoryless-channel, mutual-information, mutual-information-of-a-channel, channel-capacity, capacity-of-symmetric-channels, binary-entropy-function]
sources:
  - ref: infotheo-rocq-formalization
    loc: "information_theory/channel.v:90, 98–137, 199–215, 328–329, 346–347; information_theory/entropy.v:210 (entropy_fdist_rV), 1551–1564 (independence_bound_on_entropy)"
    checked: original
    note: "n번 쓰는 채널의 정의(DMC)와 상호정보량, 용량의 정의의 근거이다. 독립인 입력의 출력 분포가 출력 분포의 곱이라는 fdist_rV_out(199–215줄)은 (4)의 증명에 쓰는 사실이다. entropy.v 의 entropy_fdist_rV 는 같은 분포를 n번 곱한 분포의 엔트로피가 n배라는 것이고, independence_bound_on_entropy 는 열의 분포의 엔트로피가 자리마다의 분포의 엔트로피의 합 이하라는 것이다. (2)의 부등식은 뒤의 사실을 출력 분포에 쓴 것이다. (2)와 (5)의 증명은 이 사이트가 썼다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
채널, $A^n$과 $x = (x_1, \dots, x_n)$, 출력 분포, $n$번 쓰는 채널 $W^n$, $p^n$은 [[discrete-memoryless-channel|유한 채널과 n번 쓰는 채널]]의 것이고, $\operatorname{PM}(A)$와 엔트로피 $\operatorname{H}$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이다. $\operatorname{I}(p; W)$는 [[mutual-information-of-a-channel|입력 분포와 채널의 상호정보량]]의 것이고, 용량 $\operatorname{Cap}(W)$와 용량에 닿는 입력 분포는 [[channel-capacity|채널 용량]]의 것이다. 아래에서 $A$, $B$는 공집합이 아닌 유한집합, $W$는 $A$에서 $B$로의 채널이고 $n$은 자연수이다. $s \in \operatorname{PM}(A^n)$은 $n$번 쓰는 채널 $W^n$의 입력 분포이고, $p^n$ 꼴이라고 가정하지 않는다.

**한 자리의 분포.** $1 \le i \le n$인 정수 $i$마다, $a \in A$에서의 값이 $x_i = a$인 $x \in A^n$ 전체에 걸친 $s(x)$의 합인 함수를 $s_i$라 하고 $s$의 $i$번째 자리의 분포라 하자.

다음이 성립한다.

1. (자리마다 나누기)
   - (i) $s_i \in \operatorname{PM}(A)$이다. 모든 $b \in B$에서, $y_i = b$인 $y \in B^n$ 전체에 걸친 $(sW^n)(y)$의 합은 $(s_iW)(b)$이다.
   - (ii) $x \in A^n$이면
     $$
     \begin{aligned}
     &\operatorname{H}(W^n(x, \cdot)) \\
     &\quad = \sum_{i=1}^{n} \operatorname{H}(W(x_i, \cdot))
     \end{aligned}
     $$
     이다.
   - (iii)
     $$
     \begin{aligned}
     &\sum_{x \in A^n} s(x) \operatorname{H}(W^n(x, \cdot)) \\
     &= \sum_{i=1}^{n} \sum_{a \in A} s_i(a) \operatorname{H}(W(a, \cdot))
     \end{aligned}
     $$
     이다.
2. (자리마다의 상호정보량의 합)
   $$
   \operatorname{I}(s; W^n) \le \sum_{i=1}^{n} \operatorname{I}(s_i; W)
   $$
   이다. 등호가 성립하는 것은 정확히 모든 $y \in B^n$에서
   $$
   \begin{aligned}
   &(sW^n)(y) \\
   &\quad = (s_1W)(y_1) \cdots (s_nW)(y_n)
   \end{aligned}
   $$
   일 때이다.
3. (아무 입력 분포에서나) 모든 $s \in \operatorname{PM}(A^n)$에서 $\operatorname{I}(s; W^n) \le n \operatorname{Cap}(W)$이다.
4. (독립으로 고른 입력) $p \in \operatorname{PM}(A)$이면 $\operatorname{I}(p^n; W^n) = n \operatorname{I}(p; W)$이다.
5. (용량) $\operatorname{Cap}(W^n) = n \operatorname{Cap}(W)$이다. $p$가 채널 $W$의 용량에 닿는 입력 분포이면 $p^n$은 채널 $W^n$의 용량에 닿는다.
6. (메시지를 보낼 때) $C$가 공집합이 아닌 유한집합, $f : C \to A^n$이 함수, $\mu \in \operatorname{PM}(C)$라 하자. $(\Omega, m)$이 이산 확률공간이고 $P$가 그 확률이며, 함수 $U : \Omega \to C$, $Y : \Omega \to B^n$이 모든 $c \in C$, $y \in B^n$에서
   $$
   \begin{aligned}
   &P(U = c, Y = y) \\
   &\quad = \mu(c)\,W^n(f(c), y)
   \end{aligned}
   $$
   를 만족하면 $\operatorname{I}(U; Y) \le n \operatorname{Cap}(W)$이다. 왼쪽은 [[mutual-information|상호정보량]]의 것이다. $f$가 단사일 필요는 없다.
:::

:::english
Channels, $A^n$ and $x = (x_1, \dots, x_n)$, output distributions, the channel $W^n$ of $n$ uses, and $p^n$ are as in the entry on finite channels and $n$ uses of a channel; $\operatorname{PM}(A)$ and the entropy $\operatorname{H}$ are as in the entry on the entropy of a finite probability distribution. $\operatorname{I}(p; W)$ is as in the entry on the mutual information of an input distribution and a channel, and the capacity $\operatorname{Cap}(W)$ and capacity-achieving input distributions are as in the entry on channel capacity. Below, $A$, $B$ are nonempty finite sets, $W$ is a channel from $A$ to $B$, and $n$ is a natural number. $s \in \operatorname{PM}(A^n)$ is an input distribution of the channel $W^n$ of $n$ uses; it is not assumed to be of the form $p^n$.

**The distribution at one position.** For each integer $i$ with $1 \le i \le n$, let $s_i$ be the function whose value at $a \in A$ is the sum of $s(x)$ over all $x \in A^n$ with $x_i = a$; we call it the distribution of $s$ at the $i$-th position.

The following hold.

1. (Splitting into positions)
   - (i) $s_i \in \operatorname{PM}(A)$. For every $b \in B$, the sum of $(sW^n)(y)$ over all $y \in B^n$ with $y_i = b$ is $(s_iW)(b)$.
   - (ii) For $x \in A^n$,
     $$
     \begin{aligned}
     &\operatorname{H}(W^n(x, \cdot)) \\
     &\quad = \sum_{i=1}^{n} \operatorname{H}(W(x_i, \cdot)).
     \end{aligned}
     $$
   - (iii)
     $$
     \begin{aligned}
     &\sum_{x \in A^n} s(x) \operatorname{H}(W^n(x, \cdot)) \\
     &= \sum_{i=1}^{n} \sum_{a \in A} s_i(a) \operatorname{H}(W(a, \cdot)).
     \end{aligned}
     $$
2. (Sum of the mutual informations at the positions)
   $$
   \operatorname{I}(s; W^n) \le \sum_{i=1}^{n} \operatorname{I}(s_i; W).
   $$
   Equality holds exactly when
   $$
   \begin{aligned}
   &(sW^n)(y) \\
   &\quad = (s_1W)(y_1) \cdots (s_nW)(y_n)
   \end{aligned}
   $$
   for all $y \in B^n$.
3. (For an arbitrary input distribution) $\operatorname{I}(s; W^n) \le n \operatorname{Cap}(W)$ for all $s \in \operatorname{PM}(A^n)$.
4. (Independently chosen letters) If $p \in \operatorname{PM}(A)$, then $\operatorname{I}(p^n; W^n) = n \operatorname{I}(p; W)$.
5. (Capacity) $\operatorname{Cap}(W^n) = n \operatorname{Cap}(W)$. If $p$ achieves the capacity of the channel $W$, then $p^n$ achieves the capacity of the channel $W^n$.
6. (Sending messages) Let $C$ be a nonempty finite set, $f : C \to A^n$ a function, and $\mu \in \operatorname{PM}(C)$. Let $(\Omega, m)$ be a discrete probability space with probability $P$, and let $U : \Omega \to C$, $Y : \Omega \to B^n$ be functions with
   $$
   \begin{aligned}
   &P(U = c, Y = y) \\
   &\quad = \mu(c)\,W^n(f(c), y)
   \end{aligned}
   $$
   for all $c \in C$, $y \in B^n$. Then $\operatorname{I}(U; Y) \le n \operatorname{Cap}(W)$, where the left side is the mutual information of two functions. The function $f$ need not be injective.
:::

## 직관

채널을 $n$번 쓸 때 보내는 쪽은 자리마다 글자를 따로 고를 수도 있고, 앞뒤 글자가 서로 얽힌 열을 보낼 수도 있습니다. 같은 글자를 세 번 되풀이하는 것이 뒤의 예입니다. 서로 얽힌 열을 잘 고르면 한 번 쓸 때의 용량을 $n$배 한 것보다 더 많은 정보를 보낼 수 있지 않을까요? 이 항목은 그럴 수 없다고 답합니다.

까닭은 두 부분으로 나뉩니다. 잡음은 자리마다 따로 생기므로, 보낸 열을 알 때 남는 흩어짐은 자리마다의 흩어짐을 그대로 더한 것입니다. 입력이 얽혀 있어도 이것은 등식입니다. 반면에 받은 열 전체의 엔트로피는 자리마다의 엔트로피의 합을 넘지 못하고, 받은 글자들이 서로 얽혀 있으면 더 작습니다. 그래서 빼고 나면 얽힌 입력이 이득을 주지 못합니다.

얽힌 열이 쓸모없다는 뜻은 아닙니다. 용량은 보낼 수 있는 정보의 한계만 말합니다. 받는 쪽이 오류를 바로잡을 수 있도록 보낼 열을 가려 쓰는 일은 이 식이 다루지 않습니다.

## 증명

:::idea
$\operatorname{H}(W^n(x, \cdot))$는 곱 확률공간의 좌표 함수들이 서로 독립이므로 합으로 나뉜다. 출력의 엔트로피에는 여러 함수의 준가법성을 쓴다. 둘을 빼면 (2)이다.
:::

:::hint
$B^n$ 위의 확률공간에서 좌표 함수 $n$개의 결합 함수는 항등함수이다.
:::

:::hint
(1)의 (iii)에서는 $i$를 정하고 $x$를 $x_i$의 값에 따라 나누어 더한다.
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (6)"처럼, [[discrete-memoryless-channel|유한 채널과 n번 쓰는 채널]]의 번호를 "채널의 (3)"처럼, [[mutual-information-of-a-channel|입력 분포와 채널의 상호정보량]]의 번호를 "정보량의 (6)"처럼, [[conditioning-reduces-entropy|조건을 걸면 엔트로피는 커지지 않는다]]의 (3)을 "준가법성"이라 쓴다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]에 의해 $A^n$, $B^n$은 유한집합이고, 공집합이 아니다.

$w \in \operatorname{PM}(B^n)$일 때 이산 확률공간 $(B^n, w)$ 위에서 $y$에서의 값이 $y_i$인 함수를 $Z_i : B^n \to B$라 하자. $Z_1, \dots, Z_n$의 결합 함수는 $y$에 $y$를 대응시키므로 $\operatorname{H}(Z_1, \dots, Z_n) = \operatorname{H}(w)$이다. 이것을 (가)라 하자.

**(1)의 증명.** (i) $x$에 $x_i$를 대응시키는 함수 $A^n \to A$에 [[grouping-property-of-entropy|엔트로피의 묶음 성질]]의 (1)을 쓰면 $s_i \in \operatorname{PM}(A)$이다. $F : A \to \mathbb{R}$가 함수이면 $A^n$을 $x_i$의 값에 따라 나누어 더할 때 합의 (6)에 의해
$$
\sum_{x \in A^n} s(x)\,F(x_i) = \sum_{a \in A} s_i(a)\,F(a)
$$
이다. 이것을 (나)라 하자. $y_i = b$인 $y$ 전체에 걸쳐 $(sW^n)(y) = \sum_{x \in A^n} s(x)\,W^n(x, y)$를 더하자. 합의 순서를 바꾸고(합의 (7)) 채널의 (3)의 (ii)를 쓰면 $\sum_{x \in A^n} s(x)\,W(x_i, b)$이고, $F(a) = W(a, b)$로 둔 (나)에 의해 $(s_iW)(b)$이다.

(ii) $w = W^n(x, \cdot)$라 하자. 채널의 (3)의 (i)에 의해 $(B^n, w)$는 $(B, W(x_1, \cdot)), \dots, (B, W(x_n, \cdot))$의 곱 확률공간이다. [[independent-random-variables|독립인 확률변수]]의 (6)의 (i)에 의해 $Z_1, \dots, Z_n$은 서로 독립이고 $Z_i$는 $(B, W(x_i, \cdot))$를 따르므로 $\operatorname{H}(Z_i) = \operatorname{H}(W(x_i, \cdot))$이다. (가)와 준가법성의 등호 조건에 의해 $\operatorname{H}(w) = \sum_{i=1}^{n} \operatorname{H}(Z_i)$이다.

(iii) (ii)에 $s(x)$를 곱해 $x$에 대하여 더하고 합의 순서를 바꾼 뒤, $i$마다 $F(a) = \operatorname{H}(W(a, \cdot))$로 둔 (나)를 쓴다.

**(2)의 증명.** $w = sW^n$이라 하자. (1)의 (i)의 둘째 문장은 $Z_i$가 $(B, s_iW)$를 따른다는 것이므로 $\operatorname{H}(Z_i) = \operatorname{H}(s_iW)$이다. (가)와 준가법성에 의해
$$
\operatorname{H}(sW^n) \le \sum_{i=1}^{n} \operatorname{H}(s_iW)
$$
이다. 양쪽에서 (1)의 (iii)의 같은 수를 빼면 왼쪽은 $\operatorname{I}(s; W^n)$, 오른쪽은 $\sum_{i=1}^{n} \operatorname{I}(s_i; W)$가 된다. 등호가 성립하는 것은 정확히 $Z_1, \dots, Z_n$이 서로 독립일 때이다. $Z_1 = y_1$, …, $Z_n = y_n$인 사건은 $\{y\}$이고 그 확률은 $(sW^n)(y)$이므로, 서로 독립의 정의에 의해 이것은 진술의 조건이다.

**(3)의 증명.** (1)의 (i)에 의해 $s_i \in \operatorname{PM}(A)$이므로 $\operatorname{I}(s_i; W) \le \operatorname{Cap}(W)$이다. (2)의 오른쪽은 $n$개의 이런 수의 합이다.

**(4)의 증명.** $s = p^n$이라 하자. $(A^n, p^n)$은 곱 확률공간이므로 [[product-probability-space|곱 확률공간과 베르누이 시행]]의 (4)에 의해 모든 $i$에서 $s_i = p$이다. 채널의 (4)의 (ii)에 의해 $(p^nW^n)(y) = (pW)(y_1) \cdots (pW)(y_n)$이므로 (2)의 등호 조건이 성립하고, 오른쪽은 $n \operatorname{I}(p; W)$이다.

**(5)의 증명.** (3)에 의해 $\operatorname{Cap}(W^n) \le n \operatorname{Cap}(W)$이다. $p$가 채널 $W$의 용량에 닿으면 (4)에 의해 $\operatorname{I}(p^n; W^n) = n \operatorname{Cap}(W)$이다. 그런 $p$는 채널 용량의 (1)에 의해 있으므로 등호가 성립하고 $p^n$은 채널 $W^n$의 용량에 닿는다.

**(6)의 증명.** $V(c, y) = W^n(f(c), y)$라 하자. 정보량의 (6)을 채널 $W^n$에 쓰면 $V$는 $C$에서 $B^n$으로의 채널이고, $s \in \operatorname{PM}(A^n)$이 있어 $\operatorname{I}(\mu; V) = \operatorname{I}(s; W^n)$이다. 가정과 정보량의 (1)에 의해 $\operatorname{I}(U; Y) = \operatorname{I}(\mu; V)$이다. (3)을 쓴다.
:::

## 예시와 반례

:::example[같은 글자를 두 번 보내기]
오류가 $1/10$인 이진 대칭 채널을 두 번 쓰면서 열 $(0, 0)$과 $(1, 1)$만 반반으로 보냅시다. 줄여서 $00$, $11$로 적겠습니다. 받은 열이 $00$일 확률과 $11$일 확률은 각각 $\frac{1}{2}\bigl(\frac{81}{100} + \frac{1}{100}\bigr) = \frac{41}{100}$이고 $01$과 $10$은 각각 $\frac{9}{100}$입니다. 따라서 상호정보량은
$$
\begin{aligned}
&2\operatorname{nlog}\Bigl(\frac{41}{100}\Bigr) + 2\operatorname{nlog}\Bigl(\frac{9}{100}\Bigr) \\
&\quad - 2\operatorname{h}\Bigl(\frac{1}{10}\Bigr) \approx 0.5144
\end{aligned}
$$
입니다. 여기서 $\operatorname{nlog}(x) = -x \ln x$이고 $\operatorname{h}$는 [[binary-entropy-function|이진 엔트로피 함수]]입니다. 자리마다의 분포는 모두 균등하므로 (2)의 오른쪽은 $2(\ln 2 - \operatorname{h}(1/10)) \approx 0.7361$입니다. 되풀이하면 한 번 보낼 때의 $0.3681$보다는 많이 전하지만 두 배에는 미치지 못합니다.
:::

:::counterexample[자리마다의 분포만으로는 정해지지 않는 상호정보량]
$A = \mathbb{Z}_2$인 잡음 없는 채널을 두 번 쓴다고 합시다. 앞의 예처럼 열을 줄여 적습니다. $00$과 $11$만 반반으로 보내는 $s$에서는 $\operatorname{I}(s; W^2) = \operatorname{H}(s) = \ln 2$이고, 네 열을 고르게 보내는 $s'$에서는 $\operatorname{I}(s'; W^2) = 2 \ln 2$입니다. 두 입력 분포는 자리마다의 분포가 모두 균등하여 (2)의 오른쪽이 $2 \ln 2$로 같지만 왼쪽은 다릅니다.
:::

:::counterexample[독립이 아닌 입력에서 등호가 성립하는 경우]
오류가 $1/2$인 이진 대칭 채널을 두 번 쓰면 무엇을 보내도 받는 열은 네 열 위에 고르게 퍼집니다. 그래서 $00$과 $11$만 반반으로 보내도 (2)의 양쪽은 모두 $0$입니다. 등호의 조건은 입력의 글자들이 아니라 출력의 글자들이 서로 독립이라는 것입니다.
:::

## 확인 질문

:::check[$n = 1$이면 (2)와 (5)는 무엇을 말하는가?]
새로 말하는 것이 없습니다. 길이 $1$인 열을 그 글자와 짝지으면 $s_1$은 $s$를 옮긴 것이고 $W^1$은 $W$를 옮긴 것이므로 (2)는 등식이고, 두 채널의 용량은 같습니다.
:::

:::check[이진 대칭 채널을 $n$번 쓸 때의 용량은 얼마인가?]
$n(\ln 2 - \operatorname{h}(e))$입니다. [[capacity-of-symmetric-channels|대칭 채널의 용량]]의 (4)와 이 항목의 (5)에서 나옵니다. 균등한 입력 분포 $p$에서 $p^n$은 길이 $n$인 열 $2^n$개 위의 균등 분포입니다.
:::

:::check[(6)에서 $f$가 모든 메시지를 같은 열로 보내면 $\operatorname{I}(U; Y)$는 얼마인가?]
$0$입니다. $V$의 행이 모두 같으므로 입력 분포와 채널의 상호정보량의 (4)의 (i)을 쓰면 됩니다. (6)의 부등식은 이때도 맞습니다.
:::

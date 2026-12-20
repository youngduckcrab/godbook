---
title: 가장 가까운 부호어로 복호하기
title_en: Nearest-Codeword Decoding
aliases: [가장 가까운 부호어, 최근접 부호어 복호, 최대 가능도 복호, nearest codeword, nearest-codeword decoding, minimum distance decoding, maximum-likelihood decoding]
kind: proposition
proof: full
field: information-theory
msc: ["94B05", "94B35"]
level: undergrad
summary: 받은 단어 y 에 가장 가까운 부호어는 y 와의 해밍 거리가 모든 부호어 가운데 가장 작은 부호어이다. 부호어가 하나라도 있으면 그런 부호어가 있고, y 가 부호어이면 y 자신만이 그것이며, 2·d_H(y, c) 가 최소 거리보다 작거나 C 가 t 개 이하의 오류를 정정하고 d_H(c, y) ≤ t 이면 c 만이 y 에 가장 가까운 부호어임을 보인다.
requires: [set, subset, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, ring, field, vector-space-over-a-field, order-of-a-finite-field, hamming-distance, block-code-and-minimum-distance, error-detecting-and-correcting-capability]
sources:
  - ref: judson-abstract-algebra
    loc: "8.1절 Maximum-Likelihood Decoding 소절 첫 문단, p.94; Block Codes 소절 Table 8.12 뒤 둘째 문단과 Theorem 8.13 의 증명, p.97–98; 8.4절 Efficient Decoding 첫 문단, p.106; 8.6절 Exercise 17, p.111"
    checked: original
    note: "출처는 받은 n-튜플을 '가장 가까운 부호어' 로 복호한다고 가정하고 이것을 최대 가능도 복호(maximum-likelihood decoding)라 부른다('a received n-tuple is decoded into a codeword that is closest to it; that is, we assume that the receiver uses maximum-likelihood decoding'). 같은 소절은 이진 대칭 통신로의 확률 모형과 Theorem 8.7(정확히 k 자리에 오류가 날 확률)을 다루는데, 이 항목은 확률을 다루지 않고 거리로만 정의한다. 가장 가까운 부호어가 둘인 경우에 대해 Table 8.12 뒤의 문단은 d_min = 2 에서 d(x, z) = d(y, z) = 1 인 z 를 받으면 'the decoder cannot decide between x and y' 라고 적는다. 같은 자리의 둘째 문단과 Theorem 8.13 의 증명은 한 자리(또는 n 자리 이하) 오류가 난 단어가 보낸 부호어로 바르게 복호된다는 것을 d(z, y) ≥ n + 1 로 보이는데, 이것이 이 항목의 (3)(4)의 경우이다. 8.4절 첫 문단과 Exercise 17 의 끝 문장은 복호가 가장 가까운 부호어를 찾는 일이라고 적는다. 반례 '가장 가까운 부호어가 셋인 단어' 는 Table 8.12 뒤 문단의 'cannot decide' 와 같은 현상을 원소가 셋인 체 위의 블록 부호에서 보인 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
유한체, 블록 부호, 부호어, $|C|$, 최소 거리 $d_{\min}(C)$는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것이고, 해밍 거리 $d_{\mathrm{H}}$는 [[hamming-distance|해밍 거리]]의 것이며, "$t$개 이하의 오류를 정정한다"는 [[error-detecting-and-correcting-capability|오류 검출 능력과 정정 능력]]의 것이다.

**가장 가까운 부호어.** $F$가 유한체, $n$이 자연수, $C$가 $F$ 위의 길이 $n$인 블록 부호이고 $y \in F^n$이라 하자. 부호어 $c \in C$가 **$C$에서 $y$에 가장 가까운 부호어**(nearest codeword to $y$ in $C$)인 것은 정확히 모든 $c' \in C$에서
$$
d_{\mathrm{H}}(y, c) \le d_{\mathrm{H}}(y, c')
$$
일 때이다. 받은 단어 $y$를 $C$에서 $y$에 가장 가까운 부호어로 되돌리는 것을 **가장 가까운 부호어로 복호하기**(nearest-codeword decoding)라 한다.

다음이 성립한다. 아래에서 $F$, $n$, $C$, $y$는 위와 같다.

1. (존재) $C \ne \emptyset$이면 $C$에서 $y$에 가장 가까운 부호어가 있다.
2. (받은 단어가 부호어일 때) $y \in C$이면 $C$에서 $y$에 가장 가까운 부호어는 $y$ 하나뿐이다.
3. (최소 거리의 절반보다 가까울 때) $|C| \ge 2$이고 $c \in C$가 $2 \cdot d_{\mathrm{H}}(y, c) < d_{\min}(C)$를 만족하면, $c$와 다른 모든 $c' \in C$에서 $d_{\mathrm{H}}(y, c) < d_{\mathrm{H}}(y, c')$이다. 따라서 $C$에서 $y$에 가장 가까운 부호어는 $c$ 하나뿐이다.
4. (오류가 $t$개 이하일 때) $t$가 $0$ 이상인 정수이고 $C$가 $t$개 이하의 오류를 정정하며, $c \in C$이고 $d_{\mathrm{H}}(c, y) \le t$이면 $C$에서 $y$에 가장 가까운 부호어는 $c$ 하나뿐이다.
:::

:::english
Finite fields, block codes, codewords, $|C|$ and the minimum distance $d_{\min}(C)$ are as in the entry on block codes and minimum distance; the Hamming distance $d_{\mathrm{H}}$ is as in the entry on Hamming distance, and "corrects $t$ or fewer errors" is as in the entry on error-detecting and error-correcting capability.

**Nearest codeword.** Let $F$ be a finite field, $n$ a natural number, $C$ a block code of length $n$ over $F$, and $y \in F^n$. A codeword $c \in C$ is a **nearest codeword to $y$ in $C$** exactly when
$$
d_{\mathrm{H}}(y, c) \le d_{\mathrm{H}}(y, c')
$$
for all $c' \in C$. Replacing a received word $y$ by a nearest codeword to $y$ in $C$ is called **nearest-codeword decoding**.

The following hold, where $F$, $n$, $C$, $y$ are as above.

1. (Existence) If $C \ne \emptyset$, there is a nearest codeword to $y$ in $C$.
2. (When the received word is a codeword) If $y \in C$, then $y$ is the only nearest codeword to $y$ in $C$.
3. (Closer than half the minimum distance) If $|C| \ge 2$ and $c \in C$ satisfies $2 \cdot d_{\mathrm{H}}(y, c) < d_{\min}(C)$, then $d_{\mathrm{H}}(y, c) < d_{\mathrm{H}}(y, c')$ for every $c' \in C$ different from $c$. Hence $c$ is the only nearest codeword to $y$ in $C$.
4. (At most $t$ errors) If $t$ is an integer with $t \ge 0$, $C$ corrects $t$ or fewer errors, $c \in C$ and $d_{\mathrm{H}}(c, y) \le t$, then $c$ is the only nearest codeword to $y$ in $C$.
:::

## 직관

받는 쪽은 도착한 단어 $y$만 보고 무엇을 보냈는지 짐작해야 합니다. 오류가 드물다면 적게 바뀌었을 가능성이 크므로, $y$와 가장 적은 자리에서 다른 부호어를 보낸 것으로 보는 것이 자연스럽습니다. 이것이 가장 가까운 부호어로 복호하기입니다.

이 규칙이 늘 하나의 답을 주지는 않습니다. $y$에서 같은 거리에 부호어가 여럿 있으면 거리만으로는 고를 수 없습니다. 그래서 이 항목은 복호를 함수로 두지 않고 "가장 가까운 부호어"라는 성질로 정의하고, 그것이 하나뿐인 조건을 따로 진술합니다.

(3)과 (4)는 이 규칙이 믿을 만한 경우를 말합니다. 보낸 부호어 $c$에서 오류가 $t$개 이하로 났고 블록 부호가 $t$개 이하의 오류를 정정하면, $y$에 가장 가까운 부호어는 바로 $c$입니다. 오류가 그보다 많이 나면, 가장 가까운 부호어가 하나뿐이더라도 그것이 보낸 부호어라는 보장은 없습니다.

## 증명

:::idea
(1)은 $C$의 원소에서 $y$까지의 거리 가운데 가장 작은 것을 잡는 것이고, (3)은 해밍 거리의 삼각부등식으로 다른 부호어가 더 멀다는 것을 보인다. (4)는 오류 정정의 판정으로 (3)에 옮긴다.
:::

:::proof
아래에서 정수의 부등식은 [[well-ordering-principle]]의 (Z5)–(Z7), (L2)와 [[prime-number]]의 (Z1)로 다룬다.

**(1)의 증명.** $M = \{d_{\mathrm{H}}(y, c') : c' \in C\}$는 $C \ne \emptyset$이므로 공집합이 아닌 정수의 집합이고, [[hamming-distance|해밍 거리]]의 (1)에 의해 원소가 모두 $0$ 이상이어서 아래로 유계이다. [[well-ordering-principle]]의 3에 의해 $M$은 최소 원소 $m$을 갖고, $m \in M$이므로 $d_{\mathrm{H}}(y, c) = m$인 $c \in C$가 있다. 모든 $c' \in C$에서 $d_{\mathrm{H}}(y, c') \in M$이므로 $d_{\mathrm{H}}(y, c) \le d_{\mathrm{H}}(y, c')$이다.

**(2)의 증명.** 해밍 거리의 (2)의 (i)에 의해 $d_{\mathrm{H}}(y, y) = 0$이고, 해밍 거리의 (1)에 의해 모든 $c' \in C$에서 $0 \le d_{\mathrm{H}}(y, c')$이므로 $y$는 $y$에 가장 가까운 부호어이다. $c$도 그렇다면 $d_{\mathrm{H}}(y, c) \le d_{\mathrm{H}}(y, y) = 0$이므로 $d_{\mathrm{H}}(y, c) = 0$이고, 해밍 거리의 (2)의 (i)에 의해 $c = y$이다.

**(3)의 증명.** $a = d_{\mathrm{H}}(y, c)$로 두고, $c' \in C$이고 $c' \ne c$라 하자. [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 (3)의 (i)과 해밍 거리의 (2)의 (ii), (iii)에 의해
$$
\begin{aligned}
d_{\min}(C) &\le d_{\mathrm{H}}(c, c') \\
&\le a + d_{\mathrm{H}}(y, c')
\end{aligned}
$$
이다. $2 \cdot a < d_{\min}(C)$이므로 $a + a < a + d_{\mathrm{H}}(y, c')$이고, 양변에서 $a$를 빼면 $a < d_{\mathrm{H}}(y, c')$이다. 따라서 모든 $c' \in C$에서 $a \le d_{\mathrm{H}}(y, c')$이므로 $c$는 $y$에 가장 가까운 부호어이다. $c'' \ne c$인 $c'' \in C$가 $y$에 가장 가까운 부호어라면 $d_{\mathrm{H}}(y, c'') \le a$인데 방금 보인 것에 의해 $a < d_{\mathrm{H}}(y, c'')$이므로 어긋난다.

**(4)의 증명.** $|C| \le 1$이면 $c \in C$이므로 $C = \{c\}$이고, $c$는 $y$에 가장 가까운 부호어이며 $C$의 원소는 $c$뿐이다. $|C| \ge 2$이면 [[error-detecting-and-correcting-capability|오류 검출 능력과 정정 능력]]의 (4)에 의해 $d_{\min}(C) \ge 2t + 1$이다. 해밍 거리의 (2)의 (ii)에 의해 $d_{\mathrm{H}}(y, c) = d_{\mathrm{H}}(c, y) \le t$이므로
$$
\begin{aligned}
2 \cdot d_{\mathrm{H}}(y, c) &\le 2t \\
&< 2t + 1 \le d_{\min}(C)
\end{aligned}
$$
이고, (3)에서 나온다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$($p$는 소수)의 원소 $[0], [1], \dots, [p-1]$을 $0, 1, \dots, p - 1$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 쓴다.

:::example[길이 6인 이진 블록 부호에서 한 자리 오류 되돌리기]
$F = \mathbb{Z}_2$, $n = 6$에서 $C = \{000000, 111000, 000111, 111111\}$의 서로 다른 두 부호어 사이의 거리는 $3, 3, 6, 6, 3, 3$이므로 $d_{\min}(C) = 3$입니다. $111000$을 보냈는데 셋째 자리가 바뀌어 $y = 110000$을 받았다고 합시다. 네 부호어까지의 거리는 차례로 $2, 1, 5, 4$이고, $2 \cdot 1 < 3$이므로 (3)에 의해 $y$에 가장 가까운 부호어는 $111000$ 하나뿐입니다. 보낸 부호어가 되돌려졌습니다.
:::

:::example[(3)의 조건 밖에서도 하나뿐인 경우]
같은 블록 부호에서 $y = 110100$을 받으면 네 부호어까지의 거리는 $3, 2, 4, 3$이어서 가장 가까운 부호어는 $111000$ 하나뿐입니다. 그런데 $2 \cdot 2 = 4$는 $d_{\min}(C) = 3$보다 작지 않으므로 (3)의 조건은 성립하지 않습니다. (3)은 하나뿐이기 위한 충분조건이고 필요조건이 아닙니다. 이 $y$는 $111000$에서 두 자리가 바뀐 것일 수도, $000000$에서 세 자리가 바뀐 것일 수도 있습니다.
:::

:::counterexample[가장 가까운 부호어가 셋인 단어]
$F = \mathbb{Z}_3$, $n = 4$에서 $C = \{0000, 1110, 2201, 0122\}$이고 $y = 0101$이면 네 부호어까지의 거리는 차례로 $2, 3, 2, 2$입니다. $0000$, $2201$, $0122$가 모두 $y$에 가장 가까운 부호어이므로, 가장 가까운 부호어는 하나로 정해지지 않습니다.
:::

## 확인 질문

:::check[바로 위의 블록 부호 $C = \{0000, 1110, 2201, 0122\}$에서 $y = 0121$에 가장 가까운 부호어는 무엇인가?]
$0122$입니다. 네 부호어까지의 거리는 차례로 $3, 3, 3, 1$입니다. 이 블록 부호의 최소 거리는 $3$이고 $2 \cdot 1 < 3$이므로 (3)에 의해 그것 하나뿐입니다.
:::

:::check[$y$가 부호어일 때 가장 가까운 부호어로 복호하면 무엇이 나오는가?]
$y$ 자신입니다((2)). 받은 단어가 부호어이면 오류가 났더라도 다른 부호어로 바뀐 것인지 알 수 없으므로, 이 복호는 아무것도 고치지 않습니다.
:::

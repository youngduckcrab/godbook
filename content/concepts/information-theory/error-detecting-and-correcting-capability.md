---
title: 오류 검출 능력과 정정 능력
title_en: Error-Detecting and Error-Correcting Capability
aliases: [오류 검출, 오류 정정, t개 이하의 오류를 검출한다, t개 이하의 오류를 정정한다, error detection, error correction, detects t errors, corrects t errors]
kind: theorem
proof: full
field: information-theory
msc: ["94B05", "94B25"]
level: undergrad
summary: 블록 부호 C 가 t 개 이하의 오류를 검출한다는 것은 부호어에서 1 개 이상 t 개 이하의 자리가 바뀐 단어가 부호어가 아니라는 것이고, 정정한다는 것은 어느 단어에서나 거리 t 안에 있는 부호어가 많아야 하나라는 것이다. 부호어가 둘 이상이면 C 가 t 개 이하의 오류를 검출하는 것은 정확히 d_min(C) ≥ t + 1 일 때이고, 정정하는 것은 정확히 d_min(C) ≥ 2t + 1 일 때임을 보인다.
requires: [set, subset, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, ring, field, vector-space-over-a-field, order-of-a-finite-field, hamming-distance, block-code-and-minimum-distance]
sources:
  - ref: judson-abstract-algebra
    loc: "8.1절 Block Codes 소절, Table 8.12 뒤의 두 문단과 Theorem 8.13, p.97–98; Example 8.14, p.98; 8.5절 Reading Questions 1, p.109; 8.6절 Exercise 5, p.109"
    checked: original
    note: "출처는 검출과 정정을 Table 8.12 뒤의 문단에서 문장으로 설명한다. 그 문단은 d(x, y) = 1 이면 한 자리 오류가 x 를 y 로 바꿀 수 있고, d_min = 2 이면 한 자리 오류를 검출할 수 있지만 d(x, z) = d(y, z) = 1 인 z 를 받으면 'the decoder cannot decide between x and y' 라고 적으며, d_min ≥ 3 이면 한 자리 오류를 모두 정정한다고 적는다. Theorem 8.13 은 'Let C be a code with d_min = 2n + 1. Then C can correct any n or fewer errors. Furthermore, any 2n or fewer errors can be detected in C.' 이고, 이 항목의 (5)의 (i)이 그것을 d_min ≥ 2t + 1 로 넓힌 것이다. 출처의 정리는 등호 d_min = 2n + 1 을 가정하고 '정정·검출할 수 있다' 는 방향을 진술한다. 이 항목은 검출과 정정을 정의로 세우고 (3)(4)에서 두 방향을 모두 증명하며, (4)의 역방향에는 해밍 거리의 중간 단어(hamming-distance 의 (4))를 쓴다. 증명의 앞 방향은 Theorem 8.13 의 증명과 같은 삼각부등식 계산이다. 예시 '한 자리 오류에 같은 거리에 있는 부호어 넷' 은 Table 8.12 뒤 문단의 d_min = 2 인 경우를 4비트 짝수 패리티 부호에서 보인 것이다. 예시 '원소가 셋인 체 위의 부호어 넷이 정정하고 검출하는 것' 은 Example 8.14(p.98)가 부호어 넷, 최소 거리 3 인 이진 부호를 'single error-correcting' 이라 하는 것과 같은 결론을 원소가 셋인 체에서 얻는다. 확인 질문 '최소 거리가 $5$인 블록 부호가 정정하고 검출하는 오류의 개수는?' 은 Reading Question 1 과 Exercise 5 처럼 최소 거리(Exercise 5 는 선형 부호의 최소 무게)에서 두 능력을 읽는 문제이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
유한체, 블록 부호, 부호어, $|C|$, 최소 거리 $d_{\min}(C)$는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것이고, 해밍 거리 $d_{\mathrm{H}}$는 [[hamming-distance|해밍 거리]]의 것이다.

$F$가 유한체, $n$이 자연수, $C$가 $F$ 위의 길이 $n$인 블록 부호, $t$가 $0$ 이상인 정수라 하자.

**검출.** $C$가 **$t$개 이하의 오류를 검출한다**(detects $t$ or fewer errors)는 것은 정확히 다음이 성립할 때이다: $c \in C$이고 $y \in F^n$이며 $1 \le d_{\mathrm{H}}(c, y) \le t$이면 $y \notin C$이다.

**정정.** $C$가 **$t$개 이하의 오류를 정정한다**(corrects $t$ or fewer errors)는 것은 정확히 다음이 성립할 때이다: $y \in F^n$이고 $c, c' \in C$이며 $d_{\mathrm{H}}(c, y) \le t$, $d_{\mathrm{H}}(c', y) \le t$이면 $c = c'$이다. 곧 모든 $y \in F^n$에 대하여 $d_{\mathrm{H}}(c, y) \le t$인 부호어 $c$가 많아야 하나이고, 같은 말로 서로 다른 두 부호어 $c$, $c'$에 대하여 두 집합 $\{y \in F^n : d_{\mathrm{H}}(c, y) \le t\}$와 $\{y \in F^n : d_{\mathrm{H}}(c', y) \le t\}$가 서로소이다.

다음이 성립한다.

1. ($t = 0$) 모든 블록 부호는 $0$개 이하의 오류를 검출하고 정정한다.
2. (부호어가 하나 이하) $|C| \le 1$이면 $C$는 모든 $t \ge 0$에서 $t$개 이하의 오류를 검출하고 정정한다.
3. (검출의 판정) $|C| \ge 2$이면, $C$가 $t$개 이하의 오류를 검출하는 것은 정확히 $d_{\min}(C) \ge t + 1$일 때이다.
4. (정정의 판정) $|C| \ge 2$이면, $C$가 $t$개 이하의 오류를 정정하는 것은 정확히 $d_{\min}(C) \ge 2t + 1$일 때이다.
5. (정정과 검출)
   - (i) $|C| \ge 2$이고 $d_{\min}(C) \ge 2t + 1$이면 $C$는 $t$개 이하의 오류를 정정하고 $2t$개 이하의 오류를 검출한다.
   - (ii) $C$가 $t$개 이하의 오류를 정정하면 $C$는 $2t$개 이하의 오류를 검출한다.
6. (단조성) $0 \le t' \le t$인 정수 $t'$에 대하여, $C$가 $t$개 이하의 오류를 검출하면 $t'$개 이하의 오류를 검출하고, $t$개 이하의 오류를 정정하면 $t'$개 이하의 오류를 정정한다.
:::

:::english
Finite fields, block codes, codewords, $|C|$ and the minimum distance $d_{\min}(C)$ are as in the entry on block codes and minimum distance, and the Hamming distance $d_{\mathrm{H}}$ is as in the entry on Hamming distance.

Let $F$ be a finite field, $n$ a natural number, $C$ a block code of length $n$ over $F$, and $t$ an integer with $t \ge 0$.

**Detection.** $C$ **detects $t$ or fewer errors** exactly when the following holds: if $c \in C$, $y \in F^n$ and $1 \le d_{\mathrm{H}}(c, y) \le t$, then $y \notin C$.

**Correction.** $C$ **corrects $t$ or fewer errors** exactly when the following holds: if $y \in F^n$, $c, c' \in C$, $d_{\mathrm{H}}(c, y) \le t$ and $d_{\mathrm{H}}(c', y) \le t$, then $c = c'$. That is, for every $y \in F^n$ there is at most one codeword $c$ with $d_{\mathrm{H}}(c, y) \le t$; equivalently, for any two distinct codewords $c$, $c'$, the sets $\{y \in F^n : d_{\mathrm{H}}(c, y) \le t\}$ and $\{y \in F^n : d_{\mathrm{H}}(c', y) \le t\}$ are disjoint.

The following hold.

1. ($t = 0$) Every block code detects and corrects $0$ or fewer errors.
2. (At most one codeword) If $|C| \le 1$, then $C$ detects and corrects $t$ or fewer errors for every $t \ge 0$.
3. (Criterion for detection) If $|C| \ge 2$, then $C$ detects $t$ or fewer errors exactly when $d_{\min}(C) \ge t + 1$.
4. (Criterion for correction) If $|C| \ge 2$, then $C$ corrects $t$ or fewer errors exactly when $d_{\min}(C) \ge 2t + 1$.
5. (Correction and detection)
   - (i) If $|C| \ge 2$ and $d_{\min}(C) \ge 2t + 1$, then $C$ corrects $t$ or fewer errors and detects $2t$ or fewer errors.
   - (ii) If $C$ corrects $t$ or fewer errors, then $C$ detects $2t$ or fewer errors.
6. (Monotonicity) For an integer $t'$ with $0 \le t' \le t$: if $C$ detects $t$ or fewer errors, then it detects $t'$ or fewer errors, and if it corrects $t$ or fewer errors, then it corrects $t'$ or fewer errors.
:::

## 직관

부호어 $c$를 보냈는데 $1$개 이상 $t$개 이하의 자리가 바뀌어 $y$가 도착했다고 합시다. $y$가 부호어가 아니면 받는 쪽은 "무언가 바뀌었다"는 것을 압니다. 이것이 검출입니다. 바뀐 단어가 다른 부호어가 되려면 적어도 $d_{\min}(C)$개의 자리가 바뀌어야 하므로, $t < d_{\min}(C)$이면 늘 알아챕니다. 거꾸로 거리가 $d_{\min}(C)$인 두 부호어 사이에서는 정확히 그만큼 바뀌면 한 부호어가 다른 부호어가 되어 알아챌 수 없습니다.

정정은 더 많이 요구합니다. 받은 단어에서 거리 $t$ 안에 부호어가 하나뿐이어야 "보낸 것은 그것"이라고 되돌릴 수 있습니다. 두 부호어 $c$, $c'$의 거리 $t$ 안 영역이 겹치지 않으려면 두 부호어가 $2t$보다 멀리 있어야 합니다. 거리가 $2t$ 이하이면 $c$에서 $c'$로 가는 길의 중간쯤, $c$에서 $t$걸음 안이면서 $c'$에서도 $t$걸음 안인 단어가 있고, 그 단어를 받으면 어느 쪽에서 왔는지 정할 수 없습니다. (4)의 역방향은 이 중간 단어를 실제로 만들어 보입니다.

$d_{\min}(C)$가 짝수이면, 예를 들어 $4$이면 (4)에 의해 정정할 수 있는 것은 $1$개까지이고 (3)에 의해 검출할 수 있는 것은 $3$개까지입니다. 최소 거리가 $3$에서 $4$로 커져도 정정 능력은 늘지 않고 검출 능력만 늡니다.

## 증명

:::idea
앞 방향은 해밍 거리의 삼각부등식이다. 역방향은 최소 거리를 실현하는 두 부호어 $c$, $c'$을 잡는다. 검출에서는 $c'$ 자신이, 정정에서는 해밍 거리의 중간 단어가 조건을 깨는 단어가 된다.
:::

:::proof
아래에서 정수의 부등식은 [[well-ordering-principle]]의 (Z5)–(Z7)과 [[prime-number]]의 (Z1)로 다룬다. 특히 정수 $a$, $b$에서 $a \le b$가 아니면 $b < a$이고, 따라서 $b + 1 \le a$이다.

**정정의 세 꼴.** 정의의 조건은 "$y$를 고정하면 $d_{\mathrm{H}}(c, y) \le t$인 부호어 $c$가 많아야 하나"를 풀어 쓴 것이다. 두 집합 $\{y : d_{\mathrm{H}}(c, y) \le t\}$와 $\{y : d_{\mathrm{H}}(c', y) \le t\}$가 만나는 것은 정확히 $d_{\mathrm{H}}(c, y) \le t$이고 $d_{\mathrm{H}}(c', y) \le t$인 $y$가 있을 때이므로, "서로 다른 두 부호어에 대하여 두 집합이 서로소"인 것은 정확히 "그런 $y$가 있으면 $c = c'$"일 때이다.

**(1)의 증명.** $1 \le d_{\mathrm{H}}(c, y) \le 0$인 $y$는 없으므로 검출의 조건은 따질 것이 없다. $d_{\mathrm{H}}(c, y) \le 0$이고 $d_{\mathrm{H}}(c', y) \le 0$이면 [[hamming-distance|해밍 거리]]의 (1)에 의해 두 거리는 $0$이고, 해밍 거리의 (2)의 (i)에 의해 $c = y = c'$이다.

**(2)의 증명.** $c, c' \in C$이면 $c = c'$이다. 그렇지 않다면 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 (2)의 (i)에 의해 $|C| \ge 2$가 되어 어긋난다. 따라서 정정의 조건이 성립한다. 검출에서 $c \in C$이고 $1 \le d_{\mathrm{H}}(c, y)$이면 $y \ne c$이므로, $y \in C$라면 방금 본 것과 어긋난다. 따라서 $y \notin C$이다.

**(3)의 증명.** $d_{\min}(C) \ge t + 1$이라 하자. $c \in C$이고 $1 \le d_{\mathrm{H}}(c, y) \le t$인데 $y \in C$라면, 해밍 거리의 (2)의 (i)에 의해 $y \ne c$이므로 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 (3)의 (i)에 의해 $d_{\mathrm{H}}(c, y) \ge t + 1$이 되어 $d_{\mathrm{H}}(c, y) \le t$와 어긋난다. 따라서 $y \notin C$이다.

거꾸로 $C$가 $t$개 이하의 오류를 검출한다고 하자. 같은 항목의 (2)의 (ii)에 의해 $c \ne c'$이고 $d_{\mathrm{H}}(c, c') = d_{\min}(C)$인 $c, c' \in C$가 있고, $d_{\min}(C) \ge 1$이다. $d_{\min}(C) \le t$라면 $1 \le d_{\mathrm{H}}(c, c') \le t$이고 $c' \in C$이므로 검출의 조건과 어긋난다. 따라서 $t < d_{\min}(C)$이고 $d_{\min}(C) \ge t + 1$이다.

**(4)의 증명.** $d_{\min}(C) \ge 2t + 1$이라 하자. $c, c' \in C$이고 $d_{\mathrm{H}}(c, y) \le t$, $d_{\mathrm{H}}(c', y) \le t$인데 $c \ne c'$이라면, 해밍 거리의 (2)의 (ii), (iii)에 의해
$$
\begin{aligned}
d_{\mathrm{H}}(c, c') &\le d_{\mathrm{H}}(c, y) + d_{\mathrm{H}}(y, c') \\
&\le t + t = 2t
\end{aligned}
$$
이고, [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 (3)의 (i)에 의해 $d_{\mathrm{H}}(c, c') \ge 2t + 1$이므로 어긋난다. 따라서 $c = c'$이다.

거꾸로 $C$가 $t$개 이하의 오류를 정정한다고 하자. 같은 항목의 (2)의 (ii)에 의해 $c \ne c'$이고 $d_{\mathrm{H}}(c, c') = d$, $d = d_{\min}(C)$인 $c, c' \in C$가 있다. $d \le 2t$라고 하고 어긋남을 이끌자. $t \le d$이면 $s = t$, $d < t$이면 $s = d$로 두면 $0 \le s \le d$이다. [[hamming-distance|해밍 거리]]의 (4)에 의해 $d_{\mathrm{H}}(c, w) = s$이고 $d_{\mathrm{H}}(w, c') = d - s$인 $w \in F^n$이 있다. $s \le t$이다. 또 $s = t$이면 $d \le 2t$에서 $d - s \le t$이고, $s = d$이면 $d - s = 0 \le t$이다. 따라서 해밍 거리의 (2)의 (ii)에 의해 $d_{\mathrm{H}}(c, w) \le t$이고 $d_{\mathrm{H}}(c', w) \le t$이며, 정정의 조건에 의해 $c = c'$이 되어 어긋난다. 따라서 $2t < d$이고 $d_{\min}(C) \ge 2t + 1$이다.

**(5)의 증명.** (i): (4)에 의해 $C$는 $t$개 이하의 오류를 정정한다. $d_{\min}(C) \ge 2t + 1$이므로 (3)을 $2t$에 쓰면 $C$는 $2t$개 이하의 오류를 검출한다. (ii): $|C| \le 1$이면 (2)에서 나온다. $|C| \ge 2$이면 (4)에 의해 $d_{\min}(C) \ge 2t + 1$이므로 (i)에서 나온다.

**(6)의 증명.** $1 \le d_{\mathrm{H}}(c, y) \le t'$이면 $1 \le d_{\mathrm{H}}(c, y) \le t$이고, $d_{\mathrm{H}}(c, y) \le t'$이면 $d_{\mathrm{H}}(c, y) \le t$이므로, 두 조건은 $t$에서의 조건에서 바로 나온다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$($p$는 소수)의 원소 $[0], [1], \dots, [p-1]$을 $0, 1, \dots, p - 1$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 쓴다.

:::example[원소가 셋인 체 위의 부호어 넷이 정정하고 검출하는 것]
$F = \mathbb{Z}_3$, $n = 4$에서 $C = \{0000, 1110, 2201, 0122\}$의 서로 다른 두 부호어 사이의 거리는 차례로 $3, 3, 3, 4, 3, 4$이므로 $d_{\min}(C) = 3$입니다. (4)와 (3)에 의해 $C$는 $1$개 이하의 오류를 정정하고 $2$개 이하의 오류를 검출합니다. $3 < 2 \cdot 2 + 1$이므로 $2$개 이하의 오류는 정정하지 못합니다. 실제로 $y = 1100$은 $d_{\mathrm{H}}(0000, y) = 2$, $d_{\mathrm{H}}(1110, y) = 1$이어서 두 부호어에서 모두 거리 $2$ 안에 있습니다. 또 부호어 $0000$에서 세 자리가 바뀌면 부호어 $1110$이 될 수 있으므로 $3$개 이하의 오류는 검출하지 못합니다.
:::

:::example[한 자리 오류에 같은 거리에 있는 부호어 넷]
$F = \mathbb{Z}_2$, $n = 4$에서 좌표의 합이 $0$인 단어 전체
$$
\begin{aligned}
C = \{&0000, 0011, 0101, 0110, \\
&1001, 1010, 1100, 1111\}
\end{aligned}
$$
의 최소 거리는 $2$입니다. (3)에 의해 $C$는 $1$개 이하의 오류를 검출하지만, (4)에 의해 정정하는 것은 $0$개 이하뿐입니다. 받은 단어 $1000$은 부호어가 아니므로 오류가 났다는 것은 알지만, 거리 $1$ 안에 부호어 $0000$, $1001$, $1010$, $1100$이 넷이나 있어 어느 것을 보냈는지 정할 수 없습니다.
:::

:::counterexample[두 부호어가 모두 거리 2 안에 있는 단어]
$F = \mathbb{Z}_2$, $n = 4$에서 $C = \{0000, 1111\}$의 최소 거리는 $4$입니다. $4 \ge 2 \cdot 1 + 1$이므로 $C$는 $1$개 이하의 오류를 정정하고 $3$개 이하의 오류를 검출합니다. 그러나 $y = 1100$은 두 부호어에서 모두 거리 $2$이므로 $C$는 $2$개 이하의 오류를 정정하지 못합니다. 최소 거리가 $2t + 1$보다 $1$ 큰 짝수이어도 정정 능력은 $t$에 머뭅니다.
:::

## 역사와 맥락

출처의 Theorem 8.13 은 최소 거리가 홀수 $2n + 1$인 부호에서 $n$개 이하의 오류를 정정하고 $2n$개 이하의 오류를 검출한다는 한 방향을 진술합니다. 이 항목은 검출과 정정을 집합의 조건으로 정의해 두 판정 (3)(4)를 양방향으로 진술했습니다.

## 확인 질문

:::check[최소 거리가 $5$인 블록 부호가 정정하고 검출하는 오류의 개수는?]
(4)에 의해 정정하는 것은 $5 \ge 2t + 1$인 $t$, 곧 $2$개 이하의 오류이고, $3$개 이하는 정정하지 못합니다. (3)에 의해 검출하는 것은 $5 \ge t + 1$인 $t$, 곧 $4$개 이하의 오류이고, $5$개 이하는 검출하지 못합니다.
:::

:::check[부호어가 하나뿐인 블록 부호가 모든 $t$에서 오류를 정정한다는 것은 쓸모 있는 말인가?]
정의에 따르면 참입니다((2)). 하지만 부호어가 하나뿐이면 보낼 수 있는 정보가 하나뿐이어서, 받은 단어를 보지 않아도 보낸 것을 압니다. 최소 거리로 능력을 재는 (3)(4)가 부호어가 둘 이상인 경우만 다루는 까닭입니다.
:::

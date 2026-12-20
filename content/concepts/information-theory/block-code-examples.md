---
title: 블록 부호의 예
title_en: Examples of Block Codes
aliases: [반복 부호, 합이 0인 부호, 패리티 부호, 짝수 패리티 부호, repetition code, parity-check code, even-parity code, zero-sum code]
kind: proposition
proof: full
field: information-theory
msc: ["94B05", "94B25"]
level: undergrad
summary: 원소가 q 개인 유한체 F 위에서 세 가지 블록 부호를 살핀다. Fⁿ 전체는 최소 거리가 1 이고, 모든 좌표가 같은 단어 전체인 반복 부호는 부호어가 q 개이고 최소 거리가 n 이며, 좌표의 합이 0 인 단어 전체(n ≥ 2)는 부호어가 q^{n−1} 개이고 최소 거리가 2 이다. 각각이 몇 개 이하의 오류를 검출하고 정정하는지를 구한다.
requires: [set, subset, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, prime-power-divisors, ring, field, integers-modulo-n, finite-integral-domain-is-a-field, finite-sums-in-a-ring, vector-space-over-a-field, number-of-elements-of-finite-vector-space, order-of-a-finite-field, hamming-distance, block-code-and-minimum-distance, error-detecting-and-correcting-capability]
sources:
  - ref: judson-abstract-algebra
    loc: "8.1절 Error-Detecting and Correcting Codes, Example 8.2, p.92–93; Example 8.3 과 그 뒤 문단, p.93–94; Example 8.4 와 Table 8.5, p.94; Block Codes 소절, Example 8.9, p.96; Table 8.12 와 그 앞 문단, p.97; 8.6절 Exercise 14, p.111"
    checked: original
    note: "출처의 Example 8.2 는 메시지 (x₁, …, xₙ) 전체를 (x₁, …, xₙ, x₁, …, xₙ, x₁, …, xₙ) 처럼 세 번 이어 보내는 방법을, Example 8.4 는 0 을 (000), 1 을 (111) 로 보내는 방법을 다루고 Table 8.5 에서 받은 3-튜플마다 두 부호어와의 거리를 적은 뒤 한 자리 오류를 모두 검출하고 정정한다고 적는다. 부호어의 집합 {(000), (111)} 은 (2)의 반복 부호에서 F = ℤ₂, n = 3 인 경우이다. Example 8.3 과 Example 8.9 는 ASCII 문자 일곱 비트에 x₈ = x₇ + ⋯ + x₁ 인 검사 비트를 붙이는 짝수 패리티 방식((8, 7)-블록 부호)이고, Table 8.12 는 첫 세 비트가 정보이고 넷째 비트가 짝수 패리티 검사 비트인 4비트 부호어 여덟 개 사이의 거리를 모두 적어 최소 거리가 2 라고 한다. 이 부호어의 집합들은 (3)의 합이 0 인 부호에서 F = ℤ₂, n = 8 과 n = 4 인 경우이다. Example 8.3 은 검사 비트가 모든 한 자리 오류를 검출한다고 적고, 그 뒤 문단은 이 방식이 여러 자리의 오류를 검출하지 못하고 오류를 정정하지 못한다고 적는다. (3)의 (iii)이 이것을 아무 유한체 위에서 진술한다. Example 8.2 는 세 번 되풀이하는 방법이 한 자리 오류를 모두 검출하고 정정한다고 적는다. Example 8.4 의 부호에서 0 을 (000), 1 을 (111) 로 보내는 것은 메시지 길이 n = 1 인 Example 8.2 와 같고, Exercise 14(p.111)도 같은 {(000), (111)} 을 쓴다. 출처는 이 예들을 이진으로만 다루고, 이 항목은 아무 유한체 F 에서 진술한다. 예시 '이진 반복 부호' 는 Example 8.4 와(받은 101 을 111 로 복호하는 것도 Example 8.4 에 있다), 예시 '길이 4인 이진 합이 0인 부호' 는 Table 8.12 와 같은 부호를 다룬다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
유한체, 블록 부호, 부호어, $|C|$, 최소 거리 $d_{\min}(C)$는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것이고, 해밍 거리 $d_{\mathrm{H}}$는 [[hamming-distance|해밍 거리]]의 것이며, "$t$개 이하의 오류를 검출한다", "$t$개 이하의 오류를 정정한다"는 [[error-detecting-and-correcting-capability|오류 검출 능력과 정정 능력]]의 것이다. 합 $\sum_{i=1}^{n} x_i$는 [[finite-sums-in-a-ring|환의 유한 합]]의 것이고, 정수의 거듭제곱 $q^n$은 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다.

아래에서 $F$는 유한체, $q = |F|$, $n$은 자연수, $t$는 $0$ 이상인 정수이다.

1. (전체 공간) $F^n$ 자신은 원소가 $q^n$개이고 둘 이상인 길이 $n$인 블록 부호이며, $d_{\min}(F^n) = 1$이다. $F^n$이 $t$개 이하의 오류를 검출하는 것도, 정정하는 것도 정확히 $t = 0$일 때이다.
2. (반복 부호) 모든 좌표가 같은 단어 전체의 집합
   $$
   \begin{aligned}
   R_n = \{x \in F^n :{} & \text{모든 } i\text{에서} \\
   & x_i = x_1\}
   \end{aligned}
   $$
   를 $F$ 위의 길이 $n$인 **반복 부호**(repetition code)라 한다.
   - (i) $F$의 원소 $a$에 모든 좌표가 $a$인 단어 $(a, \dots, a)$를 대응시키는 함수 $F \to R_n$은 전단사이다. 따라서 $|R_n| = q \ge 2$이다.
   - (ii) $d_{\min}(R_n) = n$이다.
   - (iii) $R_n$이 $t$개 이하의 오류를 검출하는 것은 정확히 $t \le n - 1$일 때이고, 정정하는 것은 정확히 $2t + 1 \le n$일 때이다.
3. (합이 $0$인 부호) $n \ge 2$라 하자. 좌표의 합이 $0$인 단어 전체의 집합
   $$
   U_n = \Bigl\{x \in F^n : \sum_{i=1}^{n} x_i = 0\Bigr\}
   $$
   를 $F$ 위의 길이 $n$인 **합이 $0$인 부호**라 한다. $F = \mathbb{Z}_2$일 때 이것을 **짝수 패리티 부호**(even-parity code)라고도 한다.
   - (i) $x \in U_n$에 그 처음 $n - 1$개의 좌표 $(x_1, \dots, x_{n-1})$을 대응시키는 함수 $U_n \to F^{n-1}$은 전단사이다. 그 역함수는 $(z_1, \dots, z_{n-1})$을 마지막 좌표가 $-\sum_{i=1}^{n-1} z_i$인 단어 $\bigl(z_1, \dots, z_{n-1}, -\sum_{i=1}^{n-1} z_i\bigr)$로 보낸다. 따라서 $|U_n| = q^{n-1} \ge 2$이다.
   - (ii) $x, y \in U_n$이고 $x \ne y$이면 $d_{\mathrm{H}}(x, y) \ge 2$이다. 또 $d_{\min}(U_n) = 2$이다.
   - (iii) $U_n$은 $1$개 이하의 오류를 검출하고 $2$개 이하의 오류는 검출하지 못한다. $U_n$이 $t$개 이하의 오류를 정정하는 것은 정확히 $t = 0$일 때이다.
:::

:::english
Finite fields, block codes, codewords, $|C|$ and the minimum distance $d_{\min}(C)$ are as in the entry on block codes and minimum distance; the Hamming distance $d_{\mathrm{H}}$ is as in the entry on Hamming distance, and "detects $t$ or fewer errors" and "corrects $t$ or fewer errors" are as in the entry on error-detecting and error-correcting capability. The sum $\sum_{i=1}^{n} x_i$ is as in the entry on finite sums in a ring, and the integer power $q^n$ is as in the entry on prime power divisors.

Below, $F$ is a finite field, $q = |F|$, $n$ a natural number and $t$ an integer with $t \ge 0$.

1. (The whole space) $F^n$ itself is a block code of length $n$ with $q^n$ elements, at least two, and $d_{\min}(F^n) = 1$. $F^n$ detects $t$ or fewer errors, and corrects $t$ or fewer errors, exactly when $t = 0$.
2. (Repetition codes) The set of all words whose coordinates are all equal,
   $$
   \begin{aligned}
   R_n = \{x \in F^n :{} & x_i = x_1 \text{ for all} \\
   & i \in \{1, \dots, n\}\},
   \end{aligned}
   $$
   is called the **repetition code** of length $n$ over $F$.
   - (i) The function $F \to R_n$ sending an element $a$ of $F$ to the word $(a, \dots, a)$ all of whose coordinates are $a$ is a bijection. Hence $|R_n| = q \ge 2$.
   - (ii) $d_{\min}(R_n) = n$.
   - (iii) $R_n$ detects $t$ or fewer errors exactly when $t \le n - 1$, and corrects $t$ or fewer errors exactly when $2t + 1 \le n$.
3. (Zero-sum codes) Let $n \ge 2$. The set of all words whose coordinates sum to $0$,
   $$
   U_n = \Bigl\{x \in F^n : \sum_{i=1}^{n} x_i = 0\Bigr\},
   $$
   is called the **zero-sum code** of length $n$ over $F$. When $F = \mathbb{Z}_2$ it is also called the **even-parity code**.
   - (i) The function $U_n \to F^{n-1}$ sending $x \in U_n$ to its first $n - 1$ coordinates $(x_1, \dots, x_{n-1})$ is a bijection. Its inverse sends $(z_1, \dots, z_{n-1})$ to the word $\bigl(z_1, \dots, z_{n-1}, -\sum_{i=1}^{n-1} z_i\bigr)$ whose last coordinate is $-\sum_{i=1}^{n-1} z_i$. Hence $|U_n| = q^{n-1} \ge 2$.
   - (ii) If $x, y \in U_n$ and $x \ne y$, then $d_{\mathrm{H}}(x, y) \ge 2$. Moreover $d_{\min}(U_n) = 2$.
   - (iii) $U_n$ detects $1$ or fewer errors and does not detect $2$ or fewer errors. $U_n$ corrects $t$ or fewer errors exactly when $t = 0$.
:::

## 직관

세 예는 "부호어의 개수"와 "부호어 사이의 거리" 사이의 줄다리기를 보여 줍니다. $F^n$ 전체를 부호어로 쓰면 보낼 수 있는 단어가 가장 많지만, 한 자리만 바뀌어도 다른 부호어가 되어 아무것도 알아채지 못합니다. 반복 부호는 정반대여서, 부호어 두 개가 모든 자리에서 다르므로 거리가 $n$으로 가장 크지만, 길이 $n$을 써서 $F$의 원소 하나만 보냅니다.

합이 $0$인 부호는 그 사이에 있습니다. 마지막 자리를 앞의 자리들의 합의 음수로 정해 "합이 $0$"이라는 검사 하나만 덧붙인 것이라, 부호어는 $q^{n-1}$개로 $F^n$의 $q$분의 $1$입니다. 한 자리만 바뀌면 합이 $0$이 아니게 되므로 오류 하나는 알아채지만, 어느 자리가 바뀌었는지는 모릅니다. 이진의 경우가 출처의 짝수 패리티 검사 비트입니다.

## 증명

:::idea
각 예에서 부호어의 개수는 정보에 해당하는 좌표와의 전단사로 세고, 최소 거리는 "서로 다른 두 부호어는 적어도 몇 자리에서 다른가"를 보인 뒤 그 거리를 실현하는 쌍을 하나 보여 정한다. 오류 능력은 최소 거리의 판정을 쓴다.
:::

:::proof
아래에서 $e \in F^n$은 첫째 좌표가 $1$이고 나머지 좌표가 $0$인 단어이다. [[ring|환]]의 정의에 의해 $0 \ne 1$이고, [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 (1)에 의해 $q \ge 2$이다. 정수의 부등식은 [[well-ordering-principle]]의 (Z5)–(Z7), (L2)와 [[prime-number]]의 (Z1)로 다룬다.

**(1)의 증명.** [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (2)에 의해 $|F^n| = q^n$이다. $0 \ne e$이므로 블록 부호와 최소 거리의 (2)의 (i)에 의해 $|F^n| \ge 2$이다. $0$과 $e$는 첫째 좌표에서만 다르므로 $d_{\mathrm{H}}(0, e) = 1$이고, 블록 부호와 최소 거리의 (2)의 (ii)에 의해 $d_{\min}(F^n) \ge 1$, 같은 항목의 (3)의 (ii)에 의해 $d_{\min}(F^n) \le 1$이므로 $d_{\min}(F^n) = 1$이다. [[error-detecting-and-correcting-capability|오류 검출 능력과 정정 능력]]의 (3)에 의해 검출하는 것은 정확히 $1 \ge t + 1$, 곧 $t = 0$일 때이고, 같은 항목의 (4)에 의해 정정하는 것은 정확히 $1 \ge 2t + 1$, 곧 $t = 0$일 때이다.

**(2)의 증명.** (i): 함수를 $\rho$라 하자. 모든 좌표가 $a$인 단어는 $R_n$에 속한다. $x \in R_n$이면 모든 $i$에서 $x_i = x_1$이므로 $x = \rho(x_1)$이고, $\rho$는 전사이다. $\rho(a) = \rho(b)$이면 첫째 좌표를 보아 $a = b$이므로 $\rho$는 단사이다. [[finite-set]]의 (F4)에 의해 $R_n$은 원소를 $q$개 갖는다.

(ii): $x, y \in R_n$이고 $x \ne y$이면 (i)에 의해 $x = \rho(a)$, $y = \rho(b)$이고 $a \ne b$이다. 모든 좌표에서 $x_i = a \ne b = y_i$이므로 [[hamming-distance|해밍 거리]]의 (1)에 의해 $d_{\mathrm{H}}(x, y) = n$이다. 서로 다른 두 부호어 사이의 거리가 모두 $n$이고 $|R_n| \ge 2$이므로, 블록 부호와 최소 거리의 (2)의 (ii)에 의해 $d_{\min}(R_n) = n$이다.

(iii): 오류 검출 능력과 정정 능력의 (3), (4)를 (ii)에 쓰면, 검출하는 것은 정확히 $n \ge t + 1$, 곧 $t \le n - 1$일 때이고 정정하는 것은 정확히 $n \ge 2t + 1$일 때이다.

**(3)의 증명.** (i): 함수를 $\pi$라 하고, $z \in F^{n-1}$에 대하여 $\sigma(z) = \bigl(z_1, \dots, z_{n-1}, -\sum_{i=1}^{n-1} z_i\bigr)$로 두자. [[finite-sums-in-a-ring|환의 유한 합]]의 (2)에 의해 $\sigma(z)$의 좌표의 합은 $\sum_{i=1}^{n-1} z_i + \bigl(-\sum_{i=1}^{n-1} z_i\bigr) = 0$이므로 $\sigma(z) \in U_n$이고, $\pi(\sigma(z)) = z$이다. 거꾸로 $x \in U_n$이면 같은 (2)에 의해 $\sum_{i=1}^{n-1} x_i + x_n = 0$이므로 $x_n = -\sum_{i=1}^{n-1} x_i$이고, $\sigma(\pi(x)) = x$이다. 따라서 $\pi$는 전단사이고 $\sigma$가 그 역함수이다. [[number-of-elements-of-finite-vector-space|유한체 위 벡터공간의 원소 개수]]의 (2)와 [[finite-set]]의 (F3), (F4)에 의해 $|U_n| = |F^{n-1}| = q^{n-1}$이다. $n - 1 \ge 1$이므로 $F^{n-1}$은 서로 다른 두 원소 $0$과 (첫째 좌표가 $1$인) 단어를 갖고, 그 $\sigma$에 의한 상은 $U_n$의 서로 다른 두 원소이므로 $|U_n| \ge 2$이다.

(ii): $x, y \in U_n$이고 $x \ne y$라 하자. [[hamming-distance|해밍 거리]]의 (2)의 (i)에 의해 $d_{\mathrm{H}}(x, y) \ge 1$이다. $d_{\mathrm{H}}(x, y) = 1$이라 하면 $x_j \ne y_j$인 번호 $j$가 하나뿐이고, 그 밖의 모든 $i$에서 $x_i - y_i = 0$이다. 환의 유한 합의 (6)의 (ii)와 (v)에 의해
$$
\begin{aligned}
0 &= \sum_{i=1}^{n} x_i - \sum_{i=1}^{n} y_i \\
&= \sum_{i=1}^{n} (x_i - y_i) = x_j - y_j
\end{aligned}
$$
이므로 $x_j = y_j$가 되어 어긋난다. 따라서 $d_{\mathrm{H}}(x, y) \ge 2$이다. 이제 $f \in F^n$을 첫째 좌표가 $1$, 둘째 좌표가 $-1$, 나머지 좌표가 $0$인 단어라 하면 환의 유한 합의 (2)와 (6)의 (iv)에 의해 $f$의 좌표의 합은 $1 + (-1) + 0 = 0$이므로 $f \in U_n$이다. 영벡터도 $U_n$에 속하고, $1 \ne 0$이며 $-1 \ne 0$(그렇지 않으면 $1 = 1 + 0 = 1 + (-1) = 0$)이므로 $d_{\mathrm{H}}(0, f) = 2$이다. 블록 부호와 최소 거리의 (3)의 (i), (ii)에 의해 $d_{\min}(U_n) = 2$이다.

(iii): 오류 검출 능력과 정정 능력의 (3)에 의해 검출하는 것은 정확히 $2 \ge t + 1$, 곧 $t \le 1$일 때이므로 $1$개 이하는 검출하고 $2$개 이하는 검출하지 못한다. 같은 항목의 (4)에 의해 정정하는 것은 정확히 $2 \ge 2t + 1$, 곧 $t = 0$일 때이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$($p$는 소수)의 원소 $[0], [1], \dots, [p-1]$을 $0, 1, \dots, p - 1$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 쓴다.

:::example[이진 반복 부호]
$F = \mathbb{Z}_2$, $n = 3$이면 $R_3 = \{000, 111\}$이고 $d_{\min}(R_3) = 3$입니다. (2)의 (iii)에 의해 $R_3$은 $2$개 이하의 오류를 검출하고, $2 \cdot 1 + 1 \le 3$이므로 $1$개 이하의 오류를 정정합니다. 받은 단어 $101$에 가장 가까운 부호어는 $111$입니다.
:::

:::example[원소가 셋인 체 위의 반복 부호]
$F = \mathbb{Z}_3$, $n = 4$이면 $R_4 = \{0000, 1111, 2222\}$이고 $d_{\min}(R_4) = 4$입니다. $R_4$는 $3$개 이하의 오류를 검출하지만, $2 \cdot 2 + 1 = 5 > 4$이므로 정정하는 것은 $1$개 이하입니다. 예를 들어 $0011$은 $0000$과 $1111$에서 모두 거리 $2$입니다.
:::

:::example[길이 4인 이진 합이 0인 부호]
$F = \mathbb{Z}_2$, $n = 4$이면 $U_4$의 부호어는 처음 세 좌표를 마음대로 정하고 넷째 좌표를 그 합으로 정한 여덟 개
$$
\begin{aligned}
\{&0000, 0011, 0101, 0110, \\
&1001, 1010, 1100, 1111\}
\end{aligned}
$$
입니다($\mathbb{Z}_2$에서는 $-a = a$입니다). $|U_4| = 2^3 = 8$이고 $d_{\min}(U_4) = 2$입니다.
:::

:::example[원소가 셋인 체 위의 합이 0인 부호]
$F = \mathbb{Z}_3$, $n = 3$이면 $U_3$의 부호어는 $3^2 = 9$개이고, 예를 들어 $(1, 1, 1)$은 $1 + 1 + 1 = 0$이므로 부호어입니다. $\mathbb{Z}_3$에서 $-1 = 2$이므로 $(1, -1, 0)$은 $120$이고, $000$과 $120$은 거리가 $2$인 두 부호어입니다. (3)의 (ii)에 의해 서로 다른 두 부호어가 이보다 가까울 수는 없습니다.
:::

:::counterexample[길이 1인 합이 0인 부호]
(3)에서 $n \ge 2$를 가정합니다. $n = 1$이면 좌표의 합이 $0$인 단어는 $(0)$뿐이어서 같은 식으로 정한 집합은 $\{(0)\}$이고, 부호어가 하나뿐이라 최소 거리가 정해지지 않습니다. (3)의 (i)의 $q^{n-1} = 1$도 $2$ 이상이 아닙니다.
:::

## 확인 질문

:::check[$F = \mathbb{Z}_5$ 위의 길이 $7$인 반복 부호는 오류를 몇 개 이하까지 정정하는가?]
$3$개 이하입니다. $d_{\min}(R_7) = 7$이고 $2 \cdot 3 + 1 = 7 \le 7$이지만 $2 \cdot 4 + 1 = 9 > 7$입니다. 부호어는 $5$개입니다.
:::

:::check[$F = \mathbb{Z}_3$, $n = 5$일 때 합이 $0$인 부호 $U_5$의 부호어는 몇 개인가?]
$3^4 = 81$개입니다((3)의 (i)). 전체 단어 $3^5 = 243$개의 $3$분의 $1$입니다.
:::

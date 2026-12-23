---
title: 유한 채널과 n번 쓰는 채널
title_en: Finite Channels and n Uses of a Channel
aliases: [채널, 기억 없는 채널, 이산 무기억 채널, 입력 분포, 출력 분포, 이진 대칭 채널, 지움 채널, Z 채널, channel, discrete memoryless channel, input distribution, output distribution, binary symmetric channel, erasure channel, Z-channel]
kind: definition
field: information-theory
msc: ["94A40"]
level: undergrad
summary: 글자마다 받는 글자의 확률분포를 정해 놓은 함수를 채널이라 정의하고, 입력 분포가 정하는 결합분포와 출력 분포, 채널을 서로 영향 없이 n번 쓰는 채널을 정한다. 글자를 독립으로 고른 길이 n인 입력의 출력 분포가 한 글자의 출력 분포를 n번 곱한 것임을 보이고, 이진 대칭 채널의 확률을 해밍 거리로 적는다.
requires: [set, function, cartesian-product, finite-set, number-of-elements-is-unique, number-of-functions, injective-surjective-bijective, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, finite-product-of-reals, sum-over-a-finite-set, matrix, matrix-product, operations-on-countable-sets, discrete-probability-space, product-probability-space, random-variable-and-its-distribution, joint-distribution, conditional-probability, stochastic-matrix, integers-modulo-n, field, finite-integral-domain-is-a-field, vector-space-over-a-field, hamming-distance]
sources:
  - ref: infotheo-rocq-formalization
    loc: "information_theory/channel.v:12–22, 71–73, 90, 98–137, 168–192, 199–238, 286–289; information_theory/binary_symmetric_channel.v:33–42, 238–250, 322–338; information_theory/erasure_channel.v:29–69"
    checked: original
    note: "channel.v 는 채널을, 입력 글자마다 출력 글자 위의 유한 분포를 주는 함수로 정하고(90줄), n번 쓰는 채널을 행의 값의 곱으로 정하며 그 합이 1 임을 보인다(98–127줄). 이 항목은 같은 것을 A × B 위의 실숫값 함수로 적고, 행의 합이 1 이라는 것을 이산 확률의 곱 확률공간에서 얻는다. 출력 분포의 식은 171줄, 독립인 입력의 출력 분포가 출력 분포의 곱이라는 것은 fdist_rV_out(199–215줄)으로 (4)의 (ii)에 해당하고, 결합분포를 쌍의 열로 옮기는 것은 Pr_DMC_rV_prod(229–238줄)로 (4)의 (i)에 해당한다. 출력 분포가 결합분포의 주변분포라는 것은 fdistX_prod_out(218–222줄)으로 (1)의 (ii)에, 보낸 글자를 알 때의 조건부 확률이 채널의 값이라는 것은 channel_jcPr(286–289줄)로 (2)에 해당한다. 이진 대칭 채널의 해밍 거리 꼴은 binary_symmetric_channel.v 의 DMC_BSC_prop 이고, 출처는 같은 자리와 다른 자리의 곱으로 나누어 증명한다. 이 항목은 베르누이 시행의 질량으로 증명한다. 같은 파일의 bsc_post(322–338줄)는 입력이 균등할 때 받은 글자로 보낸 글자의 확률을 구하는 것이고, 예시 '이진 대칭 채널의 출력 분포'는 균등하지 않은 입력에서 같은 물음을 계산한다. 지움 채널의 정의는 erasure_channel.v:36–39 와 같다. erasure_channel.v 는 지움 기호를 값이 없음(None)으로 적는다."
  - ref: judson-abstract-algebra
    loc: "8.1절 Maximum-Likelihood Decoding 소절, Figure 8.6 과 그 뒤 문단, Theorem 8.7 과 그 증명, Example 8.8, p.94–96; 8장 Exercises 10, p.110"
    checked: original
    note: "출처는 이진 대칭 채널(binary symmetric channel)을 글자가 바르게 전해질 확률 p 로 적는다. 이 항목의 e 는 출처의 q = 1 − p 이다. 정해 둔 k 자리에만 오류가 날 확률이 qᵏpⁿ⁻ᵏ 이라는 Theorem 8.7 증명의 앞부분이 (6)의 식이다. 이 정리는 이어서 오류가 정확히 k 자리에서 날 확률에 이항계수를 곱한다. 예시 '이진 대칭 채널을 세 번 쓰기' 의 마지막 계산이 그 경우이다. 출처의 Example 8.8 과 연습문제 10 은 500비트와 1000비트의 글에서 오류가 정해진 개수만큼 날 확률을 묻는 같은 종류의 계산이다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "14절의 보충 Classical and quantum channels, 식 (14.44)–(14.48), Definition 14.12 (p.144)"
    checked: original
    note: "출처는 잡음이 있는 채널을 보낸 글자 a 마다 받는 글자 b 의 확률 p(b|a)를 주는 것으로 적고, 값이 0 이상이며 a 마다 합이 1 이라는 조건 (14.45)를 둔다. 채널의 정의와 같다. 출력이 입력과 늘 같은 이상적인 경우도 든다. 이것은 잡음 없는 채널이다. 식 (14.47)은 A 위의 함수를 B 위의 함수로 옮기는 식으로, 확률 질량 함수에 쓰면 출력 분포의 식이다. 출처의 Definition 14.12 는 채널을 양의 값을 지키고 합을 지키는 선형사상으로 정의한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유한집합과 $\{1, \dots, n\}$은 [[finite-set]]의 것이고, 유한집합 위의 합은 [[sum-over-a-finite-set]], 실수의 열의 곱은 [[finite-product-of-reals|실수의 유한 곱]]의 것이다. 확률 질량 함수는 [[discrete-probability-space|이산 확률공간]]의 것이다. 아래에서 $A$, $B$는 공집합이 아닌 유한집합이고 $n$은 자연수이다.

**길이 $n$인 열의 집합.** $\{1, \dots, n\}$에서 $A$로의 함수 전체의 집합 $A^{\{1, \dots, n\}}$([[number-of-functions|함수의 개수]])을 $A^n$으로 쓴다. $x \in A^n$의 $i$에서의 값을 $x_i$로 쓰고 $x = (x_1, \dots, x_n)$으로 적는다. $A$가 [[field|체]]이면 이것은 [[vector-space-over-a-field|체 위의 벡터공간]]의 (3)의 $A^n$과 같은 집합이다. 순서쌍의 집합은 늘 $A \times A$로 쓰고, $A^2$은 길이 $2$인 열의 집합만을 뜻한다.

**채널.** 함수 $W : A \times B \to \mathbb{R}$가 $A$에서 $B$로의 **채널**(channel)인 것은 정확히 모든 $a \in A$, $b \in B$에서 $W(a, b) \ge 0$이고 모든 $a \in A$에서
$$
\sum_{b \in B} W(a, b) = 1
$$
일 때이다. $A$를 입력 알파벳, $B$를 출력 알파벳이라 하고, $W(a, b)$를 "$a$를 보냈을 때 $b$를 받을 확률"이라 읽는다. $a \in A$마다 $b$에서의 값이 $W(a, b)$인 함수 $W(a, \cdot) : B \to \mathbb{R}$를 채널 $W$의 $a$**의 행**이라 한다.

**입력 분포와 출력 분포.** $A$ 위의 확률 질량 함수 $p$를 채널 $W$의 **입력 분포**(input distribution)라 한다. $(a, b) \in A \times B$에서의 값이
$$
r(a, b) = p(a)\,W(a, b)
$$
인 함수 $r$를 $p$와 채널 $W$의 **결합분포**라 하고, $b \in B$에서의 값이
$$
(pW)(b) = \sum_{a \in A} p(a)\,W(a, b)
$$
인 함수 $pW : B \to \mathbb{R}$를 $p$의 **출력 분포**(output distribution)라 한다.

**$n$번 쓰는 채널.** $x \in A^n$, $y \in B^n$에 대하여
$$
\begin{aligned}
&W^n(x, y) \\
&\quad = W(x_1, y_1) \cdots W(x_n, y_n)
\end{aligned}
$$
으로 정한 함수 $W^n : A^n \times B^n \to \mathbb{R}$를 채널 $W$를 **$n$번 쓰는 채널**이라 한다. $A$ 위의 확률 질량 함수 $p$에 대하여 $x \in A^n$에서의 값이 $p(x_1) \cdots p(x_n)$인 함수를 $p^n$으로 쓴다. $(A^n, p^n)$은 $(A, p)$를 $n$개 곱한 [[product-probability-space|곱 확률공간]]이다.

**이름 붙은 채널.** $e$가 $0 \le e \le 1$인 실수라 하자. $\mathbb{Z}_2$의 원소 $[0]$, $[1]$([[integers-modulo-n]])을 $0$, $1$로 줄여 쓴다.

- **잡음 없는 채널**: $B = A$이고, $W(a, b)$는 $a = b$이면 $1$, $a \ne b$이면 $0$이다.
- **이진 대칭 채널**(binary symmetric channel) $\operatorname{BSC}_e$: $A = B = \mathbb{Z}_2$이고, $\operatorname{BSC}_e(a, b)$는 $a = b$이면 $1 - e$, $a \ne b$이면 $e$이다.
- **지움 채널**(erasure channel): $A$에 들지 않는 대상 $*$가 주어져 있고 $B = A \cup \{*\}$이며, $a \in A$마다 $W(a, a) = 1 - e$, $W(a, *) = e$이고 나머지 값은 $0$이다.
- **Z 채널**(Z-channel): $A = B = \mathbb{Z}_2$이고 $W(0, 0) = 1$, $W(0, 1) = 0$, $W(1, 0) = e$, $W(1, 1) = 1 - e$이다.

다음이 성립한다. 아래에서 $W$는 $A$에서 $B$로의 채널, $p$는 입력 분포이고 $r$는 $p$와 채널 $W$의 결합분포이다.

1. (행, 결합분포, 출력 분포)
   - (i) 모든 $a \in A$에서 $(B, W(a, \cdot))$는 이산 확률공간이다. 특히 $0 \le W(a, b) \le 1$이다.
   - (ii) $(A \times B, r)$와 $(B, pW)$는 이산 확률공간이고, 모든 $a$, $b$에서 $\sum_{b' \in B} r(a, b') = p(a)$, $\sum_{a' \in A} r(a', b) = (pW)(b)$이다.
   - (iii) 모든 $a$, $b$에서 $r(a, b) \le (pW)(b)$이다. $(pW)(b) = 0$인 것은 정확히 $p(a) > 0$인 모든 $a \in A$에서 $W(a, b) = 0$일 때이다.
   - (iv) $a_0 \in A$이고 $p(a_0) = 1$이면 $pW = W(a_0, \cdot)$이다.
2. (보낸 글자와 받은 글자) $(\Omega, m)$이 이산 확률공간이고 $P$가 그 확률이며 $X : \Omega \to A$, $Y : \Omega \to B$가 함수라 하자. 모든 $a$, $b$에서 $P(X = a, Y = b) = r(a, b)$이면
   $$
   \begin{aligned}
   P(X = a) &= p(a), \\
   P(Y = b) &= (pW)(b)
   \end{aligned}
   $$
   이고, $p(a) > 0$일 때 $P(Y = b \mid X = a) = W(a, b)$이다. $(\Omega, m) = (A \times B, r)$이고 $X(a, b) = a$, $Y(a, b) = b$이면 이 가정이 성립한다.
3. ($n$번 쓰는 채널)
   - (i) $W^n$은 $A^n$에서 $B^n$으로의 채널이다. $x \in A^n$의 행이 정하는 $(B^n, W^n(x, \cdot))$는 $(B, W(x_1, \cdot)), \dots, (B, W(x_n, \cdot))$의 곱 확률공간이다.
   - (ii) $x \in A^n$이고 $1 \le i \le n$이면 모든 $b \in B$에서 $y_i = b$인 $y \in B^n$ 전체에 걸친 $W^n(x, y)$의 합은 $W(x_i, b)$이다.
   - (iii) $n = 1$이면 모든 $x \in A^1$, $y \in B^1$에서 $W^1(x, y) = W(x_1, y_1)$이다.
4. (글자를 독립으로 고른 입력) $x \in A^n$, $y \in B^n$에 대하여 $i$에서의 값이 $(x_i, y_i)$인 $(A \times B)^n$의 원소를 $\Psi(x, y)$로 쓰자.
   - (i) $\Psi : A^n \times B^n \to (A \times B)^n$은 전단사이고
     $$
     \begin{aligned}
     &p^n(x)\,W^n(x, y) \\
     &\quad = r^n(\Psi(x, y))
     \end{aligned}
     $$
     이다. 따라서 $E \subseteq (A \times B)^n$이면 $\Psi(x, y) \in E$인 쌍 $(x, y)$ 전체에 걸친 $p^n(x)\,W^n(x, y)$의 합은 곱 확률공간 $((A \times B)^n, r^n)$에서 $E$의 확률이다.
   - (ii) 입력 분포 $p^n$의 채널 $W^n$에 대한 출력 분포는 $(pW)^n$이다. 곧 모든 $y \in B^n$에서
     $$
     \begin{aligned}
     &\sum_{x \in A^n} p^n(x)\,W^n(x, y) \\
     &= (pW)(y_1) \cdots (pW)(y_n)
     \end{aligned}
     $$
     이다.
5. (전이행렬) $s$가 자연수이고 $V : \{1, \dots, s\} \times \{1, \dots, s\} \to \mathbb{R}$가 함수이며 $Q$가 $(j, k)$ 성분이 $V(j, k)$인 $s \times s$ 행렬이라 하자. $V$가 $\{1, \dots, s\}$에서 $\{1, \dots, s\}$로의 채널인 것은 정확히 $Q$가 [[stochastic-matrix|전이행렬]]일 때이다. 이때 $\{1, \dots, s\}$ 위의 확률 질량 함수 $p$에 대하여 $u$를 $(1, j)$ 성분이 $p(j)$인 $1 \times s$ 행렬이라 하면, 모든 $k$에서 $(pV)(k)$는 $uQ$의 $(1, k)$ 성분이다.
6. (이진 대칭 채널) 위의 네 가지는 모두 채널이다. $x, y \in \mathbb{Z}_2^n$이고 $d = d_{\mathrm{H}}(x, y)$가 [[hamming-distance|해밍 거리]]이면
   $$
   (\operatorname{BSC}_e)^n(x, y) = e^{d}\,(1 - e)^{n - d}
   $$
   이다. 오른쪽은 [[power-of-a-real-number]]의 거듭제곱이고($0^0 = 1$), $e$는 채널을 정하는 실수이지 자연로그의 밑이 아니다.
:::

:::english
Finite sets and $\{1, \dots, n\}$ are as in the entry on finite sets, sums over finite sets are as in the entry on sums over a finite set, and products of sequences of reals are as in the entry on finite products of reals. Probability mass functions are as in the entry on discrete probability spaces. Below, $A$ and $B$ are nonempty finite sets and $n$ is a natural number.

**The set of sequences of length $n$.** The set $A^{\{1, \dots, n\}}$ of all functions from $\{1, \dots, n\}$ to $A$ (the entry on the number of functions) is written $A^n$. The value of $x \in A^n$ at $i$ is written $x_i$, and $x = (x_1, \dots, x_n)$. If $A$ is a field, this is the same set as $A^n$ in (3) of the entry on vector spaces over a field. The set of ordered pairs is always written $A \times A$, and $A^2$ means only the set of sequences of length $2$.

**Channel.** A function $W : A \times B \to \mathbb{R}$ is a **channel** from $A$ to $B$ exactly when $W(a, b) \ge 0$ for all $a \in A$, $b \in B$ and
$$
\sum_{b \in B} W(a, b) = 1
$$
for all $a \in A$. We call $A$ the input alphabet and $B$ the output alphabet, and read $W(a, b)$ as "the probability of receiving $b$ when $a$ is sent". For $a \in A$, the function $W(a, \cdot) : B \to \mathbb{R}$ whose value at $b$ is $W(a, b)$ is called the **row of $a$** of the channel $W$.

**Input and output distributions.** A probability mass function $p$ on $A$ is called an **input distribution** of the channel $W$. The function $r$ whose value at $(a, b) \in A \times B$ is
$$
r(a, b) = p(a)\,W(a, b)
$$
is called the **joint distribution** of $p$ and the channel $W$, and the function $pW : B \to \mathbb{R}$ whose value at $b \in B$ is
$$
(pW)(b) = \sum_{a \in A} p(a)\,W(a, b)
$$
is called the **output distribution** of $p$.

**$n$ uses of a channel.** The function $W^n : A^n \times B^n \to \mathbb{R}$ defined for $x \in A^n$, $y \in B^n$ by
$$
\begin{aligned}
&W^n(x, y) \\
&\quad = W(x_1, y_1) \cdots W(x_n, y_n)
\end{aligned}
$$
is called the channel of **$n$ uses** of the channel $W$. For a probability mass function $p$ on $A$, the function whose value at $x \in A^n$ is $p(x_1) \cdots p(x_n)$ is written $p^n$. Then $(A^n, p^n)$ is the product probability space of $n$ copies of $(A, p)$.

**Named channels.** Let $e$ be a real number with $0 \le e \le 1$. The elements $[0]$, $[1]$ of $\mathbb{Z}_2$ are abbreviated to $0$, $1$.

- **Noiseless channel**: $B = A$, and $W(a, b)$ is $1$ if $a = b$ and $0$ if $a \ne b$.
- **Binary symmetric channel** $\operatorname{BSC}_e$: $A = B = \mathbb{Z}_2$, and $\operatorname{BSC}_e(a, b)$ is $1 - e$ if $a = b$ and $e$ if $a \ne b$.
- **Erasure channel**: an object $*$ not belonging to $A$ is given, $B = A \cup \{*\}$, and for each $a \in A$ we have $W(a, a) = 1 - e$, $W(a, *) = e$, the other values being $0$.
- **Z-channel**: $A = B = \mathbb{Z}_2$ and $W(0, 0) = 1$, $W(0, 1) = 0$, $W(1, 0) = e$, $W(1, 1) = 1 - e$.

The following hold, where $W$ is a channel from $A$ to $B$, $p$ is an input distribution, and $r$ is the joint distribution of $p$ and the channel $W$.

1. (Rows, joint distribution, output distribution)
   - (i) For every $a \in A$, $(B, W(a, \cdot))$ is a discrete probability space. In particular $0 \le W(a, b) \le 1$.
   - (ii) $(A \times B, r)$ and $(B, pW)$ are discrete probability spaces, and $\sum_{b' \in B} r(a, b') = p(a)$, $\sum_{a' \in A} r(a', b) = (pW)(b)$ for all $a$, $b$.
   - (iii) $r(a, b) \le (pW)(b)$ for all $a$, $b$. We have $(pW)(b) = 0$ exactly when $W(a, b) = 0$ for all $a \in A$ with $p(a) > 0$.
   - (iv) If $a_0 \in A$ and $p(a_0) = 1$, then $pW = W(a_0, \cdot)$.
2. (The letter sent and the letter received) Let $(\Omega, m)$ be a discrete probability space with probability $P$, and let $X : \Omega \to A$, $Y : \Omega \to B$ be functions. If $P(X = a, Y = b) = r(a, b)$ for all $a$, $b$, then
   $$
   \begin{aligned}
   P(X = a) &= p(a), \\
   P(Y = b) &= (pW)(b),
   \end{aligned}
   $$
   and $P(Y = b \mid X = a) = W(a, b)$ when $p(a) > 0$. The assumption holds if $(\Omega, m) = (A \times B, r)$, $X(a, b) = a$ and $Y(a, b) = b$.
3. ($n$ uses)
   - (i) $W^n$ is a channel from $A^n$ to $B^n$. For $x \in A^n$, the space $(B^n, W^n(x, \cdot))$ given by the row of $x$ is the product probability space of $(B, W(x_1, \cdot)), \dots, (B, W(x_n, \cdot))$.
   - (ii) If $x \in A^n$ and $1 \le i \le n$, then for every $b \in B$ the sum of $W^n(x, y)$ over all $y \in B^n$ with $y_i = b$ is $W(x_i, b)$.
   - (iii) If $n = 1$, then $W^1(x, y) = W(x_1, y_1)$ for all $x \in A^1$, $y \in B^1$.
4. (Inputs with independently chosen letters) For $x \in A^n$, $y \in B^n$ write $\Psi(x, y)$ for the element of $(A \times B)^n$ whose value at $i$ is $(x_i, y_i)$.
   - (i) $\Psi : A^n \times B^n \to (A \times B)^n$ is a bijection and
     $$
     \begin{aligned}
     &p^n(x)\,W^n(x, y) \\
     &\quad = r^n(\Psi(x, y)).
     \end{aligned}
     $$
     Hence, if $E \subseteq (A \times B)^n$, the sum of $p^n(x)\,W^n(x, y)$ over all pairs $(x, y)$ with $\Psi(x, y) \in E$ is the probability of $E$ in the product probability space $((A \times B)^n, r^n)$.
   - (ii) The output distribution of the input distribution $p^n$ for the channel $W^n$ is $(pW)^n$. That is,
     $$
     \begin{aligned}
     &\sum_{x \in A^n} p^n(x)\,W^n(x, y) \\
     &= (pW)(y_1) \cdots (pW)(y_n)
     \end{aligned}
     $$
     for all $y \in B^n$.
5. (Transition matrices) Let $s$ be a natural number, $V : \{1, \dots, s\} \times \{1, \dots, s\} \to \mathbb{R}$ a function, and $Q$ the $s \times s$ matrix whose $(j, k)$ entry is $V(j, k)$. Then $V$ is a channel from $\{1, \dots, s\}$ to $\{1, \dots, s\}$ exactly when $Q$ is a transition matrix. In that case, for a probability mass function $p$ on $\{1, \dots, s\}$, if $u$ is the $1 \times s$ matrix whose $(1, j)$ entry is $p(j)$, then $(pV)(k)$ is the $(1, k)$ entry of $uQ$ for every $k$.
6. (Binary symmetric channel) The four functions above are all channels. If $x, y \in \mathbb{Z}_2^n$ and $d = d_{\mathrm{H}}(x, y)$ is the Hamming distance, then
   $$
   (\operatorname{BSC}_e)^n(x, y) = e^{d}\,(1 - e)^{n - d}.
   $$
   The right side uses powers of real numbers ($0^0 = 1$), and $e$ is the real number that determines the channel, not the base of the natural logarithm.
:::

## 직관

글자를 보내면 받는 쪽에는 때때로 다른 글자가 도착합니다. 무엇이 도착할지는 정해져 있지 않지만, 보낸 글자를 알면 무엇이 얼마의 확률로 도착하는지는 안다고 합시다. 이 정보를 표로 적은 것이 채널입니다. 표의 가로줄은 보낸 글자이고, 한 줄에 적힌 수들은 그 글자를 보냈을 때 받는 글자의 확률분포이므로 합이 $1$입니다. 세로줄의 합은 $1$일 필요가 없습니다.

채널은 보내는 쪽이 어떤 글자를 자주 보내는지를 정하지 않습니다. 그것을 따로 정한 것이 입력 분포이고, 입력 분포와 채널이 함께 있어야 "$b$를 받을 확률"을 말할 수 있습니다. 그 확률은 보낸 글자마다의 확률을 입력 분포로 평균한 것입니다.

$n$번 쓰는 채널은 자리마다 같은 채널을 따로따로 지나는 것을 곱으로 나타냅니다. 앞에서 무슨 일이 일어났는지가 뒤의 자리에 영향을 주지 않으므로 "기억이 없다"고 말합니다. 이 강의에서는 보낼 열을 처음에 모두 정해 두고 보냅니다. 받은 글자를 보고 다음 글자를 고르는 되먹임은 다루지 않습니다.

(4)는 보낼 열의 글자를 독립으로 고를 때의 셈입니다. 입력의 글자를 $p$로 하나씩 독립으로 고르면, 보낸 글자와 받은 글자의 쌍 $(x_i, y_i)$도 자리마다 독립이고 모두 같은 결합분포 $r$를 따릅니다. 그래서 받는 열도 글자마다 독립입니다. 입력의 글자들이 독립이 아니면 출력의 글자들도 독립이 아닐 수 있습니다.

## 증명

:::idea
행의 곱이 다시 확률 질량 함수라는 것은 이산 확률의 곱 확률공간이다. 독립인 입력의 출력 분포는, 쌍의 열로 옮긴 다음 "둘째 성분이 차례로 $y_1, \dots, y_n$"인 곱 사건의 확률로 구한다.
:::

:::hint
(4)의 (i)에서는 두 열의 곱을 항별로 곱한 열의 곱으로 고친다.
:::

:::hint
(6)에서는 $x$와 $y$가 다른 자리에 $1$, 같은 자리에 $0$을 적은 열을 베르누이 시행의 결과로 본다.
:::

:::proof
[[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (6)"처럼, [[product-probability-space|곱 확률공간과 베르누이 시행]]의 번호를 "곱공간의 (3)"처럼 쓴다. 유한 표본공간에서는 [[discrete-probability-space|이산 확률공간]]의 (3)에 의해, 값이 $0$ 이상이고 유한 합이 $1$인 함수가 확률 질량 함수이고 사건의 확률은 유한 합이다. 유한집합 $A$에 대하여 $A^n$은 [[number-of-functions|함수의 개수]]의 (3)에 의해 유한집합이고, $B_i \subseteq A$일 때 $\operatorname{Seq}(B_1, \dots, B_n)$([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]])은 모든 $i$에서 $x_i \in B_i$인 $x \in A^n$ 전체이다. 특히 $A^n = \operatorname{Seq}(A, \dots, A)$이므로 $(A^n, p^n)$은 곱공간의 정의에 의해 $(A, p)$ $n$개의 곱 확률공간이다.

**1의 증명.** (i)은 채널의 정의와 이산 확률공간의 (3), (1)이다.

(ii) $r$의 값은 [[order-properties-of-reals]]의 (4)의 (iv)에 의해 $0$ 이상이다. 합의 (4)의 (i)에 의해 $\sum_{b' \in B} p(a) W(a, b') = p(a) \cdot 1 = p(a)$이고, 합의 (7)에 의해 $\sum_{(a, b)} r(a, b) = \sum_{a \in A} p(a) = 1$이다. $\sum_{a' \in A} r(a', b) = (pW)(b)$는 출력 분포의 정의이고, 이 값은 합의 (4)의 (ii)에 의해 $0$ 이상이며, 합의 (7)로 $\sum_{b \in B} (pW)(b) = \sum_{(a, b)} r(a, b) = 1$이다.

(iii) $(pW)(b)$는 $0$ 이상인 수 $r(a', b)$들의 합이므로 합의 (5)의 (iii)을 $E = \{a\}$에 쓰면 $r(a, b) \le (pW)(b)$이다. $(pW)(b) = 0$이면 $0 \le p(a) W(a, b) \le 0$이므로 $p(a) > 0$일 때 $W(a, b) = 0$이다. 거꾸로 $p(a) > 0$인 모든 $a$에서 $W(a, b) = 0$이면 모든 항 $p(a) W(a, b)$가 $0$이므로 합도 $0$이다.

(iv) 합의 (5)의 (ii)에 의해 $\sum_{a \in A - \{a_0\}} p(a) = 1 - p(a_0) = 0$이고, 합의 (5)의 (iii)에 의해 $a \ne a_0$이면 $0 \le p(a) \le 0$이다. 그래서 $(pW)(b)$의 항 가운데 $a = a_0$의 것만 남고 그 값은 $W(a_0, b)$이다.

**2의 증명.** [[joint-distribution|결합분포와 주변분포]]의 (2)의 (i)에 의해 $P(X = a)$는 $b \in Y(\Omega)$에 걸친 $P(X = a, Y = b)$의 합이다. $b \in B - Y(\Omega)$이면 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (1)에 의해 $\{Y = b\} = \emptyset$이고 $P(X = a, Y = b) = 0$이므로 합의 (5)의 (iii)으로 $B$ 전체에 걸쳐 더해도 같다. (1)의 (ii)에 의해 이 합은 $\sum_{b \in B} r(a, b) = p(a)$이다. 같은 방법으로 $P(Y = b) = \sum_{a \in A} r(a, b) = (pW)(b)$이다. $p(a) > 0$이면 [[conditional-probability|조건부 확률]]의 정의에 의해
$$
\begin{aligned}
P(Y = b \mid X = a) &= \frac{p(a)\,W(a, b)}{p(a)} \\
&= W(a, b)
\end{aligned}
$$
이다. $(\Omega, m) = (A \times B, r)$이고 $X$, $Y$가 두 성분이면 $\{X = a\} \cap \{Y = b\} = \{(a, b)\}$이고 그 확률은 $r(a, b)$이다.

**3의 증명.** (i) $x \in A^n$이라 하자. (1)의 (i)에 의해 $(B, W(x_i, \cdot))$는 이산 확률공간이고, $W^n(x, y)$는 $i$번째 항이 $W(x_i, y_i)$인 열의 곱이므로 곱공간의 정의와 (3)에 의해 $(B^n, W^n(x, \cdot))$는 그 곱 확률공간이고 이산 확률공간이다. 곧 $W^n(x, y) \ge 0$이고 $\sum_{y \in B^n} W^n(x, y) = 1$이다. $A^n$과 $B^n$은 [[number-of-functions|함수의 개수]]의 (3)에 의해 유한집합이고, $a \in A$마다 모든 값이 $a$인 열이 $A^n$의 원소이므로 공집합이 아니다($B^n$도 같다). 그래서 $W^n$은 채널이다.

(ii) 곱공간의 (4)의 첫 문장을 이 곱 확률공간과 $\{b\} \subseteq B$에 쓴 것이다.

(iii) 길이 $1$인 열의 곱은 그 항이다.

**4의 증명.** (i) $z \in (A \times B)^n$에 대하여 $z_i = (a_i, b_i)$라 하면 $x_i = a_i$, $y_i = b_i$로 정한 $(x, y)$가 $\Psi(x, y) = z$인 하나뿐인 쌍이다. 그래서 $\Psi$는 전단사이다. [[finite-product-of-reals|실수의 유한 곱]]의 (3)에 의해
$$
\begin{aligned}
&p^n(x)\,W^n(x, y) \\
&\quad = \bigl(p(x_1) W(x_1, y_1)\bigr) \\
&\qquad\quad \cdots \bigl(p(x_n) W(x_n, y_n)\bigr) \\
&\quad = r(x_1, y_1) \cdots r(x_n, y_n)
\end{aligned}
$$
이고, 이것이 $r^n(\Psi(x, y))$이다. (1)의 (ii)에 의해 $(A \times B, r)$는 이산 확률공간이므로 $((A \times B)^n, r^n)$은 그 곱 확률공간이다. $\Psi$는 $\Psi(x, y) \in E$인 쌍 전체에서 $E$로의 전단사를 주므로 합의 (3)에 의해 둘째 문장이 나온다.

(ii) $y \in B^n$이라 하자. $x$에 $(x, y)$를 대응시키는 함수는 $A^n$에서 둘째 성분이 $y$인 쌍 전체로의 전단사이고, $\Psi$는 이 쌍 전체를 모든 $i$에서 $z_i$의 둘째 성분이 $y_i$인 $z$ 전체, 곧
$$
E = \operatorname{Seq}\bigl(A \times \{y_1\}, \dots, A \times \{y_n\}\bigr)
$$
으로 옮긴다. 따라서 (i)에 의해 $\sum_{x \in A^n} p^n(x)\,W^n(x, y)$는 $E$의 확률이다. 곱공간의 (3)에 의해 $E$의 확률은 $i$번째 항이 $(A \times B, r)$에서 $A \times \{y_i\}$의 확률인 열의 곱이고, (1)의 (ii)에 의해 그 항은 $\sum_{a \in A} r(a, y_i) = (pW)(y_i)$이다.

**5의 증명.** 합의 (2)에 의해 $\{1, \dots, s\}$ 위의 합은 실수의 열의 합과 같다. 그래서 $V$가 채널이라는 조건은 $Q$의 성분이 $0$ 이상이고 각 행의 성분의 합이 $1$이라는 조건, 곧 [[stochastic-matrix|전이행렬]]의 정의이다. [[matrix-product|행렬의 곱]]의 정의에 의해 $uQ$의 $(1, k)$ 성분은 $p(1) V(1, k) + \cdots + p(s) V(s, k) = (pV)(k)$이다.

**6의 증명.** 네 함수의 값은 $0 \le e \le 1$에서 $0$ 이상이다. 각 행의 값 가운데 $0$이 아닐 수 있는 것은 잡음 없는 채널에서 $1$ 하나, 이진 대칭 채널과 지움 채널에서 $1 - e$와 $e$, Z 채널에서 $0$의 행은 $1$, $1$의 행은 $e$와 $1 - e$이므로 합의 (5)에 의해 합은 모두 $1$이다.

$x, y \in \mathbb{Z}_2^n$이라 하자. [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 $\mathbb{Z}_2$는 체이므로 해밍 거리 $d = |\{i : x_i \ne y_i\}|$가 정해진다. $x_i \ne y_i$이면 $\omega(i) = 1$, $x_i = y_i$이면 $\omega(i) = 0$으로 함수 $\omega : \{1, \dots, n\} \to \{0, 1\}$을 정하자(여기서 $0$, $1$은 정수이다). 성공 확률이 $e$인 $n$번의 베르누이 시행의 확률공간에서 $\omega$의 질량은 $i$번째 항이 "$x_i \ne y_i$이면 $e$, $x_i = y_i$이면 $1 - e$"인 열의 곱이므로 $(\operatorname{BSC}_e)^n(x, y)$와 같다. $\omega$의 성공 횟수는 $d$이므로 곱공간의 (5)의 (ii)에 의해 이 값은 $e^{d}(1 - e)^{n - d}$이다.
:::

## 예시와 반례

:::example[이진 대칭 채널의 출력 분포]
$e = 1/10$인 이진 대칭 채널에 $p(0) = 3/4$, $p(1) = 1/4$인 입력 분포를 씁니다. $(pW)(1) = (3/4)(1/10) + (1/4)(9/10) = 3/10$이고 $(pW)(0) = 7/10$입니다. $1$을 받았을 때 보낸 글자가 $1$이었을 확률은 $r(1, 1)/(pW)(1) = (9/40)/(3/10) = 3/4$로, 채널의 값 $W(1, 1) = 9/10$과 다릅니다. $W(a, b)$는 보낸 글자를 알 때의 확률이고, 거꾸로 받은 글자를 알 때의 확률은 입력 분포에 달려 있습니다.
:::

:::example[이진 대칭 채널을 세 번 쓰기]
$e = 1/10$이고 $x = 000$을 보냈다고 합시다. 여기서 $000$은 $(0, 0, 0)$을 줄여 쓴 것입니다. $y = 010$은 한 자리에서만 다르므로 (6)에 의해 받을 확률은 $(1/10)(9/10)^2 = 81/1000$입니다. $x$와 한 자리에서만 다른 $y$는 $100$, $010$, $001$의 셋이므로, 정확히 한 자리가 바뀔 확률은 $243/1000$입니다. $000$ 그대로 받을 확률은 $729/1000$입니다.
:::

:::example[Z 채널의 출력 분포]
$e = 1/2$인 Z 채널에서는 $0$은 늘 바르게 도착하고 $1$은 절반의 확률로 $0$으로 바뀝니다. $p(0) = 3/5$, $p(1) = 2/5$이면 $(pW)(1) = (2/5)(1/2) = 1/5$, $(pW)(0) = 4/5$입니다. $1$을 받았다면 보낸 글자는 틀림없이 $1$입니다.
:::

:::counterexample[출력의 글자들이 독립이 아닌 입력]
$n = 2$이고 채널 $W$가 $A = \mathbb{Z}_2$의 잡음 없는 채널이라 합시다. $A^2$ 위의 입력 분포 $s$를 $s(0, 0) = s(1, 1) = 1/2$, $s(0, 1) = s(1, 0) = 0$으로 정하면 채널 $W^2$에 대한 출력 분포도 $s$입니다. 두 자리의 분포는 모두 균등 분포이지만 $s(0, 0) = 1/2$은 $(1/2)(1/2) = 1/4$과 다르므로, 이 출력 분포는 한 글자의 분포를 두 번 곱한 꼴이 아닙니다. (4)의 (ii)는 입력 분포가 $p^n$ 꼴일 때의 말입니다.
:::

## 확인 질문

:::check[$e = 1/2$인 이진 대칭 채널에서 출력 분포는 입력 분포에 어떻게 달려 있는가?]
달려 있지 않습니다. 두 행이 모두 $(1/2, 1/2)$이므로 $(pW)(b) = p(0)/2 + p(1)/2 = 1/2$입니다. 이때는 받은 글자가 보낸 글자에 대해 아무것도 말해 주지 않습니다.
:::

:::check[$e = 1$인 이진 대칭 채널에서 $x$를 보내면 무엇을 받는가?]
모든 자리가 바뀐 열을 받습니다. (6)에서 $e^d (1 - e)^{n - d} = 1^d\,0^{n - d}$이고 이것은 $d = n$일 때만 $1$, 나머지에서는 $0$입니다. 늘 틀리게 도착하지만 받은 쪽은 보낸 열을 정확히 알 수 있습니다.
:::

:::check[$|A| = 1$인 채널에서 (1)과 (4)는 무엇을 말하는가?]
$A = \{a\}$이면 입력 분포는 $p(a) = 1$ 하나뿐이고 $pW = W(a, \cdot)$입니다. $A^n$도 원소가 하나이고, 그 출력 분포는 $W(a, \cdot)$를 $n$번 곱한 것입니다. 보낼 수 있는 열이 하나뿐인 채널입니다.
:::

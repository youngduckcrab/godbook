---
title: 해밍 부호의 예
title_en: Examples of Hamming Codes
aliases: [이진 해밍 부호의 예, 길이 7인 이진 해밍 부호, "[7, 4, 3] 해밍 부호", examples of binary Hamming codes, "the [7, 4, 3] Hamming code"]
kind: proposition
proof: full
field: information-theory
msc: ["94B05"]
level: undergrad
summary: 길이 3 인 이진 해밍 부호는 반복 부호 {000, 111} 하나뿐이다. 열을 이진 표기 순서로 둔 B₃ 의 해밍 부호는 셋째, 다섯째, 여섯째, 일곱째 자리로 부호어가 정해지고, 해밍 무게가 0, 3, 4, 7 인 부호어가 각각 1, 7, 7, 1 개이다. B₃ 의 여섯째와 일곱째 열을 맞바꾸면 다른 해밍 부호가 나오며, 두 부호는 부호어 8 개를 함께 갖는다. 원소가 셋인 체 위의 길이 4 인 자기 쌍대 부호도 해밍 부호이다.
requires: [set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, field, integers-modulo-n, finite-integral-domain-is-a-field, vector-space-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, hamming-distance, hamming-weight, block-code-and-minimum-distance, block-code-examples, linear-code, linear-code-examples, parity-check-matrix, perfect-code, hamming-code, parameters-of-hamming-code, hamming-code-is-perfect]
sources:
  - ref: judson-abstract-algebra
    loc: "8.2절 Linear Codes 의 Example 8.16, p.98–99; 8.6절 Exercises 의 Exercise 7 (d), p.110, Exercise 26 (c), p.112; 8.1절 Error-Detecting and Correcting Codes 의 Example 8.4 와 Table 8.5, p.94; 22.2절 Polynomial Codes 의 Example 22.17, p.284, Example 22.19, p.285"
    checked: original
    note: "출처 Example 8.16 은 7-tuple 16 개로 된 이진 group code 를 늘어놓고 최소 거리가 3 이라고 적는다. 그 16 개는 이 항목의 (3)의 (ii)의 표의 D 의 부호어와 같은 목록이다. 따라서 출처 Example 8.16 의 부호는 (3)의 해밍 행렬 H′ 이 정하는 해밍 부호이고, B₃ 이 정하는 해밍 부호와는 다르다. Exercise 7 (d)의 4 × 7 행렬은 처음 세 행이 B₃ 의 세 행이고 넷째 행이 둘째 행과 같으므로, 그 null space 는 (2)의 C₇ 이다. Example 8.4 와 Table 8.5 는 0 을 (000) 으로, 1 을 (111) 로 보내는 repetition code 를 다루는데, (1)의 길이 3 인 이진 해밍 부호와 같은 부호어의 집합이다. 22.2절 Example 22.17 은 1 + t + t³ 이 생성하는 (7, 4)-block code 의 생성 행렬을 적는다. 그 첫째 열 1101000 은 그 부호의 부호어이지만 (2)의 표의 C₇ 의 부호어에도, D 의 부호어에도 없다. Example 22.19(p.285)는 이 부호의 검사 행렬로 행이 0010111, 0101110, 1011100 인 3 × 7 행렬을 적는데, 그 열은 ℤ₂³ 의 0 이 아닌 원소 일곱이 한 번씩이어서 해밍 행렬이다. 곧 Example 22.17 의 부호는 C₇ 과도 D 와도 다른, 열의 순서가 다른 또 하나의 해밍 부호이고, 이것이 (3)과 같은 발상이다. Exercise 26 (c)는 검사 자리가 넷, 정보 자리가 여섯인 해밍 부호(출처의 뜻)의 검사 자리와 정보 자리가 어디인지 묻는데, 예시 '길이 15인 이진 해밍 부호의 검사 자리' 가 B₄ 에서 같은 물음을 다룬다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.2절 Basic connections between codes and combinatorial designs 의 Example 1.8, p.12"
    checked: original
    note: "출처 Example 1.8 은 행이 1101000, 0110100, 0011010, 0001101 인 생성 행렬로 'a binary [7, 4, 3] Hamming code' 를 적고, 그 weight distribution 이 A₀ = A₇ = 1, A₃ = A₄ = 7 이라고 적는다. 이 항목의 (2)의 (iii)이 B₃ 이 정하는 해밍 부호에 대한 같은 해밍 무게의 분포이다. 출처의 그 부호는 1101000 을 부호어로 가지므로 (2)의 C₇ 이나 (3)의 D 와 같은 집합이 아니다."
  - ref: borges-rifa-zinoviev-mds-completely-regular
    loc: "2.2 Properties of completely regular and Hamming codes, p.8"
    checked: original
    note: "출처는 8쪽에서 'The only self-dual perfect code is the ternary Hamming [4, 2, 3]_3 code' 라고 적는다. 이 항목의 (4)의 부호가 원소가 셋인 체 위의 길이 4, 차원 2 인 자기 쌍대 해밍 부호이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
해밍 행렬, 해밍 부호, 이진 해밍 부호, $\mathcal{L}_m(F)$, $B_m$은 [[hamming-code|해밍 부호]]의 것이고, 반복 부호 $R_n$은 [[block-code-examples|블록 부호의 예]]의 (2)의 것이다. 선형 부호와 차원은 [[linear-code|선형 부호]]의 것, 해밍 무게 $\operatorname{wt}$는 [[hamming-weight|해밍 무게]]의 것, 해밍 거리 $d_{\mathrm{H}}$는 [[hamming-distance|해밍 거리]]의 것, 완전 부호는 [[perfect-code|완전 부호]]의 것이다. $M_{m \times n}(F)$, 열, 행은 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, $T_H$와 $\operatorname{Ker}$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다.

$\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$과 $F^m$의 원소를 $a_1 a_2 \cdots a_n$으로도 쓴다. (1)–(3)에서 $F = \mathbb{Z}_2$이다.

1. (길이 $3$) 이진 해밍 부호 가운데 길이가 $3$인 것은 $R_3 = \{000, 111\}$ 하나뿐이다.
2. ($B_3$의 해밍 부호) $C_7 = \operatorname{Ker} T_{B_3} \subseteq \mathbb{Z}_2^7$이라 하자.
   - (i) $x \in \mathbb{Z}_2^7$이 $C_7$에 속하는 것은 정확히
     $$
     \begin{aligned}
     x_1 &= x_3 + x_5 + x_7, \\
     x_2 &= x_3 + x_6 + x_7, \\
     x_4 &= x_5 + x_6 + x_7
     \end{aligned}
     $$
     일 때이다.
   - (ii) $x \in C_7$에 $(x_3, x_5, x_6, x_7)$을 대응시키는 함수 $C_7 \to \mathbb{Z}_2^4$는 전단사이다. $C_7$의 부호어는 아래 표의 $C_7$ 열의 $16$개이다.
   - (iii) $C_7$의 부호어 가운데 해밍 무게가 $0$, $3$, $4$, $7$인 것이 각각 $1$, $7$, $7$, $1$개이고, 다른 해밍 무게인 것은 없다. 해밍 무게가 $3$인 부호어는 $1110000$, $1001100$, $0101010$, $0100101$, $0011001$, $0010110$, $1000011$이다.
3. (열의 순서가 다른 해밍 부호) $B_3$의 여섯째 열 $110$과 일곱째 열 $111$을 맞바꾼 행렬을 $H'$이라 하고 $D = \operatorname{Ker} T_{H'}$이라 하자.
   - (i) $H'$은 해밍 행렬이고, $x \in \mathbb{Z}_2^7$이 $D$에 속하는 것은 정확히
     $$
     \begin{aligned}
     x_1 &= x_3 + x_5 + x_6, \\
     x_2 &= x_3 + x_6 + x_7, \\
     x_4 &= x_5 + x_6 + x_7
     \end{aligned}
     $$
     일 때이다.
   - (ii) $D$의 부호어는 아래 표의 $D$ 열의 $16$개이다.
   - (iii) $D \ne C_7$이다. 예컨대 $0010101 \in D$이고 $0010101 \notin C_7$이다. $C_7 \cap D$는 $x_6 = x_7$인 $C_7$의 부호어 전체이고 원소가 $8$개이다.
4. (원소가 셋인 체) $F = \mathbb{Z}_3$이고 $C$와 $G$가 [[linear-code-examples|선형 부호의 예]]의 (3)의 선형 부호와 생성 행렬이라 하자. $G^T$는 $\mathbb{Z}_3$ 위의 행이 $2$개인 해밍 행렬이고 $C = \operatorname{Ker} T_{G^T}$는 해밍 부호이다. 따라서 $C$는 $1$개 이하의 오류를 정정하는 완전 부호이고, 모든 $y \in \mathbb{Z}_3^4$에 대하여 $d_{\mathrm{H}}(y, c) \le 1$인 $c \in C$가 꼭 하나 있다.

표: 첫 열은 $x_3 x_5 x_6 x_7$의 값이고, 그 값을 갖는 $C_7$의 부호어와 그 해밍 무게, 같은 값을 갖는 $D$의 부호어를 적었다.

| 값 | $C_7$ | $\operatorname{wt}$ | $D$ |
|---|---|---|---|
| $0000$ | $0000000$ | $0$ | $0000000$ |
| $0001$ | $1101001$ | $4$ | $0101001$ |
| $0010$ | $0101010$ | $3$ | $1101010$ |
| $0011$ | $1000011$ | $3$ | $1000011$ |
| $0100$ | $1001100$ | $3$ | $1001100$ |
| $0101$ | $0100101$ | $3$ | $1100101$ |
| $0110$ | $1100110$ | $4$ | $0100110$ |
| $0111$ | $0001111$ | $4$ | $0001111$ |
| $1000$ | $1110000$ | $3$ | $1110000$ |
| $1001$ | $0011001$ | $3$ | $1011001$ |
| $1010$ | $1011010$ | $4$ | $0011010$ |
| $1011$ | $0110011$ | $4$ | $0110011$ |
| $1100$ | $0111100$ | $4$ | $0111100$ |
| $1101$ | $1010101$ | $4$ | $0010101$ |
| $1110$ | $0010110$ | $3$ | $1010110$ |
| $1111$ | $1111111$ | $7$ | $1111111$ |
:::

:::english
Write elements of $\mathbb{Z}_p$ as $0, 1, \dots$. In (1)–(3), $F = \mathbb{Z}_2$.

1. The only binary Hamming code of length $3$ is the repetition code $R_3 = \{000, 111\}$.
2. Let $C_7 = \operatorname{Ker} T_{B_3}$. (i) $x \in C_7$ exactly when $x_1 = x_3 + x_5 + x_7$, $x_2 = x_3 + x_6 + x_7$, $x_4 = x_5 + x_6 + x_7$. (ii) $x \mapsto (x_3, x_5, x_6, x_7)$ is a bijection $C_7 \to \mathbb{Z}_2^4$, and the codewords are listed in the table. (iii) $C_7$ has $1$, $7$, $7$, $1$ codewords of weights $0$, $3$, $4$, $7$ and no others; the seven of weight $3$ are listed.
3. Let $H'$ be $B_3$ with its sixth and seventh columns swapped and $D = \operatorname{Ker} T_{H'}$. (i) $H'$ is a Hamming matrix, and $x \in D$ exactly when $x_1 = x_3 + x_5 + x_6$, $x_2 = x_3 + x_6 + x_7$, $x_4 = x_5 + x_6 + x_7$. (ii) The codewords of $D$ are listed in the table. (iii) $D \ne C_7$; e.g. $0010101 \in D - C_7$. $C_7 \cap D$ consists of the codewords of $C_7$ with $x_6 = x_7$ and has $8$ elements.
4. Over $\mathbb{Z}_3$, for the self-dual code $C$ with generator matrix $G$ of the linear-code examples (3), $G^T$ is a Hamming matrix with $2$ rows and $C = \operatorname{Ker} T_{G^T}$ is a Hamming code; hence $C$ is a perfect code correcting one error, and every $y \in \mathbb{Z}_3^4$ is within distance $1$ of exactly one codeword.
:::

## 직관

길이 $7$인 이진 해밍 부호에서 $B_3$의 $1$, $2$, $4$번째 열은 $001$, $010$, $100$, 곧 $\mathbb{Z}_2^3$의 표준기저입니다. 그래서 $B_3 x = 0$이라는 세 식은 저마다 $x_1$, $x_2$, $x_4$ 가운데 꼭 하나를 포함하고, 나머지 네 자리 $x_3, x_5, x_6, x_7$을 마음대로 정하면 $x_1, x_2, x_4$가 하나로 정해집니다. 네 자리는 보낼 정보이고 세 자리는 그 정보로 계산하는 검사 자리입니다. (2)의 표는 이렇게 만든 부호어 $16$개입니다.

같은 열을 다른 순서로 늘어놓은 해밍 행렬은 다른 해밍 부호를 줄 수 있습니다. (3)의 $D$와 $C_7$은 길이, 차원, 최소 거리가 같고 표에서 보듯 해밍 무게의 분포도 같지만, 어느 자리를 함께 검사하는지가 바뀌어 부호어의 집합이 다릅니다. (3)의 $D$는 여섯째와 일곱째 열만 바꾼 것이어서, $x_6 = x_7$인 부호어는 두 부호에 함께 있고 나머지는 다릅니다.

## 증명

:::idea
(1)은 길이 $3$인 해밍 행렬의 열이 $01, 10, 11$을 어떤 순서로 가진다는 것과 차원이 $1$이라는 것으로 보인다. (2), (3)은 행렬의 세 행으로 식을 적고, 넷째 자리 묶음 $(x_3, x_5, x_6, x_7)$로 부호어를 늘어놓는다. (4)는 [[linear-code-examples|선형 부호의 예]]의 (3)의 (iii)과 해밍 행렬의 정의를 맞춘다.
:::

:::proof
**(1)의 증명.** [[block-code-examples|블록 부호의 예]]의 (2)에 의해 $R_3 = \{000, 111\}$이다. $H \in M_{m \times 3}(\mathbb{Z}_2)$가 해밍 행렬이라 하자. [[hamming-code|해밍 부호]]의 (4)의 $B_2$도 열이 $3$개인 해밍 행렬이므로 해밍 부호의 (3)의 (iv)에 의해 $m = 2$이고, 열은 $\mathcal{L}_2(\mathbb{Z}_2) = \{01, 10, 11\}$의 원소를 꼭 한 번씩 갖는다. $H \cdot 111$은 세 열의 합 $01 + 10 + 11 = 00$이므로([[hamming-weight|해밍 무게]]의 (6)의 $\mathbb{Z}_2$의 계산) $111 \in \operatorname{Ker} T_H$이다. [[parameters-of-hamming-code|해밍 부호의 길이, 차원, 최소 거리]]의 (2)에 의해 $\operatorname{Ker} T_H$는 부호어가 $2^{3-2} = 2$개이고, $000$과 $111$은 그 서로 다른 두 원소이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\operatorname{Ker} T_H = \{000, 111\} = R_3$이다. 거꾸로 [[hamming-code|해밍 부호]]의 (4)의 $B_2$가 길이 $3$인 해밍 행렬이므로 $R_3$은 이진 해밍 부호이다.

**(2)의 증명.** (i) $B_3$의 세 행은 $0001111$, $0110011$, $1010101$이므로 $B_3 x$의 세 성분은
$$
\begin{aligned}
&x_4 + x_5 + x_6 + x_7, \\
&x_2 + x_3 + x_6 + x_7, \\
&x_1 + x_3 + x_5 + x_7
\end{aligned}
$$
이다. $\mathbb{Z}_2$에서 $-a = a$이므로 셋이 모두 $0$인 것은 정확히 (i)의 세 식이 성립할 때이다.

(ii) $(a, b, c, d) \in \mathbb{Z}_2^4$에 대하여 $x_3 = a$, $x_5 = b$, $x_6 = c$, $x_7 = d$이고 $x_1$, $x_2$, $x_4$를 (i)의 식으로 정한 단어는 (i)에 의해 $C_7$에 속하고, (i)에 의해 $C_7$의 부호어 가운데 이 네 자리가 $(a, b, c, d)$인 것은 이것 하나뿐이다. 따라서 그 함수는 전단사이다. $(a, b, c, d)$의 $16$가지 값에 (i)의 식을 써서 계산한 것이 표의 $C_7$ 열이다.

(iii) 표의 $C_7$ 열의 해밍 무게가 $\operatorname{wt}$ 열이고, $3$인 것이 일곱, $4$인 것이 일곱, $0$과 $7$인 것이 하나씩이다.

**(3)의 증명.** (i) $H'$의 열은 $B_3$의 열과 같은 집합 $\mathcal{L}_3(\mathbb{Z}_2)$의 원소를 꼭 한 번씩 가지므로([[hamming-code|해밍 부호]]의 (3)의 (iii)) 해밍 행렬이다. $H'$의 세 행은 $0001111$, $0110011$, $1010110$이므로 (2)의 (i)과 같이 $H'x = 0$은 (3)의 (i)의 세 식과 같다.

(ii) (2)의 (ii)와 같은 논법으로 $x \in D$에 $(x_3, x_5, x_6, x_7)$을 대응시키는 함수는 전단사이고, $16$가지 값에 (3)의 (i)의 식을 써서 계산한 것이 표의 $D$ 열이다.

(iii) $0010101$은 $x_3 = 1$, $x_5 = 1$, $x_6 = 0$, $x_7 = 1$이고 $x_1 = 0 = 1 + 1 + 0$이므로 (3)의 (i)의 첫 식을 만족하고, 나머지 두 식 $x_2 = 0 = 1 + 0 + 1$, $x_4 = 0 = 1 + 0 + 1$도 만족해 $D$에 속한다. 그러나 (2)의 (i)의 첫 식에서 $x_3 + x_5 + x_7 = 1 \ne 0 = x_1$이므로 $C_7$에 속하지 않는다. 두 부호의 식은 첫 식만 다르므로, $x \in C_7$일 때 $x \in D$인 것은 정확히 $x_3 + x_5 + x_7 = x_3 + x_5 + x_6$, 곧 $x_6 = x_7$일 때이다. (2)의 (ii)의 전단사에 의해 그런 $C_7$의 부호어는 $(x_3, x_5, x_6) \in \mathbb{Z}_2^3$마다 하나씩 $8$개이다.

**(4)의 증명.** [[linear-code-examples|선형 부호의 예]]의 (3)에서 $G$의 열은 $1011$과 $0112$이므로 $G^T$는 행이 $1011$과 $0112$인 $2 \times 4$ 행렬이고, 그 열은 $10, 01, 11, 12$이다. 첫째 성분이 $1$인 원소 $10, 11, 12$와 첫째 성분이 $0$이고 둘째 성분이 $1$인 원소 $01$이 $\mathcal{L}_2(\mathbb{Z}_3)$의 원소 전부이므로, 열은 $\mathcal{L}_2(\mathbb{Z}_3)$의 원소를 꼭 한 번씩 갖고 $G^T$는 해밍 행렬이다. 선형 부호의 예의 (3)의 (iii)에 의해 $G^T$는 $C$의 검사 행렬이므로 $C = \operatorname{Ker} T_{G^T}$이고, $C$는 해밍 부호이다. 나머지는 [[hamming-code-is-perfect|해밍 부호는 완전 부호이다]]의 (1)과 (2)이다.
:::

## 예시와 반례

:::example[길이 15인 이진 해밍 부호의 검사 자리]
$B_4$의 $1$, $2$, $4$, $8$번째 열은 $0001$, $0010$, $0100$, $1000$이어서, $B_4 x = 0$의 네 식은 저마다 $x_1, x_2, x_4, x_8$ 가운데 꼭 하나를 포함합니다. 예컨대 첫째 행은 $8$번째부터 $15$번째까지의 자리가 $1$이므로 첫째 식은 $x_8 = x_9 + x_{10} + \dots + x_{15}$입니다. 그래서 나머지 $11$개 자리를 마음대로 정하면 부호어가 하나로 정해지고, 부호어는 $2^{11} = 2048$개입니다. 이것은 [[parameters-of-hamming-code|해밍 부호의 길이, 차원, 최소 거리]]의 (2)의 차원 $2^4 - 1 - 4 = 11$과 맞습니다.
:::

:::counterexample[원소가 셋인 체 위의 길이 3인 반복 부호]
(1)에서 원소가 둘인 체의 반복 부호 $R_3$은 해밍 부호였지만, $F = \mathbb{Z}_3$ 위의 $R_3 = \{000, 111, 222\}$는 해밍 부호가 아닙니다. 원소가 셋인 체 위의 행이 $m$개인 해밍 행렬의 열의 개수 $n$은 [[hamming-code|해밍 부호]]의 (3)의 (i)에 의해 $2n = 3^m - 1$을 만족합니다. $n = 3$이면 $3^m = 7$이어야 하는데, $m \ge 2$이면 $3^m = 9 \cdot 3^{m-2} \ge 9$이므로 그런 $m$이 없습니다. 실제로 길이는 $m = 2, 3$에서 $4, 13$입니다.
:::

## 확인 질문

:::check[$B_4$의 해밍 부호에서 $1, 2, 4, 8$번째가 아닌 $11$개 자리를 모두 $1$로 둔 부호어는?]
$B_4$의 각 행에는 $1$이 $8$개 있고, 그 가운데 하나가 $1, 2, 4, 8$번째 자리이고 나머지 $7$개는 정보 자리입니다. 정보 자리가 모두 $1$이면 각 식의 검사 자리는 $1$을 $7$번 더한 $1$이므로 부호어는 $1$로만 된 $111111111111111$입니다.
:::

:::check[(2)의 표에서 해밍 무게가 $4$인 부호어는 해밍 무게가 $3$인 부호어와 어떤 관계인가?]
$1111111 \in C_7$이므로 해밍 무게가 $3$인 부호어에 $1111111$을 더하면 모든 자리가 바뀌어 해밍 무게가 $4$인 부호어가 됩니다. 예컨대 $1110000 + 1111111 = 0001111$입니다. 이렇게 일곱 개가 일곱 개로 짝지어집니다.
:::

:::check[원소가 셋인 체 위의 길이 4인 해밍 부호에서 반지름이 $1$인 공은 몇 개이고 각각 단어를 몇 개 갖는가?]
부호어가 $3^2 = 9$개이므로 공도 $9$개이고, 각 공은 단어를 $1 + 4 \cdot 2 = 9$개 갖습니다. $9 \cdot 9 = 81 = 3^4$이어서 (4)대로 공들이 $\mathbb{Z}_3^4$를 남김없이 나눠 갖습니다.
:::

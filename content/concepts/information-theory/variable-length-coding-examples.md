---
title: 가변 길이 부호의 예와 묶어서 부호화하기
title_en: Examples of Variable-Length Codes and Coding in Blocks
aliases: [허프만 부호의 예, 묶음 부호화, 블록 단위 부호화, examples of Huffman codes, block coding of a source]
kind: proposition
proof: full
field: information-theory
msc: ["94A45"]
level: undergrad
summary: 확률이 2/5, 1/5, 1/5, 1/10, 1/10 인 다섯 글자의 허프만 부호는 부호어 길이의 배치가 네 가지이고 평균은 모두 11/5 이다. 확률이 1/3, 1/3, 1/4, 1/12 이면 허프만 부호가 아닌 최적 접두 부호가 있다. 글자를 n 개씩 묶어 부호화하면 글자 하나에 드는 최소 평균 길이와 엔트로피 한계의 차가 1/n 이하이고, 확률이 9/10, 1/10 인 두 글자에서 그 값을 셋까지 계산한다.
requires: [set, function, function-composition, injective-surjective-bijective, finite-set, number-of-elements-is-unique, number-of-functions, mathematical-induction, archimedean-property, limit-of-sequence, order-properties-of-reals, natural-logarithm, laws-of-logarithm, power-of-a-real-number, real-power, finite-product-of-reals, sum-over-a-finite-set, product-probability-space, string-of-symbols, x-log-x-function, entropy-of-a-finite-distribution, prefix-codes-and-unique-decodability, average-codeword-length-lower-bound, shannon-code, optimal-codes-and-sibling-codewords, huffman-coding]
sources:
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "4절 Entropy and coding theory, 식 (4.7)–(4.12), p.37–38; 식 (4.26)과 그 아래 문단, p.39; 식 (4.30) 뒤의 첫째 항목(noiseless case), p.40"
    checked: original
    note: "(3)의 (i)은 식 (4.26)이고, 출처는 계산 과정을 적지 않는다. (3)의 (ii)에 대해서는, 출처가 Theorem 4.4 를 길이 N 인 열의 집합에 써도 된다고 적고 부호어의 가장 좋은 평균 길이를 N 으로 나눈 값이 'approximately S2(p)' 라고 말한다. 이 항목은 차가 1/n 이하라는 부등식과 수렴으로 적었다. 출처는 그 앞에서, 전형 집합의 열에는 0 을, 나머지 열에는 1 을 앞에 붙이고 목록의 번호를 적는 부호로도 글자당 평균 길이가 S₂(p) 로 간다는 것 (4.12)를 보인다."
  - ref: infotheo-rocq-formalization
    loc: "정리 v_scode_direct, information_theory/source_coding_vl_direct.v:389–394; 정리 v_scode_converse, information_theory/source_coding_vl_converse.v:866–871"
    checked: original
    note: "(3)의 (ii)와 견줄 두 정리이다. 출처는 부호 알파벳이 둘일 때, 양수마다 어떤 n 과 길이 n 인 열을 기호열로 보내는 단사인 함수가 있어 평균 길이를 n 으로 나눈 값이 엔트로피에 그 양수를 더한 것보다 작다는 것과, 일의 복호 가능한 부호에서 평균 길이가 n 과 엔트로피의 곱 이상이라는 것을 증명한다. 로그의 밑은 2 이다. 첫째 정리의 함수는 단사이기만 하면 되고, 이 항목은 접두 부호로 진술하며 모든 n 에서 차가 1/n 이하임을 밝힌다."
  - ref: afp-huffman-algorithm
    loc: "Huffman's Algorithm 소절, Huffman.thy:103–145"
    checked: original
    note: "출처는 다섯 글자의 빈도 3, 11, 5, 7, 2 에서 알고리즘을 한 단계씩 실행해 보인다. (1)과 (2)는 다른 분포에서 같은 알고리즘을 실행한 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
접두 부호는 [[prefix-codes-and-unique-decodability|접두 부호와 일의 복호 가능성]]의 것, $\operatorname{PM}(A)$와 엔트로피 $\operatorname{H}(p)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것, 평균 부호어 길이 $\operatorname{Len}_p(c)$는 [[average-codeword-length-lower-bound|평균 부호어 길이의 아래 한계]]의 것이다. 섀넌 부호는 [[shannon-code|섀넌 부호]]의 것, 최적 접두 부호와 $\operatorname{minLen}_d(p)$는 [[optimal-codes-and-sibling-codewords|최적 접두 부호와 형제 부호어]]의 것, 허프만 부호는 [[huffman-coding|허프만 부호]]의 것이다. (1), (2), (4)에서 부호 알파벳은 $\{0, 1\}$이고, 기호열 $\langle 1, 1, 0 \rangle$을 $110$처럼 줄여 쓴다. 글자가 $x_1, \dots, x_m$일 때 글자 부호의 부호어 길이의 배치란 $x_1, \dots, x_m$의 부호어 길이를 차례로 적은 열을 말한다.

1. (최적인 길이의 배치가 여럿인 분포) 서로 다른 글자 $x_1, \dots, x_5$의 확률이 $\frac{2}{5}, \frac{1}{5}, \frac{1}{5}, \frac{1}{10}, \frac{1}{10}$이라 하자.
   - (i) 허프만 부호의 부호어 길이의 배치로 나오는 것은 $(2, 2, 2, 3, 3)$, $(1, 3, 3, 3, 3)$, $(1, 2, 3, 4, 4)$, $(1, 3, 2, 4, 4)$의 넷이고, 이 넷이 모두 나온다. 부호어가 차례로 $00, 10, 11, 010, 011$인 것과 $0, 100, 101, 110, 111$인 것이 그 예이다.
   - (ii) $\operatorname{minLen}_2(p) = \frac{11}{5}$이다.
   - (iii) 섀넌 부호의 부호어 길이의 배치는 $(2, 3, 3, 4, 4)$이고 평균 부호어 길이는 $\frac{14}{5}$이다.
   - (iv) $\operatorname{H}(p) = \ln 5 - \frac{1}{5}\ln 2$이고 $\frac{73}{35} < \frac{\operatorname{H}(p)}{\ln 2} < \frac{32}{15}$이다.
2. (허프만 부호가 아닌 최적 접두 부호) 서로 다른 글자 $x_1, \dots, x_4$의 확률이 $\frac{1}{3}, \frac{1}{3}, \frac{1}{4}, \frac{1}{12}$이라 하자.
   - (i) 허프만 부호의 부호어 길이의 배치로 나오는 것은 $(2, 2, 2, 2)$, $(1, 2, 3, 3)$, $(2, 1, 3, 3)$의 셋이고, 이 셋이 모두 나온다. $\operatorname{minLen}_2(p) = 2$이다.
   - (ii) 부호어가 차례로 $00, 10, 01, 11$인 글자 부호는 $p$의 최적 접두 부호이지만 $p$의 허프만 부호가 아니다.
   - (iii) 섀넌 부호의 부호어 길이의 배치는 $(2, 2, 2, 4)$이고 평균 부호어 길이는 $\frac{13}{6}$이다. $x_3$의 부호어는 섀넌 부호에서 길이가 $2$이고, 배치가 $(1, 2, 3, 3)$인 허프만 부호에서 길이가 $3$이다.
3. (묶어서 부호화하기) $A$가 공집합이 아닌 유한집합이고 $p \in \operatorname{PM}(A)$이며 $d \ge 2$가 정수이고 $n$이 자연수라 하자. $A^n = A^{\{1, \dots, n\}}$은 길이가 $n$인 $A$ 위의 기호열 전체의 집합이고, $s \in A^n$에서
   $$
   p^n(s) = p(s(1)) \cdots p(s(n))
   $$
   으로 정한다. $p^n$은 $\operatorname{PM}(A^n)$의 원소이고, $A^n$은 글자의 집합으로 볼 수 있다.
   - (i) $\operatorname{H}(p^n) = n\operatorname{H}(p)$이다.
   - (ii) 다음이 성립한다.
     $$
     \begin{aligned}
     \frac{\operatorname{H}(p)}{\ln d} &\le \frac{\operatorname{minLen}_d(p^n)}{n} \\
     &\le \frac{\operatorname{H}(p)}{\ln d} + \frac{1}{n}
     \end{aligned}
     $$
     따라서 $n$번째 항이 $\operatorname{minLen}_d(p^n)/n$인 수열은 $\operatorname{H}(p)/\ln d$로 수렴한다.
4. (두 글자를 묶는 예) $A = \{x, y\}$, $x \ne y$이고 $p(x) = \frac{9}{10}$, $p(y) = \frac{1}{10}$이라 하자.
   - (i) $\operatorname{minLen}_2(p) = 1$, $\frac{\operatorname{minLen}_2(p^2)}{2} = \frac{129}{200}$, $\frac{\operatorname{minLen}_2(p^3)}{3} = \frac{799}{1500}$이다.
   - (ii) $\operatorname{H}(p) = \ln 10 - \frac{9}{5}\ln 3$이고 $\frac{11}{25} < \frac{\operatorname{H}(p)}{\ln 2} < \frac{49}{100}$이다.
:::

:::english
Prefix codes, $\operatorname{PM}(A)$, $\operatorname{H}(p)$, the average codeword length $\operatorname{Len}_p(c)$, Shannon codes, optimal prefix codes, $\operatorname{minLen}_d(p)$ and Huffman codes are as in their own entries. In (1), (2) and (4) the code alphabet is $\{0, 1\}$.

1. Let distinct letters $x_1, \dots, x_5$ have probabilities $\frac25, \frac15, \frac15, \frac1{10}, \frac1{10}$. (i) The lists of codeword lengths of Huffman codes are exactly $(2,2,2,3,3)$, $(1,3,3,3,3)$, $(1,2,3,4,4)$ and $(1,3,2,4,4)$. (ii) $\operatorname{minLen}_2(p) = \frac{11}{5}$. (iii) Shannon codes have lengths $(2,3,3,4,4)$ and average codeword length $\frac{14}{5}$. (iv) $\operatorname{H}(p) = \ln 5 - \frac15 \ln 2$ and $\frac{73}{35} < \operatorname{H}(p)/\ln 2 < \frac{32}{15}$.
2. Let distinct letters $x_1, \dots, x_4$ have probabilities $\frac13, \frac13, \frac14, \frac1{12}$. (i) The lists of codeword lengths of Huffman codes are exactly $(2,2,2,2)$, $(1,2,3,3)$ and $(2,1,3,3)$, and $\operatorname{minLen}_2(p) = 2$. (ii) The symbol code with codewords $00, 10, 01, 11$, in this order, is an optimal prefix code for $p$ but not a Huffman code for $p$. (iii) Shannon codes have lengths $(2,2,2,4)$ and average codeword length $\frac{13}{6}$; the codeword of $x_3$ has length $2$ there, and length $3$ in a Huffman code with lengths $(1,2,3,3)$.
3. Let $A$ be a non-empty finite set, $p \in \operatorname{PM}(A)$, $d \ge 2$ an integer and $n$ a natural number. Let $A^n$ be the set of strings of length $n$ over $A$ and $p^n(s) = p(s(1)) \cdots p(s(n))$; then $p^n \in \operatorname{PM}(A^n)$. (i) $\operatorname{H}(p^n) = n \operatorname{H}(p)$. (ii) $\operatorname{H}(p)/\ln d \le \operatorname{minLen}_d(p^n)/n \le \operatorname{H}(p)/\ln d + 1/n$, so the sequence $\operatorname{minLen}_d(p^n)/n$ converges to $\operatorname{H}(p)/\ln d$.
4. Let $A = \{x, y\}$ with $x \ne y$, $p(x) = \frac{9}{10}$ and $p(y) = \frac{1}{10}$. (i) $\operatorname{minLen}_2(p) = 1$, $\operatorname{minLen}_2(p^2)/2 = \frac{129}{200}$ and $\operatorname{minLen}_2(p^3)/3 = \frac{799}{1500}$. (ii) $\operatorname{H}(p) = \ln 10 - \frac95 \ln 3$ and $\frac{11}{25} < \operatorname{H}(p)/\ln 2 < \frac{49}{100}$.
:::

## 직관

허프만 부호를 만들다 보면 확률이 같은 글자가 여럿이어서 고를 것이 생깁니다. (1)은 어느 쪽을 고르든 평균은 같지만 부호어의 길이는 달라진다는 것을 보여 줍니다. 가장 긴 부호어가 세 자리인 것도 있고 네 자리인 것도 있습니다.

(2)는 허프만의 방법이 최적 접두 부호를 모두 만들어 주지는 않는다는 예입니다. 네 부호어의 길이가 모두 $2$이면 어느 글자에 어느 부호어를 주어도 평균은 같은데, 허프만 부호는 확률이 가장 작은 두 글자를 꼭 형제로 만듭니다.

(3)은 평균과 엔트로피 한계 사이의 차 $1$을 줄이는 방법입니다. 이 $1$은 부호화할 때마다 한 번 치르는 값입니다. 글자를 $n$개씩 묶어 묶음마다 부호어를 하나씩 주면 한 번 치른 값을 $n$글자가 나누어 부담합니다. (4)의 분포에서는 글자마다 부호어를 주면 한 자리가 들지만, 둘씩 묶으면 $0.645$자리, 셋씩 묶으면 $0.533$자리쯤으로 줄고, 한계는 $0.44$와 $0.49$ 사이에 있습니다. 대신 부호어를 정해야 하는 묶음의 수가 $2, 4, 8$로 늘어납니다.

## 증명

:::idea
(1), (2), (4)의 평균은 허프만 부호를 만들 때 생기는 묶음의 확률을 더하면 된다. (3)의 (i)은 길이가 하나 늘 때 엔트로피가 $\operatorname{H}(p)$만큼 늘어난다는 것이고, (ii)는 $\operatorname{minLen}_d$의 범위를 $p^n$에 써서 $n$으로 나눈 것이다.
:::

:::hint
(1)에서 첫 단계의 최소 쌍은 $x_4$와 $x_5$뿐이다. 그다음에는 확률이 $\frac{2}{5}, \frac{1}{5}, \frac{1}{5}, \frac{1}{5}$인 네 글자가 남는다. $\frac{1}{5}$ 셋 가운데 둘을 고르는 방법으로 경우를 나누자.
:::

:::hint
$p^{n+1}(s)$는 앞의 $n$글자의 확률과 마지막 글자의 확률의 곱이다. $\operatorname{nlog}(xy) = y\operatorname{nlog}(x) + x\operatorname{nlog}(y)$를 써 보자.
:::

:::proof
[[huffman-coding|허프만 부호]]의 (3)을 되풀이해 쓰면, 허프만 부호의 평균 부호어 길이는 합칠 때마다 생기는 두 확률의 합을 모두 더한 것이고, (4)에 의해 이것이 $\operatorname{minLen}_2(p)$이다. 합친 글자를 "묶음"이라 부르고, 묶음을 가를 때마다 그 안의 글자의 부호어 길이가 $1$씩 늘어난다는 것을 쓴다. 최소 쌍 $(a, b)$를 $(b, a)$로 바꾸어도 부호어의 길이는 달라지지 않는다.

**(1)의 (i), (ii).** 다른 확률이 모두 $\frac{1}{10}$보다 크므로 첫 단계의 최소 쌍은 $x_4$, $x_5$의 쌍뿐이다. 그 묶음을 $u$라 하면 $u$의 확률은 $\frac{1}{5}$이고, 남은 $x_1, x_2, x_3, u$의 확률은 $\frac{2}{5}, \frac{1}{5}, \frac{1}{5}, \frac{1}{5}$이다. 다음 단계의 최소 쌍은 $x_2, x_3, u$ 가운데 둘의 쌍이다. 묶음을 $v$라 하면 $v$의 확률은 $\frac{2}{5}$이고, $x_1$, $v$, 남은 하나 $r$의 확률은 $\frac{2}{5}, \frac{2}{5}, \frac{1}{5}$이다. 그다음의 최소 쌍은 $r$과 $x_1$의 쌍이거나 $r$과 $v$의 쌍이고, 묶음의 확률은 $\frac{3}{5}$이다. 끝으로 남은 둘을 묶으면 확률이 $1$이다. 어느 경우에나 평균 부호어 길이는
$$
\tfrac{1}{5} + \tfrac{2}{5} + \tfrac{3}{5} + 1 = \tfrac{11}{5}
$$
이다. $r$과 $x_1$을 묶으면 $r$, $x_1$의 길이는 $2$이고 $v$의 길이는 $1$이어서 $v$에 든 둘의 길이는 $2$이다. 곧 $x_1, x_2, x_3, u$의 길이가 모두 $2$이고 배치는 $(2, 2, 2, 3, 3)$이다. $r$과 $v$를 묶으면 $x_1$의 길이는 $1$, $r$의 길이는 $2$, $v$에 든 둘의 길이는 $3$이다. $r = u$이면 $(1, 3, 3, 3, 3)$, $r = x_2$이면 $(1, 2, 3, 4, 4)$, $r = x_3$이면 $(1, 3, 2, 4, 4)$이다. 첫 예는 $v = \{x_2, x_3\}$이고 $u$와 $x_1$을 묶은 것, 둘째 예는 $v = \{x_2, x_3\}$이고 $v$와 $u$를 묶은 것이다.

**(1)의 (iii), (iv).** $2^{-2} \le \frac{2}{5} < 2^{-1}$, $2^{-3} \le \frac{1}{5} < 2^{-2}$, $2^{-4} \le \frac{1}{10} < 2^{-3}$이므로 섀넌 부호의 (1)의 (i)에 의해 섀넌 길이는 $2, 3, 3, 4, 4$이다. 확률이 모두 양수이므로 섀넌 부호가 있고, 평균은 $\frac{4}{5} + \frac{6}{5} + \frac{8}{10} = \frac{14}{5}$이다. $\ln \frac{2}{5} = \ln 2 - \ln 5$, $\ln \frac{1}{10} = -\ln 2 - \ln 5$이므로
$$
\begin{aligned}
\operatorname{H}(p) ={} & \tfrac{2}{5}(\ln 5 - \ln 2) + \tfrac{2}{5}\ln 5 \\
&+ \tfrac{1}{5}(\ln 5 + \ln 2) \\
={} & \ln 5 - \tfrac{1}{5}\ln 2
\end{aligned}
$$
이다. $2^{16} = 65536 < 78125 = 5^7$이고 $5^3 = 125 < 128 = 2^7$이므로 $\frac{16}{7} < \frac{\ln 5}{\ln 2} < \frac{7}{3}$이다. $\frac{1}{5}$을 빼면 $\frac{73}{35}$과 $\frac{32}{15}$이다.

**(2)의 증명.** (i) $\frac{1}{12}$과 $\frac{1}{4}$은 나머지 두 확률보다 작으므로 첫 단계의 최소 쌍은 $x_3$, $x_4$의 쌍뿐이고, 묶음 $u$의 확률은 $\frac{1}{3}$이다. 남은 $x_1, x_2, u$의 확률이 모두 $\frac{1}{3}$이므로 다음에는 아무 둘이나 묶을 수 있고 그 묶음의 확률은 $\frac{2}{3}$이다. 평균은 $\frac{1}{3} + \frac{2}{3} + 1 = 2$이다. 묶지 않고 남은 하나의 길이는 $1$, 묶은 둘의 길이는 $2$이고, $x_3$, $x_4$의 길이는 $u$의 길이보다 $1$ 크다. 남은 하나가 $u$, $x_1$, $x_2$일 때 배치는 차례로 $(2, 2, 2, 2)$, $(1, 2, 3, 3)$, $(2, 1, 3, 3)$이다.

(ii) 네 부호어는 길이가 같고 서로 다르므로 접두 부호이고, 평균은 $2 = \operatorname{minLen}_2(p)$이다. $p$의 허프만 부호이면 최소 쌍인 $x_3$, $x_4$의 부호어가 마지막 기호만 다르다. 그런데 $01$과 $11$은 첫 기호가 다르다.

(iii) $2^{-2} \le \frac{1}{4} < \frac{1}{3} < 2^{-1}$이고 $2^{-4} \le \frac{1}{12} < 2^{-3}$이므로 섀넌 길이는 $2, 2, 2, 4$이다. 평균은 $\frac{2}{3} + \frac{2}{3} + \frac{2}{4} + \frac{4}{12} = \frac{13}{6}$이다. 마지막 문장은 (i)의 배치에서 읽는다.

**(3)의 증명.** $A^n$은 [[number-of-functions|함수의 개수]]의 (3)에 의해 유한집합이고, $A$가 공집합이 아니므로 상수인 기호열이 있어 공집합이 아니다. $(A, p)$ $n$개의 [[product-probability-space|곱 확률공간]]의 확률 질량 함수가 $p^n$이므로 그 항목의 (3)에 의해 $p^n \in \operatorname{PM}(A^n)$이다.

(i) $n$에 대한 귀납이다. $n = 1$이면 $s \in A^1$을 $s(1)$로 보내는 전단사로 옮겨지므로 엔트로피의 (2)에 의해 $\operatorname{H}(p^1) = \operatorname{H}(p)$이다. $n$에서 참이라 하자. 함수의 개수의 (2)에 의해 $s \in A^{n+1}$에 $(s|_{\{1, \dots, n\}}, s(n+1))$을 대응시키는 함수 $A^{n+1} \to A^n \times A$는 전단사이고, 유한 곱의 마지막 항을 떼면 $p^{n+1}(s) = p^n(s|_{\{1, \dots, n\}})\,p(s(n+1))$이다. 합을 이 전단사로 옮기고([[sum-over-a-finite-set|유한집합 위의 합]]의 (3)) [[x-log-x-function|함수 −x ln x]]의 (4)를 쓰면
$$
\begin{aligned}
&\operatorname{H}(p^{n+1}) \\
&= \sum_{(w, a) \in A^n \times A} \operatorname{nlog}\bigl(p^n(w)\,p(a)\bigr) \\
&= \sum_{(w, a) \in A^n \times A} \operatorname{nlog}(p^n(w))\,p(a) \\
&\quad + \sum_{(w, a) \in A^n \times A} p^n(w)\operatorname{nlog}(p(a))
\end{aligned}
$$
이다. 유한집합 위의 합의 (8)에 의해 두 합은 $\operatorname{H}(p^n) \cdot 1$과 $1 \cdot \operatorname{H}(p)$이다. 따라서 $\operatorname{H}(p^{n+1}) = n\operatorname{H}(p) + \operatorname{H}(p) = (n+1)\operatorname{H}(p)$이다.

(ii) 최적 접두 부호와 형제 부호어의 (1)의 (iii)을 $A^n$과 $p^n$에 쓰고 (i)을 넣으면
$$
\begin{aligned}
\frac{n\operatorname{H}(p)}{\ln d} &\le \operatorname{minLen}_d(p^n) \\
&\le \frac{n\operatorname{H}(p)}{\ln d} + 1
\end{aligned}
$$
이다. $n$으로 나누면 된다. $\delta > 0$이면 [[archimedean-property|아르키메데스 성질]]에 의해 $\frac{1}{N} < \delta$인 자연수 $N$이 있고, $n \ge N$이면 $\operatorname{minLen}_d(p^n)/n$에서 $\operatorname{H}(p)/\ln d$를 뺀 수는 $0$ 이상이고 $\frac{1}{n} \le \frac{1}{N}$보다 크지 않으므로 $\delta$보다 작다. 이것이 [[limit-of-sequence|수열의 극한]]의 정의이다.

**(4)의 증명.** (i) $n = 1$이면 두 글자를 한 번 묶어 평균이 $1$이다. $n = 2$이면 $xx, xy, yx, yy$의 확률에 $100$을 곱한 수가 $81, 9, 9, 1$이다. 가장 작은 둘을 묶으면 차례로 $1 + 9 = 10$, $9 + 10 = 19$, $19 + 81 = 100$이고, 평균은 $\frac{10 + 19 + 100}{100} = \frac{129}{100}$이다. $n = 3$이면 확률에 $1000$을 곱한 수가 $729$, $81$이 셋, $9$가 셋, $1$이다. 가장 작은 둘을 차례로 묶으면
$$
\begin{gathered}
1 + 9 = 10, \quad 9 + 9 = 18, \\
10 + 18 = 28, \quad 28 + 81 = 109, \\
81 + 81 = 162, \quad 109 + 162 = 271, \\
271 + 729 = 1000
\end{gathered}
$$
이고, 묶음의 합은 $10 + 18 + 28 + 109 + 162 + 271 + 1000 = 1598$이다. 평균은 $\frac{1598}{1000} = \frac{799}{500}$이다. $n$으로 나누면 진술의 값이다.

(ii) $\ln \frac{9}{10} = 2\ln 3 - \ln 10$이므로 $\operatorname{H}(p) = \frac{9}{10}(\ln 10 - 2\ln 3) + \frac{1}{10}\ln 10 = \ln 10 - \frac{9}{5}\ln 3$이다. $2^{33} = 8589934592 < 10^{10}$이고 $10^3 < 1024 = 2^{10}$이므로 $\frac{33}{10} < \frac{\ln 10}{\ln 2} < \frac{10}{3}$이다. $2^{19} = 524288 < 531441 = 3^{12}$이고 $3^{17} = 129140163 < 134217728 = 2^{27}$이므로 $\frac{19}{12} < \frac{\ln 3}{\ln 2} < \frac{27}{17}$이다. 따라서
$$
\begin{aligned}
\frac{\operatorname{H}(p)}{\ln 2} &> \tfrac{33}{10} - \tfrac{9}{5} \cdot \tfrac{27}{17} \\
&= \tfrac{75}{170} > \tfrac{11}{25}, \\
\frac{\operatorname{H}(p)}{\ln 2} &< \tfrac{10}{3} - \tfrac{9}{5} \cdot \tfrac{19}{12} \\
&= \tfrac{29}{60} < \tfrac{49}{100}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[(4)에서 둘씩 묶은 부호로 글 적기]
$xx, xy, yx, yy$의 부호어를 $0, 10, 110, 111$로 하면 확률이 $\frac{81}{100}, \frac{9}{100}, \frac{9}{100}, \frac{1}{100}$인 글자의 최적 접두 부호입니다. 글 $xxxxxyxxxx$는 둘씩 끊어 $xx, xx, xy, xx, xx$이므로 $001000$으로 적습니다. 열 글자를 여섯 자리에 적었습니다. $yxyxyxyxyx$는 열다섯 자리가 듭니다. 평균이 짧다는 것은 모든 글이 짧아진다는 뜻이 아닙니다.
:::

:::counterexample[묶어도 줄지 않는 분포: 1/2, 1/2]
확률이 $\frac{1}{2}, \frac{1}{2}$이면 $\operatorname{H}(p)/\ln 2 = 1$이고 $\operatorname{minLen}_2(p) = 1$입니다. (3)의 (ii)의 왼쪽 부등식에 의해 아무리 길게 묶어도 글자 하나에 적어도 한 자리가 듭니다.
:::

:::counterexample[차가 꼭 1/n 인 분포: 1, 0]
확률이 $1, 0$이면 엔트로피는 $0$입니다. $p^n$도 한 기호열에 확률 $1$을 주고 $|A^n| = 2^n \ge 2$이므로 $\operatorname{minLen}_2(p^n) = 1$입니다. 글자 하나에 $\frac{1}{n}$자리가 들어, (3)의 (ii)의 오른쪽 등호가 모든 $n$에서 성립합니다.
:::

## 확인 질문

:::check[(1)의 네 배치 가운데 어느 것이 부호어 길이가 가장 고른가?]
평균은 모두 $\frac{11}{5}$입니다. $(2, 2, 2, 3, 3)$은 길이가 $2$와 $3$뿐이고, $(1, 2, 3, 4, 4)$는 $1$부터 $4$까지 흩어집니다. 평균만으로는 이 차이가 보이지 않습니다. 확률의 합이 $\frac{1}{5}$인 두 글자에만 긴 부호어를 주는 첫째 배치가 가장 고릅니다.
:::

:::check[글자가 하나뿐이면 (3)의 (ii)는 무엇을 말하는가?]
$|A| = 1$이면 $|A^n| = 1$이고 최적 접두 부호의 부호어는 $\varepsilon$이므로 $\operatorname{minLen}_d(p^n) = 0$입니다. $\operatorname{H}(p) = 0$이므로 왼쪽 등호가 모든 $n$에서 성립합니다. 글의 길이 $n$을 이미 알고 있으면 아무것도 적지 않아도 된다는 뜻입니다.
:::

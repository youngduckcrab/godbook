---
title: 해밍 한계
title_en: Hamming Bound
aliases: [구 채우기 한계, Hamming bound, sphere-packing bound]
kind: theorem
proof: full
field: information-theory
msc: ["94B65"]
level: undergrad
summary: 블록 부호 C 가 t 개 이하의 오류를 정정하면 부호어를 중심으로 하는 반지름 t 인 해밍 공들이 서로소이므로, 부호어의 개수와 반지름 t 인 해밍 공의 원소의 개수의 곱이 q^n 을 넘지 않는다. 등호는 정확히 모든 단어가 어떤 부호어의 해밍 공에 들어갈 때이다. 선형 부호이면 해밍 공의 원소의 개수가 q^{n−k} 를 넘지 않는다.
requires: [set, subset, set-operations, power-set, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, prime-power-divisors, finite-sums-in-a-ring, sum-over-a-finite-set, binomial-coefficient, counting-by-fibres, number-of-subsets-of-given-size, field, vector-space-over-a-field, number-of-elements-of-finite-vector-space, dimension-over-a-field, order-of-a-finite-field, hamming-distance, hamming-weight, block-code-and-minimum-distance, error-detecting-and-correcting-capability, linear-code, hamming-ball-size]
sources:
  - ref: judson-abstract-algebra
    loc: "8.3절 Parity-Check and Generator Matrices, Theorem 8.34 뒤의 두 문단, p.105–106; 8.6절 Exercise 23, p.112, 부록 B 의 8.6.23 힌트, p.325; Exercise 26(d), p.112–113; 8.2절 Example 8.16, p.98–99"
    checked: original
    note: "출처는 해밍 한계를 진술하지 않는다(책 전체에서 'Hamming bound', 'packing', 'sphere', 'ball' 을 찾았고 8장과 22장의 연습문제를 읽었다. 'packing' 과 'sphere' 는 참고문헌 제목에만 있다). Theorem 8.34 뒤의 문단은 행이 m 개인 canonical parity-check matrix 에 한 오류를 정정하도록 붙일 수 있는 열을 세어 '2^m − (1 + m) remaining columns for information' 이라고 적는다. 이것은 이진에서 한 오류를 정정하는 길이 n, 차원 n − m 인 선형 부호에 대한 부등식 n − m ≤ 2^m − (1 + m), 곧 1 + n ≤ 2^m 과 같은 꼴이고, 이 항목의 (3)에서 q = 2, t = 1 인 경우와 같은 부등식이다. 출처는 그 문단에서 열을 세어 얻고, 이 항목은 해밍 공을 세어 얻는다. Exercise 23 은 정보 자리가 20 개, 32 개인 한 오류 정정 부호에 필요한 검사 자리의 개수를 묻고, 그 힌트(부록 B, p.325)는 'For 20 information positions, at least 6 check bits are needed' 라고 적는다(이 항목의 (3)에 q = 2, t = 1, 차원 20, 검사 자리의 수 r = n − 20 을 넣으면 1 + 20 + r ≤ 2^r 이고, 이 부등식은 r = 5 에서 26 ≤ 32 로 성립한다), Exercise 26(d) 는 해밍 부호의 정보 비트의 개수를 검사 비트의 개수로 위아래에서 어림하라고 한다. 둘 다 같은 부등식을 쓰는 문제이다. 확인 질문 '$F = \\mathbb{Z}_2$, $n = 7$에서 $1$개 이하의 오류를 정정하는 블록 부호의 부호어는 많아야 몇 개인가?' 의 한계 16 은 Example 8.16(p.98–99)의 부호어 16 개, 최소 거리 3 인 길이 7 의 group code 가 이루는 수이다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.2절 Background, Theorem 1.1, p.3; 1.3.2절 Example 1.8, p.12; 1.7절 Exercises 의 (7)과 그 풀이, p.25–26"
    checked: original
    note: "출처의 Theorem 1.1 은 최소 거리가 d = 2e + 1 인 q진 부호 C 에 대하여 |C| · Σ_{i=0}^{e} C(n, i)(q − 1)^i ≤ q^n 을 진술하고 이것을 'sphere packing (or Hamming) Bound' 라 부른다. 이 항목의 (2)에서 d_min(C) = 2t + 1 인 경우와 같다. 출처는 앞 문단에서 반지름 e 인 구들이 서로소라는 것과 'Counting the number of codewords in a sphere' 라는 말로 근거를 대고, 본문에는 따로 증명을 적지 않는다. 1.7절 Exercises (7)이 'Give a proof for the Sphere Packing Bound' 를 연습문제로 두고, 그 풀이(26쪽)는 합이 반지름 e 인 구의 단어를 세고 서로 다른 부호어 둘레의 구들이 서로소이므로 |C| 와 합의 곱이 전체 단어의 수 q^n 을 넘지 않는다고 적는다. 이것이 이 항목의 (1)의 증명과 같은 발상이다. 별칭 '구 채우기 한계'는 이 이름을 옮긴 것이다. 출처는 바로 뒤에서 등호인 부호를 완전 부호라 부른다(이 항목의 (4)의 등호 조건과 같은 내용). Example 1.8(12쪽)의 이진 [7, 4, 3] Hamming code 는 부호어가 2⁴ = 16 개여서 확인 질문 '$F = \\mathbb{Z}_2$, $n = 7$에서 $1$개 이하의 오류를 정정하는 블록 부호의 부호어는 많아야 몇 개인가?' 의 한계 16 에 이르고, 출처는 그 부호를 'a perfect single-error-correcting code' 라 적는다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
유한체, 블록 부호, 부호어, $|C|$, 최소 거리 $d_{\min}(C)$는 [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 것이고, 해밍 거리 $d_{\mathrm{H}}$는 [[hamming-distance|해밍 거리]]의 것이며, "$t$개 이하의 오류를 정정한다"는 [[error-detecting-and-correcting-capability|오류 검출 능력과 정정 능력]]의 것이다. 선형 부호와 그 차원은 [[linear-code|선형 부호]]의 것이다. 해밍 공과 그 원소의 개수 $\sum_{i=0}^{t} C(n, i)(q - 1)^i$는 [[hamming-ball-size|해밍 공의 원소의 개수]]의 것이고, 정수의 거듭제곱 $q^n$은 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다.

아래에서 $F$는 유한체, $q = |F|$, $n$은 자연수, $t$는 $0$ 이상인 정수이고, $C$는 $F$ 위의 길이 $n$인 블록 부호이다.

1. (해밍 한계) $C$가 $t$개 이하의 오류를 정정하면
   $$
   |C| \cdot \sum_{i=0}^{t} C(n, i)(q - 1)^i \le q^n
   $$
   이다.
2. (최소 거리로 쓴 꼴) $|C| \ge 2$이고 $d_{\min}(C) \ge 2t + 1$이면 (1)의 부등식이 성립한다.
3. (선형 부호) $C$가 차원이 $k$인 선형 부호이고 $t$개 이하의 오류를 정정하면
   $$
   q^k \cdot \sum_{i=0}^{t} C(n, i)(q - 1)^i \le q^n
   $$
   이고, 같은 말로 $\sum_{i=0}^{t} C(n, i)(q - 1)^i \le q^{n-k}$이다. 특히 $t = 1$이면 $1 + n(q - 1) \le q^{n-k}$이다.
4. (등호) $C$가 $t$개 이하의 오류를 정정한다고 하자. (1)에서 등호가 성립하는 것은 정확히 모든 $y \in F^n$에 대하여 $d_{\mathrm{H}}(c, y) \le t$인 부호어 $c$가 있을 때이다. 이때 그런 부호어 $c$는 $y$마다 하나뿐이다.
:::

:::english
Finite fields, block codes, codewords, $|C|$ and $d_{\min}(C)$ are as in the entry on block codes and minimum distance; "corrects $t$ or fewer errors" is as in the entry on error-detecting and error-correcting capability; linear codes and their dimension are as in the entry on linear codes; Hamming balls and their size $\sum_{i=0}^{t} C(n, i)(q - 1)^i$ are as in the entry on the size of a Hamming ball.

Below $F$ is a finite field, $q = |F|$, $n$ a natural number, $t \ge 0$ an integer and $C$ a block code of length $n$ over $F$.

1. (Hamming bound) If $C$ corrects $t$ or fewer errors, then $|C| \cdot \sum_{i=0}^{t} C(n, i)(q - 1)^i \le q^n$.
2. (In terms of minimum distance) If $|C| \ge 2$ and $d_{\min}(C) \ge 2t + 1$, the inequality of (1) holds.
3. (Linear codes) If $C$ is a linear code of dimension $k$ correcting $t$ or fewer errors, then $q^k \cdot \sum_{i=0}^{t} C(n, i)(q - 1)^i \le q^n$, equivalently $\sum_{i=0}^{t} C(n, i)(q - 1)^i \le q^{n-k}$. In particular for $t = 1$, $1 + n(q - 1) \le q^{n-k}$.
4. (Equality) Suppose $C$ corrects $t$ or fewer errors. Equality holds in (1) exactly when for every $y \in F^n$ there is a codeword $c$ with $d_{\mathrm{H}}(c, y) \le t$; such a codeword is then unique for each $y$.
:::

## 직관

블록 부호가 $t$개 이하의 오류를 정정한다는 것은 부호어마다 반지름이 $t$인 해밍 공을 그렸을 때 그 공들이 서로 겹치지 않는다는 말입니다. 공 하나에는 단어가 $\sum_{i=0}^{t} C(n, i)(q - 1)^i$개 들어 있고, 공들이 모두 $F^n$ 안에 겹치지 않게 놓이므로 공의 개수, 곧 부호어의 개수에 공 하나의 크기를 곱한 것이 $q^n$을 넘을 수 없습니다. 상자에 같은 크기의 공을 겹치지 않게 채워 넣는 그림이어서 "구 채우기 한계"라고도 부릅니다.

해밍 한계는 부호어를 많이 갖는 것과 오류를 많이 정정하는 것이 서로 다툰다는 것을 수로 보여 줍니다. 길이 $n$과 정정할 오류의 개수 $t$를 정하면 부호어의 개수에 위 끝이 생깁니다. 다만 이것은 필요조건일 뿐이어서, 부등식을 만족하는 개수의 부호어를 갖는 블록 부호가 늘 있는 것은 아닙니다.

등호가 성립하면 공들이 $F^n$을 빈틈없이 덮습니다. 그러면 받은 단어가 무엇이든 거리 $t$ 안에 부호어가 꼭 하나 있어서, 가장 가까운 부호어로 되돌리는 복호가 늘 하나의 답을 냅니다.

## 증명

:::idea
부호어마다 반지름이 $t$인 해밍 공을 대응시키면, 정정의 정의에 의해 서로 다른 부호어의 공은 서로소이다. 서로소인 유한 개의 집합의 합집합을 세고, 그 합집합이 $F^n$의 부분집합이라는 것을 쓴다.
:::

:::proof
정수의 계산과 부등식은 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L1), [[prime-number]]의 (Z1), (Z3)으로 다룬다. 증명 안에서 $m = \sum_{i=0}^{t} C(n, i)(q - 1)^i$로 두고, $c \in F^n$에 대하여 중심이 $c$이고 반지름이 $t$인 해밍 공을 $B_c$로 쓴다. [[hamming-ball-size|해밍 공의 원소의 개수]]의 (2)에 의해 $B_c$는 원소를 $m$개 갖는 유한집합이다.

**(1)과 (4)의 증명.** $C$가 $t$개 이하의 오류를 정정한다고 하자. [[block-code-and-minimum-distance|블록 부호와 최소 거리]]의 (1)에 의해 $C$는 유한집합이다. $c \in C$에 $B_c \in \mathscr{P}(F^n)$을 대응시키는 함수를 $B : C \to \mathscr{P}(F^n)$로 두고,
$$
\begin{aligned}
U = \{y \in F^n : {}&y \in B_c\text{인 } c \in C \\
&\text{가 있다}\}
\end{aligned}
$$
로 둔다. [[error-detecting-and-correcting-capability|오류 검출 능력과 정정 능력]]의 정정의 정의를 서로소로 적은 꼴에 의해 $c, c' \in C$이고 $c \ne c'$이면 $B_c \cap B_{c'} = \emptyset$이다. 모든 $B_c$가 원소를 $m$개 가지므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (4)에 의해 $U$는 유한집합이고
$$
|U| = |C| \cdot m
$$
이다. $U \subseteq F^n$이고 [[number-of-elements-of-finite-vector-space|유한 벡터공간의 원소의 개수]]의 (2)에 의해 $F^n$은 원소가 $q^n$개이므로, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $|C| \cdot m = |U| \le q^n$이다. 이것이 (1)이다.

(4): $U = F^n$이면 $|U| = q^n$이다. 거꾸로 $|U| = q^n$이면 유한집합의 부분집합의 (2)에 의해 $U = F^n$이다. 따라서 (1)에서 등호가 성립하는 것은 정확히 $U = F^n$일 때이고, $U$의 정의에 의해 이것은 정확히 모든 $y \in F^n$에 대하여 $y \in B_c$, 곧 $d_{\mathrm{H}}(c, y) \le t$인 $c \in C$가 있을 때이다. 그런 $c$가 하나뿐이라는 것은 정정의 정의 그대로이다.

**(2)의 증명.** 오류 검출 능력과 정정 능력의 (4)에 의해 $C$는 $t$개 이하의 오류를 정정하므로 (1)에서 나온다.

**(3)의 증명.** [[linear-code|선형 부호]]의 (1)의 (iii)에 의해 $|C| = q^k$이므로 첫 부등식은 (1)이다. 선형 부호의 (1)의 (ii)에 의해 $0 \le k \le n$이므로 $n - k \ge 0$이고, [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (1)의 (ii)에 의해 $q^n = q^k \cdot q^{n-k}$이다. 같은 항목의 (1)의 (iv)에 의해 $q^k$는 자연수이므로 $q^k > 0$이다.

$m \le q^{n-k}$이면 (Z3)에 의해 $q^k m \le q^k q^{n-k} = q^n$이다. 거꾸로 $q^k m \le q^n$인데 $q^{n-k} < m$이라고 하자. (Z1)에 의해 $q^{n-k} + 1 \le m$이고, (Z3)에 의해
$$
q^n + q^k = q^k(q^{n-k} + 1) \le q^k m \le q^n
$$
이므로 (Z7)에 의해 $q^k \le 0$이 되어 $q^k > 0$과 어긋난다((L1)). 따라서 두 부등식은 같은 말이다. $t = 1$이면 해밍 공의 원소의 개수의 (4)에 의해 $m = 1 + n(q - 1)$이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$($p$는 소수)의 원소 $[0], [1], \dots, [p-1]$을 $0, 1, \dots, p - 1$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[길이 6인 이진 블록 부호의 부호어는 9개 이하이다]
$F = \mathbb{Z}_2$, $n = 6$에서 최소 거리가 $3$ 이상인 블록 부호 $C$를 생각합시다. $|C| \ge 2$이면 (2)를 $t = 1$에 써서, 반지름이 $1$인 해밍 공의 원소가 $1 + 6 = 7$개이므로 $7|C| \le 64$입니다. $7 \cdot 10 = 70 > 64$이므로 $|C| \le 9$입니다. 곧 길이 $6$인 이진 블록 부호로서 부호어가 $10$개 이상이고 최소 거리가 $3$ 이상인 것은 없습니다.
:::

:::example[원소가 셋인 체 위에서 한 오류를 정정하는 선형 부호의 차원]
$F = \mathbb{Z}_3$이고 $C$가 길이 $13$, 차원 $k$인 선형 부호로서 $1$개 이하의 오류를 정정한다고 합시다. (3)에 의해 $1 + 13 \cdot 2 = 27 = 3^3 \le 3^{13-k}$이어야 합니다. $k \ge 11$이면 $13 - k \le 2$이므로 $3^{13-k} \le 9 < 27$이 되어 어긋납니다. 따라서 $k \le 10$입니다. $k = 10$이면 등호 $3^{10} \cdot 27 = 3^{13}$이 성립합니다.
:::

:::counterexample[해밍 한계를 만족해도 그런 블록 부호가 없을 수 있다]
$F = \mathbb{Z}_2$, $n = 4$, $t = 1$이면 반지름이 $1$인 해밍 공의 원소가 $5$개이고 $5 \cdot 3 = 15 \le 16$이므로, (2)는 부호어가 $3$개이고 최소 거리가 $3$ 이상인 블록 부호를 막지 않습니다. 그러나 그런 블록 부호는 없습니다. 부호어 $c_1, c_2, c_3$의 서로 다른 둘 사이의 거리가 모두 $3$ 이상이라 하고, $c_1$을 빼는 평행이동([[hamming-weight|해밍 무게]]의 (4)의 (i))으로 $c_1 = 0000$이라 해도 됩니다. 그러면 $c_2$, $c_3$의 해밍 무게는 $3$ 이상이어서 각각 $1111$과의 거리가 $1$ 이하이고, 삼각부등식에 의해 $d_{\mathrm{H}}(c_2, c_3) \le 2$가 되어 어긋납니다. 해밍 한계는 블록 부호가 있기 위한 필요조건일 뿐입니다.
:::

## 확인 질문

:::check[$F = \mathbb{Z}_2$, $n = 7$에서 $1$개 이하의 오류를 정정하는 블록 부호의 부호어는 많아야 몇 개인가?]
반지름이 $1$인 해밍 공의 원소가 $1 + 7 = 8$개이므로 (1)에 의해 $8|C| \le 128$이고, $|C| \le 16$입니다.
:::

:::check[$t = 0$이면 해밍 한계는 무엇을 말하는가?]
반지름이 $0$인 해밍 공은 원소가 $1$개이므로 (1)은 $|C| \le q^n$이 됩니다. 이것은 $C \subseteq F^n$이라는 것에서 바로 나오는 사실이고, 모든 블록 부호가 $0$개 이하의 오류를 정정한다는 것과 맞습니다.
:::

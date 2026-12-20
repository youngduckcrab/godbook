---
title: 부호의 한계의 예
title_en: Examples for the Bounds on Codes
aliases: [해밍 한계와 싱글턴 한계의 예, 완전 부호의 예, MDS 부호의 예, examples of perfect codes, examples of MDS codes]
kind: proposition
proof: full
field: information-theory
msc: ["94B65"]
level: undergrad
summary: 홀수 길이의 이진 반복 부호는 완전 부호이고, 원소가 셋 이상인 체 위의 길이 2 이상인 반복 부호는 MDS 부호이지만 완전 부호가 아니다. 합이 0 인 부호는 MDS 부호이지만 완전 부호가 아니고, 길이 5 인 한 이진 선형 부호는 둘 다 아니며, 원소가 셋인 체 위의 길이 4 인 한 선형 부호는 둘 다이다. 해밍 한계와 싱글턴 한계 가운데 어느 것이 더 강한지는 경우에 따라 다르다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, image-of-finite-set, prime-number, well-ordering-principle, even-and-odd, prime-power-divisors, ring-examples, integral-domain, field, integers-modulo-n, finite-integral-domain-is-a-field, finite-sums-in-a-ring, sum-over-a-finite-set, binomial-coefficient, counting-by-fibres, number-of-functions, number-of-subsets-of-given-size, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, rank-nullity-over-a-field, number-of-elements-of-finite-vector-space, order-of-a-finite-field, hamming-distance, hamming-weight, block-code-and-minimum-distance, error-detecting-and-correcting-capability, block-code-examples, linear-code, minimum-distance-of-linear-code, standard-bilinear-form-on-fn, dual-code, linear-code-examples, hamming-ball-size, hamming-bound, perfect-code, singleton-bound, mds-code]
sources:
  - ref: judson-abstract-algebra
    loc: "8.1절 Example 8.4 와 Table 8.5, p.94; Block Codes 소절, Table 8.12, p.97; Example 8.14 와 Table 8.15, p.98"
    checked: original
    note: "Table 8.5 는 반복 부호 {000, 111} 에서 길이 3 인 이진 단어 여덟 개가 두 부호어 가운데 꼭 하나와 거리가 1 이하라는 것을 보이고, 이것은 (1)의 (i)에서 t = 1 인 경우이다. Table 8.12 는 첫 세 비트가 정보이고 넷째 비트가 짝수 패리티 검사 비트인 4비트 부호어 여덟 개의 거리를 적어 최소 거리가 2 라고 하며, 이 부호는 (2)의 U_n 에서 F = ℤ₂, n = 4 인 경우이다. Example 8.14 의 블록 부호 {00000, 00111, 11100, 11011} 과 그 거리표 Table 8.15 가 (3)의 선형 부호와 같다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.2절 Background, Theorem 1.1 과 그 뒤 문단, p.3; 1.3.2절 Example 1.8, p.12"
    checked: original
    note: "출처의 구 채우기 한계와 그 등호로 정한 완전 부호(p.3)가 (1)–(4)에서 쓰는 판정과 같은 꼴이다. Example 1.8(12쪽)의 이진 [7, 4, 3] Hamming code 는 부호어가 2⁴ = 16 개여서 (5)의 (i)의 해밍 한계 |C| ≤ 16 에 이르고, 출처는 그 부호를 'a perfect single-error-correcting code' 라 적는다."
  - ref: borges-rifa-zinoviev-mds-completely-regular
    loc: "2.2 Properties of completely regular and Hamming codes, p.8; 3. Trivial MDS codes 와 Example 14, p.10; 4.3 MDS codes with length n ≤ q ≤ 5, Theorem 23 (iv) 와 그 증명, p.15–16"
    checked: original
    note: "출처 10쪽은 반복 부호 [n, 1, n]_q 를 MDS 부호로 들고, q = 2 이면 packing radius e = ⌊(n − 1)/2⌋ 와 covering radius ρ = ⌊n/2⌋ 를 비교해 'CR is a perfect code if n is odd' 이고 n 이 짝수이면 그렇지 않다(quasi-perfect)고 적는다. 이것은 (1)의 (i), (ii), (iv)와 같은 결론이다. 같은 쪽은 q > 2, n > 2 이면 covering radius 가 ρ = n − ⌈n/q⌉ 이라고 적고(4번 문헌의 Thm. 1 을 가리킨다), 이것을 packing radius ⌊(n − 1)/2⌋ 와 견주면 (1)의 (iii)에서 n ≥ 3 인 경우와 같은 결론이 나온다. Example 14 는 원소가 셋인 체 위의 길이 4 인 반복 부호 {0000, 1111, 2222} 를 다루는데, 반례 '원소가 셋인 체 위의 길이 3인 반복 부호' 와 같은 체 위의 반복 부호이다. 같은 쪽은 쌍대 부호 [n, n − 1, 2]_q 를 드는데 이것이 (2)의 U_n 과 같은 매개변수이다. 8쪽의 'The only self-dual perfect code is the ternary Hamming [4, 2, 3]_3 code' 와 해밍 부호가 m = 2 일 때 MDS 라는 문장이 (4)와 같은 대상이다. Theorem 23 (iv)(15–16쪽)의 [4, 2, 3]_5 부호는 부호어가 5² = 25 개여서 (5)의 (ii)의 싱글턴 한계 |C| ≤ 25 에 이른다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
반복 부호 $R_n$과 합이 $0$인 부호 $U_n$은 [[block-code-examples|블록 부호의 예]]의 (2), (3)의 것이고, 선형 부호와 그 차원은 [[linear-code|선형 부호]]의 것이다. 해밍 공의 원소의 개수, 해밍 한계, 완전 부호, 싱글턴 한계, MDS 부호는 [[hamming-ball-size|해밍 공의 원소의 개수]], [[hamming-bound|해밍 한계]], [[perfect-code|완전 부호]], [[singleton-bound|싱글턴 한계]], [[mds-code|MDS 부호]]의 것이다. 아래 (3)에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로 쓴다.

아래에서 $F$는 유한체, $q = |F|$, $n$은 자연수이다.

1. (반복 부호)
   - (i) $F = \mathbb{Z}_2$이고 $t$가 $0$ 이상인 정수이며 $n = 2t + 1$이면, $R_n$은 $t$개 이하의 오류를 정정하는 완전 부호이다. 따라서 $(\mathbb{Z}, +)$에서
     $$
     2 \cdot \sum_{i=0}^{t} C(2t + 1, i) = 2^{2t + 1}
     $$
     이다.
   - (ii) $n$이 짝수이면 $R_n$은 완전 부호가 아니다.
   - (iii) $q \ge 3$이고 $n \ge 2$이면 $R_n$은 완전 부호가 아니다.
   - (iv) $R_n$은 MDS 부호이다. 따라서 $q \ge 3$이고 $n \ge 2$이면 $R_n$은 MDS 부호이지만 완전 부호가 아니다.
2. (합이 $0$인 부호) $n \ge 2$이면 $U_n$은 MDS 부호이지만 완전 부호가 아니다.
3. (둘 다 아닌 선형 부호) $F = \mathbb{Z}_2$이고 $C = \{00000, 00111, 11100, 11011\}$이면 $C$는 차원이 $2$이고 최소 거리가 $3$인 선형 부호이다. $C$는 $1$개 이하의 오류를 정정하지만 완전 부호가 아니고($4 \cdot 6 = 24 < 2^5$), MDS 부호도 아니다($3 < 5 - 2 + 1$).
4. (둘 다인 선형 부호) $F = \mathbb{Z}_3$이고 $C$가 [[linear-code-examples|선형 부호의 예]]의 (3)의 선형 부호이면, $C$는 $1$개 이하의 오류를 정정하는 완전 부호이고 MDS 부호이다.
5. (두 한계의 비교) $C$가 $F$ 위의 길이 $n$인 블록 부호이고 $|C| \ge 2$라 하자.
   - (i) $F = \mathbb{Z}_2$, $n = 7$이고 $d_{\min}(C) = 3$이면, 해밍 한계에 의해 $|C| \le 16$이고 싱글턴 한계에 의해 $|C| \le 32$이다.
   - (ii) $F = \mathbb{Z}_5$, $n = 4$이고 $d_{\min}(C) = 3$이면, 해밍 한계에 의해 $|C| \le 36$이고 싱글턴 한계에 의해 $|C| \le 25$이다.
:::

:::english
$R_n$ and $U_n$ are the repetition code and the zero-sum code of the entry on examples of block codes; the size of a Hamming ball, the Hamming bound, perfect codes, the Singleton bound and MDS codes are as in their entries. Below $F$ is a finite field, $q = |F|$ and $n$ a natural number.

1. (Repetition codes) (i) If $F = \mathbb{Z}_2$, $t \ge 0$ and $n = 2t + 1$, then $R_n$ is a perfect code correcting $t$ errors; hence $2 \sum_{i=0}^{t} C(2t + 1, i) = 2^{2t+1}$. (ii) If $n$ is even, $R_n$ is not a perfect code. (iii) If $q \ge 3$ and $n \ge 2$, $R_n$ is not a perfect code. (iv) $R_n$ is an MDS code; so for $q \ge 3$ and $n \ge 2$ it is MDS but not perfect.
2. (Zero-sum codes) For $n \ge 2$, $U_n$ is an MDS code but not a perfect code.
3. (A linear code that is neither) For $F = \mathbb{Z}_2$, $C = \{00000, 00111, 11100, 11011\}$ is a linear code of dimension $2$ and minimum distance $3$; it corrects one error but is neither perfect ($4 \cdot 6 = 24 < 2^5$) nor MDS ($3 < 5 - 2 + 1$).
4. (A linear code that is both) For $F = \mathbb{Z}_3$, the linear code of item (3) of the entry on examples of linear codes is a perfect code correcting one error and an MDS code.
5. (Comparing the two bounds) Let $C$ be a block code of length $n$ over $F$ with $|C| \ge 2$. (i) If $F = \mathbb{Z}_2$, $n = 7$ and $d_{\min}(C) = 3$, the Hamming bound gives $|C| \le 16$ and the Singleton bound $|C| \le 32$. (ii) If $F = \mathbb{Z}_5$, $n = 4$ and $d_{\min}(C) = 3$, the Hamming bound gives $|C| \le 36$ and the Singleton bound $|C| \le 25$.
:::

## 직관

해밍 한계의 등호인 완전 부호와 싱글턴 한계의 등호인 MDS 부호는 서로 다른 조건입니다. 반복 부호는 서로 다른 두 부호어의 거리가 길이와 같아서 늘 MDS 부호이지만, 길이가 $2$ 이상이면 완전 부호가 되는 것은 이진이고 길이가 홀수일 때뿐입니다(길이가 $1$이면 $R_1 = F^1$이어서 $0$개 이하의 오류를 정정하는 완전 부호입니다). 길이가 홀수인 이진 단어는 $0$의 개수와 $1$의 개수 가운데 하나가 반을 넘으므로 그 값의 부호어에서 거리가 반보다 작지만, 값이 셋 이상이면 어느 값도 반을 넘지 않는 단어가 생겨 그 단어는 어느 부호어에서도 거리가 $t$보다 큽니다.

(3)과 (4)는 두 한계가 함께 등호가 아닐 수도, 함께 등호일 수도 있다는 것을 보입니다. (4)의 선형 부호는 길이 $4$, 부호어 $9$개, 최소 거리 $3$으로 두 한계에 모두 닿습니다.

(5)는 두 한계 가운데 어느 것이 더 강한지가 경우마다 다르다는 것입니다. 최소 거리가 $3$이면 해밍 한계는 $q^n$을 $1 + n(q - 1)$로 나눈 값을, 싱글턴 한계는 $q^n$을 $q^2$로 나눈 값을 위 끝으로 줍니다. 길이에 비해 체가 작아 $1 + n(q - 1)$이 $q^2$보다 크면 해밍 한계가 강하고($q = 2$, $n = 7$에서 $8 > 4$), 체가 커서 $1 + n(q - 1)$이 $q^2$보다 작으면 싱글턴 한계가 강합니다($q = 5$, $n = 4$에서 $17 < 25$). (5)의 (ii)의 $25$는 [[mds-code|MDS 부호]]의 예시의 선형 부호가 실제로 닿는 값입니다.

## 증명

:::idea
반복 부호의 완전성은 해밍 한계의 등호 조건(모든 단어가 어떤 부호어의 해밍 공에 든다)으로 보이고, 완전 부호가 아니라는 것은 완전 부호의 최소 거리가 $2t + 1$이라는 것과, 어느 부호어에서도 멀리 있는 단어를 직접 만들어 보인다. 나머지는 각 항목의 판정에 수를 넣는 계산이다.
:::

:::proof
정수의 계산과 부등식은 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L1), [[prime-number]]의 (Z1), (Z3)으로 다룬다. $N = \{1, \dots, n\}$이고, $a \in F$에 대하여 모든 좌표가 $a$인 단어를 $\bar{a}$로 쓴다. [[block-code-examples|블록 부호의 예]]의 (2)의 (i)에 의해 $R_n = \{\bar{a} : a \in F\}$이고 $|R_n| = q \ge 2$이며, 같은 항목의 (2)의 (ii)에 의해 $d_{\min}(R_n) = n$이다.

**(1)의 (i)의 증명.** 블록 부호의 예의 (2)의 (iii)에 의해 $2t + 1 \le n$이므로 $R_n$은 $t$개 이하의 오류를 정정한다. $y \in F^n$이라 하자. $\mathbb{Z}_2$의 원소는 $0$과 $1$뿐이므로 $D(y, \bar{0}) = \{i : y_i = 1\}$과 $D(y, \bar{1}) = \{i : y_i = 0\}$은 서로소이고 합집합이 $N$이다([[hamming-distance|해밍 거리]]의 $D$). [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $d_{\mathrm{H}}(y, \bar{0}) + d_{\mathrm{H}}(y, \bar{1}) = 2t + 1$이다. 두 거리가 모두 $t + 1$ 이상이면 합이 $2t + 2$ 이상이 되어 어긋나므로, 둘 가운데 하나는 $t$ 이하이다. [[hamming-bound|해밍 한계]]의 (4)에 의해 해밍 한계의 등호가 성립하므로 $R_n$은 $t$개 이하의 오류를 정정하는 완전 부호이다. $|R_n| = 2$, $q - 1 = 1$이고 $1^i = 1$([[prime-power-divisors|소수의 거듭제곱인 약수]]의 (1)의 (iv))이므로 완전 부호의 정의의 등식이 둘째 문장의 등식이다.

**(1)의 (ii)의 증명.** $R_n$이 $t$개 이하의 오류를 정정하는 완전 부호이면 [[perfect-code|완전 부호]]의 (4)의 (i)에 의해 $n = 2t + 1$이 홀수이다. [[even-and-odd]]에서 받아들인 사실에 의해 짝수인 $n$은 홀수가 아니다.

**(1)의 (iii)의 증명.** $R_n$이 $t$개 이하의 오류를 정정하는 완전 부호라고 하고 어긋남을 이끌자. 완전 부호의 (4)의 (i)에 의해 $n = 2t + 1$이고, $n \ge 2$이므로 $t \ge 1$이다. $q \ge 3$이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $F - \{0, 1\}$은 공집합이 아니고, 그 원소 $\beta$를 잡는다. $y \in F^n$을
$$
y_i = \begin{cases} 0 & (1 \le i \le t), \\ 1 & (t + 1 \le i \le 2t), \\ \beta & (i = 2t + 1) \end{cases}
$$
로 둔다. $a \in F$이면 $D(y, \bar{a})$는 $a = 0$일 때 $\{t + 1, \dots, 2t + 1\}$을, $a = 1$일 때 $\{1, \dots, t\} \cup \{2t + 1\}$을, $a \ne 0, 1$일 때 $\{1, \dots, 2t\}$를 품는다. 이 세 집합은 원소가 차례로 $t + 1$, $t + 1$, $2t$개이고 $t \ge 1$이므로 모두 $t + 1$ 이상이다. [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 모든 $a \in F$에서 $d_{\mathrm{H}}(y, \bar{a}) \ge t + 1 > t$이므로, $y$에서 거리 $t$ 안에 부호어가 없다. 이것은 완전 부호의 (1)과 어긋난다.

**(1)의 (iv)의 증명.** [[mds-code|MDS 부호]]의 (3)의 (ii)이다.

**(2)의 증명.** MDS 부호의 (3)의 (iii)에 의해 $U_n$은 MDS 부호이다. 블록 부호의 예의 (3)에 의해 $|U_n| = q^{n-1} \ge 2$이고 $d_{\min}(U_n) = 2$는 짝수이므로, 완전 부호의 (4)의 (iii)에 의해 $U_n$은 완전 부호가 아니다.

**(3)의 증명.** $C$는 $00000$을 품고, $00111 + 11100 = 11011$, $00111 + 11011 = 11100$, $11100 + 11011 = 00111$이며 $\mathbb{Z}_2^5$에서 $x + x = 0$이므로 덧셈에 닫혀 있다. [[linear-code|선형 부호]]의 (5)에 의해 $C$는 선형 부호이다. 선형 부호의 (1)의 (iii)에 의해 $2^k = |C| = 4 = 2^2$이고, 소수의 거듭제곱인 약수의 (2)에 의해 $k = 2$이다. $0$이 아닌 부호어의 해밍 무게는 $3, 3, 4$이므로 [[minimum-distance-of-linear-code|선형 부호의 최소 거리]]의 (1)에 의해 $d_{\min}(C) = 3$이고, [[error-detecting-and-correcting-capability|오류 검출 능력과 정정 능력]]의 (4)에 의해 $C$는 $1$개 이하의 오류를 정정한다. [[hamming-ball-size|해밍 공의 원소의 개수]]의 (4)에 의해 반지름이 $1$인 해밍 공의 원소는 $1 + 5 = 6$개이고 $6 \ne 8 = 2^{5-2}$이므로 완전 부호의 (5)에 의해 $C$는 $1$개 이하의 오류를 정정하는 완전 부호가 아니다. $d_{\min}(C) = 3 \ne 1$이므로 완전 부호의 (4)의 (iii)에 의해 다른 $t$에서도 완전 부호가 아니다. 또 $3 < 4 = 5 - 2 + 1$이므로 MDS 부호가 아니다.

**(4)의 증명.** [[linear-code-examples|선형 부호의 예]]의 (3)의 (i), (ii)에 의해 $C$는 차원이 $2$이고 $d_{\min}(C) = 3$이며 $1$개 이하의 오류를 정정한다. 해밍 공의 원소의 개수의 (4)에 의해 $1 + 4 \cdot 2 = 9 = 3^{4-2}$이므로 완전 부호의 (5)에 의해 $C$는 $1$개 이하의 오류를 정정하는 완전 부호이다. $3 = 4 - 2 + 1$이므로 MDS 부호이다.

**(5)의 증명.** 두 경우 모두 $d_{\min}(C) = 3 = 2 \cdot 1 + 1$이므로 해밍 한계의 (2)를 $t = 1$에 쓰고, 해밍 공의 원소의 개수의 (4)로 $1 + n(q - 1)$을 계산한다. [[singleton-bound|싱글턴 한계]]의 (1)의 (ii)는 $|C| \le q^{n - 3 + 1}$이다.
- (i): $8|C| \le 2^7 = 128 = 8 \cdot 16$이므로 $|C| \le 16$이다(그렇지 않으면 $|C| \ge 17$이고 (Z3)에 의해 $8|C| \ge 136$이다). 싱글턴 한계는 $|C| \le 2^5 = 32$이다.
- (ii): $17|C| \le 5^4 = 625$이다. $|C| \ge 37$이면 $17|C| \ge 629 > 625$이므로 $|C| \le 36$이다. 싱글턴 한계는 $|C| \le 5^2 = 25$이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소를 $0, 1, \dots, p - 1$로 줄여 쓰고, 단어 $(a_1, \dots, a_n)$을 $a_1 a_2 \cdots a_n$으로도 씁니다.

:::example[길이 5인 이진 반복 부호]
$F = \mathbb{Z}_2$, $n = 5 = 2 \cdot 2 + 1$이면 (1)의 (i)에 의해 $R_5 = \{00000, 11111\}$은 $2$개 이하의 오류를 정정하는 완전 부호입니다. 반지름이 $2$인 해밍 공의 원소는 $1 + 5 + 10 = 16$개이고 $2 \cdot 16 = 32 = 2^5$입니다. 예컨대 $01101$은 $1$이 셋이어서 $11111$에서 거리가 $2$, $00000$에서 거리가 $3$입니다.
:::

:::counterexample[원소가 셋인 체 위의 길이 3인 반복 부호]
$F = \mathbb{Z}_3$, $n = 3$이면 $R_3 = \{000, 111, 222\}$는 최소 거리가 $3$이어서 $1$개 이하의 오류를 정정하고, 차원이 $1$이며 $3 = 3 - 1 + 1$이어서 MDS 부호입니다. 그러나 반지름이 $1$인 해밍 공의 원소가 $1 + 3 \cdot 2 = 7$개이고 $3 \cdot 7 = 21 < 27$이므로 완전 부호가 아닙니다. (1)의 (iii)의 증명에서 만든 단어는 $t = 1$에서 $012$이고, 세 부호어에서 모두 거리가 $2$입니다.
:::

## 확인 질문

:::check[$F = \mathbb{Z}_2$, $n = 7$이면 $R_7$은 몇 개 이하의 오류를 정정하는 완전 부호인가?]
$7 = 2 \cdot 3 + 1$이므로 (1)의 (i)에 의해 $3$개 이하입니다. 반지름이 $3$인 해밍 공의 원소는 $1 + 7 + 21 + 35 = 64$개이고 $2 \cdot 64 = 128 = 2^7$입니다.
:::

:::check[$F = \mathbb{Z}_2$, $n = 3$일 때 $U_3$은 싱글턴 한계와 해밍 한계에서 각각 등호인가?]
$U_3 = \{000, 011, 101, 110\}$은 차원이 $2$이고 최소 거리가 $2 = 3 - 2 + 1$이어서 싱글턴 한계에서 등호입니다(MDS 부호). 최소 거리가 짝수이므로 완전 부호가 아니고, $1$개 이하의 오류도 정정하지 못하므로 해밍 한계는 $t = 0$에서만 쓸 수 있으며 그때 $4 \cdot 1 < 8$이어서 등호가 아닙니다.
:::

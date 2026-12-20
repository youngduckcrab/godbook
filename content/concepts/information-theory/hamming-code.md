---
title: 해밍 부호
title_en: Hamming Code
aliases: [해밍 행렬, 이진 해밍 부호, q진 해밍 부호, 선두 자리, 선두 성분, Hamming code, Hamming matrix, binary Hamming code, q-ary Hamming code]
kind: definition
field: information-theory
msc: ["94B05"]
level: undergrad
summary: 유한체 F 와 m ≥ 2 에 대하여, 처음으로 0 이 아닌 성분이 1 인 Fᵐ 의 원소를 모두 한 번씩 열로 갖는 행렬을 해밍 행렬이라 하고, 그 핵을 해밍 부호라 한다. 그런 원소는 (q − 1)n = qᵐ − 1 을 만족하는 n 개이며, 따라서 해밍 부호의 길이 n 이 m 을 정한다. 0 이 아닌 Fᵐ 의 원소는 모두 해밍 행렬의 한 열의 0 이 아닌 스칼라배로 꼭 한 가지로 쓰인다. 이진의 경우 l 번째 열을 l 의 m 자리 이진 표기로 잡은 행렬도 해밍 행렬이다.
requires: [set, subset, set-operations, function, function-composition, inverse-function, injective-surjective-bijective, bijective-iff-inverse-is-a-function, composition-preserves-injectivity-and-surjectivity, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, prime-number, well-ordering-principle, mathematical-induction, division-theorem, prime-power-divisors, ring, field, integers-modulo-n, finite-integral-domain-is-a-field, finite-sums-in-a-ring, counting-by-fibres, vector-space-over-a-field, number-of-elements-of-finite-vector-space, matrix-over-a-ring, matrices-and-linear-maps-over-a-field, linear-code, linear-code-examples, parity-check-matrix]
sources:
  - ref: judson-abstract-algebra
    loc: "8.6절 Exercises 의 Exercise 26 (a)–(d), p.112–113; 8.3절 Parity-Check and Generator Matrices 의 Theorem 8.34 뒤 문단, p.105–106; 8.6절 Exercise 7 (d), p.110; 4.3절 The Method of Repeated Squares, p.54; 8.1절 Error-Detecting and Correcting Codes 의 각주 7, p.93; 22.2절 Polynomial Codes 의 Example 22.19, p.285"
    checked: original
    note: "출처 Exercise 26 은 ℤ₂ 위의 m × n 행렬로서 i 번째 열이 'the number i written in binary with m bits' 인 것의 null space 를 'Hamming code' 라 부른다. 출처의 해밍 부호는 이진뿐이고 n 이 2^m − 1 보다 작아도 되며, (d)는 check bit 가 k 개일 때 information bit 가 가장 많은 것을 'perfect', 더 적은 것을 'shortened' 라 부른다. 이 항목은 열이 𝓛_m(F) 의 원소를 모두 한 번씩 갖는 행렬만 해밍 행렬이라 하므로, 출처의 행렬 가운데 n = 2^m − 1 인 것(출처의 'perfect')은 이 항목의 해밍 행렬이고 n < 2^m − 1 인 것(출처의 'shortened')은 해밍 행렬이 아니다(반례 '열 하나가 빠진 3 × 6 이진 행렬'). 거꾸로 이 항목은 열의 순서를 정하지 않으므로, 열을 이진 표기 순서가 아닌 순서로 늘어놓은 행렬도 해밍 행렬이다. 출처의 'perfect' 는 해밍 부호 안에서 길이를 견주는 이름이고, 해밍 한계의 등호로 정한 완전 부호와 다른 뜻이다. 이 항목의 (4)의 행렬 B_m 은 출처 Exercise 26 의 행렬에서 n = 2^m − 1 로 둔 것이고, 첫째 행이 가장 높은 자리라는 것은 (a)의 3 × 6 행렬의 첫째 열이 위에서부터 0, 0, 1 인 것으로 읽었다. 출처 (a)는 이 null space 를 행렬이 'generates' 한다고 적는다. 4.3절 The Method of Repeated Squares(p.54)는 모든 수가 서로 다른 2 의 거듭제곱의 합으로 쓰인다는 것을 'This is just the binary representation of a' 라고 적고 증명 없이 쓴다. 이 항목의 (4)의 (i)은 m 자리 이진 표기의 존재와 유일성을 전단사로 진술하고 나눗셈 정리로 증명한다. 8.1절 각주(p.93)는 'bits are numbered left to right in binary n-tuples' 라고 적는데, 이 항목도 성분을 x_1 부터 번호를 매긴다. 일반 유한체 위의 정의, 𝓛_m(F), 선두 자리와 선두 성분, (1)–(3)의 일반 유한체판은 이 책에 없다(이 책의 8장의 행렬과 22장 2절의 부호는 모두 ℤ₂ 위의 것이다). Theorem 8.34 뒤 문단은 행이 m 개인 canonical parity-check matrix 의 열로 쓸 수 있는 서로 다른 m 비트 열이 2^m 개이고 0, e₁, …, e_m 을 빼면 2^m − (1 + m) 개가 남는다고 센다. 이 문단의 2^m 개에서 0 을 뺀 2^m − 1 이 이 항목의 (2)의 이진의 경우 N 이다. 예 '행이 셋인 이진 해밍 행렬'의 행렬 B_3 의 세 행은 Exercise 7 (d)의 4 × 7 행렬의 처음 세 행과 같다(그 행렬의 넷째 행은 둘째 행과 같다). 22.2절 Example 22.19(p.285)는 1 + t + t³ 이 생성하는 (7, 4) 부호의 검사 행렬로 행이 0010111, 0101110, 1011100 인 3 × 7 행렬을 적는데, 그 열은 ℤ₂³ 의 0 이 아닌 원소 일곱을 한 번씩 가지므로 열을 이진 표기 순서가 아닌 순서로 늘어놓은 이 항목의 해밍 행렬이다(예 '행이 셋인 이진 해밍 행렬' 의 마지막 문장)."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.3절 Perfect codes and designs 의 Example 1.12 와 그 뒤 Note, p.14; Remark 1.4 와 그 뒤 표, p.14–15"
    checked: original
    note: "출처 Example 1.12 는 n = (q^m − 1)/(q − 1) 이고 F_q 위의 m × n 행렬 H 의 어느 두 열도 일차종속이 아닐 때 H 를 검사 행렬로 갖는 부호를 'the Hamming code over F_q' 라 부른다. 출처는 열의 처음으로 0 이 아닌 성분이 1 이라는 조건을 두지 않고 열이 둘씩 일차독립인 것만 요구하며, 해밍 부호가 'unique (up to equivalence)' 라는 것은 Remark 1.4 에서 'easily seen from their construction' 이라고만 적는다. 이 항목은 열을 𝓛_m(F) 의 원소로 정해 놓고 열의 순서만 자유롭게 두었다. 출처 Example 1.12 는 n 을 식으로 정하고 그런 행렬을 'We consider' 로 두고 시작한다. 이 항목의 (2)와 (3)의 (i)이 그런 열의 개수와 행렬의 존재이다. Example 1.12 와 Remark 1.4 뒤 표에는 m 의 범위가 적혀 있지 않다."
  - ref: borges-rifa-zinoviev-mds-completely-regular
    loc: "1. Introduction, p.2; 2.2 Properties of completely regular and Hamming codes, p.8; 4.3 MDS codes with length n ≤ q ≤ 5, Theorem 23 (i) 과 그 증명, p.16"
    checked: original
    note: "출처는 2쪽에서 해밍 부호가 길이 n = (q^m − 1)/(q − 1) (m ≥ 2) 에서 있다고 적는다. 이 항목이 m ≥ 2 를 두는 것과 같다. 16쪽 Theorem 23 (i)의 증명은 'A [6, 4, 3]_5 code is a Hamming code' 라고 적는데, 예 '원소가 다섯인 체 위의 행이 둘인 해밍 행렬' 의 해밍 부호가 그 매개변수를 갖는다. 8쪽은 m = 2 이면 해밍 부호의 매개변수가 [q + 1, q − 1, 3]_q 라고 적는다. 이 항목의 (2)에 m = 2 를 넣으면 (q − 1)n = q² − 1 에서 n = q + 1 이다. 8쪽은 또 'The only self-dual perfect code is the ternary Hamming [4, 2, 3]_3 code' 라고 적는데, 예 '원소가 셋인 체 위의 해밍 부호'의 선형 부호가 그 매개변수를 갖는다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
유한체와 선형 부호는 [[linear-code|선형 부호]]의 것이고, 검사 행렬은 [[parity-check-matrix|검사 행렬]]의 것이다. $F^m$, 성분 $x_i$, 영벡터 $0$, 스칼라배 $ax$, 역원 $a^{-1}$은 [[vector-space-over-a-field|체 위의 벡터공간]]과 [[field|체]]의 것이고, $e_k$, $M_{m \times n}(F)$, 열은 [[matrix-over-a-ring|환 위의 행렬]]의 것, $T_H$와 $\operatorname{Ker}$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다. 유한집합, $\{1, \dots, n\}$, 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수]]의 것이고, 최소 원소는 [[well-ordering-principle|정렬 원리]]의 것이다. $\mathbb{Z}_2 = \{[0], [1]\}$은 [[integers-modulo-n|법 n의 정수]]의 것이고 [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 체이다. 정수의 거듭제곱 $2^k$는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것($2^0 = 1$)이고, 정수의 합 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다.

$F$가 유한체, $q = |F|$, $m$이 자연수라 하자.

**선두 자리와 선두 성분.** $x \in F^m$이고 $x \ne 0$이면 $\{i \in \{1, \dots, m\} : x_i \ne 0\}$은 공집합이 아닌 $\mathbb{N}$의 부분집합이다(아래 (1)의 (i)). 그 최소 원소를 $x$의 **선두 자리**라 하고 $\operatorname{ld}(x)$로 쓰며, $x_{\operatorname{ld}(x)}$를 $x$의 **선두 성분**이라 한다. 곧 선두 성분은 $x$의 성분 가운데 처음으로 $0$이 아닌 것이다.

**선두 성분이 1인 원소.**
$$
\begin{aligned}
\mathcal{L}_m(F) = \{x \in F^m :{}& x \ne 0, \\
&x_{\operatorname{ld}(x)} = 1\}
\end{aligned}
$$
으로 쓴다.

**해밍 행렬.** $m \ge 2$이고 $n$이 자연수이며 $H \in M_{m \times n}(F)$의 $l$번째 열을 $\mathbf{h}_l$로 쓴다. 모든 $l \in \{1, \dots, n\}$에서 $\mathbf{h}_l \in \mathcal{L}_m(F)$이고, $l$에서의 값이 $\mathbf{h}_l$인 함수 $\theta_H : \{1, \dots, n\} \to \mathcal{L}_m(F)$가 전단사일 때, $H$를 $F$ 위의 행이 $m$개인 **해밍 행렬**(Hamming matrix)이라 한다. 곧 $\mathcal{L}_m(F)$의 원소가 저마다 $H$의 열로 꼭 한 번씩 나오고 그 밖의 열은 없을 때이다. 열의 순서는 아무래도 된다.

**해밍 부호.** $H$가 $F$ 위의 행이 $m$개인 해밍 행렬일 때 [[linear-code|선형 부호]]의 (2)의 (i)에 의해 선형 부호인 $\operatorname{Ker} T_H \subseteq F^n$을 **$H$가 정하는 해밍 부호**라 한다. $F$ 위의 길이 $n$인 선형 부호 $C$가 **해밍 부호**(Hamming code)인 것은 정확히 어떤 $m \ge 2$와 $F$ 위의 행이 $m$개인 해밍 행렬 $H \in M_{m \times n}(F)$가 있어 $C = \operatorname{Ker} T_H$일 때이다. $F = \mathbb{Z}_2$일 때 해밍 부호를 **이진 해밍 부호**라 한다.

다음이 성립한다. 아래에서 $F$, $q$, $m$은 위와 같다.

1. (선두 성분)
   - (i) $x \in F^m$이고 $x \ne 0$이면 $\operatorname{ld}(x)$가 정해지고 $x_{\operatorname{ld}(x)} \ne 0$이다.
   - (ii) $x \ne 0$이고 $a \in F$, $a \ne 0$이면 $ax \ne 0$이고 $\operatorname{ld}(ax) = \operatorname{ld}(x)$이며 $(ax)_{\operatorname{ld}(x)} = a\, x_{\operatorname{ld}(x)}$이다.
   - (iii) $x \ne 0$이면 $x = av$인 $a \in F$와 $v \in \mathcal{L}_m(F)$의 쌍은 정확히 하나 있고, 그 쌍은 $a = x_{\operatorname{ld}(x)}$, $v = (x_{\operatorname{ld}(x)})^{-1} x$이다. 특히 $a \ne 0$이다.
   - (iv) 모든 $k \in \{1, \dots, m\}$에서 $e_k \in \mathcal{L}_m(F)$이고 $\operatorname{ld}(e_k) = k$이다. $m \ge 2$이면 $e_1 + e_2 \in \mathcal{L}_m(F)$이고, $e_1, \dots, e_m, e_1 + e_2$는 서로 다르다.
2. (개수) $\mathcal{L}_m(F)$는 유한집합이고, $N = |\mathcal{L}_m(F)|$이라 하면
   $$
   (q - 1) N = q^m - 1
   $$
   이다. $F = \mathbb{Z}_2$이면 $\mathcal{L}_m(\mathbb{Z}_2) = \mathbb{Z}_2^m - \{0\}$이고 $N = 2^m - 1$이다. $m \ge 2$이면 $N \ge m + 1$이다.
3. (해밍 행렬) $m \ge 2$이고 $N = |\mathcal{L}_m(F)|$이라 하자.
   - (i) $F$ 위의 행이 $m$개인 해밍 행렬로서 $M_{m \times N}(F)$의 원소인 것이 있다. 거꾸로 $H \in M_{m \times n}(F)$가 $F$ 위의 행이 $m$개인 해밍 행렬이면 $n = N$이고, 따라서 $(q - 1)n = q^m - 1$이며 $n \ge m + 1$이다.
   - (ii) $H \in M_{m \times n}(F)$가 해밍 행렬이고 $s \in F^m$, $s \ne 0$이면 $s = a\, \mathbf{h}_l$인 $a \in F$와 $l \in \{1, \dots, n\}$의 쌍이 정확히 하나 있고, 그 쌍에서 $a = s_{\operatorname{ld}(s)} \ne 0$이며 $\mathbf{h}_l = a^{-1} s$이다.
   - (iii) $H, H' \in M_{m \times n}(F)$가 둘 다 해밍 행렬이고 $H'$의 $l$번째 열을 $\mathbf{h}'_l$로 쓰면, 모든 $l$에서 $\mathbf{h}'_l = \mathbf{h}_{\pi(l)}$인 전단사 $\pi : \{1, \dots, n\} \to \{1, \dots, n\}$가 있다. 거꾸로 $H$가 해밍 행렬이고 $\pi : \{1, \dots, n\} \to \{1, \dots, n\}$가 전단사이면, 모든 $l$에서 $l$번째 열이 $\mathbf{h}_{\pi(l)}$인 행렬도 해밍 행렬이다.
   - (iv) $m' \ge 2$이고 $H \in M_{m \times n}(F)$가 $F$ 위의 행이 $m$개인 해밍 행렬, $H' \in M_{m' \times n}(F)$가 $F$ 위의 행이 $m'$개인 해밍 행렬이면 $m = m'$이다. 곧 $F$ 위의 길이 $n$인 해밍 부호 $C$에 대하여, $C = \operatorname{Ker} T_H$인 해밍 행렬 $H$의 행의 개수는 $n$만으로 정해진다.
4. (이진 표기의 순서) $F = \mathbb{Z}_2$이고 $b([0]) = 0$, $b([1]) = 1$로 정수를 정한다. $x \in \mathbb{Z}_2^m$에 대하여 정수
   $$
   \operatorname{bin}(x) = \sum_{j=1}^{m} b(x_j)\, 2^{m-j}
   $$
   를 $x$의 **이진 값**이라 한다. 곧 $x$를 위에서부터 읽어 $x_1$을 가장 높은 자리로 둔 $m$ 자리 이진수의 값이다.
   - (i) $\operatorname{bin}$은 $\mathbb{Z}_2^m$에서 $\{l \in \mathbb{Z} : 0 \le l \le 2^m - 1\}$로의 전단사이고, $\operatorname{bin}(x) = 0$인 것은 정확히 $x = 0$일 때이다.
   - (ii) $m \ge 2$이면, 모든 $l \in \{1, \dots, 2^m - 1\}$에서 $l$번째 열이 $\operatorname{bin}(x) = l$인 하나뿐인 $x \in \mathbb{Z}_2^m$인 행렬 $B_m \in M_{m \times (2^m - 1)}(\mathbb{Z}_2)$이 정확히 하나 있고, $B_m$은 $\mathbb{Z}_2$ 위의 행이 $m$개인 해밍 행렬이다. $B_m$의 $l$번째 열은 $l$을 $m$ 자리 이진수로 적은 것이다.
   - (iii) $m \ge 2$이고 $s \in \mathbb{Z}_2^m$, $s \ne 0$이면 $s$는 $B_m$의 $\operatorname{bin}(s)$번째 열이다.
:::

:::english
Let $F$ be a finite field with $q$ elements and let $m$ be a positive integer.

For $x \in F^m$ with $x \ne 0$, the **leading position** $\operatorname{ld}(x)$ is the least $i$ with $x_i \ne 0$, and $x_{\operatorname{ld}(x)}$ is the **leading entry** of $x$. Let $\mathcal{L}_m(F)$ be the set of nonzero $x \in F^m$ whose leading entry is $1$.

Let $m \ge 2$, let $n$ be a positive integer, and let $H \in M_{m \times n}(F)$ have columns $\mathbf{h}_1, \dots, \mathbf{h}_n$. If every column lies in $\mathcal{L}_m(F)$ and the map $\theta_H : \{1, \dots, n\} \to \mathcal{L}_m(F)$ sending $l$ to $\mathbf{h}_l$ is a bijection, then $H$ is a **Hamming matrix** over $F$ with $m$ rows; the order of the columns is arbitrary. Its kernel $\operatorname{Ker} T_H$ is the **Hamming code** determined by $H$. A linear code of length $n$ over $F$ is a **Hamming code** if it equals $\operatorname{Ker} T_H$ for some Hamming matrix $H \in M_{m \times n}(F)$ with some $m \ge 2$; over $\mathbb{Z}_2$ it is a **binary Hamming code**.

1. (i) Every nonzero $x$ has a leading position and its leading entry is nonzero. (ii) If $x \ne 0$ and $a \ne 0$, then $ax \ne 0$, $\operatorname{ld}(ax) = \operatorname{ld}(x)$ and $(ax)_{\operatorname{ld}(x)} = a\, x_{\operatorname{ld}(x)}$. (iii) If $x \ne 0$, there is exactly one pair $(a, v)$ with $a \in F$, $v \in \mathcal{L}_m(F)$ and $x = av$, namely $a = x_{\operatorname{ld}(x)}$ and $v = (x_{\operatorname{ld}(x)})^{-1} x$; in particular $a \ne 0$. (iv) Each $e_k$ lies in $\mathcal{L}_m(F)$ with $\operatorname{ld}(e_k) = k$; if $m \ge 2$, then $e_1 + e_2 \in \mathcal{L}_m(F)$ and $e_1, \dots, e_m, e_1 + e_2$ are distinct.
2. $\mathcal{L}_m(F)$ is finite, and $N = |\mathcal{L}_m(F)|$ satisfies $(q - 1)N = q^m - 1$. Over $\mathbb{Z}_2$, $\mathcal{L}_m(\mathbb{Z}_2) = \mathbb{Z}_2^m - \{0\}$ and $N = 2^m - 1$. If $m \ge 2$, then $N \ge m + 1$.
3. Let $m \ge 2$ and $N = |\mathcal{L}_m(F)|$. (i) There is a Hamming matrix in $M_{m \times N}(F)$; conversely, if $H \in M_{m \times n}(F)$ is a Hamming matrix, then $n = N$, so $(q - 1)n = q^m - 1$ and $n \ge m + 1$. (ii) If $H \in M_{m \times n}(F)$ is a Hamming matrix and $s \in F^m$ is nonzero, there is exactly one pair $(a, l)$ with $s = a\, \mathbf{h}_l$; for it $a = s_{\operatorname{ld}(s)} \ne 0$ and $\mathbf{h}_l = a^{-1}s$. (iii) Any two Hamming matrices in $M_{m \times n}(F)$ differ by a permutation $\pi$ of the columns, and permuting the columns of a Hamming matrix gives a Hamming matrix. (iv) If Hamming matrices over $F$ with $m$ rows and with $m' \ge 2$ rows both have $n$ columns, then $m = m'$; so the number of rows of a Hamming matrix defining a Hamming code of length $n$ is determined by $n$.
4. Let $F = \mathbb{Z}_2$, put $b([0]) = 0$, $b([1]) = 1$, and define the **binary value** $\operatorname{bin}(x) = \sum_{j=1}^{m} b(x_j)\, 2^{m-j}$ of $x \in \mathbb{Z}_2^m$. (i) $\operatorname{bin}$ is a bijection from $\mathbb{Z}_2^m$ onto $\{l \in \mathbb{Z} : 0 \le l \le 2^m - 1\}$, and $\operatorname{bin}(x) = 0$ exactly when $x = 0$. (ii) If $m \ge 2$, there is exactly one matrix $B_m \in M_{m \times (2^m - 1)}(\mathbb{Z}_2)$ whose $l$-th column is the unique $x$ with $\operatorname{bin}(x) = l$, and $B_m$ is a Hamming matrix; its $l$-th column is $l$ written in binary with $m$ digits. (iii) If $m \ge 2$ and $s \ne 0$, then $s$ is the $\operatorname{bin}(s)$-th column of $B_m$.
:::

## 직관

$F^m$의 $0$이 아닌 원소 $x$와 그 $0$이 아닌 스칼라배 $2x$, $3x$, … 는 한 줄 위에 있습니다. 한 줄에서 대표 하나를 고르는 규칙으로 "처음으로 $0$이 아닌 성분을 $1$로 맞춘 것"을 씁니다. 이름표를 붙이는 규칙과 비슷합니다. 같은 사람을 여러 번 부르지 않으려고 각 사람에게 정해진 방식으로 이름표를 하나씩만 붙이면, 이름표의 개수가 곧 사람의 수가 됩니다. 여기서 사람은 줄이고, 이름표는 선두 성분이 $1$인 원소입니다. 규칙이 정해져 있으므로 무엇을 고를지 망설일 일이 없고, (1)의 (iii)이 "줄마다 이름표가 꼭 하나"라는 것을 보장합니다.

줄 하나에는 $0$이 아닌 원소가 $q - 1$개 있고, $F^m$의 $0$이 아닌 원소는 $q^m - 1$개이므로 줄은 $(q^m - 1)/(q - 1)$개입니다. 이것이 (2)의 $(q - 1)N = q^m - 1$입니다. 해밍 행렬은 줄마다 대표 하나씩을 열로 늘어놓은 행렬이고, 그래서 (3)의 (ii)처럼 $0$이 아닌 모든 $s \in F^m$은 꼭 한 열의 몇 배로 쓰입니다. 이 가운데 "꼭 한" 쪽, 곧 어느 열도 다른 열의 몇 배가 아니라는 것이 다음 항목에서 해밍 부호가 $1$개 이하의 오류를 정정한다는 것의 근거가 됩니다.

원소가 둘인 체에서는 $0$이 아닌 스칼라가 $1$ 하나뿐이어서 줄마다 원소가 하나이고, 해밍 행렬은 $0$이 아닌 $\mathbb{Z}_2^m$의 원소를 모두 한 번씩 늘어놓은 행렬입니다. 그 순서를 $1, 2, \dots, 2^m - 1$의 이진 표기 순서로 잡은 것이 (4)의 $B_m$이고, 이 순서에서는 열 $s$가 몇 번째 열인지가 $s$를 이진수로 읽은 값입니다.

$m = 1$이면 $\mathcal{L}_1(F) = \{(1)\}$이어서 열이 하나뿐인 행렬 $(1)$만 남고, 그 핵은 $\{0\}$입니다. 이런 경우를 빼려고 $m \ge 2$로 둡니다.

## 증명

:::idea
(1)은 선두 자리의 정의에서 바로 나온다. (2)는 $0$이 아닌 원소를 "선두 성분으로 나눈 것"으로 보내는 함수의 섬유가 모두 원소를 $q - 1$개 갖는다는 것으로 센다. (4)의 (i)은 $\operatorname{bin}$의 마지막 자리를 떼어 $m$에 대한 귀납으로 보이고, 나눗셈 정리의 유일성이 단사를, 존재가 전사를 준다.
:::

:::hint
(2)에서 $x \ne 0$을 $(x_{\operatorname{ld}(x)})^{-1}x$로 보내는 함수를 생각한다. $v \in \mathcal{L}_m(F)$ 위의 섬유는 무엇인가?
:::

:::hint
(4)의 (i)에서 $x \in \mathbb{Z}_2^{m+1}$의 처음 $m$ 성분을 $x'$이라 하면 $\operatorname{bin}(x) = 2\operatorname{bin}(x') + b(x_{m+1})$이다.
:::

:::proof
아래에서 [[vector-space-over-a-field|체 위의 벡터공간]]의 스칼라배의 조건과 (1)을, $F^m$의 성분에 관해서는 [[matrix-over-a-ring|환 위의 행렬]]의 (1)의 (i), (iii)(두 원소가 같은 것은 정확히 모든 성분이 같을 때이고, $(ax)_i = a x_i$)을 쓴다. $F$는 체이므로 $0 \ne 1$이다([[field|체]]의 (1)에서 $0$은 가역원이 아니고 $1$은 가역원이다).

**(1)의 증명.** (i) $x \ne 0$이면 모든 성분이 $0$인 것은 아니므로 $x_i \ne 0$인 $i \in \{1, \dots, m\}$가 있다. 따라서 $S(x) = \{i \in \{1, \dots, m\} : x_i \ne 0\}$은 공집합이 아닌 $\mathbb{N}$의 부분집합이고, [[well-ordering-principle|정렬 원리]]의 (2)에 의해 최소 원소를 가지며 (1)에 의해 그 최소 원소는 하나뿐이다. 그것이 $\operatorname{ld}(x)$이고, $\operatorname{ld}(x) \in S(x)$이므로 $x_{\operatorname{ld}(x)} \ne 0$이다.

(ii) $a \ne 0$이면 모든 $i$에서 $(ax)_i = a x_i$이고, $a x_i = 0$인 것은 정확히 $x_i = 0$일 때이다($x_i = 0$이면 $a x_i = 0$이고, $a x_i = 0$이면 $x_i = a^{-1}(a x_i) = 0$이다). 따라서 $S(ax) = S(x)$이고, 이 집합은 공집합이 아니므로 $ax \ne 0$이며 두 최소 원소가 같아 $\operatorname{ld}(ax) = \operatorname{ld}(x)$이다. 또 $(ax)_{\operatorname{ld}(x)} = a\, x_{\operatorname{ld}(x)}$이다.

(iii) $a = x_{\operatorname{ld}(x)}$라 하면 (i)에 의해 $a \ne 0$이고, $v = a^{-1}x$라 하면 (ii)를 $a^{-1} \ne 0$에 써서 $v \ne 0$, $\operatorname{ld}(v) = \operatorname{ld}(x)$, $v_{\operatorname{ld}(v)} = a^{-1}a = 1$이므로 $v \in \mathcal{L}_m(F)$이다. 또 $av = (aa^{-1})x = x$이다. 거꾸로 $x = a'v'$이고 $a' \in F$, $v' \in \mathcal{L}_m(F)$라 하자. $a' = 0$이면 $x = 0 \cdot v' = 0$이 되어 가정에 어긋나므로 $a' \ne 0$이다. (ii)에 의해 $\operatorname{ld}(x) = \operatorname{ld}(v')$이고 $x_{\operatorname{ld}(x)} = a' v'_{\operatorname{ld}(v')} = a' \cdot 1 = a'$이다. 따라서 $a' = a$이고 $v' = a^{-1}(a v') = a^{-1}x = v$이다.

(iv) $e_k$의 $k$번째 성분은 $1$, 나머지 성분은 $0$이므로 $S(e_k) = \{k\}$이고 $\operatorname{ld}(e_k) = k$, 선두 성분은 $1$이다. $m \ge 2$이면 $e_1 + e_2$의 첫째와 둘째 성분은 $1$, 나머지는 $0$이므로 $S(e_1 + e_2) = \{1, 2\}$이고 선두 자리는 $1$, 선두 성분은 $1$이다. $j \ne k$이면 $e_j$와 $e_k$는 $k$번째 성분이 $0$과 $1$로 달라 서로 다르다. $e_1 + e_2$와 $e_k$는 $k = 1$이면 둘째 성분이, $k = 2$이면 첫째 성분이, $k \ge 3$이면 첫째 성분이 $1$과 $0$으로 달라 서로 다르다.

**(2)의 증명.** [[number-of-elements-of-finite-vector-space|유한 벡터공간의 원소의 개수]]의 (2)에 의해 $F^m$은 원소를 $q^m$개 갖는 유한집합이다. $q^m \ge 1$이고 $0 \in F^m$이므로 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $A = F^m - \{0\}$은 원소를 $q^m - 1$개 갖는다. 같은 까닭으로 $F - \{0\}$은 원소를 $q - 1$개 갖는다. $\mathcal{L}_m(F) \subseteq F^m$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $\mathcal{L}_m(F)$는 유한집합이다.

(1)의 (iii)에 의해 $x \in A$에서의 값이 $(x_{\operatorname{ld}(x)})^{-1}x$인 함수 $\nu : A \to \mathcal{L}_m(F)$가 있다. $v \in \mathcal{L}_m(F)$ 위의 섬유 $\nu^{-1}(\{v\})$가 원소를 $q - 1$개 가짐을 보이자. $a \in F - \{0\}$에서의 값이 $av$인 함수 $\mu_v$를 생각한다. (1)의 (ii)에 의해 $av \ne 0$이고, (1)의 (iii)의 쌍의 유일성에 의해 $\nu(av) = v$이므로 $\mu_v$는 $F - \{0\}$에서 $\nu^{-1}(\{v\})$로의 함수이다. 전사이다: $\nu(x) = v$이면 (1)의 (iii)에 의해 $x = x_{\operatorname{ld}(x)}\, v$이고 $x_{\operatorname{ld}(x)} \ne 0$이다. 단사이다: $av = a'v$이면 (1)의 (iii)의 쌍의 유일성에 의해 $a = a'$이다. 따라서 $\mu_v$는 전단사이고, [[finite-set|유한집합]]의 (F4)에 의해 섬유는 원소를 $q - 1$개 갖는다. [[counting-by-fibres|섬유로 세기]]의 (3)에 의해 $q^m - 1 = |A| = N(q - 1)$이다.

$F = \mathbb{Z}_2$이면 $\mathbb{Z}_2 = \{[0], [1]\}$이므로 $x \ne 0$의 선두 성분은 $[0]$이 아닌 $[1]$이고, 따라서 $\mathcal{L}_m(\mathbb{Z}_2) = A$이며 $N = 2^m - 1$이다.

$m \ge 2$이면 $k \le m$에서의 값이 $e_k$이고 $m + 1$에서의 값이 $e_1 + e_2$인 함수 $\{1, \dots, m + 1\} \to \mathcal{L}_m(F)$는 (1)의 (iv)에 의해 단사이다. [[finite-set|유한집합]]의 (F2)와 [[number-of-elements-is-unique|원소의 개수]]의 (3)에 의해 $m + 1 \le N$이다.

**(3)의 증명.** (i) $\mathcal{L}_m(F)$가 원소를 $N$개 가지므로 [[finite-set|유한집합]]의 정의에 의해 전단사 $g : \{1, \dots, N\} \to \mathcal{L}_m(F)$가 있다. [[matrix-over-a-ring|환 위의 행렬]]의 (3)에 의해 모든 $l$에서 $l$번째 열이 $g(l)$인 $H \in M_{m \times N}(F)$가 있고, 이때 $\theta_H = g$이므로 $H$는 해밍 행렬이다. 거꾸로 $H \in M_{m \times n}(F)$가 해밍 행렬이면 전단사 $\theta_H : \{1, \dots, n\} \to \mathcal{L}_m(F)$가 있으므로 $\mathcal{L}_m(F)$는 원소를 $n$개 갖고, [[number-of-elements-is-unique|원소의 개수]]의 (1)에 의해 $n = N$이다. 나머지는 (2)이다.

(ii) (1)의 (iii)에 의해 $s = av$인 $a \in F$, $v \in \mathcal{L}_m(F)$의 쌍이 정확히 하나 있고 $a = s_{\operatorname{ld}(s)} \ne 0$, $v = a^{-1}s$이다. $\theta_H$가 전사이므로 $v = \mathbf{h}_l$인 $l$이 있어 $s = a\, \mathbf{h}_l$이다. $s = a'\, \mathbf{h}_{l'}$이면 $\mathbf{h}_{l'} \in \mathcal{L}_m(F)$이므로 쌍의 유일성에 의해 $a' = a$이고 $\mathbf{h}_{l'} = v = \mathbf{h}_l$이며, $\theta_H$가 단사이므로 $l' = l$이다.

(iii) $\theta_H$와 $\theta_{H'}$은 $\{1, \dots, n\}$에서 $\mathcal{L}_m(F)$로의 전단사이다. [[bijective-iff-inverse-is-a-function|전단사와 역함수]]와 [[finite-set|유한집합]]의 (F3)에 의해 역함수 $\theta_H^{-1} : \mathcal{L}_m(F) \to \{1, \dots, n\}$는 전단사이고, [[composition-preserves-injectivity-and-surjectivity|합성과 단사·전사]]의 (3)에 의해 $\pi = \theta_H^{-1} \circ \theta_{H'}$은 전단사이다. [[inverse-function|역함수]]의 $\theta_H \circ \theta_H^{-1} = i_{\mathcal{L}_m(F)}$와 [[function-composition|합성]]에 의해 $\mathbf{h}_{\pi(l)} = \theta_H(\theta_H^{-1}(\theta_{H'}(l))) = \theta_{H'}(l) = \mathbf{h}'_l$이다. 거꾸로 $\pi$가 전단사이면 $l$번째 열이 $\mathbf{h}_{\pi(l)}$인 행렬 $H''$([[matrix-over-a-ring|환 위의 행렬]]의 (3))에 대하여 $\theta_{H''} = \theta_H \circ \pi$이고, 이것은 합성과 단사·전사의 (3)에 의해 전단사이다.

(iv) $F$는 체이므로 $0 \ne 1$이고, $1$에서의 값이 $0$, $2$에서의 값이 $1$인 함수 $\{1, 2\} \to F$는 단사이므로 [[finite-set|유한집합]]의 (F2)와 [[number-of-elements-is-unique|원소의 개수]]의 (3)에 의해 $q \ge 2$이다. 정수의 계산은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것을 쓰고, 거듭제곱은 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (1)을 정수 $q$에 쓴다. $0$ 이상인 모든 정수 $k$에서 $q^k \ge 1$이다: $q^0 = 1$이고, $q^k \ge 1$이면 $q^{k+1} = q^k q \ge q^k \ge 1$이다([[mathematical-induction|수학적 귀납법]]). 따라서 $q^{k+1} = q^k q \ge 2q^k = q^k + q^k > q^k$이다. 이것을 $j$에 대한 귀납으로 이어 쓰면 $0$ 이상인 정수 $k$와 자연수 $j$에서 $q^{k+j} > q^k$이다($j = 1$은 방금 본 것이고, $q^{k+j} > q^k$이면 $q^{k+j+1} > q^{k+j} > q^k$이다).

이제 $H$, $H'$이 (iv)의 해밍 행렬이라 하자. (i)을 $m$과 $m'$에 각각 쓰면 $(q - 1)n = q^m - 1$이고 $(q - 1)n = q^{m'} - 1$이므로 $q^m = q^{m'}$이다. $m < m'$이면 $j = m' - m$에서 $q^{m'} = q^{m+j} > q^m$이 되어 어긋나고, $m' < m$이어도 같은 까닭으로 어긋난다. 따라서 $m = m'$이다. 해밍 부호 $C \subseteq F^n$가 $C = \operatorname{Ker} T_H = \operatorname{Ker} T_{H'}$인 두 해밍 행렬 $H$, $H'$으로 주어지면 두 행렬은 열이 $n$개이므로 행의 개수가 같다.

**(4)의 증명.** 이 부분에서 $\operatorname{bin}$이 $m$에 기대므로 $\operatorname{bin}_m$으로 쓴다. 정수의 계산은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것을 쓰고, 거듭제곱은 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (1)을 정수 $2$에 쓴다. $b([0]) = 0 \ne 1 = b([1])$이므로 $b$는 $\mathbb{Z}_2$에서 $\{0, 1\}$로의 전단사이다. $J_m = \{l \in \mathbb{Z} : 0 \le l \le 2^m - 1\}$로 쓴다.

(i) $m$에 대한 [[mathematical-induction|수학적 귀납법]]으로 $\operatorname{bin}_m$이 $\mathbb{Z}_2^m$에서 $J_m$으로의 전단사임을 보인다. $m = 1$이면 $\operatorname{bin}_1(x) = b(x_1) \cdot 2^0 = b(x_1)$([[finite-sums-in-a-ring|환의 유한 합]]의 (1))이고 $J_1 = \{0, 1\}$이며, $x$에 $x_1$을 대응시키는 것은 $\mathbb{Z}_2^1$에서 $\mathbb{Z}_2$로의 전단사이므로 $\operatorname{bin}_1$은 전단사이다.

$\operatorname{bin}_m$이 전단사라 하고 $x \in \mathbb{Z}_2^{m+1}$이라 하자. $x' = (x_1, \dots, x_m) \in \mathbb{Z}_2^m$이라 하면, 환의 유한 합의 (2)로 끝항을 떼고 $2^{m+1-j} = 2 \cdot 2^{m-j}$와 환의 유한 합의 (9)의 분배를 써서
$$
\begin{aligned}
\operatorname{bin}_{m+1}(x) &= \sum_{j=1}^{m} b(x_j)\, 2 \cdot 2^{m-j} \\
&\quad + b(x_{m+1}) \\
&= 2\operatorname{bin}_m(x') + b(x_{m+1})
\end{aligned}
$$
이다. 귀납 가정에 의해 $0 \le \operatorname{bin}_m(x') \le 2^m - 1$이고 $0 \le b(x_{m+1}) \le 1$이므로 $0 \le \operatorname{bin}_{m+1}(x) \le 2(2^m - 1) + 1 = 2^{m+1} - 1$이다. 곧 $\operatorname{bin}_{m+1}$은 $J_{m+1}$로의 함수이다.

단사이다: $\operatorname{bin}_{m+1}(x) = \operatorname{bin}_{m+1}(y)$이면 $2\operatorname{bin}_m(x') + b(x_{m+1}) = 2\operatorname{bin}_m(y') + b(y_{m+1})$이고 $0 \le b(x_{m+1}), b(y_{m+1}) < 2$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $\operatorname{bin}_m(x') = \operatorname{bin}_m(y')$이고 $b(x_{m+1}) = b(y_{m+1})$이다. 귀납 가정과 $b$의 단사에 의해 $x' = y'$이고 $x_{m+1} = y_{m+1}$이므로 $x = y$이다.

전사이다: $l \in J_{m+1}$이면 나눗셈 정리에 의해 $l = 2Q + r$, $0 \le r < 2$인 정수 $Q$, $r$이 있다. $Q \le -1$이면 $l \le -2 + 1 < 0$이 되어 $l \ge 0$에 어긋나므로 $Q \ge 0$이다. $Q \ge 2^m$이면 $l \ge 2^{m+1} > 2^{m+1} - 1$이 되어 어긋나므로 $Q \le 2^m - 1$이다. 귀납 가정에 의해 $\operatorname{bin}_m(x') = Q$인 $x' \in \mathbb{Z}_2^m$이 있고, $r \in \{0, 1\}$이므로 $b(c) = r$인 $c \in \mathbb{Z}_2$가 있다. 처음 $m$ 성분이 $x'$이고 $m + 1$번째 성분이 $c$인 $x \in \mathbb{Z}_2^{m+1}$에서 $\operatorname{bin}_{m+1}(x) = 2Q + r = l$이다.

$\operatorname{bin}_m(0)$은 모든 항이 $0$인 합이므로 환의 유한 합의 (6)의 (iv)에 의해 $0$이고, $\operatorname{bin}_m$이 단사이므로 $\operatorname{bin}_m(x) = 0$인 것은 정확히 $x = 0$일 때이다.

(ii) (i)에 의해 $\operatorname{bin}_m$을 $\mathbb{Z}_2^m - \{0\}$으로 제한한 함수는 $\{1, \dots, 2^m - 1\}$로의 전단사이고, [[bijective-iff-inverse-is-a-function|전단사와 역함수]]에 의해 그 역함수 $g : \{1, \dots, 2^m - 1\} \to \mathbb{Z}_2^m - \{0\}$도 전단사이다. (2)에 의해 $\mathbb{Z}_2^m - \{0\} = \mathcal{L}_m(\mathbb{Z}_2)$이다. [[matrix-over-a-ring|환 위의 행렬]]의 (3)에 의해 $l$번째 열이 $g(l)$인 행렬 $B_m$이 정확히 하나 있고 $\theta_{B_m} = g$는 전단사이므로 $B_m$은 해밍 행렬이다. $g(l)$은 $\operatorname{bin}_m(g(l)) = l$인 것, 곧 성분을 위에서부터 이진수의 자리로 읽어 $l$이 되는 것이다.

(iii) $s \ne 0$이면 (i)에 의해 $\operatorname{bin}_m(s) \in \{1, \dots, 2^m - 1\}$이고 $g(\operatorname{bin}_m(s)) = s$이다.
:::

## 예시와 반례

예시에서 $\mathbb{Z}_p$의 원소 $[0], [1], \dots$을 $0, 1, \dots$로 줄여 쓰고, 열 $(a_1, \dots, a_m)$을 $a_1 a_2 \cdots a_m$으로도 씁니다.

:::example[원소가 다섯인 체 위의 행이 둘인 해밍 행렬]
$F = \mathbb{Z}_5$, $m = 2$라 합시다. 선두 성분이 $1$인 원소는 첫째 성분이 $1$인 $10, 11, 12, 13, 14$와, 첫째 성분이 $0$이고 둘째 성분이 $1$인 $01$로 모두 $6$개이고, $(5 - 1) \cdot 6 = 24 = 5^2 - 1$입니다((2)). 이들을 열로 늘어놓은
$$
H = \begin{pmatrix}
1 & 0 & 1 & 1 & 1 & 1 \\ 0 & 1 & 1 & 2 & 3 & 4
\end{pmatrix}
$$
는 해밍 행렬이고, $\operatorname{Ker} T_H \subseteq \mathbb{Z}_5^6$은 해밍 부호입니다. $s = 34$는 선두 성분이 $3$이고 $3^{-1} = 2$이므로 $3^{-1}s = (6, 8) = (1, 3)$이며, (3)의 (ii)에 의해 $s = 3\, \mathbf{h}_5$이고 그런 쌍은 이것뿐입니다.
:::

:::example[행이 셋인 이진 해밍 행렬]
$m = 3$이면 $1, 2, \dots, 7$을 세 자리 이진수로 적은 $001, 010, 011, 100, 101, 110, 111$을 차례로 열로 놓은
$$
B_3 = \begin{pmatrix}
0 & 0 & 0 & 1 & 1 & 1 & 1 \\
0 & 1 & 1 & 0 & 0 & 1 & 1 \\
1 & 0 & 1 & 0 & 1 & 0 & 1
\end{pmatrix}
$$
이 (4)의 행렬입니다. 예컨대 $s = 110$이면 $\operatorname{bin}(s) = 4 + 2 = 6$이고, 실제로 $B_3$의 $6$번째 열이 $110$입니다. 열을 다른 순서로 늘어놓아도 해밍 행렬이지만((3)의 (iii)), 그때는 열의 번호와 이진 값이 일반적으로 맞지 않습니다.
:::

:::example[원소가 셋인 체 위의 해밍 부호]
$F = \mathbb{Z}_3$, $m = 2$이면 선두 성분이 $1$인 원소는 $10, 01, 11, 12$의 넷입니다. [[linear-code-examples|선형 부호의 예]]의 (3)의 선형 부호 $C = \operatorname{span}_F(1011, 0112)$에서 $G^T$는 행이 $1011$과 $0112$인 $2 \times 4$ 행렬이고, 그 열은 $10, 01, 11, 12$로서 이 넷을 꼭 한 번씩 가지므로 $G^T$는 해밍 행렬입니다. 선형 부호의 예의 (3)의 (iii)에 의해 $G^T$는 $C$의 검사 행렬이므로 $C = \operatorname{Ker} T_{G^T}$이고, $C$는 해밍 부호입니다.
:::

:::counterexample[열 하나가 빠진 3 × 6 이진 행렬]
$\mathbb{Z}_2$ 위에서 $B_3$의 셋째 열 $011$을 뺀
$$
H = \begin{pmatrix}
0 & 0 & 1 & 1 & 1 & 1 \\
0 & 1 & 0 & 0 & 1 & 1 \\
1 & 0 & 0 & 1 & 0 & 1
\end{pmatrix}
$$
의 열은 모두 $\mathcal{L}_3(\mathbb{Z}_2)$에 있고 서로 다르지만, $011$이 열로 나오지 않아 $\theta_H$가 전사가 아닙니다. 따라서 $H$는 해밍 행렬이 아닙니다. (3)의 (i)에 의해 행이 셋인 이진 해밍 행렬은 열이 꼭 $7$개이므로, 열이 $6$개인 행렬은 열을 어떻게 골라도 해밍 행렬이 되지 않습니다. 또 이진 해밍 부호의 길이는 (3)의 (i)에 의해 어떤 $m \ge 2$에 대한 $2^m - 1$이고 이것은 $3, 7, 15, \dots$처럼 홀수이므로, 길이가 $6$인 $\operatorname{Ker} T_H$는 어떤 해밍 행렬의 핵과도 같지 않아 해밍 부호가 아닙니다.
:::

:::counterexample[행이 하나인 경우]
$m = 1$이면 $\mathcal{L}_1(F)$의 원소는 성분이 $1$인 $(1) \in F^1$ 하나뿐이고, 정의의 조건 가운데 $m \ge 2$를 빼면 $1 \times 1$ 행렬 $H = (1)$이 해밍 행렬이 됩니다. 그러나 $Hx = x_1$이므로 $\operatorname{Ker} T_H = \{0\} \subseteq F^1$이고, 부호어가 하나뿐이어서 최소 거리가 정해지지 않습니다([[linear-code|선형 부호]]의 (1)의 (iv)). 그래서 정의는 $m \ge 2$를 요구합니다.
:::

## 역사와 맥락

Judson 은 Richard Hamming 이 1940년대 후반과 1950년대 초에 Bell 연구소에서 선형 부호를 다루기 시작했고, 그 계기가 실행하던 프로그램이 잡음으로 생긴 단순한 오류에서 회복하지 못하는 것이었다고 적습니다. Huber 는 해밍 부호가 1940년대 중반 Bell 연구소에 있던 R. W. Hamming 에 의해 개발되었다고 적습니다. Judson 은 이진의 경우만 다루며 $i$번째 열이 $i$의 이진 표기인 행렬로 해밍 부호를 정하고, Huber 는 원소가 $q$개인 체 위에서 열이 둘씩 일차독립인 행렬로 정합니다.

## 확인 질문

:::check[$F = \mathbb{Z}_7$이고 $m = 2$이면 해밍 행렬의 열은 몇 개인가?]
$(7 - 1)n = 7^2 - 1 = 48$이므로 $n = 8$입니다((3)의 (i)). 실제로 첫째 성분이 $1$인 $10, 11, \dots, 16$의 일곱과 $01$ 하나입니다.
:::

:::check[$F = \mathbb{Z}_3$에서 $\mathcal{L}_3(\mathbb{Z}_3)$의 원소는 몇 개인가?]
$(3 - 1)N = 3^3 - 1 = 26$이므로 $N = 13$입니다((2)).
:::

:::check[$\mathbb{Z}_3$에서 $x = 021$을 $x = av$, $v \in \mathcal{L}_3(\mathbb{Z}_3)$ 꼴로 쓰면 $a$와 $v$는 무엇인가?]
선두 자리는 $2$이고 선두 성분은 $2$입니다. $2^{-1} = 2$이므로 $v = 2x = (0, 4, 2) = 012$이고 $a = 2$입니다((1)의 (iii)).
:::

:::check[같은 열이 두 번 나오는 행렬은 해밍 행렬일 수 있는가?]
될 수 없습니다. 같은 두 열이 있으면 $\theta_H$가 단사가 아니므로 정의의 전단사 조건에 어긋납니다.
:::

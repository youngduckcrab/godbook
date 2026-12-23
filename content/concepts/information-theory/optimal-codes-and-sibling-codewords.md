---
title: 최적 접두 부호와 형제 부호어
title_en: Optimal Prefix Codes and Sibling Codewords
aliases: [최적 접두 부호, 최소 평균 부호어 길이, 형제 부호어, 최소 쌍, optimal prefix code, optimum code, sibling codewords]
kind: theorem
proof: full
field: information-theory
msc: ["94A45"]
level: undergrad
summary: 평균 부호어 길이가 가장 짧은 접두 부호가 있다는 것을 보인다. 부호 알파벳이 0 과 1 일 때, 확률이 가장 작은 두 글자의 부호어가 마지막 자리만 다른 접두 부호가 아무 접두 부호보다 나쁘지 않게 있다. 따라서 두 글자를 한 글자로 합친 분포의 최적 접두 부호에서 그 글자의 부호어 뒤에 0 과 1 을 붙이면 원래 분포의 최적 접두 부호가 된다.
requires: [set, set-operations, function, function-composition, image-and-preimage, injective-surjective-bijective, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, number-of-functions, maximum-of-finite-set, well-ordering-principle, real-number-arithmetic, order-properties-of-reals, archimedean-property, real-power, sum-over-a-finite-set, string-of-symbols, prefix-codes-and-unique-decodability, kraft-mcmillan-inequality, kraft-converse, entropy-of-a-finite-distribution, average-codeword-length-lower-bound, shannon-code]
sources:
  - ref: afp-huffman-algorithm
    loc: "Binary Trees 소절의 끝 문단, Huffman.thy:95–100; The Textbook Proof 소절, Huffman.thy:147–208; 정의 optimum, Huffman.thy:764–767; 정의 minima, Huffman.thy:1760–1764; 보조정리 cost_swapSyms_le, Huffman.thy:1456–1470; 정의 swapFourSyms 와 그 설명, Huffman.thy:1492–1514; 보조정리 cost_mergeSibling, Huffman.thy:1651–1654; 보조정리 cost_splitLeaf, Huffman.thy:1717–1720; 보조정리 cost_swapFourSyms_le, Huffman.thy:1805–1836; Leaf Split Optimality Lemma 소절, Huffman.thy:1838–1999"
    checked: original
    note: "(2)–(4)의 뼈대이다. 출처는 접두 부호를 안쪽 마디마다 자식이 둘인 이진 나무로 다루므로, 가장 긴 부호어에 형제 부호어가 늘 있다. 이 항목은 기호열로 다루므로 형제가 없으면 마지막 자리를 지우는 단계를 더했다. 이것은 출처가 자식이 하나뿐인 안쪽 마디는 없애는 것이 이롭다고 그림으로 설명하는 것과 같은 발상이다(95–100줄). The Textbook Proof 소절이 옮겨 적은 코르멘 등의 Lemma 16.2 는 확률이 가장 작은 두 글자의 부호어가 길이가 같고 마지막 비트만 다른 최적 접두 부호가 있다는 것으로 (3)의 (ii)에서 따라 나오고, Lemma 16.3 은 (4)의 (ii)의 한 방향이다. 네 글자를 맞바꾸는 swapFourSyms 는 a = d 인 경우와 b = c 인 경우를 나누어 정의되고, 이 항목은 두 글자의 맞바꾸기를 차례로 두 번 하며 둘째 상대를 첫 맞바꾸기 뒤에 정해 경우를 나누지 않는다. 출처의 확률 자리에는 0 이상인 정수 값의 빈도가 온다. 최적 부호가 있다는 것은 The Textbook Proof 소절에 옮겨 적은 커누스의 증명이 'since only finitely many binary trees with m terminal nodes are possible' 라고 말한다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "4절 Entropy and coding theory, Theorem 4.4 와 식 (4.24), p.39; 식 (4.30)과 그 아래 문단, p.40"
    checked: original
    note: "(1)의 (iii)의 두 부등식은 식 (4.24)를 가장 짧은 평균 부호어 길이로 고쳐 쓴 것이다. 식 (4.30) 아래 문단은 허프만 부호가 접두 부호 가운데 평균 길이의 'lowest possible value' 를 이룬다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
글자 부호, 부호어, 접두 부호, 일의 복호 가능은 [[prefix-codes-and-unique-decodability|접두 부호와 일의 복호 가능성]]의 것이고, 크래프트 합 $\operatorname{Kr}(c)$는 [[kraft-mcmillan-inequality|크래프트–맥밀런 부등식]]의 것이다. $\operatorname{PM}(A)$, $\operatorname{supp} p$, $\operatorname{H}(p)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, 평균 부호어 길이 $\operatorname{Len}_p(c)$는 [[average-codeword-length-lower-bound|평균 부호어 길이의 아래 한계]]의 것이다. 이어 붙이기 $\frown$와 앞부분은 [[string-of-symbols|기호열]]의 것이다. $A$는 공집합이 아닌 유한집합이고 $p \in \operatorname{PM}(A)$이다.

**최적 접두 부호.** $B$가 $d = |B| \ge 2$인 유한집합이라 하자. 접두 부호 $c : A \to B^*$가 $p$의 **최적 접두 부호**(optimal prefix code)인 것은 정확히 모든 접두 부호 $c' : A \to B^*$에서 $\operatorname{Len}_p(c) \le \operatorname{Len}_p(c')$일 때이다. 아래 (1)의 (i), (ii)에 의해 최적 접두 부호가 있고 그 평균 부호어 길이는 $p$와 $d$로만 정해진다. 이 수를 $\operatorname{minLen}_d(p)$로 쓴다.

**최소 쌍.** $A$의 원소의 순서쌍 $(a, b)$가 $p$의 **최소 쌍**(minimal pair)인 것은 정확히 $a \ne b$이고 $a$, $b$와 다른 모든 $x \in A$에서 $p(a) \le p(x)$이고 $p(b) \le p(x)$일 때이다. $p(a)$와 $p(b)$ 사이의 크기에는 조건이 없다.

**합치기와 가르기.** $a, b \in A$이고 $a \ne b$라 하자. $A - \{b\}$ 위의 함수 $\operatorname{mrg}_{a,b}(p)$를
$$
\begin{gathered}
\operatorname{mrg}_{a,b}(p)(a) = p(a) + p(b), \\
\operatorname{mrg}_{a,b}(p)(x) = p(x) \\
(x \in A - \{a, b\})
\end{gathered}
$$
로 정하고 $p$에서 $b$를 $a$에 **합친 분포**라 한다. 이것은 $\operatorname{PM}(A - \{b\})$의 원소이다. 글자 부호 $e : A - \{b\} \to \{0, 1\}^*$에 대하여 글자 부호 $\operatorname{spl}_{a,b}(e) : A \to \{0, 1\}^*$를
$$
\begin{gathered}
\operatorname{spl}_{a,b}(e)(a) = e(a) \frown \langle 0 \rangle, \\
\operatorname{spl}_{a,b}(e)(b) = e(a) \frown \langle 1 \rangle, \\
\operatorname{spl}_{a,b}(e)(x) = e(x) \\
(x \in A - \{a, b\})
\end{gathered}
$$
로 정하고 $e$의 부호어 $e(a)$를 $a$, $b$로 **가른** 글자 부호라 한다. 기호열 $w$에 대하여 $w \frown \langle 0 \rangle$과 $w \frown \langle 1 \rangle$이 둘 다 부호어이면 그 둘을 **형제 부호어**(sibling codewords)라 한다.

다음이 성립한다.

1. (최적 접두 부호의 존재) $B$가 $d = |B| \ge 2$인 유한집합이라 하자.
   - (i) $p$의 최적 접두 부호 $c : A \to B^*$가 있다.
   - (ii) $B'$도 $|B'| = d$인 유한집합이면, 접두 부호 $c : A \to B^*$마다 모든 $a \in A$에서 $\operatorname{len}(c'(a)) = \operatorname{len}(c(a))$인 접두 부호 $c' : A \to B'^*$가 있다. 따라서 최적 접두 부호의 평균 부호어 길이는 $B$ 대신 $B'$을 써도 같다.
   - (iii) $\dfrac{\operatorname{H}(p)}{\ln d} \le \operatorname{minLen}_d(p) \le \dfrac{\operatorname{H}(p)}{\ln d} + 1$이다. 오른쪽 등호가 성립하는 것은 정확히 $|A| \ge 2$이고 $p(a_0) = 1$인 $a_0 \in A$가 있을 때이다.
   - (iv) $c : A \to B^*$가 일의 복호 가능한 글자 부호이면 $\operatorname{minLen}_d(p) \le \operatorname{Len}_p(c)$이다.
2. (가르기와 합치기) $a, b \in A$, $a \ne b$이고 $e : A - \{b\} \to \{0, 1\}^*$가 글자 부호라 하자. $c = \operatorname{spl}_{a,b}(e)$로 쓴다.
   - (i) $e$가 접두 부호인 것은 정확히 $c$가 접두 부호일 때이다.
   - (ii) $\operatorname{Kr}(c) = \operatorname{Kr}(e)$이고 $\operatorname{Len}_p(c) = \operatorname{Len}_{q}(e) + p(a) + p(b)$이다. 여기서 $q = \operatorname{mrg}_{a,b}(p)$이다.
   - (iii) $c' : A \to \{0, 1\}^*$가 글자 부호이고 $w$가 $c'(a) = w \frown \langle 0 \rangle$, $c'(b) = w \frown \langle 1 \rangle$인 기호열이면, $c' = \operatorname{spl}_{a,b}(e')$인 글자 부호 $e' : A - \{b\} \to \{0, 1\}^*$가 정확히 하나 있고 $e'(a) = w$이다.
3. (형제 부호어로 고치기) $|A| \ge 2$라 하자.
   - (i) $p$의 최소 쌍이 있다.
   - (ii) $(a, b)$가 $p$의 최소 쌍이고 $c : A \to \{0, 1\}^*$가 접두 부호이면, $\operatorname{Len}_p(c') \le \operatorname{Len}_p(c)$인 접두 부호 $c' : A \to \{0, 1\}^*$와 기호열 $w$가 있어 $c'(a) = w \frown \langle 0 \rangle$, $c'(b) = w \frown \langle 1 \rangle$이다.
4. (합친 분포의 최적 접두 부호) $(a, b)$가 $p$의 최소 쌍이고 $q = \operatorname{mrg}_{a,b}(p)$라 하자.
   - (i) $\operatorname{minLen}_2(p) = \operatorname{minLen}_2(q) + p(a) + p(b)$이다.
   - (ii) 글자 부호 $e : A - \{b\} \to \{0, 1\}^*$가 $q$의 최적 접두 부호인 것은 정확히 $\operatorname{spl}_{a,b}(e)$가 $p$의 최적 접두 부호일 때이다.
:::

:::english
Symbol codes, prefix codes, unique decodability, the Kraft sum, $\operatorname{PM}(A)$, $\operatorname{H}(p)$ and the average codeword length $\operatorname{Len}_p(c)$ are as in their own entries. $A$ is a non-empty finite set and $p \in \operatorname{PM}(A)$.

Let $B$ be a finite set with $d = |B| \ge 2$. A prefix code $c : A \to B^*$ is optimal for $p$ if $\operatorname{Len}_p(c) \le \operatorname{Len}_p(c')$ for every prefix code $c' : A \to B^*$; by (1) such a code exists and its average codeword length depends only on $p$ and $d$. It is written $\operatorname{minLen}_d(p)$. A pair $(a, b)$ of elements of $A$ is a minimal pair for $p$ if $a \ne b$ and $p(a) \le p(x)$, $p(b) \le p(x)$ for all $x \in A$ other than $a$, $b$.

For $a \ne b$ in $A$, the distribution $\operatorname{mrg}_{a,b}(p) \in \operatorname{PM}(A - \{b\})$ takes the value $p(a) + p(b)$ at $a$ and $p(x)$ at $x \ne a$. For a symbol code $e : A - \{b\} \to \{0,1\}^*$, the symbol code $\operatorname{spl}_{a,b}(e) : A \to \{0,1\}^*$ takes the values $e(a) \frown \langle 0 \rangle$ at $a$, $e(a) \frown \langle 1 \rangle$ at $b$, and $e(x)$ at the other $x$. Two codewords of the form $w \frown \langle 0 \rangle$, $w \frown \langle 1 \rangle$ are called siblings.

1. (i) An optimal prefix code $c : A \to B^*$ for $p$ exists. (ii) If $|B'| = d$, then for every prefix code $A \to B^*$ there is a prefix code $A \to B'^*$ with the same codeword lengths. (iii) $\operatorname{H}(p)/\ln d \le \operatorname{minLen}_d(p) \le \operatorname{H}(p)/\ln d + 1$, with equality on the right if and only if $|A| \ge 2$ and $p(a_0) = 1$ for some $a_0 \in A$. (iv) $\operatorname{minLen}_d(p) \le \operatorname{Len}_p(c)$ for every uniquely decodable symbol code $c : A \to B^*$.
2. Let $a \ne b$ in $A$, let $e : A - \{b\} \to \{0,1\}^*$ be a symbol code and $c = \operatorname{spl}_{a,b}(e)$. (i) $e$ is a prefix code if and only if $c$ is. (ii) $\operatorname{Kr}(c) = \operatorname{Kr}(e)$, and $\operatorname{Len}_p(c) = \operatorname{Len}_q(e) + p(a) + p(b)$ with $q = \operatorname{mrg}_{a,b}(p)$. (iii) If $c'(a) = w \frown \langle 0 \rangle$ and $c'(b) = w \frown \langle 1 \rangle$, then $c' = \operatorname{spl}_{a,b}(e')$ for exactly one $e'$, and $e'(a) = w$.
3. Let $|A| \ge 2$. (i) $p$ has a minimal pair. (ii) If $(a, b)$ is a minimal pair for $p$ and $c : A \to \{0,1\}^*$ is a prefix code, there are a prefix code $c'$ with $\operatorname{Len}_p(c') \le \operatorname{Len}_p(c)$ and a string $w$ with $c'(a) = w \frown \langle 0 \rangle$, $c'(b) = w \frown \langle 1 \rangle$.
4. Let $(a, b)$ be a minimal pair for $p$ and $q = \operatorname{mrg}_{a,b}(p)$. (i) $\operatorname{minLen}_2(p) = \operatorname{minLen}_2(q) + p(a) + p(b)$. (ii) A symbol code $e : A - \{b\} \to \{0,1\}^*$ is an optimal prefix code for $q$ if and only if $\operatorname{spl}_{a,b}(e)$ is an optimal prefix code for $p$.
:::

## 직관

접두 부호는 무한히 많습니다. 그 가운데 평균 부호어 길이가 가장 짧은 것이 있다는 것부터 확인해야 합니다. 어떤 접두 부호 하나보다 나쁘지 않은 것만 보면, 확률이 양수인 글자의 부호어는 너무 길 수 없습니다. 그래서 따져 볼 길이의 배치는 유한 가지이고, 그 가운데 가장 좋은 것이 있습니다. 확률이 $0$인 글자의 길이는 평균에 들어가지 않으므로 상관없습니다.

부호 알파벳이 $\{0, 1\}$이면 최적 접두 부호를 아래에서 위로 찾을 수 있습니다. 가장 긴 부호어를 하나 봅시다. 마지막 자리만 다른 기호열이 부호어가 아니면, 마지막 자리는 구별하는 일을 하지 않으므로 지워도 됩니다. 이렇게 줄이다 보면 가장 긴 부호어 둘이 형제가 됩니다. 이 가장 긴 자리는 확률이 가장 작은 두 글자에게 주는 것이 이롭습니다. 다른 글자가 앉아 있으면 자리를 맞바꾸어도 평균이 늘지 않습니다.

이제 두 글자는 마지막 자리 전까지 같은 부호어를 가지므로, 거기까지는 한 글자처럼 다룰 수 있습니다. 그 한 글자의 확률은 두 확률의 합입니다. (4)는 글자가 하나 적은 문제의 답에서 원래 문제의 답을 얻는다는 말입니다. 최소 쌍이라는 가정은 자리를 맞바꾸는 단계에서 쓰입니다.

## 증명

:::idea
(1)은 확률이 양수인 글자의 길이에 한계를 두어 유한 가지로 줄인다. (3)은 평균 부호어 길이가 주어진 것 이하인 접두 부호 가운데 부호어 길이의 총합이 가장 작은 것을 잡는다. 그러면 가장 긴 부호어에 형제가 있고, 그 두 자리에 최소 쌍을 옮긴다. (4)는 (2)와 (3)을 이으면 된다.
:::

:::hint
가장 긴 부호어가 $w \frown \langle i \rangle$이고 $w \frown \langle 1 - i \rangle$이 부호어가 아니라고 하자. $w \frown \langle i \rangle$를 $w$로 바꾸면 $w$를 앞부분으로 갖는 다른 부호어가 있을 수 있는가?
:::

:::hint
글자 $x$, $y$의 부호어를 맞바꾸면 평균 부호어 길이는 $(p(x) - p(y))(\ell(y) - \ell(x))$만큼 달라진다. 여기서 $\ell(x)$, $\ell(y)$는 바꾸기 전의 길이이다.
:::

:::proof
[[string-of-symbols|기호열]]의 번호를 "기호열의 (5)"처럼, [[sum-over-a-finite-set|유한집합 위의 합]]의 번호를 "합의 (4)"처럼, [[average-codeword-length-lower-bound|평균 부호어 길이의 아래 한계]]의 번호를 "아래 한계의 (3)"처럼, [[prefix-codes-and-unique-decodability|접두 부호와 일의 복호 가능성]]의 번호를 "접두 부호의 (2)"처럼 쓴다.

**(1)의 (i).** [[shannon-code|섀넌 부호]]의 (3)의 (i)에 의해 접두 부호 $c_0 : A \to B^*$가 있다. $S = \operatorname{supp} p$는 공집합이 아닌 유한집합이므로 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 (1), (5)에 의해 $r = \min\{p(a) : a \in S\}$가 있고 $r > 0$이다. [[archimedean-property|아르키메데스 성질]]의 (2)에 의해 $\operatorname{Len}_p(c_0) < Nr$인 자연수 $N$이 있다.

$c : A \to B^*$가 접두 부호이고 $\operatorname{Len}_p(c) \le \operatorname{Len}_p(c_0)$이면, 모든 $b \in S$에서
$$
\begin{aligned}
p(b)\operatorname{len}(c(b)) &\le \operatorname{Len}_p(c) \\
&< Nr \le N p(b)
\end{aligned}
$$
이므로(첫 부등호는 합의 (5)의 (iii)) $\operatorname{len}(c(b)) < N$이다. $\{0, \dots, N\}$은 유한집합이므로 [[number-of-functions|함수의 개수]]의 (3)에 의해 $S$에서 $\{0, \dots, N\}$으로의 함수 전체의 집합 $F$는 유한집합이다. $\ell \in F$에 $\sum_{a \in S} p(a)\,\ell(a)$를 대응시키는 함수의 치역은 [[image-of-finite-set|유한집합의 상]]의 1에 의해 유한집합이다. 아래 한계의 (1)의 (i)에 의해 위와 같은 $c$의 $\operatorname{Len}_p(c)$는 모두 이 치역에 든다. 따라서 $\operatorname{Len}_p(c) \le \operatorname{Len}_p(c_0)$인 접두 부호 $c$의 $\operatorname{Len}_p(c)$ 전체의 집합은 유한집합이고, $\operatorname{Len}_p(c_0)$이 들어 있으므로 공집합이 아니다. 유한집합의 최댓값과 최솟값의 (1)에 의해 그 최솟값을 값으로 갖는 접두 부호 $c_1$이 있다. 아무 접두 부호 $c'$에서나, $\operatorname{Len}_p(c') \le \operatorname{Len}_p(c_0)$이면 $c_1$을 정한 방법에 의해, 아니면 $\operatorname{Len}_p(c_1) \le \operatorname{Len}_p(c_0) < \operatorname{Len}_p(c')$에 의해 $\operatorname{Len}_p(c_1) \le \operatorname{Len}_p(c')$이다.

**(1)의 (ii).** $c$가 접두 부호이면 크래프트–맥밀런 부등식의 (2)의 (ii)에 의해 $\sum_{a \in A} d^{-\operatorname{len}(c(a))} \le 1$이고, [[kraft-converse|크래프트 부등식의 역]]의 (2)를 $B'$에 쓰면 $c'$이 있다. $\operatorname{Len}_p(c') = \operatorname{Len}_p(c)$이므로 $B'$에 대한 최솟값은 $B$에 대한 최솟값 이하이고, 둘의 구실을 바꾸면 거꾸로도 성립한다.

**(1)의 (iii).** 아래 한계의 (3)과 섀넌 부호의 (3)의 (i)이 두 부등식이다. 오른쪽 등호에 관한 말은 섀넌 부호의 (3)의 (ii), (iii)이다.

**(1)의 (iv).** 크래프트 부등식의 역의 (4)에 의해 부호어의 길이가 $c$와 같은 접두 부호가 있고, 그 평균 부호어 길이는 $\operatorname{Len}_p(c)$이다.

**(2)의 (i).** 먼저 $e$가 접두 부호라 하고 $x \ne y$인 $x, y \in A$를 잡아 $c(x)$가 $c(y)$의 앞부분이 아님을 보인다.

- $x$, $y$가 모두 $a$, $b$와 다르면 $c(x) = e(x)$, $c(y) = e(y)$이므로 가정에서 나온다.
- $x$, $y$가 모두 $a$나 $b$이면 $c(x)$와 $c(y)$는 길이가 같고 마지막 자리가 다르므로, 기호열의 (5)의 (i)에 의해 하나가 다른 하나의 앞부분이 아니다.
- $x$만 $a$나 $b$라 하자. $e(a)$는 $c(x)$의 앞부분이다. $c(x)$가 $c(y) = e(y)$의 앞부분이면 기호열의 (5)의 (ii)에 의해 $e(a)$가 $e(y)$의 앞부분이 되어 가정에 어긋난다.
- $y$만 $a$나 $b$라 하고 $c(y) = e(a) \frown \langle i \rangle$라 하자. $c(x) = e(x)$가 $e(a) \frown \langle i \rangle$의 앞부분이면, 기호열의 (5)의 (iii)에 의해 $e(x)$가 $e(a)$의 앞부분이거나 $e(a)$가 $e(x)$의 앞부분이다. $x \ne a$이므로 둘 다 가정에 어긋난다.

거꾸로 $c$가 접두 부호라 하고 $x \ne y$인 $x, y \in A - \{b\}$를 잡아 $e(x)$가 $e(y)$의 앞부분이 아님을 보인다.

- $x$, $y$가 모두 $a$와 다르면 가정에서 나온다.
- $x = a$이고 $e(a)$가 $e(y) = c(y)$의 앞부분이라 하면, $c(y) = e(a) \frown z$인 기호열 $z$가 있다. $z = \varepsilon$이면 $c(y) = e(a)$는 $c(a)$의 앞부분이다. $z \ne \varepsilon$이고 $z$의 첫 기호가 $0$이면 $c(a)$가, $1$이면 $c(b)$가 $c(y)$의 앞부분이다. $y$는 $a$, $b$와 다르므로 모두 가정에 어긋난다.
- $y = a$이고 $e(x) = c(x)$가 $e(a)$의 앞부분이라 하면, $e(a)$가 $c(a)$의 앞부분이므로 $c(x)$가 $c(a)$의 앞부분이 되어 가정에 어긋난다.

**(2)의 (ii).** $\lambda = \operatorname{len}(e(a))$로 두면 $\operatorname{len}(c(a)) = \operatorname{len}(c(b)) = \lambda + 1$이고, $2^{-(\lambda + 1)} + 2^{-(\lambda + 1)} = 2^{-\lambda}$이다. $a$, $b$가 아닌 글자에서는 $c$와 $e$의 부호어가 같으므로 합의 (5)의 (ii)에 의해 $\operatorname{Kr}(c) = \operatorname{Kr}(e)$이다. 또
$$
\begin{aligned}
&p(a)(\lambda + 1) + p(b)(\lambda + 1) \\
&\quad = q(a)\,\lambda + p(a) + p(b)
\end{aligned}
$$
이고 $a$, $b$가 아닌 $x$에서 $q(x) = p(x)$이므로, 같은 방법으로 $\operatorname{Len}_p(c) = \operatorname{Len}_q(e) + p(a) + p(b)$이다. $q$의 값의 합이 $p$의 값의 합과 같다는 것도 합의 (5)의 (ii)에서 나오므로 $q \in \operatorname{PM}(A - \{b\})$이다.

**(2)의 (iii).** $e'(a) = w$, $a$가 아닌 $x \in A - \{b\}$에서 $e'(x) = c'(x)$로 두면 $c' = \operatorname{spl}_{a,b}(e')$이다. $\operatorname{spl}_{a,b}(e') = c'$이면 $e'(a) \frown \langle 0 \rangle = w \frown \langle 0 \rangle$이므로 기호열의 (3)의 (iv)(소거)에 의해 $e'(a) = w$이고 나머지 값은 $c'$의 값이므로 $e'$은 하나뿐이다.

**(3)의 (i).** 유한집합의 최댓값과 최솟값의 (1)에 의해 $p(a) = \min\{p(x) : x \in A\}$인 $a \in A$가 있다. $|A| \ge 2$이므로 $A - \{a\}$는 공집합이 아니고, $p(b) = \min\{p(x) : x \in A - \{a\}\}$인 $b \in A - \{a\}$가 있다. $x$가 $a$, $b$와 다르면 $p(a) \le p(x)$이고 $p(b) \le p(x)$이다.

**(3)의 (ii).** 먼저 $p(a) \le p(b)$라 하자.

*줄이기.* 접두 부호 $c_1 : A \to \{0, 1\}^*$ 가운데 $\operatorname{Len}_p(c_1) \le \operatorname{Len}_p(c)$인 것에서 부호어 길이의 총합 $\sum_{x \in A} \operatorname{len}(c_1(x))$은 $0$ 이상인 정수이다. $c$ 자신이 있으므로 [[well-ordering-principle|정렬 원리]]의 3에 의해 이 총합이 가장 작은 $c_1$이 있다. $L = \max\{\operatorname{len}(c_1(x)) : x \in A\}$라 하고 $\operatorname{len}(c_1(u)) = L$인 $u \in A$를 잡는다. $|A| \ge 2$이므로 접두 부호의 (2)의 (iii)에 의해 $L \ge 1$이고, 기호열의 (4)의 (i)에 의해 $c_1(u) = w \frown \langle i \rangle$인 기호열 $w$와 $i \in \{0, 1\}$이 있다.

$w \frown \langle 1 - i \rangle$이 $c_1$의 부호어임을 보이자. 아니라고 하고, $u$에서의 값이 $w$이고 다른 글자에서의 값이 $c_1$과 같은 글자 부호를 $c_2$라 하자. $x \ne u$라 하자. $c_1(x)$가 $w$의 앞부분이면 $c_1(u)$의 앞부분이 되므로 그럴 수 없다. $w$가 $c_1(x)$의 앞부분이면 $c_1(x) = w \frown z$이고 $\operatorname{len}(c_1(x)) \le L = \operatorname{len}(w) + 1$이므로 $\operatorname{len}(z) \le 1$이다. $z = \varepsilon$이면 $c_1(x) = w$가 $c_1(u)$의 앞부분이 되어 그럴 수 없다. $z = \langle i \rangle$이면 $c_1(x) = c_1(u)$가 되어 접두 부호의 (2)의 (i)에 어긋난다. $z = \langle 1 - i \rangle$는 $w \frown \langle 1 - i \rangle$이 부호어가 아니라는 가정에 어긋난다. 따라서 $c_2$는 접두 부호이다. 그런데 $\operatorname{Len}_p(c_2) = \operatorname{Len}_p(c_1) - p(u) \le \operatorname{Len}_p(c)$이고 부호어 길이의 총합은 $c_1$보다 $1$만큼 작다. 이는 $c_1$을 잡은 방법에 어긋난다.

따라서 길이가 $L$인 두 기호열 $w_0 = w \frown \langle 0 \rangle$, $w_1 = w \frown \langle 1 \rangle$이 모두 $c_1$의 부호어이다.

*맞바꾸기.* $c$가 접두 부호이고 $x, y \in A$라 하자. $x$와 $y$를 맞바꾸고 다른 글자를 그대로 두는 전단사를 $\tau : A \to A$라 하면($x = y$이면 항등함수이다) 접두 부호의 (2)의 (vi)에 의해 $c \circ \tau$도 접두 부호이고, 부호어 전체의 집합은 $c$와 같다. $p(x) \le p(y)$이고 $\operatorname{len}(c(x)) \le \operatorname{len}(c(y))$이면
$$
\begin{aligned}
&\operatorname{Len}_p(c \circ \tau) - \operatorname{Len}_p(c) \\
&= \bigl(p(x) - p(y)\bigr) \\
&\quad \cdot \bigl(\operatorname{len}(c(y)) - \operatorname{len}(c(x))\bigr) \\
&\le 0
\end{aligned}
$$
이다($x = y$이면 양변이 $0$이다).

$c_1(u) = w_0$인 글자를 다시 $u$라 하자(바로 위의 $u$와 다를 수 있다). $(a, b)$가 최소 쌍이고 $p(a) \le p(b)$이므로 모든 $x \in A$에서 $p(a) \le p(x)$이고, 특히 $p(a) \le p(u)$이다. $w_0$의 길이는 가장 긴 $L$이므로, $a$와 $u$를 맞바꾸어 얻은 접두 부호 $c_3$에서 $c_3(a) = w_0$이고 $\operatorname{Len}_p(c_3) \le \operatorname{Len}_p(c_1)$이다. $c_3$의 부호어 전체의 집합은 $c_1$과 같으므로 $c_3(v) = w_1$인 $v \in A$가 있고, $w_0 \ne w_1$이므로 $v \ne a$이다. $v = b$이거나 $v$가 $a$, $b$와 다르므로 $p(b) \le p(v)$이다. $w_1$의 길이는 가장 긴 $L$이므로, $c_3$에서 $b$와 $v$를 맞바꾸어 얻은 접두 부호 $c_4$에서 $c_4(b) = w_1$이고 $\operatorname{Len}_p(c_4) \le \operatorname{Len}_p(c_3)$이다. $a$는 $b$, $v$와 다르므로 $c_4(a) = w_0$이다. $c' = c_4$로 두면 된다.

$p(b) < p(a)$이면 $(b, a)$도 최소 쌍이므로, 지금까지 보인 것을 $(b, a)$에 써서 $\operatorname{Len}_p(c'') \le \operatorname{Len}_p(c)$이고 $c''(b) = w \frown \langle 0 \rangle$, $c''(a) = w \frown \langle 1 \rangle$인 접두 부호 $c''$을 얻는다. 두 부호어의 길이가 같으므로 $a$와 $b$를 맞바꾸어도 평균 부호어 길이는 그대로이고, 얻은 접두 부호가 $c'$이다.

**(4)의 증명.** (i) $e_0$이 $q$의 최적 접두 부호라 하자. (2)의 (i), (ii)에 의해 $\operatorname{spl}_{a,b}(e_0)$은 접두 부호이고 그 평균 부호어 길이는 $\operatorname{minLen}_2(q) + p(a) + p(b)$이므로 $\operatorname{minLen}_2(p)$는 이 수 이하이다. 거꾸로 $c$를 $p$의 최적 접두 부호라 하자. (3)의 (ii)의 $c'$과 (2)의 (iii)에 의해 $c' = \operatorname{spl}_{a,b}(e')$인 $e'$이 있고, (2)의 (i)에 의해 $e'$은 접두 부호이다. (2)의 (ii)에 의해
$$
\begin{aligned}
&\operatorname{minLen}_2(p) = \operatorname{Len}_p(c) \\
&\quad \ge \operatorname{Len}_p(c') \\
&\quad = \operatorname{Len}_q(e') + p(a) + p(b) \\
&\quad \ge \operatorname{minLen}_2(q) + p(a) + p(b)
\end{aligned}
$$
이다.

(ii) (2)의 (i)에 의해 $e$와 $\operatorname{spl}_{a,b}(e)$는 함께 접두 부호이거나 함께 접두 부호가 아니다. 접두 부호일 때, (2)의 (ii)와 방금 보인 (4)의 (i)에 의해 $\operatorname{Len}_q(e) = \operatorname{minLen}_2(q)$인 것은 정확히 $\operatorname{Len}_p(\operatorname{spl}_{a,b}(e)) = \operatorname{minLen}_2(p)$일 때이다.
:::

## 예시와 반례

예시에서 기호열 $\langle 1, 1, 0 \rangle$을 $110$처럼 줄여 씁니다.

:::example[가장 긴 자리로 옮기기]
글자 $x, y, z, t$의 확률이 $\frac{1}{10}, \frac{3}{10}, \frac{2}{5}, \frac{1}{5}$이고 부호어가 $0$, $10$, $110$, $111$이라 합시다. 평균 부호어 길이는 $\frac{1}{10} + \frac{6}{10} + \frac{12}{10} + \frac{6}{10} = \frac{5}{2}$입니다. 최소 쌍은 $(x, t)$이고, 가장 긴 형제 부호어는 $110$, $111$입니다. $x$와 $z$의 부호어를 맞바꾸면 $t$는 이미 $111$을 갖고 있으므로 $x$와 $t$가 형제 부호어를 갖습니다. 평균은 $\frac{3}{10} + \frac{6}{10} + \frac{4}{10} + \frac{6}{10} = \frac{19}{10}$로 줄어듭니다.
:::

:::example[글자가 셋일 때의 최솟값]
글자 $x, y, z$의 확률이 $p(x) \ge p(y) \ge p(z)$이면 $(z, y)$가 최소 쌍입니다. 합친 분포는 글자가 둘이므로 $\operatorname{minLen}_2$의 값은 $1$이고, (4)의 (i)에 의해 $\operatorname{minLen}_2(p) = 1 + p(y) + p(z) = 2 - p(x)$입니다. 가장 큰 확률만으로 정해집니다.
:::

:::counterexample[최소 쌍이 아닌 두 글자를 형제로 묶기: 1/2, 1/4, 1/4]
글자 $x, y, z$의 확률이 $\frac{1}{2}, \frac{1}{4}, \frac{1}{4}$이면 부호어 $0$, $10$, $11$의 평균은 $\frac{3}{2}$입니다. $x$와 $y$를 형제로 묶으면 둘의 길이는 적어도 $2$이고 $z$의 길이는 적어도 $1$이므로, 평균은 $\frac{2}{2} + \frac{2}{4} + \frac{1}{4} = \frac{7}{4}$ 이상입니다. (3)의 (ii)에서 최소 쌍이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[최적 접두 부호가 무한히 많은 분포: 1, 0, 0]
확률이 $1, 0, 0$이면 첫 글자의 부호어가 $0$인 접두 부호는 모두 평균 부호어 길이가 $1$이고 최적입니다. 나머지 두 부호어는 $10$과 $11$이어도 되고, $10$과 $1$을 백 번 쓴 기호열이어도 됩니다. 그래서 (1)의 증명은 접두 부호가 아니라 확률이 양수인 글자의 길이를 셉니다.
:::

## 확인 질문

:::check[(3)의 (ii)에서 마지막 자리를 지울 때 가장 긴 부호어를 고른 까닭은 무엇인가?]
가장 긴 것이 아니면 지울 수 없는 경우가 있습니다. 부호어가 $0$, $10$, $110$, $111$이면 $10$과 마지막 자리만 다른 $11$은 부호어가 아닙니다. 그런데 $10$을 $1$로 줄이면 $1$이 $110$의 앞부분이 됩니다. $11$ 자체는 부호어가 아니어도 $11$로 시작하는 더 긴 부호어가 있기 때문입니다.
:::

:::check[글자가 둘이면 (4)는 무엇을 말하는가?]
두 글자 $a$, $b$는 확률이 무엇이든 최소 쌍입니다. 합친 분포는 글자 하나에 확률 $1$을 주고, 그 최적 접두 부호는 부호어가 $\varepsilon$ 하나인 것뿐이며 평균 부호어 길이는 $0$입니다. 이것을 가르면 부호어가 $0$과 $1$이고, $\operatorname{minLen}_2(p) = p(a) + p(b) = 1$입니다.
:::

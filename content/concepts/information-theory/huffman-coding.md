---
title: 허프만 부호
title_en: Huffman Coding
aliases: [허프만 알고리즘, 허프만 부호화, Huffman code, Huffman's algorithm]
kind: theorem
proof: full
field: information-theory
msc: ["94A45", "68P30"]
level: undergrad
summary: 확률이 가장 작은 두 글자를 한 글자로 합치는 일을 글자가 하나 남을 때까지 되풀이하고, 거꾸로 되짚으며 부호어 뒤에 0 과 1 을 붙여 만든 글자 부호를 허프만 부호라 한다. 확률이 같은 글자 가운데 무엇을 고르든 허프만 부호는 접두 부호이고, 평균 부호어 길이가 접두 부호와 일의 복호 가능한 글자 부호를 통틀어 가장 짧다.
requires: [set, set-operations, power-set, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, number-of-functions, mathematical-induction, recursion-theorem, order-properties-of-reals, natural-logarithm, real-power, sum-over-a-finite-set, string-of-symbols, prefix-codes-and-unique-decodability, kraft-mcmillan-inequality, entropy-of-a-finite-distribution, average-codeword-length-lower-bound, shannon-code, optimal-codes-and-sibling-codewords]
sources:
  - ref: afp-huffman-algorithm
    loc: "Binary Codes 소절의 예, Huffman.thy:38–47; Binary Trees 소절의 각주, Huffman.thy:74–79; Huffman's Algorithm 소절, Huffman.thy:103–145; 정의 cost, Huffman.thy:642–651; 정의 huffman, Huffman.thy:885–887; 정리 optimum_huffman, Huffman.thy:2130–2211"
    checked: original
    note: "(4)의 최적성은 출처의 정리 optimum_huffman 이다. 출처는 부호를 잎에 글자가 놓인 이진 나무로 나타내고, 무게가 작은 두 나무를 합치는 일을 되풀이한다. 정렬해 둔 나무의 목록에서 앞의 둘을 합치므로 만들어지는 나무는 목록이 정하면 하나이고, 이 항목은 최소 쌍을 어떻게 골라도 되도록 정의했다. 출처의 cost 는 두 부분 나무의 무게와 비용을 더하는 재귀식으로 정의되고, 그 뜻풀이로 'the cost of a tree is the sum of the weights of its inner nodes' 라고 적는다. (3)의 식을 끝까지 풀어 쓴 것이 이것이다. 출처의 각주는 글자가 하나뿐이고 부호어가 비어 있으면 원래의 글의 길이를 되찾을 수 없다고 적는다. 예시 '가장 긴 부호어가 나오는 분포: 1/2, 1/4, 1/8, 1/8'의 확률은 Binary Codes 소절의 예와 같다."
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "4절 Entropy and coding theory, 식 (4.30) 아래 문단과 Exercise 4.6, p.40"
    checked: original
    note: "출처는 허프만 부호가 접두 부호 가운데 평균 길이의 가장 작은 값을 이룬다고 적고, 허프만 부호를 찾아 공부하는 것을 Exercise 4.6 으로 둔다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
글자 부호, 부호어, 접두 부호, 일의 복호 가능은 [[prefix-codes-and-unique-decodability|접두 부호와 일의 복호 가능성]]의 것이고, 크래프트 합 $\operatorname{Kr}(c)$는 [[kraft-mcmillan-inequality|크래프트–맥밀런 부등식]]의 것이다. $\operatorname{PM}(A)$와 $\operatorname{H}(p)$는 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 것이고, 평균 부호어 길이 $\operatorname{Len}_p(c)$는 [[average-codeword-length-lower-bound|평균 부호어 길이의 아래 한계]]의 것이다. 최소 쌍, 합친 분포 $\operatorname{mrg}_{a,b}(p)$, 가른 글자 부호 $\operatorname{spl}_{a,b}(e)$, 최적 접두 부호와 $\operatorname{minLen}_2(p)$는 [[optimal-codes-and-sibling-codewords|최적 접두 부호와 형제 부호어]]의 것이다. $\varepsilon$은 빈 기호열이다.

$A$는 공집합이 아닌 유한집합이고 $p \in \operatorname{PM}(A)$이다. 부호 알파벳은 $\{0, 1\}$이다.

**허프만 부호.** $p$의 **허프만 부호**(Huffman code)를 $|A|$에 대한 재귀로 정한다. 글자 부호 $c : A \to \{0, 1\}^*$가 $p$의 허프만 부호인 것은 정확히 다음 둘 가운데 하나일 때이다.

- $|A| = 1$이고, $A$의 하나뿐인 원소 $a$에서 $c(a) = \varepsilon$이다.
- $|A| \ge 2$이고, $p$의 최소 쌍 $(a, b)$와 $\operatorname{mrg}_{a,b}(p)$의 허프만 부호 $e : A - \{b\} \to \{0, 1\}^*$가 있어 $c = \operatorname{spl}_{a,b}(e)$이다.

$|A - \{b\}| = |A| - 1$이므로 이 정의는 글자가 하나 적은 경우로 거슬러 올라간다. 이것이 뜻을 갖는다는 것은 증명 첫머리에서 확인한다. 최소 쌍이 여럿이면 허프만 부호도 여럿일 수 있다.

다음이 성립한다.

1. (존재) $p$의 허프만 부호가 있다. 더 자세히, $|A| \ge 2$이고 $(a, b)$가 $p$의 최소 쌍이며 $e$가 $\operatorname{mrg}_{a,b}(p)$의 허프만 부호이면 $\operatorname{spl}_{a,b}(e)$는 $p$의 허프만 부호이고, $\operatorname{mrg}_{a,b}(p)$의 허프만 부호는 늘 있다.
2. (접두 부호) $c$가 $p$의 허프만 부호이면 $c$는 접두 부호이고 $\operatorname{Kr}(c) = 1$이며, 모든 $x \in A$에서 $\operatorname{len}(c(x)) \le |A| - 1$이다. $|A| \ge 2$이면 $c$는 일의 복호 가능하다.
3. (평균 부호어 길이의 계산) $c$가 $p$의 허프만 부호라 하자. $|A| = 1$이면 $\operatorname{Len}_p(c) = 0$이고, $|A| \ge 2$이고 $(a, b)$와 $e$가 정의의 것이면 $q = \operatorname{mrg}_{a,b}(p)$로 쓸 때
   $$
   \operatorname{Len}_p(c) = \operatorname{Len}_q(e) + p(a) + p(b)
   $$
   이다.
4. (최적성) $c$가 $p$의 허프만 부호이면 $c$는 $p$의 최적 접두 부호이다. 곧 $\operatorname{Len}_p(c) = \operatorname{minLen}_2(p)$이다. 따라서 $p$의 허프만 부호는 평균 부호어 길이가 모두 같다. 또 $c' : A \to \{0, 1\}^*$가 일의 복호 가능한 글자 부호이면 $\operatorname{Len}_p(c) \le \operatorname{Len}_p(c')$이다.
5. (엔트로피와의 비교) $c$가 $p$의 허프만 부호이면
   $$
   \frac{\operatorname{H}(p)}{\ln 2} \le \operatorname{Len}_p(c) \le \frac{\operatorname{H}(p)}{\ln 2} + 1
   $$
   이다. 왼쪽 등호가 성립하는 것은 정확히 모든 $a \in A$에서 $p(a) = 2^{-k}$인 정수 $k \ge 0$이 있을 때이고, 오른쪽 등호가 성립하는 것은 정확히 $|A| \ge 2$이고 $p(a_0) = 1$인 $a_0 \in A$가 있을 때이다.
:::

:::english
Symbol codes, prefix codes, unique decodability, $\operatorname{Kr}(c)$, $\operatorname{PM}(A)$, $\operatorname{H}(p)$ and the average codeword length $\operatorname{Len}_p(c)$ are as in their own entries. Minimal pairs, the merged distribution $\operatorname{mrg}_{a,b}(p)$, the split code $\operatorname{spl}_{a,b}(e)$, optimal prefix codes and $\operatorname{minLen}_2(p)$ are as in the entry on optimal prefix codes and sibling codewords. $A$ is a non-empty finite set, $p \in \operatorname{PM}(A)$, the code alphabet is $\{0, 1\}$ and $\varepsilon$ is the empty string.

Huffman codes for $p$ are defined by recursion on $|A|$. A symbol code $c : A \to \{0,1\}^*$ is a Huffman code for $p$ if either $|A| = 1$ and the only codeword is $\varepsilon$, or $|A| \ge 2$ and $c = \operatorname{spl}_{a,b}(e)$ for some minimal pair $(a, b)$ for $p$ and some Huffman code $e : A - \{b\} \to \{0,1\}^*$ for $\operatorname{mrg}_{a,b}(p)$.

1. A Huffman code for $p$ exists. If $|A| \ge 2$, then for every minimal pair $(a, b)$ the distribution $\operatorname{mrg}_{a,b}(p)$ has a Huffman code $e$, and $\operatorname{spl}_{a,b}(e)$ is a Huffman code for $p$.
2. Every Huffman code $c$ for $p$ is a prefix code with $\operatorname{Kr}(c) = 1$ and $\operatorname{len}(c(x)) \le |A| - 1$ for all $x \in A$. If $|A| \ge 2$, it is uniquely decodable.
3. Let $c$ be a Huffman code for $p$. If $|A| = 1$, then $\operatorname{Len}_p(c) = 0$. If $|A| \ge 2$ and $(a, b)$, $e$ are as in the definition, then $\operatorname{Len}_p(c) = \operatorname{Len}_q(e) + p(a) + p(b)$ with $q = \operatorname{mrg}_{a,b}(p)$.
4. Every Huffman code $c$ for $p$ is an optimal prefix code: $\operatorname{Len}_p(c) = \operatorname{minLen}_2(p)$. Hence all Huffman codes for $p$ have the same average codeword length, and $\operatorname{Len}_p(c) \le \operatorname{Len}_p(c')$ for every uniquely decodable symbol code $c' : A \to \{0,1\}^*$.
5. Every Huffman code $c$ for $p$ satisfies $\operatorname{H}(p)/\ln 2 \le \operatorname{Len}_p(c) \le \operatorname{H}(p)/\ln 2 + 1$. Equality holds on the left if and only if every $p(a)$ has the form $2^{-k}$ with $k \ge 0$ an integer, and on the right if and only if $|A| \ge 2$ and $p(a_0) = 1$ for some $a_0 \in A$.
:::

## 직관

섀넌 부호는 글자마다 길이를 따로 정하므로 자리가 남을 수 있습니다. 허프만 부호는 글자들을 서로 견주며 정합니다. 확률이 가장 작은 두 글자를 골라 "둘 가운데 하나"라는 새 글자로 묶고, 새 글자의 확률은 두 확률의 합으로 둡니다. 글자가 하나 줄었습니다. 이 일을 글자가 하나만 남을 때까지 되풀이합니다.

부호어는 거꾸로 되짚으며 만듭니다. 마지막에 남은 글자의 부호어는 빈 기호열입니다. 묶음을 풀 때마다 그 묶음의 부호어 뒤에 한쪽에는 $0$을, 다른 쪽에는 $1$을 붙입니다. 어떤 글자의 부호어 길이는 그 글자가 묶음에 들어간 횟수입니다. 그래서 묶음을 만들 때마다 평균 부호어 길이가 그 묶음의 확률만큼 늘어나고, 평균 부호어 길이는 만든 묶음의 확률을 모두 더한 것입니다. (3)이 이것을 한 단계씩 적은 것입니다.

눈앞의 두 글자만 보고 묶는데도 전체에서 가장 좋은 답이 나오는 까닭은 앞 항목에 있습니다. 최소 쌍의 부호어가 형제인 최적 접두 부호가 있으므로 그 둘을 묶어도 잃는 것이 없습니다. 최소 쌍이라는 조건은 이 자리에서 쓰입니다.

## 증명

:::idea
모두 $|A|$에 대한 귀납이다. 한 단계는 앞 항목의 합치기와 가르기가 맡는다.
:::

:::hint
$\operatorname{mrg}_{a,b}(p)$의 허프만 부호가 최적이라고 하자. 그것을 가른 것이 $p$의 최적 접두 부호라는 것은 앞 항목의 어느 진술에서 나오는가?
:::

:::proof
[[optimal-codes-and-sibling-codewords|최적 접두 부호와 형제 부호어]]의 번호를 "형제의 (2)"처럼 쓴다.

**정의가 뜻을 갖는다는 것.** $A$의 공집합이 아닌 부분집합 $E$, $q \in \operatorname{PM}(E)$, 글자 부호 $c : E \to \{0, 1\}^*$의 세쌍 $(E, q, c)$ 전체의 집합을 $X$라 하자. $Y \subseteq X$에 대하여 $g(Y)$를, $|E| \ge 2$이고 $q$의 최소 쌍 $(a, b)$와 $c = \operatorname{spl}_{a,b}(e)$인 $e$가 있어 $(E - \{b\}, \operatorname{mrg}_{a,b}(q), e) \in Y$인 $(E, q, c) \in X$ 전체의 집합으로 정한다. [[recursion-theorem|재귀 정리]]를 $\mathscr{P}(X)$에 쓰면, $\mathscr{H}_1$이 $|E| = 1$이고 부호어가 $\varepsilon$인 $(E, q, c)$ 전체의 집합이고 모든 자연수 $n$에서 $\mathscr{H}_{n+1} = g(\mathscr{H}_n)$인 집합들 $\mathscr{H}_1, \mathscr{H}_2, \dots$이 하나로 정해진다. $n$에 대한 귀납으로 $(E, q, c) \in \mathscr{H}_n$이면 $|E| = n$이다. $c$가 $p$의 허프만 부호라는 것을 $(A, p, c) \in \mathscr{H}_{|A|}$로 정한다. $E$가 $A$의 공집합이 아닌 부분집합일 때, $A$ 대신 $E$에서 시작해 만든 집합 $\mathscr{H}^E_n$은 $\mathscr{H}_n$의 원소 $(E', q, c)$ 가운데 $E' \subseteq E$인 것 전체이다. $n = 1$이면 두 집합의 조건이 같다. $n$에서 참이면, $(E', q, c)$가 $\mathscr{H}_{n+1}$에 드는지는 $E'$의 부분집합 $E' - \{b\}$ 위의 세쌍이 $\mathscr{H}_n$에 드는지로만 정해지므로 $n + 1$에서도 참이다. 따라서 $A - \{b\}$ 위의 허프만 부호라는 말은 $A$에서 시작하든 $A - \{b\}$에서 시작하든 같고, 진술의 두 조건이 그대로 성립한다.

**(1)의 증명.** 둘째 문장의 앞부분은 정의이다. 존재를 $|A|$에 대한 귀납으로 보인다. $|A| = 1$이면 부호어가 $\varepsilon$인 글자 부호가 허프만 부호이다. $|A| \ge 2$이고 글자가 $|A| - 1$개일 때 참이라 하자. 형제의 (3)의 (i)에 의해 $p$의 최소 쌍 $(a, b)$가 있다. 귀납 가정에 의해 $\operatorname{mrg}_{a,b}(p)$의 허프만 부호 $e$가 있고, $\operatorname{spl}_{a,b}(e)$는 $p$의 허프만 부호이다. 귀납 가정은 모든 최소 쌍에 쓸 수 있으므로 둘째 문장의 뒷부분도 성립한다.

**(2)의 증명.** $|A|$에 대한 귀납이다. $|A| = 1$이면 접두 부호와 일의 복호 가능성의 (2)의 (ii)에 의해 $c$는 접두 부호이고, $\operatorname{Kr}(c) = 2^0 = 1$이며 부호어의 길이는 $0 = |A| - 1$이다. $|A| \ge 2$이고 $c = \operatorname{spl}_{a,b}(e)$라 하자. 귀납 가정에 의해 $e$는 접두 부호이고 $\operatorname{Kr}(e) = 1$이며 그 부호어의 길이는 $|A| - 2$ 이하이다. 형제의 (2)의 (i), (ii)에 의해 $c$는 접두 부호이고 $\operatorname{Kr}(c) = 1$이다. $c$의 부호어는 $e$의 부호어이거나 그 뒤에 기호 하나를 붙인 것이므로 길이가 $|A| - 1$ 이하이다. $|A| \ge 2$이면 접두 부호와 일의 복호 가능성의 (2)의 (iii)과 (3)의 (ii)에 의해 $c$는 일의 복호 가능하다.

**(3)의 증명.** $|A| = 1$이면 $\operatorname{Len}_p(c) = 1 \cdot 0 = 0$이다. $|A| \ge 2$이면 형제의 (2)의 (ii)이다.

**(4)의 증명.** 첫 문장을 $|A|$에 대한 귀납으로 보인다. $|A| = 1$이면 (2)에 의해 $c$는 접두 부호이고, (3)에 의해 $\operatorname{Len}_p(c) = 0$이며 평균 부호어 길이는 $0$ 이상이므로 $c$는 최적이다. $|A| \ge 2$이고 $c = \operatorname{spl}_{a,b}(e)$, $q = \operatorname{mrg}_{a,b}(p)$라 하자. $e$는 $q$의 허프만 부호이므로 귀납 가정에 의해 $q$의 최적 접두 부호이다. $(a, b)$가 $p$의 최소 쌍이므로 형제의 (4)의 (ii)에 의해 $c$는 $p$의 최적 접두 부호이다. 마지막 문장은 형제의 (1)의 (iv)이다.

**(5)의 증명.** (4)에 의해 $\operatorname{Len}_p(c) = \operatorname{minLen}_2(p)$이므로 두 부등식과 오른쪽 등호에 관한 말은 형제의 (1)의 (iii)이다. $c$는 접두 부호이므로, 왼쪽 등호가 성립하면 [[average-codeword-length-lower-bound|평균 부호어 길이의 아래 한계]]의 (4)에 의해 모든 $p(a)$가 $2^{-k}$ 꼴이다. 거꾸로 모든 $p(a)$가 그 꼴이면 같은 (4)에 의해 평균 부호어 길이가 $\operatorname{H}(p)/\ln 2$인 접두 부호가 있으므로 $\operatorname{minLen}_2(p) \le \operatorname{H}(p)/\ln 2$이고, 왼쪽 부등식과 합치면 등호이다.
:::

## 예시와 반례

예시에서 기호열 $\langle 1, 1, 0 \rangle$을 $110$처럼 줄여 씁니다.

:::example[다섯 글자의 허프만 부호]
글자 $x_1, \dots, x_5$의 확률이 $\frac{7}{20}, \frac{5}{20}, \frac{4}{20}, \frac{3}{20}, \frac{1}{20}$이라 합시다. 분자만 적으며 가장 작은 둘을 묶습니다.

- $7, 5, 4, 3, 1$에서 $3$과 $1$을 묶어 $4$를 만듭니다.
- $7, 5, 4, 4$에서 $4$와 $4$를 묶어 $8$을 만듭니다.
- $7, 5, 8$에서 $7$과 $5$를 묶어 $12$를 만듭니다.
- $12, 8$을 묶어 $20$을 만듭니다.

되짚으면 $12$의 부호어가 $0$, $8$의 부호어가 $1$이고, $x_1$, $x_2$는 $00$, $01$, $x_3$은 $10$, $x_4$, $x_5$는 $110$, $111$입니다. 평균 부호어 길이는 묶음의 확률을 더한
$$
\tfrac{4 + 8 + 12 + 20}{20} = \tfrac{11}{5}
$$
입니다. 길이로 직접 계산해도 $\frac{2(7 + 5 + 4) + 3(3 + 1)}{20} = \frac{44}{20}$으로 같습니다.
:::

:::example[가장 긴 부호어가 나오는 분포: 1/2, 1/4, 1/8, 1/8]
$\frac{1}{8}$ 둘을 묶으면 $\frac{1}{4}$이고, 이것을 다른 $\frac{1}{4}$과 묶으면 $\frac{1}{2}$, 다시 $\frac{1}{2}$과 묶으면 $1$입니다. 부호어의 길이는 $1, 2, 3, 3$이고, 글자가 넷일 때 (2)가 허락하는 가장 긴 길이 $3$이 나옵니다. 확률이 모두 $2^{-k}$ 꼴이므로 평균 $\frac{7}{4}$은 $\operatorname{H}(p)/\ln 2$와 같습니다.
:::

:::counterexample[최소 쌍이 아닌 두 글자를 먼저 묶기: 1/2, 1/4, 1/4]
$\frac{1}{2}$과 $\frac{1}{4}$을 먼저 묶으면 $\frac{3}{4}$이고, 나머지 $\frac{1}{4}$과 묶어 $1$이 됩니다. 평균 부호어 길이는 $\frac{3}{4} + 1 = \frac{7}{4}$입니다. 최소 쌍인 두 $\frac{1}{4}$을 먼저 묶으면 $\frac{1}{2} + 1 = \frac{3}{2}$입니다.
:::

:::counterexample[부호 알파벳이 셋일 때 셋씩 묶기: 확률이 같은 네 글자]
부호 알파벳을 $\{0, 1, 2\}$로 하고, 확률이 $\frac{1}{4}$인 네 글자 가운데 셋을 먼저 묶으면 남는 것이 둘이어서 마지막 단계에서 $0$과 $1$만 쓰게 됩니다. 길이는 $1, 2, 2, 2$이고 평균은 $\frac{7}{4}$입니다. 그런데 $0$, $1$, $20$, $21$은 접두 부호이고 평균이 $\frac{3}{2}$입니다. 이 항목이 부호 알파벳을 $\{0, 1\}$로 정한 까닭입니다. 두 글자씩 묶을 때에는 마지막에 자리가 남지 않습니다.
:::

## 확인 질문

:::check[글자가 하나뿐인 분포의 허프만 부호를 실제로 쓸 수 있는가?]
부호어가 $\varepsilon$이므로 글을 어떻게 적어도 빈 기호열이 되고, 글자가 몇 번 나왔는지 알 수 없습니다. 이 글자 부호는 접두 부호이지만 일의 복호 가능하지 않습니다. (2)의 마지막 문장이 $|A| \ge 2$를 요구하는 까닭입니다. 글의 길이를 따로 알려 준다면 쓸 수 있습니다.
:::

:::check[확률이 0 인 글자도 묶어야 하는가?]
그렇습니다. 허프만 부호는 모든 글자에 부호어를 줍니다. 확률이 $1, 0$이면 두 글자를 묶어 부호어가 $0$과 $1$이고 평균은 $1$입니다. 확률이 $0$인 글자를 $A$에서 미리 빼면 엔트로피는 그대로이고 평균은 $0$이 되지만, 뺀 글자는 적을 수 없습니다.
:::

:::check[최소 쌍을 $(a, b)$ 대신 $(b, a)$로 잡으면 무엇이 달라지는가?]
합친 글자의 이름이 $a$ 대신 $b$가 되고, $0$과 $1$을 붙이는 자리가 바뀝니다. 그다음 단계에서 같은 묶음을 고르면 부호어의 길이는 그대로입니다. 어느 쪽을 골라도 (4)에 의해 평균 부호어 길이는 같습니다.
:::

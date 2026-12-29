---
title: 이중 짝수 부호와 확장 해밍 부호
title_en: Doubly Even Codes and the Extended Hamming Code
aliases: [이중 짝수 부호, 이중 짝수 자기 쌍대 부호, 확장 해밍 부호, doubly even code, doubly even self-dual code, extended Hamming code]
kind: theorem
field: information-theory
msc: ["94B05", "11H71"]
level: undergrad
summary: "모든 부호어의 해밍 무게가 4 의 배수인 이진 선형 부호가 이중 짝수 부호이다. 이런 부호가 자기 쌍대 부호에 포함된다는 것과 생성하는 단어로 판정하는 방법을 증명하고, 길이 7 의 해밍 부호에 한 자리를 덧붙인 길이 8 의 부호가 이중 짝수인 자기 쌍대 부호임을 보인다."
proof: full
requires: [set, injective-surjective-bijective, number-of-elements-is-unique, disjoint-union-count, mathematical-induction, even-and-odd, divisibility, integers-modulo-n, finite-integral-domain-is-a-field, vector-space-over-a-field, span-and-independence-over-a-field, dimension-over-a-field, linear-maps-over-a-field, finite-sums-in-a-ring, hamming-weight, linear-code, standard-bilinear-form-on-fn, dual-code, hamming-code, binary-hamming-code-examples]
sources:
  - ref: de-laat-vallentin-breakthrough-in-sphere-packing
    loc: "2.2절 The E8 Lattice, p.4"
    checked: original
    note: "길이 8 의 부호를 정사면체의 그래프에서 만든 4 × 8 생성 행렬로 정하고, 부호어 16개를 늘어놓아 해밍 무게가 0, 4, 8 인 것이 1, 14, 1개임을 말하며, 해밍 무게가 모두 4 의 배수라는 것을 doubly even 이라 부른다. 자기 쌍대라는 것은 생성 행렬의 곱으로 보인다. 이 항목은 같은 길이의 부호를 길이 7 의 해밍 부호에 한 자리를 덧붙여 만들고, 자기 쌍대라는 것을 (2)와 차원에서 얻는다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.2절, Example 1.9, p.12"
    checked: original
    note: "(5)와 겹친다. 길이 8 의 확장 해밍 부호를 생성 행렬 (I₄, J₄ − I₄) 로 적고, 자기 쌍대이며 무게가 0, 4, 8 인 부호어가 1, 14, 1개라고 말한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$F = \mathbb{Z}_2$이고 $n$은 자연수이다. $F$는 [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 체이고, 원소는 $[0]$과 $[1]$이다([[integers-modulo-n|법 n의 정수]]). 이진 선형 부호와 그 차원은 [[linear-code|선형 부호]], 해밍 무게 $\operatorname{wt}$는 [[hamming-weight|해밍 무게]], $x \cdot y$는 [[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]], 쌍대 부호 $C^\perp$와 자기 쌍대 부호는 [[dual-code|쌍대 부호]], 길이 $7$의 해밍 부호 $C_7$은 [[binary-hamming-code-examples|해밍 부호의 예]]의 (2)의 것이다. 모든 좌표가 $[1]$인 $F^n$의 원소를 $\mathbf{1}$로 쓴다.

**이중 짝수 부호.** 이진 선형 부호 $C$가 **이중 짝수 부호**(doubly even code)인 것은 정확히 모든 $c \in C$에서 $\operatorname{wt}(c)$가 $4$의 배수일 때이다.

**확장 해밍 부호.** $F^8$의 부분집합
$$
\begin{aligned}
\mathcal{H}_8 = \{x \in F^8 :\ &(x_1, \dots, x_7) \in C_7, \\
&x_8 = x_1 + \cdots + x_7\}
\end{aligned}
$$
를 길이 $8$의 **확장 해밍 부호**(extended Hamming code)라 한다.

다음이 성립한다. $C$는 길이 $n$인 이진 선형 부호이고 $x, y \in F^n$이다.

1. (합의 무게) $x_i = y_i = [1]$인 $i \in \{1, \dots, n\}$의 개수를 $m$이라 하면
   $$
   \begin{aligned}
   \operatorname{wt}(x + y) &= \operatorname{wt}(x) \\
   &\quad + \operatorname{wt}(y) - 2m, \\
   x \cdot y &= [m]
   \end{aligned}
   $$
   이다. 특히 $x \cdot x = x \cdot \mathbf{1} = [\operatorname{wt}(x)]$이다.
2. (쌍대 부호에 포함된다) $C$가 이중 짝수 부호이면 $C \subseteq C^\perp$이다. 따라서 $C$가 이중 짝수 부호이고 차원이 $n/2$이면 $C$는 자기 쌍대 부호이다.
3. (생성하는 열로 판정하기) $r$이 자연수이고 $C = \operatorname{span}_F(v_1, \dots, v_r)$이라 하자. $C$가 이중 짝수 부호인 것은 정확히 모든 $i$에서 $\operatorname{wt}(v_i)$가 $4$의 배수이고 모든 $i$, $j$에서 $v_i \cdot v_j = [0]$일 때이다.
4. (자기 쌍대이면) $C$가 자기 쌍대 부호이면 $\mathbf{1} \in C$이다. $C$가 이중 짝수인 자기 쌍대 부호이면 $n$은 $4$의 배수이다.
5. (확장 해밍 부호) $\mathcal{H}_8$은 길이가 $8$이고 차원이 $4$인 이진 선형 부호이고, 이중 짝수인 자기 쌍대 부호이다. 해밍 무게가 $0$, $4$, $8$인 부호어가 각각 $1$, $14$, $1$개이다. $x \in F^8$이 $\mathcal{H}_8$에 속하는 것은 정확히
   $$
   \begin{aligned}
   x_1 &= x_3 + x_5 + x_7, \\
   x_2 &= x_3 + x_6 + x_7, \\
   x_4 &= x_5 + x_6 + x_7, \\
   x_8 &= x_3 + x_5 + x_6
   \end{aligned}
   $$
   일 때이다.
:::

:::english
Let $F = \mathbb{Z}_2$, a field with elements $[0]$ and $[1]$, and let $n$ be a natural number. Binary linear codes and their dimension, the Hamming weight $\operatorname{wt}$, the standard bilinear form $x \cdot y$, the dual code $C^\perp$, self-dual codes and the Hamming code $C_7$ of length $7$ are as in the corresponding entries. The element of $F^n$ all of whose coordinates are $[1]$ is written $\mathbf{1}$.

**Doubly even codes.** A binary linear code $C$ is **doubly even** if and only if $\operatorname{wt}(c)$ is a multiple of $4$ for every $c \in C$.

**The extended Hamming code.** The subset
$$
\begin{aligned}
\mathcal{H}_8 = \{x \in F^8 :\ &(x_1, \dots, x_7) \in C_7, \\
&x_8 = x_1 + \cdots + x_7\}
\end{aligned}
$$
of $F^8$ is the **extended Hamming code** of length $8$.

The following hold, where $C$ is a binary linear code of length $n$ and $x, y \in F^n$.

1. (Weight of a sum) If $m$ is the number of $i \in \{1, \dots, n\}$ with $x_i = y_i = [1]$, then
   $$
   \begin{aligned}
   \operatorname{wt}(x + y) &= \operatorname{wt}(x) \\
   &\quad + \operatorname{wt}(y) - 2m, \\
   x \cdot y &= [m].
   \end{aligned}
   $$
   In particular $x \cdot x = x \cdot \mathbf{1} = [\operatorname{wt}(x)]$.
2. (Contained in the dual) If $C$ is doubly even, then $C \subseteq C^\perp$. Hence a doubly even code of dimension $n/2$ is self-dual.
3. (Test on a spanning list) Let $r$ be a natural number and $C = \operatorname{span}_F(v_1, \dots, v_r)$. Then $C$ is doubly even if and only if $\operatorname{wt}(v_i)$ is a multiple of $4$ for every $i$ and $v_i \cdot v_j = [0]$ for all $i$, $j$.
4. (Self-dual codes) If $C$ is self-dual, then $\mathbf{1} \in C$. If $C$ is doubly even and self-dual, then $n$ is a multiple of $4$.
5. (The extended Hamming code) $\mathcal{H}_8$ is a binary linear code of length $8$ and dimension $4$, and it is doubly even and self-dual. It has $1$, $14$ and $1$ codewords of Hamming weight $0$, $4$ and $8$ respectively. An element $x \in F^8$ belongs to $\mathcal{H}_8$ if and only if
   $$
   \begin{aligned}
   x_1 &= x_3 + x_5 + x_7, \\
   x_2 &= x_3 + x_6 + x_7, \\
   x_4 &= x_5 + x_6 + x_7, \\
   x_8 &= x_3 + x_5 + x_6.
   \end{aligned}
   $$
:::

## 직관

단어를 $1$이 놓인 자리의 집합으로 보면, 두 단어의 합에서는 겹치는 자리의 $1$이 둘 다 지워집니다. 그래서 무게는 겹친 자리의 개수의 두 배만큼 줄어듭니다. 겹친 자리의 개수가 짝수인지는 $x \cdot y$가 알려 줍니다. (1)은 이 두 문장을 식으로 적은 것이고, 나머지는 거의 여기서 나옵니다.

이중 짝수라는 조건은 무게만 말하는데도 직교성을 끌어냅니다. 무게 $\operatorname{wt}(x)$, $\operatorname{wt}(y)$, $\operatorname{wt}(x+y)$가 모두 $4$의 배수이면 $2m$도 $4$의 배수이고, 겹친 자리의 개수 $m$은 짝수이기 때문입니다. $C \subseteq C^\perp$이면 차원은 $n/2$를 넘지 못하므로, 차원이 $n/2$인 이중 짝수 부호는 더 키울 수 없을 만큼 큰 것입니다.

$C_7$의 부호어의 무게는 $0$, $3$, $4$, $7$입니다. 무게가 홀수인 부호어에만 $1$을 하나 더 붙이면 $3$은 $4$로, $7$은 $8$로 바뀝니다. 덧붙인 자리 하나가 모든 무게를 $4$의 배수로 맞춥니다.

## 증명

:::idea
단어의 $1$의 자리를 집합으로 보고 합의 무게를 겹친 자리의 개수로 적습니다. 확장 해밍 부호의 무게는 $C_7$의 무게의 표에서 읽습니다.
:::

:::hint
$\operatorname{wt}(x)$와 $\operatorname{wt}(y)$를 더하면 겹친 자리는 몇 번 세어집니까? $x + y$에서는 몇 번 세어야 합니까?
:::

:::hint
자기 쌍대라는 것을 직접 확인하지 말고, (2)와 차원의 셈으로 보여 보십시오.
:::

:::proof
**1의 증명.** $x_i = [1]$인 $i$의 집합을 $S$, $y_i = [1]$인 $i$의 집합을 $T$라 하자. [[hamming-weight|해밍 무게]]의 (6)에 의해 $\operatorname{wt}(x) = |S|$, $\operatorname{wt}(y) = |T|$이고 $m = |S \cap T|$이다. $[1] + [1] = [0]$이므로 $x_i + y_i = [1]$인 것은 정확히 $i$가 $S$와 $T$ 가운데 꼭 하나에 들 때이다. 곧 $\operatorname{wt}(x + y)$는 서로소인 두 집합 $S - T$와 $T - S$의 원소의 개수의 합이고, [[disjoint-union-count|서로소인 유한집합의 합집합의 개수]]에 의해 $|S - T| = |S| - m$, $|T - S| = |T| - m$이므로 첫째 등식이 성립한다. $x_i y_i$는 $i \in S \cap T$이면 $[1]$이고 아니면 $[0]$이므로 $x \cdot y$는 $[1]$을 $m$번 더한 $[m]$이다. $y = x$로 두거나 $y = \mathbf{1}$로 두면 $m = \operatorname{wt}(x)$이다.

**2의 증명.** $x, y \in C$라 하자. $x + y \in C$이므로 $\operatorname{wt}(x)$, $\operatorname{wt}(y)$, $\operatorname{wt}(x + y)$는 $4$의 배수이고, (1)에 의해 $2m$이 $4$의 배수이다. 따라서 $m$은 짝수이고 $x \cdot y = [m] = [0]$이다. $y$는 $C$의 아무 원소이므로 $x \in C^\perp$이다. $C$의 차원이 $n/2$이면 [[dual-code|쌍대 부호]]의 (6)에 의해 $C$는 자기 쌍대 부호이다.

**3의 증명.** $C$가 이중 짝수 부호이면 $v_i \in C$이므로 $\operatorname{wt}(v_i)$는 $4$의 배수이고, (2)에 의해 $v_i \cdot v_j = [0]$이다.

거꾸로 오른쪽의 조건이 성립한다고 하자. $F$의 원소는 $[0]$과 $[1]$뿐이므로 $C$의 원소는 $v_1, \dots, v_r$ 가운데 몇 개를 골라 더한 것이다. $0 \le j \le r$인 정수 $j$에 대하여, $v_1, \dots, v_j$ 가운데 몇 개를 골라 더한 것의 무게는 모두 $4$의 배수임을 $j$에 대한 귀납법으로 보인다. $j = 0$이면 영벡터뿐이고 무게는 $0$이다. $j < r$이고 $j$에서 성립한다고 하자. $u$가 $v_1, \dots, v_j$ 가운데 몇 개의 합이면 [[standard-bilinear-form-on-fn|표준 쌍선형 형식]]의 (1)에 의해 $u \cdot v_{j+1} = [0]$이므로, $u$와 $v_{j+1}$에서 모두 $[1]$인 자리의 개수 $m$은 (1)에 의해 짝수이다. $\operatorname{wt}(u + v_{j+1}) = \operatorname{wt}(u) + \operatorname{wt}(v_{j+1}) - 2m$의 세 항이 모두 $4$의 배수이므로 $j + 1$에서도 성립한다. $j = r$이면 $C$가 이중 짝수 부호라는 것이다.

**4의 증명.** $C = C^\perp$라 하자. 모든 $c \in C$에서 $c \cdot c = [0]$이고 (1)에 의해 $c \cdot \mathbf{1} = c \cdot c = [0]$이므로 $\mathbf{1} \in C^\perp = C$이다. $C$가 이중 짝수 부호이기도 하면 $\operatorname{wt}(\mathbf{1}) = n$은 $4$의 배수이다.

**5의 증명.** (연립방정식) [[binary-hamming-code-examples|해밍 부호의 예]]의 (2)의 (i)에 의해 $(x_1, \dots, x_7) \in C_7$인 것은 정확히 처음 세 등식이 성립할 때이다. 이때 세 등식을 더하면 $F$에서 $[1] + [1] = [0]$이므로
$$
x_1 + x_2 + x_4 = x_7
$$
이다. 따라서 $x_1 + \cdots + x_7 = x_7 + x_3 + x_5 + x_6 + x_7 = x_3 + x_5 + x_6$이고, 조건 $x_8 = x_1 + \cdots + x_7$은 넷째 등식과 같다.

(차원) $C_7$은 $F^7$의 부분공간이고 $x_8 = x_1 + \cdots + x_7$은 합과 스칼라배를 보존하는 조건이므로 $\mathcal{H}_8$은 $F^8$의 부분공간, 곧 이진 선형 부호이다. $x \in \mathcal{H}_8$을 $(x_1, \dots, x_7)$로 보내는 함수 $\mathcal{H}_8 \to C_7$은 전단사이다. 여덟째 좌표가 앞의 일곱 좌표로 정해지기 때문이다. $C_7$의 원소는 같은 항목의 (2)의 (ii)에 의해 $16$개이므로 $|\mathcal{H}_8| = 16 = 2^4$이고, [[linear-code|선형 부호]]의 (1)의 (iii)에 의해 차원은 $4$이다.

(무게) $u = (x_1, \dots, x_7)$이라 하면 (1)에서 $n = 7$로 두어 $x_8 = u \cdot \mathbf{1} = [\operatorname{wt}(u)]$이다. 그러므로 $\operatorname{wt}(x)$는 $\operatorname{wt}(u)$가 짝수이면 $\operatorname{wt}(u)$이고 홀수이면 $\operatorname{wt}(u) + 1$이다. 같은 항목의 (2)의 (iii)에 의해 $u$의 무게가 $0$, $3$, $4$, $7$인 것이 $1$, $7$, $7$, $1$개이고 다른 무게는 없으므로, $\operatorname{wt}(x)$는 $0$, $4$, $4$, $8$이고 개수는 $1$, $7 + 7 = 14$, $1$이다. 따라서 $\mathcal{H}_8$은 이중 짝수 부호이고, 차원이 $4 = 8/2$이므로 (2)에 의해 자기 쌍대 부호이다.
:::

## 예시와 반례

:::example[길이 $4$의 반복 부호]
$C = \{0000, 1111\}$의 무게는 $0$과 $4$이므로 이중 짝수 부호입니다. (2)에 의해 $C \subseteq C^\perp$입니다. 차원은 $1$이고 $C^\perp$의 차원은 $3$이므로 자기 쌍대 부호는 아닙니다. $C^\perp$는 무게가 짝수인 단어 여덟 개로 되어 있습니다.
:::

:::example[생성하는 단어 둘로 판정하기]
$v_1 = 11110000$, $v_2 = 00111100$의 무게는 $4$이고 겹친 자리는 셋째와 넷째 둘이므로 $v_1 \cdot v_2 = [0]$입니다. (3)에 의해 두 단어가 생성하는 부호는 이중 짝수 부호입니다. 남은 부호어는 $v_1 + v_2 = 11001100$이고 무게는 $4 + 4 - 4 = 4$입니다.
:::

:::counterexample[무게가 $4$인 두 단어가 생성하는 이중 짝수가 아닌 부호]
$v_1 = 1111000$과 $v_2 = 0001111$은 무게가 $4$이지만 넷째 자리 하나에서만 겹칩니다. $v_1 \cdot v_2 = [1]$이고 $v_1 + v_2 = 1110111$의 무게는 $6$입니다. 생성하는 단어의 무게만 보아서는 이중 짝수인지 알 수 없습니다.
:::

:::counterexample[자기 쌍대이지만 이중 짝수가 아닌 부호]
$C = \{00, 11\}$은 길이 $2$, 차원 $1$이고 $11 \cdot 11 = [0]$이므로 자기 쌍대 부호입니다. 그러나 $11$의 무게는 $2$입니다. (4)의 앞부분대로 $\mathbf{1} = 11$은 $C$에 들어 있습니다.
:::

## 확인 질문

:::check[$\mathcal{H}_8$에서 부호어 $x$와 $\mathbf{1} + x$의 무게는 어떤 관계인가?]
$\mathbf{1} \in \mathcal{H}_8$이므로 $\mathbf{1} + x$도 부호어입니다. $x$에서 $[1]$인 자리와 $[0]$인 자리가 바뀌므로 무게는 $8 - \operatorname{wt}(x)$입니다. (1)에서 $m = \operatorname{wt}(x)$로 두어도 $8 + \operatorname{wt}(x) - 2\operatorname{wt}(x)$를 얻습니다. 그래서 무게가 $4$인 부호어 $14$개는 일곱 쌍으로 묶입니다.
:::

:::check[길이가 $6$인 이중 짝수 부호의 차원은 얼마까지 될 수 있는가?]
$2$입니다. (2)에 의해 $C \subseteq C^\perp$이므로 차원 $k$는 $6 - k$ 이하, 곧 $3$ 이하입니다. $k = 3$이면 $C$는 이중 짝수인 자기 쌍대 부호이고, (4)에 의해 $6$이 $4$의 배수여야 하므로 그런 부호는 없습니다. $k = 2$인 예는 $111100$과 $001111$이 생성하는 부호입니다. 겹친 자리가 둘이므로 (3)의 조건이 성립합니다.
:::

---
title: 두 가지로 세기 (곱의 원리)
title_en: Double Counting (Product Principle)
aliases: [이중 세기, 곱의 원리, 곱의 법칙, double counting, counting in two ways, product principle, multiplication principle]
kind: theorem
field: combinatorics
msc: ["05A15"]
level: undergrad
summary: 곱집합 A × B 의 부분집합 R 의 원소의 개수는 a 마다 (a, y) ∈ R 인 y 의 개수를 더해도, b 마다 (x, b) ∈ R 인 x 의 개수를 더해도 얻어진다. a 마다 그런 y 가 m 개씩이면 |R| = |A|·m 이고(곱의 원리), 특히 |A × B| = |A|·|B| 이다.
requires: [set, subset, set-operations, cartesian-product, function, injective-surjective-bijective, recursion-theorem, finite-set, number-of-elements-is-unique, subset-of-finite-set, counting-by-fibres, sum-over-a-finite-set, number-of-elements-of-finite-vector-space, real-number-arithmetic, prime-number, divisibility, well-ordering-principle, even-and-odd]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "3.2 Combining Outcomes, Principle 3.2.8, source/sec_counting-combine-outcomes.ptx:405–416 과 앞뒤 문단 398–403, 418–440; 3.3 Non-Disjoint Outcomes, 소절 Overlaps and the Product Principle, source/sec_counting-non-disjoint.ptx:611–681 (Example 3.3.9, 632–655; Example 3.3.10, 661–677); 3.4 Combinations and Permutations, 소절 The Quotient Principle, source/sec_counting-combperm.ptx:798–848; 1.5 Proofs about Discrete Structures, source/sec_logic-structures.ptx:660–666; 2.1 Problems and Definitions, source/sec_gt-intro.ptx:1112–1123 과 Lemma 2.1.9, 1131–1147; 3.6 Combinatorial Proofs, 소절 More Proofs, source/sec_counting-proofs.ptx:467–497; 3.2 Combining Outcomes, Additional Exercises 2번의 힌트, source/exercises/counting-combine-outcomes.ptx:56–60; 5.1 Sets, Example 5.1.9, source/sec_structures-sets.ptx:1104–1128"
    checked: original
    note: "출처의 Principle 3.2.8(Product Principle)은 '사건 A 가 m 가지로 일어나고 A 의 가능성마다 사건 B 가 정확히 n 가지로 일어나면 \"A 그리고 B\" 는 m·n 가지로 일어난다'는 사건의 꼴이고 증명하지 않는다. 앞 문단(398–403)은 크기가 같은 결과의 집합들에 덧셈 원리를 쓸 때 곱하는 편이 빠르다는 관찰로 이 원리를 끌어내고, 뒤 문단(418–440)은 나무 그림으로 설명한다. 3.3절의 소절(625)은 곱의 원리에서 중요한 것이 '둘째 사건의 결과의 개수가 첫째 사건의 결과에 따라 달라지지 않는 것'이라고 적고, Example 3.3.9 의 풀이(652)는 반복 없는 세 글자 단어에서 둘째 사건의 결과의 집합은 첫째 결과마다 다르지만 그 크기가 바뀌지 않으면 상관없다고 적는다. 이 항목의 (4)는 그것을 R_a 가 a 에 따라 다른 집합이어도 원소의 개수가 m 으로 같으면 된다는 꼴로 진술한 것이다. 반례 '첫째 성분이 둘째 성분 이하인 쌍'은 Example 3.3.10(알파벳 순서의 세 글자 단어에 곱의 원리를 쓸 수 없는 까닭은 둘째 글자의 가짓수가 첫째 글자에 따라 달라지기 때문)과 같은 발상이다. 같은 것을 두 가지로 세어 등식을 얻는 논법은 3.6절 소절 More Proofs(467–497)가 조합적 증명으로 설명한다(두 가지로 답할 수 있는 세기 문제를 찾고, 두 답이 같은 물음의 답이므로 같다고 결론짓는다). 2.1절의 문단(1112–1123)은 K_n 의 변의 개수와 악수 보조정리를 '각 변을 두 번 센다'로 설명하고 Lemma 2.1.9(1131–1147)는 증명 없이 진술하며, 1.5절의 문단(660–666)은 꼭짓점이 15 개이고 차수가 모두 3 인 그래프가 없다는 것을 '연결을 세면 15·3 = 45 인데 각 변을 두 번 세었으므로 변은 45/2 개'로 보인다. 확인 질문 '가로줄 3개, 세로줄 4개인 표의 몇몇 칸에 표시를 하되, 가로줄마다 표시가 정확히 2개이고 세로줄마다 표시의 개수가 같게 할 수 있는가?'는 이 1.5절의 논법과 같은 발상이다. 3.4절의 몫 원리(813–846)는 크기가 같은 동치류로 나누는 것을 말로 설명한다. 예시 '1 부터 6 까지의 약수 쌍'의 6 의 양의 약수 1, 2, 3, 6 은 3.2절 Additional Exercises 2번의 힌트(source/exercises/counting-combine-outcomes.ptx:56–60)가 든 6 의 약수 네 개와 같은 대상이다. 5.1절 Example 5.1.9 의 풀이(1104–1128)는 B = {3, 4, 5} 일 때 |B × B| = 9 를 첫째 좌표가 3, 4, 5 인 쌍이 셋씩 있다는 것으로 세는데, (4)의 A × B 꼴과 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(섬유 이름을 위상수학 2 와 맞춘 것, requires 대조). 자기 검토에서 메모의 부정 주장 4건, 블록 제목 1건, 근거 없던 예시 문장 1건을 고쳤다."
added: 2026-12-02
---

:::statement
집합, 부분집합, 곱집합과 순서쌍, 함수, 전단사는 [[set]], [[subset]], [[cartesian-product|곱집합]], [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다. 유한집합과 "원소를 $n$개 갖는다"는 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 유한집합 위의 합 $\sum_{a \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, [[real-number-arithmetic]]의 (K7)에 의해 원소의 개수를 그 합의 항으로 쓴다.

$A$, $B$가 집합이고 $R \subseteq A \times B$라 하자. $a \in A$와 $b \in B$에 대하여
$$
\begin{aligned}
R_a &= \{y \in B : (a, y) \in R\}, \\
R^b &= \{x \in A : (x, b) \in R\}
\end{aligned}
$$
로 둔다. $R_a$는 $B$의 부분집합이고 $R^b$는 $A$의 부분집합이다. 두 기호는 이 항목 안에서 쓰는 이름이고, 위첨자 $b$는 거듭제곱이 아니다.

1. (첫째 성분으로 나누어 세기) $A$가 유한집합이고 모든 $a \in A$에서 $R_a$가 유한집합이면 $R$은 유한집합이고
   $$
   |R| = \sum_{a \in A} |R_a|
   $$
   이다.
2. (둘째 성분으로 나누어 세기) $B$가 유한집합이고 모든 $b \in B$에서 $R^b$가 유한집합이면 $R$은 유한집합이고
   $$
   |R| = \sum_{b \in B} |R^b|
   $$
   이다.
3. (두 가지로 세기) $A$와 $B$가 유한집합이면 $R$, 모든 $R_a$, 모든 $R^b$는 유한집합이고
   $$
   \sum_{a \in A} |R_a| = |R| = \sum_{b \in B} |R^b|
   $$
   이다.
4. (곱의 원리) $A$가 유한집합이고 $m \ge 0$이 정수이며 모든 $a \in A$에서 $R_a$가 원소를 $m$개 가지면, $R$은 유한집합이고 $|R| = |A| \cdot m$이다. 특히 $A$와 $B$가 유한집합이면 $A \times B$는 유한집합이고 $|A \times B| = |A| \cdot |B|$이다.
5. (개수가 일정한 두 가지 세기) $A$와 $B$가 유한집합이고 $m$, $l$이 $0$ 이상인 정수이며, 모든 $a \in A$에서 $R_a$가 원소를 $m$개 갖고 모든 $b \in B$에서 $R^b$가 원소를 $l$개 가지면 $|A| \cdot m = |B| \cdot l$이다.

(4)의 $|A \times B| = |A| \cdot |B|$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 (7)과 [[number-of-elements-of-finite-vector-space|유한 벡터공간의 원소의 개수]]의 (1)에도 있는 등식이다. 증명에서 정수의 계산에 관하여 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙을, 정수끼리의 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Sets, subsets, Cartesian products and ordered pairs, functions and bijections are as in the entries on sets, subsets, Cartesian products, functions and injections, surjections and bijections. Finite sets and "has $n$ elements" are as in the entry on finite sets, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements. The sum $\sum_{a \in A}$ over a finite set is that of the entry on sums over finite sets, and by (K7) of the entry on real-number arithmetic we use numbers of elements as terms of such sums.

Let $A$ and $B$ be sets and $R \subseteq A \times B$. For $a \in A$ and $b \in B$ put
$$
\begin{aligned}
R_a &= \{y \in B : (a, y) \in R\}, \\
R^b &= \{x \in A : (x, b) \in R\}.
\end{aligned}
$$
Then $R_a$ is a subset of $B$ and $R^b$ is a subset of $A$. These two symbols are names used only in this entry, and the superscript $b$ is not a power.

1. (Counting by first components) If $A$ is a finite set and $R_a$ is a finite set for every $a \in A$, then $R$ is a finite set and
   $$
   |R| = \sum_{a \in A} |R_a|.
   $$
2. (Counting by second components) If $B$ is a finite set and $R^b$ is a finite set for every $b \in B$, then $R$ is a finite set and
   $$
   |R| = \sum_{b \in B} |R^b|.
   $$
3. (Double counting) If $A$ and $B$ are finite sets, then $R$, every $R_a$ and every $R^b$ are finite sets and
   $$
   \sum_{a \in A} |R_a| = |R| = \sum_{b \in B} |R^b|.
   $$
4. (Product principle) If $A$ is a finite set, $m \ge 0$ is an integer and $R_a$ has $m$ elements for every $a \in A$, then $R$ is a finite set and $|R| = |A| \cdot m$. In particular, if $A$ and $B$ are finite sets, then $A \times B$ is a finite set and $|A \times B| = |A| \cdot |B|$.
5. (Double counting with constant counts) If $A$ and $B$ are finite sets, $m$ and $l$ are integers at least $0$, $R_a$ has $m$ elements for every $a \in A$ and $R^b$ has $l$ elements for every $b \in B$, then $|A| \cdot m = |B| \cdot l$.

The equality $|A \times B| = |A| \cdot |B|$ in (4) also appears as (7) of the entry on sums over finite sets and as (1) of the entry on the number of elements of a finite vector space. In the proof we use the accepted laws of integer arithmetic from the entry on the well-ordering principle and the accepted fact that products of integers are integers.
:::

## 직관

가로줄에 $A$의 원소를, 세로줄에 $B$의 원소를 적은 표를 그리고 $(a, b) \in R$인 칸에만 표시를 한다고 생각해 봅시다. $R_a$는 $a$의 가로줄에서 표시가 된 칸의 세로줄 이름들이고, $R^b$는 $b$의 세로줄에서 표시가 된 칸의 가로줄 이름들입니다. 표시의 개수 $|R|$는 가로줄마다 세어 더해도, 세로줄마다 세어 더해도 같습니다. 이것이 (3)입니다. 셈을 두 번 하면 두 계산 결과가 같다는 등식을 얻습니다.

(4)는 가로줄마다 표시의 개수가 같은 경우입니다. 무엇에 표시가 되는지는 가로줄마다 달라도 됩니다. 예를 들어 한 가로줄에서는 둘째와 셋째 세로줄에, 다른 가로줄에서는 넷째와 다섯째 세로줄에 표시가 있어도 개수가 모두 $2$이면 표시는 (가로줄의 수)$\cdot 2$개입니다. 첫째를 고르고 그것에 따라 둘째를 고르는 일에서 둘째의 가짓수가 첫째에 따라 바뀌지 않으면 곱하면 된다는 곱의 원리가 이것입니다.

증명은 표시된 칸에 가로줄의 이름을 대응시키는 함수를 만들어 [[counting-by-fibres|섬유로 나누어 세기]]에 넘깁니다. 한 가로줄의 섬유는 그 가로줄에서 표시된 칸들이고, 그 칸들은 세로줄 이름과 하나씩 짝지어집니다.

## 증명

:::idea
$R$의 원소 $(a, y)$에 첫째 성분 $a$를 대응시키는 함수의 $a$ 위의 섬유는 $R_a$와 전단사로 짝지어지므로, [[counting-by-fibres|섬유로 나누어 세기]]의 (2)가 (1)을 준다. (2)는 두 성분을 맞바꾼 집합에 (1)을 쓴다.
:::

:::hint
$a \in A$이면 $y \in R_a$에 $(a, y)$를 대응시키는 함수가 $R_a$에서 "첫째 성분이 $a$인 $R$의 원소 전체"로 가는 전단사인지 확인해 보세요.
:::

:::hint
(2)에서는 $R' = \{(y, x) \in B \times A : (x, y) \in R\}$로 두면 (1)의 기호로 $R'_b = R^b$입니다.
:::

:::proof
**(1)의 증명.** $R$의 원소 $r$은 $R \subseteq A \times B$이므로 $a \in A$, $y \in B$인 순서쌍 $(a, y)$이고, [[cartesian-product|곱집합]]의 순서쌍의 같음에 의해 그 첫째 성분 $a$는 $r$에서 하나로 정해진다. [[recursion-theorem|재귀 정리]]의 (1)(값으로 정한 함수)에 의해 $r$에 첫째 성분을 대응시키는 함수 $p : R \to A$가 있다.

$a \in A$라 하고 $F_a = p^{-1}(\{a\}) = \{r \in R : p(r) = a\}$로 둔다. $y \in R_a$이면 $(a, y) \in R$이고 그 첫째 성분은 $a$이므로 $(a, y) \in F_a$이다. 따라서 $y$에 $(a, y)$를 대응시키는 함수 $\varphi_a : R_a \to F_a$가 있다(재귀 정리의 (1)). $\varphi_a$는 단사이다. $(a, y) = (a, y')$이면 순서쌍의 같음에 의해 $y = y'$이기 때문이다. $\varphi_a$는 전사이다. $r \in F_a$이면 $r = (a', y)$이고 $a' = p(r) = a$이므로 $r = (a, y) \in R$이고 $y \in B$이어서 $y \in R_a$이고 $\varphi_a(y) = r$이기 때문이다. 따라서 $\varphi_a$는 전단사이다.

$R_a$는 유한집합이므로 원소를 $|R_a|$개 갖고, [[finite-set]]의 (F4)에 의해 $F_a$도 원소를 $|R_a|$개 갖는다. 곧 $|F_a| = |R_a|$이다. 이제 $p : R \to A$에서 $A$는 유한집합이고 모든 섬유 $F_a$가 유한집합이므로, [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 $R$은 유한집합이고
$$
|R| = \sum_{a \in A} |F_a| = \sum_{a \in A} |R_a|
$$
이다. 두 번째 등호는 두 합의 항이 모든 $a$에서 같아 같은 함수의 합이기 때문이다([[function]]의 함수의 같음).

**(2)의 증명.** $R' = \{(y, x) \in B \times A : (x, y) \in R\}$로 두면 $R' \subseteq B \times A$이다. (1)의 기호를 $R'$에 쓰면 $b \in B$에서
$$
\begin{aligned}
R'_b &= \{x \in A : (b, x) \in R'\} \\
&= \{x \in A : (x, b) \in R\} \\
&= R^b
\end{aligned}
$$
이다. $B$는 유한집합이고 모든 $R'_b = R^b$가 유한집합이므로, (1)을 $B$, $A$, $R'$에 쓰면 $R'$은 유한집합이고 $|R'| = \sum_{b \in B} |R^b|$이다.

$(x, y) \in R$에 $(y, x)$를 대응시키는 함수 $s : R \to R'$은 전단사이다. 단사인 것은 $(y, x) = (y', x')$이면 순서쌍의 같음에 의해 $x = x'$, $y = y'$이기 때문이고, 전사인 것은 $(y, x) \in R'$이면 $(x, y) \in R$이고 $s(x, y) = (y, x)$이기 때문이다. $(y, x) \in R'$에 $(x, y)$를 대응시키는 함수 $R' \to R$도 같은 까닭으로 전단사이고, $R'$이 원소를 $|R'|$개 가지므로 (F4)에 의해 $R$도 원소를 $|R'|$개 갖는다. 따라서 $R$은 유한집합이고 $|R| = |R'| = \sum_{b \in B} |R^b|$이다.

**(3)의 증명.** [[sum-over-a-finite-set|유한집합 위의 합]]의 (7)에 의해 $A \times B$는 유한집합이다. $R \subseteq A \times B$, $R_a \subseteq B$, $R^b \subseteq A$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $R$, $R_a$, $R^b$는 모두 유한집합이다. (1)과 (2)에서 두 등식을 얻는다.

**(4)의 증명.** 모든 $R_a$가 원소를 $m$개 가지므로 유한집합이고, (1)에 의해 $R$은 유한집합이며 $|R| = \sum_{a \in A} |R_a|$이다. 항은 모든 $a$에서 $m$이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iv)에 의해 합은 $|A| \cdot m$이고, (K7)에 의해 이것은 정수의 곱이다.

$B$도 유한집합이고 $R = A \times B$이면, $a \in A$에서 $R_a = \{y \in B : (a, y) \in A \times B\} = B$이다($a \in A$이므로 $y \in B$이기만 하면 $(a, y) \in A \times B$이다). 모든 $R_a$가 원소를 $|B|$개 가지므로 앞 문단에 의해 $A \times B$는 유한집합이고 $|A \times B| = |A| \cdot |B|$이다.

**(5)의 증명.** (3)에 의해 $\sum_{a \in A} |R_a| = \sum_{b \in B} |R^b|$이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iv)에 의해 왼쪽은 $|A| \cdot m$이고 오른쪽은 $|B| \cdot l$이다. $\blacksquare$
:::

## 예시와 반례

:::example[1 부터 6 까지의 약수 쌍]
$A = B = \{1, \dots, 6\}$, $R = \{(a, d) \in A \times B : d \mid a\}$([[divisibility|나누어떨어짐]])로 둡시다. $R_a$는 $\{1, \dots, 6\}$에 드는 $a$의 양의 약수 전체입니다. [[prime-number|소수]]의 진술에 의해 $a$의 양의 약수 $d$는 $1 \le d \le a \le 6$이므로, $R_a$는 $a$의 양의 약수 전체이고 그 개수는 $a = 1, \dots, 6$에서 $1, 2, 2, 3, 2, 4$입니다. $R^d$는 $\{1, \dots, 6\}$에 드는 $d$의 배수 전체로
$$
\begin{aligned}
&R^1 = \{1, \dots, 6\}, \\
&R^2 = \{2, 4, 6\}, \quad R^3 = \{3, 6\}
\end{aligned}
$$
이고 $R^4 = \{4\}$, $R^5 = \{5\}$, $R^6 = \{6\}$이어서, 개수는 $6, 3, 2, 1, 1, 1$입니다. (3)에 의해 두 합은 같아야 하고, 실제로 $1 + 2 + 2 + 3 + 2 + 4 = 14 = 6 + 3 + 2 + 1 + 1 + 1$이어서 $|R| = 14$입니다. 약수의 개수를 더하는 계산을 배수의 개수를 더하는 계산으로 바꾼 것입니다.
:::

:::example[가로줄마다 다른 칸에 표시가 둘씩]
$A = \{1, 2, 3, 4\}$, $B = \{1, \dots, 6\}$이고 $R = \{(a, y) \in A \times B : a < y \le a + 2\}$라 합시다. $a \in A$이면 $R_a = \{a + 1, a + 2\}$입니다. $a \le 4$이므로 $a + 2 \le 6$이어서 두 수가 $B$에 들고, $a < y \le a + 2$인 정수 $y$는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5), (L2)에 의해 $a + 1$과 $a + 2$뿐이기 때문입니다. $R_1 = \{2, 3\}$, $R_4 = \{5, 6\}$처럼 집합은 $a$마다 다르지만 모두 원소를 $2$개 가지므로 (4)에 의해 $|R| = 4 \cdot 2 = 8$입니다. 실제로 $R$은 $(1, 2)$, $(1, 3)$, $(2, 3)$, $(2, 4)$, $(3, 4)$, $(3, 5)$, $(4, 5)$, $(4, 6)$의 여덟 쌍입니다.
:::

:::counterexample[첫째 성분이 둘째 성분 이하인 쌍]
$A = B = \{1, 2, 3\}$이고 $R = \{(a, y) \in A \times B : a \le y\}$이면 $R_1 = \{1, 2, 3\}$, $R_2 = \{2, 3\}$, $R_3 = \{3\}$입니다. $R_a$의 개수가 $a$에 따라 $3, 2, 1$로 달라서 (4)의 가정이 성립하지 않습니다. 첫째 가로줄의 개수 $3$을 모든 가로줄에 쓰면 $|A| \cdot 3 = 9$이지만, (1)에 의해 $|R| = 3 + 2 + 1 = 6$입니다. 둘째 성분으로 세어도 $R^1 = \{1\}$, $R^2 = \{1, 2\}$, $R^3 = \{1, 2, 3\}$이어서 (2)에 의해 $1 + 2 + 3 = 6$입니다.
:::

## 확인 질문

:::check[가로줄 3개, 세로줄 4개인 표의 몇몇 칸에 표시를 하되, 가로줄마다 표시가 정확히 2개이고 세로줄마다 표시의 개수가 같게 할 수 있는가?]
할 수 없습니다. $A$를 가로줄 3개, $B$를 세로줄 4개의 집합으로, $R$을 표시된 칸 $(a, b)$의 집합으로 보면, 모든 세로줄의 표시가 $l$개일 때 (5)에 의해 $3 \cdot 2 = 4 \cdot l$, 곧 $4l = 6$이어야 합니다. 정수 $l$은 [[well-ordering-principle]]의 (Z5)와 [[prime-number]]의 (Z1)에 의해 $l \le 1$이거나 $l \ge 2$입니다. $l \le 1$이면 (Z3)에 의해 $4l \le 4$이고 $4 < 6$이며, $l \ge 2$이면 (Z3)에 의해 $4l \ge 8$이고 $8 > 6$이므로, 어느 쪽이든 (Z6)에 의해 $4l < 6$이거나 $4l > 6$이어서 (Z5)에 의해 $4l \ne 6$입니다. 그런 정수 $l$은 없습니다.
:::

:::check[$A = \emptyset$이고 $B$가 원소를 5개 갖는 집합이면 $A \times B$는 원소를 몇 개 갖는가?]
(4)에 의해 $|A \times B| = |A| \cdot |B| = 0 \cdot 5 = 0$이므로, [[finite-set]]의 (F2)에 의해 $A \times B = \emptyset$입니다. 실제로 $A \times B$의 원소는 첫째 성분이 $A$에 드는 순서쌍인데 $A$에는 원소가 없습니다.
:::

---
title: 추이 폐포
title_en: Transitive Closure
aliases: [추이적 폐포, 추이적 닫힘, 반사 추이 폐포, 추이 폐포의 성질, transitive closure, reflexive transitive closure]
kind: theorem
field: logic-foundations
msc: ["03E20"]
level: undergrad
summary: 관계 R을 포함하는 가장 작은 추이적 관계는 R을 따라 한 걸음 이상으로 갈 수 있는 쌍을 모두 모은 것이다. 여기에 제자리인 쌍을 더하면 R을 포함하는 반사적이고 추이적인 관계 가운데 가장 작은 것이 된다.
requires: [set, subset, set-operations, cartesian-product, relation, properties-of-relations, inverse-function, composition-of-relations, powers-of-a-relation, reflexive-and-symmetric-closure, divisibility, well-ordering-principle, prime-number, even-and-odd]
proof: full
sources:
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "6.5절 Closure Operations on Relations, 소절 Transitive Closure, S65.xml:6–24, 연습 2, S65.xml:182, 연습 3, S65.xml:188, 연습 6, S65.xml:340, 연습 7, S65.xml:356"
    checked: original
    note: "출처는 추이 폐포를 r⁺ 로 쓴다. 이 사이트에서는 R⁺ 가 부분순서 항목에서 다른 뜻으로 쓰이므로 tc(R)로 쓴다. 출처는 {1, 2, 3, 4} 위의 다음 수 관계를 들어 거듭제곱의 합집합이 나오는 까닭을 설명하고, 연습 3(b)에서 길이가 0 이 아닌 유한한 길로 닿는 것과 같다는 사실을 그 연습의 관계에서 확인하게 한다. (3)의 tc(tc(R)) = tc(R)은 연습 7(a), (5)의 대칭적인 경우는 연습 7(b)의 풀이에 있는 주장이다. 예시 '다음 수로 가는 관계의 추이 폐포'는 연습 6(a)와 같다. 예시 '몫이 소수인 쌍에서 나누어떨어짐으로'는 연습 2 와 집합만 다르다. 연습 2 의 풀이는 {1, 2, 3, 4, 6, 12} 위의 답을 a ≤ b 이고 a | b 인 쌍 전체로 적어 a = b 인 쌍도 넣는다. 이 항목의 예시에서는 걸음마다 수가 커지므로 a = b 인 쌍이 추이 폐포에 들지 않는다. 반례 '한 번만 더해서는 모자라는 예'는 출처가 본문에서 드는 {1, 2, 3, 4} 위의 다음 수 관계와 같은 대상이고, (1, 4)가 빠진다는 것도 같다. 연습 7(b)는 대칭적인 관계의 추이 폐포가 늘 대칭적이고 반사적인지를 묻는다. tc(R)이 동치관계인지를 묻는 확인 질문과 같은 발상이다."
  - ref: open-logic-project-text
    loc: "Operations on Relations 절, Definition (Transitive closure), 그 뒤의 Example 과 Problem, content/sets-functions-relations/relations/operations.tex:50–69"
    checked: original
    note: "출처는 추이 폐포를 거듭제곱 R¹, R², … 의 합집합으로 정의하고, 그것이 추이적임을 보이는 것을 문제로 둔다. 여기에 항등관계를 더한 것을 reflexive transitive closure 라 부르고 R* 로 쓴다. 예시 '다음 수로 가는 관계의 추이 폐포'는 출처의 Example 과 같은 관계이다."
  - ref: mathlib4-relations-boolean-algebras-stirling
    loc: "Mathlib/Logic/Relation.lean:626, TransGen 의 IsTrans; 678, transGen_eq_self; 704, TransGen.mono; 707, transGen_minimal; 716, transGen_swap; 730, reflTransGen_iff_eq_or_transGen"
    checked: original
    note: "(1), (3), (5)와 (4)의 앞부분에 해당하는 형식 증명이다."
  - ref: erickson-algorithms
    loc: "6장 Depth-First Search, Exercises, 6번, p.246; 9장 All-Pairs Shortest Paths, Exercises, 10번, p.323"
    checked: original
    note: "두 문제는 유향 그래프의 추이 폐포를, u 에서 v 로 가는 유향 길이 있을 때 u 에서 v 로 변을 두는 그래프로 정한다. 이 항목의 (2)처럼 길로 정한 것이다. 문제는 추이 폐포를 계산하는 알고리즘을 묻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$A$는 집합이고 $R$은 $A$ 위의 [[relation|관계]]이다. 거듭제곱 $R^n$과 $R$의 길은 [[powers-of-a-relation|관계의 거듭제곱과 길]]의 것이고, 추이 폐포라는 말과 $\operatorname{rc}(R) = R \cup i_A$는 [[reflexive-and-symmetric-closure|관계의 폐포]]의 것이다.
$$
\begin{aligned}
&\operatorname{tc}(R) = \{(x, y) \in A \times A : \\
&\quad x R^n y \text{인 정수 } n \ge 1 \text{이 있다}\}
\end{aligned}
$$
로 둔다. 곧 $\operatorname{tc}(R)$은 $R, R^2, R^3, \dots$을 모두 합친 집합이다. 다음이 성립한다.

1. (가장 작은 추이적 관계) $\operatorname{tc}(R)$은 $R$의 추이 폐포이다. 곧 $\operatorname{tc}(R)$은 추이적이고 $R \subseteq \operatorname{tc}(R)$이며, $S$가 추이적이고 $R \subseteq S$이면 $\operatorname{tc}(R) \subseteq S$이다.
2. (길로 읽기) $(x, y) \in \operatorname{tc}(R)$인 것은 정확히 $x$에서 $y$로 가는 길이 $1$ 이상인 $R$의 길이 있을 때이다.
3. (추이적인 관계) $R$이 추이적인 것은 정확히 $\operatorname{tc}(R) = R$일 때이다. 특히 $\operatorname{tc}(\operatorname{tc}(R)) = \operatorname{tc}(R)$이다. $R \subseteq S$이면 $\operatorname{tc}(R) \subseteq \operatorname{tc}(S)$이다.
4. (제자리까지 넣기) $i_A \cup \operatorname{tc}(R)$은 $x R^n y$인 정수 $n \ge 0$이 있는 쌍 $(x, y)$ 전체의 집합이고, $R$을 포함하는 반사적이고 추이적인 관계 가운데 가장 작다. 또
   $$
   \begin{aligned}
   i_A \cup \operatorname{tc}(R) &= \operatorname{rc}(\operatorname{tc}(R)) \\
   &= \operatorname{tc}(\operatorname{rc}(R))
   \end{aligned}
   $$
   이다.
5. (역관계와 대칭성) $\operatorname{tc}(R^{-1}) = \operatorname{tc}(R)^{-1}$이다. $R$이 대칭적이면 $\operatorname{tc}(R)$도 대칭적이다.
6. (한 걸음을 떼어 내기) $T = i_A \cup \operatorname{tc}(R)$이라 하면 $\operatorname{tc}(R) = R \circ T = T \circ R$이다.
:::

:::english
Let $A$ be a set and $R$ a relation on $A$. The powers $R^n$ and paths of $R$, the notion of transitive closure, and $\operatorname{rc}(R) = R \cup i_A$ are as defined earlier. Put
$$
\begin{aligned}
&\operatorname{tc}(R) = \{(x, y) \in A \times A : \\
&\quad x R^n y \text{ for some integer } n \ge 1\}.
\end{aligned}
$$
That is, $\operatorname{tc}(R)$ is the union of $R, R^2, R^3, \dots$. The following hold.

1. (The smallest transitive relation) $\operatorname{tc}(R)$ is the transitive closure of $R$. That is, $\operatorname{tc}(R)$ is transitive, $R \subseteq \operatorname{tc}(R)$, and if $S$ is transitive with $R \subseteq S$, then $\operatorname{tc}(R) \subseteq S$.
2. (In terms of paths) $(x, y) \in \operatorname{tc}(R)$ exactly when there is a path of $R$ of length at least $1$ from $x$ to $y$.
3. (Transitive relations) $R$ is transitive exactly when $\operatorname{tc}(R) = R$. In particular $\operatorname{tc}(\operatorname{tc}(R)) = \operatorname{tc}(R)$. If $R \subseteq S$, then $\operatorname{tc}(R) \subseteq \operatorname{tc}(S)$.
4. (Including the starting point) $i_A \cup \operatorname{tc}(R)$ is the set of all pairs $(x, y)$ such that $x R^n y$ for some integer $n \ge 0$, and it is the smallest relation that contains $R$ and is both reflexive and transitive. Moreover
   $$
   \begin{aligned}
   i_A \cup \operatorname{tc}(R) &= \operatorname{rc}(\operatorname{tc}(R)) \\
   &= \operatorname{tc}(\operatorname{rc}(R)) .
   \end{aligned}
   $$
5. (Inverse and symmetry) $\operatorname{tc}(R^{-1}) = \operatorname{tc}(R)^{-1}$. If $R$ is symmetric, then $\operatorname{tc}(R)$ is symmetric.
6. (Splitting off one step) If $T = i_A \cup \operatorname{tc}(R)$, then $\operatorname{tc}(R) = R \circ T = T \circ R$.
:::

## 직관

섬마다 다음 섬으로 가는 배편이 적힌 표가 있다고 합시다. 표에는 바로 가는 편만 있습니다. 여행하는 사람이 알고 싶은 것은 "갈아타서라도 갈 수 있는가"입니다. 갈 수 있는 쌍을 모두 적은 표가 추이 폐포입니다.

이 표를 두 가지로 설명할 수 있습니다. 하나는 안에서 쌓아 올리는 것입니다. 한 번에 가는 쌍, 한 번 갈아타서 가는 쌍, 두 번 갈아타서 가는 쌍을 차례로 모읍니다. 다른 하나는 밖에서 조이는 것입니다. 배편을 모두 담으면서 추이적인 표는 여럿인데, 그 가운데 가장 작은 것입니다. (1)은 두 설명이 같은 표를 준다고 말합니다.

배를 한 번도 타지 않은 것은 넣지 않습니다. 그래서 $(x, x)$가 $\operatorname{tc}(R)$에 드는 것은 한 걸음 이상 걸어 제자리로 돌아올 수 있을 때뿐입니다. 제자리까지 넣고 싶으면 (4)처럼 $i_A$를 더합니다. [[confluence-of-a-relation|합류하는 관계]]에서 여러 걸음 $\twoheadrightarrow$라 부르는 것이 바로 이 $i_A \cup \operatorname{tc}(\to)$입니다.

## 증명

:::idea
두 길을 이어 붙이면 다시 길이므로 $\operatorname{tc}(R)$은 추이적이다. 거꾸로 추이적인 관계는 자기 거듭제곱을 모두 담으므로, $R$을 담는 순간 $\operatorname{tc}(R)$까지 담는다.
:::

:::hint
$x R^m y$이고 $y R^n z$이면 $x$와 $z$는 어떤 거듭제곱으로 관계있습니까? [[powers-of-a-relation|관계의 거듭제곱과 길]]의 (2)를 보세요.
:::

:::hint
가장 작다는 것은 $R \subseteq S$에서 $R^n \subseteq S^n$을 얻고, $S$가 추이적이라는 것에서 $S^n \subseteq S$를 얻으면 나옵니다.
:::

:::proof
아래에서 '거듭제곱의 (k)'는 [[powers-of-a-relation|관계의 거듭제곱과 길]]의 (k)이고, '폐포의 (k)'는 [[reflexive-and-symmetric-closure|관계의 폐포]]의 (k)이다.

**(1)** $R = R^1$이므로 $R \subseteq \operatorname{tc}(R)$이다. $(x, y), (y, z) \in \operatorname{tc}(R)$이면 $x R^m y$이고 $y R^n z$인 정수 $m, n \ge 1$이 있다. 그러면 $(x, z) \in R^n \circ R^m$이고, 거듭제곱의 (2)에 의해 이것은 $R^{n+m}$이다. $n + m \ge 1$이므로 $(x, z) \in \operatorname{tc}(R)$이다. 곧 $\operatorname{tc}(R)$은 추이적이다.

$S$가 추이적이고 $R \subseteq S$라 하자. $n \ge 1$이면 거듭제곱의 (4)와 (5)의 (i)에 의해 $R^n \subseteq S^n \subseteq S$이다. 모든 $n \ge 1$에서 그러하므로 $\operatorname{tc}(R) \subseteq S$이다.

**(2)** 거듭제곱의 (1)에 의해 $x R^n y$인 것은 길이 $n$인 길이 있는 것과 같다.

**(3)** (1)에 의해 $\operatorname{tc}(R)$은 추이적이므로, $\operatorname{tc}(R) = R$이면 $R$은 추이적이다. $R$이 추이적이면 폐포의 (1)에 의해 $R$의 추이 폐포는 $R$이고, 그것은 (1)에 의해 $\operatorname{tc}(R)$이다. $\operatorname{tc}(R)$은 추이적이므로 이것을 $\operatorname{tc}(R)$에 쓰면 $\operatorname{tc}(\operatorname{tc}(R)) = \operatorname{tc}(R)$이다. 마지막 문장은 (1)과 폐포의 (1)에서 나온다.

**(4)** $T = i_A \cup \operatorname{tc}(R)$이라 하자. $R^0 = i_A$이므로 $(x, y) \in T$인 것은 $x R^n y$인 $n \ge 0$이 있는 것과 같다. $T$는 $i_A$와 $R$을 포함하므로 반사적이고 $R$을 포함한다. $x R^m y$이고 $y R^n z$이며 $m, n \ge 0$이면 거듭제곱의 (2)에 의해 $x R^{n+m} z$이므로 $T$는 추이적이다. $S$가 반사적이고 추이적이며 $R \subseteq S$이면 $i_A \subseteq S$이고 (1)에 의해 $\operatorname{tc}(R) \subseteq S$이므로 $T \subseteq S$이다.

폐포의 (3)에 의해 $\operatorname{rc}(\operatorname{tc}(R)) = \operatorname{tc}(R) \cup i_A = T$이다. 이제 $U = \operatorname{tc}(\operatorname{rc}(R))$이라 하자. $T$는 추이적이고 $\operatorname{rc}(R) = R \cup i_A \subseteq T$이므로 (1)에 의해 $U \subseteq T$이다. 거꾸로 $U$는 추이적이고 $i_A$와 $R$을 포함하므로, 방금 보인 $T$의 최소성에 의해 $T \subseteq U$이다. 따라서 $U = T$이다.

**(5)** $(x, y) \in \operatorname{tc}(R^{-1})$인 것은 $(x, y) \in (R^{-1})^n$인 $n \ge 1$이 있는 것이고, 거듭제곱의 (3)에 의해 이것은 $(y, x) \in R^n$인 $n \ge 1$이 있는 것, 곧 $(y, x) \in \operatorname{tc}(R)$과 같다. 이것이 $(x, y) \in \operatorname{tc}(R)^{-1}$의 뜻이다. $R$이 대칭적이면 [[composition-of-relations|관계의 합성]]의 (7)의 (ii)에 의해 $R^{-1} = R$이므로 $\operatorname{tc}(R)^{-1} = \operatorname{tc}(R^{-1}) = \operatorname{tc}(R)$이고, 같은 (ii)에 의해 $\operatorname{tc}(R)$은 대칭적이다.

**(6)** $(x, y) \in R \circ T$인 것은 (4)에 의해 $x R^n z$이고 $z R y$인 $n \ge 0$과 $z \in A$가 있는 것, 곧 $(x, y) \in R \circ R^n = R^{n+1}$인 $n \ge 0$이 있는 것이다. $n + 1$은 $1$ 이상인 정수를 모두 지나므로 이것은 $(x, y) \in \operatorname{tc}(R)$과 같다. 거듭제곱의 (2)에 의해 $R^{n+1} = R^n \circ R$이기도 하므로, 같은 논증으로 $(x, y) \in T \circ R$인 것, 곧 $x R z$이고 $z R^n y$인 $z$와 $n \ge 0$이 있는 것도 $(x, y) \in \operatorname{tc}(R)$과 같다.
:::

## 예시와 반례

:::example[네 섬의 배편]
$A = \{1, 2, 3, 4\}$, $R = \{(1, 2), (2, 3), (4, 3)\}$이라 합시다. 한 번 갈아타서 가는 것은 $1 \to 2 \to 3$뿐이므로 $R^2 = \{(1, 3)\}$이고, $3$에서 나가는 편이 없으므로 $R^3 = \emptyset$이며 그 뒤의 거듭제곱도 모두 공집합입니다. 그러므로
$$\operatorname{tc}(R) = \{(1, 2), (2, 3), (4, 3), (1, 3)\}$$
입니다. 새로 생긴 쌍은 $(1, 3)$ 하나입니다. $(1, 1)$ 같은 쌍은 들지 않습니다. 여기에 대각선 네 쌍을 더한 $8$개의 쌍이 (4)의 관계입니다.
:::

:::example[다음 수로 가는 관계의 추이 폐포]
$\mathbb{Z}$ 위에서 $x R y$를 $y = x + 1$로 정하면 $\operatorname{tc}(R)$은 $<$입니다. 먼저 $R \subseteq {<}$이고 $<$는 추이적이므로(각각 [[well-ordering-principle|정렬 원리]]의 (L3)과 (Z6)) (1)에 의해 $\operatorname{tc}(R) \subseteq {<}$입니다. 거꾸로 $x < y$라 하고 $n = y - x$라 합시다. $n$은 정수이고([[even-and-odd|짝수와 홀수]]에서 받아들인 사실) $n > 0$이므로 [[prime-number|소수]] 항목의 (Z1)에 의해 $n \ge 1$입니다. $x, x + 1, \dots, x + n = y$는 길이 $n$인 길이므로 (2)에 의해 $(x, y) \in \operatorname{tc}(R)$입니다. 같은 까닭으로 (4)의 관계는 $\le$입니다.
:::

:::example[몫이 소수인 쌍에서 나누어떨어짐으로]
$A = \{1, 2, 3, 6, 9, 18\}$은 $18$의 양의 약수 전체입니다. $A$ 위에서 $a R b$를 "어떤 소수 $p$에서 $b = ap$"로 정하면
$$
\begin{aligned}
R = \{&(1, 2), (1, 3), (2, 6), (3, 6), \\
&(3, 9), (6, 18), (9, 18)\}
\end{aligned}
$$
입니다. 두 걸음에 새로 가는 쌍은 $(1, 6), (1, 9), (2, 18), (3, 18)$이고, 세 걸음에 가는 쌍은 $(1, 18)$뿐이며, $18$에서는 나갈 수 없어 네 걸음은 없습니다. 모두 합치면 $12$쌍이고, 이것은 $A$에서 $a \mid b$이고 $a \ne b$인 쌍 전체입니다. $1$에서 $5$쌍, $2$에서 $6$과 $18$로 $2$쌍, $3$에서 $6, 9, 18$로 $3$쌍, $6$과 $9$에서 $18$로 한 쌍씩입니다. 한 걸음마다 수가 커지므로 $(a, a)$는 들지 않습니다. $a \mid b$라는 관계 전체를 얻으려면 (4)처럼 $i_A$를 더해야 합니다.
:::

:::counterexample[한 번만 더해서는 모자라는 예]
$R \cup R^2$이 늘 추이적인 것은 아닙니다. $\{1, 2, 3, 4\}$ 위의 $R = \{(1, 2), (2, 3), (3, 4)\}$에서 $R \cup R^2 = \{(1, 2), (2, 3), (3, 4), (1, 3), (2, 4)\}$입니다. 여기에는 $(1, 3)$과 $(3, 4)$가 있지만 $(1, 4)$가 없습니다. 쌍을 더하면서 새로 이어지는 길이 생겼기 때문입니다.
:::

## 확인 질문

:::check[$A = \{1, 2, 3\}$ 위의 $R = \{(1, 2), (2, 1)\}$에서 $\operatorname{tc}(R)$을 구하라. $\operatorname{tc}(R)$은 동치관계인가?]
$1 \to 2 \to 1$과 $2 \to 1 \to 2$가 있으므로 $\operatorname{tc}(R) = \{(1, 2), (2, 1), (1, 1), (2, 2)\}$입니다. 이 집합은 $\{1, 2\}$의 원소끼리의 쌍을 모두 담고 있어 추이적입니다. 대칭적이기도 합니다((5)). 그러나 $(3, 3)$이 없으므로 반사적이 아니고, 동치관계가 아닙니다.
:::

:::check[$\operatorname{tc}(R \cup S) = \operatorname{tc}(R) \cup \operatorname{tc}(S)$가 언제나 성립하는가?]
아닙니다. $\{1, 2, 3\}$ 위에서 $R = \{(1, 2)\}$, $S = \{(2, 3)\}$이면 둘 다 추이적이므로 (3)에 의해 오른쪽은 $\{(1, 2), (2, 3)\}$입니다. 왼쪽에는 $1 \to 2 \to 3$에서 나오는 $(1, 3)$이 더 있습니다. 오른쪽이 왼쪽에 포함되는 것은 (3)의 마지막 문장에서 나옵니다.
:::

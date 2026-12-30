---
title: 정상집합
title_en: "Stationary Sets"
aliases: [stationary set, 스테이셔너리 집합, 정상인 부분집합]
kind: definition
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "비가산인 정칙 정렬집합에서 모든 닫힌 비유계 집합과 만나는 집합을 정상집합으로 정한다. 정상이 아닌 집합을 적게 모은 합집합이 정상이 아닌 조건을 밝히고, 공종도가 정해진 극한 원소 전체가 정상집합임을 증명하여 서로소인 두 정상집합의 예를 얻는다."
requires: [closed-unbounded-set, regular-and-singular-cardinals, cofinality, order-type-in-a-hartogs-set, well-ordered-set, finite-ordinals-and-omega, aleph-numbers, intersections-of-closed-unbounded-sets, regularity-of-the-next-cardinal, initial-ordinals, successor-limit-and-supremum-of-ordinals, normal-functions-on-well-ordered-sets, cofinality-of-aleph-limits, countable-ordinals, next-cardinal-after-a-well-orderable-set, cardinality-of-products-and-function-sets]
sources:
  - ref: mathlib4-set-theory
    loc: "IsStationary, not_isStationary_iff, IsStationary.mono, IsStationary.isCofinal, IsClub.isStationary, isStationary_iUnion_iff, isStationary_union_iff, SetTheory/Cardinal/Cofinality/Club.lean:289, 292, 296, 310, 375, 390, 410"
    checked: original
    note: "정의는 출처와 같다. 차례로 (2), (1)의 (ii), (1)의 (i), (1)의 (i), (3), (2)에 대응한다. 출처는 (3)에서 집합마다 피하는 닫힌 비유계 집합을 선택으로 고른다. 여기서는 그런 집합의 족이나 멱집합의 정렬을 가정으로 두었다."
  - ref: mathlib4-set-theory
    loc: "cof_map_of_isNormal, SetTheory/Cardinal/Cofinality/Ordinal.lean:211"
    checked: original
    note: "정규함수가 극한에서 공종도를 바꾸지 않는다는 정리이다. (4)의 증명의 핵심이 이것이다. (4)와 (5)의 증명은 이 항목에서 적은 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
닫힌 비유계 집합과 비유계는 [[closed-unbounded-set|닫힌 비유계 집합]]의 것이고, 정칙 정렬집합과 정칙 기수는 [[regular-and-singular-cardinals|정칙과 특이]], $\operatorname{cf}_X$는 [[cofinality|공종도]], $\operatorname{ot}_X$는 [[order-type-in-a-hartogs-set|순서형과 서수]], 정렬할 수 있다는 것과 극한 원소는 [[well-ordered-set|정렬집합]], $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]], $\aleph_1$은 [[aleph-numbers|알레프]]의 것이다. $(W, \preceq)$는 비가산인 정칙 정렬집합이다.

**정상집합.** $S \subseteq W$가 $W$의 **정상집합**(stationary set)인 것은 정확히 $W$의 모든 닫힌 비유계 집합 $C$에 대하여 $S \cap C \ne \emptyset$일 때이다. 다음이 성립한다.

1. (기본 성질)
   - (i) 닫힌 비유계 집합은 정상집합이고, 정상집합은 비유계이다.
   - (ii) $S$가 정상집합이고 $S \subseteq T \subseteq W$이면 $T$도 정상집합이다.
   - (iii) $S$가 정상집합이고 $C$가 닫힌 비유계 집합이면 $S \cap C$는 정상집합이다.
2. (정상이 아닌 집합) $S \subseteq W$가 정상집합이 아닌 것은 정확히 $S \cap C = \emptyset$인 닫힌 비유계 집합 $C$가 있을 때이다. $S, T \subseteq W$이고 $S \cup T$가 정상집합이면 $S$와 $T$ 가운데 적어도 하나는 정상집합이다.
3. (적은 개수의 합집합) $I$가 정렬할 수 있는 집합이고 $|I| < |W|$이며 $S : I \to \mathscr{P}(W)$가 함수라 하자.
   - (i) 모든 $i \in I$에서 $C_i$가 $S_i \cap C_i = \emptyset$인 닫힌 비유계 집합이 되는 함수 $C : I \to \mathscr{P}(W)$가 있으면 $\bigcup_{i \in I} S_i$는 정상집합이 아니다.
   - (ii) $\mathscr{P}(W)$를 정렬할 수 있고 모든 $i \in I$에서 $S_i$가 정상집합이 아니면 $\bigcup_{i \in I} S_i$는 정상집합이 아니다.
4. (공종도로 나눈 극한 원소) $X$가 $|W| \le |X|$인 집합이고 $\mu$가 $\mu \prec \operatorname{ot}_X(W)$인 $X$의 정칙 기수라 하자. 이 부등식은 $H(X)_{\prec \mu}$가 $W$보다 짧다는 것과 같다. $W$의 부분집합
   $$
   \begin{aligned}
   E_\mu = \{&w \in W : \\
   &w \text{는 극한 원소}, \\
   &\operatorname{cf}_X(W_{\prec w}) = \mu\}
   \end{aligned}
   $$
   는 정상집합이다. $\mu'$도 그런 정칙 기수이고 $\mu \ne \mu'$이면 $E_\mu \cap E_{\mu'} = \emptyset$이다. $W$의 극한 원소는 모두 그런 $\mu$ 가운데 정확히 하나의 $E_\mu$에 속한다. $\omega$는 언제나 그런 $\mu$이다.
5. (정상이지만 닫힌 비유계가 아닌 집합) $\mathscr{P}(H(\mathbb{N}))$을 정렬할 수 있다고 하자. 그러면 $W = H(H(\mathbb{N}))$은 비가산인 정칙 정렬집합이다. $X = W$로 두면 $\aleph_1$은 $\aleph_1 \prec \operatorname{ot}_X(W)$인 $X$의 정칙 기수이고, $E_\omega$와 $E_{\aleph_1}$은 $W$의 서로소인 정상집합이며 둘 다 닫힌 비유계 집합이 아니다.
:::

:::english
Closed unbounded sets, regular well-ordered sets and regular cardinals, $\operatorname{cf}_X$, $\operatorname{ot}_X$, well-orderability, limit elements, $\omega$ and $\aleph_1$ are as in the earlier entries. $(W, \preceq)$ is an uncountable regular well-ordered set.

**Stationary sets.** A subset $S \subseteq W$ is a **stationary set** of $W$ if and only if $S \cap C \ne \emptyset$ for every closed unbounded set $C$ of $W$. The following hold.

1. (Basic properties)
   - (i) Closed unbounded sets are stationary, and stationary sets are unbounded.
   - (ii) If $S$ is stationary and $S \subseteq T \subseteq W$, then $T$ is stationary.
   - (iii) If $S$ is stationary and $C$ is a closed unbounded set, then $S \cap C$ is stationary.
2. (Sets that are not stationary) A subset $S \subseteq W$ is not stationary if and only if there is a closed unbounded set $C$ with $S \cap C = \emptyset$. If $S, T \subseteq W$ and $S \cup T$ is stationary, then at least one of $S$ and $T$ is stationary.
3. (Unions of few sets) Let $I$ be a well-orderable set with $|I| < |W|$ and $S : I \to \mathscr{P}(W)$ a function.
   - (i) If there is a function $C : I \to \mathscr{P}(W)$ such that $C_i$ is a closed unbounded set with $S_i \cap C_i = \emptyset$ for every $i \in I$, then $\bigcup_{i \in I} S_i$ is not stationary.
   - (ii) If $\mathscr{P}(W)$ is well-orderable and $S_i$ is not stationary for every $i \in I$, then $\bigcup_{i \in I} S_i$ is not stationary.
4. (Limit elements sorted by cofinality) Let $X$ be a set with $|W| \le |X|$ and $\mu$ a regular cardinal of $X$ with $\mu \prec \operatorname{ot}_X(W)$. This inequality says the same as that $H(X)_{\prec \mu}$ is shorter than $W$. The subset
   $$
   \begin{aligned}
   E_\mu = \{&w \in W : \\
   &w \text{ a limit element}, \\
   &\operatorname{cf}_X(W_{\prec w}) = \mu\}
   \end{aligned}
   $$
   of $W$ is stationary. If $\mu'$ is another such regular cardinal and $\mu \ne \mu'$, then $E_\mu \cap E_{\mu'} = \emptyset$. Every limit element of $W$ belongs to $E_\mu$ for exactly one such $\mu$. The ordinal $\omega$ is always such a $\mu$.
5. (Stationary sets that are not closed unbounded) Suppose $\mathscr{P}(H(\mathbb{N}))$ is well-orderable. Then $W = H(H(\mathbb{N}))$ is an uncountable regular well-ordered set. With $X = W$, $\aleph_1$ is a regular cardinal of $X$ with $\aleph_1 \prec \operatorname{ot}_X(W)$, and $E_\omega$ and $E_{\aleph_1}$ are disjoint stationary sets of $W$, neither of which is a closed unbounded set.
:::

## 직관

닫힌 비유계 집합이 "거의 전체"라면 정상집합은 "무시할 수 없는" 집합입니다. 거의 전체인 집합을 어떻게 잡아도 피하지 못하는 집합이기 때문입니다. 정상이 아닌 집합은 어떤 거의 전체인 집합이 비켜 가는 집합이고, 측도에서 측도가 $0$인 집합이 하는 일을 합니다. 세 층의 크기를 순서대로 적으면 닫힌 비유계이면 정상이고, 정상이면 비유계입니다.

"정상"은 stationary를 옮긴 말입니다. 마르코프 연쇄의 [[stationary-distribution|정상분포]]와 같은 영어 낱말이지만 뜻은 관계가 없습니다. 여기서는 시간이 흘러도 변하지 않는다는 뜻이 아닙니다.

(4)는 정상집합을 눈으로 보여 줍니다. 닫힌 비유계 집합의 원소에 차례로 번호를 매기고 $\mu$번째 자리로 가면, 그 자리는 $\mu$ 걸음으로 다가가는 자리입니다. 그래서 닫힌 비유계 집합은 어떤 공종도의 극한 원소도 빠뜨리지 못합니다. $W$가 충분히 길어서 공종도가 두 가지 이상 나오면 극한 원소들이 서로소인 정상집합으로 갈라집니다. 닫힌 비유계 집합 두 개는 서로소일 수 없으므로 여기서 두 개념이 갈립니다.

## 증명

:::idea
기본 성질은 두 닫힌 비유계 집합의 교집합이 닫힌 비유계라는 것에서 나옵니다. (4)는 닫힌 비유계 집합의 번호 매기기가 정규함수이고 정규함수가 극한에서 공종도를 지킨다는 것을 씁니다.
:::

:::proof
"닫힘 (n)"은 [[closed-unbounded-set|닫힌 비유계 집합]], "교집합 (n)"은 [[intersections-of-closed-unbounded-sets|닫힌 비유계 집합의 교집합]], "정칙 (n)"은 [[regular-and-singular-cardinals|정칙과 특이]], "순서형 (n)"은 [[order-type-in-a-hartogs-set|순서형과 서수]], "다음 기수 (n)"은 [[regularity-of-the-next-cardinal|다음 기수의 정칙성]]의 번호이다.

**1의 증명.** (i) $C$가 닫힌 비유계 집합이면 교집합 (2)에 의해 모든 닫힌 비유계 집합 $C'$에서 $C \cap C' \ne \emptyset$이므로 $C$는 정상집합이다. $S$가 정상집합이고 $w \in W$이면 $\{x \in W : w \prec x\}$가 닫힌 비유계 집합이므로(닫힘 (4)의 (i)) $w \prec x$인 $x \in S$가 있다. 따라서 $w$는 $S$의 상계가 아니고 $S$는 비유계이다. (ii) $S \cap C \subseteq T \cap C$이다. (iii) $C'$이 닫힌 비유계 집합이면 $C \cap C'$도 그러하므로 $(S \cap C) \cap C' = S \cap (C \cap C') \ne \emptyset$이다.

**2의 증명.** 첫 문장은 정의를 부정한 것이다. $S$와 $T$가 둘 다 정상집합이 아니면 $S \cap C = \emptyset$, $T \cap C' = \emptyset$인 닫힌 비유계 집합 $C$, $C'$이 있다. $C \cap C'$은 닫힌 비유계 집합이고 $S \cup T$와 만나지 않으므로 $S \cup T$는 정상집합이 아니다.

**3의 증명.** (i) 교집합 (1)에 의해 $E = \bigcap_{i \in I} C_i$는 닫힌 비유계 집합이다. $w \in E$이면 모든 $i$에서 $w \in C_i$이므로 $w \notin S_i$이다. 따라서 $E$는 $\bigcup_{i \in I} S_i$와 만나지 않는다. (ii) $\mathscr{P}(W)$ 위의 정렬 순서를 하나 잡는다. $i \in I$마다 $S_i \cap C = \emptyset$인 닫힌 비유계 집합 $C$ 전체의 집합은 $\mathscr{P}(W)$의 공집합이 아닌 부분집합이다. 그 최소 원소를 $C_i$로 정한 함수에 (i)을 쓴다.

**4의 증명.** 순서형 (3)에 의해 $\operatorname{ot}_X(H(X)_{\prec \mu}) = \mu$이므로 순서형 (2)에 의해 $\mu \prec \operatorname{ot}_X(W)$는 $H(X)_{\prec \mu}$가 $W$보다 짧다는 것과 같다.

$C$를 닫힌 비유계 집합이라 하고 $g : W \to W$를 닫힘 (5)의, 상이 $C$인 정규함수라 하자. 순서형 (4)에 의해 $\operatorname{ot}_X(W_{\prec a}) = \mu$인 $a \in W$가 있다. $\mu$는 무한 기수이므로 극한 서수이고([[initial-ordinals|초기 서수와 기수]]의 (6)), [[successor-limit-and-supremum-of-ordinals|다음 서수, 극한 서수, 상한]]의 (5)의 (ii)에 의해 $a$는 $W$의 극한 원소이다. $s = g(a)$라 하면 $s \in C$이고, [[normal-functions-on-well-ordered-sets|정규함수]]의 (3)에 의해 $s$는 극한 원소이다. [[cofinality-of-aleph-limits|극한 번호 알레프의 공종도]]의 (1)과 [[cofinality|공종도]]의 (4)에 의해
$$
\begin{aligned}
\operatorname{cf}_X(W_{\prec s}) &= \operatorname{cf}_X(W_{\prec a}) \\
&= \operatorname{cf}(\mu) = \mu
\end{aligned}
$$
이다. 마지막 등식은 $\mu$가 정칙 기수라는 것이다. 따라서 $s \in E_\mu \cap C$이고 $E_\mu$는 정상집합이다.

$\mu \ne \mu'$이면 한 원소 $w$에서 $\operatorname{cf}_X(W_{\prec w})$가 $\mu$이면서 $\mu'$일 수 없다. $w$가 극한 원소이면 정칙 (5)에 의해 $\nu = \operatorname{cf}_X(W_{\prec w})$는 $X$의 정칙 기수이다. 공종도의 (3)에 의해 $\nu \preceq \operatorname{ot}_X(W_{\prec w})$이고 $W_{\prec w}$는 $W$보다 짧으므로 $\nu \prec \operatorname{ot}_X(W)$이다. 따라서 $w \in E_\nu$이다.

$|\mathbb{N}| \le |W| \le |X|$이므로 정칙 (4)에 의해 $\omega$는 $X$의 정칙 기수이다. $\operatorname{ot}_X(W) \preceq \omega$라면 순서형 (4)에 의해 $|W| \le |H(X)_{\prec \omega}| = |\mathbb{N}|$이 되어 닫힘 (1)의 (i)에 어긋난다. 따라서 $\omega \prec \operatorname{ot}_X(W)$이다.

**5의 증명.** $V = H(\mathbb{N})$이라 하자. $V$는 비가산이므로([[countable-ordinals|가산 서수]]의 (1)) 무한집합인 정렬집합이다. $\mathscr{P}(V)$를 정렬할 수 있으므로 다음 기수 (3)의 (i)에 의해 $W = H(V)$는 정칙이다. [[next-cardinal-after-a-well-orderable-set|바로 다음 크기]]의 (1)에 의해 $|\mathbb{N}| < |V| < |W|$이므로 $W$는 비가산이다.

$|\mathbb{N}| \le |V|$이므로 $|\mathscr{P}(\mathbb{N})| \le |\mathscr{P}(V)|$이고([[cardinality-of-products-and-function-sets|곱집합과 함수의 집합의 크기]]의 (7)의 (ii)) $\mathscr{P}(\mathbb{N})$을 정렬할 수 있다. 다음 기수 (3)의 (i)에 의해 $V$는 정칙이다. $X = W$로 두면 $|V| \le |X|$이므로 [[aleph-numbers|알레프]]의 (7)의 (i)에 의해 $\aleph_1 = \operatorname{ot}_X(V)$이고, 정칙 (1)의 (d)에 의해 $\aleph_1$은 $X$의 정칙 기수이다. 순서형 (7)에 의해 $V$는 $H(V) = W$보다 짧으므로 $\aleph_1 \prec \operatorname{ot}_X(W)$이다.

$V$는 비가산이므로 $\omega \ne \aleph_1$이고, (4)에 의해 $E_\omega$와 $E_{\aleph_1}$은 서로소인 정상집합이다. 둘 가운데 하나가 닫힌 비유계 집합이라면 정상집합인 다른 하나와 만나야 하므로 모순이다.
:::

## 예시와 반례

:::example[$H(\mathbb{N})$의 극한 서수]
$\mathbb{R}$을 정렬할 수 있다고 하고 $W = H(\mathbb{N})$이라 합시다. 가산인 극한 서수의 공종도는 모두 $\omega$이므로 $E_\omega$는 극한 서수 전체이고, 이것은 닫힌 비유계 집합입니다. (5)와 같은 예를 (4)만으로 $H(\mathbb{N})$에서 얻을 수는 없습니다. (4)의 $\mu$가 $\omega$ 하나뿐이기 때문입니다.
:::

:::counterexample[비유계이지만 정상이 아닌 집합]
$W$에서 극한 원소가 아닌 원소 전체의 집합은 비유계입니다. $w$가 무엇이든 $w^{+}$가 이 집합에 속하기 때문입니다. 그러나 극한 원소 전체로 된 닫힌 비유계 집합과 만나지 않으므로 정상집합이 아닙니다.
:::

:::counterexample[자연수에서]
$W = (\mathbb{N}, \le)$은 정칙이지만 가산입니다. $\mathbb{N}$에서는 모든 무한 부분집합이 닫혀 있고 비유계입니다. 짝수 전체와 홀수 전체는 서로를 피하므로 둘 다 "모든 닫힌 비유계 집합과 만난다"를 만족하지 않는데, 합집합 $\mathbb{N}$은 만족합니다. (2)의 둘째 문장이 깨지고, 닫힌 비유계 집합이 정상집합이라는 (1)의 (i)도 깨집니다.
:::

## 확인 질문

:::check[정상집합에서 위로 유계인 부분을 빼면 여전히 정상집합인가?]
그렇습니다. $S$가 정상집합이고 $B$가 $w$를 상계로 가지면 $S - B$는 $S \cap \{x \in W : w \prec x\}$를 포함합니다. (1)의 (iii)과 (ii)에 의해 $S - B$는 정상집합입니다.
:::

:::check[(3)의 (ii)에서 $\mathscr{P}(W)$를 정렬할 수 있다는 가정은 어디에 쓰이는가?]
$i$마다 $S_i$를 피하는 닫힌 비유계 집합 하나를 정해 주는 함수를 만드는 데 쓰입니다. 그런 함수가 다른 방법으로 주어지면 (i)로 충분하고 정렬은 필요하지 않습니다. 집합이 유한 개이면 (2)를 되풀이하면 됩니다.
:::

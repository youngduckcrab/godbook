---
title: 임계쌍과 여집합
title_en: Critical Pairs and Complements
aliases: [임계쌍, 법 p 의 임계쌍, critical pair, critical pairs modulo p]
kind: lemma
field: combinatorics
msc: ["11P70", "11B13"]
level: undergrad
summary: 소수 p 에 대하여 원소가 둘 이상인 두 집합 A, B 가 코시–대븐포트 정리에서 등호를 이루고 덧셈집합이 원소를 둘 이상 빠뜨리면 (A, B) 를 임계쌍이라 한다. 덧셈집합의 여집합과 −A 도 임계쌍이고, 둘째 집합이 원소를 둘 이상 남기는 e-변환도 임계쌍을 임계쌍으로 옮긴다는 것을 증명한다.
requires: [set, subset, set-operations, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, prime-number, number-groups, integers-modulo-n, absolute-value, sumset, e-transform, cauchy-davenport-theorem]
proof: full
sources:
  - ref: bajnok-additive-combinatorics-menu
    loc: "Proof of Theorem D.8 안의 Vosper's Theorem, p. 397; Bibliography [196], p. 460"
    checked: original
    note: "397쪽은 보스퍼 정리를 진술하면서 등호가 성립하는 경우의 하나로 A + B 가 원소 c 하나만 빠뜨리고 B 의 여집합이 c 에서 A 의 원소를 뺀 것 전체인 경우를 든다. 이 항목의 (2)의 (ii)는 A + B 의 여집합이 원소를 여럿 가질 때 그 원소 모두로 같은 꼴의 등식을 적은 것이다. 460쪽의 [196]은 A. G. Vosper 의 논문 'The critical pairs of subsets of a group of prime order'이고, 임계쌍이라는 이름은 여기 나오는 critical pairs 를 옮긴 것이다. 이 항목의 정의와 증명은 이 사이트가 코시–대븐포트 정리와 e-변환으로 적었다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$p$가 [[prime-number|소수]]이고 $A$, $B$가 $\mathbb{Z}_p$의 부분집합이라 하자. $\mathbb{Z}_p$는 [[integers-modulo-n|법 p의 정수]]의 덧셈군([[number-groups|수로 이루어진 군]]의 (4))이고, 덧셈집합 $A + B$, 평행이동 $x + A$, 집합 $-A$는 [[sumset|덧셈집합]]의 것이며, $\mathbb{Z}_p - A$는 [[set-operations|차집합]]이다.

**정의.** $(A, B)$가 **임계쌍**(critical pair)인 것은 정확히 다음이 모두 성립할 때이다.
$$
\begin{gathered}
|A| \ge 2, \qquad |B| \ge 2, \\
|A + B| = |A| + |B| - 1, \\
|A + B| \le p - 2
\end{gathered}
$$

$(A, B)$가 임계쌍이라 하자. 다음이 성립한다.

1. (크기와 옮기기)
   - (i) $|A| + |B| \le p - 1$이다. 따라서 $|A| \le p - 3$, $|B| \le p - 3$이고 $p \ge 5$이다.
   - (ii) $x, y \in \mathbb{Z}_p$이면 $(B, A)$, $(x + A, y + B)$, $(-A, -B)$도 임계쌍이다.
2. (여집합) $C = \mathbb{Z}_p - (A + B)$라 하자.
   - (i) $|C| = p + 1 - |A| - |B| \ge 2$이다.
   - (ii) $C + (-A) = \mathbb{Z}_p - B$이고 $C + (-B) = \mathbb{Z}_p - A$이다.
   - (iii) $(C, -A)$와 $(C, -B)$는 임계쌍이다.
3. (e-변환) $e \in \mathbb{Z}_p$이고 $(A_{(e)}, B_{(e)})$가 $(A, B)$의 [[e-transform|e-변환]]이며 $|B_{(e)}| \ge 2$이면, $A_{(e)} + B_{(e)} = A + B$이고 $(A_{(e)}, B_{(e)})$는 임계쌍이다.
:::

:::english
Let $p$ be a prime number and let $A$, $B$ be subsets of $\mathbb{Z}_p$. $\mathbb{Z}_p$ is the additive group of integers modulo $p$ (by (4) of the entry on groups of numbers), the sumset $A + B$, the translate $x + A$ and the set $-A$ are as in the entry on sumsets, and $\mathbb{Z}_p - A$ is a difference of sets.

**Definition.** $(A, B)$ is called a **critical pair** exactly when all of the following hold.
$$
\begin{gathered}
|A| \ge 2, \qquad |B| \ge 2, \\
|A + B| = |A| + |B| - 1, \\
|A + B| \le p - 2
\end{gathered}
$$

Let $(A, B)$ be a critical pair. The following hold.

1. (Sizes and translations)
   - (i) $|A| + |B| \le p - 1$. Hence $|A| \le p - 3$, $|B| \le p - 3$ and $p \ge 5$.
   - (ii) If $x, y \in \mathbb{Z}_p$, then $(B, A)$, $(x + A, y + B)$ and $(-A, -B)$ are also critical pairs.
2. (Complements) Let $C = \mathbb{Z}_p - (A + B)$.
   - (i) $|C| = p + 1 - |A| - |B| \ge 2$.
   - (ii) $C + (-A) = \mathbb{Z}_p - B$ and $C + (-B) = \mathbb{Z}_p - A$.
   - (iii) $(C, -A)$ and $(C, -B)$ are critical pairs.
3. (The $e$-transform) If $e \in \mathbb{Z}_p$, $(A_{(e)}, B_{(e)})$ is the $e$-transform of $(A, B)$ and $|B_{(e)}| \ge 2$, then $A_{(e)} + B_{(e)} = A + B$ and $(A_{(e)}, B_{(e)})$ is a critical pair.
:::

## 직관

코시–대븐포트 정리는 $|A + B|$가 적어도 얼마인지를 말합니다. 그 하한에 꼭 맞는 두 집합은 어떤 모양일까요? 이 물음에서 바로 답이 나오거나 답이 여러 가지인 경우를 먼저 덜어 냅니다. 한 집합이 점 하나이면 $A + B$는 다른 집합을 옮긴 것이므로 언제나 등호이고, $A + B$가 거의 전체이면 "더 커질 자리가 없어서" 등호가 되기도 합니다. 남는 경우가 임계쌍입니다. 빠진 원소가 둘 이상이라는 조건 $|A + B| \le p - 2$가 이 자리를 남겨 둡니다.

(2)는 거울 같은 성질입니다. $A + B$가 차지하지 못한 자리를 $C$라 하면, $C$의 원소에서 $A$의 원소를 빼서는 결코 $B$에 닿지 못합니다. 닿았다면 그 자리는 $A + B$에 들었을 것입니다. 그래서 $C + (-A)$는 $B$ 바깥에 갇히고, 갇힌 자리의 크기가 코시–대븐포트 정리의 하한과 꼭 같습니다. 덕분에 $A + B$에 관해 알게 된 것을 $C$를 거쳐 $A$와 $B$에 관한 것으로 되돌릴 수 있습니다.

## 증명

:::idea
포함 관계 하나와 코시–대븐포트 정리의 하한을 맞세웁니다. 큰 집합의 크기가 하한과 같으면 두 집합은 같습니다.
:::

:::hint
$c \in C$, $a \in A$이고 $c - a = b \in B$이면 $c$는 어디에 속하나요?
:::

:::hint
$|C| + |A| - 1$을 $p$와 $|B|$로 적어 보세요.
:::

:::proof
$(A, B)$가 임계쌍이라 하자. $\min$의 성질은 [[absolute-value|두 수의 최소]]의 것이다.

**(1)** (i) $|A| + |B| - 1 = |A + B| \le p - 2$이므로 $|A| + |B| \le p - 1$이다. $|B| \ge 2$이므로 $|A| \le p - 3$이고, $|A| \ge 2$이므로 $|B| \le p - 3$이다. 또 $4 \le |A| + |B| \le p - 1$이므로 $p \ge 5$이다. (ii) $B + A = A + B$이고, $|x + A| = |-A| = |A|$, $|y + B| = |-B| = |B|$이며, $|(x + A) + (y + B)| = |A + B|$이고 $|(-A) + (-B)| = |-(A + B)| = |A + B|$이다([[sumset|덧셈집합]]의 (1)의 (i), (iii)과 (3)의 (iii)). 따라서 정의의 조건이 모두 그대로 성립한다.

**(2)** (i) [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $|C| = p - |A + B| = p + 1 - |A| - |B|$이고, $|A + B| \le p - 2$이므로 $|C| \ge 2$이다.

(ii) $c \in C$, $a \in A$라 하자. $c - a \in B$이면 $c = a + (c - a) \in A + B$가 되어 $c \in C$에 모순이다. 따라서 $C + (-A) \subseteq \mathbb{Z}_p - B$이고
$$
|C + (-A)| \le p - |B|
$$
이다. 한편 $C$와 $-A$는 공집합이 아니므로 [[cauchy-davenport-theorem|코시–대븐포트 정리]]의 (1)에 의해 $|C + (-A)| \ge \min\{p, |C| + |A| - 1\}$이다. (i)에 의해 $|C| + |A| - 1 = p - |B|$이고 이 수는 $p$보다 작으므로 $|C + (-A)| \ge p - |B|$이다. 그러므로 $|C + (-A)| = p - |B| = |\mathbb{Z}_p - B|$이고, [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $C + (-A) = \mathbb{Z}_p - B$이다. (1)의 (ii)에 의해 $(B, A)$도 임계쌍이고 $B + A = A + B$이므로, 여기서 $A$와 $B$의 자리를 바꾸면 $C + (-B) = \mathbb{Z}_p - A$를 얻는다.

(iii) $|C| \ge 2$이고 $|-A| = |A| \ge 2$이다. (ii)의 증명에서 $|C + (-A)| = p - |B| = |C| + |-A| - 1$이고, $|B| \ge 2$이므로 이 수는 $p - 2$ 이하이다. 따라서 $(C, -A)$는 임계쌍이다. $A$와 $B$의 자리를 바꾸면 $(C, -B)$도 임계쌍이다.

**(3)** [[e-transform|두 집합의 e-변환]]의 (1)의 (i)에 의해 $A \subseteq A_{(e)}$이므로 $|A_{(e)}| \ge 2$이다. 같은 항목의 (2)의 (ii)에 의해 $|A_{(e)}| + |B_{(e)}| - 1 = |A| + |B| - 1 = |A + B|$이고 이 수는 $p$보다 작다. 두 집합은 공집합이 아니므로 코시–대븐포트 정리의 (1)에 의해
$$
|A_{(e)} + B_{(e)}| \ge |A + B|
$$
이다. 두 집합의 e-변환의 (1)의 (ii)에 의해 $A_{(e)} + B_{(e)} \subseteq A + B$이므로, 유한집합의 부분집합의 (1)과 (2)에 의해 $A_{(e)} + B_{(e)} = A + B$이다. 따라서 $|A_{(e)} + B_{(e)}| = |A_{(e)}| + |B_{(e)}| - 1 \le p - 2$이고 $(A_{(e)}, B_{(e)})$는 임계쌍이다.
:::

## 예시와 반례

:::example[법 11의 임계쌍과 그 여집합]
$\mathbb{Z}_{11}$에서 $A = \{[0], [3], [6]\}$, $B = \{[1], [4]\}$라 합시다. $A + B = \{[1], [4], [7], [10]\}$이고 $4 = 3 + 2 - 1 \le 9$이므로 $(A, B)$는 임계쌍입니다. 여집합은 $C = \{[0], [2], [3], [5], [6], [8], [9]\}$이고 크기는 $11 + 1 - 3 - 2 = 7$입니다. $C$의 원소에서 $[0], [3], [6]$을 뺀 것을 모두 모으면 $[1]$과 $[4]$만 빠진 $9$개가 되어 $\mathbb{Z}_{11} - B$와 같습니다.
:::

:::example[e-변환을 한 임계쌍]
같은 $A$, $B$에서 $e = [2]$로 두면 $e + B = \{[3], [6]\} \subseteq A$이므로 $B_{(e)} = B$이고 아무것도 바뀌지 않습니다. $e = [5]$이면 $e + B = \{[6], [9]\}$이므로 $A_{(e)} = \{[0], [3], [6], [9]\}$, $B_{(e)} = \{[1]\}$입니다. 덧셈집합은 여전히 $\{[1], [4], [7], [10]\}$이지만 $B_{(e)}$의 원소가 하나뿐이어서 임계쌍은 아닙니다. (3)의 조건 $|B_{(e)}| \ge 2$는 이런 경우를 뺍니다.
:::

:::counterexample[원소 하나만 빠진 경우]
$\mathbb{Z}_5$에서 $A = \{[0], [1]\}$, $B = \{[0], [1], [2]\}$이면 $A + B = \{[0], [1], [2], [3]\}$이고 $|A + B| = 4 = |A| + |B| - 1$입니다. 그러나 $4 > 5 - 2$이므로 임계쌍이 아닙니다. $C = \{[4]\}$는 원소가 하나뿐이어서 (2)의 (i)의 부등식 $|C| \ge 2$가 성립하지 않습니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_5$의 임계쌍 $(A, B)$에서 $|A|$와 $|B|$는 얼마인가요?]
(1)의 (i)에 의해 $|A| + |B| \le 4$이고 두 크기는 모두 $2$ 이상이므로 $|A| = |B| = 2$입니다. 이때 $|A + B| = 3 = 5 - 2$입니다.
:::

:::check[$\mathbb{Z}_{13}$의 임계쌍에서 $|A| = 4$, $|B| = 5$이면 $C = \mathbb{Z}_{13} - (A + B)$의 크기는 얼마이고, $C + (-B)$의 크기는 얼마인가요?]
(2)의 (i)에 의해 $|C| = 13 + 1 - 4 - 5 = 5$이고, (2)의 (ii)에 의해 $|C + (-B)| = 13 - |A| = 9$입니다. $5 + 5 - 1 = 9$이므로 $(C, -B)$가 등호를 이룬다는 것도 확인됩니다.
:::

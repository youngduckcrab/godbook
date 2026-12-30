---
title: 정규함수
title_en: "Normal Functions"
aliases: [정렬집합 위의 정규함수, normal function]
kind: definition
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "정렬집합 사이의 함수가 엄격하게 순서를 지키고 극한 원소에서의 값이 앞의 값들의 상한일 때 정규함수라 정의하고, 정규함수가 상한을 상한으로, 극한 원소를 극한 원소로 옮기며 합성으로 닫혀 있다는 것과, 주어진 값을 넘기 직전의 가장 큰 자리가 있다는 것을 증명한다."
requires: [well-ordered-set, bounds-in-a-partially-ordered-set, order-preserving-map, nested-hartogs-sets, strictly-order-preserving-maps-on-well-ordered-sets, transfinite-induction, finite-ordinals-and-omega, well-orders-of-products-and-sums]
sources:
  - ref: mathlib4-set-theory
    loc: "IsNormal, map_isSuccLimit, leftOrdContinuous, InitialSeg.isNormal, comp, of_succ_lt, exists_map_le_lt_map_succ_of_exists_ge, Order/IsNormal.lean:18–45, 71, 81, 98, 113, 223, 254"
    checked: original
    note: "정의는 출처의 IsNormal 과 같다. 출처는 순서를 엄격하게 지킨다는 것에서 F(a) 가 앞의 값들의 상계라는 것이 따라 나오므로 가장 작다는 쪽만 조건으로 두고, 이 항목은 상한이라고 적는다. (1)은 of_succ_lt, (2)는 leftOrdContinuous, (3)은 map_isSuccLimit, (4)는 comp 와 InitialSeg.isNormal, (6)은 exists_map_le_lt_map_succ_of_exists_ge 에 해당한다. 출처의 마지막 정리는 정의역에 최대 원소가 없다고 두고 값이 v 이상인 자리를 요구하며, 이 항목은 최대 원소가 있어도 되게 하는 대신 값이 v 보다 큰 자리를 요구한다. (1)의 증명은 출처와 같이 다음 원소와 극한 원소로 나누지만 귀납 대신 가장 작은 반례를 쓴다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$(W, \preceq_W)$와 $(V, \preceq_V)$를 [[well-ordered-set|정렬집합]]이라 하자. 다음 원소와 극한 원소도 그 항목의 것이고, $a \in W$가 $W$의 최대 원소가 아닐 때 $a$의 다음 원소를 $a^{+}$로 쓴다. 상한과 위로 유계는 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]], 엄격하게 순서를 지키는 함수는 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 것이다. 순서가 어느 집합의 것인지 분명하면 첨자를 빼고 $\preceq$, $\prec$로 쓴다.

함수 $F : W \to V$가 **정규함수**(normal function)인 것은 정확히 다음 두 조건을 만족할 때이다.

- $F$는 엄격하게 순서를 지키는 함수이다.
- $a$가 $W$의 극한 원소이면 $F(a)$는 $V$에서 $F(W_{\prec a}) = \{F(x) : x \in W,\ x \prec a\}$의 상한이다.

다음이 성립한다.

1. (판정) $F : W \to V$가 다음 둘을 만족하면 정규함수이다. (가) $a \in W$가 최대 원소가 아니면 $F(a) \prec F(a^{+})$이다. (나) $a$가 $W$의 극한 원소이면 $F(a) = \sup F(W_{\prec a})$이다.
2. (상한을 상한으로) $F : W \to V$가 정규함수이고 $A \subseteq W$가 공집합이 아니며 $W$에서 위로 유계이면, $\sup A$가 $W$에 있고 $F(A)$의 상한이 $V$에 있으며 $F(\sup A) = \sup F(A)$이다.
3. (극한 원소를 극한 원소로) $F : W \to V$가 정규함수이고 $a$가 $W$의 극한 원소이면 $F(a)$는 $V$의 극한 원소이다.
4. (합성과 시작 마디) $F : W \to V$와 $G : V \to U$가 정렬집합 사이의 정규함수이면 $G \circ F$도 정규함수이다. $F : W \to V$가 엄격하게 순서를 지키는 함수이고 $F(W)$가 $V$의 시작 마디이면 $F$는 정규함수이다. 특히 항등함수, 순서동형사상, [[nested-hartogs-sets|집합을 키울 때의 서수]]의 $j_{X,Y}$는 정규함수이다.
5. (자기 자신으로 가는 함수) $F : W \to W$가 정규함수이면 모든 $a \in W$에서 $a \preceq F(a)$이다.
6. (값이 $v$를 넘기 직전) $F : W \to V$가 정규함수이고 $v \in V$라 하자. $W \ne \emptyset$이고 $F(\min W) \preceq v$이며 $v \prec F(b)$인 $b \in W$가 있으면, $F(a) \preceq v$인 $a \in W$ 가운데 가장 큰 것이 있다. 그것을 $a$라 하면 $a$는 $W$의 최대 원소가 아니고 $F(a) \preceq v \prec F(a^{+})$이며, $F(c) \preceq v \prec F(c^{+})$를 만족하는 최대 원소가 아닌 $c \in W$는 $a$뿐이다.
:::

:::english
Let $(W, \preceq_W)$ and $(V, \preceq_V)$ be well-ordered sets. For $a \in W$ that is not the greatest element of $W$, write $a^{+}$ for its successor. Successors, limit elements, suprema, bounded above and strictly order-preserving maps are as in the entries cited above, and subscripts are dropped when the order is clear.

A map $F : W \to V$ is a *normal function* exactly when it satisfies the following two conditions.

- $F$ is strictly order-preserving.
- If $a$ is a limit element of $W$, then $F(a)$ is the supremum in $V$ of $F(W_{\prec a}) = \{F(x) : x \in W,\ x \prec a\}$.

The following hold.

1. (Criterion) $F : W \to V$ is a normal function if (a) $F(a) \prec F(a^{+})$ whenever $a \in W$ is not the greatest element, and (b) $F(a) = \sup F(W_{\prec a})$ whenever $a$ is a limit element of $W$.
2. (Suprema to suprema) If $F : W \to V$ is a normal function and $A \subseteq W$ is non-empty and bounded above in $W$, then $\sup A$ exists in $W$, $F(A)$ has a supremum in $V$, and $F(\sup A) = \sup F(A)$.
3. (Limits to limits) If $F : W \to V$ is a normal function and $a$ is a limit element of $W$, then $F(a)$ is a limit element of $V$.
4. (Composition and initial segments) If $F : W \to V$ and $G : V \to U$ are normal functions between well-ordered sets, so is $G \circ F$. If $F : W \to V$ is strictly order-preserving and $F(W)$ is an initial segment of $V$, then $F$ is a normal function. In particular the identity, order isomorphisms and the maps $j_{X,Y}$ of the entry on enlarging the set are normal functions.
5. (Maps to itself) If $F : W \to W$ is a normal function, then $a \preceq F(a)$ for all $a \in W$.
6. (Just before the value passes $v$) Let $F : W \to V$ be a normal function and $v \in V$. If $W \ne \emptyset$, $F(\min W) \preceq v$ and $v \prec F(b)$ for some $b \in W$, then there is a greatest $a \in W$ with $F(a) \preceq v$. This $a$ is not the greatest element of $W$, $F(a) \preceq v \prec F(a^{+})$, and $a$ is the only non-greatest $c \in W$ with $F(c) \preceq v \prec F(c^{+})$.
:::

## 직관

정규함수는 뛰어오르기만 하고, 극한에서는 새로 뛰지 않는 함수입니다. 다음 원소로 갈 때는 값이 얼마든지 커질 수 있지만, 극한 원소 $a$에서의 값은 그 앞의 값들이 쌓아 올린 높이와 꼭 같습니다. 해석학에서 순증가함수가 왼쪽에서 연속이라는 것과 비슷합니다.

이 조건이 있으면 공집합이 아니고 위로 유계인 부분집합에 대하여, $W$에서 상한을 잡고 $F$로 옮기는 것과 $F$로 옮긴 뒤 상한을 잡는 것이 같아집니다. 또 $V$의 원소 $v$를 하나 정하고 $F$의 값이 $v$를 처음 넘는 자리를 찾으면, 그 자리는 극한 원소일 수 없습니다. 극한에서는 앞의 값들보다 더 뛰지 않으므로 앞의 값이 모두 $v$ 이하이면 극한에서도 $v$ 이하이기 때문입니다. 그래서 "$v$를 넘기 직전의 자리"가 있고, 이것이 (6)입니다. 나눗셈에서 나머지가 생기기 직전의 몫을 찾는 일과 같은 모양입니다.

## 증명

:::idea
(1)은 가장 작은 반례를 다음 원소인 경우와 극한 원소인 경우로 나누어 없앱니다. (2)는 $\sup A$가 $A$에 속하지 않으면 극한 원소라는 데서 나옵니다. (6)은 $F$의 값이 $v$를 넘는 가장 작은 자리를 봅니다.
:::

:::proof
아래에서 "정렬 (n)"은 [[well-ordered-set|정렬집합]]의 번호, "상계 (n)"은 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 번호, "엄격 (n)"은 [[strictly-order-preserving-maps-on-well-ordered-sets|정렬집합 위의 엄격하게 순서를 지키는 함수]]의 번호이다. 정렬집합의 위로 유계인 부분집합은 상계 전체의 최소 원소를 상한으로 갖는다. $a$가 $b$의 다음 원소이면 정렬 (6)에 의해 $W_{\prec a} = W_{\preceq b}$이고 $b = \max W_{\prec a}$이다.

**1의 증명.** 모든 $b \in W$에 대하여 "$x \prec b$인 모든 $x \in W$에서 $F(x) \prec F(b)$"임을 보이면 된다. 그렇지 않은 $b$가 있다고 하고 그 가운데 가장 작은 것을 $b$라 하자([[transfinite-induction|초한 귀납법]]의 (2)). $a \prec b$이고 $F(a) \prec F(b)$가 아닌 $a$가 있다. $b$는 최소 원소가 아니므로 정렬 (6)의 (ii)에 의해 다음 원소이거나 극한 원소이다.

$b$가 $c$의 다음 원소이면 $a \preceq c$이다. $a = c$이거나, $c \prec b$이므로 $b$를 잡은 방법에 의해 $F(a) \prec F(c)$이다. 어느 경우에나 (가)에 의해 $F(a) \preceq F(c) \prec F(b)$이므로 모순이다. $b$가 극한 원소이면 $a$는 $W_{\prec b}$의 최대 원소가 아니므로 $a \prec d \prec b$인 $d$가 있다. $d \prec b$이므로 $F(a) \prec F(d)$이고 (나)에 의해 $F(d) \preceq F(b)$이므로 $F(a) \prec F(b)$가 되어 모순이다.

**2의 증명.** $s = \sup A$라 하자. $F$는 순서를 지키므로 $F(s)$는 $F(A)$의 상계이다. $s \in A$이면 $F(s)$는 $F(A)$의 최대 원소이고 상계 (4)에 의해 상한이다.

$s \notin A$라 하자. $A \ne \emptyset$이고 $A \subseteq W_{\prec s}$이므로 $W_{\prec s} \ne \emptyset$이다. $W_{\prec s}$에 최대 원소 $c$가 있으면 $c$는 $s$보다 작은 $A$의 상계가 되어 모순이므로 $s$는 극한 원소이다. $v$를 $F(A)$의 상계라 하자. $x \prec s$이면 $x$는 $A$의 상계가 아니므로 $x \prec a$인 $a \in A$가 있고 $F(x) \prec F(a) \preceq v$이다. 따라서 $v$는 $F(W_{\prec s})$의 상계이고, $F(s) = \sup F(W_{\prec s}) \preceq v$이다. 곧 $F(s) = \sup F(A)$이다.

**3의 증명.** $a$가 극한 원소이면 $x \prec a$인 $x$가 있고 $F(x) \prec F(a)$이므로 $V_{\prec F(a)} \ne \emptyset$이다. $v \prec F(a)$이면 $F(a)$가 $F(W_{\prec a})$의 가장 작은 상계이므로 $v$는 상계가 아니고, $v \prec F(x)$인 $x \prec a$가 있다. $F(x) \prec F(a)$이므로 $v$는 $V_{\prec F(a)}$의 최대 원소가 아니다. 따라서 $F(a)$는 극한 원소이다.

**4의 증명.** $G \circ F$는 엄격하게 순서를 지킨다. $a$가 $W$의 극한 원소이면 $F(W_{\prec a})$는 공집합이 아니고 $F(a)$를 상한으로 가지므로, (2)를 $G$에 써서 $G(F(a)) = \sup G(F(W_{\prec a}))$이다. 따라서 $G \circ F$는 정규함수이다.

$F$가 엄격하게 순서를 지키고 $F(W)$가 $V$의 시작 마디라 하자. $a$가 $W$의 극한 원소이면 엄격 (5)의 (i)에 의해 $F(W_{\prec a}) = V_{\prec F(a)}$이고 $W_{\prec a}$와 $V_{\prec F(a)}$는 순서동형이므로 $V_{\prec F(a)}$에는 최대 원소가 없다. $F(a)$는 $V_{\prec F(a)}$의 상계이고, $u \prec F(a)$인 상계 $u$가 있으면 $u$가 $V_{\prec F(a)}$의 최대 원소가 되므로 그런 $u$는 없다. 따라서 $F(a) = \sup F(W_{\prec a})$이다. 항등함수와 순서동형사상의 상은 전체이고, $j_{X,Y}$의 상은 [[nested-hartogs-sets|집합을 키울 때의 서수]]의 (2)에 의해 시작 마디이다.

**5의 증명.** 엄격 (1)이다.

**6의 증명.** $b = \min\{x \in W : v \prec F(x)\}$라 하자. $F(\min W) \preceq v$이므로 $b \ne \min W$이다. $b$가 극한 원소이면 $x \prec b$인 모든 $x$에서 $F(x) \preceq v$이므로 $v$가 $F(W_{\prec b})$의 상계이고 $F(b) = \sup F(W_{\prec b}) \preceq v$가 되어 모순이다. 정렬 (6)의 (ii)에 의해 $b$는 어떤 $a$의 다음 원소이다. 곧 $a$는 $W$의 최대 원소가 아니고 $b = a^{+}$이다. $a \prec b$이므로 $F(a) \preceq v \prec F(b) = F(a^{+})$이다. $F(x) \preceq v$이면 $x \prec b$이다($b \preceq x$이면 $v \prec F(b) \preceq F(x)$이다). 따라서 $x \preceq a$이고, $a$는 $F(x) \preceq v$인 $x$ 가운데 가장 크다.

$c \in W$가 최대 원소가 아니고 $F(c) \preceq v \prec F(c^{+})$라 하자. $F(c) \preceq v$이므로 $c \preceq a$이다. $c \prec a$이면 $c^{+} \preceq a$이므로 $F(c^{+}) \preceq F(a) \preceq v$가 되어 모순이다. 따라서 $c = a$이다.
:::

## 예시와 반례

:::example[자연수에서 자연수로 가는 함수]
$(\mathbb{N}, \le)$에는 극한 원소가 없으므로 $\mathbb{N}$에서 $\mathbb{N}$으로의 정규함수는 순증가함수와 같습니다. $F(n) = 2n$이고 $v = 7$이면 $F(1) = 2 \le 7$이고 $F(3) = 6 \le 7 < 8 = F(4)$이므로 (6)의 $a$는 $3$입니다. $7$을 $2$로 나눈 몫입니다.
:::

:::example[유한 서수만 한 칸 미는 함수]
유한 서수와 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 것입니다. 유한 서수와 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 것입니다. 유한 서수와 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 것입니다. 유한 서수와 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 것입니다. 유한 서수와 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]]의 것입니다. $H(\mathbb{N})$에서 $H(\mathbb{N})$으로 가는 함수를, 유한 서수 $n$에서는 $F(n) = n + 1$, $\omega \preceq \alpha$이면 $F(\alpha) = \alpha$로 정합니다. $F$는 엄격하게 순서를 지킵니다. 극한 서수 $\omega$에서 $\sup\{n + 1 : n \ge 0\} = \omega = F(\omega)$이고, $\omega$보다 큰 극한 서수 $\alpha$에서도 앞의 값들의 상한이 $\alpha$이므로 $F$는 정규함수입니다. $F(0) = 1$이라 $F$는 항등함수가 아니지만, (5)의 부등식 $\alpha \preceq F(\alpha)$에서 등호가 성립하는 $\alpha$가 비가산으로 많습니다.
:::

:::counterexample[다음 서수를 대응시키는 함수]
$H(\mathbb{N})$에서 $\alpha$에 $\alpha + 1$을 대응시키는 함수 $F$는 엄격하게 순서를 지키지만 정규함수가 아닙니다. $\omega$ 앞의 값은 $1, 2, 3, \dots$이고 그 상한은 $\omega$인데 $F(\omega) = \omega + 1$입니다. 극한에서 한 번 더 뛰었습니다. (3)도 성립하지 않아서 극한 서수 $\omega$가 다음 서수로 갑니다. $v = \omega$로 두면 $F$의 값이 $\omega$ 이하인 $\alpha$는 유한 서수들이고 그 가운데 가장 큰 것이 없으므로 (6)도 성립하지 않습니다.
:::

:::counterexample[공집합의 상한]
(2)에서 $A \ne \emptyset$은 뺄 수 없습니다. $\mathbb{N}$에서 $F(n) = 2n$이면 $\sup \emptyset = 1$이므로 $F(\sup \emptyset) = 2$이지만 $\sup F(\emptyset) = \sup \emptyset = 1$입니다. $W \ne \emptyset$일 때 $A = \emptyset$에서도 (2)의 등식이 성립하는 것은 정확히 $F$가 $W$의 최소 원소를 $V$의 최소 원소로 보낼 때입니다.
:::

## 확인 질문

:::check[정규함수가 극한 원소가 아닌 원소를 극한 원소로 보낼 수 있는가?]
보낼 수 있습니다. $W = \{1\}$이고 $V$가 $\mathbb{N}$에 짝수 뒤에 홀수를 둔 순서를 준 정렬집합이면, [[well-orders-of-products-and-sums|사전식 곱과 이어 붙인 합의 정렬]]의 (4)의 (iii)에 의해 $1$은 $V$의 극한 원소입니다. $F(1) = 1$로 정한 $F : W \to V$는 $W$에 원소가 하나뿐이라 두 조건을 저절로 만족하는 정규함수이고, 최소 원소를 극한 원소로 보냅니다. (3)의 역은 성립하지 않습니다.
:::

:::check[(6)에서 $F(\min W) \preceq v$라는 가정이 없으면 무엇이 달라지는가?]
$v \prec F(\min W)$이면 모든 $x \in W$에서 $v \prec F(\min W) \preceq F(x)$이므로 $F(x) \preceq v$인 $x$가 하나도 없고, 가장 큰 $a$도 없습니다. $F(n) = 2n$과 $v = 1$이 그런 경우입니다.
:::

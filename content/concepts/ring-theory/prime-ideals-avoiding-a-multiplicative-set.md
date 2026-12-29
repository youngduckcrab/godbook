---
title: 곱셈에 닫힌 집합을 피하는 소 아이디얼
title_en: Prime Ideals Avoiding a Multiplicative Subset
aliases: [근기는 소 아이디얼의 교집합, 멱영원과 소 아이디얼, prime ideals disjoint from a multiplicative set]
kind: theorem
field: ring-theory
msc: ["13A15"]
level: undergrad
summary: "아이디얼 I 를 포함하고 곱셈에 닫힌 집합 S 와 만나지 않는 아이디얼 가운데 극대인 것은 소 아이디얼이다. 환이 극대 조건을 가지면 그런 것이 있고, 아이디얼의 근기는 그 아이디얼을 포함하는 모든 소 아이디얼의 교집합이다."
requires: [set, set-operations, ring, ideal, finite-products-in-a-commutative-ring, maximal-and-prime-ideals, radical-of-an-ideal, maximal-condition-on-submodules, ring-of-fractions]
proof: full
sources:
  - ref: mathlib4-commutative-algebra
    loc: "Mathlib/RingTheory/Ideal/Oka.lean:49–58 (IsOka.isPrime_of_maximal_not)"
    checked: original
    note: "출처의 정리는 '어떤 조건을 만족하지 않는 것 가운데 극대인 아이디얼은 소 아이디얼'이라는 일반 틀이다. (1)은 '아이디얼이 S 와 만난다'를 그 조건으로 둔 경우와 같은 모양이고, 이 항목은 일반 틀을 세우지 않고 바로 증명한다."
  - ref: stacks-project-algebra
    loc: "The spectrum of a ring 절, lemma-Zariski-topology(태그 00E0)의 (7)과 (12), algebra.tex:2993–3109; A meta-observation about prime ideals 절, example-oka-family-not-meet-multiplicative-set(태그 05KA), algebra.tex:5153–5161; proposition-oka(태그 05KE), algebra.tex:5209–5223"
    checked: original
    note: "(1)은 proposition-oka(Oka family 에 들지 않는 것 가운데 극대인 아이디얼은 소 아이디얼이다)를 05KA 의 예, 곧 S 와 만나는 아이디얼 전체에 쓴 것과 같다. (3)의 첫 문장이 lemma-Zariski-topology 의 (7)이고, 둘째 문장은 f 가 멱영인 것과 f 를 품지 않는 소 아이디얼이 없는 것이 같다는 (12)에 해당한다. 출처는 f 가 근기에 속하지 않을 때 S = {1, f, f², …} 에 대한 분수환의 소 아이디얼을 R 로 당겨 온다. 출처의 환은 아무 환이고 극대 아이디얼의 존재에 초른의 보조정리를 쓴다. 이 항목은 극대 조건을 가정하고, 분수환을 거치지 않고 (2)를 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 소 아이디얼을 피하는 논법과 준소 분해의 진술, 예와 반례의 계산을 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 [[ring|가환환]]이라 하자. [[ideal|아이디얼]]과 진아이디얼은 그 항목의 것이고, 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 것, 근기 $\operatorname{rad} I$는 [[radical-of-an-ideal|아이디얼의 근기]]의 것, 곱셈에 닫힌 집합은 [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 것(특히 $1$을 원소로 갖는다), 극대 조건은 [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 것이다.

$I$가 $R$의 아이디얼이고 $S$가 $I \cap S = \emptyset$인 $R$의 곱셈에 닫힌 집합이라 하자. $I \subseteq J$이고 $J \cap S = \emptyset$인 $R$의 아이디얼 $J$ 전체의 집합을 $\mathcal{S}$라 하자.

1. $Q$가 포함관계에 관한 $\mathcal{S}$의 극대 원소이면 $Q$는 $R$의 소 아이디얼이다. 이 번호에서는 $R$이 극대 조건을 갖는다고 가정하지 않는다.
2. $R$이 극대 조건을 가지면, $I \subseteq Q$이고 $Q \cap S = \emptyset$인 $R$의 소 아이디얼 $Q$가 있다.
3. $R$이 극대 조건을 갖고 $I$가 $R$의 진아이디얼이면, $\operatorname{rad} I$는 $I$를 포함하는 $R$의 소 아이디얼 전체의 교집합이다. 특히 $x^m = 0$인 정수 $m \ge 1$이 있는 $x \in R$ 전체의 집합은 $R$의 소 아이디얼 전체의 교집합이다.
:::

:::english
Let $R$ be a commutative ring with identity. Let $I$ be an ideal of $R$ and $S$ a multiplicative subset of $R$ (in particular $1 \in S$) with $I \cap S = \emptyset$. Let $\mathcal{S}$ be the set of all ideals $J$ of $R$ with $I \subseteq J$ and $J \cap S = \emptyset$.

1. If $Q$ is a maximal element of $\mathcal{S}$ with respect to inclusion, then $Q$ is a prime ideal of $R$. Here $R$ is not assumed to have the maximal condition.
2. If $R$ has the maximal condition, there is a prime ideal $Q$ of $R$ with $I \subseteq Q$ and $Q \cap S = \emptyset$.
3. If $R$ has the maximal condition and $I$ is a proper ideal of $R$, then $\operatorname{rad} I$ is the intersection of all prime ideals of $R$ containing $I$. In particular the set of all $x \in R$ with $x^m = 0$ for some integer $m \ge 1$ is the intersection of all prime ideals of $R$.
:::

## 직관

금지 구역 $S$가 있고, 아이디얼 $I$에서 출발해 금지 구역을 밟지 않으면서 아이디얼을 넓혀 간다고 합시다. 더 넓힐 수 없게 되면 그 아이디얼은 소 아이디얼입니다. 더 넓힐 수 없다는 것은 밖의 원소 $a$를 하나라도 넣으면 금지 구역에 닿는다는 뜻입니다. 밖의 두 원소 $a$, $b$가 각각 금지 구역에 닿는 식을 만들면 두 식의 곱은 $ab$를 넣었을 때 금지 구역에 닿는 식이 됩니다. $S$가 곱셈에 닫혀 있기 때문입니다. 따라서 $ab$도 밖에 있습니다.

$S = \{1\}$이면 금지 구역을 밟지 않는다는 것은 진아이디얼이라는 말이고, (1)은 극대 아이디얼이 소 아이디얼이라는 사실이 됩니다. $S$를 크게 잡을수록 더 많은 것을 피하는 소 아이디얼을 얻습니다.

(3)은 $S$를 원소 하나의 거듭제곱 전체로 잡은 것입니다. $f$의 어떤 거듭제곱도 $I$에 들지 않으면 그 거듭제곱을 모두 피하는 소 아이디얼이 있고, 그 소 아이디얼이 $f \notin \operatorname{rad} I$의 증인입니다. "거듭제곱하면 $I$에 든다"는 원소마다의 조건이 "$I$를 포함하는 모든 소 아이디얼에 든다"는 조건으로 바뀝니다.

## 증명

:::idea
(1)은 $Q$ 밖의 두 원소를 각각 더한 아이디얼이 $S$와 만난다는 것에서 만나는 원소 둘을 곱한다. (3)은 근기에 들지 않는 $f$에 대하여 $S = \{f^n : n \ge 0\}$으로 두고 (2)를 쓴다.
:::

:::hint
$a \notin Q$이면 $Q + aR$은 $\mathcal{S}$에 속할 수 있는가?
:::

:::hint
$(q + ra)(q' + r'b)$를 펼쳐 $Q + abR$에 드는지 보라.
:::

:::proof
**1.** $1 \in S$이고 $Q \cap S = \emptyset$이므로 $1 \notin Q$이고 $Q$는 진아이디얼이다. $a, b \in R$이고 $a \notin Q$, $b \notin Q$라 하자. $Q + aR$은 $Q$를 포함하고 $Q$와 다른 아이디얼이므로, $Q$가 극대라는 가정에 의해 $\mathcal{S}$에 속하지 않는다. 그런데 $I \subseteq Q \subseteq Q + aR$이므로 $Q + aR$은 $S$와 만난다. 곧 $q + ra \in S$인 $q \in Q$와 $r \in R$이 있다. 같은 까닭으로 $q' + r'b \in S$인 $q' \in Q$와 $r' \in R$이 있다. $S$가 곱셈에 닫혀 있으므로
$$
\begin{aligned}
&(q + ra)(q' + r'b) \\
&\quad = q(q' + r'b) + raq' + rr'ab
\end{aligned}
$$
는 $S$에 속하고, 오른쪽의 앞 두 항은 $Q$에 속한다. $ab \in Q$라면 이 원소가 $Q \cap S$에 속하여 $Q \cap S = \emptyset$에 어긋난다. 따라서 $ab \notin Q$이다. 그러므로 $Q$는 소 아이디얼이다.

**2.** $\mathcal{S}$는 $I$를 원소로 가지므로 공집합이 아니고, $R$이 극대 조건을 가지므로 극대 원소를 갖는다. (1)에 의해 그것은 소 아이디얼이다.

**3.** $x \in \operatorname{rad} I$이고 $P$가 $I \subseteq P$인 소 아이디얼이면, [[radical-of-an-ideal|아이디얼의 근기]]의 (2)와 (4)에 의해 $\operatorname{rad} I \subseteq \operatorname{rad} P = P$이므로 $x \in P$이다. 거꾸로 $f \in R$이 $\operatorname{rad} I$에 속하지 않는다고 하고 $S = \{f^n : n \ge 0\}$으로 두자. $f^0 = 1$이고 $f^mf^n = f^{m+n}$이므로 $S$는 곱셈에 닫힌 집합이다. $I$가 진아이디얼이므로 $f^0 = 1 \notin I$이고, $n \ge 1$이면 $f \notin \operatorname{rad} I$이므로 $f^n \notin I$이다. 따라서 $I \cap S = \emptyset$이고, (2)에 의해 $I \subseteq Q$이고 $Q \cap S = \emptyset$인 소 아이디얼 $Q$가 있다. $f \in S$이므로 $f \notin Q$이다. 따라서 $f$는 $I$를 포함하는 소 아이디얼 전체의 교집합에 속하지 않는다. $R$에서 $0 \ne 1$이므로 $\{0\}$은 진아이디얼이고, $I = \{0\}$으로 두면 마지막 문장을 얻는다.
:::

## 예시와 반례

:::example[정수의 환에서 2 의 거듭제곱을 피하기]
$R = \mathbb{Z}$, $I = 60\mathbb{Z}$이고 $S = \{2^n : n \ge 0\}$이라 합시다. $60\mathbb{Z}$를 포함하는 아이디얼은 $60$의 약수 $d$에 대한 $d\mathbb{Z}$이고, $S$와 만나지 않는 것은 $d$가 $2$의 거듭제곱이 아닐 때입니다. 곧 $d = 3, 5, 6, 10, 12, 15, 20, 30, 60$입니다. 이 가운데 극대인 것은 $3\mathbb{Z}$와 $5\mathbb{Z}$이고, 둘 다 소 아이디얼입니다. $15\mathbb{Z}$는 $3\mathbb{Z}$에 포함되므로 극대가 아니고, 소 아이디얼도 아닙니다.
:::

:::example[근기를 소 아이디얼의 교집합으로 계산하기]
$\mathbb{Z}$에서 $\operatorname{rad}(60\mathbb{Z})$를 봅시다. $60\mathbb{Z}$를 포함하는 소 아이디얼은 $2\mathbb{Z}$, $3\mathbb{Z}$, $5\mathbb{Z}$이고 그 교집합은 $30\mathbb{Z}$입니다. 실제로 $30^2 = 900 = 60 \cdot 15$이므로 $30 \in \operatorname{rad}(60\mathbb{Z})$입니다.
:::

:::counterexample[곱셈에 닫히지 않은 집합]
$\mathbb{Z}$에서 $I = \{0\}$과 $S = \{1, 2, 3\}$을 봅시다. $2 \cdot 3 = 6 \notin S$이므로 $S$는 곱셈에 닫힌 집합이 아닙니다. $S$와 만나지 않는 아이디얼은 $\{0\}$과 $n \ge 4$인 $n\mathbb{Z}$입니다. $4\mathbb{Z}$를 포함하고 $4\mathbb{Z}$와 다른 아이디얼은 $2\mathbb{Z}$와 $\mathbb{Z}$이고 둘 다 $S$와 만나므로 $4\mathbb{Z}$는 극대입니다. 그러나 $4\mathbb{Z}$는 소 아이디얼이 아닙니다. (1)의 가정에서 $S$가 곱셈에 닫혔다는 것을 뺄 수 없습니다.
:::

## 확인 질문

:::check[(2)의 소 아이디얼은 하나뿐인가?]
그렇지 않습니다. 예시 '정수의 환에서 2 의 거듭제곱을 피하기'에서는 $3\mathbb{Z}$와 $5\mathbb{Z}$가 모두 $60\mathbb{Z}$를 포함하고 $S$와 만나지 않습니다.
:::

:::check[(3)에서 I 가 진아이디얼이라는 가정을 빼면 어떻게 되는가?]
$I = R$이면 $\operatorname{rad} R = R$이고, $R$을 포함하는 소 아이디얼은 없습니다. 소 아이디얼은 진아이디얼이기 때문입니다. 따라서 오른쪽은 아무것도 없는 모음의 교집합이 됩니다. 이것을 $R$로 읽자고 약속하면 등식이 유지되지만, 그런 약속을 쓰지 않으려고 뺐습니다.
:::

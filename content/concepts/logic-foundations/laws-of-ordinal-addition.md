---
title: 서수의 합의 법칙
title_en: "Laws of Ordinal Addition"
aliases: [서수의 덧셈의 성질, 서수의 뺄셈, 왼쪽에서 빼기, ordinal subtraction]
kind: theorem
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "서수의 합이 결합법칙을 만족하고 오른쪽 자리에서는 엄격하게, 왼쪽 자리에서는 엄격하지 않게 순서를 지킨다는 것, 왼쪽에서 빼기를 할 수 있다는 것, 오른쪽 자리의 함수로서 정규함수라는 것, 유한 서수를 앞에 더해도 바뀌지 않는 서수가 ω 이상인 서수라는 것을 증명한다."
requires: [ordinal-addition, self-pairing-set, order-type-in-a-hartogs-set, finite-ordinals-and-omega, normal-functions-on-well-ordered-sets, order-preserving-map, lexicographic-and-ordered-sum, mathematical-induction]
sources:
  - ref: open-logic-project-text
    loc: "Ordinal Addition 절, ordinaladditionisnice, content/set-theory/ord-arithmetic/addition.tex:135–180"
    checked: original
    note: "출처는 네 성질을 적고 결합법칙을 초한 귀납법으로 증명하며 나머지를 연습문제로 둔다. 이 항목의 (1), (2), (3)의 첫 문장이 그 네 성질이다. 이 항목은 (1)을 세 정렬집합을 이어 붙인 두 모양 사이의 순서동형사상으로 증명한다."
  - ref: mathlib4-set-theory
    loc: "instAddLeftStrictMono, add_sub_cancel_of_le, isNormal_add_right, isSuccLimit_add, SetTheory/Ordinal/Arithmetic.lean:95, 265, 350, 354; natCast_add_omega0, natCast_add_of_omega0_le, one_add_of_omega0_le, SetTheory/Ordinal/Arithmetic.lean:1039, 1054, 1058"
    checked: original
    note: "(4)의 γ 는 출처의 뺄셈 b − a 이고 add_sub_cancel_of_le 에 해당한다. (5)는 isNormal_add_right 와 isSuccLimit_add, (7)의 첫 문장은 natCast_add_of_omega0_le 이고 α = ω 인 경우가 natCast_add_omega0 이다."
  - ref: open-logic-project-text
    loc: "Using Ordinal Addition 절, ordinfinitycharacter, content/set-theory/ord-arithmetic/using-addition.tex:68–99"
    checked: original
    note: "출처는 ω ≤ α 인 것과 1 + α = α 인 것이 같다는 것을, α 를 극한 서수 β 와 γ 의 합으로 나누어 증명한다. (7)에서 왼쪽에 1 을 더한 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$X$를 [[self-pairing-set|짝지을 수 있는 집합]]이라 하고 $\alpha, \beta, \gamma \in H(X)$라 하자. $H(X)$의 원소의 합은 [[ordinal-addition|서수의 합]]의 것이고, $X$의 서수 사이의 $\preceq$, $\prec$와 $0$은 [[order-type-in-a-hartogs-set|순서형과 서수]], 유한 서수 $n_X$와 $\omega$는 [[finite-ordinals-and-omega|유한 서수와 ω]], 정규함수는 [[normal-functions-on-well-ordered-sets|정규함수]]의 것이다. 다음이 성립한다.

1. (결합법칙) $(\alpha + \beta) + \gamma = \alpha + (\beta + \gamma)$이다. 그래서 괄호를 빼고 $\alpha + \beta + \gamma$로 쓴다.
2. (오른쪽 자리와 순서) $\beta \prec \gamma$인 것은 정확히 $\alpha + \beta \prec \alpha + \gamma$일 때이고, $\beta = \gamma$인 것은 정확히 $\alpha + \beta = \alpha + \gamma$일 때이다.
3. (왼쪽 자리와 순서) $\beta \preceq \gamma$이면 $\beta + \alpha \preceq \gamma + \alpha$이다. 또 $\alpha \preceq \beta + \alpha$이다.
4. (왼쪽에서 빼기) $\alpha \preceq \beta$이면 $\alpha + \gamma = \beta$인 $\gamma \in H(X)$가 정확히 하나 있고, 이 $\gamma$는 $\gamma \preceq \beta$를 만족한다. $\alpha \prec \beta$이면 $\gamma \ne 0$이다.
5. (정규함수) $\beta$를 $\alpha + \beta$로 보내는 함수 $H(X) \to H(X)$는 정규함수이다. 따라서 $\beta$가 극한 서수이면 $\alpha + \beta$도 극한 서수이고, $A \subseteq H(X)$가 공집합이 아니며 위로 유계이면 $\alpha + \sup A = \sup\{\alpha + \xi : \xi \in A\}$이다.
6. (유한 서수) $n$, $m$이 $0$ 이상인 정수이면 $n_X + m_X = (n + m)_X$이다. $\alpha + \beta$가 유한 서수인 것은 정확히 $\alpha$와 $\beta$가 둘 다 유한 서수일 때이다.
7. (앞에서 사라지는 유한 서수) $\omega \preceq \alpha$이면 $0$ 이상인 모든 정수 $n$에서 $n_X + \alpha = \alpha$이다. $\alpha \prec \omega$이면 $1 + \alpha = \alpha + 1 \ne \alpha$이다.
:::

:::english
Let $X$ be a self-pairing set and $\alpha, \beta, \gamma \in H(X)$. Sums of elements of $H(X)$ are as in the entry on ordinal addition; $\preceq$, $\prec$ and $0$ are as in the entry on order types and ordinals, the finite ordinals $n_X$ and $\omega$ as in the entry on finite ordinals, and normal functions as in the entry of that name. The following hold.

1. (Associativity) $(\alpha + \beta) + \gamma = \alpha + (\beta + \gamma)$. We therefore write $\alpha + \beta + \gamma$ without parentheses.
2. (Order in the right argument) $\beta \prec \gamma$ exactly when $\alpha + \beta \prec \alpha + \gamma$, and $\beta = \gamma$ exactly when $\alpha + \beta = \alpha + \gamma$.
3. (Order in the left argument) If $\beta \preceq \gamma$, then $\beta + \alpha \preceq \gamma + \alpha$. Also $\alpha \preceq \beta + \alpha$.
4. (Subtraction on the left) If $\alpha \preceq \beta$, there is exactly one $\gamma \in H(X)$ with $\alpha + \gamma = \beta$, and this $\gamma$ satisfies $\gamma \preceq \beta$. If $\alpha \prec \beta$, then $\gamma \ne 0$.
5. (Normal function) The map $H(X) \to H(X)$ sending $\beta$ to $\alpha + \beta$ is a normal function. Hence $\alpha + \beta$ is a limit ordinal whenever $\beta$ is, and $\alpha + \sup A = \sup\{\alpha + \xi : \xi \in A\}$ for every non-empty $A \subseteq H(X)$ that is bounded above.
6. (Finite ordinals) For integers $n, m \ge 0$, $n_X + m_X = (n + m)_X$. The sum $\alpha + \beta$ is a finite ordinal exactly when both $\alpha$ and $\beta$ are.
7. (Finite ordinals absorbed on the left) If $\omega \preceq \alpha$, then $n_X + \alpha = \alpha$ for every integer $n \ge 0$. If $\alpha \prec \omega$, then $1 + \alpha = \alpha + 1 \ne \alpha$.
:::

## 직관

세 줄을 이어 세울 때 앞의 둘을 먼저 잇든 뒤의 둘을 먼저 잇든 결과는 같은 줄입니다. 그래서 결합법칙이 성립합니다.

순서에 관한 성질은 왼쪽과 오른쪽이 다릅니다. $\alpha$ 뒤에 세우는 줄이 길어지면 합도 반드시 길어집니다. 앞에 세우는 줄이 길어질 때는 합이 짧아지지는 않지만 그대로일 수 있습니다. 뒤에 무한한 줄이 있으면 앞에 더 세운 몇 사람을 뒷줄이 흡수하기 때문입니다. (7)은 이런 흡수가 일어나는 서수가 정확히 $\omega$ 이상인 서수라는 것입니다.

(4)는 뺄셈입니다. $\alpha \preceq \beta$이면 $\beta$ 모양의 줄에서 앞의 $\alpha$만큼을 떼어 낸 나머지의 모양 $\gamma$가 있고, 그것 하나뿐입니다. 뒤에서 떼어 내는 뺄셈은 이렇게 되지 않습니다. $\gamma + 1 = \omega$인 $\gamma$는 없고, $\gamma + \omega = \omega$인 $\gamma$는 여럿입니다. 모든 유한 서수가 그렇습니다.

## 증명

:::idea
(1)은 세 정렬집합을 이어 붙인 두 모양 사이의 순서동형사상을 적습니다. (2)는 합 앞의 서수들의 꼴에서, (4)는 정렬집합을 앞과 뒤로 나누는 것에서 바로 나옵니다. (7)은 $\alpha$를 $\omega + \gamma$로 적은 다음 $1 + \omega = \omega$를 씁니다.
:::

:::proof
"합 (n)"은 [[ordinal-addition|서수의 합]], "순서형 (n)"은 [[order-type-in-a-hartogs-set|순서형과 서수]], "유한 (n)"은 [[finite-ordinals-and-omega|유한 서수와 ω]], "정규 (n)"은 [[normal-functions-on-well-ordered-sets|정규함수]]의 번호이다. 정렬집합 $A$ 뒤에 $B$를 [[lexicographic-and-ordered-sum|이어 붙인]] 정렬집합을 $A \sqcup B$로 쓴다. $A = H(X)_{\prec \alpha}$, $B = H(X)_{\prec \beta}$, $C = H(X)_{\prec \gamma}$로 두면 순서형 (3)에 의해 순서형이 $\alpha$, $\beta$, $\gamma$이다.

**1의 증명.** 합 (1)에 의해 $(\alpha + \beta) + \gamma$는 $(A \sqcup B) \sqcup C$의 순서형이고 $\alpha + (\beta + \gamma)$는 $A \sqcup (B \sqcup C)$의 순서형이다. 앞의 것에서 뒤의 것으로 가는 함수를
$$
\begin{gathered}
((a, 0), 0) \text{은 } (a, 0) \text{으로}, \\
((b, 1), 0) \text{은 } ((b, 0), 1) \text{로}, \\
(c, 1) \text{은 } ((c, 1), 1) \text{로}
\end{gathered}
$$
보내는 것으로 정하면 전단사이다. 양쪽 모두에서 $A$, $B$, $C$에서 온 원소가 이 차례로 앞에 서고, 같은 집합에서 온 원소끼리는 그 집합의 순서로 비교한다. 따라서 이 함수는 엄격하게 순서를 지키고, [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (3)의 (ii)에 의해 순서동형사상이다.

**2의 증명.** $\beta \prec \gamma$이면 합 (3)에 의해 $\alpha + \beta \in H(X)_{\prec \alpha + \gamma}$, 곧 $\alpha + \beta \prec \alpha + \gamma$이다. $\beta = \gamma$이면 $\alpha + \beta = \alpha + \gamma$이고, $\gamma \prec \beta$이면 $\alpha + \gamma \prec \alpha + \beta$이다. $H(X)$의 두 원소 사이에는 $\prec$, $=$, 거꾸로 된 $\prec$ 가운데 정확히 하나가 성립하므로 역도 성립한다.

**3의 증명.** $\beta \preceq \gamma$이면 $B \subseteq C$이므로 $B \sqcup A \subseteq C \sqcup A$이고, 앞의 순서는 뒤의 순서를 제한한 것이다. 순서형 (5)에 의해 $\beta + \alpha \preceq \gamma + \alpha$이다. $0 \preceq \beta$이고 합 (4)에 의해 $0 + \alpha = \alpha$이므로 $\alpha \preceq \beta + \alpha$이다.

**4의 증명.** $\alpha \preceq \beta$이면 $A$는 $B$의 시작 마디이다. $\gamma = \operatorname{ot}_X(B - A)$로 두면 합 (2)에 의해 $\beta = \alpha + \gamma$이고, 순서형 (5)에 의해 $\gamma \preceq \operatorname{ot}_X(B) = \beta$이다. 하나뿐이라는 것은 (2)이다. $\gamma = 0$이면 $\beta = \alpha + 0 = \alpha$이므로, $\alpha \prec \beta$이면 $\gamma \ne 0$이다.

**5의 증명.** $\beta \prec \beta + 1$이므로 (2)에 의해 $\alpha + \beta \prec \alpha + (\beta + 1)$이고, $\beta$가 극한 서수이면 합 (5)의 (ii)에 의해 $\alpha + \beta = \sup\{\alpha + \gamma : \gamma \prec \beta\}$이다. 정규 (1)에 의해 이 함수는 정규함수이다. 나머지 두 문장은 정규 (3)과 (2)이다.

**6의 증명.** $n$을 하나 잡고 $m$에 대한 [[mathematical-induction|귀납법]]을 쓴다. 합 (4)에 의해 $n_X + 0 = n_X$이다. $n_X + m_X = (n + m)_X$이면 합 (5)의 (i)과 유한 (2)에 의해
$$
\begin{aligned}
n_X + (m + 1)_X &= n_X + (m_X + 1) \\
&= (n_X + m_X) + 1 \\
&= (n + m + 1)_X
\end{aligned}
$$
이다. 따라서 $\alpha$와 $\beta$가 유한 서수이면 $\alpha + \beta$도 그렇다. 거꾸로 $\alpha + \beta$가 유한 서수이면 유한 (3)의 (i)에 의해 $\alpha + \beta \prec \omega$이다. 합 (3)에 의해 $\alpha \preceq \alpha + \beta$이고 (3)에 의해 $\beta \preceq \alpha + \beta$이므로 $\alpha \prec \omega$, $\beta \prec \omega$이고, 유한 (3)의 (i)에 의해 둘 다 유한 서수이다.

**7의 증명.** 먼저 $n_X + \omega = \omega$를 $n$에 대한 귀납법으로 보인다. $n = 0$이면 합 (4)이다. $n_X + \omega = \omega$이면 (6), (1)과 합 (6)에 의해
$$
\begin{aligned}
(n + 1)_X + \omega &= n_X + (1 + \omega) \\
&= n_X + \omega = \omega
\end{aligned}
$$
이다. $\omega \preceq \alpha$이면 (4)에 의해 $\alpha = \omega + \gamma$인 $\gamma$가 있고, (1)에 의해 $n_X + \alpha = (n_X + \omega) + \gamma = \omega + \gamma = \alpha$이다.

$\alpha \prec \omega$이면 유한 (3)의 (i)에 의해 $\alpha = n_X$인 정수 $n \ge 0$이 있고, (6)에 의해 $1 + \alpha = (1 + n)_X = \alpha + 1$이다. $\alpha \prec \alpha + 1$이므로 이것은 $\alpha$와 다르다.
:::

## 예시와 반례

:::example[괄호를 옮겨 계산하기]
$(\omega + 3) + (\omega + 2)$를 계산합니다. 결합법칙에 의해 $\omega + (3 + \omega) + 2$이고, (7)에 의해 $3 + \omega = \omega$이므로 값은 $\omega + \omega + 2$입니다. 가운데의 $3$이 뒤의 $\omega$에 흡수됩니다.
:::

:::example[왼쪽에서 빼기]
$\alpha = 3$, $\beta = \omega + 1$이면 $3 + \gamma = \omega + 1$인 $\gamma$는 $\omega + 1$입니다. $3 + (\omega + 1) = (3 + \omega) + 1 = \omega + 1$이기 때문입니다. $\alpha = \omega$이고 $\beta = \omega + 1$이면 $\gamma = 1$입니다. (4)의 $\gamma \preceq \beta$에서 등호가 성립하는 경우와 그렇지 않은 경우입니다.
:::

:::counterexample[왼쪽 자리에서는 엄격하지 않다]
(3)의 $\preceq$를 $\prec$로 바꿀 수 없습니다. $1 \prec 2$이지만 $1 + \omega = \omega = 2 + \omega$입니다. 같은 예가 오른쪽에 같은 서수를 더한 등식 $\beta + \alpha = \gamma + \alpha$에서 $\alpha$를 지울 수 없다는 것도 보여 줍니다.
:::

## 확인 질문

:::check[$\alpha + \beta = \beta$이면 $\alpha = 0$인가?]
아닙니다. $\alpha = 1$, $\beta = \omega$이면 $1 + \omega = \omega$입니다. 반면 $\alpha + \beta = \alpha$이면 $\alpha + \beta = \alpha + 0$이므로 (2)에 의해 $\beta = 0$입니다.
:::

:::check[$\beta$를 $\beta + 1$로 보내는 함수도 $H(X)$에서 $H(X)$로의 정규함수인가?]
아닙니다. 이 함수는 엄격하게 순서를 지키지만 $\omega$에서의 값 $\omega + 1$이 $\sup\{n + 1 : n \prec \omega\} = \omega$와 다릅니다. (5)는 오른쪽 자리를 바꾸는 함수에 관한 것입니다.
:::

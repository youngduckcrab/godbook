---
written_by: Claude
status: reviewed
sources:
  - ref: sep-logic-provability
    loc: "2.2절 The fixed point theorem — 문제 '나의 부정이 도출된다고 말하는 문장'과 같은 발상(출처는 GL 에서 고정점이 GL 의 동치까지 하나뿐이라는 일반 정리와 ¬□p 의 예를 말하고, 이 문제는 □¬p 꼴의 문장을 주어진 Prv 로 다룬다)"
  - ref: sep-goedel-incompleteness
    loc: "4.3절 Reflection Principles and Löb's Theorem — 문제 '도출되지 않는 문장의 부정을 더하기'와 같은 발상(출처는 반사 원리에서 A 를 ⊥ 로 두면 무모순성 문장이 나온다고 하고, 이 문제는 A 를 부정으로 더한 집합에서 ¬Prv[A] 를 묻고 A = ⊥ 로 둔다)"
added: 2026-12-22
---

:::exercise[조건을 하나씩 확인하기]
$\Gamma$가 $\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$인 무모순인 집합이라 하자. $\ulcorner \bot \urcorner = 3$이다. 다음 두 논리식이 $\Gamma$에서 [[derivability-conditions|도출가능성 조건]]의 (P1), (P2), (P3) 가운데 어느 것을 만족하는지 정하라.

1. $\operatorname{Prv} = (x_1 \doteq \underline{3})$
2. $\operatorname{Prv} = \neg\, x_1 \doteq \underline{3}$
3. 두 논리식 가운데 $\Gamma \vdash \neg \operatorname{Prv}[\bot]$인 것은 어느 것인가? 이것이 [[second-incompleteness-theorem|제2 불완전성 정리]]와 어긋나지 않는 까닭은 무엇인가?
:::

:::solution
서로 다른 문장은 괴델 수가 다르므로([[godel-numbering-of-strings|기호열의 괴델 수]]의 (2)(i)), $A$가 $\bot$이 아닌 $L_A$-문장이면 $\ulcorner A \urcorner \ne 3$이다. [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 (4)에 의해
$$
\Gamma \vdash \neg\, \underline{\ulcorner A \urcorner} \doteq \underline{3} \quad (A \ne \bot)
$$
이고, $\vdash \underline{3} \doteq \underline{3}$이다. $\Gamma$는 무모순이므로 어떤 문장과 그 부정이 함께 도출되지는 않는다.

1. $A \ne \bot$이면 $\Gamma \vdash \neg \operatorname{Prv}[A]$이고 $\Gamma \vdash \operatorname{Prv}[\bot]$이다.
   - (P1)은 성립하지 않는다. $\mathsf{Q}$의 공리 $\mathsf{Q}_2$는 $\bot$이 아니고 $\Gamma \vdash \mathsf{Q}_2$이지만 $\Gamma \vdash \neg \operatorname{Prv}[\mathsf{Q}_2]$이므로 $\Gamma \nvdash \operatorname{Prv}[\mathsf{Q}_2]$이다.
   - (P2)는 성립한다. $A \to B$는 $\bot$이 아니므로 $\Gamma \vdash \neg \operatorname{Prv}[A \to B]$이다. 앞부분의 부정이 도출되므로 $\Gamma \vdash \operatorname{Prv}[A \to B] \to (\operatorname{Prv}[A] \to \operatorname{Prv}[B])$이다.
   - (P3)은 성립하지 않는다. $A = \bot$으로 두자. $\operatorname{Prv}[\bot]$은 $\bot$이 아니므로 $\Gamma \vdash \neg \operatorname{Prv}\bigl[\operatorname{Prv}[\bot]\bigr]$이다. $\Gamma \vdash \operatorname{Prv}[\bot]$이므로 (P3)의 문장이 도출되면 $\Gamma$가 모순인 집합이 된다.

2. $A \ne \bot$이면 $\Gamma \vdash \operatorname{Prv}[A]$이고, $\operatorname{Prv}[\bot] = \neg\, \underline{3} \doteq \underline{3}$이므로 $\Gamma \vdash \neg \operatorname{Prv}[\bot]$이다.
   - (P1)은 성립한다. $\Gamma$가 무모순이므로 $\Gamma \vdash A$이면 $A \ne \bot$이고, $\Gamma \vdash \operatorname{Prv}[A]$이다.
   - (P2)는 성립하지 않는다. $A = \mathsf{Q}_2$, $B = \bot$으로 두면 $\operatorname{Prv}[A \to B]$와 $\operatorname{Prv}[A]$가 도출되고 $\neg \operatorname{Prv}[B]$가 도출된다. (P2)의 문장이 도출되면 $\Gamma$가 모순인 집합이 된다.
   - (P3)은 성립한다. $\operatorname{Prv}[A]$는 $\bot$이 아니므로 $\Gamma \vdash \operatorname{Prv}\bigl[\operatorname{Prv}[A]\bigr]$이고, 함의의 뒷부분이 도출되므로 함의가 도출된다.

3. 2의 논리식이다. 1의 논리식에서는 $\Gamma \vdash \operatorname{Prv}[\bot]$이므로 $\Gamma \nvdash \neg \operatorname{Prv}[\bot]$이다. 제2 불완전성 정리는 세 조건을 모두 만족하는 $\operatorname{Prv}$에 대한 정리이고 2의 논리식은 (P2)를 만족하지 않으므로 어긋나지 않는다. 오히려 (P2)를 빼면 결론이 성립하지 않을 수 있음을 보여 준다.
:::

:::exercise[여섯 문장의 참과 도출]
$\Gamma$, $P$, $\operatorname{Prv} = \exists x_2\, P$가 [[second-incompleteness-examples|무모순성 문장을 더한 이론]]의 첫머리와 같다고 하자. 곧 $\mathfrak{N} \models \Gamma$이고 $\operatorname{Prv}$는 $\Gamma$에서 도출가능성 조건을 만족하며, 모든 $L_A$-문장 $A$에서 $\mathfrak{N} \models \operatorname{Prv}[A]$인 것은 정확히 $\Gamma \vdash A$일 때이다. 다음과 같이 둔다.
$$
\begin{gathered}
S_1 = \operatorname{Prv}[\neg \bot], \quad S_2 = \neg \operatorname{Prv}[\bot], \\
S_3 = \operatorname{Prv}[S_2], \quad S_4 = \neg S_3, \\
S_5 = (S_2 \to S_4), \quad S_6 = (S_4 \to S_2)
\end{gathered}
$$
여섯 문장마다 $\mathfrak{N}$에서 참인지, $\Gamma$에서 도출되는지, 부정이 $\Gamma$에서 도출되는지 정하라.
:::

:::solution
$\mathfrak{N} \models \Gamma$이므로 $\Gamma$에서 도출되는 $L_A$-문장은 $\mathfrak{N}$에서 참이고, $\Gamma$는 무모순이다([[robinson-arithmetic|로빈슨 산술]]의 (3), (4)).

- $S_1$: $\Gamma \vdash \neg \bot$이므로 (P1)에 의해 도출된다. 참이고, 부정은 도출되지 않는다.
- $S_2$: 무모순성 문장을 더한 이론의 (1)을 $n = 1$에 쓰면 참이고, $S_2$도 $\operatorname{Prv}[\bot]$도 도출되지 않는다. $\neg S_2$가 도출되면 $\operatorname{Prv}[\bot]$이 도출되므로 부정도 도출되지 않는다.
- $S_3$: $\Gamma \nvdash S_2$이므로 $\mathfrak{N}$에서 거짓이고, 따라서 도출되지 않는다. [[second-incompleteness-theorem|제2 불완전성 정리]]의 (2)를 $A = S_2$에 쓰면 부정 $\neg S_3$도 도출되지 않는다.
- $S_4$: $S_3$이 거짓이므로 참이고, 방금 본 대로 도출되지 않는다. $\neg S_4 = \neg \neg S_3$이 도출되면 $S_3$이 도출되므로 부정도 도출되지 않는다.
- $S_5$: $\neg \operatorname{Prv}[\bot] \to \neg \operatorname{Prv}\bigl[\neg \operatorname{Prv}[\bot]\bigr]$이므로 [[formalized-lob-theorem|뢰브 정리의 안쪽 꼴과 괴델 문장]]의 (2)에 의해 도출된다. 참이고, 부정은 도출되지 않는다.
- $S_6$: $\Gamma \vdash \bot \to S_2$이므로 [[derivability-conditions|도출가능성 조건]]의 (4)(i)에 의해 $\Gamma \vdash \operatorname{Prv}[\bot] \to S_3$이다. $S_4$를 가정하고 $\operatorname{Prv}[\bot]$을 더하면 $\bot$이 도출되므로 $\Gamma \vdash S_4 \to S_2$이다. 참이고, 부정은 도출되지 않는다.

| 문장 | $\mathfrak{N}$ | $\Gamma$에서 |
|---|---|---|
| $S_1$, $S_5$, $S_6$ | 참 | 도출된다 |
| $S_2$, $S_4$ | 참 | 문장도 부정도 도출되지 않는다 |
| $S_3$ | 거짓 | 문장도 부정도 도출되지 않는다 |

$S_2$와 $S_4$는 어느 것도 도출되지 않지만, 둘이 동치라는 것은 도출된다.
:::

:::exercise[Prv 와 논리곱, 논리합]
$\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$이고 $\operatorname{Prv}$가 $\Gamma$에서 [[derivability-conditions|도출가능성 조건]]을 만족한다고 하자. $A$, $B$는 $L_A$-문장이다.

1. 다음을 보여라.
   $$
   \begin{aligned}
   \Gamma \vdash {}&\operatorname{Prv}[A \land B] \\
   &\leftrightarrow (\operatorname{Prv}[A] \land \operatorname{Prv}[B])
   \end{aligned}
   $$
2. 다음을 보여라.
   $$
   \begin{aligned}
   \Gamma \vdash {}&(\operatorname{Prv}[A] \lor \operatorname{Prv}[B]) \\
   &\to \operatorname{Prv}[A \lor B]
   \end{aligned}
   $$
3. $\Gamma$, $\operatorname{Prv}$가 [[second-incompleteness-examples|무모순성 문장을 더한 이론]]의 첫머리와 같다고 하자. 2의 함의를 뒤집은 문장이 $\Gamma$에서 도출되지 않는 $A$, $B$를 찾아라.
:::

:::solution
1. $\Gamma \vdash (A \land B) \to A$이고 $\Gamma \vdash (A \land B) \to B$이므로 도출가능성 조건의 (4)(i)에 의해 $\operatorname{Prv}[A \land B]$를 가정하면 $\operatorname{Prv}[A]$와 $\operatorname{Prv}[B]$가 도출된다. 거꾸로 $\Gamma \vdash A \to (B \to (A \land B))$이므로 (4)(ii)에 의해
   $$
   \begin{aligned}
   \Gamma \vdash {}&\operatorname{Prv}[A] \\
   &\to (\operatorname{Prv}[B] \to \operatorname{Prv}[A \land B])
   \end{aligned}
   $$
   이다. $\operatorname{Prv}[A] \land \operatorname{Prv}[B]$를 가정하면 $\operatorname{Prv}[A \land B]$가 도출된다.

2. $\Gamma \vdash A \to (A \lor B)$이고 $\Gamma \vdash B \to (A \lor B)$이므로 (4)(i)에 의해 $\operatorname{Prv}[A]$에서도 $\operatorname{Prv}[B]$에서도 $\operatorname{Prv}[A \lor B]$가 도출된다. 경우를 나누면 된다.

3. $A = \operatorname{Prv}[\bot]$, $B = \neg A$로 두자. $\vdash A \lor \neg A$이므로([[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (10)) (P1)에 의해 $\Gamma \vdash \operatorname{Prv}[A \lor B]$이다. 뒤집은 함의가 도출된다면 $\Gamma \vdash \operatorname{Prv}[A] \lor \operatorname{Prv}[B]$이다. $\mathfrak{N} \models \Gamma$이므로 이 문장은 $\mathfrak{N}$에서 참이고, $\mathfrak{N} \models \operatorname{Prv}[A]$이거나 $\mathfrak{N} \models \operatorname{Prv}[B]$이다. 도출가능성 조건의 (3)에 의해 $\Gamma \vdash A$이거나 $\Gamma \vdash \neg A$이다. 무모순성 문장을 더한 이론의 (1)을 $n = 1$에 쓰면 $\Gamma$는 $A$도 $\neg A$도 도출하지 않으므로 모순이다.
:::

:::exercise[서로 물린 두 함의]
$\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$이고 $\operatorname{Prv}$가 $\Gamma$에서 [[derivability-conditions|도출가능성 조건]]을 만족한다고 하자. $A$, $B$는 $L_A$-문장이다.

1. $\Gamma \vdash \operatorname{Prv}[A] \to B$이고 $\Gamma \vdash \operatorname{Prv}[B] \to A$이면 $\Gamma \vdash A$이고 $\Gamma \vdash B$임을 보여라.
2. $\Gamma \vdash \operatorname{Prv}[A] \to B$만으로는 $\Gamma \vdash A$도 $\Gamma \vdash B$도 나오지 않을 수 있음을 보여라. $\Gamma$, $\operatorname{Prv}$를 [[second-incompleteness-examples|무모순성 문장을 더한 이론]]의 첫머리와 같이 잡아라.
:::

:::solution
1. $C = (A \land B)$로 두자. $\Gamma \vdash C \to A$이고 $\Gamma \vdash C \to B$이므로 도출가능성 조건의 (4)(i)에 의해
   $$
   \begin{aligned}
   &\Gamma \vdash \operatorname{Prv}[C] \to \operatorname{Prv}[A], \\
   &\Gamma \vdash \operatorname{Prv}[C] \to \operatorname{Prv}[B]
   \end{aligned}
   $$
   이다. $\operatorname{Prv}[C]$를 가정하면 첫째 줄과 $\operatorname{Prv}[A] \to B$에서 $B$가, 둘째 줄과 $\operatorname{Prv}[B] \to A$에서 $A$가 도출된다. 그래서 $\Gamma \vdash \operatorname{Prv}[C] \to C$이고, [[lob-theorem|뢰브의 정리]]의 (1)에 의해 $\Gamma \vdash C$이다. 따라서 $\Gamma \vdash A$이고 $\Gamma \vdash B$이다.

   $A = B$이면 이것은 뢰브의 정리의 (1)에서 어려운 쪽 방향이다.

2. $A = \bot$, $B = \operatorname{Prv}[\bot]$으로 두자. $\operatorname{Prv}[A] \to B$는 $\operatorname{Prv}[\bot] \to \operatorname{Prv}[\bot]$이므로 도출된다. $\Gamma$는 무모순이므로 $\Gamma \nvdash A$이고, 무모순성 문장을 더한 이론의 (1)에 의해 $\Gamma \nvdash B$이다. 1에 의해 $\operatorname{Prv}[B] \to A$는 도출되지 않는다.
:::

:::exercise[도출되지 않는 문장의 부정을 더하기]
$\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$이고 $\operatorname{Prv}$가 $\Gamma$에서 [[derivability-conditions|도출가능성 조건]]을 만족한다고 하자. $A$는 $L_A$-문장이고 $\Gamma_A = \Gamma \cup \{\neg A\}$이다.

1. $\Gamma_A \vdash \neg \operatorname{Prv}[A]$인 것은 정확히 $\Gamma \vdash A$일 때임을 보여라.
2. $\Gamma \nvdash A$이면 $\Gamma \cup \{\neg A, \operatorname{Prv}[A]\}$가 무모순임을 보여라. 이 집합의 모형에서는 "$A$가 도출된다"고 적은 문장이 참이고 $A$는 거짓이다.
3. 1에서 $A = \bot$으로 두면 무엇이 되는가?
:::

:::solution
연역 정리와 무모순에 관한 사실은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (8)과 (11)이다.

1. $\Gamma \vdash A$이면 $\Gamma_A$에서 $A$와 $\neg A$가 모두 도출되므로 $\Gamma_A$는 모순인 집합이고 모든 문장을 도출한다.

   거꾸로 $\Gamma_A \vdash \neg \operatorname{Prv}[A]$라 하자. 연역 정리에 의해 $\Gamma \vdash \neg A \to \neg \operatorname{Prv}[A]$이다. $\Gamma$에 $\operatorname{Prv}[A]$와 $\neg A$를 더하면 $\bot$이 도출되므로 (7)(v)에 의해 $\Gamma \cup \{\operatorname{Prv}[A]\} \vdash A$이고, $\Gamma \vdash \operatorname{Prv}[A] \to A$이다. [[lob-theorem|뢰브의 정리]]의 (1)에 의해 $\Gamma \vdash A$이다.

2. 1에 의해 $\Gamma_A \nvdash \neg \operatorname{Prv}[A]$이다. (11)(iv)에 의해 $\Gamma_A \cup \{\operatorname{Prv}[A]\}$는 모순인 집합이 아니다.

3. $\vdash \neg \bot$이므로 $\Gamma_A = \Gamma \cup \{\neg \bot\}$과 $\Gamma$는 같은 문장을 도출한다. 1은 "$\Gamma \vdash \neg \operatorname{Prv}[\bot]$인 것은 정확히 $\Gamma \vdash \bot$일 때"가 된다. $\Gamma$가 무모순이면 $\Gamma \nvdash \neg \operatorname{Prv}[\bot]$이고, 이것이 [[second-incompleteness-theorem|제2 불완전성 정리]]의 (1)이다.
:::

:::exercise[나의 부정이 도출된다고 말하는 문장]
$\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A}$이고 $\operatorname{Prv}$가 $\Gamma$에서 도출가능성 조건을 만족한다고 하자.

1. $X = \operatorname{Prv}[\bot]$이 $\Gamma \vdash X \leftrightarrow \operatorname{Prv}[\neg X]$를 만족함을 보여라.
2. $X$가 $\Gamma \vdash X \leftrightarrow \operatorname{Prv}[\neg X]$인 $L_A$-문장이면 $\Gamma \vdash X \leftrightarrow \operatorname{Prv}[\bot]$임을 보여라.
3. $\Gamma$가 무모순이면 그런 $X$의 부정은 $\Gamma$에서 도출되지 않음을 보여라. $\Gamma$, $\operatorname{Prv}$가 [[second-incompleteness-examples|무모순성 문장을 더한 이론]]의 첫머리와 같으면 $X$는 도출되는가? $\mathfrak{N}$에서 참인가?
:::

:::solution
1. $\Gamma \vdash \bot \to \neg X$이므로 [[derivability-conditions|도출가능성 조건]]의 (4)(i)에 의해 $\Gamma \vdash \operatorname{Prv}[\bot] \to \operatorname{Prv}[\neg X]$이다. 거꾸로 [[formalized-lob-theorem|뢰브 정리의 안쪽 꼴과 괴델 문장]]의 (2)는 $\Gamma \vdash \neg X \to \neg \operatorname{Prv}[\neg X]$이다. $\operatorname{Prv}[\neg X]$와 $\neg X$를 함께 가정하면 $\bot$이 도출되므로 $\Gamma \vdash \operatorname{Prv}[\neg X] \to X$이다.

2. $D = \neg X$로 두자. $X \leftrightarrow \operatorname{Prv}[D]$의 양쪽을 부정하면 $\Gamma \vdash D \leftrightarrow \neg \operatorname{Prv}[D]$이다. 뢰브 정리의 안쪽 꼴과 괴델 문장의 (3)에 의해 $\Gamma \vdash \neg X \leftrightarrow \neg \operatorname{Prv}[\bot]$이고, 다시 양쪽을 부정하고 이중부정을 없애면 $\Gamma \vdash X \leftrightarrow \operatorname{Prv}[\bot]$이다.

3. 2에 의해 $\Gamma \vdash \neg X$이면 $\Gamma \vdash \neg \operatorname{Prv}[\bot]$이고, $\Gamma$가 무모순이므로 [[second-incompleteness-theorem|제2 불완전성 정리]]의 (1)과 어긋난다.

   $\Gamma$, $\operatorname{Prv}$가 무모순성 문장을 더한 이론의 첫머리와 같다고 하자. 그 항목의 (1)에 의해 $\Gamma \nvdash \operatorname{Prv}[\bot]$이므로 $\Gamma \nvdash X$이다. 또 $\mathfrak{N} \models \Gamma$이므로 $X \leftrightarrow \operatorname{Prv}[\bot]$은 $\mathfrak{N}$에서 참이고, $\mathfrak{N} \models \neg \operatorname{Prv}[\bot]$이므로 $X$는 $\mathfrak{N}$에서 거짓이다. $X$는 자신의 부정이 도출된다고 말하는데, 그 부정은 도출되지 않는다.
:::

:::exercise[두 증명가능성 논리식 사이의 함의]
$\Gamma$와 $P$가 [[theory-with-derivability-conditions|도출가능성 조건을 만족하는 이론]]의 것이고 $\operatorname{Prv} = \exists x_2\, P$라 하자. [[mostowski-provability-formula|무모순성이 도출되는 논리식]]처럼
$$
\begin{gathered}
P^{\mathsf{M}} = \bigl(P \land \neg P(\underline{3}/x_1)\bigr), \\
\operatorname{Prv}^{\mathsf{M}} = \exists x_2\, P^{\mathsf{M}}
\end{gathered}
$$
으로 둔다. $A$는 $L_A$-문장이다. [[derivability-conditions|도출가능성 조건]]의 (3)과 무모순성이 도출되는 논리식의 (1)에 의해, $\operatorname{Prv}[A]$와 $\operatorname{Prv}^{\mathsf{M}}[A]$는 둘 다 정확히 $\Gamma \vdash A$일 때 $\mathfrak{N}$에서 참이다. 이 문제는 $\Gamma$에서 둘 사이의 어느 함의가 도출되는지 묻는다.

1. 모든 $A$에서 $\Gamma \vdash \operatorname{Prv}^{\mathsf{M}}[A] \to \operatorname{Prv}[A]$임을 보여라.
2. $\Gamma \vdash A$이면 $\Gamma \vdash \operatorname{Prv}[A] \leftrightarrow \operatorname{Prv}^{\mathsf{M}}[A]$이지만, $A = \bot$이면 그렇지 않음을 보여라.
3. "두 논리식이 $\mathfrak{N}$에서 같은 문장들에 대해 참이면 하나가 도출가능성 조건을 만족할 때 다른 것도 만족한다"는 주장이 거짓임을 설명하라.
:::

:::solution
도출가능성 조건을 만족하는 이론의 (1)과 (2)에 의해 $\Gamma$는 결정가능하고 $\mathsf{Q}$를 품으며 무모순이고, $P$는 $W_\Gamma$를 $\mathsf{Q}$에서 표현한다.

1. $a = \ulcorner A \urcorner$로 두자. $P(\underline{3}/x_1)$에는 $x_1$이 자유롭게 나오지 않으므로
   $$
   \begin{aligned}
   &\operatorname{Prv}^{\mathsf{M}}[A] \\
   &= \exists x_2\, \bigl(P(\underline{a}/x_1) \land \neg P(\underline{3}/x_1)\bigr), \\
   &\operatorname{Prv}[A] = \exists x_2\, P(\underline{a}/x_1)
   \end{aligned}
   $$
   이다. 새 매개 상수 $\mathfrak{c}$로 $x_2$의 자리를 두면 $P(\underline{a}/x_1)(\mathfrak{c}/x_2) \land \neg P(\underline{3}/x_1)(\mathfrak{c}/x_2)$에서 앞부분이 도출되고, $\exists$ 넣기로 $\operatorname{Prv}[A]$가 도출된다. $\exists$ 빼기와 연역 정리로 함의를 얻는다([[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (7), (8)).

2. $\Gamma \vdash A$라 하자. $\operatorname{Prv}$와 $\operatorname{Prv}^{\mathsf{M}}$은 모두 (P1)을 만족하므로(도출가능성 조건의 (3), 무모순성이 도출되는 논리식의 (1)) 두 문장이 모두 도출되고, 따라서 동치가 도출된다.

   $A = \bot$이라 하자. 무모순성이 도출되는 논리식의 (2)에 의해 $\Gamma \vdash \neg \operatorname{Prv}^{\mathsf{M}}[\bot]$이다. $\Gamma \vdash \operatorname{Prv}[\bot] \leftrightarrow \operatorname{Prv}^{\mathsf{M}}[\bot]$이면 $\Gamma \vdash \neg \operatorname{Prv}[\bot]$이 되어 도출가능성 조건을 만족하는 이론의 (4)와 어긋난다.

3. 문제에서 말한 대로 $\operatorname{Prv}$와 $\operatorname{Prv}^{\mathsf{M}}$은 $\mathfrak{N}$에서 같은 문장들에 대해 참이고, $\operatorname{Prv}$는 도출가능성 조건을 만족한다. $\operatorname{Prv}^{\mathsf{M}}$은 만족하지 않는다. 만족한다면 무모순인 $\Gamma$에서 $\neg \operatorname{Prv}^{\mathsf{M}}[\bot]$이 도출되는 것이 [[second-incompleteness-theorem|제2 불완전성 정리]]의 (1)과 어긋나기 때문이다. 도출가능성 조건은 문장이 $\mathfrak{N}$에서 참인지가 아니라 $\Gamma$에서 무엇이 도출되는지에 관한 조건이다.
:::

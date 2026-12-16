---
written_by: Claude
status: reviewed
sources:
  - ref: open-logic-project-text
    loc: "First-Order Languages 절, content/first-order-logic/syntax-and-semantics/first-order-languages.tex:144–157 — 문제 '논리곱과 논리합 없애기'와 같은 발상(출처는 {¬, ∨}, {¬, ∧}, {¬, →} 가 'truth functionally complete' 하다고 설명 글에서 말하고 증명하지 않는다)"
added: 2026-12-16
---

:::exercise[두 논리식의 진리표]
$S = \{p_1, p_2, p_3\}$ 위의 진리표로 다음 두 논리식을 판정하라. 항진식인가, 만족가능한가?

1. $A = ((p_1 \lor p_2) \to (p_1 \land p_3))$
2. $B = ((p_1 \land (p_2 \lor p_3)) \leftrightarrow ((p_1 \land p_2) \lor (p_1 \land p_3)))$
:::

:::solution
$\operatorname{PV}(A) = \operatorname{PV}(B) = S$이므로 [[tautology-is-decided-by-finitely-many-assignments|진리표로 하는 판정]]의 (1)에 의해 진리표의 줄은 $2^3 = 8$개이다. 아래 표에서 줄 $g$는 $p_1$, $p_2$, $p_3$에서의 값을 차례로 적은 것이다. 칸의 값은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (1)의 재귀식, 곧 $N$과 $M_\ast$의 표로 안쪽부터 계산했다. $L = (p_1 \land (p_2 \lor p_3))$, $R = ((p_1 \land p_2) \lor (p_1 \land p_3))$라 하자.

| $g$ | $A$ | $L$ | $R$ | $B$ |
| :---: | :---: | :---: | :---: | :---: |
| $TTT$ | $T$ | $T$ | $T$ | $T$ |
| $TTF$ | $F$ | $T$ | $T$ | $T$ |
| $TFT$ | $T$ | $T$ | $T$ | $T$ |
| $TFF$ | $F$ | $F$ | $F$ | $T$ |
| $FTT$ | $F$ | $F$ | $F$ | $T$ |
| $FTF$ | $F$ | $F$ | $F$ | $T$ |
| $FFT$ | $T$ | $F$ | $F$ | $T$ |
| $FFF$ | $T$ | $F$ | $F$ | $T$ |

$B$의 칸은 진릿값 할당의 (2)의 (vii)에 의해 $L$과 $R$의 칸이 같은 줄에서 $T$이다.

1. $A$는 $TTT$, $TFT$, $FFT$, $FFF$의 네 줄에서 $T$이고 나머지 네 줄에서 $F$이다. 진리표로 하는 판정의 (2)의 (ii)에 의해 $A$는 만족가능하고, (i)에 의해 항진식이 아니다(예를 들어 $TTF$ 줄에서 $F$).
2. $B$는 여덟 줄 모두에서 $T$이므로 (2)의 (i)에 의해 항진식이다. 항진식은 [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]]의 (2)에 의해 만족가능하다. [[equivalent-formulas|논리적 동치]]의 (1)에 의해 $L$과 $R$는 논리적으로 동치이다.
:::

:::exercise[세 귀결의 판정]
다음 각각이 성립하는지 판정하라.

1. $\{(p_1 \to p_2), \neg (p_2 \land p_3)\} \models (p_1 \to \neg p_3)$
2. $\{(p_1 \lor p_2), (\neg p_1 \lor p_3)\} \models (p_2 \lor p_3)$
3. $\{(p_1 \to p_2), (p_3 \to p_2)\} \models (p_1 \to p_3)$
:::

:::solution
아래에서 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)의 번호를 쓴다.

1. 성립한다. 할당 $v$가 두 가정을 만족한다고 하자. $v \models (p_1 \to \neg p_3)$을 보이려면 (vi)에 의해 $v \models p_1$일 때 $v \models \neg p_3$임을 보이면 된다. $v \models p_1$이면 (vi)과 $v \models (p_1 \to p_2)$에서 $v \models p_2$이다. (iii)에 의해 $v \not\models (p_2 \land p_3)$이고, (iv)에 의해 $v \not\models p_2$이거나 $v \not\models p_3$인데 $v \models p_2$이므로 $v \not\models p_3$이다. 다시 (iii)에 의해 $v \models \neg p_3$이다.

2. 성립한다. 할당 $v$가 두 가정을 만족한다고 하자. (v)에 의해 $v \models p_1$이거나 $v \models p_2$이다. $v \models p_2$이면 (v)에 의해 $v \models (p_2 \lor p_3)$이다. $v \models p_1$이면 (iii)에 의해 $v \not\models \neg p_1$이고, $v \models (\neg p_1 \lor p_3)$이므로 (v)에 의해 $v \models p_3$이며, 다시 (v)에 의해 $v \models (p_2 \lor p_3)$이다.

3. 성립하지 않는다. 진릿값 할당의 (4)에 의해 $p_1$, $p_2$에서 $T$, $p_3$에서 $F$인 할당 $v$가 있다. (ii)와 (vi)에 의해 $v \models (p_1 \to p_2)$, $v \models (p_3 \to p_2)$이고 $v \not\models (p_1 \to p_3)$이다. [[semantic-entailment|논리적 귀결]]의 (1)에 의해 귀결이 아니다.
:::

:::exercise[논리합의 귀결과 부정의 가정]
$\Gamma \subseteq \mathrm{Frm}$이고 $A$, $B$가 논리식일 때, $\Gamma \models (A \lor B)$인 것은 정확히 $\Gamma \cup \{\neg A\} \models B$일 때임을 보여라. 이것으로 $(A \lor B)$가 항진식인 것은 정확히 $\{\neg A\} \models B$일 때임을 보여라.
:::

:::solution
[[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (3)에 의해 $v \models \Gamma \cup \{\neg A\}$인 것은 정확히 $v \models \Gamma$이고 $v \models \neg A$일 때이다.

($\Rightarrow$) $v \models \Gamma \cup \{\neg A\}$라 하자. $v \models \Gamma$이므로 가정에서 $v \models (A \lor B)$이고, 진릿값 할당의 (2)의 (v)에 의해 $v \models A$이거나 $v \models B$이다. $v \models \neg A$이므로 (2)의 (iii)에 의해 $v \not\models A$이고, 따라서 $v \models B$이다.

($\Leftarrow$) $v \models \Gamma$라 하자. $v \models A$이면 (2)의 (v)에 의해 $v \models (A \lor B)$이다. $v \not\models A$이면 (2)의 (iii)에 의해 $v \models \neg A$이므로 $v \models \Gamma \cup \{\neg A\}$이고, 가정에서 $v \models B$이며 (2)의 (v)에 의해 $v \models (A \lor B)$이다.

$\Gamma = \emptyset$으로 두면 $\emptyset \cup \{\neg A\} = \{\neg A\}$이고, [[semantic-entailment|논리적 귀결]]의 (2)에 의해 $\emptyset \models (A \lor B)$는 $(A \lor B)$가 항진식이라는 것과 같다.
:::

:::exercise[논리곱과 논리합 없애기]
모든 논리식 $A$에 $\land$와 $\lor$가 나오지 않는 논리식으로서 $A$와 논리적으로 동치인 것이 있음을 보여라. 또 $((p_1 \land p_2) \lor \neg p_3)$에 대해 그런 논리식을 하나 적어라.
:::

:::solution
[[recursion-on-propositional-formulas|명제 논리식 위의 재귀]]의 (3)을 $Y = \mathrm{Frm}$, $y_\bot = \bot$, $v(p_n) = p_n$, $N(C) = \neg C$와
$$
\begin{gathered}
M_\land(C, D) = \neg (C \to \neg D), \\
M_\lor(C, D) = (\neg C \to D), \\
M_\to(C, D) = (C \to D)
\end{gathered}
$$
로 써서 함수 $\tau : \mathrm{Frm} \to \mathrm{Frm}$을 얻는다. 곧 $\tau$는 원자에서 제자리이고 $\tau(\neg A) = \neg \tau(A)$, $\tau((A \land B)) = \neg (\tau(A) \to \neg \tau(B))$, $\tau((A \lor B)) = (\neg \tau(A) \to \tau(B))$, $\tau((A \to B)) = (\tau(A) \to \tau(B))$이다. 모든 논리식 $A$에서 "$\tau(A)$에 $\land$와 $\lor$가 나오지 않고 $\tau(A)$와 $A$가 논리적으로 동치"임을 [[propositional-formula|명제 논리식]]의 (2)의 귀납법으로 보인다.

**나오지 않는다.** 원자 논리식 $\langle \bot \rangle$, $\langle p_n \rangle$에 나오는 기호는 [[string-of-symbols|기호열]]의 (6)에 의해 $\bot$이나 $p_n$뿐이다. 같은 (6)에 의해 $\neg C$, $(C \to D)$에 나오는 기호는 $\neg$, $\to$이거나 $C$, $D$에 나오는 기호이다. 귀납 가정에 의해 $\tau(A)$, $\tau(B)$에는 $\land$, $\lor$가 나오지 않으므로 $\tau$의 다섯 경우의 값에도 나오지 않는다.

**동치.** 아래에서 [[equivalent-formulas|논리적 동치]]의 번호를 쓰고 "논리적으로 동치"를 줄여 "동치"라 한다. (2)에 의해 이것은 동치관계이므로 이어서 쓸 수 있다. 원자이면 $\tau(A) = A$이고 (2)의 반사성에 의해 동치이다. 귀납 가정으로 $A' = \tau(A)$와 $A$, $B' = \tau(B)$와 $B$가 동치라 하자.

- $\neg A'$과 $\neg A$는 (4)에 의해 동치이고, $(A' \to B')$과 $(A \to B)$도 (4)에 의해 동치이다.
- (5)의 (ii)에 의해 $(\neg A' \to B')$은 $(\neg \neg A' \lor B')$과 동치이다. (5)의 (i)과 (4)에 의해 이것은 $(A' \lor B')$과 동치이고, 다시 (4)에 의해 $(A \lor B)$와 동치이다.
- (5)의 (ii)에 의해 $(A' \to \neg B')$은 $(\neg A' \lor \neg B')$과 동치이고, (5)의 (iii)에 의해 이것은 $\neg (A' \land B')$과 동치이다. (4)에 의해 $\neg (A' \to \neg B')$은 $\neg \neg (A' \land B')$과 동치이고, (5)의 (i)에 의해 이것은 $(A' \land B')$과 동치이며, (4)에 의해 $(A \land B)$와 동치이다.

**예.** $\tau((p_1 \land p_2)) = \neg (p_1 \to \neg p_2)$, $\tau(\neg p_3) = \neg p_3$이므로
$$
\begin{aligned}
&\tau(((p_1 \land p_2) \lor \neg p_3)) \\
&\quad = (\neg \neg (p_1 \to \neg p_2) \to \neg p_3)
\end{aligned}
$$
이다. 위의 증명에 의해 이것은 $((p_1 \land p_2) \lor \neg p_3)$와 논리적으로 동치이다.
:::

:::exercise[조건문만 쓰는 논리식으로는 얻지 못하는 것]
$\bot$, $\neg$, $\land$, $\lor$가 나오지 않는 논리식을 이 문제에서 **조건문 논리식**이라 하자.

1. 모든 명제 변수에서 값이 $T$인 할당 $u$가 있음을 보이고, $u$가 모든 조건문 논리식을 만족함을 보여라.
2. $\neg p_1$과 논리적으로 동치인 조건문 논리식은 없음을 보여라.
:::

:::solution
1. [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4)를 $S = \mathrm{PVar}$와 모든 값이 $T$인 함수 $g : \mathrm{PVar} \to \{T, F\}$에 쓰면 $u|_{\mathrm{PVar}} = g$인 할당 $u$가 있고, 이 $u$는 모든 명제 변수에서 값이 $T$이다.

   성질 "$A$가 조건문 논리식이면 $u \models A$"를 [[propositional-formula|명제 논리식]]의 (2)의 귀납법으로 보인다. $\langle \bot \rangle$에는 $\bot$이 나오므로 조건문 논리식이 아니어서 성질을 가진다. $u \models p_n$은 진릿값 할당의 (2)의 (ii)이다. $\neg A$에는 $\neg$이 나오고, $(A \land B)$와 $(A \lor B)$에는 $\land$, $\lor$가 나오므로([[string-of-symbols|기호열]]의 (6)) 성질을 가진다. $(A \to B)$가 조건문 논리식이면 기호열의 (6)에 의해 $B$에 나오는 기호는 $(A \to B)$에도 나오므로 $B$도 조건문 논리식이고, 귀납 가정에 의해 $u \models B$이다. 진릿값 할당의 (2)의 (vi)에 의해 $u \models (A \to B)$이다.

2. 진릿값 할당의 (2)의 (ii), (iii)에 의해 $u \not\models \neg p_1$이다. 조건문 논리식 $C$는 1에 의해 $\overline{u}(C) = T \ne F = \overline{u}(\neg p_1)$이므로 [[equivalent-formulas|논리적 동치]]의 정의에 의해 $\neg p_1$과 논리적으로 동치가 아니다. 앞 문제의 $\tau$가 $\neg$과 $\bot$을 남겨 두는 까닭이 여기 있다. 조건문만으로는 부정을 만들 수 없다.
:::

:::exercise[나오는 명제 변수가 겹치지 않는 두 논리식]
$A$, $B$는 논리식이고 $\operatorname{PV}(A) \cap \operatorname{PV}(B) = \emptyset$이다.

1. $A$와 $B$가 둘 다 만족가능하면 $\{A, B\}$가 만족가능함을 보여라.
2. $(A \to B)$가 항진식이면 $A$가 만족 불가능하거나 $B$가 항진식임을 보여라.
3. $\operatorname{PV}(A) \cap \operatorname{PV}(B) = \emptyset$을 빼면 2가 성립하지 않는 예를 들어라.
:::

:::solution
1. $v_1 \models A$, $v_2 \models B$인 할당이 있다. $S = \operatorname{PV}(A)$, $g = v_1|_S$라 하면 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4)에 의해 $v = g \cup v_2|_{\mathrm{PVar} - S}$는 할당이다. $v$는 $\operatorname{PV}(A)$의 원소에서 $v_1$과 같으므로 [[truth-value-depends-only-on-occurring-variables|진릿값은 나오는 명제 변수의 값으로 정해진다]]의 (2)에 의해 $v \models A$이다. $\operatorname{PV}(B) \cap S = \emptyset$이므로 $\operatorname{PV}(B) \subseteq \mathrm{PVar} - S$이고, $v$는 $\operatorname{PV}(B)$의 원소에서 $v_2$와 같아 같은 (2)에 의해 $v \models B$이다. 진릿값 할당의 (3)에 의해 $v \models \{A, B\}$이다.

2. $A$가 만족가능하고 $B$가 항진식이 아니라고 하자. $v' \not\models B$인 할당 $v'$이 있고, 진릿값 할당의 (2)의 (iii)에 의해 $v' \models \neg B$이므로 $\neg B$는 만족가능하다. [[subformula-and-occurring-variables|부분논리식과 나오는 명제 변수]]의 정의에 의해 $\operatorname{PV}(\neg B) = \operatorname{PV}(B)$이므로 1을 $A$와 $\neg B$에 쓸 수 있고, $v \models A$, $v \models \neg B$인 할당 $v$가 있다. 그러면 $v \not\models B$이고 (2)의 (vi)에 의해 $v \not\models (A \to B)$이므로 $(A \to B)$는 항진식이 아니다.

3. $A = B = p_1$이라 하자. 진릿값 할당의 (2)의 (vi)에 의해 모든 할당이 $(p_1 \to p_1)$을 만족하므로 이것은 항진식이다. 그러나 (4)로 얻는 $p_1$에서 $T$인 할당과 $F$인 할당이 있어 $p_1$은 만족가능하고 항진식이 아니다.
:::

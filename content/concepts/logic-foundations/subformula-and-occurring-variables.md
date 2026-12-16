---
title: 부분논리식과 나오는 명제 변수
title_en: Subformulas and Occurring Propositional Variables
aliases: [부분논리식, 진부분논리식, 직접 부분논리식, 나오는 변수, subformula, proper subformula, immediate subformula, Sub, PV]
kind: definition
field: logic-foundations
msc: ["03B05"]
level: intro
summary: 명제 논리식 A 의 부분논리식의 집합 Sub(A) 와 A 에 나오는 명제 변수의 집합 PV(A) 를 논리식에 대한 재귀로 정의한다. Sub(A) 는 A 를 품는 유한집합이고 원소가 2·(연결사의 개수) + 1 개 이하이며, 부분논리식의 관계는 추이적이고, 부분논리식은 A 안에 이어진 조각으로 나타난다. PV(A) 는 A 에 기호로 나오는 명제 변수 전체와 같다.
requires: [recursion-on-propositional-formulas, unique-readability-of-propositional-formulas, propositional-formula, string-of-symbols, power-set, set-operations, finite-set, disjoint-union-count, number-of-elements-is-unique]
sources:
  - ref: open-logic-project-text
    loc: "Subformulas 절(1차 논리), 설명 문단, Definition Immediate subformula, Definition Proper subformula, Definition subformula, 설명 문단, Proposition subfrm-trans, Proposition count-subfrms, content/first-order-logic/syntax-and-semantics/subformulas.tex:13–109; Valuations and Satisfaction 절(명제 논리), Theorem Local Determination, content/propositional-logic/syntax-and-semantics/valuations-sat.tex:133–139"
    checked: original
    note: "출처는 1차 논리 장에서 직접 부분논리식(immediate subformula)을 경우마다, 진부분논리식(proper subformula)을 재귀로 정의하고 부분논리식을 'A 자신과 그 진부분논리식'으로 정의한다(subformulas.tex:20–68). 이 항목은 Sub(A) 를 재귀로 정의하고 진부분논리식을 Sub(A) − {A} 로 두었다. (6)이 출처의 진부분논리식의 재귀식과 같다는 것을 보인다. 추이성(Proposition subfrm-trans, 90–95행)과 '연결사와 양화사가 n 개인 논리식의 부분논리식은 2n + 1 개 이하'(Proposition count-subfrms, 101–105행)는 출처가 연습문제로 남긴다. 이 항목의 (2), (1)이 명제 논리식에서의 그 두 명제와 그 증명이다. 명제 논리의 Theorem Local Determination(valuations-sat.tex:133–139)은 'A 에 나오는(occurring in A) 명제 변수'를 정의 없이 쓴다. PV(A) 와 그 (5)가 이 말을 재귀와 '기호로 나온다' 두 가지로 정해 같음을 보인 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 부정 주장 재검색, 부분논리식 상한의 경계값, 변수 집합 기호를 PV 로)"
updated: 2026-12-16
---

:::statement
명제 논리의 기호, $\mathrm{PVar}$, 논리식과 보통 표기는 [[propositional-formula|명제 논리식]]의 것이고, 논리식 위의 재귀 (2), (3)과 연결사의 개수 $\operatorname{cn}$은 [[recursion-on-propositional-formulas|명제 논리식 위의 재귀]]의 것이다. 기호열, 길이, 이어 붙이기, "나온다"는 [[string-of-symbols|기호열]]의 것이고, 멱집합 $\mathscr{P}$는 [[power-set]]의 것이다. 아래에서 $A$, $B$, $C$는 논리식이고 $\ast$는 두 자리 연결사이다.

**부분논리식.** 논리식 위의 재귀 (2)에 의해 정해지는 함수 $\operatorname{Sub} : \mathrm{Frm} \to \mathscr{P}(\mathrm{Frm})$로서
$$
\begin{aligned}
&\operatorname{Sub}(A) = \{A\} \\
&\qquad (A \text{가 원자 논리식}), \\
&\operatorname{Sub}(\neg A) = \operatorname{Sub}(A) \cup \{\neg A\}, \\
&\operatorname{Sub}((A \ast B)) = \operatorname{Sub}(A) \\
&\qquad \cup \operatorname{Sub}(B) \cup \{(A \ast B)\}
\end{aligned}
$$
인 것을 생각한다. $\operatorname{Sub}(A)$의 원소를 $A$의 **부분논리식**(subformula), $\operatorname{Sub}(A) - \{A\}$의 원소를 $A$의 **진부분논리식**(proper subformula)이라 한다. $\neg B$의 **직접 부분논리식**(immediate subformula)은 $B$ 하나이고, $(B \ast C)$의 직접 부분논리식은 $B$와 $C$이며, 원자 논리식에는 직접 부분논리식이 없다.

**나오는 명제 변수.** 논리식 위의 재귀 (3)에 의해 정해지는 함수 $\operatorname{PV} : \mathrm{Frm} \to \mathscr{P}(\mathrm{PVar})$로서
$$
\begin{gathered}
\operatorname{PV}(\bot) = \emptyset, \quad \operatorname{PV}(p_n) = \{p_n\}, \\
\operatorname{PV}(\neg A) = \operatorname{PV}(A), \\
\operatorname{PV}((A \ast B)) = \operatorname{PV}(A) \cup \operatorname{PV}(B)
\end{gathered}
$$
인 것을 생각하고, $\operatorname{PV}(A)$의 원소를 $A$에 **나오는 명제 변수**라 한다.

다음이 성립한다.

1. (유한하다) $A \in \operatorname{Sub}(A) \subseteq \mathrm{Frm}$이고, $\operatorname{Sub}(A)$는 유한집합이며 $|\operatorname{Sub}(A)| \le 2 \operatorname{cn}(A) + 1$이다.
2. (추이성) $B \in \operatorname{Sub}(A)$이면 $\operatorname{Sub}(B) \subseteq \operatorname{Sub}(A)$이다. 곧 $B$가 $A$의 부분논리식이고 $C$가 $B$의 부분논리식이면 $C$는 $A$의 부분논리식이다.
3. (길이) $B \in \operatorname{Sub}(A)$이면 $\operatorname{len}(B) \le \operatorname{len}(A)$이고, $B$가 $A$의 진부분논리식이면 $\operatorname{len}(B) < \operatorname{len}(A)$이다. 그래서 $B \in \operatorname{Sub}(A)$이고 $A \in \operatorname{Sub}(B)$이면 $A = B$이다.
4. (이어진 조각) $B \in \operatorname{Sub}(A)$이면 $A = u \frown B \frown w$인 $u, w \in \Sigma^*$가 있다.
5. (나오는 변수) $\operatorname{PV}(A)$는 $A$에 기호로 나오는 명제 변수 전체의 집합이고, $\{p \in \mathrm{PVar} : \langle p \rangle \in \operatorname{Sub}(A)\}$와 같다. $\operatorname{PV}(A)$는 유한집합이다. $B \in \operatorname{Sub}(A)$이면 $\operatorname{PV}(B) \subseteq \operatorname{PV}(A)$이다.
6. (진부분논리식의 재귀식) 원자 논리식에는 진부분논리식이 없고,
   $$
   \begin{aligned}
   &\operatorname{Sub}(\neg B) - \{\neg B\} \\
   &\quad = \operatorname{Sub}(B), \\
   &\operatorname{Sub}((B \ast C)) - \{(B \ast C)\} \\
   &\quad = \operatorname{Sub}(B) \cup \operatorname{Sub}(C)
   \end{aligned}
   $$
   이다. 특히 직접 부분논리식은 진부분논리식이다.
:::

:::english
Using recursion on formulas, $\operatorname{Sub} : \mathrm{Frm} \to \mathscr{P}(\mathrm{Frm})$ is given by $\operatorname{Sub}(A) = \{A\}$ for atomic $A$, $\operatorname{Sub}(\neg A) = \operatorname{Sub}(A) \cup \{\neg A\}$ and $\operatorname{Sub}((A \ast B)) = \operatorname{Sub}(A) \cup \operatorname{Sub}(B) \cup \{(A \ast B)\}$. Elements of $\operatorname{Sub}(A)$ are the **subformulas** of $A$, those of $\operatorname{Sub}(A) - \{A\}$ the **proper subformulas**. The **immediate subformula** of $\neg B$ is $B$, those of $(B \ast C)$ are $B$ and $C$, and atoms have none. Also $\operatorname{PV} : \mathrm{Frm} \to \mathscr{P}(\mathrm{PVar})$ is given by $\operatorname{PV}(\bot) = \emptyset$, $\operatorname{PV}(p_n) = \{p_n\}$, $\operatorname{PV}(\neg A) = \operatorname{PV}(A)$ and $\operatorname{PV}((A \ast B)) = \operatorname{PV}(A) \cup \operatorname{PV}(B)$; its elements are the propositional variables **occurring** in $A$.

1. (Finite) $A \in \operatorname{Sub}(A) \subseteq \mathrm{Frm}$, and $\operatorname{Sub}(A)$ is finite with $|\operatorname{Sub}(A)| \le 2\operatorname{cn}(A) + 1$.
2. (Transitivity) If $B \in \operatorname{Sub}(A)$ then $\operatorname{Sub}(B) \subseteq \operatorname{Sub}(A)$.
3. (Length) If $B \in \operatorname{Sub}(A)$ then $\operatorname{len}(B) \le \operatorname{len}(A)$, with strict inequality for proper subformulas; hence $B \in \operatorname{Sub}(A)$ and $A \in \operatorname{Sub}(B)$ imply $A = B$.
4. (Contiguous piece) If $B \in \operatorname{Sub}(A)$ then $A = u \frown B \frown w$ for some strings $u$, $w$.
5. (Occurring variables) $\operatorname{PV}(A)$ is the set of propositional variables occurring as symbols in $A$, equals $\{p \in \mathrm{PVar} : \langle p \rangle \in \operatorname{Sub}(A)\}$, and is finite; if $B \in \operatorname{Sub}(A)$ then $\operatorname{PV}(B) \subseteq \operatorname{PV}(A)$.
6. (Recursion for proper subformulas) Atoms have no proper subformulas, $\operatorname{Sub}(\neg B) - \{\neg B\} = \operatorname{Sub}(B)$ and $\operatorname{Sub}((B \ast C)) - \{(B \ast C)\} = \operatorname{Sub}(B) \cup \operatorname{Sub}(C)$; in particular immediate subformulas are proper subformulas.
:::

## 직관

부분논리식은 논리식을 만드는 과정에서 거쳐 간 논리식들입니다. $((p_1 \land p_2) \to \neg p_1)$을 만들려면 $p_1$, $p_2$, $(p_1 \land p_2)$, $\neg p_1$을 먼저 만들어야 하고, 이것들과 전체가 부분논리식입니다. 기호열 $A$의 각 자리는 원자 하나나 연결사 하나이고, 그 자리에서 시작하는 부분논리식이 하나씩 있습니다. 원자가 놓인 자리는 두 자리 연결사가 놓인 자리보다 하나 많으므로 자리의 수는 $2\operatorname{cn}(A) + 1$ 이하이고, 같은 논리식이 두 자리에서 시작하면 집합의 원소는 그보다 적어집니다. 이것이 (1)의 상한입니다.

다음 단원에서 논리식의 진릿값은 거기 나오는 명제 변수의 값만으로 정해진다는 것을 보이는데, 그때 "나오는 변수"가 $\operatorname{PV}(A)$입니다. (5)는 재귀로 정한 이 집합이 기호열에 실제로 적혀 있는 변수 전체와 같다는 것입니다.

## 증명

:::proof
**정의가 정해진다.** $\operatorname{Sub}$은 [[recursion-on-propositional-formulas|명제 논리식 위의 재귀]]의 (2)에서 $Y = \mathscr{P}(\mathrm{Frm})$, $y_\bot = \{\bot\}$, $v(p_n) = \{p_n\}$, $H_\neg(A, y) = y \cup \{\neg A\}$, $H_\ast((A, y), (B, y')) = y \cup y' \cup \{(A \ast B)\}$로 둔 것이다. 이 값들은 $\mathrm{Frm}$의 부분집합이다. $\operatorname{PV}$은 같은 항목의 (3)에서 $Y = \mathscr{P}(\mathrm{PVar})$, $y_\bot = \emptyset$, $v(p_n) = \{p_n\}$, $N(y) = y$, $M_\ast(y, y') = y \cup y'$로 둔 것이다.

아래의 성질은 모두 [[propositional-formula|명제 논리식]]의 (2)의 귀납법으로 보인다. 원자 논리식, $\neg A$, $(A \ast B)$의 세 경우를 확인하고, 뒤의 두 경우에서 $A$와 $B$에 대한 성질을 귀납 가정으로 쓴다.

**(1)** $A \in \operatorname{Sub}(A)$는 정의의 세 식에서 바로 보인다. 원자 논리식이면 $|\operatorname{Sub}(A)| = 1 = 2 \cdot 0 + 1$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)에 의해 유한집합 $P$, $Q$의 합집합은 유한집합이고 $|P \cup Q| = |P| + |Q| - |P \cap Q| \le |P| + |Q|$이다. 그래서
$$
\begin{aligned}
|\operatorname{Sub}(\neg A)| &\le |\operatorname{Sub}(A)| + 1 \\
&\le 2\operatorname{cn}(A) + 2 \\
&< 2\operatorname{cn}(\neg A) + 1
\end{aligned}
$$
이고, 같은 방법으로
$$
\begin{aligned}
&|\operatorname{Sub}((A \ast B))| \\
&\quad \le (2\operatorname{cn}(A) + 1) \\
&\qquad + (2\operatorname{cn}(B) + 1) + 1 \\
&\quad = 2\operatorname{cn}((A \ast B)) + 1
\end{aligned}
$$
이다.

**(2)** "모든 $B \in \operatorname{Sub}(A)$에서 $\operatorname{Sub}(B) \subseteq \operatorname{Sub}(A)$"를 귀납법으로 보인다. 원자 논리식이면 $B = A$이다. $B \in \operatorname{Sub}(\neg A)$이면 $B = \neg A$이거나 $B \in \operatorname{Sub}(A)$이고, 뒤의 경우 귀납 가정에 의해 $\operatorname{Sub}(B) \subseteq \operatorname{Sub}(A) \subseteq \operatorname{Sub}(\neg A)$이다. $(A \ast B)$의 경우도 같다.

**(3)** 원자 논리식이면 $B = A$이다. $B \in \operatorname{Sub}(\neg A)$이고 $B \ne \neg A$이면 $B \in \operatorname{Sub}(A)$이므로 귀납 가정에 의해 $\operatorname{len}(B) \le \operatorname{len}(A) < \operatorname{len}(A) + 1 = \operatorname{len}(\neg A)$이다. $B \in \operatorname{Sub}((A \ast C))$이고 $B \ne (A \ast C)$이면 $B \in \operatorname{Sub}(A)$이거나 $B \in \operatorname{Sub}(C)$이고, 명제 논리식의 (3)에 의해 $\operatorname{len}((A \ast C)) = 1 + \operatorname{len}(A) + \operatorname{len}(C)$는 $\operatorname{len}(A)$와 $\operatorname{len}(C)$보다 크다. 마지막 문장은 $A \ne B$이면 $\operatorname{len}(B) < \operatorname{len}(A) < \operatorname{len}(B)$가 되기 때문이다.

**(4)** $B = A$이면 $u = w = \varepsilon$이다([[string-of-symbols|기호열]]의 (3)(ii)). 원자 논리식이면 이 경우뿐이다. $B \in \operatorname{Sub}(A)$이고 귀납 가정에 의해 $A = u \frown B \frown w$이면 $\neg A = (\langle \neg \rangle \frown u) \frown B \frown w$이고, $(A \ast C) = (\langle \ast \rangle \frown u) \frown B \frown (w \frown C)$이다. $B \in \operatorname{Sub}(C)$이고 $C = u \frown B \frown w$이면 $(A \ast C) = (\langle \ast \rangle \frown A \frown u) \frown B \frown w$이다. 결합법칙은 기호열의 (3)(iii)이다.

**(5)** 기호열의 (6)에 의해 $\langle \neg \rangle \frown A$에 나오는 명제 변수는 $A$에 나오는 것과 같고($\neg$은 명제 변수가 아니다), $\langle \ast \rangle \frown A \frown B$에 나오는 명제 변수는 $A$나 $B$에 나오는 것이며, $\langle \bot \rangle$에는 명제 변수가 나오지 않고 $\langle p_n \rangle$에 나오는 명제 변수는 $p_n$뿐이다. 이것은 $\operatorname{PV}$의 정의의 네 식과 같으므로 귀납법으로 첫 문장이 나온다. 기호열의 (6)에 의해 나오는 기호 전체는 유한집합이므로 그 부분집합 $\operatorname{PV}(A)$도 유한집합이다. 둘째 문장은 귀납법으로 보인다. 원자 논리식이면 $\langle p \rangle \in \{A\}$인 것은 정확히 $A = \langle p_n \rangle$이고 $p = p_n$일 때이다. $\langle p \rangle$는 첫째 기호가 명제 변수이므로 $\neg A$나 $(A \ast B)$와 다르고, 그래서 $\langle p \rangle \in \operatorname{Sub}(\neg A)$인 것은 정확히 $\langle p \rangle \in \operatorname{Sub}(A)$일 때이며 두 자리의 경우도 같다. 마지막 문장은 둘째 문장과 (2)에서 나온다.

**(6)** 원자 논리식은 $\operatorname{Sub}(A) = \{A\}$이다. (3)에 의해 $\operatorname{Sub}(B)$의 원소는 길이가 $\operatorname{len}(B) < \operatorname{len}(\neg B)$ 이하이므로 $\neg B \notin \operatorname{Sub}(B)$이고, 그래서 $(\operatorname{Sub}(B) \cup \{\neg B\}) - \{\neg B\} = \operatorname{Sub}(B)$이다. 두 자리의 경우도 $(B \ast C)$가 $\operatorname{Sub}(B) \cup \operatorname{Sub}(C)$의 원소보다 길므로 같다. 직접 부분논리식 $B$는 $B \in \operatorname{Sub}(B)$이므로 진부분논리식이다.
:::

## 예시와 반례

:::example[부분논리식 다섯 개]
$A = ((p_1 \land p_2) \to \neg p_1)$이면
$$
\begin{aligned}
\operatorname{Sub}(A) = \{&p_1,\ p_2,\ \neg p_1, \\
&(p_1 \land p_2),\ A\}
\end{aligned}
$$
이고 원소가 $5$개입니다. $\operatorname{cn}(A) = 3$이므로 (1)의 상한은 $7$입니다. $p_1$은 $(p_1 \land p_2)$와 $\neg p_1$의 부분논리식으로 두 번 거쳐 가지만 집합에는 한 번만 들어가서 상한보다 작습니다. $\operatorname{PV}(A) = \{p_1, p_2\}$입니다.
:::

:::example[상한에 닿는 경우와 닿지 않는 경우]
$(p_1 \land p_2)$는 부분논리식이 $p_1$, $p_2$, 전체의 $3$개이고 $\operatorname{cn} = 1$이므로 (1)의 등호가 성립합니다. $(p_1 \land p_1)$은 부분논리식이 $p_1$과 전체의 $2$개뿐입니다. $\neg \neg p_1$은 $p_1$, $\neg p_1$, 전체의 $3$개이고 상한은 $5$입니다.
:::

:::counterexample[명제 변수가 하나도 나오지 않는 논리식]
$\neg \bot$은 논리식이지만 $\operatorname{PV}(\neg \bot) = \operatorname{PV}(\bot) = \emptyset$입니다. 논리식에 명제 변수가 적어도 하나 나온다는 것은 일반적으로 성립하지 않습니다. 반면 부분논리식의 집합은 늘 $A$ 자신을 품으므로 비어 있지 않습니다.
:::

## 확인 질문

:::check[$B$가 $A$의 진부분논리식이고 $A$가 $C$의 진부분논리식이면 $B$는 $C$의 진부분논리식인가?]
그렇습니다. (2)에 의해 $B \in \operatorname{Sub}(C)$이고, (3)에 의해 $\operatorname{len}(B) < \operatorname{len}(A) < \operatorname{len}(C)$이므로 $B \ne C$입니다.
:::

:::check[$p_1 \in \operatorname{PV}(A)$와 $\langle p_1 \rangle \in \operatorname{Sub}(A)$는 무엇이 다른가?]
$\operatorname{PV}(A)$의 원소는 기호 $p_1$이고 $\operatorname{Sub}(A)$의 원소는 기호열이므로, 앞의 것은 기호가 집합에 든다는 말이고 뒤의 것은 길이 $1$인 기호열 $\langle p_1 \rangle$이 든다는 말입니다. (5)에 의해 두 조건은 같은 $A$에서 성립합니다. 화면에서는 $\langle p_1 \rangle$도 $p_1$로 적으므로 문맥으로 구별합니다.
:::

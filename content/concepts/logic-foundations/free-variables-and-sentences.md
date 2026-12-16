---
title: 자유롭게 나오는 변수와 문장
title_en: Free Variables and Sentences
aliases: [자유변수, 자유롭게 나온다, 문장, 닫힌 논리식, free variable, free occurrence, sentence, closed formula]
kind: definition
field: logic-foundations
msc: ["03B10"]
level: intro
summary: 항에 나오는 변수의 집합 FV(t)와, 원자 논리식에서는 나오는 변수 전체이고 연결사는 합집합을 취하며 ∀x, ∃x 에서는 x 를 빼는 재귀로 정한 논리식의 자유변수의 집합 FV(A)를 정의하고, 자유변수가 없는 논리식을 문장이라 한다. FV 는 어휘에 기대지 않고, 나오는 변수의 유한 부분집합이며, 문장의 꼴을 성분으로 판정할 수 있다.
requires: [recursion-on-terms-and-formulas, term-and-first-order-formula, first-order-language, string-of-symbols, power-set, set-operations, finite-set, subset-of-finite-set, open-sentence, proposition]
sources:
  - ref: open-logic-project-text
    loc: "Free Variables and Sentences 절, Definition Free occurrences of a variable, Definition Bound Variables, 연습문제, Definition Scope, 예, Definition Sentence, content/first-order-logic/syntax-and-semantics/free-vars-sentences.tex:13–98; 매크로 \\FV, open-logic-config.sty:1204–1208; Variable Assignments 절의 설명, content/first-order-logic/syntax-and-semantics/assignments.tex:20–26"
    checked: original
    note: "출처의 Definition Free occurrences of a variable(13–36행)은 변수의 '나타남(occurrence)'이 자유로운지를 논리식의 꼴에 따라 귀납적으로 정의한다. 원자 논리식에서는 모든 나타남이 자유롭고, ¬B 와 (B ∗ C)에서는 성분의 자유로운 나타남이 그대로 자유로우며, ∀x B 와 ∃x B 에서는 x 의 나타남을 뺀 B 의 자유로운 나타남이 자유롭다. 이 항목은 나타남을 정의하지 않고, 같은 네 경우의 재귀로 자유롭게 나오는 변수의 집합 FV(A)를 정의한다(recursion-on-terms-and-formulas 의 (4)). Definition Bound Variables(38–41행)는 자유롭지 않은 나타남을 묶였다고 하고, 43–46행의 연습문제는 묶인 나타남의 귀납적 정의를 묻는다. Definition Scope(48–65행)는 양화사의 작용 범위를 정의한다. 출처의 Definition Sentence(95–98행)는 자유로운 변수의 나타남이 없는 논리식을 문장이라 하고, 이 항목은 FV(A) = ∅ 인 논리식을 문장이라 한다. 출처의 설정 파일은 '논리식이나 항의 자유변수의 집합'을 FV(A)로 찍는 매크로 \\FV 를 두고(open-logic-config.sty:1204–1208), 람다 계산 부분이 그것을 쓴다. 1차 논리의 Variable Assignments 절은 '항 t 에 나오는 변수'와 '논리식 A 의 자유변수'를 말로 쓴다(assignments.tex:20–26). 67–75행의 예는 ∃v_0 A^2_0(v_0, v_1)에서 v_0 은 묶이고 v_1 은 자유롭다고 적는데, 확인 질문 '$\\exists x_2\\, x_1 \\doteq x_2$ 의 자유변수의 집합은?'은 같은 모양(두 자리 원자 논리식을 그 한 변수로 양화한 것)이다. 78–92행의 예는 한 논리식 안에서 v_0 의 어떤 나타남은 묶이고 넷째 나타남은 자유롭다고 적는데, 예 '묶이기도 하고 자유롭게 나오기도 하는 변수'는 같은 현상을 보인다. 예 '산술의 언어의 문장'의 문장 ∀x_1 ∃x_2 x_1 < x_2 는 출처의 Substitution 절이 대입의 예로 드는 ∀x ∃y x < y(substitution.tex:107)와 같은 문장이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 기호 매크로 대조, 닫힌 항의 개수의 경우 나눔과 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
어휘, 변수, 매개 상수, 논리 기호는 [[first-order-language|1차 언어]]의 것이고, $M$-항, 닫힌 $M$-항, $\mathrm{Trm}_M$, $\mathrm{CTrm}_M$, $\mathrm{At}_M$, $\mathrm{Frm}_M$, 화면 표기는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이다. 재귀로 정의한 함수는 [[recursion-on-terms-and-formulas|항과 1차 논리식 위의 재귀]]의 것이고, "나온다"는 [[string-of-symbols|기호열]]의 것이며, 멱집합 $\mathscr{P}$는 [[power-set]]의 것이다. 아래에서 $M$은 어휘이고, $\ast$는 두 자리 연결사, $Q$는 $\forall$이나 $\exists$이다.

**항에 나오는 변수.** $M$-항 $t$에 나오는 변수 전체의 집합 $\{a \in \Sigma : a \text{는 변수이고 } t \text{에 나온다}\}$를 $\operatorname{FV}(t)$로 쓴다. 닫힌 항의 정의에 의해 $t$가 닫힌 항인 것은 정확히 $\operatorname{FV}(t) = \emptyset$일 때이다.

**자유롭게 나오는 변수.** [[recursion-on-terms-and-formulas|항과 1차 논리식 위의 재귀]]의 (4)를 $Y = \mathscr{P}(\Sigma)$, 원자 $M$-논리식 $A_0$에서 $h(A_0) = \{a \in \Sigma : a \text{는 변수이고 } A_0 \text{에 나온다}\}$, $N(E) = E$, $J_\ast(E, E') = E \cup E'$, $U_Q(x, E) = E - \{x\}$에 써서 얻는 함수 $\operatorname{FV}_M : \mathrm{Frm}_M \to \mathscr{P}(\Sigma)$, 곧 원자 $M$-논리식 $A_0$, $M$-논리식 $A$, $B$, 변수 $x$에서
$$
\begin{gathered}
\operatorname{FV}_M(A_0) = h(A_0), \\
\operatorname{FV}_M(\neg A) = \operatorname{FV}_M(A), \\
\operatorname{FV}_M((A \ast B)) \\
= \operatorname{FV}_M(A) \cup \operatorname{FV}_M(B), \\
\operatorname{FV}_M(Q x A) = \operatorname{FV}_M(A) - \{x\}
\end{gathered}
$$
인 하나뿐인 함수를 생각한다. (1)에 의해 이 값은 $M$에 기대지 않으므로 $\operatorname{FV}(A)$로 쓴다. 변수 $x$가 $x \in \operatorname{FV}(A)$이면 $x$가 $A$에 **자유롭게 나온다**(occurs free)고 하고, $\operatorname{FV}(A)$의 원소를 $A$의 **자유변수**(free variable)라 한다. 이 말은 선형대수 강의의 "기약 사다리꼴에서 해 읽기"에서 말하는 자유변수(연립일차방정식에서 값을 마음대로 정할 수 있는 미지수)와 다른 뜻이다. 항과 논리식은 같은 기호열이 아니므로(항과 1차 논리식의 (3)) 항의 $\operatorname{FV}(t)$와 논리식의 $\operatorname{FV}(A)$는 하나의 기호로 써도 섞이지 않는다.

**문장.** $\operatorname{FV}(A) = \emptyset$인 $M$-논리식 $A$를 **$M$-문장**(sentence)이라 하고, 그 전체의 집합을 $\mathrm{Sent}_M$으로 쓴다. 언어 $L$에 대한 $L$-문장과 $L(\mathfrak{a})$-문장이 주된 경우이다. 문장은 기호열이고, [[open-sentence|열린 문장]]이나 [[proposition|명제]]에서 말하는 "문장"과는 다른 말이다.

다음이 성립한다. 아래에서 $f$는 $M$의 $k$자리 항 기호, $R$은 $M$의 $k$자리 관계 기호, $t, t_1, \dots, t_k$는 $M$-항, $A$, $B$는 $M$-논리식, $x$는 변수이다.

1. (어휘와 무관) $M \subseteq M'$이면 모든 $M$-논리식 $A$에서 $\operatorname{FV}_{M'}(A) = \operatorname{FV}_M(A)$이다. 그래서 $\mathrm{Sent}_M = \mathrm{Sent}_{M'} \cap \mathrm{Frm}_M$이고 $\mathrm{Sent}_M \subseteq \mathrm{Sent}_{M'}$이다. 특히 언어 $L$에서 $L$-문장은 정확히 매개 상수가 나오지 않는 $L(\mathfrak{a})$-문장이고, $\mathrm{Sent}_L \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$이다.
2. (항과 원자 논리식) $\operatorname{FV}(\langle x \rangle) = \{x\}$이고 $\operatorname{FV}(f t_1 \dots t_k) = \operatorname{FV}(t_1) \cup \dots \cup \operatorname{FV}(t_k)$이다($k = 0$이면 $\emptyset$). $\operatorname{FV}(\bot) = \emptyset$이고
   $$
   \begin{gathered}
   \operatorname{FV}(R t_1 \dots t_k) \\
   = \operatorname{FV}(t_1) \cup \dots \cup \operatorname{FV}(t_k), \\
   \operatorname{FV}({\doteq}\, t_1 t_2) = \operatorname{FV}(t_1) \cup \operatorname{FV}(t_2)
   \end{gathered}
   $$
   이다. 그래서 원자 논리식이 문장인 것은 정확히 그것이 $\bot$이거나, 그 안의 항 $t_1, \dots, t_k$(또는 $t_1$, $t_2$)가 모두 닫힌 항일 때이다.
3. (나오는 변수의 부분집합) $\operatorname{FV}(A)$는 $A$에 나오는 변수 전체의 집합의 부분집합이고 유한집합이다. 모든 $Q$에서 $x \notin \operatorname{FV}(Q x A)$이다.
4. (문장의 꼴) $\neg A$가 문장인 것은 정확히 $A$가 문장일 때이고, $(A \ast B)$가 문장인 것은 정확히 $A$와 $B$가 둘 다 문장일 때이며, $Q x A$가 문장인 것은 정확히 $\operatorname{FV}(A) \subseteq \{x\}$일 때이다.
5. (문장은 있다) $\bot$, $\neg \bot$, 모든 변수 $x$에서의 $\forall x\, \bot$은 $M$-문장이다. 그래서 $\mathrm{Sent}_M$은 공집합이 아니다.
:::

:::english
For an $M$-term $t$, $\operatorname{FV}(t)$ is the set of variables occurring in $t$; $t$ is closed iff $\operatorname{FV}(t) = \emptyset$. For $M$-formulas, $\operatorname{FV}$ is defined by recursion: on an atomic formula it is the set of variables occurring in it, $\operatorname{FV}(\neg A) = \operatorname{FV}(A)$, $\operatorname{FV}((A \ast B)) = \operatorname{FV}(A) \cup \operatorname{FV}(B)$, and $\operatorname{FV}(QxA) = \operatorname{FV}(A) - \{x\}$. Its elements are the **free variables** of $A$. An $M$-formula with no free variables is an **$M$-sentence**; $\mathrm{Sent}_M$ is the set of them. A sentence is a string, not an open sentence or a proposition in the informal sense. Then:

1. $\operatorname{FV}$ does not depend on the vocabulary; $\mathrm{Sent}_M = \mathrm{Sent}_{M'} \cap \mathrm{Frm}_M$ for $M \subseteq M'$, so the $L$-sentences are exactly the $L(\mathfrak{a})$-sentences without parameters.
2. $\operatorname{FV}(\langle x \rangle) = \{x\}$, $\operatorname{FV}(f t_1 \dots t_k) = \bigcup_i \operatorname{FV}(t_i)$, $\operatorname{FV}(\bot) = \emptyset$, and $\operatorname{FV}$ of $R t_1 \dots t_k$ or ${\doteq} t_1 t_2$ is the union of the $\operatorname{FV}(t_i)$; an atomic formula is a sentence iff it is $\bot$ or all its terms are closed.
3. $\operatorname{FV}(A)$ is a finite subset of the set of variables occurring in $A$, and $x \notin \operatorname{FV}(QxA)$.
4. $\neg A$ is a sentence iff $A$ is; $(A \ast B)$ iff both $A$ and $B$ are; $QxA$ iff $\operatorname{FV}(A) \subseteq \{x\}$.
5. $\bot$, $\neg\bot$ and every $\forall x\, \bot$ are $M$-sentences, so $\mathrm{Sent}_M \ne \emptyset$.
:::

## 직관

$\forall x_1\, x_1 \mathrel{\dot{<}} x_2$를 "모든 $x_1$에 대해 $x_1 < x_2$"로 읽으면, 이 글은 $x_2$에 대해 무언가를 말하고, $x_1$은 "모든 $x_1$에 대해"라는 말 안에서만 쓰입니다. $x_2$처럼 양화사에 묶이지 않고 남아 있는 변수가 자유변수입니다. $\operatorname{FV}$의 정의는 이것을 재귀로 적은 것입니다. 원자 논리식에서는 나오는 변수가 모두 자유롭고, 연결사는 성분의 자유변수를 모으며, $\forall x$와 $\exists x$는 $x$를 뺍니다.

자유변수는 변수가 "어디에 나오는가"가 아니라 "양화사 밖에 남는가"로 정합니다. 그래서 같은 변수가 한 논리식 안에서 한쪽에서는 묶이고 다른 쪽에서는 자유로울 수 있고, 그럴 때 그 변수는 자유변수입니다(예 '묶이기도 하고 자유롭게 나오기도 하는 변수').

문장은 자유변수가 없는 논리식입니다. 원자 논리식이 문장이려면 그 안의 항이 모두 닫힌 항이어야 하고(2), 양화한 논리식 $\forall x A$는 $A$의 자유변수가 $x$ 하나뿐이거나 없을 때 문장입니다(4).

## 성질의 증명

:::proof
먼저 $\operatorname{FV}_M$이 잘 정의된다는 것은 [[recursion-on-terms-and-formulas|항과 1차 논리식 위의 재귀]]의 (4)이다. $h(A_0)$, $E \cup E'$, $E - \{x\}$는 $\Sigma$의 부분집합이므로 $\mathscr{P}(\Sigma)$의 원소이다.

**(1)** [[term-and-first-order-formula|항과 1차 논리식]]의 (4)에 의해 $\mathrm{At}_M \subseteq \mathrm{At}_{M'}$, $\mathrm{Frm}_M \subseteq \mathrm{Frm}_{M'}$이다. $\operatorname{FV}_{M'}$을 $\mathrm{Frm}_M$으로 제한한 함수를 $F$라 하자. 원자 $M$-논리식 $A_0$은 원자 $M'$-논리식이므로 $F(A_0) = h(A_0)$이고, $M$-논리식 $A$, $B$에서 $\neg A$, $(A \ast B)$, $Q x A$는 $M'$-논리식으로서도 같은 기호열이므로 $F$는 $\operatorname{FV}_M$을 정하는 네 등식을 만족한다. 재귀의 (4)의 "정확히 하나"에 의해 $F = \operatorname{FV}_M$이다. 그래서 $M$-논리식 $A$가 $M$-문장인 것은 정확히 $M'$-문장일 때이고, $\mathrm{Sent}_M = \mathrm{Sent}_{M'} \cap \mathrm{Frm}_M$이다. 끝 문장은 항과 1차 논리식의 (4)의 "$L$-논리식은 정확히 매개 상수가 나오지 않는 $L(\mathfrak{a})$-논리식"을 $M = L$, $M' = L(\mathfrak{a})$에 쓴 것이다([[first-order-language|1차 언어]]의 (4)에 의해 $L \subseteq L(\mathfrak{a})$).

**(2)** [[string-of-symbols|기호열]]의 (6)에 의해 $\langle x \rangle$에 나오는 기호는 $x$뿐이다. $f t_1 \dots t_k = \langle f \rangle \frown t_1 \frown \cdots \frown t_k$에 나오는 기호는 기호열의 (6)에 의해 $f$이거나 어떤 $t_i$에 나오는 기호이고, 1차 언어의 (1)에 의해 $f$는 변수가 아니다. 그래서 $f t_1 \dots t_k$에 나오는 변수는 정확히 어떤 $t_i$에 나오는 변수이다. $k = 0$이면 $\langle f \rangle$에 나오는 기호는 $f$뿐이므로 $\operatorname{FV}(\langle f \rangle) = \emptyset$이다. 원자 논리식에서는 $\operatorname{FV} = h$이고, $\bot$, $R$, $\doteq$가 변수가 아니므로 같은 논법으로 등식들이 나온다. 마지막 문장은 합집합이 공집합인 것이 정확히 각 $\operatorname{FV}(t_i)$가 공집합일 때라는 것과 항에 대한 앞의 문장에서 나온다.

**(3)** 논리식에 대한 귀납법(항과 1차 논리식의 (2))으로 앞 문장을 보인다. $A$에 나오는 변수 전체의 집합을 $\mathrm{v}(A)$로 적자(이 증명에서만 쓴다). 원자 논리식에서는 $\operatorname{FV}(A_0) = h(A_0) = \mathrm{v}(A_0)$이다. 기호열의 (6)에 의해 $\mathrm{v}(A) \subseteq \mathrm{v}(\neg A)$, $\mathrm{v}(A) \cup \mathrm{v}(B) \subseteq \mathrm{v}(\ast A B)$, $\mathrm{v}(A) \subseteq \mathrm{v}(Q x A)$이다. 귀납 가정 $\operatorname{FV}(A) \subseteq \mathrm{v}(A)$, $\operatorname{FV}(B) \subseteq \mathrm{v}(B)$에서
$$
\begin{gathered}
\operatorname{FV}(\neg A) = \operatorname{FV}(A) \subseteq \mathrm{v}(\neg A), \\
\operatorname{FV}(A) \cup \operatorname{FV}(B) \subseteq \mathrm{v}(\ast A B), \\
\operatorname{FV}(A) - \{x\} \subseteq \mathrm{v}(Q x A)
\end{gathered}
$$
이다. 기호열의 (6)에 의해 $A$에 나오는 기호 전체의 집합은 유한집합이고 $\mathrm{v}(A)$는 그 부분집합이므로, [[subset-of-finite-set|유한집합의 부분집합]]의 (1)을 두 번 써서 $\operatorname{FV}(A)$는 유한집합이다. $x \notin \operatorname{FV}(A) - \{x\} = \operatorname{FV}(Q x A)$이다.

**(4)** $\operatorname{FV}(\neg A) = \operatorname{FV}(A)$이고, $\operatorname{FV}(A) \cup \operatorname{FV}(B) = \emptyset$인 것은 정확히 둘 다 공집합일 때이며, $\operatorname{FV}(A) - \{x\} = \emptyset$인 것은 정확히 $\operatorname{FV}(A)$의 모든 원소가 $x$일 때, 곧 $\operatorname{FV}(A) \subseteq \{x\}$일 때이다.

**(5)** (2)에 의해 $\operatorname{FV}(\bot) = \emptyset$이고, (4)에 의해 $\neg \bot$과 $\forall x\, \bot$($\operatorname{FV}(\bot) = \emptyset \subseteq \{x\}$)도 문장이다. 항과 1차 논리식의 (6)에 의해 이들은 모든 어휘의 논리식이다.
:::

## 예시와 반례

:::example[묶이기도 하고 자유롭게 나오기도 하는 변수]
산술의 언어 $L_A$([[first-order-language|1차 언어]])에서 기호열
$$
\land\, \forall\, x_1\, \dot{<}\, x_1\, x_2\, \dot{<}\, x_1\, \dot{s}\, x_1
$$
은 화면에서 $(\forall x_1\, x_1 \mathrel{\dot{<}} x_2 \land x_1 \mathrel{\dot{<}} \dot{s}(x_1))$로 적는 $L_A$-논리식입니다. 왼쪽 성분은 $\operatorname{FV}(\forall x_1\, x_1 \mathrel{\dot{<}} x_2) = \{x_1, x_2\} - \{x_1\} = \{x_2\}$이고 오른쪽 성분은 $\operatorname{FV}(x_1 \mathrel{\dot{<}} \dot{s}(x_1)) = \{x_1\}$이므로, 전체의 자유변수의 집합은 $\{x_1, x_2\}$입니다. $x_1$은 왼쪽에서는 묶여 있지만 오른쪽에서 자유롭게 나오므로 자유변수입니다.
:::

:::example[산술의 언어의 문장]
$\forall x_1 \exists x_2\, x_1 \mathrel{\dot{<}} x_2$는 $L_A$-문장입니다. $\operatorname{FV}(x_1 \mathrel{\dot{<}} x_2) = \{x_1, x_2\}$에서 $\exists x_2$가 $x_2$를, $\forall x_1$이 $x_1$을 빼서 $\emptyset$이 되기 때문입니다. $\dot{0} \mathrel{\dot{<}} \dot{s}(\dot{0})$은 그 안의 두 항이 닫힌 항이므로 (2)에 의해 원자 문장입니다. 반면 $\exists x_2\, x_1 \mathrel{\dot{<}} x_2$는 자유변수 $x_1$이 남아 문장이 아닙니다.
:::

:::counterexample[나오는 변수에서 양화한 변수를 빼면]
"$A$에 나오는 변수 가운데 어느 양화사에도 붙지 않은 것"으로 자유변수를 정하면 틀립니다. $L_A$-논리식 $(\forall x_1\, x_1 \mathrel{\dot{<}} \dot{0} \land x_1 \mathrel{\dot{<}} \dot{0})$에 나오는 변수는 $x_1$ 하나이고 $x_1$은 $\forall$ 뒤에 붙어 있으므로 그 방법으로는 자유변수가 없습니다. 그러나 정의에 의해 자유변수의 집합은 $\emptyset \cup \{x_1\} = \{x_1\}$이고, 이 논리식은 문장이 아닙니다.
:::

:::counterexample[나오지만 자유롭지 않은 변수]
(3)의 포함은 등호가 아닐 수 있습니다. $\forall x_1\, \bot$에는 변수 $x_1$이 나오지만 $\operatorname{FV}(\forall x_1\, \bot) = \emptyset - \{x_1\} = \emptyset$이므로 $x_1$은 자유변수가 아니고, $\forall x_1\, \bot$은 문장입니다.
:::

## 확인 질문

:::check[$\exists x_2\, x_1 \doteq x_2$ 의 자유변수의 집합은?]
$\operatorname{FV}(x_1 \doteq x_2) = \{x_1, x_2\}$이므로 $\operatorname{FV}(\exists x_2\, x_1 \doteq x_2) = \{x_1, x_2\} - \{x_2\} = \{x_1\}$입니다. 이 논리식은 어느 어휘에서나 논리식이고, 어느 어휘에서나 문장이 아닙니다.
:::

:::check[$\forall x_1 \forall x_1\, x_1 \doteq x_2$ 는 문장인가?]
아닙니다. 자유변수의 집합은 $(\{x_1, x_2\} - \{x_1\}) - \{x_1\} = \{x_2\}$입니다. 같은 변수를 두 번 양화해도 다른 변수 $x_2$는 남습니다.
:::

:::check[$L$-문장은 $L(\mathfrak{a})$-문장인가?]
그렇습니다. (1)에 의해 $L$-논리식 $A$의 자유변수의 집합은 $A$를 $L(\mathfrak{a})$-논리식으로 보아도 같으므로, $\operatorname{FV}(A) = \emptyset$이면 $A$는 $L(\mathfrak{a})$-문장입니다. 거꾸로 $L(\mathfrak{a})$-문장 $\mathfrak{a}_1 \doteq \mathfrak{a}_1$은 매개 상수가 나오므로 $L$-문장이 아닙니다.
:::

---
title: 균등 대입과 항진식
title_en: Uniform Substitution and Tautologies
aliases: [균등 대입, 대입, 동시 대입, 대입 보조정리, uniform substitution, substitution instance]
kind: theorem
field: logic-foundations
msc: ["03B05"]
level: intro
summary: 명제 변수마다 논리식을 정하는 함수 σ 로, 논리식에 나오는 명제 변수를 모두 그 논리식으로 한꺼번에 바꾸는 대입을 재귀로 정의한다. 대입한 논리식의 진릿값은 명제 변수에 σ 의 값의 진릿값을 준 할당에서의 원래 논리식의 진릿값과 같다. 그래서 항진식에 대입하면 항진식이고, 귀결과 논리적 동치도 대입으로 지켜지며, 논리적으로 동치인 논리식을 바꿔 넣어도 논리적으로 동치이다.
proof: full
requires: [truth-assignment, truth-value-depends-only-on-occurring-variables, tautology-and-satisfiable-formula, semantic-entailment, equivalent-formulas, propositional-formula, recursion-on-propositional-formulas, subformula-and-occurring-variables, function, set-operations]
sources:
  - ref: open-logic-project-text
    loc: "Preliminaries 절(명제 논리), Definition Uniform Substitution 과 연습문제, content/propositional-logic/syntax-and-semantics/preliminaries.tex:91–117; Substitution 절(양상 논리), content/normal-modal-logic/syntax-and-semantics/substitution.tex:13–99; Tautological Instances 절(양상 논리), 설명 문단과 Definition, Lemma valid-taut, Proposition valid-taut, content/normal-modal-logic/syntax-and-semantics/tautological-instances.tex:13–158"
    checked: original
    note: "출처의 명제 논리 장은 균등 대입 A[B/p_i] 와 동시 대입을 'the result of replacing each occurrence of p_i by an occurrence of B in A' 로 정의하고(preliminaries.tex:91–98), 재귀로 엄밀히 정의하는 것을 연습문제로 둔다(114–117행). 바로 앞의 연습문제(100–112행)는 주어진 논리식이 p_0, (¬p_0 ∧ p_1), ((¬p_0 → p_1) ∧ p_2) 에 하나의 대입을 한 결과로 쓰이는지 묻는다. 이 항목은 대입을 함수 σ : PVar → Frm 로 주고 명제 논리식 위의 재귀로 정의했다. 출처의 양상 논리 장은 동시 대입을 논리식에 대한 귀납으로 정의하고(substitution.tex:19–73, 나오는 명제 변수가 p_1, …, p_n 가운데 있는 논리식에 대해), 양상 기호가 없는 논리식 A 와 할당 v 가 v(p_i) = T 인 것이 정확히 D_i 가 세계 w 에서 참일 때이면, v ⊨ A 인 것은 정확히 A[D_1/p_1, …, D_n/p_n] 이 w 에서 참일 때라는 Lemma valid-taut 을 증명하고(tautological-instances.tex:34–43, 증명 45–144), 그것으로 'All tautological instances are valid' 를 보인다(146–158행). 이 항목의 (3)이 그 Lemma 의 명제 논리판이고, (4)의 (i)이 그 Proposition 의 명제 논리판이다. 같은 절의 설명 문단과 Definition(13–32행)은 양상 기호가 없는 항진식에 양상 논리식을 동시 대입한 것을 '항진적 사례(tautological instance)'라 부르고 □p ∨ ¬□p 를 배중률의 사례로 든다. 양상 논리 장의 Example(substitution.tex:75–99)은 A[D_1/p_1, D_2/p_2] 와 차례로 한 대입 (A[D_1/p_1])[D_2/p_2], (A[D_2/p_2])[D_1/p_1] 을 계산해 동시 대입이 차례로 하는 대입과 일반적으로 같지 않다고 적는다. 예시 '동시 대입과 차례로 하는 대입'이 같은 발상이다. 기호는 출처의 A[B/p] 대신 A(B/p) 를 쓴다. 예시 '항진식에 동시에 대입하기'의 A = (p_1 → (p_2 → p_1)) 은 출처의 공리 체계의 공리 꼴 A → (B → A)(Axioms and Rules for the Propositional Connectives 절, content/first-order-logic/axiomatic-deduction/axioms-rules-propositional.tex:25)와 같은 꼴이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 부정 주장 재검색, 빈 변수 집합의 진리표 경계)"
updated: 2026-12-16
---

:::statement
$\mathrm{PVar}$, $\mathrm{Frm}$, 원자 논리식 $\langle p \rangle$(보통 $p$로 쓴다)과 보통 표기는 [[propositional-formula|명제 논리식]]의 것이고, 논리식 위의 재귀 (3)은 [[recursion-on-propositional-formulas|명제 논리식 위의 재귀]]의 것이다. 할당, $\overline{v}$, 만족은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 것이고, $\operatorname{PV}(A)$는 [[subformula-and-occurring-variables|부분논리식과 나오는 명제 변수]]의 것이다. 항진식과 만족 불가능은 [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]], 논리적 귀결은 [[semantic-entailment|논리적 귀결]], 논리적 동치는 [[equivalent-formulas|논리식의 논리적 동치]]의 것이다. 아래에서 $A$, $B$, $B'$은 논리식이고 $\ast$는 두 자리 연결사 $\land$, $\lor$, $\to$ 가운데 하나이다.

**대입.** 함수 $\sigma : \mathrm{PVar} \to \mathrm{Frm}$을 **대입**(substitution)이라 한다. $C, D \in \mathrm{Frm}$에서 $N'(C) = \neg C$, $M'_\ast(C, D) = (C \ast D)$로 함수 $N'$, $M'_\ast$를 정하자. 논리식 위의 재귀 (3)을 $Y = \mathrm{Frm}$, $y_\bot = \bot$, 명제 변수에서의 값 $\sigma$, 그리고 (3)의 $N$, $M_\ast$ 자리에 $N'$, $M'_\ast$를 넣어 써서 얻는 함수를 $\operatorname{sub}_\sigma : \mathrm{Frm} \to \mathrm{Frm}$으로 쓴다.

**동시 대입의 표기.** $n \ge 1$이고 $q_1, \dots, q_n$이 서로 다른 명제 변수이며 $B_1, \dots, B_n$이 논리식일 때, $q_j$에서 값이 $B_j$이고($1 \le j \le n$) 그 밖의 명제 변수 $p$에서 값이 $\langle p \rangle$인 대입을 $\sigma$라 하고
$$
\begin{aligned}
&A(B_1/q_1, \dots, B_n/q_n) \\
&\qquad = \operatorname{sub}_\sigma(A)
\end{aligned}
$$
로 쓴다. $n = 1$이면 $A(B_1/q_1)$이다. 이 기호는 명제 변수 자리에 논리식을 넣는 것에만 쓴다.

**할당을 대입으로 옮기기.** 할당 $v$와 대입 $\sigma$에 대하여 $v_\sigma : \mathrm{PVar} \to \{T, F\}$를 $v_\sigma(p) = \overline{v}(\sigma(p))$로 정한다.

다음이 성립한다. 아래에서 $\sigma$, $\tau$는 대입이다.

1. (재귀식) $\operatorname{sub}_\sigma$는 모든 명제 변수 $p_n$, 모든 논리식 $A$, $B$와 모든 $\ast$에서
   $$
   \begin{aligned}
   \operatorname{sub}_\sigma(\bot) &= \bot, \\
   \operatorname{sub}_\sigma(p_n) &= \sigma(p_n), \\
   \operatorname{sub}_\sigma(\neg A) &= \neg \operatorname{sub}_\sigma(A), \\
   \operatorname{sub}_\sigma\bigl((A \ast B)\bigr) &= \bigl(\operatorname{sub}_\sigma(A) \\
   &\qquad \ast \operatorname{sub}_\sigma(B)\bigr)
   \end{aligned}
   $$
   를 만족하는 $\mathrm{Frm}$에서 $\mathrm{Frm}$으로의 함수 가운데 하나뿐인 것이다.
2. (나오는 변수에서만 본다) 모든 $p \in \operatorname{PV}(A)$에서 $\sigma(p) = \tau(p)$이면 $\operatorname{sub}_\sigma(A) = \operatorname{sub}_\tau(A)$이다. 모든 $p \in \operatorname{PV}(A)$에서 $\sigma(p) = \langle p \rangle$이면 $\operatorname{sub}_\sigma(A) = A$이다. 특히 명제 변수 $q$가 $\operatorname{PV}(A)$에 들지 않으면 $A(B/q) = A$이다.
3. (대입 보조정리) $v_\sigma$는 할당이고, 모든 논리식 $A$에서 $\overline{v}(\operatorname{sub}_\sigma(A)) = \overline{v_\sigma}(A)$이다.
4. (대입으로 지켜지는 것)
   - (i) $A$가 항진식이면 $\operatorname{sub}_\sigma(A)$도 항진식이다.
   - (ii) $A$가 만족 불가능하면 $\operatorname{sub}_\sigma(A)$도 만족 불가능하다.
   - (iii) $\Gamma \subseteq \mathrm{Frm}$이고 $\Gamma \models A$이면 $\{\operatorname{sub}_\sigma(C) : C \in \Gamma\} \models \operatorname{sub}_\sigma(A)$이다.
   - (iv) $A$와 $B$가 논리적으로 동치이면 $\operatorname{sub}_\sigma(A)$와 $\operatorname{sub}_\sigma(B)$도 논리적으로 동치이다.
5. (동치인 것을 바꿔 넣기) 모든 $p \in \operatorname{PV}(A)$에서 $\sigma(p)$와 $\tau(p)$가 논리적으로 동치이면 $\operatorname{sub}_\sigma(A)$와 $\operatorname{sub}_\tau(A)$는 논리적으로 동치이다. 특히 $B$와 $B'$이 논리적으로 동치이면 모든 명제 변수 $q$에서 $A(B/q)$와 $A(B'/q)$는 논리적으로 동치이다.
:::

:::english
$\mathrm{PVar}$, $\mathrm{Frm}$, the atomic formula $\langle p \rangle$ (usually written $p$) and the usual notation are as in "propositional formula", and recursion (3) is that of "recursion on propositional formulas". Assignments, $\overline{v}$ and satisfaction are as in "truth assignment and the truth value of a formula", and $\operatorname{PV}(A)$ is as in "subformulas and occurring propositional variables". Tautologies and unsatisfiability are as in "tautologies and satisfiable formulas", semantic consequence as in "semantic entailment", and logical equivalence as in "logically equivalent formulas". Below, $A$, $B$, $B'$ are formulas and $\ast$ is one of $\land$, $\lor$, $\to$.

**Substitution.** A function $\sigma : \mathrm{PVar} \to \mathrm{Frm}$ is a **substitution**. The function obtained from recursion (3) with $Y = \mathrm{Frm}$, $y_\bot = \bot$, value $\sigma$ on the variables, and, in place of $N$ and $M_\ast$, the functions $N'(C) = \neg C$ and $M'_\ast(C, D) = (C \ast D)$ is written $\operatorname{sub}_\sigma : \mathrm{Frm} \to \mathrm{Frm}$.

**Simultaneous substitution.** If $n \ge 1$, $q_1, \dots, q_n$ are distinct propositional variables and $B_1, \dots, B_n$ are formulas, let $\sigma$ be the substitution with value $B_j$ at $q_j$ and value $\langle p \rangle$ at every other variable $p$, and write $A(B_1/q_1, \dots, B_n/q_n) = \operatorname{sub}_\sigma(A)$; for $n = 1$ this is $A(B_1/q_1)$. This notation is used only for putting formulas in place of propositional variables.

**Transferring an assignment.** For an assignment $v$ and a substitution $\sigma$, define $v_\sigma : \mathrm{PVar} \to \{T, F\}$ by $v_\sigma(p) = \overline{v}(\sigma(p))$.

The following hold, where $\sigma$, $\tau$ are substitutions.

1. (Recursive equations) $\operatorname{sub}_\sigma$ is the unique function from $\mathrm{Frm}$ to $\mathrm{Frm}$ with $\operatorname{sub}_\sigma(\bot) = \bot$, $\operatorname{sub}_\sigma(p_n) = \sigma(p_n)$, $\operatorname{sub}_\sigma(\neg A) = \neg \operatorname{sub}_\sigma(A)$ and $\operatorname{sub}_\sigma((A \ast B)) = (\operatorname{sub}_\sigma(A) \ast \operatorname{sub}_\sigma(B))$ for all variables, formulas and $\ast$.
2. (Only occurring variables matter) If $\sigma(p) = \tau(p)$ for every $p \in \operatorname{PV}(A)$, then $\operatorname{sub}_\sigma(A) = \operatorname{sub}_\tau(A)$. If $\sigma(p) = \langle p \rangle$ for every $p \in \operatorname{PV}(A)$, then $\operatorname{sub}_\sigma(A) = A$. In particular, if $q \notin \operatorname{PV}(A)$, then $A(B/q) = A$.
3. (Substitution lemma) $v_\sigma$ is an assignment, and $\overline{v}(\operatorname{sub}_\sigma(A)) = \overline{v_\sigma}(A)$ for every formula $A$.
4. (Preserved by substitution) (i) If $A$ is a tautology, so is $\operatorname{sub}_\sigma(A)$. (ii) If $A$ is unsatisfiable, so is $\operatorname{sub}_\sigma(A)$. (iii) If $\Gamma \subseteq \mathrm{Frm}$ and $\Gamma \models A$, then $\{\operatorname{sub}_\sigma(C) : C \in \Gamma\} \models \operatorname{sub}_\sigma(A)$. (iv) If $A$ and $B$ are logically equivalent, so are $\operatorname{sub}_\sigma(A)$ and $\operatorname{sub}_\sigma(B)$.
5. (Replacing by equivalents) If $\sigma(p)$ and $\tau(p)$ are logically equivalent for every $p \in \operatorname{PV}(A)$, then $\operatorname{sub}_\sigma(A)$ and $\operatorname{sub}_\tau(A)$ are logically equivalent. In particular, if $B$ and $B'$ are logically equivalent, then $A(B/q)$ and $A(B'/q)$ are logically equivalent for every variable $q$.
:::

## 직관

항진식 $(p_1 \lor \neg p_1)$이 항진식인 까닭은 $p_1$이 무엇이든 "참이거나 거짓"이기 때문입니다. 그렇다면 $p_1$ 자리에 어떤 논리식을 넣어도 그 논리식은 참이거나 거짓이므로, 결과도 항진식이어야 합니다. 이것을 정확히 한 것이 대입 보조정리 (3)입니다. 대입한 논리식을 할당 $v$에서 계산하는 것은, 명제 변수 $p$에 "$\sigma(p)$의 진릿값"을 준 할당 $v_\sigma$에서 원래 논리식을 계산하는 것과 같습니다.

대입은 나오는 명제 변수를 **한꺼번에** 바꿉니다. 두 변수를 맞바꾸는 대입과, 한 변수씩 차례로 바꾸는 것은 결과가 다를 수 있습니다(아래 예시). 또 대입은 "모든" 할당에 관한 성질(항진식, 만족 불가능, 귀결)을 지키지만 "어떤" 할당에 관한 성질인 만족가능은 늘 지키지는 않습니다. 대입한 논리식의 진릿값으로는 원래 논리식의 $v_\sigma$ 꼴의 할당에서의 값만 나오기 때문입니다.

## 증명

:::idea
(2)와 (3)은 논리식에 대한 귀납법으로, 귀납으로 보일 성질에 "모든 대입"이나 "모든 할당"을 넣는다. (4)와 (5)는 (3)으로 대입한 논리식의 진릿값을 원래 논리식의 진릿값으로 옮긴다.
:::

:::proof
아래에서 논리식에 대한 귀납법은 [[propositional-formula|명제 논리식]]의 (2)이고, 진릿값의 재귀식은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (1)이며, $\operatorname{PV}$의 등식은 [[subformula-and-occurring-variables|부분논리식과 나오는 명제 변수]]의 $\operatorname{PV}$의 정의이다.

**(1)** $N'$과 $M'_\ast$는 [[propositional-formula|명제 논리식]]의 (1)에 의해 $\mathrm{Frm}$에서, 또는 $\mathrm{Frm} \times \mathrm{Frm}$에서 $\mathrm{Frm}$으로의 함수이고, $\bot \in \mathrm{Frm}$이다. 그래서 [[recursion-on-propositional-formulas|명제 논리식 위의 재귀]]의 (3)에 의해 네 등식을 만족하는 함수가 정확히 하나 있고, $\operatorname{sub}_\sigma$가 그것이다. 동시 대입의 $\sigma$는 $q_1, \dots, q_n$이 서로 다르므로 명제 변수마다 값을 하나씩 주는 [[function|함수]]이다.

**(2)** 성질 $P(A)$를 "$A$는 논리식이고, $\operatorname{PV}(A)$의 모든 원소에서 값이 같은 모든 대입 $\sigma$, $\tau$에서 $\operatorname{sub}_\sigma(A) = \operatorname{sub}_\tau(A)$이다"로 두고 귀납법을 쓴다. 원자 논리식: $\operatorname{sub}_\sigma(\bot) = \bot = \operatorname{sub}_\tau(\bot)$이고, $\operatorname{PV}(p_n) = \{p_n\}$이므로 $\operatorname{sub}_\sigma(p_n) = \sigma(p_n) = \tau(p_n) = \operatorname{sub}_\tau(p_n)$이다. 부정: $\operatorname{PV}(\neg A) = \operatorname{PV}(A)$이므로 귀납 가정에 의해 $\operatorname{sub}_\sigma(\neg A) = \neg \operatorname{sub}_\sigma(A) = \neg \operatorname{sub}_\tau(A) = \operatorname{sub}_\tau(\neg A)$이다. 두 자리 연결사: $\operatorname{PV}((A \ast B)) = \operatorname{PV}(A) \cup \operatorname{PV}(B)$이므로 $\sigma$, $\tau$는 $\operatorname{PV}(A)$와 $\operatorname{PV}(B)$에서 같고([[set-operations|합집합]]), 귀납 가정과 (1)에 의해 두 값이 같다.

둘째 문장: 모든 명제 변수 $p$에서 $\iota(p) = \langle p \rangle$인 대입 $\iota$에 대하여 모든 논리식 $A$에서 $\operatorname{sub}_\iota(A) = A$임을 귀납법으로 보인다. $\operatorname{sub}_\iota(\bot) = \bot$, $\operatorname{sub}_\iota(p_n) = \langle p_n \rangle = p_n$이고, $\operatorname{sub}_\iota(A) = A$, $\operatorname{sub}_\iota(B) = B$이면 (1)에 의해 $\operatorname{sub}_\iota(\neg A) = \neg A$, $\operatorname{sub}_\iota((A \ast B)) = (A \ast B)$이다. 이제 $\sigma$가 $\operatorname{PV}(A)$에서 $\iota$와 같으므로 첫째 문장에 의해 $\operatorname{sub}_\sigma(A) = \operatorname{sub}_\iota(A) = A$이다. 셋째 문장: $A(B/q)$의 대입은 $q$가 아닌 모든 명제 변수 $p$에서 값이 $\langle p \rangle$이고, $q \notin \operatorname{PV}(A)$이므로 $\operatorname{PV}(A)$의 원소는 모두 $q$가 아니다.

**(3)** $v_\sigma$는 명제 변수마다 $\{T, F\}$의 원소 $\overline{v}(\sigma(p))$ 하나를 주므로 할당이다. 성질 $P(A)$를 "$A$는 논리식이고 $\overline{v}(\operatorname{sub}_\sigma(A)) = \overline{v_\sigma}(A)$이다"로 두고 귀납법을 쓴다. 원자 논리식: $\overline{v}(\operatorname{sub}_\sigma(\bot)) = \overline{v}(\bot) = F = \overline{v_\sigma}(\bot)$이고 $\overline{v}(\operatorname{sub}_\sigma(p_n)) = \overline{v}(\sigma(p_n)) = v_\sigma(p_n) = \overline{v_\sigma}(p_n)$이다. 부정과 두 자리 연결사: (1)과 진릿값의 재귀식, 귀납 가정에 의해
$$
\begin{aligned}
&\overline{v}\bigl(\operatorname{sub}_\sigma(\neg A)\bigr) = N\bigl(\overline{v}(\operatorname{sub}_\sigma(A))\bigr) \\
&\quad = N\bigl(\overline{v_\sigma}(A)\bigr) = \overline{v_\sigma}(\neg A), \\
&\overline{v}\bigl(\operatorname{sub}_\sigma((A \ast B))\bigr) \\
&\quad = M_\ast\bigl(\overline{v}(\operatorname{sub}_\sigma(A)), \overline{v}(\operatorname{sub}_\sigma(B))\bigr) \\
&\quad = M_\ast\bigl(\overline{v_\sigma}(A), \overline{v_\sigma}(B)\bigr) \\
&\quad = \overline{v_\sigma}\bigl((A \ast B)\bigr)
\end{aligned}
$$
이다. 여기의 $N$, $M_\ast$는 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 진리표이다.

**(4)** (i) 할당 $v$마다 (3)에 의해 $\overline{v}(\operatorname{sub}_\sigma(A)) = \overline{v_\sigma}(A)$이고, $v_\sigma$는 할당이며 $A$는 항진식이므로 이 값은 $T$이다. (ii) 같은 식에서 값이 $F$이다. (iii) $\Delta = \{\operatorname{sub}_\sigma(C) : C \in \Gamma\}$라 하고 $v \models \Delta$라 하자. $\Gamma$의 원소 $C$마다 $\overline{v_\sigma}(C) = \overline{v}(\operatorname{sub}_\sigma(C)) = T$이므로 $v_\sigma \models \Gamma$이고, $\Gamma \models A$이므로 $\overline{v_\sigma}(A) = T$, 곧 $\overline{v}(\operatorname{sub}_\sigma(A)) = T$이다. (iv) 할당 $v$마다 $\overline{v}(\operatorname{sub}_\sigma(A)) = \overline{v_\sigma}(A) = \overline{v_\sigma}(B) = \overline{v}(\operatorname{sub}_\sigma(B))$이다.

**(5)** 할당 $v$를 잡자. $p \in \operatorname{PV}(A)$이면 $\sigma(p)$와 $\tau(p)$가 논리적으로 동치이므로 $v_\sigma(p) = \overline{v}(\sigma(p)) = \overline{v}(\tau(p)) = v_\tau(p)$이다. [[truth-value-depends-only-on-occurring-variables|진릿값은 나오는 명제 변수의 값으로 정해진다]]의 (1)에 의해 $\overline{v_\sigma}(A) = \overline{v_\tau}(A)$이고, (3)에 의해 $\overline{v}(\operatorname{sub}_\sigma(A)) = \overline{v}(\operatorname{sub}_\tau(A))$이다. 둘째 문장: $A(B/q)$와 $A(B'/q)$의 대입은 $q$에서 $B$와 $B'$이고 다른 명제 변수 $p$에서 둘 다 $\langle p \rangle$이다. [[equivalent-formulas|논리식의 논리적 동치]]의 (2)에 의해 $\langle p \rangle$는 자기 자신과 논리적으로 동치이므로 첫째 문장을 쓸 수 있다.
:::

## 예시와 반례

:::example[항진식에 동시에 대입하기]
$A = (p_1 \to (p_2 \to p_1))$은 항진식입니다. 할당 $v$에서 $v \not\models p_1$이면 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)의 (vi)에 의해 $v \models A$이고, $v \models p_1$이면 같은 (vi)에 의해 $v \models (p_2 \to p_1)$이어서 $v \models A$입니다. (1)로 계산하면
$$
\begin{aligned}
&A(\neg p_3/p_1, (p_1 \lor p_3)/p_2) \\
&\quad = (\neg p_3 \to ((p_1 \lor p_3) \to \neg p_3))
\end{aligned}
$$
이고, (4)의 (i)에 의해 이것도 항진식입니다. 오른쪽에 $p_1$이 나오지만 그것은 $p_2$ 자리에 넣은 $(p_1 \lor p_3)$에서 온 것이고, 원래의 $p_1$ 자리에는 모두 $\neg p_3$이 들어갔습니다.
:::

:::example[동시 대입과 차례로 하는 대입]
$A = (p_1 \to p_2)$에서 두 변수를 맞바꾸는 동시 대입은 $A(p_2/p_1, p_1/p_2) = (p_2 \to p_1)$입니다. 한 변수씩 차례로 바꾸면 $A(p_2/p_1) = (p_2 \to p_2)$이고, 여기서 다시 $p_2$를 $p_1$로 바꾸면 $(p_2 \to p_2)(p_1/p_2) = (p_1 \to p_1)$입니다. 앞의 것은 항진식이 아니고(할당이 $p_1$에서 $F$, $p_2$에서 $T$이면 만족하지 않습니다) 뒤의 것은 항진식입니다.
:::

:::counterexample[만족가능한 논리식에 대입해 만족 불가능해지는 예]
$p_1$은 만족가능하지만 $p_1(\bot/p_1) = \bot$은 만족 불가능합니다. (3)에 의해 $\operatorname{sub}_\sigma(A)$를 만족하는 할당이 있는 것은 정확히 $A$를 만족하는 $v_\sigma$ 꼴의 할당이 있을 때입니다. 여기서는 모든 할당 $v$에서 $v_\sigma(p_1) = \overline{v}(\bot) = F$이므로 $p_1$을 만족하는 $v_\sigma$가 없습니다.
:::

## 확인 질문

:::check[$A(B/q)$가 항진식이면 $A$는 항진식인가?]
아닙니다. $A = p_1$, $q = p_1$, $B = (p_2 \lor \neg p_2)$이면 $A(B/q) = (p_2 \lor \neg p_2)$는 [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]]의 (3)에 의해 항진식이지만, $p_1$은 $p_1$에서 $F$인 할당이 만족하지 않으므로 항진식이 아닙니다. (4)의 (i)은 한 방향만 말합니다.
:::

:::check[$(p_1 \land \neg \neg p_2)$와 $(p_1 \land p_2)$는 논리적으로 동치인가?]
그렇습니다. $A = (p_1 \land p_3)$으로 두면 두 논리식은 $A(\neg \neg p_2/p_3)$와 $A(p_2/p_3)$이고, [[equivalent-formulas|논리식의 논리적 동치]]의 (5)의 (i)에 의해 $\neg \neg p_2$와 $p_2$가 논리적으로 동치이므로 (5)에 의해 둘은 논리적으로 동치입니다.
:::

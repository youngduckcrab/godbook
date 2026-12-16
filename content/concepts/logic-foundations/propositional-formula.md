---
title: 명제 논리식
title_en: Propositional Formula
aliases: [논리식, 명제 논리의 논리식, 원자 논리식, 명제 변수, 폴란드 표기, propositional formula, well-formed formula, atomic formula, propositional variable, Polish notation]
kind: definition
field: logic-foundations
msc: ["03B05"]
level: intro
summary: 정수의 순서쌍으로 부호화한 기호 ⊥, ¬, ∧, ∨, → 와 명제 변수 p₁, p₂, … 를 알파벳으로 하고, 원자 논리식에서 출발해 연결사를 앞에 붙이는 연산(폴란드 표기)에 대해 닫힌 가장 작은 기호열의 집합을 명제 논리식의 집합이라 한다. 논리식에 대한 귀납 원리, 논리식의 세 가지 꼴, 논리식 전체가 가산 무한이라는 것을 증명하고, 화면에 쓰는 보통의 괄호 표기와 ⊤, ↔ 를 줄임말로 정한다.
requires: [string-of-symbols, strings-over-countable-alphabet-are-countable, closure-under-operations, cartesian-product, countably-infinite-set, operations-on-countable-sets, natural-numbers-are-infinite, finite-set, subset-of-finite-set, injective-surjective-bijective, logical-connectives, proposition, mathematical-induction]
sources:
  - ref: open-logic-project-text
    loc: "Introduction 절, 괄호와 폴란드 표기에 관한 문단, content/propositional-logic/syntax-and-semantics/introduction.tex:38–50; Formulas 절, 기호의 목록과 Definition Formula, 그 뒤의 설명, content/propositional-logic/syntax-and-semantics/formulas.tex:15–33, 78–131; Formulas 절, 정의된 연산자의 Definition, content/propositional-logic/syntax-and-semantics/formulas.tex:133–165; Formulas 절, Definition Syntactic identity, content/propositional-logic/syntax-and-semantics/formulas.tex:167–180; Preliminaries 절, Theorem Principle of induction on formulas, content/propositional-logic/syntax-and-semantics/preliminaries.tex:13–39; Formation Sequences 절, 1차 논리식이 아닌 기호열의 예, content/first-order-logic/syntax-and-semantics/formation-sequences.tex:33–38; Coding Symbols 절, 기호 부호의 Definition, content/incompleteness/arithmetization-syntax/coding-symbols.tex:31–55"
    checked: original
    note: "이 항목은 open-logic-config.sty 의 기본 설정(1593행에서 prvNot, prvOr, prvAnd, prvIf, prvIff, prvTrue, prvFalse 가 켜지고 1601행에서 def 로 시작하는 태그가 꺼진 판)을 읽었다. 그 판에서 출처의 알파벳은 가산 개의 명제 변수 p_0, p_1, …, 상수 ⊥ 와 ⊤, 연결사 ¬, ∧, ∨, →, ↔, 괄호와 쉼표이고(formulas.tex:15–33), 논리식은 ⊥, ⊤, p_i 를 원자로 하고 ¬A, (A ∧ B), (A ∨ B), (A → B), (A ↔ B) 를 만드는 규칙으로 귀납적으로 정의하며 '그 밖에는 논리식이 아니다'를 마지막 조항으로 둔다(78–107행). 이 항목은 출처와 세 가지가 다르다. (가) ⊤ 와 ↔ 를 기본 기호로 두지 않고 (5)의 줄임말로 정했다. 출처의 정의된 연산자 블록(133–165행)은 defTrue, defIff 태그가 켜진 판에서 ⊤ 를 ¬⊥ 로, A ↔ B 를 (A → B) ∧ (B → A) 로 줄여 쓰는데, 이 항목의 (5)가 그 줄임과 같다. 기본 설정판의 출처는 ⊤ 를 원자 논리식으로 두고(85행), defTrue 판은 ⊤ 를 ¬⊥ 의 줄임말로 둔다(140–142행). 확인 질문 '$\\top$은 원자 논리식인가?'는 뒤의 판을 따른다. (나) 명제 변수의 번호를 p_1 부터 매긴다. (다) 연결사를 두 논리식 사이가 아니라 앞에 붙인 기호열(폴란드 표기)을 논리식으로 두고, 출처의 괄호 표기 (A ∧ B) 는 그 기호열을 화면에 적는 표기로 둔다. 그래서 이 항목의 알파벳에는 괄호와 쉼표가 없고, 논리식의 길이는 출처의 괄호 표기의 기호 수와 다르다. 출처 Introduction 절의 introduction.tex:38–50 은 다른 체계가 괄호를 다르게 쓰거나 이른바 폴란드 표기처럼 괄호를 전혀 쓰지 않을 수 있고, 어느 쪽이든 형성 규칙으로 논리식을 귀납적으로 정의하며 제대로 하면 표현이 한 가지로만 읽힌다고 적는다. 이 항목의 (다)는 그 폴란드 표기를 고른 것이다. 출처 109–127행의 설명은 원자 논리식에서 출발해 단계마다 규칙을 적용해 얻는 것만이 논리식이라고 적는데, '그 밖에는 논리식이 아니다'는 이 항목에서 closure-under-operations 의 닫힘이 가장 작다는 것((1))으로 정확해진다. 129–131행은 두 자리 연결사의 가장 바깥 괄호를 생략한다고 적는데, 이 항목의 (5)의 (iii)이 같은 관례이다. 167–180행은 A ≡ (B ∨ C) 를 기호열의 같음으로 읽고 ≡ 를 그 뜻으로 쓴다고 적는다. 이 항목은 논리식이 기호열이므로 그 같음을 = 로 쓴다. preliminaries.tex:13–39 의 논리식에 대한 귀납 원리와 그 증명은 이 항목의 (2)와 같은 내용이다. 기호를 정수의 순서쌍으로 두는 것은 불완전성 정리 부분의 Coding Symbols 절(content/incompleteness/arithmetization-syntax/coding-symbols.tex:31–55)이 ⊥ 의 부호를 ⟨0, 0⟩, ¬ 의 부호를 ⟨0, 1⟩, 변수 v_i 의 부호를 ⟨1, i⟩ 로 정하는 것과 같은 꼴이다. 출처는 ∨ 를 ⟨0, 2⟩, ∧ 를 ⟨0, 3⟩ 에 두고, 이 항목은 ∧ 를 (0, 2), ∨ 를 (0, 3) 에 둔다. 1차 논리의 formation-sequences.tex:33–38 은 ')(v_0→∃' 이 기호열이지만 논리식이 아니라는 예를 드는데, 반례 '변수로 시작해 길이가 3 인 기호열'과 '두 자리 연결사로 시작하는 길이 2 인 기호열'이 같은 발상(기호열이지만 논리식이 아닌 것)이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처 부정 주장 재검색, 부분논리식 상한의 경계값, 변수 집합 기호를 PV 로)"
updated: 2026-12-16
---

:::statement
기호열, $X^*$, 길이, 이어 붙이기와 그 줄임 표기($st$, $as$)는 [[string-of-symbols|기호열]]의 것이고, 연산의 족에 대한 닫힘 $\operatorname{Clo}_{R_o}$는 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (7)의 것이다. 곱집합은 [[cartesian-product]], $\mathbb{N}$은 양의 정수의 집합이다.

**알파벳.** 이 강의의 기호는 모두 $\Sigma = \mathbb{Z} \times \mathbb{Z}$의 원소로 둔다. 명제 논리의 기호는 다음과 같다.
$$
\begin{gathered}
\bot = (0, 0), \quad \neg = (0, 1), \\
\land = (0, 2), \quad \lor = (0, 3), \\
{\to} = (0, 4), \\
p_n = (1, n) \quad (n \in \mathbb{N})
\end{gathered}
$$
$\bot$을 **거짓 상수**(falsum), $\neg$, $\land$, $\lor$, $\to$를 **연결사**(connective), $p_n$을 **명제 변수**(propositional variable)라 하고, 명제 변수 전체의 집합 $\{p_n : n \in \mathbb{N}\}$을 $\mathrm{PVar}$로 쓴다. 이 기호들은 서로 다른 $\Sigma$의 원소이다. $\Sigma$의 다른 원소(예: 첫째 성분이 $2$ 이상인 순서쌍)도 기호열에 나올 수 있지만, 그런 원소가 나오는 기호열은 논리식이 아니다(아래 (3)의 마지막 문장). $\land$, $\lor$, $\to$를 **두 자리 연결사**라 하고, 아래에서 $\ast$는 두 자리 연결사 가운데 하나를 나타낸다.

**원자 논리식.** 길이 $1$인 기호열 $\langle \bot \rangle$과 $\langle p_n \rangle$ ($n \in \mathbb{N}$)을 **원자 논리식**(atomic formula)이라 하고, 그 전체의 집합을 $\mathrm{At}$로 쓴다. 뜻이 분명할 때는 $\langle \bot \rangle$, $\langle p_n \rangle$을 $\bot$, $p_n$으로 쓴다.

**논리식.** $X = \Sigma^*$ 위의 연산의 족을, 이름표의 집합 $L = \{\neg, \land, \lor, \to\}$와
$$
\begin{gathered}
n_\neg = 1, \quad o_\neg(\langle A \rangle) = \neg A, \\
n_\ast = 2, \quad o_\ast(\langle A, B \rangle) = \ast A B
\end{gathered}
$$
로 정한다($A, B \in \Sigma^*$). 여기서 $\neg A$는 $\langle \neg \rangle \frown A$이고 $\ast A B$는 $\langle \ast \rangle \frown A \frown B$이다. 이 연산들에 대한 $\mathrm{At}$의 닫힘
$$\mathrm{Frm} = \operatorname{Clo}_{R_o}(\mathrm{At}) \subseteq \Sigma^*$$
의 원소를 **명제 논리식**(propositional formula), 줄여서 **논리식**이라 한다. $\neg A$를 $A$의 **부정**, $\land A B$를 $A$와 $B$의 **논리곱**, $\lor A B$를 **논리합**, $\to A B$를 **조건문**이라 한다.

**보통 표기.** 화면에서는 논리식을 다음 줄임말로 적는다. 기호열 $\land A B$, $\lor A B$, $\to A B$를 각각
$$
(A \land B), \quad (A \lor B), \quad (A \to B)
$$
로 적는다. 이 괄호는 $\Sigma$의 기호가 아니고 적는 방법일 뿐이다. 기호열 안의 순서(연결사가 앞에 온다)를 **폴란드 표기**(Polish notation)라 한다.

다음이 성립한다. 아래에서 $A$, $B$, $C$는 논리식이다.

1. (만드는 규칙) 원자 논리식은 논리식이다. $A$가 논리식이면 $\neg A$도 논리식이다. $A$와 $B$가 논리식이면 $(A \land B)$, $(A \lor B)$, $(A \to B)$도 논리식이다. $\mathrm{Frm}$은 원자 논리식을 모두 포함하고 이 네 연산에 대해 닫힌 $\Sigma^*$의 부분집합 가운데 가장 작다.
2. (논리식에 대한 귀납) $P$가 기호열에 관한 성질이고, (a) 모든 원자 논리식이 $P$를 가지며, (b) 논리식 $A$가 $P$를 가지면 $\neg A$도 $P$를 가지고, (c) 논리식 $A$, $B$가 $P$를 가지면 $(A \ast B)$도 $P$를 가지면(세 두 자리 연결사 $\ast$ 모두에서), 모든 논리식이 $P$를 가진다.
3. (세 가지 꼴) 모든 논리식 $A$는 $\operatorname{len}(A) \ge 1$이고 다음 셋 가운데 정확히 하나이다. 어느 것인지는 $A$의 첫째 기호 $A(1)$로 정해진다.
   - (i) 원자 논리식. 이것은 정확히 $A(1)$이 $\bot$이거나 명제 변수일 때이고, 그때 $\operatorname{len}(A) = 1$이다.
   - (ii) 어떤 논리식 $B$의 $\neg B$. 이것은 정확히 $A(1) = \neg$일 때이고, 그때 $B$는 $A$로 하나로 정해지며 $\operatorname{len}(A) = \operatorname{len}(B) + 1 \ge 2$이다.
   - (iii) 어떤 논리식 $B$, $C$의 $(B \ast C)$. 이것은 정확히 $A(1) = \ast$일 때이고(그 $\ast$ 하나), 그때 $\operatorname{len}(A) = 1 + \operatorname{len}(B) + \operatorname{len}(C) \ge 3$이다.

   또 논리식에 나오는 기호는 모두 $\bot$, $\neg$, $\land$, $\lor$, $\to$이거나 명제 변수이다.
4. (가산 무한) $\mathrm{Frm}$은 가산 무한이다.
5. (줄임말)
   - (i) $\top$은 $\neg \bot$의 줄임말이다.
   - (ii) $(A \leftrightarrow B)$는 $((A \to B) \land (B \to A))$, 곧 기호열 $\land {\to} A B {\to} B A$의 줄임말이다.
   - (iii) 가장 바깥의 괄호는 생략해 $A \land B$처럼 쓸 수 있다.

   이 줄임말들은 논리식을 적는 방법이고, $\top$과 $\leftrightarrow$는 $\Sigma$의 기호로 두지 않는다.
6. (형식 기호와 일상의 연결어) 기호 $\neg$, $\land$, $\lor$, $\to$는 $\Sigma$의 원소이고, [[logical-connectives|논리 연결사]]의 명제를 잇는 "아니다", "그리고", "또는", "이면"과 다른 대상이다. 논리식은 기호열이고 [[proposition|명제]]가 아니며, 논리식이 참이거나 거짓이라는 것은 이 항목에서 정하지 않는다. 두 논리식이 같다는 것은 기호열로서 같다는 것이다.
:::

:::english
All symbols of this course are elements of $\Sigma = \mathbb{Z} \times \mathbb{Z}$; propositional logic uses $\bot = (0,0)$, $\neg = (0,1)$, $\land = (0,2)$, $\lor = (0,3)$, ${\to} = (0,4)$ and the propositional variables $p_n = (1, n)$, $n \in \mathbb{N}$. The atomic formulas are $\langle \bot \rangle$ and $\langle p_n \rangle$. The set of **propositional formulas** is the closure $\mathrm{Frm} = \operatorname{Clo}_{R_o}(\mathrm{At})$ in $\Sigma^*$ of the atomic formulas under the operations sending $A$ to $\neg A$ and $(A, B)$ to $\ast AB$ for $\ast \in \{\land, \lor, \to\}$ (Polish notation). On the page, $\ast AB$ is written $(A \ast B)$. Then:

1. Atomic formulas are formulas; $\mathrm{Frm}$ is closed under the four operations and is the smallest such subset of $\Sigma^*$.
2. (Induction on formulas) A property of all atomic formulas preserved by $\neg$ and by each $\ast$ holds for all formulas.
3. Every formula has length $\ge 1$ and is exactly one of: atomic (first symbol $\bot$ or a variable; length $1$), $\neg B$ (first symbol $\neg$; $B$ unique), or $(B \ast C)$ (first symbol $\ast$; length $1 + \operatorname{len} B + \operatorname{len} C$). Only the listed symbols occur in formulas.
4. $\mathrm{Frm}$ is countably infinite.
5. $\top$ abbreviates $\neg\bot$, $(A \leftrightarrow B)$ abbreviates $((A \to B) \land (B \to A))$, and outermost parentheses may be dropped.
6. The symbols $\neg, \land, \lor, \to$ are elements of $\Sigma$, distinct from the connectives of informal mathematics; formulas are strings, not propositions, and equality of formulas is equality of strings.
:::

## 직관

논리식은 "기호를 정해진 규칙대로 늘어놓은 것"입니다. 논리식에 관한 정리를 수학의 정리로 증명하려면 논리식이 무엇인지를 집합으로 정해 두어야 합니다. 기호는 정수의 순서쌍으로 두었으므로 따로 "기호"라는 새 대상이 필요 없고, 논리식은 [[string-of-symbols|기호열]]이며, 논리식 전체는 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]입니다.

기호 $\neg$, $\land$는 $(0, 1)$, $(0, 2)$라는 순서쌍이고, 이 정의만으로는 "아니다", "그리고"라는 뜻을 갖지 않습니다. 이 항목의 논리식은 모양뿐이고, 뜻은 진릿값을 따로 정의해야 생깁니다. (6)은 이 구별을 적어 둔 것입니다.

연결사를 앞에 쓰는 까닭은 읽기를 쉽게 하려는 것입니다. 보통의 표기 $(A \land B)$는 괄호가 있어야 $A \land (B \lor C)$와 $(A \land B) \lor C$를 가를 수 있습니다. 연결사를 앞에 쓰면 $\land A {\lor} B C$와 $\lor {\land} A B C$처럼 괄호 없이도 둘이 다른 기호열이 되고, 기호열을 왼쪽부터 읽으면서 "아직 몇 개의 논리식이 더 와야 하는지"만 세면 어디서 끊기는지 알 수 있습니다. 그래서 기호열 안에서는 연결사를 앞에 두고, 사람이 읽는 화면에서는 익숙한 괄호 표기를 줄임말로 씁니다. 논리식의 길이를 셀 때는 괄호를 세지 않습니다.

(3)은 첫째 기호만 보면 논리식이 원자인지, 부정인지, 어느 두 자리 연결사로 묶인 것인지 알 수 있다는 것입니다. 연결사로 묶인 경우 $\ast BC$를 논리식 $B$와 $C$로 나누는 방법이 하나뿐이라는 것은 (3)에 들어 있지 않습니다. 그것은 첫째 기호만 보아서는 알 수 없고, 따로 증명해야 하는 정리입니다.

## 성질의 증명

:::proof
**(1)** [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (1), (2), (3)과 (7)을 이 연산의 족에 쓴 것이다. (7)에 의해 $S \subseteq \Sigma^*$가 $R_o$에 대해 닫혀 있는 것은 정확히 $S$ 위의 길이 $1$인 기호열 $\langle A \rangle$에서 $\neg A \in S$이고 길이 $2$인 $\langle A, B \rangle$에서 $\ast A B \in S$일 때이다. [[string-of-symbols|기호열]]의 (2)에 의해 길이 $1$, $2$인 $\Sigma^*$ 위의 기호열은 $\langle A \rangle$, $\langle A, B \rangle$ 꼴이고 $A$, $B$가 하나로 정해지므로 $o_\neg$와 $o_\ast$는 함수이다.

**(2)** 성질 $P$를 갖는 $\Sigma^*$의 원소 전체의 집합을 $T$라 하자. 닫힘의 (4)의 (a)는 가정 (a)이다. (b)를 확인하자. $\langle A \rangle$이 $(\mathrm{Frm} \cap T)^*$의 원소이면 $A$는 $P$를 갖는 논리식이므로 가정 (b)에 의해 $\neg A \in T$이고, $\langle A, B \rangle \in (\mathrm{Frm} \cap T)^*$이면 가정 (c)에 의해 $\ast A B \in T$이다. 닫힘의 (4)에 의해 $\mathrm{Frm} \subseteq T$이다.

**(3)** 원자 논리식, $\neg B$, $\ast B C$의 첫째 기호는 각각 $\bot$이나 명제 변수, $\neg$, $\ast$이고 이 기호들은 서로 다르므로 셋 가운데 둘에 동시에 들 수 없고, 두 자리 연결사도 하나로 정해진다. 길이는 기호열의 (3)의 (i)으로 계산한다. $\neg B = \neg B'$이면 기호열의 (3)의 (iv)의 소거에 의해 $B = B'$이다.

이제 모든 논리식이 셋 가운데 하나임을 보인다. 닫힘의 (5)에 의해 논리식 $A$는 원자 논리식이거나, 전제가 모두 논리식인 규칙의 결론이다. 뒤의 경우 그 규칙은 $(\langle B \rangle, \neg B)$이거나 $(\langle B, C \rangle, \ast B C)$이고 $B$, $C$는 논리식이다. 이 셋 모두 길이가 $1$ 이상이다.

논리식은 셋 가운데 하나이고 세 꼴의 첫째 기호가 서로 다르므로, 거꾸로 첫째 기호가 $\bot$이나 명제 변수이면 원자 논리식이고, $\neg$이면 $\neg B$ 꼴이며, $\ast$이면 그 $\ast$로 묶은 $(B \ast C)$ 꼴이다.

나오는 기호에 대해서는 (2)를 성질 "나오는 기호가 모두 $\bot$, $\neg$, $\land$, $\lor$, $\to$이거나 명제 변수"에 쓴다. 원자 논리식은 이 성질을 가지고, 기호열의 (6)에 의해 $\neg A$와 $\ast A B$에 나오는 기호는 $\neg$나 $\ast$이거나 $A$, $B$에 나오는 기호이다.

**(4)** $\mathbb{Z}$는 가산이므로([[operations-on-countable-sets|가산집합의 연산]]의 (6)) 그 (3)에 의해 $\Sigma = \mathbb{Z} \times \mathbb{Z}$는 가산이다. [[strings-over-countable-alphabet-are-countable|가산 알파벳 위의 기호열은 가산]]의 (2)에 의해 $\Sigma^*$의 부분집합 $\mathrm{Frm}$은 가산이다.

$n$에서의 값이 $\langle p_n \rangle$인 함수 $c : \mathbb{N} \to \mathrm{Frm}$은 (1)에 의해 정해지고, $p_n = (1, n)$이 $n$마다 다르므로 기호열의 (2)에 의해 단사이다. $\mathrm{Frm}$이 유한집합이면 그 부분집합 $c(\mathbb{N})$이 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이고, 공역을 $c(\mathbb{N})$으로 선언한 $c$는 전단사이므로 [[finite-set]]의 (F3), (F4)에 의해 $\mathbb{N}$이 유한집합이 되어 [[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]의 (1)에 어긋난다. 따라서 $\mathrm{Frm}$은 무한집합이고, 가산이므로 [[countably-infinite-set|가산 무한 집합]]의 정의에 의해 가산 무한이다.

**(5)**, **(6)** 정의이다. $\neg \bot$은 (1)에 의해 논리식이고, $((A \to B) \land (B \to A))$도 (1)을 세 번 써서 논리식이다.
:::

## 예시와 반례

:::example[길이 6 인 논리식]
$p_1$, $p_2$는 원자 논리식이므로 (1)에 의해 $\neg p_2$, $(p_1 \to \neg p_2)$, $((p_1 \to \neg p_2) \lor \bot)$이 차례로 논리식입니다. 마지막 것을 기호열로 적으면
$$
{\lor}\,{\to}\,p_1\,{\neg}\,p_2\,{\bot}
$$
이고, 기호를 하나씩 세면 길이는 $6$입니다. 화면 표기의 괄호 네 개는 세지 않습니다. (3)의 (iii)의 길이 공식으로 확인하면 $1 + 4 + 1 = 6$($\to p_1 \neg p_2$의 길이가 $4$, $\bot$의 길이가 $1$)입니다. 바깥 괄호를 생략하면 $(p_1 \to \neg p_2) \lor \bot$로 적습니다.
:::

:::example[앞에 붙이는 표기에서 괄호의 자리]
$A = (p_1 \land (p_2 \lor p_3))$과 $B = ((p_1 \land p_2) \lor p_3)$을 기호열로 적으면
$$
\begin{gathered}
A = {\land}\,p_1\,{\lor}\,p_2\,p_3, \\
B = {\lor}\,{\land}\,p_1\,p_2\,p_3
\end{gathered}
$$
입니다. 두 기호열은 같은 다섯 기호를 쓰지만 첫째 기호가 다르므로 (3)에 의해 서로 다른 꼴의 논리식입니다. $A$는 $\land$로 묶은 논리곱이고 $B$는 $\lor$로 묶은 논리합입니다. 화면에서 괄호가 하던 일을 기호열에서는 연결사의 자리가 합니다.
:::

:::counterexample[변수로 시작해 길이가 3 인 기호열]
기호열 $\langle p_1, \land, p_2 \rangle$은 논리식이 아닙니다. 이것이 논리식이라면 첫째 기호가 명제 변수이므로 (3)의 (i)에 의해 원자 논리식이고 길이가 $1$이어야 하는데, 길이가 $3$입니다. 화면 표기 $p_1 \land p_2$를 기호 그대로 늘어놓은 기호열은 논리식이 아니고, $p_1 \land p_2$가 가리키는 논리식은 $\land p_1 p_2$입니다.
:::

:::counterexample[두 자리 연결사로 시작하는 길이 2 인 기호열]
기호열 $\langle \land, p_1 \rangle$은 논리식이 아닙니다. 첫째 기호가 $\land$이므로 논리식이라면 (3)의 (iii)에 의해 길이가 $3$ 이상이어야 하는데 길이가 $2$입니다. 같은 까닭으로 길이 $1$인 기호열 $\langle \neg \rangle$도 논리식이 아닙니다((3)의 (ii)에 의해 길이가 $2$ 이상이어야 합니다).
:::

## 확인 질문

:::check[$(p_1 \leftrightarrow p_2)$를 줄임말을 풀어 기호열로 적으면 길이는 얼마인가?]
(5)의 (ii)에 의해 $((p_1 \to p_2) \land (p_2 \to p_1))$이고, 기호열로는 $\land \to p_1 p_2 \to p_2 p_1$입니다. 길이는 $7$입니다.
:::

:::check[$\top$은 원자 논리식인가?]
아닙니다. $\top$은 $\neg \bot$의 줄임말이고, 첫째 기호가 $\neg$이므로 (3)의 (ii)의 꼴, 곧 $\bot$의 부정입니다. 길이는 $2$입니다.
:::

:::check[논리식의 길이가 짝수일 수 있는가?]
그렇습니다. $\neg p_1$의 길이는 $2$입니다. 두 자리 연결사만 쓴 논리식은 (3)의 (iii)의 길이 공식과 귀납으로 길이가 늘 홀수이지만, 부정이 길이를 하나씩 늘립니다.
:::

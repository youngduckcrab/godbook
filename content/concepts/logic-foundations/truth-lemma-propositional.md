---
title: 완전한 무모순 집합이 정하는 할당
title_en: The Truth Assignment Determined by a Complete Consistent Set
aliases: [진리 보조정리, 진리 보조정리 (명제 논리), truth lemma, Truth Lemma]
kind: lemma
field: logic-foundations
msc: ["03B05"]
level: undergrad
summary: 완전한 무모순 집합 Γ 에 대해, 명제 변수 p 에 Γ 가 원자 논리식 p 를 원소로 가질 때만 참을 주는 할당 v_Γ 를 정하면, 모든 논리식 A 에서 v_Γ 가 A 를 만족하는 것은 정확히 A 가 Γ 의 원소일 때이다(진리 보조정리). 그래서 완전한 무모순 집합은 만족가능하고, 그것을 만족하는 할당은 v_Γ 하나뿐이다.
requires: [propositional-formula, truth-assignment, tautology-and-satisfiable-formula, complete-consistent-set-propositional, recursion-theorem, function, subset]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Construction of a Model 절, 명제판 Definition defn:termmodel 과 Lemma lem:truth(Truth Lemma), content/first-order-logic/completeness/construction-of-model.tex:15–34, 63–72, 163–279; Completeness of Propositional Logic 절, Theorem thm:completeness 의 증명, content/propositional-logic/syntax-and-semantics/completeness.tex:59–92; 양상 논리 장의 Lindenbaum's Lemma 절, content/normal-modal-logic/completeness/lindenbaums-lemma.tex:13–19"
    checked: original
    note: "construction-of-model.tex 는 FOL 태그를 끈 명제판을 읽었다. v_Γ 의 정의는 출처의 명제판 Definition defn:termmodel(63–72행, 출처 기호 v(Γ*))과 같고, (2)는 출처의 Truth Lemma(163–167행)이다. 출처의 증명은 ⊥, ⊤, 명제 변수, ¬ 의 경우(171–200행)와 ∧, ∨, → 의 경우(202–235행)를 논리식에 대한 귀납으로 다루고, 뒤의 세 경우에 prop:ccs 의 항목을 쓴다. 판에 따라 뒤의 경우들은 연습문제('Complete the proof of lem:truth', 265–279행)로 돌린다. 이 항목의 증명의 길도 같고(∧, ∨, → 에 완전한 무모순 집합 항목의 (4)–(6)), ⊤ 는 ¬⊥ 의 줄임말이라 따로 다루지 않았다. 출처 completeness.tex:86–92 는 같은 할당을 완전성 정리의 증명 안에서 정하고 'By induction on A it is then shown' 이라고만 적는다. 같은 파일 20–30행에 'Truth Lemma' 라는 이름이 붙은 것은 극대 무모순 집합의 성질(이 사이트의 완전한 무모순 집합 항목의 (1), (2), (6)에 해당)이고, 이 항목의 (2)와 다른 진술이다. (3)의 뒤 문장 Γ = Γ_{v_Γ} 는 출처의 양상 논리 장 normal-modal-logic/completeness/lindenbaums-lemma.tex:15–19 가 완전한 Σ-무모순 집합 Δ 마다 'a world in the canonical model where all and only the formulas in Δ are true' 가 있다고 적는 것과 같은 발상이다(Σ 는 양상 논리의 체계). (4)와 (5)는 이 항목이 더한 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 재귀 정의·Kikyo 원문 대조, 색칠 정리 증명의 통독과 선택을 쓰지 않음, 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
논리식, 원자 논리식, 명제 변수, $\mathrm{PVar}$, $\mathrm{Frm}$은 [[propositional-formula|명제 논리식]]의 것이고, 할당, $\models$는 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 것이다. 만족가능한 집합은 [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]]의 것이고, 완전한 무모순 집합과 할당 $v$마다의 집합 $\Gamma_v = \{A \in \mathrm{Frm} : v \models A\}$는 [[complete-consistent-set-propositional|완전한 무모순 집합]]의 것이다.

**완전한 무모순 집합이 정하는 할당.** $\Gamma$가 완전한 무모순 집합일 때 함수 $v_\Gamma : \mathrm{PVar} \to \{T, F\}$를 모든 자연수 $n$에서
$$
v_\Gamma(p_n) = \begin{cases} T & (\langle p_n \rangle \in \Gamma\text{일 때}) \\ F & (\langle p_n \rangle \notin \Gamma\text{일 때}) \end{cases}
$$
로 정한다. 곧 명제 변수 $p_n$에서의 값은 원자 논리식 $p_n$이 $\Gamma$의 원소인지로 정해진다.

다음이 성립한다. 아래에서 $\Gamma$는 완전한 무모순 집합이다.

1. (할당) $v_\Gamma$는 할당이다.
2. (진리 보조정리) 모든 논리식 $A$에서, $v_\Gamma \models A$인 것은 정확히 $A \in \Gamma$일 때이다.
3. (만족가능) $v_\Gamma \models \Gamma$이다. 따라서 $\Gamma$는 만족가능하다. 또 $\Gamma = \Gamma_{v_\Gamma}$이다.
4. (만족하는 할당은 하나뿐) 할당 $v$가 $v \models \Gamma$이면 $v = v_\Gamma$이다.
5. (할당에서 출발하면 되돌아온다) 모든 할당 $v$에서 $v_{\Gamma_v} = v$이다.
:::

:::english
Let $\Gamma$ be a complete consistent set. Define $v_\Gamma : \mathrm{PVar} \to \{T, F\}$ by $v_\Gamma(p_n) = T$ if the atomic formula $p_n$ belongs to $\Gamma$, and $v_\Gamma(p_n) = F$ otherwise.

1. $v_\Gamma$ is a truth assignment.
2. (Truth lemma) For every formula $A$, $v_\Gamma \models A$ if and only if $A \in \Gamma$.
3. $v_\Gamma \models \Gamma$; hence $\Gamma$ is satisfiable. Moreover $\Gamma = \Gamma_{v_\Gamma}$.
4. If an assignment $v$ satisfies $\Gamma$, then $v = v_\Gamma$.
5. For every assignment $v$, $v_{\Gamma_v} = v$.
:::

## 직관

완전한 무모순 집합은 모든 칸이 어긋남 없이 채워진 답안지입니다. 그 가운데 명제 변수의 칸, 곧 "$p_n$이 참인가"의 답만 읽어 할당 $v_\Gamma$를 만듭니다. 진리 보조정리 (2)는 이렇게 원자의 답만 맞춰 둔 할당이 답안지의 모든 칸과 맞는다는 것입니다.

까닭은 [[complete-consistent-set-propositional|완전한 무모순 집합]]의 (2)–(6)에 있습니다. 완전한 무모순 집합에서 $\neg A$, $(A \land B)$, $(A \lor B)$, $(A \to B)$를 갖는지는 $A$와 $B$를 갖는지로 진리표와 같은 방식으로 정해지고, 할당의 진릿값도 같은 진리표로 정해집니다. 원자에서 맞으면 논리식을 하나씩 쌓아 갈 때마다 맞음이 유지됩니다.

(3)–(5)를 합치면 완전한 무모순 집합과 할당이 서로 짝을 이룹니다. $\Gamma$에서 $v_\Gamma$로 가고 다시 $\Gamma_{v_\Gamma}$로 오면 $\Gamma$가 되고, $v$에서 $\Gamma_v$로 가고 다시 $v_{\Gamma_v}$로 오면 $v$가 됩니다.

## 증명

:::idea
(2)는 논리식에 대한 귀납이다. 원자에서는 $v_\Gamma$의 정의가, $\neg$와 두 자리 연결사에서는 만족의 조건과 완전한 무모순 집합의 성질이 같은 꼴이라는 것이 귀납을 이어 준다.
:::

:::proof
아래에서 "할당 (k)"는 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (k), "완전 (k)"는 [[complete-consistent-set-propositional|완전한 무모순 집합]]의 (k)를 뜻한다.

**(1)** $\mathrm{PVar}$의 각 원소 $p$에서 값은 "$\langle p \rangle \in \Gamma$인가"라는 물음의 답으로 $T$와 $F$ 가운데 하나로 정해진다. [[recursion-theorem|재귀 정리]]의 (1)에 의해 $v_\Gamma$는 $\mathrm{PVar}$에서 $\{T, F\}$로의 함수, 곧 할당이다.

**(2)** 기호열 $s$에 관한 성질 $P(s)$를 "$s$는 논리식이고, $v_\Gamma \models s$인 것은 정확히 $s \in \Gamma$일 때이다"로 두고 [[propositional-formula|명제 논리식]]의 (2)(논리식에 대한 귀납)로 모든 논리식이 $P$를 가짐을 보인다.

(a) 원자 논리식. $\bot$: 할당 (2)의 (i)에 의해 $v_\Gamma \not\models \bot$이고 완전 (3)에 의해 $\bot \notin \Gamma$이므로 두 조건이 둘 다 거짓이어서 $P(\bot)$가 성립한다. $p_n$: 할당 (2)의 (ii)에 의해 $v_\Gamma \models p_n$인 것은 정확히 $v_\Gamma(p_n) = T$일 때이고, $v_\Gamma$의 정의에 의해 이것은 정확히 $p_n \in \Gamma$일 때이다.

(b) 부정. 논리식 $A$가 $P$를 가진다고 하자. 할당 (2)의 (iii)에 의해 $v_\Gamma \models \neg A$인 것은 정확히 $v_\Gamma \not\models A$일 때이고, 귀납 가정에 의해 이것은 정확히 $A \notin \Gamma$일 때이며, 완전 (2)에 의해 이것은 정확히 $\neg A \in \Gamma$일 때이다.

(c) 두 자리 연결사. 논리식 $A$, $B$가 $P$를 가진다고 하자. 논리곱에서는 할당 (2)의 (iv), 귀납 가정, 완전 (4)를 차례로 쓰면
$v_\Gamma \models (A \land B)$인 것은 정확히 $v_\Gamma \models A$이고 $v_\Gamma \models B$일 때, 곧 정확히 $A \in \Gamma$이고 $B \in \Gamma$일 때, 곧 정확히 $(A \land B) \in \Gamma$일 때이다. 논리합에서는 할당 (2)의 (v)와 완전 (5)로, 조건문에서는 할당 (2)의 (vi)과 완전 (6)으로 같다. 조건문에서는 귀납 가정의 "$v_\Gamma \not\models A$인 것은 정확히 $A \notin \Gamma$일 때"를 쓴다.

**(3)** $A \in \Gamma$이면 (2)에 의해 $v_\Gamma \models A$이므로 $v_\Gamma \models \Gamma$이고, $\Gamma$는 [[tautology-and-satisfiable-formula|항진식과 만족가능한 논리식]]의 뜻으로 만족가능하다. $\Gamma$와 $\Gamma_{v_\Gamma}$는 둘 다 $\mathrm{Frm}$의 부분집합이고, (2)에 의해 논리식 $A$가 $\Gamma$의 원소인 것은 정확히 $v_\Gamma \models A$, 곧 $A \in \Gamma_{v_\Gamma}$일 때이므로 $\Gamma = \Gamma_{v_\Gamma}$이다([[subset]]).

**(4)** $v$와 $v_\Gamma$는 둘 다 $\mathrm{PVar}$에서 $\{T, F\}$로의 함수이므로 모든 $n$에서 $v(p_n) = v_\Gamma(p_n)$임을 보이면 된다([[function]]). $p_n \in \Gamma$이면 $v \models \Gamma$이므로 $v \models p_n$이고, 할당 (2)의 (ii)에 의해 $v(p_n) = T = v_\Gamma(p_n)$이다. $p_n \notin \Gamma$이면 완전 (2)에 의해 $\neg p_n \in \Gamma$이므로 $v \models \neg p_n$이고, 할당 (2)의 (iii)에 의해 $v \not\models p_n$, 할당 (2)의 (ii)에 의해 $v(p_n) = F = v_\Gamma(p_n)$이다.

**(5)** 완전 (8)에 의해 $\Gamma_v$는 완전한 무모순 집합이므로 $v_{\Gamma_v}$가 정해진다. $\Gamma_v$의 정의에 의해 $\Gamma_v$의 모든 원소 $A$에서 $v \models A$이므로 $v \models \Gamma_v$이고, (4)를 $\Gamma_v$에 쓰면 $v = v_{\Gamma_v}$이다.
:::

## 예시와 반례

:::example[조건문을 거쳐 명제 변수의 값이 정해지는 경우]
완전한 무모순 집합 $\Gamma$가 $p_1$과 $(p_1 \to p_2)$를 원소로 가지면, [[complete-consistent-set-propositional|완전한 무모순 집합]]의 (6)에 의해 $p_1 \notin \Gamma$이거나 $p_2 \in \Gamma$인데 앞의 것이 아니므로 $p_2 \in \Gamma$입니다. 그래서 $v_\Gamma(p_1) = v_\Gamma(p_2) = T$입니다. 실제로 (2)에 따라 $v_\Gamma \models (p_1 \to p_2)$이고, 이것은 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)의 (vi)으로 직접 확인한 것과 같습니다.
:::

:::example[모든 명제 변수를 거짓으로 하는 할당에서 출발하기]
모든 명제 변수에서 값이 $F$인 할당을 $v_0$이라 하면 $\Gamma_{v_0}$은 완전한 무모순 집합이고, $\langle p_n \rangle \notin \Gamma_{v_0}$이 모든 $n$에서 성립하므로 $v_{\Gamma_{v_0}}$은 모든 명제 변수에서 값이 $F$입니다. 곧 $v_{\Gamma_{v_0}} = v_0$이고, 이것은 (5)의 한 경우입니다.
:::

:::counterexample[완전하지 않은 무모순 집합]
$\Gamma = \{(p_1 \lor p_2)\}$는 무모순이지만(모든 명제 변수에서 값이 $T$인 할당이 만족합니다) 완전하지 않습니다. 이 $\Gamma$에 같은 규칙을 그대로 써서 "$\langle p_n \rangle \in \Gamma$일 때만 $T$"인 할당 $w$를 만들면, $\Gamma$의 유일한 원소는 길이가 $3$인 기호열이라 원자 논리식이 아니므로 $w$는 모든 명제 변수에서 값이 $F$입니다. 그러면 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (2)의 (v)에 의해 $w \not\models (p_1 \lor p_2)$이므로, $(p_1 \lor p_2) \in \Gamma$인데도 $w$는 그것을 만족하지 않습니다. (2)에는 완전하다는 가정이 필요합니다.
:::

:::counterexample[완전하지만 모순인 집합]
$\Gamma = \mathrm{Frm}$은 완전하지만 모순인 집합입니다. 같은 규칙으로 만든 할당 $w$는 모든 명제 변수에서 값이 $T$인데, $\bot \in \mathrm{Frm}$이고 $w \not\models \bot$입니다. $\neg p_1 \in \mathrm{Frm}$이지만 $w \not\models \neg p_1$이기도 합니다. (2)에는 무모순이라는 가정도 필요합니다. 증명에서 이 가정은 원자 $\bot$의 경우(완전 (3))와, 무모순을 쓰는 완전 (1), (2)를 거치는 부정과 두 자리 연결사의 경우에 쓰입니다.
:::

## 확인 질문

:::check[두 완전한 무모순 집합 $\Gamma$, $\Delta$가 원자 논리식 $p_1, p_2, p_3, \dots$ 가운데 같은 것들을 원소로 가지면 $\Gamma = \Delta$인가?]
그렇습니다. 가정에 의해 모든 $n$에서 $v_\Gamma(p_n) = v_\Delta(p_n)$이므로 $v_\Gamma = v_\Delta$이고, (3)에 의해 $\Gamma = \Gamma_{v_\Gamma} = \Gamma_{v_\Delta} = \Delta$입니다. 완전한 무모순 집합은 명제 변수의 칸만으로 정해집니다.
:::

:::check[(2)의 증명에서 $\Gamma$가 완전하다는 가정은 어느 경우에 쓰이는가?]
부정과 두 자리 연결사의 경우에 쓰입니다. 그 경우들이 인용하는 [[complete-consistent-set-propositional|완전한 무모순 집합]]의 (2), (4)–(6)은 모두 증명에서 완전함을 씁니다((2)는 직접, (4)–(6)은 완전함을 쓰는 (1)이나 (2)를 거쳐서). 명제 변수의 경우에는 $v_\Gamma$의 정의만 쓰입니다. 원자 $\bot$의 경우에는 무모순이라는 가정만 쓰입니다(완전 (3)의 앞 문장).
:::

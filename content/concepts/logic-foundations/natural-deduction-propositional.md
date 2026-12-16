---
title: 명제 논리의 자연연역
title_en: Natural Deduction for Propositional Logic
aliases: [자연연역, 판단, 맥락, 도출, 도출되는 판단, 자연연역의 공리, 도입 규칙, 제거 규칙, 버리는 가정, 고전 귀류 규칙, natural deduction, judgment, derivation, introduction rule, elimination rule, discharge]
kind: definition
field: logic-foundations
msc: ["03F03", "03B05"]
level: undergrad
summary: 명제 논리식의 유한집합(맥락)과 논리식의 순서쌍을 판단이라 하고, 공리 ({A}, A) 를 포함하며 연결사마다의 도입·제거 규칙과 거짓 상수의 두 규칙에 대해 닫힌 가장 작은 판단의 집합 Der 를 명제 논리의 자연연역이라 한다. 규칙의 결론도 판단이라는 것, Der 위의 귀납 원리와 거꾸로 읽기, 도출(판단의 형성열)로 Der 를 아래에서 쌓는 것을 진술한다.
requires: [propositional-formula, closure-under-operations, string-of-symbols, cartesian-product, power-set, set-operations, finite-set, subset-of-finite-set, disjoint-union-count]
sources:
  - ref: open-logic-project-text
    loc: "Natural Deduction with Sequents: N2c and N2i 절(증명론), 공리와 맥락의 설명, 가정을 버리지 않는 적용을 허락하는 문단, content/proof-theory/natural-deduction/sequents.tex:24–45; 같은 절의 규칙 표 Rules of N2c and N2i, content/proof-theory/natural-deduction/rules-N2.tex:9–109; Rules and Derivations 절, Definition Assumption 과 그 뒤의 문단, content/first-order-logic/natural-deduction/rules-and-proofs.tex:15–43; Propositional Rules 절, content/first-order-logic/natural-deduction/propositional-rules.tex:13–118; Derivations 절, Definition Derivation 과 그 뒤의 Example, content/first-order-logic/natural-deduction/derivations.tex:15–108"
    checked: original
    note: "first-order-logic/natural-deduction/ 의 파일들은 \\iftag{FOL} 로 1차판과 명제판이 갈리고, 이 항목은 FOL 태그를 끈 명제판(양화사 규칙 quantifier-rules 를 넣지 않는 판, natural-deduction.tex:24–26)을 읽었다. 그 판에서 출처의 도출은 맨 위가 가정인 문장의 유한 나무이고(derivations.tex:23–43), 규칙은 ∧, ∨, →, ¬ 마다 도입과 제거, ⊥ 의 두 규칙 ⊥I(FalseInt)와 ⊥C(FalseCl)이다(propositional-rules.tex:16–109). derivations.tex:15–21 은 도출이 이 규칙들로 '귀납적으로 생성된다'고 적는다. 이 항목은 나무 대신 증명론 부분의 N2 꼴(rules-N2.tex 의 표, 판단 = 맥락과 논리식의 순차)을 택하고, 도출 가능한 판단 전체를 closure-under-operations 의 닫힘으로 정의했다. N2 의 맥락은 이름표 붙은 논리식 x : A 의 집합이고(sequents.tex:24–30, rules-N2.tex:104–105), 규칙 →I, ¬I, ∨E, ⊥C 의 전제는 'x : A, Γ' 꼴로 버릴 가정을 따로 적는다(rules-N2.tex:11–13, 51–55, 60–62, 97–99). 이 항목은 맥락을 이름표 없는 논리식의 유한집합으로 두고, 버리는 가정을 차집합 '− {A}' 로 빼므로 맥락에 든 A 는 모두 빠진다. 버릴 가정이 맥락에 없어도 규칙을 쓸 수 있다는 것(이 항목의 진술의 '버리는 가정' 문단)은 sequents.tex:40–45 와 propositional-rules.tex:115–118 이 허락하는 것과 같고, provability-propositional.tex:128–129 도 →I 가 가정 A 를 버려도 되고 버리지 않아도 된다고 적는다. 공리 ({A}, A) 는 N2 의 공리 x : A ⊢ A(sequents.tex:32–34)이다. 출처의 ∧E 와 ∨I 는 각각 두 꼴이 있고(rules-N2.tex:28–48), 이 항목도 두 꼴을 둔다. 도출을 판단의 형성열(목록)로 정한 것, 맥락을 유한집합으로 정한 것, (1)–(5)는 이 항목이 정했다. 예시 '조건문 도입을 두 번'의 둘째 줄은 derivations.tex:98–107 의 예(버릴 가정 없이 →I 를 쓰는 것)와 같은 발상이고, 셋째 줄의 정리 (p₁ → (p₂ → p₁)) 는 출처의 공리 체계의 공리 꼴 A → (B → A)(content/first-order-logic/axiomatic-deduction/axioms-rules-propositional.tex:25)와 같은 꼴이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(출처의 인용 오류와 규칙 열 가지의 귀납 대조, 경계 경우). 독립 검토를 거치지 않았다."
updated: 2026-12-16
---

:::statement
명제 논리의 기호, 논리식, 논리식 전체의 집합 $\mathrm{Frm}$과 보통 표기는 [[propositional-formula|명제 논리식]]의 것이고, $\bot$은 원자 논리식 $\langle \bot \rangle$이다. 기호열과 $\langle \dots \rangle$은 [[string-of-symbols|기호열]]의 것이다. 규칙, 닫힘 $\operatorname{Clo}_R$, 형성열은 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 것이다. 유한집합은 [[finite-set]]의 뜻이다. 아래에서 $A$, $B$, $C$는 논리식이고, $\Gamma$, $\Delta$, $\Theta$는 $\mathrm{Frm}$의 유한 부분집합이다.

**판단.** $\mathrm{Frm}$의 유한 부분집합 $\Gamma$와 논리식 $A$의 순서쌍 $(\Gamma, A)$를 **판단**(judgment)이라 하고, $\Gamma$를 그 판단의 **맥락**(context)이라 한다. 판단 전체의 집합을
$$
\begin{aligned}
\mathrm{Jdg} = \{&(\Gamma, A) \in \mathscr{P}(\mathrm{Frm}) \times \mathrm{Frm} : \\
&\Gamma \text{가 유한집합}\}
\end{aligned}
$$
로 쓴다.

**공리.** 맥락이 $\{A\}$이고 논리식이 $A$인 판단 $(\{A\}, A)$를 **공리**(axiom)라 하고, 공리 전체의 집합을 $\mathrm{Ax}$로 쓴다.

**규칙.** $\mathrm{Jdg}$ 위의 규칙, 곧 $\mathrm{Jdg}^* \times \mathrm{Jdg}$의 원소 가운데 아래 열 가지 꼴 중 하나인 것 전체의 집합을 $R_{\mathrm{ND}}$로 쓴다. "$J_1, \dots, J_k$에서 $J$"는 규칙 $(\langle J_1, \dots, J_k \rangle, J)$를 뜻하고, $J_1, \dots, J_k$를 그 규칙의 전제, $J$를 결론이라 한다.

- ($\land\mathrm{I}$, 논리곱 도입) $(\Gamma, A)$와 $(\Delta, B)$에서 $(\Gamma \cup \Delta, (A \land B))$.
- ($\land\mathrm{E}$, 논리곱 제거) $(\Gamma, (A \land B))$에서 $(\Gamma, A)$. 또 $(\Gamma, (A \land B))$에서 $(\Gamma, B)$.
- ($\lor\mathrm{I}$, 논리합 도입) $(\Gamma, A)$에서 $(\Gamma, (A \lor B))$. 또 $(\Gamma, B)$에서 $(\Gamma, (A \lor B))$.
- ($\lor\mathrm{E}$, 논리합 제거) $(\Gamma, (A \lor B))$, $(\Delta, C)$, $(\Theta, C)$에서 $(\Gamma \cup (\Delta - \{A\}) \cup (\Theta - \{B\}), C)$.
- (${\to}\mathrm{I}$, 조건문 도입) $(\Gamma, B)$에서 $(\Gamma - \{A\}, (A \to B))$.
- (${\to}\mathrm{E}$, 조건문 제거) $(\Gamma, (A \to B))$와 $(\Delta, A)$에서 $(\Gamma \cup \Delta, B)$.
- ($\neg\mathrm{I}$, 부정 도입) $(\Gamma, \bot)$에서 $(\Gamma - \{A\}, \neg A)$.
- ($\neg\mathrm{E}$, 부정 제거) $(\Gamma, \neg A)$와 $(\Delta, A)$에서 $(\Gamma \cup \Delta, \bot)$.
- ($\bot\mathrm{I}$, 거짓 상수 규칙) $(\Gamma, \bot)$에서 $(\Gamma, A)$.
- ($\bot\mathrm{C}$, 고전 귀류 규칙) $(\Gamma, \bot)$에서 $(\Gamma - \{\neg A\}, A)$.

여기서 $\Gamma$, $\Delta$, $\Theta$는 $\mathrm{Frm}$의 아무 유한 부분집합, $A$, $B$, $C$는 아무 논리식이다. ${\to}\mathrm{I}$와 $\neg\mathrm{I}$의 $A$, $\bot\mathrm{C}$의 $\neg A$, $\lor\mathrm{E}$의 $A$와 $B$를 그 규칙이 **버리는 가정**(discharged assumption)이라 한다. 버리는 가정이 전제의 맥락에 없어도 규칙의 꼴에 맞으며, 그때 차집합을 취한 맥락은 원래 맥락과 같다.

**자연연역.** 규칙의 집합 $R_{\mathrm{ND}}$에 대한 $\mathrm{Ax}$의 닫힘
$$\mathrm{Der} = \operatorname{Clo}_{R_{\mathrm{ND}}}(\mathrm{Ax}) \subseteq \mathrm{Jdg}$$
를 **명제 논리의 자연연역**(natural deduction)이라 하고, 그 원소를 **도출되는 판단**(derivable judgment)이라 한다.

**도출.** $(R_{\mathrm{ND}}, \mathrm{Ax})$-형성열을 **도출**(derivation)이라 하고, 판단 $J$의 $(R_{\mathrm{ND}}, \mathrm{Ax})$-형성열을 **$J$의 도출**이라 한다. 곧 도출은 판단의 목록으로서 각 항이 공리이거나, 앞의 항들 가운데서 전제를 모두 찾을 수 있는 규칙의 결론인 것이다.

다음이 성립한다. 아래에서 $J$는 판단이다.

1. (규칙의 결론도 판단이다) $\mathrm{Ax} \subseteq \mathrm{Jdg}$이다. $\Gamma$, $\Delta$, $\Theta$가 $\mathrm{Frm}$의 유한 부분집합이면 위 열 가지 꼴의 결론의 맥락 $\Gamma \cup \Delta$, $\Gamma \cup (\Delta - \{A\}) \cup (\Theta - \{B\})$, $\Gamma - \{A\}$, $\Gamma - \{\neg A\}$도 유한집합이어서, 위의 각 꼴은 $R_{\mathrm{ND}}$의 원소이다.
2. (닫혀 있다) 공리는 모두 $\mathrm{Der}$의 원소이다. $R_{\mathrm{ND}}$의 규칙의 전제가 모두 $\mathrm{Der}$의 원소이면 그 결론도 $\mathrm{Der}$의 원소이다.
3. ($\mathrm{Der}$에 대한 귀납) $P$가 판단에 관한 성질이고 다음 두 조건이 성립하면 $\mathrm{Der}$의 모든 원소가 $P$를 가진다.
   - (a) 모든 공리가 $P$를 가진다.
   - (b) $R_{\mathrm{ND}}$의 규칙의 전제가 모두 $\mathrm{Der}$의 원소이고 $P$를 가지면 그 결론이 $P$를 가진다.
4. (거꾸로 읽기) $\mathrm{Der}$의 원소는 공리이거나, 전제가 모두 $\mathrm{Der}$의 원소인 $R_{\mathrm{ND}}$의 규칙의 결론이다.
5. (도출) $J \in \mathrm{Der}$인 것은 정확히 $J$의 도출이 있을 때이다. 도출에 나오는 판단은 모두 $\mathrm{Der}$의 원소이다.
6. (맥락은 유한하다) $(\Gamma', A) \in \mathrm{Der}$이면 $\Gamma'$은 $\mathrm{Frm}$의 유한 부분집합이다.
:::

:::english
For a finite set $\Gamma$ of propositional formulas and a formula $A$, the pair $(\Gamma, A)$ is a **judgment** with **context** $\Gamma$; $\mathrm{Jdg}$ is the set of all judgments, and the **axioms** are the judgments $(\{A\}, A)$, forming the set $\mathrm{Ax}$. The set $R_{\mathrm{ND}}$ of rules on $\mathrm{Jdg}$ consists of the following, for arbitrary finite $\Gamma, \Delta, \Theta \subseteq \mathrm{Frm}$ and formulas $A, B, C$ (premises before "to", conclusion after):

- ($\land\mathrm{I}$) $(\Gamma, A)$, $(\Delta, B)$ to $(\Gamma \cup \Delta, (A \land B))$.
- ($\land\mathrm{E}$) $(\Gamma, (A \land B))$ to $(\Gamma, A)$; and $(\Gamma, (A \land B))$ to $(\Gamma, B)$.
- ($\lor\mathrm{I}$) $(\Gamma, A)$ to $(\Gamma, (A \lor B))$; and $(\Gamma, B)$ to $(\Gamma, (A \lor B))$.
- ($\lor\mathrm{E}$) $(\Gamma, (A \lor B))$, $(\Delta, C)$, $(\Theta, C)$ to $(\Gamma \cup (\Delta - \{A\}) \cup (\Theta - \{B\}), C)$.
- (${\to}\mathrm{I}$) $(\Gamma, B)$ to $(\Gamma - \{A\}, (A \to B))$.
- (${\to}\mathrm{E}$) $(\Gamma, (A \to B))$, $(\Delta, A)$ to $(\Gamma \cup \Delta, B)$.
- ($\neg\mathrm{I}$) $(\Gamma, \bot)$ to $(\Gamma - \{A\}, \neg A)$.
- ($\neg\mathrm{E}$) $(\Gamma, \neg A)$, $(\Delta, A)$ to $(\Gamma \cup \Delta, \bot)$.
- ($\bot\mathrm{I}$) $(\Gamma, \bot)$ to $(\Gamma, A)$.
- ($\bot\mathrm{C}$) $(\Gamma, \bot)$ to $(\Gamma - \{\neg A\}, A)$.

The removed formulas are the **discharged assumptions**; a rule may be applied even if they are absent from the premise context, in which case the context is unchanged. **Natural deduction** for propositional logic is the closure $\mathrm{Der} = \operatorname{Clo}_{R_{\mathrm{ND}}}(\mathrm{Ax}) \subseteq \mathrm{Jdg}$; its elements are the **derivable judgments**. A **derivation** is an $(R_{\mathrm{ND}}, \mathrm{Ax})$-formation sequence, and a derivation of $J$ is one ending in $J$. Then:

1. $\mathrm{Ax} \subseteq \mathrm{Jdg}$; for finite $\Gamma, \Delta, \Theta$ the contexts of the conclusions above are finite, so each listed pair belongs to $R_{\mathrm{ND}}$.
2. Every axiom lies in $\mathrm{Der}$, and if all premises of a rule in $R_{\mathrm{ND}}$ lie in $\mathrm{Der}$, so does its conclusion.
3. (Induction on $\mathrm{Der}$) If a property $P$ of judgments holds for every axiom, and holds for the conclusion of each rule whose premises all lie in $\mathrm{Der}$ and have $P$, then every element of $\mathrm{Der}$ has $P$.
4. Every element of $\mathrm{Der}$ is an axiom or the conclusion of a rule all of whose premises lie in $\mathrm{Der}$.
5. $J \in \mathrm{Der}$ if and only if $J$ has a derivation; every judgment occurring in a derivation lies in $\mathrm{Der}$.
6. If $(\Gamma', A) \in \mathrm{Der}$, then $\Gamma'$ is a finite subset of $\mathrm{Frm}$.
:::

## 직관

수학의 증명을 공책에 적을 때, 줄마다 옆 칸에 "이 줄이 기대고 있는 가정"을 적어 둔다고 생각해 봅시다. 판단 $(\Gamma, A)$는 그런 한 줄입니다. $A$가 그 줄에 적힌 논리식이고, $\Gamma$가 옆 칸의 가정 목록입니다. 공리 $(\{A\}, A)$는 "A를 가정한다"는 줄이고, 그 줄은 가정 $A$ 하나에 기댑니다.

규칙은 앞 줄들에서 새 줄을 쓰는 방법입니다. 대부분의 규칙은 전제들의 가정 목록을 합쳐 새 줄의 목록으로 삼습니다. 조건문 도입은 [[direct-proof|직접 증명]]의 마지막 걸음입니다. "$A$를 가정하고 $B$를 얻었으니 $A \to B$이다"라고 쓰는 순간 $A$는 더 이상 가정이 아니므로 옆 칸에서 지웁니다. 부정 도입은 "$A$를 가정하면 거짓에 이르므로 $\neg A$", 고전 귀류 규칙은 [[proof-by-contradiction|귀류법]]처럼 "$\neg A$를 가정하면 거짓에 이르므로 $A$"입니다. 논리합 제거는 경우를 나누는 증명입니다. $A$인 경우와 $B$인 경우에 각각 $C$를 얻으면 $A \lor B$에서 $C$를 얻고, 두 경우의 가정 $A$, $B$는 지웁니다.

비유가 맞아떨어지는 곳은 맥락입니다. 옆 칸의 목록이 맥락 $\Gamma$이고, "지운다"가 차집합 $- \{A\}$입니다. 공책에 줄을 유한 개만 쓰듯 맥락도 유한집합입니다. 비유와 다른 점도 있습니다. 공책에서는 같은 가정을 두 번 적을 수 있지만 맥락은 집합이어서 $A$를 지우면 $A$가 모두 빠집니다.

(5)는 위에서 내려다본 정의(공리를 포함하고 규칙에 대해 닫힌 가장 작은 집합)와 아래에서 쌓아 올린 그림(도출이라는 목록)이 같은 판단을 준다는 것입니다. 구체적인 판단이 도출된다는 것을 보일 때는 도출을 적고, 도출되는 판단 모두에 대한 성질을 증명할 때는 (3)의 귀납을 씁니다.

## 성질의 증명

:::proof
아래에서 닫힘의 번호는 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 번호이다.

**(1)** 논리식 $A$에 대해 함수 $\{(1, A)\}$는 $\{1, \dots, 1\} = \{1\}$에서 $\{A\}$로의 전단사이므로 [[finite-set]]의 정의에 의해 $\{A\}$는 원소를 $1$개 갖는 유한집합이고, $\{A\} \subseteq \mathrm{Frm}$이므로 $(\{A\}, A) \in \mathrm{Jdg}$이다. $\Gamma$, $\Delta$, $\Theta$가 유한집합이면 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)에 의해 $\Gamma \cup \Delta$가 유한집합이다. $\Gamma - \{A\}$, $\Gamma - \{\neg A\}$, $\Delta - \{A\}$, $\Theta - \{B\}$는 각각 유한집합 $\Gamma$, $\Delta$, $\Theta$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 유한집합이고, 서로소인 합집합의 원소의 개수의 (3)을 $\Gamma$와 $\Delta - \{A\}$에, 다시 그 합집합과 $\Theta - \{B\}$에 써서 $\Gamma \cup (\Delta - \{A\}) \cup (\Theta - \{B\})$도 유한집합이다. 이 맥락들은 모두 $\mathrm{Frm}$의 부분집합이고([[set-operations|합집합, 교집합, 차집합]]), 각 꼴의 결론의 논리식 $(A \land B)$, $(A \lor B)$, $(A \to B)$, $\neg A$, $\bot$, $A$, $B$, $C$는 [[propositional-formula|명제 논리식]]의 (1)에 의해 논리식이다. 따라서 결론이 $\mathrm{Jdg}$의 원소이다. 전제들도 가정에 의해 $\mathrm{Jdg}$의 원소이므로 전제를 늘어놓은 기호열은 $\mathrm{Jdg}^*$의 원소이고, 각 꼴은 $\mathrm{Jdg}^* \times \mathrm{Jdg}$의 원소로서 $R_{\mathrm{ND}}$의 정의에 맞는다.

**(2)** 닫힘의 (1)에 의해 $\mathrm{Ax} \subseteq \mathrm{Der}$이고, 닫힘의 (2)에 의해 $\mathrm{Der}$는 $R_{\mathrm{ND}}$에 대해 닫혀 있다. 규칙 $(s, J)$의 전제가 모두 $\mathrm{Der}$의 원소라는 것은 $s \in \mathrm{Der}^*$라는 것이므로([[string-of-symbols|기호열]]의 (9)) $J \in \mathrm{Der}$이다.

**(3)** $P$를 갖는 판단 전체의 집합을 $T$라 하자. (a)에 의해 $\mathrm{Ax} \subseteq T$이다. $(s, J) \in R_{\mathrm{ND}}$이고 $s \in (\mathrm{Der} \cap T)^*$이면 $s$의 전제가 모두 $\mathrm{Der}$의 원소이고 $P$를 가지므로 (b)에 의해 $J \in T$이다. 닫힘의 (4)에 의해 $\mathrm{Der} \subseteq T$이다.

**(4)** 닫힘의 (5)에 의해 $\mathrm{Der}$의 원소는 $\mathrm{Ax}$의 원소이거나 $(s, J) \in R_{\mathrm{ND}}$이고 $s \in \mathrm{Der}^*$인 $J$이다.

**(5)** 닫힘의 (9)의 (v)와 (iv)를 $X = \mathrm{Jdg}$, $R = R_{\mathrm{ND}}$, $B = \mathrm{Ax}$에 쓴 것이다.

**(6)** 닫힘의 (1)에 의해 $\mathrm{Der} \subseteq \mathrm{Jdg}$이고, $\mathrm{Jdg}$의 원소의 맥락은 정의에 의해 $\mathrm{Frm}$의 유한 부분집합이다.
:::

## 예시와 반례

예시의 도출은 줄마다 번호를 붙여 목록으로 적고, 괄호 안에 그 줄이 공리인지 어느 줄에 어느 규칙을 쓴 것인지 적습니다. (1)에 의해 각 줄의 규칙은 $R_{\mathrm{ND}}$의 원소입니다.

:::example[조건문 도입을 두 번]
다음 세 판단의 목록은 도출입니다.

1. $(\{p_1\}, p_1)$ (공리)
2. $(\{p_1\}, (p_2 \to p_1))$ (1에 ${\to}\mathrm{I}$, 버리는 가정 $p_2$)
3. $(\emptyset, (p_1 \to (p_2 \to p_1)))$ (2에 ${\to}\mathrm{I}$, 버리는 가정 $p_1$)

둘째 줄에서 $p_2 = (1, 2)$와 $p_1 = (1, 1)$은 다른 기호이므로 길이 $1$인 기호열 $\langle p_2 \rangle$와 $\langle p_1 \rangle$은 다르고([[string-of-symbols|기호열]]의 (2)), $\{p_1\} - \{p_2\} = \{p_1\}$입니다. 버리는 가정이 맥락에 없으므로 맥락이 그대로입니다. 셋째 줄에서 $\{p_1\} - \{p_1\} = \emptyset$입니다. (5)에 의해 $(\emptyset, (p_1 \to (p_2 \to p_1)))$은 도출되는 판단입니다.
:::

:::example[논리합의 순서 바꾸기]
다음 여섯 판단의 목록은 도출입니다.

1. $(\{p_1\}, p_1)$ (공리)
2. $(\{p_1\}, (p_2 \lor p_1))$ (1에 $\lor\mathrm{I}$의 둘째 꼴)
3. $(\{p_2\}, p_2)$ (공리)
4. $(\{p_2\}, (p_2 \lor p_1))$ (3에 $\lor\mathrm{I}$의 첫째 꼴)
5. $(\{(p_1 \lor p_2)\}, (p_1 \lor p_2))$ (공리)
6. $(\{(p_1 \lor p_2)\}, (p_2 \lor p_1))$ (5, 2, 4에 $\lor\mathrm{E}$)

여섯째 줄의 맥락은 $\{(p_1 \lor p_2)\} \cup (\{p_1\} - \{p_1\}) \cup (\{p_2\} - \{p_2\}) = \{(p_1 \lor p_2)\}$입니다. 논리합 제거는 두 경우의 결론이 같은 논리식 $(p_2 \lor p_1)$이어야 쓸 수 있으므로, 둘째 줄과 넷째 줄에서 $\lor\mathrm{I}$의 서로 다른 꼴로 같은 논리식을 만들었습니다.
:::

:::example[맥락에 가정 하나 더하기]
$(\Gamma, A) \in \mathrm{Der}$이고 $B$가 논리식이면 $(\Gamma \cup \{B\}, A) \in \mathrm{Der}$입니다. $(\{B\}, B)$는 공리이므로 (2)에 의해 $\mathrm{Der}$의 원소이고, 두 판단에 $\land\mathrm{I}$를 쓰면 (2)에 의해 $(\Gamma \cup \{B\}, (A \land B)) \in \mathrm{Der}$이며, 여기에 $\land\mathrm{E}$의 첫째 꼴을 쓰면 다시 (2)에 의해 $(\Gamma \cup \{B\}, A) \in \mathrm{Der}$입니다. 규칙의 목록에 "맥락을 늘리는 규칙"은 없지만, 이렇게 두 규칙을 거쳐 같은 일을 할 수 있습니다.
:::

:::counterexample[공리이면서 규칙의 결론인 판단]
판단 $(\{p_1\}, p_1)$은 공리입니다. 한편 공리 $(\{p_1\}, p_1)$ 두 개에 $\land\mathrm{I}$를 쓰면 $\{p_1\} \cup \{p_1\} = \{p_1\}$이므로 $(\{p_1\}, (p_1 \land p_1))$을 얻고, 여기에 $\land\mathrm{E}$를 쓰면 다시 $(\{p_1\}, p_1)$을 얻습니다. 그래서 규칙
$$
\bigl(\langle (\{p_1\}, (p_1 \land p_1)) \rangle,\ (\{p_1\}, p_1)\bigr)
$$
은 전제가 $\mathrm{Der}$의 원소인 $R_{\mathrm{ND}}$의 규칙이고 그 결론은 공리입니다. 같은 판단이 공리로도, 규칙의 결론으로도 얻어지므로 도출되는 판단이 "어떻게 얻어졌는지"는 하나로 정해지지 않습니다. 그래서 이 항목은 $\mathrm{Der}$ 위의 함수를 마지막 규칙에 따라 정하는 재귀를 쓰지 않고, $\mathrm{Der}$의 원소에 관한 성질은 (3)의 귀납으로 보입니다.
:::

## 확인 질문

:::check[길이가 $1$인 도출은 어떤 판단의 도출인가?]
공리의 도출뿐입니다. $R_{\mathrm{ND}}$의 열 가지 꼴은 모두 전제가 하나 이상이므로, 도출의 첫째 항이 규칙의 결론이려면 그 전제가 첫째 항 앞의 빈 기호열에 나와야 하는데 빈 기호열에는 아무것도 나오지 않습니다([[string-of-symbols|기호열]]의 (6)). 따라서 첫째 항은 공리이고, 거꾸로 공리 $J$ 하나로 된 $\langle J \rangle$은 도출입니다.
:::

:::check[$(\{p_1\}, p_1)$에 $\bot\mathrm{I}$를 쓸 수 있는가?]
쓸 수 없습니다. $\bot\mathrm{I}$의 전제는 논리식이 $\bot$인 판단 $(\Gamma, \bot)$인데, $p_1 = (1, 1)$과 $\bot = (0, 0)$은 다른 기호이므로 길이 $1$인 기호열 $\langle p_1 \rangle$과 $\langle \bot \rangle$은 다릅니다. 같은 까닭으로 $\neg\mathrm{I}$와 $\bot\mathrm{C}$도 이 판단에 쓸 수 없습니다.
:::

:::check[판단 $(\{p_1, \neg p_1\}, \bot)$에 $\neg\mathrm{I}$를 쓰면 무엇을 얻는가?]
버리는 가정 $A$를 고르는 데 따라 $(\{p_1, \neg p_1\} - \{A\}, \neg A)$를 얻습니다. $A = p_1$이면 $(\{\neg p_1\}, \neg p_1)$, $A = \neg p_1$이면 $(\{p_1\}, \neg \neg p_1)$이고, 맥락에 없는 $A$(예: $p_2$)이면 $(\{p_1, \neg p_1\}, \neg p_2)$입니다. 이 판단 자체는 공리 $(\{\neg p_1\}, \neg p_1)$과 $(\{p_1\}, p_1)$에 $\neg\mathrm{E}$를 써서 얻으므로 도출되는 판단이고, 따라서 얻은 판단들도 (2)에 의해 도출되는 판단입니다.
:::

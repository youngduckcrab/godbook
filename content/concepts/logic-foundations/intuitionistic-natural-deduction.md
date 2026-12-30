---
title: 직관주의 자연연역
title_en: Intuitionistic Natural Deduction
aliases: [직관주의 명제 논리, 직관주의 논리, 직관 논리, NJ, intuitionistic propositional logic, intuitionistic logic, intuitionistic derivability]
kind: definition
field: logic-foundations
msc: ["03B20", "03F03"]
level: undergrad
summary: "명제 논리의 자연연역에서 고전 귀류 규칙을 빼고 나머지 아홉 꼴의 규칙만 쓰는 것이 직관주의 자연연역이다. 직관주의로 도출되면 고전 논리에서도 도출된다는 것, 도출 가능성의 구조적 성질과 연역 정리가 그대로 성립한다는 것, 명제 변수 자리에 논리식을 넣어도 도출이 유지된다는 것을 증명한다."
requires: [natural-deduction-propositional, derivability-and-consistency, structural-properties-of-derivability, closure-under-operations, propositional-formula, uniform-substitution, soundness-of-propositional-natural-deduction, satisfiable-implies-consistent-propositional, tautology-and-satisfiable-formula, truth-assignment, finite-set, adding-or-removing-an-element, subset-of-finite-set, number-of-elements-is-unique, set-operations, mathematical-induction]
sources:
  - ref: open-logic-project-text
    loc: "Natural Deduction 절(intuitionistic logic), 첫 문단과 규칙들, content/intuitionistic-logic/introduction/natural-deduction.tex:13–163; 같은 절의 명제와 그 증명(직관주의로 도출되면 고전 논리에서도 도출된다), 같은 파일:236–246"
    checked: original
    note: "출처는 첫 문장에서 고전 귀류 규칙이 없는 자연연역을 직관주의 논리의 표준적인 도출 체계라고 적고, 도출을 나무로 둔다. 이 항목은 판단의 집합을 규칙으로 닫는 꼴로 적었다. 출처는 부정을 A → ⊥ 의 줄임말로 보고 부정의 규칙은 꼭 필요하지 않다고 적은 뒤 두 규칙의 꼴을 보이지만(natural-deduction.tex:144–163), 이 항목은 부정이 따로 있는 연결사이므로 두 규칙을 규칙으로 둔다. (1)은 출처의 236–246행의 명제이고, 출처의 까닭(직관주의의 규칙은 모두 고전 자연연역의 규칙이다)과 같다."
  - ref: selinger-lambda-calculus
    loc: "6.3절 Propositional intuitionistic logic, p.56–58(∧, →, ⊤ 의 규칙); 6.10절 Disjunction and sum types, p.66(∨, ⊥ 의 규칙); 6.11절 Classical logic vs. intuitionistic logic, p.68–69(고전 논리와 다른 점)"
    checked: original
    note: "출처는 가정마다 이름을 붙이고, ⊤ 를 따로 있는 논리식으로 두며, 부정을 A → ⊥ 의 줄임말로 쓴다. 이 항목의 맥락은 이름 없는 논리식의 유한집합이고 ⊤ 는 ¬⊥ 의 줄임말이다. 출처는 6.11절에서 고전 논리와 다른 점이 귀류법의 규칙이 없고 A ∨ ¬A 를 공리로 두지 않는 것이라고 적는다."
  - ref: cslib-lean
    loc: "Cslib/Logics/Propositional/NaturalDeduction/Basic.lean:93–119, Derivation; 210–245, 약화; 305–312, 자르기; 370–392, 대입"
    checked: original
    note: "출처의 도출은 논리식의 유한집합과 논리식에 대한 귀납적 유형이고 직관주의의 규칙만 두며, 고전 논리는 공리를 더해 얻는다. 부정은 A → ⊥ 의 줄임말이다. 약화, 자르기, 원자 논리식에 논리식을 넣는 대입을 도출에 대해 증명하는 것이 이 항목의 (3)과 (7)에 해당한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 직관의 까닭에 빠진 경우, 출처의 줄 번호를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
논리식, $\mathrm{Frm}$, $\bot$과 보통 표기는 [[propositional-formula|명제 논리식]]의 것이고, 판단, 맥락, $\mathrm{Jdg}$, 공리의 집합 $\mathrm{Ax}$, 규칙의 이름, $R_{\mathrm{ND}}$, $\mathrm{Der}$는 [[natural-deduction-propositional|명제 논리의 자연연역]]의 것이다. 닫힘 $\operatorname{Clo}_R$는 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 것이고, $\vdash$는 [[derivability-and-consistency|도출 가능성, 정리, 무모순]]의 것이며, 대입 $\sigma$와 $\operatorname{sub}_\sigma$는 [[uniform-substitution|균일 대입과 대입 보조정리]]의 것이다. 아래에서 $A$, $B$, $C$는 논리식이고 $\Gamma$, $\Delta$, $\Theta$는 $\mathrm{Frm}$의 부분집합(유한집합이 아니어도 된다)이다.

**직관주의 자연연역.** $\mathrm{Jdg}$ 위의 규칙 가운데 $\land\mathrm{I}$, $\land\mathrm{E}$, $\lor\mathrm{I}$, $\lor\mathrm{E}$, ${\to}\mathrm{I}$, ${\to}\mathrm{E}$, $\neg\mathrm{I}$, $\neg\mathrm{E}$, $\bot\mathrm{I}$의 아홉 꼴 중 하나인 것 전체의 집합을 $R_{\mathrm{NJ}}$로 쓴다. 고전 귀류 규칙 $\bot\mathrm{C}$의 꼴은 이 목록에 없다. $R_{\mathrm{NJ}}$에 대한 $\mathrm{Ax}$의 닫힘
$$\mathrm{Der}_{\mathrm i} = \operatorname{Clo}_{R_{\mathrm{NJ}}}(\mathrm{Ax}) \subseteq \mathrm{Jdg}$$
를 **직관주의 자연연역**(intuitionistic natural deduction)이라 한다.

**직관주의로 도출된다.** $\Gamma$의 유한 부분집합 $\Gamma_0$으로서 $(\Gamma_0, A) \in \mathrm{Der}_{\mathrm i}$인 것이 있을 때 $A$가 $\Gamma$에서 **직관주의로 도출된다**(intuitionistically derivable)고 하고 $\Gamma \vdash_{\mathrm i} A$로 쓴다. 그런 $\Gamma_0$이 없으면 $\Gamma \nvdash_{\mathrm i} A$로 쓴다. $\emptyset \vdash_{\mathrm i} A$를 $\vdash_{\mathrm i} A$로, $k \ge 1$일 때 $\{A_1, \dots, A_k\} \vdash_{\mathrm i} B$를 $A_1, \dots, A_k \vdash_{\mathrm i} B$로도 쓴다. 이와 견줄 때 $\Gamma \vdash A$를 "고전 논리에서 도출된다"고 말한다.

다음이 성립한다.

1. (고전 논리와의 관계) $R_{\mathrm{NJ}} \subseteq R_{\mathrm{ND}}$이고 $\mathrm{Der}_{\mathrm i} \subseteq \mathrm{Der}$이다. 따라서 $\Gamma \vdash_{\mathrm i} A$이면 $\Gamma \vdash A$이다.
2. ($\mathrm{Der}_{\mathrm i}$의 원소)
   - (i) 공리는 모두 $\mathrm{Der}_{\mathrm i}$의 원소이고, 아홉 꼴 가운데 하나인 규칙의 전제가 모두 $\mathrm{Der}_{\mathrm i}$의 원소이면 그 결론도 $\mathrm{Der}_{\mathrm i}$의 원소이다.
   - (ii) (귀납) $P$가 판단에 관한 성질이고, 모든 공리가 $P$를 가지며, 아홉 꼴 가운데 하나인 규칙의 전제가 모두 $\mathrm{Der}_{\mathrm i}$의 원소이고 $P$를 가질 때마다 그 결론이 $P$를 가지면, $\mathrm{Der}_{\mathrm i}$의 모든 원소가 $P$를 가진다.
   - (iii) $(\Gamma_0, A) \in \mathrm{Der}_{\mathrm i}$이면 $\Gamma_0$은 유한집합이고 $\Gamma_0 \vdash_{\mathrm i} A$이다. $\vdash_{\mathrm i} A$인 것은 정확히 $(\emptyset, A) \in \mathrm{Der}_{\mathrm i}$일 때이다.
3. (구조적 성질)
   - (i) (반사) $A \in \Gamma$이면 $\Gamma \vdash_{\mathrm i} A$이다.
   - (ii) (단조) $\Gamma \subseteq \Delta$이고 $\Gamma \vdash_{\mathrm i} A$이면 $\Delta \vdash_{\mathrm i} A$이다.
   - (iii) (추이) $\Gamma \vdash_{\mathrm i} A$이고 $\Delta \cup \{A\} \vdash_{\mathrm i} B$이면 $\Gamma \cup \Delta \vdash_{\mathrm i} B$이다. 특히 $\Gamma \vdash_{\mathrm i} A$이고 $\Gamma \cup \{A\} \vdash_{\mathrm i} B$이면 $\Gamma \vdash_{\mathrm i} B$이다.
   - (iv) (여러 가정의 추이) $\Delta$의 모든 원소 $D$에서 $\Gamma \vdash_{\mathrm i} D$이고 $\Delta \vdash_{\mathrm i} B$이면 $\Gamma \vdash_{\mathrm i} B$이다.
   - (v) (유한성) $\Gamma \vdash_{\mathrm i} A$인 것은 정확히 $\Gamma$의 어떤 유한 부분집합 $\Gamma_0$에서 $\Gamma_0 \vdash_{\mathrm i} A$일 때이다.
4. (규칙의 $\vdash_{\mathrm i}$ 판)
   - (i) ($\land$) $\Gamma \vdash_{\mathrm i} A$이고 $\Delta \vdash_{\mathrm i} B$이면 $\Gamma \cup \Delta \vdash_{\mathrm i} (A \land B)$이다. $\Gamma \vdash_{\mathrm i} (A \land B)$이면 $\Gamma \vdash_{\mathrm i} A$이고 $\Gamma \vdash_{\mathrm i} B$이다.
   - (ii) ($\lor$) $\Gamma \vdash_{\mathrm i} A$이거나 $\Gamma \vdash_{\mathrm i} B$이면 $\Gamma \vdash_{\mathrm i} (A \lor B)$이다. $\Gamma \vdash_{\mathrm i} (A \lor B)$, $\Delta \cup \{A\} \vdash_{\mathrm i} C$, $\Theta \cup \{B\} \vdash_{\mathrm i} C$이면 $\Gamma \cup \Delta \cup \Theta \vdash_{\mathrm i} C$이다.
   - (iii) ($\to$) $\Gamma \cup \{A\} \vdash_{\mathrm i} B$이면 $\Gamma \vdash_{\mathrm i} (A \to B)$이다. $\Gamma \vdash_{\mathrm i} (A \to B)$이고 $\Delta \vdash_{\mathrm i} A$이면 $\Gamma \cup \Delta \vdash_{\mathrm i} B$이다.
   - (iv) ($\neg$) $\Gamma \cup \{A\} \vdash_{\mathrm i} \bot$이면 $\Gamma \vdash_{\mathrm i} \neg A$이다. $\Gamma \vdash_{\mathrm i} \neg A$이고 $\Delta \vdash_{\mathrm i} A$이면 $\Gamma \cup \Delta \vdash_{\mathrm i} \bot$이다.
   - (v) ($\bot$) $\Gamma \vdash_{\mathrm i} \bot$이면 $\Gamma \vdash_{\mathrm i} A$이다.
5. (연역 정리) $\Gamma \cup \{A\} \vdash_{\mathrm i} B$인 것은 정확히 $\Gamma \vdash_{\mathrm i} (A \to B)$일 때이다.
6. (도출되지 않는 것) $\nvdash_{\mathrm i} \bot$이고, 모든 $n \in \mathbb{N}$에서 $\nvdash_{\mathrm i} p_n$이다.
7. (대입) $\sigma : \mathrm{PVar} \to \mathrm{Frm}$이 대입이고 $\Gamma \vdash_{\mathrm i} A$이면 $\{\operatorname{sub}_\sigma(C) : C \in \Gamma\} \vdash_{\mathrm i} \operatorname{sub}_\sigma(A)$이다.
:::

:::english
Let $A$, $B$, $C$ be propositional formulas and let $\Gamma, \Delta, \Theta \subseteq \mathrm{Frm}$ (not necessarily finite).

**Intuitionistic natural deduction.** Let $R_{\mathrm{NJ}}$ be the set of all rules on $\mathrm{Jdg}$ that have one of the nine forms $\land\mathrm{I}$, $\land\mathrm{E}$, $\lor\mathrm{I}$, $\lor\mathrm{E}$, ${\to}\mathrm{I}$, ${\to}\mathrm{E}$, $\neg\mathrm{I}$, $\neg\mathrm{E}$, $\bot\mathrm{I}$. The form $\bot\mathrm{C}$ of classical reductio is not on this list. The closure
$$\mathrm{Der}_{\mathrm i} = \operatorname{Clo}_{R_{\mathrm{NJ}}}(\mathrm{Ax}) \subseteq \mathrm{Jdg}$$
of $\mathrm{Ax}$ under $R_{\mathrm{NJ}}$ is called **intuitionistic natural deduction**.

**Intuitionistic derivability.** We say that $A$ is **intuitionistically derivable** from $\Gamma$, and write $\Gamma \vdash_{\mathrm i} A$, if $(\Gamma_0, A) \in \mathrm{Der}_{\mathrm i}$ for some finite $\Gamma_0 \subseteq \Gamma$; otherwise we write $\Gamma \nvdash_{\mathrm i} A$. We also write $\vdash_{\mathrm i} A$ for $\emptyset \vdash_{\mathrm i} A$, and $A_1, \dots, A_k \vdash_{\mathrm i} B$ for $\{A_1, \dots, A_k\} \vdash_{\mathrm i} B$ when $k \ge 1$. By contrast, $\Gamma \vdash A$ is read "$A$ is derivable from $\Gamma$ in classical logic".

The following hold.

1. (Relation to classical logic) $R_{\mathrm{NJ}} \subseteq R_{\mathrm{ND}}$ and $\mathrm{Der}_{\mathrm i} \subseteq \mathrm{Der}$. Hence $\Gamma \vdash_{\mathrm i} A$ implies $\Gamma \vdash A$.
2. (Elements of $\mathrm{Der}_{\mathrm i}$)
   - (i) Every axiom is in $\mathrm{Der}_{\mathrm i}$, and if all premises of a rule of one of the nine forms are in $\mathrm{Der}_{\mathrm i}$, then so is its conclusion.
   - (ii) (Induction) Let $P$ be a property of judgments. If every axiom has $P$, and the conclusion of a rule of one of the nine forms has $P$ whenever all its premises are in $\mathrm{Der}_{\mathrm i}$ and have $P$, then every element of $\mathrm{Der}_{\mathrm i}$ has $P$.
   - (iii) If $(\Gamma_0, A) \in \mathrm{Der}_{\mathrm i}$, then $\Gamma_0$ is finite and $\Gamma_0 \vdash_{\mathrm i} A$. Moreover $\vdash_{\mathrm i} A$ if and only if $(\emptyset, A) \in \mathrm{Der}_{\mathrm i}$.
3. (Structural properties)
   - (i) (Reflexivity) If $A \in \Gamma$, then $\Gamma \vdash_{\mathrm i} A$.
   - (ii) (Monotonicity) If $\Gamma \subseteq \Delta$ and $\Gamma \vdash_{\mathrm i} A$, then $\Delta \vdash_{\mathrm i} A$.
   - (iii) (Transitivity) If $\Gamma \vdash_{\mathrm i} A$ and $\Delta \cup \{A\} \vdash_{\mathrm i} B$, then $\Gamma \cup \Delta \vdash_{\mathrm i} B$. In particular, if $\Gamma \vdash_{\mathrm i} A$ and $\Gamma \cup \{A\} \vdash_{\mathrm i} B$, then $\Gamma \vdash_{\mathrm i} B$.
   - (iv) If $\Gamma \vdash_{\mathrm i} D$ for every $D \in \Delta$ and $\Delta \vdash_{\mathrm i} B$, then $\Gamma \vdash_{\mathrm i} B$.
   - (v) (Finiteness) $\Gamma \vdash_{\mathrm i} A$ if and only if $\Gamma_0 \vdash_{\mathrm i} A$ for some finite $\Gamma_0 \subseteq \Gamma$.
4. (The rules for $\vdash_{\mathrm i}$)
   - (i) If $\Gamma \vdash_{\mathrm i} A$ and $\Delta \vdash_{\mathrm i} B$, then $\Gamma \cup \Delta \vdash_{\mathrm i} (A \land B)$. If $\Gamma \vdash_{\mathrm i} (A \land B)$, then $\Gamma \vdash_{\mathrm i} A$ and $\Gamma \vdash_{\mathrm i} B$.
   - (ii) If $\Gamma \vdash_{\mathrm i} A$ or $\Gamma \vdash_{\mathrm i} B$, then $\Gamma \vdash_{\mathrm i} (A \lor B)$. If $\Gamma \vdash_{\mathrm i} (A \lor B)$, $\Delta \cup \{A\} \vdash_{\mathrm i} C$ and $\Theta \cup \{B\} \vdash_{\mathrm i} C$, then $\Gamma \cup \Delta \cup \Theta \vdash_{\mathrm i} C$.
   - (iii) If $\Gamma \cup \{A\} \vdash_{\mathrm i} B$, then $\Gamma \vdash_{\mathrm i} (A \to B)$. If $\Gamma \vdash_{\mathrm i} (A \to B)$ and $\Delta \vdash_{\mathrm i} A$, then $\Gamma \cup \Delta \vdash_{\mathrm i} B$.
   - (iv) If $\Gamma \cup \{A\} \vdash_{\mathrm i} \bot$, then $\Gamma \vdash_{\mathrm i} \neg A$. If $\Gamma \vdash_{\mathrm i} \neg A$ and $\Delta \vdash_{\mathrm i} A$, then $\Gamma \cup \Delta \vdash_{\mathrm i} \bot$.
   - (v) If $\Gamma \vdash_{\mathrm i} \bot$, then $\Gamma \vdash_{\mathrm i} A$.
5. (Deduction theorem) $\Gamma \cup \{A\} \vdash_{\mathrm i} B$ if and only if $\Gamma \vdash_{\mathrm i} (A \to B)$.
6. (Non-derivability) $\nvdash_{\mathrm i} \bot$, and $\nvdash_{\mathrm i} p_n$ for every $n \in \mathbb{N}$.
7. (Substitution) If $\sigma : \mathrm{PVar} \to \mathrm{Frm}$ is a substitution and $\Gamma \vdash_{\mathrm i} A$, then $\{\operatorname{sub}_\sigma(C) : C \in \Gamma\} \vdash_{\mathrm i} \operatorname{sub}_\sigma(A)$.
:::

## 직관

"$A$이거나 $B$이다"를 증명했다고 말하려면 둘 가운데 어느 쪽인지 댈 수 있어야 한다고 생각해 봅시다. 열쇠가 왼쪽 서랍이나 오른쪽 서랍에 있다는 말을, 실제로 서랍 하나를 열어 보여 줄 수 있을 때만 하는 사람과 같습니다. 이런 사람에게 "$A$가 아니라고 하면 모순이다"는 $A$를 보여 준 것이 아닙니다. $A$를 부정하는 말이 틀렸다는 것만 알려 줄 뿐입니다.

자연연역에서 이 태도에 맞지 않는 규칙은 고전 귀류 규칙 $\bot\mathrm{C}$ 하나입니다. $\neg A$를 가정해 거짓에 이르렀을 때 $A$를 결론으로 적게 해 주는 규칙이기 때문입니다. 이것을 빼고 남은 아홉 꼴의 규칙으로 할 수 있는 논증이 직관주의 자연연역입니다. 비유의 서랍은 논리합 도입 $\lor\mathrm{I}$에 해당합니다. 그 규칙은 두 쪽 가운데 하나를 실제로 도출해야 쓸 수 있습니다.

부정 도입 $\neg\mathrm{I}$와 고전 귀류 규칙은 닮아서 헷갈리기 쉽습니다. $\neg\mathrm{I}$는 "$A$를 가정하면 거짓에 이르므로 $\neg A$"이고, 이것은 아홉 꼴에 들어 있습니다. $\sqrt{2}$가 유리수라고 가정해 모순을 얻고 "유리수가 아니다"라고 결론짓는 것이 이 꼴입니다. 빠진 것은 부정을 가정하고 부정이 벗겨진 결론을 적는 쪽입니다.

(3)–(5)는 규칙 하나를 빼도 도출 가능성을 다루는 방법이 달라지지 않는다는 것입니다. [[structural-properties-of-derivability|도출 가능성의 구조적 성질]] 가운데 $\bot\mathrm{C}$를 옮긴 문장 하나만 빠지고 나머지는 같은 꼴로 남습니다. (7)은 명제 변수로 적은 도출 하나가 틀이 되어, 변수 자리에 어떤 논리식을 넣어도 도출이 된다는 뜻입니다.

## 성질의 증명

:::proof
닫힘의 번호는 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 번호이고, "자연연역 (k)"는 [[natural-deduction-propositional|명제 논리의 자연연역]]의 (k)이다. 집합의 포함은 [[set-operations|합집합, 교집합, 차집합]]의 정의로 확인한다.

**(1)** $R_{\mathrm{NJ}}$의 원소는 $R_{\mathrm{ND}}$를 정하는 열 가지 꼴 가운데 하나이므로 $R_{\mathrm{NJ}} \subseteq R_{\mathrm{ND}}$이고, 닫힘의 (6)에 의해 $\mathrm{Der}_{\mathrm i} \subseteq \mathrm{Der}$이다. $\Gamma \vdash_{\mathrm i} A$이면 $(\Gamma_0, A) \in \mathrm{Der}_{\mathrm i} \subseteq \mathrm{Der}$인 $\Gamma$의 유한 부분집합 $\Gamma_0$이 있으므로 $\Gamma \vdash A$이다.

**(2)** (i)은 닫힘의 (1)과 (2)이다. (ii) $P$를 갖는 판단 전체의 집합을 $T$라 하면 $\mathrm{Ax} \subseteq T$이고, $(s, J) \in R_{\mathrm{NJ}}$이며 $s$에 나오는 판단이 모두 $\mathrm{Der}_{\mathrm i} \cap T$의 원소이면 $J \in T$이다. 닫힘의 (4)에 의해 $\mathrm{Der}_{\mathrm i} \subseteq T$이다. (iii) $\mathrm{Der}_{\mathrm i} \subseteq \mathrm{Jdg}$이므로 $\Gamma_0$은 $\mathrm{Frm}$의 유한 부분집합이고, $\Gamma_0$ 자신이 $\Gamma_0$의 유한 부분집합이므로 $\Gamma_0 \vdash_{\mathrm i} A$이다. $\emptyset$의 부분집합은 $\emptyset$뿐이고 $\emptyset$은 유한집합이므로 $\vdash_{\mathrm i} A$는 $(\emptyset, A) \in \mathrm{Der}_{\mathrm i}$와 같다.

아래에서 유한한 맥락에 아홉 꼴의 규칙을 쓰면 그 결론의 맥락은 자연연역 (1)에 의해 다시 유한집합이고, 전제가 $\mathrm{Der}_{\mathrm i}$의 원소이면 (2)(i)에 의해 결론도 $\mathrm{Der}_{\mathrm i}$의 원소이다. "규칙 ○○에 의해"는 이 두 가지를 함께 쓴다는 뜻이다.

**(3)** (i) $A \in \Gamma$이면 $\{A\}$는 $\Gamma$의 유한 부분집합이고 공리 $(\{A\}, A)$는 $\mathrm{Der}_{\mathrm i}$의 원소이다.

(ii) $\Gamma$의 유한 부분집합은 $\Delta$의 유한 부분집합이다.

(iii) $(\Gamma_0, A) \in \mathrm{Der}_{\mathrm i}$인 유한집합 $\Gamma_0 \subseteq \Gamma$와 $(\Delta_0, B) \in \mathrm{Der}_{\mathrm i}$인 유한집합 $\Delta_0 \subseteq \Delta \cup \{A\}$가 있다. ${\to}\mathrm{I}$에 의해 $(\Delta_0 - \{A\}, (A \to B)) \in \mathrm{Der}_{\mathrm i}$이고, 이것과 $(\Gamma_0, A)$에 ${\to}\mathrm{E}$를 써서 $((\Delta_0 - \{A\}) \cup \Gamma_0, B) \in \mathrm{Der}_{\mathrm i}$이다. $\Delta_0 - \{A\} \subseteq \Delta$이므로 이 맥락은 $\Gamma \cup \Delta$의 유한 부분집합이다. "특히"는 $\Delta = \Gamma$인 경우이다.

(iv) $(\Delta_0, B) \in \mathrm{Der}_{\mathrm i}$인 $\Delta$의 유한 부분집합 $\Delta_0$이 있고, (2)(iii)과 (ii)에 의해 $\Gamma \cup \Delta_0 \vdash_{\mathrm i} B$이다. 그러므로 정수 $k \ge 0$에 대한 다음 주장이면 충분하다.

> ($Q_k$) $\Delta_0$이 원소를 $k$개 갖는 $\Delta$의 부분집합이고 $\Gamma \cup \Delta_0 \vdash_{\mathrm i} B$이면 $\Gamma \vdash_{\mathrm i} B$이다.

[[mathematical-induction|수학적 귀납법]]을 쓴다. $k = 0$이면 [[finite-set]]의 (F2)에 의해 $\Delta_0 = \emptyset$이고 $\Gamma \cup \emptyset = \Gamma$이다. $Q_k$가 성립하고 $\Delta_0$이 원소를 $k + 1$개 갖는다고 하자. $k + 1 \ne 0$이므로 (F2)와 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 1에 의해 $\Delta_0 \ne \emptyset$이다. 그 원소 $D$를 하나 잡고 $\Delta_1 = \Delta_0 - \{D\}$로 두면 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $\Delta_1$은 원소를 $k$개 갖는다. $\Gamma \vdash_{\mathrm i} D$이고 $(\Gamma \cup \Delta_1) \cup \{D\} \vdash_{\mathrm i} B$이므로 (iii)에 의해 $\Gamma \cup (\Gamma \cup \Delta_1) = \Gamma \cup \Delta_1 \vdash_{\mathrm i} B$이고, $Q_k$에 의해 $\Gamma \vdash_{\mathrm i} B$이다.

(v) $\Gamma \vdash_{\mathrm i} A$이면 $(\Gamma_0, A) \in \mathrm{Der}_{\mathrm i}$인 $\Gamma$의 유한 부분집합 $\Gamma_0$에서 (2)(iii)에 의해 $\Gamma_0 \vdash_{\mathrm i} A$이다. 거꾸로는 (ii)이다.

**(4)** 전제의 $\vdash_{\mathrm i}$가 주는 유한집합을 $\Gamma_0$, $\Delta_0$, $\Theta_0$으로 쓴다.

- (i) $(\Gamma_0, A)$, $(\Delta_0, B) \in \mathrm{Der}_{\mathrm i}$이면 $\land\mathrm{I}$에 의해 $(\Gamma_0 \cup \Delta_0, (A \land B)) \in \mathrm{Der}_{\mathrm i}$이고 $\Gamma_0 \cup \Delta_0 \subseteq \Gamma \cup \Delta$이다. $(\Gamma_0, (A \land B)) \in \mathrm{Der}_{\mathrm i}$이면 $\land\mathrm{E}$의 두 꼴에 의해 $(\Gamma_0, A)$, $(\Gamma_0, B) \in \mathrm{Der}_{\mathrm i}$이다.
- (ii) $(\Gamma_0, A) \in \mathrm{Der}_{\mathrm i}$이면 $\lor\mathrm{I}$의 첫째 꼴로, $(\Gamma_0, B) \in \mathrm{Der}_{\mathrm i}$이면 둘째 꼴로 $(\Gamma_0, (A \lor B)) \in \mathrm{Der}_{\mathrm i}$이다. 둘째 문장에서는 $(\Gamma_0, (A \lor B))$, $(\Delta_0, C)$, $(\Theta_0, C) \in \mathrm{Der}_{\mathrm i}$이고 $\Delta_0 \subseteq \Delta \cup \{A\}$, $\Theta_0 \subseteq \Theta \cup \{B\}$이다. $\lor\mathrm{E}$에 의해 맥락이 $\Gamma_0 \cup (\Delta_0 - \{A\}) \cup (\Theta_0 - \{B\})$이고 논리식이 $C$인 판단이 $\mathrm{Der}_{\mathrm i}$의 원소이고, $\Delta_0 - \{A\} \subseteq \Delta$, $\Theta_0 - \{B\} \subseteq \Theta$이다.
- (iii) $\Gamma_0 \subseteq \Gamma \cup \{A\}$이고 $(\Gamma_0, B) \in \mathrm{Der}_{\mathrm i}$이면 ${\to}\mathrm{I}$에 의해 $(\Gamma_0 - \{A\}, (A \to B)) \in \mathrm{Der}_{\mathrm i}$이고 $\Gamma_0 - \{A\} \subseteq \Gamma$이다. $(\Gamma_0, (A \to B))$, $(\Delta_0, A) \in \mathrm{Der}_{\mathrm i}$이면 ${\to}\mathrm{E}$에 의해 $(\Gamma_0 \cup \Delta_0, B) \in \mathrm{Der}_{\mathrm i}$이다.
- (iv) $\Gamma_0 \subseteq \Gamma \cup \{A\}$이고 $(\Gamma_0, \bot) \in \mathrm{Der}_{\mathrm i}$이면 $\neg\mathrm{I}$에 의해 $(\Gamma_0 - \{A\}, \neg A) \in \mathrm{Der}_{\mathrm i}$이고 $\Gamma_0 - \{A\} \subseteq \Gamma$이다. $(\Gamma_0, \neg A)$, $(\Delta_0, A) \in \mathrm{Der}_{\mathrm i}$이면 $\neg\mathrm{E}$에 의해 $(\Gamma_0 \cup \Delta_0, \bot) \in \mathrm{Der}_{\mathrm i}$이다.
- (v) $(\Gamma_0, \bot) \in \mathrm{Der}_{\mathrm i}$이면 $\bot\mathrm{I}$에 의해 $(\Gamma_0, A) \in \mathrm{Der}_{\mathrm i}$이다.

**(5)** 한쪽은 (4)(iii)의 첫 문장이다. $\Gamma \vdash_{\mathrm i} (A \to B)$이면 (3)(i)에 의해 $\{A\} \vdash_{\mathrm i} A$이므로 (4)(iii)의 둘째 문장에 의해 $\Gamma \cup \{A\} \vdash_{\mathrm i} B$이다.

**(6)** $\vdash_{\mathrm i} \bot$이면 (1)에 의해 $\vdash \bot$인데, 이것은 [[satisfiable-implies-consistent-propositional|만족가능한 집합은 무모순이다]]의 (2)와 어긋난다. $\vdash_{\mathrm i} p_n$이면 (1)에 의해 $\vdash p_n$이고, [[soundness-of-propositional-natural-deduction|명제 논리의 건전성 정리]]의 (3)에 의해 $p_n$은 [[tautology-and-satisfiable-formula|항진식]]이다. 그러나 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4)에 의해 모든 명제 변수에서 값이 $F$인 할당이 있고, 그 항목의 (2)(ii)에 의해 이 할당은 $p_n$을 만족하지 않는다.

**(7)** $\operatorname{sub}_\sigma(C)$를 $C^\sigma$로, $\{C^\sigma : C \in \Gamma\}$를 $\Gamma^\sigma$로 쓴다. [[uniform-substitution|균일 대입과 대입 보조정리]]의 (1)에 의해 $\bot^\sigma = \bot$, $(\neg A)^\sigma = \neg A^\sigma$이고, $\land$, $\lor$, $\to$ 각각에서 $(A \land B)^\sigma = (A^\sigma \land B^\sigma)$, $(A \lor B)^\sigma = (A^\sigma \lor B^\sigma)$, $(A \to B)^\sigma = (A^\sigma \to B^\sigma)$이다. 또 $(\Gamma \cup \Delta)^\sigma = \Gamma^\sigma \cup \Delta^\sigma$이고, $\Gamma$의 원소는 $A$이거나 $\Gamma - \{A\}$의 원소이므로
$$\Gamma^\sigma \subseteq (\Gamma - \{A\})^\sigma \cup \{A^\sigma\}$$
이다. 이 포함을 (가)라 하자.

판단 $(\Gamma_0, A)$의 성질 "$\Gamma_0^\sigma \vdash_{\mathrm i} A^\sigma$"를 $P$로 두고 (2)(ii)의 귀납을 쓴다. 공리 $(\{A\}, A)$에서는 $\{A^\sigma\} \vdash_{\mathrm i} A^\sigma$이다((3)(i)). 규칙의 전제가 $P$를 가진다고 하자. 아래에서 $\Gamma$, $\Delta$, $\Theta$는 전제의 맥락이다.

- $\land\mathrm{I}$: $\Gamma^\sigma \vdash_{\mathrm i} A^\sigma$, $\Delta^\sigma \vdash_{\mathrm i} B^\sigma$이므로 (4)(i)에 의해 $(\Gamma \cup \Delta)^\sigma \vdash_{\mathrm i} (A^\sigma \land B^\sigma)$이다.
- $\land\mathrm{E}$: $\Gamma^\sigma \vdash_{\mathrm i} (A^\sigma \land B^\sigma)$이므로 (4)(i)에 의해 $\Gamma^\sigma \vdash_{\mathrm i} A^\sigma$, $\Gamma^\sigma \vdash_{\mathrm i} B^\sigma$이다.
- $\lor\mathrm{I}$: $\Gamma^\sigma \vdash_{\mathrm i} A^\sigma$이거나 $\Gamma^\sigma \vdash_{\mathrm i} B^\sigma$이므로 (4)(ii)에 의해 $\Gamma^\sigma \vdash_{\mathrm i} (A^\sigma \lor B^\sigma)$이다.
- $\lor\mathrm{E}$: $\Gamma^\sigma \vdash_{\mathrm i} (A^\sigma \lor B^\sigma)$이고, (가)와 (3)(ii)에 의해 $(\Delta - \{A\})^\sigma \cup \{A^\sigma\} \vdash_{\mathrm i} C^\sigma$, $(\Theta - \{B\})^\sigma \cup \{B^\sigma\} \vdash_{\mathrm i} C^\sigma$이다. (4)(ii)에 의해 $\Gamma^\sigma \cup (\Delta - \{A\})^\sigma \cup (\Theta - \{B\})^\sigma \vdash_{\mathrm i} C^\sigma$이다.
- ${\to}\mathrm{I}$: $\Gamma^\sigma \vdash_{\mathrm i} B^\sigma$이므로 (가)와 (3)(ii)에 의해 $(\Gamma - \{A\})^\sigma \cup \{A^\sigma\} \vdash_{\mathrm i} B^\sigma$이고, (4)(iii)에 의해 $(\Gamma - \{A\})^\sigma \vdash_{\mathrm i} (A^\sigma \to B^\sigma)$이다.
- ${\to}\mathrm{E}$: $\Gamma^\sigma \vdash_{\mathrm i} (A^\sigma \to B^\sigma)$, $\Delta^\sigma \vdash_{\mathrm i} A^\sigma$이므로 (4)(iii)에 의해 $(\Gamma \cup \Delta)^\sigma \vdash_{\mathrm i} B^\sigma$이다.
- $\neg\mathrm{I}$: $\Gamma^\sigma \vdash_{\mathrm i} \bot$이므로 (가)와 (3)(ii)에 의해 $(\Gamma - \{A\})^\sigma \cup \{A^\sigma\} \vdash_{\mathrm i} \bot$이고, (4)(iv)에 의해 $(\Gamma - \{A\})^\sigma \vdash_{\mathrm i} \neg A^\sigma$이다.
- $\neg\mathrm{E}$: $\Gamma^\sigma \vdash_{\mathrm i} \neg A^\sigma$, $\Delta^\sigma \vdash_{\mathrm i} A^\sigma$이므로 (4)(iv)에 의해 $(\Gamma \cup \Delta)^\sigma \vdash_{\mathrm i} \bot$이다.
- $\bot\mathrm{I}$: $\Gamma^\sigma \vdash_{\mathrm i} \bot$이므로 (4)(v)에 의해 $\Gamma^\sigma \vdash_{\mathrm i} A^\sigma$이다.

따라서 $\mathrm{Der}_{\mathrm i}$의 모든 원소가 $P$를 가진다. $\Gamma \vdash_{\mathrm i} A$이면 $(\Gamma_0, A) \in \mathrm{Der}_{\mathrm i}$인 $\Gamma$의 유한 부분집합 $\Gamma_0$이 있고, $\Gamma_0^\sigma \vdash_{\mathrm i} A^\sigma$이며 $\Gamma_0^\sigma \subseteq \Gamma^\sigma$이므로 (3)(ii)에 의해 $\Gamma^\sigma \vdash_{\mathrm i} A^\sigma$이다.
:::

## 예시와 반례

:::example[조건문 두 개를 하나로 묶기]
$E = (p_1 \to (p_2 \to p_3))$, $G = (p_1 \land p_2)$라 하면 $E \vdash_{\mathrm i} (G \to p_3)$입니다. 다음 판단은 차례로 (2)(i)에 의해 $\mathrm{Der}_{\mathrm i}$의 원소입니다.

1. $(\{G\}, G)$ (공리)
2. $(\{G\}, p_1)$ (1에 $\land\mathrm{E}$)
3. $(\{G\}, p_2)$ (1에 $\land\mathrm{E}$)
4. $(\{E\}, E)$ (공리)
5. $(\{E, G\}, (p_2 \to p_3))$ (4, 2에 ${\to}\mathrm{E}$)
6. $(\{E, G\}, p_3)$ (5, 3에 ${\to}\mathrm{E}$)
7. $(\{E\}, (G \to p_3))$ (6에 ${\to}\mathrm{I}$, 버리는 가정 $G$)

마지막 줄에서 $\{E, G\} - \{G\} = \{E\}$입니다. $E$의 첫째 기호는 $\to$이고 $G$의 첫째 기호는 $\land$여서 $E \ne G$이기 때문입니다. $\bot\mathrm{C}$를 쓰지 않았으므로 이것은 직관주의의 도출입니다.
:::

:::example[대입으로 도출 하나를 여러 번 쓰기]
(3)(i)에 의해 $\{p_1, p_2\} \vdash_{\mathrm i} p_1$이고, (5)를 두 번 쓰면 $\vdash_{\mathrm i} (p_1 \to (p_2 \to p_1))$입니다. $\sigma(p_1) = \neg p_4$, $\sigma(p_2) = (p_1 \lor p_2)$이고 나머지 명제 변수를 자신으로 보내는 대입을 쓰면 (7)에 의해
$$\vdash_{\mathrm i} (\neg p_4 \to ((p_1 \lor p_2) \to \neg p_4))$$
입니다. $\Gamma = \emptyset$이면 $\{\operatorname{sub}_\sigma(C) : C \in \Gamma\}$도 $\emptyset$입니다.
:::

:::counterexample[부정 도입으로 부정을 벗기려는 시도]
$\neg\neg p_1$에서 $p_1$을 얻으려고 $\neg p_1$을 가정해 봅시다. (3)(i)과 (4)(iv)에 의해 $\{\neg\neg p_1, \neg p_1\} \vdash_{\mathrm i} \bot$입니다. 여기서 $\neg p_1$을 버릴 때 고전 귀류 규칙은 $p_1$을 주지만, 아홉 꼴 가운데 이 자리에 쓸 $\neg\mathrm{I}$는 $\neg\neg p_1$을 줍니다. 처음 가정으로 되돌아왔을 뿐입니다. 이 시도가 실패했다는 것만으로 $\neg\neg p_1 \nvdash_{\mathrm i} p_1$이 증명된 것은 아닙니다. 도출이 없다는 것을 보이려면 $\mathrm{Der}_{\mathrm i}$의 모든 원소에 대한 논증이 있어야 합니다.
:::

## 확인 질문

:::check[$R_{\mathrm{ND}}$에서 $\bot\mathrm{C}$ 꼴의 규칙을 모두 빼면 $R_{\mathrm{NJ}}$이 되는가?]
아닙니다. 전제 $(\{p_1\}, \bot)$에서 $(\{p_1\}, p_2)$를 얻는 규칙은 $\bot\mathrm{I}$의 꼴입니다. 그런데 $\neg p_2 \notin \{p_1\}$이어서 $\{p_1\} - \{\neg p_2\} = \{p_1\}$이므로 같은 순서쌍이 $\bot\mathrm{C}$의 꼴이기도 합니다. $\bot\mathrm{C}$ 꼴을 모두 빼면 $\bot\mathrm{I}$ 꼴인 이 규칙까지 빠집니다. 그래서 정의는 빼는 대신 남길 아홉 꼴을 적었습니다.
:::

:::check[$\Gamma = \{(p_1 \lor p_2), \neg p_1\}$이면 $\Gamma \vdash_{\mathrm i} p_2$인가?]
그렇습니다. (3)(i)에 의해 $\Gamma \vdash_{\mathrm i} (p_1 \lor p_2)$이고 $\Gamma \cup \{p_2\} \vdash_{\mathrm i} p_2$입니다. (3)(i)과 (4)(iv)에 의해 $\Gamma \cup \{p_1\} \vdash_{\mathrm i} \bot$이고 (4)(v)에 의해 $\Gamma \cup \{p_1\} \vdash_{\mathrm i} p_2$입니다. (4)(ii)의 둘째 문장에 의해 $\Gamma \vdash_{\mathrm i} p_2$입니다.
:::

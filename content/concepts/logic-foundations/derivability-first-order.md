---
title: 1차 논리의 도출 가능과 무모순
title_en: Derivability and Consistency in First-Order Logic
aliases: [1차 논리의 도출 가능성, 1차 논리의 정리, 1차 논리의 무모순, 1차 논리의 모순인 집합, 무모순인 문장의 집합, 1차 논리의 연역 정리, 강한 일반화, derivability in first-order logic, consistent set of sentences, strong generalization]
kind: proposition
field: logic-foundations
msc: ["03F03", "03B10"]
level: undergrad
summary: L(𝔞)-문장의 집합 Γ 의 어떤 유한 부분집합을 맥락으로 하는 판단 (Γ₀, A) 가 1차 논리의 자연연역에서 도출되면 Γ ⊢_L A 로 쓰고, ⊥ 가 도출되지 않는 집합을 무모순이라 한다. 반사·단조·추이·유한성, 연결사·양화사·같음 규칙의 ⊢_L 판, 연역 정리, 명제 논리의 도출을 문장으로 옮기는 것, 무모순과 도출의 관계, 같음의 대칭·추이와 함수 기호·관계 기호에 맞는다는 것을 진술한다.
requires: [identity-rules, parameters-and-quantifier-rules, derivability-and-consistency, structural-properties-of-derivability, basic-derivations-propositional, consistency-and-derivability, natural-deduction-propositional, recursion-on-propositional-formulas, propositional-formula, first-order-language, term-and-first-order-formula, free-variables-and-sentences, substitution-of-closed-terms, image-and-preimage, function, set-operations, subset, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, mathematical-induction]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Proof-Theoretic Notions 절(1차판), Definition Theorems, Definition Derivability, Definition Consistency, Proposition Reflexivity, Monotonicity, Transitivity 와 그 뒤의 두 문단, Proposition(모순인 집합의 세 동치), Proposition Compactness, content/first-order-logic/natural-deduction/proof-theoretic-notions.tex:32–157; Derivability and Consistency 절, content/first-order-logic/natural-deduction/provability-consistency.tex:19–129; Derivability and the Propositional Connectives 절, content/first-order-logic/natural-deduction/provability-propositional.tex:26–131; Derivability and the Quantifiers 절, Theorem(강한 일반화)과 Proposition, content/first-order-logic/natural-deduction/provability-quantifiers.tex:16–61; Derivations with Identity 절의 규칙과 Problem, content/first-order-logic/natural-deduction/identity.tex:15–57"
    checked: original
    note: "proof-theoretic-notions.tex 는 FOL 태그를 켠 1차판을 읽었다(그 판에서 출처의 Γ 와 A 는 문장이다). 출처는 Γ ⊢ A 를 '결론이 A 이고 버려지지 않은 가정이 모두 Γ 에 드는 도출이 있다'로(39–45행), 정리를 버려지지 않은 가정이 없는 도출의 결론으로(32–37행), 모순인 집합을 Γ ⊢ ⊥ 로(47–51행) 정의한다. 이 항목은 도출을 identity-rules 의 도출되는 판단으로 바꾸어 명제판 derivability-and-consistency 와 같은 꼴로 정의했다. (2)–(4)는 출처의 Reflexivity(53–61행), Monotonicity(64–73행), Transitivity(75–101행)이고, 출처도 (4)를 →I 다음 →E 로 증명한다(87–98행). (5)는 출처가 105–108행에서 증명 없이 적는 'A₁, …, A_n ⊢ B 이고 모든 i 에서 Γ ⊢ A_i 이면 Γ ⊢ B' 를 Δ 가 아무 집합인 꼴로 적은 것이고, (6)은 출처의 Compactness(136–157행)이다. (11)의 (i)은 출처가 증명을 'Exercise' 로 남긴 Proposition(110–122행)이고, (ii), (iii), (v), (vi)은 provability-consistency.tex 의 네 Proposition(19–42, 44–75, 82–101, 103–129행), (iv)는 같은 파일이 Problem 으로 남긴 것(77–80행)이다. (7)의 (i)–(v)는 rules-N2.tex 의 연결사 규칙을 도출 가능성으로 옮긴 것이고 출처의 provability-propositional.tex:26–131 은 맥락을 특정한 유한집합으로 둔 꼴을 진술한다. (7)의 (vi) 첫 문장은 출처의 Theorem(강한 일반화, provability-quantifiers.tex:21–32 — 출처는 상수 c 를 쓴다)이고, (vi)의 둘째 문장과 (vii)의 첫 문장은 같은 파일의 Proposition(34–61행, A(t) ⊢ ∃xA(x) 와 ∀xA(x) ⊢ A(t))을 Γ 가 아무 집합인 꼴로 적은 것이다. 출처는 provability-quantifiers.tex:16–19 에서 완전성 정리가 이 절의 사실을 필요로 한다고 적는다. (12)의 (i)(ii)는 출처가 Problem 으로 남긴 대칭과 추이(identity.tex:52–57)를 도출 가능성으로 적은 것이다. (8)은 출처가 공리 체계 장에서 'Deduction Theorem' 으로 진술하는 것(content/first-order-logic/axiomatic-deduction/deduction-theorem.tex:49–52)과 같은 꼴이다. (9)와 (10)은 명제 논리의 도출을 문장으로 옮기는 이 사이트의 진술이다. 출처는 1차판과 명제판을 태그로 나눠 같은 글로 진술하고(proof-theoretic-notions.tex 의 iftag), 1차 논리의 자연연역 장(content/first-order-logic/natural-deduction)에서 두 판을 잇는 진술은 찾지 못했다(검색어 'propositional', 'instance', 'tautolog'). 비슷한 발상으로 양상 논리 부분의 Definition(tautological instance, content/normal-modal-logic/syntax-and-semantics/tautological-instances.tex:26–32)은 항진식의 명제 변수에 논리식을 대입한 것을 정의하고 Proposition(146–148행)에서 그것이 타당하다고 진술한다. 이것은 도출이 아니라 의미론 쪽의 진술이다. 예 '있음에서 있음으로'는 출처의 Example(proving-things-quant.tex:96–181, ∃x(A(x) ∧ B(x)) 와 ∀x(B(x) → C(x, b)) 에서 ∃xC(x, b))처럼 ∃E 안에서 ∃I 를 쓰는 같은 발상이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(헨킨 걸음과 건전성의 ∃E 경우, 반례 대입)"
updated: 2026-12-16
---

:::statement
판단, 맥락, 고유 매개 상수 조건, 규칙의 이름($\land\mathrm{I}$, $\forall\mathrm{I}$ 등)은 [[parameters-and-quantifier-rules|매개 상수와 양화사 규칙]]의 것이고, $\mathrm{Der}_L$과 같음 규칙은 [[identity-rules|같음 규칙]]의 것이다. 닫힌 항, 항 기호, $\doteq$, 화면 표기는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이고, $\operatorname{FV}$, 문장, $\mathrm{Sent}_M$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이며, 대입 $A(t/x)$, $A(\mathfrak{a}/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이다. 아래에서 $L$은 언어이고, $\Gamma$, $\Delta$, $\Theta$는 $\mathrm{Sent}_{L(\mathfrak{a})}$의 부분집합(유한집합이 아니어도 된다), $A$, $B$, $C$는 $L(\mathfrak{a})$-문장이다.

**도출된다.** $\Gamma$의 유한 부분집합 $\Gamma_0$으로서 $(\Gamma_0, A) \in \mathrm{Der}_L$인 것이 있을 때 $A$가 $\Gamma$에서 **도출된다**고 하고 $\Gamma \vdash_L A$로 쓴다. 그런 $\Gamma_0$이 없으면 $\Gamma \nvdash_L A$로 쓴다. $\emptyset \vdash_L A$일 때 $A$를 **($L$의) 정리**라 하고 $\vdash_L A$로 쓴다. $k \ge 1$일 때 $\{A_1, \dots, A_k\} \vdash_L B$를 $A_1, \dots, A_k \vdash_L B$로도 쓴다.

**무모순.** $\Gamma \vdash_L \bot$일 때 $\Gamma$를 **모순인 집합**이라 하고, $\Gamma \nvdash_L \bot$일 때 $\Gamma$를 **무모순인 집합**이라 한다.

이 $\vdash_L$, 정리, 무모순은 $L(\mathfrak{a})$-문장에 대한 것이고, [[derivability-and-consistency|도출 가능성, 정리, 무모순]]의 명제 논리식에 대한 $\vdash$, 정리, 무모순과 다른 정의이다. 두 관계를 아래첨자 $L$로 구별한다.

다음이 성립한다.

1. (도출되는 판단) $(\Gamma_0, A) \in \mathrm{Der}_L$이면 $\Gamma_0 \vdash_L A$이다. $\vdash_L A$인 것은 정확히 $(\emptyset, A) \in \mathrm{Der}_L$일 때이다.
2. (반사) $A \in \Gamma$이면 $\Gamma \vdash_L A$이다.
3. (단조) $\Gamma \subseteq \Delta$이고 $\Gamma \vdash_L A$이면 $\Delta \vdash_L A$이다.
4. (추이) $\Gamma \vdash_L A$이고 $\Delta \cup \{A\} \vdash_L B$이면 $\Gamma \cup \Delta \vdash_L B$이다. 특히 $\Gamma \vdash_L A$이고 $\Gamma \cup \{A\} \vdash_L B$이면 $\Gamma \vdash_L B$이다.
5. (여러 가정의 추이) $\Delta$의 모든 원소 $D$에 대해 $\Gamma \vdash_L D$이고 $\Delta \vdash_L B$이면 $\Gamma \vdash_L B$이다.
6. (유한성) $\Gamma \vdash_L A$인 것은 정확히 $\Gamma$의 어떤 유한 부분집합 $\Gamma_0$에 대해 $\Gamma_0 \vdash_L A$일 때이다. 따라서 $\Gamma$가 모순인 집합이면 $\Gamma$의 어떤 유한 부분집합이 모순인 집합이고, $\Gamma$의 유한 부분집합이 모두 무모순이면 $\Gamma$는 무모순이다.
7. (규칙의 $\vdash_L$ 판) 아래에서 $x$는 변수, $E$는 $\operatorname{FV}(E) \subseteq \{x\}$인 $L(\mathfrak{a})$-논리식, $t$, $t_1$, $t_2$는 닫힌 $L(\mathfrak{a})$-항, $\mathfrak{a}$는 매개 상수이다.
   - (i) ($\land$) $\Gamma \vdash_L A$이고 $\Delta \vdash_L B$이면 $\Gamma \cup \Delta \vdash_L (A \land B)$이다. $\Gamma \vdash_L (A \land B)$이면 $\Gamma \vdash_L A$이고 $\Gamma \vdash_L B$이다.
   - (ii) ($\lor$) $\Gamma \vdash_L A$이거나 $\Gamma \vdash_L B$이면 $\Gamma \vdash_L (A \lor B)$이다. $\Gamma \vdash_L (A \lor B)$, $\Delta \cup \{A\} \vdash_L C$, $\Theta \cup \{B\} \vdash_L C$이면 $\Gamma \cup \Delta \cup \Theta \vdash_L C$이다.
   - (iii) ($\to$) $\Gamma \cup \{A\} \vdash_L B$이면 $\Gamma \vdash_L (A \to B)$이다. $\Gamma \vdash_L (A \to B)$이고 $\Delta \vdash_L A$이면 $\Gamma \cup \Delta \vdash_L B$이다.
   - (iv) ($\neg$) $\Gamma \cup \{A\} \vdash_L \bot$이면 $\Gamma \vdash_L \neg A$이다. $\Gamma \vdash_L \neg A$이고 $\Delta \vdash_L A$이면 $\Gamma \cup \Delta \vdash_L \bot$이다.
   - (v) ($\bot$) $\Gamma \vdash_L \bot$이면 $\Gamma \vdash_L A$이다. $\Gamma \cup \{\neg A\} \vdash_L \bot$이면 $\Gamma \vdash_L A$이다.
   - (vi) ($\forall$) $\Gamma \vdash_L E(\mathfrak{a}/x)$이고 $\mathfrak{a}$가 $\Gamma$에도 $E$에도 나오지 않으면 $\Gamma \vdash_L \forall x E$이고, 따라서 모든 닫힌 $L(\mathfrak{a})$-항 $t$에서 $\Gamma \vdash_L E(t/x)$이다. $\Gamma \vdash_L \forall x E$이면 $\Gamma \vdash_L E(t/x)$이다.
   - (vii) ($\exists$) $\Gamma \vdash_L E(t/x)$이면 $\Gamma \vdash_L \exists x E$이다. $\Gamma \vdash_L \exists x E$이고 $\Delta \cup \{E(\mathfrak{a}/x)\} \vdash_L C$이며 $\mathfrak{a}$가 $\Delta$에도, $E$에도, $C$에도 나오지 않으면 $\Gamma \cup \Delta \vdash_L C$이다.
   - (viii) ($=$) $\vdash_L t \doteq t$이다. $\Gamma \vdash_L t_1 \doteq t_2$이고 $\Delta \vdash_L E(t_1/x)$이면 $\Gamma \cup \Delta \vdash_L E(t_2/x)$이고, $\Gamma \vdash_L t_1 \doteq t_2$이고 $\Delta \vdash_L E(t_2/x)$이면 $\Gamma \cup \Delta \vdash_L E(t_1/x)$이다.
8. (연역 정리) $\Gamma \cup \{A\} \vdash_L B$인 것은 정확히 $\Gamma \vdash_L (A \to B)$일 때이다.
9. (명제 논리의 도출을 옮기기) [[propositional-formula|명제 논리식]]의 $\mathrm{PVar}$, $\mathrm{Frm}$과 [[derivability-and-consistency|도출 가능성, 정리, 무모순]]의 $\vdash$를 쓴다. $\sigma : \mathrm{PVar} \to \mathrm{Sent}_{L(\mathfrak{a})}$가 함수이면, 함수 $\hat{\sigma} : \mathrm{Frm} \to \mathrm{Sent}_{L(\mathfrak{a})}$로서 모든 명제 변수 $p_n$, 명제 논리식 $D$, $D'$과 두 자리 연결사 $\ast$에서
   $$
   \begin{gathered}
   \hat{\sigma}(\bot) = \bot, \quad \hat{\sigma}(p_n) = \sigma(p_n), \\
   \hat{\sigma}(\neg D) = \neg \hat{\sigma}(D), \\
   \hat{\sigma}((D \ast D')) = (\hat{\sigma}(D) \ast \hat{\sigma}(D'))
   \end{gathered}
   $$
   인 것이 정확히 하나 있다. $\Pi \subseteq \mathrm{Frm}$이고 $D \in \mathrm{Frm}$이며 $\Pi \vdash D$이면, $\hat{\sigma}$에 의한 $\Pi$의 상 $\hat{\sigma}(\Pi) = \{\hat{\sigma}(D'') : D'' \in \Pi\}$에 대해 $\hat{\sigma}(\Pi) \vdash_L \hat{\sigma}(D)$이다.
10. (기본 도출) [[basic-derivations-propositional|명제 논리의 기본 도출]]의 (1)–(6)의 각 진술에서 $A$, $B$를 $L(\mathfrak{a})$-문장으로 읽고 $\vdash$를 $\vdash_L$로 바꾼 것이 성립한다. 예를 들어 $(A \lor B), \neg A \vdash_L B$, $\neg \neg A \vdash_L A$, $\vdash_L (A \lor \neg A)$, $A, \neg B \vdash_L \neg (A \to B)$이다.
11. (무모순과 도출) [[consistency-and-derivability|무모순과 도출의 관계]]의 (1)–(6)과 같은 꼴이다.
    - (i) 다음 셋은 서로 동치이다. (a) $\Gamma$는 모순인 집합이다. (b) 모든 $L(\mathfrak{a})$-문장 $B$에 대해 $\Gamma \vdash_L B$이다. (c) 어떤 $L(\mathfrak{a})$-문장 $B$에 대해 $\Gamma \vdash_L B$이고 $\Gamma \vdash_L \neg B$이다.
    - (ii) $\Gamma \vdash_L A$이고 $\Gamma \cup \{A\}$가 모순인 집합이면 $\Gamma$는 모순인 집합이다. 따라서 $\Gamma$가 무모순이고 $\Gamma \vdash_L A$이면 $\Gamma \cup \{A\}$도 무모순이다.
    - (iii) $\Gamma \vdash_L A$인 것은 정확히 $\Gamma \cup \{\neg A\}$가 모순인 집합일 때이다.
    - (iv) $\Gamma \vdash_L \neg A$인 것은 정확히 $\Gamma \cup \{A\}$가 모순인 집합일 때이다.
    - (v) $\Gamma \vdash_L A$이고 $\neg A \in \Gamma$이면 $\Gamma$는 모순인 집합이다.
    - (vi) $\Gamma \cup \{A\}$와 $\Gamma \cup \{\neg A\}$가 둘 다 모순인 집합이면 $\Gamma$는 모순인 집합이다. 따라서 $\Gamma$가 무모순이면 $\Gamma \cup \{A\}$와 $\Gamma \cup \{\neg A\}$ 가운데 적어도 하나는 무모순이다.
12. (같음) $s$, $t$, $u$, $s_1, \dots, s_k$, $t_1, \dots, t_k$가 닫힌 $L(\mathfrak{a})$-항이라 하자.
    - (i) $\Gamma \vdash_L s \doteq t$이면 $\Gamma \vdash_L t \doteq s$이다.
    - (ii) $\Gamma \vdash_L s \doteq t$이고 $\Gamma \vdash_L t \doteq u$이면 $\Gamma \vdash_L s \doteq u$이다.
    - (iii) $f$가 $L(\mathfrak{a})$의 $k$자리 항 기호($k \ge 0$)이고 모든 $i \in \{1, \dots, k\}$에서 $\Gamma \vdash_L s_i \doteq t_i$이면 $\Gamma \vdash_L f s_1 \dots s_k \doteq f t_1 \dots t_k$이다.
    - (iv) $R$이 $L$의 $k$자리 관계 기호($k \ge 0$)이고 모든 $i \in \{1, \dots, k\}$에서 $\Gamma \vdash_L s_i \doteq t_i$이면 $\Gamma \cup \{R s_1 \dots s_k\} \vdash_L R t_1 \dots t_k$이다.
:::

:::english
Let $L$ be a language, $\Gamma, \Delta, \Theta \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$ and $A, B, C$ be $L(\mathfrak{a})$-sentences. $\Gamma \vdash_L A$ means $(\Gamma_0, A) \in \mathrm{Der}_L$ for some finite $\Gamma_0 \subseteq \Gamma$; $A$ is a **theorem** if $\emptyset \vdash_L A$; $\Gamma$ is **inconsistent** if $\Gamma \vdash_L \bot$ and **consistent** otherwise. These differ from the propositional notions. Then:

1. $(\Gamma_0, A) \in \mathrm{Der}_L$ implies $\Gamma_0 \vdash_L A$; $\vdash_L A$ iff $(\emptyset, A) \in \mathrm{Der}_L$.
2.–6. $\vdash_L$ is reflexive, monotone, transitive, satisfies multiple transitivity, and is finitary (so $\Gamma$ is consistent if all its finite subsets are).
7. Each rule has a $\vdash_L$-form; for $\operatorname{FV}(E) \subseteq \{x\}$: if $\Gamma \vdash_L E(\mathfrak{a}/x)$ with $\mathfrak{a}$ in neither $\Gamma$ nor $E$, then $\Gamma \vdash_L \forall x E$ (strong generalization); $\Gamma \vdash_L \forall x E$ gives $\Gamma \vdash_L E(t/x)$; $\Gamma \vdash_L E(t/x)$ gives $\Gamma \vdash_L \exists x E$; if $\Gamma \vdash_L \exists x E$ and $\Delta \cup \{E(\mathfrak{a}/x)\} \vdash_L C$ with $\mathfrak{a}$ in none of $\Delta$, $E$, $C$, then $\Gamma \cup \Delta \vdash_L C$; $\vdash_L t \doteq t$, and from $t_1 \doteq t_2$ and $E(t_1/x)$ (or $E(t_2/x)$) one gets $E(t_2/x)$ (or $E(t_1/x)$).
8. (Deduction theorem) $\Gamma \cup \{A\} \vdash_L B$ iff $\Gamma \vdash_L (A \to B)$.
9. For $\sigma : \mathrm{PVar} \to \mathrm{Sent}_{L(\mathfrak{a})}$ there is a unique $\hat{\sigma} : \mathrm{Frm} \to \mathrm{Sent}_{L(\mathfrak{a})}$ commuting with $\bot$ and the connectives and extending $\sigma$; if $\Pi \vdash D$ propositionally, then $\hat{\sigma}(\Pi) \vdash_L \hat{\sigma}(D)$.
10. All basic propositional derivations hold for $L(\mathfrak{a})$-sentences with $\vdash_L$.
11. Consistency and derivability are related as in the propositional case: (i) $\Gamma$ is inconsistent iff it derives every sentence iff it derives some $B$ and $\neg B$; (ii) if $\Gamma \vdash_L A$ and $\Gamma \cup \{A\}$ is inconsistent, so is $\Gamma$; (iii) $\Gamma \vdash_L A$ iff $\Gamma \cup \{\neg A\}$ is inconsistent; (iv) $\Gamma \vdash_L \neg A$ iff $\Gamma \cup \{A\}$ is inconsistent; (v) if $\Gamma \vdash_L A$ and $\neg A \in \Gamma$, $\Gamma$ is inconsistent; (vi) if both $\Gamma \cup \{A\}$ and $\Gamma \cup \{\neg A\}$ are inconsistent, so is $\Gamma$.
12. For closed terms, $\vdash_L$-derivable identity is symmetric and transitive, and if $\Gamma \vdash_L s_i \doteq t_i$ for all $i$, then $\Gamma \vdash_L f s_1 \dots s_k \doteq f t_1 \dots t_k$ and $\Gamma \cup \{R s_1 \dots s_k\} \vdash_L R t_1 \dots t_k$.
:::

## 증명

:::idea
(2)–(8)과 (11)은 명제 논리의 같은 진술과 증명의 줄거리가 같다. 판단의 맥락을 $\Gamma$의 유한 부분집합으로 잡고 규칙을 써서 나온 판단의 맥락이 말한 집합의 부분집합임을 확인한다. 양화사와 같음 규칙의 경우에는 고유 매개 상수 조건이 맥락 $\Gamma$에서 그 유한 부분집합으로 내려간다는 것을 확인한다. (9)는 명제 논리의 도출되는 판단에 대한 귀납이고, 그 열한 가지 경우는 모두 (7)의 연결사 판이 처리한다.
:::

:::hint
(9)의 버리는 가정이 있는 경우에는 상에 대해 $\hat{\sigma}(\Gamma) \subseteq \hat{\sigma}(\Gamma - \{D\}) \cup \{\hat{\sigma}(D)\}$를 쓴다. 등호가 아닐 수 있지만($\hat{\sigma}$가 단사가 아니면 $\Gamma - \{D\}$의 원소의 상이 $\hat{\sigma}(D)$일 수 있다), 단조 (3)만 쓰므로 포함으로 충분하다.
:::

:::hint
(12)의 (iii)은 인자를 왼쪽부터 하나씩 바꾼다. $u_j = f t_1 \dots t_j s_{j+1} \dots s_k$로 두고 $\Gamma \vdash_L u_0 \doteq u_j$를 $j$에 대한 귀납으로 보이며, 걸음마다 $u_0 \doteq f t_1 \dots t_j x s_{j+2} \dots s_k$에 같음 제거를 쓴다.
:::

:::proof
아래에서 [[identity-rules|같음 규칙]]을 "자연연역"으로, [[parameters-and-quantifier-rules|매개 상수와 양화사 규칙]]을 "규칙 항목"으로 줄여 부른다. 규칙 항목의 (1)과 자연연역의 (1)에 의해 전제의 맥락이 유한집합이면 모든 규칙의 꼴은 $R^L_{\mathrm{ND}}$의 원소이고, 자연연역의 (2)에 의해 전제가 모두 $\mathrm{Der}_L$의 원소이면 결론도 $\mathrm{Der}_L$의 원소이다. "규칙 ○○에 의해 $(\cdot, \cdot) \in \mathrm{Der}_L$"는 이 두 사실을 함께 쓴다는 뜻이다. 결론의 맥락은 자연연역의 (6)에 의해 유한집합이므로, $\vdash_L$을 얻으려면 그 맥락이 말한 집합의 부분집합임을 확인하면 된다. 집합의 포함과 합집합·차집합의 계산은 [[set-operations|합집합, 교집합, 차집합]]과 [[subset]]의 정의로 한다. "대입 (k)"는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 (k)이다.

**(1)** $\Gamma_0$은 $\Gamma_0$의 유한 부분집합이므로 첫 문장은 정의이다. $\emptyset$의 부분집합은 $\emptyset$뿐이므로 $\emptyset \vdash_L A$인 것은 정확히 $(\emptyset, A) \in \mathrm{Der}_L$일 때이다.

**(2)** $A \in \Gamma$이면 $\{A\} \subseteq \Gamma$는 유한집합이고 공리 $(\{A\}, A)$는 자연연역의 (2)에 의해 $\mathrm{Der}_L$의 원소이다.

**(3)** $(\Gamma_0, A) \in \mathrm{Der}_L$인 $\Gamma$의 유한 부분집합 $\Gamma_0$은 $\Gamma_0 \subseteq \Gamma \subseteq \Delta$이므로 $\Delta$의 유한 부분집합이다.

**(4)** $(\Gamma_0, A) \in \mathrm{Der}_L$인 $\Gamma$의 유한 부분집합 $\Gamma_0$과, $(\Delta_0, B) \in \mathrm{Der}_L$인 $\Delta \cup \{A\}$의 유한 부분집합 $\Delta_0$이 있다. 버리는 가정 $A$로 ${\to}\mathrm{I}$에 의해 $(\Delta_0 - \{A\}, (A \to B)) \in \mathrm{Der}_L$이고, 이것과 $(\Gamma_0, A)$에 ${\to}\mathrm{E}$를 써서 $((\Delta_0 - \{A\}) \cup \Gamma_0, B) \in \mathrm{Der}_L$이다. $\Delta_0 - \{A\} \subseteq \Delta$이고 $\Gamma_0 \subseteq \Gamma$이므로 이 맥락은 $\Gamma \cup \Delta$의 부분집합이다. "특히"는 $\Delta = \Gamma$로 두면 $\Gamma \cup \Gamma = \Gamma$이기 때문이다.

**(5)** 먼저 다음을 정수 $k \ge 0$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다.

> ($Q_k$) $\Delta_0$이 원소를 $k$개 갖는 $\Delta$의 부분집합이고 $\Gamma \cup \Delta_0 \vdash_L B$이면 $\Gamma \vdash_L B$이다.

$k = 0$이면 [[finite-set]]의 (F2)에 의해 $\Delta_0 = \emptyset$이므로 $Q_0$이 성립한다. $Q_k$를 가정하고 $\Delta_0$이 원소를 $k + 1$개 갖는 $\Delta$의 부분집합이며 $\Gamma \cup \Delta_0 \vdash_L B$라 하자. $\Delta_0$이 공집합이면 원소를 $0$개 가지므로 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 1에 의해 $k + 1 = 0$이 되어 어긋난다. 그래서 $\Delta_0$의 원소 $D$를 하나 잡을 수 있고, $\Delta_1 = \Delta_0 - \{D\}$는 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 원소를 $k$개 갖는 $\Delta$의 부분집합이며 $\Delta_0 = \Delta_1 \cup \{D\}$이다. 가정에 의해 $\Gamma \vdash_L D$이고 $(\Gamma \cup \Delta_1) \cup \{D\} \vdash_L B$이므로, (4)에 의해 $\Gamma \cup \Delta_1 \vdash_L B$이고 $Q_k$에 의해 $\Gamma \vdash_L B$이다.

이제 $\Delta \vdash_L B$이면 $(\Delta_0, B) \in \mathrm{Der}_L$인 $\Delta$의 유한 부분집합 $\Delta_0$이 있고, $\Delta_0$은 어떤 $k \ge 0$에 대해 원소를 $k$개 갖는다. (1)과 (3)에 의해 $\Gamma \cup \Delta_0 \vdash_L B$이므로 $Q_k$에 의해 $\Gamma \vdash_L B$이다.

**(6)** $\Gamma \vdash_L A$이면 $(\Gamma_0, A) \in \mathrm{Der}_L$인 $\Gamma$의 유한 부분집합 $\Gamma_0$이 있고 (1)에 의해 $\Gamma_0 \vdash_L A$이다. 거꾸로는 (3)이다. $A = \bot$으로 두면 첫째 "따라서"가 되고, 그 대우가 둘째 "따라서"이다.

**(7)** 각 경우에 전제의 $\vdash_L$이 주는 유한 부분집합을 $\Gamma_0 \subseteq \Gamma$, $\Delta_0$, $\Theta_0$으로 쓴다.

- (i)–(v) [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (6)의 증명에서 $\mathrm{Der}$를 $\mathrm{Der}_L$로, 논리식을 $L(\mathfrak{a})$-문장으로 바꾼 것이다. 예를 들어 (ii)의 둘째 문장에서는 $(\Gamma_0, (A \lor B))$, $(\Delta_0, C)$, $(\Theta_0, C) \in \mathrm{Der}_L$이고 $\Delta_0 \subseteq \Delta \cup \{A\}$, $\Theta_0 \subseteq \Theta \cup \{B\}$이다. $\lor\mathrm{E}$에 의해 $(\Gamma_0 \cup (\Delta_0 - \{A\}) \cup (\Theta_0 - \{B\}), C) \in \mathrm{Der}_L$이고 이 맥락은 $\Gamma \cup \Delta \cup \Theta$의 부분집합이다. 나머지 문장도 각각 $\land\mathrm{I}$, $\land\mathrm{E}$, $\lor\mathrm{I}$, ${\to}\mathrm{I}$(버리는 가정 $A$), ${\to}\mathrm{E}$, $\neg\mathrm{I}$(버리는 가정 $A$), $\neg\mathrm{E}$, $\bot\mathrm{I}$, $\bot\mathrm{C}$(버리는 가정 $\neg A$)를 한 번 쓰고, $\Gamma_0 \subseteq \Gamma \cup \{A\}$이면 $\Gamma_0 - \{A\} \subseteq \Gamma$임을 쓴다.
- (vi) $(\Gamma_0, E(\mathfrak{a}/x)) \in \mathrm{Der}_L$이라 하자. $\Gamma_0$의 원소는 $\Gamma$의 원소이므로 $\mathfrak{a}$는 $\Gamma_0$에 나오지 않고, $E$에도 나오지 않는다. 그래서 고유 매개 상수 조건이 성립하고, $\forall\mathrm{I}$에 의해 $(\Gamma_0, \forall x E) \in \mathrm{Der}_L$이다. 따라서 $\Gamma \vdash_L \forall x E$이다. "따라서"와 둘째 문장: $(\Gamma_0, \forall x E) \in \mathrm{Der}_L$이면 $\forall\mathrm{E}$에 의해 $(\Gamma_0, E(t/x)) \in \mathrm{Der}_L$이다.
- (vii) $(\Gamma_0, E(t/x)) \in \mathrm{Der}_L$이면 $\exists\mathrm{I}$에 의해 $(\Gamma_0, \exists x E) \in \mathrm{Der}_L$이다. 둘째 문장에서는 $(\Gamma_0, \exists x E)$, $(\Delta_0, C) \in \mathrm{Der}_L$이고 $\Delta_0 \subseteq \Delta \cup \{E(\mathfrak{a}/x)\}$이다. 그러면 $\Delta_0 - \{E(\mathfrak{a}/x)\} \subseteq \Delta$이므로 $\mathfrak{a}$는 $\Delta_0 - \{E(\mathfrak{a}/x)\}$에 나오지 않고, 가정에 의해 $E$에도 $C$에도 나오지 않는다. 고유 매개 상수 조건이 성립하므로 $\exists\mathrm{E}$에 의해 $(\Gamma_0 \cup (\Delta_0 - \{E(\mathfrak{a}/x)\}), C) \in \mathrm{Der}_L$이고, 이 맥락은 $\Gamma \cup \Delta$의 부분집합이다.
- (viii) 자연연역의 (2)에 의해 $(\emptyset, t \doteq t) \in \mathrm{Der}_L$이므로 (1)에 의해 $\vdash_L t \doteq t$이다. $(\Gamma_0, t_1 \doteq t_2)$, $(\Delta_0, E(t_1/x)) \in \mathrm{Der}_L$이면 $=\mathrm{E}$의 첫째 꼴에 의해 $(\Gamma_0 \cup \Delta_0, E(t_2/x)) \in \mathrm{Der}_L$이고, $(\Delta_0, E(t_2/x)) \in \mathrm{Der}_L$이면 둘째 꼴에 의해 $(\Gamma_0 \cup \Delta_0, E(t_1/x)) \in \mathrm{Der}_L$이다. 맥락은 $\Gamma \cup \Delta$의 부분집합이다.

**(8)** $\Gamma \cup \{A\} \vdash_L B$이면 (7)의 (iii)의 첫 문장에 의해 $\Gamma \vdash_L (A \to B)$이다. 거꾸로 $\Gamma \vdash_L (A \to B)$이면 (2)에 의해 $\{A\} \vdash_L A$이므로 (7)의 (iii)의 둘째 문장에 의해 $\Gamma \cup \{A\} \vdash_L B$이다.

**(9)** $\bot$은 $L(\mathfrak{a})$-문장이고([[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (5)), 같은 항목의 (4)에 의해 $L(\mathfrak{a})$-문장 $C$, $C'$에서 $\neg C$와 $(C \ast C')$도 $L(\mathfrak{a})$-문장이다. 그래서 [[recursion-on-propositional-formulas|명제 논리식 위의 재귀]]의 (3)을 $Y = \mathrm{Sent}_{L(\mathfrak{a})}$, $y_\bot = \bot$, $v = \sigma$, $N(C) = \neg C$, $M_\ast(C, C') = (C \ast C')$에 쓰면 그런 $\hat{\sigma}$가 정확히 하나 있다.

상([[image-and-preimage|상과 역상]])에 대해 정의에서 바로 다음을 확인한다. $\Pi, \Pi' \subseteq \mathrm{Frm}$이고 $D \in \mathrm{Frm}$이면 $\hat{\sigma}(\{D\}) = \{\hat{\sigma}(D)\}$, $\hat{\sigma}(\emptyset) = \emptyset$, $\hat{\sigma}(\Pi \cup \Pi') = \hat{\sigma}(\Pi) \cup \hat{\sigma}(\Pi')$이고, $\Pi \subseteq \Pi'$이면 $\hat{\sigma}(\Pi) \subseteq \hat{\sigma}(\Pi')$이며, $\hat{\sigma}(\Pi) \subseteq \hat{\sigma}(\Pi - \{D\}) \cup \{\hat{\sigma}(D)\}$이다(마지막 것은 $\Pi$의 원소가 $D$이거나 $\Pi - \{D\}$의 원소이기 때문이다).

판단 $(\Pi_0, D)$에 관한 성질 "$\hat{\sigma}(\Pi_0) \vdash_L \hat{\sigma}(D)$"를 $P$라 하고 [[natural-deduction-propositional|명제 논리의 자연연역]]의 (3)으로 $\mathrm{Der}$의 모든 원소가 $P$를 가짐을 보인다. 그 (a)는 첫째 경우이고, (b)는 나머지 경우들이다. 아래에서 $\Pi$, $\Pi'$, $\Pi''$은 $\mathrm{Frm}$의 유한 부분집합, $D$, $D'$, $D''$은 명제 논리식이고, 전제는 $P$를 가진다고 한다. $\hat{\sigma}$가 $\bot$과 연결사를 그대로 옮기므로 예를 들어 $\hat{\sigma}((D \land D')) = (\hat{\sigma}(D) \land \hat{\sigma}(D'))$이다.

- 공리 $(\{D\}, D)$: $\hat{\sigma}(\{D\}) = \{\hat{\sigma}(D)\}$이므로 (2)에 의해 $P$를 가진다.
- $\land\mathrm{I}$: $\hat{\sigma}(\Pi) \vdash_L \hat{\sigma}(D)$, $\hat{\sigma}(\Pi') \vdash_L \hat{\sigma}(D')$이면 (7)의 (i)에 의해 $\hat{\sigma}(\Pi) \cup \hat{\sigma}(\Pi') = \hat{\sigma}(\Pi \cup \Pi') \vdash_L (\hat{\sigma}(D) \land \hat{\sigma}(D'))$이다.
- $\land\mathrm{E}$, $\lor\mathrm{I}$, ${\to}\mathrm{E}$, $\neg\mathrm{E}$, $\bot\mathrm{I}$: 각각 (7)의 (i), (ii)의 첫 문장, (iii)의 둘째 문장, (iv)의 둘째 문장, (v)의 첫 문장을 쓰고, 맥락이 둘이면 $\hat{\sigma}(\Pi \cup \Pi') = \hat{\sigma}(\Pi) \cup \hat{\sigma}(\Pi')$를 쓴다.
- $\lor\mathrm{E}$: $\hat{\sigma}(\Pi) \vdash_L (\hat{\sigma}(D) \lor \hat{\sigma}(D'))$, $\hat{\sigma}(\Pi') \vdash_L \hat{\sigma}(D'')$, $\hat{\sigma}(\Pi'') \vdash_L \hat{\sigma}(D'')$라 하자. $\hat{\sigma}(\Pi') \subseteq \hat{\sigma}(\Pi' - \{D\}) \cup \{\hat{\sigma}(D)\}$이므로 (3)에 의해 $\hat{\sigma}(\Pi' - \{D\}) \cup \{\hat{\sigma}(D)\} \vdash_L \hat{\sigma}(D'')$이고, 같은 방법으로 $\hat{\sigma}(\Pi'' - \{D'\}) \cup \{\hat{\sigma}(D')\} \vdash_L \hat{\sigma}(D'')$이다. (7)의 (ii)의 둘째 문장에 의해 $\hat{\sigma}(\Pi) \cup \hat{\sigma}(\Pi' - \{D\}) \cup \hat{\sigma}(\Pi'' - \{D'\}) \vdash_L \hat{\sigma}(D'')$이고, 이 집합은 결론의 맥락 $\Pi \cup (\Pi' - \{D\}) \cup (\Pi'' - \{D'\})$의 상이다.
- ${\to}\mathrm{I}$와 $\neg\mathrm{I}$(버리는 가정 $D$): $\hat{\sigma}(\Pi) \vdash_L \hat{\sigma}(D')$(또는 $\bot$)이면 위와 같이 $\hat{\sigma}(\Pi - \{D\}) \cup \{\hat{\sigma}(D)\} \vdash_L \hat{\sigma}(D')$(또는 $\bot$)이고, (7)의 (iii)(또는 (iv))의 첫 문장에 의해 $\hat{\sigma}(\Pi - \{D\}) \vdash_L (\hat{\sigma}(D) \to \hat{\sigma}(D'))$(또는 $\neg \hat{\sigma}(D)$)이다.
- $\bot\mathrm{C}$(버리는 가정 $\neg D$): $\hat{\sigma}(\Pi) \vdash_L \bot$이면 $\hat{\sigma}(\neg D) = \neg \hat{\sigma}(D)$이므로 위와 같이 $\hat{\sigma}(\Pi - \{\neg D\}) \cup \{\neg \hat{\sigma}(D)\} \vdash_L \bot$이고, (7)의 (v)의 둘째 문장에 의해 $\hat{\sigma}(\Pi - \{\neg D\}) \vdash_L \hat{\sigma}(D)$이다.

따라서 $\mathrm{Der}$의 모든 원소가 $P$를 가진다. 이제 $\Pi \vdash D$이면 $(\Pi_0, D) \in \mathrm{Der}$인 $\Pi$의 유한 부분집합 $\Pi_0$이 있고, $\hat{\sigma}(\Pi_0) \vdash_L \hat{\sigma}(D)$이며 $\hat{\sigma}(\Pi_0) \subseteq \hat{\sigma}(\Pi)$이므로 (3)에 의해 $\hat{\sigma}(\Pi) \vdash_L \hat{\sigma}(D)$이다.

**(10)** $p_1 = (1, 1)$과 $n \ge 2$인 $p_n = (1, n)$은 서로 다른 명제 변수이므로, $\sigma(p_1) = A$이고 $n \ge 2$에서 $\sigma(p_n) = B$인 함수 $\sigma : \mathrm{PVar} \to \mathrm{Sent}_{L(\mathfrak{a})}$가 있다([[function]]). 그러면 $\hat{\sigma}(p_1) = A$, $\hat{\sigma}(p_2) = B$이고, $\hat{\sigma}$가 $\bot$과 연결사를 그대로 옮기므로 $p_1$, $p_2$로 만든 명제 논리식을 $\hat{\sigma}$로 옮기면 그 식의 $p_1$, $p_2$ 자리에 $A$, $B$가 들어간 문장이 된다. 예를 들어 $\hat{\sigma}(((p_1 \lor p_2) \to \neg p_1)) = ((A \lor B) \to \neg A)$이다. [[basic-derivations-propositional|명제 논리의 기본 도출]]의 각 진술을 $A = p_1$, $B = p_2$로 쓴 것, 예를 들어 $\{(p_1 \lor p_2), \neg p_1\} \vdash p_2$에 (9)를 쓰면 $\hat{\sigma}(\{(p_1 \lor p_2), \neg p_1\}) = \{(A \lor B), \neg A\} \vdash_L B$이다. 왼쪽이 공집합인 진술에서는 $\hat{\sigma}(\emptyset) = \emptyset$이다.

**(11)** 아래에서 "규칙 판"은 (7)이다.

- (i) (a)에서 (b): (7)의 (v)의 첫 문장이다. (b)에서 (c): $B = \bot$로 두면 $\Gamma \vdash_L \bot$이고, $\neg \bot$도 $L(\mathfrak{a})$-문장이므로 (b)에 의해 $\Gamma \vdash_L \neg \bot$이다. (c)에서 (a): (7)의 (iv)의 둘째 문장에 의해 $\Gamma \cup \Gamma = \Gamma \vdash_L \bot$이다.
- (ii) $\Gamma \vdash_L A$이고 $\Gamma \cup \{A\} \vdash_L \bot$이면 (4)의 "특히"에 의해 $\Gamma \vdash_L \bot$이다. 둘째 문장은 대우이다.
- (iii) $\Gamma \vdash_L A$이면 (3)에 의해 $\Gamma \cup \{\neg A\} \vdash_L A$이고 (2)에 의해 $\Gamma \cup \{\neg A\} \vdash_L \neg A$이므로, (7)의 (iv)의 둘째 문장에 의해 $\Gamma \cup \{\neg A\} \vdash_L \bot$이다. 거꾸로는 (7)의 (v)의 둘째 문장이다.
- (iv) $\Gamma \vdash_L \neg A$이면 (3)에 의해 $\Gamma \cup \{A\} \vdash_L \neg A$이고 (2)에 의해 $\Gamma \cup \{A\} \vdash_L A$이므로 (7)의 (iv)의 둘째 문장에 의해 $\Gamma \cup \{A\} \vdash_L \bot$이다. 거꾸로는 (7)의 (iv)의 첫 문장이다.
- (v) (2)에 의해 $\Gamma \vdash_L \neg A$이므로 (i)의 (c)에서 (a)로 가는 부분에 의해 $\Gamma$는 모순인 집합이다.
- (vi) $\Gamma \cup \{\neg A\}$가 모순인 집합이므로 (iii)에 의해 $\Gamma \vdash_L A$이고, $\Gamma \cup \{A\}$가 모순인 집합이므로 (ii)에 의해 $\Gamma$는 모순인 집합이다. 둘째 문장은 대우이다.

**(12)** 변수 $x_1$을 쓴다. 닫힌 항 $r$, $r'$에서 대입 (1)에 의해 $r(r'/x_1) = r$이고, $\langle x_1 \rangle(r'/x_1) = r'$이며, 항 $f r_1 \dots r_k$와 원자 논리식 $R r_1 \dots r_k$, ${\doteq}\, r_1 r_2$에 대입하는 것은 각 $r_i$에 대입하는 것이다(대입의 정의). [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (2)에 의해, $x_1$ 하나와 닫힌 항들로 만든 항과 원자 논리식의 $\operatorname{FV}$는 $\{x_1\}$이다.

- (i) $E = (x_1 \doteq s)$로 두면 $E(s/x_1) = (s \doteq s)$, $E(t/x_1) = (t \doteq s)$이다. $\Gamma \vdash_L s \doteq t$이고 (7)의 (viii)에 의해 $\emptyset \vdash_L s \doteq s$이므로, (7)의 (viii)의 같음 제거에 의해 $\Gamma \cup \emptyset = \Gamma \vdash_L t \doteq s$이다.
- (ii) $E = (s \doteq x_1)$로 두면 $E(t/x_1) = (s \doteq t)$, $E(u/x_1) = (s \doteq u)$이다. $\Gamma \vdash_L t \doteq u$와 $\Gamma \vdash_L E(t/x_1)$에 (7)의 (viii)을 쓰면 $\Gamma \vdash_L s \doteq u$이다.
- (iii) $j \in \{0, \dots, k\}$에서 $u_j = f t_1 \dots t_j s_{j+1} \dots s_k$로 두면 [[term-and-first-order-formula|항과 1차 논리식]]의 (5)에 의해 닫힌 $L(\mathfrak{a})$-항이고, $u_0 = f s_1 \dots s_k$, $u_k = f t_1 \dots t_k$이다. "$j \le k$이면 $\Gamma \vdash_L u_0 \doteq u_j$"를 $j$에 대한 수학적 귀납법으로 보인다. $j = 0$이면 (7)의 (viii)과 (3)에 의해 성립한다. $j < k$이고 $\Gamma \vdash_L u_0 \doteq u_j$라 하자. $w_j = f t_1 \dots t_j x_1 s_{j+2} \dots s_k$는 $\operatorname{FV}(w_j) = \{x_1\}$인 $L(\mathfrak{a})$-항이고, $E_j = (u_0 \doteq w_j)$로 두면 $\operatorname{FV}(E_j) = \{x_1\}$, $E_j(s_{j+1}/x_1) = (u_0 \doteq u_j)$, $E_j(t_{j+1}/x_1) = (u_0 \doteq u_{j+1})$이다. $\Gamma \vdash_L s_{j+1} \doteq t_{j+1}$과 $\Gamma \vdash_L E_j(s_{j+1}/x_1)$에 (7)의 (viii)을 쓰면 $\Gamma \vdash_L u_0 \doteq u_{j+1}$이다. $j = k$로 두면 된다.
- (iv) $v_j = R t_1 \dots t_j s_{j+1} \dots s_k$로 두고 $\Gamma' = \Gamma \cup \{v_0\}$라 하자. "$j \le k$이면 $\Gamma' \vdash_L v_j$"를 귀납으로 보인다. $j = 0$이면 (2)이다. $j < k$이고 $\Gamma' \vdash_L v_j$이면, $D_j = R t_1 \dots t_j x_1 s_{j+2} \dots s_k$는 $\operatorname{FV}(D_j) = \{x_1\}$인 원자 $L(\mathfrak{a})$-논리식이고 $D_j(s_{j+1}/x_1) = v_j$, $D_j(t_{j+1}/x_1) = v_{j+1}$이다. (3)에 의해 $\Gamma' \vdash_L s_{j+1} \doteq t_{j+1}$이므로 (7)의 (viii)에 의해 $\Gamma' \vdash_L v_{j+1}$이다. $v_0 = R s_1 \dots s_k$, $v_k = R t_1 \dots t_k$이다.
:::

## 예시와 반례

아래에서 $L = \{\dot{P}, \dot{Q}\}$이고, $\dot{P} = R^1_1$과 $\dot{Q} = R^1_2$는 한 자리 관계 기호입니다. 이 언어에는 상수 기호가 없습니다.

:::example[모든 것에서 어떤 것으로]
$\forall x_1 \dot{P}(x_1) \vdash_L \exists x_1 \dot{P}(x_1)$입니다. (2)에 의해 $\{\forall x_1 \dot{P}(x_1)\} \vdash_L \forall x_1 \dot{P}(x_1)$이고, (7)의 (vi)의 둘째 문장을 닫힌 항 $\mathfrak{a}_1$에 써서 $\{\forall x_1 \dot{P}(x_1)\} \vdash_L \dot{P}(\mathfrak{a}_1)$, (7)의 (vii)의 첫 문장으로 $\{\forall x_1 \dot{P}(x_1)\} \vdash_L \exists x_1 \dot{P}(x_1)$입니다. $L$에 상수 기호가 없어도 매개 상수 $\mathfrak{a}_1$이 닫힌 $L(\mathfrak{a})$-항이므로 이 도출이 됩니다.
:::

:::example[있음에서 있음으로]
$\exists x_1 (\dot{P}(x_1) \land \dot{Q}(x_1)) \vdash_L \exists x_1 \dot{P}(x_1)$입니다. $E = (\dot{P}(x_1) \land \dot{Q}(x_1))$, $C = \exists x_1 \dot{P}(x_1)$로 둡니다. (2)와 (7)의 (i)에 의해 $\{E(\mathfrak{a}_1/x_1)\} \vdash_L \dot{P}(\mathfrak{a}_1)$이고, (7)의 (vii)의 첫 문장으로 $\emptyset \cup \{E(\mathfrak{a}_1/x_1)\} \vdash_L C$입니다. $\mathfrak{a}_1$은 $\emptyset$에도, $E$에도, $C$에도 나오지 않으므로 (7)의 (vii)의 둘째 문장을 $\Gamma = \{\exists x_1 E\}$, $\Delta = \emptyset$에 쓰면 $\{\exists x_1 E\} \vdash_L C$입니다.
:::

:::example[매개 상수가 든 모순인 집합]
$\Gamma = \{\forall x_1 \dot{P}(x_1), \neg \dot{P}(\mathfrak{a}_1)\}$은 모순인 집합입니다. (2)와 (7)의 (vi)의 둘째 문장으로 $\Gamma \vdash_L \dot{P}(\mathfrak{a}_1)$이고, $\neg \dot{P}(\mathfrak{a}_1) \in \Gamma$이므로 (11)의 (v)에 의해 $\Gamma \vdash_L \bot$입니다.
:::

:::counterexample[명제 논리의 $\vdash$와 $\vdash_L$은 다른 관계]
$\vdash (p_1 \to p_1)$은 명제 논리의 정리이지만, $(p_1 \to p_1)$에는 명제 변수 $p_1$이 나오므로 [[term-and-first-order-formula|항과 1차 논리식]]의 (6)에 의해 $L(\mathfrak{a})$-논리식이 아니고, "$\vdash_L (p_1 \to p_1)$"은 뜻이 없습니다. 거꾸로 $\{\dot{P}(\mathfrak{a}_1)\} \vdash_L \dot{P}(\mathfrak{a}_1)$이지만, $\dot{P}(\mathfrak{a}_1) = \langle \dot{P}, \mathfrak{a}_1 \rangle$의 첫째 기호 $\dot{P}$는 $\bot$도 명제 변수도 연결사도 아니므로 [[propositional-formula|명제 논리식]]의 (3)에 의해 명제 논리식이 아니고, 명제 논리의 $\vdash$로는 말할 수 없습니다. 두 관계를 잇는 것은 (9)입니다. 예를 들어 $\sigma(p_1) = \dot{P}(\mathfrak{a}_1)$인 $\sigma$로 $\vdash (p_1 \to p_1)$을 옮기면 $\vdash_L (\dot{P}(\mathfrak{a}_1) \to \dot{P}(\mathfrak{a}_1))$입니다.
:::

## 확인 질문

:::check[$\vdash_L (\dot{Q}(\mathfrak{a}_1) \to \dot{Q}(\mathfrak{a}_1))$일 때 $\{\dot{P}(\mathfrak{a}_1)\} \vdash_L \forall x_1 (\dot{Q}(x_1) \to \dot{Q}(x_1))$인가?]
그렇습니다. 매개 상수 $\mathfrak{a}_1$이 맥락 $\{\dot{P}(\mathfrak{a}_1)\}$에 나오므로 (7)의 (vi)을 이 집합에 바로 쓸 수는 없습니다. 하지만 $\mathfrak{a}_1$은 공집합에도 $E = (\dot{Q}(x_1) \to \dot{Q}(x_1))$에도 나오지 않으므로 (7)의 (vi)을 $\Gamma = \emptyset$에 써서 $\vdash_L \forall x_1 E$를 얻고, (3)에 의해 $\{\dot{P}(\mathfrak{a}_1)\} \vdash_L \forall x_1 E$입니다.
:::

:::check[(12)의 (iii)에서 $k = 0$이면 무엇을 말하는가?]
$f$가 상수 기호나 매개 상수 $c$이고, 가정은 아무것도 요구하지 않으며, 결론은 $\Gamma \vdash_L c \doteq c$입니다. 이것은 (7)의 (viii)의 $\vdash_L c \doteq c$와 (3)에서 나옵니다. 증명의 귀납에서도 $u_0 = u_k = \langle c \rangle$이므로 $j = 0$의 경우만 남습니다.
:::

---
title: 같음 규칙
title_en: Identity Rules
aliases: [같음 도입, 같음 제거, 1차 논리의 자연연역, 1차 논리의 도출되는 판단, 1차 논리의 도출, identity introduction, identity elimination, natural deduction for first-order logic]
kind: definition
field: logic-foundations
msc: ["03F03", "03B10"]
level: undergrad
summary: 전제 없이 닫힌 항 t 에 대해 (∅, t ≐ t) 를 주는 같음 도입과, t₁ ≐ t₂ 와 A(t₁/x) 에서 A(t₂/x) 를 주는 같음 제거(방향을 바꾼 꼴도)를 정의하고, 연결사 규칙·양화사 규칙·같음 규칙에 대한 공리의 닫힘 Der_L 을 1차 논리의 자연연역이라 한다. 귀납 원리와 거꾸로 읽기, 도출, 같음의 대칭과 추이를 진술한다.
requires: [parameters-and-quantifier-rules, natural-deduction-propositional, closure-under-operations, first-order-language, term-and-first-order-formula, free-variables-and-sentences, substitution-of-closed-terms, string-of-symbols, set-operations, finite-set, disjoint-union-count]
sources:
  - ref: open-logic-project-text
    loc: "Derivations with Identity 절, 규칙 =I 와 =E, Example(라이프니츠 법칙)과 그 뒤의 Problem, content/first-order-logic/natural-deduction/identity.tex:13–57; 같은 절의 Problem, identity.tex:114–122; Rules for ∃ 뒤의 설명, content/first-order-logic/natural-deduction/quantifier-rules.tex:73–77; Natural Deduction 장의 1차판 구성, content/first-order-logic/natural-deduction/natural-deduction.tex:20–51; Derivations 절, Definition Derivation, content/first-order-logic/natural-deduction/derivations.tex:15–43"
    checked: original
    note: "출처의 같음 규칙(identity.tex:15–34)은 전제가 없는 =I(t = t)와, t₁ = t₂ 와 A(t₁) 에서 A(t₂) 를, t₁ = t₂ 와 A(t₂) 에서 A(t₁) 을 주는 두 꼴의 =E 이고, t, t₁, t₂ 는 닫힌 항이다(36–38행). 출처는 =I 가 '가정 없이' t = t 를 준다고 적는다(37–38행). 이 항목은 =I 를 전제가 빈 기호열인 규칙으로 두었고(closure-under-operations 는 전제가 없는 규칙을 허락한다), 그래서 (∅, t ≐ t) 는 공리가 아니면서 길이 1 인 도출을 갖는다. 출처의 A(t₁) 은 자유변수 x 를 품는 논리식 A(x) 에 t₁ 을 대입한 것을 줄인 표기이고(quantifier-rules.tex:64–66 의 약속), 이 항목은 이것을 FV(A) ⊆ {x} 인 A 와 대입 A(t₁/x) 로 적었다. 출처의 같음 기호 = 는 이 사이트의 ≐ 이다(first-order-language). 1차판 자연연역은 명제 규칙, 양화사 규칙, 같음 규칙을 모은 것이고(natural-deduction.tex:20–51 이 FOL 태그로 quantifier-rules 와 identity 를 넣는다), 출처의 도출은 문장의 나무이다(derivations.tex:23–43). 이 항목은 natural-deduction-propositional 과 같이 판단의 닫힘과 형성열로 정의했다. (7)의 대칭과 추이는 출처가 Problem 으로 남긴 것(identity.tex:52–57, 전칭 문장 ∀x∀y(x = y → y = x) 와 ∀x∀y∀z((x = y ∧ y = z) → x = z) 의 도출)을 닫힌 항의 판단으로 적은 것이다. 예 '라이프니츠 법칙'은 출처의 Example(identity.tex:40–50, A(s), s = t ⊢ A(t))과 같은 도출이고, 같은 절의 Problem(114–122행)의 첫 식 ∀x∀y((x = y ∧ A(x)) → A(y)) 는 이것을 전칭 문장으로 적은 것이다. 예 '대칭의 도출'은 (7)의 증명을 t = 𝔞₂, s = 𝔞₁ 에 쓴 것이다. 반례 '대칭은 규칙이 아니다'는 출처가 대칭을 Problem 으로 남긴 것(52–57행)과 같은 발상이다. 예 '일부만 바꾸기'는 출처가 ∃I 에 대해 전제의 t 가 나오는 자리를 '하나 이상, 그러나 꼭 전부는 아니게' 바꿀 수 있다고 적는 대목(quantifier-rules.tex:73–77)과 같은 발상을 =E 에 쓴 것이다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(헨킨 걸음과 건전성의 ∃E 경우, 반례 대입)"
updated: 2026-12-16
---

:::statement
판단, 맥락, $\mathrm{Jdg}_L$, 공리 $\mathrm{Ax}_L$, 연결사 규칙 $R^L_{\mathrm{c}}$, 양화사 규칙 $R^L_{\mathrm{q}}$, 버리는 가정, 고유 매개 상수 조건은 [[parameters-and-quantifier-rules|매개 상수와 양화사 규칙]]의 것이다. 닫힌 항, 같음 기호 $\doteq$와 화면 표기 $t_1 \doteq t_2$는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이고, $\operatorname{FV}$와 $\mathrm{Sent}_M$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이며, 대입 $A(t/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이다. 규칙, 닫힘 $\operatorname{Clo}_R$, 형성열은 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 것이다. 아래에서 $L$은 언어이고, $J$는 $L$의 판단이다.

**같음 규칙.** $\mathrm{Jdg}_L$ 위의 규칙 가운데 아래 두 가지 꼴 중 하나인 것 전체의 집합을 $R^L_{=}$로 쓰고, 그 원소를 **같음 규칙**이라 한다. 여기서 $t$, $t_1$, $t_2$는 닫힌 $L(\mathfrak{a})$-항, $x$는 변수, $A$는 $\operatorname{FV}(A) \subseteq \{x\}$인 $L(\mathfrak{a})$-논리식, $\Gamma$, $\Delta$는 $\mathrm{Sent}_{L(\mathfrak{a})}$의 유한 부분집합이다.

- ($=\mathrm{I}$, 같음 도입) 전제 없이 $(\emptyset, t \doteq t)$. 곧 규칙 $(\varepsilon, (\emptyset, t \doteq t))$이다($\varepsilon$은 빈 기호열).
- ($=\mathrm{E}$, 같음 제거) $(\Gamma, t_1 \doteq t_2)$와 $(\Delta, A(t_1/x))$에서 $(\Gamma \cup \Delta, A(t_2/x))$. 또 $(\Gamma, t_1 \doteq t_2)$와 $(\Delta, A(t_2/x))$에서 $(\Gamma \cup \Delta, A(t_1/x))$.

**1차 논리의 자연연역.** $R^L_{\mathrm{ND}} = R^L_{\mathrm{c}} \cup R^L_{\mathrm{q}} \cup R^L_{=}$로 두고, 공리의 닫힘
$$\mathrm{Der}_L = \operatorname{Clo}_{R^L_{\mathrm{ND}}}(\mathrm{Ax}_L) \subseteq \mathrm{Jdg}_L$$
을 **$L$의 (1차 논리의) 자연연역**이라 하며, 그 원소를 **도출되는 판단**이라 한다. $(R^L_{\mathrm{ND}}, \mathrm{Ax}_L)$-형성열을 **도출**이라 하고, $J$의 $(R^L_{\mathrm{ND}}, \mathrm{Ax}_L)$-형성열을 **$J$의 도출**이라 한다. $\mathrm{Der}_L$은 판단이 문장으로 이루어진 집합이고 [[natural-deduction-propositional|명제 논리의 자연연역]]의 $\mathrm{Der}$와 다른 집합이다.

다음이 성립한다.

1. (규칙의 결론도 판단이다) $=\mathrm{I}$와 $=\mathrm{E}$의 꼴에서 전제가 $\mathrm{Jdg}_L$의 원소이면 결론도 $\mathrm{Jdg}_L$의 원소이고, 따라서 각 꼴은 $R^L_{=}$의 원소이다. $t_1 \doteq t_2$는 $L(\mathfrak{a})$-문장이다.
2. (닫혀 있다) 공리는 모두 $\mathrm{Der}_L$의 원소이다. $R^L_{\mathrm{ND}}$의 규칙의 전제가 모두 $\mathrm{Der}_L$의 원소이면 그 결론도 $\mathrm{Der}_L$의 원소이다. 특히 모든 닫힌 $L(\mathfrak{a})$-항 $t$에서 $(\emptyset, t \doteq t) \in \mathrm{Der}_L$이다.
3. ($\mathrm{Der}_L$에 대한 귀납) $P$가 판단에 관한 성질이고 다음 두 조건이 성립하면 $\mathrm{Der}_L$의 모든 원소가 $P$를 가진다.
   - (a) 모든 공리가 $P$를 가진다.
   - (b) $R^L_{\mathrm{ND}}$의 규칙의 전제가 모두 $\mathrm{Der}_L$의 원소이고 $P$를 가지면 그 결론이 $P$를 가진다. 여기에는 전제가 없는 $=\mathrm{I}$도 들어 있으므로, (b)는 모든 $(\emptyset, t \doteq t)$가 $P$를 가진다는 것을 포함한다.
4. (거꾸로 읽기) $\mathrm{Der}_L$의 원소는 공리이거나, 전제가 모두 $\mathrm{Der}_L$의 원소인 $R^L_{\mathrm{ND}}$의 규칙의 결론이다.
5. (도출) $J \in \mathrm{Der}_L$인 것은 정확히 $J$의 도출이 있을 때이다. 도출에 나오는 판단은 모두 $\mathrm{Der}_L$의 원소이다.
6. (맥락은 유한하다) $(\Gamma', A) \in \mathrm{Der}_L$이면 $\Gamma'$은 $\mathrm{Sent}_{L(\mathfrak{a})}$의 유한 부분집합이고 $A$는 $L(\mathfrak{a})$-문장이다.
7. (대칭과 추이) $s$, $t$, $u$가 닫힌 $L(\mathfrak{a})$-항이고 $\Gamma$, $\Delta$가 $\mathrm{Sent}_{L(\mathfrak{a})}$의 유한 부분집합이라 하자.
   - (i) $(\Gamma, s \doteq t) \in \mathrm{Der}_L$이면 $(\Gamma, t \doteq s) \in \mathrm{Der}_L$이다.
   - (ii) $(\Gamma, s \doteq t) \in \mathrm{Der}_L$이고 $(\Delta, t \doteq u) \in \mathrm{Der}_L$이면 $(\Gamma \cup \Delta, s \doteq u) \in \mathrm{Der}_L$이다.

   특히 $(\{s \doteq t\}, t \doteq s)$와 $(\{s \doteq t, t \doteq u\}, s \doteq u)$는 $\mathrm{Der}_L$의 원소이다.
:::

:::english
Let $L$ be a language. The **identity rules** $R^L_{=}$ are, for closed $L(\mathfrak{a})$-terms $t, t_1, t_2$, a variable $x$, an $L(\mathfrak{a})$-formula $A$ with $\operatorname{FV}(A) \subseteq \{x\}$ and finite $\Gamma, \Delta \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$:

- ($=\mathrm{I}$) with no premises, $(\emptyset, t \doteq t)$, i.e. the rule $(\varepsilon, (\emptyset, t \doteq t))$;
- ($=\mathrm{E}$) $(\Gamma, t_1 \doteq t_2)$, $(\Delta, A(t_1/x))$ to $(\Gamma \cup \Delta, A(t_2/x))$; and $(\Gamma, t_1 \doteq t_2)$, $(\Delta, A(t_2/x))$ to $(\Gamma \cup \Delta, A(t_1/x))$.

With $R^L_{\mathrm{ND}} = R^L_{\mathrm{c}} \cup R^L_{\mathrm{q}} \cup R^L_{=}$, **natural deduction** for $L$ is $\mathrm{Der}_L = \operatorname{Clo}_{R^L_{\mathrm{ND}}}(\mathrm{Ax}_L)$, whose elements are the **derivable judgments**; a **derivation** is an $(R^L_{\mathrm{ND}}, \mathrm{Ax}_L)$-formation sequence. $\mathrm{Der}_L$ is different from the propositional $\mathrm{Der}$. Then:

1. Conclusions of the identity rules are judgments; $t_1 \doteq t_2$ is an $L(\mathfrak{a})$-sentence.
2. Axioms lie in $\mathrm{Der}_L$, and $\mathrm{Der}_L$ is closed under $R^L_{\mathrm{ND}}$; in particular $(\emptyset, t \doteq t) \in \mathrm{Der}_L$.
3. (Induction) If a property holds for all axioms and is preserved by every rule of $R^L_{\mathrm{ND}}$ whose premises lie in $\mathrm{Der}_L$ (including the premise-free $=\mathrm{I}$), it holds on $\mathrm{Der}_L$.
4. Every element of $\mathrm{Der}_L$ is an axiom or the conclusion of a rule whose premises lie in $\mathrm{Der}_L$.
5. $J \in \mathrm{Der}_L$ iff $J$ has a derivation; judgments in a derivation lie in $\mathrm{Der}_L$.
6. If $(\Gamma', A) \in \mathrm{Der}_L$, then $\Gamma'$ is a finite set of $L(\mathfrak{a})$-sentences and $A$ is an $L(\mathfrak{a})$-sentence.
7. For closed $s, t, u$: if $(\Gamma, s \doteq t) \in \mathrm{Der}_L$ then $(\Gamma, t \doteq s) \in \mathrm{Der}_L$; if also $(\Delta, t \doteq u) \in \mathrm{Der}_L$ then $(\Gamma \cup \Delta, s \doteq u) \in \mathrm{Der}_L$.
:::

## 직관

같음 도입은 "무엇이든 자기 자신과 같다"이고, 아무 가정에도 기대지 않으므로 맥락이 공집합입니다. 같음 제거는 같은 것끼리 바꿔 넣어도 된다는 것입니다. $t_1$과 $t_2$가 같다는 것을 알고 $t_1$에 대해 무엇을 알면, 그 문장에서 $t_1$의 자리 가운데 $A$의 $x$가 가리키는 자리를 $t_2$로 바꾼 문장도 압니다. $A$를 고르는 방법에 따라 $t_1$이 나오는 자리를 모두 바꿀 수도, 일부만 바꿀 수도 있습니다.

규칙의 목록에는 "같음은 대칭이다"나 "같음은 추이적이다"가 없습니다. (7)은 이 둘이 같음 도입과 같음 제거에서 따라 나온다는 것입니다. 대칭은 $s \doteq s$에서 앞쪽의 $s$ 하나를 $t$로 바꾸는 것이고, 추이는 $s \doteq t$에서 뒤쪽의 $t$를 $u$로 바꾸는 것입니다.

$\mathrm{Der}_L$은 명제 논리의 자연연역과 같은 방식, 곧 공리를 포함하고 규칙에 대해 닫힌 가장 작은 집합으로 정의했으므로, 귀납, 거꾸로 읽기, 도출의 세 가지 성질이 그 항목과 같은 꼴로 성립합니다. 다른 점은 규칙의 종류가 늘었다는 것과, 같음 도입처럼 전제가 없는 규칙이 있어 공리가 아닌 판단이 도출의 첫 줄에 올 수 있다는 것입니다.

## 성질의 증명

:::proof
아래에서 닫힘의 번호는 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 번호이고, "대입 (k)"는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 (k)이다.

**(1)** $t_1$, $t_2$가 닫힌 $L(\mathfrak{a})$-항이면 ${\doteq}\, t_1 t_2$는 원자 $L(\mathfrak{a})$-논리식이고([[term-and-first-order-formula|항과 1차 논리식]]의 정의), [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (2)에 의해 $\operatorname{FV}(t_1 \doteq t_2) = \operatorname{FV}(t_1) \cup \operatorname{FV}(t_2) = \emptyset$이므로 $L(\mathfrak{a})$-문장이다. 그래서 $(\emptyset, t \doteq t) \in \mathrm{Jdg}_L$이고($\emptyset$은 유한집합이다), 빈 기호열은 $\mathrm{Jdg}_L^*$의 원소이다. $=\mathrm{E}$의 결론에서 $\Gamma \cup \Delta$는 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (3)에 의해 유한집합이고, $A(t_1/x)$와 $A(t_2/x)$는 대입 (3)에 의해 $L(\mathfrak{a})$-문장이다. 따라서 결론이 $\mathrm{Jdg}_L$의 원소이고, 각 꼴은 $\mathrm{Jdg}_L^* \times \mathrm{Jdg}_L$의 원소로서 $R^L_{=}$의 정의에 맞는다.

**(2)** 닫힘의 (1)에 의해 $\mathrm{Ax}_L \subseteq \mathrm{Der}_L$이고, 닫힘의 (2)에 의해 $\mathrm{Der}_L$은 $R^L_{\mathrm{ND}}$에 대해 닫혀 있다. 규칙 $(s, J)$의 전제가 모두 $\mathrm{Der}_L$의 원소라는 것은 $s \in \mathrm{Der}_L^*$라는 것이므로([[string-of-symbols|기호열]]의 (9)) $J \in \mathrm{Der}_L$이다. $=\mathrm{I}$에서 $s = \varepsilon$이고 빈 기호열은 $\mathrm{Der}_L^*$의 원소이므로 $(\emptyset, t \doteq t) \in \mathrm{Der}_L$이다.

**(3)** $P$를 갖는 판단 전체의 집합을 $T$라 하자. (a)에 의해 $\mathrm{Ax}_L \subseteq T$이다. $(s, J) \in R^L_{\mathrm{ND}}$이고 $s \in (\mathrm{Der}_L \cap T)^*$이면 $s$의 전제가 모두 $\mathrm{Der}_L$의 원소이고 $P$를 가지므로(전제가 없으면 이 조건은 저절로 성립한다) (b)에 의해 $J \in T$이다. 닫힘의 (4)에 의해 $\mathrm{Der}_L \subseteq T$이다.

**(4)** 닫힘의 (5)이다.

**(5)** 닫힘의 (9)의 (v)와 (iv)를 $X = \mathrm{Jdg}_L$, $R = R^L_{\mathrm{ND}}$, $B = \mathrm{Ax}_L$에 쓴 것이다.

**(6)** 닫힘의 (1)에 의해 $\mathrm{Der}_L \subseteq \mathrm{Jdg}_L$이고, $\mathrm{Jdg}_L$의 원소는 정의에 의해 그런 꼴이다.

**(7)** 변수 $x_1$을 쓴다. 닫힌 항 $r$에서 대입 (1)에 의해 $r(t/x_1) = r$이고, 항의 대입의 정의에 의해 $\langle x_1 \rangle(t/x_1) = t$이며, 원자 논리식 ${\doteq}\, r_1 r_2$에서는 두 항에 대입한다.

(i) $A = (x_1 \doteq s)$로 두면 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (2)에 의해 $\operatorname{FV}(A) = \{x_1\} \cup \operatorname{FV}(s) = \{x_1\}$이고, $A(s/x_1) = (s \doteq s)$, $A(t/x_1) = (t \doteq s)$이다. (2)에 의해 $(\emptyset, s \doteq s) \in \mathrm{Der}_L$이다. $=\mathrm{E}$의 첫째 꼴을 $t_1 = s$, $t_2 = t$와 전제 $(\Gamma, s \doteq t)$, $(\emptyset, A(s/x_1))$에 쓰면 (2)에 의해 $(\Gamma \cup \emptyset, A(t/x_1)) = (\Gamma, t \doteq s) \in \mathrm{Der}_L$이다.

(ii) $A = (s \doteq x_1)$로 두면 $\operatorname{FV}(A) = \{x_1\}$이고, $A(t/x_1) = (s \doteq t)$, $A(u/x_1) = (s \doteq u)$이다. $=\mathrm{E}$의 첫째 꼴을 $t_1 = t$, $t_2 = u$와 전제 $(\Delta, t \doteq u)$, $(\Gamma, A(t/x_1))$에 쓰면 (2)에 의해 $(\Delta \cup \Gamma, s \doteq u) \in \mathrm{Der}_L$이다.

"특히": $(\{s \doteq t\}, s \doteq t)$와 $(\{t \doteq u\}, t \doteq u)$는 공리이므로 (2)에 의해 $\mathrm{Der}_L$의 원소이고, (i)과 (ii)에 넣으면 된다.
:::

## 예시와 반례

아래에서 $L = \{\dot{P}, \dot{Q}\}$이고, $\dot{P} = R^1_1$과 $\dot{Q} = R^1_2$는 한 자리 관계 기호입니다. 도출은 줄마다 번호를 붙여 적고, 괄호 안에 그 줄을 얻은 방법을 적습니다.

:::example[대칭의 도출]
다음 세 판단의 목록은 도출입니다.

1. $(\emptyset, \mathfrak{a}_1 \doteq \mathfrak{a}_1)$ ($=\mathrm{I}$)
2. $(\{\mathfrak{a}_1 \doteq \mathfrak{a}_2\}, \mathfrak{a}_1 \doteq \mathfrak{a}_2)$ (공리)
3. $(\{\mathfrak{a}_1 \doteq \mathfrak{a}_2\}, \mathfrak{a}_2 \doteq \mathfrak{a}_1)$ (2, 1에 $=\mathrm{E}$, $A = (x_1 \doteq \mathfrak{a}_1)$)

셋째 줄에서 $A(\mathfrak{a}_1/x_1) = (\mathfrak{a}_1 \doteq \mathfrak{a}_1)$이 첫째 줄의 문장이고, $A(\mathfrak{a}_2/x_1) = (\mathfrak{a}_2 \doteq \mathfrak{a}_1)$이 결론의 문장입니다. 첫째 줄은 공리가 아니지만 전제가 없는 규칙의 결론이므로 도출의 첫 줄이 될 수 있습니다.
:::

:::example[라이프니츠 법칙]
다음 세 판단의 목록은 도출입니다.

1. $(\{\mathfrak{a}_1 \doteq \mathfrak{a}_2\}, \mathfrak{a}_1 \doteq \mathfrak{a}_2)$ (공리)
2. $(\{\dot{P}(\mathfrak{a}_1)\}, \dot{P}(\mathfrak{a}_1))$ (공리)
3. $(\{\mathfrak{a}_1 \doteq \mathfrak{a}_2, \dot{P}(\mathfrak{a}_1)\}, \dot{P}(\mathfrak{a}_2))$ (1, 2에 $=\mathrm{E}$, $A = \dot{P}(x_1)$)

같은 것끼리 바꿔 넣으면 성질이 그대로라는 이 원리를 흔히 라이프니츠 법칙이라 부릅니다.
:::

:::example[일부만 바꾸기]
$A = (\dot{P}(x_1) \land \dot{Q}(\mathfrak{a}_1))$로 두면 $A(\mathfrak{a}_1/x_1) = (\dot{P}(\mathfrak{a}_1) \land \dot{Q}(\mathfrak{a}_1))$, $A(\mathfrak{a}_2/x_1) = (\dot{P}(\mathfrak{a}_2) \land \dot{Q}(\mathfrak{a}_1))$입니다. 그래서 공리 $(\{\mathfrak{a}_1 \doteq \mathfrak{a}_2\}, \mathfrak{a}_1 \doteq \mathfrak{a}_2)$와 공리 $(\{A(\mathfrak{a}_1/x_1)\}, A(\mathfrak{a}_1/x_1))$에 $=\mathrm{E}$를 쓰면 $\dot{P}$ 쪽의 $\mathfrak{a}_1$만 $\mathfrak{a}_2$로 바뀐 판단
$$
\begin{aligned}
\bigl(\{&\mathfrak{a}_1 \doteq \mathfrak{a}_2, (\dot{P}(\mathfrak{a}_1) \land \dot{Q}(\mathfrak{a}_1))\}, \\
&(\dot{P}(\mathfrak{a}_2) \land \dot{Q}(\mathfrak{a}_1))\bigr)
\end{aligned}
$$
을 얻습니다. $A = (\dot{P}(x_1) \land \dot{Q}(x_1))$로 두면 두 자리를 모두 바꾼 판단을 얻습니다.
:::

:::counterexample[대칭은 규칙이 아니다]
$\bigl(\langle (\{\mathfrak{a}_1 \doteq \mathfrak{a}_2\}, \mathfrak{a}_1 \doteq \mathfrak{a}_2) \rangle,\ (\{\mathfrak{a}_1 \doteq \mathfrak{a}_2\}, \mathfrak{a}_2 \doteq \mathfrak{a}_1)\bigr)$은 $R^L_{\mathrm{ND}}$의 원소가 아닙니다. 전제가 하나이므로 전제가 없는 $=\mathrm{I}$도, 전제가 둘인 $=\mathrm{E}$도 아닙니다. 전제가 하나인 연결사 규칙과 양화사 규칙은 결론의 첫째 기호가 $\lor$, $\to$, $\neg$, $\forall$, $\exists$이거나($\lor\mathrm{I}$, ${\to}\mathrm{I}$, $\neg\mathrm{I}$, $\forall\mathrm{I}$, $\exists\mathrm{I}$) 전제의 첫째 기호가 $\land$, $\bot$, $\forall$이어야 하는데($\land\mathrm{E}$, $\bot\mathrm{I}$, $\bot\mathrm{C}$, $\forall\mathrm{E}$), 전제와 결론의 문장은 둘 다 첫째 기호가 $\doteq$입니다([[first-order-language|1차 언어]]의 (1)에 의해 논리 기호 여덟 개는 서로 다르다). 그런데도 예 '대칭의 도출'에서 보듯 이 규칙의 결론은 전제에서 두 걸음으로 얻으므로 도출되는 판단입니다. 규칙의 목록에 없는 것도 도출될 수 있습니다.
:::

## 확인 질문

:::check[길이가 $1$인 도출은 어떤 판단의 도출인가?]
공리 $(\{A\}, A)$와 $(\emptyset, t \doteq t)$($t$는 닫힌 $L(\mathfrak{a})$-항)의 도출뿐입니다. 첫째 항이 규칙의 결론이려면 그 규칙의 전제가 모두 빈 기호열에 나와야 하므로 전제가 없는 규칙이어야 하고, $R^L_{\mathrm{ND}}$에서 그런 규칙은 $=\mathrm{I}$뿐입니다. [[natural-deduction-propositional|명제 논리의 자연연역]]에서는 길이가 $1$인 도출이 공리의 도출뿐이었다는 것과 다른 점입니다.
:::

:::check[상수 기호가 없는 언어 $L = \emptyset$에서도 같음 도입을 쓸 수 있는가?]
쓸 수 있습니다. $\doteq$는 논리 기호이므로 어느 언어에서나 쓰이고, $\emptyset(\mathfrak{a})$는 매개 상수 전체의 집합이어서 $\langle \mathfrak{a}_n \rangle$이 닫힌 $\emptyset(\mathfrak{a})$-항입니다([[term-and-first-order-formula|항과 1차 논리식]]의 (5)). 그래서 $(\emptyset, \mathfrak{a}_1 \doteq \mathfrak{a}_1) \in \mathrm{Der}_\emptyset$입니다.
:::

---
title: 𝔑 에서 참인 Σ₁ 문장은 𝖰 에서 도출된다
title_en: True Σ₁ Sentences Are Provable in Q
aliases: [참인 Σ₁ 문장의 도출, Δ₀ 문장의 판정, true Sigma-1 sentences are provable in Q, Delta-0 sentences are decided by Q]
kind: theorem
field: logic-foundations
msc: ["03F30", "03B10"]
level: undergrad
summary: Δ₀ 문장은 𝔑 에서 참이면 로빈슨 산술 𝖰 에서 도출되고 거짓이면 그 부정이 도출된다. 그래서 𝔑 에서 참인 Σ₁ 문장은 𝖰 에서 도출되고, 𝔑 에서 거짓인 Π₁ 문장은 그 부정이 도출된다. 𝖰 를 품는 무모순인 문장의 집합에서 도출되는 Π₁ 문장은 𝔑 에서 참이다. 참인 Π₁ 문장은 도출되지 않을 수 있다.
requires: [robinson-arithmetic, basic-facts-provable-in-q, bounded-quantifier-and-sigma1-formulas, free-variables-and-sentences, substitution-of-closed-terms, recursion-on-terms-and-formulas, satisfaction-depends-on-free-variables, derivability-first-order, basic-derivations-propositional, soundness-of-first-order-natural-deduction, strong-induction]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Representability in Q 장, Σ₁ completeness 절, Lemma delta0-completeness 와 그 증명과 문제, Theorem sigma1-completeness 와 그 증명, content/incompleteness/representability-in-q/sigma1-completeness.tex:10–21, 200–298"
    checked: original
    note: "(1)의 첫 문장은 Lemma delta0-completeness(200–204행), (3)의 첫 문장은 Theorem sigma1-completeness(282–286행)이다. 출처의 Lemma 증명(206–275행)은 논리식의 복잡도에 대한 귀납이고, 경우는 ∧, ¬∧, ∨, ¬∨, 유계 ∀, 유계 ∃, ¬(유계 ∀), ¬(유계 ∃), ¬(원자), ¬¬ 이다. → 와 ¬(→) 는 경우에 없다. 유계 ∃ 의 경우는 'similar'(249–250행)이고 그 자세한 증명을 문제(277–280행)로 둔다. ¬(유계 ∀) 는 Q 에서 도출되는 동치로 유계 ∃ 로 바꾼다고 한다(252–256행). 출처는 이 Lemma 를 참인 문장에 대해서만 진술하고, 거짓인 문장의 부정은 ¬ 경우를 하위 경우로 나눠 다룬다. 이 항목은 (1)을 참·거짓 두 문장으로 진술해 귀납 가정이 둘을 함께 주게 하므로 ¬ 경우가 하나로 끝나고, → 와 ⊥ 를 포함한 모든 경우를 다룬다. ¬(유계 ∀) 와 ¬(유계 ∃) 는 basic-facts-provable-in-q (9)의 (iii), (iv)로 직접 다룬다. Theorem 의 증명(288–298행)은 이 항목의 (3)의 증명과 같은 길이다. (2), (4)–(6)은 이 절에 진술되어 있지 않다. 절의 도입(12–21행)은 Σ₁ 논리식을 '∃x B(x) 꼴이고 B 는 연결사와 유계 양화사로만 만든 것' 이라고 설명한다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처 오류 지적을 원문으로 대조, (6) 귀납 단계 통독"
updated: 2026-12-17
---

:::statement
로빈슨 산술 $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, 숫자항 $\underline{n}$, 유계 양화사, Δ₀·Σ₁·Π₁ 논리식과 문장, 늘어놓은 양화사 $\exists v_1 \cdots \exists v_m E$와 차례로 대입하기 $E(t_1/v_1, \dots, t_m/v_m)$은 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 것이다. $L_A$, $\mathfrak{N}$, $\mathfrak{N} \models A$, $\vdash_{L_A}$는 로빈슨 산술에서와 같다.

1. (Δ₀ 문장) $A$가 Δ₀ 문장이면, $\mathfrak{N} \models A$일 때 $\mathsf{Q} \vdash_{L_A} A$이고, $\mathfrak{N} \not\models A$일 때 $\mathsf{Q} \vdash_{L_A} \neg A$이다.
2. (Δ₀ 문장을 가른다) Δ₀ 문장 $A$에서 $\mathsf{Q} \vdash_{L_A} A$인 것은 정확히 $\mathfrak{N} \models A$일 때이고, $\mathsf{Q} \vdash_{L_A} \neg A$인 것은 정확히 $\mathfrak{N} \not\models A$일 때이다. 그래서 $\mathsf{Q} \vdash_{L_A} A$와 $\mathsf{Q} \vdash_{L_A} \neg A$ 가운데 정확히 하나가 성립한다.
3. (Σ₁ 문장) $A$가 Σ₁ 문장이고 $\mathfrak{N} \models A$이면 $\mathsf{Q} \vdash_{L_A} A$이다. 그래서 Σ₁ 문장 $A$에서 $\mathsf{Q} \vdash_{L_A} A$인 것은 정확히 $\mathfrak{N} \models A$일 때이다.
4. (Π₁ 문장) $A$가 Π₁ 문장이고 $\mathfrak{N} \not\models A$이면 $\mathsf{Q} \vdash_{L_A} \neg A$이다.
5. (늘어놓은 존재 양화) $m \ge 1$, $v_1, \dots, v_m$이 서로 다른 변수이고 $E$가 $\operatorname{FV}(E) \subseteq \{v_1, \dots, v_m\}$인 Δ₀ 논리식이면, $\mathsf{Q} \vdash_{L_A} \exists v_1 \cdots \exists v_m E$인 것은 정확히 $\mathfrak{N} \models \exists v_1 \cdots \exists v_m E$일 때이고, 정확히 어떤 $n_1, \dots, n_m \in \mathbb{Z}_{\ge 0}$에서 $\mathsf{Q} \vdash_{L_A} E(\underline{n_1}/v_1, \dots, \underline{n_m}/v_m)$일 때이다.
6. ($\mathsf{Q}$를 품는 무모순인 집합) $\Gamma$가 $\mathsf{Q} \subseteq \Gamma \subseteq \mathrm{Sent}_{L_A(\mathfrak{a})}$이고 무모순인 집합이라 하자. Δ₀ 문장 $A$에서 $\Gamma \vdash_{L_A} A$인 것은 정확히 $\mathfrak{N} \models A$일 때이고, $\Gamma \vdash_{L_A} \neg A$인 것은 정확히 $\mathfrak{N} \not\models A$일 때이다. 참인 Σ₁ 문장은 $\Gamma$에서 도출되고, $\Gamma$에서 도출되는 Π₁ 문장은 $\mathfrak{N}$에서 참이다.
:::

:::english
1. If $A$ is a Δ₀ sentence, then $\mathsf{Q} \vdash_{L_A} A$ when $A$ is true in $\mathfrak{N}$, and $\mathsf{Q} \vdash_{L_A} \neg A$ when it is false.
2. Hence a Δ₀ sentence is derivable from $\mathsf{Q}$ exactly when it is true in $\mathfrak{N}$, and exactly one of $A$, $\neg A$ is derivable.
3. Every Σ₁ sentence true in $\mathfrak{N}$ is derivable from $\mathsf{Q}$; so a Σ₁ sentence is derivable exactly when it is true.
4. The negation of every Π₁ sentence false in $\mathfrak{N}$ is derivable from $\mathsf{Q}$.
5. The same holds for $\exists v_1 \cdots \exists v_m E$ with $E$ a Δ₀ formula whose free variables are among $v_1, \dots, v_m$.
6. If $\Gamma \supseteq \mathsf{Q}$ is a consistent set of sentences, then $\Gamma$ derives exactly the true Δ₀ sentences and the negations of the false ones, every true Σ₁ sentence, and only true Π₁ sentences.
:::

## 직관

Δ₀ 문장이 참인지는 유한 번의 계산으로 정해집니다. 유계 양화사는 유한 개의 숫자항으로 풀리고, 남는 것은 닫힌 항의 계산과 그 비교입니다. [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]이 보여 주듯 $\mathsf{Q}$는 이 계산과 비교를 모두 해냅니다. 그래서 $\mathsf{Q}$는 Δ₀ 문장을 하나도 빠짐없이 가릅니다.

Σ₁ 문장 $\exists v B$가 참이면 증인 $n$이 있고, $B(\underline{n}/v)$는 Δ₀ 문장이라 $\mathsf{Q}$에서 도출됩니다. 그다음 $\exists$를 넣으면 됩니다. Π₁ 문장 $\forall v B$는 사정이 다릅니다. 참이라는 것은 모든 $n$에서 $B(\underline{n}/v)$가 참이라는 것이고, $\mathsf{Q}$는 이것을 숫자항마다 도출하지만 하나의 전칭 문장으로 모으지 못할 수 있습니다(아래 반례). 반대로 Π₁ 문장이 거짓이면 반례 하나로 부정이 도출됩니다.

## 증명

:::idea
(1)은 $\operatorname{cq}(A)$에 대한 강한 귀납이다. 참과 거짓 두 경우를 함께 진술하므로, $\neg B$의 경우는 $B$에 대한 귀납 가정의 다른 쪽을 쓰면 된다. 원자 문장은 [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 (8), 유계 양화는 그 (9)이다. 나머지는 (1)과 건전성에서 나온다.
:::

:::proof
아래에서 "도출 (k)"는 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (k)를, "기초 (k)"는 [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 (k)를, "유계 (k)"는 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 (k)를 뜻하고, $\vdash$는 $\vdash_{L_A}$이다.

**(1)** 정수 $c \ge 0$마다 명제 $S_c$를 "$\operatorname{cq}(A) = c$인 모든 Δ₀ 문장 $A$에서 (1)의 두 문장이 성립한다"로 두고 [[strong-induction|강한 귀납법]]($m = 0$, $r = 0$)을 쓴다. [[recursion-on-terms-and-formulas|항과 1차 논리식 위의 재귀]]의 (5)에 의해 $\operatorname{cq}(A) = 0$인 것은 정확히 $A$가 원자 논리식일 때이다.

기초 단계: $A$가 원자 논리식이면 Δ₀ 논리식이므로 $L_A$-논리식이고(유계 (6)), 기초 (8)이 그 문장이다.

귀납 단계: $c \ge 0$이고 $S_0, \dots, S_c$가 성립한다고 하자. $\operatorname{cq}(A) = c + 1$인 Δ₀ 문장 $A$는 원자 논리식이 아니므로 유계 (7)에 의해 아래 넷 가운데 한 꼴이다. 각 경우에 나오는 Δ₀ 논리식의 $\operatorname{cq}$는 $\operatorname{cq}(A)$보다 작으므로(항과 1차 논리식 위의 재귀의 (5), 유계 (5)의 (i), [[substitution-of-closed-terms|닫힌 항의 대입]]의 (2)) 그것이 문장이면 귀납 가정을 쓸 수 있다. 참의 계산은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)로 한다. "명제 (k)"는 [[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]의 (k)이고, 그 진술은 도출 (10)에 의해 $L_A$-문장에서도 성립하며 도출 (5)로 잇는다.

- $A = \neg B$: [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 (4)에 의해 $B$는 Δ₀ 문장이다. $\mathfrak{N} \models \neg B$이면 $\mathfrak{N} \not\models B$이므로 귀납 가정에 의해 $\mathsf{Q} \vdash \neg B$이다. $\mathfrak{N} \not\models \neg B$이면 $\mathfrak{N} \models B$이므로 $\mathsf{Q} \vdash B$이고, 명제 (4)의 (iii)으로 $\mathsf{Q} \vdash \neg \neg B$이다.
- $A = (B \ast C)$: $B$, $C$는 Δ₀ 문장이다. 귀납 가정에 의해 $B$, $C$는 각각 참이면 도출되고 거짓이면 그 부정이 도출된다. $\ast = \land$이면, 둘 다 참일 때 도출 (7)의 (i)로 $\mathsf{Q} \vdash (B \land C)$이고, 하나가 거짓일 때 명제 (6)의 (iii)이나 (iv)로 $\mathsf{Q} \vdash \neg (B \land C)$이다. $\ast = \lor$이면, 하나가 참일 때 도출 (7)의 (ii)로 $\mathsf{Q} \vdash (B \lor C)$이고, 둘 다 거짓일 때 명제 (6)의 (i)로 $\mathsf{Q} \vdash \neg (B \lor C)$이다. $\ast = {\to}$이면, $B$가 거짓일 때 명제 (3)의 (ii)로, $C$가 참일 때 명제 (3)의 (iii)으로 $\mathsf{Q} \vdash (B \to C)$이고, $B$가 참이고 $C$가 거짓일 때(이때만 $A$가 거짓이다) 명제 (6)의 (ii)로 $\mathsf{Q} \vdash \neg (B \to C)$이다.
- $A = (\forall v \mathrel{\dot{<}} t)\, B$: 유계 (5)의 (i)에 의해 $t$는 닫힌 $L_A$-항이고 $\operatorname{FV}(B) \subseteq \{v\}$이다. $n = t^{\mathfrak{N}}$, $B_k = B(\underline{k}/v)$로 두면 유계 (9)와 같이 $B_k$는 Δ₀ 문장이다(유계 (8), 닫힌 항의 대입의 (3)). $\mathfrak{N} \models A$이면 유계 (5)의 (iii)에 의해 $k < n$인 모든 $k$에서 $\mathfrak{N} \models B_k$이고, 귀납 가정에 의해 $\mathsf{Q} \vdash B_k$이므로 기초 (9)의 (i)과 (v)($\Gamma = \mathsf{Q}$, $u = t$)에 의해 $\mathsf{Q} \vdash A$이다. $\mathfrak{N} \not\models A$이면 어떤 $k < n$에서 $\mathfrak{N} \not\models B_k$이고, 귀납 가정에 의해 $\mathsf{Q} \vdash \neg B_k$이므로 기초 (9)의 (iv)와 (v)에 의해 $\mathsf{Q} \vdash \neg A$이다.
- $A = (\exists v \mathrel{\dot{<}} t)\, B$: 앞과 같이 둔다. $\mathfrak{N} \models A$이면 어떤 $k < n$에서 $\mathfrak{N} \models B_k$이고(그래서 $n \ge 1$), 귀납 가정과 기초 (9)의 (ii)의 둘째 문장과 (v)에 의해 $\mathsf{Q} \vdash A$이다. $\mathfrak{N} \not\models A$이면 $k < n$인 모든 $k$에서 $\mathsf{Q} \vdash \neg B_k$이고, 기초 (9)의 (iii)과 (v)에 의해 $\mathsf{Q} \vdash \neg A$이다.

그래서 $S_{c+1}$이 성립한다.

**(2)** [[robinson-arithmetic|로빈슨 산술]]의 (3)($\Gamma = \mathsf{Q}$)에 의해 $\mathsf{Q} \vdash A$이면 $\mathfrak{N} \models A$이고, $\mathsf{Q} \vdash \neg A$이면 $\mathfrak{N} \not\models A$이다. 역은 (1)이다. $\mathfrak{N} \models A$와 $\mathfrak{N} \not\models A$ 가운데 정확히 하나가 성립하므로 마지막 문장이 나온다.

**(3)** $A = \exists v B$라 하자. 유계 (9)에 의해 어떤 $n$에서 $\mathfrak{N} \models B(\underline{n}/v)$이고 $B(\underline{n}/v)$는 Δ₀ 문장이다. (1)에 의해 $\mathsf{Q} \vdash B(\underline{n}/v)$이고, 도출 (7)의 (vii)의 첫 문장에 의해 $\mathsf{Q} \vdash \exists v B$이다. 역은 로빈슨 산술의 (3)이다.

**(4)** $A = \forall v B$라 하자. 유계 (9)에 의해 어떤 $n$에서 $\mathfrak{N} \not\models B(\underline{n}/v)$이고, (1)에 의해 $\mathsf{Q} \vdash \neg B(\underline{n}/v)$이다. 도출 (2)와 (7)의 (vi)의 둘째 문장으로 $\{\forall v B\} \vdash B(\underline{n}/v)$이므로, 도출 (3)과 (7)의 (iv)의 둘째 문장으로 $\mathsf{Q} \cup \{\forall v B\} \vdash \bot$이고, 도출 (7)의 (iv)의 첫 문장으로 $\mathsf{Q} \vdash \neg A$이다.

**(5)** $\mathfrak{N} \models \exists v_1 \cdots \exists v_m E$이면 유계 (4)에 의해 어떤 $n_1, \dots, n_m$에서 $\mathfrak{N} \models E(\underline{n_1}/v_1, \dots, \underline{n_m}/v_m)$이다. 유계 (2)의 (i)과 (8)에 의해 이것은 Δ₀ 문장이므로 (1)에 의해 $\mathsf{Q}$에서 도출되고, 유계 (3)의 (i)에 의해 $\mathsf{Q} \vdash \exists v_1 \cdots \exists v_m E$이다. 그런 $n_1, \dots, n_m$에서 $\mathsf{Q} \vdash E(\dots)$이면 유계 (3)의 (i)로 같은 결론이 나오고, $\mathsf{Q} \vdash \exists v_1 \cdots \exists v_m E$이면 유계 (1)의 (ii)에 의해 이것은 $L_A$-문장이므로 로빈슨 산술의 (3)에 의해 $\mathfrak{N}$에서 참이다. 세 조건이 서로 동치이다.

**(6)** Δ₀ 문장 $A$에서: $\mathfrak{N} \models A$이면 (1)과 도출 (3)으로 $\Gamma \vdash A$이다. $\mathfrak{N} \not\models A$이면 (1)과 도출 (3)으로 $\Gamma \vdash \neg A$이고, 이때 $\Gamma \vdash A$이면 도출 (7)의 (iv)의 둘째 문장으로 $\Gamma \vdash \bot$이 되어 $\Gamma$가 무모순이라는 것과 어긋난다. 그래서 $\Gamma \vdash A$인 것은 정확히 $\mathfrak{N} \models A$일 때이다. $\neg A$도 같다($\mathfrak{N} \models A$이면 $\Gamma \vdash A$이므로 $\Gamma \vdash \neg A$일 수 없다). 참인 Σ₁ 문장은 (3)과 도출 (3)으로 $\Gamma$에서 도출된다. Π₁ 문장 $A$가 $\mathfrak{N}$에서 거짓이면 (4)와 도출 (3)으로 $\Gamma \vdash \neg A$이므로, $\Gamma \vdash A$이면 $\Gamma$가 모순인 집합이 된다.
:::

## 예시와 반례

:::example[7은 2 이상인 두 수의 곱이 아니다]
$A = (\forall x_1 \mathrel{\dot{<}} \underline{6})\, (\forall x_2 \mathrel{\dot{<}} \underline{6})\, \neg\, (\dot{s}\, \dot{s}\, x_1 \mathbin{\dot{\times}} \dot{s}\, \dot{s}\, x_2) \doteq \underline{7}$은 Δ₀ 문장입니다. 바깥 양화의 항 $\underline{6}$에는 $x_1$이, 안쪽 양화의 항 $\underline{6}$에는 $x_2$가 나오지 않습니다. [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 (5)의 (iii)을 두 번 쓰면, $\mathfrak{N} \models A$인 것은 $0 \le a, b < 6$인 모든 $a$, $b$에서 $(a + 2)(b + 2) \ne 7$일 때입니다. $a + 2$와 $b + 2$는 $2$ 이상이고 $7$은 소수이므로 참입니다. (1)에 의해 $\mathsf{Q} \vdash_{L_A} A$입니다.

증명을 따라가면 이 도출은 $36$개의 원자 문장 $(\dot{s}\, \dot{s}\, \underline{a} \mathbin{\dot{\times}} \dot{s}\, \dot{s}\, \underline{b}) \doteq \underline{7}$의 부정에서 시작합니다. 각각은 [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 (8)로 얻고, (8)의 증명은 (3)으로 곱을 숫자항으로 계산한 뒤 (4)로 그 숫자항이 $\underline{7}$과 다르다는 것을 도출합니다.
:::

:::counterexample[도출되지 않는 참인 Π₁ 문장]
$B = \neg\, x_1 \doteq \dot{s}\, x_1$은 Δ₀ 논리식이므로 $\forall x_1 B$는 Π₁ 문장이고 $\mathfrak{N}$에서 참입니다. 모든 $n$에서 $B(\underline{n}/x_1)$은 참인 Δ₀ 문장이라 (1)에 의해 $\mathsf{Q}$에서 도출됩니다. 그런데 [[robinson-arithmetic|로빈슨 산술]]의 (6)에 의해 $\forall x_1 B$ 자체는 $\mathsf{Q}$에서 도출되지 않습니다. (3)의 Σ₁을 Π₁로 바꾼 진술은 성립하지 않습니다.
:::

:::counterexample[부정이 도출되지 않는 거짓 Σ₁ 문장]
$\exists x_1\, x_1 \doteq \dot{s}\, x_1$은 Σ₁ 문장이고 $\mathfrak{N}$에서 거짓입니다. 로빈슨 산술의 (6)의 구조 $\mathfrak{K}$에서는 $x_1$의 값을 $-1$로 두면 $\dot{s}^{\mathfrak{K}}(-1) = -1$이므로 참입니다. $\mathfrak{K} \models \mathsf{Q}$이므로 [[soundness-of-first-order-natural-deduction|1차 논리의 건전성 정리]]의 (4)에 의해 그 부정 $\neg \exists x_1\, x_1 \doteq \dot{s}\, x_1$은 $\mathsf{Q}$에서 도출되지 않습니다. 그래서 Σ₁ 문장에는 (2)의 "정확히 하나" 같은 진술이 없고, 있는 것은 (3)의 한 방향입니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $\neg \neg B$나 $\neg (B \land C)$ 같은 꼴을 따로 나누지 않아도 되는 까닭은?]
(1)은 참인 문장의 도출과 거짓인 문장의 부정의 도출을 함께 진술하고, 귀납 가정도 둘을 함께 줍니다. 그래서 $A = \neg B$의 경우에 $B$가 어떤 꼴이든 $B$에 대한 귀납 가정의 두 문장 가운데 하나를 쓰면 끝납니다. 거짓인 $(B \land C)$의 부정은 $\neg (B \land C)$ 꼴의 문장이 아니라 $A = (B \land C)$의 경우에서 다룹니다.
:::

:::check[(6)에서 $\Gamma$가 무모순이라는 가정을 빼면 첫 문장은 어떻게 되는가?]
성립하지 않습니다. $\Gamma = \mathsf{Q} \cup \{\bot\}$은 모순인 집합이라 모든 문장을 도출하므로, 거짓인 Δ₀ 문장 $\underline{0} \doteq \underline{1}$도 $\Gamma$에서 도출됩니다. "참이면 도출된다"는 쪽은 가정 없이 성립하고, "도출되면 참이다"는 쪽에 무모순이 쓰입니다.
:::

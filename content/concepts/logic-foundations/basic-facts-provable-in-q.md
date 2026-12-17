---
title: 𝖰 가 도출하는 숫자항의 사실
title_en: Basic Facts Provable in Q
aliases: [로빈슨 산술의 기본 사실, 유한 논리합, 유한 논리곱, 𝖰 의 삼분법, finite disjunction, finite conjunction, facts provable in Robinson arithmetic]
kind: theorem
field: logic-foundations
msc: ["03F30", "03B10"]
level: undergrad
summary: 로빈슨 산술 𝖰 는 숫자항의 덧셈과 곱셈을 계산하고, 서로 다른 숫자항이 다르다는 것과 닫힌 항이 그 값의 숫자항과 같다는 것을 도출한다. 0 보다 작은 것은 없고, n+1 보다 작은 것은 0, …, n 가운데 하나이며, 모든 것은 n 보다 작거나 크거나 같다. 그래서 닫힌 항으로 만든 원자 문장은 참이면 도출되고 거짓이면 그 부정이 도출된다. 이를 위해 유한 논리합과 유한 논리곱을 정의하고 그 도출 규칙을 둔다.
requires: [robinson-arithmetic, nonstandard-model-of-arithmetic, recursion-theorem, term-and-first-order-formula, free-variables-and-sentences, substitution-of-closed-terms, satisfaction-in-a-structure, satisfaction-depends-on-free-variables, structure-for-a-language, parameters-and-quantifier-rules, derivability-first-order, basic-derivations-propositional, mathematical-induction, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Representability in Q 장, Basic Functions are Representable in Q 절, Lemma q-proves-neq 와 그 증명, Lemma q-proves-add 와 그 증명, Lemma q-proves-mult 와 문제, content/incompleteness/representability-in-q/basic-representable.tex:70–108, 150–214"
    checked: original
    note: "(4)는 Lemma q-proves-neq(73–76행)이고 증명(78–100행)은 n 에 대한 귀납으로 Q₂ 와 Q₁ 을 쓴다. 귀납 단계의 m = 0 경우를 출처는 'handled as above' 라고만 하고, 이 항목은 앞의 ¬ 0̇ ≐ ṡ n̄ 에 같음의 대칭을 더해 ¬ ṡ n̄ ≐ 0̇ 을 얻는다. 102–108행은 이 귀납이 Q 바깥의 귀납이라고 적는다. (2)의 덧셈은 Lemma q-proves-add(150–153행)이고 증명(155–165행)은 m 에 대한 귀납으로 Q₄, Q₅ 를 쓴다. 이 항목의 증명과 같은 길이다. 곱셈은 Lemma q-proves-mult(200–203행)이고 출처의 증명은 'Exercise'(205행)이며 207–209행의 문제가 그 증명을 요구한다. 이 항목은 둘째 인자에 대한 귀납으로 Q₆, Q₇ 과 덧셈의 경우를 써서 증명한다."
  - ref: open-logic-project-text
    loc: "Representability in Q 장, Regular Minimization is Representable in Q 절, Lemma succ, Lemma less-zero, Lemma less-nsucc, Lemma trichotomy 와 그 증명, content/incompleteness/representability-in-q/minimization-representable.tex:29–194"
    checked: original
    note: "(5)는 Lemma less-zero(70–73행), (6)의 첫 문장은 Lemma less-nsucc(97–105행), (7)의 첫 문장은 Lemma trichotomy(138–144행)이다. 출처는 'arbitrary a' 로 증명을 비형식적으로 적는다(79, 110, 149행). 이 사이트의 도출은 문장만 다루므로 이 항목은 '모든 닫힌 항 t' 꼴을 먼저 보이고 매개 상수로 전칭을 얻으며, 출처의 '어떤 b 가 그 성질을 갖는다고 하자' 는 매개 상수를 쓰는 ∃ 제거로 적는다. 증명의 길(Q₃ 으로 경우를 나누고 Q₈, Q₅, Q₁ 로 한 단계 줄이기)은 출처와 같다. 출처의 less-nsucc 는 유한 선언 x = 0 ∨ ⋯ ∨ x = n̄ 을 정의 없이 쓰고, 이 항목은 그것을 진술 앞에서 재귀로 정의하고 그 도출 규칙을 (1)에 둔다. (6)의 셋째 문장과 (7)의 셋째 문장은 출처 Incompleteness and Provability 장 Rosser's Theorem 절(content/incompleteness/incompleteness-provability/rosser-thm.tex:105–118)의 증명이 이 두 보조정리를 쓰는 꼴을 진술로 올린 것이다. 그 증명은 ¬(x = 0 ∨ ⋯ ∨ x = \\underline{n − 1}) 에서 less-nsucc 로 ¬ x < n̄ 을 얻는데(110–112행), less-nsucc 는 \\underline{n + 1} 꼴의 수에 대한 것이라 n = 0 인 경우는 less-zero 로 해야 한다. 이 항목의 (6)의 셋째 문장은 n = 0 을 (5)로 다룬다. Lemma succ(29–63행)는 ∀ 없이 (a′ + n̄) = (a + n̄)′ 를 말하고 같은 절의 다른 증명에서 인용되지 않는다. 이 항목은 그것을 두지 않는다. 그 귀납 단계(51–62행)에서 'inductive hypothesis' 라 붙인 식 (a′ + n̄′) = (a + n̄′)′ 은 보이려는 결론 자체이고, 마지막 줄도 결론이 아닌 식을 적는다. Q₅, 귀납 가정, Q₅ 의 순서로 이어야 결론이 나온다."
  - ref: open-logic-project-text
    loc: "Representability in Q 장, Σ₁ completeness 절, Lemma q-proves-clterm-id, Lemma atomic-completeness, Lemma bounded-quant-equiv 와 그 증명과 문제, content/incompleteness/representability-in-q/sigma1-completeness.tex:47–198"
    checked: original
    note: "(3)은 Lemma q-proves-clterm-id(47–50행)이고, 증명(52–89행)은 항에 대한 귀납으로 덧셈은 q-proves-add 를 쓰며 곱셈은 'Similar reasoning'(83행)이라 하고 그 자세한 증명을 문제(91–94행)로 둔다. 이 항목은 곱셈의 경우도 적는다. (8)은 Lemma atomic-completeness(96–109행)이다. 그 증명의 116행은 Q ⊢ t₂ = n̄ 이라 적는데 m̄ 이어야 한다. 131–133행은 Q ⊢ n̄ + k̄′ = m̄ 에서 Q ⊢ k̄′ + t₁ = t₂ 를 얻는다고 하는데, 이것은 덧셈의 순서를 바꾼 꼴이고 Q 는 덧셈의 교환법칙을 도출하지 못한다(introduction.tex:46–49). 이 항목은 (2)를 ṡ k̄ +̇ ā 꼴에 바로 쓴다. 작지 않은 경우(137–148행)는 z′ + n̄ = m̄ 에서 m 에 대한 귀납으로 z′ + \\underline{n − m} = 0 을 얻은 뒤 두 경우 모두 'contradiction via Q₃' 이라 하고(146–148행), m = n 인 경우의 식을 z′ ≠ 0 으로 적는다(146행). 그런데 m = n 이면 Q₄ 로 z′ = 0 이 되어 Q₂ 와 어긋나고, m < n 이면 (z′ + …)′ = 0 이 Q₂ 와 어긋난다. 모순의 근거는 Q₂ 이다. 이 항목은 이 경우를 (4)와 (6)의 셋째 문장으로 증명한다. (9)는 Lemma bounded-quant-equiv(152–163행)이다. 출처는 경계 t 를 닫힌 항으로, A 를 아무 논리식으로 두고 증명(165–193행)에서 빈 연언을 ⊤ 으로 보며 존재 경우를 'similar' 라 하고 문제(195–198행)로 둔다. 이 사이트는 문장만 도출하므로 이 항목은 FV(A) ⊆ {x} 로 두고, 존재 경우와 부정된 두 꼴((iii), (iv))을 증명하며, 경계가 숫자항이 아닌 닫힌 항일 때를 (v)로 따로 둔다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처 오류 지적을 원문으로 대조, (6) 귀납 단계 통독"
updated: 2026-12-17
---

:::statement
로빈슨 산술 $\mathsf{Q}$, 그 공리 $\mathsf{Q}_1, \dots, \mathsf{Q}_8$과 표기 $\dot{s}(t)$는 [[robinson-arithmetic|로빈슨 산술]]의 것이고, 숫자항 $\underline{n}$은 [[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 것이다. $L_A$, $\mathbb{Z}_{\ge 0}$, $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이고, 항, 닫힌 항, 논리식, 화면 표기는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이며, $\operatorname{FV}$와 문장은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이고, 대입 $A(t/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이다. $t^{\mathfrak{M}}$과 $\mathfrak{M} \models A$는 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이고, $\vdash_L$은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이다.

**유한 논리합과 유한 논리곱.** $M$이 어휘, $n \ge 0$이 정수이고 $k \in \{0, \dots, n\}$마다 $M$-논리식 $B_k$가 정해져 있다고 하자. [[recursion-theorem|재귀 정리]]로 함수 $D : \mathbb{N} \to \Sigma^*$를 $D(1) = B_0$, 자연수 $k$에서 $k \le n$이면 $D(k + 1) = (D(k) \lor B_k)$, $k > n$이면 $D(k + 1) = D(k)$로 정하고, $D(n + 1)$을 $(B_0 \lor \cdots \lor B_n)$으로 쓴다. 이것을 $B_0, \dots, B_n$의 **유한 논리합**이라 한다. $\lor$ 대신 $\land$로 같게 정한 것을 $(B_0 \land \cdots \land B_n)$으로 쓰고 **유한 논리곱**이라 한다. 예컨대 $n = 0$이면 둘 다 $B_0$이고, $(B_0 \lor B_1 \lor B_2) = ((B_0 \lor B_1) \lor B_2)$이다.

다음이 성립한다. 아래에서 $x = x_1$이고, $\Gamma$는 $\mathsf{Q} \subseteq \Gamma$인 $\mathrm{Sent}_{L_A(\mathfrak{a})}$의 부분집합, $t$는 닫힌 $L_A(\mathfrak{a})$-항, $m$, $n$은 $\mathbb{Z}_{\ge 0}$의 원소이다.

1. (유한 논리합과 논리곱) 위의 $B_0, \dots, B_n$에 대해 다음이 성립한다. $\land$에 대해서도 같다.
   - (i) $n$ 대신 $n + 1$로 정한 것은 $(B_0 \lor \cdots \lor B_{n+1}) = ((B_0 \lor \cdots \lor B_n) \lor B_{n+1})$이다.
   - (ii) $(B_0 \lor \cdots \lor B_n)$은 $M$-논리식이고 그 자유변수의 집합은 $\operatorname{FV}(B_0) \cup \cdots \cup \operatorname{FV}(B_n)$이다. 닫힌 $M$-항 $u$와 변수 $v$에서 $(B_0 \lor \cdots \lor B_n)(u/v) = (B_0(u/v) \lor \cdots \lor B_n(u/v))$이다.
   - (iii) $B_k$가 모두 $M$-문장이고 $\mathfrak{M}$이 $M$-구조이면, $\mathfrak{M} \models (B_0 \lor \cdots \lor B_n)$인 것은 정확히 어떤 $k$에서 $\mathfrak{M} \models B_k$일 때이고, $\mathfrak{M} \models (B_0 \land \cdots \land B_n)$인 것은 정확히 모든 $k$에서 $\mathfrak{M} \models B_k$일 때이다.
   - (iv) $L$이 언어이고 $B_k$가 모두 $L(\mathfrak{a})$-문장이며 $\Theta \subseteq \mathrm{Sent}_{L(\mathfrak{a})}$, $C$가 $L(\mathfrak{a})$-문장이라 하자. (a) 어떤 $k$에서 $\Theta \vdash_L B_k$이면 $\Theta \vdash_L (B_0 \lor \cdots \lor B_n)$이다. (b) $\Theta \vdash_L (B_0 \lor \cdots \lor B_n)$이고 모든 $k$에서 $\Theta \cup \{B_k\} \vdash_L C$이면 $\Theta \vdash_L C$이다. (c) $\Theta \vdash_L (B_0 \land \cdots \land B_n)$인 것은 정확히 모든 $k$에서 $\Theta \vdash_L B_k$일 때이다. (d) 모든 $k$에서 $\Theta \vdash_L \neg B_k$이면 $\Theta \vdash_L \neg (B_0 \lor \cdots \lor B_n)$이고, 어떤 $k$에서 $\Theta \vdash_L \neg B_k$이면 $\Theta \vdash_L \neg (B_0 \land \cdots \land B_n)$이다.
2. (덧셈과 곱셈) $\mathsf{Q} \vdash_{L_A} (\underline{m} \mathbin{\dot{+}} \underline{n}) \doteq \underline{m + n}$이고 $\mathsf{Q} \vdash_{L_A} (\underline{m} \mathbin{\dot{\times}} \underline{n}) \doteq \underline{mn}$이다.
3. (닫힌 항의 값) 닫힌 $L_A$-항 $u$에서 $\mathsf{Q} \vdash_{L_A} u \doteq \underline{u^{\mathfrak{N}}}$이다.
4. (서로 다른 숫자항) $m \ne n$이면 $\mathsf{Q} \vdash_{L_A} \neg\, \underline{m} \doteq \underline{n}$이다.
5. ($0$보다 작은 것은 없다) $\mathsf{Q} \vdash_{L_A} \neg\, t \mathrel{\dot{<}} \dot{0}$이고 $\mathsf{Q} \vdash_{L_A} \forall x\, \neg\, x \mathrel{\dot{<}} \dot{0}$이다.
6. ($n + 1$보다 작은 것) 다음이 성립한다.
   $$
   \begin{aligned}
   &\mathsf{Q} \vdash_{L_A} \forall x\, \bigl(x \mathrel{\dot{<}} \underline{n + 1} \to {} \\
   &\qquad (x \doteq \underline{0} \lor \cdots \lor x \doteq \underline{n})\bigr)
   \end{aligned}
   $$
   또 $\Gamma \vdash_{L_A} t \mathrel{\dot{<}} \underline{n + 1}$이면 $\Gamma \vdash_{L_A} (t \doteq \underline{0} \lor \cdots \lor t \doteq \underline{n})$이다. $0 \le k < n$인 모든 정수 $k$에서 $\Gamma \vdash_{L_A} \neg\, t \doteq \underline{k}$이면 $\Gamma \vdash_{L_A} \neg\, t \mathrel{\dot{<}} \underline{n}$이다($n = 0$이면 가정이 없다).
7. (삼분법) 다음이 성립한다.
   $$
   \begin{aligned}
   \mathsf{Q} \vdash_{L_A} \forall x\, \bigl(&(x \mathrel{\dot{<}} \underline{n} \lor \underline{n} \mathrel{\dot{<}} x) \\
   &\lor x \doteq \underline{n}\bigr)
   \end{aligned}
   $$
   또 $\mathsf{Q} \vdash_{L_A} ((t \mathrel{\dot{<}} \underline{n} \lor \underline{n} \mathrel{\dot{<}} t) \lor t \doteq \underline{n})$이다. $\Gamma \vdash_{L_A} \neg\, t \mathrel{\dot{<}} \underline{n}$이고 $\Gamma \vdash_{L_A} \neg\, t \doteq \underline{n}$이면 $\Gamma \vdash_{L_A} \underline{n} \mathrel{\dot{<}} t$이다. 특히 $0 \le k \le n$인 모든 정수 $k$에서 $\Gamma \vdash_{L_A} \neg\, t \doteq \underline{k}$이면 $\Gamma \vdash_{L_A} \underline{n} \mathrel{\dot{<}} t$이다.
8. (원자 문장) $t_1$, $t_2$가 닫힌 $L_A$-항이고 $a = t_1^{\mathfrak{N}}$, $b = t_2^{\mathfrak{N}}$이라 하자. $a = b$이면 $\mathsf{Q} \vdash_{L_A} t_1 \doteq t_2$이고, $a \ne b$이면 $\mathsf{Q} \vdash_{L_A} \neg\, t_1 \doteq t_2$이다. $a < b$이면 $\mathsf{Q} \vdash_{L_A} t_1 \mathrel{\dot{<}} t_2$이고, $b \le a$이면 $\mathsf{Q} \vdash_{L_A} \neg\, t_1 \mathrel{\dot{<}} t_2$이다. 그래서 원자 $L_A$-문장 $A$는 $\mathfrak{N} \models A$이면 $\mathsf{Q} \vdash_{L_A} A$이고, $\mathfrak{N} \not\models A$이면 $\mathsf{Q} \vdash_{L_A} \neg A$이다. 특히 $k < n$이면 $\mathsf{Q} \vdash_{L_A} \underline{k} \mathrel{\dot{<}} \underline{n}$이다.
9. (숫자항 아래의 양화) $v$가 변수, $A$가 $\operatorname{FV}(A) \subseteq \{v\}$인 $L_A(\mathfrak{a})$-논리식이고, $0 \le k$인 정수 $k$에서 $A_k = A(\underline{k}/v)$로 쓴다.
   - (i) $\Gamma \vdash_{L_A} \forall v\, (v \mathrel{\dot{<}} \underline{n} \to A)$인 것은 정확히 $0 \le k < n$인 모든 $k$에서 $\Gamma \vdash_{L_A} A_k$일 때이다.
   - (ii) $n \ge 1$이면, $\Gamma \vdash_{L_A} \exists v\, (v \mathrel{\dot{<}} \underline{n} \land A)$인 것은 정확히 $\Gamma \vdash_{L_A} (A_0 \lor \cdots \lor A_{n-1})$일 때이다. 특히 어떤 $k < n$에서 $\Gamma \vdash_{L_A} A_k$이면 $\Gamma \vdash_{L_A} \exists v\, (v \mathrel{\dot{<}} \underline{n} \land A)$이다.
   - (iii) $0 \le k < n$인 모든 $k$에서 $\Gamma \vdash_{L_A} \neg A_k$이면 $\Gamma \vdash_{L_A} \neg \exists v\, (v \mathrel{\dot{<}} \underline{n} \land A)$이다($n = 0$이면 가정이 없다).
   - (iv) 어떤 $k < n$에서 $\Gamma \vdash_{L_A} \neg A_k$이면 $\Gamma \vdash_{L_A} \neg \forall v\, (v \mathrel{\dot{<}} \underline{n} \to A)$이다.
   - (v) $u$가 닫힌 $L_A$-항이고 $u^{\mathfrak{N}} = n$이면, (i)–(iv)의 네 문장에서 $\underline{n}$ 자리를 $u$로 바꾼 문장은 각각 원래 문장과 함께 $\Gamma$에서 도출되거나 함께 도출되지 않는다. 그래서 (i)–(iv)는 $\underline{n}$ 자리에 $u$를 둔 꼴로도 성립한다.
:::

:::english
For formulas $B_0, \dots, B_n$ ($n \ge 0$), the **finite disjunction** $(B_0 \lor \cdots \lor B_n)$ and **finite conjunction** $(B_0 \land \cdots \land B_n)$ are defined by recursion, bracketing to the left.

1. They are formulas, substitution distributes over them, a structure satisfies the disjunction iff it satisfies some $B_k$ and the conjunction iff it satisfies all, and the introduction, elimination and negation rules for $\lor$ and $\land$ extend to them.
2. $\mathsf{Q} \vdash_{L_A} (\underline{m} \mathbin{\dot{+}} \underline{n}) \doteq \underline{m+n}$ and $\mathsf{Q} \vdash_{L_A} (\underline{m} \mathbin{\dot{\times}} \underline{n}) \doteq \underline{mn}$.
3. Every closed $L_A$-term $u$ satisfies $\mathsf{Q} \vdash_{L_A} u \doteq \underline{u^{\mathfrak{N}}}$.
4. If $m \ne n$, then $\mathsf{Q} \vdash_{L_A} \neg\,\underline{m} \doteq \underline{n}$.
5. $\mathsf{Q} \vdash_{L_A} \forall x\, \neg\, x \mathrel{\dot{<}} \dot{0}$, and $\neg\, t \mathrel{\dot{<}} \dot{0}$ for every closed term $t$.
6. $\mathsf{Q} \vdash_{L_A} \forall x\,(x \mathrel{\dot{<}} \underline{n+1} \to (x \doteq \underline{0} \lor \cdots \lor x \doteq \underline{n}))$; hence if $\Gamma \supseteq \mathsf{Q}$ refutes $t \doteq \underline{k}$ for all $k < n$, it refutes $t \mathrel{\dot{<}} \underline{n}$.
7. $\mathsf{Q} \vdash_{L_A} \forall x\,((x \mathrel{\dot{<}} \underline{n} \lor \underline{n} \mathrel{\dot{<}} x) \lor x \doteq \underline{n})$; hence if $\Gamma$ refutes $t \mathrel{\dot{<}} \underline{n}$ and $t \doteq \underline{n}$, then $\Gamma \vdash_{L_A} \underline{n} \mathrel{\dot{<}} t$.
8. An atomic $L_A$-sentence is derivable from $\mathsf{Q}$ if it is true in $\mathfrak{N}$, and its negation is derivable if it is false.
9. For $\operatorname{FV}(A) \subseteq \{v\}$: $\Gamma \vdash_{L_A} \forall v\,(v \mathrel{\dot{<}} \underline{n} \to A)$ iff $\Gamma \vdash_{L_A} A(\underline{k}/v)$ for all $k < n$; for $n \ge 1$, $\Gamma \vdash_{L_A} \exists v\,(v \mathrel{\dot{<}} \underline{n} \land A)$ iff $\Gamma$ derives the disjunction of the $A(\underline{k}/v)$, $k < n$; the corresponding negated forms hold; and the bound $\underline{n}$ may be replaced by any closed $L_A$-term with value $n$.
:::

## 직관

[[robinson-arithmetic|로빈슨 산술]]에는 귀납법이 없지만, 숫자항 하나하나에 대해서는 계산을 끝까지 해낼 수 있습니다. 예컨대 $\underline{2} \mathbin{\dot{+}} \underline{3}$은 $\mathsf{Q}_5$로 둘째 인자를 한 단계씩 줄이고 $\mathsf{Q}_4$로 끝내면 $\underline{5}$가 됩니다. (2)는 이 계산이 모든 $m$, $n$에서 된다는 것이고, 그 증명은 $n$에 대한 귀납입니다. 이 귀납은 $\mathsf{Q}$ 안의 도출이 아니라, 도출이 있다는 사실을 우리가 바깥에서 증명하는 귀납입니다.

(6)과 (7)은 순서에 관한 사실입니다. $\underline{n + 1}$보다 작은 것은 $\underline{0}, \dots, \underline{n}$ 가운데 하나이고, 무엇이든 $\underline{n}$보다 작거나 크거나 같습니다. 두 사실 모두 "어떤 $x$든"이라는 전칭 문장이지만, $\underline{n}$은 늘 숫자항입니다. 숫자항마다 성립하는 사실이라도 숫자항 자리를 변수로 바꾼 전칭 문장은 도출되지 않을 수 있습니다(아래 반례).

(9)는 $v \mathrel{\dot{<}} \underline{n}$으로 제한한 양화를 유한 개의 경우로 바꿉니다. "$x < \underline{3}$인 모든 $x$에서 $A$"는 $A_0$, $A_1$, $A_2$ 셋을 모두 도출하는 것과 같습니다.

## 증명

:::idea
(1)은 $n$에 대한 귀납과 두 자리 연결사의 규칙이다. (2)–(4)는 숫자항에 대한 바깥의 귀납으로 $\mathsf{Q}_1$, $\mathsf{Q}_2$, $\mathsf{Q}_4$–$\mathsf{Q}_7$과 같음 규칙을 쓴다. (5)–(7)은 $\mathsf{Q}_3$으로 $t \doteq \dot{0}$과 $t \doteq \dot{s}\, \mathfrak{c}$로 경우를 나누고, $\mathsf{Q}_8$과 $\mathsf{Q}_5$, $\mathsf{Q}_1$로 $\underline{n}$을 한 단계 줄인다. 매개 상수가 출처의 "임의의 원소"를 대신한다. (8)과 (9)는 앞의 것을 모은 것이다.
:::

:::hint
(8)에서 $b \le a$일 때는 $\underline{a}$가 $\underline{0}, \dots, \underline{b - 1}$ 어느 것과도 다르다는 것((4))을 (6)의 셋째 문장에 넣는다. (9)의 (i)에서 전칭을 얻을 때는 $\Gamma$가 무한집합일 수 있으므로, 도출에 쓰인 유한 부분집합을 먼저 잡고 거기 나오지 않는 매개 상수를 고른다.
:::

:::proof
아래에서 "도출 (k)"는 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (k)를, "로빈슨 (k)"는 [[robinson-arithmetic|로빈슨 산술]]의 (k)를 뜻하고, $\vdash$는 (1)의 (iv)에서는 $\vdash_L$, 나머지에서는 $\vdash_{L_A}$이다. 숫자항의 정의에 의해 $\underline{0} = \dot{0}$, $\underline{k + 1} = \dot{s}\, \underline{k}$이다. 먼저 몇 가지를 적어 둔다.

(가) $L_A$-항과 $L_A$-논리식에는 매개 상수가 나오지 않는다([[term-and-first-order-formula|항과 1차 논리식]]의 (4)). 로빈슨 (1)에 의해 $\mathsf{Q}$에도 나오지 않는다. $\mathrm{Sent}_{L_A(\mathfrak{a})}$의 유한 부분집합 $\Theta$와 닫힌 항 몇 개가 주어지면, [[parameters-and-quantifier-rules|매개 상수와 양화사 규칙]]의 (3)을 $\Theta$에 그 항들 $u$의 문장 $u \doteq u$를 더한 유한집합에 써서, 그 어디에도 나오지 않는 매개 상수를 얻는다. 아래에서 "새 매개 상수"는 이렇게 얻은 것이다. 매개 상수 $\mathfrak{c}$는 닫힌 항 $\langle \mathfrak{c} \rangle$이고([[term-and-first-order-formula|항과 1차 논리식]]의 (5)) $\mathfrak{c}$로 쓴다.

(나) (같음) 닫힌 항에 대해 도출 (12)의 (i), (ii)로 $\doteq$를 뒤집고 잇고, (12)의 (iii)으로 $\dot{s}$, $\dot{+}$, $\dot{\times}$의 인자를 바꾸며, (12)의 (iv)로 $\dot{<}$의 인자를 바꾼다. 바꾸지 않는 인자에는 도출 (7)의 (viii)의 $\vdash u \doteq u$와 도출 (3)을 쓴다. 대입은 [[substitution-of-closed-terms|닫힌 항의 대입]]의 정의와 (1)로 계산한다. 특히 닫힌 항은 대입으로 바뀌지 않는다.

(다) ($\mathsf{Q}_3$으로 경우 나누기) $\mathsf{Q} \subseteq \Theta \subseteq \mathrm{Sent}_{L_A(\mathfrak{a})}$이고 $s$가 닫힌 $L_A(\mathfrak{a})$-항, $C$가 $L_A(\mathfrak{a})$-문장이며 매개 상수 $\mathfrak{c}$가 $\Theta$, $s$, $C$에 나오지 않는다고 하자. $\Theta \cup \{s \doteq \dot{0}\} \vdash C$이고 $\Theta \cup \{s \doteq \dot{s}\, \mathfrak{c}\} \vdash C$이면 $\Theta \vdash C$이다. 로빈슨 (5)의 (iii)에 의해 $\Theta \vdash (s \doteq \dot{0} \lor \exists y\, E)$이고($y = x_2$, $E = s \doteq \dot{s}\, y$), $\operatorname{FV}(E) \subseteq \{y\}$이며 $E(\mathfrak{c}/y) = s \doteq \dot{s}\, \mathfrak{c}$이다. $\mathfrak{c}$는 $\Theta$, $E$, $C$에 나오지 않으므로 도출 (7)의 (vii)의 둘째 문장($\Delta = \Theta$)에 의해 $\Theta \cup \{\exists y\, E\} \vdash C$이고, 도출 (7)의 (ii)의 둘째 문장에 의해 $\Theta \vdash C$이다.

(라) ($\mathsf{Q}_8$로 차이를 꺼내기) $\Theta$, $C$가 (다)와 같고 $s$, $s'$이 닫힌 $L_A(\mathfrak{a})$-항이며 매개 상수 $\mathfrak{b}$가 $\Theta$, $s$, $s'$, $C$에 나오지 않는다고 하자. $\Theta \vdash s \mathrel{\dot{<}} s'$이고 $\Theta \cup \{(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} s) \doteq s'\} \vdash C$이면 $\Theta \vdash C$이다. 로빈슨 (5)의 (viii)에 의해 $\Theta \vdash \exists z\, E'$($E' = (\dot{s}\, z \mathbin{\dot{+}} s) \doteq s'$)이고, (다)와 같이 도출 (7)의 (vii)의 둘째 문장을 쓴다.

(마) ($\mathsf{Q}_2$의 모순) $\mathsf{Q} \subseteq \Theta$이고 닫힌 항 $u$에서 $\Theta \vdash \dot{s}\, u \doteq \dot{0}$이면 $\Theta \vdash \bot$이다. 도출 (12)의 (i)로 $\Theta \vdash \dot{0} \doteq \dot{s}\, u$이고, 로빈슨 (5)의 (ii)와 도출 (7)의 (iv)의 둘째 문장을 쓴다.

(바) (전칭 얻기) $E$가 $\operatorname{FV}(E) \subseteq \{x\}$인 $L_A$-논리식이고 모든 닫힌 $L_A(\mathfrak{a})$-항 $u$에서 $\mathsf{Q} \vdash E(u/x)$이면 $\mathsf{Q} \vdash \forall x\, E$이다. $u = \mathfrak{a}_1$로 두면 (가)에 의해 $\mathfrak{a}_1$은 $\mathsf{Q}$에도 $E$에도 나오지 않으므로 도출 (7)의 (vi)의 첫 문장을 쓴다.

**(1)** (i) $n$으로 정한 함수를 $D$, $n + 1$로 정한 함수를 $D'$이라 하자. $k \le n + 1$인 자연수 $k$에서 $D(k) = D'(k)$임을 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $D(1) = B_0 = D'(1)$이고, $k \le n$이면 $D(k + 1) = (D(k) \lor B_k) = (D'(k) \lor B_k) = D'(k + 1)$이다. 그래서 $D'(n + 2) = (D'(n + 1) \lor B_{n+1}) = (D(n + 1) \lor B_{n+1})$이다.

(ii)–(iv)는 $n$에 대한 귀납이고, $n = 0$에서는 둘 다 $B_0$이므로 자명하다. $n$에서 $n + 1$로 갈 때 (i)에 의해 $P = (B_0 \lor \cdots \lor B_n)$으로 두면 새 논리합은 $(P \lor B_{n+1})$이다. (ii)는 [[term-and-first-order-formula|항과 1차 논리식]]의 (2), [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 $\operatorname{FV}((P \lor B)) = \operatorname{FV}(P) \cup \operatorname{FV}(B)$, 대입의 정의 $(P \lor B)(u/v) = (P(u/v) \lor B(u/v))$와 귀납 가정에서 나온다. (iii)은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)의 (iii)과 귀납 가정에서 나온다.

(iv) (a) $k \le n$이면 귀납 가정으로 $\Theta \vdash P$이고, $k = n + 1$이면 $\Theta \vdash B_{n+1}$이다. 어느 쪽이든 도출 (7)의 (ii)의 첫 문장에 의해 $\Theta \vdash (P \lor B_{n+1})$이다. (b) $\Theta' = \Theta \cup \{P\}$로 두면 도출 (2)에 의해 $\Theta' \vdash P$이고, 도출 (3)에 의해 $k \le n$인 모든 $k$에서 $\Theta' \cup \{B_k\} \vdash C$이므로 귀납 가정에 의해 $\Theta \cup \{P\} \vdash C$이다. $\Theta \cup \{B_{n+1}\} \vdash C$와 도출 (7)의 (ii)의 둘째 문장($\Delta = \Theta' = \Theta$)으로 $\Theta \vdash C$이다. (c) 도출 (7)의 (i)과 귀납 가정. (d) 도출 (10)에 의해 [[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]의 (6)의 (i), (iii), (iv)의 1차판 $\neg P, \neg B \vdash \neg (P \lor B)$, $\neg P \vdash \neg (P \land B)$, $\neg B \vdash \neg (P \land B)$가 성립한다. 귀납 가정과 도출 (5)로 결론을 얻는다.

**(2)** 덧셈: $n$에 대한 귀납. $n = 0$이면 로빈슨 (5)의 (iv)($s = \underline{m}$)에 의해 $\mathsf{Q} \vdash (\underline{m} \mathbin{\dot{+}} \dot{0}) \doteq \underline{m}$이고 $\underline{0} = \dot{0}$, $m + 0 = m$이다. $\mathsf{Q} \vdash (\underline{m} \mathbin{\dot{+}} \underline{n}) \doteq \underline{m + n}$이라 하자. 로빈슨 (5)의 (v)에 의해 $\mathsf{Q} \vdash (\underline{m} \mathbin{\dot{+}} \dot{s}\, \underline{n}) \doteq \dot{s}(\underline{m} \mathbin{\dot{+}} \underline{n})$이고, 귀납 가정과 (나)에 의해 $\mathsf{Q} \vdash \dot{s}(\underline{m} \mathbin{\dot{+}} \underline{n}) \doteq \dot{s}\, \underline{m + n}$이다. 이어 붙이면 $\dot{s}\, \underline{n} = \underline{n + 1}$, $\dot{s}\, \underline{m + n} = \underline{m + n + 1}$이므로 $\mathsf{Q} \vdash (\underline{m} \mathbin{\dot{+}} \underline{n + 1}) \doteq \underline{m + (n + 1)}$이다.

곱셈: $n$에 대한 귀납. $n = 0$이면 로빈슨 (5)의 (vi)과 $m \cdot 0 = 0$. $\mathsf{Q} \vdash (\underline{m} \mathbin{\dot{\times}} \underline{n}) \doteq \underline{mn}$이라 하자. 로빈슨 (5)의 (vii)에 의해
$$
\mathsf{Q} \vdash (\underline{m} \mathbin{\dot{\times}} \underline{n + 1}) \doteq ((\underline{m} \mathbin{\dot{\times}} \underline{n}) \mathbin{\dot{+}} \underline{m})
$$
이고, 귀납 가정과 (나)에 의해 오른쪽은 $(\underline{mn} \mathbin{\dot{+}} \underline{m})$과 같다. $mn \ge 0$이므로 덧셈의 경우에 의해 $\mathsf{Q} \vdash (\underline{mn} \mathbin{\dot{+}} \underline{m}) \doteq \underline{mn + m}$이고, $mn + m = m(n + 1)$이다. 이어 붙인다.

**(3)** 이 문장이 성립하는 닫힌 $L_A$-항 전체의 집합을 $P$라 하자. [[term-and-first-order-formula|항과 1차 논리식]]의 (5)에 의해 닫힌 $L_A$-항 전체의 집합은 $\langle \dot{0} \rangle$을 품고 $\dot{s}$, $\dot{+}$, $\dot{\times}$로 만드는 규칙에 대해 닫힌 가장 작은 집합이므로, $P$가 그렇다는 것을 보이면 된다. 값은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (1)과 $\mathfrak{N}$의 해석으로 계산한다. $\dot{0}^{\mathfrak{N}} = 0$이고 $\underline{0} = \dot{0}$이며 $\mathsf{Q} \vdash \dot{0} \doteq \dot{0}$이다. $u \in P$이고 $u^{\mathfrak{N}} = a$이면 $(\dot{s}\, u)^{\mathfrak{N}} = a + 1$이고, (나)에 의해 $\mathsf{Q} \vdash \dot{s}\, u \doteq \dot{s}\, \underline{a} = \underline{a + 1}$이다. $u_1, u_2 \in P$이고 값이 $a_1$, $a_2$이면 (나)에 의해 $\mathsf{Q} \vdash (u_1 \mathbin{\dot{+}} u_2) \doteq (\underline{a_1} \mathbin{\dot{+}} \underline{a_2})$이고 (2)에 의해 이것은 $\underline{a_1 + a_2}$와 같으며, $(u_1 \mathbin{\dot{+}} u_2)^{\mathfrak{N}} = a_1 + a_2$이다. $\dot{\times}$도 같다.

**(4)** "$m \ne n$인 모든 $n \in \mathbb{Z}_{\ge 0}$에서 $\mathsf{Q} \vdash \neg\, \underline{m} \doteq \underline{n}$"을 $m$에 대한 귀납으로 보인다. $m = 0$: $n \ne 0$이면 [[prime-number|소수]]의 (Z1)에 의해 $n \ge 1$이므로 $n - 1 \in \mathbb{Z}_{\ge 0}$이고 $\underline{n} = \dot{s}\, \underline{n - 1}$이므로 로빈슨 (5)의 (ii)가 그 문장이다. $m$에서 $m + 1$로: $n = 0$이면 $\Theta = \mathsf{Q} \cup \{\dot{s}\, \underline{m} \doteq \dot{0}\}$에서 (마)에 의해 $\Theta \vdash \bot$이고, 도출 (7)의 (iv)의 첫 문장에 의해 $\mathsf{Q} \vdash \neg\, \underline{m + 1} \doteq \underline{0}$이다. $n \ge 1$이면 $n = k + 1$이고 $k \ne m$이다. $\Theta = \mathsf{Q} \cup \{\dot{s}\, \underline{m} \doteq \dot{s}\, \underline{k}\}$에서 로빈슨 (5)의 (i)에 의해 $\Theta \vdash \underline{m} \doteq \underline{k}$이고, 귀납 가정과 도출 (3)에 의해 $\Theta \vdash \neg\, \underline{m} \doteq \underline{k}$이므로 $\Theta \vdash \bot$이다. 따라서 $\mathsf{Q} \vdash \neg\, \underline{m + 1} \doteq \underline{n}$이다.

**(5)** $\Theta_1 = \mathsf{Q} \cup \{t \mathrel{\dot{<}} \dot{0}\}$이 모순임을 보이면 도출 (7)의 (iv)의 첫 문장으로 첫 문장을 얻는다. 새 매개 상수 $\mathfrak{b}$($t$에 나오지 않는 것)와 $\mathfrak{c}$($t$와 $\mathfrak{b}$에 나오지 않는 것)를 고른다. $\Theta_2 = \Theta_1 \cup \{(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} t) \doteq \dot{0}\}$이라 하면, (라)에 의해 $\Theta_2 \vdash \bot$을 보이면 된다. (다)를 $s = t$, $C = \bot$에 쓴다.
- $\Theta_2 \cup \{t \doteq \dot{0}\}$: (나)로 $(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \dot{0}) \doteq (\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} t) \doteq \dot{0}$이고, 로빈슨 (5)의 (iv)로 $(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \dot{0}) \doteq \dot{s}\, \mathfrak{b}$이므로 $\dot{s}\, \mathfrak{b} \doteq \dot{0}$이다. (마)에 의해 $\bot$이다.
- $\Theta_2 \cup \{t \doteq \dot{s}\, \mathfrak{c}\}$: (나)로 $(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \dot{s}\, \mathfrak{c}) \doteq \dot{0}$이고, 로빈슨 (5)의 (v)로 $\dot{s}(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \mathfrak{c}) \doteq \dot{0}$이다. (마)에 의해 $\bot$이다.

전칭 문장은 $E = \neg\, x \mathrel{\dot{<}} \dot{0}$에 (바)를 쓴다($E(u/x) = \neg\, u \mathrel{\dot{<}} \dot{0}$).

**(6)** $O_n(s) = (s \doteq \underline{0} \lor \cdots \lor s \doteq \underline{n})$으로 쓴다. (1)의 (ii)에 의해 $O_n(x)$는 자유변수가 $\{x\}$의 부분집합인 $L_A$-논리식이고 $O_n(x)(s/x) = O_n(s)$이다. "모든 닫힌 $L_A(\mathfrak{a})$-항 $s$에서 $\mathsf{Q} \cup \{s \mathrel{\dot{<}} \underline{n + 1}\} \vdash O_n(s)$"를 $n$에 대한 귀납으로 보인다. $\Theta = \mathsf{Q} \cup \{s \mathrel{\dot{<}} \underline{n + 1}\}$, $C = O_n(s)$라 하고, 새 매개 상수 $\mathfrak{c}$($s$에 나오지 않는 것)와 $\mathfrak{b}$($s$, $\mathfrak{c}$에 나오지 않는 것)를 고른다. (다)를 쓴다. $\Theta \cup \{s \doteq \dot{0}\} \vdash C$는 (1)의 (iv)의 (a)($k = 0$)로 얻는다. $\Theta' = \Theta \cup \{s \doteq \dot{s}\, \mathfrak{c}\}$에서 (나)에 의해 $\Theta' \vdash \dot{s}\, \mathfrak{c} \mathrel{\dot{<}} \dot{s}\, \underline{n}$이다. (라)를 쓰려고 $\Theta'' = \Theta' \cup \{(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \dot{s}\, \mathfrak{c}) \doteq \dot{s}\, \underline{n}\}$이라 하자. 로빈슨 (5)의 (v)와 (나)로 $\Theta'' \vdash \dot{s}(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \mathfrak{c}) \doteq \dot{s}\, \underline{n}$이고, 로빈슨 (5)의 (i)로 $\Theta'' \vdash (\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \mathfrak{c}) \doteq \underline{n}$이며, 로빈슨 (5)의 (viii)의 둘째 문장으로 $\Theta'' \vdash \mathfrak{c} \mathrel{\dot{<}} \underline{n}$이다.
- $n = 0$: (5)와 도출 (3)에 의해 $\Theta'' \vdash \neg\, \mathfrak{c} \mathrel{\dot{<}} \dot{0}$이므로 $\Theta'' \vdash \bot$이고, 도출 (7)의 (v)의 첫 문장으로 $\Theta'' \vdash C$이다.
- $n = n' + 1$: 귀납 가정을 $\mathfrak{c}$에 쓰고 도출 (4)로 이으면 $\Theta'' \vdash O_{n'}(\mathfrak{c})$이다. $k \le n'$이면 (나)로 $\Theta'' \cup \{\mathfrak{c} \doteq \underline{k}\} \vdash s \doteq \dot{s}\, \mathfrak{c} \doteq \dot{s}\, \underline{k} = \underline{k + 1}$이고, $k + 1 \le n$이므로 (1)의 (iv)의 (a)로 $C$가 도출된다. (1)의 (iv)의 (b)로 $\Theta'' \vdash C$이다.

(라)와 (다)로 $\Theta \vdash C$이다. 첫 문장은 도출 (7)의 (iii)의 첫 문장으로 $\mathsf{Q} \vdash (s \mathrel{\dot{<}} \underline{n + 1} \to O_n(s))$를 얻고, $E = (x \mathrel{\dot{<}} \underline{n + 1} \to O_n(x))$에 (바)를 쓴다. 둘째 문장은 $\Gamma \vdash t \mathrel{\dot{<}} \underline{n + 1}$과 $\mathsf{Q} \cup \{t \mathrel{\dot{<}} \underline{n + 1}\} \vdash O_n(t)$에 도출 (4)를 쓴다($\Gamma \cup \mathsf{Q} = \Gamma$). 셋째 문장: $n = 0$이면 (5)와 도출 (3)이다. $n = n' + 1$이면 둘째 문장과 도출 (3)에 의해 $\Gamma \cup \{t \mathrel{\dot{<}} \underline{n}\} \vdash O_{n'}(t)$이고, (1)의 (iv)의 (d)와 가정에 의해 $\Gamma \vdash \neg O_{n'}(t)$이므로 $\Gamma \cup \{t \mathrel{\dot{<}} \underline{n}\} \vdash \bot$이다. 도출 (7)의 (iv)의 첫 문장을 쓴다.

**(7)** $T_n(s) = ((s \mathrel{\dot{<}} \underline{n} \lor \underline{n} \mathrel{\dot{<}} s) \lor s \doteq \underline{n})$으로 쓴다. 세 논리항 가운데 하나가 도출되면 도출 (7)의 (ii)의 첫 문장을 한두 번 써서 $T_n(s)$가 도출된다. "모든 닫힌 $L_A(\mathfrak{a})$-항 $s$에서 $\mathsf{Q} \vdash T_n(s)$"를 $n$에 대한 귀납으로 보인다. 새 매개 상수 $\mathfrak{c}$($s$에 나오지 않는 것)를 골라 $\Theta = \mathsf{Q}$, $C = T_n(s)$에 (다)를 쓴다.

$n = 0$: $s \doteq \dot{0}$이면 셋째 논리항이다. $\Theta' = \mathsf{Q} \cup \{s \doteq \dot{s}\, \mathfrak{c}\}$에서는 로빈슨 (5)의 (iv)와 (나)로 $\Theta' \vdash (\dot{s}\, \mathfrak{c} \mathbin{\dot{+}} \dot{0}) \doteq \dot{s}\, \mathfrak{c} \doteq s$이고, 로빈슨 (5)의 (viii)의 둘째 문장으로 $\Theta' \vdash \dot{0} \mathrel{\dot{<}} s$이다. 둘째 논리항이다.

$n$에서 $n + 1$로: $\Theta' = \mathsf{Q} \cup \{s \doteq \dot{0}\}$에서는 로빈슨 (5)의 (iv)와 (나)로 $\Theta' \vdash (\dot{s}\, \underline{n} \mathbin{\dot{+}} s) \doteq (\dot{s}\, \underline{n} \mathbin{\dot{+}} \dot{0}) \doteq \underline{n + 1}$이고 로빈슨 (5)의 (viii)로 $\Theta' \vdash s \mathrel{\dot{<}} \underline{n + 1}$이다. $\Theta'' = \mathsf{Q} \cup \{s \doteq \dot{s}\, \mathfrak{c}\}$에서는 귀납 가정을 $\mathfrak{c}$에 써서 $\Theta'' \vdash T_n(\mathfrak{c})$이고, 도출 (7)의 (ii)의 둘째 문장을 두 번 써서 세 경우를 나눈다. 새 매개 상수 $\mathfrak{b}$($s$, $\mathfrak{c}$에 나오지 않는 것)를 고른다.
- $\mathfrak{c} \mathrel{\dot{<}} \underline{n}$: (라)로 $(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \mathfrak{c}) \doteq \underline{n}$을 더한다. (나)로 $\dot{s}(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \mathfrak{c}) \doteq \underline{n + 1}$이고, 로빈슨 (5)의 (v)로 $(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \dot{s}\, \mathfrak{c}) \doteq \underline{n + 1}$이며, (나)로 $(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} s) \doteq \underline{n + 1}$이다. 로빈슨 (5)의 (viii)로 $s \mathrel{\dot{<}} \underline{n + 1}$, 첫째 논리항이다.
- $\underline{n} \mathrel{\dot{<}} \mathfrak{c}$: (라)로 $(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \underline{n}) \doteq \mathfrak{c}$를 더한다. (나)로 $\dot{s}(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \underline{n}) \doteq \dot{s}\, \mathfrak{c} \doteq s$이고, 로빈슨 (5)의 (v)로 $(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \underline{n + 1}) \doteq s$이다. 로빈슨 (5)의 (viii)로 $\underline{n + 1} \mathrel{\dot{<}} s$, 둘째 논리항이다.
- $\mathfrak{c} \doteq \underline{n}$: (나)로 $s \doteq \dot{s}\, \mathfrak{c} \doteq \dot{s}\, \underline{n} = \underline{n + 1}$, 셋째 논리항이다.

둘째 문장은 이것을 $s = t$에 쓴 것이고, 첫 문장은 $E = T_n(x)$에 (바)를 쓴 것이다((1)의 (ii)로 $T_n(x)(u/x) = T_n(u)$). 셋째 문장: 도출 (10)에 의해 [[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]의 (2)의 (iv)와 (iii)의 1차판 $(P \lor B), \neg B \vdash P$와 $(P \lor B), \neg P \vdash B$가 성립한다. $T_n(t)$와 $\neg\, t \doteq \underline{n}$에서 $(t \mathrel{\dot{<}} \underline{n} \lor \underline{n} \mathrel{\dot{<}} t)$를, 다시 $\neg\, t \mathrel{\dot{<}} \underline{n}$으로 $\underline{n} \mathrel{\dot{<}} t$를 얻는다(도출 (5)). 마지막 문장은 $k < n$인 $k$에 대한 가정에 (6)의 셋째 문장을 써서 $\Gamma \vdash \neg\, t \mathrel{\dot{<}} \underline{n}$을 얻고 셋째 문장을 쓴 것이다.

**(8)** (3)에 의해 $\mathsf{Q} \vdash t_1 \doteq \underline{a}$, $\mathsf{Q} \vdash t_2 \doteq \underline{b}$이다. 아래 넷에서 숫자항에 대한 사실을 얻으면 (나)로 $t_1$, $t_2$에 옮긴다.
- $a = b$: $\underline{a} = \underline{b}$이므로 (나)로 $\mathsf{Q} \vdash t_1 \doteq t_2$이다.
- $a \ne b$: $\Theta = \mathsf{Q} \cup \{t_1 \doteq t_2\}$에서 (나)로 $\Theta \vdash \underline{a} \doteq \underline{b}$이고, (4)에 의해 $\Theta \vdash \neg\, \underline{a} \doteq \underline{b}$이므로 $\Theta \vdash \bot$이다. 도출 (7)의 (iv)의 첫 문장을 쓴다.
- $a < b$: [[prime-number|소수]]의 (Z1)에 의해 $c = b - a - 1 \ge 0$이다. (2)에 의해 $\mathsf{Q} \vdash (\dot{s}\, \underline{c} \mathbin{\dot{+}} \underline{a}) \doteq \underline{(c + 1) + a} = \underline{b}$이므로 로빈슨 (5)의 (viii)로 $\mathsf{Q} \vdash \underline{a} \mathrel{\dot{<}} \underline{b}$이다.
- $b \le a$: $0 \le k < b$이면 [[well-ordering-principle|정렬 원리]]의 (Z6)에 의해 $k < a$이고 (L1)에 의해 $k \ne a$이므로 (4)에 의해 $\mathsf{Q} \vdash \neg\, \underline{a} \doteq \underline{k}$이다. (6)의 셋째 문장($t = \underline{a}$, $n = b$)에 의해 $\mathsf{Q} \vdash \neg\, \underline{a} \mathrel{\dot{<}} \underline{b}$이다. $\Theta = \mathsf{Q} \cup \{t_1 \mathrel{\dot{<}} t_2\}$에서 (나)로 $\Theta \vdash \underline{a} \mathrel{\dot{<}} \underline{b}$이므로 $\Theta \vdash \bot$이다.

원자 $L_A$-문장 $A$는 [[term-and-first-order-formula|항과 1차 논리식]]의 (3)에 의해 $\bot$이거나 $t_1 \mathrel{\dot{<}} t_2$이거나 $t_1 \doteq t_2$이다($L_A$의 관계 기호는 $\dot{<}$뿐이다). $\operatorname{FV}(A) = \emptyset$이므로 $t_1$, $t_2$는 닫힌 항이다. [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (ii)와 $\mathfrak{N}$의 해석에 의해 $\mathfrak{N} \models t_1 \doteq t_2$는 $a = b$와, $\mathfrak{N} \models t_1 \mathrel{\dot{<}} t_2$는 $a < b$와 같고, (Z5)에 의해 $a < b$가 아니면 $b \le a$이다. $A = \bot$이면 $\mathfrak{N} \not\models \bot$이고 도출 (10)에 의해 $\vdash \neg \bot$이다. 마지막 문장은 숫자항의 값 $\underline{k}^{\mathfrak{N}} = k$([[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 (1))에서 나온다.

**(9)** 대입의 정의에 의해 $(v \mathrel{\dot{<}} \underline{n} \to A)(u/v) = (u \mathrel{\dot{<}} \underline{n} \to A(u/v))$, $(v \mathrel{\dot{<}} \underline{n} \land A)(u/v) = (u \mathrel{\dot{<}} \underline{n} \land A(u/v))$이다. [[substitution-of-closed-terms|닫힌 항의 대입]]의 (3)에 의해 $A_k$와 $A(u/v)$는 문장이다.

(i) $\Rightarrow$: $k < n$이면 도출 (7)의 (vi)의 둘째 문장으로 $\Gamma \vdash (\underline{k} \mathrel{\dot{<}} \underline{n} \to A_k)$이고, (8)에 의해 $\Gamma \vdash \underline{k} \mathrel{\dot{<}} \underline{n}$이므로 도출 (7)의 (iii)의 둘째 문장으로 $\Gamma \vdash A_k$이다. $\Leftarrow$: 도출 (6)에 의해 $k < n$마다 $\Gamma$의 유한 부분집합 $\Gamma_k$로서 $\Gamma_k \vdash A_k$인 것이 있다. $\Gamma_0' = \mathsf{Q} \cup \Gamma_0 \cup \cdots \cup \Gamma_{n-1}$은 $\Gamma$의 유한 부분집합이다($n = 0$이면 $\mathsf{Q}$). 새 매개 상수 $\mathfrak{a}$를 $\Gamma_0'$과 $\forall v\, (v \mathrel{\dot{<}} \underline{n} \to A)$에 나오지 않게 고르면 [[parameters-and-quantifier-rules|매개 상수와 양화사 규칙]]의 (2)에 의해 $\mathfrak{a}$는 $A$에도 나오지 않는다. $\Theta = \Gamma_0' \cup \{\mathfrak{a} \mathrel{\dot{<}} \underline{n}\} \vdash A(\mathfrak{a}/v)$를 보인다. $n = 0$이면 (5)로 $\Theta \vdash \bot$이고 도출 (7)의 (v)를 쓴다. $n \ge 1$이면 (6)의 둘째 문장으로 $\Theta \vdash O_{n-1}(\mathfrak{a})$이고, $k < n$마다 $\Theta \cup \{\mathfrak{a} \doteq \underline{k}\}$에서 도출 (12)의 (i)로 $\underline{k} \doteq \mathfrak{a}$, 도출 (3)으로 $A_k$이므로 도출 (7)의 (viii)($E = A$)로 $A(\mathfrak{a}/v)$가 도출된다. (1)의 (iv)의 (b)를 쓴다. 도출 (7)의 (iii)의 첫 문장으로 $\Gamma_0' \vdash (v \mathrel{\dot{<}} \underline{n} \to A)(\mathfrak{a}/v)$이고, $\mathfrak{a}$는 $\Gamma_0'$에도 $(v \mathrel{\dot{<}} \underline{n} \to A)$에도 나오지 않으므로 도출 (7)의 (vi)의 첫 문장과 도출 (3)으로 $\Gamma \vdash \forall v\, (v \mathrel{\dot{<}} \underline{n} \to A)$이다.

(ii) $C = (A_0 \lor \cdots \lor A_{n-1})$은 (1)의 (ii)에 의해 문장이다. $\Rightarrow$: 새 매개 상수 $\mathfrak{a}$를 $\exists v\, (v \mathrel{\dot{<}} \underline{n} \land A)$와 $C$에 나오지 않게 고른다. $\Theta = \mathsf{Q} \cup \{(\mathfrak{a} \mathrel{\dot{<}} \underline{n} \land A(\mathfrak{a}/v))\}$에서 도출 (7)의 (i)로 두 논리항이 도출되고, (6)의 둘째 문장으로 $\Theta \vdash O_{n-1}(\mathfrak{a})$이다. $k < n$마다 $\Theta \cup \{\mathfrak{a} \doteq \underline{k}\}$에서 도출 (7)의 (viii)로 $A_k$가, (1)의 (iv)의 (a)로 $C$가 도출되므로 (1)의 (iv)의 (b)로 $\Theta \vdash C$이다. $\mathfrak{a}$는 $\mathsf{Q}$, $(v \mathrel{\dot{<}} \underline{n} \land A)$, $C$에 나오지 않으므로 도출 (7)의 (vii)의 둘째 문장($\Delta = \mathsf{Q}$)으로 $\Gamma \vdash C$이다. $\Leftarrow$: $k < n$마다 (8)과 도출 (3), (7)의 (i)로 $\Gamma \cup \{A_k\} \vdash (\underline{k} \mathrel{\dot{<}} \underline{n} \land A_k)$이고 도출 (7)의 (vii)의 첫 문장으로 $\Gamma \cup \{A_k\} \vdash \exists v\, (v \mathrel{\dot{<}} \underline{n} \land A)$이다. (1)의 (iv)의 (b)를 쓴다. "특히"는 (1)의 (iv)의 (a)이다.

(iii) $\Theta = \Gamma \cup \{\exists v\, (v \mathrel{\dot{<}} \underline{n} \land A)\}$가 모순임을 보인다. $n \ge 1$이면 (ii)를 $\Theta$에 써서 $\Theta \vdash C$이고 (1)의 (iv)의 (d)로 $\Theta \vdash \neg C$이다. $n = 0$이면 $A$에 나오지 않는 새 매개 상수 $\mathfrak{a}$에서 $\mathsf{Q} \cup \{(\mathfrak{a} \mathrel{\dot{<}} \dot{0} \land A(\mathfrak{a}/v))\} \vdash \bot$이고((5)), 도출 (7)의 (vii)의 둘째 문장으로 $\Theta \vdash \bot$이다. 도출 (7)의 (iv)의 첫 문장을 쓴다.

(iv) $\Gamma \cup \{\forall v\, (v \mathrel{\dot{<}} \underline{n} \to A)\} \vdash A_k$는 (i)의 $\Rightarrow$이고, 가정 $\Gamma \vdash \neg A_k$와 함께 모순이다.

(v) $v = x_j$이면 $w = x_{j+1}$로 두고, $E_1 = \forall v\, (v \mathrel{\dot{<}} w \to A)$, $E_2 = \exists v\, (v \mathrel{\dot{<}} w \land A)$라 하자. $\operatorname{FV}(A) \subseteq \{v\}$이므로 $\operatorname{FV}(E_i) \subseteq \{w\}$이고, $w \notin \operatorname{FV}(A)$이므로 [[substitution-of-closed-terms|닫힌 항의 대입]]의 (4)에 의해 $A(u/w) = A$이다. 그래서 $E_1(u/w) = \forall v\, (v \mathrel{\dot{<}} u \to A)$, $E_1(\underline{n}/w) = \forall v\, (v \mathrel{\dot{<}} \underline{n} \to A)$이고 $E_2$, $\neg E_1$, $\neg E_2$도 같다. (3)과 도출 (3)에 의해 $\Gamma \vdash u \doteq \underline{n}$이므로 도출 (7)의 (viii)의 두 문장을 $E_1$, $E_2$, $\neg E_1$, $\neg E_2$에 쓰면 된다.
:::

## 예시와 반례

:::example[닫힌 항 $(\underline{1} \mathbin{\dot{\times}} (\underline{1} \mathbin{\dot{+}} \underline{1}))$의 값]
이 항의 $\mathfrak{N}$에서의 값은 $1 \cdot (1 + 1) = 2$이므로 (3)에 의해 $\mathsf{Q} \vdash_{L_A} (\underline{1} \mathbin{\dot{\times}} (\underline{1} \mathbin{\dot{+}} \underline{1})) \doteq \underline{2}$입니다. 증명을 따라가면, 먼저 (2)로 $(\underline{1} \mathbin{\dot{+}} \underline{1}) \doteq \underline{2}$를 얻어 안쪽을 바꾸고, 다시 (2)로 $(\underline{1} \mathbin{\dot{\times}} \underline{2}) \doteq \underline{2}$를 얻습니다. 둘째 단계의 곱셈은 $\mathsf{Q}_7$을 두 번, $\mathsf{Q}_6$을 한 번 써서 $((\dot{0} \mathbin{\dot{+}} \underline{1}) \mathbin{\dot{+}} \underline{1})$로 풀고, 덧셈의 계산으로 끝냅니다. (8)에 의해 $\mathsf{Q} \vdash_{L_A} \underline{1} \mathrel{\dot{<}} (\underline{1} \mathbin{\dot{\times}} (\underline{1} \mathbin{\dot{+}} \underline{1}))$이기도 합니다.
:::

:::example[$\underline{2}$보다 작은 것]
(6)을 $n = 1$에 쓰면 $\mathsf{Q} \vdash_{L_A} \forall x\, (x \mathrel{\dot{<}} \underline{2} \to (x \doteq \underline{0} \lor x \doteq \underline{1}))$입니다. 그래서 (9)의 (i)에 의해 $\forall x\, (x \mathrel{\dot{<}} \underline{2} \to \neg\, x \doteq \dot{s}\, x)$가 $\mathsf{Q}$에서 도출되는 것은 $\neg\, \underline{0} \doteq \underline{1}$과 $\neg\, \underline{1} \doteq \underline{2}$가 둘 다 도출되는 것과 같고, 이 둘은 (4)로 도출됩니다.
:::

:::counterexample[숫자항마다 도출되는 $\neg\, x \mathrel{\dot{<}} x$의 전칭]
(8)에 의해 모든 $n$에서 $\mathsf{Q} \vdash_{L_A} \neg\, \underline{n} \mathrel{\dot{<}} \underline{n}$입니다. 그런데 [[robinson-arithmetic|로빈슨 산술]]의 (6)에 의해 $\forall x\, \neg\, x \mathrel{\dot{<}} x$는 $\mathsf{Q}$에서 도출되지 않습니다. 숫자항마다의 도출을 모아 전칭 문장을 얻는 규칙은 없습니다. $\forall\mathrm{I}$는 매개 상수 하나에 대한 도출을 요구하고, (5)–(7)의 전칭 문장도 그렇게 얻었습니다. 같은 뜻에서 (7)은 경계 $\underline{n}$마다의 진술이고, $\underline{n}$을 변수로 바꾼 $\forall x \forall y\, ((x \mathrel{\dot{<}} y \lor y \mathrel{\dot{<}} x) \lor x \doteq y)$는 이 항목이 다루지 않습니다.
:::

## 확인 질문

:::check[(7)의 마지막 문장에서 가정을 $0 \le k < n$인 $k$로 줄이면 결론이 그대로 성립하는가?]
성립하지 않습니다. $\Gamma = \mathsf{Q}$, $t = \underline{n}$이면 $k < n$인 모든 $k$에서 (4)에 의해 $\mathsf{Q} \vdash_{L_A} \neg\, \underline{n} \doteq \underline{k}$이지만, $\mathfrak{N} \not\models \underline{n} \mathrel{\dot{<}} \underline{n}$이므로 [[robinson-arithmetic|로빈슨 산술]]의 (3)에 의해 $\underline{n} \mathrel{\dot{<}} \underline{n}$은 도출되지 않습니다. 그 경우 (6)의 셋째 문장이 주는 것은 $\neg\, t \mathrel{\dot{<}} \underline{n}$까지입니다.
:::

:::check[(9)의 (ii)에서 $\Gamma \vdash_{L_A} \exists v\, (v \mathrel{\dot{<}} \underline{n} \land A)$이면 어떤 $k < n$에서 $\Gamma \vdash_{L_A} A_k$라고 할 수 있는가?]
진술은 그것을 말하지 않습니다. 진술이 주는 것은 유한 논리합 $(A_0 \lor \cdots \lor A_{n-1})$의 도출이고, (1)의 (iv)에도 논리합에서 논리항 하나를 꺼내는 규칙은 없습니다. 논리항 하나를 쓰려면 (1)의 (iv)의 (b)처럼 논리항마다 같은 결론을 끌어내 경우를 나눕니다.
:::

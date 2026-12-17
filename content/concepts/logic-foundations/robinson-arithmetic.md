---
title: 로빈슨 산술
title_en: Robinson Arithmetic
aliases: [로빈슨 산술 Q, 로빈슨의 Q, 𝖰, Robinson arithmetic, Robinson's Q]
kind: definition
field: logic-foundations
msc: ["03F30", "03B10"]
level: undergrad
summary: 다음 수, 덧셈, 곱셈, 순서에 관한 여덟 개의 L_A-문장의 집합을 로빈슨 산술 𝖰 라 한다. 𝖰 는 산술의 표준 모형 𝔑 에서 참이므로 무모순이고, 𝖰 에서 도출되는 L_A-문장은 𝔑 에서 참이다. 그러나 𝖰 의 모형에는 𝔑 이 아닌 것이 있어서, 𝔑 에서 참인 '어떤 수도 그 다음 수와 같지 않다'를 𝖰 는 도출하지 못한다.
requires: [first-order-language, term-and-first-order-formula, free-variables-and-sentences, substitution-of-closed-terms, structure-for-a-language, satisfaction-in-a-structure, satisfaction-depends-on-free-variables, derivability-first-order, soundness-of-first-order-natural-deduction, satisfiable-implies-consistent, nonstandard-model-of-arithmetic, prime-number, well-ordering-principle]
sources:
  - ref: open-logic-project-text
    loc: "Introduction to Incompleteness 장, Definitions 절, 정의 standard-model, 공리로 정한 이론의 정의, 로빈슨의 Q 의 정의, content/incompleteness/introduction/definitions.tex:40–121; Representability in Q 장, Introduction 절, content/incompleteness/representability-in-q/introduction.tex:27–54"
    checked: original
    note: "출처는 공리를 x, y, z 와 다음 수 기호 ′, 같음 =, 같지 않음 ≠ 로 적는다. 이 사이트는 변수 x_1, x_2, x_3 과 L_A 의 기호 ṡ, ≐ 로 적고, 출처의 'Obj 0 ≠ x′' 를 ¬ 0̇ ≐ ṡ x 로 적는다. 출처의 정의(103–121행)는 Q₁–Q₈ 을 공리라 하고 Q 를 그 공리에서 논리적으로 따르는 문장 전체 {A : {Q₁, …, Q₈} ⊨ A} 로 정한다(앞의 96–101행이 공리로 정한 이론을 그렇게 정의한다). 이 항목의 𝖰 는 공리 여덟 개의 집합 자체이고, 'A 가 𝖰 에서 도출된다'를 𝖰 ⊢_{L_A} A 로 말한다. 출처의 표준 모형(45–57행)은 정의역이 Nat 이고, 이 사이트의 𝔑 은 정의역을 ℤ_{≥0} 으로 적은 같은 구조이다. Representability in Q 장의 Introduction 절은 같은 여덟 공리를 다시 적고(32–39행), 숫자항을 0 에 ′ 를 n 번 붙인 항으로 정하며(41–44행), 46–50행에서 Q 는 ∀x x ≠ x′ 나 덧셈의 교환법칙도 증명하지 못할 만큼 약하다고 적는다. 이 항목의 (6)은 앞의 것이 증명되지 않는다는 것을 보인다."
  - ref: open-logic-project-text
    loc: "Representability in Q 장, Undecidability 절, content/incompleteness/representability-in-q/undecidability.tex:41–46; Introduction to Incompleteness 장, Undecidability and Incompleteness 절, content/incompleteness/introduction/undecidability.tex:58–65; Theories and Computability 장, Q has no Complete, Consistent, Axiomatizable Extensions 절, content/incompleteness/theories-computability/first-incompleteness.tex:36–40"
    checked: original
    note: "undecidability.tex(Representability in Q 장)의 41–46행은 Q 가 ω-무모순이라는 근거로 'the axioms of Q are true in the standard model N' 을 든다. 이 항목의 (2)와 같은 사실이다. introduction/undecidability.tex 의 64–65행은 표준 모형에서 참인 이론은 무모순이라고 괄호 안에 적고, first-incompleteness.tex 의 39행은 'Q is consistent' 라고 적는다. 둘 다 증명 없이 적은 문장이고, 이 항목은 (2)와 건전성으로 (3), (4)를 증명한다."
  - ref: open-logic-project-text
    loc: "Models of Arithmetic 장, Models of Q 절, 예 model-K-of-Q 와 그 뒤의 문제, content/model-theory/models-of-arithmetic/models-of-q.tex:26–131"
    checked: original
    note: "(6)의 구조 𝔎 는 출처의 예 model-K-of-Q(26–119행)의 구조 K 와 같은 것이다. 출처는 정의역을 Nat ∪ {a} 로 두고, 이 항목은 ℤ_{≥0} 에 없는 원소로 −1 을 쓴다. 출처는 Q₁–Q₅ 를 확인하고 나머지는 같은 방법이라 하며 Q₆–Q₈ 의 확인을 문제(121–131행)로 둔다. 이 항목은 여덟 공리를 모두 확인한다. 출처는 a < a 이므로 Q 가 ∀x ¬ x < x 를 증명하지 못한다고 결론짓고(115–118행), 같은 문제의 마지막 문장은 ′ 만 쓰는 문장으로서 N 에서 참이고 K 에서 거짓인 것을 찾으라고 한다. (6)의 ∀x ¬ x ≐ ṡ x 는 그런 문장이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처 오류 지적을 원문으로 대조, (6) 귀납 단계 통독"
updated: 2026-12-17
---

:::statement
언어 $L_A = \{\dot{0}, \dot{s}, \dot{+}, \dot{\times}, \dot{<}\}$, $\mathbb{Z}_{\ge 0}$과 산술의 표준 모형 $\mathfrak{N}$은 [[structure-for-a-language|L-구조]]의 (4)의 것이고, 변수 $x_n$과 매개 상수는 [[first-order-language|1차 언어]]의 것이다. 항, 닫힌 항, 논리식, 화면 표기와 줄임말 $\leftrightarrow$는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이고, $\operatorname{FV}$, 문장, $\mathrm{Sent}_M$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이며, 대입 $A(t/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이다. 닫힌 항의 값 $t^{\mathfrak{M}}$, 문장의 참 $\mathfrak{M} \models A$와 모형은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이고, $\vdash_L$과 무모순은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이다.

화면에서 $\dot{s}\, t$를 $\dot{s}(t)$로도 적는다. $t$가 $(t_1 \mathbin{\dot{+}} t_2)$ 꼴이면 괄호를 한 겹만 적어 $\dot{s}(t_1 \mathbin{\dot{+}} t_2)$로 쓴다.

**로빈슨 산술.** $x = x_1$, $y = x_2$, $z = x_3$으로 두고 다음 여덟 개의 $L_A$-논리식을 정한다.
$$
\begin{aligned}
\mathsf{Q}_1 &= \forall x \forall y\, (\dot{s}\, x \doteq \dot{s}\, y \to x \doteq y), \\
\mathsf{Q}_2 &= \forall x\, \neg\, \dot{0} \doteq \dot{s}\, x, \\
\mathsf{Q}_3 &= \forall x\, (x \doteq \dot{0} \lor \exists y\, x \doteq \dot{s}\, y), \\
\mathsf{Q}_4 &= \forall x\, (x \mathbin{\dot{+}} \dot{0}) \doteq x, \\
\mathsf{Q}_5 &= \forall x \forall y\, (x \mathbin{\dot{+}} \dot{s}\, y) \\
&\qquad \doteq \dot{s}(x \mathbin{\dot{+}} y), \\
\mathsf{Q}_6 &= \forall x\, (x \mathbin{\dot{\times}} \dot{0}) \doteq \dot{0}, \\
\mathsf{Q}_7 &= \forall x \forall y\, (x \mathbin{\dot{\times}} \dot{s}\, y) \\
&\qquad \doteq ((x \mathbin{\dot{\times}} y) \mathbin{\dot{+}} x), \\
\mathsf{Q}_8 &= \forall x \forall y\, (x \mathrel{\dot{<}} y \\
&\qquad \leftrightarrow \exists z\, (\dot{s}\, z \mathbin{\dot{+}} x) \doteq y)
\end{aligned}
$$
집합 $\mathsf{Q} = \{\mathsf{Q}_1, \dots, \mathsf{Q}_8\}$을 **로빈슨 산술**(Robinson arithmetic)이라 하고, 그 원소를 $\mathsf{Q}$의 **공리**라 한다. $L_A(\mathfrak{a})$-문장 $A$에 대해 $\mathsf{Q} \vdash_{L_A} A$일 때 $A$가 $\mathsf{Q}$**에서 도출된다**고 한다.

다음이 성립한다.

1. (문장) $\mathsf{Q}_1, \dots, \mathsf{Q}_8$은 $L_A$-문장이다. 그래서 $\mathsf{Q} \subseteq \mathrm{Sent}_{L_A} \subseteq \mathrm{Sent}_{L_A(\mathfrak{a})}$이고, $\mathsf{Q}$의 원소에는 매개 상수가 나오지 않는다.
2. (표준 모형) $\mathfrak{N} \models \mathsf{Q}$이다.
3. (참인 것만 도출한다) $\Gamma \subseteq \mathrm{Sent}_{L_A}$이고 $\mathfrak{N} \models \Gamma$이며(예: $\Gamma = \mathsf{Q}$) $A$가 $L_A$-문장이라 하자. $\Gamma \vdash_{L_A} A$이면 $\mathfrak{N} \models A$이고, $\Gamma \vdash_{L_A} \neg A$이면 $\mathfrak{N} \not\models A$이다.
4. (무모순) (3)의 $\Gamma$는 무모순인 집합이다. 특히 $\mathsf{Q}$는 무모순이고, $\mathsf{Q} \vdash_{L_A} A$와 $\mathsf{Q} \vdash_{L_A} \neg A$가 둘 다 성립하는 $L_A(\mathfrak{a})$-문장 $A$는 없다.
5. (공리를 닫힌 항에 쓰기) $\Gamma \subseteq \mathrm{Sent}_{L_A(\mathfrak{a})}$이고 $\mathsf{Q} \subseteq \Gamma$이며 $s$, $t$, $u$가 닫힌 $L_A(\mathfrak{a})$-항이라 하자.
   - (i) $\Gamma \vdash_{L_A} \dot{s}\, s \doteq \dot{s}\, t$이면 $\Gamma \vdash_{L_A} s \doteq t$이다.
   - (ii) $\Gamma \vdash_{L_A} \neg\, \dot{0} \doteq \dot{s}\, s$이다.
   - (iii) $\Gamma \vdash_{L_A} (s \doteq \dot{0} \lor \exists y\, s \doteq \dot{s}\, y)$이다.
   - (iv) $\Gamma \vdash_{L_A} (s \mathbin{\dot{+}} \dot{0}) \doteq s$이다.
   - (v) $\Gamma \vdash_{L_A} (s \mathbin{\dot{+}} \dot{s}\, t) \doteq \dot{s}(s \mathbin{\dot{+}} t)$이다.
   - (vi) $\Gamma \vdash_{L_A} (s \mathbin{\dot{\times}} \dot{0}) \doteq \dot{0}$이다.
   - (vii) $\Gamma \vdash_{L_A} (s \mathbin{\dot{\times}} \dot{s}\, t) \doteq ((s \mathbin{\dot{\times}} t) \mathbin{\dot{+}} s)$이다.
   - (viii) $\Gamma \vdash_{L_A} s \mathrel{\dot{<}} t$인 것은 정확히 $\Gamma \vdash_{L_A} \exists z\, (\dot{s}\, z \mathbin{\dot{+}} s) \doteq t$일 때이다. 특히 $\Gamma \vdash_{L_A} (\dot{s}\, u \mathbin{\dot{+}} s) \doteq t$이면 $\Gamma \vdash_{L_A} s \mathrel{\dot{<}} t$이다.
6. ($\mathfrak{N}$이 아닌 모형) 정의역이 $K = \mathbb{Z}_{\ge 0} \cup \{-1\}$이고 $m, n \in \mathbb{Z}_{\ge 0}$, $c, d \in K$에서
   $$
   \begin{gathered}
   \dot{0}^{\mathfrak{K}} = 0, \quad \dot{s}^{\mathfrak{K}}(n) = n + 1, \\
   \dot{s}^{\mathfrak{K}}(-1) = -1, \\
   \dot{+}^{\mathfrak{K}}(m, n) = m + n, \\
   \dot{\times}^{\mathfrak{K}}(m, n) = mn, \\
   \dot{\times}^{\mathfrak{K}}(c, 0) = \dot{\times}^{\mathfrak{K}}(0, c) = 0
   \end{gathered}
   $$
   이고, 나머지 경우(두 인자 가운데 하나가 $-1$이고 곱셈이면 다른 인자가 $0$이 아닐 때)에는 $\dot{+}^{\mathfrak{K}}(c, d) = \dot{\times}^{\mathfrak{K}}(c, d) = -1$이며,
   $$
   \begin{aligned}
   \dot{<}^{\mathfrak{K}} = {}&\{\langle m, n \rangle : m, n \in \mathbb{Z}_{\ge 0}, \\
   &\qquad m < n\} \\
   &\cup \{\langle c, -1 \rangle : c \in K\}
   \end{aligned}
   $$
   인 $L_A$-구조 $\mathfrak{K}$가 있다. $\mathfrak{K} \models \mathsf{Q}$이고, $L_A$-문장 $\forall x\, \neg\, x \doteq \dot{s}\, x$와 $\forall x\, \neg\, x \mathrel{\dot{<}} x$는 $\mathfrak{N}$에서 참이고 $\mathfrak{K}$에서 거짓이다. 그래서 이 두 문장은 $\mathsf{Q}$에서 도출되지 않고, 그 부정도 $\mathsf{Q}$에서 도출되지 않는다.
:::

:::english
Write $x = x_1$, $y = x_2$, $z = x_3$. **Robinson arithmetic** is the set $\mathsf{Q} = \{\mathsf{Q}_1, \dots, \mathsf{Q}_8\}$ of the $L_A$-sentences
$\forall x \forall y\,(\dot{s}\,x \doteq \dot{s}\,y \to x \doteq y)$, $\forall x\, \neg\,\dot{0} \doteq \dot{s}\,x$, $\forall x\,(x \doteq \dot{0} \lor \exists y\, x \doteq \dot{s}\,y)$, $\forall x\,(x \mathbin{\dot{+}} \dot{0}) \doteq x$, $\forall x \forall y\,(x \mathbin{\dot{+}} \dot{s}\,y) \doteq \dot{s}(x \mathbin{\dot{+}} y)$, $\forall x\,(x \mathbin{\dot{\times}} \dot{0}) \doteq \dot{0}$, $\forall x \forall y\,(x \mathbin{\dot{\times}} \dot{s}\,y) \doteq ((x \mathbin{\dot{\times}} y) \mathbin{\dot{+}} x)$ and $\forall x \forall y\,(x \mathrel{\dot{<}} y \leftrightarrow \exists z\,(\dot{s}\,z \mathbin{\dot{+}} x) \doteq y)$, its **axioms**.

1. The axioms are $L_A$-sentences without parameters.
2. $\mathfrak{N} \models \mathsf{Q}$.
3. If $\Gamma \subseteq \mathrm{Sent}_{L_A}$, $\mathfrak{N} \models \Gamma$ and $A$ is an $L_A$-sentence, then $\Gamma \vdash_{L_A} A$ implies $\mathfrak{N} \models A$, and $\Gamma \vdash_{L_A} \neg A$ implies $\mathfrak{N} \not\models A$.
4. Such a $\Gamma$, in particular $\mathsf{Q}$, is consistent.
5. For $\Gamma \supseteq \mathsf{Q}$ and closed $L_A(\mathfrak{a})$-terms $s$, $t$, $u$, the instances of the axioms hold: $\dot{s}\,s \doteq \dot{s}\,t$ yields $s \doteq t$; $\neg\,\dot{0} \doteq \dot{s}\,s$; $(s \doteq \dot{0} \lor \exists y\, s \doteq \dot{s}\,y)$; the four equations for $\dot{+}$ and $\dot{\times}$; and $\Gamma \vdash_{L_A} s \mathrel{\dot{<}} t$ iff $\Gamma \vdash_{L_A} \exists z\,(\dot{s}\,z \mathbin{\dot{+}} s) \doteq t$, so that $(\dot{s}\,u \mathbin{\dot{+}} s) \doteq t$ yields $s \mathrel{\dot{<}} t$.
6. The $L_A$-structure $\mathfrak{K}$ on $\mathbb{Z}_{\ge 0} \cup \{-1\}$ that agrees with $\mathfrak{N}$ on $\mathbb{Z}_{\ge 0}$, has $\dot{s}^{\mathfrak{K}}(-1) = -1$, sends sums and products involving $-1$ to $-1$ except that products with a factor $0$ are $0$, and has $c \mathrel{\dot{<}^{\mathfrak{K}}} -1$ for every $c$, is a model of $\mathsf{Q}$ in which $\forall x\, \neg\, x \doteq \dot{s}\,x$ and $\forall x\, \neg\, x \mathrel{\dot{<}} x$ are false. These sentences are true in $\mathfrak{N}$, and neither they nor their negations are derivable from $\mathsf{Q}$.
:::

## 직관

$\mathsf{Q}$의 공리는 수에 대해 누구나 아는 사실 몇 개입니다. 다음 수를 취하는 것은 단사이고($\mathsf{Q}_1$), $0$은 어떤 수의 다음 수도 아니며($\mathsf{Q}_2$), $0$이 아닌 수는 어떤 수의 다음 수입니다($\mathsf{Q}_3$). $\mathsf{Q}_4$–$\mathsf{Q}_7$은 덧셈과 곱셈을 둘째 인자에 대한 재귀로 정하는 식이고, $\mathsf{Q}_8$은 "$x < y$"를 "어떤 수의 다음 수에 $x$를 더하면 $y$"로 풀어 쓴 것입니다.

빠진 것은 귀납법입니다. 그래서 $\mathsf{Q}$는 구체적인 수, 곧 숫자항에 대한 계산은 해내지만(예시 '$\mathsf{Q}$에서 $1 + 1 = 2$의 도출'), "모든 $x$에서 $x \ne x + 1$"은 도출하지 못합니다. (6)의 구조 $\mathfrak{K}$가 그것을 보여 줍니다. $\mathfrak{K}$에는 자기 자신이 다음 수인 원소 $-1$이 있는데도 여덟 공리가 모두 참입니다. 여기서 $-1$은 음수라는 뜻 없이 $\mathbb{Z}_{\ge 0}$에 없는 원소 하나로 쓴 것입니다.

## 성질의 증명

:::proof
아래에서 "도출 (k)"는 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (k)를, "만족 (k)"는 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (k)를 뜻한다. 정수의 계산과 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z8), (L1)–(L3)과 그 항목들에서 받아들인 계산 법칙으로 다룬다.

**(1)** [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 정의에 의해 항의 자유변수는 그 항에 나오는 변수이고, $\operatorname{FV}(\neg A) = \operatorname{FV}(A)$, $\operatorname{FV}((A \ast B)) = \operatorname{FV}(A) \cup \operatorname{FV}(B)$, $\operatorname{FV}(Q v A) = \operatorname{FV}(A) - \{v\}$이다. 예컨대 $\mathsf{Q}_3$에서 $\operatorname{FV}(x \doteq \dot{s}\, y) = \{x, y\}$이므로 $\operatorname{FV}(\exists y\, x \doteq \dot{s}\, y) = \{x\}$이고, $\operatorname{FV}(x \doteq \dot{0}) = \{x\}$이므로 괄호 안의 논리합의 자유변수는 $\{x\}$이며, $\operatorname{FV}(\mathsf{Q}_3) = \emptyset$이다. 나머지 일곱도 같은 계산으로 자유변수가 없다. $\mathsf{Q}_i$에 나오는 기호는 논리 기호, 변수, $L_A$의 원소뿐이므로 [[term-and-first-order-formula|항과 1차 논리식]]의 (2), (4)에 의해 $\mathsf{Q}_i$는 $L_A$-논리식이고 매개 상수가 나오지 않는다. $L_A \subseteq L_A(\mathfrak{a})$이므로 같은 (4)에 의해 $\mathrm{Sent}_{L_A} \subseteq \mathrm{Sent}_{L_A(\mathfrak{a})}$이다.

**(2)** 만족 (5)의 (ii)와 [[satisfaction-in-a-structure|항의 값과 만족]]의 (1)–(3)에 의해, 양화사 아래의 논리식에 $x$, $y$의 값으로 $\mathbb{Z}_{\ge 0}$의 원소 $a$, $b$를 준 할당에서 확인하면 된다. $\mathfrak{N}$의 해석([[structure-for-a-language|L-구조]]의 (4))으로 계산한다.

- $\mathsf{Q}_1$: $a + 1 = b + 1$이면 (Z7)에 의해 $a = b$이다.
- $\mathsf{Q}_2$: $0 \le a$이므로 (Z7)과 (Z8), (Z6)에 의해 $0 < a + 1$이고 (L1)에 의해 $0 \ne a + 1$이다.
- $\mathsf{Q}_3$: $a \ne 0$이면 (Z5)에 의해 $0 < a$이고 (Z1)에 의해 $1 \le a$이므로 $a - 1 \in \mathbb{Z}_{\ge 0}$이며 $a = (a - 1) + 1$이다. 만족 (5)의 (iii)에 의해 $\exists y\, x \doteq \dot{s}\, y$가 만족된다.
- $\mathsf{Q}_4$–$\mathsf{Q}_7$: $a + 0 = a$, $a + (b + 1) = (a + b) + 1$, $a \cdot 0 = 0$, $a(b + 1) = ab + a$이다.
- $\mathsf{Q}_8$: $a < b$이면 (Z1)에 의해 $c = b - a - 1 \ge 0$이고 $(c + 1) + a = b$이다. 거꾸로 $c \in \mathbb{Z}_{\ge 0}$이고 $(c + 1) + a = b$이면 $1 \le c + 1$이므로 (Z7)에 의해 $1 + a \le b$이고, (L3)과 (Z6)에 의해 $a < b$이다. 그래서 두 쪽의 참이 같고, 만족 (4)의 (iii)에 의해 $\leftrightarrow$가 만족된다.

**(3)** [[soundness-of-first-order-natural-deduction|1차 논리의 건전성 정리]]의 (4)를 $L = L_A$와 $L_A$-구조 $\mathfrak{N}$에 쓰면 $\Gamma \vdash_{L_A} A$에서 $\mathfrak{N} \models A$를 얻는다. $\neg A$도 $L_A$-문장이므로 $\Gamma \vdash_{L_A} \neg A$이면 $\mathfrak{N} \models \neg A$이고, 만족 (4)의 (ii)에 의해 $\mathfrak{N} \not\models A$이다.

**(4)** $\mathfrak{N}$은 $\Gamma$의 모형인 $L_A$-구조이므로 [[satisfiable-implies-consistent|만족가능하면 무모순이다]]의 (4)에 의해 $\Gamma$는 무모순이다. (2)에 의해 $\Gamma = \mathsf{Q}$에 쓸 수 있다. $\mathsf{Q} \vdash_{L_A} A$이고 $\mathsf{Q} \vdash_{L_A} \neg A$이면 도출 (11)의 (i)에 의해 $\mathsf{Q}$가 모순인 집합이 되어 어긋난다.

**(5)** 도출 (2)와 (3)에 의해 $\Gamma \vdash_{L_A} \mathsf{Q}_i$이다. 대입은 [[substitution-of-closed-terms|닫힌 항의 대입]]의 정의대로 계산한다. $s$, $t$는 닫힌 항이므로 같은 항목의 (1)에 의해 $s(t/y) = s$이다. $\mathsf{Q}_i = \forall x \forall y\, E$ 꼴이면 $\operatorname{FV}(\forall y\, E) \subseteq \{x\}$이므로 도출 (7)의 (vi)의 둘째 문장에 의해 $\Gamma \vdash_{L_A} (\forall y\, E)(s/x) = \forall y\, E(s/x)$이고($y \ne x$), 한 번 더 쓰면 $\Gamma \vdash_{L_A} E(s/x)(t/y)$이다. 그래서 $\mathsf{Q}_1$에서 $\Gamma \vdash_{L_A} (\dot{s}\, s \doteq \dot{s}\, t \to s \doteq t)$를 얻고, 도출 (7)의 (iii)의 둘째 문장으로 (i)을 얻는다. 같은 방법으로 $\mathsf{Q}_2$에서 (ii), $\mathsf{Q}_3$에서 (iii)을 얻는다. (iii)에서 $(\exists y\, x \doteq \dot{s}\, y)(s/x) = \exists y\, s \doteq \dot{s}\, y$이다. $\mathsf{Q}_4$–$\mathsf{Q}_7$에서 (iv)–(vii)을 얻는다.

(viii): $\mathsf{Q}_8$에서 같은 방법으로 $\Gamma \vdash_{L_A} (s \mathrel{\dot{<}} t \leftrightarrow \exists z\, (\dot{s}\, z \mathbin{\dot{+}} s) \doteq t)$를 얻는다($z$는 $x$, $y$와 다르므로 $\exists z$ 아래로 대입이 들어간다). $\leftrightarrow$는 두 조건문의 논리곱의 줄임말이므로 도출 (7)의 (i)의 둘째 문장으로 두 조건문을 얻고, 도출 (7)의 (iii)의 둘째 문장으로 두 방향을 얻는다. 마지막 문장: $E = (\dot{s}\, z \mathbin{\dot{+}} s) \doteq t$로 두면 $\operatorname{FV}(E) \subseteq \{z\}$이고 $E(u/z) = (\dot{s}\, u \mathbin{\dot{+}} s) \doteq t$이므로, 도출 (7)의 (vii)의 첫 문장에 의해 $\Gamma \vdash_{L_A} \exists z\, E$이고 앞의 방향에 의해 $\Gamma \vdash_{L_A} s \mathrel{\dot{<}} t$이다.

**(6)** 먼저 $\mathfrak{K}$가 $L_A$-구조임을 본다. $-1 \notin \mathbb{Z}_{\ge 0}$이므로 각 경우는 겹치지 않고, $\dot{\times}^{\mathfrak{K}}(c, 0)$과 $\dot{\times}^{\mathfrak{K}}(0, c)$는 둘 다 $0$이므로 $c = 0$일 때도 어긋나지 않는다. 값은 모두 $K$에 있고 $K \ne \emptyset$이며 $\dot{<}^{\mathfrak{K}} \subseteq K^{\{1, 2\}}$이다. 아래에서 $c^{+} = \dot{s}^{\mathfrak{K}}(c)$, $c \oplus d = \dot{+}^{\mathfrak{K}}(c, d)$, $c \otimes d = \dot{\times}^{\mathfrak{K}}(c, d)$로 쓴다. 정의에 의해 $c$나 $d$가 $-1$이면 $c \oplus d = -1$이다. (2)에서와 같이 $x$, $y$의 값 $c$, $d \in K$에서 확인한다.

- $\mathsf{Q}_1$: $c^{+} = d^{+}$라 하자. 둘 다 $\mathbb{Z}_{\ge 0}$에 있으면 (Z7)에 의해 $c = d$이다. $c = -1$이면 $d^{+} = -1$인데, $d \in \mathbb{Z}_{\ge 0}$이면 $d^{+} = d + 1 \ge 1$이므로 $d = -1$이다. $d = -1$일 때도 같다.
- $\mathsf{Q}_2$: $c \in \mathbb{Z}_{\ge 0}$이면 $c^{+} = c + 1 \ne 0$이고, $(-1)^{+} = -1 \ne 0$이다.
- $\mathsf{Q}_3$: $c \in \mathbb{Z}_{\ge 0}$이고 $c \ne 0$이면 (2)에서처럼 $c = (c - 1)^{+}$이고, $-1 = (-1)^{+}$이다.
- $\mathsf{Q}_4$: $c \in \mathbb{Z}_{\ge 0}$이면 $c \oplus 0 = c$이고, $(-1) \oplus 0 = -1$이다.
- $\mathsf{Q}_5$: $c$, $d$가 둘 다 $\mathbb{Z}_{\ge 0}$에 있으면 (2)와 같다. 하나가 $-1$이면 $d^{+}$도 $c$나 $-1$을 그대로 남기므로 $c \oplus d^{+} = -1$이고 $(c \oplus d)^{+} = (-1)^{+} = -1$이다.
- $\mathsf{Q}_6$: 정의에 의해 $c \otimes 0 = 0$이다.
- $\mathsf{Q}_7$: $c$, $d \in \mathbb{Z}_{\ge 0}$이면 (2)와 같다. $c = 0$이면 $0 \otimes d^{+} = 0$이고 $(0 \otimes d) \oplus 0 = 0 \oplus 0 = 0$이다. $c \ne 0$이고 $d = -1$이면 $d^{+} = -1$이므로 $c \otimes d^{+} = -1$이고 $(c \otimes d) \oplus c = (-1) \oplus c = -1$이다. $c = -1$이고 $d \in \mathbb{Z}_{\ge 0}$이면 $d^{+} = d + 1 \ne 0$이므로 $c \otimes d^{+} = -1$이고, 오른쪽은 $(\dots) \oplus (-1) = -1$이다.
- $\mathsf{Q}_8$: $\langle c, d \rangle \in \dot{<}^{\mathfrak{K}}$인 것과 $e^{+} \oplus c = d$인 $e \in K$가 있는 것이 같음을 보인다. $c$, $d \in \mathbb{Z}_{\ge 0}$이면 $e^{+} \oplus c = d \ge 0$에서 $e \ne -1$이어야 하므로 (2)의 $\mathsf{Q}_8$과 같다. $d = -1$이면 $\langle c, -1 \rangle \in \dot{<}^{\mathfrak{K}}$이고 $e = -1$에서 $e^{+} \oplus c = -1$이다. $c = -1$이고 $d \in \mathbb{Z}_{\ge 0}$이면 $\langle -1, d \rangle \notin \dot{<}^{\mathfrak{K}}$이고, 모든 $e$에서 $e^{+} \oplus (-1) = -1 \ne d$이다.

그래서 $\mathfrak{K} \models \mathsf{Q}$이다. $x$의 값이 $-1$인 할당은 $x \doteq \dot{s}\, x$와 $x \mathrel{\dot{<}} x$를 만족시키므로($(-1)^{+} = -1$, $\langle -1, -1 \rangle \in \dot{<}^{\mathfrak{K}}$) 만족 (5)의 (ii)와 (4)의 (ii)에 의해 두 문장은 $\mathfrak{K}$에서 거짓이다. $\mathfrak{N}$에서는 모든 $a \in \mathbb{Z}_{\ge 0}$에서 (L3)에 의해 $a \ne a + 1$이고 (Z5)에 의해 $a < a$가 아니므로 두 문장이 참이다. 두 문장 가운데 하나를 $A$라 하자. $\mathsf{Q} \vdash_{L_A} A$이면 [[soundness-of-first-order-natural-deduction|1차 논리의 건전성 정리]]의 (4)를 $\mathfrak{K}$에 써서 $\mathfrak{K} \models A$가 되어 어긋난다. $\mathsf{Q} \vdash_{L_A} \neg A$이면 (3)에 의해 $\mathfrak{N} \not\models A$가 되어 어긋난다.
:::

## 예시와 반례

:::example[$\mathsf{Q}$에서 $1 + 1 = 2$의 도출]
$\underline{1} = \dot{s}\, \dot{0}$, $\underline{2} = \dot{s}\, \dot{s}\, \dot{0}$입니다([[nonstandard-model-of-arithmetic|산술의 비표준 모형]]의 숫자항). (5)의 (v)에서 $s = \dot{s}\, \dot{0}$, $t = \dot{0}$로 두면
$$
\mathsf{Q} \vdash_{L_A} (\dot{s}\, \dot{0} \mathbin{\dot{+}} \dot{s}\, \dot{0}) \doteq \dot{s}(\dot{s}\, \dot{0} \mathbin{\dot{+}} \dot{0})
$$
이고, (5)의 (iv)에서 $\mathsf{Q} \vdash_{L_A} (\dot{s}\, \dot{0} \mathbin{\dot{+}} \dot{0}) \doteq \dot{s}\, \dot{0}$입니다. 같음 규칙으로 뒤의 등식의 양변에 $\dot{s}$를 붙이면([[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (12)의 (iii)) $\dot{s}(\dot{s}\, \dot{0} \mathbin{\dot{+}} \dot{0}) \doteq \dot{s}\, \dot{s}\, \dot{0}$이고, 같은 항목의 (12)의 (ii)로 이어 붙이면 $\mathsf{Q} \vdash_{L_A} (\underline{1} \mathbin{\dot{+}} \underline{1}) \doteq \underline{2}$입니다. 귀납법을 쓰지 않고 공리를 두 번 쓴 계산입니다.
:::

:::counterexample[$\mathsf{Q}_8$을 빼면 순서에 대해 아무것도 도출되지 않는다]
$\mathsf{Q}_1$–$\mathsf{Q}_7$에는 $\dot{<}$가 나오지 않습니다. 그래서 $\mathfrak{N}$에서 $\dot{<}$의 해석만 공집합으로 바꾼 $L_A$-구조도 이 일곱 문장을 모두 참으로 만듭니다. (2)의 증명에서 $\mathsf{Q}_1$–$\mathsf{Q}_7$을 확인한 계산은 $\dot{0}$, $\dot{s}$, $\dot{+}$, $\dot{\times}$의 해석만 쓰기 때문입니다. 그 구조에서 $\dot{0} \mathrel{\dot{<}} \dot{s}\, \dot{0}$은 거짓이므로, 건전성에 의해 $\{\mathsf{Q}_1, \dots, \mathsf{Q}_7\} \nvdash_{L_A} \dot{0} \mathrel{\dot{<}} \dot{s}\, \dot{0}$입니다. 반면 $\mathsf{Q}$에서는 (5)의 (viii)과 (iv)로 $\dot{0} \mathrel{\dot{<}} \dot{s}\, \dot{0}$이 도출됩니다.
:::

## 확인 질문

:::check[(6)의 $\mathfrak{K}$에서 $0 \oplus (-1)$과 $(-1) \oplus 0$은 각각 무엇인가?]
둘 다 $-1$입니다. 인자 가운데 하나가 $-1$인 합은 정의에 의해 $-1$입니다. 그래서 $\mathfrak{K}$에서는 이 두 합이 같지만, $\mathsf{Q}_4$가 말하는 것은 둘째 것($x \mathbin{\dot{+}} \dot{0} \doteq x$)뿐이고 $\dot{0} \mathbin{\dot{+}} x \doteq x$는 공리에 없습니다.
:::

:::check[(6)에서 $\neg \forall x\, \neg\, x \doteq \dot{s}\, x$가 $\mathsf{Q}$에서 도출되지 않는다는 것을 보일 때 $\mathfrak{K}$ 대신 $\mathfrak{N}$을 쓰는 까닭은?]
$\mathfrak{K}$에서는 $\neg \forall x\, \neg\, x \doteq \dot{s}\, x$가 참이어서, 이 문장이 도출된다고 해도 $\mathfrak{K}$와 어긋나지 않습니다. 도출되지 않음을 보이려면 $\mathsf{Q}$의 모형이면서 그 문장이 거짓인 구조가 필요하고, $\mathfrak{N}$이 그런 구조입니다. 두 문장에 두 모형이 하나씩 쓰입니다.
:::

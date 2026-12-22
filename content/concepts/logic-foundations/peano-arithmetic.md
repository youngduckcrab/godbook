---
title: 페아노 산술
title_en: Peano Arithmetic
aliases: [페아노 산술 PA, 𝖯𝖠, 귀납 공리, 귀납꼴, 1차 페아노 산술, Peano arithmetic, induction schema, first-order Peano arithmetic]
kind: definition
field: logic-foundations
msc: ["03F30"]
level: undergrad
summary: 로빈슨 산술의 여덟 공리에, 산술의 언어의 논리식마다 하나씩 "0 에서 성립하고 다음 수로 옮겨 가면 모든 수에서 성립한다"는 귀납 공리를 더한 문장의 집합을 페아노 산술이라 한다. 이 사이트는 변수 자리에 닫힌 항만 대입하므로 "다음 수에서 성립한다"를 등식과 양화사로 풀어 쓰고, 그것이 모든 구조에서 뜻한 바와 같다는 것을 보인다.
requires: [first-order-language, term-and-first-order-formula, free-variables-and-sentences, substitution-of-closed-terms, structure-for-a-language, satisfaction-in-a-structure, satisfaction-depends-on-free-variables, substitution-lemma, bounded-quantifier-and-sigma1-formulas, robinson-arithmetic]
sources:
  - ref: open-logic-project-text
    loc: "Introduction to Incompleteness 장, Definitions 절, 귀납꼴과 Peano arithmetic 의 정의, content/incompleteness/introduction/definitions.tex:96–101, 123–135"
    checked: original
    note: "출처는 논리식 A(x) 와 그 나머지 자유변수 y_1, …, y_n 에 대해 앞에 ∀y_1 … ∀y_n 을 붙이고 안쪽을 (A(0) ∧ ∀x(A(x) → A(x′))) → ∀x A(x) 로 적는다. A(x′) 은 변수 x 자리에 변수가 든 항 x′ 을 넣은 것이다. 이 사이트의 대입은 닫힌 항만 넣으므로, 이 항목은 A(x′) 자리에 ∀y(y ≐ ṡx → ∀x(x ≐ y → B)) 를 둔다. (3)은 이것이 모든 구조에서 x 의 다음 수에서 B 가 만족된다는 뜻임을 보인다. 출처는 Q 의 공리와 귀납꼴의 문장 모두에서 논리적으로 따르는 문장 전체를 PA 라 하고(공리로 정한 이론의 정의는 96–101행), 이 항목의 PA 는 공리의 집합 자체이다. 출처는 양화사로 묶는 변수를 A 의 자유변수로 말하고, 이 항목은 자유변수가 아닌 변수를 더 묶는 것도 허락한다."
  - ref: open-logic-project-text
    loc: "Representability in Q 장, Introduction 절, content/incompleteness/representability-in-q/introduction.tex:55–72; Theories and Their Models 장, Examples of First-Order Theories 절, content/first-order-logic/models-theories/theories.tex:40–60; Metatheory of Second-order Logic 장, Second-order Arithmetic 절, content/second-order-logic/metatheory/second-order-arithmetic.tex:13–47"
    checked: original
    note: "앞의 곳은 PA 를 Q 에 귀납꼴을 더한 것으로 다시 적고, 자유변수가 더 있으면 앞에 전칭 양화사를 붙여 문장으로 만든다고 설명한다(61–68행). 뒤의 곳은 Q_3 에 해당하는 문장 없이 일곱 문장과 귀납꼴을 적고, 귀납꼴은 여기 적은 것보다 조금 더 복잡하다고 괄호 안에 적는다(56–57행). 셋째 곳은 Q 의 여덟 공리에 귀납꼴을 더한 PA 를 다시 적고, 귀납꼴이 논리식마다 하나씩 문장을 준다고 말한다. 이어서 이차 논리의 귀납 공리를, 정의역의 부분집합 X 가 0 을 품고 다음 수에 닫혀 있으면 X 가 정의역 전체라는 뜻으로 읽는다(38–42행). (3)의 조건은 이 읽기에서 X 를 논리식 B 가 정하는 집합으로 둔 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
언어 $L_A = \{\dot{0}, \dot{s}, \dot{+}, \dot{\times}, \dot{<}\}$는 [[structure-for-a-language|L-구조]]의 (4)의 것이고, 어휘와 변수는 [[first-order-language|1차 언어]]의 것이며, 논리식과 그 화면 표기는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이다. $\operatorname{FV}$, 문장, $\mathrm{Sent}_M$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이고, 대입 $B(t/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이며, 늘어놓은 양화사 $\forall v_1 \cdots \forall v_m E$는 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 것이다. 할당, $s[a/x]$, 만족 $\mathfrak{M} \models A[s]$는 [[satisfaction-in-a-structure|항의 값과 만족]]의 것이고, 문장의 참은 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 것이며, 로빈슨 산술 $\mathsf{Q}$는 [[robinson-arithmetic|로빈슨 산술]]의 것이다. 아래에서 $M$은 $L_A \subseteq M$인 어휘이다.

**귀납 논리식.** $B$가 $M$-논리식이고 $x$, $y$가 서로 다른 변수이며 $y \notin \operatorname{FV}(B)$일 때
$$
\begin{aligned}
&\operatorname{IndAx}(B, x, y) \\
&= \bigl((B(\dot{0}/x) \land \forall x\, (B \to {} \\
&\qquad\quad \forall y\, (y \doteq \dot{s}\, x \to {} \\
&\qquad\quad \forall x\, (x \doteq y \to B)))) \\
&\qquad \to \forall x B\bigr)
\end{aligned}
$$
로 둔다.

**귀납 공리.** $B$가 $L_A$-논리식이고 $x$, $y$가 위와 같다고 하자. $m \ge 0$이 정수이고 $v_1, \dots, v_m$이 $\operatorname{FV}(B) - \{x\} \subseteq \{v_1, \dots, v_m\}$인 서로 다른 변수일 때
$$
\forall v_1 \cdots \forall v_m \operatorname{IndAx}(B, x, y)
$$
를 $B$의 **귀납 공리**(induction axiom)라 한다. $m = 0$이면 이것은 $\operatorname{IndAx}(B, x, y)$이고, 이 경우는 $\operatorname{FV}(B) \subseteq \{x\}$일 때 있다.

**페아노 산술.** $\mathsf{Q}$의 여덟 공리와 모든 $L_A$-논리식의 귀납 공리 전체를 모은 집합을 **페아노 산술**(Peano arithmetic)이라 하고 $\mathsf{PA}$로 쓴다.

다음이 성립한다.

1. (자유변수) $\operatorname{IndAx}(B, x, y)$는 $M$-논리식이고 $\operatorname{FV}(\operatorname{IndAx}(B, x, y)) = \operatorname{FV}(B) - \{x\}$이다.
2. (문장) 귀납 공리는 $L_A$-문장이다. 모든 $L_A$-논리식 $B$와 변수 $x$에 대해 $B$의 귀납 공리 $\forall v_1 \cdots \forall v_m \operatorname{IndAx}(B, x, y)$가 있다. 그래서 $\mathsf{Q} \subseteq \mathsf{PA} \subseteq \mathrm{Sent}_{L_A}$이고, $\mathsf{PA}$의 원소에는 매개 상수가 나오지 않는다.
3. (귀납 논리식의 뜻) $\mathfrak{M}$이 정의역이 $D$인 $M$-구조이고 $s$가 $D$ 위의 할당이라 하자. $X = \{a \in D : \mathfrak{M} \models B[s[a/x]]\}$로 두면, $\mathfrak{M} \models \operatorname{IndAx}(B, x, y)[s]$인 것은 정확히 다음일 때이다: $\dot{0}^{\mathfrak{M}} \in X$이고 $X$의 모든 원소 $a$에서 $\dot{s}^{\mathfrak{M}}(a) \in X$이면 $X = D$이다. 이 조건에는 $y$가 나오지 않는다.
4. (귀납 공리의 참) $\mathfrak{M}$이 $M$-구조이면, $\mathfrak{M} \models \forall v_1 \cdots \forall v_m \operatorname{IndAx}(B, x, y)$인 것은 정확히 $D$ 위의 모든 할당 $s$에서 (3)의 조건이 성립할 때이다.
:::

:::english
Let $M$ be a vocabulary with $L_A \subseteq M$.

**Induction formulas.** For an $M$-formula $B$ and distinct variables $x$, $y$ with $y \notin \operatorname{FV}(B)$, let $\operatorname{IndAx}(B, x, y)$ be the formula
$$
\begin{aligned}
&\bigl((B(\dot{0}/x) \land \forall x\, (B \to {} \\
&\quad \forall y\, (y \doteq \dot{s}\, x \to {} \\
&\quad \forall x\, (x \doteq y \to B)))) \\
&\quad \to \forall x B\bigr).
\end{aligned}
$$

**Induction axioms.** Let $B$ be an $L_A$-formula and $x$, $y$ as above. If $m \ge 0$ and $v_1, \dots, v_m$ are distinct variables with $\operatorname{FV}(B) - \{x\} \subseteq \{v_1, \dots, v_m\}$, then $\forall v_1 \cdots \forall v_m \operatorname{IndAx}(B, x, y)$ is an **induction axiom** for $B$. For $m = 0$ it is $\operatorname{IndAx}(B, x, y)$; this case occurs when $\operatorname{FV}(B) \subseteq \{x\}$.

**Peano arithmetic**, written $\mathsf{PA}$, is the set consisting of the eight axioms of $\mathsf{Q}$ and all induction axioms for all $L_A$-formulas.

1. $\operatorname{IndAx}(B, x, y)$ is an $M$-formula and $\operatorname{FV}(\operatorname{IndAx}(B, x, y)) = \operatorname{FV}(B) - \{x\}$.
2. Induction axioms are $L_A$-sentences, and every $L_A$-formula $B$ and variable $x$ have an induction axiom $\forall v_1 \cdots \forall v_m \operatorname{IndAx}(B, x, y)$. Hence $\mathsf{Q} \subseteq \mathsf{PA} \subseteq \mathrm{Sent}_{L_A}$, and no parameter occurs in an element of $\mathsf{PA}$.
3. Let $\mathfrak{M}$ be an $M$-structure with domain $D$, $s$ an assignment on $D$ and $X = \{a \in D : \mathfrak{M} \models B[s[a/x]]\}$. Then $\mathfrak{M} \models \operatorname{IndAx}(B, x, y)[s]$ iff the following holds: if $\dot{0}^{\mathfrak{M}} \in X$ and $\dot{s}^{\mathfrak{M}}(a) \in X$ for every $a \in X$, then $X = D$. The variable $y$ does not appear in this condition.
4. For an $M$-structure $\mathfrak{M}$, $\mathfrak{M} \models \forall v_1 \cdots \forall v_m \operatorname{IndAx}(B, x, y)$ iff the condition in (3) holds for every assignment $s$ on $D$.
:::

## 직관

도미노를 한 줄로 세워 놓고, 첫 도미노가 넘어지고 넘어진 도미노마다 바로 다음 것을 넘어뜨리면 모두 넘어집니다. 귀납 공리는 이 말을 논리식 $B$ 하나에 대해 문장으로 적은 것입니다. $B(\dot{0}/x)$가 첫 도미노이고, 가운데의 $\forall x\, (B \to \cdots)$가 "바로 다음 것을 넘어뜨린다"입니다. 한 문장으로 "모든 성질"을 말할 수는 없으므로 논리식마다 공리를 하나씩 둡니다. 그래서 $\mathsf{PA}$는 무한집합입니다.

책에서는 귀납 공리를 보통 $(B(0) \land \forall x\, (B(x) \to B(x + 1))) \to \forall x B(x)$로 적습니다. 여기서 $B(x + 1)$은 변수 $x$ 자리에 변수가 든 항 $x + 1$을 넣은 것입니다. 이 사이트의 대입은 변수가 없는 닫힌 항만 넣으므로 이 표기를 쓸 수 없습니다. 대신 "$x$의 다음 수에서 $B$"를 이렇게 풀어 씁니다. $x$의 다음 수를 $y$라 부르고($y \doteq \dot{s}\, x$), 이제 $x$를 새로 양화해 "$y$와 같은 $x$에서는 $B$이다"($\forall x\, (x \doteq y \to B)$)라고 말합니다. $y$는 다음 수를 잠깐 적어 두는 쪽지입니다. 안쪽에서 $x$를 다시 묶으므로 바깥의 $x$ 값은 가려지지만, 필요한 값은 $y$에 적혀 있습니다. (3)은 이 문장이 어느 구조에서든 뜻한 대로 읽힌다는 것을 말합니다.

## 성질의 증명

:::proof
"만족 (k)"는 [[satisfaction-in-a-structure|항의 값과 만족]]의 (k)를 뜻한다. $B$ 안에서 $x$나 $y$가 양화사에 묶여 나오는지는 아래에서 쓰이지 않는다.

**(1)** [[substitution-of-closed-terms|닫힌 항의 대입]]의 (2)에 의해 $B(\dot{0}/x)$는 $M$-논리식이고, 나머지는 [[term-and-first-order-formula|항과 1차 논리식]]의 (2)의 규칙으로 만든 것이므로 $\operatorname{IndAx}(B, x, y)$는 $M$-논리식이다. $V = \operatorname{FV}(B) - \{x\}$로 두자. $y \notin V$이다. [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 정의로 안쪽부터 계산하면 자유변수의 집합은 차례로 다음과 같다.

- $\forall x\, (x \doteq y \to B)$에서 $(\{x, y\} \cup \operatorname{FV}(B)) - \{x\} = V \cup \{y\}$.
- $\forall y\, (y \doteq \dot{s}\, x \to \forall x\, (x \doteq y \to B))$에서 $(\{x, y\} \cup V) - \{y\} = V \cup \{x\}$. 여기서 $y \notin V$를 쓴다.
- $\forall x\, (B \to \cdots)$에서 $(\operatorname{FV}(B) \cup V \cup \{x\}) - \{x\} = V$.

또 닫힌 항의 대입의 (3)에 의해 $\operatorname{FV}(B(\dot{0}/x)) = V$이고 $\operatorname{FV}(\forall x B) = V$이다. 그래서 전체의 자유변수의 집합은 $V$이다.

**(2)** $m = 0$이면 $V \subseteq \emptyset$이므로 (1)에 의해 $\operatorname{IndAx}(B, x, y)$는 문장이다. $m \ge 1$이면 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 (1)의 (ii)에 의해 자유변수의 집합이 $V - \{v_1, \dots, v_m\} = \emptyset$이다. $\operatorname{FV}(B)$는 유한집합이므로(자유롭게 나오는 변수와 문장의 (3)) $V$의 원소를 서로 다른 $v_1, \dots, v_m$으로 늘어놓을 수 있고, $x$와 다르고 $\operatorname{FV}(B)$에 들지 않는 변수 $y$가 있다. 이것으로 $B$의 귀납 공리를 얻는다. $\mathsf{Q} \subseteq \mathrm{Sent}_{L_A}$는 [[robinson-arithmetic|로빈슨 산술]]의 (1)이고, $L_A$-문장에는 매개 상수가 나오지 않는다(자유롭게 나오는 변수와 문장의 (1)).

**(3)** $a \in D$이고 $b = \dot{s}^{\mathfrak{M}}(a)$라 하자. 먼저
$$
\begin{aligned}
G = {}&\forall y\, (y \doteq \dot{s}\, x \to {} \\
&\qquad \forall x\, (x \doteq y \to B))
\end{aligned}
$$
에 대해 $\mathfrak{M} \models G[s[a/x]]$인 것이 정확히 $b \in X$일 때임을 보인다. 만족 (2)의 (v)와 (iv)에 의해 $\mathfrak{M} \models G[s[a/x]]$인 것은 정확히, $c = b$인 모든 $c \in D$에서 $\mathfrak{M} \models \forall x\, (x \doteq y \to B)[s[a/x][c/y]]$일 때이다. $c$가 $y$의 값이고 $\dot{s}\, x$의 값이 $\dot{s}^{\mathfrak{M}}(a) = b$이기 때문이다. $c = b$인 $c$는 $b$ 하나이므로 이것은 $\mathfrak{M} \models \forall x\, (x \doteq y \to B)[s[a/x][b/y]]$라는 것이고, 같은 (v), (iv)에 의해 정확히 $\mathfrak{M} \models B[s[a/x][b/y][b/x]]$일 때 성립한다. $s[a/x][b/y][b/x]$와 $s[b/x]$는 $x$에서 둘 다 $b$이고 $x$, $y$가 아닌 변수에서 둘 다 $s$의 값이다. $y \notin \operatorname{FV}(B)$이므로 두 할당은 $\operatorname{FV}(B)$에서 같고, [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (2)에 의해 이것은 $\mathfrak{M} \models B[s[b/x]]$, 곧 $b \in X$와 같다.

그래서 만족 (2)의 (v), (iv)에 의해 $\mathfrak{M} \models \forall x\, (B \to G)[s]$인 것은 정확히 $X$의 모든 원소 $a$에서 $\dot{s}^{\mathfrak{M}}(a) \in X$일 때이다. [[substitution-lemma|대입 보조정리]]의 (2)에 의해 $\mathfrak{M} \models B(\dot{0}/x)[s]$인 것은 정확히 $\dot{0}^{\mathfrak{M}} \in X$일 때이고, 만족 (2)의 (v)에 의해 $\mathfrak{M} \models \forall x B[s]$인 것은 정확히 $X = D$일 때이다. 만족 (2)의 (iv)로 합치면 (3)을 얻는다.

**(4)** $E$가 $M$-논리식일 때, $D$ 위의 모든 할당이 $E$를 만족시키는 것은 정확히 모든 할당이 $\forall v E$를 만족시킬 때이다. 만족 (2)의 (v)에 의해 앞의 것에서 뒤의 것이 나오고, $s = s[s(v)/v]$이므로(만족 (3)의 (i)) 뒤의 것에서 앞의 것이 나온다. $m \ge 1$이면 유계 양화사와 Δ₀·Σ₁ 논리식의 (1)의 (i)에 의해 이것을 $v_m, \dots, v_1$에 차례로 쓸 수 있으므로, 모든 할당이 귀납 공리를 만족시키는 것은 정확히 모든 할당이 $\operatorname{IndAx}(B, x, y)$를 만족시킬 때이다. $m = 0$이면 두 논리식이 같다. 귀납 공리는 문장이므로 앞의 것은 그 문장이 $\mathfrak{M}$에서 참이라는 것이고(만족은 자유변수의 값으로 정해진다의 (3)), 뒤의 것은 (3)에 의해 모든 $s$에서 (3)의 조건이 성립한다는 것이다.
:::

## 예시와 반례

:::example[$\neg\, x \doteq \dot{s}\, x$의 귀납 공리]
$x = x_1$, $y = x_2$이고 $B$가 $\neg\, x \doteq \dot{s}\, x$이면 $\operatorname{FV}(B) = \{x\}$이므로 $m = 0$으로 둘 수 있고, 귀납 공리는
$$
\begin{aligned}
&(\neg\, \dot{0} \doteq \dot{s}\, \dot{0} \land \forall x\, (\neg\, x \doteq \dot{s}\, x \to {} \\
&\quad \forall y\, (y \doteq \dot{s}\, x \to {} \\
&\quad \forall x\, (x \doteq y \to \neg\, x \doteq \dot{s}\, x)))) \\
&\quad \to \forall x\, \neg\, x \doteq \dot{s}\, x
\end{aligned}
$$
입니다. (3)에 의해 이 문장은 "$0 \ne 0 + 1$이고, $a \ne a + 1$일 때마다 $a + 1 \ne (a + 1) + 1$이면, 모든 $a$에서 $a \ne a + 1$이다"로 읽힙니다.
:::

:::example[자유변수가 둘인 논리식]
$B$가 $(x_3 \mathbin{\dot{+}} x_1) \doteq (x_1 \mathbin{\dot{+}} x_3)$이고 $x = x_1$이면 $\operatorname{FV}(B) - \{x\} = \{x_3\}$입니다. $m = 1$, $v_1 = x_3$으로 둔 귀납 공리는 $\forall x_3 \operatorname{IndAx}(B, x_1, x_2)$입니다. 덧셈의 한쪽 수 $x_3$을 고정하고 $x_1$에 대해 귀납하는 일을 모든 $x_3$에서 한꺼번에 허락하는 문장입니다. $x_3$에 대해 귀납하는 공리 $\forall x_1 \operatorname{IndAx}(B, x_3, x_2)$도 $\mathsf{PA}$에 있습니다.
:::

:::counterexample[$y \notin \operatorname{FV}(B)$라는 조건을 뺀 식]
$B$가 $x \doteq y$이면 $y \in \operatorname{FV}(B)$이므로 $\operatorname{IndAx}(B, x, y)$는 정의되지 않습니다. 조건을 무시하고 같은 모양의 식을 적으면
$$
\begin{aligned}
&(\dot{0} \doteq y \land \forall x\, (x \doteq y \to {} \\
&\quad \forall y\, (y \doteq \dot{s}\, x \to {} \\
&\quad \forall x\, (x \doteq y \to x \doteq y)))) \\
&\quad \to \forall x\, x \doteq y
\end{aligned}
$$
입니다. $\mathfrak{N}$에서 $y$의 값을 $0$으로 두면 $\dot{0} \doteq y$가 만족되고, 가운데 부분은 가장 안쪽이 $x \doteq y \to x \doteq y$라서 늘 만족됩니다. 그런데 결론 $\forall x\, x \doteq y$는 $1 \ne 0$이므로 만족되지 않습니다. 그래서 이 식 앞에 $\forall y$를 붙인 문장은 $\mathfrak{N}$에서 거짓입니다. 다음 수를 적어 두려던 $y$가 $B$ 안에 원래 있던 $y$의 값을 덮어쓴 것입니다.
:::

## 확인 질문

:::check[$x \notin \operatorname{FV}(B)$이면 $\operatorname{IndAx}(B, x, y)$는 무엇을 말하는가?]
새로운 것을 말하지 않습니다. $B(\dot{0}/x) = B$이고, $\mathfrak{M} \models B[s[a/x]]$인지는 $a$에 기대지 않으므로 (3)의 $X$는 $\emptyset$이거나 $D$입니다. $X = \emptyset$이면 $\dot{0}^{\mathfrak{M}} \in X$가 거짓이라 조건이 성립하고, $X = D$이면 결론이 성립합니다. 그래서 이 경우의 귀납 공리는 모든 $L_A$-구조에서 참입니다.
:::

:::check[정의역이 $\{0, 1\}$이고 $\dot{0}$의 해석이 $0$, $\dot{s}$의 해석이 항등함수인 $L_A$-구조에서, $x \doteq \dot{0}$의 귀납 공리는 참인가?]
거짓입니다. $\dot{+}$, $\dot{\times}$, $\dot{<}$는 이 논리식에 나오지 않으므로 어떻게 해석해도 상관없습니다. (3)의 $X$는 $\{0\}$이고, $0 \in X$이며 $X$의 원소 $0$의 다음 수도 $0$이라 $X$에 있습니다. 그러나 $X \ne \{0, 1\}$입니다. 귀납 공리는 $0$에서 다음 수로 옮겨 가는 것만으로 닿지 못하는 원소를, 논리식 하나로 가려낼 수 있을 때 막습니다.
:::

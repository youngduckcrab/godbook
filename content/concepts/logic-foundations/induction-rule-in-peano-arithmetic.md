---
title: 페아노 산술의 귀납 규칙
title_en: The Induction Rule in Peano Arithmetic
aliases: [귀납 규칙, 𝖯𝖠 안의 귀납법, 매개 상수로 하는 귀납, 대입의 차례 바꾸기, induction rule, induction inside PA]
kind: proposition
field: logic-foundations
msc: ["03F30", "03B10"]
level: undergrad
summary: 페아노 산술에서 "모든 x 에서 C"를 도출하려면, C 에 0 을 넣은 문장을 도출하고, 다른 곳에 나오지 않는 매개 상수 𝔞 에 대해 "𝔞 에서 C 이면 𝔞 의 다음 수에서 C"를 도출하면 된다. 귀납 공리를 풀어 쓴 꼴에서 이 규칙을 끌어내고, 그 과정에 필요한 두 사실, 서로 다른 변수에 닫힌 항을 넣는 차례는 상관없다는 것과 한 걸음 옮기는 식의 도출을 함께 증명한다.
requires: [peano-arithmetic, first-order-language, term-and-first-order-formula, free-variables-and-sentences, substitution-of-closed-terms, bounded-quantifier-and-sigma1-formulas, derivability-first-order, parameters-and-quantifier-rules, robinson-arithmetic, structure-for-a-language, reduct-and-expansion-of-structures, satisfiable-implies-consistent, basic-facts-provable-in-q]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "The Derivability Conditions for PA 절, content/incompleteness/incompleteness-provability/provability-conditions.tex:13–28; Introduction to Incompleteness 장, Definitions 절, content/incompleteness/introduction/definitions.tex:123–135"
    checked: original
    note: "출처의 앞의 곳은 PA 에서 덧셈과 곱셈의 교환을 'using induction in the usual way' 로 쉽게 증명할 수 있다고 적는다(24–26행). 뒤의 곳은 귀납꼴의 정의이다. 이 항목의 (3)은 그 보통의 귀납을 1차 논리의 자연연역의 규칙과 매개 상수로 적은 것이고, 증명은 이 사이트가 썼다. 출처의 귀납꼴에는 A(x′) 이 그대로 들어 있어 (2)에 해당하는 단계가 필요 없다."
  - ref: open-logic-project-text
    loc: "Theories and Their Models 장, Examples of First-Order Theories 절, content/first-order-logic/models-theories/theories.tex:40–60"
    checked: original
    note: "출처의 이곳은 페아노 산술의 공리를 Q_3 에 해당하는 문장 없이 적는다. 예시 '0 이 아니면 다음 수라는 문장' 은 그 문장이 귀납 공리에서 도출된다는 것을 보인다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathsf{PA}$, 귀납 공리와 $\operatorname{IndAx}(B, x, y)$는 [[peano-arithmetic|페아노 산술]]의 것이다. $L_A$는 [[structure-for-a-language|L-구조]]의 (4)의 것이고, 어휘, 변수, 매개 상수, $L_A(\mathfrak{a})$는 [[first-order-language|1차 언어]]의 것이며, 항, 닫힌 항, 논리식은 [[term-and-first-order-formula|항과 1차 논리식]]의 것이다. $\operatorname{FV}$와 $\mathrm{Sent}_M$은 [[free-variables-and-sentences|자유롭게 나오는 변수와 문장]]의 것이고, 대입 $A(t/x)$, $A(\mathfrak{a}/x)$는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 것이며, 차례로 대입하기 $B(t_1/v_1, \dots, t_m/v_m)$은 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 것이다. $\vdash_{L_A}$는 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이고 $\vdash$로 줄여 쓴다. 매개 상수가 문장의 집합에 "나오지 않는다"는 것은 [[parameters-and-quantifier-rules|매개 상수와 양화사 규칙]]의 것이다.

1. (대입의 차례) $M$이 어휘, $x$, $w$가 서로 다른 변수, $t$, $u$가 닫힌 $M$-항이라 하자. 모든 $M$-항 $r$에서 $r(t/x)(u/w) = r(u/w)(t/x)$이고, 모든 $M$-논리식 $A$에서
   $$
   A(t/x)(u/w) = A(u/w)(t/x)
   $$
   이다. 그래서 $m \ge 1$이고 $x, v_1, \dots, v_m$이 서로 다른 변수이며 $t_1, \dots, t_m$이 닫힌 $M$-항이면, $A(t/x)$에 $t_1/v_1, \dots, t_m/v_m$을 차례로 대입한 것은 $A(t_1/v_1, \dots, t_m/v_m)$에 $t/x$를 대입한 것과 같다.
2. (한 걸음 옮기기) $C$가 $\operatorname{FV}(C) \subseteq \{x\}$인 $L_A(\mathfrak{a})$-논리식, $y$가 $x$와 다른 변수, $t$가 닫힌 $L_A(\mathfrak{a})$-항이라 하고
   $$
   \begin{aligned}
   H_t = {}&\forall y\, (y \doteq \dot{s}\, t \to {} \\
   &\qquad \forall x\, (x \doteq y \to C))
   \end{aligned}
   $$
   로 두자. $H_t$는 $L_A(\mathfrak{a})$-문장이고, $\{C(\dot{s}\, t/x)\} \vdash H_t$이고 $\{H_t\} \vdash C(\dot{s}\, t/x)$이다.
3. (귀납 규칙) $\Gamma \subseteq \mathrm{Sent}_{L_A(\mathfrak{a})}$가 귀납 공리를 모두 원소로 갖는다고 하자(예: $\mathsf{PA} \subseteq \Gamma$). $m \ge 0$이고 $x, v_1, \dots, v_m$이 서로 다른 변수이며, $B$가 $\operatorname{FV}(B) \subseteq \{x, v_1, \dots, v_m\}$인 $L_A$-논리식, $t_1, \dots, t_m$이 닫힌 $L_A(\mathfrak{a})$-항이라 하고
   $$
   C = B(t_1/v_1, \dots, t_m/v_m)
   $$
   으로 둔다($m = 0$이면 $C = B$이다). 매개 상수 $\mathfrak{a}$가 $\Gamma$에도 $C$에도 나오지 않는다고 하자. 그러면 $\operatorname{FV}(C) \subseteq \{x\}$이고, 다음 두 조건이 성립하면 $\Gamma \vdash \forall x C$이다.
   - (가) $\Gamma \vdash C(\dot{0}/x)$이다.
   - (나) $\Gamma \cup \{C(\mathfrak{a}/x)\} \vdash C(\dot{s}\, \mathfrak{a}/x)$이다. 같은 말로 $\Gamma \vdash (C(\mathfrak{a}/x) \to C(\dot{s}\, \mathfrak{a}/x))$이다.

   이때 모든 닫힌 $L_A(\mathfrak{a})$-항 $t$에서 $\Gamma \vdash C(t/x)$이다.
:::

:::english
Write $\vdash$ for $\vdash_{L_A}$.

1. (Order of substitution) Let $M$ be a vocabulary, $x$, $w$ distinct variables and $t$, $u$ closed $M$-terms. Then $r(t/x)(u/w) = r(u/w)(t/x)$ for every $M$-term $r$, and
   $$
   A(t/x)(u/w) = A(u/w)(t/x)
   $$
   for every $M$-formula $A$. Hence, if $m \ge 1$, $x, v_1, \dots, v_m$ are distinct variables and $t_1, \dots, t_m$ are closed $M$-terms, then substituting $t_1/v_1, \dots, t_m/v_m$ successively in $A(t/x)$ gives the same formula as substituting $t/x$ in $A(t_1/v_1, \dots, t_m/v_m)$.
2. (Moving one step) Let $C$ be an $L_A(\mathfrak{a})$-formula with $\operatorname{FV}(C) \subseteq \{x\}$, $y$ a variable different from $x$, $t$ a closed $L_A(\mathfrak{a})$-term, and
   $$
   \begin{aligned}
   H_t = {}&\forall y\, (y \doteq \dot{s}\, t \to {} \\
   &\qquad \forall x\, (x \doteq y \to C)).
   \end{aligned}
   $$
   Then $H_t$ is an $L_A(\mathfrak{a})$-sentence, $\{C(\dot{s}\, t/x)\} \vdash H_t$ and $\{H_t\} \vdash C(\dot{s}\, t/x)$.
3. (Induction rule) Let $\Gamma \subseteq \mathrm{Sent}_{L_A(\mathfrak{a})}$ contain all induction axioms (for example $\mathsf{PA} \subseteq \Gamma$). Let $m \ge 0$, let $x, v_1, \dots, v_m$ be distinct variables, $B$ an $L_A$-formula with $\operatorname{FV}(B) \subseteq \{x, v_1, \dots, v_m\}$, $t_1, \dots, t_m$ closed $L_A(\mathfrak{a})$-terms, and
   $$
   C = B(t_1/v_1, \dots, t_m/v_m)
   $$
   ($C = B$ if $m = 0$). Let $\mathfrak{a}$ be a parameter that occurs neither in $\Gamma$ nor in $C$. Then $\operatorname{FV}(C) \subseteq \{x\}$, and $\Gamma \vdash \forall x C$ holds whenever both of the following hold.
   - (a) $\Gamma \vdash C(\dot{0}/x)$.
   - (b) $\Gamma \cup \{C(\mathfrak{a}/x)\} \vdash C(\dot{s}\, \mathfrak{a}/x)$, or equivalently $\Gamma \vdash (C(\mathfrak{a}/x) \to C(\dot{s}\, \mathfrak{a}/x))$.

   In that case $\Gamma \vdash C(t/x)$ for every closed $L_A(\mathfrak{a})$-term $t$.
:::

## 직관

수학에서 귀납법을 쓸 때는 귀납 공리를 통째로 적지 않습니다. "$0$에서 성립한다. 임의의 $k$에서 성립한다고 하자. 그러면 $k + 1$에서 성립한다"라고만 합니다. (3)은 $\mathsf{PA}$ 안의 도출에서도 그렇게 해도 된다는 것입니다. "임의의 $k$"의 자리에 매개 상수 $\mathfrak{a}$가 들어갑니다. $\mathfrak{a}$가 $\Gamma$에 나오지 않는다는 조건은 "$k$에 대해 아무것도 미리 가정하지 않았다"는 말입니다. 임의의 사람을 대표로 뽑았다고 하면서 그 사람이 키가 크다는 것을 몰래 쓰면 안 되는 것과 같습니다.

$t_1, \dots, t_m$은 귀납하는 동안 고정해 두는 값입니다. 예를 들어 $b + a = a + b$를 $a$에 대한 귀납으로 보일 때 $b$를 고정하는데, 그 $b$가 매개 상수 하나, 곧 $t_1$입니다. 귀납이 끝난 뒤 $b$도 임의였다는 것을 써서 $\forall$을 한 번 더 붙입니다.

증명은 귀납 공리의 앞쪽을 채우는 일입니다. 귀납 공리는 "다음 수에서 $C$"를 $H_{\mathfrak{a}}$ 꼴로 풀어 적고 있으므로, 우리가 가진 $C(\dot{s}\, \mathfrak{a}/x)$를 그 꼴로 바꾸는 (2)가 필요합니다. 또 공리에는 $B$에 먼저 $\dot{0}$을 넣은 것이 적혀 있는데 우리가 가진 것은 $t_1, \dots, t_m$을 먼저 넣은 것이라서, 넣는 차례를 바꾸는 (1)이 필요합니다.

## 증명

:::idea
귀납 공리의 $\forall v_1 \cdots \forall v_m$에 $t_1, \dots, t_m$을 넣으면 $\operatorname{IndAx}(C, x, y)$가 나온다. 그 앞쪽의 첫 조각은 (가)이고, 둘째 조각은 (나)에서 얻은 $C(\dot{s}\, \mathfrak{a}/x)$를 새 매개 상수 둘과 같음 규칙으로 $H_{\mathfrak{a}}$로 바꾼 뒤 $\mathfrak{a}$를 묶으면 나온다.
:::

:::hint
$H_t$를 도출하려면 $y$ 자리에 매개 상수 $\mathfrak{b}$, 안쪽 $x$ 자리에 매개 상수 $\mathfrak{c}$를 넣어 보세요. $\mathfrak{b} \doteq \dot{s}\, t$와 $\mathfrak{c} \doteq \mathfrak{b}$를 가정하면 $C(\dot{s}\, t/x)$에서 무엇을 얻습니까?
:::

:::hint
$\Gamma$는 무한집합이고 매개 상수가 많이 나올 수 있습니다. 새 매개 상수를 $\Gamma$ 밖에서 찾으려 하지 말고, (2)를 $\Gamma$ 없이 문장 하나에서 도출하세요.
:::

:::proof
"도출 (k)"는 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (k)를, "대입 (k)"는 [[substitution-of-closed-terms|닫힌 항의 대입]]의 (k)를, "유계 (k)"는 [[bounded-quantifier-and-sigma1-formulas|유계 양화사와 Δ₀·Σ₁ 논리식]]의 (k)를 뜻한다.

**(1)** *항.* [[term-and-first-order-formula|항과 1차 논리식]]의 (2)의 항에 대한 귀납이다. $t$, $u$는 닫힌 항이므로 대입 (1)에 의해 $t(u/w) = t$이고 $u(t/x) = u$이다. $r = \langle x \rangle$이면 왼쪽은 $t(u/w) = t$이고, 오른쪽은 $w \ne x$이므로 $\langle x \rangle(t/x) = t$이다. $r = \langle w \rangle$이면 왼쪽은 $\langle w \rangle(u/w) = u$이고 오른쪽은 $u(t/x) = u$이다. $r$이 다른 변수이면 양쪽이 $r$이다. $r = f r_1 \dots r_k$이면 양쪽 모두 $f$ 뒤에 $r_i$에 대입한 것을 늘어놓은 것이므로 귀납 가정에서 나온다.

*논리식.* 같은 (2)의 논리식에 대한 귀납이다. 원자 논리식에서는 $\bot$이면 양쪽이 $\bot$이고, 그 밖에는 항마다 대입하므로 항의 경우에서 나온다. $\neg A$와 $(A \ast A')$은 부분마다 대입하므로 귀납 가정에서 나온다. $Q z A$($Q$는 $\forall$이나 $\exists$)는 묶는 변수 $z$에 따라 나눈다.
- $z \ne x$이고 $z \ne w$이면 양쪽은 $Q z\, A(t/x)(u/w)$와 $Q z\, A(u/w)(t/x)$이고, 귀납 가정에 의해 같다.
- $z = x$이면 $(Q x A)(t/x) = Q x A$이므로 왼쪽은 $Q x\, A(u/w)$이고, 오른쪽은 $(Q x\, A(u/w))(t/x) = Q x\, A(u/w)$이다.
- $z = w$이면 왼쪽은 $(Q w\, A(t/x))(u/w) = Q w\, A(t/x)$이고, 오른쪽은 $(Q w A)(t/x) = Q w\, A(t/x)$이다.

*차례로 대입하기.* $0 \le k \le m$에서 $A_k$를 $A$에 $t_1/v_1, \dots, t_k/v_k$를 차례로 대입한 것($A_0 = A$), $A'_k$를 $A(t/x)$에 같은 것을 차례로 대입한 것이라 하자. $A'_k = A_k(t/x)$임을 $k$에 대한 귀납으로 보인다. $k = 0$이면 정의이다. $k < m$이고 $A'_k = A_k(t/x)$이면 $v_{k+1} \ne x$이므로 $A'_{k+1} = A_k(t/x)(t_{k+1}/v_{k+1}) = A_k(t_{k+1}/v_{k+1})(t/x) = A_{k+1}(t/x)$이다.

**(2)** $\operatorname{FV}(C) \subseteq \{x\}$이고 $t$가 닫힌 항이므로 $\forall x\, (x \doteq y \to C)$의 자유변수의 집합은 $\{y\}$이고 $H_t$는 문장이다. $y \notin \operatorname{FV}(C)$이므로 대입 (4)에 의해 닫힌 항 $u$를 $y$에 대입해도 $C$는 바뀌지 않는다. 아래에서 이것을 (†)로 인용한다. $C$ 안에 묶인 $y$나 묶인 $x$가 나와도 (†)는 그대로 성립한다.

*$\{C(\dot{s}\, t/x)\} \vdash H_t$.* $C$와 $t$에 나오는 매개 상수는 유한 개이므로([[parameters-and-quantifier-rules|매개 상수와 양화사 규칙]]의 (3)을 문장 $\forall x C$와 $t \doteq t$에 쓴다) 어느 쪽에도 나오지 않는 서로 다른 매개 상수 $\mathfrak{b}$, $\mathfrak{c}$가 있다. 대입 (5)에 의해 $\mathfrak{b}$, $\mathfrak{c}$는 $C(\dot{s}\, t/x)$에도 나오지 않는다. $\Delta = \{C(\dot{s}\, t/x),\ \mathfrak{b} \doteq \dot{s}\, t\}$로 두자.

도출 (2)와 (3)에 의해 $\Delta \cup \{\mathfrak{c} \doteq \mathfrak{b}\}$는 $\mathfrak{c} \doteq \mathfrak{b}$와 $\mathfrak{b} \doteq \dot{s}\, t$를 도출하고, 도출 (12)의 (ii)에 의해 $\mathfrak{c} \doteq \dot{s}\, t$를 도출한다. 도출 (7)의 (viii)의 마지막 문장을 $E = C$, $t_1 = \mathfrak{c}$, $t_2 = \dot{s}\, t$로 쓰면 $\Delta \cup \{\mathfrak{c} \doteq \mathfrak{b}\} \vdash C(\mathfrak{c}/x)$이고, 도출 (8)에 의해
$$
\Delta \vdash (\mathfrak{c} \doteq \mathfrak{b} \to C(\mathfrak{c}/x))
$$
이다. 오른쪽은 $(x \doteq \mathfrak{b} \to C)(\mathfrak{c}/x)$이다. $\mathfrak{c}$는 $\Delta$의 두 문장에도 $x \doteq \mathfrak{b} \to C$에도 나오지 않으므로 도출 (7)의 (vi)에 의해 $\Delta \vdash \forall x\, (x \doteq \mathfrak{b} \to C)$이다. 도출 (8)에 의해
$$
\begin{aligned}
\{C(\dot{s}\, t/x)\} \vdash (&\mathfrak{b} \doteq \dot{s}\, t \to {} \\
&\forall x\, (x \doteq \mathfrak{b} \to C))
\end{aligned}
$$
이고, (†)에 의해 오른쪽은 $y \doteq \dot{s}\, t \to \forall x\, (x \doteq y \to C)$의 $y$에 $\mathfrak{b}$를 대입한 것이다($t$는 닫힌 항이므로 바뀌지 않는다). $\mathfrak{b}$는 $C(\dot{s}\, t/x)$에도 이 논리식에도 나오지 않으므로 도출 (7)의 (vi)에 의해 $\{C(\dot{s}\, t/x)\} \vdash H_t$이다.

*$\{H_t\} \vdash C(\dot{s}\, t/x)$.* 도출 (7)의 (vi)의 둘째 문장을 $y$에 $\dot{s}\, t$를 넣어 쓰면 (†)에 의해 $\{H_t\} \vdash (\dot{s}\, t \doteq \dot{s}\, t \to \forall x\, (x \doteq \dot{s}\, t \to C))$이다. 도출 (7)의 (viii)에 의해 $\vdash \dot{s}\, t \doteq \dot{s}\, t$이므로 도출 (7)의 (iii)에 의해 $\{H_t\} \vdash \forall x\, (x \doteq \dot{s}\, t \to C)$이다. $x$에 $\dot{s}\, t$를 넣고 같은 두 번호를 한 번 더 쓰면 $\{H_t\} \vdash C(\dot{s}\, t/x)$이다.

**(3)** $m \ge 1$이면 유계 (2)의 (i)에 의해, $m = 0$이면 가정에 의해 $\operatorname{FV}(C) \subseteq \{x\}$이다. (나)의 두 꼴이 같은 말이라는 것은 도출 (8)이다.

*공리에 $t_1, \dots, t_m$을 넣기.* $x, v_1, \dots, v_m$ 어느 것과도 다른 변수 $y$를 하나 잡는다(예컨대 그런 $x_n$ 가운데 $n$이 가장 작은 것). $\operatorname{FV}(B) \subseteq \{x, v_1, \dots, v_m\}$이므로 $y \notin \operatorname{FV}(B)$이고, $\operatorname{FV}(B) - \{x\} \subseteq \{v_1, \dots, v_m\}$이므로 $\forall v_1 \cdots \forall v_m \operatorname{IndAx}(B, x, y)$는 귀납 공리이고 $\Gamma$의 원소이다.
$$
\Gamma \vdash \operatorname{IndAx}(C, x, y)
$$
임을 보인다. $m = 0$이면 $C = B$이고 도출 (2)이다. $m \ge 1$이면 페아노 산술의 (1)에 의해 $\operatorname{FV}(\operatorname{IndAx}(B, x, y)) \subseteq \{v_1, \dots, v_m\}$이므로 유계 (3)의 (iii)에 의해 $\Gamma$는 $\operatorname{IndAx}(B, x, y)$에 $t_1/v_1, \dots, t_m/v_m$을 차례로 대입한 문장을 도출한다. 이 문장이 $\operatorname{IndAx}(C, x, y)$이다. $x$와 $y$가 $v_1, \dots, v_m$과 다르므로 유계 (2)의 (iii)에 의해 대입은 $\forall x$와 $\forall y$, 연결사를 지나 부분마다 들어가고, $y \doteq \dot{s}\, x$와 $x \doteq y$에는 $v_i$가 나오지 않아 대입 (4)에 의해 바뀌지 않는다. $B$는 세 곳에서 모두 $C$가 되고, $B(\dot{0}/x)$는 (1)에 의해 $C(\dot{0}/x)$가 된다. 또 $\operatorname{FV}(C) \subseteq \{x\}$이므로 $y \notin \operatorname{FV}(C)$이고, $C$가 $L_A(\mathfrak{a})$-논리식이므로 $\operatorname{IndAx}(C, x, y)$는 어휘 $L_A(\mathfrak{a})$에서 정의된 것이다.

*앞쪽의 둘째 조각.* $E = (C \to \forall y\, (y \doteq \dot{s}\, x \to \forall x\, (x \doteq y \to C)))$로 두자. $\operatorname{FV}(E) \subseteq \{x\}$이다. 가장 안쪽의 $\forall x$ 아래로는 대입이 들어가지 않고 $x \ne y$이므로 $E(\mathfrak{a}/x) = (C(\mathfrak{a}/x) \to H_{\mathfrak{a}})$이다. 여기서 $H_{\mathfrak{a}}$는 (2)에서 $t = \mathfrak{a}$로 둔 것이다. (나)와 (2), 도출 (4)에 의해 $\Gamma \cup \{C(\mathfrak{a}/x)\} \vdash H_{\mathfrak{a}}$이고, 도출 (8)에 의해 $\Gamma \vdash E(\mathfrak{a}/x)$이다. $\mathfrak{a}$는 가정에 의해 $\Gamma$에 나오지 않는다. $E$에 나오는 매개 상수는 $C$에 나오는 것뿐이므로 $\mathfrak{a}$는 $E$에도 나오지 않는다. 그래서 도출 (7)의 (vi)에 의해 $\Gamma \vdash \forall x E$이다.

*마무리.* $\operatorname{IndAx}(C, x, y) = ((C(\dot{0}/x) \land \forall x E) \to \forall x C)$이다. (가)와 도출 (7)의 (i), (iii)에 의해 $\Gamma \vdash \forall x C$이다. 마지막 문장은 도출 (7)의 (vi)의 둘째 문장이다.
:::

## 예시와 반례

:::example[0 이 아니면 다음 수라는 문장]
$B$를 $x \doteq \dot{0} \lor \exists y\, x \doteq \dot{s}\, y$로 둡니다($x = x_1$, $y = x_2$). $\operatorname{FV}(B) = \{x\}$이므로 $m = 0$, $C = B$입니다. $\Gamma$를 귀납 공리 전체의 집합으로 두고 (3)을 씁니다.

- (가): $C(\dot{0}/x)$는 $\dot{0} \doteq \dot{0} \lor \exists y\, \dot{0} \doteq \dot{s}\, y$이고, $\vdash \dot{0} \doteq \dot{0}$에서 나옵니다.
- (나): $C(\dot{s}\, \mathfrak{a}/x)$는 $\dot{s}\, \mathfrak{a} \doteq \dot{0} \lor \exists y\, \dot{s}\, \mathfrak{a} \doteq \dot{s}\, y$입니다. $\vdash \dot{s}\, \mathfrak{a} \doteq \dot{s}\, \mathfrak{a}$에서 $y$ 자리의 $\mathfrak{a}$를 묶으면 $\exists y\, \dot{s}\, \mathfrak{a} \doteq \dot{s}\, y$가 나오므로, 귀납 가정을 쓰지 않고도 도출됩니다.

그래서 $\Gamma \vdash \forall x\, (x \doteq \dot{0} \lor \exists y\, x \doteq \dot{s}\, y)$, 곧 $\Gamma \vdash \mathsf{Q}_3$입니다. $\mathsf{PA}$에서 $\mathsf{Q}_3$을 빼도 도출되는 문장은 같습니다. 이 $B$에는 묶인 $y$가 나오는데, 증명에서 고른 변수가 하필 이 $y$여도 문제가 없습니다. (2)의 증명은 $y$가 $C$에 자유롭게 나오지 않는다는 것만 쓰기 때문입니다.
:::

:::counterexample[𝔞 에 대한 가정이 Γ 에 있을 때]
$\Gamma = \mathsf{PA} \cup \{\neg\, \mathfrak{a} \doteq \dot{0}\}$이고 $B$가 $x \doteq \dot{0}$이라 합시다. (가) $\Gamma \vdash \dot{0} \doteq \dot{0}$입니다. (나) $\Gamma \cup \{\mathfrak{a} \doteq \dot{0}\}$은 $\mathfrak{a} \doteq \dot{0}$과 그 부정을 도출하므로 모순인 집합이고, 따라서 $\dot{s}\, \mathfrak{a} \doteq \dot{0}$도 도출합니다. 그러나 $\Gamma \nvdash \forall x\, x \doteq \dot{0}$입니다. 도출된다면 $\Gamma \vdash \dot{s}\, \dot{0} \doteq \dot{0}$인데 [[basic-facts-provable-in-q|𝖰 가 도출하는 숫자항의 사실]]의 (4)에 의해 $\Gamma \vdash \neg\, \dot{s}\, \dot{0} \doteq \dot{0}$이므로 $\Gamma$는 모순인 집합입니다. 그런데 $\Gamma$에는 모형이 있습니다. [[reduct-and-expansion-of-structures|구조의 축소와 확장]]의 (4)로 $\mathfrak{N}$을 매개 상수를 모두 $1$로 해석하는 $L_A(\mathfrak{a})$-구조로 넓히면 $\neg\, \mathfrak{a} \doteq \dot{0}$이 참입니다. $\mathsf{Q}$의 공리는 [[robinson-arithmetic|로빈슨 산술]]의 (2)와 구조의 축소와 확장의 (2)의 (iii)에 의해, 귀납 공리는 [[peano-arithmetic|페아노 산술]]의 (4)와 보통의 수학적 귀납법에 의해 참입니다. 그래서 [[satisfiable-implies-consistent|만족가능하면 무모순 (1차 논리)]]의 (1)에 의해 $\Gamma$는 무모순입니다. (나)가 $\mathfrak{a}$에 대한 가정 덕분에 성립했으므로 "임의의 수"에 대한 말이 되지 못한 것입니다.
:::

## 확인 질문

:::check[모든 수 $n$에서 $\Gamma \vdash C(\underline{n}/x)$이면 (3)으로 $\Gamma \vdash \forall x C$를 얻는가?]
얻지 못합니다. (3)의 (나)는 매개 상수 $\mathfrak{a}$ 하나에 대한 도출 하나를 요구합니다. $n$마다 따로 있는 도출 무한 개는 그런 도출을 주지 않습니다. 귀납 공리가 없는 $\mathsf{Q}$에서는 실제로 다릅니다. $\mathsf{Q}$는 모든 $n$에서 $\neg\, \underline{n} \doteq \dot{s}\, \underline{n}$을 도출하지만(𝖰 가 도출하는 숫자항의 사실의 (4)) 로빈슨 산술의 (6)에 의해 $\forall x\, \neg\, x \doteq \dot{s}\, x$를 도출하지 않습니다.
:::

:::check[$\Gamma$에 모든 매개 상수가 나오면 (3)을 쓸 수 있는가?]
그대로는 쓸 수 없습니다. $\Gamma$에 나오지 않는 $\mathfrak{a}$가 없기 때문입니다. $\mathsf{PA}$에는 매개 상수가 나오지 않으므로 $\mathsf{PA}$에 유한 개의 문장을 더한 집합에는 늘 쓸 수 있습니다. 증명에서 $\mathfrak{b}$와 $\mathfrak{c}$는 $\Gamma$에 나와도 됩니다. (2)를 $\Gamma$ 없이 $C(\dot{s}\, t/x)$ 하나에서 도출했기 때문입니다.
:::

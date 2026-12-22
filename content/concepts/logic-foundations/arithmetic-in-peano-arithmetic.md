---
title: 페아노 산술이 도출하는 덧셈과 순서의 사실
title_en: Addition and Order in Peano Arithmetic
aliases: [𝖯𝖠 안의 덧셈의 교환법칙, 𝖯𝖠 의 산술, 순서의 비반사성, commutativity of addition in PA, irreflexivity of order in PA]
kind: proposition
field: logic-foundations
msc: ["03F30"]
level: undergrad
summary: 페아노 산술의 귀납 규칙으로 덧셈의 교환법칙과, 어떤 수도 자기 자신의 다음 수가 아니고 자기 자신보다 작지 않다는 문장을 도출한다. 로빈슨 산술에는 둘째 인자에 대한 덧셈의 식만 있으므로, 첫째 인자에 대한 같은 식을 먼저 귀납으로 얻는다.
requires: [peano-arithmetic, induction-rule-in-peano-arithmetic, robinson-arithmetic, derivability-first-order, term-and-first-order-formula, structure-for-a-language]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "The Derivability Conditions for PA 절, content/incompleteness/incompleteness-provability/provability-conditions.tex:24–28; Models of Arithmetic 장, Models of PA 절, content/model-theory/models-of-arithmetic/models-of-pa.tex:22–27, 41–58"
    checked: original
    note: "출처는 PA 에서 덧셈과 곱셈의 교환을 귀납으로 쉽게 증명할 수 있다고 적고(provability-conditions.tex 24–26행), PA 가 ∀x x ≠ x′ 와 ∀x∀y (x + y) = (y + x) 를 증명한다고 적으며(models-of-pa.tex 24–25행), ∀x ¬ x < x 를 순서의 추이와 삼분법과 함께 PA 가 증명하는 문장으로 든다(51–58행). 세 곳 모두 도출은 적지 않는다. 이 항목은 (3), (4), (6)의 도출을 적고, 곱셈과 추이, 삼분법은 다루지 않는다."
  - ref: open-logic-project-text
    loc: "Representability in Q 장, Introduction 절, content/incompleteness/representability-in-q/introduction.tex:46–50"
    checked: original
    note: "출처는 Q 가 ∀x x ≠ x′ 나 ∀x∀y (x + y) = (y + x) 도 증명하지 못할 만큼 약하다고 적는다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathsf{PA}$는 [[peano-arithmetic|페아노 산술]]의 것이고, $L_A$는 [[structure-for-a-language|L-구조]]의 (4)의 것이며, 논리식의 화면 표기는 [[term-and-first-order-formula|항과 1차 논리식]]의 것이고, $\dot{s}(t)$라는 표기는 [[robinson-arithmetic|로빈슨 산술]]의 것이다. $\vdash_{L_A}$는 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 것이고 $\vdash$로 줄여 쓴다. $x = x_1$, $y = x_2$로 둔다. 다음이 성립한다.

1. (왼쪽의 $0$) $\mathsf{PA} \vdash \forall x\, (\dot{0} \mathbin{\dot{+}} x) \doteq x$이다.
2. (왼쪽의 다음 수) $\mathsf{PA} \vdash \forall x \forall y\, (\dot{s}\, x \mathbin{\dot{+}} y) \doteq \dot{s}(x \mathbin{\dot{+}} y)$이다.
3. (덧셈의 교환) $\mathsf{PA} \vdash \forall x \forall y\, (x \mathbin{\dot{+}} y) \doteq (y \mathbin{\dot{+}} x)$이다.
4. (다음 수는 자신이 아니다) $\mathsf{PA} \vdash \forall x\, \neg\, x \doteq \dot{s}\, x$이다.
5. (다음 수를 더하면 달라진다) $\mathsf{PA} \vdash \forall y \forall x\, \neg\, (\dot{s}\, y \mathbin{\dot{+}} x) \doteq x$이다.
6. (순서의 비반사성) $\mathsf{PA} \vdash \forall x\, \neg\, x \mathrel{\dot{<}} x$이다.
:::

:::english
Write $\vdash$ for $\vdash_{L_A}$ and let $x = x_1$, $y = x_2$.

1. $\mathsf{PA} \vdash \forall x\, (\dot{0} \mathbin{\dot{+}} x) \doteq x$.
2. $\mathsf{PA} \vdash \forall x \forall y\, (\dot{s}\, x \mathbin{\dot{+}} y) \doteq \dot{s}(x \mathbin{\dot{+}} y)$.
3. (Commutativity of addition) $\mathsf{PA} \vdash \forall x \forall y\, (x \mathbin{\dot{+}} y) \doteq (y \mathbin{\dot{+}} x)$.
4. $\mathsf{PA} \vdash \forall x\, \neg\, x \doteq \dot{s}\, x$.
5. $\mathsf{PA} \vdash \forall y \forall x\, \neg\, (\dot{s}\, y \mathbin{\dot{+}} x) \doteq x$.
6. (Irreflexivity of the order) $\mathsf{PA} \vdash \forall x\, \neg\, x \mathrel{\dot{<}} x$.
:::

## 직관

$\mathsf{Q}$의 덧셈은 둘째 인자를 하나씩 벗겨 내는 방법만 알려 줍니다. $a + 0$과 $a + (b + 1)$은 계산할 수 있지만 $0 + a$와 $(a + 1) + b$에 대해서는 말이 없습니다. 계단을 오른쪽 난간만 잡고 오르내리는 법을 배운 것과 같습니다. 왼쪽 난간에 대한 같은 규칙이 (1)과 (2)이고, 둘 다 귀납으로 얻습니다. 양쪽 규칙이 다 있으면 교환법칙 (3)은 $b + a$와 $a + b$를 한 칸씩 나란히 내려가는 귀납입니다.

$x < x$는 $\mathsf{Q}_8$에 의해 "어떤 $z$에서 $(z + 1) + x = x$"입니다. 그래서 (6)은 (5), 곧 양수를 더하면 달라진다는 것에서 나옵니다. (5)와 (4)의 귀납은 같은 모양입니다. 다음 수를 취하는 것이 단사이므로($\mathsf{Q}_1$), $a + 1$에서 등식이 성립하면 $a$에서도 성립했어야 합니다.

## 증명

:::idea
고정할 수를 매개 상수 $\mathfrak{b}$로 두고 [[induction-rule-in-peano-arithmetic|페아노 산술의 귀납 규칙]]을 다른 변수에 쓴다. 귀납 단계는 $\mathsf{Q}$의 공리를 닫힌 항에 쓴 등식을 이어 붙이는 계산이다. (6)은 (5)와 $\mathsf{Q}_8$에서 나온다.
:::

:::hint
(2)는 어느 변수에 대한 귀납이어야 합니까? $\mathsf{Q}_4$와 $\mathsf{Q}_5$가 벗겨 내는 쪽을 보세요.
:::

:::hint
(5)의 귀납 단계에서 $(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \dot{s}\, \mathfrak{a}) \doteq \dot{s}\, \mathfrak{a}$를 가정하고 왼쪽을 $\dot{s}(\cdots)$ 꼴로 바꿔 보세요.
:::

:::proof
"도출 (k)"는 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (k)를, "로빈슨 (k)"는 [[robinson-arithmetic|로빈슨 산술]]의 (k)를 뜻한다. $\mathfrak{a}$, $\mathfrak{b}$는 서로 다른 매개 상수이다. $\mathsf{PA}$의 원소에는 매개 상수가 나오지 않으므로([[peano-arithmetic|페아노 산술]]의 (2)) $\mathfrak{a}$, $\mathfrak{b}$는 $\mathsf{PA}$에 나오지 않는다. $\mathsf{Q} \subseteq \mathsf{PA}$이므로 로빈슨 (5)를 $\mathsf{PA}$를 품는 집합에 쓸 수 있다. 등식을 뒤집고 잇는 것은 도출 (12)의 (i), (ii)이고, 등식의 양변에 $\dot{s}$를 붙이는 것은 도출 (12)의 (iii)이다. 아래의 "귀납 규칙"은 [[induction-rule-in-peano-arithmetic|페아노 산술의 귀납 규칙]]의 (3)이다. 귀납 단계에서는 그 (나)의 첫째 꼴을 쓴다. $C$의 귀납하는 변수에 $\mathfrak{a}$를 대입한 문장을 이 증명에서 귀납 가정이라 하고, 이것을 $\mathsf{PA}$에 더한 집합을 $\Gamma'$으로 쓴다.

**(1)** $C = B$를 $(\dot{0} \mathbin{\dot{+}} x) \doteq x$로 두고 $x$에 귀납 규칙을 쓴다($m = 0$).
- (가) 로빈슨 (5)의 (iv)에서 $s = \dot{0}$으로 두면 $\mathsf{PA} \vdash (\dot{0} \mathbin{\dot{+}} \dot{0}) \doteq \dot{0}$이다.
- (나) $\Gamma'$은 $(\dot{0} \mathbin{\dot{+}} \mathfrak{a}) \doteq \mathfrak{a}$를 도출하므로 $\dot{s}(\dot{0} \mathbin{\dot{+}} \mathfrak{a}) \doteq \dot{s}\, \mathfrak{a}$를 도출한다. 로빈슨 (5)의 (v)에 의해 $\Gamma' \vdash (\dot{0} \mathbin{\dot{+}} \dot{s}\, \mathfrak{a}) \doteq \dot{s}(\dot{0} \mathbin{\dot{+}} \mathfrak{a})$이므로, 이으면 $\Gamma' \vdash (\dot{0} \mathbin{\dot{+}} \dot{s}\, \mathfrak{a}) \doteq \dot{s}\, \mathfrak{a}$이다.

**(2)** $B$를 $(\dot{s}\, x \mathbin{\dot{+}} y) \doteq \dot{s}(x \mathbin{\dot{+}} y)$로 두고, $y$에 귀납 규칙을 쓴다. $m = 1$, $v_1 = x$, $t_1 = \mathfrak{b}$이므로 $C$는 $(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} y) \doteq \dot{s}(\mathfrak{b} \mathbin{\dot{+}} y)$이고 $\mathfrak{a}$는 $C$에 나오지 않는다.
- (가) 로빈슨 (5)의 (iv)에 의해 $\mathsf{PA} \vdash (\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \dot{0}) \doteq \dot{s}\, \mathfrak{b}$이고 $\mathsf{PA} \vdash (\mathfrak{b} \mathbin{\dot{+}} \dot{0}) \doteq \mathfrak{b}$이다. 뒤의 것에 $\dot{s}$를 붙이고 뒤집어 이으면 $\mathsf{PA} \vdash (\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \dot{0}) \doteq \dot{s}(\mathfrak{b} \mathbin{\dot{+}} \dot{0})$이다.
- (나) $\Gamma'$은 다음 네 등식을 차례로 도출한다. 첫째와 셋째는 로빈슨 (5)의 (v)이고 셋째는 양변에 $\dot{s}$를 붙인 것이며, 둘째는 귀납 가정에 $\dot{s}$를 붙인 것이고, 넷째는 셋째를 뒤집어 앞의 둘에 이은 것이다.
  $$
  \begin{aligned}
  (\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \dot{s}\, \mathfrak{a}) &\doteq \dot{s}(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \mathfrak{a}), \\
  \dot{s}(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \mathfrak{a}) &\doteq \dot{s}\, \dot{s}(\mathfrak{b} \mathbin{\dot{+}} \mathfrak{a}), \\
  \dot{s}(\mathfrak{b} \mathbin{\dot{+}} \dot{s}\, \mathfrak{a}) &\doteq \dot{s}\, \dot{s}(\mathfrak{b} \mathbin{\dot{+}} \mathfrak{a}), \\
  (\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \dot{s}\, \mathfrak{a}) &\doteq \dot{s}(\mathfrak{b} \mathbin{\dot{+}} \dot{s}\, \mathfrak{a})
  \end{aligned}
  $$

그래서 $\mathsf{PA} \vdash \forall y C$이다. $\forall y C = (\forall y B)(\mathfrak{b}/x)$이고 $\mathfrak{b}$는 $\mathsf{PA}$에도 $\forall y B$에도 나오지 않으므로, 도출 (7)의 (vi)에 의해 $\mathsf{PA} \vdash \forall x \forall y B$이다.

**(3)** $B$를 $(x \mathbin{\dot{+}} y) \doteq (y \mathbin{\dot{+}} x)$로 두고, $y$에 귀납 규칙을 쓴다. $m = 1$, $v_1 = x$, $t_1 = \mathfrak{b}$이므로 $C$는 $(\mathfrak{b} \mathbin{\dot{+}} y) \doteq (y \mathbin{\dot{+}} \mathfrak{b})$이다.
- (가) 로빈슨 (5)의 (iv)에 의해 $\mathsf{PA} \vdash (\mathfrak{b} \mathbin{\dot{+}} \dot{0}) \doteq \mathfrak{b}$이고, (1)과 도출 (7)의 (vi)에 의해 $\mathsf{PA} \vdash (\dot{0} \mathbin{\dot{+}} \mathfrak{b}) \doteq \mathfrak{b}$이다. 뒤의 것을 뒤집어 이으면 $\mathsf{PA} \vdash (\mathfrak{b} \mathbin{\dot{+}} \dot{0}) \doteq (\dot{0} \mathbin{\dot{+}} \mathfrak{b})$이다.
- (나) $\Gamma'$은 다음 세 등식을 도출한다. 첫째는 로빈슨 (5)의 (v), 둘째는 귀납 가정에 $\dot{s}$를 붙인 것, 셋째는 (2)를 $\mathfrak{a}$, $\mathfrak{b}$에 쓰고(도출 (7)의 (vi)을 두 번) 뒤집은 것이다.
  $$
  \begin{aligned}
  (\mathfrak{b} \mathbin{\dot{+}} \dot{s}\, \mathfrak{a}) &\doteq \dot{s}(\mathfrak{b} \mathbin{\dot{+}} \mathfrak{a}), \\
  \dot{s}(\mathfrak{b} \mathbin{\dot{+}} \mathfrak{a}) &\doteq \dot{s}(\mathfrak{a} \mathbin{\dot{+}} \mathfrak{b}), \\
  \dot{s}(\mathfrak{a} \mathbin{\dot{+}} \mathfrak{b}) &\doteq (\dot{s}\, \mathfrak{a} \mathbin{\dot{+}} \mathfrak{b})
  \end{aligned}
  $$
  이으면 $\Gamma' \vdash (\mathfrak{b} \mathbin{\dot{+}} \dot{s}\, \mathfrak{a}) \doteq (\dot{s}\, \mathfrak{a} \mathbin{\dot{+}} \mathfrak{b})$이다.

그래서 $\mathsf{PA} \vdash \forall y C$이고, (2)의 끝과 같이 도출 (7)의 (vi)으로 $\mathfrak{b}$를 묶어 (3)을 얻는다($\mathfrak{b}$는 $\mathsf{PA}$에도 $\forall y B$에도 나오지 않는다).

**(4)** $C = B$를 $\neg\, x \doteq \dot{s}\, x$로 두고 $x$에 귀납 규칙을 쓴다($m = 0$).
- (가) 로빈슨 (5)의 (ii)에서 $s = \dot{0}$으로 두면 $\mathsf{PA} \vdash \neg\, \dot{0} \doteq \dot{s}\, \dot{0}$이다.
- (나) $\Gamma' \cup \{\dot{s}\, \mathfrak{a} \doteq \dot{s}\, \dot{s}\, \mathfrak{a}\}$는 로빈슨 (5)의 (i)에 의해 $\mathfrak{a} \doteq \dot{s}\, \mathfrak{a}$를 도출하고, 귀납 가정 $\neg\, \mathfrak{a} \doteq \dot{s}\, \mathfrak{a}$도 도출하므로 도출 (7)의 (iv)의 둘째 문장에 의해 $\bot$을 도출한다. 같은 (iv)의 첫째 문장에 의해 $\Gamma' \vdash \neg\, \dot{s}\, \mathfrak{a} \doteq \dot{s}\, \dot{s}\, \mathfrak{a}$이다.

**(5)** $B$를 $\neg\, (\dot{s}\, y \mathbin{\dot{+}} x) \doteq x$로 두고, $x$에 귀납 규칙을 쓴다. $m = 1$, $v_1 = y$, $t_1 = \mathfrak{b}$이므로 $C$는 $\neg\, (\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} x) \doteq x$이다.
- (가) $\mathsf{PA} \cup \{(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \dot{0}) \doteq \dot{0}\}$은 로빈슨 (5)의 (iv)의 $(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \dot{0}) \doteq \dot{s}\, \mathfrak{b}$를 도출하므로, 앞의 등식을 뒤집어 이으면 $\dot{0} \doteq \dot{s}\, \mathfrak{b}$를 도출한다. 로빈슨 (5)의 (ii)에 의해 그 부정도 도출하므로 $\bot$을 도출하고, 도출 (7)의 (iv)에 의해 $\mathsf{PA} \vdash \neg\, (\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \dot{0}) \doteq \dot{0}$이다.
- (나) $\Gamma' \cup \{(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \dot{s}\, \mathfrak{a}) \doteq \dot{s}\, \mathfrak{a}\}$는 로빈슨 (5)의 (v)의 $(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \dot{s}\, \mathfrak{a}) \doteq \dot{s}(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \mathfrak{a})$를 도출하므로 $\dot{s}(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \mathfrak{a}) \doteq \dot{s}\, \mathfrak{a}$를 도출하고, 로빈슨 (5)의 (i)에 의해 $(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \mathfrak{a}) \doteq \mathfrak{a}$를 도출한다. 귀납 가정은 이것의 부정이므로 $\bot$이 도출되고, 도출 (7)의 (iv)에 의해 $\Gamma' \vdash \neg\, (\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \dot{s}\, \mathfrak{a}) \doteq \dot{s}\, \mathfrak{a}$이다.

그래서 $\mathsf{PA} \vdash \forall x C$이다. $\forall x C = (\forall x B)(\mathfrak{b}/y)$이고 $\mathfrak{b}$는 $\mathsf{PA}$에도 $\forall x B$에도 나오지 않으므로, 도출 (7)의 (vi)에 의해 $\mathsf{PA} \vdash \forall y \forall x B$이다.

**(6)** $\Delta = \mathsf{PA} \cup \{\mathfrak{a} \mathrel{\dot{<}} \mathfrak{a}\}$로 두자. 로빈슨 (5)의 (viii)에 의해 $\Delta \vdash \exists z\, (\dot{s}\, z \mathbin{\dot{+}} \mathfrak{a}) \doteq \mathfrak{a}$이다($z = x_3$). (5)와 도출 (7)의 (vi)에 의해 $\mathsf{PA} \vdash \neg\, (\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \mathfrak{a}) \doteq \mathfrak{a}$이므로 $\mathsf{PA} \cup \{(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \mathfrak{a}) \doteq \mathfrak{a}\} \vdash \bot$이다. $\mathfrak{b}$는 $\mathsf{PA}$에도, $(\dot{s}\, z \mathbin{\dot{+}} \mathfrak{a}) \doteq \mathfrak{a}$에도, $\bot$에도 나오지 않으므로 도출 (7)의 (vii)의 둘째 문장에 의해 $\Delta \vdash \bot$이다. 도출 (7)의 (iv)에 의해 $\mathsf{PA} \vdash \neg\, \mathfrak{a} \mathrel{\dot{<}} \mathfrak{a}$이고, $\mathfrak{a}$는 $\mathsf{PA}$에도 $\neg\, x \mathrel{\dot{<}} x$에도 나오지 않으므로 도출 (7)의 (vi)에 의해 $\mathsf{PA} \vdash \forall x\, \neg\, x \mathrel{\dot{<}} x$이다.
:::

## 예시와 반례

:::example[덧셈의 결합법칙의 도출]
같은 방법으로 $\mathsf{PA} \vdash \forall x \forall y \forall z\, ((x \mathbin{\dot{+}} y) \mathbin{\dot{+}} z) \doteq (x \mathbin{\dot{+}} (y \mathbin{\dot{+}} z))$를 얻습니다($z = x_3$). $x$, $y$ 자리에 서로 다른 매개 상수 $\mathfrak{b}$, $\mathfrak{c}$를 두고 $z$에 귀납 규칙을 씁니다($m = 2$). (가)에서는 양쪽이 $\mathfrak{b} \mathbin{\dot{+}} \mathfrak{c}$와 같습니다. (나)에서는 $\mathsf{Q}_5$를 왼쪽에 한 번, 오른쪽에 두 번 써서
$$
\begin{aligned}
((\mathfrak{b} \mathbin{\dot{+}} \mathfrak{c}) \mathbin{\dot{+}} \dot{s}\, \mathfrak{a}) &\doteq \dot{s}((\mathfrak{b} \mathbin{\dot{+}} \mathfrak{c}) \mathbin{\dot{+}} \mathfrak{a}), \\
(\mathfrak{b} \mathbin{\dot{+}} (\mathfrak{c} \mathbin{\dot{+}} \dot{s}\, \mathfrak{a})) &\doteq \dot{s}(\mathfrak{b} \mathbin{\dot{+}} (\mathfrak{c} \mathbin{\dot{+}} \mathfrak{a}))
\end{aligned}
$$
를 도출하고, 두 오른쪽은 귀납 가정에 $\dot{s}$를 붙인 것으로 이어집니다. 결합법칙에는 (1)과 (2)가 필요하지 않습니다.
:::

:::counterexample[(2)를 $x$에 대한 귀납으로 하려 할 때]
(2)의 $B$에서 $y$ 자리에 $\mathfrak{b}$를 두고 $x$에 귀납 규칙을 쓰면 (가)는 $(\dot{s}\, \dot{0} \mathbin{\dot{+}} \mathfrak{b}) \doteq \dot{s}(\dot{0} \mathbin{\dot{+}} \mathfrak{b})$입니다. $\mathsf{Q}_4$와 $\mathsf{Q}_5$는 둘째 인자가 $\dot{0}$이거나 $\dot{s}\, t$ 꼴일 때만 쓸 수 있는데 $\mathfrak{b}$는 그런 꼴이 아니므로, 이 계산은 첫 걸음에서 멈춥니다. 이 문장은 (2)에서 나오는데, (2)의 증명은 $\mathfrak{b}$가 놓인 둘째 인자에 귀납을 썼습니다. 귀납하는 변수를 덧셈의 둘째 인자로 잡은 까닭입니다.
:::

## 확인 질문

:::check[(6)의 증명에서 $\mathfrak{b}$ 대신 $\mathfrak{a}$를 써도 되는가?]
안 됩니다. $\exists z\, (\dot{s}\, z \mathbin{\dot{+}} \mathfrak{a}) \doteq \mathfrak{a}$에서 $z$의 증인에 붙이는 이름은 이 논리식에 나오지 않아야 합니다. $\mathfrak{a}$는 이미 나오므로, $\mathfrak{a}$를 쓰면 증인이 $\mathfrak{a}$ 자신이라고 근거 없이 가정하는 셈이 됩니다.
:::

:::check[(4)의 문장은 (5)의 문장에서 귀납을 더 쓰지 않고 나오는가?]
나옵니다. $\mathfrak{a} \doteq \dot{s}\, \mathfrak{a}$를 가정합시다. (5)를 $\dot{0}$과 $\mathfrak{a}$에 쓰면 $\neg\, (\dot{s}\, \dot{0} \mathbin{\dot{+}} \mathfrak{a}) \doteq \mathfrak{a}$입니다. 한편 (2)와 (1)에 의해 $(\dot{s}\, \dot{0} \mathbin{\dot{+}} \mathfrak{a}) \doteq \dot{s}(\dot{0} \mathbin{\dot{+}} \mathfrak{a})$이고 $\dot{s}(\dot{0} \mathbin{\dot{+}} \mathfrak{a}) \doteq \dot{s}\, \mathfrak{a}$이므로, 가정을 뒤집어 이으면 $(\dot{s}\, \dot{0} \mathbin{\dot{+}} \mathfrak{a}) \doteq \mathfrak{a}$가 되어 모순입니다. (1), (2), (5)를 얻을 때 이미 귀납을 썼으므로 귀납 없이 되는 것은 아닙니다.
:::

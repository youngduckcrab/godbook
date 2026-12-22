---
written_by: Claude
status: reviewed
sources:
  - ref: open-logic-project-text
    loc: "Models of Q 절, 연습문제, content/model-theory/models-of-arithmetic/models-of-q.tex:187–191 — 문제 '귀납 공리 하나로는 모자라다'의 모형과 같은 발상(출처는 두 비표준 원소의 다음 수가 서로 상대인 𝖰 의 모형이 있는지 묻고, 이 문제는 그런 모형을 주고 귀납 공리의 참과 거짓을 가리게 한다)"
added: 2026-12-22
---

:::exercise[모형 𝔎 에서 귀납 공리의 참과 거짓]
$\mathfrak{K}$는 [[robinson-arithmetic|로빈슨 산술]]의 (6)의 $L_A$-구조이고 정의역은 $K = \mathbb{Z}_{\ge 0} \cup \{-1\}$이다. 다음 세 논리식을 보자.
$$
\begin{aligned}
B_1 &= x_1 \mathrel{\dot{<}} x_2, \\
B_2 &= \neg\, x_1 \mathrel{\dot{<}} x_1, \\
B_3 &= \exists x_2\, \bigl(x_1 \doteq (x_2 \mathbin{\dot{+}} x_2) \\
&\qquad \lor x_1 \doteq \dot{s}(x_2 \mathbin{\dot{+}} x_2)\bigr)
\end{aligned}
$$
$\forall x_2 \operatorname{IndAx}(B_1, x_1, x_3)$, $\operatorname{IndAx}(B_2, x_1, x_3)$, $\operatorname{IndAx}(B_3, x_1, x_3)$은 [[peano-arithmetic|페아노 산술]]의 귀납 공리이다.

1. 세 귀납 공리는 $\mathfrak{K}$에서 각각 참인가, 거짓인가?
2. $\mathfrak{K}$에서 참인 것만 $\mathsf{Q}$에 더한 집합에서 $\forall x_1\, \neg\, x_1 \doteq \dot{s}\, x_1$이 도출되는가?
:::

:::solution
1. 페아노 산술의 (3)과 (4)를 쓴다. 귀납 공리가 참인 것은 정확히, 나머지 변수의 값을 어떻게 정하든 그 논리식을 만족시키는 $x_1$의 값 전체 $X$가 "$0 \in X$이고 $X$가 다음 수에 닫혀 있으면 $X = K$"를 만족할 때이다.
   - $B_1$: $x_2$의 값을 $v$라 하면 $X = \{a \in K : a \mathrel{\dot{<}^{\mathfrak{K}}} v\}$이다. $v = 0$이면 $0 \notin X$이다. $v \ge 1$이면 $v - 1 \in X$이고 그 다음 수 $v$는 $X$에 들지 않으므로 $X$는 다음 수에 닫혀 있지 않다. $v = -1$이면 $K$의 모든 원소가 $-1$보다 작으므로 $X = K$이다. 어느 경우에도 조건이 성립하므로 참이다.
   - $B_2$: $n \in \mathbb{Z}_{\ge 0}$이면 $n < n$이 아니고, $-1 \mathrel{\dot{<}^{\mathfrak{K}}} -1$이다. $X = \mathbb{Z}_{\ge 0}$이고 이것은 $0$을 품고 다음 수에 닫혀 있지만 $K$가 아니다. 거짓이다.
   - $B_3$: $n \in \mathbb{Z}_{\ge 0}$은 $c + c$이거나 $(c + c) + 1$인 $c \in \mathbb{Z}_{\ge 0}$을 갖는다. $-1$은 $(-1) \mathbin{\dot{+}^{\mathfrak{K}}} (-1) = -1$이므로 앞의 꼴이다. $X = K$이고, 참이다.

2. 더한 집합을 $\Gamma$라 하자. $\mathfrak{K} \models \mathsf{Q}$이고 더한 두 문장이 $\mathfrak{K}$에서 참이므로 $\mathfrak{K}$는 $\Gamma$의 모형이다. $\dot{s}^{\mathfrak{K}}(-1) = -1$이므로 $\forall x_1\, \neg\, x_1 \doteq \dot{s}\, x_1$은 $\mathfrak{K}$에서 거짓이다. [[soundness-of-first-order-natural-deduction|1차 논리의 건전성 정리]]의 (4)에 의해 도출되지 않는다.
:::

:::exercise[1 을 양쪽에서 곱하기]
$x = x_1$이라 한다.

1. $\mathsf{PA} \vdash \forall x\, (x \mathbin{\dot{\times}} \underline{1}) \doteq x$임을 [[arithmetic-in-peano-arithmetic|페아노 산술이 도출하는 덧셈과 순서의 사실]]의 (1)을 써서, 새 귀납 없이 보여라.
2. $\mathsf{PA} \vdash \forall x\, (\underline{1} \mathbin{\dot{\times}} x) \doteq x$임을 귀납 규칙으로 보여라.
:::

:::solution
$\underline{1}$은 항 $\dot{s}\, \dot{0}$이다. $\vdash$는 $\vdash_{L_A}$이고, $\mathfrak{a}$는 매개 상수이다. $\mathsf{PA}$의 원소에는 매개 상수가 나오지 않는다([[peano-arithmetic|페아노 산술]]의 (2)). 같음의 대칭, 추이, 함수 기호를 씌우기는 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (12)를 쓴다. 공리를 닫힌 항에 쓰는 것은 [[robinson-arithmetic|로빈슨 산술]]의 (5)이다.

1. (5)의 (vii)과 (vi)에 의해 $\mathsf{PA}$에서 다음이 차례로 도출된다.
   $$
   \begin{aligned}
   (\mathfrak{a} \mathbin{\dot{\times}} \dot{s}\, \dot{0}) &\doteq ((\mathfrak{a} \mathbin{\dot{\times}} \dot{0}) \mathbin{\dot{+}} \mathfrak{a}), \\
   ((\mathfrak{a} \mathbin{\dot{\times}} \dot{0}) \mathbin{\dot{+}} \mathfrak{a}) &\doteq (\dot{0} \mathbin{\dot{+}} \mathfrak{a})
   \end{aligned}
   $$
   페아노 산술이 도출하는 덧셈과 순서의 사실의 (1)에서 $(\dot{0} \mathbin{\dot{+}} \mathfrak{a}) \doteq \mathfrak{a}$가 도출되므로 $\mathsf{PA} \vdash (\mathfrak{a} \mathbin{\dot{\times}} \underline{1}) \doteq \mathfrak{a}$이다. 1차 논리의 도출 가능과 무모순의 (7)(vi)에 의해 $\forall x$를 붙일 수 있다.

2. [[induction-rule-in-peano-arithmetic|페아노 산술의 귀납 규칙]]의 (3)을 $m = 0$, $B = C = (\underline{1} \mathbin{\dot{\times}} x) \doteq x$에 쓴다.
   - (가) (5)(vi)에 의해 $\mathsf{PA} \vdash (\underline{1} \mathbin{\dot{\times}} \dot{0}) \doteq \dot{0}$이다.
   - (나) $\Gamma = \mathsf{PA} \cup \{(\underline{1} \mathbin{\dot{\times}} \mathfrak{a}) \doteq \mathfrak{a}\}$에서 다음이 차례로 도출된다.
     $$
     \begin{aligned}
     (\underline{1} \mathbin{\dot{\times}} \dot{s}\, \mathfrak{a}) &\doteq ((\underline{1} \mathbin{\dot{\times}} \mathfrak{a}) \mathbin{\dot{+}} \dot{s}\, \dot{0}) \\
     &\doteq (\mathfrak{a} \mathbin{\dot{+}} \dot{s}\, \dot{0}) \\
     &\doteq \dot{s}(\mathfrak{a} \mathbin{\dot{+}} \dot{0}) \\
     &\doteq \dot{s}\, \mathfrak{a}
     \end{aligned}
     $$
     첫 줄은 (5)(vii), 둘째 줄은 가정, 셋째 줄은 (5)(v), 넷째 줄은 (5)(iv)이다. 추이로 이으면 $\Gamma \vdash (\underline{1} \mathbin{\dot{\times}} \dot{s}\, \mathfrak{a}) \doteq \dot{s}\, \mathfrak{a}$이다.

   그래서 $\mathsf{PA} \vdash \forall x\, (\underline{1} \mathbin{\dot{\times}} x) \doteq x$이다.
:::

:::exercise[수와 그 다음 수의 순서]
$x = x_1$이라 한다.

1. $\mathsf{PA} \vdash \forall x\, x \mathrel{\dot{<}} \dot{s}\, x$임을 보여라.
2. $\mathsf{PA} \vdash \forall x\, \neg\, \dot{s}\, x \mathrel{\dot{<}} x$임을 보여라.
3. 2의 문장이 $\mathsf{Q}$에서 도출되지 않음을 보여라. 1의 문장에도 같은 모형으로 같은 결론을 얻을 수 있는가?
:::

:::solution
$\vdash$는 $\vdash_{L_A}$이고, $\mathfrak{a}$, $\mathfrak{b}$는 서로 다른 매개 상수이다. [[arithmetic-in-peano-arithmetic|페아노 산술이 도출하는 덧셈과 순서의 사실]]을 (1), (2), (5)로, [[robinson-arithmetic|로빈슨 산술]]의 (5)의 소항목을 (v), (viii)로 줄여 가리킨다. 같음을 잇는 것은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (12)이다.

1. $\mathsf{PA}$에서 다음이 도출된다. 첫 줄은 (2), 둘째 줄은 (1)이다.
   $$
   \begin{aligned}
   (\dot{s}\, \dot{0} \mathbin{\dot{+}} \mathfrak{a}) &\doteq \dot{s}(\dot{0} \mathbin{\dot{+}} \mathfrak{a}) \\
   &\doteq \dot{s}\, \mathfrak{a}
   \end{aligned}
   $$
   (viii)의 뒤 문장을 $u = \dot{0}$, $s = \mathfrak{a}$, $t = \dot{s}\, \mathfrak{a}$에 쓰면 $\mathsf{PA} \vdash \mathfrak{a} \mathrel{\dot{<}} \dot{s}\, \mathfrak{a}$이다. $\mathfrak{a}$는 $\mathsf{PA}$에 나오지 않으므로 1차 논리의 도출 가능과 무모순의 (7)(vi)에 의해 $\forall x$를 붙인다.

2. $\Gamma = \mathsf{PA} \cup \{\dot{s}\, \mathfrak{a} \mathrel{\dot{<}} \mathfrak{a}\}$로 두자. (viii)에 의해 $\Gamma \vdash \exists z\, (\dot{s}\, z \mathbin{\dot{+}} \dot{s}\, \mathfrak{a}) \doteq \mathfrak{a}$이다. $\Gamma$에 $(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \dot{s}\, \mathfrak{a}) \doteq \mathfrak{a}$를 더하면 다음이 도출된다.
   $$
   \begin{aligned}
   (\dot{s}\, \dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \mathfrak{a}) &\doteq \dot{s}(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \mathfrak{a}) \\
   &\doteq (\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \dot{s}\, \mathfrak{a}) \\
   &\doteq \mathfrak{a}
   \end{aligned}
   $$
   첫 줄은 (2), 둘째 줄은 (v), 셋째 줄은 더한 가정이다. 그런데 (5)에 $\dot{s}\, \mathfrak{b}$와 $\mathfrak{a}$를 넣으면 $\neg\, (\dot{s}\, \dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \mathfrak{a}) \doteq \mathfrak{a}$가 도출되므로 $\bot$이 도출된다. $\mathfrak{b}$는 $\Gamma$에도, 양화사 안의 논리식에도, $\bot$에도 나오지 않으므로 1차 논리의 도출 가능과 무모순의 (7)(vii)에 의해 $\Gamma \vdash \bot$이다. (7)(iv)와 (7)(vi)에 의해 $\mathsf{PA} \vdash \forall x\, \neg\, \dot{s}\, x \mathrel{\dot{<}} x$이다.

3. 로빈슨 산술의 (6)의 모형 $\mathfrak{K}$에서 $\dot{s}^{\mathfrak{K}}(-1) = -1$이고 $-1 \mathrel{\dot{<}^{\mathfrak{K}}} -1$이므로 2의 문장은 거짓이다. $\mathfrak{K} \models \mathsf{Q}$이므로 [[soundness-of-first-order-natural-deduction|1차 논리의 건전성 정리]]의 (4)에 의해 $\mathsf{Q}$에서 도출되지 않는다.

   1의 문장은 $\mathfrak{K}$에서 참이다. $n < n + 1$이고 $-1$은 자신의 다음 수 $-1$보다 작기 때문이다. 그래서 이 모형으로는 1의 문장이 $\mathsf{Q}$에서 도출되는지 알 수 없다. 모형 하나에서 참이라는 것은 도출된다는 뜻이 아니다.
:::

:::exercise[모든 수는 짝수이거나 홀수이다]
$x = x_1$, $y = x_2$라 한다. 다음을 귀납 규칙으로 보여라.
$$
\begin{aligned}
\mathsf{PA} \vdash \forall x \exists y\, \bigl(&x \doteq (y \mathbin{\dot{+}} y) \\
&\lor x \doteq \dot{s}(y \mathbin{\dot{+}} y)\bigr)
\end{aligned}
$$
:::

:::solution
$\vdash$는 $\vdash_{L_A}$이고, $\mathfrak{a}$, $\mathfrak{b}$는 서로 다른 매개 상수이다. $\forall x$ 뒤의 논리식을 $B$라 하면 $\operatorname{FV}(B) = \{x\}$이고, [[induction-rule-in-peano-arithmetic|페아노 산술의 귀납 규칙]]의 (3)을 $m = 0$, $C = B$에 쓴다. 논리 규칙은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (7)과 (12)이고, 공리를 닫힌 항에 쓰는 것은 [[robinson-arithmetic|로빈슨 산술]]의 (5)이다.

**(가)** (5)(iv)에 의해 $\mathsf{PA} \vdash \dot{0} \doteq (\dot{0} \mathbin{\dot{+}} \dot{0})$이다. $\lor$를 넣고 $y$의 자리에 $\dot{0}$을 둔 $\exists$ 넣기로 $\mathsf{PA} \vdash B(\dot{0}/x)$이다.

**(나)** $\Gamma = \mathsf{PA} \cup \{B(\mathfrak{a}/x)\}$에서 $B(\dot{s}\, \mathfrak{a}/x)$를 도출한다. $B(\mathfrak{a}/x)$는 존재 문장이므로 새 매개 상수 $\mathfrak{b}$로 두 경우를 나누면 된다. $\mathfrak{b}$는 $\Gamma$에도, $B$에도, 결론에도 나오지 않는다.

- $\mathfrak{a} \doteq (\mathfrak{b} \mathbin{\dot{+}} \mathfrak{b})$를 가정하면 $\dot{s}\, \mathfrak{a} \doteq \dot{s}(\mathfrak{b} \mathbin{\dot{+}} \mathfrak{b})$가 도출된다. $y$의 자리에 $\mathfrak{b}$를 두면 $B(\dot{s}\, \mathfrak{a}/x)$이다.
- $\mathfrak{a} \doteq \dot{s}(\mathfrak{b} \mathbin{\dot{+}} \mathfrak{b})$를 가정하면 다음이 도출된다.
  $$
  \begin{aligned}
  \dot{s}\, \mathfrak{a} &\doteq \dot{s}\, \dot{s}(\mathfrak{b} \mathbin{\dot{+}} \mathfrak{b}) \\
  &\doteq \dot{s}(\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \mathfrak{b}) \\
  &\doteq (\dot{s}\, \mathfrak{b} \mathbin{\dot{+}} \dot{s}\, \mathfrak{b})
  \end{aligned}
  $$
  첫 줄은 가정, 둘째 줄은 [[arithmetic-in-peano-arithmetic|페아노 산술이 도출하는 덧셈과 순서의 사실]]의 (2), 셋째 줄은 (5)(v)이다. $y$의 자리에 $\dot{s}\, \mathfrak{b}$를 두면 $B(\dot{s}\, \mathfrak{a}/x)$이다.

$\lor$ 빼기와 $\exists$ 빼기로 $\Gamma \vdash B(\dot{s}\, \mathfrak{a}/x)$이다. (가)와 (나)에서 $\mathsf{PA} \vdash \forall x B$이다.
:::

:::exercise[덧셈의 소거]
$x = x_1$, $y = x_2$, $z = x_3$이라 한다.

1. 다음을 보여라.
   $$
   \begin{aligned}
   \mathsf{PA} \vdash {}&\forall x \forall y \forall z\, \bigl( \\
   &(x \mathbin{\dot{+}} z) \doteq (y \mathbin{\dot{+}} z) \\
   &\to x \doteq y\bigr)
   \end{aligned}
   $$
2. 1에서 $(x \mathbin{\dot{+}} z) \doteq (y \mathbin{\dot{+}} z)$를 $(z \mathbin{\dot{+}} x) \doteq (z \mathbin{\dot{+}} y)$로 바꾼 문장도 $\mathsf{PA}$에서 도출됨을 보여라.
3. 1의 문장은 $\mathsf{Q}$에서 도출되지 않음을 보여라. 그런데도 $s$, $t$가 닫힌 $L_A(\mathfrak{a})$-항이고 $n \in \mathbb{Z}_{\ge 0}$이면
   $$
   \begin{aligned}
   \mathsf{Q} \vdash {}&(s \mathbin{\dot{+}} \underline{n}) \doteq (t \mathbin{\dot{+}} \underline{n}) \\
   &\to s \doteq t
   \end{aligned}
   $$
   임을 보여라.
:::

:::solution
$\vdash$는 $\vdash_{L_A}$이고, $\mathfrak{a}$, $\mathfrak{b}$, $\mathfrak{c}$는 서로 다른 매개 상수이다. 논리 규칙과 같음의 성질은 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (7)과 (12), 공리를 닫힌 항에 쓰는 것은 [[robinson-arithmetic|로빈슨 산술]]의 (5)이다.

1. $B = ((x \mathbin{\dot{+}} z) \doteq (y \mathbin{\dot{+}} z) \to x \doteq y)$로 두고, [[induction-rule-in-peano-arithmetic|페아노 산술의 귀납 규칙]]의 (3)을 변수 $z$에 대해 $v_1 = x$, $v_2 = y$, $t_1 = \mathfrak{b}$, $t_2 = \mathfrak{c}$로 쓴다. 그러면
   $$
   \begin{aligned}
   C = \bigl(&(\mathfrak{b} \mathbin{\dot{+}} z) \doteq (\mathfrak{c} \mathbin{\dot{+}} z) \\
   &\to \mathfrak{b} \doteq \mathfrak{c}\bigr)
   \end{aligned}
   $$
   이고 $\mathfrak{a}$는 $\mathsf{PA}$에도 $C$에도 나오지 않는다.
   - (가) $(\mathfrak{b} \mathbin{\dot{+}} \dot{0}) \doteq (\mathfrak{c} \mathbin{\dot{+}} \dot{0})$을 가정하면, (5)(iv)의 $(\mathfrak{b} \mathbin{\dot{+}} \dot{0}) \doteq \mathfrak{b}$와 $(\mathfrak{c} \mathbin{\dot{+}} \dot{0}) \doteq \mathfrak{c}$로 $\mathfrak{b} \doteq \mathfrak{c}$가 도출된다. 그래서 $\mathsf{PA} \vdash C(\dot{0}/z)$이다.
   - (나) $C(\mathfrak{a}/z)$와 $(\mathfrak{b} \mathbin{\dot{+}} \dot{s}\, \mathfrak{a}) \doteq (\mathfrak{c} \mathbin{\dot{+}} \dot{s}\, \mathfrak{a})$를 가정하자. (5)(v)를 양쪽에 쓰면 $\dot{s}(\mathfrak{b} \mathbin{\dot{+}} \mathfrak{a}) \doteq \dot{s}(\mathfrak{c} \mathbin{\dot{+}} \mathfrak{a})$가 도출되고, (5)(i)에 의해 $(\mathfrak{b} \mathbin{\dot{+}} \mathfrak{a}) \doteq (\mathfrak{c} \mathbin{\dot{+}} \mathfrak{a})$가 도출된다. $C(\mathfrak{a}/z)$에서 $\mathfrak{b} \doteq \mathfrak{c}$이다. 그래서 $\mathsf{PA} \cup \{C(\mathfrak{a}/z)\} \vdash C(\dot{s}\, \mathfrak{a}/z)$이다.

   따라서 $\mathsf{PA} \vdash \forall z\, C$이다. $\mathfrak{c}$와 $\mathfrak{b}$는 $\mathsf{PA}$에도 $B$에도 나오지 않으므로 $\forall y$와 $\forall x$를 차례로 붙이면 된다.

2. $(\mathfrak{a} \mathbin{\dot{+}} \mathfrak{b}) \doteq (\mathfrak{a} \mathbin{\dot{+}} \mathfrak{c})$를 가정하자. [[arithmetic-in-peano-arithmetic|페아노 산술이 도출하는 덧셈과 순서의 사실]]의 (3)에 의해
   $$
   \begin{aligned}
   (\mathfrak{b} \mathbin{\dot{+}} \mathfrak{a}) &\doteq (\mathfrak{a} \mathbin{\dot{+}} \mathfrak{b}), \\
   (\mathfrak{a} \mathbin{\dot{+}} \mathfrak{c}) &\doteq (\mathfrak{c} \mathbin{\dot{+}} \mathfrak{a})
   \end{aligned}
   $$
   가 도출되므로 $(\mathfrak{b} \mathbin{\dot{+}} \mathfrak{a}) \doteq (\mathfrak{c} \mathbin{\dot{+}} \mathfrak{a})$이고, 1에 의해 $\mathfrak{b} \doteq \mathfrak{c}$이다. 가정을 함의로 옮기고 $\mathfrak{a}$, $\mathfrak{c}$, $\mathfrak{b}$의 자리에 $\forall z$, $\forall y$, $\forall x$를 붙인다.

3. 로빈슨 산술의 (6)의 모형 $\mathfrak{K}$에서 $0 \mathbin{\dot{+}^{\mathfrak{K}}} (-1) = -1 = 1 \mathbin{\dot{+}^{\mathfrak{K}}} (-1)$이지만 $0 \ne 1$이므로 1의 문장은 거짓이다. $\mathfrak{K} \models \mathsf{Q}$이므로 [[soundness-of-first-order-natural-deduction|1차 논리의 건전성 정리]]의 (4)에 의해 $\mathsf{Q}$에서 도출되지 않는다.

   뒤의 주장은 $n$에 대한 귀납으로 보인다. 이것은 $\mathsf{Q}$ 안의 귀납이 아니라 도출이 있다는 것에 대한 우리의 귀납이다. $n = 0$이면 1의 (가)와 같다. $n$에서 성립한다고 하자. $\underline{n+1} = \dot{s}\, \underline{n}$이므로 $(s \mathbin{\dot{+}} \underline{n+1}) \doteq (t \mathbin{\dot{+}} \underline{n+1})$을 $\mathsf{Q}$에 더하면 (5)(v)와 (5)(i)에 의해 $(s \mathbin{\dot{+}} \underline{n}) \doteq (t \mathbin{\dot{+}} \underline{n})$이 도출되고, 귀납 가정으로 $s \doteq t$가 도출된다. $n$마다 도출이 따로 있을 뿐이어서 $\mathsf{Q}$에서 $\forall z$를 붙인 문장이 나오지는 않는다.
:::

:::exercise[참이지만 도출되지 않는 Π₁ 문장은 몇 개인가]
$\mathfrak{N}$에서 참이고 $\mathsf{PA}$에서 도출되지 않는 Π₁ 문장 전체의 괴델 수의 집합을 $E$라 하자. $\operatorname{Tru}(\Pi_1)$은 [[arithmetical-sets-and-truth|산술적 집합과 참인 문장]]의 것이고 $\Theta_{\mathsf{PA}}$는 [[complete-axiomatizable-theory-is-decidable|모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다]]의 것이다.

1. $\mathsf{PA}$에서 도출되는 Π₁ 문장의 괴델 수 전체 $D$가 $\operatorname{Tru}(\Pi_1)$의 부분집합이고 계산 가능 열거 집합임을 보여라.
2. $E$가 계산 가능 열거 집합이 아님을 보여라. 그래서 $E$는 무한집합이다.
3. $\Gamma = \mathsf{PA} \cup \Delta$이고 $\Delta$가 $\mathfrak{N}$에서 참인 $L_A$-문장의 유한집합이라 하자. $\mathfrak{N}$에서 참이고 $\Gamma$에서 도출되지 않는 Π₁ 문장도 무한히 많음을 보여라.
4. Σ₁ 문장에서는 어떤가?
:::

:::solution
1. [[peano-arithmetic-is-axiomatizable-and-true|페아노 산술은 결정가능한 참인 공리 집합이다]]의 (1)에 의해 $\mathsf{PA}$에서 도출되는 문장은 $\mathfrak{N}$에서 참이므로 $D \subseteq \operatorname{Tru}(\Pi_1)$이다. [[incompleteness-of-peano-arithmetic|페아노 산술의 불완전성]]의 (4)에 의해 $\Theta_{\mathsf{PA}}$는 계산 가능 열거 집합이다. Π₁ 문장의 괴델 수 전체는 산술적 집합과 참인 문장의 (5)에 의해 원시 재귀 관계이므로 결정가능 집합이고, [[computably-enumerable-set|계산 가능 열거 집합]]의 (1)에 의해 계산 가능 열거 집합이다. $D$는 두 집합의 교집합이므로 그 항목의 (2)에 의해 계산 가능 열거 집합이다.

2. $\operatorname{Tru}(\Pi_1) = D \cup E$이다. 산술적 집합과 참인 문장의 (6)에 의해 $\operatorname{Tru}(\Pi_1)$은 $\Pi^0_1$-완전이므로 [[complete-sets-in-the-arithmetical-hierarchy|산술 위계의 단마다 있는 완전 집합]]의 (3)에 의해 $\Sigma^0_1$-집합이 아니고, [[first-level-of-the-arithmetical-hierarchy|산술 위계의 첫째 단]]의 (1)에 의해 계산 가능 열거 집합이 아니다. $E$가 계산 가능 열거 집합이면 1과 계산 가능 열거 집합의 (2)에 의해 $D \cup E$도 그렇게 되어 모순이다. 유한집합은 [[many-one-reduction|다대일 환원]]의 (5)에 의해 결정가능 집합이어서 계산 가능 열거 집합이므로, $E$는 유한집합이 아니다.

3. $\Delta$가 유한집합이고 $\ulcorner \mathsf{PA} \urcorner$이 재귀 관계이므로(페아노 산술은 결정가능한 참인 공리 집합이다의 (3)) [[axiomatizable-theory|결정가능한 공리 집합과 정리 전체]]의 (4)와 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (2)에 의해 $\Gamma$는 결정가능하다. 또 $\mathfrak{N} \models \Gamma$이다. 결정가능한 공리 집합과 정리 전체의 (5)에 의해 $\Gamma$에서 도출되는 $L_A$-문장의 괴델 수 전체는 계산 가능 열거 집합이고, [[robinson-arithmetic|로빈슨 산술]]의 (3)에 의해 $\Gamma$에서 도출되는 $L_A$-문장은 $\mathfrak{N}$에서 참이다. 1과 2의 논법이 $\mathsf{PA}$를 $\Gamma$로 바꾸어 그대로 통한다. 그래서 참인 문장을 유한 개 더해서는 빠진 Π₁ 문장을 채울 수 없다.

4. 그런 Σ₁ 문장은 하나도 없다. [[peano-arithmetic-and-q|페아노 산술은 𝖰 보다 많은 문장을 도출한다]]의 (3)에 의해 $\mathfrak{N}$에서 참인 Σ₁ 문장은 모두 $\mathsf{PA}$에서 도출된다.
:::

:::exercise[귀납 공리 하나로는 모자라다]
$\mathbb{Z}_{\ge 0}$에 두 원소 $-1$, $-2$를 더한 집합 $D$ 위에 $L_A$-구조 $\mathfrak{D}$를 정한다. $\mathbb{Z}_{\ge 0}$의 원소끼리는 $\mathfrak{N}$과 같다. $\dot{s}^{\mathfrak{D}}(-1) = -2$, $\dot{s}^{\mathfrak{D}}(-2) = -1$이다. $c \in \{-1, -2\}$, $n \in \mathbb{Z}_{\ge 0}$, $a \in D$일 때
$$
\begin{aligned}
a \mathbin{\dot{+}^{\mathfrak{D}}} c &= c, \\
c \mathbin{\dot{+}^{\mathfrak{D}}} n &= c^{(n)}, \\
c \mathbin{\dot{\times}^{\mathfrak{D}}} 0 &= 0, \\
c \mathbin{\dot{\times}^{\mathfrak{D}}} a &= c \quad (a \ne 0), \\
n \mathbin{\dot{\times}^{\mathfrak{D}}} (-1) &= -1, \\
n \mathbin{\dot{\times}^{\mathfrak{D}}} (-2) &= (-1)^{(n)}
\end{aligned}
$$
이다. 여기서 $c^{(n)}$은 $c$에 $\dot{s}^{\mathfrak{D}}$를 $n$번 쓴 것이다. 곧 $n$이 짝수이면 $c$이고 홀수이면 $-1$, $-2$ 가운데 다른 것이다. $\dot{<}^{\mathfrak{D}}$에는 $\mathbb{Z}_{\ge 0}$의 원소 사이의 보통의 순서와, 모든 $\langle n, c \rangle$, 그리고 $\langle -1, -1 \rangle$, $\langle -2, -2 \rangle$가 든다. $x = x_1$, $y = x_2$라 한다.

1. $\mathfrak{D}$에서 $\mathsf{Q}_5$, $\mathsf{Q}_7$, $\mathsf{Q}_8$이 참임을 확인하라. $\mathsf{Q}$의 나머지 다섯 공리는 표를 보면 바로 참이다.
2. $\operatorname{IndAx}(\neg\, x \doteq \dot{s}\, x, x, y)$는 $\mathfrak{D}$에서 참이고 $\operatorname{IndAx}(\neg\, x \mathrel{\dot{<}} x, x, y)$는 거짓임을 보여라.
3. $\mathsf{Q} \cup \{\operatorname{IndAx}(\neg\, x \doteq \dot{s}\, x, x, y)\}$에서 $\forall x\, \neg\, x \doteq \dot{s}\, x$는 도출되고 $\forall x\, \neg\, x \mathrel{\dot{<}} x$는 도출되지 않음을 보여라.
:::

:::solution
첨자 $\mathfrak{D}$를 떼고 $s$, $+$, $\times$, $<$로 적는다. $\mathbb{Z}_{\ge 0}$의 원소만 나오는 경우는 $\mathfrak{N}$에서 참이므로 $-1$이나 $-2$가 나오는 경우만 본다. $c$는 $-1$ 또는 $-2$, $n$은 $\mathbb{Z}_{\ge 0}$의 원소, $a$는 $D$의 원소이다. $s(c)$도 $-1$ 또는 $-2$이고 $s(s(c)) = c$이다.

1. 공리마다 본다.
   - $\mathsf{Q}_5$, 곧 $a + s(b) = s(a + b)$: $b = c$이면 양쪽이 모두 $s(c)$이다. $a = c$, $b = n$이면 양쪽이 모두 $c^{(n+1)}$이다.
   - $\mathsf{Q}_7$, 곧 $a \times s(b) = (a \times b) + a$: $a = c$이면 $s(b) \ne 0$이므로 왼쪽은 $c$이고, 어떤 원소에 $c$를 더해도 $c$이므로 오른쪽도 $c$이다. $a = n$, $b = -1$이면 왼쪽은 $n \times (-2) = (-1)^{(n)}$이고 오른쪽은 $(-1) + n = (-1)^{(n)}$이다. $a = n$, $b = -2$이면 왼쪽은 $n \times (-1) = -1$이고 오른쪽은 $(-1)^{(n)} + n = (-1)^{(2n)} = -1$이다.
   - $\mathsf{Q}_8$, 곧 "$a < b$인 것은 정확히 $s(d) + a = b$인 $d \in D$가 있을 때": $a = n$, $b = c$이면 $a < b$이다. $e = c^{(n)}$이라 하면 $e^{(n)} = c^{(2n)} = c$이고, $d = s(e)$로 두면 $s(d) + n = e + n = c$이다. $a = c$이면 어떤 $d$에서도 $s(d) + c = c$이므로 오른쪽 조건은 $b = c$일 때 정확히 성립하고, $\dot{<}^{\mathfrak{D}}$의 정의도 그렇다. $a$, $b$가 모두 $\mathbb{Z}_{\ge 0}$의 원소이고 $d$가 $-1$이나 $-2$이면 $s(d) + a$는 $-1$이나 $-2$이므로 $b$가 아니다. 그래서 이 경우는 $\mathfrak{N}$에서와 같다.

2. [[peano-arithmetic|페아노 산술]]의 (3)을 쓴다. $\neg\, x \doteq \dot{s}\, x$를 만족시키는 원소 전체는 $n \ne n + 1$, $-1 \ne -2$이므로 $D$ 전체이다. 그래서 첫째 귀납 공리는 참이다. $\neg\, x \mathrel{\dot{<}} x$를 만족시키는 원소 전체는 $\mathbb{Z}_{\ge 0}$이다. 이것은 $0$을 품고 다음 수에 닫혀 있지만 $D$가 아니므로 둘째 귀납 공리는 거짓이다.

3. 집합을 $\Gamma$라 하자. $\neg\, x \doteq \dot{s}\, x$를 $B$라 하면 $\Gamma$는 귀납 공리 $\operatorname{IndAx}(B, x, y)$를 원소로 가지므로, 그 앞부분인 $B(\dot{0}/x)$와
   $$
   \begin{aligned}
   \forall x\, (B \to {}&\forall y\, (y \doteq \dot{s}\, x \\
   &\to \forall x\, (x \doteq y \to B)))
   \end{aligned}
   $$
   를 $\Gamma$에서 도출하면 된다. $B(\dot{0}/x) = \neg\, \dot{0} \doteq \dot{s}\, \dot{0}$은 [[robinson-arithmetic|로빈슨 산술]]의 (5)(ii)이다. 매개 상수 $\mathfrak{a}$를 잡고 $\Gamma \cup \{B(\mathfrak{a}/x)\}$에 $\dot{s}\, \mathfrak{a} \doteq \dot{s}\, \dot{s}\, \mathfrak{a}$를 더하면 로빈슨 산술의 (5)(i)에 의해 $\mathfrak{a} \doteq \dot{s}\, \mathfrak{a}$가 도출되어 $\bot$이 도출된다. 그래서 $\Gamma \cup \{B(\mathfrak{a}/x)\} \vdash B(\dot{s}\, \mathfrak{a}/x)$이고, [[induction-rule-in-peano-arithmetic|페아노 산술의 귀납 규칙]]의 (2)에 의해 $\forall y$로 시작하는 뒷부분의 $x$에 $\mathfrak{a}$를 대입한 문장이 도출된다. 함의로 옮기고 $\forall x$를 붙이면 된다([[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (7)).

   1과 2에 의해 $\mathfrak{D}$는 $\Gamma$의 모형이다. $-1 < -1$이므로 $\forall x\, \neg\, x \mathrel{\dot{<}} x$는 $\mathfrak{D}$에서 거짓이고, [[soundness-of-first-order-natural-deduction|1차 논리의 건전성 정리]]의 (4)에 의해 $\Gamma$에서 도출되지 않는다. 이 문장은 [[arithmetic-in-peano-arithmetic|페아노 산술이 도출하는 덧셈과 순서의 사실]]의 (6)에 의해 $\mathsf{PA}$에서는 도출된다.
:::

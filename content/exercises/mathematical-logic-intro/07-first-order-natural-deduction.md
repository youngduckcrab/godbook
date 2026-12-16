---
written_by: Claude
status: reviewed
sources:
  - ref: open-logic-project-text
    loc: "Derivations with Identity 절, 첫째 Problem, content/first-order-logic/natural-deduction/identity.tex:52–57 — 문제 '함수 기호와 같음의 전칭 문장'과 같은 발상(같음 규칙과 두 번의 전칭 양화사 도입으로 $\\forall x \\forall y (x \\doteq y \\to \\dots)$ 꼴의 정리를 도출하기. 출처는 대칭과 추이)"
added: 2026-12-16
---

:::exercise[판단의 목록 두 개]
1. $\dot{P} = R^1_1$, $\dot{Q} = R^1_2$로 두고 $L = \{\dot{P}, \dot{Q}\}$라 하자. $\Gamma = \{\forall x_1 (\dot{P}(x_1) \to \dot{Q}(x_1)), \forall x_1 \dot{P}(x_1)\}$일 때 판단 $(\Gamma, \forall x_1 \dot{Q}(x_1))$의 도출을 판단의 목록으로 적고, 각 줄에 쓴 규칙을 밝혀라.
2. $\dot{g} = f^1_1$로 두고 $L' = \{\dot{g}\}$라 하자. $\Gamma' = \{\forall x_1\, \dot{g}(x_1) \doteq x_1\}$일 때 판단 $(\Gamma', \dot{g}(\dot{g}(\mathfrak{a}_1)) \doteq \mathfrak{a}_1)$의 도출을 같은 방법으로 적어라.
:::

:::solution
규칙의 이름과 고유 매개 상수 조건은 [[parameters-and-quantifier-rules|매개 상수와 양화사 규칙]]의 것이고, 같음 규칙은 [[identity-rules|같음 규칙]]의 것이다.

1. $\Gamma_1 = \{\forall x_1 (\dot{P}(x_1) \to \dot{Q}(x_1))\}$, $\Gamma_2 = \{\forall x_1 \dot{P}(x_1)\}$로 두면 $\Gamma = \Gamma_1 \cup \Gamma_2$이다.
   1. $(\Gamma_1, \forall x_1 (\dot{P}(x_1) \to \dot{Q}(x_1)))$ (공리)
   2. $(\Gamma_1, (\dot{P}(\mathfrak{a}_1) \to \dot{Q}(\mathfrak{a}_1)))$ (1에 $\forall\mathrm{E}$, $t = \mathfrak{a}_1$)
   3. $(\Gamma_2, \forall x_1 \dot{P}(x_1))$ (공리)
   4. $(\Gamma_2, \dot{P}(\mathfrak{a}_1))$ (3에 $\forall\mathrm{E}$, $t = \mathfrak{a}_1$)
   5. $(\Gamma, \dot{Q}(\mathfrak{a}_1))$ (2, 4에 ${\to}\mathrm{E}$)
   6. $(\Gamma, \forall x_1 \dot{Q}(x_1))$ (5에 $\forall\mathrm{I}$, 고유 매개 상수 $\mathfrak{a}_1$)

   둘째 줄은 $A = (\dot{P}(x_1) \to \dot{Q}(x_1))$, $\operatorname{FV}(A) = \{x_1\}$에 [[substitution-of-closed-terms|닫힌 항의 대입]]의 정의식을 써서 $A(\mathfrak{a}_1/x_1) = (\dot{P}(\mathfrak{a}_1) \to \dot{Q}(\mathfrak{a}_1))$를 얻은 것이다. 여섯째 줄에서 $A = \dot{Q}(x_1)$이고 $A(\mathfrak{a}_1/x_1) = \dot{Q}(\mathfrak{a}_1)$이며, $\Gamma$의 두 문장과 $\dot{Q}(x_1)$에는 매개 상수가 나오지 않으므로 고유 매개 상수 조건이 성립한다. 매개 상수가 나오지 않는 전제에서 끝까지 같은 $\mathfrak{a}_1$을 쓸 수 있다.

2. $\forall x_1\, \dot{g}(x_1) \doteq x_1$은 $E = (\dot{g}(x_1) \doteq x_1)$의 $\forall x_1 E$이고 $\operatorname{FV}(E) = \{x_1\}$이다.
   1. $(\Gamma', \forall x_1\, \dot{g}(x_1) \doteq x_1)$ (공리)
   2. $(\Gamma', \dot{g}(\dot{g}(\mathfrak{a}_1)) \doteq \dot{g}(\mathfrak{a}_1))$ (1에 $\forall\mathrm{E}$, $t = \dot{g}(\mathfrak{a}_1)$)
   3. $(\Gamma', \dot{g}(\mathfrak{a}_1) \doteq \mathfrak{a}_1)$ (1에 $\forall\mathrm{E}$, $t = \mathfrak{a}_1$)
   4. $(\Gamma', \dot{g}(\dot{g}(\mathfrak{a}_1)) \doteq \mathfrak{a}_1)$ (3, 2에 $=\mathrm{E}$)

   둘째 줄은 $E(t/x_1)$에서 두 $x_1$이 모두 $t = \dot{g}(\mathfrak{a}_1)$로 바뀐 것이다. 넷째 줄의 $=\mathrm{E}$는 $t_1 = \dot{g}(\mathfrak{a}_1)$, $t_2 = \mathfrak{a}_1$, 논리식 $A = (\dot{g}(\dot{g}(\mathfrak{a}_1)) \doteq x_1)$($\operatorname{FV}(A) = \{x_1\}$)로 쓴 것이다. $A(t_1/x_1)$이 둘째 줄의 문장이고 $A(t_2/x_1)$이 결론의 문장이며, 맥락은 $\Gamma' \cup \Gamma' = \Gamma'$이다.
:::

:::exercise[함수 기호와 같음의 전칭 문장]
$\dot{g} = f^1_1$, $L = \{\dot{g}\}$로 두자.
$$
\vdash_L \forall x_1 \forall x_2 (x_1 \doteq x_2 \to \dot{g}(x_1) \doteq \dot{g}(x_2))
$$
임을, 판단의 목록을 적어 보여라.
:::

:::solution
$E = (x_1 \doteq x_2 \to \dot{g}(x_1) \doteq \dot{g}(x_2))$로 두면 증명할 문장은 $\forall x_1 \forall x_2 E$이다.

1. $(\emptyset, \dot{g}(\mathfrak{a}_1) \doteq \dot{g}(\mathfrak{a}_1))$ ($=\mathrm{I}$, $t = \dot{g}(\mathfrak{a}_1)$)
2. $(\{\mathfrak{a}_1 \doteq \mathfrak{a}_2\}, \mathfrak{a}_1 \doteq \mathfrak{a}_2)$ (공리)
3. $(\{\mathfrak{a}_1 \doteq \mathfrak{a}_2\}, \dot{g}(\mathfrak{a}_1) \doteq \dot{g}(\mathfrak{a}_2))$ (2, 1에 $=\mathrm{E}$)
4. $(\emptyset, (\mathfrak{a}_1 \doteq \mathfrak{a}_2 \to \dot{g}(\mathfrak{a}_1) \doteq \dot{g}(\mathfrak{a}_2)))$ (3에 ${\to}\mathrm{I}$)
5. $(\emptyset, \forall x_2 (\mathfrak{a}_1 \doteq x_2 \to \dot{g}(\mathfrak{a}_1) \doteq \dot{g}(x_2)))$ (4에 $\forall\mathrm{I}$, 고유 매개 상수 $\mathfrak{a}_2$)
6. $(\emptyset, \forall x_1 \forall x_2 E)$ (5에 $\forall\mathrm{I}$, 고유 매개 상수 $\mathfrak{a}_1$)

각 줄을 확인한다([[parameters-and-quantifier-rules|매개 상수와 양화사 규칙]], [[identity-rules|같음 규칙]], [[substitution-of-closed-terms|닫힌 항의 대입]]의 정의식).
- 셋째 줄: $=\mathrm{E}$를 $t_1 = \mathfrak{a}_1$, $t_2 = \mathfrak{a}_2$, $A = (\dot{g}(\mathfrak{a}_1) \doteq \dot{g}(x_1))$에 쓴다. $A(\mathfrak{a}_1/x_1)$은 첫째 줄의 문장이고 $A(\mathfrak{a}_2/x_1)$은 셋째 줄의 문장이다. 맥락은 $\{\mathfrak{a}_1 \doteq \mathfrak{a}_2\} \cup \emptyset$이다.
- 넷째 줄: ${\to}\mathrm{I}$는 맥락에서 $\mathfrak{a}_1 \doteq \mathfrak{a}_2$를 뺀다.
- 다섯째 줄: $A' = (\mathfrak{a}_1 \doteq x_2 \to \dot{g}(\mathfrak{a}_1) \doteq \dot{g}(x_2))$로 두면 $\operatorname{FV}(A') = \{x_2\}$이고 $A'(\mathfrak{a}_2/x_2)$가 넷째 줄의 문장이다. $\mathfrak{a}_2$는 맥락 $\emptyset$에도 $A'$에도 나오지 않는다.
- 여섯째 줄: $A'' = \forall x_2 E$로 두면 $\operatorname{FV}(A'') = \{x_1\}$이고, $x_2 \ne x_1$이므로 $A''(\mathfrak{a}_1/x_1) = \forall x_2\, E(\mathfrak{a}_1/x_1)$가 다섯째 줄의 문장이다. $\mathfrak{a}_1$은 $\emptyset$에도 $A''$에도 나오지 않는다.

$\forall\mathrm{I}$는 결론의 맨 앞에 양화사를 하나 붙이므로, 안쪽의 $\forall x_2$를 먼저(고유 매개 상수 $\mathfrak{a}_2$로) 도입하고 바깥의 $\forall x_1$을 나중에(고유 매개 상수 $\mathfrak{a}_1$로) 도입한다. 따라서 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (1)에 의해 이 문장은 $L$의 정리이다.
:::

:::exercise[존재 뒤의 전칭과 전칭 뒤의 존재]
$R = R^2_1$, $L = \{R\}$로 두자.

1. $\exists x_1 \forall x_2\, R(x_1, x_2) \vdash_L \forall x_2 \exists x_1\, R(x_1, x_2)$임을 보여라.
2. $\forall x_2 \exists x_1\, R(x_1, x_2) \nvdash_L \exists x_1 \forall x_2\, R(x_1, x_2)$임을 보여라.
:::

:::solution
[[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 번호를 쓴다. $A_0 = \exists x_1 \forall x_2\, R(x_1, x_2)$로 둔다.

1. (2)에 의해 $\{\forall x_2\, R(\mathfrak{a}_1, x_2)\} \vdash_L \forall x_2\, R(\mathfrak{a}_1, x_2)$이고, (7)의 (vi)의 둘째 문장을 닫힌 항 $\mathfrak{a}_2$에 쓰면 $\{\forall x_2\, R(\mathfrak{a}_1, x_2)\} \vdash_L R(\mathfrak{a}_1, \mathfrak{a}_2)$이다. $E_1 = R(x_1, \mathfrak{a}_2)$로 두면 $E_1(\mathfrak{a}_1/x_1) = R(\mathfrak{a}_1, \mathfrak{a}_2)$이므로 (7)의 (vii)의 첫 문장으로
   $$
   \{\forall x_2\, R(\mathfrak{a}_1, x_2)\} \vdash_L \exists x_1\, R(x_1, \mathfrak{a}_2)
   $$
   이다. 이제 (7)의 (vii)의 둘째 문장을 $\Gamma = \{A_0\}$, $\Delta = \emptyset$, $E = \forall x_2\, R(x_1, x_2)$, $C = \exists x_1\, R(x_1, \mathfrak{a}_2)$에 쓴다. $x_2 \ne x_1$이므로 $E(\mathfrak{a}_1/x_1) = \forall x_2\, R(\mathfrak{a}_1, x_2)$이고, 위 식이 $\Delta \cup \{E(\mathfrak{a}_1/x_1)\} \vdash_L C$이다. $\mathfrak{a}_1$은 $\emptyset$에도 $E$에도 $C$에도 나오지 않으므로 $\{A_0\} \vdash_L C$이다. 마지막으로 $E_2 = \exists x_1\, R(x_1, x_2)$로 두면 $\operatorname{FV}(E_2) = \{x_2\}$이고 $E_2(\mathfrak{a}_2/x_2) = C$이며, $\mathfrak{a}_2$는 $\{A_0\}$에도 $E_2$에도 나오지 않으므로 (7)의 (vi)의 첫 문장으로 $\{A_0\} \vdash_L \forall x_2 E_2$이다. $C$에는 $\mathfrak{a}_2$가 나오지만 $\exists\mathrm{E}$의 고유 매개 상수는 $\mathfrak{a}_1$이므로 걸리지 않는다.

2. 정의역이 $\{1, 2\}$이고 $R$을 $\{\langle 1, 1 \rangle, \langle 2, 2 \rangle\}$로, 매개 상수를 모두 $1$로 해석한 $L(\mathfrak{a})$-구조를 $\mathfrak{M}$이라 하자. [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (5)와 [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (ii), (v), (3)의 (i), (iii)으로 풀면, $\mathfrak{M} \models \forall x_2 \exists x_1\, R(x_1, x_2)$인 것은 모든 $b$에서 $\langle a, b \rangle \in R^{\mathfrak{M}}$인 $a$가 있다는 것이고 $a = b$가 그런 원소이므로 참이다. $\mathfrak{M} \models A_0$인 것은 어떤 $a$에서 모든 $b$가 $\langle a, b \rangle \in R^{\mathfrak{M}}$을 만족시킨다는 것인데, $a = 1$이면 $b = 2$에서, $a = 2$이면 $b = 1$에서 깨지므로 거짓이다. $\mathfrak{M}$은 $\{\forall x_2 \exists x_1\, R(x_1, x_2)\}$의 모형이고 $A_0$이 거짓이므로, [[soundness-of-first-order-natural-deduction|1차 논리의 건전성 정리]]의 (2)의 대우에 의해 도출되지 않는다.
:::

:::exercise[존재 양화사 제거의 조건 하나를 빼면]
$R = R^2_1$, $L = \{R\}$로 두자. 존재 양화사 제거의 고유 매개 상수 조건 가운데 "$\mathfrak{a}$가 $A$에 나오지 않는다"만 빼고 나머지는 그대로 둔 규칙을 $\exists\mathrm{E}'$이라 하자.

1. 판단 $(\{\exists x_1\, R(x_1, \mathfrak{a}_1)\}, \exists x_1\, R(x_1, \mathfrak{a}_1))$과 $(\{R(\mathfrak{a}_1, \mathfrak{a}_1)\}, \exists x_1\, R(x_1, x_1))$이 $\mathrm{Der}_L$의 원소임을 보이고, 두 판단에 $\exists\mathrm{E}'$을 고유 매개 상수 $\mathfrak{a}_1$로 쓰면 판단 $(\{\exists x_1\, R(x_1, \mathfrak{a}_1)\}, \exists x_1\, R(x_1, x_1))$이 나옴을 보여라. 이 걸음이 원래의 $\exists\mathrm{E}$가 아닌 까닭도 말하라.
2. $\{\exists x_1\, R(x_1, \mathfrak{a}_1)\} \not\models \exists x_1\, R(x_1, x_1)$임을 보이고, $\exists\mathrm{E}'$을 더한 체계에서는 [[soundness-of-first-order-natural-deduction|1차 논리의 건전성 정리]]의 (1)이 성립하지 않음을 설명하라.
:::

:::solution
1. 첫째 판단은 공리이다. 둘째 판단은 공리 $(\{R(\mathfrak{a}_1, \mathfrak{a}_1)\}, R(\mathfrak{a}_1, \mathfrak{a}_1))$에 $\exists\mathrm{I}$를 $A = R(x_1, x_1)$, $t = \mathfrak{a}_1$로 쓴 것이다($A(\mathfrak{a}_1/x_1) = R(\mathfrak{a}_1, \mathfrak{a}_1)$). [[identity-rules|같음 규칙]]의 (2)에 의해 둘 다 $\mathrm{Der}_L$의 원소이다.

   $\exists\mathrm{E}'$을 첫째 전제 $(\Gamma, \exists x_1 A)$, $A = R(x_1, \mathfrak{a}_1)$, 둘째 전제 $(\Delta, C)$, $\Delta = \{R(\mathfrak{a}_1, \mathfrak{a}_1)\}$, $C = \exists x_1\, R(x_1, x_1)$에 쓴다. [[substitution-of-closed-terms|닫힌 항의 대입]]의 정의식에 의해 $A(\mathfrak{a}_1/x_1) = R(\mathfrak{a}_1, \mathfrak{a}_1)$이므로 버리는 가정을 빼면 $\Delta - \{A(\mathfrak{a}_1/x_1)\} = \emptyset$이다. $\mathfrak{a}_1$은 $C$에도 $\emptyset$에도 나오지 않으므로 남은 조건이 성립하고, 결론은 $(\Gamma \cup \emptyset, C) = (\{\exists x_1\, R(x_1, \mathfrak{a}_1)\}, \exists x_1\, R(x_1, x_1))$이다. 원래의 $\exists\mathrm{E}$에서는 $\mathfrak{a}_1$이 $A = R(x_1, \mathfrak{a}_1)$에 나오므로 조건이 깨진다.

2. 정의역이 $\{1, 2\}$이고 $R$을 $\{\langle 2, 1 \rangle\}$로, 매개 상수를 모두 $1$로 해석한 $L(\mathfrak{a})$-구조를 $\mathfrak{M}$이라 하자. [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (5)의 (iii)과 [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (ii)로 풀면, $\mathfrak{M} \models \exists x_1\, R(x_1, \mathfrak{a}_1)$인 것은 $\langle a, 1 \rangle \in R^{\mathfrak{M}}$인 $a$가 있을 때이고 $a = 2$가 그런 원소이므로 참이다. $\mathfrak{M} \models \exists x_1\, R(x_1, x_1)$인 것은 $\langle a, a \rangle \in R^{\mathfrak{M}}$인 $a$가 있을 때인데 그런 $a$는 없으므로 거짓이다. [[validity-and-entailment-first-order|타당, 만족가능, 논리적 귀결 (1차 논리)]]의 (3)의 (i)에 의해 $\{\exists x_1\, R(x_1, \mathfrak{a}_1)\} \not\models \exists x_1\, R(x_1, x_1)$이다.

   1의 두 전제는 원래의 도출되는 판단이므로 건전성 정리의 (1)에 의해 맥락의 귀결이지만, $\exists\mathrm{E}'$으로 얻은 결론은 귀결이 아니다. 그래서 $\exists\mathrm{E}'$을 더해 닫힘을 만들면 그 안에 맥락의 귀결이 아닌 판단이 생기고, (1)의 결론이 깨진다. 조건 "$\mathfrak{a}$가 $A$에 나오지 않는다"가 빠지면 "이름이 $\mathfrak{a}_1$인 증인"에 $\mathfrak{a}_1$ 자신의 성질을 겹쳐 붙이게 된다.
:::

:::exercise[서로 다른 매개 상수와 원소가 둘 이하라는 문장]
$L = \emptyset$으로 두고 $\Gamma = \{\neg\, \mathfrak{a}_i \doteq \mathfrak{a}_j : i, j \in \mathbb{N},\ i < j\}$라 하자. 또
$$
\begin{aligned}
C_3 = \forall x_1 \forall x_2 \forall x_3 \bigl(&(x_1 \doteq x_2 \lor x_1 \doteq x_3) \\
&\lor x_2 \doteq x_3\bigr)
\end{aligned}
$$
로 둔다.

1. $\Gamma$가 무모순인 집합임을 보여라.
2. $\Gamma \cup \{C_3\}$이 모순인 집합임을 도출로 보여라.
:::

:::solution
1. 정의역이 $\mathbb{N}$이고 매개 상수 $\mathfrak{a}_n$을 $n$으로 해석한 $\emptyset(\mathfrak{a})$-구조를 $\mathfrak{M}$이라 하자([[first-order-language|1차 언어]]의 (4)에 의해 $\emptyset(\mathfrak{a})$는 매개 상수 전체의 집합이다). $i < j$이면 $\mathfrak{a}_i^{\mathfrak{M}} = i \ne j = \mathfrak{a}_j^{\mathfrak{M}}$이므로 [[satisfaction-in-a-structure|항의 값과 만족]]의 (2)의 (ii)와 [[satisfaction-depends-on-free-variables|만족은 자유변수의 값으로 정해진다]]의 (4)의 (ii)에 의해 $\mathfrak{M} \models \neg\, \mathfrak{a}_i \doteq \mathfrak{a}_j$이다. 그래서 $\mathfrak{M}$은 $\Gamma$의 모형이고, [[satisfiable-implies-consistent|만족가능하면 무모순이다]]의 (1)에 의해 $\Gamma$는 무모순이다.

2. $E = ((x_1 \doteq x_2 \lor x_1 \doteq x_3) \lor x_2 \doteq x_3)$로 두면 $C_3 = \forall x_1 \forall x_2 \forall x_3 E$이다. [[derivability-first-order|1차 논리의 도출 가능과 무모순]]의 (2)와 (7)의 (vi)의 둘째 문장을 세 번 쓴다. $x_1$, $x_2$, $x_3$이 서로 다르므로 [[substitution-of-closed-terms|닫힌 항의 대입]]의 정의식에 의해 $(\forall x_2 \forall x_3 E)(\mathfrak{a}_1/x_1) = \forall x_2 \forall x_3\, E(\mathfrak{a}_1/x_1)$이고 나머지도 같아서
   $$
   \begin{aligned}
   &\{C_3\} \vdash_L D, \\
   &D = \bigl((\mathfrak{a}_1 \doteq \mathfrak{a}_2 \lor \mathfrak{a}_1 \doteq \mathfrak{a}_3) \\
   &\qquad \lor \mathfrak{a}_2 \doteq \mathfrak{a}_3\bigr)
   \end{aligned}
   $$
   이다. 이제 $\Gamma' = \Gamma \cup \{C_3\}$에서 $\bot$을 얻는다. (2)에 의해 $\Gamma' \cup \{\mathfrak{a}_1 \doteq \mathfrak{a}_2\} \vdash_L \mathfrak{a}_1 \doteq \mathfrak{a}_2$이고, $\neg\, \mathfrak{a}_1 \doteq \mathfrak{a}_2 \in \Gamma$이므로 같은 (2)에 의해 $\Gamma' \vdash_L \neg\, \mathfrak{a}_1 \doteq \mathfrak{a}_2$이다. (7)의 (iv)의 둘째 문장으로 $\Gamma' \cup \{\mathfrak{a}_1 \doteq \mathfrak{a}_2\} \vdash_L \bot$이다. 같은 방법으로 $\Gamma' \cup \{\mathfrak{a}_1 \doteq \mathfrak{a}_3\} \vdash_L \bot$이고 $\Gamma' \cup \{\mathfrak{a}_2 \doteq \mathfrak{a}_3\} \vdash_L \bot$이다. (7)의 (ii)의 둘째 문장으로 앞의 둘에서 $\Gamma' \cup \{(\mathfrak{a}_1 \doteq \mathfrak{a}_2 \lor \mathfrak{a}_1 \doteq \mathfrak{a}_3)\} \vdash_L \bot$을 얻고, 다시 셋째와 합쳐 $\{D\}$에서 $\Gamma' \cup \{D\} \vdash_L \bot$을 얻는다. (3)에 의해 $\Gamma' \vdash_L D$이므로 (4)에 의해 $\Gamma' \vdash_L \bot$이다.

   1의 $\mathfrak{M}$에서 $C_3$은 거짓이다. 정의역에 서로 다른 원소 $1, 2, 3$이 있기 때문이다. 그래서 2는 [[soundness-of-first-order-natural-deduction|1차 논리의 건전성 정리]]와도 맞는다. $C_3$은 정의역의 원소가 둘 이하라는 것을 말하고, $\Gamma$는 서로 다른 이름이 붙은 원소가 무한히 많다는 것을 말한다.
:::

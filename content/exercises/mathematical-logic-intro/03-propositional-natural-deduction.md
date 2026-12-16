---
written_by: Claude
status: reviewed
sources:
  - ref: open-logic-project-text
    loc: "Examples of Derivation 절, content/first-order-logic/natural-deduction/proving-things.tex:267–302 — 문제 '조건문의 앞부분에 논리곱 넣기', '세 조건문의 집합'과 같은 종류(출처는 짧은 판단의 도출을 연습문제로 낸다. 그 가운데 ¬A ∨ ¬B ⊢ ¬(A ∧ B) 와 (A → B) ⊢ ¬A ∨ B 가 이 파일의 문제들처럼 부정과 논리곱·조건문을 함께 다룬다)"
added: 2026-12-16
---

:::exercise[조건문의 앞부분에 논리곱 넣기]
판단 $(\{(p_1 \to p_2)\}, ((p_3 \land p_1) \to (p_2 \land p_3)))$의 도출을 적고, 줄마다 어느 규칙을 썼는지 밝혀라.
:::

:::solution
[[natural-deduction-propositional|명제 논리의 자연연역]]의 규칙으로 다음 일곱 줄을 적는다. $\Gamma_1 = \{(p_3 \land p_1)\}$, $\Gamma_2 = \{(p_1 \to p_2)\}$라 하자.

1. $(\Gamma_1, (p_3 \land p_1))$ — 공리
2. $(\Gamma_1, p_1)$ — 1에 $\land\mathrm{E}$
3. $(\Gamma_2, (p_1 \to p_2))$ — 공리
4. $(\Gamma_2 \cup \Gamma_1, p_2)$ — 3과 2에 ${\to}\mathrm{E}$
5. $(\Gamma_1, p_3)$ — 1에 $\land\mathrm{E}$
6. $(\Gamma_2 \cup \Gamma_1, (p_2 \land p_3))$ — 4와 5에 $\land\mathrm{I}$
7. $(\Gamma_2, ((p_3 \land p_1) \to (p_2 \land p_3)))$ — 6에 ${\to}\mathrm{I}$, 버리는 가정 $(p_3 \land p_1)$

6에서 $\land\mathrm{I}$의 결론의 맥락은 $(\Gamma_2 \cup \Gamma_1) \cup \Gamma_1 = \Gamma_2 \cup \Gamma_1$이다. 7에서 결론의 맥락은 $(\Gamma_2 \cup \Gamma_1) - \{(p_3 \land p_1)\}$이다. 기호열 $(p_3 \land p_1)$의 첫째 기호는 $\land$이고 $(p_1 \to p_2)$의 첫째 기호는 $\to$여서 [[string-of-symbols|기호열]]의 (1)에 의해 두 논리식은 다르므로, 이 맥락은 $\Gamma_2$이다. 각 줄이 공리이거나 앞 줄을 전제로 하는 $R_{\mathrm{ND}}$의 규칙의 결론이므로 이 목록은 도출이고, 같은 항목의 (5)에 의해 이 판단은 $\mathrm{Der}$의 원소이다.
:::

:::exercise[부정된 논리곱과 한쪽 성분]
판단 $(\{\neg (p_1 \land p_2), p_1\}, \neg p_2)$의 도출을 적어라.
:::

:::solution
[[natural-deduction-propositional|명제 논리의 자연연역]]의 규칙으로 다음 여섯 줄을 적는다.

1. $(\{p_1\}, p_1)$ — 공리
2. $(\{p_2\}, p_2)$ — 공리
3. $(\{p_1, p_2\}, (p_1 \land p_2))$ — 1과 2에 $\land\mathrm{I}$
4. $(\{\neg (p_1 \land p_2)\}, \neg (p_1 \land p_2))$ — 공리
5. $(\{\neg (p_1 \land p_2), p_1, p_2\}, \bot)$ — 4와 3에 $\neg\mathrm{E}$
6. $(\{\neg (p_1 \land p_2), p_1\}, \neg p_2)$ — 5에 $\neg\mathrm{I}$, 버리는 가정 $p_2$

6의 맥락은 $\{\neg (p_1 \land p_2), p_1, p_2\} - \{p_2\}$이다. $p_2$는 $p_1$과 다르고($(1, 2) \ne (1, 1)$), 첫째 기호가 $\neg$인 $\neg (p_1 \land p_2)$와도 다르므로([[string-of-symbols|기호열]]의 (1)) 이 맥락은 $\{\neg (p_1 \land p_2), p_1\}$이다. 같은 항목의 (5)에 의해 이 판단은 $\mathrm{Der}$의 원소이다.
:::

:::exercise[논리곱을 논리합 위로 나누기]
모든 논리식 $A$, $B$, $C$에서
$$
\begin{gathered}
(A \land (B \lor C)) \\
\vdash ((A \land B) \lor (A \land C))
\end{gathered}
$$
임을 보여라.
:::

:::solution
아래에서 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 번호를 쓴다. $\Gamma = \{(A \land (B \lor C))\}$, $D = ((A \land B) \lor (A \land C))$라 하자.

(1)에 의해 $\Gamma \vdash (A \land (B \lor C))$이고, (6)의 (i)의 둘째 문장에 의해 $\Gamma \vdash A$, $\Gamma \vdash (B \lor C)$이다.

$\Gamma \subseteq \Gamma \cup \{B\}$이므로 (2)에 의해 $\Gamma \cup \{B\} \vdash A$이고, (1)에 의해 $\Gamma \cup \{B\} \vdash B$이다. (6)의 (i)의 첫 문장에 의해 $\Gamma \cup \{B\} \vdash (A \land B)$이고, (6)의 (ii)의 첫 문장에 의해 $\Gamma \cup \{B\} \vdash D$이다. 같은 방법으로 $\Gamma \cup \{C\} \vdash (A \land C)$이고 $\Gamma \cup \{C\} \vdash D$이다.

이제 (6)의 (ii)의 둘째 문장을 $\Gamma \vdash (B \lor C)$, $\Gamma \cup \{B\} \vdash D$, $\Gamma \cup \{C\} \vdash D$에 쓰면 $\Gamma \cup \Gamma \cup \Gamma = \Gamma$이므로 $\Gamma \vdash D$이다.

[[soundness-of-propositional-natural-deduction|자연연역의 건전성]]의 (2)에 의해 $\{(A \land (B \lor C))\} \models D$이다. $A, B, C$가 $p_1, p_2, p_3$이면 이것은 앞 단원 연습문제에서 진리표로 본 동치의 한 방향이다.
:::

:::exercise[세 조건문의 집합]
$\Gamma = \{(p_1 \to p_2), (p_2 \to p_3), (p_3 \to \neg p_1)\}$이라 하자.

1. $\Gamma \vdash \neg p_1$임을 보여라.
2. $\Gamma$가 무모순인 집합임을 보여라.
3. $\Gamma \nvdash p_2$이고 $\Gamma \nvdash \neg p_2$임을 보여라.
:::

:::solution
아래에서 "구조 (k)"는 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (k)이다.

1. $\Delta = \Gamma \cup \{p_1\}$이라 하자. [[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]의 (3)의 (i)에 의해 $p_1, (p_1 \to p_2) \vdash p_2$이고, $\{p_1, (p_1 \to p_2)\} \subseteq \Delta$이므로 구조 (2)에 의해 $\Delta \vdash p_2$이다. 구조 (1)에 의해 $\Delta \vdash (p_2 \to p_3)$이므로 구조 (6)의 (iii)의 둘째 문장에 의해 $\Delta \vdash p_3$이고, 같은 방법으로 $\Delta \vdash \neg p_1$이다. 구조 (1)에 의해 $\Delta \vdash p_1$이다. [[consistency-and-derivability|무모순과 도출 가능성의 관계]]의 (1)에 의해 $\Delta$는 모순인 집합이고, 같은 항목의 (4)에 의해 $\Gamma \vdash \neg p_1$이다.

2. [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4)에 의해 모든 명제 변수에서 값이 $F$인 할당 $v$가 있다. 같은 항목의 (2)의 (ii)에 의해 $v \not\models p_1$, $v \not\models p_2$, $v \not\models p_3$이므로 (2)의 (vi)에 의해 $v$는 $\Gamma$의 세 원소를 모두 만족한다. $\Gamma$는 만족가능하므로 [[satisfiable-implies-consistent-propositional|만족가능하면 무모순]]의 (1)에 의해 무모순이다.

3. 2의 $v$는 (2)의 (iii)에 의해 $\neg p_2$도 만족하므로 $\Gamma \cup \{\neg p_2\}$는 만족가능하고, 만족가능하면 무모순의 (3)에 의해 $\Gamma \nvdash p_2$이다. 진릿값 할당의 (4)로 $p_1$에서 $F$, $p_2$와 $p_3$에서 $T$인 할당 $w$를 잡으면, (2)의 (vi)에 의해 $w \models (p_1 \to p_2)$, $w \models (p_2 \to p_3)$이고, $w \models \neg p_1$이므로 $w \models (p_3 \to \neg p_1)$이다. $w \models p_2$이므로 $\Gamma \cup \{p_2\}$는 만족가능하고, 같은 (3)에 의해 $\Gamma \nvdash \neg p_2$이다.
:::

:::exercise[두 가정 집합의 교집합]
1. $\Gamma \vdash A$이고 $\Delta \vdash A$이지만 $\Gamma \cap \Delta \nvdash A$인 $\Gamma$, $\Delta$, $A$의 예를 들어라.
2. 그래도 $\{C\} \vdash A$이고 $\{D\} \vdash A$이면 $\{(C \lor D)\} \vdash A$임을 보여라.
:::

:::solution
아래에서 "구조 (k)"는 [[structural-properties-of-derivability|도출 가능성의 구조적 성질]]의 (k)이다.

1. $\Gamma = \{p_1\}$, $\Delta = \{(p_1 \land p_2)\}$, $A = p_1$이라 하자. 구조 (1)에 의해 $\Gamma \vdash p_1$이고, 구조 (1)과 (6)의 (i)에 의해 $\Delta \vdash p_1$이다. 기호열 $(p_1 \land p_2)$의 첫째 기호는 $\land$이고 $p_1$의 첫째 기호는 $p_1$이므로 [[string-of-symbols|기호열]]의 (1)에 의해 두 논리식은 다르고, $\Gamma \cap \Delta = \emptyset$이다.

   [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4)로 모든 값이 $F$인 할당을 잡으면 같은 항목의 (2)의 (ii)에 의해 그것은 $p_1$을 만족하지 않으므로 $p_1$은 항진식이 아니다. [[soundness-of-propositional-natural-deduction|자연연역의 건전성]]의 (3)의 대우에 의해 $\nvdash p_1$, 곧 $\emptyset \nvdash p_1$이다.

2. 구조 (1)에 의해 $\{(C \lor D)\} \vdash (C \lor D)$이다. $\{C\} = \emptyset \cup \{C\}$, $\{D\} = \emptyset \cup \{D\}$이므로 구조 (6)의 (ii)의 둘째 문장을 $\Gamma = \{(C \lor D)\}$, $\Delta = \Theta = \emptyset$에 쓰면 $\{(C \lor D)\} \vdash A$이다. 1의 예에서는 $\{(p_1 \lor (p_1 \land p_2))\} \vdash p_1$이다.
:::

:::exercise[건전하지 않은 규칙을 하나 더하면]
$R_{\mathrm{ND}}$에 "모든 유한 부분집합 $\Gamma$와 논리식 $A$, $B$에서 $(\Gamma, (A \lor B))$에서 $(\Gamma, A)$"라는 꼴의 규칙을 모두 더한 집합을 $R'$, $\mathrm{Der}' = \operatorname{Clo}_{R'}(\mathrm{Ax})$라 하자.

1. $\mathrm{Der} \subseteq \mathrm{Der}'$임을 보여라.
2. $(\emptyset, p_1) \in \mathrm{Der}'$임을 보이고, $\mathrm{Der}'$에 대해서는 [[soundness-of-propositional-natural-deduction|자연연역의 건전성]]의 (1)과 같은 진술이 성립하지 않음을 보여라.
:::

:::solution
1. $R_{\mathrm{ND}} \subseteq R'$이므로 [[closure-under-operations|규칙에 대해 닫힌 가장 작은 부분집합]]의 (6)의 둘째 문장에 의해 $\mathrm{Der} = \operatorname{Clo}_{R_{\mathrm{ND}}}(\mathrm{Ax}) \subseteq \operatorname{Clo}_{R'}(\mathrm{Ax}) = \mathrm{Der}'$이다.

2. [[basic-derivations-propositional|명제 논리에서 자주 쓰는 도출]]의 (5)에 의해 $\vdash (p_1 \lor \neg p_1)$이고, [[derivability-and-consistency|도출 가능성, 정리, 무모순]]의 (2)에 의해 $(\emptyset, (p_1 \lor \neg p_1)) \in \mathrm{Der}$이다. 1에 의해 이것은 $\mathrm{Der}'$의 원소이다. 새 규칙 $(\langle (\emptyset, (p_1 \lor \neg p_1)) \rangle, (\emptyset, p_1))$은 $R'$의 원소이고, 닫힘의 (2)에 의해 $\mathrm{Der}'$은 $R'$에 대해 닫혀 있으므로 $(\emptyset, p_1) \in \mathrm{Der}'$이다.

   한편 [[truth-assignment|진릿값 할당과 논리식의 진릿값]]의 (4)로 모든 값이 $F$인 할당을 잡으면 그것은 $p_1$을 만족하지 않는다. 진릿값 할당의 (3)에 의해 그것은 $\emptyset$을 만족하므로 [[semantic-entailment|논리적 귀결]]의 (1)에 의해 $\emptyset \not\models p_1$이다. 그래서 "$(\Gamma_0, A) \in \mathrm{Der}'$이면 $\Gamma_0 \models A$"는 $(\emptyset, p_1)$에서 거짓이다. 건전성의 증명은 $\mathrm{Der}$에 대한 귀납으로 규칙마다 "전제가 귀결이면 결론도 귀결"을 확인하는데, 새 규칙은 이것을 지키지 않는다. $\emptyset \models (p_1 \lor \neg p_1)$이지만 $\emptyset \not\models p_1$이다.
:::

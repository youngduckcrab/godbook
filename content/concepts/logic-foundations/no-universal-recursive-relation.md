---
title: 보편 재귀 관계는 없다
title_en: There Is No Universal Recursive Relation
aliases: [보편 재귀 관계, 보편 계산 가능 관계, universal recursive relation, universal computable relation, no universal computable relation]
kind: theorem
field: logic-foundations
msc: ["03D20", "03D25"]
level: undergrad
summary: "2자리 재귀 관계 R 마다, 어떤 수 e 로도 {y : R(e, y)} 꼴로 쓸 수 없는 결정가능 집합이 있다. {y : R(y, y) 가 아니다} 가 그런 집합이고, y = e 에서 R(e, ·) 와 어긋난다. 그래서 모든 결정가능 집합을 R(e, ·) 로 늘어놓는 2자리 재귀 관계는 없다."
requires: [decidable-set-and-relation, partial-recursive-function, primitive-recursive-function, primitive-recursive-relation, universal-partial-recursive-function]
proof: full
sources:
  - ref: open-logic-project-text
    loc: "Theories and Computability 장, Consistent Extensions of Q are Undecidable 절, Lemma, content/incompleteness/theories-computability/extensions-of-q-not-decidable.tex:24–37"
    checked: original
    note: "출처는 이항 계산 가능 관계 R(x, y) 가운데, 모든 일항 계산 가능 관계 S(y) 에 대해 어떤 k 가 있어 모든 y 에서 S(y) 와 R(k, y) 가 같아지는 것을 universal computable relation 이라 하고 그런 것이 없다고 진술한다. 증명은 S(y) 를 ¬R(y, y) 로 두고 y = k 에서 모순을 얻는다. 출처는 'Since S(y) is computable'(33행)이라고만 적는다. 이 항목은 이것을 재귀 관계의 여집합과 대입으로 보이고, 어긋나는 자리 y = e 를 진술 (1)에 두었다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자의 확인(참인 산술의 따름정리에 증명이 없다는 출처 주장을 원문 대조, 모순인 Γ 의 경우)"
updated: 2026-12-17
---

:::statement
$k$자리 관계, $R(\vec{x})$는 [[primitive-recursive-relation|원시 재귀 관계]]의 것이고, 재귀 관계와 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이다. $R$이 $2$자리 관계이고 $e \in \mathbb{Z}_{\ge 0}$일 때 $R(e, y)$인 $y$ 전체의 집합을 $R_e = \{y : R(e, y)\}$로 쓴다.

**보편 재귀 관계.** $2$자리 재귀 관계 $R$이 다음 성질을 가질 때 $R$을 **보편 재귀 관계**(universal recursive relation)라 한다: 모든 결정가능 집합 $S$에 대해 $S = R_e$인 수 $e$가 있다.

다음이 성립한다.

1. (대각 집합) $R$이 $2$자리 재귀 관계이면 $S_R = \{y : R(y, y) \text{가 아니다}\}$는 결정가능 집합이고, 모든 수 $e$에서 $e \in S_R$인 것은 정확히 $e \notin R_e$일 때이다. 따라서 모든 $e$에서 $S_R \ne R_e$이다.
2. (없다) 보편 재귀 관계는 없다. 곧 모든 $2$자리 재귀 관계 $R$에 대해 어떤 $e$로도 $R_e$로 쓸 수 없는 결정가능 집합이 있다.
:::

:::english
For a binary relation $R$ write $R_e = \{y : R(e, y)\}$. A binary recursive relation $R$ is **universal** if every decidable set equals $R_e$ for some $e$.

1. If $R$ is a binary recursive relation, then $S_R = \{y : \text{not } R(y, y)\}$ is a decidable set, and $e \in S_R$ iff $e \notin R_e$ for every $e$; hence $S_R \ne R_e$ for all $e$.
2. There is no universal recursive relation.
:::

:::idea
$R_0, R_1, R_2, \dots$를 표의 줄로 늘어놓고, $y$번째 자리에서 $y$번째 줄과 반대로 정한 집합을 만듭니다. 이 집합은 $e$번째 줄과 $e$번째 자리에서 다르므로 어느 줄에도 없습니다. $R$이 재귀 관계이면 "반대로 정하기"도 재귀 관계로 할 수 있으므로, 이 집합은 결정가능 집합인데 표에 없습니다.
:::

:::proof
**(1)** $\langle y \rangle$에서 $\langle y, y \rangle$을 내는 것은 $1$자리 함수 $\operatorname{Proj}^1_1$을 두 번 넣는 것이다. $\operatorname{Proj}^1_1$은 원시 재귀 함수이므로 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 정의에 의해 재귀 함수이고, [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (3)에 의해 $R(y, y)$인 $\langle y \rangle$ 전체는 $1$자리 재귀 관계이다. 같은 항목의 (2)에 의해 그 여집합, 곧 $R(y, y)$가 아닌 $\langle y \rangle$ 전체도 재귀 관계이고, (7)에 의해 $S_R$은 결정가능 집합이다.

수 $e$에서, $e \in S_R$인 것은 정확히 $R(e, e)$가 아닐 때이고, 이것은 $R_e$의 정의에 의해 정확히 $e \notin R_e$일 때이다. 그래서 $e$는 $S_R$과 $R_e$ 가운데 정확히 하나에 들고, $S_R \ne R_e$이다.

**(2)** $R$이 보편 재귀 관계라 하자. (1)의 $S_R$은 결정가능 집합이므로 $S_R = R_e$인 $e$가 있다. 이것은 (1)의 $S_R \ne R_e$와 어긋난다.
:::

:::example[y < x 로 정한 관계]
$R(x, y)$를 "$y < x$"로 두면 $R$은 원시 재귀 관계이므로([[primitive-recursive-relation|원시 재귀 관계]]의 (1)과 (3)) 재귀 관계이다. $R_e = \{0, 1, \dots, e - 1\}$이고($e = 0$이면 $\emptyset$), $y < y$인 $y$는 없으므로 $S_R = \mathbb{Z}_{\ge 0}$이다. 수 $e$에서 $e \in S_R$이고 $e \notin R_e$이므로 $S_R$은 어떤 $R_e$와도 $e$에서 다르다. 결정가능 집합 $\mathbb{Z}_{\ge 0}$은 이 $R$의 어떤 줄로도 나타나지 않는다.
:::

:::counterexample[보편 부분 재귀 함수로 만든 관계]
[[universal-partial-recursive-function|보편 부분 재귀 함수]]의 $\operatorname{Univ}_1$로, $\operatorname{Univ}_1$이 $\langle e, y \rangle$에서 정의되고 그 값이 $1$인 $\langle e, y \rangle$ 전체를 $U$라 하자. 결정가능 집합 $S$의 특성함수 $\chi_S$는 재귀 함수, 곧 전역인 부분 재귀 함수이므로 같은 항목의 (2)에 의해 모든 $y$에서 $\chi_S(y) = \operatorname{Univ}_1(e, y)$인 $e$가 있고, 그 $e$에서 $S = U_e$이다. 그래서 $U$는 보편 재귀 관계의 성질 가운데 "모든 결정가능 집합이 어떤 $U_e$이다"를 갖는다. (2)에 의해 $U$는 재귀 관계가 아니다. 정리의 가정 "$R$은 재귀 관계이다"를 빼면 결론도 없다.
:::

:::check[R 이 공집합인 2자리 관계이면 S_R 은 무엇인가?]
모든 $y$에서 $R(y, y)$가 아니므로 $S_R = \mathbb{Z}_{\ge 0}$이다. 모든 $e$에서 $R_e = \emptyset$이므로 $S_R \ne R_e$이다.
:::

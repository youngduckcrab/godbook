---
title: 가해성의 카르탕 판정법
title_en: Cartan's Criterion for Solvability
aliases: [카르탕의 가해성 판정법, 킬링 형식과 가해 리 대수, Cartan's criterion for solvability, Cartan criterion of solvability]
kind: theorem
field: lie-groups
msc: ["17B30", "17B20"]
level: undergrad
summary: 유한차원 복소 리 대수 L 이 가해인 것은 정확히 [L, L] 이 킬링 형식에 관하여 L 전체와 직교할 때이다. 그 결과로 킬링 형식이 영인 리 대수는 가해이고, 킬링 형식에 관한 L 의 직교여공간은 가해 아이디얼이다.
requires: [dimension-over-a-field, lie-algebra, representation-of-a-lie-algebra, ideals-and-centralizers-in-a-lie-algebra, solvable-lie-algebra, nilpotent-lie-algebra, engel-theorem, radical-of-a-lie-algebra, invariant-forms-and-the-killing-form, trace-lemma-for-solvability]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "16절 Semisimple and reductive Lie algebras, the Cartan criteria, 16.3 The Killing form and the Cartan criteria, Theorem 16.18, p.85; 17절 Proofs of the Cartan criteria, properties of semisimple Lie algebras, 17.1 Proof of the Cartan solvability criterion, p.86–87"
    checked: original
    note: "출처 Theorem 16.18 이 (1)이고 표수가 0 인 체에서 말한다. 출처는 보조정리를 중심으로 나눈 몫 리 대수의 표현에 쓰고, 이 항목은 같은 것을 딸림 표현의 상으로 쓴다."
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 1, 1.2 Matrix Lie algebras and derivations, Exercise 1.2.4, p.9; 1.5 Lie's Theorem, Example 1.5.6, p.32"
    checked: original
    note: "출처가 (1)에서 가해이면 직교한다는 방향을 리 정리로 보인다. 거꾸로의 방향은 진술만 적고 증명은 다른 책을 가리킨다. 예 '가환이 아닌 $2$차원 리 대수' 의 리 대수는 Exercise 1.2.4 에 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L$이 $\mathbb{C}$ 위의 [[dimension-over-a-field|유한차원]] [[lie-algebra|리 대수]]라 하자. 아이디얼과 가환은 그 항목의 것이고, $[L, L]$은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], 가해는 [[solvable-lie-algebra|가해 리 대수]], 멱영은 [[nilpotent-lie-algebra|멱영 리 대수]], 근기 $\operatorname{Rad} L$은 [[radical-of-a-lie-algebra|리 대수의 근기와 반단순 리 대수]], 킬링 형식 $\operatorname{Kil}_L$과 직교여공간은 [[invariant-forms-and-the-killing-form|불변 형식과 킬링 형식]]의 것이다. $L^\perp$는 $\operatorname{Kil}_L$에 관한 $L$ 자신의 직교여공간이다.

1. (카르탕 판정법) $L$이 가해인 것은 정확히 모든 $x \in [L, L]$과 $y \in L$에서
   $$
   \operatorname{Kil}_L(x, y) = 0
   $$
   일 때이다. 곧 $[L, L] \subseteq L^\perp$일 때이다.
2. (따름)
   - (i) $\operatorname{Kil}_L$의 모든 값이 $0$이면 $L$은 가해이다.
   - (ii) $I$가 $L$의 아이디얼이고 모든 $x, y \in I$에서 $\operatorname{Kil}_L(x, y) = 0$이면 $I$는 가해이다.
   - (iii) $L^\perp$는 $L$의 가해 아이디얼이다. 따라서 $L^\perp \subseteq \operatorname{Rad} L$이다.
3. (멱영인 경우) $L$이 멱영 리 대수이면 $\operatorname{Kil}_L$의 모든 값이 $0$이다.
:::

:::english
Let $L$ be a finite-dimensional Lie algebra over $\mathbb{C}$, and let $L^\perp$ be the orthogonal complement of $L$ with respect to $\operatorname{Kil}_L$.

1. (Cartan's criterion) $L$ is solvable if and only if $\operatorname{Kil}_L(x, y) = 0$ for all $x \in [L, L]$ and $y \in L$, that is, if and only if $[L, L] \subseteq L^\perp$.
2. (Consequences)
   - (i) If $\operatorname{Kil}_L$ is identically $0$, then $L$ is solvable.
   - (ii) If $I$ is an ideal of $L$ and $\operatorname{Kil}_L(x, y) = 0$ for all $x, y \in I$, then $I$ is solvable.
   - (iii) $L^\perp$ is a solvable ideal of $L$. Hence $L^\perp \subseteq \operatorname{Rad} L$.
3. (Nilpotent case) If $L$ is a nilpotent Lie algebra, then $\operatorname{Kil}_L$ is identically $0$.
:::

## 직관

앞의 보조정리는 선형사상으로 된 리 대수를 다룹니다. 추상적인 리 대수 $L$은 딸림 표현을 거쳐 선형사상의 리 대수로 바꿀 수 있습니다. 이때 잃는 것은 중심뿐이고, 중심은 가해인지 아닌지에 영향을 주지 않습니다. 그래서 $L$의 가해성을 킬링 형식 하나로 읽을 수 있습니다.

기저를 고르고 괄호의 표를 알면 킬링 형식은 행렬 하나로 계산됩니다. 그 행렬에서 $[L, L]$에 해당하는 부분이 모두 $0$인지 보는 것으로 판정이 끝납니다.

(2)의 (iii)은 킬링 형식의 "보이지 않는 부분"이 어디에 있는지 알려 줍니다. 모든 원소와 직교하는 원소는 근기 안에 있습니다. 거꾸로 근기의 원소가 모두 $L^\perp$에 있는 것은 아닙니다.

## 증명

:::idea
(1)은 [[trace-lemma-for-solvability|대각합으로 보는 가해성의 보조정리]]를 딸림 표현에 쓴 것이다. (2)는 아이디얼의 킬링 형식이 제한과 같다는 것으로 (1)에서 얻는다.
:::

:::hint
$L$이 가해인 것과 $\operatorname{Ran} \operatorname{ad}$가 가해인 것은 같다.
:::

:::proof
**1의 증명.** $L$은 유한차원이므로 $\operatorname{ad}$는 $L$의 $L$ 위의 표현이고([[representation-of-a-lie-algebra|리 대수의 표현]]의 (2)의 (iv)) 그 대각합 형식이 $\operatorname{Kil}_L$이다. 보조정리의 (2)를 $\sigma = \operatorname{ad}$, $J = L$에 쓰면, $\operatorname{Ran} \operatorname{ad}$가 가해인 것은 정확히 모든 $x \in [L, L]$, $y \in L$에서 $\operatorname{Kil}_L(x, y) = 0$일 때이다. [[solvable-lie-algebra|가해 리 대수]]의 (4)의 (iii)에 의해 $\operatorname{Ran} \operatorname{ad}$가 가해인 것은 정확히 $L$이 가해일 때이다.

**2의 증명.** (i)은 (1)의 조건이 성립하는 경우이다. (ii) [[invariant-forms-and-the-killing-form|불변 형식과 킬링 형식]]의 (4)에 의해 $x, y \in I$이면 $\operatorname{Kil}_I(x, y) = \operatorname{Kil}_L(x, y) = 0$이다. $I$는 유한차원 리 대수이므로 (i)에 의해 가해이다. (iii) 같은 항목의 (3)에 의해 $L^\perp$는 아이디얼이고, $x, y \in L^\perp$이면 $\operatorname{Kil}_L(x, y) = 0$이므로 (ii)에 의해 가해이다. 근기는 모든 가해 아이디얼을 포함한다.

**3의 증명.** [[nilpotent-lie-algebra|멱영 리 대수]]의 (6)에 의해, $L^{[k+1]} = \{0_L\}$인 $k \ge 1$을 잡으면 $L$의 원소 $k$개의 $\operatorname{ad}$의 합성은 언제나 영사상이다. $x, y \in L$이면 $(\operatorname{ad}(x) \circ \operatorname{ad}(y))^k$는 $\operatorname{ad}$의 값 $2k$개의 합성이므로 영사상이다. 멱영사상의 대각합은 $0$이므로([[engel-theorem|엥겔 정리]]의 (3)) $\operatorname{Kil}_L(x, y) = 0$이다.
:::

## 예시와 반례

:::example[가환이 아닌 $2$차원 리 대수]
$[x, y] = y$인 기저 $x, y$에서 $[L, L] = \operatorname{span}_{\mathbb{C}}(y)$입니다. $\operatorname{ad}(y)$는 $x$를 $-y$로, $y$를 $0$으로 보냅니다. $\operatorname{ad}(y) \circ \operatorname{ad}(x)$는 $x$와 $y$를 모두 $0$으로 보내고 $\operatorname{ad}(y) \circ \operatorname{ad}(y)$는 영사상이므로 $\operatorname{Kil}(y, x) = \operatorname{Kil}(y, y) = 0$입니다. (1)에 의해 $L$은 가해입니다. $\operatorname{Kil}(x, x) = 1$이므로 킬링 형식 자체는 영이 아닙니다. 여기서 $L^\perp = \operatorname{span}_{\mathbb{C}}(y)$이고 $\operatorname{Rad} L = L$이므로 (2)의 (iii)의 포함에서 등호가 성립하지 않습니다.
:::

:::counterexample[킬링 형식이 영이어도 멱영이 아닐 수 있다]
기저 $d, u, v$에서 $[d, u] = u$, $[d, v] = iv$, $[u, v] = 0$으로 괄호를 정합시다($i$는 허수단위). $u$, $v$의 $\operatorname{ad}$의 값은 $\operatorname{span}_{\mathbb{C}}(u, v)$에 들고 이 공간의 원소끼리의 괄호는 $0$입니다. $\operatorname{ad}(d)$를 이 기저로 쓰면 $\operatorname{diag}(0, 1, i)$이므로 $\operatorname{Kil}(d, d) = 1 + i^2 = 0$입니다. $u$나 $v$가 들어간 값도 $0$입니다. $\operatorname{span}_{\mathbb{C}}(u, v)$가 가환 아이디얼이기 때문입니다. 그래서 킬링 형식의 모든 값이 $0$이지만 $\operatorname{ad}(d)$가 멱영사상이 아니므로 이 리 대수는 멱영이 아닙니다. (3)의 역은 성립하지 않습니다. (2)의 (i)이 말하는 대로 가해이기는 합니다. (리 대수인 것은 $\operatorname{ad}(d)$가 가환 리 대수 $\operatorname{span}_{\mathbb{C}}(u, v)$ 위의 선형사상이라는 것에서 나옵니다. 야코비 항등식은 $d, u, v$를 넣은 경우만 보면 되고, 세 항이 모두 $0$입니다.)
:::

:::counterexample[$[L, L]$이 자신과 직교하는 것과 $L$ 전체와 직교하는 것]
$L = \mathfrak{sl}_2(\mathbb{C})$의 부분공간 $\operatorname{span}_{\mathbb{C}}(X)$는 킬링 형식에 관하여 자신과 직교하지만 $\operatorname{Kil}(X, Y) = 4$이므로 $L$ 전체와 직교하지는 않습니다. 부분공간의 원소끼리 직교한다는 것에서 (1)의 조건을 곧바로 말할 수 없습니다. (2)의 (ii)에서는 $I$가 아이디얼이라는 것을 써서 $\operatorname{Kil}_I$로 바꿉니다.
:::

## 확인 질문

:::check[$L = \{0_L\}$이나 가환인 $L$에서 (1)은 무엇을 말하는가?]
$[L, L] = \{0_L\}$이므로 오른쪽 조건이 언제나 성립하고, 가환 리 대수가 가해라는 것과 맞습니다. 이때 킬링 형식은 영이고 $L^\perp = L$입니다.
:::

:::check[$\mathfrak{gl}_2(\mathbb{C})$에서 $L^\perp$와 $\operatorname{Rad} L$은 어떤 관계인가?]
같습니다. $\mathfrak{gl}_n(\mathbb{C})$의 킬링 형식은 $2n\operatorname{tr}(AB) - 2\operatorname{tr} A \operatorname{tr} B$이고 $L^\perp$는 스칼라행렬 전체입니다. 스칼라행렬로 나눈 몫은 $\mathfrak{sl}_2(\mathbb{C})$와 동형이고 단순이므로 가해 아이디얼은 스칼라행렬 전체에 포함됩니다. 앞의 $2$차원 예처럼 둘이 다른 경우도 있습니다.
:::

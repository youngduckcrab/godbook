---
title: 대각합으로 보는 가해성의 보조정리
title_en: The Trace Lemma for Solvability
aliases: [대각합과 가해 리 대수, 선형사상의 리 대수의 카르탕 판정법, trace criterion for solvability]
kind: lemma
field: lie-groups
msc: ["17B30", "17B20"]
level: undergrad
summary: 유한차원 복소 벡터공간 위의 선형사상으로 된 리 대수 M 이 가해인 것은 정확히 [M, M] 의 원소와 M 의 원소를 합성한 것의 대각합이 모두 0 일 때이다. 같은 판정을 표현의 대각합 형식으로도 적는다.
requires: [vector-space-over-a-field, polynomial-of-linear-map-over-a-field, evaluation-homomorphism, coprime-polynomials-and-bezout, comaximal-ideals, chinese-remainder-theorem-for-rings, trace-of-linear-map-over-a-field, dual-space, characteristic-of-a-ring, rational-numbers-field, smallest-subfield-of-characteristic-zero, restriction-of-scalars, modules-vector-spaces-and-abelian-groups, lie-algebra, representation-of-a-lie-algebra, ideals-and-centralizers-in-a-lie-algebra, homomorphism-theorems-for-lie-algebras, solvable-lie-algebra, nilpotent-lie-algebra, common-kernel-of-nilpotent-maps, engel-theorem, lie-theorem, invariant-forms-and-the-killing-form, jordan-chevalley-decomposition-over-c]
proof: full
sources:
  - ref: etingof-lie-groups
    loc: "17절 Proofs of the Cartan criteria, properties of semisimple Lie algebras, 17.1 Proof of the Cartan solvability criterion, Lemma 17.1 과 그 증명, p.86–87"
    checked: original
    note: "출처 Lemma 17.1 이 (1)에서 대각합의 조건으로부터 가해를 얻는 방향이고, 증명의 길도 같다. 출처는 보간 다항식과 조르당 분해의 다항식을 합성하고, 이 항목은 합성을 쓰지 않고 [M, M] 에 머문다는 것을 거듭제곱마다 확인한다. 거꾸로의 방향은 출처의 같은 소절 첫머리(p.86)가 딸림 표현에 대해 리 정리로 보인다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$V$가 $\mathbb{C}$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이라 하자. $V = \{0_V\}$도 허락한다. 리 대수 $L(V, V)$와 부분 리 대수는 [[lie-algebra|리 대수]], $[M, M]$은 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], 가해는 [[solvable-lie-algebra|가해 리 대수]], 멱영사상은 [[common-kernel-of-nilpotent-maps|멱영사상의 공통 핵]], 대각합은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]], 표현은 [[representation-of-a-lie-algebra|리 대수의 표현]], 대각합 형식 $b_\sigma$는 [[invariant-forms-and-the-killing-form|불변 형식과 킬링 형식]]의 것이다.

1. (선형사상의 리 대수) $M$이 $L(V, V)$의 부분 리 대수라 하자. 다음 둘은 서로 동치이다.
   - (가) $M$은 가해이다.
   - (나) 모든 $x \in [M, M]$과 $y \in M$에서 $\operatorname{tr}(x \circ y) = 0$이다.

   이 조건이 성립하면 $[M, M]$의 원소는 모두 멱영사상이다.
2. (표현) $L$이 $\mathbb{C}$ 위의 유한차원 리 대수이고 $(V, \sigma)$가 $L$의 표현이며 $J$가 $L$의 부분 리 대수라 하자. $\sigma(J) = \{\sigma(x) : x \in J\}$가 가해인 것은 정확히 모든 $x \in [J, J]$와 $y \in J$에서 $b_\sigma(x, y) = 0$일 때이다. 따라서 $\sigma$가 단사이고 모든 $x \in [J, J]$와 $y \in J$에서 $b_\sigma(x, y) = 0$이면 $J$는 가해이다.
:::

:::english
Let $V$ be a finite-dimensional vector space over $\mathbb{C}$; $V = \{0_V\}$ is allowed.

1. (Lie algebras of linear maps) Let $M$ be a Lie subalgebra of $L(V, V)$. The following are equivalent: (a) $M$ is solvable; (b) $\operatorname{tr}(x \circ y) = 0$ for all $x \in [M, M]$ and $y \in M$. If these conditions hold, every element of $[M, M]$ is a nilpotent map.
2. (Representations) Let $L$ be a finite-dimensional Lie algebra over $\mathbb{C}$, $(V, \sigma)$ a representation of $L$, and $J$ a subalgebra of $L$. Then $\sigma(J) = \{\sigma(x) : x \in J\}$ is solvable if and only if $b_\sigma(x, y) = 0$ for all $x \in [J, J]$ and $y \in J$. Hence, if $\sigma$ is injective and $b_\sigma(x, y) = 0$ for all $x \in [J, J]$ and $y \in J$, then $J$ is solvable.
:::

## 직관

리 대수가 가해인지 알려면 괄호를 되풀이해 $\{0\}$에 이르는지 보아야 합니다. 이 보조정리는 그 일을 대각합 계산으로 바꿉니다. 대각합은 $x$와 $y$에 관해 선형이므로 기저의 원소만 넣어 보면 됩니다.

한 방향은 리 정리에서 바로 나옵니다. $M$이 가해이면 기저를 잘 골라 모두 위삼각행렬로 만들 수 있고, 그때 $[M, M]$의 원소는 대각선이 $0$이므로 무엇과 곱해도 대각합이 $0$입니다.

어려운 것은 반대 방향입니다. $x \in [M, M]$의 고윳값이 모두 $0$이라는 것을 대각합만으로 보여야 합니다. $\operatorname{tr}(x \circ x) = 0$은 고윳값의 제곱의 합이 $0$이라는 말인데, 복소수에서는 $1^2 + i^2 = 0$처럼 $0$이 아닌 수들의 제곱도 합이 $0$일 수 있어 이것만으로는 모자랍니다. $x$와 그 켤레를 곱하면 $\lvert \lambda \rvert^2$의 합이 되어 좋겠지만, 켤레복소수를 취한 사상이 $M$에 있으리라는 보장이 없습니다. 그래서 고윳값 $\lambda$에 유리수 $\beta(\lambda)$를 붙이는 $\mathbb{Q}$-선형인 함수를 쓰고, $x$의 고윳값을 이 유리수로 바꾼 사상 $B$를 만듭니다. $B$ 자신은 $M$에 없을 수 있지만 $B$와의 괄호는 $M$을 $[M, M]$으로 보냅니다. 이것만으로 $\operatorname{tr}(B \circ x) = 0$을 얻고, 여기서 유리수의 제곱의 합이 $0$이라는 식이 나옵니다. 유리수에서는 제곱의 합이 $0$이면 모두 $0$입니다.

## 증명

:::idea
(나)를 가정하고 $x \in [M, M]$이 멱영사상임을 보인다. $x$의 고윳값들이 생성하는 $\mathbb{Q}$ 위의 벡터공간이 $\{0\}$이 아니라고 하고, 좌표 하나를 읽는 함수 $\beta$로 사상 $B$를 만들어 $\operatorname{tr}(B \circ x)$를 두 가지로 계산한다.
:::

:::hint
$x$의 대각화 가능 부분을 $S$라 하면 $\operatorname{ad}(S)$는 $M$을 $[M, M]$으로 보낸다. $\operatorname{ad}(B)$를 $\operatorname{ad}(S)$의 상수항 없는 다항식으로 쓸 수 있는가?
:::

:::hint
$x = \sum_j [y_j, z_j]$이면 $\operatorname{tr}(B \circ [y, z]) = \operatorname{tr}([B, y] \circ z)$를 쓴다.
:::

:::proof
**쓰는 사실.** "분해의 (n)"은 [[jordan-chevalley-decomposition-over-c|조르당–슈발레 분해]], "대각합의 (n)"은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (n)이다. 합성 기호는 생략한다. $V = \{0_V\}$이면 $M = \{o\}$이고 모두 성립하므로 $V \ne \{0_V\}$라 하자.

**1의 증명, (가)이면 (나).** $M$이 가해라 하자. 포함 $M \to L(V, V)$는 $M$의 표현이다. [[lie-theorem|리 정리]]의 (4)에 의해 $x \in [M, M]$과 $y \in M$에서 $x$는 멱영사상이고 $\operatorname{tr}(xy) = 0$이다.

**1의 증명, (나)이면 (가).** (나)를 가정하고 $x \in [M, M]$을 잡는다. 먼저 $x$가 멱영사상임을 보인다.

(고윳값과 좌표 함수) $x$의 고윳값을 겹치지 않게 늘어놓은 열을 $\lambda_1, \dots, \lambda_r$이라 하고, $m = \dim_{\mathbb{C}} V$, $d_i = \dim_{\mathbb{C}} G_{\lambda_i}(x) \ge 1$이라 하자. $\mathbb{C}$의 [[characteristic-of-a-ring|표수]]는 $0$이므로 $1$을 $1$로 보내는 환 준동형 $\theta : \mathbb{Q} \to \mathbb{C}$가 있고([[smallest-subfield-of-characteristic-zero|표수가 0 인 체의 가장 작은 부분체]]의 (2)), $\theta$를 따라 $\mathbb{C}$를 [[rational-numbers-field|유리수체]] $\mathbb{Q}$ 위의 벡터공간으로 본다([[restriction-of-scalars|스칼라의 제한]]의 (1), [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)). 이 벡터공간에서 유리수 $q$와 복소수 $z$의 스칼라배는 $\theta(q)z$이고, 아래에서 복소수 자리에 쓴 유리수 $q$는 $\theta(q)$를 뜻한다. $E = \operatorname{span}_{\mathbb{Q}}(\lambda_1, \dots, \lambda_r)$이라 하자. $E$는 $\mathbb{Q}$ 위의 유한차원 벡터공간이다.

$E \ne \{0\}$이라고 가정하고 모순을 보인다. $E$의 $\mathbb{Q}$ 위의 기저를 잡고 그 첫째 좌표를 값으로 하는 $\mathbb{Q}$-선형사상을 $\beta : E \to \mathbb{Q}$라 하자([[dual-space|쌍대공간과 쌍대기저]]). $\beta$는 영사상이 아니고 $\lambda_1, \dots, \lambda_r$이 $E$를 생성하므로 $\beta(\lambda_i) \ne 0$인 $i$가 있다.

(사상 $B$) $S$를 $x$의 대각화 가능 부분이라 하자. 분해의 (3)에 의해 $V$는 $G_{\lambda_i}(x) = \operatorname{Ker}(S - \lambda_i i_V)$들의 내부 직합이다. 이 부분공간들의 기저를 이어 붙인 $V$의 기저를 $b_1, \dots, b_m$, $Sb_k = \alpha_k b_k$라 하자. 각 $\alpha_k$는 $\lambda_1, \dots, \lambda_r$ 가운데 하나이다. $B \in L(V, V)$를 모든 $k$에서 $Bb_k = \beta(\alpha_k)b_k$인 사상으로 정한다. 그러면 $B$는 $G_{\lambda_i}(x)$에서 $\beta(\lambda_i)$를 곱하는 사상이다.

(보간) $\Delta = \{\alpha_k - \alpha_l : 1 \le k, l \le m\}$은 $E$의 유한 부분집합이고 $0 \in \Delta$이다. 서로 다른 $\delta \in \Delta$에 대하여 $X - \delta$들은 쌍마다 서로소이므로([[coprime-polynomials-and-bezout|서로소인 다항식과 베주 항등식]]의 (5), [[comaximal-ideals|서로소인 아이디얼]]의 (6)) [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]의 (4)에 의해, 모든 $\delta \in \Delta$에서 $X - \delta$가 $q - \beta(\delta)$를 나누는 $q \in \mathbb{C}[X]$가 있다. 곧 [[evaluation-homomorphism|대입한 값]]은 $q(\delta) = \beta(\delta)$이다. 특히 $q(0) = \beta(0) = 0$이므로 $q$의 상수항은 $0$이다.

분해의 (5)의 (i)의 $E_{k,l}$에 대하여 $\operatorname{ad}(S)E_{k,l} = (\alpha_k - \alpha_l)E_{k,l}$이다. 같은 계산으로
$$
\begin{aligned}
&\operatorname{ad}(B)E_{k,l} \\
&= (\beta(\alpha_k) - \beta(\alpha_l))E_{k,l} \\
&= \beta(\alpha_k - \alpha_l)E_{k,l} \\
&= q(\alpha_k - \alpha_l)E_{k,l}
\end{aligned}
$$
이다. 둘째 등식에서 $\beta$가 $\mathbb{Q}$-선형이라는 것을 썼다. 한편 $\operatorname{ad}(S)$의 고유벡터 $E_{k,l}$에 $q(\operatorname{ad}(S))$를 적용하면 $q(\alpha_k - \alpha_l)E_{k,l}$이다([[polynomial-of-linear-map-over-a-field|체 위의 선형사상에 다항식 대입]]의 (2)). $E_{k,l}$ 전체가 $L(V, V)$를 생성하므로 $\operatorname{ad}(B) = q(\operatorname{ad}(S))$이다.

($\operatorname{ad}(B)$는 $M$을 $[M, M]$으로 보낸다) $x \in M$이므로 모든 $y \in M$에서 $\operatorname{ad}(x)y = [x, y] \in [M, M]$이다. 분해의 (5)의 (ii)에 의해 $\operatorname{ad}(S)$는 $\operatorname{ad}(x)$의 대각화 가능 부분이고, 분해의 (2)의 (ii)를 $\operatorname{ad}(x)$와 $[M, M] \subseteq M$에 쓰면 모든 $y \in M$에서 $\operatorname{ad}(S)y \in [M, M]$이다. 따라서 모든 $j \ge 1$에서 $\operatorname{ad}(S)^j y \in [M, M]$이고, $q$의 상수항이 $0$이므로 $[B, y] = q(\operatorname{ad}(S))y \in [M, M]$이다.

($\operatorname{tr}(Bx)$의 두 계산) $x = \sum_{j=1}^{p} [y_j, z_j]$인 $y_j, z_j \in M$이 있다. $y, z \in M$이면 대각합의 (3)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{tr}(B[y, z]) &= \operatorname{tr}(Byz) - \operatorname{tr}(Bzy) \\
&= \operatorname{tr}(Byz) - \operatorname{tr}(yBz) \\
&= \operatorname{tr}([B, y]z) = 0
\end{aligned}
$$
이다. 마지막 등식은 $[B, y] \in [M, M]$과 가정 (나)이다. 따라서 $\operatorname{tr}(Bx) = 0$이다.

다른 한편 $G_{\lambda_i}(x)$는 $x$와 $B$에 대하여 불변이고, 그 위에서 $B$는 $\beta(\lambda_i)$를 곱하는 사상이며 $x - \lambda_i i_V$는 멱영사상이다. 멱영사상의 대각합은 $0$이므로([[engel-theorem|엥겔 정리]]의 (3)) $x$를 $G_{\lambda_i}(x)$로 제한한 것의 대각합은 $d_i \lambda_i$이다. 대각합의 (5)의 (ii)에 의해
$$
\operatorname{tr}(Bx) = \sum_{i=1}^{r} d_i\,\beta(\lambda_i)\,\lambda_i
$$
이다. 따라서 이 합은 $0$이다. 이것은 $E$ 안에서 유리수 $d_i \beta(\lambda_i)$를 계수로 하는 일차결합이므로 $\beta$를 적용하면
$$
\sum_{i=1}^{r} d_i\,\beta(\lambda_i)^2 = 0
$$
이다. 유리수의 제곱은 $0$ 이상이고 $d_i \ge 1$이므로 모든 $i$에서 $\beta(\lambda_i) = 0$이다. 이것은 $\beta(\lambda_i) \ne 0$인 $i$가 있다는 것에 어긋난다.

그러므로 $E = \{0\}$이고 $x$의 고윳값은 모두 $0$이다. 분해의 (3)의 (iii)에 의해 $x$는 멱영사상이다.

(맺음) $[M, M]$은 $L(V, V)$의 부분 리 대수이고 원소가 모두 멱영사상이므로 엥겔 정리의 (2)에 의해 멱영 리 대수이다. [[nilpotent-lie-algebra|멱영 리 대수]]의 (1)의 (iv)에 의해 $[M, M]$은 가해이고, [[solvable-lie-algebra|가해 리 대수]]의 (4)의 (ii)에 의해 $M$은 가해이다.

**2의 증명.** $M = \sigma(J)$는 $L(V, V)$의 부분 리 대수이고 $[M, M] = \sigma([J, J])$이다([[homomorphism-theorems-for-lie-algebras|리 대수의 동형 정리]]의 (5)의 (i)). $b_\sigma(x, y) = \operatorname{tr}(\sigma(x)\sigma(y))$이므로 $M$에 대한 (1)의 (나)가 바로 이 조건이다. $\sigma$가 단사이면 $J$는 $\sigma(J)$와 리 대수로서 동형이므로 한쪽이 가해이면 다른 쪽도 가해이다(가해 리 대수의 (3)의 (ii)).
:::

## 예시와 반례

:::example[$2 \times 2$ 행렬에서 두 경우를 견주기]
위삼각인 $2 \times 2$ 행렬 전체가 정하는 $\mathbb{C}^2$ 위의 사상의 리 대수를 $M$이라 합시다. $[M, M]$은 $(1, 2)$ 성분만 있는 행렬 $cE_{1,2}$ 전체이고, 위삼각행렬 $A$에 대하여 $E_{1,2}A$는 $(1, 2)$ 성분만 있으므로 대각합이 $0$입니다. $M$은 가해입니다. 반면 $\mathfrak{sl}_2(\mathbb{C})$에서는 $H = [X, Y] \in [M, M]$이고 $\operatorname{tr}(HH) = 2$이므로 조건이 깨지고, 실제로 가해가 아닙니다.
:::

:::example[제곱의 대각합만으로는 모자란다]
$x = \operatorname{diag}(1, i)$이면 $\operatorname{tr}(x^2) = 1 + i^2 = 0$이지만 $x$는 멱영이 아닙니다. 증명의 $E$는 $\mathbb{Q}$ 위에서 $1$과 $i$가 생성하는 $2$차원 공간입니다. 기저 $1, i$의 첫째 좌표를 $\beta$로 쓰면 $B = \operatorname{diag}(1, 0)$이고 $\operatorname{tr}(Bx) = 1 \ne 0$입니다. $x$가 $[M, M]$에 들고 (나)가 성립했다면 이 대각합이 $0$이어야 합니다.
:::

:::counterexample[$\operatorname{tr}(x \circ y)$가 $M$ 전체에서 $0$일 필요는 없다]
$M = \operatorname{span}_{\mathbb{C}}(i_V)$이고 $V \ne \{0_V\}$이면 $M$은 가환이므로 가해이지만 $\operatorname{tr}(i_V \circ i_V) = \dim_{\mathbb{C}} V \ne 0$입니다. (나)는 두 원소 가운데 하나를 $[M, M]$에서 고를 때만 말합니다.
:::

:::counterexample[$\sigma$가 단사가 아니면 $J$가 가해라고 할 수 없다]
$L = J = \mathfrak{sl}_2(\mathbb{C})$이고 $\sigma$가 자명한 표현이면 $b_\sigma$의 모든 값이 $0$이고 $\sigma(J) = \{o\}$는 가해입니다. 그러나 $\mathfrak{sl}_2(\mathbb{C})$는 가해가 아닙니다. (2)의 둘째 문장에서 단사라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[(1)의 (나)를 확인하려면 몇 개의 대각합을 계산해야 하는가?]
$[M, M]$의 기저의 원소와 $M$의 기저의 원소의 쌍마다 하나씩이면 됩니다. $\operatorname{tr}(x \circ y)$는 $x$와 $y$ 각각에 관해 선형이기 때문입니다. $M$이 가환이면 $[M, M] = \{o\}$이므로 계산할 것이 없습니다.
:::

:::check[증명에서 $\beta$의 값을 유리수로 잡은 까닭은 무엇인가?]
마지막에 $\sum_i d_i \beta(\lambda_i)^2 = 0$에서 모든 $\beta(\lambda_i) = 0$을 얻으려면 제곱이 음수가 되지 않는 수여야 합니다. 또 $\beta$를 합의 식에 적용할 때 계수 $d_i\beta(\lambda_i)$를 밖으로 꺼내야 하므로, 그 계수가 $\beta$가 선형인 체에 들어 있어야 합니다. $\mathbb{C}$-선형인 함수로는 첫째 조건이 깨집니다.
:::

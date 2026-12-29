---
title: 반열린 분해
title_en: Half-Open Decomposition of a Polytope
aliases: [반열린 단체, 다포체의 반열린 분해, half-open decomposition, half-open simplex, disjoint decomposition of a polytope]
kind: theorem
field: convex-geometry
msc: ["52B05", "52B20"]
level: undergrad
summary: "단체 분할의 차원이 가장 높은 단체들은 경계에서 겹친다. 어느 벽에도 놓이지 않는 점 하나를 기준으로 단체마다 몇 개의 패싯을 빼면, 다포체가 겹치지 않는 조각들로 나뉜다. 빼는 패싯과 남기는 패싯을 맞바꾸면 같은 단체들이 다포체의 상대 내부를 겹치지 않게 나눈다. 이 분해는 다포체를 늘여도, 한 차원 높은 곳에 세운 뿔로 옮겨도 그대로 성립한다."
requires: [polytope, direction-space-of-a-convex-set, relative-interior-of-a-polytope, geometric-simplex, convex-hull-of-a-set, convex-function, linear-independence, rn-identifications-and-concatenation, maximum-of-finite-set, regular-triangulation-of-a-polytope, point-in-general-position, purity-of-the-regular-triangulation]
proof: full
sources:
  - ref: koppe-verdoolaege-half-open
    loc: "2.1 절 Theorem 3, p.6–7; 2.2 절, p.7"
    checked: original
    note: "출처의 Theorem 3 은 다면체의 지시함수 사이의 등식이 차원이 낮은 것을 무시하고 성립하면, 벡터 y 와의 내적의 부호에 따라 부등식 몇 개를 순부등식으로 바꾸어 정확한 등식으로 만들 수 있다는 것이다. 증명은 점을 y 방향으로 조금 옮긴다. 이 항목의 (2)는 같은 방법을 다포체의 단체 분할에 쓴 것으로, 한 방향 y 대신 다포체 안의 점 q 쪽으로 옮긴다. 상대 내부의 분해 (3)은 q 의 반대쪽으로 옮겨서 따로 증명한다. 2.2 절은 이 정리로 닫힌 다면체 뿔을 반열린 뿔들의 서로소인 합으로 나누며, y 를 뿔의 내부에서 모든 패싯을 피하게 고른다. (2)와 (6)의 뿔의 분해가 이 꼴이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $P \subseteq \mathbb{R}^n$은 [[polytope|다포체]]이다. $d = \dim P$는 [[direction-space-of-a-convex-set|차원]], $\operatorname{relint}$는 [[relative-interior-of-a-polytope|상대 내부]], $\operatorname{conv}$는 [[convex-hull-of-a-set|볼록 껍질]]이다. $p \in P$를 하나 잡아 $E = p + \operatorname{Dir} P$로 둔다. $E$는 $p$에 상관없고 $P \subseteq E$이다. $\omega$는 $P$의 [[regular-triangulation-of-a-polytope|구별하는 무게]]이고
$$
\mathcal{K}^{(d)} = \{A \in \mathcal{K}_\omega : |A| = d + 1\}
$$
로 둔다. $A \in \mathcal{K}^{(d)}$이고 $v \in A$이면 $\beta_{A,v}$는 [[purity-of-the-regular-triangulation|차원이 가장 높은 단체로 덮기]]의 (4)의 무게중심 좌표 함수이다. 이 항목에서는 $E$에서의 값만 쓰며, 그 값은 $A$와 $v$로 하나로 정해진다.

**기준점과 반열린 조각.** $q \in \operatorname{relint} P$이고 모든 $A \in \mathcal{K}^{(d)}$와 $v \in A$에서 $\beta_{A,v}(q) \ne 0$이라 하자. $A \in \mathcal{K}^{(d)}$마다
$$
I_A = \{v \in A : \beta_{A,v}(q) < 0\}
$$
로 두고, $E$의 부분집합 $H_A$와 $H'_A$를 다음과 같이 정한다.

- $H_A$는 모든 $v \in A$에서 $\beta_{A,v}(x) \ge 0$이고 모든 $v \in I_A$에서 $\beta_{A,v}(x) > 0$인 $x \in E$ 전체의 집합이다.
- $H'_A$는 모든 $v \in A$에서 $\beta_{A,v}(x) \ge 0$이고 모든 $v \in A - I_A$에서 $\beta_{A,v}(x) > 0$인 $x \in E$ 전체의 집합이다.

$A \in \mathcal{K}^{(d)}$에 대한 $H_A$들을 $\omega$와 $q$가 정하는 $P$의 **반열린 분해**(half-open decomposition)라 한다. 다음이 성립한다. (2)–(6)에서 $q$는 위와 같은 점이다.

1. (기준점의 존재) $x \in P$이고 $\delta > 0$이면 위의 조건을 만족하면서 $\lVert q - x \rVert < \delta$인 $q$가 있다.
2. (다포체의 분해) $A \in \mathcal{K}^{(d)}$이면 $H_A \subseteq \operatorname{conv} A$이다. $x \in P$이면 $x \in H_A$인 $A \in \mathcal{K}^{(d)}$가 정확히 하나 있다. 곧 $P$는 $H_A$들의 서로소인 합집합이다.
3. (상대 내부의 분해) $A \in \mathcal{K}^{(d)}$이면 $H'_A \subseteq \operatorname{relint} P$이다. $x \in \operatorname{relint} P$이면 $x \in H'_A$인 $A \in \mathcal{K}^{(d)}$가 정확히 하나 있다. 곧 $\operatorname{relint} P$는 $H'_A$들의 서로소인 합집합이다.
4. (모두 닫힌 조각은 하나) 모든 $A \in \mathcal{K}^{(d)}$에서 $I_A \ne A$이다. $I_A = \emptyset$인 $A$는 정확히 하나 있고, 그것은 $q \in \operatorname{relint}(\operatorname{conv} A)$인 $A$이다. 이 $A$에서 $H_A = \operatorname{conv} A$이고 $H'_A = \operatorname{relint}(\operatorname{conv} A)$이다.
5. (늘이기) $t > 0$이 실수이고 $X \subseteq \mathbb{R}^n$에 대하여 $tX = \{tx : x \in X\}$로 쓰자. $tP$는 $tH_A$들의 서로소인 합집합이고, $\operatorname{relint}(tP) = t \operatorname{relint} P$는 $tH'_A$들의 서로소인 합집합이다.
6. (뿔로 옮기기) $x \in \mathbb{R}^n$과 실수 $t$를 [[rn-identifications-and-concatenation|이어 붙인 벡터]] $x \frown te_1 \in \mathbb{R}^{n+1}$을 $(x, t)$로 쓰자. $A \in \mathcal{K}^{(d)}$이면 $(v, 1)$($v \in A$)들은 서로 다르고 일차독립이다. $C_A$를 모든 $v \in A$에서 $\lambda_v \ge 0$이고 모든 $v \in I_A$에서 $\lambda_v > 0$인 실수 $\lambda_v$들로 $\sum_{v \in A} \lambda_v (v, 1)$로 쓰이는 점 전체의 집합이라 하고, $C'_A$를 $I_A$ 대신 $A - I_A$로 같이 정한 집합이라 하자.
   - (i) $t > 0$이면, $(x, t) \in C_A$인 것은 정확히 $x \in tH_A$일 때이고, $(x, t) \in C'_A$인 것은 정확히 $x \in tH'_A$일 때이다. $C_A$와 $C'_A$에는 $t < 0$인 점 $(x, t)$가 없다.
   - (ii) $(x, 0) \in C_A$인 것은 정확히 $x = 0$이고 $I_A = \emptyset$일 때이다. $C'_A$에는 $(x, 0)$ 꼴의 점이 없다.
   - (iii) $t \ge 0$이고 $x \in P$인 $(tx, t)$ 전체의 집합은 $C_A$들의 서로소인 합집합이다. $t > 0$이고 $x \in \operatorname{relint} P$인 $(tx, t)$ 전체의 집합은 $C'_A$들의 서로소인 합집합이다.
:::

:::english
$n$ is a natural number and $P \subseteq \mathbb{R}^n$ is a polytope. $d = \dim P$ is the dimension, $\operatorname{relint}$ the relative interior and $\operatorname{conv}$ the convex hull. Take a point $p \in P$ and put $E = p + \operatorname{Dir} P$. $E$ does not depend on $p$, and $P \subseteq E$. $\omega$ is a generic weight of $P$, and we put
$$
\mathcal{K}^{(d)} = \{A \in \mathcal{K}_\omega : |A| = d + 1\}.
$$
For $A \in \mathcal{K}^{(d)}$ and $v \in A$, $\beta_{A,v}$ is the barycentric coordinate function of (4) of the entry on covering by simplices of full dimension. In this entry only its values on $E$ are used, and these are uniquely determined by $A$ and $v$.

**Reference point and half-open pieces.** Let $q \in \operatorname{relint} P$ with $\beta_{A,v}(q) \ne 0$ for all $A \in \mathcal{K}^{(d)}$ and $v \in A$. For each $A \in \mathcal{K}^{(d)}$ put
$$
I_A = \{v \in A : \beta_{A,v}(q) < 0\},
$$
and define subsets $H_A$ and $H'_A$ of $E$ as follows.

- $H_A$ is the set of all $x \in E$ with $\beta_{A,v}(x) \ge 0$ for all $v \in A$ and $\beta_{A,v}(x) > 0$ for all $v \in I_A$.
- $H'_A$ is the set of all $x \in E$ with $\beta_{A,v}(x) \ge 0$ for all $v \in A$ and $\beta_{A,v}(x) > 0$ for all $v \in A - I_A$.

The sets $H_A$ for $A \in \mathcal{K}^{(d)}$ are called the **half-open decomposition** of $P$ determined by $\omega$ and $q$. The following hold. In (2)–(6), $q$ is a point as above.

1. (Existence of a reference point) If $x \in P$ and $\delta > 0$, there is a $q$ satisfying the above conditions with $\lVert q - x \rVert < \delta$.
2. (Decomposition of the polytope) If $A \in \mathcal{K}^{(d)}$, then $H_A \subseteq \operatorname{conv} A$. If $x \in P$, there is exactly one $A \in \mathcal{K}^{(d)}$ with $x \in H_A$. That is, $P$ is the disjoint union of the sets $H_A$.
3. (Decomposition of the relative interior) If $A \in \mathcal{K}^{(d)}$, then $H'_A \subseteq \operatorname{relint} P$. If $x \in \operatorname{relint} P$, there is exactly one $A \in \mathcal{K}^{(d)}$ with $x \in H'_A$. That is, $\operatorname{relint} P$ is the disjoint union of the sets $H'_A$.
4. (Exactly one closed piece) $I_A \ne A$ for all $A \in \mathcal{K}^{(d)}$. There is exactly one $A$ with $I_A = \emptyset$, and it is the $A$ with $q \in \operatorname{relint}(\operatorname{conv} A)$. For this $A$, $H_A = \operatorname{conv} A$ and $H'_A = \operatorname{relint}(\operatorname{conv} A)$.
5. (Dilation) Let $t > 0$ be real and write $tX = \{tx : x \in X\}$ for $X \subseteq \mathbb{R}^n$. Then $tP$ is the disjoint union of the sets $tH_A$, and $\operatorname{relint}(tP) = t \operatorname{relint} P$ is the disjoint union of the sets $tH'_A$.
6. (Passing to cones) For $x \in \mathbb{R}^n$ and real $t$, write $(x, t)$ for the concatenated vector $x \frown te_1 \in \mathbb{R}^{n+1}$. If $A \in \mathcal{K}^{(d)}$, the vectors $(v, 1)$ ($v \in A$) are distinct and linearly independent. Let $C_A$ be the set of all points written as $\sum_{v \in A} \lambda_v (v, 1)$ with real numbers $\lambda_v$ such that $\lambda_v \ge 0$ for all $v \in A$ and $\lambda_v > 0$ for all $v \in I_A$, and let $C'_A$ be the set defined in the same way with $A - I_A$ in place of $I_A$.
   - (i) If $t > 0$, then $(x, t) \in C_A$ exactly when $x \in tH_A$, and $(x, t) \in C'_A$ exactly when $x \in tH'_A$. $C_A$ and $C'_A$ contain no point $(x, t)$ with $t < 0$.
   - (ii) $(x, 0) \in C_A$ exactly when $x = 0$ and $I_A = \emptyset$. $C'_A$ contains no point of the form $(x, 0)$.
   - (iii) The set of all $(tx, t)$ with $t \ge 0$ and $x \in P$ is the disjoint union of the sets $C_A$. The set of all $(tx, t)$ with $t > 0$ and $x \in \operatorname{relint} P$ is the disjoint union of the sets $C'_A$.
:::

## 직관

정사각형을 대각선으로 자르면 두 삼각형은 대각선에서 겹칩니다. 점을 셀 때 겹친 곳을 두 번 세지 않으려면 대각선을 한쪽 삼각형에만 주면 됩니다. 삼각형이 둘이면 어느 쪽에 줄지 쉽게 정할 수 있지만, 단체가 많으면 여러 단체가 한 면이나 한 꼭짓점을 나누어 갖고 있어서 단체마다 따로 정하면 두 번 세거나 빠뜨리는 점이 생길 수 있습니다.

규칙은 이렇습니다. 어느 벽에도 놓이지 않는 자리 $q$에 한 사람이 서 있다고 합시다. 점 $x$를 $q$ 쪽으로 아주 조금 옮기면 $x$는 벽을 모두 벗어나 꼭 한 단체의 안쪽으로 들어갑니다. $x$를 그 단체의 것으로 정합니다. 단체의 쪽에서 보면, 한 패싯을 사이에 두고 $q$가 단체와 같은 쪽에 있으면 그 패싯은 갖고, 반대쪽에 있으면 내줍니다. $\beta_{A,v}(q) < 0$이라는 것이 바로 반대쪽에 있다는 뜻입니다.

이번에는 $q$에서 멀어지는 쪽으로 옮겨 봅시다. 다포체의 테두리에 있던 점은 다포체 밖으로 나가고, 안쪽에 있던 점은 여전히 꼭 한 단체로 들어갑니다. 갖는 패싯과 내주는 패싯은 모두 뒤바뀝니다. 그래서 $H'_A$들은 다포체의 안쪽만 덮습니다.

## 증명

:::idea
$x$와 $q$를 잇는 직선 위에서 $\beta_{A,v}$는 일차식이다. $x$에서 $q$ 쪽으로 조금 간 점 $x_\varepsilon$에서 $\beta_{A,v}$의 부호는, $\beta_{A,v}(x) \ne 0$이면 그 부호이고 $\beta_{A,v}(x) = 0$이면 $\beta_{A,v}(q)$의 부호이다. 그래서 $x_\varepsilon$이 $\operatorname{conv} A$의 상대 내부에 드는 것과 $x \in H_A$인 것이 같은 말이 된다. 반대쪽으로 조금 간 점에서는 $\beta_{A,v}(q)$의 부호가 뒤집히므로 $H'_A$가 나온다.
:::

:::hint
$\varepsilon$이 얼마나 작으면 되는지를 $\beta_{A,v}(x)$와 $\beta_{A,v}(q)$로 적어 봅니다. 함수는 유한 개입니다.
:::

:::hint
(3)에서 $x$의 반대쪽으로 조금 간 점이 $P$에 드는지는 상대 내부의 (5)가 알려 줍니다.
:::

:::hint
(6)에서 $(x, t) = \sum_v \lambda_v (v, 1)$이면 마지막 좌표를 견주어 $\sum_v \lambda_v = t$입니다.
:::

:::proof
$P$의 두 점의 차는 $\operatorname{Dir} P$에 들고 $\operatorname{Dir} P$는 부분공간이므로, $p, p' \in P$이면 $p + \operatorname{Dir} P = p' + \operatorname{Dir} P$이고 $P \subseteq E$이다. $x, y \in E$이고 $s + s' = 1$이면 $sx + s'y \in E$이다. $\beta_{A,v}$가 [[convex-function|아핀 함수]]이므로 이때
$$
\begin{aligned}
&\beta_{A,v}(sx + s'y) \\
&\quad = s\beta_{A,v}(x) + s'\beta_{A,v}(y)
\end{aligned}
$$
이다. 이 식을 (가)라 하자. 차원이 가장 높은 단체로 덮기를 줄여서 순수성 항목이라 부른다. 그 항목의 (4)의 (ii)에 의해 $A \in \mathcal{K}^{(d)}$이면 $\operatorname{conv} A$는 $\beta_{A,v}$가 모두 $0$ 이상인 $x \in E$ 전체이고, $\operatorname{relint}(\operatorname{conv} A)$는 모두 양수인 $x \in E$ 전체이다.

(나) $y \in P$이고 모든 $A \in \mathcal{K}^{(d)}$와 $v \in A$에서 $\beta_{A,v}(y) \ne 0$이면 $y \in \operatorname{relint}(\operatorname{conv} A)$인 $A \in \mathcal{K}^{(d)}$가 정확히 하나 있다. 실제로 순수성 항목의 (1)에 의해 $y \in \operatorname{conv} A$인 $A$가 있고, 이때 $\beta_{A,v}(y)$는 모두 $0$ 이상이고 $0$이 아니므로 양수이다. 하나뿐인 것은 그 항목의 (3)의 (i)이다.

**(1)의 증명.** $d = 0$이면 $\beta_{A,v}$는 $P$에서 $1$이므로 $q = x$로 둔다. $d \ge 1$이면 순수성 항목의 (4)의 (iii)에 의해 $\beta_{A,v}$는 모두 $P$에서 상수가 아니고 유한 개이므로, [[point-in-general-position|어느 벽에도 놓이지 않는 점]]의 (4)를 쓴다.

**(2)의 증명.** $H_A \subseteq \operatorname{conv} A$는 정의에서 나온다. $x \in P$라 하고 $x_\varepsilon = (1 - \varepsilon)x + \varepsilon q$로 두자. $\beta_{A,v}(x) \ne 0$인 $(A, v)$마다
$$
\eta_{A,v} = \frac{|\beta_{A,v}(x)|}{|\beta_{A,v}(x)| + |\beta_{A,v}(q)|}
$$
로 두고, $1$과 이 수들 가운데 가장 작은 것을 $\varepsilon_0$이라 하자. 유한 개의 양수의 최솟값이므로 $\varepsilon_0 > 0$이다([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 1과 5). $0 < \varepsilon < \varepsilon_0$인 $\varepsilon$을 하나 잡는다. (가)에 의해
$$
\beta_{A,v}(x_\varepsilon) = (1 - \varepsilon)\beta_{A,v}(x) + \varepsilon\beta_{A,v}(q)
$$
이다. $\beta_{A,v}(x) \ne 0$이면 $\varepsilon < \eta_{A,v}$이므로 $(1 - \varepsilon)|\beta_{A,v}(x)| > \varepsilon|\beta_{A,v}(q)|$이고, $\beta_{A,v}(x_\varepsilon)$은 $0$이 아니며 $\beta_{A,v}(x)$와 부호가 같다. $\beta_{A,v}(x) = 0$이면 $\beta_{A,v}(x_\varepsilon) = \varepsilon\beta_{A,v}(q)$는 $0$이 아니고 $\beta_{A,v}(q)$와 부호가 같다. 따라서 $\beta_{A,v}(x_\varepsilon) > 0$인 것은 정확히, $\beta_{A,v}(x) > 0$이거나 $\beta_{A,v}(x) = 0$이고 $v \notin I_A$일 때이다. 모든 $v \in A$에서 이것이 성립한다는 것은 $x \in H_A$라는 말이다. 곧 $x_\varepsilon \in \operatorname{relint}(\operatorname{conv} A)$인 것은 정확히 $x \in H_A$일 때이다. $x_\varepsilon \in P$이고 모든 $\beta_{A,v}(x_\varepsilon) \ne 0$이므로 (나)에 의해 이런 $A$는 정확히 하나 있다.

**(3)의 증명.** $x \in P$라 하고 $y_\varepsilon = (1 + \varepsilon)x - \varepsilon q$로 두자. $y_\varepsilon \in E$이고 (가)에 의해
$$
\beta_{A,v}(y_\varepsilon) = (1 + \varepsilon)\beta_{A,v}(x) - \varepsilon\beta_{A,v}(q)
$$
이다. $1$과, $\beta_{A,v}(x) \ne 0$인 $(A, v)$에 대한 $|\beta_{A,v}(x)|\,|\beta_{A,v}(q)|^{-1}$ 가운데 가장 작은 것을 $\varepsilon_1$이라 하면 $\varepsilon_1 > 0$이다. $0 < \varepsilon < \varepsilon_1$이라 하자. $\beta_{A,v}(x) \ne 0$이면 $\varepsilon|\beta_{A,v}(q)| < |\beta_{A,v}(x)|$이므로 $\beta_{A,v}(y_\varepsilon)$은 $0$이 아니고 $\beta_{A,v}(x)$와 부호가 같다. $\beta_{A,v}(x) = 0$이면 $\beta_{A,v}(y_\varepsilon) = -\varepsilon\beta_{A,v}(q)$이고, 이것이 양수인 것은 정확히 $v \in I_A$일 때이다. 따라서 $0 < \varepsilon < \varepsilon_1$인 모든 $\varepsilon$에서, $y_\varepsilon \in \operatorname{relint}(\operatorname{conv} A)$인 것은 정확히 $x \in H'_A$일 때이다. 이것을 (다)라 하자.

$x \in \operatorname{relint} P$라 하자. 상대 내부의 (5)의 (ii)에 의해 $0 < \varepsilon < \varepsilon_1$이고 $y_\varepsilon \in P$인 $\varepsilon$이 있다. 모든 $\beta_{A,v}(y_\varepsilon) \ne 0$이므로 (나)와 (다)에 의해 $x \in H'_A$인 $A$가 정확히 하나 있다. 거꾸로 $x \in H'_A$라 하자. $x \in \operatorname{conv} A \subseteq P$이고, (다)에 의해 $0 < \varepsilon < \varepsilon_1$이면 $y_\varepsilon \in \operatorname{conv} A \subseteq P$이다. 상대 내부의 (5)의 (iii)에 의해 $x \in \operatorname{relint} P$이다.

**(4)의 증명.** $\sum_{v \in A} \beta_{A,v}(q) = 1$이므로 $\beta_{A,v}(q)$가 모두 음수일 수는 없다. 곧 $I_A \ne A$이다. $\beta_{A,v}(q) \ne 0$이므로 $I_A = \emptyset$인 것은 정확히 모든 $v \in A$에서 $\beta_{A,v}(q) > 0$일 때, 곧 $q \in \operatorname{relint}(\operatorname{conv} A)$일 때이다. 이런 $A$는 (나)에 의해 정확히 하나 있다. 마지막 문장은 $I_A = \emptyset$을 정의에 넣은 것이다.

**(5)의 증명.** $x$를 $tx$로 보내는 함수는 $\mathbb{R}^n$에서 $\mathbb{R}^n$으로의 단사인 아핀 사상이다. 상대 내부의 (6)에 의해 $\operatorname{relint}(tP) = t \operatorname{relint} P$이고, 단사인 함수는 서로소인 합집합을 서로소인 합집합으로 옮기므로 (2)와 (3)에서 나온다.

**(6)의 증명.** $\sum_{v \in A} c_v (v, 1) = 0$이면 앞의 $n$개 좌표에서 $\sum_{v \in A} c_v v = 0$이고 마지막 좌표에서 $\sum_{v \in A} c_v = 0$이다. [[regular-triangulation-of-a-polytope|무게로 만드는 단체 분할]]의 (2)에 의해 $A$는 [[geometric-simplex|기하적으로 독립]]이므로 모든 $c_v = 0$이다. 곧 $(v, 1)$들은 [[linear-independence|일차독립]]이다.

$(x, t) = \sum_{v \in A} \lambda_v (v, 1)$인 것은 정확히 $\sum_{v \in A} \lambda_v v = x$이고 $\sum_{v \in A} \lambda_v = t$일 때이다. $\lambda_v \ge 0$이면 $t \ge 0$이다.

(i) $t > 0$이라 하자. $(x, t) \in C_A$이고 $\lambda_v$가 그 계수이면 $\sum_v t^{-1}\lambda_v = 1$이고 $\sum_v t^{-1}\lambda_v v = t^{-1}x$이다. 계수 $t^{-1}\lambda_v$는 모두 $0$ 이상이므로 $t^{-1}x \in \operatorname{conv} A \subseteq E$이고, 순수성 항목의 (4)의 (i)의 유일성에 의해 $\beta_{A,v}(t^{-1}x) = t^{-1}\lambda_v$이다. $v \in I_A$이면 이 값이 양수이므로 $t^{-1}x \in H_A$, 곧 $x \in tH_A$이다. 거꾸로 $t^{-1}x \in H_A$이면 $\lambda_v = t\beta_{A,v}(t^{-1}x)$로 두어 $(x, t) \in C_A$를 얻는다. $I_A$를 $A - I_A$로 바꾸면 $C'_A$와 $H'_A$에 대한 문장이 된다.

(ii) $t = 0$이면 $\lambda_v \ge 0$이고 $\sum_v \lambda_v = 0$이므로 모든 $\lambda_v = 0$이고 $x = 0$이다. 이 계수가 $C_A$의 조건을 만족하는 것은 정확히 $I_A = \emptyset$일 때이다. (4)에 의해 $A - I_A \ne \emptyset$이므로 $C'_A$의 조건은 만족하지 않는다.

(iii) $t > 0$인 점에 대해서는 (i)과 (5)에서 나온다. $t = 0$이면 첫 집합의 점은 $(0, 0)$뿐이고, (ii)와 (4)에 의해 $(0, 0) \in C_A$인 $A$는 정확히 하나 있다. $C'_A$에는 $t = 0$인 점이 없다.
:::

## 예시와 반례

:::example[정사각형의 두 조각]
$P = [0, 1]^2$에서 $v_1 = (0, 0)$, $v_2 = (1, 0)$, $v_3 = (0, 1)$, $v_4 = (1, 1)$이고 $\omega = (2, 4, 8, 16)$이면 $\mathcal{K}^{(2)}$의 원소는 $A = \{v_1, v_2, v_3\}$과 $B = \{v_2, v_3, v_4\}$입니다. $q = \bigl(\tfrac{1}{4}, \tfrac{1}{2}\bigr)$에서 $A$의 좌표 $1 - x_1 - x_2$, $x_1$, $x_2$의 값은 $\tfrac{1}{4}$, $\tfrac{1}{4}$, $\tfrac{1}{2}$이고, $B$의 좌표 $1 - x_2$, $1 - x_1$, $x_1 + x_2 - 1$의 값은 $\tfrac{1}{2}$, $\tfrac{3}{4}$, $-\tfrac{1}{4}$입니다. 따라서 $I_A = \emptyset$이고 $I_B = \{v_4\}$입니다.

$H_A$는 대각선을 포함한 삼각형 $\operatorname{conv} A$이고, $H_B$는 $\operatorname{conv} B$에서 대각선을 뺀 것입니다. $H'_A$는 $\operatorname{conv} A$의 내부입니다. $H'_B$는 $0 \le x_1 + x_2 - 1$이고 $x_1 < 1$, $x_2 < 1$인 점 전체이므로, $\operatorname{conv} B$의 내부에 끝점을 뺀 대각선을 더한 것입니다. $H'_A$와 $H'_B$를 합하면 정사각형의 내부가 됩니다.
:::

:::counterexample[벽 위에 놓인 기준점]
앞의 정사각형에서 $q = \bigl(\tfrac{1}{2}, \tfrac{1}{2}\bigr)$로 잡으면 $x_1 + x_2 - 1$의 값이 $0$입니다. 이때 $\beta_{A,v}(q) < 0$인 $v$는 두 단체 모두에 없으므로, 같은 식으로 조각을 만들면 두 조각이 모두 닫힌 삼각형이 되어 대각선에서 겹칩니다. 모든 $\beta_{A,v}(q) \ne 0$이라는 조건은 뺄 수 없습니다.
:::

:::counterexample[단체마다 따로 고른 패싯]
정사각형의 두 삼각형에서 $A$와 $B$가 저마다 대각선을 빼면 대각선의 점은 어느 조각에도 들지 않고, 저마다 대각선을 가지면 두 번 덮입니다. 어느 패싯을 뺄지는 이웃한 단체끼리 맞아야 합니다. 앞의 정의에서는 한 점 $q$가 모든 단체에 대해 한꺼번에 정하므로 (2)에 의해 이런 일이 생기지 않습니다.
:::

## 확인 질문

:::check[한 점과 단체]
$d = 0$일 때와 $P$가 기하적 단체일 때 반열린 분해는 무엇입니까?

---

두 경우 모두 $\mathcal{K}^{(d)}$의 원소는 $A = \operatorname{ext} P$ 하나이고 $q \in \operatorname{relint} P$이므로, (4)에 의해 $I_A = \emptyset$, $H_A = P$, $H'_A = \operatorname{relint} P$입니다. $d = 0$이면 $H_A = H'_A = P$입니다.
:::

:::check[닫히지 않은 조각]
$I_A \ne \emptyset$이면 $H_A$는 닫힌집합이 아닙니다. 까닭은 무엇입니까?

---

(4)에 의해 $q \notin \operatorname{conv} A$이므로 $d \ge 1$입니다. $v \in I_A$이고 $w \in A - \{v\}$라 하고, $\operatorname{relint}(\operatorname{conv} A)$의 점 $y$를 잡습니다. $0 < s \le 1$이면 점 $(1 - s)w + sy$의 좌표는 모두 양수이므로 이 점은 $H_A$에 듭니다. $s$를 $0$으로 보내면 이 점들은 $w$에 한없이 가까워지지만, $\beta_{A,v}(w) = 0$이므로 $w \notin H_A$입니다.
:::

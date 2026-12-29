---
title: 유도 설계와 잔여 설계
title_en: Derived and Residual Designs
aliases: [유도 설계, 잔여 설계, 대칭 설계의 유도 설계, 대칭 설계의 잔여 설계, derived design, residual design]
kind: theorem
field: combinatorics
msc: ["05B05"]
level: undergrad
summary: 대칭 2-(v, k, λ) 설계에서 블록 하나를 골라 나머지 블록을 그 블록 안의 부분과 밖의 부분으로 나눈다. 안의 부분은 2-(k, λ, λ − 1) 설계이고 밖의 부분은 2-(v − k, k − λ, λ) 설계이다.
proof: full
requires: [set, subset, set-operations, finite-set, number-of-elements-is-unique, disjoint-union-count, even-and-odd, prime-number, well-ordering-principle, finite-projective-plane, block-design, symmetric-design]
sources:
  - ref: afp-design-theory
    loc: "sym_derive_design_bibd, BIBD.thy:890; sym_residual_design_bibd, BIBD.thy:936. 정의와 점, 블록의 개수는 BIBD.thy:323–451"
    checked: original
    note: "두 보조정리가 (1), (2)이고 가정은 λ > 1 과 k ≥ λ + 2 로 이 항목의 λ ≥ 2, n ≥ 2 와 같다. 블록의 모임을 중복집합으로 두고 고른 블록 하나를 뺀 뒤 교집합과 차집합을 잡으므로 블록이 되풀이될 수 있다. 이 항목의 족과 같다."
  - ref: potapov-perfect-combinatorial-structures
    loc: "18.3절, p.195–196"
    checked: original
    note: "사영평면에서 직선 하나와 그 위의 점을 모두 빼면 같은 위수의 affine plane 이 되고, 그것이 S(2, k, k²)이라고 적는다. (4)에 해당한다. 유도 설계와 잔여 설계라는 이름은 이 절에 없다."
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "1.3.1절, p.6; Example 1.4, p.8. 1.3.2절, Example 1.8, p.12"
    checked: original
    note: "p.6 의 derived design 은 한 점을 담은 블록에서 그 점을 뺀 것이어서, 블록 하나와의 교집합을 잡는 (1)과 뜻이 다르다. Example 1.4 의 아핀공간의 점과 직선의 설계는 차원이 2 이면 (4)와 매개변수가 같다. Example 1.8 의 2-(7, 4, 2) 설계는 예시 '점이 일곱 개인 대칭 설계'가 자르는 설계와 매개변수가 같다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$(X, (B_t)_{t \in T})$가 대칭 $2$-$(v, k, \lambda)$ 설계라 하고 $n = k - \lambda$로 두자. 설계의 뜻은 [[block-design|블록 설계]]의 것, 대칭 설계의 뜻은 [[symmetric-design|대칭 설계]]의 것이다. $t_0 \in T$를 하나 고르고 $T' = T - \{t_0\}$으로 두자. 다음이 성립한다.

1. (**유도 설계**, derived design) $\lambda \ge 2$이면 $(B_{t_0}, (B_t \cap B_{t_0})_{t \in T'})$은 $2$-$(k, \lambda, \lambda - 1)$ 설계이다. 블록은 $v - 1$개이고 한 점을 담은 블록은 $k - 1$개이다.
2. (**잔여 설계**, residual design) $n \ge 2$이면 $(X - B_{t_0}, (B_t - B_{t_0})_{t \in T'})$은 $2$-$(v - k, n, \lambda)$ 설계이다. 블록은 $v - 1$개이고 한 점을 담은 블록은 $k$개이다.
3. (제외한 경우) $\lambda = 1$이면 (1)의 족의 값은 모두 원소가 하나인 집합이다. $n = 1$이면 $X - B_{t_0}$은 원소가 하나인 집합이고 (2)의 족의 값은 모두 그 집합이다. 두 경우의 족은 블록 설계가 아니다.
4. (사영평면) $m \ge 2$가 정수이고 $(X, \mathcal{L})$이 위수 $m$인 [[finite-projective-plane|유한 사영평면]]이며 $L_0 \in \mathcal{L}$이면, $(X - L_0, (L - L_0)_{L \in \mathcal{L} - \{L_0\}})$은 $2$-$(m^2, m, 1)$ 설계이다. 블록은 $m^2 + m$개이고 한 점을 담은 블록은 $m + 1$개이며, 블록이 서로 다르다.
:::

:::english
Let $(X, (B_t)_{t \in T})$ be a symmetric $2$-$(v, k, \lambda)$ design and put $n = k - \lambda$. Choose $t_0 \in T$ and put $T' = T - \{t_0\}$. The following hold.

1. (**Derived design**) If $\lambda \ge 2$, then $(B_{t_0}, (B_t \cap B_{t_0})_{t \in T'})$ is a $2$-$(k, \lambda, \lambda - 1)$ design. It has $v - 1$ blocks, and each point is contained in $k - 1$ blocks.
2. (**Residual design**) If $n \ge 2$, then $(X - B_{t_0}, (B_t - B_{t_0})_{t \in T'})$ is a $2$-$(v - k, n, \lambda)$ design. It has $v - 1$ blocks, and each point is contained in $k$ blocks.
3. (Excluded cases) If $\lambda = 1$, then every value of the family in (1) is a set with one element. If $n = 1$, then $X - B_{t_0}$ is a set with one element and every value of the family in (2) is that set. In these two cases the families are not block designs.
4. (Projective planes) If $m \ge 2$ is an integer, $(X, \mathcal{L})$ is a finite projective plane of order $m$ and $L_0 \in \mathcal{L}$, then $(X - L_0, (L - L_0)_{L \in \mathcal{L} - \{L_0\}})$ is a $2$-$(m^2, m, 1)$ design. It has $m^2 + m$ blocks, each point is contained in $m + 1$ blocks, and the blocks are distinct.
:::

## 직관

색종이 여러 장이 겹쳐 놓인 책상에서 한 장을 골라 그 테두리를 따라 나머지를 모두 자른다고 합시다. 나머지 색종이는 저마다 고른 종이 안에 있던 조각과 밖에 있던 조각으로 나뉩니다. 색종이가 블록이고, 안의 조각을 모은 것이 유도 설계, 밖의 조각을 모은 것이 잔여 설계입니다.

조각의 크기가 일정한 까닭은 대칭 설계의 두 블록이 언제나 점을 $\lambda$개 함께 담기 때문입니다. 안의 조각은 $\lambda$개, 밖의 조각은 $k - \lambda$개입니다. 두 점을 함께 담은 조각의 수도 바로 셀 수 있습니다. 두 점이 고른 블록 안에 있으면 고른 블록 자신이 빠지므로 하나 줄고, 밖에 있으면 고른 블록은 그 두 점과 상관이 없으므로 그대로입니다.

처음의 블록은 서로 다르지만 잘라 낸 조각은 같아질 수 있습니다. 그래서 조각을 집합으로 모으지 않고 첨수가 붙은 족으로 셉니다.

사영평면에서는 두 직선이 한 점에서만 만나므로 안의 조각은 점 하나씩이고 설계가 되지 않습니다. 밖의 조각은 (4)의 설계를 이룹니다. 직선 하나를 지운 평면에서는 지운 직선 위에서 만나던 두 직선이 더는 만나지 않습니다.

## 증명

:::idea
조각의 크기는 대칭 설계의 두 블록이 점을 $\lambda$개 함께 담는다는 것에서 나온다. 두 점을 함께 담은 조각은 처음 설계에서 그 두 점을 담은 블록 가운데 고른 것을 뺀 것이다. 남는 일은 매개변수가 설계의 조건을 만족하는지 보는 것이다.
:::

:::hint
두 점이 $B_{t_0}$ 안에 있을 때와 밖에 있을 때, 그 두 점을 모두 담은 $\lambda$개의 블록 가운데 $B_{t_0}$이 들어 있습니까?
:::

:::hint
(2)에서는 $v - k > n$을 확인해야 합니다. $v - k - n$을 [[symmetric-design|대칭 설계]]의 (2)의 식과 견주어 보세요.
:::

:::proof
정수의 계산과 부등식에는 [[even-and-odd|짝수와 홀수]], [[prime-number|소수]], [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 사실을 쓰고, 차집합의 원소의 개수에는 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 2를 쓴다. 대칭 설계의 정의와 (1)에 의해 $|T| = v$이고 한 점을 담은 블록은 $k$개이므로 $|T'| = v - 1$이다. 대칭 설계의 (4)에 의해 모든 $t \in T'$에서 $|B_t \cap B_{t_0}| = \lambda$이고, 따라서 $|B_t - B_{t_0}| = k - \lambda = n$이다.

**(1)의 증명.** 대칭 설계의 (2)에 의해 $k > \lambda$이고 가정에 의해 $\lambda \ge 2$, $\lambda - 1 \ge 1$이므로 매개변수의 조건이 성립한다. $|B_{t_0}| = k$이다. 서로 다른 $x, y \in B_{t_0}$을 모두 담은 $B_t$의 첨수 $t \in T$는 $\lambda$개이고 $t_0$이 그 가운데 하나이므로, $x, y \in B_t \cap B_{t_0}$인 $t \in T'$은 $\lambda - 1$개이다. 마찬가지로 $x \in B_{t_0}$을 담은 블록 $k$개 가운데 $B_{t_0}$을 빼면 $k - 1$개이다.

**(2)의 증명.** 대칭 설계의 (2)에 의해 $\lambda(v - 2k + \lambda) = n(n - 1)$이고 $n \ge 2$이므로 $v - 2k + \lambda > 0$이다. 곧 $v - k > k - \lambda = n \ge 2$이고 매개변수의 조건이 성립한다. $|X - B_{t_0}| = v - k$이다. 서로 다른 $x, y \in X - B_{t_0}$을 모두 담은 $B_t$의 첨수는 $\lambda$개이고, $x \notin B_{t_0}$이므로 모두 $T'$에 속한다. $x, y \in B_t - B_{t_0}$인 것은 $x, y \in B_t$인 것과 같으므로 그런 $t \in T'$은 $\lambda$개이다. 마찬가지로 $x$를 담은 블록 $k$개의 첨수도 모두 $T'$에 속한다.

**(3)의 증명.** $\lambda = 1$이면 $|B_t \cap B_{t_0}| = 1$이다. $n = 1$이면 대칭 설계의 (2)에 의해 $k = v - 1$이므로 $|X - B_{t_0}| = 1$이고, $B_t - B_{t_0}$은 원소가 하나인 $X - B_{t_0}$의 부분집합이므로 $X - B_{t_0}$과 같다. 블록 설계의 블록은 원소가 $2$개 이상이고, $v \ge 3$이어서 $T' \ne \emptyset$이므로 두 족은 블록 설계가 아니다.

**(4)의 증명.** 대칭 설계의 (9)에 의해 $(X, \mathcal{L})$은 $v = m^2 + m + 1$, $k = m + 1$, $\lambda = 1$인 대칭 설계이고 $n = m \ge 2$이다. (2)에 의해 $v - k = m^2$이고 $2$-$(m^2, m, 1)$ 설계이며, 블록은 $v - 1 = m^2 + m$개, 한 점을 담은 블록은 $k = m + 1$개이다. $\lambda = 1$이므로 [[block-design|블록 설계]]의 (5)에 의해 블록이 서로 다르다.
:::

## 예시와 반례

:::example[점이 일곱 개인 대칭 설계]
$X = \{0, 1, 2, 3, 4, 5, 6\}$이고 블록이 다음 일곱 개라 합시다.

$$
\begin{aligned}
&\{2, 4, 5, 6\},\ \{0, 3, 5, 6\},\ \{0, 1, 4, 6\}, \\
&\{0, 1, 2, 5\},\ \{1, 2, 3, 6\},\ \{0, 2, 3, 4\}, \\
&\{1, 3, 4, 5\}
\end{aligned}
$$

서로 다른 두 블록은 점 두 개를 함께 담으므로 [[symmetric-design|대칭 설계]]의 (6)에 의해 대칭 $2$-$(7, 4, 2)$ 설계입니다. $\lambda = 2$이고 $n = 2$이므로 (1)과 (2)를 모두 쓸 수 있습니다. 첫 블록 $\{2, 4, 5, 6\}$을 고르고 나머지 여섯 블록을 적은 차례대로 자르면 다음과 같습니다.

$$
\begin{array}{c|c|c}
\text{블록} & \text{안} & \text{밖} \\ \hline
\{0, 3, 5, 6\} & \{5, 6\} & \{0, 3\} \\
\{0, 1, 4, 6\} & \{4, 6\} & \{0, 1\} \\
\{0, 1, 2, 5\} & \{2, 5\} & \{0, 1\} \\
\{1, 2, 3, 6\} & \{2, 6\} & \{1, 3\} \\
\{0, 2, 3, 4\} & \{2, 4\} & \{0, 3\} \\
\{1, 3, 4, 5\} & \{4, 5\} & \{1, 3\}
\end{array}
$$

안의 조각은 네 점의 두 점짜리 부분집합 여섯 개가 한 번씩 나온 것이고 $2$-$(4, 2, 1)$ 설계입니다. 밖의 조각은 세 점 $0$, $1$, $3$의 두 점짜리 부분집합 세 개가 두 번씩 나온 것이고 $2$-$(3, 2, 2)$ 설계입니다. 처음의 블록은 서로 다른데도 밖의 조각은 되풀이됩니다. 밖의 조각을 집합으로 모으면 세 개뿐이어서 $\lambda$가 $1$이 됩니다.
:::

:::counterexample[대칭이 아닌 설계에서 자르면]
$X = \{1, 2, 3, 4\}$이고 블록이 두 점짜리 부분집합 여섯 개인 $2$-$(4, 2, 1)$ 설계는 $b = 6 > 4 = v$이므로 대칭 설계가 아닙니다. 블록 $\{1, 2\}$를 고르면 $\{1, 3\}$의 밖의 조각은 $\{3\}$이고 $\{3, 4\}$의 밖의 조각은 $\{3, 4\}$입니다. 조각의 크기가 달라 설계가 되지 않습니다. 증명에서 두 블록이 언제나 점을 $\lambda$개 함께 담는다는 것을 쓴 자리가 깨진 것입니다.
:::

## 확인 질문

:::check[대칭 $2$-$(11, 5, 2)$ 설계의 유도 설계와 잔여 설계의 매개변수는 무엇입니까?]
$\lambda = 2$이고 $n = 3$입니다. (1)에 의해 유도 설계는 $2$-$(5, 2, 1)$ 설계이고, (2)에 의해 잔여 설계는 $2$-$(6, 3, 2)$ 설계입니다. 둘 다 블록이 $10$개입니다.
:::

:::check[잔여 설계가 다시 대칭 설계일 수 있습니까?]
없습니다. 잔여 설계의 블록은 $v - 1$개이고 점은 $v - k$개입니다. $k \ge 2$이므로 $v - 1 > v - k$이고, 블록이 점보다 많습니다. 유도 설계도 점이 $k$개, 블록이 $v - 1$개입니다. $n \ge 2$이면 $v - 1 > k$이므로 대칭이 아니지만, $n = 1$이고 $\lambda \ge 2$이면 $v - 1 = k$이므로 대칭입니다. $2$-$(v, v - 1, v - 2)$ 설계의 유도 설계는 $2$-$(v - 1, v - 2, v - 3)$ 설계입니다.
:::

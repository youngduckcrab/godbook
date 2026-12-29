---
title: 피셔 부등식
title_en: Fisher's Inequality
aliases: [블록 설계의 피셔 부등식, Fisher inequality, Fisher's inequality for block designs]
kind: theorem
field: combinatorics
msc: ["05B05", "05B20", "15A03"]
level: undergrad
summary: 2-(v, k, λ) 설계에는 블록이 점만큼은 있다. 곧 b ≥ v이고 r ≥ k이다. 결합행렬의 행들이 일차독립이기 때문이고, b = v이면 결합행렬은 가역이다.
proof: full
requires: [rational-numbers-field, even-and-odd, prime-number, well-ordering-principle, integer-cancellation, finite-sums-in-a-ring, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-field, rank-nullity-over-a-field, rank-of-transpose-over-a-field, finite-projective-plane, block-design, design-incidence-matrix]
sources:
  - ref: huber-coding-theory-algebraic-combinatorics
    loc: "Theorem 1.3 과 그 뒤의 말, p.11. 1.7절 Exercises 의 (8)의 풀이, p.26"
    checked: original
    note: "Theorem 1.3 은 t ≥ 2 이고 t < k < v 인 t-(v, k, λ) design 에서 b ≥ v 라는 것이다. 이 항목은 t = 2 인 경우를 k = 2 와 되풀이되는 블록까지 허용해 적는다. (8)의 풀이는 AAᵗ 의 행렬식이 rk(r − λ)^(v−1) 이어서 0 이 아니라는 것과 계수의 비교로 증명한다. 이 항목은 행렬식을 구하지 않고 제곱의 합의 등식으로 Nᵀu = 0 이면 u = 0 임을 보인다. r = λ 이면 v = k 라는 것을 쓰는 자리는 같다. p.11 은 v = b 이면 r = k 라고 덧붙인다. (2)의 일부이다."
  - ref: afp-design-theory
    loc: "Fishers_Inequality_BIBD, Fishers_Inequality.thy:161; determinant_inc_mat_square, Fishers_Inequality.thy:119. rep_value_sym, BIBD.thy:463; symmetric_condition_2, BIBD.thy:466; symmetric_bibdII, BIBD.thy:506"
    checked: original
    note: "NNᵀ 의 행렬식이 (r + λ(v − 1))(r − λ)^(v−1) 이라는 것을 보이고, 행렬식이 0 이 아니면 행의 개수가 열의 개수 이하라는 것으로 v ≤ b 를 얻는다. 블록의 모임이 중복집합이므로 되풀이되는 블록을 허용하는 것이 이 항목과 같다. rep_value_sym 은 b = v 이면 r = k 라는 것으로 (2)의 등호에, symmetric_condition_2 와 symmetric_bibdII 는 (3)의 등호에 해당한다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "2.1절 Design theory, Theorem 2.1.1, p.32 와 그 증명, p.33"
    checked: original
    note: "k < v 에서 r > λ 를 얻고, J 의 고윳값으로 NNᵀ 의 행렬식이 rk(r − λ)^(v−1) > 0 임을 보여 b ≥ v 를 얻는다. (2)의 부등식이다. k = v − 1 과 k ≤ 1 인 경우는 trivial 이라 하여 뺀다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$(X, (B_t)_{t \in T})$가 $2$-$(v, k, \lambda)$ 설계라 하자. 설계의 뜻과 블록의 개수 $b = |T|$, 한 점을 담은 블록의 개수 $r$는 [[block-design|블록 설계]]의 것이고, 같은 블록이 되풀이되어도 된다. $N \in M_{v \times b}(\mathbb{Q})$는 점과 첨수를 어떤 순서로 늘어놓은 [[design-incidence-matrix|점과 블록의 결합행렬]]이다. 계수 $\operatorname{rank}$는 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 것이고, 가역은 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 뜻이다. 다음이 성립한다.

1. (결합행렬의 계수) $u \in \mathbb{Q}^v$이고 $N^T u = 0$이면 $u = 0$이다. 따라서 $\operatorname{rank} N = v$이다.
2. (**피셔 부등식**, Fisher's inequality) $b \ge v$이고 $r \ge k$이다. $b = v$인 것은 정확히 $r = k$일 때이고, 이때 $N$은 가역이다.
3. (매개변수만의 꼴) $\lambda(v - 1) \ge k(k - 1)$이다. 등호가 성립하는 것은 정확히 $b = v$일 때이다.
:::

:::english
Let $(X, (B_t)_{t \in T})$ be a $2$-$(v, k, \lambda)$ design. The number of blocks is $b = |T|$, the number of blocks containing a point is $r$, and repeated blocks are allowed. Let $N \in M_{v \times b}(\mathbb{Q})$ be the incidence matrix of points and blocks with respect to some orderings of the points and the indices. The following hold.

1. (Rank of the incidence matrix) If $u \in \mathbb{Q}^v$ and $N^T u = 0$, then $u = 0$. Hence $\operatorname{rank} N = v$.
2. (**Fisher's inequality**) $b \ge v$ and $r \ge k$. Moreover $b = v$ if and only if $r = k$, and in that case $N$ is invertible.
3. (In terms of the parameters) $\lambda(v - 1) \ge k(k - 1)$. Equality holds if and only if $b = v$.
:::

## 직관

반 학생 $v$명이 저마다 숫자를 하나씩 비밀로 적었다고 합시다. 모둠 활동이 $b$번 있고, 활동마다 그 모둠에 든 학생들의 숫자의 합만 알려 줍니다. 학생이 점이고 모둠이 블록입니다. 모둠이 블록 설계를 이루면 이 합들만으로 모든 학생의 숫자를 알아낼 수 있습니다. 합이 모두 $0$이면 숫자도 모두 $0$이라는 (1)이 그 까닭입니다. 모르는 수 $v$개를 일차식의 값으로 모두 알아내려면 값이 적어도 $v$개 있어야 하므로 $b \ge v$입니다.

합이 모두 $0$이면 왜 숫자도 모두 $0$일까요? 합의 제곱을 모두 더하면 결합행렬의 등식에 의해 숫자의 제곱의 합의 $r - \lambda$배와, 전체 합의 제곱의 $\lambda$배가 됩니다. 둘 다 음수가 아니므로 더해서 $0$이면 둘 다 $0$입니다. 여기에는 $r - \lambda > 0$이 필요하고, 이것은 $k < v$에서 나옵니다.

(3)은 $v$, $k$, $\lambda$만으로 설계가 없다는 것을 알려 주는 조건입니다. $r$와 $b$가 정수라는 조건을 통과한 매개변수도 여기서 걸러질 수 있습니다.

## 증명

:::idea
제곱의 합의 등식에서 $N^T u = 0$이면 $u = 0$임을 얻는다. 그러면 $N^T$의 열 $v$개가 일차독립이고, 이 열들은 $\mathbb{Q}^b$의 원소이므로 $v \le b$이다. 나머지는 $bk = vr$로 옮긴다.
:::

:::hint
$N^T u = 0$을 [[design-incidence-matrix|블록 설계의 결합행렬]]의 (5)에 넣어 보세요. 오른쪽의 두 항의 부호는 무엇입니까?
:::

:::hint
$bk = vr$에서 $b \ge v$를 쓰면 $r$와 $k$의 크기를 비교할 수 있습니다.
:::

:::proof
정수의 계산과 부등식에는 [[even-and-odd|짝수와 홀수]], [[prime-number|소수]], [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 사실을 쓴다.

**(1)의 증명.** $N^T u = 0$이면 [[design-incidence-matrix|블록 설계의 결합행렬]]의 (5)에 의해
$$
(r - \lambda) \sum_{i=1}^{v} u_i^2 + \lambda \Bigl(\sum_{i=1}^{v} u_i\Bigr)^2 = 0
$$
이다. [[block-design|블록 설계]]의 (3)에 의해 $r - \lambda > 0$이고 $\lambda > 0$이다. 왼쪽의 두 항은 모두 $0$ 이상인 유리수이므로 둘 다 $0$이고, $\sum_{i=1}^{v} u_i^2 = 0$이다. 제곱은 모두 $0$ 이상이므로 모든 $i$에서 $u_i = 0$이다. [[rank-of-transpose-over-a-field|전치행렬의 계수]]의 (3)을 $N^T \in M_{b \times v}(\mathbb{Q})$에 쓰면 $\operatorname{rank} N^T = v$이고, 같은 항목의 (1)에 의해 $\operatorname{rank} N = v$이다.

**(2)의 증명.** (1)과 전치행렬의 계수의 (3)에 의해 $N^T$의 열의 개수 $v$는 행의 개수 $b$ 이하이다. 곧 $b \ge v$이다. 블록 설계의 (2)의 $bk = vr$에서 $vr = bk \ge vk$이고 $v > 0$이므로 $r \ge k$이다. $b = v$이면 $vk = vr$이고 [[integer-cancellation|정수의 소거법칙]]의 2에 의해 $r = k$이다. $r = k$이면 $bk = vk$이고 $k \ne 0$이므로 $b = v$이다. $b = v$이면 $N^T$은 정사각행렬이고, (1)과 체 위의 가역행렬의 (4)에 의해 가역이다. 그 항목의 (5)의 (iv)에 의해 $N = (N^T)^T$도 가역이다.

**(3)의 증명.** 블록 설계의 (1)에 의해 $\lambda(v - 1) = r(k - 1)$이다. $r \ge k$이고 $k - 1 > 0$이므로 $r(k - 1) \ge k(k - 1)$이고, 등호는 정확히 $r = k$일 때 성립한다. (2)에 의해 이것은 $b = v$와 같은 조건이다.
:::

## 예시와 반례

:::example[정수 조건은 통과하지만 없는 설계]
$(v, k, \lambda) = (16, 10, 3)$이라 합시다. [[block-design|블록 설계]]의 (1), (2)에서 $9r = 3 \cdot 15$이므로 $r = 5$이고, $10b = 16 \cdot 5$이므로 $b = 8$입니다. 둘 다 정수입니다. 그러나 $b = 8 < 16 = v$이므로 $2$-$(16, 10, 3)$ 설계는 없습니다. (3)으로 보면 $3 \cdot 15 = 45$가 $10 \cdot 9 = 90$보다 작습니다.
:::

:::example[두 점이 한 블록에만 함께 드는 경우]
$\lambda = 1$이면 (3)은 $v \ge k(k - 1) + 1$입니다. 블록의 크기를 정하면 점이 그만큼은 있어야 한다는 뜻입니다. $k = n + 1$($n \ge 2$)로 두면 오른쪽은 $n^2 + n + 1$입니다. 등호가 성립하는 $2$-$(n^2 + n + 1, n + 1, 1)$ 설계는 블록 설계의 (8)에 의해 [[finite-projective-plane|위수 n인 유한 사영평면]]과 같은 것이고, 점과 블록의 개수가 같습니다.
:::

:::counterexample[k < v를 빼면]
$X = \{1, 2, 3\}$이고 블록이 $X$ 하나뿐이면 서로 다른 두 점을 함께 담은 블록은 언제나 하나입니다. 그러나 $b = 1 < 3 = v$입니다. 이때는 $r = \lambda = 1$이어서 (1)의 증명의 첫 항이 사라지고, 결합행렬의 전치 $N^T = \begin{pmatrix} 1 & 1 & 1 \end{pmatrix}$에 대하여 $u = (1, -1, 0)$이 $N^T u = 0$을 만족합니다.
:::

## 확인 질문

:::check[$2$-$(25, 10, 3)$ 설계가 있습니까?]
없습니다. 있다면 $9r = 3 \cdot 24$이므로 $r = 8$이고, $10b = 25 \cdot 8$이므로 $b = 20$입니다. $b < v$이므로 (2)에 어긋납니다.
:::

:::check[블록의 크기가 $3$이고 $\lambda = 2$인 블록 설계의 점은 적어도 몇 개입니까?]
네 개입니다. $v > k = 3$이므로 $v \ge 4$이고, (3)의 $2(v - 1) \ge 6$도 $v \ge 4$라는 뜻입니다. $v = 4$이면 (3)의 등호가 성립하므로 $b = v = 4$입니다. 네 점의 세 점짜리 부분집합 네 개를 블록으로 하면 서로 다른 두 점이 블록 두 개에 함께 들므로 실제로 그런 설계입니다.
:::

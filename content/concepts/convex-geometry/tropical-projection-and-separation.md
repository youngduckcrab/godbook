---
title: 열대 볼록 껍질의 판정과 분리
title_en: Membership and Separation for Tropical Convex Hulls
aliases: [열대 사영, 열대 카라테오도리 정리, 열대 파르카스 보조정리, 열대 분리 정리, tropical projection, tropical Carathéodory theorem, tropical Farkas lemma]
kind: theorem
field: convex-geometry
msc: ["52A30", "14T10", "90C05"]
level: undergrad
summary: 한 점이 유한 개의 점의 열대 볼록 껍질에 드는지는 좌표마다 최댓값을 견주는 것으로 판정된다. 껍질의 점은 n 개 이하의 점으로 만들 수 있고, 껍질에 들지 않는 점은 열대 반공간으로 껍질과 갈라진다.
requires: [real-number-arithmetic, order-properties-of-reals, maximum-of-finite-set, tropical-semiring, tropically-convex-set]
proof: full
sources:
  - ref: develin-sturmfels-tropical-convexity
    loc: "2절, Proposition 5, p.4; 3절, 점의 type 의 정의와 Example 8, Proposition 9 와 그 증명, p.5–6"
    checked: original
    note: "(3)이 Proposition 5, (4)가 Proposition 9 이고 (1)의 사영은 그 증명의 식 (4)이다. (2)의 조건은 출처의 말로 x 의 type 의 성분이 모두 공집합이 아니라는 것이다. 예시 '껍질에 드는지 판정하기'는 평면의 세 점에 대한 type 을 구한 Example 8 과 같은 발상이다. 출처의 분리 초평면은 한 점을 가운데에 두고 작은 양수만큼 옮긴 것이고, 이 항목은 옮기지 않고 부등호가 엄격한 반공간을 쓴다. 반례 '등호를 허락한 반공간에는 x 도 들어가는 예'에서 작은 양수만큼 옮기는 것이 출처의 식 (5)와 같은 발상이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n, r$은 자연수이고 $v_1, \dots, v_r \in \mathbb{R}^n$이며 $v_{ij}$는 $v_i$의 $j$번째 성분이다. $\oplus$, $\odot$은 [[tropical-semiring|열대 연산]]이고, $P = \operatorname{tconv}\{v_1, \dots, v_r\}$은 [[tropically-convex-set|열대 볼록 껍질]]이다. 벡터 사이의 $\le$는 성분마다의 것이다. $x \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
\lambda_i(x) &= \max_{1 \le k \le n} (x_k - v_{ik}), \\
\pi(x) &= \bigoplus_{i=1}^{r} \bigl( \lambda_i(x) \odot v_i \bigr)
\end{aligned}
$$
로 둔다.

1. (사영) $\pi(x)$는 $x \le z$인 $z \in P$ 가운데 가장 작은 것이다. 곧 $\pi(x) \in P$이고 $x \le \pi(x)$이며, $z \in P$이고 $x \le z$이면 $\pi(x) \le z$이다. $x \in P$인 것은 정확히 $\pi(x) = x$일 때이다.
2. (좌표로 판정하기) $x \in P$인 것은 정확히 각 $j \in \{1, \dots, n\}$마다
   $$
   x_j - v_{ij} = \max_{1 \le k \le n} (x_k - v_{ik})
   $$
   인 $i \in \{1, \dots, r\}$가 있을 때이다.
3. (열대 카라테오도리 정리) $x \in P$이면, $n$개 이하의 원소를 갖고 공집합이 아닌 $I \subset \{1, \dots, r\}$가 있어 $x \in \operatorname{tconv}\{v_i : i \in I\}$이다.
4. (열대 파르카스 보조정리) $n \ge 2$이면 다음 가운데 정확히 하나가 성립한다.
   - (i) $x \in P$이다.
   - (ii) $j \in \{1, \dots, n\}$가 있어 모든 $i \in \{1, \dots, r\}$에서 $\min_{k \ne j} (v_{ik} - x_k) < v_{ij} - x_j$이다.

   (ii)가 성립할 때 그 $j$에 대하여 $H = \{y \in \mathbb{R}^n : \min_{k \ne j} (y_k - x_k) < y_j - x_j\}$라 하면, $H$는 열대 볼록집합이고 $P \subset H$이며 $x \notin H$이다. $n = 1$이면 언제나 $x \in P$이다.
:::

:::english
Let $v_1, \dots, v_r \in \mathbb{R}^n$ with coordinates $v_{ij}$ and let $P = \operatorname{tconv}\{v_1, \dots, v_r\}$. For $x \in \mathbb{R}^n$ put $\lambda_i(x) = \max_k (x_k - v_{ik})$ and $\pi(x) = \bigoplus_i (\lambda_i(x) \odot v_i)$; inequalities between vectors are entrywise. (1) $\pi(x)$ is the smallest $z \in P$ with $x \le z$, and $x \in P$ if and only if $\pi(x) = x$. (2) $x \in P$ if and only if for every $j$ there is an $i$ with $x_j - v_{ij} = \max_k (x_k - v_{ik})$. (3) If $x \in P$, there is a nonempty $I \subset \{1, \dots, r\}$ with at most $n$ elements such that $x \in \operatorname{tconv}\{v_i : i \in I\}$. (4) If $n \ge 2$, exactly one of the following holds: (i) $x \in P$; (ii) there is $j$ such that $\min_{k \ne j}(v_{ik} - x_k) < v_{ij} - x_j$ for all $i$. In case (ii), for such $j$ the set $H = \{y \in \mathbb{R}^n : \min_{k \ne j}(y_k - x_k) < y_j - x_j\}$ is tropically convex, $P \subset H$, and $x \notin H$. If $n = 1$, then always $x \in P$.
:::

## 직관

점 $x$를 열대 결합 $\bigoplus_i (\lambda_i \odot v_i)$로 만들고 싶다고 합시다. 최솟값을 잡으므로 $\lambda_i \odot v_i$ 하나하나가 모두 $x$ 위에 있어야 합니다. 그러면서 될 수 있는 대로 낮추고 싶으니, $v_i$를 $x$에 닿을 때까지 내린 것이 $\lambda_i(x) \odot v_i$입니다. 이렇게 내린 것들의 최솟값이 $\pi(x)$이고, 이보다 더 낮게는 만들 수 없습니다. 그래서 $\pi(x) = x$인지만 보면 됩니다.

(2)는 이것을 좌표마다 읽은 것입니다. $v_i$를 내리다가 $x$에 처음 닿는 좌표가 있습니다. 모든 좌표 $j$가 적어도 하나의 $v_i$에게 닿아야 $x$가 만들어집니다. 좌표가 $n$개뿐이므로 닿는 점도 $n$개만 고르면 되고, 이것이 (3)입니다. 보통의 카라테오도리 정리에서는 $n + 1$개가 필요한데, 열대 볼록집합은 $\mathbf{1}$ 방향을 공짜로 가지므로 실제 차원이 하나 낮습니다.

어느 좌표 $j$에 아무도 닿지 않으면 그 좌표가 바로 $x$를 떼어 놓는 까닭이 됩니다. (4)의 반공간은 $x$를 기준으로 재었을 때 $j$번째 좌표보다 낮은 좌표가 있는 점들이고, 모든 $v_i$는 거기에 들지만 $x$는 경계에 있습니다.

## 증명

:::idea
$x \le \lambda \odot v_i$인 것은 정확히 $\lambda \ge \lambda_i(x)$일 때라는 것 하나에서 모두 나온다.
:::

:::hint
$x_j - v_{ij}$가 최댓값이 아니라는 것을 $v_{ij} - x_j$에 관한 부등식으로 바꾸어 적으세요.
:::

:::proof
$\lambda$가 실수이면 $x \le \lambda \odot v_i$인 것은 모든 $k$에서 $x_k - v_{ik} \le \lambda$라는 것, 곧 $\lambda_i(x) \le \lambda$라는 것이다.

**(1)** $x \le \lambda_i(x) \odot v_i$이므로 $x \le \pi(x)$이고, 정의에 의해 $\pi(x) \in P$이다. $z = \bigoplus_i (\mu_i \odot v_i)$이고 $x \le z$이면 $i$마다 $x \le \mu_i \odot v_i$이므로 $\lambda_i(x) \le \mu_i$이다. 따라서 $\pi(x) \le z$이다. $x \in P$이면 $z = x$로 두어 $\pi(x) \le x$이므로 $\pi(x) = x$이고, 거꾸로 $\pi(x) = x$이면 $x \in P$이다.

**(2)** (1)에 의해 $x \in P$인 것은 각 $j$에서 $\min_i (\lambda_i(x) + v_{ij}) = x_j$라는 것이다. 왼쪽의 항은 모두 $x_j$ 이상이므로, 이것은 $\lambda_i(x) + v_{ij} = x_j$인 $i$가 있다는 것이다.

**(3)** $j$마다 (2)의 $i$ 가운데 가장 작은 것을 $i(j)$라 하고 $I = \{i(1), \dots, i(n)\}$이라 하자. $I$는 원소가 $n$개 이하이고, 점들 $v_i$ ($i \in I$)와 $x$에 대하여 (2)의 조건이 성립하므로 $x \in \operatorname{tconv}\{v_i : i \in I\}$이다.

**(4)** (2)에 의해 $x \notin P$인 것은 어떤 $j$가 있어 모든 $i$에서 $x_j - v_{ij} < \max_k (x_k - v_{ik})$라는 것이다. $k = j$에서는 등호이므로 이 최댓값은 $k \ne j$에서 나와야 하고, 이것은 $x_j - v_{ij} < \max_{k \ne j} (x_k - v_{ik})$와 같다. 부호를 바꾸면 (ii)이다.

$H$는 $a = -x$, $I = \{k : k \ne j\}$일 때의 부등호가 엄격한 반공간이므로 [[tropically-convex-set|열대 볼록집합]]의 (4)의 (i)에 의해 열대 볼록집합이다. (ii)는 모든 $v_i$가 $H$에 있다는 것이므로 그 항목의 (3)에 의해 $P \subset H$이다. $y = x$이면 양쪽이 모두 $0$이므로 $x \notin H$이다. $n = 1$이면 (2)의 조건은 $k = j = 1$이므로 언제나 성립한다.
:::

## 예시와 반례

:::example[껍질에 드는지 판정하기]
$v_1 = (0, 0, 0)$, $v_2 = (4, 1, 0)$이고 $x = (2, 1, 0)$이라 합시다. $x - v_1 = (2, 1, 0)$의 최댓값은 첫째 좌표에서, $x - v_2 = (-2, 0, 0)$의 최댓값은 둘째와 셋째 좌표에서 나옵니다. 모든 좌표가 나왔으므로 $x \in P$입니다.

$x' = (2, 0, 0)$이면 $x' - v_1 = (2, 0, 0)$의 최댓값은 첫째 좌표에서, $x' - v_2 = (-2, -1, 0)$의 최댓값은 셋째 좌표에서 나옵니다. 둘째 좌표가 나오지 않으므로 $x' \notin P$입니다. $\pi(x') = \min\bigl((2, 2, 2),\ (4, 1, 0)\bigr) = (2, 1, 0)$이고, $x'$과는 둘째 좌표만 다릅니다.
:::

:::counterexample[등호를 허락한 반공간에는 x 도 들어가는 예]
(4)의 $H$에서 $<$를 $\le$로 바꾸면 $x$도 들어갑니다. $x$에서 양쪽이 모두 $0$이기 때문입니다. $x$를 빼는 닫힌 반공간이 필요하면 $x$의 $j$번째 좌표를 조금 키운 $a$를 써야 합니다. $\varepsilon > 0$이 모든 $i$에서 $\min_{k \ne j}(v_{ik} - x_k) + \varepsilon \le v_{ij} - x_j$일 만큼 작으면 $\{y : \min_{k \ne j}(y_k - x_k) + \varepsilon \le y_j - x_j\}$가 그런 반공간입니다.
:::

## 확인 질문

:::check[$r = 1$일 때 (2)는 무엇을 말하는가?]
$x - v_1$의 모든 성분이 최댓값과 같다는 것, 곧 $x$가 $v_1$에 $\mathbf{1}$의 실수배를 더한 점이라는 것입니다. 한 점의 열대 볼록 껍질이 그 점을 지나는 $\mathbf{1}$ 방향의 직선이라는 말과 같습니다.
:::

:::check[(3)의 $n$을 $n - 1$로 줄일 수 있는가?]
$n = 2$에서도 줄일 수 없습니다. $v_1 = (0, 0)$, $v_2 = (2, 0)$이고 $x = (1, 0)$이면 $x - v_1 = (1, 0)$, $x - v_2 = (-1, 0)$이므로 두 점의 껍질에 들지만, $x$는 어느 한 점에 $(c, c)$를 더한 것이 아닙니다.
:::

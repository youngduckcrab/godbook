---
title: 볼록 껍질과 헬리의 정리의 예
title_en: Examples of Convex Hulls and Helly's Theorem
aliases: [정사각형의 볼록 껍질, 세로 선분을 지나는 직선, 공통 횡단선, common transversal, examples of convex hulls]
kind: proposition
field: convex-geometry
msc: ["52A35", "52A20"]
level: undergrad
summary: ℝ 의 유한집합의 볼록 껍질은 최솟값과 최댓값 사이이고, 정사각형의 네 꼭짓점의 볼록 껍질은 정사각형이며 두 삼각형으로 나뉜다. 또 세로 선분이 유한 개이고 세 개 이상일 때, 어느 세 개를 뽑아도 함께 만나는 세로가 아닌 직선이 있으면 모든 선분을 함께 만나는 직선이 있다. 둘씩으로는 부족하다.
requires: [set, subset, function, finite-set, number-of-elements-is-unique, order-properties-of-reals, maximum-of-finite-set, real-function-space, linear-map, convex-set, convex-hull-of-a-set, caratheodory-theorem-for-convex-hulls, helly-theorem]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "2.4 Radon's and Helly's Theorems and Centerpoints, Theorem 2.7 의 증명 뒤 문단, p.20; 2.1 Convex Sets, Lemma 2.1 뒤의 마지막 문단, p.12; 2.2 Carathéodory's Theorem, Theorem 2.2 의 증명 뒤 문단, p.14; 4.1 Polyhedra, H-Polytopes and V-Polytopes, 표준 n-cube 를 정하는 문단, pp.45–46"
    checked: original
    note: "출처는 헬리의 정리의 'amusing corollary' 로, 평면의 평행한 선분 n ≥ 4 개에서 어느 세 개도 한 직선과 만나면 모든 선분이 한 직선과 만난다고 적고 증명은 적지 않는다. (3)의 (i)이 같은 내용을 세로 선분과 세로가 아닌 직선으로 적은 것이고, 직선을 기울기와 절편의 점으로 바꾸어 헬리의 정리를 쓰는 증명을 붙였다. 선분이 꼭 세 개이면 가정이 곧 결론이므로 세 개 이상으로 진술한다. 출처의 2.1절은 평면의 볼록 껍질이 S 의 점을 꼭짓점으로 하는 삼각형들의 합집합이라고 적고, (2)의 (ii)는 정사각형에서 그 삼각형을 두 개로 적은 것이다. 삼각형들의 합집합이라는 말은 p.14 에도 있다. 4.1절은 성분의 절댓값이 모두 1 이하인 점의 집합을 표준 n-cube 라 하고 유한 개의 점의 볼록 껍질(V-polytope)이라고 적는다. (2)의 (i)은 성분이 0 과 1 사이인 정사각형에서 그 네 점을 밝힌 것이다."
  - ref: lebl-basic-analysis-2
    loc: "8.1.4 Convexity, Example 8.1.24, p.18; Exercise 8.1.14, p.19"
    checked: original
    note: "Example 8.1.24 는 ℝ 에서 {0, 1} 의 볼록 껍질이 [0, 1] 임을 보인다. (1)은 같은 계산을 ℝ 의 공집합이 아닌 유한집합에서 한다. Exercise 8.1.14 는 ℝ² 의 세 점 (0, 0), (0, 1), (1, 1) 의 볼록 껍질을 구하는 문제이고, (2)는 거기에 (1, 0) 을 더한 네 점의 볼록 껍질을 구한다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
볼록 껍질 $\operatorname{conv} S$는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 것이다. $\mathbb{R}^2$에서 실수 $m$, $k$에 대하여 $\{x \in \mathbb{R}^2 : x_2 = mx_1 + k\}$의 꼴인 집합을 **세로가 아닌 직선**이라 부른다. 다음이 성립한다.

1. (실수의 유한집합) $A$가 $\mathbb{R}$의 공집합이 아닌 유한 부분집합이면 벡터공간 $\mathbb{R}$에서 $\operatorname{conv} A = \{s \in \mathbb{R} : \min A \le s \le \max A\}$이다.
2. (정사각형) $A = \{(0, 0), (1, 0), (0, 1), (1, 1)\} \subseteq \mathbb{R}^2$이라 하자.
   - (i) $\operatorname{conv} A = \{x \in \mathbb{R}^2 : 0 \le x_1 \le 1,\ 0 \le x_2 \le 1\}$이다.
   - (ii) $x \in \operatorname{conv} A$이고 $x_1 + x_2 \le 1$이면 $x$는 $\{(0, 0), (1, 0), (0, 1)\}$의 볼록 껍질에 들고, $x_1 + x_2 \ge 1$이면 $\{(1, 0), (0, 1), (1, 1)\}$의 볼록 껍질에 든다.
3. (세로 선분과 만나는 직선) $I$가 원소를 세 개 이상 갖는 유한집합이고, $i \in I$마다 $a_i \le b_i$인 실수 $x_i$, $a_i$, $b_i$가 정해져 있다고 하자. $L_i = \{(x_i, s) \in \mathbb{R}^2 : a_i \le s \le b_i\}$로 둔다.
   - (i) 원소가 세 개인 모든 $J \subseteq I$에 대하여, 모든 $i \in J$에서 $L_i$와 만나는 세로가 아닌 직선이 있으면, 모든 $i \in I$에서 $L_i$와 만나는 세로가 아닌 직선이 있다.
   - (ii) 둘씩으로는 부족하다. $L_1 = \{(0, 0)\}$, $L_2 = \{(1, 0)\}$, $L_3 = \{(2, 1)\}$이면($I = \{1, 2, 3\}$), 어느 둘을 뽑아도 둘과 만나는 세로가 아닌 직선이 있지만 셋 모두와 만나는 세로가 아닌 직선은 없다.
:::

:::english
The convex hull $\operatorname{conv} S$ is as in the entry on convex hulls of subsets. In $\mathbb{R}^2$, a set of the form $\{x \in \mathbb{R}^2 : x_2 = mx_1 + k\}$ with real numbers $m$, $k$ is called a **non-vertical line**. The following hold.

1. (Finite sets of real numbers) If $A$ is a nonempty finite subset of $\mathbb{R}$, then in the vector space $\mathbb{R}$ we have $\operatorname{conv} A = \{s \in \mathbb{R} : \min A \le s \le \max A\}$.
2. (The square) Let $A = \{(0, 0), (1, 0), (0, 1), (1, 1)\} \subseteq \mathbb{R}^2$.
   - (i) $\operatorname{conv} A = \{x \in \mathbb{R}^2 : 0 \le x_1 \le 1,\ 0 \le x_2 \le 1\}$.
   - (ii) If $x \in \operatorname{conv} A$ and $x_1 + x_2 \le 1$, then $x$ lies in the convex hull of $\{(0, 0), (1, 0), (0, 1)\}$, and if $x_1 + x_2 \ge 1$, then $x$ lies in the convex hull of $\{(1, 0), (0, 1), (1, 1)\}$.
3. (Lines meeting vertical segments) Let $I$ be a finite set with at least three elements, and for each $i \in I$ let real numbers $x_i$, $a_i$, $b_i$ with $a_i \le b_i$ be given. Put $L_i = \{(x_i, s) \in \mathbb{R}^2 : a_i \le s \le b_i\}$.
   - (i) If for every $J \subseteq I$ with three elements there is a non-vertical line meeting $L_i$ for all $i \in J$, then there is a non-vertical line meeting $L_i$ for all $i \in I$.
   - (ii) Two at a time is not enough. If $L_1 = \{(0, 0)\}$, $L_2 = \{(1, 0)\}$, $L_3 = \{(2, 1)\}$ (with $I = \{1, 2, 3\}$), then any two of them are met by a non-vertical line, but no non-vertical line meets all three.
:::

## 직관

(1)과 (2)는 정의를 손으로 풀어 보는 예입니다. 직선에서는 양 끝의 두 점만으로 볼록 껍질이 정해지고, 정사각형은 대각선으로 잘라 두 삼각형으로 나누면 점마다 세 꼭짓점의 무게를 바로 적을 수 있습니다. 네 꼭짓점 가운데 셋이면 충분하다는 것은 $\mathbb{R}^2$에서의 [[caratheodory-theorem-for-convex-hulls|볼록 껍질의 카라테오도리 정리]]와 맞습니다.

(3)은 헬리의 정리를 엉뚱해 보이는 곳에 쓰는 예입니다. 측정값마다 오차 막대가 붙은 그래프를 떠올리면, 물음은 모든 오차 막대를 지나는 직선이 있는가입니다. 직선 하나는 기울기 $m$과 절편 $k$, 곧 평면의 점 $(m, k)$ 하나로 적힙니다. 막대 하나를 지난다는 조건은 $(m, k)$에 대한 부등식 두 개 $a_i \le mx_i + k \le b_i$이고, 이 부등식을 만족하는 점들은 나란한 두 직선 사이의 띠여서 볼록입니다. 그래서 "직선이 모든 막대를 지난다"는 말이 "띠들이 모두 만난다"로 바뀌고, $\mathbb{R}^2$의 헬리의 정리에 따라 셋씩만 확인하면 됩니다.

## 증명

:::idea
(1)과 (2)는 볼록 껍질이 가장 작은 볼록집합이라는 것으로 한쪽 포함을, 계수를 직접 적어 다른 쪽 포함을 얻는다. (3)은 세로가 아닌 직선을 점 $(m, k)$로 바꾸고, 선분마다 정해지는 볼록집합에 헬리의 정리를 쓴다.
:::

:::hint
(3)에서 $i$마다 $L_i$와 만나는 세로가 아닌 직선들의 $(m, k)$ 전체의 집합 $K_i \subseteq \mathbb{R}^2$를 식으로 적어 보십시오. 이 집합은 선형사상에 의한 볼록집합의 역상입니다.
:::

:::proof
**(1)의 증명.** $\alpha = \min A$, $\beta = \max A$로 두면([[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 1) $D = \{s \in \mathbb{R} : \alpha \le s \le \beta\}$는 [[convex-set|볼록집합]]의 (4)의 (b)를 만족하므로 볼록이고 $A$를 품는다. 부분집합의 볼록 껍질의 (2)의 (ii)에 의해 $\operatorname{conv} A \subseteq D$이다. 거꾸로 $s \in D$라 하자. $\alpha = \beta$이면 $s = \alpha \in A \subseteq \operatorname{conv} A$이다. $\alpha < \beta$이면 $\tau = (s - \alpha)(\beta - \alpha)^{-1}$은 $0 \le \tau \le 1$이고 $s = (1 - \tau)\alpha + \tau\beta$이다. $\alpha, \beta \in A \subseteq \operatorname{conv} A$이고 $\operatorname{conv} A$는 볼록이므로 $s \in \operatorname{conv} A$이다.

**(2)의 증명.** $Q = \{x \in \mathbb{R}^2 : 0 \le x_1 \le 1,\ 0 \le x_2 \le 1\}$이라 하자. $x, y \in Q$이고 $0 \le t \le 1$이면 $j \in \{1, 2\}$에서 $0 \le (1 - t)x_j + ty_j \le (1 - t) + t = 1$이므로 $Q$는 볼록이다. $A \subseteq Q$이므로 $\operatorname{conv} A \subseteq Q$이다. 이제 $x \in Q$라 하자. $x_1 + x_2 \le 1$이면
$$
\begin{aligned}
x = {}& (1 - x_1 - x_2)(0, 0) \\
&+ x_1(1, 0) + x_2(0, 1)
\end{aligned}
$$
이고, 세 계수는 $0$ 이상이며 합이 $1$이다. $x_1 + x_2 \ge 1$이면
$$
\begin{aligned}
x = {}& (1 - x_2)(1, 0) + (1 - x_1)(0, 1) \\
&+ (x_1 + x_2 - 1)(1, 1)
\end{aligned}
$$
이고, 역시 세 계수는 $0$ 이상이며 합이 $1$이다. 첫째 경우에 $x$는 $\{(0, 0), (1, 0), (0, 1)\}$의 볼록 껍질에, 둘째 경우에 $\{(1, 0), (0, 1), (1, 1)\}$의 볼록 껍질에 든다. 두 집합은 $A$의 부분집합이므로 부분집합의 볼록 껍질의 (2)의 (v)에 의해 어느 경우든 $x \in \operatorname{conv} A$이다. 이로써 $Q = \operatorname{conv} A$이고 (i)과 (ii)가 모두 성립한다.

**(3)의 증명.** (i) $i \in I$마다
$$
K_i = \{y \in \mathbb{R}^2 : a_i \le x_i y_1 + y_2 \le b_i\}
$$
로 둔다. $y$에서의 값이 $x_i y_1 + y_2$인 함수 $\varphi_i : \mathbb{R}^2 \to \mathbb{R}$는 [[linear-map|선형사상]]이고, $\{s \in \mathbb{R} : a_i \le s \le b_i\}$는 볼록집합의 (4)의 (b)를 만족하므로 볼록이다. $K_i$는 이 집합의 $\varphi_i$에 의한 역상이므로 볼록집합의 (2)의 (iii)에 의해 볼록이다. 실수 $m$, $k$에 대하여 직선 $\{x \in \mathbb{R}^2 : x_2 = mx_1 + k\}$의 점 가운데 첫째 성분이 $x_i$인 것은 $(x_i, mx_i + k)$뿐이므로, 이 직선이 $L_i$와 만나는 것은 정확히 $a_i \le mx_i + k \le b_i$일 때, 곧 $(m, k) \in K_i$일 때이다. 따라서 가정은 원소가 세 개인 모든 $J \subseteq I$에서 모든 $K_i$($i \in J$)에 드는 점이 있다는 말이다. $\mathbb{R}^2$에서 [[helly-theorem|헬리의 정리]]의 (1)을 쓰면 모든 $K_i$($i \in I$)에 드는 점 $(m, k)$가 있고, 직선 $\{x \in \mathbb{R}^2 : x_2 = mx_1 + k\}$는 모든 $L_i$와 만난다.

(ii) $m = 0$, $k = 0$인 직선은 $L_1$, $L_2$와, $m = \tfrac{1}{2}$, $k = 0$인 직선은 $L_1$, $L_3$과, $m = 1$, $k = -1$인 직선은 $L_2$, $L_3$과 만난다. $m$, $k$인 직선이 $L_1$, $L_2$와 만나면 $k = 0$이고 $m + k = 0$이므로 $m = k = 0$인데, 그러면 $2m + k = 0 \ne 1$이므로 $L_3$과 만나지 않는다.
:::

## 예시와 반례

:::example[오차 막대 네 개]
$x$좌표가 $0, 1, 2, 3$인 세로 선분의 끝이 차례로 $[0, 1]$, $[1, 2]$, $[1, 2]$, $[2, 3]$이라 합시다. 직선 $x_2 = \tfrac{2}{3}x_1 + \tfrac{1}{2}$의 네 자리에서의 값은 차례로 $\tfrac{1}{2}, \tfrac{7}{6}, \tfrac{11}{6}, \tfrac{5}{2}$이고 모두 해당하는 구간에 듭니다. 이 직선에 대응하는 점 $(m, k) = (\tfrac{2}{3}, \tfrac{1}{2})$은 네 띠 $K_i$ 모두에 드는 점입니다.
:::

:::counterexample[기울어진 선분과 만나는 직선]
(3)의 증명은 선분이 세로라는 것을 $K_i$가 볼록이라는 데에 씁니다. $\mathbb{R}^2$에서 $(0, -1)$과 $(1, 1)$을 잇는 기울어진 선분 $M$을 생각합시다. 직선 $x_2 = mx_1 + k$는 $k + 1$과 $m + k - 1$의 곱이 $0$ 이하일 때 $M$과 만나고, 양수일 때는 만나지 않습니다. 두 수는 $M$의 양 끝에서 직선의 높이가 끝점의 높이보다 얼마나 큰지를 나타내기 때문입니다. $(m, k) = (0, \tfrac{1}{2})$이면 곱은 $\tfrac{3}{2} \cdot (-\tfrac{1}{2}) < 0$, $(m, k) = (4, -2)$이면 $(-1) \cdot 1 < 0$이지만, 두 점의 가운데 $(2, -\tfrac{3}{4})$에서는 $\tfrac{1}{4} \cdot \tfrac{1}{4} > 0$입니다. 그래서 $M$과 만나는 직선의 $(m, k)$ 전체는 볼록이 아니고, 이런 선분이 섞이면 이 증명을 쓸 수 없습니다.
:::

## 확인 질문

:::check[같은 세로줄의 두 선분]
(3)에서 $x_i = x_j$이고 $i \ne j$인 두 선분이 있어도 됩니까? 이때 $L_i$와 $L_j$가 서로소이면 어떻게 됩니까?

---

됩니다. 증명은 $x_i$들이 서로 다르다는 것을 쓰지 않습니다. 다만 세로가 아닌 직선은 첫째 성분이 $x_i$인 점을 하나만 가지므로, $L_i$와 $L_j$가 서로소이면 둘 다와 만나는 세로가 아닌 직선이 없습니다. 그러면 $i$, $j$를 품는 $J$에서 (i)의 가정이 성립하지 않습니다.
:::

:::check[세 꼭짓점의 무게]
(2)의 (ii)를 써서 $(\tfrac{3}{4}, \tfrac{1}{2})$을 정사각형의 세 꼭짓점의 볼록 결합으로 나타내십시오.

---

$\tfrac{3}{4} + \tfrac{1}{2} \ge 1$이므로 둘째 식을 씁니다. $(\tfrac{3}{4}, \tfrac{1}{2}) = \tfrac{1}{2}(1, 0) + \tfrac{1}{4}(0, 1) + \tfrac{1}{4}(1, 1)$입니다. 첫째 성분은 $\tfrac{1}{2} + \tfrac{1}{4}$, 둘째 성분은 $\tfrac{1}{4} + \tfrac{1}{4}$입니다.
:::

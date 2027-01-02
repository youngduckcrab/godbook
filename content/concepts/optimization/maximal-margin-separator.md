---
title: 최대 마진 분리
title_en: The Maximal Margin Separator
aliases: [최대 마진 분류기, 경성 마진 서포트 벡터 기계, maximal margin classifier, hard margin support vector machine, optimal separating hyperplane]
kind: theorem
field: optimization
msc: ["68T05", "90C25", "46C05"]
level: undergrad
summary: 분리 가능한 유한한 목록에서는 마진이 가장 큰 방향이 꼭 하나 있다. 그 방향은 모든 점에서 값이 1 이상이라는 조건 아래에서 노름이 가장 작은 벡터가 주고, 가장 큰 마진은 그 노름의 역수이다. 이 벡터는 주어진 점들의 일차결합이므로 공간이 무한차원이어도 유한차원에서 찾을 수 있다.
requires: [linear-classifier-and-margin, inner-product-space, norm-in-inner-product-space, closest-point-in-a-hilbert-space, orthogonal-decomposition-of-a-hilbert-space, hilbert-space, cantor-complete-metric-space, convex-set, linear-combination-and-span, continuity-criteria, maximum-of-finite-set, standard-inner-product]
proof: full
sources:
  - ref: shashua-introduction-to-machine-learning
    loc: "4.1 Large Margin Classifier as a Quadratic Linear Programming pp.31–32, (4.1)–(4.2) p.32, 4.2 The Support Vector Machine, (4.4) p.35"
    checked: original
    note: "가장 작은 값을 1 로 맞추면 마진을 크게 하는 일이 노름을 작게 하는 일이 된다는 것과, 그렇게 얻은 문제 (4.1)–(4.2)가 여기에 있다. 출처의 문제에는 절편 b 가 있고 마진을 두 쪽의 폭 2/‖w‖ 로도 적는다. 여기서는 절편이 없다. 해가 점들의 일차결합이라는 것은 출처에서 쌍대 문제의 조건 (4.4)로 나오고, 여기서는 직교분해로 바로 보인다."
  - ref: ma-machine-learning-theory-notes
    loc: "9.4 Implicit regularization towards max-margin solutions in classification, Definition 9.24 p.117"
    checked: original
    note: "노름으로 나눈 마진의 최댓값을 정하고, 그것을 주는 단위벡터를 max-margin solution 이라 부른다. (3)의 w_* 를 노름으로 나눈 벡터가 이것이다."
  - ref: orabona-online-learning
    loc: "8.2 The Perceptron Algorithm, 마진의 문단 p.144, Remark 8.3 p.146"
    checked: original
    note: "Remark 8.3 에 모든 조건을 1 이상으로 두고 노름의 제곱을 가장 작게 하는 벡터가 나온다. p.144 는 힌지 손실의 합이 0 인 벡터의 가장 작은 노름이 마진에 반비례한다고 설명한다((3))."
  - ref: liang-statistical-learning-theory
    loc: "4.5절 Learning using kernels, Theorem 23 (representer theorem) 과 증명 pp.120–121"
    checked: original
    note: "출처는 재생핵 힐베르트 공간에서 벡터를 표본이 생성하는 부분공간의 성분과 그것과 직교하는 성분으로 나누어, 정칙화한 문제의 최소점이 표본의 일차결합임을 보인다. (2)의 첫 문장의 증명과 같은 길이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$V$는 실수 위의 [[inner-product-space|내적공간]]이고 $n$은 자연수이며, $(x_1, y_1), \dots, (x_n, y_n)$은 $V$의 라벨이 붙은 점의 목록이다. 라벨이 붙은 점의 목록, "분리한다", 분리 가능, 마진 $\operatorname{mar}$는 [[linear-classifier-and-margin|선형 분류기와 마진]]의 것이다. $\operatorname{span}(x_1, \dots, x_n)$은 $x_1, \dots, x_n$의 [[linear-combination-and-span|생성]]이다. 이 목록이 분리 가능하다고 가정하고
$$
\begin{aligned}
&W = \{w \in V : \\
&\quad \text{모든 } i \text{에서 } y_i\langle w, x_i \rangle \ge 1\}
\end{aligned}
$$
이라 하자. 다음이 성립한다.

1. (노름이 가장 작은 벡터) $W$는 공집합이 아닌 [[convex-set|볼록집합]]이고, 모든 $w \in W$에서 $\lVert w_* \rVert \le \lVert w \rVert$인 $w_* \in W$가 정확히 하나 있다. $w_* \ne 0_V$이다.
2. (점들의 일차결합) $w_* \in \operatorname{span}(x_1, \dots, x_n)$이고 $\min_i y_i\langle w_*, x_i \rangle = 1$이다.
3. (가장 큰 마진) $w \in V$이고 $w \ne 0_V$이면
   $$
   \operatorname{mar}(w) \le \operatorname{mar}(w_*) = \frac{1}{\lVert w_* \rVert}
   $$
   이다. 등호가 성립하는 것은 정확히 $w = cw_*$인 실수 $c > 0$이 있을 때이다.
4. (판정) $w \in W$가 $w_*$인 것은 정확히 모든 $v \in W$에서 $\langle w, v - w \rangle \ge 0$일 때이다.
:::

:::english
Let $V$ be a real inner product space, let $n$ be a natural number, and let $(x_1, y_1), \dots, (x_n, y_n)$ be a list of labelled points of $V$. Lists of labelled points, separating, separable lists and the margin $\operatorname{mar}$ are as in the entry on linear classifiers and margins, and $\operatorname{span}(x_1, \dots, x_n)$ is the span of $x_1, \dots, x_n$. Assume that this list is separable and put
$$
\begin{aligned}
&W = \{w \in V : \\
&\quad y_i\langle w, x_i \rangle \ge 1 \text{ for every } i\}.
\end{aligned}
$$
The following hold.

1. (The vector of smallest norm) $W$ is a nonempty convex set, and there is exactly one $w_* \in W$ with $\lVert w_* \rVert \le \lVert w \rVert$ for every $w \in W$. Moreover $w_* \ne 0_V$.
2. (A linear combination of the points) $w_* \in \operatorname{span}(x_1, \dots, x_n)$ and $\min_i y_i\langle w_*, x_i \rangle = 1$.
3. (The largest margin) If $w \in V$ and $w \ne 0_V$, then
   $$
   \operatorname{mar}(w) \le \operatorname{mar}(w_*) = \frac{1}{\lVert w_* \rVert}.
   $$
   Equality holds exactly when $w = cw_*$ for some real $c > 0$.
4. (Criterion) An element $w \in W$ is $w_*$ exactly when $\langle w, v - w \rangle \ge 0$ for every $v \in W$.
:::

## 직관

목록을 분리하는 초평면은 보통 아주 많습니다. 그 가운데 어느 점에도 바짝 붙지 않는 것, 곧 가장 가까운 점까지의 거리가 가장 큰 것을 고르고 싶습니다. 점의 위치를 조금 잘못 쟀더라도 분류가 뒤집히지 않을 여유를 가장 크게 남기는 선택입니다.

마진은 몫 $y_i\langle w, x_i \rangle / \lVert w \rVert$의 최솟값이라 그대로 다루기에는 불편합니다. $w$를 양수배해도 마진은 바뀌지 않으므로, 배수를 써서 분자의 최솟값을 $1$로 맞춥시다. 그러면 마진은 $1/\lVert w \rVert$이고, 마진을 크게 하는 일은 노름을 작게 하는 일이 됩니다. 조건 $y_i\langle w, x_i \rangle \ge 1$을 만족하는 벡터의 집합 $W$는 반공간 $n$개의 교집합이므로 볼록하고, 문제는 "볼록집합에서 원점에 가장 가까운 점 찾기"로 바뀝니다. 그런 점이 하나뿐이라는 것은 이미 아는 사실입니다.

(2)는 계산에서 중요합니다. $V$의 차원이 점의 수보다 훨씬 크거나 무한이어도, 답은 점 $n$개가 생성하는 부분공간 안에 있습니다. 점들과 수직인 성분은 어느 내적 $\langle w, x_i \rangle$에도 보탬이 되지 않으면서 노름만 늘리기 때문입니다.

## 증명

:::idea
점들이 생성하는 유한차원 부분공간에서 원점에 가장 가까운 점을 찾는다. $V$의 다른 벡터는 그 부분공간으로 사영해도 조건을 그대로 만족하고 노름은 늘지 않는다.
:::

:::hint
$S = \operatorname{span}(x_1, \dots, x_n)$이라 하고 $w = s + z$($s \in S$, $z \perp S$)로 쪼개 봅시다. $\langle w, x_i \rangle$과 $\langle s, x_i \rangle$은 어떤 사이입니까?
:::

:::hint
마진이 $m > 0$인 $w$에 대하여 $\tfrac{1}{m\lVert w \rVert}w$가 $W$에 드는지 봅시다.
:::

:::proof
**(1)과 (2)의 앞부분.** 선형 분류기와 마진의 (4)에 의해 $W \ne \emptyset$이다. $w, v \in W$이고 $0 \le t \le 1$이면 $y_i\langle (1 - t)w + tv, x_i \rangle \ge (1 - t) + t = 1$이므로 $W$는 볼록집합이다.

$S = \operatorname{span}(x_1, \dots, x_n)$이라 하자. $S$는 유한차원이므로 [[hilbert-space|힐베르트 공간]]의 (3)에 의해 내적의 제한으로 힐베르트 공간이고, 곧 칸토어 완비이다. $w \in S$를 $y_i\langle w, x_i \rangle$로 보내는 함수는 같은 항목의 (5)에 의해 연속이므로, $W \cap S$는 닫힌집합 $\{t \in \mathbb{R} : t \ge 1\}$의 역상 $n$개의 교집합이고 $S$의 닫힌집합이다([[continuity-criteria|연속과 닫힌집합]]). [[cantor-complete-metric-space|칸토어 완비인 거리공간]]의 (5)의 (i)에 의해 $W \cap S$는 칸토어 완비이다.

[[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (2)에 의해 모든 $w \in V$는 $s \in S$와 $S$의 모든 원소에 수직인 $z \in V$로 $w = s + z$로 쓰인다. $\langle z, x_i \rangle = 0$이므로 $\langle w, x_i \rangle = \langle s, x_i \rangle$이고, $\lVert w \rVert^2 = \lVert s \rVert^2 + \lVert z \rVert^2$이다. 따라서 $w \in W$이면
$$
s \in W \cap S, \qquad \lVert s \rVert \le \lVert w \rVert
$$
이고, 노름이 같은 것은 $z = 0_V$, 곧 $w \in S$일 때뿐이다. 특히 $W \cap S \ne \emptyset$이다. $W \cap S$는 볼록집합이므로 내적공간 $S$에서 [[closest-point-in-a-hilbert-space|가장 가까운 점]]의 (2)를 $x = 0_V$에 쓰면, $W \cap S$에서 노름이 가장 작은 점 $w_*$가 정확히 하나 있다. $w \in W$이면 위의 $s$에 대하여 $\lVert w_* \rVert \le \lVert s \rVert \le \lVert w \rVert$이다. $\lVert w \rVert = \lVert w_* \rVert$이면 두 부등호가 모두 등호이므로 $w = s$이고, $W \cap S$에서의 유일성에 의해 $w = w_*$이다. $0_V \notin W$이므로 $w_* \ne 0_V$이다.

**(2)의 나머지.** $m = \min_i y_i\langle w_*, x_i \rangle$이라 하면 $m \ge 1$이다. 모든 $i$에서 $y_i\langle m^{-1}w_*, x_i \rangle \ge 1$이므로 $m^{-1}w_* \in W$이고, $\lVert w_* \rVert \le m^{-1}\lVert w_* \rVert$이다. $\lVert w_* \rVert > 0$이므로 $m \le 1$이다.

**(3).** (2)에 의해 $\operatorname{mar}(w_*) = 1/\lVert w_* \rVert > 0$이다. $w \ne 0_V$이고 $m = \operatorname{mar}(w)$라 하자. $m \le 0$이면 $m < \operatorname{mar}(w_*)$이다. 이때 $w = cw_*$인 $c > 0$은 없다. 있다면 선형 분류기와 마진의 (2)에 의해 두 마진이 같을 것이기 때문이다.

$m > 0$이라 하고 $v = \tfrac{1}{m\lVert w \rVert}w$라 하자. 모든 $i$에서 $y_i\langle w, x_i \rangle \ge m\lVert w \rVert$이므로 $v \in W$이고 $\lVert v \rVert = \tfrac{1}{m}$이다. 따라서 $\tfrac{1}{m} \ge \lVert w_* \rVert$, 곧 $m \le 1/\lVert w_* \rVert$이다. 등호가 성립하면 $\lVert v \rVert = \lVert w_* \rVert$이므로 (1)에 의해 $v = w_*$이고 $w = m\lVert w \rVert w_*$이다. 거꾸로 $c > 0$이고 $w = cw_*$이면 선형 분류기와 마진의 (2)에 의해 등호가 성립한다.

**(4).** 가장 가까운 점의 (3)을 볼록집합 $W$와 $x = 0_V$에 쓰면, $w \in W$의 노름이 $W$에서 가장 작은 것은 정확히 모든 $v \in W$에서 $\langle 0_V - w, v - w \rangle \le 0$일 때이다. (1)에 의해 그런 $w$는 $w_*$뿐이다.
:::

## 예시와 반례

:::example[점 셋의 최대 마진]
$\mathbb{R}^2$에 [[standard-inner-product|표준내적]]을 주고 목록을 $((1, 2), 1)$, $((2, 0), 1)$, $((-1, 1), -1)$이라 합시다. $w = (a, b)$가 $W$의 원소일 조건은 $a + 2b \ge 1$, $2a \ge 1$, $a - b \ge 1$입니다. 첫째에 $\tfrac{1}{3}$, 셋째에 $\tfrac{2}{3}$를 곱해 더하면 $a \ge 1$이므로 $\lVert w \rVert \ge 1$이고, $(1, 0)$은 $W$의 원소이면서 노름이 $1$입니다. 따라서 $w_* = (1, 0)$이고 가장 큰 마진은 $1$입니다. 경계는 $y$축이고, 첫째와 셋째 점이 경계에서 $1$만큼, 둘째 점이 $2$만큼 떨어져 있습니다.
:::

:::example[점이 하나일 때]
$n = 1$이고 $x_1 \ne 0_V$이면 $w_* = \lVert x_1 \rVert^{-2}y_1x_1$입니다. $y_1\langle w_*, x_1 \rangle = 1$이고, $y_1\langle w, x_1 \rangle \ge 1$이면 코시–슈바르츠 부등식에서 $\lVert w \rVert \ge \lVert x_1 \rVert^{-1} = \lVert w_* \rVert$이기 때문입니다. 가장 큰 마진은 $\lVert x_1 \rVert$입니다. 점에서 원점을 지나는 초평면까지의 거리는 원점까지의 거리보다 클 수 없으므로 이보다 크게 할 수는 없습니다.
:::

:::counterexample[분리 가능하지 않은 목록]
$\mathbb{R}$에서 목록이 $(1, 1)$, $(1, -1)$이면 $W = \emptyset$입니다. 이때 $w \ne 0$인 모든 $w$에서 마진은 $-1$이고, 마진이 가장 큰 방향이 하나로 정해지지 않습니다. (3)의 유일성에는 분리 가능하다는 가정이 필요합니다.
:::

:::example[점을 하나 옮기면]
첫 예에서 둘째 점 $(2, 0)$을 $(5, 3)$으로 바꾸어도 $w_* = (1, 0)$은 그대로입니다. $\langle (1, 0), (5, 3) \rangle = 5 \ge 1$이라 조건을 여전히 만족하고, $a \ge 1$을 얻는 데는 첫째와 셋째 점만 쓰였기 때문입니다. 첫째 점 $(1, 2)$를 $(2, 2)$로 바꾸면 조건은 $2a + 2b \ge 1$, $2a \ge 1$, $a - b \ge 1$이 되고 답은 $(\tfrac{3}{4}, -\tfrac{1}{4})$로 바뀝니다. 첫째 조건에 $\tfrac{1}{8}$, 셋째 조건에 $\tfrac{1}{2}$을 곱해 더하면 $\tfrac{3}{4}a - \tfrac{1}{4}b \ge \tfrac{5}{8}$이고, 오른쪽이 $(\tfrac{3}{4}, -\tfrac{1}{4})$의 노름의 제곱이므로 코시–슈바르츠 부등식에서 이보다 짧은 벡터는 없습니다.
:::

## 확인 질문

:::check[노름이 가장 작은 벡터를 $W$ 대신 "모든 $i$에서 $y_i\langle w, x_i \rangle > 0$"인 벡터들 가운데서 찾으면 어떻게 됩니까?]
없습니다. $w$가 목록을 분리하면 $\tfrac{1}{2}w$도 분리하고 노름은 절반입니다. 노름의 하한은 $0$이지만 영벡터는 목록을 분리하지 않습니다. 조건을 $1$ 이상으로 두어 크기를 묶어야 최솟값이 있습니다.
:::

:::check[$V$가 완비가 아니어도 $w_*$가 있습니까?]
있습니다. 증명에서 완비는 유한차원 부분공간 $S$에만 썼고, 유한차원 내적공간은 언제나 칸토어 완비입니다. 점이 유한 개라는 것이 여기서 쓰입니다.
:::

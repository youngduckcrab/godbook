---
title: 선형 분류기와 마진
title_en: Linear Classifiers and Margins
aliases: [선형 분류기, 마진, 힌지 손실, 분리 가능한 목록, linear classifier, margin, hinge loss, linearly separable, separating hyperplane]
kind: definition
field: optimization
msc: ["68T05", "90C25"]
level: undergrad
summary: 내적의 부호로 두 가지 라벨을 나누는 규칙을 선형 분류기라 하고, 라벨이 붙은 점들이 경계가 되는 초평면에서 얼마나 떨어져 있는지를 마진이라 한다. 마진이 점과 초평면 사이의 거리임을 확인하고, 분리 가능하다는 말의 여러 꼴과 절편을 없애는 방법, 틀림을 위에서 누르는 힌지 손실을 정리한다.
requires: [supervised-learning-problem, inner-product-space, norm-in-inner-product-space, cauchy-schwarz-inequality, orthogonal-complement, distance-to-a-set, maximum-of-finite-set, absolute-value, lipschitz-continuity, convex-function, finite-sum-of-reals, standard-inner-product]
sources:
  - ref: ma-machine-learning-theory-notes
    loc: "5.1.2 Formalizing margin theory, Definition 5.1, Definition 5.2 p.47, 9.4 Implicit regularization towards max-margin solutions in classification, Definition 9.22, Definition 9.23 과 각주 4 p.117"
    checked: original
    note: "Definition 5.1 은 가설의 값에 라벨을 곱한 수를 마진이라 하고 부호가 맞는 점에서만 정의한다. Definition 5.2 는 그 최솟값이다. 둘 다 노름으로 나누지 않은 수이다. Definition 9.23 은 분리 가능한 자료에서 노름으로 나눈 것을 normalized margin 이라 하고, 각주 4 는 벡터를 상수배해도 그 값이 같다고 적는다((2)). 이 항목은 노름으로 나눈 것만 마진이라 부르고 음수인 경우도 정의한다."
  - ref: shashua-introduction-to-machine-learning
    loc: "4 Support Vector Machines and Kernel Functions 의 머리글과 4.1 Large Margin Classifier as a Quadratic Linear Programming p.31, (4.2) p.32"
    checked: original
    note: "노름으로 나눈 마진과, 점과 초평면 사이의 거리의 식, 크기를 맞추어 조건을 1 이상으로 쓰는 것이 여기에 있다. 출처의 초평면에는 절편 b 가 있다. (3)의 거리의 식은 출처가 증명 없이 적으며 여기서 증명한다."
  - ref: orabona-online-learning
    loc: "8.2 The Perceptron Algorithm, 힌지 손실의 문단 p.143, 점과 초평면의 거리 p.144"
    checked: original
    note: "힌지 손실이 틀림의 수를 위에서 누르는 볼록함수라는 것과, 내적이 0 이면 어느 라벨에서도 틀린 것으로 세는 약속(Algorithm 8.2)이 여기에 있다."
  - ref: hazan-online-convex-optimization
    loc: "2.5 Example: Support Vector Machine Training, (2.7) 과 그림 2.4 pp.34–35"
    checked: original
    note: "틀리는 점의 개수를 최소화하는 문제 (2.7)을 적고, 그 손실을 볼록함수인 힌지 손실로 바꾼다. 그림 2.4 는 두 손실을 마진의 함수로 견준다((6))."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$V$는 실수 위의 [[inner-product-space|내적공간]]이고 $\langle \cdot, \cdot \rangle$은 그 내적, $\lVert \cdot \rVert$는 [[norm-in-inner-product-space|내적공간의 노름]]이다. $n$은 자연수이다. 유한집합의 최솟값은 [[maximum-of-finite-set|유한집합의 최댓값과 최솟값]]의 것이고, $\operatorname{dist}$는 거리 $\lVert x - z \rVert$에 대한 [[distance-to-a-set|점과 집합 사이의 거리]], $\{w\}^\perp$는 [[orthogonal-complement|직교 여공간]]의 것이다.

**라벨이 붙은 점의 목록.** $x_1, \dots, x_n \in V$이고 $y_1, \dots, y_n \in \{1, -1\}$일 때 $(x_1, y_1), \dots, (x_n, y_n)$을 $V$의 **라벨이 붙은 점의 목록**이라 하고, $y_i$를 $x_i$의 **라벨**(label)이라 한다. 같은 점이 여러 번 나와도 되고, 그 라벨이 서로 달라도 된다. 이것은 [[supervised-learning-problem|학습 문제와 위험]]에서 $X = V$, $Y = \{1, -1\}$로 둔 길이 $n$인 표본과 같은 것이다.

**선형 분류기.** $w \in V$에 대하여, $\langle w, x \rangle > 0$이면 $h_w(x) = 1$, $\langle w, x \rangle \le 0$이면 $h_w(x) = -1$로 정한 함수 $h_w : V \to \{1, -1\}$을 $w$가 정하는 **선형 분류기**(linear classifier)라 한다. $x \in V$와 $y \in \{1, -1\}$에 대하여 $w$가 $(x, y)$에서 **틀린다**는 것은 정확히 $y\langle w, x \rangle \le 0$일 때이다. 따라서 $\langle w, x \rangle = 0$이면 어느 라벨에서도 틀린 것으로 센다.

**마진.** $w \ne 0_V$일 때, 위의 목록에서 $w$의 **마진**(margin)을
$$
\operatorname{mar}(w) = \min_{1 \le i \le n} \frac{y_i\langle w, x_i \rangle}{\lVert w \rVert}
$$
로 정한다. 마진은 음수일 수 있다. 모든 $i$에서 $y_i\langle w, x_i \rangle > 0$이면 $w$가 목록을 **분리한다**고 하고, 목록을 분리하는 $w \in V$가 있으면 목록이 **분리 가능**(separable)하다고 한다.

**힌지 손실.** 실수 $t$에 대하여 $\operatorname{hinge}(t) = \max\{0, 1 - t\}$로 정한 함수 $\operatorname{hinge} : \mathbb{R} \to \mathbb{R}$를 **힌지 손실**(hinge loss)이라 한다.

다음이 성립한다. 아래에서 $w \in V$이고, 목록은 위의 것이다.

1. (틀림과 분류기) $x \in V$, $y \in \{1, -1\}$이라 하자. $h_w(x) \ne y$이면 $w$는 $(x, y)$에서 틀린다. $\langle w, x \rangle \ne 0$이면 그 역도 성립한다.
2. (마진의 성질) $w \ne 0_V$라 하자. $w$가 목록을 분리하는 것은 정확히 $\operatorname{mar}(w) > 0$일 때이다. $c > 0$이 실수이면 $\operatorname{mar}(cw) = \operatorname{mar}(w)$이다. 또 모든 $i$에서 $\operatorname{mar}(w) \le \lVert x_i \rVert$이다.
3. (마진은 거리) $w \ne 0_V$이고 $x \in V$이면
   $$
   \operatorname{dist}\bigl(x, \{w\}^\perp\bigr) = \frac{|\langle w, x \rangle|}{\lVert w \rVert}
   $$
   이고, 점 $x - \lVert w \rVert^{-2}\langle w, x \rangle w$가 $\{w\}^\perp$의 원소로서 이 거리를 준다. 따라서 $w$가 목록을 분리하면 $\operatorname{mar}(w)$는 $n$개의 수 $\operatorname{dist}(x_i, \{w\}^\perp)$의 최솟값이다.
4. (분리 가능의 여러 꼴) 다음 셋은 서로 같은 말이다.
   - (a) 목록이 분리 가능하다.
   - (b) 모든 $i$에서 $y_i\langle v, x_i \rangle \ge 1$인 $v \in V$가 있다.
   - (c) $\lVert u \rVert = 1$인 $u \in V$와 실수 $\gamma > 0$이 있어 모든 $i$에서 $y_i\langle u, x_i \rangle \ge \gamma$이다.

   목록이 분리 가능하면 모든 $i$에서 $x_i \ne 0_V$이고, $x_i = x_j$이면 $y_i = y_j$이다.
5. (절편 없애기) $V \times \mathbb{R}$에 성분별 덧셈과 스칼라배, 그리고 $\langle (x, s), (x', s') \rangle = \langle x, x' \rangle + ss'$을 주면 실수 위의 내적공간이다. $w, x \in V$이고 $b$가 실수이면 $\langle (w, b), (x, 1) \rangle = \langle w, x \rangle + b$이다. 따라서 모든 $i$에서 $y_i(\langle w, x_i \rangle + b) > 0$인 $w \in V$와 실수 $b$가 있는 것은 정확히 목록 $((x_1, 1), y_1), \dots, ((x_n, 1), y_n)$이 $V \times \mathbb{R}$에서 분리 가능할 때이다.
6. (힌지 손실) $\operatorname{hinge}$는 $0$ 이상이고 단조감소인 볼록함수이며 $1$이 립시츠 상수이다. $\operatorname{hinge}(t) = 0$인 것은 정확히 $t \ge 1$일 때이고, $\operatorname{hinge}(t) \ge 1$인 것은 정확히 $t \le 0$일 때이다. 따라서 목록에서 $w$가 틀리는 번호 $i$의 개수는
   $$
   \sum_{i=1}^{n} \operatorname{hinge}\bigl(y_i\langle w, x_i \rangle\bigr)
   $$
   이하이다.
:::

:::english
Let $V$ be a real inner product space with inner product $\langle \cdot, \cdot \rangle$ and norm $\lVert \cdot \rVert$, and let $n$ be a natural number. Minima of finite sets, the distance $\operatorname{dist}$ from a point to a set (for the distance $\lVert x - z \rVert$) and the orthogonal complement $\{w\}^\perp$ are as in the entries on those notions.

**Lists of labelled points.** If $x_1, \dots, x_n \in V$ and $y_1, \dots, y_n \in \{1, -1\}$, then $(x_1, y_1), \dots, (x_n, y_n)$ is called a **list of labelled points** of $V$, and $y_i$ is the **label** of $x_i$. A point may occur several times, even with different labels. This is the same as a sample of length $n$ in the sense of the entry on supervised learning problems, with $X = V$ and $Y = \{1, -1\}$.

**Linear classifiers.** For $w \in V$ let $h_w : V \to \{1, -1\}$ be given by $h_w(x) = 1$ if $\langle w, x \rangle > 0$ and $h_w(x) = -1$ if $\langle w, x \rangle \le 0$. It is called the **linear classifier** given by $w$. For $x \in V$ and $y \in \{1, -1\}$ we say that $w$ **errs** at $(x, y)$ exactly when $y\langle w, x \rangle \le 0$. So if $\langle w, x \rangle = 0$, it counts as an error for either label.

**Margin.** For $w \ne 0_V$ the **margin** of $w$ on the list above is
$$
\operatorname{mar}(w) = \min_{1 \le i \le n} \frac{y_i\langle w, x_i \rangle}{\lVert w \rVert}.
$$
It may be negative. If $y_i\langle w, x_i \rangle > 0$ for every $i$, we say that $w$ **separates** the list, and the list is **separable** if some $w \in V$ separates it.

**Hinge loss.** The function $\operatorname{hinge} : \mathbb{R} \to \mathbb{R}$, $\operatorname{hinge}(t) = \max\{0, 1 - t\}$, is called the **hinge loss**.

The following hold, for $w \in V$ and the list above.

1. (Errors and the classifier) Let $x \in V$ and $y \in \{1, -1\}$. If $h_w(x) \ne y$, then $w$ errs at $(x, y)$. If $\langle w, x \rangle \ne 0$, the converse holds as well.
2. (Properties of the margin) Let $w \ne 0_V$. Then $w$ separates the list exactly when $\operatorname{mar}(w) > 0$. If $c > 0$ is real, then $\operatorname{mar}(cw) = \operatorname{mar}(w)$. Moreover $\operatorname{mar}(w) \le \lVert x_i \rVert$ for every $i$.
3. (The margin is a distance) If $w \ne 0_V$ and $x \in V$, then
   $$
   \operatorname{dist}\bigl(x, \{w\}^\perp\bigr) = \frac{|\langle w, x \rangle|}{\lVert w \rVert},
   $$
   and the point $x - \lVert w \rVert^{-2}\langle w, x \rangle w$ of $\{w\}^\perp$ attains this distance. Hence if $w$ separates the list, $\operatorname{mar}(w)$ is the smallest of the $n$ numbers $\operatorname{dist}(x_i, \{w\}^\perp)$.
4. (Forms of separability) The following are equivalent.
   - (a) The list is separable.
   - (b) There is $v \in V$ with $y_i\langle v, x_i \rangle \ge 1$ for every $i$.
   - (c) There are $u \in V$ with $\lVert u \rVert = 1$ and a real $\gamma > 0$ with $y_i\langle u, x_i \rangle \ge \gamma$ for every $i$.

   If the list is separable, then $x_i \ne 0_V$ for every $i$, and $x_i = x_j$ implies $y_i = y_j$.
5. (Removing the intercept) With componentwise addition and scalar multiplication and $\langle (x, s), (x', s') \rangle = \langle x, x' \rangle + ss'$, the set $V \times \mathbb{R}$ is a real inner product space. For $w, x \in V$ and real $b$ we have $\langle (w, b), (x, 1) \rangle = \langle w, x \rangle + b$. Hence there are $w \in V$ and a real $b$ with $y_i(\langle w, x_i \rangle + b) > 0$ for every $i$ exactly when the list $((x_1, 1), y_1), \dots, ((x_n, 1), y_n)$ is separable in $V \times \mathbb{R}$.
6. (Hinge loss) The function $\operatorname{hinge}$ is nonnegative, decreasing and convex, and $1$ is a Lipschitz constant of it. We have $\operatorname{hinge}(t) = 0$ exactly when $t \ge 1$, and $\operatorname{hinge}(t) \ge 1$ exactly when $t \le 0$. Hence the number of indices $i$ at which $w$ errs on the list is at most
   $$
   \sum_{i=1}^{n} \operatorname{hinge}\bigl(y_i\langle w, x_i \rangle\bigr).
   $$
:::

## 직관

편지가 광고인지 아닌지, 사진에 고양이가 있는지 없는지처럼 답이 둘 가운데 하나인 문제를 생각합시다. 자료 하나를 벡터 $x$로 적고 답을 $1$이나 $-1$로 적으면, 가장 단순한 규칙은 벡터 $w$ 하나를 정해 $\langle w, x \rangle$의 부호로 답하는 것입니다. $w \ne 0_V$이면 $w$와 수직인 초평면 $\{w\}^\perp$가 공간을 둘로 나누고, $w$가 가리키는 쪽에 $1$, 반대쪽에 $-1$을 답하는 셈입니다.

라벨을 $0$과 $1$이 아니라 $1$과 $-1$로 적는 까닭은 곱셈 한 번으로 맞고 틀림을 볼 수 있기 때문입니다. $y\langle w, x \rangle$가 양수이면 부호가 맞은 것이고, 음수이면 틀린 것입니다. 꼭 $0$이면 점이 경계 위에 있어 어느 쪽이라고 말하지 못한 것이므로 틀린 것으로 셉니다. 이렇게 세면 라벨을 바꾸는 일과 점을 $-x$로 바꾸는 일이 같아져서, 뒤의 증명에서 라벨을 따로 다루지 않아도 됩니다.

$y\langle w, x \rangle$의 크기만으로는 얼마나 여유 있게 맞혔는지 알 수 없습니다. $w$를 열 배로 늘이면 이 수도 열 배가 되지만 분류기는 그대로이기 때문입니다. $\lVert w \rVert$로 나누면 이 눈속임이 사라지고, (3)이 말하듯 점에서 경계까지의 거리가 남습니다. 마진은 그 가운데 가장 작은 거리입니다.

힌지 손실은 틀렸으면 $1$ 이상, 맞혔더라도 여유가 모자라면 그만큼을 벌로 매기고, 값이 $1$을 넘으면 벌을 주지 않습니다. 틀린 개수는 $w$가 움직일 때 계단처럼 뛰지만, 힌지 손실의 합은 볼록해서 최소화하기 쉽습니다.

## 성질의 증명

:::proof
**(1).** $h_w(x) \ne y$라 하자. $y = 1$이면 $h_w(x) = -1$이므로 $\langle w, x \rangle \le 0$이고 $y\langle w, x \rangle \le 0$이다. $y = -1$이면 $h_w(x) = 1$이므로 $\langle w, x \rangle > 0$이고 $y\langle w, x \rangle < 0$이다. 거꾸로 $\langle w, x \rangle \ne 0$이고 $y\langle w, x \rangle \le 0$이면 $y\langle w, x \rangle < 0$이므로 $y = 1$일 때 $\langle w, x \rangle < 0$, $y = -1$일 때 $\langle w, x \rangle > 0$이고, 어느 때나 $h_w(x) = -y$이다.

**(2).** $\lVert w \rVert > 0$이므로 $y_i\langle w, x_i \rangle > 0$인 것은 $y_i\langle w, x_i \rangle / \lVert w \rVert > 0$인 것과 같다. 유한집합의 최솟값의 (5)에 의해 모든 $i$에서 그렇다는 것은 최솟값이 양수라는 것과 같다. $c > 0$이면 $y_i\langle cw, x_i \rangle = c\,y_i\langle w, x_i \rangle$이고 $\lVert cw \rVert = c\lVert w \rVert$이므로 몫이 같다. 마지막으로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 $y_i\langle w, x_i \rangle \le |\langle w, x_i \rangle| \le \lVert w \rVert\,\lVert x_i \rVert$이다.

**(3).** $p = x - \lVert w \rVert^{-2}\langle w, x \rangle w$라 하자. $\langle w, p \rangle = \langle w, x \rangle - \lVert w \rVert^{-2}\langle w, x \rangle\lVert w \rVert^2 = 0$이므로 $p \in \{w\}^\perp$이고, $\lVert x - p \rVert = \lVert w \rVert^{-2}|\langle w, x \rangle|\,\lVert w \rVert = |\langle w, x \rangle| / \lVert w \rVert$이다. $z \in \{w\}^\perp$이면 $\langle w, z \rangle = 0$이므로
$$
\begin{aligned}
|\langle w, x \rangle| &= |\langle w, x - z \rangle| \\
&\le \lVert w \rVert\,\lVert x - z \rVert
\end{aligned}
$$
이고, $\lVert x - z \rVert \ge \lVert x - p \rVert$이다. 따라서 하한은 $\lVert x - p \rVert$이다. $w$가 목록을 분리하면 $y_i\langle w, x_i \rangle = |\langle w, x_i \rangle|$이므로 마진의 정의에서 마지막 주장을 얻는다.

**(4).** (a)를 가정하고 $w$가 목록을 분리한다고 하자. $m = \min_i y_i\langle w, x_i \rangle$은 양수이고 $v = m^{-1}w$는 (b)를 만족한다. (b)를 가정하자. $y_1\langle v, x_1 \rangle \ge 1$이므로 $v \ne 0_V$이고, $u = \lVert v \rVert^{-1}v$와 $\gamma = \lVert v \rVert^{-1}$은 (c)를 만족한다. (c)이면 $u$가 목록을 분리한다.

$w$가 목록을 분리한다고 하자. $\langle w, 0_V \rangle = 0$이므로 $x_i \ne 0_V$이다. $x_i = x_j$이면 $y_i$와 $y_j$는 모두 $\langle w, x_i \rangle$와 부호가 같다.

**(5).** 성분별 연산으로 $V \times \mathbb{R}$가 벡터공간의 공리를 만족하는 것은 $V$와 $\mathbb{R}$의 공리에서 성분마다 나온다. 주어진 식은 두 성분의 내적의 합이므로 대칭이고 각 자리에 대하여 선형이다. $\langle (x, s), (x, s) \rangle = \lVert x \rVert^2 + s^2 \ge 0$이고, 이것이 $0$이면 $\lVert x \rVert = 0$이고 $s = 0$이므로 $(x, s)$는 영벡터이다. $s = b$, $s' = 1$을 넣으면 둘째 주장이고, $V \times \mathbb{R}$의 원소는 모두 $(w, b)$의 꼴이므로 마지막 주장을 얻는다.

**(6).** $\operatorname{hinge}$는 값이 늘 $0$인 함수와 $t$에서의 값이 $1 - t$인 아핀 함수의 최댓값이므로, [[convex-function|볼록함수]]의 (5)의 (i)과 (2)의 (ii)에 의해 볼록이다. $s \le t$이면 $1 - t \le 1 - s$이므로 $\operatorname{hinge}(t) \le \operatorname{hinge}(s)$이고, $1 - s = (1 - t) + (t - s) \le \operatorname{hinge}(t) + (t - s)$이고 $0 \le \operatorname{hinge}(t) + (t - s)$이므로 $\operatorname{hinge}(s) \le \operatorname{hinge}(t) + (t - s)$이다. 두 부등식에서 $|\operatorname{hinge}(s) - \operatorname{hinge}(t)| \le |s - t|$이고, 이것이 [[lipschitz-continuity|립시츠 상수]]가 $1$이라는 말이다. $\max\{0, 1 - t\} = 0$인 것은 정확히 $1 - t \le 0$일 때이고, $\max\{0, 1 - t\} \ge 1$인 것은 정확히 $1 - t \ge 1$일 때이다. 마지막 합의 항은 모두 $0$ 이상이고, $w$가 틀리는 번호의 항은 $1$ 이상이다.
:::

## 예시와 반례

:::example[마진이 다른 두 벡터]
$V = \mathbb{R}^2$에 [[standard-inner-product|표준내적]]을 주고, 목록을 $((1, 2), 1)$, $((2, 0), 1)$, $((-1, 1), -1)$이라 합시다. $w = (2, 1)$에서 $y_i\langle w, x_i \rangle$은 차례로 $4$, $4$, $1$이고 $\lVert w \rVert = \sqrt{5}$이므로 마진은 $\tfrac{1}{\sqrt{5}} \approx 0.447$입니다. $w' = (1, 0)$에서는 $1$, $2$, $1$이고 마진은 $1$입니다. 두 벡터 모두 목록을 분리하지만, 경계에서 가장 가까운 점까지의 거리는 $w'$ 쪽이 두 배가 넘습니다. 노름으로 나누지 않은 수만 보면 가장 작은 값이 둘 다 $1$이라 이 차이가 보이지 않습니다.
:::

:::example[절편이 있어야 나뉘는 목록]
$V = \mathbb{R}$에서 목록을 $(1, 1)$, $(2, -1)$이라 합시다. $w > 0$이면 둘째에서, $w \le 0$이면 첫째에서 틀리므로 분리 가능하지 않습니다. 절편을 쓰면 $-1 \cdot x + \tfrac{3}{2}$의 값이 $\tfrac{1}{2}$, $-\tfrac{1}{2}$이므로 나뉩니다. (5)대로 한 차원을 늘린 목록 $((1, 1), 1)$, $((2, 1), -1)$은 $(-1, \tfrac{3}{2})$이 분리합니다.
:::

:::counterexample[절편을 없앤 뒤의 마진]
바로 앞의 예에서 두 점은 경계점 $\tfrac{3}{2}$에서 $\tfrac{1}{2}$만큼 떨어져 있습니다. 그런데 늘린 공간에서 $(-1, \tfrac{3}{2})$의 마진은 $\tfrac{1}{2} \big/ \tfrac{\sqrt{13}}{2} = \tfrac{1}{\sqrt{13}} \approx 0.277$입니다. (5)는 분리 가능하다는 것만 옮기고, 마진의 크기는 옮기지 않습니다. 늘린 공간에서는 $b$도 노름에 들어가기 때문입니다.
:::

:::counterexample[대각선으로 마주 보는 네 점]
$\mathbb{R}^2$에서 $(1, 1)$과 $(-1, -1)$의 라벨이 $1$이고 $(1, -1)$과 $(-1, 1)$의 라벨이 $-1$이라 합시다. 어떤 $w$와 $b$에서도 네 수 $y_i(\langle w, x_i \rangle + b)$의 합은 $0$입니다. $y_ix_i$의 합이 영벡터이고 $y_i$의 합이 $0$이기 때문입니다. 네 수가 모두 양수일 수 없으므로 절편을 써도 분리되지 않습니다.
:::

:::counterexample[점이 끝없이 많을 때]
목록을 유한하게 둔 것은 최솟값이 있게 하려는 것입니다. $\mathbb{R}$의 점 $1, \tfrac{1}{2}, \tfrac{1}{3}, \dots$의 라벨이 모두 $1$이면 $w = 1$은 모든 점에서 맞히지만, 점에서 $0$까지의 거리의 하한은 $0$입니다. 이때는 모든 점에서 $y\langle w, x \rangle \ge 1$인 $w$가 없습니다.
:::

## 확인 질문

:::check[영벡터가 정하는 선형 분류기는 어떤 함수이고, 몇 번 틀립니까?]
$h_{0_V}$는 모든 점에서 $-1$을 답합니다. 그러나 $\langle 0_V, x \rangle = 0$이므로 약속에 따라 라벨이 무엇이든 틀린 것으로 셉니다. 라벨이 $-1$인 점에서 $h_{0_V}(x) = y$인데도 틀린 것으로 세므로, (1)의 역에는 $\langle w, x \rangle \ne 0$이라는 가정이 필요합니다.
:::

:::check[$w$가 목록을 분리하면 힌지 손실의 합은 $0$입니까?]
아닙니다. $y_i\langle w, x_i \rangle$이 $0$과 $1$ 사이이면 맞혔어도 벌이 있습니다. 다만 $m = \min_i y_i\langle w, x_i \rangle$일 때 $m^{-1}w$로 바꾸면 모든 값이 $1$ 이상이 되어 합이 $0$이 됩니다. 크기를 바꾸면 분류기는 그대로이지만 힌지 손실은 바뀝니다.
:::

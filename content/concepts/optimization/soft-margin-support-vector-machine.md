---
title: 부드러운 마진의 서포트 벡터 기계
title_en: The Soft Margin Support Vector Machine
aliases: [서포트 벡터 기계, 연성 마진 서포트 벡터 기계, support vector machine, SVM, soft margin, dual of the support vector machine]
kind: theorem
field: optimization
msc: ["68T05", "90C25", "90C46"]
level: undergrad
summary: 분리되지 않는 목록에서도 쓸 수 있도록, 노름의 제곱과 힌지 손실의 합을 함께 작게 하는 문제를 푼다. 최소점은 꼭 하나 있고, 계수를 상자 안에서 고르는 쌍대 문제와 최적값이 같다. 쌍대 문제의 해가 최소점을 점들의 일차결합으로 적어 주고, 계수의 크기가 그 점에서의 값이 1 보다 큰지 작은지를 알려 준다.
requires: [linear-classifier-and-margin, maximal-margin-separator, margin-and-distance-to-convex-hull, inner-product-space, norm-in-inner-product-space, finite-sum-of-reals, finite-sum-of-vectors, linearity-and-order-of-finite-sums, heine-borel-in-rn, strongly-convex-function, kkt-with-affine-constraints, standard-inner-product]
proof: full
sources:
  - ref: shashua-introduction-to-machine-learning
    loc: "4.1 Large Margin Classifier as a Quadratic Linear Programming, (4.3) p.32, 4.2 The Support Vector Machine pp.34–36, (4.4)–(4.7) p.35, 4.3 The Kernel Trick pp.36–37"
    checked: original
    note: "출처는 어긋남을 나타내는 변수를 따로 둔 문제 (4.3)의 라그랑지언을 미분해 쌍대 문제 (4.7)을 얻는다. 출처의 분류기에는 절편 b 가 있어 라벨을 곱한 계수의 합이 0 이라는 조건이 더 붙고, 이 항목에는 절편이 없어 그 조건이 없다. 상수 C 는 출처의 ν 이다. 계수의 크기로 점을 나누는 (3)은 p.35 의 목록과 같은 내용이며, 출처의 목록은 계수가 0 이면 점이 경계 위에 있지 않고 계수가 ν 이면 마진이 모자란 점이라고 적는데 경계 위의 점에서도 두 값이 나올 수 있다(예시 '계수가 두 끝에 있는 경계 위의 점'). p.36 은 점들의 내적으로 만든 행렬이 양의 정부호라고 적고 4.3 절은 양의 준정부호라고 적는다. 점들이 일차종속이면 이 행렬은 양의 준정부호이고 양의 정부호가 아니다. 여기서는 (1)의 등식으로 미분과 라그랑지언 없이 증명한다."
  - ref: hazan-online-convex-optimization
    loc: "2.5 Example: Support Vector Machine Training, (2.8) pp.35–36"
    checked: original
    note: "(2.8)은 힌지 손실의 평균의 λ 배와 노름의 제곱의 반을 더한 것을 최소화하는 문제이고, 절편이 없다. λ 를 Cn 으로 두면 이 항목의 J 가 된다. 출처는 이것을 부분기울기법으로 푼다."
  - ref: liang-statistical-learning-theory
    loc: "4.5절 Learning using kernels, Example 15 (SVM classification), (383), (384) p.122"
    checked: original
    note: "힌지 손실의 합과 노름의 제곱의 λ/2 배를 더한 문제 (383)과 쌍대 문제 (384)를 재생핵 힐베르트 공간에서 유도 없이 적는다. (384)의 계수에는 0 이상 1/λ 이하라는 조건이 있으며, 1/λ 이 이 항목의 C 에 해당한다. 라벨을 곱한 계수의 합이 0 이라는 조건도 적혀 있는데, 절편이 없는 이 항목의 쌍대 문제에는 그 조건이 없다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$V$는 실수 위의 [[inner-product-space|내적공간]]이고 $n$은 자연수이며, $(x_1, y_1), \dots, (x_n, y_n)$은 $V$의 라벨이 붙은 점의 목록이다. 분리 가능하다고 가정하지 않는다. 힌지 손실 $\operatorname{hinge}$는 [[linear-classifier-and-margin|선형 분류기와 마진]]의 것이다. $z_i = y_ix_i$로 두고, $C > 0$을 실수라 하자. $w \in V$에서
$$
\begin{aligned}
&J(w) = \tfrac{1}{2}\lVert w \rVert^2 \\
&\quad + C\sum_{i=1}^{n} \operatorname{hinge}\bigl(y_i\langle w, x_i \rangle\bigr)
\end{aligned}
$$
로 정한 함수 $J : V \to \mathbb{R}$를 최소화하는 문제를 **부드러운 마진의 서포트 벡터 기계**(soft margin support vector machine)라 한다. 또
$$
\begin{aligned}
B &= \{\alpha \in \mathbb{R}^n : \\
&\qquad \text{모든 } i \text{에서 } 0 \le \alpha_i \le C\}
\end{aligned}
$$
라 하고, $\alpha \in B$에서
$$
\begin{aligned}
v_\alpha &= \alpha_1z_1 + \cdots + \alpha_nz_n, \\
D(\alpha) &= \sum_{i=1}^{n} \alpha_i - \tfrac{1}{2}\lVert v_\alpha \rVert^2
\end{aligned}
$$
으로 둔다. $D : B \to \mathbb{R}$를 최대화하는 문제를 이 문제의 **쌍대 문제**라 한다. 다음이 성립한다.

1. (두 값의 차) 모든 $w \in V$와 $\alpha \in B$에서
   $$
   \begin{aligned}
   &J(w) - D(\alpha) = \tfrac{1}{2}\lVert w - v_\alpha \rVert^2 \\
   &\quad + \sum_{i=1}^{n} \Bigl( C\operatorname{hinge}\bigl(y_i\langle w, x_i \rangle\bigr) \\
   &\qquad - \alpha_i\bigl(1 - y_i\langle w, x_i \rangle\bigr) \Bigr)
   \end{aligned}
   $$
   이고 오른쪽의 항은 모두 $0$ 이상이다. 특히 $D(\alpha) \le J(w)$이다.
2. (최소점과 최대점) $D$는 $B$에서 최댓값을 갖는다. $D$의 최대점 $\alpha$를 아무렇게나 잡으면 $w_C = v_\alpha$는 $J$의 단 하나뿐인 최소점이고 $J(w_C) = D(\alpha)$이다. 또 모든 $w \in V$에서
   $$
   J(w) \ge J(w_C) + \tfrac{1}{2}\lVert w - w_C \rVert^2
   $$
   이다.
3. (판정) $\alpha \in B$가 $D$의 최대점인 것은 정확히 모든 $i$에서 다음이 성립할 때이다.
   - (i) $y_i\langle v_\alpha, x_i \rangle > 1$이면 $\alpha_i = 0$이다.
   - (ii) $y_i\langle v_\alpha, x_i \rangle < 1$이면 $\alpha_i = C$이다.
4. (최소점의 크기) $\alpha$가 $D$의 최대점이면
   $$
   \begin{aligned}
   \lVert w_C \rVert^2 &= \sum_{i=1}^{n} \alpha_i \\
   &\quad - C\sum_{i=1}^{n} \operatorname{hinge}\bigl(y_i\langle w_C, x_i \rangle\bigr)
   \end{aligned}
   $$
   이다. 따라서 $\lVert w_C \rVert \le \sqrt{Cn}$이다.
5. (분리 가능한 목록) 목록이 분리 가능하고 $w_*$가 [[maximal-margin-separator|최대 마진 분리]]의 벡터라 하자. $C \ge \lVert w_* \rVert^2$이면 $w_C = w_*$이다.
:::

:::english
Let $V$ be a real inner product space, let $n$ be a natural number, and let $(x_1, y_1), \dots, (x_n, y_n)$ be a list of labelled points of $V$, which is not assumed to be separable. The hinge loss $\operatorname{hinge}$ is as in the entry on linear classifiers and margins. Put $z_i = y_ix_i$ and let $C > 0$ be a real number. The problem of minimising the function $J : V \to \mathbb{R}$ given by
$$
\begin{aligned}
&J(w) = \tfrac{1}{2}\lVert w \rVert^2 \\
&\quad + C\sum_{i=1}^{n} \operatorname{hinge}\bigl(y_i\langle w, x_i \rangle\bigr)
\end{aligned}
$$
is called the **soft margin support vector machine**. Let
$$
\begin{aligned}
B &= \{\alpha \in \mathbb{R}^n : \\
&\qquad 0 \le \alpha_i \le C \text{ for every } i\}
\end{aligned}
$$
and for $\alpha \in B$ put
$$
\begin{aligned}
v_\alpha &= \alpha_1z_1 + \cdots + \alpha_nz_n, \\
D(\alpha) &= \sum_{i=1}^{n} \alpha_i - \tfrac{1}{2}\lVert v_\alpha \rVert^2.
\end{aligned}
$$
The problem of maximising $D : B \to \mathbb{R}$ is called the **dual problem**. The following hold.

1. (The difference of the two values) For all $w \in V$ and $\alpha \in B$,
   $$
   \begin{aligned}
   &J(w) - D(\alpha) = \tfrac{1}{2}\lVert w - v_\alpha \rVert^2 \\
   &\quad + \sum_{i=1}^{n} \Bigl( C\operatorname{hinge}\bigl(y_i\langle w, x_i \rangle\bigr) \\
   &\qquad - \alpha_i\bigl(1 - y_i\langle w, x_i \rangle\bigr) \Bigr),
   \end{aligned}
   $$
   and every term on the right is nonnegative. In particular $D(\alpha) \le J(w)$.
2. (Minimiser and maximisers) $D$ has a maximum on $B$. If $\alpha$ is any maximiser of $D$, then $w_C = v_\alpha$ is the only minimiser of $J$, and $J(w_C) = D(\alpha)$. Moreover, for every $w \in V$,
   $$
   J(w) \ge J(w_C) + \tfrac{1}{2}\lVert w - w_C \rVert^2.
   $$
3. (Criterion) An element $\alpha \in B$ is a maximiser of $D$ exactly when the following hold for every $i$.
   - (i) If $y_i\langle v_\alpha, x_i \rangle > 1$, then $\alpha_i = 0$.
   - (ii) If $y_i\langle v_\alpha, x_i \rangle < 1$, then $\alpha_i = C$.
4. (Size of the minimiser) If $\alpha$ is a maximiser of $D$, then
   $$
   \begin{aligned}
   \lVert w_C \rVert^2 &= \sum_{i=1}^{n} \alpha_i \\
   &\quad - C\sum_{i=1}^{n} \operatorname{hinge}\bigl(y_i\langle w_C, x_i \rangle\bigr).
   \end{aligned}
   $$
   Hence $\lVert w_C \rVert \le \sqrt{Cn}$.
5. (Separable lists) Let the list be separable and let $w_*$ be the vector of the entry on the maximal margin separator. If $C \ge \lVert w_* \rVert^2$, then $w_C = w_*$.
:::

## 직관

실제 자료에는 잘못 붙은 라벨이나 유별난 점이 섞여 있어서 한 초평면으로 완전히 나뉘지 않을 때가 많습니다. 그러면 모든 점에서 $y_i\langle w, x_i \rangle \ge 1$이라는 조건을 만족하는 벡터가 없습니다. 그래서 조건을 어기는 것을 허락하되, 어긴 만큼 벌을 매깁니다. 힌지 손실이 바로 그 어긴 양입니다. $J$의 첫 항은 마진을 크게 하려 하고, 둘째 항은 어긴 양을 줄이려 합니다. $C$는 둘의 무게를 정하는 수로, 클수록 어기는 것을 아깝게 여깁니다.

쌍대 문제는 점마다 계수 $\alpha_i$를 하나씩 둡니다. $v_\alpha$는 점들이 각자 자기 쪽으로 $\alpha_i$의 힘으로 끌어당긴 결과라고 볼 수 있습니다. (3)은 평형의 조건입니다. 값이 $1$을 넘는 점은 끌어당길 필요가 없어 힘이 $0$이고, 값이 $1$에 못 미치는 점은 낼 수 있는 가장 큰 힘 $C$로 끌어당깁니다. $0$과 $C$ 사이의 힘을 쓰는 점에서는 값이 꼭 $1$입니다. 한 점이 낼 수 있는 힘에 한도가 있으므로, 유별난 점 하나가 답을 마음대로 끌고 가지 못합니다.

$D$에는 점들이 내적 $\langle x_i, x_j \rangle$을 통해서만 나옵니다. $\lVert v_\alpha \rVert^2$을 펼치면 $\alpha_i\alpha_jy_iy_j\langle x_i, x_j \rangle$의 합이기 때문입니다. 그래서 $V$가 아무리 큰 공간이어도 내적만 계산할 수 있으면 수 $n$개를 고르는 문제가 됩니다.

## 증명

:::idea
$J(w) - D(\alpha)$를 완전제곱과 $0$ 이상인 수의 합으로 쓴다. $D$의 최대점에서는 한 좌표씩 움직여 얻는 조건 때문에 이 합이 $w = v_\alpha$에서 $0$이 된다.
:::

:::hint
$\sum_i \alpha_iy_i\langle w, x_i \rangle = \langle w, v_\alpha \rangle$입니다. $\tfrac{1}{2}\lVert w - v_\alpha \rVert^2$을 전개해 봅시다.
:::

:::hint
$\alpha$의 $i$번째 좌표만 $s$만큼 바꾸면 $D$는 $s\bigl(1 - \langle v_\alpha, z_i \rangle\bigr) - \tfrac{1}{2}s^2\lVert z_i \rVert^2$만큼 바뀝니다. $s$가 작을 때의 부호를 봅시다.
:::

:::proof
$t_i = y_i\langle w, x_i \rangle = \langle w, z_i \rangle$로 쓴다.

**(1).** $\sum_i \alpha_it_i = \langle w, v_\alpha \rangle$이므로
$$
\begin{aligned}
&\tfrac{1}{2}\lVert w - v_\alpha \rVert^2 - \sum_{i=1}^{n} \alpha_i(1 - t_i) \\
&\quad = \tfrac{1}{2}\lVert w \rVert^2 - \langle w, v_\alpha \rangle + \tfrac{1}{2}\lVert v_\alpha \rVert^2 \\
&\qquad - \sum_{i=1}^{n} \alpha_i + \langle w, v_\alpha \rangle \\
&\quad = \tfrac{1}{2}\lVert w \rVert^2 - D(\alpha)
\end{aligned}
$$
이다. 양쪽에 $C\sum_i \operatorname{hinge}(t_i)$를 더하면 등식이다. $0 \le \alpha_i \le C$이고 $\operatorname{hinge}(t_i) \ge 0$, $\operatorname{hinge}(t_i) \ge 1 - t_i$이므로 $\alpha_i(1 - t_i) \le \alpha_i\operatorname{hinge}(t_i) \le C\operatorname{hinge}(t_i)$이다.

**최대점의 조건.** $\alpha \in B$에서 $D$가 최댓값을 갖는다고 하고 (3)의 (i), (ii)를 보인다. $i$를 정하고 $g = 1 - \langle v_\alpha, z_i \rangle$라 하자. $\alpha$의 $i$번째 좌표를 $\alpha_i + s$로 바꾼 벡터를 $\alpha'$이라 하면 $v_{\alpha'} = v_\alpha + sz_i$이므로
$$
D(\alpha') - D(\alpha) = sg - \tfrac{1}{2}s^2\lVert z_i \rVert^2
$$
이다. $g < 0$이고 $\alpha_i > 0$이라 하자. $s < 0$이고 $|s| \le \alpha_i$이면 $\alpha' \in B$이고, 차는 $|s|\bigl(|g| - \tfrac{1}{2}|s|\,\lVert z_i \rVert^2\bigr)$이다. $|s|$가 충분히 작으면 이것은 양수이므로 모순이다. 따라서 $g < 0$이면 $\alpha_i = 0$이고, 이것이 (i)이다. $g > 0$이고 $\alpha_i < C$이면 $0 < s \le C - \alpha_i$인 작은 $s$에서 차가 양수이므로 역시 모순이다. 이것이 (ii)이다.

**조건에서 얻는 것.** $\alpha \in B$가 (3)의 (i), (ii)를 만족한다고 하고, (1)에 $w = v_\alpha$를 넣자. 제곱항은 $0$이다. $t_i > 1$이면 $\operatorname{hinge}(t_i) = 0$이고 $\alpha_i = 0$이므로 $i$번째 항은 $0$이다. $t_i = 1$이면 $\operatorname{hinge}(t_i) = 0 = 1 - t_i$이므로 $0$이다. $t_i < 1$이면 $\alpha_i = C$이고 $\operatorname{hinge}(t_i) = 1 - t_i$이므로 $0$이다. 따라서
$$
J(v_\alpha) = D(\alpha)
$$
이다. (1)에 의해 모든 $\beta \in B$에서 $D(\beta) \le J(v_\alpha) = D(\alpha)$이므로 $\alpha$는 $D$의 최대점이다. 또 (1)에서 $0$ 이상인 항들을 버리면 모든 $w \in V$에서
$$
\begin{aligned}
J(w) &\ge D(\alpha) + \tfrac{1}{2}\lVert w - v_\alpha \rVert^2 \\
&= J(v_\alpha) + \tfrac{1}{2}\lVert w - v_\alpha \rVert^2
\end{aligned}
$$
이다. 그러므로 $v_\alpha$는 $J$의 최소점이고, $w$도 최소점이면 $\lVert w - v_\alpha \rVert = 0$이다.

**(2)와 (3).** $B$는 공집합이 아니고 유계인 $\mathbb{R}^n$의 닫힌집합이다. $D(\alpha)$는 $\alpha_1, \dots, \alpha_n$에 대한 이차 다항식이므로 연속이다. [[heine-borel-in-rn|하이네–보렐 정리]]의 (3), (4)에 의해 $D$는 최댓값을 갖는다. 최대점은 (i), (ii)를 만족하고, (i), (ii)를 만족하는 $\alpha$는 최대점이므로 (3)이 성립한다. (2)의 나머지는 바로 위에서 보였다. $J$의 최소점은 하나뿐이므로 $v_\alpha$는 최대점 $\alpha$를 어떻게 잡아도 같다.

**(4).** $J(w_C) = D(\alpha)$에서 $\tfrac{1}{2}\lVert w_C \rVert^2$을 왼쪽으로 모으면 등식이다. $\alpha_i \le C$이고 힌지 손실은 $0$ 이상이므로 $\lVert w_C \rVert^2 \le Cn$이다.

**(5).** [[margin-and-distance-to-convex-hull|마진과 볼록 껍질까지의 거리]]의 (1)의 점 $p$를 $p = \sum_i \beta_iz_i$로 쓰는 볼록 계수를 잡고 $\alpha_i = \lVert p \rVert^{-2}\beta_i$라 하자. 그 항목의 (4)에 의해 $w_* = \lVert p \rVert^{-2}p = v_\alpha$이고 $\lVert w_* \rVert^2 = \lVert p \rVert^{-2}$이다. $0 \le \beta_i \le 1$이므로 $0 \le \alpha_i \le \lVert w_* \rVert^2 \le C$이고 $\alpha \in B$이다. 모든 $i$에서 $y_i\langle w_*, x_i \rangle \ge 1$이므로 (ii)는 저절로 성립한다. $y_i\langle w_*, x_i \rangle > 1$이면 그 항목의 (5)에 의해 $\beta_i = 0$이므로 (i)도 성립한다. (3)에 의해 $\alpha$는 $D$의 최대점이고 $w_C = v_\alpha = w_*$이다.
:::

## 예시와 반례

:::example[점 하나]
$V = \mathbb{R}$이고 목록이 $(1, 1)$ 하나이면 $D(\alpha) = \alpha - \tfrac{1}{2}\alpha^2$이고 $0 \le \alpha \le C$에서 최대점은 $\min\{1, C\}$입니다. 따라서 $w_C = \min\{1, C\}$입니다. $C < 1$이면 점을 맞히기는 하지만 조건 $w \ge 1$을 어기고, $C \ge 1$이면 $w_* = 1$과 같습니다. (5)의 조건 $C \ge \lVert w_* \rVert^2$을 더 줄일 수 없다는 것을 보여 줍니다.
:::

:::example[완전히 엇갈린 두 점]
$\mathbb{R}$에서 목록이 $(1, 1)$, $(1, -1)$이면 $z_1 = 1$, $z_2 = -1$입니다. $\alpha = (C, C)$이면 $v_\alpha = 0$이고 두 점의 값이 모두 $0 < 1$이므로 (3)에 의해 최대점입니다. $w_C = 0$이고 $J(0) = 2C$입니다. 어느 쪽 라벨도 편들 까닭이 없으니 마땅한 답입니다.
:::

:::example[계수가 두 끝에 있는 경계 위의 점]
$\mathbb{R}$에서 점 $(1, 1)$이 두 번 나오는 목록과 $C = 1$을 생각합시다. $v_\alpha = \alpha_1 + \alpha_2$이고, $\alpha_1 + \alpha_2 = 1$인 $\alpha \in B$는 모두 (3)을 만족합니다. $(1, 0)$도 최대점이므로, 값이 꼭 $1$인 점의 계수가 $0$일 수도 $C$일 수도 있습니다. 최소점 $w_C = 1$은 하나이지만 쌍대 문제의 최대점은 여럿입니다.
:::

:::remark[KKT 조건과의 관계]
$V = \mathbb{R}^d$일 때 어긴 양을 변수 $\xi_i$로 따로 두면, 이 문제는 $\xi_i \ge 0$, $y_i\langle w, x_i \rangle \ge 1 - \xi_i$라는 조건 아래에서 $\tfrac{1}{2}\lVert w \rVert^2 + C\sum_i \xi_i$를 최소화하는 문제와 같습니다. 조건이 모두 아핀이므로 [[kkt-with-affine-constraints|아핀 제약과 KKT]]의 (4)를 쓸 수 있고, 정류 조건은 $w = \sum_i \alpha_iz_i$와 $\alpha_i + \delta_i = C$, 상보성은 $\alpha_i(1 - \xi_i - y_i\langle w, x_i \rangle) = 0$과 $\delta_i\xi_i = 0$입니다. 여기서 $\alpha_i, \delta_i \ge 0$은 두 조건의 승수입니다. $\delta_i$를 지우면 (3)의 두 줄이 됩니다.
:::

:::counterexample[노름의 제곱을 뺀 문제]
$J$에서 첫 항을 빼고 힌지 손실의 합만 최소화하면 최소점이 하나가 아닐 수 있습니다. $\mathbb{R}$의 목록 $(1, 1)$에서 $\operatorname{hinge}(w)$는 $w \ge 1$인 모든 $w$에서 $0$입니다. 첫 항은 [[strongly-convex-function|강볼록 함수]]이고, (2)의 성장 부등식과 유일성은 여기에서 나옵니다.
:::

## 확인 질문

:::check[$C$가 아주 작으면 $w_C$는 어떻게 됩니까?]
(4)에 의해 $\lVert w_C \rVert \le \sqrt{Cn}$이므로 영벡터에 가까워집니다. 그러면 모든 점에서 값이 $1$보다 작아지고, (3)에 의해 모든 $\alpha_i$가 $C$가 되어 $w_C = C(z_1 + \cdots + z_n)$입니다. 이것은 $C$가 충분히 작을 때의 이야기이고, 방향은 모든 점을 똑같은 무게로 더한 것입니다.
:::

:::check[어떤 $w$가 최소점에 가깝다는 것을 최소점을 모르고도 확인할 수 있습니까?]
있습니다. 아무 $\alpha \in B$나 잡아 $J(w) - D(\alpha)$를 계산합니다. (1)에 의해 $D(\alpha) \le J(w_C)$이므로 $J(w) - J(w_C)$는 이 차 이하이고, (2)에 의해 $\lVert w - w_C \rVert^2$은 이 차의 두 배 이하입니다.
:::

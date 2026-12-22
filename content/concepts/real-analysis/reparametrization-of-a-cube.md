---
title: 입방체의 매개변수 바꾸기
title_en: Reparametrization of a Cube
aliases: [매개변수 바꾸기, 입방체의 다시 매기기, 방향을 지키는 매개변수 바꾸기, 방향을 뒤집는 매개변수 바꾸기, reparametrization, orientation-preserving reparametrization]
kind: theorem
field: real-analysis
msc: ["58A10", "26B15"]
level: undergrad
summary: "입방체의 정의역을 다른 상자로 바꾸어도, 바꾸는 사상이 상자의 안쪽에서 단사이고 미분의 행렬식의 부호가 일정하면 형식의 적분은 그 부호만큼만 바뀐다. 안쪽에서 행렬식이 0 이 아니면 부호는 저절로 일정하다. 평행이동과 늘이기는 적분을 지키고, 두 좌표를 맞바꾸거나 한 좌표를 뒤집으면 부호가 바뀐다."
requires: [set, subset, function, function-composition, image-and-preimage, injective-surjective-bijective, real-number-arithmetic, order-properties-of-reals, absolute-value, standard-basis, linear-map, matrix-of-a-linear-map, elementary-matrix, determinant, determinant-of-triangular-matrix, determinant-and-invertibility, metric-space-examples, open-set-in-metric-space, interior-and-closure, closure-in-a-metric-space, continuous-map, continuity-in-metric-spaces, connected-space, continuous-image-of-connected, convex-set, euclidean-metric-on-rn, continuity-of-maps-into-rn, total-derivative, invertible-linear-maps, continuously-differentiable-map, rules-for-k-times-continuously-differentiable-maps, closed-box-in-rn, riemann-integral-on-a-box, linearity-and-monotonicity-on-a-box, pullback-of-an-alternating-form, differential-form, change-of-variables-with-degenerate-boundary, cube-in-rn, integral-of-a-form-over-a-cube, chain-of-cubes]
proof: full
sources:
  - ref: chen-napkin
    loc: "Integrating differential forms 장, Cells 절, tex/diffgeo/stokes.tex:269–302"
    checked: original
    note: "270–277행은 전단사이고 미분이 모든 점에서 가역인 매개변수 바꾸기를 정하고 행렬식의 부호로 방향을 지키는 것과 뒤집는 것을 나눈다. 둘 가운데 정확히 하나가 일어나는 까닭을 묻는 연습문제(278–280행)가 (3)이다. 282–294행의 정리가 (2)이고, 증명(295–298행)은 당김의 성질로 보통의 변수 바꾸기 정리에 옮긴다는 한 문장이다. 이 항목은 상자의 안쪽에서만 단사이고 행렬식이 0 이 아니면 되도록 가정을 줄였다. 300–302행은 원판을 각의 단위를 바꾸어 다시 매긴 예이다."
  - ref: sadun-differential-forms
    loc: "1. Forms on Rn, 4절 Integration, Exercise 7 (p.8)"
    checked: original
    note: "열린집합 사이의 방향을 지키는 미분동형으로 콤팩트 받침의 n-형식을 당기면 적분이 같다는 것을 보이고, 방향을 뒤집으면 어떻게 바뀌는지 묻는다. (2)에서 k = n 이고 c 가 포함 입방체인 경우에 해당하는 내용이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$k$, $n$은 자연수이다. $\mathbb{R}^k$, $\mathbb{R}^n$과 그 부분집합에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 부분공간 거리를 준다. $k$-입방체와 그 미분 $Dc(t)$는 [[cube-in-rn|k-입방체]], 형식은 [[differential-form|미분형식]], $\int_c \omega$는 [[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 것이고, 사슬과 "적분이 같다"는 [[chain-of-cubes|입방체 사슬]]의 것이다. 닫힌 상자와 비퇴화는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]], 내부 $\operatorname{Int}$는 [[interior-and-closure]], $\det$와 행렬 $[D\varphi(s)]$는 [[determinant|행렬식]]과 [[matrix-of-a-linear-map|선형사상의 행렬]]의 것이다.

$S$, $T \subseteq \mathbb{R}^k$이 비퇴화 닫힌 상자이고, $c : T \to \mathbb{R}^n$이 $k$-입방체이며, $\varphi : S \to \mathbb{R}^k$이 $\varphi(S) \subseteq T$인 $k$-입방체라 하자. $\omega$는 $c(T)$를 포함하는 $\mathbb{R}^n$의 열린집합 위의 연속인 $k$-형식이다. [[cube-in-rn|k-입방체]]의 (4)의 (ii)에 의해 $c \circ \varphi : S \to \mathbb{R}^n$은 $k$-입방체이고 그 상은 $c(T)$에 포함된다.

1. (피적분함수) $S$의 모든 점 $s$에서
   $$
   \begin{aligned}
   &\omega(c(\varphi(s)))\bigl(\partial_1 (c \circ \varphi)(s), \\
   &\qquad\qquad \dots, \partial_k (c \circ \varphi)(s)\bigr) \\
   &= \det\,[D\varphi(s)]\ \omega(c(\varphi(s))) \\
   &\qquad \bigl(\partial_1 c(\varphi(s)), \dots, \partial_k c(\varphi(s))\bigr)
   \end{aligned}
   $$
   이다.
2. (매개변수 바꾸기) $\varphi(S) = T$이고 $\varphi$가 $\operatorname{Int} S$에서 단사이며, $\varepsilon \in \{1, -1\}$이 있어 $\operatorname{Int} S$의 모든 점 $s$에서 $\varepsilon\det\,[D\varphi(s)] > 0$이라 하자. 그러면
   $$
   \int_{c \circ \varphi} \omega = \varepsilon \int_c \omega
   $$
   이다. 곧 $c \circ \varphi$와 사슬 $\varepsilon c$의 적분이 같다. $\varepsilon = 1$이면 $\varphi$가 **방향을 지킨다**, $\varepsilon = -1$이면 $\varphi$가 **방향을 뒤집는다**고 한다. $S$의 경계의 점에서는 $\varphi$가 겹쳐도 되고 행렬식이 $0$이어도 된다.
3. (부호는 저절로 일정하다) $\operatorname{Int} S$의 모든 점 $s$에서 $\det\,[D\varphi(s)] \ne 0$이면, $\operatorname{Int} S$의 모든 점에서 $\varepsilon\det\,[D\varphi(s)] > 0$인 $\varepsilon \in \{1, -1\}$이 정확히 하나 있다. 따라서 (2)의 가정은 $\varphi(S) = T$이고, $\varphi$가 $\operatorname{Int} S$에서 단사이며, $\operatorname{Int} S$에서 $\det\,[D\varphi(s)] \ne 0$이라는 것과 같다.
4. (아핀 바꾸기) $T$를 정하는 두 점이 $a$, $b$라 하자. 다음의 $S$는 비퇴화 닫힌 상자이고, $\varphi$는 (2)의 가정을 만족하며, $\varepsilon$은 적힌 것과 같다.
   - (i) (평행이동) $v \in \mathbb{R}^k$, $S = \{t - v : t \in T\}$, $\varphi(s) = s + v$이면 $\varepsilon = 1$이다.
   - (ii) (모든 변을 $[0, 1]$로) $S = \{s \in \mathbb{R}^k : \text{모든 } j \text{에서 } 0 \le s_j \le 1\}$이고 $\varphi(s)$의 $j$번째 값이 $a_j + (b_j - a_j)s_j$이면 $\varepsilon = 1$이다.
   - (iii) (한 좌표 뒤집기) $j \in \{1, \dots, k\}$, $S = T$이고 $\varphi(s)$가 $s$의 $j$번째 값을 $a_j + b_j - s_j$로 바꾼 점이면 $\varepsilon = -1$이다.
   - (iv) (두 좌표 맞바꾸기) $i \ne j$이고 $\tau(s)$가 $s$의 $i$번째 값과 $j$번째 값을 맞바꾼 점이며 $S = \tau(T)$, $\varphi = \tau|_S$이면 $\varepsilon = -1$이다.
:::

:::english
$k$, $n$ are natural numbers and all notions are those of the corresponding entries. Let $S, T \subseteq \mathbb{R}^k$ be nondegenerate closed boxes, $c : T \to \mathbb{R}^n$ a $k$-cube and $\varphi : S \to \mathbb{R}^k$ a $k$-cube with $\varphi(S) \subseteq T$. Let $\omega$ be a continuous $k$-form on an open set of $\mathbb{R}^n$ containing $c(T)$. Then $c \circ \varphi : S \to \mathbb{R}^n$ is a $k$-cube with image contained in $c(T)$.

1. (Integrand) For every $s \in S$, with $x = c(\varphi(s))$ and $u = \varphi(s)$, the value of $\omega(x)$ at $\partial_1 (c \circ \varphi)(s), \dots, \partial_k (c \circ \varphi)(s)$ equals $\det\,[D\varphi(s)]$ times its value at $\partial_1 c(u), \dots, \partial_k c(u)$.
2. (Reparametrization) Suppose $\varphi(S) = T$, $\varphi$ is injective on $\operatorname{Int} S$, and there is $\varepsilon \in \{1, -1\}$ with $\varepsilon\det\,[D\varphi(s)] > 0$ for all $s \in \operatorname{Int} S$. Then $\int_{c \circ \varphi} \omega = \varepsilon \int_c \omega$; that is, $c \circ \varphi$ and the chain $\varepsilon c$ have the same integrals. We say that $\varphi$ **preserves orientation** if $\varepsilon = 1$ and **reverses orientation** if $\varepsilon = -1$. On the boundary of $S$ the map $\varphi$ may identify points and the determinant may vanish.
3. (The sign is automatically constant) If $\det\,[D\varphi(s)] \ne 0$ for all $s \in \operatorname{Int} S$, then there is exactly one $\varepsilon \in \{1, -1\}$ with $\varepsilon\det\,[D\varphi(s)] > 0$ for all $s \in \operatorname{Int} S$. Hence the hypotheses of (2) amount to: $\varphi(S) = T$, $\varphi$ is injective on $\operatorname{Int} S$, and $\det\,[D\varphi(s)] \ne 0$ on $\operatorname{Int} S$.
4. (Affine changes) Let $a$, $b$ be the points determining $T$. In each case $S$ is a nondegenerate closed box, $\varphi$ satisfies the hypotheses of (2), and $\varepsilon$ is as stated.
   - (i) (Translation) $S = \{t - v : t \in T\}$ and $\varphi(s) = s + v$ with $v \in \mathbb{R}^k$: $\varepsilon = 1$.
   - (ii) (All sides to $[0, 1]$) $S = \{s : 0 \le s_j \le 1 \text{ for all } j\}$ and the $j$-th value of $\varphi(s)$ is $a_j + (b_j - a_j)s_j$: $\varepsilon = 1$.
   - (iii) (Reversing one coordinate) $S = T$ and $\varphi(s)$ is $s$ with its $j$-th value replaced by $a_j + b_j - s_j$: $\varepsilon = -1$.
   - (iv) (Exchanging two coordinates) $i \ne j$, $\tau(s)$ is $s$ with its $i$-th and $j$-th values exchanged, $S = \tau(T)$ and $\varphi = \tau|_S$: $\varepsilon = -1$.
:::

## 직관

같은 천을 같은 모양으로 공간에 걸쳐 놓되, 천 위의 눈금만 다시 매긴다고 합시다. 눈금이 촘촘해진 곳에서는 작은 네모의 수가 늘어나는 대신 네모 하나하나가 작아져서, 모두 더한 값은 그대로입니다. 네모 하나의 크기가 바뀌는 비율이 $\det\,[D\varphi(s)]$이고, 변수 바꾸기 정리가 개수와 크기가 맞바뀌는 것을 정확히 셈해 줍니다.

부호는 눈금의 차례에서 나옵니다. 형식은 벡터를 넣는 차례를 구별하므로, 첫째 좌표와 둘째 좌표를 맞바꾸면 작은 네모마다 부호가 바뀝니다. 한 좌표를 거꾸로 매겨도 그렇습니다. 변수 바꾸기 정리에는 행렬식의 절댓값이 나오고 형식의 피적분함수에는 행렬식 자신이 나오는데, 둘의 차이가 $\varepsilon$입니다.

그래서 입방체 위의 적분은 상이라는 집합만으로 정해지지 않고, 그 집합을 어느 방향으로 몇 번 지나가는지까지 봅니다. 그러나 안쪽에서 겹치지 않고 행렬식이 $0$이 되지 않게 눈금을 다시 매기는 한, 바뀔 수 있는 것은 부호뿐입니다.

## 증명

:::idea
$c \circ \varphi$의 피적분함수는 $c$의 피적분함수에 $\varphi$를 합성하고 $\det\,[D\varphi(s)]$를 곱한 것입니다((1)). [[change-of-variables-with-degenerate-boundary|안쪽에서만 단사인 변수 바꾸기]]는 행렬식의 절댓값을 곱한 것의 적분을 알려 주고, 부호가 일정하면 절댓값은 $\varepsilon$을 곱한 것입니다. (3)은 상자의 내부가 연결되어 있다는 것에서 나옵니다.
:::

:::hint
(1)은 $\mathbb{R}^k$ 위의 $k$-교대형식을 $\mathbb{R}^k$에서 자신으로 가는 선형사상으로 당기면 행렬식 배가 된다는 사실입니다. $\omega(c(\varphi(s)))$를 $Dc(\varphi(s))$로 먼저 당겨 보세요.
:::

:::proof
$t \in T$에서 $h(t) = \omega(c(t))(\partial_1 c(t), \dots, \partial_k c(t))$로 쓴다. [[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 (1)의 (i)에 의해 $h : T \to \mathbb{R}$는 연속이고 $\int_c \omega = \int_T h$이다. "상자 바꾸기"는 [[change-of-variables-with-degenerate-boundary|안쪽에서만 단사인 변수 바꾸기]]의 (4)를 가리킨다.

**1의 증명.** $s \in S$이고 $x = c(\varphi(s))$, $L = Dc(\varphi(s))$, $M = D\varphi(s)$라 하자. $\omega(x) \in \operatorname{Alt}^k(\mathbb{R}^n)$의 $L$에 의한 [[pullback-of-an-alternating-form|교대형식의 당김]] $\alpha = L^*(\omega(x))$는 $\mathbb{R}^k$ 위의 $k$-교대형식이고, $\partial_j c(t) = Dc(t)e_j$이므로
$$
\begin{aligned}
\alpha(e_1, \dots, e_k) &= \omega(x)(Le_1, \dots, Le_k) \\
&= h(\varphi(s))
\end{aligned}
$$
이다. [[cube-in-rn|k-입방체]]의 (4)의 (ii)에 의해 $\partial_j (c \circ \varphi)(s) = L(Me_j)$이므로 왼쪽은 $\alpha(Me_1, \dots, Me_k) = (M^*\alpha)(e_1, \dots, e_k)$이고, 교대형식의 당김의 (5)에 의해 이것은 $\det\,[M]\,\alpha(e_1, \dots, e_k) = \det\,[D\varphi(s)]\,h(\varphi(s))$이다.

**2의 증명.** $\hat{\varphi} : O \to \mathbb{R}^k$을 $\varphi$의 확장이라 하자. $\hat{\varphi}$는 $S$를 포함하는 열린집합 $O$ 위의 연속미분가능한 사상이고, $S$의 점에서 $\hat{\varphi} = \varphi$이고 $D\hat{\varphi} = D\varphi$이다. $\operatorname{Int} S$에서 $\hat{\varphi}$는 단사이고 $\det\,[D\hat{\varphi}(s)] \ne 0$이므로, [[determinant-and-invertibility|행렬식과 가역성]]의 (1)과 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)에 의해 $D\hat{\varphi}(s)$는 가역이다. $\hat{\varphi}(S) = T$이고 $h$는 $T$ 위에서 연속이므로, 상자 바꾸기의 (ii)를 상자 $S$, 사상 $\hat{\varphi}$, 함수 $h$에 쓰면
$$
\int_T h = \int_S h(\varphi(s))\,|\det\,[D\varphi(s)]|\,ds
$$
이다. $\operatorname{Int} S$에서 $|\det\,[D\varphi(s)]| = \varepsilon\det\,[D\varphi(s)]$이다. 이 등식은 $S$ 전체에서 성립한다. [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (9)에 의해 $s$에서의 값이 $\det\,[D\hat{\varphi}(s)]$인 함수는 $O$에서 연속이므로 양변은 $S$ 위의 연속함수이다. 상자 바꾸기의 (i)에 의해 $S = \overline{\operatorname{Int} S}$이므로 $S$의 모든 점의 아무리 가까이에도 $\operatorname{Int} S$의 점이 있고([[closure-in-a-metric-space|거리공간의 폐포·내부·경계·집적점]]의 (1)), 두 연속함수의 차는 그런 점에서 $0$이므로 $S$의 모든 점에서 $0$이다. 그러므로 (1)과 [[linearity-and-monotonicity-on-a-box|상자 위의 적분의 선형성과 단조성]]의 (3)에 의해
$$
\begin{aligned}
\int_c \omega &= \varepsilon \int_S h(\varphi(s))\,\det\,[D\varphi(s)]\,ds \\
&= \varepsilon \int_{c \circ \varphi} \omega
\end{aligned}
$$
이다. $\varepsilon^2 = 1$이므로 양변에 $\varepsilon$을 곱하면 된다. $\omega$는 $\mathbb{R}^n$ 전체 위의 형식이어도 되므로 $c \circ \varphi$와 $\varepsilon c$의 적분이 같다.

**3의 증명.** $\operatorname{Int} S$는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (5)에 의해 공집합이 아닌 열린 상자이다. $x$, $y$가 여기 들고 $0 \le u \le 1$이면 $(1 - u)x + uy$의 각 좌표는 $x$와 $y$의 그 좌표 사이의 수이므로 $\operatorname{Int} S$는 볼록집합이고, [[convex-set|볼록집합]]의 (5)에 의해 연결 부분집합이다. $s$에서의 값이 $\det\,[D\varphi(s)]$인 함수는 (2)의 증명에서 본 대로 연속이므로 [[continuous-image-of-connected|연결공간의 연속 상]]의 (2)에 의해 그 $\operatorname{Int} S$에서의 값 전체의 집합 $E$는 $\mathbb{R}$의 연결 부분집합이다. $E$에 음수와 양수가 모두 있으면 볼록집합의 (4)에 의해 그 사이의 $0$도 $E$에 들어 가정에 어긋난다. $E$는 공집합이 아니고 $0$을 갖지 않으므로 모두 양수이거나 모두 음수이고, 앞의 경우 $\varepsilon = 1$만, 뒤의 경우 $\varepsilon = -1$만 조건을 만족한다. 마지막 문장은 $\varepsilon\det\,[D\varphi(s)] > 0$이면 $\det\,[D\varphi(s)] \ne 0$이라는 것과 합친 것이다.

**4의 증명.** 네 사상은 모두 $\varphi(s) = Ms + w$($M \in L(\mathbb{R}^k, \mathbb{R}^k)$, $w \in \mathbb{R}^k$)의 꼴이므로 [[cube-in-rn|k-입방체]]의 (5)에 의해 $k$-입방체이고 $D\varphi(s) = M$이다. $S$가 비퇴화 닫힌 상자이고 $\varphi(S) = T$라는 것은 좌표마다의 부등식에서 나온다. $\det\,[M] \ne 0$이면 $M$이 단사이므로 $\varphi$도 단사이다.

(i) $[M]$은 단위행렬이고 행렬식은 $1$이다. (ii) $[M]$은 $j$번째 대각성분이 $b_j - a_j$인 대각행렬이고, [[determinant-of-triangular-matrix|삼각행렬의 행렬식]]의 (5)에 의해 행렬식은 $(b_1 - a_1) \cdots (b_k - a_k) = \operatorname{vol}(T) > 0$이다. (iii) $[M]$은 $j$번째 대각성분이 $-1$이고 나머지 대각성분이 $1$인 대각행렬이므로 같은 까닭으로 행렬식은 $-1$이다. (iv) $\tau$는 선형사상이고 $\tau(e_i) = e_j$, $\tau(e_j) = e_i$이며 나머지 표준기저 벡터를 그대로 둔다. $[\tau]$는 단위행렬의 $i$번째 행과 $j$번째 행을 맞바꾼 [[elementary-matrix|기본행렬]]이고 [[determinant|행렬식]]의 (5)에 의해 행렬식은 $-1$이다. $\tau(\tau(s)) = s$이므로 $\varphi(S) = \tau(\tau(T)) = T$이다.
:::

## 예시와 반례

:::example[한 변에서 행렬식이 0 인 매개변수 바꾸기]
$S = T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 1,\ 0 \le t_2 \le 1\}$이고 $\varphi(s) = (s_1^2, s_2)$라 합시다. $\varphi$는 $\varphi(S) = T$이고 단사이며 $\det\,[D\varphi(s)] = 2s_1$입니다. $s_1 = 0$인 변에서 행렬식이 $0$이지만 안쪽에서는 양수이므로 $\varepsilon = 1$이고, 모든 2-입방체 $c : T \to \mathbb{R}^n$에서 $\int_{c \circ \varphi} \omega = \int_c \omega$입니다.
:::

:::example[좌표 맞바꾸기와 부호]
$T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 2,\ 0 \le t_2 \le 3\}$이고 $c(t) = (t_1, t_2, t_1 + t_2)$, $\omega = dx_2 \wedge dx_3$이라 합시다. $\partial_1 c(t) = (1, 0, 1)$, $\partial_2 c(t) = (0, 1, 1)$이므로 피적분함수는 $0 \cdot 1 - 1 \cdot 1 = -1$이고 $\int_c \omega = -6$입니다. (4)의 (iv)의 맞바꾸기를 하면 $c(\tau(s)) = (s_2, s_1, s_1 + s_2)$이고 두 편도함수는 $(0, 1, 1)$, $(1, 0, 1)$이므로 피적분함수는 $1 \cdot 1 - 1 \cdot 0 = 1$이고 적분은 $6$입니다.
:::

:::counterexample[안쪽에서 단사가 아니면 식이 깨진다]
$S = T = \{te_1 : 0 \le t \le 1\} \subseteq \mathbb{R}^1$이고 $\varphi(te_1) = 4t(1 - t)e_1$이라 합시다. $\varphi(S) = T$이지만 $\varphi$는 $t$와 $1 - t$를 같은 점으로 보내므로 단사가 아닙니다. $\det\,[D\varphi(te_1)] = 4 - 8t$는 $t = 1/2$에서 부호가 바뀝니다. $c = i_T$이고 $\omega = dx_1$이면
$$
\begin{gathered}
\int_c \omega = \int_0^1 1\,dt = 1, \\
\int_{c \circ \varphi} \omega = \int_0^1 (4 - 8t)\,dt = 0
\end{gathered}
$$
이므로 $1$배도 $-1$배도 아닙니다. 갔다가 되돌아온 길의 적분이 지워진 것입니다.
:::

## 확인 질문

:::check[상이 같은 두 입방체는 적분이 부호만 다른가?]
그렇지 않습니다. 위 반례의 $c$와 $c \circ \varphi$는 상이 모두 $T$이지만 $dx_1$의 적분이 $1$과 $0$입니다. (2)는 두 입방체가 (2)의 가정을 만족하는 $\varphi$로 이어져 있을 때의 결론입니다.
:::

:::check[세 좌표를 차례로 돌리면 부호가 바뀌는가?]
바뀌지 않습니다. $k = 3$일 때 $(s_1, s_2, s_3)$을 $(s_3, s_1, s_2)$로 보내는 사상은 두 좌표 맞바꾸기를 두 번 한 것입니다. $(s_1, s_2, s_3)$에서 첫째와 셋째를 맞바꾸면 $(s_3, s_2, s_1)$이고, 다시 둘째와 셋째를 맞바꾸면 $(s_3, s_1, s_2)$입니다. (4)의 (iv)를 두 번 쓰면 $\varepsilon = (-1)(-1) = 1$입니다.
:::

:::check[c 도 단사이거나 k ≤ n 이어야 하는가?]
아닙니다. 조건은 모두 $\varphi$에 대한 것입니다. $c$는 아무 $k$-입방체여도 되고, $c$가 퇴화한 입방체이면 (1)에 의해 $c \circ \varphi$의 피적분함수도 $0$이어서 양변이 모두 $0$입니다.
:::

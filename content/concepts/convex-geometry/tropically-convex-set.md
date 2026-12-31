---
title: 열대 볼록집합과 열대 선분
title_en: Tropically Convex Sets and Tropical Segments
aliases: [열대 볼록집합, 열대 볼록 껍질, 열대 선분, 열대 반공간, tropically convex set, tropical convex hull, tropical segment, tropical halfspace]
kind: definition
field: convex-geometry
msc: ["52A30", "14T10"]
level: undergrad
summary: 두 점의 모든 열대 결합을 품는 집합이 열대 볼록집합이다. 유한 개의 점의 열대 볼록 껍질은 그 점들의 열대 결합 전체이고, 두 점을 잇는 열대 선분은 보통의 선분을 많아야 n − 1 개 이은 꺾은선이다.
requires: [real-number-arithmetic, order-properties-of-reals, maximum-of-finite-set, mathematical-induction, tropical-semiring, tropical-hyperplane]
sources:
  - ref: develin-sturmfels-tropical-convexity
    loc: "1절 Introduction, 식 (1)과 그 앞뒤, p.1; 2절, Theorem 2, p.2–3, Proposition 3, p.3, Proposition 4, p.4, Proposition 6, p.4–5, Corollary 7 뒤의 문단, p.5"
    checked: original
    note: "정의와 (1)–(3), (5)의 출처이다. 출처의 Proposition 6 은 열대 초평면이 열대 볼록이라는 것이고, 이 항목의 (4)는 반공간을 먼저 보이고 초평면을 반공간의 교집합으로 얻는다. 출처는 Corollary 7 뒤에서 열대 초평면이 공간을 n 개의 볼록한 뿔로 나누고 그 하나하나가 열대 볼록이라고 증명 없이 적는다. 출처는 정의에 모든 실수 a, b 를 허락하고 이 항목도 그렇게 한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$n$은 자연수이고 $\oplus$와 $\odot$은 [[tropical-semiring|열대 연산]]이다. $x, y \in \mathbb{R}^n$이고 $\lambda \in \mathbb{R}$일 때 $x \oplus y$는 성분이 $\min(x_j, y_j)$인 벡터, $\lambda \odot x$는 성분이 $\lambda + x_j$인 벡터이다. $\mathbf{1} = (1, \dots, 1)$로 쓴다.

**열대 볼록집합.** $S \subset \mathbb{R}^n$이고 모든 $x, y \in S$와 모든 $a, b \in \mathbb{R}$에서
$$
(a \odot x) \oplus (b \odot y) \in S
$$
일 때 $S$를 **열대 볼록집합**(tropically convex set)이라 한다.

**열대 볼록 껍질.** $v_1, \dots, v_r \in \mathbb{R}^n$ ($r \ge 1$)에 대하여
$$
\begin{aligned}
&\operatorname{tconv}\{v_1, \dots, v_r\} \\
&= \Bigl\{\bigoplus_{i=1}^{r} (\lambda_i \odot v_i) : \lambda \in \mathbb{R}^r\Bigr\}
\end{aligned}
$$
를 $v_1, \dots, v_r$의 **열대 볼록 껍질**(tropical convex hull)이라 한다. $\operatorname{tconv}\{x, y\}$를 $x$와 $y$를 잇는 **열대 선분**(tropical segment)이라 한다.

다음이 성립한다.

1. (평행이동) $S$가 열대 볼록집합이고 $x \in S$, $c \in \mathbb{R}$이면 $x + c\mathbf{1} \in S$이다.
2. (교집합) $\emptyset$과 $\mathbb{R}^n$은 열대 볼록집합이고, 열대 볼록집합들의 교집합은 열대 볼록집합이다.
3. (껍질) $\operatorname{tconv}\{v_1, \dots, v_r\}$은 $v_1, \dots, v_r$을 품는 열대 볼록집합이고, $v_1, \dots, v_r$을 품는 모든 열대 볼록집합에 들어 있다.
4. (반공간과 초평면) $n \ge 2$이고 $a \in \mathbb{R}^n$이며 $I$는 $\emptyset$도 $\{1, \dots, n\}$도 아닌 $\{1, \dots, n\}$의 부분집합이다.
   - (i) $\{x \in \mathbb{R}^n : \min_{i \in I} (a_i + x_i) \le \min_{i \notin I} (a_i + x_i)\}$는 열대 볼록집합이다. $\le$를 $<$로 바꾸어도 그렇다.
   - (ii) [[tropical-hyperplane|열대 초평면]] $\mathsf{H}(a)$는 열대 볼록집합이다.
5. (열대 선분의 모양) $x, y \in \mathbb{R}^n$이고 $t_j = y_j - x_j$라 하자. $t_1, \dots, t_n$ 가운데 서로 다른 값을 작은 것부터 $\tau_1 < \cdots < \tau_m$이라 하면 $m \le n$이다. 실수 $s$에 대하여 $z(s) \in \mathbb{R}^n$을 $z(s)_j = x_j + \min(0, t_j - s)$로 정한다.
   - (i) $z(\tau_1) = x$이고 $z(\tau_m) = y - \tau_m \mathbf{1}$이며
     $$
     \begin{aligned}
     &\operatorname{tconv}\{x, y\} \\
     &= \{z(s) + c\mathbf{1} : \\
     &\qquad \tau_1 \le s \le \tau_m,\ c \in \mathbb{R}\}
     \end{aligned}
     $$
     이다.
   - (ii) $1 \le k < m$이고 $\tau_k \le s \le \tau_{k+1}$이면, $t_j \le \tau_k$인 $j$에서 $z(s)_j = z(\tau_k)_j - (s - \tau_k)$이고 나머지 $j$에서 $z(s)_j = z(\tau_k)_j$이다. 따라서 $\{z(s) : \tau_1 \le s \le \tau_m\}$은 보통의 선분 $m - 1$개를 차례로 이은 꺾은선이다($m = 1$이면 한 점이다).
:::

:::english
For $x, y \in \mathbb{R}^n$ and $\lambda \in \mathbb{R}$ let $x \oplus y$ and $\lambda \odot x$ be computed entrywise, and put $\mathbf{1} = (1, \dots, 1)$. A set $S \subset \mathbb{R}^n$ is **tropically convex** if $(a \odot x) \oplus (b \odot y) \in S$ for all $x, y \in S$ and $a, b \in \mathbb{R}$. The **tropical convex hull** of $v_1, \dots, v_r$ ($r \ge 1$) is $\operatorname{tconv}\{v_1, \dots, v_r\} = \{(\lambda_1 \odot v_1) \oplus \cdots \oplus (\lambda_r \odot v_r) : \lambda \in \mathbb{R}^r\}$, and $\operatorname{tconv}\{x, y\}$ is the **tropical segment** between $x$ and $y$. (1) If $S$ is tropically convex, $x \in S$ and $c \in \mathbb{R}$, then $x + c\mathbf{1} \in S$. (2) $\emptyset$, $\mathbb{R}^n$ and intersections of tropically convex sets are tropically convex. (3) $\operatorname{tconv}\{v_1, \dots, v_r\}$ is tropically convex, contains $v_1, \dots, v_r$, and lies in every tropically convex set containing them. (4) Let $n \ge 2$, $a \in \mathbb{R}^n$, and let $I$ be a subset of $\{1, \dots, n\}$ other than $\emptyset$ and the whole set. (i) $\{x : \min_{i \in I}(a_i + x_i) \le \min_{i \notin I}(a_i + x_i)\}$ is tropically convex, and so is the set with $<$ instead of $\le$. (ii) The tropical hyperplane $\mathsf{H}(a)$ is tropically convex. (5) Let $t_j = y_j - x_j$, let $\tau_1 < \cdots < \tau_m$ be the distinct values among $t_1, \dots, t_n$ (so $m \le n$), and put $z(s)_j = x_j + \min(0, t_j - s)$. (i) $z(\tau_1) = x$, $z(\tau_m) = y - \tau_m\mathbf{1}$, and $\operatorname{tconv}\{x, y\} = \{z(s) + c\mathbf{1} : \tau_1 \le s \le \tau_m, c \in \mathbb{R}\}$. (ii) If $1 \le k < m$ and $\tau_k \le s \le \tau_{k+1}$, then $z(s)_j = z(\tau_k)_j - (s - \tau_k)$ for the $j$ with $t_j \le \tau_k$, and $z(s)_j = z(\tau_k)_j$ for the others. Hence $\{z(s) : \tau_1 \le s \le \tau_m\}$ is a path of $m - 1$ ordinary segments (a point if $m = 1$).
:::

## 직관

보통의 볼록집합은 두 점 $x$, $y$의 볼록결합 $ax + by$를 모두 품습니다. 이때 $a, b \ge 0$이고 $a + b = 1$입니다. 열대에서는 결합 $(a \odot x) \oplus (b \odot y)$를 모두 품으라고 하고, $a$와 $b$에 아무 조건도 두지 않습니다. 실수는 어느 것이나 열대에서 양수의 노릇을 하므로 $0$ 이상이라는 조건이 필요 없고, 합이 $1$이라는 조건을 뺀 대가로 집합이 $\mathbf{1}$ 방향으로 늘 뻗어 있게 됩니다. 그것이 (1)입니다.

그래서 열대 볼록집합은 한 차원 낮추어 그립니다. $\mathbf{1}$ 방향으로 옮긴 점들을 같은 점으로 보면, $n = 3$일 때 마지막 성분을 $0$으로 맞춘 평면에 그림을 그릴 수 있습니다.

평면에서 열대 선분은 꺾은선입니다. $x$에서 $y$로 갈 때 모든 좌표가 한꺼번에 제 속도로 움직이는 것이 아니라, 차 $t_j$가 작은 좌표부터 차례로 움직이기 시작합니다. 새 좌표가 움직이기 시작하는 순간마다 방향이 꺾이므로 $n \ge 2$일 때 꺾이는 곳은 많아야 $n - 2$곳입니다.

## 성질의 증명

:::idea
모두 정의를 성분마다 계산하면 된다. 반공간에서는 $x$에 $\min_{i \in I}(a_i + x_i)$를 대응시키는 함수가 열대 결합을 열대 결합으로 보낸다는 것을 쓴다.
:::

:::hint
$x_j \le y_j$인지에 따라 나누지 말고, 두 부등식 $p \le q$, $p' \le q'$에서 $\min(p, p') \le \min(q, q')$을 쓰세요.
:::

:::proof
**(1)** $(c \odot x) \oplus (c \odot x) = x + c\mathbf{1}$이다.

**(2)** 정의에서 곧바로 나온다.

**(3)** 성분마다 계산하면
$$
\begin{aligned}
&\Bigl(a \odot \bigoplus_i (\lambda_i \odot v_i)\Bigr) \\
&\qquad \oplus \Bigl(b \odot \bigoplus_i (\mu_i \odot v_i)\Bigr) \\
&= \bigoplus_i \bigl(\min(a + \lambda_i, b + \mu_i) \odot v_i\bigr)
\end{aligned}
$$
이므로 껍질은 열대 볼록집합이다. $1 \le h \le r$일 때 $\lambda_h = 0$으로 두고 다른 $\lambda_i$를 $v_h \le \lambda_i \odot v_i$가 될 만큼 크게(예를 들어 $v_h - v_i$의 성분의 최댓값으로) 잡으면 열대 결합은 $v_h$이다. $S$가 $v_1, \dots, v_r$을 품는 열대 볼록집합이고 $\lambda \in \mathbb{R}^r$이라 하자. $z_h = \bigoplus_{i \le h} (\lambda_i \odot v_i)$라 하면 (1)에 의해 $z_1 \in S$이고, $z_{h+1} = (0 \odot z_h) \oplus (\lambda_{h+1} \odot v_{h+1})$이므로 귀납법으로 $z_r \in S$이다.

**(4)** (i) $L(x) = \min_{i \in I} (a_i + x_i)$, $R(x) = \min_{i \notin I} (a_i + x_i)$라 하면 최솟값을 잡는 순서를 바꾸어
$$
\begin{aligned}
&L\bigl((a' \odot x) \oplus (b' \odot y)\bigr) \\
&= \min(a' + L(x),\ b' + L(y))
\end{aligned}
$$
이고 $R$도 그렇다. $L(x) \le R(x)$이고 $L(y) \le R(y)$이면 $\min(a' + L(x), b' + L(y)) \le \min(a' + R(x), b' + R(y))$이다. 둘 다 $<$이면 결론도 $<$이다. 오른쪽의 최솟값이 되는 항마다 그보다 작은 왼쪽의 항이 있기 때문이다.

(ii) $a_1 + x_1, \dots, a_n + x_n$의 최솟값이 두 번 이상 나오는 것은 정확히, 어느 $i$를 빼도 최솟값이 그대로인 것, 곧 모든 $i$에서 $\min_{k \ne i} (a_k + x_k) \le a_i + x_i$인 것이다. 따라서 $\mathsf{H}(a)$는 (i)에서 $I = \{k : k \ne i\}$로 둔 반공간 $n$개의 교집합이고, (2)를 쓴다.

**(5)** (i) $j$번째 성분을 보면
$$
\begin{aligned}
&\min(\lambda + x_j,\ \mu + y_j) \\
&= \lambda + x_j + \min(0,\ t_j - s), \\
&\qquad s = \lambda - \mu
\end{aligned}
$$
이므로 $\operatorname{tconv}\{x, y\} = \{z(s) + c\mathbf{1} : s, c \in \mathbb{R}\}$이다. $s \le \tau_1$이면 $t_j - s \ge 0$이므로 $z(s) = x = z(\tau_1)$이고, $s \ge \tau_m$이면 $z(s)_j = x_j + t_j - s = y_j - s$이므로 $z(s) = z(\tau_m) - (s - \tau_m)\mathbf{1}$이다. 따라서 $\tau_1 \le s \le \tau_m$만 보아도 된다.

(ii) $\tau_k \le s \le \tau_{k+1}$이라 하자. $t_j \le \tau_k$이면 $z(s)_j = x_j + t_j - s$이고 $z(\tau_k)_j = x_j + t_j - \tau_k$이다. 그렇지 않으면 $t_j \ge \tau_{k+1}$이므로 $z(s)_j = x_j = z(\tau_k)_j$이다. $z(s)$는 이 구간에서 $s$의 일차식이고 $z(\tau_k) \ne z(\tau_{k+1})$이므로 보통의 선분을 그린다.
:::

## 예시와 반례

:::example[평면에 그린 열대 선분]
$x = (0, 0, 0)$, $y = (4, 1, 0)$이면 $t = (4, 1, 0)$이고 $\tau$는 $0, 1, 4$입니다. $z(0) = (0, 0, 0)$, $z(1) = (0, 0, -1)$, $z(4) = (0, -3, -4)$입니다. 셋째 성분을 $0$으로 맞추면 $(0, 0)$, $(1, 1)$, $(4, 1)$입니다. 원점에서 대각선으로 $(1, 1)$까지 간 뒤 오른쪽으로 $(4, 1)$까지 갑니다.
:::

:::counterexample[두 점만으로 된 집합과 그 평행이동]
$n \ge 2$이고 $x$와 $y$의 차가 $\mathbf{1}$의 배수가 아니면, $\{x + c\mathbf{1}\} \cup \{y + c\mathbf{1}\}$ ($c \in \mathbb{R}$)은 (1)의 결론을 만족하지만 열대 볼록집합이 아닙니다. $t_j$의 값이 둘 이상이므로 $\tau_1 < s < \tau_2$인 $z(s)$는 어느 쪽에도 들어가지 않습니다.
:::

## 확인 질문

:::check[$n = 1$일 때 열대 볼록집합은 무엇인가?]
$\emptyset$과 $\mathbb{R}$뿐입니다. (1)에 의해 점 하나를 품으면 $\mathbb{R}$ 전체를 품습니다.
:::

:::check[두 열대 볼록집합의 합집합은 열대 볼록집합인가?]
일반적으로 아닙니다. 위의 반례에서 $\{x + c\mathbf{1} : c \in \mathbb{R}\}$과 $\{y + c\mathbf{1} : c \in \mathbb{R}\}$은 각각 한 점의 열대 볼록 껍질이지만 합집합은 열대 볼록집합이 아닙니다.
:::

---
title: 열대 행렬식과 볼록성의 예
title_en: Examples of Tropical Determinants and Convexity
aliases: [열대 삼각형, 열대 볼록과 볼록의 차이, tropical triangle, tropical convexity examples]
kind: proposition
field: convex-geometry
msc: ["52A30", "15A80", "14T10"]
level: undergrad
summary: 작은 행렬의 열대 행렬식과 열대 특이성을 계산하고, 평면에 그린 열대 삼각형 하나를 부등식으로 나타낸다. 열대 볼록집합이 볼록집합이 아닐 수 있고 볼록집합이 열대 볼록집합이 아닐 수 있다는 것을 구체적인 점으로 보인다.
requires: [real-number-arithmetic, order-properties-of-reals, convex-set, tropical-semiring, tropical-determinant, tropical-hyperplane, tropically-singular-matrix, tropically-convex-set, tropical-projection-and-separation]
proof: full
sources:
  - ref: develin-sturmfels-tropical-convexity
    loc: "2절의 첫 문단과 Figure 1, p.2; Theorem 2 와 그 증명, p.2–3"
    checked: original
    note: "(1, 1, 1) 방향으로 옮긴 점들을 같은 점으로 보고 평면에 그리는 방법의 출처이다. 출처는 첫째 좌표를 0 으로 맞추고 이 항목은 셋째 좌표를 0 으로 맞춘다. (3)은 세 점의 껍질을 그린 Figure 1 의 오른쪽 그림과 같은 발상이다. (5)는 보통의 초평면이 대부분 열대 볼록이 아니라는 p.3 의 말의 예이고, 확인 질문 '(5)에서 $x_1 + x_2 = 2x_3$ 대신 $x_1 = x_2$로 두면 열대 볼록집합인가?'는 두 좌표의 차가 일정한 초평면은 열대 볼록이라는 Theorem 2 의 특별한 경우이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
열대 연산은 [[tropical-semiring|열대 반환]], $\operatorname{tdet}$과 열대 특이는 [[tropical-determinant|열대 행렬식]], $\mathsf{H}(a)$는 [[tropical-hyperplane|열대 초평면]], 열대 볼록집합과 $\operatorname{tconv}$은 [[tropically-convex-set|열대 볼록집합]]의 것이다.

1. ($2 \times 2$ 행렬) $a, b, c, d$가 실수이고 $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$이면 $\operatorname{tdet} A = \min(a + d,\ b + c)$이고, $A$가 열대 특이인 것은 정확히 $a + d = b + c$일 때이다.
2. ($3 \times 3$ 행렬)
   $$
   \begin{aligned}
   A &= \begin{pmatrix} 0 & 2 & 0 \\ 2 & 0 & 0 \\ 3 & 3 & 0 \end{pmatrix}, \\
   A' &= \begin{pmatrix} 0 & 0 & 0 \\ 3 & 1 & 0 \\ 1 & 4 & 0 \end{pmatrix}
   \end{aligned}
   $$
   라 하면 $\operatorname{tdet} A = 0$이고 $A$는 열대 특이가 아니다. $\operatorname{tdet} A' = 1$이고 $A'$은 열대 특이이며, $A'$의 세 행은 모두 $\mathsf{H}((-1, -1, 0))$에 있다.
3. (열대 삼각형) $v_1 = (0, 2, 0)$, $v_2 = (2, 0, 0)$, $v_3 = (3, 3, 0)$은 (2)의 $A$의 세 행이다. 실수 $p$, $q$에 대하여 $(p, q, 0) \in \operatorname{tconv}\{v_1, v_2, v_3\}$인 것은 정확히
   $$
   \begin{gathered}
   0 \le p \le 3, \quad 0 \le q \le 3, \\
   |p - q| \le 2
   \end{gathered}
   $$
   일 때이다.
4. (볼록집합이 아닌 열대 볼록집합) $S = \operatorname{tconv}\{(0,0,0), (1,2,0)\}$이라 하면 $(p, q, 0) \in S$인 것은 정확히 $p = q \in [0, 1]$이거나 $p = 1$이고 $q \in [1, 2]$일 때이다. $(\tfrac12, 1, 0) \notin S$이므로 $S$는 [[convex-set|볼록집합]]이 아니다.
5. (열대 볼록집합이 아닌 볼록집합) $T = \{x \in \mathbb{R}^3 : x_1 + x_2 = 2x_3\}$은 $\mathbb{R}^3$의 볼록집합이고 $x \in T$, $c \in \mathbb{R}$이면 $x + c(1,1,1) \in T$이지만, 열대 볼록집합이 아니다.
:::

:::english
(1) For real $a, b, c, d$ the matrix $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ has $\operatorname{tdet} A = \min(a + d, b + c)$, and it is tropically singular exactly when $a + d = b + c$. (2) Let
$$
A = \begin{pmatrix} 0 & 2 & 0 \\ 2 & 0 & 0 \\ 3 & 3 & 0 \end{pmatrix}, \quad
A' = \begin{pmatrix} 0 & 0 & 0 \\ 3 & 1 & 0 \\ 1 & 4 & 0 \end{pmatrix}.
$$
Then $\operatorname{tdet} A = 0$ and $A$ is not tropically singular; $\operatorname{tdet} A' = 1$, $A'$ is tropically singular, and its three rows lie on $\mathsf{H}((-1, -1, 0))$. (3) Let $v_1 = (0, 2, 0)$, $v_2 = (2, 0, 0)$, $v_3 = (3, 3, 0)$ be the rows of $A$. For real $p, q$, the point $(p, q, 0)$ lies in $\operatorname{tconv}\{v_1, v_2, v_3\}$ if and only if $0 \le p \le 3$, $0 \le q \le 3$ and $|p - q| \le 2$. (4) Let $S = \operatorname{tconv}\{(0,0,0), (1,2,0)\}$. Then $(p, q, 0) \in S$ if and only if $p = q \in [0, 1]$, or $p = 1$ and $q \in [1, 2]$. Since $(\tfrac12, 1, 0) \notin S$, the set $S$ is not convex. (5) $T = \{x \in \mathbb{R}^3 : x_1 + x_2 = 2x_3\}$ is a convex subset of $\mathbb{R}^3$, and $x + c(1,1,1) \in T$ for $x \in T$ and $c \in \mathbb{R}$, but $T$ is not tropically convex.
:::

## 직관

열대 볼록집합은 $(1, 1, 1)$ 방향으로 뻗어 있으므로 셋째 좌표를 $0$으로 맞춘 단면만 그리면 됩니다. (3)과 (4)의 좌표 $(p, q)$가 그 그림의 좌표입니다.

(3)의 삼각형은 꼭짓점이 셋인데 그림은 육각형입니다. 정사각형 $[0,3] \times [0,3]$에서 왼쪽 위와 오른쪽 아래의 귀퉁이를 대각선 방향으로 잘라 낸 모양입니다. 변의 방향이 가로, 세로, 대각선 셋뿐이라는 점은 열대 직선에서 본 것과 같습니다. $(0,0)$은 주어진 세 점에 없지만 두 점 $(0,2)$와 $(2,0)$의 최솟값으로 생깁니다.

볼록과 열대 볼록은 어느 쪽도 다른 쪽을 품지 않습니다. (4)의 꺾은선은 열대에서는 가장 곧은 길이지만 보통의 눈에는 꺾여 있습니다. (5)의 평면은 보통의 눈에는 평평하지만 기울기가 열대에 맞지 않아서, 두 점의 최솟값이 평면을 벗어납니다.

## 증명

:::idea
행렬식은 치환을 모두 적어 계산한다. 껍질에 드는지는 좌표마다 최댓값이 나오는지를 보는 판정법으로 확인한다.
:::

:::hint
(3)에서 세 좌표마다 "어느 $v_i$에서 최댓값이 이 좌표에서 나오는가"의 조건을 적고, 가장 느슨한 것만 남기세요.
:::

:::proof
**(1)** $S_2$의 두 치환의 합이 $a + d$와 $b + c$이다.

**(2)** 각 행에서 고르는 열을 차례로 적는다. $A$에서는
$$
\begin{aligned}
&(1,2,3): 0, &&(1,3,2): 3, \\
&(2,1,3): 4, &&(2,3,1): 5, \\
&(3,1,2): 5, &&(3,2,1): 3
\end{aligned}
$$
이므로 최솟값 $0$은 한 번 나온다. $A'$에서는
$$
\begin{aligned}
&(1,2,3): 1, &&(1,3,2): 4, \\
&(2,1,3): 3, &&(2,3,1): 1, \\
&(3,1,2): 7, &&(3,2,1): 2
\end{aligned}
$$
이므로 최솟값 $1$이 두 번 나온다. $A'$의 행에 $(-1, -1, 0)$을 더하면 $(-1, -1, 0)$, $(2, 0, 0)$, $(0, 3, 0)$이고 모두 최솟값이 두 번 나온다.

**(3)** $x = (p, q, 0)$이면
$$
\begin{aligned}
x - v_1 &= (p,\ q - 2,\ 0), \\
x - v_2 &= (p - 2,\ q,\ 0), \\
x - v_3 &= (p - 3,\ q - 3,\ 0)
\end{aligned}
$$
이다. [[tropical-projection-and-separation|열대 볼록 껍질의 판정과 분리]]의 (2)에 의해, 좌표마다 그 좌표가 셋 가운데 어느 한 벡터의 최댓값이 되어야 한다.

첫째 좌표가 최댓값인 것은 차례로 "$p \ge q - 2$이고 $p \ge 0$", "$p \ge q + 2$이고 $p \ge 2$", "$p \ge q$이고 $p \ge 3$"일 때이다. 뒤의 두 조건에서는 첫째 조건이 나오므로, 필요한 것은 $p \ge 0$이고 $q - p \le 2$이다. $v_1$과 $v_2$의 역할과 두 좌표를 함께 바꾸면 둘째 좌표에서는 $q \ge 0$이고 $p - q \le 2$이다.

셋째 좌표가 최댓값인 것은 차례로 "$p \le 0$이고 $q \le 2$", "$p \le 2$이고 $q \le 0$", "$p \le 3$이고 $q \le 3$"일 때이다. 앞의 두 조건에서는 셋째 조건이 나오므로, 필요한 것은 $p \le 3$이고 $q \le 3$이다. 셋을 모으면 적힌 부등식이다.

**(4)** $x = (0,0,0)$, $y = (1,2,0)$이면 $t = (1, 2, 0)$이고, [[tropically-convex-set|열대 볼록집합]]의 (5)의 꺾이는 점은 $z(0) = (0,0,0)$, $z(1) = (0, 0, -1)$, $z(2) = (-1, 0, -2)$이다. 셋째 좌표가 $0$이 되도록 $(1,1,1)$의 실수배를 더하면 $(0,0,0)$, $(1,1,0)$, $(1,2,0)$이다. $1 \le s \le 2$ 또는 $0 \le s \le 1$에서 $z(s)$는 $s$의 일차식이고 여기에 $z(s)_3$을 뺀 것도 그러하므로, $S$에서 셋째 좌표가 $0$인 점은 $(0,0,0)$과 $(1,1,0)$을 잇는 선분과 $(1,1,0)$과 $(1,2,0)$을 잇는 선분의 점들이다. $(\tfrac12, 1, 0)$은 여기에 들지 않지만 $S$의 두 점 $(0,0,0)$과 $(1,2,0)$의 가운데 점이다.

**(5)** $T$의 두 점의 볼록결합은 같은 일차방정식을 만족하므로 $T$는 볼록집합이다. $(x_1 + c) + (x_2 + c) = 2(x_3 + c)$이므로 둘째 주장도 성립한다. $(0,0,0)$과 $(1,-1,0)$은 $T$에 있지만 $(0,0,0) \oplus (1,-1,0) = (0,-1,0)$은 $0 + (-1) \ne 0$이므로 $T$에 없다.
:::

## 예시와 반례

:::example[(3)의 삼각형의 점 확인하기]
$(p, q) = (1, 1)$이면 $x - v_1 = (1, -1, 0)$, $x - v_2 = (-1, 1, 0)$, $x - v_3 = (-2, -2, 0)$이고 최댓값이 차례로 첫째, 둘째, 셋째 좌표에서 나오므로 껍질에 듭니다. 실제로 $(1 \odot v_1) \oplus (1 \odot v_2) \oplus (0 \odot v_3) = \min\{(1,3,1), (3,1,1), (3,3,0)\} = (1,1,0)$입니다.
:::

:::counterexample[세 꼭짓점의 보통 삼각형보다 큰 열대 삼각형]
$(0, 0)$은 (3)의 조건을 만족하지만 보통의 삼각형 $\operatorname{conv}\{(0,2), (2,0), (3,3)\}$에는 없습니다. 그 삼각형의 점은 모두 $p + q \ge 2$를 만족합니다.
:::

## 확인 질문

:::check[(2)의 $A'$의 세 행이 정하는 세 점을 평면에 그리면 어떤 도형 위에 놓이는가?]
$(0, 0)$, $(3, 1)$, $(1, 4)$이고, $\alpha = \beta = -1$, $\gamma = 0$이 정하는 열대 직선, 곧 중심이 $(1, 1)$인 열대 직선 위에 놓입니다. 차례로 왼쪽 아래, 오른쪽, 위쪽 반직선에 하나씩 있습니다.
:::

:::check[(5)에서 $x_1 + x_2 = 2x_3$ 대신 $x_1 = x_2$로 두면 열대 볼록집합인가?]
그렇습니다. $x_1 = x_2$이고 $y_1 = y_2$이면 $\min(a + x_1, b + y_1) = \min(a + x_2, b + y_2)$입니다.
:::

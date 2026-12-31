---
title: 열대 초곡면의 예
title_en: Examples of Tropical Hypersurfaces
aliases: [열대 초곡면과 쌍대 분할의 예, examples of tropical hypersurfaces]
kind: proposition
field: algebraic-geometry
msc: ["14T15", "52B20"]
level: undergrad
summary: 평면의 열대 직선, 네 개의 단위 삼각형으로 나뉘는 열대 이차곡선, 정사각형 조각이 남는 경우를 계산한다. 한 변수에서는 쌍대 분할의 선분의 길이가 중복도이고, 다른 지수들의 평균보다 계수가 큰 지수는 최솟값을 주지 않는다.
requires: [tropical-polynomial-in-several-variables, tropical-polynomial-in-one-variable, fundamental-theorem-of-tropical-algebra, tropical-hypersurface, cells-of-a-tropical-polynomial, dual-subdivision, convex-hull-of-a-set, volume-of-a-simplex, standard-inner-product, sum-over-a-finite-set]
proof: full
sources:
  - ref: maclagan-introduction-to-tropical-geometry
    loc: "1 절, Example 1.2, 1.4, p.2"
    checked: original
    note: "출처는 (1)의 열대 직선과 한 변수 예를 다룬다."
  - ref: speyer-sturmfels-tropical-mathematics
    loc: "3 절, p.7"
    checked: original
    note: "출처는 직선이 한 점에서 나가는 세 반직선이라는 것과, 부등식 세 개를 만족하는 일반적인 이차식의 분할이 삼각형 네 개이고 안쪽의 변이 셋이라는 것을 적는다. (2)의 계수는 그 부등식 세 개를 만족한다."
  - ref: richter-gebert-sturmfels-theobald-first-steps
    loc: "3 절, Example 3.4, p.9–10, Proposition 3.5 다음 문단, p.11"
    checked: original
    note: "출처는 계수가 일반적이면 분할이 삼각형 분할이라고 적는다. (3)은 계수가 특별해서 그렇지 않은 경우이다. Example 3.4 는 열대 이차곡선을 계수에 따라 나눈다. (2)는 반직선에 놓이지 않은 꼭짓점이 하나 있는 경우 d 에 들고, 그 경우의 부등식 하나가 등식이 되면 두 직선의 합집합이라고 출처는 적는다."
  - ref: brugalle-et-al-tropical-geometry
    loc: "2.1 절, Example 2.1, p.6, Figure 2, p.7, 2.2 절, Example 2.4, p.7–8, Figure 3, p.8"
    checked: original
    note: "출처는 최댓값 규약이고 부호를 바꾸어 읽는다. 열대 직선의 칸과 쌍대 분할은 (1)의 것이다. 그림 2 와 3 은 열대 이차곡선 두 개와 그 분할을 그린다."
  - ref: gathmann-tropical-algebraic-geometry
    loc: "1.4 절, p.6, 2.2 절의 끝, p.10–11"
    checked: original
    note: "출처는 최댓값 규약이고 부호를 바꾸어 읽는다. 출처는 상수항이 없는 경우에 볼록 껍질의 꼭짓점이 아닌 지수를 빼도 곡선이 그대로라고 적는다. (5)와 같은 생각이다. p.10–11 은 분할의 평행사변형이 두 선분이 엇갈리는 점에 대응한다고 적으며, (3)의 t = 0 인 경우가 그런 모양이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
[[tropical-polynomial-in-several-variables|여러 변수의 열대 다항식]] $F$와 $A(x)$, [[tropical-hypersurface|열대 초곡면]] $V(F)$, [[cells-of-a-tropical-polynomial|칸]], [[dual-subdivision|쌍대 분할]] $\mathcal{S}$는 각 항목의 것이고 $\operatorname{conv}$는 [[convex-hull-of-a-set|볼록 껍질]]이다. 다음이 성립한다. (1)–(3)에서 $n = 2$이다.

1. (열대 직선) $F(x) = \min\{x_1, x_2, 0\}$이면 $V(F)$는 세 반직선
   $$
   \begin{gathered}
   \{x : x_1 = 0 \le x_2\}, \\
   \{x : x_2 = 0 \le x_1\}, \\
   \{x : x_1 = x_2 \le 0\}
   \end{gathered}
   $$
   의 합집합이다. 칸은 일곱 개이고, $\mathcal{S}$는 삼각형 $\operatorname{conv}\{(1, 0), (0, 1), (0, 0)\}$의 공집합이 아닌 면 전체이다.
2. (네 삼각형) $A = \{(i, j) \in \mathbb{Z}^2 : i, j \ge 0,\ i + j \le 2\}$이고 $c_{(i,j)} = i^2 + j^2 + (i + j)^2$이라 하자. $\mathcal{S}$의 2차원 원소는 다음 네 삼각형이다.
   $$
   \begin{gathered}
   \operatorname{conv}\{(0, 0), (1, 0), (0, 1)\}, \\
   \operatorname{conv}\{(1, 0), (0, 1), (1, 1)\}, \\
   \operatorname{conv}\{(1, 0), (2, 0), (1, 1)\}, \\
   \operatorname{conv}\{(0, 1), (0, 2), (1, 1)\}
   \end{gathered}
   $$
   대응하는 0차원 칸은 차례로 $(-2, -2)$, $(-4, -4)$, $(-6, -4)$, $(-4, -6)$ 한 점씩이다.
3. (정사각형) $t$가 실수이고 $F(x) = \min\{0,\ x_1,\ x_2,\ t + x_1 + x_2\}$라 하자. $\mathcal{S}$의 2차원 원소는, $t > 0$이면 $\operatorname{conv}\{(0, 0), (1, 0), (0, 1)\}$과 $\operatorname{conv}\{(1, 0), (0, 1), (1, 1)\}$이고, $t < 0$이면 $\operatorname{conv}\{(0, 0), (1, 0), (1, 1)\}$과 $\operatorname{conv}\{(0, 0), (0, 1), (1, 1)\}$이며, $t = 0$이면 네 지수의 볼록 껍질인 정사각형 하나이다. $t = 0$일 때 $V(F)$는 두 직선 $x_1 = 0$과 $x_2 = 0$의 합집합이다.
4. (한 변수) $n = 1$이고 지수의 성분이 모두 $0$ 이상이라 하자. $\mathbb{R}^1$의 원소를 그 성분과 같은 것으로 본다. $\mathcal{S}$의 1차원 원소는 $F$의 [[tropical-polynomial-in-one-variable|열대 근]] $\rho$마다 하나씩 있는 닫힌구간 $[i_-(\rho), i_+(\rho)]$이고, 그 길이는 $\rho$의 중복도이다.
5. (최솟값을 주지 않는 지수) $n$은 자연수이고 $a \in A$라 하자. 볼록 계수 $\lambda$가 $A - \{a\}$ 위에 있어
   $$
   \begin{aligned}
   a &= \sum_{b \in A - \{a\}} \lambda(b)\,b, \\
   c_a &> \sum_{b \in A - \{a\}} \lambda(b)\,c_b
   \end{aligned}
   $$
   이면 어떤 $x \in \mathbb{R}^n$에서도 $a \notin A(x)$이다.
:::

:::english
Tropical polynomials $F$ in several variables and $A(x)$, tropical hypersurfaces $V(F)$, cells and dual subdivisions $\mathcal{S}$ are those of the respective entries, and $\operatorname{conv}$ is the convex hull. The following hold. In (1)–(3), $n = 2$.

1. (A tropical line) If $F(x) = \min\{x_1, x_2, 0\}$, then $V(F)$ is the union of the three rays
   $$
   \begin{gathered}
   \{x : x_1 = 0 \le x_2\}, \\
   \{x : x_2 = 0 \le x_1\}, \\
   \{x : x_1 = x_2 \le 0\}.
   \end{gathered}
   $$
   There are seven cells, and $\mathcal{S}$ consists of all nonempty faces of the triangle $\operatorname{conv}\{(1, 0), (0, 1), (0, 0)\}$.
2. (Four triangles) Let $A = \{(i, j) \in \mathbb{Z}^2 : i, j \ge 0,\ i + j \le 2\}$ and $c_{(i,j)} = i^2 + j^2 + (i + j)^2$. The two-dimensional elements of $\mathcal{S}$ are the following four triangles.
   $$
   \begin{gathered}
   \operatorname{conv}\{(0, 0), (1, 0), (0, 1)\}, \\
   \operatorname{conv}\{(1, 0), (0, 1), (1, 1)\}, \\
   \operatorname{conv}\{(1, 0), (2, 0), (1, 1)\}, \\
   \operatorname{conv}\{(0, 1), (0, 2), (1, 1)\}
   \end{gathered}
   $$
   The corresponding zero-dimensional cells are, in this order, the single points $(-2, -2)$, $(-4, -4)$, $(-6, -4)$, $(-4, -6)$.
3. (A square) Let $t$ be a real number and $F(x) = \min\{0,\ x_1,\ x_2,\ t + x_1 + x_2\}$. The two-dimensional elements of $\mathcal{S}$ are $\operatorname{conv}\{(0, 0), (1, 0), (0, 1)\}$ and $\operatorname{conv}\{(1, 0), (0, 1), (1, 1)\}$ if $t > 0$; they are $\operatorname{conv}\{(0, 0), (1, 0), (1, 1)\}$ and $\operatorname{conv}\{(0, 0), (0, 1), (1, 1)\}$ if $t < 0$; and if $t = 0$ there is only one, the square that is the convex hull of the four exponents. If $t = 0$, then $V(F)$ is the union of the two lines $x_1 = 0$ and $x_2 = 0$.
4. (One variable) Let $n = 1$ and let the components of the exponents all be $\ge 0$. Identify the elements of $\mathbb{R}^1$ with their components. The one-dimensional elements of $\mathcal{S}$ are the closed intervals $[i_-(\rho), i_+(\rho)]$, one for each tropical root $\rho$ of $F$, and the length of this interval is the multiplicity of $\rho$.
5. (Exponents that never attain the minimum) Let $n$ be a natural number and $a \in A$. If there are convex coefficients $\lambda$ on $A - \{a\}$ with
   $$
   \begin{aligned}
   a &= \sum_{b \in A - \{a\}} \lambda(b)\,b, \\
   c_a &> \sum_{b \in A - \{a\}} \lambda(b)\,c_b,
   \end{aligned}
   $$
   then $a \notin A(x)$ for every $x \in \mathbb{R}^n$.
:::

## 직관

열대 직선은 세 갈래 길입니다. 지수가 세 개이므로 삼각형 하나와 짝을 이루고, 삼각형의 세 변에 세 반직선이 수직으로 대응합니다. 이차곡선에서는 삼각형이 네 개이므로 갈림길이 네 곳 생기고, 이웃한 두 삼각형이 나누는 변마다 갈림길을 잇는 선분이 하나씩 있습니다.

(3)은 계수를 조금 흔들면 그림이 어떻게 달라지는지 보여 줍니다. $t = 0$이면 두 직선이 한 점에서 엇갈립니다. $t$가 $0$에서 벗어나면 네 갈래 교차점이 세 갈래 갈림길 두 개로 벌어지고, 어느 쪽으로 벌어지는지는 $t$의 부호가 정합니다.

(5)는 말뚝 그림으로 읽을 수 있습니다. 어떤 말뚝이 이웃 말뚝들을 이은 면보다 높이 솟아 있으면 아래에서 올라오는 판은 그 말뚝에 닿지 못합니다.

## 증명

:::idea
점 하나에서 모든 항의 값을 계산하면 조각 하나를 찾습니다. 조각을 다 찾았는지는 넓이의 합으로 확인합니다. 쌍대 분할의 (5)에 의해 2차원 조각의 넓이의 합은 전체의 넓이이므로, 찾은 것만으로 넓이가 차면 더는 없습니다.
:::

:::hint
세 지수가 함께 최솟값을 주는 점은 연립일차방정식 두 개로 찾습니다. (2)의 첫 삼각형에서는 $0 = 2 + x_1 = 2 + x_2$입니다.
:::

:::proof
쌍대 분할의 항을 "분할의 (1)"처럼 적는다. $\mathbb{R}^2$에서 세 점 $(0, 0), (1, 0), (0, 1)$의 볼록 껍질의 부피는 $\frac{1}{2}$이고, (2)와 (3)에 나오는 삼각형은 모두 꼭짓점이 정수이고 두 변의 벡터가 만드는 행렬식의 절댓값이 $1$이므로 부피가 $\frac{1}{2}$이다([[volume-of-a-simplex|단체의 부피]]의 (1)).

**(넓이로 끝내기)** $\dim \operatorname{conv} A = 2$이고 서로 다른 $\mathcal{S}$의 2차원 원소 몇 개의 부피의 합이 $\operatorname{conv} A$의 부피와 같으면 다른 2차원 원소는 없다. 2차원 다포체의 부피는 양수이고, 분할의 (5)에 의해 2차원 원소 모두의 부피의 합이 $\operatorname{conv} A$의 부피이기 때문이다.

**(1)의 증명.** 지수 $(1, 0)$, $(0, 1)$, $(0, 0)$의 항은 $x_1$, $x_2$, $0$이다. 두 항이 같고 셋째 항이 그 이상이라는 조건을 적으면 순서대로 $x_1 = x_2 \le 0$, $x_1 = 0 \le x_2$, $x_2 = 0 \le x_1$이다. $V(F)$는 이 셋의 합집합이다. $A(0, 0) = A$이므로 $\operatorname{conv} A \in \mathcal{S}$이고, 분할의 (3)에 의해 그 공집합이 아닌 면은 모두 $\mathcal{S}$의 원소이다. 거꾸로 $A(x) \subseteq A(0, 0)$이므로 분할의 (2)에 의해 $\operatorname{conv} A(x) = \operatorname{conv} A(x) \cap \operatorname{conv} A$는 $\operatorname{conv} A$의 면이다. 삼각형의 공집합이 아닌 면은 꼭짓점 셋, 변 셋, 자신으로 일곱 개이고, 분할의 (4)에 의해 칸도 일곱 개이다.

**(2)의 증명.** 계수는 $c_{(0,0)} = 0$, $c_{(1,0)} = c_{(0,1)} = 2$, $c_{(2,0)} = c_{(0,2)} = 8$, $c_{(1,1)} = 6$이다. 네 점에서 여섯 항의 값은 다음과 같다.

| $x$ | $0$ | $2 + x_1$ | $2 + x_2$ | $8 + 2x_1$ | $6 + x_1 + x_2$ | $8 + 2x_2$ |
|---|---|---|---|---|---|---|
| $(-2, -2)$ | $0$ | $0$ | $0$ | $4$ | $2$ | $4$ |
| $(-4, -4)$ | $0$ | $-2$ | $-2$ | $0$ | $-2$ | $0$ |
| $(-6, -4)$ | $0$ | $-4$ | $-2$ | $-4$ | $-4$ | $0$ |
| $(-4, -6)$ | $0$ | $-2$ | $-4$ | $0$ | $-4$ | $-4$ |

줄마다 최솟값을 주는 지수를 모으면 적은 네 삼각형의 꼭짓점이다. 네 삼각형의 부피의 합은 $2$이고, $\operatorname{conv} A = \operatorname{conv}\{(0, 0), (2, 0), (0, 2)\}$의 부피도 $2$이므로 다른 2차원 원소는 없다. 분할의 (4)에 의해 대응하는 칸은 0차원이고, 그 칸은 적은 점을 원소로 가지므로 그 한 점이다.

**(3)의 증명.** $\operatorname{conv} A$는 부피가 $1$인 정사각형이다. $t > 0$이면 $(0, 0)$에서 네 항의 값은 $0, 0, 0, t$이고 $(-t, -t)$에서는 $0, -t, -t, -t$이므로 앞의 두 삼각형이 $\mathcal{S}$에 든다. $t < 0$이면 $(0, -t)$에서 네 항의 값은 $0, 0, -t, 0$이고 $(-t, 0)$에서는 $0, -t, 0, 0$이며 $-t > 0$이므로 뒤의 두 삼각형이 $\mathcal{S}$에 든다. 두 경우 모두 부피의 합이 $1$이므로 다른 2차원 원소는 없다. $t = 0$이면 $A(0, 0) = A$이므로 정사각형이 $\mathcal{S}$에 들고 부피가 $1$이므로 다른 것은 없다. 이때 $F(x) = \min\{0, x_1\} + \min\{0, x_2\}$는 곱의 함수이므로 열대 초곡면의 (2)와 (3)에 의해 $V(F)$는 $\min\{0, x_1\}$의 열대 초곡면 $x_1 = 0$과 $\min\{0, x_2\}$의 열대 초곡면 $x_2 = 0$의 합집합이다.

**(4)의 증명.** $\operatorname{conv} A(x)$는 $i_-(x)$와 $i_+(x)$를 두 끝으로 하는 선분이거나 한 점이고, 차원이 $1$인 것은 정확히 $x$가 열대 근일 때이다. $\rho < \rho'$이 열대 근이면 한 변수 열대 다항식의 (1)에 의해 $i_+(\rho') \le i_-(\rho) < i_+(\rho)$이므로 두 구간은 다르다. 길이가 중복도라는 것은 중복도의 정의이다.

**(5)의 증명.** $x \in \mathbb{R}^n$이라 하자. 모든 $b \in A$에서 $c_b + \langle b, x \rangle \ge F(x)$이므로
$$
\begin{aligned}
&c_a + \langle a, x \rangle \\
&\quad > \sum_{b \in A - \{a\}} \lambda(b)(c_b + \langle b, x \rangle) \\
&\quad \ge F(x)
\end{aligned}
$$
이다. 따라서 $a \notin A(x)$이다.
:::

## 예시와 반례

:::example[숨은 지수가 있는 삼각형]
$A = \{(0, 0), (3, 0), (0, 3), (1, 1)\}$이고 앞의 세 계수가 $0$, $c_{(1,1)} = 1$이라 합시다. $(1, 1)$은 앞의 세 점의 평균이고 앞의 세 계수의 평균은 $0$이므로, (5)에 의해 $(1, 1)$은 어느 $A(x)$에도 들지 않습니다. $V(F)$는 $\min\{0, 3x_1, 3x_2\}$의 열대 초곡면과 같고, 원점에서 나가는 세 반직선입니다.
:::

:::example[열대 이차곡선의 선분]
(2)에서 $(-2, -2)$와 $(-4, -4)$를 잇는 선분에서는 $(1, 0)$과 $(0, 1)$이 함께 최솟값을 줍니다. 선분의 방향은 $(1, 1)$이고, 짝지어진 변의 방향은 $(1, 0) - (0, 1) = (1, -1)$입니다. 두 벡터의 내적은 $0$입니다.
:::

:::counterexample[계수가 평균과 같은 지수]
(5)의 부등호를 등호로 바꾸면 결론이 달라질 수 있습니다. 위의 예에서 $c_{(1,1)} = 0$으로 바꾸면 $A(0, 0)$은 네 지수를 모두 갖습니다. 그래도 $\operatorname{conv} A(0, 0)$은 같은 삼각형이므로 $\mathcal{S}$는 달라지지 않습니다.
:::

## 확인 질문

:::check[(2)에서 $V(F)$에는 두 갈림길을 잇는 선분이 몇 개 있습니까?]
세 개입니다. $(-4, -4)$가 나머지 세 점과 하나씩 이어집니다. 가운데 삼각형의 세 변이 다른 세 삼각형과 하나씩 나누는 변이기 때문입니다.
:::

:::check[$F(x) = \min\{0,\ 1 + x_1,\ 2x_1\}$을 두 변수의 다항식으로 보면 쌍대 분할의 2차원 원소는 몇 개입니까?]
없습니다. 지수 $(0, 0), (1, 0), (2, 0)$이 한 직선 위에 있어 볼록 껍질의 차원이 $1$입니다. 가운데 지수는 계수 $1$이 양 끝의 계수의 평균 $0$보다 크므로 (5)에 의해 최솟값을 주지 않고, $V(F)$는 직선 $x_1 = 0$입니다.
:::

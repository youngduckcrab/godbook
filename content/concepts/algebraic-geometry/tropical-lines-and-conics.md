---
title: 열대 직선과 이차곡선의 예
title_en: Examples of Tropical Lines and Conics
aliases: [열대 이차곡선, 다섯 점을 지나는 열대 이차곡선, tropical lines and conics, tropical conic through five points]
kind: proposition
field: algebraic-geometry
msc: ["14T10"]
level: undergrad
summary: 두 점을 지나는 열대 직선, 두 열대 직선의 안정 교점, 열대 직선과 이차곡선의 교점을 직접 계산한다. 평면의 다섯 점을 지나는 차수가 2 인 열대 곡선이 있다는 것을 열대 행렬식으로 보인다.
requires: [tropical-hyperplane, tropical-determinant, tropical-polynomial-in-several-variables, tropical-hypersurface, tropical-plane-curve, tropical-curves-of-degree-d, genus-of-a-tropical-plane-curve, mixed-area, tropical-intersection-multiplicity, tropical-bezout-theorem, stable-intersection]
proof: full
sources:
  - ref: richter-gebert-sturmfels-theobald-first-steps
    loc: "5절 Solving linear equations using Cramer's rule, Lemma 5.5, Corollary 5.6 (p.20)과 그 뒤의 설명 (p.21); 4절 Figure 11 (p.14), Figure 13의 설명 (p.16); 2절 Example 2.4 (p.5); 3절 Lemma 3.7 의 증명 (p.12)"
    checked: original
    note: "(4)에서 $d = 2$인 경우의 존재가 출처의 Corollary 5.6의 첫 문장이다. 점마다 지수들의 값을 한 줄로 적은 행렬에 열대 크라머 공식을 쓰는 방법도 출처의 것이다. 출처는 유일할 조건도 적지만 이 항목은 존재만 다룬다. 같은 점을 다섯 번 고르면 그 점이 꼭짓점인 두 겹의 직선이 나온다는 것은 p.21에 있고, 예시 '같은 점을 다섯 번 고르면'과 같다. (3)의 두 상황은 Figure 11, 13에 그려진 것과 같은 종류이다. Example 2.4 는 일반적인 두 직선이 한 점에서 만난다고 적고, Lemma 3.7 의 증명은 (2)처럼 반직선을 따라 겹치는 두 직선을 든다."
  - ref: brugalle-et-al-tropical-geometry
    loc: "2.4절, Example 2.14 (p.12), Figure 8 (p.13)"
    checked: original
    note: "출처는 최댓값 규약이고 부호를 바꾸어 읽는다. 출처는 열대 직선이 이차곡선과 중복도가 1 인 두 점에서 만나는 그림과 중복도가 2 인 한 점에서 만나는 그림을 든다. (3)의 두 상황과 같은 종류이다."
  - ref: speyer-sturmfels-tropical-mathematics
    loc: "3절, Fact 4 (p.7–8)"
    checked: original
    note: "출처는 일반적인 두 점을 지나는 직선과 일반적인 다섯 점을 지나는 이차곡선이 하나씩 있다고 적는다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
평면의 점을 $(s, t)$로 쓴다. 열대 직선은 [[tropical-hyperplane|열대 초평면]]의 것이고, $V(F)$는 [[tropical-hypersurface|열대 초곡면]], 차수는 [[tropical-curves-of-degree-d|차수가 d 인 열대 곡선]], 중복도와 횡단 교점은 [[tropical-intersection-multiplicity|열대 교점의 중복도]], 안정 교점은 [[stable-intersection|조금 옮긴 두 곡선의 교점]]의 것이다. $p = (p_1, p_2) \in \mathbb{R}^2$에 대하여 차수가 $1$인 열대 다항식
$$
L_p = \min\{s - p_1,\ t - p_2,\ 0\}
$$
을 생각한다. $V(L_p)$는 마디가 $p$인 열대 직선이다. 다음이 성립한다.

1. (두 점을 지나는 직선) $V(L_{(1,1)})$은 $(0, 0)$과 $(2, 1)$을 지난다.
2. (두 직선) $p, q \in \mathbb{R}^2$이면 $L_p$와 $L_q$의 안정 교점은 정확히 하나이고 그 중복도는 $1$이다. $p = (0, 0)$, $q = (2, 0)$이면 $V(L_p) \cap V(L_q) = \{(s, 0) : s \ge 2\}$이고 안정 교점은 $(2, 0)$이다.
3. (직선과 이차곡선) 차수가 $2$인 열대 다항식
   $$
   \begin{aligned}
   C = \min\{&0,\ s + 2,\ t + 2, \\
   &2s + 8,\ s + t + 6, \\
   &2t + 8\}
   \end{aligned}
   $$
   를 생각하자. $C$의 마디는 $(-2, -2)$, $(-4, -4)$, $(-6, -4)$, $(-4, -6)$이다.
   - (i) $L_{(-7,0)}$과 $C$의 안정 교점은 $(-2, 0)$과 $(-6, 0)$이고, 둘 다 중복도가 $1$인 횡단 교점이다.
   - (ii) $V(L_{(-4,-4)}) \cap V(C) = \{(-4, -4)\}$이고 이 점의 중복도는 $2$이다.
4. (주어진 점을 지나는 곡선) $d$가 자연수이고 $N = \frac{(d + 1)(d + 2)}{2} - 1$이라 하자. 평면의 점 $N$개가 주어지면, 같은 점이 되풀이되더라도, 그 점을 모두 품는 $V(F)$를 정하는 차수가 $d$인 열대 다항식 $F$가 있다. 특히 평면의 다섯 점을 모두 지나는 차수가 $2$인 열대 곡선이 있다.
:::

:::english
Write points of the plane as $(s, t)$. For $p = (p_1, p_2) \in \mathbb{R}^2$ consider the tropical polynomial $L_p = \min\{s - p_1,\ t - p_2,\ 0\}$ of degree $1$; $V(L_p)$ is the tropical line with vertex $p$.

1. (A line through two points) $V(L_{(1,1)})$ passes through $(0, 0)$ and $(2, 1)$.
2. (Two lines) For $p, q \in \mathbb{R}^2$ the polynomials $L_p$ and $L_q$ have exactly one stable intersection point, and its multiplicity is $1$. If $p = (0, 0)$ and $q = (2, 0)$, then $V(L_p) \cap V(L_q) = \{(s, 0) : s \ge 2\}$ and the stable intersection point is $(2, 0)$.
3. (A line and a conic) Consider the tropical polynomial $C = \min\{0,\ s + 2,\ t + 2,\ 2s + 8,\ s + t + 6,\ 2t + 8\}$ of degree $2$. Its vertices are $(-2, -2)$, $(-4, -4)$, $(-6, -4)$ and $(-4, -6)$.
   - (i) The stable intersection points of $L_{(-7,0)}$ and $C$ are $(-2, 0)$ and $(-6, 0)$; both are transversal intersections of multiplicity $1$.
   - (ii) $V(L_{(-4,-4)}) \cap V(C) = \{(-4, -4)\}$, and this point has multiplicity $2$.
4. (Curves through given points) Let $d$ be a natural number and $N = \frac{(d + 1)(d + 2)}{2} - 1$. Given $N$ points of the plane, repetitions allowed, there is a tropical polynomial $F$ of degree $d$ such that $V(F)$ contains all of them. In particular there is a tropical curve of degree $2$ through any five points of the plane.
:::

## 직관

보통의 평면에서 서로 다른 두 직선은 평행하지 않으면 한 점에서 만나고, 다섯 점은 이차곡선 하나를 지나가게 합니다. 열대 평면에서도 비슷한 말이 성립하는데 더 깔끔합니다. 평행이라는 예외가 없습니다. 겹치는 반직선이 있을 때도 안정 교점은 언제나 하나입니다.

열대 직선은 Y자 모양의 표지판이라고 생각하면 됩니다. 두 표지판을 아무렇게나 놓으면 팔 하나와 팔 하나가 한 번 엇갈립니다. 팔이 정확히 겹쳐지는 특별한 자리에서는 겹친 팔의 시작점이 교점의 노릇을 합니다.

(4)의 수 $N$은 미지수의 수에서 $1$을 뺀 것입니다. 차수가 $d$인 다항식의 계수는 $N + 1$개이고, 계수에 같은 수를 더해도 곡선은 바뀌지 않으므로 자유도가 $N$입니다. 점 하나를 지나라는 조건이 자유도를 하나씩 쓴다고 보면 점은 $N$개까지 정할 수 있습니다.

## 증명

:::idea
점마다 항의 값을 적고 최솟값이 두 번 나오는지 본다. 교점을 다 찾았는지는 열대 베주 정리로 확인한다. 중복도의 합이 차수의 곱에 이르면 더 찾을 것이 없다. (4)는 점마다 지수들의 값을 한 줄로 적어 만든 행렬에 열대 초평면의 결과를 쓴다.
:::

:::hint
(4)에서 점 $(s, t)$를 지난다는 조건은, 성분이 $is + jt$인 $\mathbb{R}^{N+1}$의 벡터가 계수들이 정하는 열대 초평면에 속한다는 것과 같다.
:::

:::proof
$L_p$의 계수는 $\alpha = -p_1$, $\beta = -p_2$, $\gamma = 0$이므로 마디는 $(\gamma - \alpha, \gamma - \beta) = p$이고, $V(L_p)$는 $p$에서 $(1, 0)$, $(0, 1)$, $(-1, -1)$ 방향으로 나가는 세 반직선의 합집합이다(차수가 $d$인 열대 곡선의 (3)).

**(1)** 세 수 $s - 1$, $t - 1$, $0$은 $(0, 0)$에서 $-1, -1, 0$이고 $(2, 1)$에서 $1, 0, 0$이다. 두 점에서 모두 최솟값이 두 번 나온다. 이 직선은 [[tropical-hyperplane|열대 초평면]]의 (3)의 (ii)의 식으로 얻은 $\alpha = 0$, $\beta = 0$, $\gamma = 1$이 정하는 것이다.

**(2)** [[tropical-bezout-theorem|열대 베주 정리]]의 (2)에 의해 중복도의 합은 $1$이고, 조금 옮긴 두 곡선의 교점의 (4)에 의해 안정 교점의 중복도는 자연수이다. 따라서 안정 교점은 하나이고 중복도는 $1$이다.

$p = (0, 0)$, $q = (2, 0)$이라 하자. $V(L_p)$의 점은 $k \ge 0$에 대한 $(k, 0)$, $(0, k)$, $(-k, -k)$이고, $V(L_q)$의 점은 $l \ge 0$에 대한 $(2 + l, 0)$, $(2, l)$, $(2 - l, -l)$이다. $V(L_p)$의 점 가운데 둘째 좌표가 양수인 것은 첫째 좌표가 $0$이고 $V(L_q)$의 그런 점은 첫째 좌표가 $2$이므로, 둘째 좌표가 양수인 공통점은 없다. 둘째 좌표가 $-k < 0$인 점은 각각 $(-k, -k)$와 $(2 - k, -k)$이므로 공통점이 없다. 둘째 좌표가 $0$인 점은 각각 첫째 좌표가 $0$ 이상인 것과 $2$ 이상인 것이다. 따라서 교집합은 $\{(s, 0) : s \ge 2\}$이다. $s > 2$이면 $L_p$와 $L_q$에서 최솟값을 주는 지수가 모두 $(0, 1)$과 $(0, 0)$이므로 중복도는 $0$이다(교점의 중복도의 (2)의 (ii)). 하나뿐인 안정 교점은 교집합의 점이므로 $(2, 0)$이다.

**(3)** $C$의 여섯 항의 값을 $0$, $s + 2$, $t + 2$, $2s + 8$, $s + t + 6$, $2t + 8$의 차례로 적는다. 네 점에서의 값은 다음과 같다.

- $(-2, -2)$에서 $0, 0, 0, 4, 2, 4$이고 최솟값을 주는 지수는 $(0, 0)$, $(1, 0)$, $(0, 1)$이다.
- $(-4, -4)$에서 $0, -2, -2, 0, -2, 0$이고 $(1, 0)$, $(0, 1)$, $(1, 1)$이다.
- $(-6, -4)$에서 $0, -4, -2, -4, -4, 0$이고 $(1, 0)$, $(2, 0)$, $(1, 1)$이다.
- $(-4, -6)$에서 $0, -2, -4, 0, -4, -4$이고 $(0, 1)$, $(1, 1)$, $(0, 2)$이다.

넷 다 넓이가 $\frac{1}{2}$인 삼각형이므로 네 점은 마디이다. 넓이의 합 $2$가 $\operatorname{vol}(2\Delta) = 2$와 같으므로 마디는 이것뿐이다([[genus-of-a-tropical-plane-curve|열대 곡선의 종수]]의 (4)의 (i)로도 마디는 $4$개 이하이다).

(i) $(-2, 0)$에서 $C$의 값은 $0, 0, 2, 4, 4, 8$이고 최솟값을 주는 지수는 $(0, 0)$, $(1, 0)$이다. $L_{(-7,0)} = \min\{s + 7, t, 0\}$의 값은 $5, 0, 0$이고 지수는 $(0, 1)$, $(0, 0)$이다. $(-6, 0)$에서 $C$의 값은 $0, -4, 2, -4, 0, 8$이고 지수는 $(1, 0)$, $(2, 0)$이며, $L_{(-7,0)}$의 값은 $1, 0, 0$이고 지수는 $(0, 1)$, $(0, 0)$이다. 두 점에서 모두 두 선분은 가로와 세로이고 길이가 $1$이므로 횡단 교점이고, [[mixed-area|혼합 넓이]]의 (3)에 의해 중복도는 $1$이다. 중복도의 합은 $1 \cdot 2 = 2$이므로 다른 안정 교점은 없다.

(ii) $V(L_{(-4,-4)})$의 점은 $k \ge 0$에 대한 $(-4 + k, -4)$, $(-4, -4 + k)$, $(-4 - k, -4 - k)$이다. $k > 0$이라 하자. 첫째 점에서 $C$의 값은
$$
\begin{gathered}
0,\ -2 + k,\ -2, \\
2k,\ -2 + k,\ 0
\end{gathered}
$$
이고 최솟값 $-2$는 한 번 나온다. 둘째 점에서는 $s$와 $t$를 바꾼 것이므로 역시 한 번 나온다. 셋째 점에서 $C$의 값은
$$
\begin{gathered}
0,\ -2 - k,\ -2 - k, \\
-2k,\ -2 - 2k,\ -2k
\end{gathered}
$$
이고 최솟값 $-2 - 2k$는 한 번 나온다. 따라서 $V(C)$와의 공통점은 $(-4, -4)$뿐이다. 중복도의 합이 $2$이고 안정 교점은 공통점이므로 이 점의 중복도는 $2$이다.

**(4)** $A = d\Delta \cap \mathbb{Z}^2$이라 하자. $A$는 $i, j \ge 0$이고 $i + j \le d$인 $(i, j)$ 전체의 집합이고 원소는 $1 + 2 + \cdots + (d + 1) = N + 1$개이다. $N + 1 \ge 3$이다. $A$의 원소를 $a_1, \dots, a_{N+1}$로 늘어놓는다. 주어진 점 $x_1, \dots, x_N$에 대하여
$$
\begin{aligned}
P_k = \bigl(&\langle a_1, x_k \rangle, \dots, \\
&\langle a_{N+1}, x_k \rangle\bigr) \in \mathbb{R}^{N+1}
\end{aligned}
$$
로 둔다. 열대 초평면의 (2)를 $n = N + 1$로 $P_1, \dots, P_N$에 쓰면, 모든 $k$에서 $P_k \in \mathsf{H}(c)$인 $c = (c_1, \dots, c_{N+1}) \in \mathbb{R}^{N+1}$이 있다. $c_j$는 $P_k$들을 행으로 하는 행렬에서 $j$번째 열을 지운 행렬의 [[tropical-determinant|열대 행렬식]]이다. 지수 집합이 $A$이고 $a_j$의 계수가 $c_j$인 열대 다항식을 $F$라 하자. $A$는 $(0, 0)$, $(d, 0)$, $(0, d)$를 원소로 가지므로 $F$의 차수는 $d$이다. $P_k \in \mathsf{H}(c)$는 $c_j + \langle a_j, x_k \rangle$의 최솟값이 두 번 이상 나온다는 뜻이므로 $x_k \in V(F)$이다. $d = 2$이면 $N = 5$이다.
:::

## 예시와 반례

:::example[같은 점을 다섯 번 고르면]
(4)에서 $d = 2$이고 다섯 점이 모두 $(0, 0)$이면 $P_k$는 모두 영벡터이고 $c_j$도 모두 $0$입니다. $F = \min\{0, s, t, 2s, s + t, 2t\}$의 곡선은 원점에서 $(1, 0)$, $(0, 1)$, $(-1, -1)$ 방향으로 나가는 세 반직선이고, 무게는 모두 $2$입니다. 열대 직선을 두 번 겹친 모양입니다.
:::

:::example[두 직선이 가로질러 만나는 경우]
$p = (0, 0)$, $q = (2, 1)$이면 $L_q$의 $(-1, -1)$ 방향 반직선이 $(1, 0)$에서 $L_p$의 가로 반직선과 만납니다. $|\det((1, 0), (1, 1))| = 1$이므로 중복도는 $1$이고, (2)에 의해 안정 교점은 이것뿐입니다.
:::

:::counterexample[다섯 점을 지나는 차수 2 의 곡선이 하나가 아닌 예]
다섯 점을 모두 $(0, 0)$으로 고르면 위의 $F$ 말고도 (3)의 $C$를 평행이동해 마디 하나를 원점에 놓은 곡선이 다섯 점을 모두 지납니다. (4)는 곡선이 있다는 것만 말하고 하나뿐이라고 말하지 않습니다.
:::

## 확인 질문

:::check[차수가 3 인 열대 곡선은 아무 점 몇 개를 지나게 할 수 있을까요?]
$N = \frac{4 \cdot 5}{2} - 1 = 9$개입니다.
:::

:::check[두 점을 지나는 열대 직선은 언제나 하나뿐일까요?]
아닙니다. $(0, 0)$과 $(1, 0)$을 지나는 열대 직선은 마디가 $(-k, 0)$($k \ge 0$)인 것이 모두 됩니다. 두 점이 같은 가로 반직선에 놓이기 때문입니다.
:::

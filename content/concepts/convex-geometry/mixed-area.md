---
title: 두 볼록다각형의 혼합 넓이
title_en: Mixed Area of Two Convex Polygons
aliases: [혼합 넓이, 혼합 부피 (평면), mixed area, mixed volume in the plane]
kind: theorem
field: convex-geometry
msc: ["52A39", "52A38"]
level: undergrad
summary: 평면의 두 다포체의 덧셈집합의 넓이에서 각각의 넓이를 뺀 수를 혼합 넓이라 한다. 혼합 넓이는 0 이상이고, 둘 가운데 하나가 점이거나 둘이 평행한 선분일 때만 0 이다. 두 선분의 혼합 넓이는 행렬식의 절댓값이다.
requires: [polytope, sumset, convex-set, convex-hull-of-a-set, direction-space-of-a-convex-set, jordan-measurable-set, jordan-measurable-set-operations, volume-under-linear-map, counting-and-volume, linear-functions-separating-vertices, standard-inner-product, determinant, linear-independence]
proof: full
sources:
  - ref: gathmann-tropical-algebraic-geometry
    loc: "2.3절 Bézout's theorem (p.12)"
    checked: original
    note: "출처는 큰 삼각형의 넓이에서 두 삼각형의 넓이를 뺀 수 $d_1d_2$를 베주 정리의 증명에서 쓰고, 토릭 다양체의 초곡면 n 개를 다룰 때는 그 자리에 볼록다포체의 혼합 부피가 온다고 적는다. 이 항목은 그 뺄셈을 평면의 모든 두 다포체에 대한 정의로 삼고 성질을 증명했다."
  - ref: brugalle-et-al-tropical-geometry
    loc: "2.4절의 교점의 중복도 (pp.11–12), Exercises 2 의 (4) (p.13)"
    checked: original
    note: "출처의 연습문제 (4)는 두 뉴턴 다각형의 mixed volume 을 합의 넓이에서 두 넓이를 뺀 수로 적는다. 이 항목의 정의와 같다. 두 열대 곡선의 교점의 중복도는 그 점에 쌍대인 다각형의 넓이와 같고, (3)의 평행사변형이 그 다각형이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$\mathbb{R}^2$에는 [[standard-inner-product|표준내적]] $\langle x, y \rangle$를 준다. [[polytope|다포체]]는 공집합이 아닌 유한집합의 [[convex-hull-of-a-set|볼록 껍질]]이고 점과 선분도 다포체이다. 방향공간 $\operatorname{Dir}$와 차원 $\dim$은 [[direction-space-of-a-convex-set|볼록집합의 방향공간과 차원]]의 것이고, $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합의 부피]], 곧 평면에서의 넓이이다. $Q + R = \{q + r : q \in Q,\ r \in R\}$은 [[sumset|덧셈집합]]이다. 다포체는 조르당 가측이다([[counting-and-volume]]의 (2)의 (i)).

$Q, R \subseteq \mathbb{R}^2$이 다포체이면 $Q + R$도 다포체이다. 실수
$$
\begin{aligned}
&M(Q, R) \\
&\quad = \operatorname{vol}(Q + R) - \operatorname{vol}(Q) - \operatorname{vol}(R)
\end{aligned}
$$
을 $Q$와 $R$의 **혼합 넓이**(mixed area)라 한다. 다음이 성립한다. $Q, R \subseteq \mathbb{R}^2$은 다포체이다.

1. (대칭과 평행이동) $M(Q, R) = M(R, Q)$이다. $a, b \in \mathbb{R}^2$이면 $M(Q + a, R + b) = M(Q, R)$이다. $Q$나 $R$가 한 점 집합이면 $M(Q, R) = 0$이다.
2. (부호) $M(Q, R) \ge 0$이다. $M(Q, R) = 0$인 것은 정확히 다음 가운데 하나가 성립할 때이다.
   - (i) $Q$나 $R$가 한 점 집합이다.
   - (ii) $\dim Q = \dim R = 1$이고 $\operatorname{Dir} Q = \operatorname{Dir} R$이다.
3. (두 선분) $a, b, u, v \in \mathbb{R}^2$이고 $Q = \operatorname{conv}\{a, a + u\}$, $R = \operatorname{conv}\{b, b + v\}$이면 $M(Q, R) = |\det(u, v)|$이다. $\det(u, v)$는 $u$, $v$를 열로 하는 행렬의 [[determinant|행렬식]]이고, $u$나 $v$가 $0$이어도 된다.
4. (표준 삼각형의 배수) $\Delta = \operatorname{conv}\{(0, 0), (1, 0), (0, 1)\}$이고 $d, e > 0$이 실수이면 $M(d\Delta, e\Delta) = de$이다.
5. (자기 자신과의 혼합 넓이) $M(Q, Q) = 2\operatorname{vol}(Q)$이다.
:::

:::english
Give $\mathbb{R}^2$ the standard inner product. A polytope is the convex hull of a nonempty finite set, so points and segments are polytopes. Write $\operatorname{Dir}$ and $\dim$ for the direction space and dimension of a convex set, $\operatorname{vol}$ for the Jordan volume, that is, the area in the plane, and $Q + R = \{q + r : q \in Q,\ r \in R\}$ for the sumset. Polytopes are Jordan measurable.

If $Q, R \subseteq \mathbb{R}^2$ are polytopes, so is $Q + R$. The real number $M(Q, R) = \operatorname{vol}(Q + R) - \operatorname{vol}(Q) - \operatorname{vol}(R)$ is called the **mixed area** of $Q$ and $R$. For polytopes $Q, R \subseteq \mathbb{R}^2$ the following hold.

1. (Symmetry and translation) $M(Q, R) = M(R, Q)$. If $a, b \in \mathbb{R}^2$, then $M(Q + a, R + b) = M(Q, R)$. If $Q$ or $R$ is a single point, then $M(Q, R) = 0$.
2. (Sign) $M(Q, R) \ge 0$, and $M(Q, R) = 0$ exactly when one of the following holds.
   - (i) $Q$ or $R$ is a single point.
   - (ii) $\dim Q = \dim R = 1$ and $\operatorname{Dir} Q = \operatorname{Dir} R$.
3. (Two segments) If $a, b, u, v \in \mathbb{R}^2$, $Q = \operatorname{conv}\{a, a + u\}$ and $R = \operatorname{conv}\{b, b + v\}$, then $M(Q, R) = |\det(u, v)|$, where $\det(u, v)$ is the determinant of the matrix with columns $u$, $v$; here $u$ or $v$ may be $0$.
4. (Multiples of the standard triangle) If $\Delta = \operatorname{conv}\{(0, 0), (1, 0), (0, 1)\}$ and $d, e > 0$ are real numbers, then $M(d\Delta, e\Delta) = de$.
5. (Mixed area with itself) $M(Q, Q) = 2\operatorname{vol}(Q)$.
:::

## 직관

$Q + R$는 $R$를 평행이동하며 $Q$ 위로 끌고 다닐 때 지나간 자리입니다. 가로 $a$, 세로 $b$인 직사각형과 가로 $c$, 세로 $d$인 직사각형을 더하면 가로 $a + c$, 세로 $b + d$인 직사각형이 됩니다. 넓이는
$$
(a + c)(b + d) = ab + cd + (ad + bc)
$$
입니다. 앞의 두 항은 각각의 넓이이고, 나머지 $ad + bc$가 혼합 넓이입니다. $(x + y)^2 = x^2 + y^2 + 2xy$에서 $2xy$에 해당하는 몫입니다.

두 선분은 넓이가 없지만 더하면 평행사변형이 됩니다. 이때는 평행사변형의 넓이 전부가 혼합 넓이입니다. 두 선분이 평행하면 더해도 선분이므로 $0$입니다. (2)는 혼합 넓이가 $0$이 되는 까닭이 이런 것뿐이라고 말합니다.

(4)의 $de$는 차수가 $d$, $e$인 두 평면 곡선이 만나는 점의 수로 익숙한 수입니다. 열대 곡선에서는 이 넓이가 실제로 교점을 세는 데 쓰입니다.

## 증명

:::idea
(2)가 중심이다. 한 방향으로 볼 때 $Q$의 맨 위 점과 $R$의 맨 아래 점을 원점으로 옮기면, $Q$와 $R$는 원점에서만 만나고 둘 다 $Q + R$에 들어간다. 그래서 넓이의 합은 $Q + R$의 넓이를 넘지 않는다. 두 도형 사이의 빈틈에 $Q + R$의 작은 평행사변형을 하나 넣으면 부등호가 엄격해진다.
:::

:::hint
유한 개의 꼭짓점에서 값이 모두 다른 $\langle c, x \rangle$를 쓰라. 그러면 $Q$에서 값이 가장 큰 점과 $R$에서 값이 가장 작은 점이 하나씩이다.
:::

:::hint
$q \in Q$와 $r \in R$를 줄여서 $\langle c, q \rangle = -\langle c, r \rangle$로 만들면 $q + r$는 $Q$에도 $R$에도 들어 있지 않다.
:::

:::proof
**$Q + R$는 다포체이다.** $Q = \operatorname{conv} S$, $R = \operatorname{conv} T$이고 $S$, $T$가 공집합이 아닌 유한집합이라 하자. $Q + R = \operatorname{conv}(S + T)$를 보이면 된다. $Q + R$는 볼록이다. $q, q' \in Q$, $r, r' \in R$, $0 \le \lambda \le 1$이면
$$
\begin{aligned}
&(1 - \lambda)(q + r) + \lambda(q' + r') \\
&\quad = \bigl((1 - \lambda)q + \lambda q'\bigr) \\
&\qquad + \bigl((1 - \lambda)r + \lambda r'\bigr)
\end{aligned}
$$
이기 때문이다. $S + T \subseteq Q + R$이므로 $\operatorname{conv}(S + T) \subseteq Q + R$이다([[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 (2)의 (ii)). 거꾸로 $s \in S$이면 같은 항목의 (4)에 의해 $s + R = \operatorname{conv}(s + T) \subseteq \operatorname{conv}(S + T)$이다. 따라서 $r \in R$이면 $S + r \subseteq \operatorname{conv}(S + T)$이고, $Q + r = \operatorname{conv}(S + r) \subseteq \operatorname{conv}(S + T)$이다.

**(1)** $Q + R = R + Q$이고 $(Q + a) + (R + b) = (Q + R) + (a + b)$이다. 평행이동은 넓이를 바꾸지 않는다([[volume-under-linear-map|선형사상과 부피]]의 (2)). $R = \{b\}$이면 $\operatorname{vol}(R) = 0$이고 $Q + R$는 $Q$의 평행이동이므로 $M(Q, R) = 0$이다. $Q$가 한 점 집합일 때는 대칭에서 나온다.

**(2)** *$0$ 이상.* 유한집합 $\operatorname{ext} Q \cup \operatorname{ext} R$를 가르는 $c \in \mathbb{R}^2$이 있다([[linear-functions-separating-vertices|꼭짓점을 가르는 선형함수]]의 (1)). $c$는 $\operatorname{ext} Q$와 $\operatorname{ext} R$도 가르므로, 같은 항목의 (3)의 (i)에 의해 다음을 만족하는 $p \in Q$와 $q_0 \in R$가 있다. $x \in Q$이고 $x \ne p$이면 $\langle c, x \rangle < \langle c, p \rangle$이다. $x \in R$이고 $x \ne q_0$이면 $\langle c, x \rangle > \langle c, q_0 \rangle$이다. (1)에 의해 $Q$를 $-p$만큼, $R$를 $-q_0$만큼 옮겨도 되므로 $p = q_0 = 0$이라 하자. 그러면 $0 \in Q$, $0 \in R$이고
$$
\begin{aligned}
&x \in Q,\ x \ne 0 \ \text{이면}\ \langle c, x \rangle < 0, \\
&x \in R,\ x \ne 0 \ \text{이면}\ \langle c, x \rangle > 0
\end{aligned}
$$
이다. 따라서 $Q \cap R = \{0\}$이고, $Q = Q + 0$과 $R = 0 + R$는 $Q + R$에 포함된다. [[jordan-measurable-set-operations|조르당 가측 집합의 연산]]의 (3)과 부피의 단조성에 의해
$$
\begin{aligned}
\operatorname{vol}(Q) + \operatorname{vol}(R) &= \operatorname{vol}(Q \cup R) \\
&\le \operatorname{vol}(Q + R)
\end{aligned}
$$
이다.

*$0$이 되는 경우.* (i)이면 (1)에 의해 $M(Q, R) = 0$이다. (ii)이면 $Q$와 $R$는 각각 직선 $\operatorname{Dir} Q$의 평행이동에 포함되므로 $Q + R$도 그렇다. 따라서 $Q$, $R$, $Q + R$의 차원은 $2$보다 작고 넓이는 모두 $0$이다([[counting-and-volume]]의 (2)의 (i)).

*그 밖의 경우.* (i)도 (ii)도 아니라 하자. 위와 같이 $c$를 잡고 옮긴다. 옮겨도 차원과 방향공간은 바뀌지 않는다. $0 \in Q$이므로 $Q \subseteq \operatorname{Dir} Q$이고, $R$도 마찬가지이다. [[linear-independence|일차독립]]인 $q \in Q$, $r \in R$가 있다. 없다고 하자. $0$이 아닌 $r_1 \in R$를 잡으면 $Q \subseteq \mathbb{R}r_1$이다. $0$이 아닌 $q_1 \in Q$를 잡으면 $\mathbb{R}q_1 = \mathbb{R}r_1$이고 $R \subseteq \mathbb{R}q_1 = \mathbb{R}r_1$이다. $Q$와 $R$는 한 점 집합이 아니므로 $\operatorname{Dir} Q = \operatorname{Dir} R = \mathbb{R}r_1$이 되어 (ii)가 성립하므로 모순이다.

$\alpha = -\langle c, q \rangle$, $\beta = \langle c, r \rangle$는 양수이다. $\alpha \ge \beta$이면 $q$를 $\frac{\beta}{\alpha}q$로, $\alpha < \beta$이면 $r$를 $\frac{\alpha}{\beta}r$로 바꾼다. $Q$와 $R$는 $0$을 품는 볼록집합이므로 바꾼 점도 각각 $Q$, $R$에 있고 여전히 일차독립이다. 이제 $\langle c, q \rangle = -\langle c, r \rangle$이다. $z = q + r$라 하면 $z \ne 0$이고 $\langle c, z \rangle = 0$이므로 $z \notin Q \cup R$이다.

$Q \cup R$는 닫힌집합이므로 $z$에서의 거리가 $\rho$보다 작은 점이 모두 $Q \cup R$의 밖에 있는 $\rho > 0$이 있다. $0 < \delta \le 1$에 대하여
$$
\begin{aligned}
\Pi_\delta = \{xq + yr :\ &1 - \delta \le x \le 1, \\
&1 - \delta \le y \le 1\}
\end{aligned}
$$
라 하자. $xq \in Q$이고 $yr \in R$이므로 $\Pi_\delta \subseteq Q + R$이다. $\Pi_\delta$의 점과 $z$의 거리는 $\delta(\|q\| + \|r\|)$ 이하이므로 $\delta$가 충분히 작으면 $\Pi_\delta \cap (Q \cup R) = \emptyset$이다. $\Pi_\delta$는 변의 길이가 $\delta$인 정사각형을 $q$, $r$를 열로 하는 행렬로 옮긴 것이므로 넓이가 $\delta^2|\det(q, r)| > 0$이다(선형사상과 부피의 (3)). 따라서
$$
\begin{aligned}
&\operatorname{vol}(Q + R) \\
&\quad \ge \operatorname{vol}(Q \cup R) + \operatorname{vol}(\Pi_\delta) \\
&\quad > \operatorname{vol}(Q) + \operatorname{vol}(R)
\end{aligned}
$$
이다.

**(3)** $Q$와 $R$는 차원이 $1$ 이하이므로 넓이가 $0$이다. $Q + R$는 $\{xu + yv : 0 \le x \le 1,\ 0 \le y \le 1\}$을 $a + b$만큼 옮긴 것이고, 이 집합은 변의 길이가 $1$인 정사각형을 $u$, $v$를 열로 하는 행렬로 옮긴 것이다. 따라서 넓이는 $|\det(u, v)|$이다.

**(4)와 (5)** $Q$가 볼록이고 $d, e > 0$이면 $dQ + eQ = (d + e)Q$이다. $\supseteq$는 $(d + e)x = dx + ex$에서 나오고, $\subseteq$는
$$
dx + ey = (d + e)\Bigl(\frac{d}{d + e}x + \frac{e}{d + e}y\Bigr)
$$
에서 나온다. $\operatorname{vol}(sQ) = s^2\operatorname{vol}(Q)$이므로(선형사상과 부피의 (3))
$$
\begin{aligned}
&M(dQ, eQ) \\
&\quad = \bigl((d + e)^2 - d^2 - e^2\bigr)\operatorname{vol}(Q) \\
&\quad = 2de\operatorname{vol}(Q)
\end{aligned}
$$
이다. $d = e = 1$이면 (5)이다. $\Delta$는 단위정사각형을 대각선으로 나눈 두 삼각형 가운데 하나이다. 두 삼각형은 $x$를 $(1, 1) - x$로 보내는 사상으로 서로 옮겨지므로 넓이가 같고, 교집합인 대각선은 넓이가 $0$이다. 따라서 $\operatorname{vol}(\Delta) = \frac{1}{2}$이고 (4)를 얻는다.
:::

## 예시와 반례

:::example[정사각형과 삼각형]
$Q = [0, 1]^2$, $R = \Delta$이면 $Q + R$는 꼭짓점이 $(0, 0)$, $(2, 0)$, $(2, 1)$, $(1, 2)$, $(0, 2)$인 오각형입니다. 한 변이 $2$인 정사각형에서 넓이가 $\frac{1}{2}$인 귀퉁이를 뗀 것이므로 넓이는 $\frac{7}{2}$입니다. 따라서 $M(Q, R) = \frac{7}{2} - 1 - \frac{1}{2} = 2$입니다.
:::

:::example[정사각형과 대각선 방향의 선분]
$Q = [0, 1]^2$, $R = \operatorname{conv}\{(0, 0), (1, 1)\}$이면 $Q + R$는 꼭짓점이 $(0, 0)$, $(1, 0)$, $(2, 1)$, $(2, 2)$, $(1, 2)$, $(0, 1)$인 육각형이고 넓이는 $3$입니다. $\operatorname{vol}(R) = 0$이므로 $M(Q, R) = 2$입니다. 한쪽의 넓이가 $0$이어도 혼합 넓이는 양수일 수 있습니다.
:::

:::counterexample[넓이가 둘 다 0 인데 혼합 넓이는 양수인 예]
$Q = \operatorname{conv}\{(0, 0), (1, 0)\}$, $R = \operatorname{conv}\{(0, 0), (1, 3)\}$이면 $M(Q, R) = |1 \cdot 3 - 0 \cdot 1| = 3$입니다. 혼합 넓이는 두 넓이만으로 정해지지 않습니다.
:::

## 확인 질문

:::check[Q = [0, a] × [0, b], R = [0, c] × [0, d] 이고 a, b, c, d 가 0 이상이면 M(Q, R) 는 언제 0 일까요?]
$M(Q, R) = ad + bc$이므로 $ad = 0$이고 $bc = 0$일 때입니다. $a = b = 0$이거나 $c = d = 0$이면 한쪽이 점입니다. $a = c = 0$이거나 $b = d = 0$이면 둘 다 세로 또는 가로 방향이고, 점이거나 평행한 선분입니다. (2)의 두 경우와 맞습니다.
:::

:::check[M(Q, R) 를 Q 와 R 의 교집합의 넓이로 읽어도 될까요?]
안 됩니다. (1)에 의해 $R$를 멀리 옮겨 $Q$와 만나지 않게 해도 $M(Q, R)$는 그대로입니다. 혼합 넓이는 두 도형의 놓인 자리와 관계없이 모양만으로 정해집니다.
:::

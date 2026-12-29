---
title: 표를 낮추어도 양의 정부호이다
title_en: Lowering Labels Keeps Positive Definiteness
aliases: [콕세터 그래프의 부분그래프와 양의 정부호, 양의 정부호 콕세터 그래프의 부분, 표 낮추기, subgraph of a positive definite Coxeter graph]
kind: lemma
field: group-theory
msc: ["20F55", "15A63"]
level: undergrad
summary: "양의 정부호인 콕세터 그래프에서 꼭짓점을 몇 개 지우고, 남은 변의 표를 낮추거나 변을 지워도 양의 정부호이다. 특히 양의 정부호인 콕세터 그래프에는 표가 ∞인 변이 없고, 양의 정부호가 아닌 그래프를 품은 그래프는 양의 정부호가 아니다."
requires: [positive-definite-coxeter-graph, coxeter-graph, coxeter-matrix-and-coxeter-group, geometric-form-of-a-coxeter-matrix, absolute-value, finite-sum-of-reals]
proof: full
sources:
  - ref: singla-finite-coxeter-groups
    loc: "1.4절, Definition 1.23 p.6, Theorem 1.24 p.7, Theorem 1.26 p.7–8"
    checked: original
    note: "꼭짓점을 지우거나 표를 낮추어 얻은 것을 subgraph 라 부르고, 연결된 양의 정부호 그래프의 subgraph 가 양의 정부호라는 것을 증명 없이 적는다. 이 항목은 연결을 가정하지 않는다. Theorem 1.26 의 양의 정부호가 아닌 그래프에는 사이클과, 표 6 인 변에 표 3 인 변을 이은 줄이 있다. 예시 '사이클은 양의 정부호가 아니다'와 '표 6 옆에는 아무것도 붙지 못한다'의 그래프이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 모양마다의 부등식과 분류의 빠진 경우를 다시 따졌다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 행렬 $M$과 성분 $m(i, j)$는 [[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]], 콕세터 그래프와 표의 크기 비교는 [[coxeter-graph|콕세터 그래프]], 양의 정부호는 [[positive-definite-coxeter-graph|양의 정부호 콕세터 그래프]], 형식 $B_M$은 [[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식]]의 것이다. $M$은 크기가 $n \ge 1$인 콕세터 행렬이고 양의 정부호라 하자. 다음이 성립한다.

1. (낮추기) $1 \le r \le n$이고 $i_1, \dots, i_r$이 $1$ 이상 $n$ 이하인 서로 다른 정수라 하자. $M'$이 크기가 $r$인 콕세터 행렬이고, $p \ne q$인 모든 $p, q \in \{1, \dots, r\}$에서
   $$
   m'(p, q) \le m(i_p, i_q)
   $$
   이면 $M'$도 양의 정부호이다.
2. ($\infty$는 없다) 모든 $i$, $j$에서 $m(i, j)$는 유한하다.
3. (부분) $\Gamma_M$의 꼭짓점의 공집합이 아닌 집합 위의 부분은 양의 정부호이다.
:::

:::english
Let $M$ be a positive definite Coxeter matrix of size $n\ge1$.

1. Let $i_1,\dots,i_r$ ($1\le r\le n$) be distinct indices and $M'$ a Coxeter matrix of size $r$ with $m'(p,q)\le m(i_p,i_q)$ for all $p\neq q$ (with $\infty$ larger than every integer). Then $M'$ is positive definite.
2. All $m(i,j)$ are finite.
3. The part of $\Gamma_M$ on any nonempty set of vertices is positive definite.
:::

## 직관

단순근들은 서로 밀어내는 화살표입니다. 표가 클수록 두 화살표는 더 벌어져 있어야 합니다. 화살표를 몇 개 빼거나 벌어져야 하는 각을 줄여 주면 자리를 잡기는 더 쉬워집니다. 어려운 주문을 해낼 수 있으면 쉬운 주문도 해낼 수 있습니다. 표를 $2$로 낮추는 것은 변을 지우는 것이므로, 변을 지우는 일도 여기에 듭니다.

이 보조정리는 거꾸로 쓸 때 힘이 큽니다. 양의 정부호가 아닌 작은 그래프를 하나 알면, 그것을 품은 그래프, 곧 꼭짓점을 더하거나 표를 키운 그래프가 한꺼번에 탈락합니다.

## 증명

:::idea
$M'$의 벡터 $y$를 받아 좌표에 절댓값을 씌우고 빠진 자리를 $0$으로 채운 벡터 $x$를 $M$에 넣습니다. 절댓값을 씌우면 값이 줄거나 그대로이고, 표를 키워도 줄거나 그대로입니다. 그래도 양수라는 것을 이미 압니다.
:::

:::hint
$b \le 0$이고 $s$, $t$가 실수일 때 $bst$와 $b|s||t|$ 가운데 어느 것이 더 클까요?
:::

:::proof
$b_{ij} = B_M(\alpha_i, \alpha_j)$, $b'_{pq} = B_{M'}(\alpha_p, \alpha_q)$로 쓰자. 콕세터 행렬의 쌍선형 형식의 (1)을 쓴다.

**(1)** $p \ne q$이면
$$
b_{i_p i_q} \le b'_{pq} \le 0
$$
이다. 오른쪽은 그 항목의 (1)이다. 왼쪽을 보자. $m(i_p, i_q) = \infty$이면 $b_{i_p i_q} = -1 \le b'_{pq}$이다. $m(i_p, i_q)$가 유한하면 $m'(p, q)$도 유한하고 $2 \le m'(p, q) \le m(i_p, i_q)$이므로 $\cos(\pi / m'(p, q)) \le \cos(\pi / m(i_p, i_q))$이다.

$y \in \mathbb{R}^r$, $y \ne 0$이라 하자. $x \in \mathbb{R}^n$을 $x_{i_p} = |y_p|$이고 나머지 좌표는 $0$인 벡터로 두면 $x \ne 0$이다. $p \ne q$이면 $y_p y_q \le |y_p||y_q|$이고 $b'_{pq} \le 0$이므로 $b'_{pq} y_p y_q \ge b'_{pq}|y_p||y_q| \ge b_{i_p i_q}|y_p||y_q|$이다. $p = q$이면 $b'_{pp} = b_{i_p i_p} = 1$이고 $y_p^2 = |y_p|^2$이다. 모두 더하면
$$
\begin{aligned}
B_{M'}(y, y) &= \sum_{p=1}^{r} \sum_{q=1}^{r} b'_{pq} y_p y_q \\
&\ge \sum_{p=1}^{r} \sum_{q=1}^{r} b_{i_p i_q}|y_p||y_q| \\
&= B_M(x, x) > 0
\end{aligned}
$$
이다. 따라서 $M'$은 양의 정부호이다.

**(2)** $m(i, j) = \infty$이면 $i \ne j$이고 $B_M(\alpha_i + \alpha_j, \alpha_i + \alpha_j) = 1 - 1 - 1 + 1 = 0$이다. $\alpha_i + \alpha_j \ne 0$이므로 $M$이 양의 정부호라는 데 어긋난다.

**(3)** 꼭짓점의 집합을 $\{i_1, \dots, i_r\}$이라 하고 $m'(p, q) = m(i_p, i_q)$로 두면, 이 집합 위의 부분은 $p$를 $i_p$로 보내는 함수로 $\Gamma_{M'}$과 동형이다. (1)에 의해 $M'$은 양의 정부호이다.
:::

## 예시와 반례

:::example[사이클은 양의 정부호가 아니다]
꼭짓점이 $k \ge 3$개이고 한 바퀴 이어진 그래프의 표가 모두 $3$이면, 좌표가 모두 $1$인 벡터에서 $B(x, x) = k - k = 0$입니다. 꼭짓점마다 $1$, 변마다 $2 \cdot (-\tfrac{1}{2}) = -1$이 더해지기 때문입니다. 따라서 표가 무엇이든 사이클을 품은 콕세터 그래프는 양의 정부호가 아닙니다. 사이클의 꼭짓점만 남기고 사이클 밖의 변을 지운 뒤 표를 모두 $3$으로 낮추면 이 그래프가 되기 때문입니다.
:::

:::example[표 6 옆에는 아무것도 붙지 못한다]
한 줄로 늘어선 세 꼭짓점에서 $\{1, 2\}$의 표가 $3$, $\{2, 3\}$의 표가 $6$이라 합시다. $x = (1, 2, \sqrt{3})$에서
$$
\begin{aligned}
B(x, x) &= 1 + 4 + 3 \\
&\quad - 1 \cdot 2 - \sqrt{3} \cdot 2\sqrt{3} = 0
\end{aligned}
$$
입니다. 그래서 이 그래프는 양의 정부호가 아니고, 표를 $6$보다 키운 것도 아닙니다.
:::

:::counterexample[표를 키우면 깨질 수 있다]
낮추는 방향만 안전합니다. 한 줄로 늘어선 세 꼭짓점에서 표가 $3$과 $5$이면 $\mathrm{H}_3$형입니다. $c = \cos(\pi/5)$로 두면
$$
\begin{aligned}
B(x, x) &= \bigl(x_1 - \tfrac{1}{2}x_2\bigr)^2 \\
&\quad + (x_3 - cx_2)^2 \\
&\quad + \bigl(\tfrac{3}{4} - c^2\bigr)x_2^2
\end{aligned}
$$
이고, $c < \cos(\pi/6)$이므로 $c^2 < \tfrac{3}{4}$입니다. 그래서 양의 정부호입니다. $5$를 $6$으로 하나만 키우면 바로 앞의 예가 되어 양의 정부호가 아닙니다.
:::

## 확인 질문

:::check[(1)의 증명에서 절댓값을 씌우지 않고 빈자리만 0으로 채우면 왜 안 될까요?]
$y_p$와 $y_q$의 부호가 다르면 $y_p y_q < 0$입니다. 그러면 $b'_{pq} \ge b_{i_p i_q}$에서 $b'_{pq} y_p y_q \le b_{i_p i_q} y_p y_q$가 되어 부등식의 방향이 뒤집힙니다. 절댓값을 씌우면 곱이 늘 $0$ 이상입니다.
:::

:::check[양의 정부호인 그래프에서 변 하나를 지우면 연결이 끊길 수 있습니다. 그래도 양의 정부호일까요?]
그렇습니다. 변을 지우는 것은 표를 $2$로 낮추는 것이고 (1)은 연결을 가정하지 않습니다. 끊긴 두 조각이 각각 양의 정부호이기도 합니다.
:::

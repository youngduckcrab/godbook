---
title: 무한한 콕세터 군의 예
title_en: Examples of Infinite Coxeter Groups
aliases: [무한 콕세터 군, 퇴화한 쌍선형 형식, 삼각형 타일의 콕세터 군, 아핀 콕세터 군의 예, infinite Coxeter group, affine Coxeter group examples, degenerate bilinear form, triangle groups]
kind: theorem
field: group-theory
msc: ["20F55"]
level: undergrad
summary: "성분 하나가 무한이면 콕세터 군은 무한하고, 생성원이 둘이면 근을 모두 적을 수 있다. 성분이 모두 유한해도 쌍선형 형식이 퇴화하고 군이 무한할 수 있다는 것을 크기가 3 인 행렬 셋으로 보인다. 세 행렬에서는 두 반사의 곱이 한 방향으로 끝없이 밀어내는 움직임이 된다."
requires: [set, mathematical-induction, real-number-arithmetic, order-of-an-element, group, bilinear-map-over-a-field, general-linear-group-of-a-vector-space, trigonometric-values-and-pi-estimates, infinite-dihedral-group, reflection-group-presentation, coxeter-matrix-and-coxeter-group, coxeter-system, geometric-form-of-a-coxeter-matrix, two-generators-in-the-geometric-representation, geometric-representation-is-faithful, root-system-of-a-coxeter-group]
proof: full
sources:
  - ref: martelli-coxeter-polyhedra
    loc: "4.4 Coxeter subdiagrams, Figure 8, p.21; Figure 9, p.21"
    checked: original
    note: "출처의 그림은 유클리드 공간의 콕세터 단체의 도형을 모은 것이다. 크기가 2 이고 성분이 무한인 행렬과 (3)의 세 행렬의 도형이 그 가운데 있다. 이 항목은 도형이 아니라 근의 계산으로 군이 무한함을 보인다. Figure 9 의 삼각형 (p, q, r)에서 p = q = r = 4 인 것이 예시 '쌍곡평면의 반사군'의 도형이다."
  - ref: lusztig-hecke-algebras-unequal-parameters
    loc: "1 Coxeter groups, Proposition 1.3, p.11; Corollary 1.4, p.12; 1.12, p.15; 1.13, p.16; 1.14, p.18; 1.15, p.18"
    checked: original
    note: "성분이 무한이면 두 생성원의 곱의 위수가 무한하다는 것이 Proposition 1.3 에 있고, 그때 두 생성원이 만드는 원소의 목록이 Corollary 1.4 에 있다. (3)의 세 행렬 (3, 3, 3), (4, 4, 2), (6, 3, 2)의 군은 차례로 Ã_2, C̃_2, G̃_2 형이고, 크기가 2 이고 성분이 무한인 것은 Ã_1 형이다. 출처는 Ã 와 C̃ 형을 정수의 치환으로 만든다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자 확인. 기하 표현과 충실성의 증명을 줄마다 다시 따지고 작은 군에서 부호와 길이를 셈해 맞췄다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
콕세터 계는 [[coxeter-system|콕세터 계]], $V$, 단순근 $\alpha_i$, 쌍선형 형식 $B$는 [[geometric-form-of-a-coxeter-matrix|콕세터 행렬의 쌍선형 형식과 기하 표현]], 근의 집합 $\Phi$와 근의 반사 $s_\beta$, 줄여 쓴 $wv$는 [[root-system-of-a-coxeter-group|콕세터 군의 근]]의 것이다. $(W; s_1, \dots, s_n)$은 크기가 $n$인 콕세터 행렬 $M$의 콕세터 계이다.

1. (무한 성분) $m(i, j) = \infty$인 $i$, $j$가 있으면 $W$는 무한군이다. $n = 2$이고 $m(1, 2) = \infty$이면 $W$는 [[infinite-dihedral-group|무한 이면체군]]과 동형이고, 양근은 정확히 $0$ 이상인 정수 $k$에 대한
   $$
   \begin{gathered}
   (k + 1)\alpha_1 + k\alpha_2, \\
   k\alpha_1 + (k + 1)\alpha_2
   \end{gathered}
   $$
   이며 이들은 모두 서로 다르다.
2. (밀어내기) $\delta \in V$가 $0$이 아니고 모든 $v \in V$에서 $B(\delta, v) = 0$이라 하자. $\beta$와 $\delta - \beta$가 모두 근이면 $0$ 이상인 모든 정수 $k$와 모든 $v \in V$에서
   $$
   (s_{\delta - \beta}\,s_\beta)^k v = v - 2kB(\beta, v)\,\delta
   $$
   이고, $s_{\delta - \beta}\,s_\beta$의 위수는 무한하다. 따라서 $W$는 무한군이다.
3. (성분이 유한한 세 행렬) $n = 3$이고 $\bigl(m(1, 2), m(2, 3), m(1, 3)\bigr)$이 다음 셋 가운데 하나이면, 적힌 $\delta$는 모든 $v \in V$에서 $B(\delta, v) = 0$이고 $\delta - \alpha_3$은 근이다. 따라서 $W$는 무한군이다.
   - $(3, 3, 3)$: $\delta = \alpha_1 + \alpha_2 + \alpha_3$
   - $(4, 4, 2)$: $\delta = \alpha_1 + \sqrt{2}\,\alpha_2 + \alpha_3$
   - $(6, 3, 2)$: $\delta = \sqrt{3}\,\alpha_1 + 2\alpha_2 + \alpha_3$
:::

:::english
Coxeter systems, $V$, the simple roots $\alpha_i$, the bilinear form $B$, the set $\Phi$ of roots, the reflections $s_\beta$ in roots and the abbreviation $wv$ are as in their entries. $(W; s_1, \dots, s_n)$ is a Coxeter system of a Coxeter matrix $M$ of size $n$.

(1) (An infinite entry) If $m(i, j) = \infty$ for some $i$, $j$, then $W$ is infinite. If $n = 2$ and $m(1, 2) = \infty$, then $W$ is isomorphic to the infinite dihedral group, and the positive roots are exactly $(k + 1)\alpha_1 + k\alpha_2$ and $k\alpha_1 + (k + 1)\alpha_2$ for integers $k \ge 0$; these are all distinct.

(2) (Pushing along a vector) Let $\delta \in V$ be nonzero with $B(\delta, v) = 0$ for all $v \in V$. If $\beta$ and $\delta - \beta$ are both roots, then $(s_{\delta - \beta}\,s_\beta)^k v = v - 2kB(\beta, v)\,\delta$ for all integers $k \ge 0$ and all $v \in V$, and $s_{\delta - \beta}\,s_\beta$ has infinite order. Hence $W$ is infinite.

(3) (Three matrices with finite entries) Let $n = 3$ and let $(m(1, 2), m(2, 3), m(1, 3))$ be one of the following three triples. Then the given $\delta$ satisfies $B(\delta, v) = 0$ for all $v \in V$, and $\delta - \alpha_3$ is a root. Hence $W$ is infinite. For $(3, 3, 3)$: $\delta = \alpha_1 + \alpha_2 + \alpha_3$. For $(4, 4, 2)$: $\delta = \alpha_1 + \sqrt{2}\,\alpha_2 + \alpha_3$. For $(6, 3, 2)$: $\delta = \sqrt{3}\,\alpha_1 + 2\alpha_2 + \alpha_3$.
:::

## 직관

나란히 마주 선 거울 두 장 사이에 서면 자기 모습이 끝없이 늘어섭니다. 한 거울에 비추고 다른 거울에 비추면 제자리로 돌아오지 않고 옆으로 한 칸 밀려나기 때문입니다. 성분이 $\infty$인 두 생성원이 바로 이런 거울입니다.

거울 세 장이 두 장씩 모두 만나도 같은 일이 생길 수 있습니다. 평면에 정삼각형 모양으로 거울을 세우면, 비친 삼각형들이 평면 전체를 덮습니다. 세 각이 $\pi/4, \pi/4, \pi/2$인 삼각형과 $\pi/6, \pi/3, \pi/2$인 삼각형도 그렇습니다. (3)의 세 행렬은 이 세 삼각형의 각을 적은 것입니다. 이런 만화경에는 처음 거울 하나와 나란한 거울이 비쳐서 생기고, 나란한 두 거울이 한 칸 밀어내기를 만듭니다. 근 $\alpha_3$과 $\delta - \alpha_3$이 그런 두 거울에 해당합니다.

세 경우 모두 세 각의 합이 $\pi$입니다. $\delta$라는 영벡터 아닌 벡터가 모든 벡터와 수직이라는 것은 $B$가 내적이 되지 못하고 퇴화한다는 뜻입니다.

## 증명

:::idea
(1)은 두 생성원의 곱의 위수와 번갈은 곱의 값에서 나옵니다. (2)에서는 $\delta$가 모든 벡터와 수직이므로 $\beta$의 반사와 $\delta - \beta$의 반사가 거의 같은 식이고, 이어서 하면 $\beta$ 방향은 지워지고 $\delta$ 방향만 남습니다. (3)은 (2)의 조건을 성분마다 확인하는 계산입니다.
:::

:::hint
$\gamma = \delta - \beta$이면 $B(\gamma, v) = -B(\beta, v)$입니다. $s_\gamma s_\beta v$를 전개해 보세요.
:::

:::hint
(3)에서 $B(\delta, v) = 0$은 $v = \alpha_1, \alpha_2, \alpha_3$에서만 확인하면 됩니다. $\delta - \alpha_3$은 $\alpha_1$과 $\alpha_2$만의 결합이므로 $s_1$과 $s_2$만으로 만들어 보세요.
:::

:::proof
**(1)** 쌍선형 형식과 기하 표현의 (5)에 의해 $s_i s_j$의 위수가 무한하므로 $W$는 무한군이다. $n = 2$이고 $m(1, 2) = \infty$라 하자. 동형이라는 것은 [[coxeter-matrix-and-coxeter-group|콕세터 행렬과 콕세터 군]]의 (5)의 (iv)이다. [[two-generators-in-the-geometric-representation|두 생성원이 생성하는 부분군과 기하 표현]]의 (3)의 (i)에 의해 $W$의 모든 원소는 번갈은 곱이다. $w$가 $s_1$로 끝나는 번갈은 곱이면 $w = w's_1$로 쓸 때 $w\alpha_1 = -w'\alpha_1$이고 $w'$은 비었거나 $s_2$로 끝나는 번갈은 곱이다. 같은 항목의 (2)에 의해, 비었거나 $s_2$로 끝나는 $q$개의 번갈은 곱 $w$에서 $w\alpha_1$은 $q$가 짝수이면 $(q + 1)\alpha_1 + q\alpha_2$, 홀수이면 $q\alpha_1 + (q + 1)\alpha_2$이다. 두 생성원의 역할을 바꾸면 $w\alpha_2$도 $-1$을 곱하는 것을 빼면 $q$가 짝수일 때 $(q + 1)\alpha_2 + q\alpha_1$, 홀수일 때 $q\alpha_2 + (q + 1)\alpha_1$이다. $q$가 $0$ 이상인 정수 전체를 지나면 이 벡터들은 $(k + 1)\alpha_1 + k\alpha_2$와 $k\alpha_1 + (k + 1)\alpha_2$($k \ge 0$)를 모두 지나고 그 밖의 것은 나오지 않는다. 계수가 모두 $0$ 이상이므로 이것이 양근 전체이다. 앞의 꼴은 $\alpha_1$의 계수가 더 크고 뒤의 꼴은 더 작으며, 같은 꼴에서는 $k$가 계수로 정해지므로 모두 다르다.

**(2)** $\gamma = \delta - \beta$라 하고 $b = B(\beta, v)$로 두자. $v' = s_\beta v = v - 2b\beta$이면 $B(\beta, v') = b - 2b = -b$이고 $B(\gamma, v') = B(\delta, v') - B(\beta, v') = b$이므로
$$
\begin{aligned}
s_\gamma s_\beta v &= v' - 2b\gamma \\
&= v - 2b\beta - 2b(\delta - \beta) \\
&= v - 2b\delta
\end{aligned}
$$
이다. 곧 $k = 1$일 때 성립하고, $k = 0$이면 분명하다. $k$에서 성립하면 $v'' = v - 2kb\delta$에 대해 $B(\beta, v'') = b$이므로 $s_\gamma s_\beta v'' = v'' - 2b\delta = v - 2(k + 1)b\delta$이고 $k + 1$에서도 성립한다. $v = \beta$이면 $B(\beta, \beta) = 1$이므로 $(s_\gamma s_\beta)^k\beta = \beta - 2k\delta$이고, $k \ge 1$이면 $\delta \ne 0$이므로 $\beta$와 다르다. 따라서 $s_\gamma s_\beta$의 위수는 무한하고 $W$는 무한군이다.

**(3)** $B(\delta, v)$는 $v$에 대해 선형이므로 $v = \alpha_1, \alpha_2, \alpha_3$에서 확인하면 된다. $\cos(\pi/3) = 1/2$, $\cos(\pi/4) = \sqrt{2}/2$, $\cos(\pi/6) = \sqrt{3}/2$이다([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (1), (2)). $m(i, j) = 2$이면 $B(\alpha_i, \alpha_j) = 0$이다.

$(3, 3, 3)$: 모든 $i$에서 $B(\delta, \alpha_i) = 1 - \tfrac{1}{2} - \tfrac{1}{2} = 0$이다. $\delta - \alpha_3 = \alpha_1 + \alpha_2 = s_1\alpha_2$는 근이다.

$(4, 4, 2)$: 세 값은
$$
\begin{aligned}
B(\delta, \alpha_1) &= 1 - \sqrt{2} \cdot \tfrac{\sqrt{2}}{2} = 0, \\
B(\delta, \alpha_2) &= -\tfrac{\sqrt{2}}{2} + \sqrt{2} - \tfrac{\sqrt{2}}{2} = 0, \\
B(\delta, \alpha_3) &= -\sqrt{2} \cdot \tfrac{\sqrt{2}}{2} + 1 = 0
\end{aligned}
$$
이다. $\delta - \alpha_3 = \alpha_1 + \sqrt{2}\,\alpha_2 = s_2\alpha_1$은 근이다.

$(6, 3, 2)$: 세 값은
$$
\begin{aligned}
B(\delta, \alpha_1) &= \sqrt{3} - 2 \cdot \tfrac{\sqrt{3}}{2} = 0, \\
B(\delta, \alpha_2) &= -\sqrt{3} \cdot \tfrac{\sqrt{3}}{2} + 2 - \tfrac{1}{2} = 0, \\
B(\delta, \alpha_3) &= -2 \cdot \tfrac{1}{2} + 1 = 0
\end{aligned}
$$
이다. $s_1\alpha_2 = \sqrt{3}\,\alpha_1 + \alpha_2$이고
$$
\begin{aligned}
&s_2(\sqrt{3}\,\alpha_1 + \alpha_2) \\
&\quad = \sqrt{3}(\alpha_1 + \sqrt{3}\,\alpha_2) - \alpha_2 \\
&\quad = \sqrt{3}\,\alpha_1 + 2\alpha_2
\end{aligned}
$$
이므로 $\delta - \alpha_3 = s_2 s_1\alpha_2$는 근이다.

세 경우 모두 $\delta \ne 0$이고 $\alpha_3$과 $\delta - \alpha_3$이 근이므로 $\beta = \alpha_3$으로 (2)를 쓰면 $W$는 무한군이다.
:::

## 예시와 반례

:::example[정삼각형 행렬의 형식]
$(3, 3, 3)$에서 $v = x_1\alpha_1 + x_2\alpha_2 + x_3\alpha_3$이면
$$
\begin{aligned}
B(v, v) &= x_1^2 + x_2^2 + x_3^2 \\
&\quad - x_1x_2 - x_2x_3 - x_1x_3 \\
&= \tfrac{1}{2}(x_1 - x_2)^2 \\
&\quad + \tfrac{1}{2}(x_2 - x_3)^2 \\
&\quad + \tfrac{1}{2}(x_1 - x_3)^2
\end{aligned}
$$
입니다. $0$ 이상이고, $0$이 되는 것은 정확히 $x_1 = x_2 = x_3$, 곧 $v$가 $\delta$의 실수배일 때입니다. 내적에 필요한 조건 가운데 꼭 하나, 영벡터에서만 $0$이라는 것이 빠졌습니다.
:::

:::example[쌍곡평면의 반사군]
[[reflection-group-presentation|반사군의 표시와 겹치지 않는 조각]]의 (3)은 쌍곡평면의 거울 반평면 열이 만드는 군이 두 생성원씩의 관계만으로 정해진다는 것입니다. 만나는 쌍의 정수를 $m(i, j)$로, 떨어진 쌍을 $\infty$로 적으면 그 군과 반사의 열은 콕세터 계입니다. $m(1, 2) = m(2, 3) = m(1, 3) = 4$이면 세 각의 합 $3\pi/4$가 $\pi$보다 작아 유클리드 평면의 삼각형으로는 나타낼 수 없습니다. 이때 $v = \alpha_1 + \alpha_2 + \alpha_3$에서 $B(v, v) = 3 - 3\sqrt{2} < 0$입니다. $B$의 값이 음수까지 내려갑니다.
:::

:::counterexample[성분이 모두 유한해도 군은 무한할 수 있다]
두 생성원의 곱의 위수가 모두 유한하면 군도 유한하리라고 짐작하기 쉽습니다. $(3, 3, 3)$에서는 두 생성원이 생성하는 부분군이 모두 원소가 $6$개인 유한군이지만 $W$는 무한군입니다. 위수가 무한한 원소는 $s_{\delta - \alpha_3}s_{\alpha_3} = (s_1 s_2 s_1)s_3$처럼 세 생성원을 모두 써야 나타납니다.
:::

:::counterexample[성분 하나를 낮추면 퇴화하지 않는다]
$(4, 4, 2)$의 가운데 수를 $3$으로 낮춘 $(4, 3, 2)$에는 영벡터가 아니면서 모든 벡터와 수직인 $\delta$가 없습니다. $\delta = x_1\alpha_1 + x_2\alpha_2 + x_3\alpha_3$이라 하면 $B(\delta, \alpha_1) = B(\delta, \alpha_3) = 0$에서 $x_1 = \tfrac{\sqrt{2}}{2}x_2$, $x_3 = \tfrac{1}{2}x_2$이고, 그러면 $B(\delta, \alpha_2) = \bigl(1 - \tfrac{1}{2} - \tfrac{1}{4}\bigr)x_2 = \tfrac{1}{4}x_2$가 $0$이어야 하므로 $x_2 = 0$이고 $\delta = 0$이기 때문입니다. 그래서 이 행렬에는 (2)를 쓸 수 없습니다.
:::

## 확인 질문

:::check[$(3, 3, 3)$에서 $(s_1 s_2 s_1 s_3)^{5}\alpha_1$은?]
$s_1 s_2 s_1 = s_{\alpha_1 + \alpha_2} = s_{\delta - \alpha_3}$이므로 (2)를 $\beta = \alpha_3$, $k = 5$, $v = \alpha_1$에 씁니다. $B(\alpha_3, \alpha_1) = -1/2$이므로 값은 $\alpha_1 + 5\delta = 6\alpha_1 + 5\alpha_2 + 5\alpha_3$입니다.
:::

:::check[$n = 2$이고 $m(1, 2) = \infty$일 때 $3\alpha_1 + 5\alpha_2$는 근인가?]
아닙니다. (1)에 의해 양근의 두 계수의 차는 언제나 $1$입니다. $B(3\alpha_1 + 5\alpha_2, 3\alpha_1 + 5\alpha_2) = (3 - 5)^2 = 4$이므로 근의 값 $1$과도 맞지 않습니다.
:::
